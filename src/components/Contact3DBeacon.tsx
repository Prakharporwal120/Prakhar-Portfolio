import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function BeaconCore({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetY = pointerRef.current.x * 0.5 + t * 0.22;
      const targetX = -pointerRef.current.y * 0.35;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, dt * 3);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, dt * 3);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.28;
    }
  });

  return (
    <Float speed={1.7} rotationIntensity={0.22} floatIntensity={0.4}>
      <group ref={groupRef}>
        <mesh>
          <torusKnotGeometry args={[0.85, 0.24, 128, 24]} />
          <meshStandardMaterial
            color="#81C4B5"
            emissive="#4F9A8A"
            emissiveIntensity={0.18}
            roughness={0.22}
            metalness={0.55}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.018, 16, 90]} />
          <meshStandardMaterial color="#132A26" roughness={0.25} metalness={0.5} />
        </mesh>

        <mesh rotation={[-Math.PI / 3.2, -0.35, 0]}>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshBasicMaterial color="#589D8E" wireframe transparent opacity={0.26} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Contact3DBeacon() {
  const pointerRef = useRef({ x: 0, y: 0 });

  return (
    <div
      className="w-full h-full"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
    >
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 4.8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 5, 4]} intensity={1.6} color="#FFFFFF" />
        <pointLight position={[-4, -2, 3]} intensity={1.1} color="#81C4B5" />
        <pointLight position={[3, 2, -2]} intensity={0.95} color="#B6DBD2" />

        <BeaconCore pointerRef={pointerRef} />

        <Sparkles count={24} scale={4.6} size={2} speed={0.32} opacity={0.5} color="#4F9A8A" />
      </Canvas>
    </div>
  );
}
