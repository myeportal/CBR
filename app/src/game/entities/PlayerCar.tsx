export function PlayerCar() {
  return (
    <group position={[0, 0.45, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.9, 0.45, 1.8]} />
        <meshStandardMaterial color="#f97316" metalness={0.3} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.22, -0.2]}>
        <boxGeometry args={[0.65, 0.18, 0.8]} />
        <meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={0.6} />
      </mesh>
    </group>
  )
}
