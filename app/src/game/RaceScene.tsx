import { Environment } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { createRunSummary, buildEncounterLayout, clamp, getCheckpointDistance, getLaneX, stepRunSnapshot, type DriverInput } from '@/game/systems/runSimulation'
import { estimateCollisionPenalty } from '@/game/systems/collisionModel'
import { ChaseCameraRig } from '@/game/camera/ChaseCameraRig'
import { PlayerCar } from '@/game/entities/PlayerCar'
import { stageData } from '@/game/stages/stageData'
import { useRunStore } from '@/state/runStore'
import type { RunSnapshot, RunSummary, StageDefinition, VehicleStats } from '@/types/game'

const fallbackStage = stageData[0]!
const MAX_VIEW_DEPTH = 38
const PLAYER_Z = 3.4

if (!fallbackStage) {
  throw new Error('stageData must include at least one stage.')
}

interface RaceSceneProps {
  vehicleStats: VehicleStats
}

export function RaceScene({ vehicleStats }: RaceSceneProps) {
  const snapshot = useRunStore((state) => state.snapshot)
  const setSnapshot = useRunStore((state) => state.setSnapshot)
  const finishRun = useRunStore((state) => state.finishRun)
  const failRun = useRunStore((state) => state.failRun)
  const startRun = useRunStore((state) => state.startRun)
  const stage = stageData.find((entry) => entry.id === snapshot.activeStageId) ?? fallbackStage

  return (
    <div className="relative h-[560px] overflow-hidden rounded-[28px] border border-white/10 bg-[#0b1120] shadow-2xl shadow-black/30">
      <Canvas shadows dpr={[1, 1.75]}>
        <RaceRuntime
          key={stage.id}
          snapshot={snapshot}
          stage={stage}
          vehicleStats={vehicleStats}
          setSnapshot={setSnapshot}
          finishRun={finishRun}
          failRun={failRun}
          restartRun={() => startRun(stage.id)}
        />
      </Canvas>
      {(snapshot.status === 'finished' || snapshot.status === 'failed') ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-5">
          <div className="rounded-full border border-white/10 bg-black/60 px-5 py-3 text-sm text-white backdrop-blur">
            {snapshot.status === 'finished'
              ? 'Stage clear — jump to Results or press R to run it again.'
              : 'Run failed — timer or condition hit zero. Press R to restart.'}
          </div>
        </div>
      ) : null}
    </div>
  )
}

interface RuntimeProps {
  snapshot: RunSnapshot
  stage: StageDefinition
  vehicleStats: VehicleStats
  setSnapshot: (snapshot: RunSnapshot) => void
  finishRun: (summary: RunSummary) => void
  failRun: (summary: RunSummary) => void
  restartRun: () => void
}

