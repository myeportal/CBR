import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { ChaseCameraRig } from '@/game/camera/ChaseCameraRig'
import { PlayerCar } from '@/game/entities/PlayerCar'

export function RaceScene() {
  return (
    <div className="h-[540px] overflow-hidden rounded-[28px] border border-white/10 bg-[#0b1120] shadow-2xl shadow-black/30">
      <Canvas shadows dpr={[1, 1.75]}>
        <color attach="background" args={['#09111f']} />
        <fog attach="fog" args={['#09111f', 10, 32]} />
        <ambientLight intensity={0.9} />
        <directionalLight castShadow intensity={1.8} position={[6, 10, 4]} shadow-mapSize={[2048, 2048]} />
        <hemisphereLight intensity={0.8} groundColor="#050816" color="#94a3b8" />
        <ChaseCameraRig />
        <Environment preset="sunset" />

        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -8]}>
          <planeGeometry args={[8, 70]} />
          <meshStandardMaterial color="#111827" roughness={0.92} />
        </mesh>

        <group>
          {[-2, 0, 2].map((x) => (
            <mesh key={x} position={[x, 0.02, -10]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.1, 50]} />
              <meshBasicMaterial color="#fef3c7" />
            </mesh>
          ))}
        </group>

        <mesh position={[0, 0.05, -24]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[5.8, 6.2, 64]} />
          <meshBasicMaterial color="#f97316" transparent opacity={0.45} />
        </mesh>

        <mesh position={[0, 8, -20]}>
          <sphereGeometry args={[7, 32, 32]} />
          <meshBasicMaterial color="#fb923c" transparent opacity={0.16} />
        </mesh>

        <PlayerCar />

        {[-1.75, 1.55, -0.5].map((x, index) => (
          <mesh key={x} castShadow position={[x, 0.45, -7 - index * 6]}>
            <boxGeometry args={[0.8, 0.45, 1.7]} />
            <meshStandardMaterial color={index === 1 ? '#38bdf8' : '#94a3b8'} roughness={0.35} />
          </mesh>
        ))}
      </Canvas>
    </div>
  )
}
