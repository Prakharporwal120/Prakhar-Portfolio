import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function WarmSculptureCluster({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetY = pointerRef.current.x * 0.5 + state.clock.elapsedTime * 0.2;
      const targetX = -pointerRef.current.y * 0.35;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, dt * 3);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, dt * 3);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 0.32;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= dt * 0.24;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.28} floatIntensity={0.45}>
      <group ref={groupRef}>
        {/* Primary warm champagne-amber crystal */}
        <mesh>
          <octahedronGeometry args={[1.15, 0]} />
          <meshStandardMaterial
            color="#D97706"
            emissive="#B45309"
            emissiveIntensity={0.14}
            roughness={0.2}
            metalness={0.62}
          />
        </mesh>

        {/* Outer geometric warm-bronze wireframe prism */}
        <mesh scale={1.36}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#92400E" wireframe transparent opacity={0.22} />
        </mesh>

        {/* Orbiting warm bronze & champagne rings */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.8, 0.3, 0]}>
          <torusGeometry args={[1.72, 0.022, 16, 80]} />
          <meshStandardMaterial color="#B45309" roughness={0.22} metalness={0.75} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.4, -0.4, 0]}>
          <torusGeometry args={[1.95, 0.015, 16, 80]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.22} metalness={0.65} />
        </mesh>

        {/* Floating warm pearl & terracotta spheres */}
        <mesh position={[1.45, 0.7, 0.3]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#1C1917" roughness={0.25} metalness={0.45} />
        </mesh>
        <mesh position={[-1.4, -0.65, 0.4]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#D97706" roughness={0.2} metalness={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Experience3DBackdrop() {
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
        camera={{ position: [0, 0, 5], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 6, 4]} intensity={1.65} color="#FFFBEB" />
        <pointLight position={[-4, -2, 3]} intensity={1.0} color="#F59E0B" />
        <pointLight position={[3, 2, -2]} intensity={0.85} color="#FDE68A" />

        <WarmSculptureCluster pointerRef={pointerRef} />

        <Sparkles count={22} scale={4.5} size={2} speed={0.3} opacity={0.45} color="#B45309" />
      </Canvas>
    </div>
  );
}