function RaceRuntime({ snapshot, stage, vehicleStats, setSnapshot, finishRun, failRun, restartRun }: RuntimeProps) {
  const snapshotRef = useRef(snapshot)
  const inputRef = useRef<DriverInput>({ throttle: 0, brake: 0, steer: 0, boost: false })
  const collisionsRef = useRef<Set<string>>(new Set())
  const nearMissRef = useRef<Set<string>>(new Set())
  const collisionCooldownRef = useRef(0)
  const completedRef = useRef(false)
  const encounters = useMemo(() => buildEncounterLayout(stage), [stage])

  useEffect(() => {
    snapshotRef.current = snapshot
  }, [snapshot])

  useEffect(() => {
    collisionsRef.current.clear()
    nearMissRef.current.clear()
    collisionCooldownRef.current = 0
    completedRef.current = false
  }, [stage.id])

  useEffect(() => {
    const updateInput = () => {
      const pressed = pressedKeys.current
      inputRef.current = {
        throttle: pressed.has('arrowup') || pressed.has('w') ? 1 : 0,
        brake: pressed.has('arrowdown') || pressed.has('s') ? 1 : 0,
        steer: pressed.has('arrowleft') || pressed.has('a') ? -1 : pressed.has('arrowright') || pressed.has('d') ? 1 : 0,
        boost: (pressed.has('shift') || pressed.has('shiftleft') || pressed.has('shiftright')) && snapshotRef.current.boost > 0,
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      pressedKeys.current.add(event.key.toLowerCase())
      if (event.key.toLowerCase() === 'r') {
        restartRun()
        return
      }
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", ' '].includes(event.key)) {
        event.preventDefault()
      }
      updateInput()
    }

    const onKeyUp = (event: KeyboardEvent) => {
      pressedKeys.current.delete(event.key.toLowerCase())
      updateInput()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      pressedKeys.current.clear()
    }
  }, [restartRun])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const current = snapshotRef.current
    collisionCooldownRef.current = Math.max(0, collisionCooldownRef.current - dt)

    if (current.status !== 'racing') {
      return
    }

    const result = stepRunSnapshot({
      snapshot: current,
      input: inputRef.current,
      stage,
      stats: vehicleStats,
      delta: dt,
    })

    let nextSnapshot = result.snapshot

    for (const encounter of encounters) {
      const relativeDistance = encounter.distance - nextSnapshot.distance
      const laneX = getLaneX(encounter.lane)
      const lateralGap = Math.abs(nextSnapshot.lateralOffset - laneX)

      if (!collisionsRef.current.has(encounter.id) && relativeDistance > -2.2 && relativeDistance < 2.6 && lateralGap < encounter.width && collisionCooldownRef.current <= 0) {
        collisionsRef.current.add(encounter.id)
        collisionCooldownRef.current = 0.45
        const penalty = estimateCollisionPenalty(nextSnapshot.speed, vehicleStats.durability, encounter.damageScale)
        nextSnapshot = {
          ...nextSnapshot,
          damage: clamp(nextSnapshot.damage - penalty, 0, 100),
          heat: clamp(nextSnapshot.heat + penalty * 1.35, 0, 100),
          speed: Math.max(0, nextSnapshot.speed * 0.58),
          collisions: nextSnapshot.collisions + 1,
        }
      }

      if (
        !collisionsRef.current.has(encounter.id) &&
        !nearMissRef.current.has(encounter.id) &&
        relativeDistance < -1.6 &&
        relativeDistance > -6 &&
        lateralGap >= encounter.width &&
        lateralGap < encounter.width + 0.45
      ) {
        nearMissRef.current.add(encounter.id)
        nextSnapshot = {
          ...nextSnapshot,
          nearMisses: nextSnapshot.nearMisses + 1,
          cleanPasses: nextSnapshot.cleanPasses + 1,
          boost: clamp(nextSnapshot.boost + 6, 0, 100),
        }
      }
    }

    setSnapshot(nextSnapshot)
    snapshotRef.current = nextSnapshot

    if (!completedRef.current && result.finished) {
      completedRef.current = true
      finishRun(createRunSummary(nextSnapshot, stage, `Finished ${stage.name} with ${nextSnapshot.nearMisses} near misses and ${Math.round(nextSnapshot.damage)}% condition left.`))
      return
    }

    if (!completedRef.current && (result.failed || nextSnapshot.damage <= 0)) {
      completedRef.current = true
      const failReason = nextSnapshot.damage <= 0 ? 'The car broke under pressure before the checkpoint clock could be recovered.' : 'The checkpoint timer expired before the next gate.'
      failRun(createRunSummary({ ...nextSnapshot, status: 'failed' }, stage, failReason))
    }
  })

  return (
    <>
      <color attach="background" args={[getSkyColor(stage)]} />
      <fog attach="fog" args={[getSkyColor(stage), 12, 34]} />
      <ambientLight intensity={0.95} />
      <directionalLight castShadow intensity={1.7} position={[6, 10, 4]} shadow-mapSize={[2048, 2048]} />
      <hemisphereLight intensity={0.85} groundColor="#050816" color="#bfdbfe" />
      <Environment preset="sunset" />
      <ChaseCameraRig
        lateralOffset={snapshot.lateralOffset}
        steering={snapshot.steering}
        speed={snapshot.speed}
        boostActive={snapshot.boostActive}
      />

      <Road distance={snapshot.distance} stage={stage} />
      <CheckpointMarkers stage={stage} distance={snapshot.distance} />
      <EncounterMeshes encounters={encounters} distance={snapshot.distance} />
      <PlayerCar
        lateralOffset={snapshot.lateralOffset}
        steering={snapshot.steering}
        speed={snapshot.speed}
        heat={snapshot.heat}
        boostActive={snapshot.boostActive}
      />
    </>
  )
}

const pressedKeys = { current: new Set<string>() }

