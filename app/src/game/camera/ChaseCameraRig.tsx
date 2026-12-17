import { useFrame, useThree } from '@react-three/fiber'
import { useMemo } from 'react'
import * as THREE from 'three'

interface ChaseCameraRigProps {
  lateralOffset: number
  steering: number
  speed: number
  boostActive: boolean
}

export function ChaseCameraRig({ lateralOffset, steering, speed, boostActive }: ChaseCameraRigProps) {
  const { camera } = useThree()
  const target = useMemo(() => new THREE.Vector3(), [])
  const lookAt = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, delta) => {
    const speedFactor = Math.min(1, speed / 220)
    target.set(
      lateralOffset * 0.45 + steering * 0.3,
      2.8 + speedFactor * 0.55,
      6.1 - speedFactor * 1.25 + (boostActive ? -0.35 : 0),
    )
    lookAt.set(lateralOffset * 0.42, 0.6 + speedFactor * 0.15, 1.4)

    camera.position.lerp(target, 1 - Math.exp(-delta * 3.5))
    camera.lookAt(lookAt)
  })

  return null
}
