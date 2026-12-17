export interface PlayerCarProps {
  lateralOffset: number
  steering: number
  speed: number
  heat: number
  boostActive: boolean
}

export function PlayerCar({ lateralOffset, steering, speed, heat, boostActive }: PlayerCarProps) {
  return (
    <group position={[lateralOffset, 0.45, 3.4]} rotation={[0, steering * 0.18, -steering * 0.2]}>
      <mesh castShadow>
        <boxGeometry args={[1.02, 0.42, 2.1]} />
        <meshStandardMaterial color={boostActive ? '#fb7185' : '#f97316'} metalness={0.34} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.22, -0.14]} castShadow>
        <boxGeometry args={[0.72, 0.2, 0.92]} />
        <meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={0.65} />
      </mesh>
      <mesh position={[0, -0.04, 0.88]}>
        <boxGeometry args={[0.8, 0.08, 0.2]} />
        <meshStandardMaterial color="#111827" emissive="#ef4444" emissiveIntensity={0.4 + heat / 180} />
      </mesh>
      {boostActive ? (
        <mesh position={[0, 0.02, 1.2]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.18 + speed / 420, 0.7 + speed / 210, 10]} />
          <meshBasicMaterial color="#fdba74" transparent opacity={0.7} />
        </mesh>
      ) : null}
    </group>
  )
}