function Road({ distance, stage }: { distance: number; stage: StageDefinition }) {
  const dashes = Array.from({ length: 16 }, (_, index) => index)
  const shoulders = Array.from({ length: 12 }, (_, index) => index)
  const offset = (distance * 0.18) % 6

  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[8.4, 86]} />
        <meshStandardMaterial color="#111827" roughness={0.94} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[14, 86]} />
        <meshStandardMaterial color={getGroundColor(stage)} roughness={1} />
      </mesh>
      {dashes.map((index) => {
        const z = ((index * 5.2 + offset) % 42) - 20
        return (
          <group key={index}>
            <mesh position={[-0.95, 0.02, z]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.14, 2.2]} />
              <meshBasicMaterial color="#fde68a" />
            </mesh>
            <mesh position={[0.95, 0.02, z]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.14, 2.2]} />
              <meshBasicMaterial color="#fde68a" />
            </mesh>
          </group>
        )
      })}
      {shoulders.map((index) => {
        const z = index * 7 - 22 + ((distance * 0.22) % 7)
        return (
          <group key={index}>
            <mesh castShadow position={[-4.7, 0.35, z]}>
              <boxGeometry args={[0.35, 0.7, 0.35]} />
              <meshStandardMaterial color="#1f2937" emissive={stage.color} emissiveIntensity={0.18} />
            </mesh>
            <mesh castShadow position={[4.7, 0.35, z + 2.5]}>
              <boxGeometry args={[0.35, 0.7, 0.35]} />
              <meshStandardMaterial color="#1f2937" emissive={stage.color} emissiveIntensity={0.18} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function CheckpointMarkers({ stage, distance }: { stage: StageDefinition; distance: number }) {
  return (
    <group>
      {Array.from({ length: stage.checkpointCount }, (_, index) => {
        const checkpointDistance = getCheckpointDistance(stage, index + 1)
        const z = PLAYER_Z - (checkpointDistance - distance) * 0.18
        if (z < -MAX_VIEW_DEPTH || z > 12) {
          return null
        }

        return (
          <group key={`${stage.id}-cp-${index + 1}`} position={[0, 0, z]}>
            <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[2.8, 3.2, 48]} />
              <meshBasicMaterial color={stage.color} transparent opacity={0.55} />
            </mesh>
            <mesh position={[-2.45, 1.5, 0]}>
              <boxGeometry args={[0.18, 3, 0.18]} />
              <meshStandardMaterial color="#e2e8f0" emissive={stage.color} emissiveIntensity={0.28} />
            </mesh>
            <mesh position={[2.45, 1.5, 0]}>
              <boxGeometry args={[0.18, 3, 0.18]} />
              <meshStandardMaterial color="#e2e8f0" emissive={stage.color} emissiveIntensity={0.28} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function EncounterMeshes({ encounters, distance }: { encounters: ReturnType<typeof buildEncounterLayout>; distance: number }) {
  return (
    <group>
      {encounters.map((encounter) => {
        const z = PLAYER_Z - (encounter.distance - distance) * 0.18
        if (z < -MAX_VIEW_DEPTH || z > 10) {
          return null
        }

        return (
          <group key={encounter.id} position={[getLaneX(encounter.lane), 0.32, z]}>
            <mesh castShadow>
              <boxGeometry args={[encounter.width, encounter.kind === 'barrier' ? 0.48 : 0.42, encounter.length]} />
              <meshStandardMaterial color={encounter.color} roughness={encounter.kind === 'barrier' ? 0.8 : 0.32} metalness={encounter.kind === 'barrier' ? 0.08 : 0.28} />
            </mesh>
            {encounter.kind === 'traffic' ? (
              <mesh position={[0, 0.2, -0.15]}>
                <boxGeometry args={[encounter.width * 0.74, 0.14, encounter.length * 0.44]} />
                <meshStandardMaterial color="#dbeafe" emissive="#38bdf8" emissiveIntensity={0.32} />
              </mesh>
            ) : null}
          </group>
        )
      })}
    </group>
  )
}

function getSkyColor(stage: StageDefinition) {
  switch (stage.biome) {
    case 'coast':
      return '#09111f'
    case 'desert':
      return '#22140c'
    case 'mountain':
      return '#08151c'
    case 'plains':
      return '#090612'
    case 'storm':
      return '#06101a'
    case 'city':
      return '#120913'
  }
}

function getGroundColor(stage: StageDefinition) {
  switch (stage.biome) {
    case 'coast':
      return '#0f172a'
    case 'desert':
      return '#3f2a1c'
    case 'mountain':
      return '#10232d'
    case 'plains':
      return '#111827'
    case 'storm':
      return '#0b1b26'
    case 'city':
      return '#1f1728'
  }
}
