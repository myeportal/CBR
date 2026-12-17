import { PerspectiveCamera } from '@react-three/drei'

export function ChaseCameraRig() {
  return <PerspectiveCamera makeDefault position={[0, 3.1, 6.2]} fov={52} />
}
