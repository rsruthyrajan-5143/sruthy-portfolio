
import { Canvas } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial } from "@react-three/drei";

function Orb() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh>
        <icosahedronGeometry args={[1.5, 4]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#4c1d95"
          emissiveIntensity={0.6}
          roughness={0.15}
          metalness={0.8}
          distort={0.35}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

export default function Background3D() {
  return (
    <div className="background-3d">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={1} />
        <pointLight position={[3, 3, 3]} intensity={30} color="#a78bfa" />
        <pointLight position={[-3, -2, 2]} intensity={15} color="#38bdf8" />
        <Stars radius={100} depth={50} count={1500} factor={4} fade />
        <Orb />
      </Canvas>
    </div>
  );
}
