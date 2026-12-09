import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function Designer3DCluster({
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
        {/* Primary glossy indigo crystal */}
        <mesh>
          <octahedronGeometry args={[1.15, 0]} />
          <meshStandardMaterial
            color="#6366F1"
            emissive="#4F46E5"
            emissiveIntensity={0.18}
            roughness={0.18}
            metalness={0.55}
          />
        </mesh>

        {/* Outer geometric wireframe prism */}
        <mesh scale={1.36}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#0284C7" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Orbiting designer torus rings */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.8, 0.3, 0]}>
          <torusGeometry args={[1.72, 0.022, 16, 80]} />
          <meshStandardMaterial color="#4F46E5" roughness={0.2} metalness={0.7} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.4, -0.4, 0]}>
          <torusGeometry args={[1.95, 0.015, 16, 80]} />
          <meshStandardMaterial color="#0EA5E9" roughness={0.2} metalness={0.65} />
        </mesh>

        {/* Floating accent spheres */}
        <mesh position={[1.45, 0.7, 0.3]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#10B981" roughness={0.2} metalness={0.4} />
        </mesh>
        <mesh position={[-1.4, -0.65, 0.4]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#8B5CF6" roughness={0.2} metalness={0.4} />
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
        <ambientLight intensity={1.15} />
        <directionalLight position={[4, 6, 4]} intensity={1.6} color="#FFFFFF" />
        <pointLight position={[-4, -2, 3]} intensity={1.1} color="#818CF8" />
        <pointLight position={[3, 2, -2]} intensity={0.9} color="#38BDF8" />

        <Designer3DCluster pointerRef={pointerRef} />

        <Sparkles count={22} scale={4.5} size={2} speed={0.3} opacity={0.45} color="#4F46E5" />
      </Canvas>
    </div>
  );
}
