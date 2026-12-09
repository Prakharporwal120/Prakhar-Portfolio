import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function ArchitectureCluster({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const satOneRef = useRef<THREE.Mesh>(null);
  const satTwoRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetY = pointerRef.current.x * 0.55 + t * 0.18;
      const targetX = -pointerRef.current.y * 0.35;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, dt * 3);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, dt * 3);
    }
    if (ringOneRef.current) ringOneRef.current.rotation.z += dt * 0.3;
    if (ringTwoRef.current) ringTwoRef.current.rotation.z -= dt * 0.22;
    if (satOneRef.current) {
      satOneRef.current.position.x = Math.cos(t * 0.9) * 1.82;
      satOneRef.current.position.z = Math.sin(t * 0.9) * 1.82;
    }
    if (satTwoRef.current) {
      satTwoRef.current.position.x = Math.cos(-t * 0.7 + 2) * 2.02;
      satTwoRef.current.position.y = Math.sin(-t * 0.7 + 2) * 1.1;
    }
  });

  return (
    <Float speed={1.7} rotationIntensity={0.25} floatIntensity={0.4}>
      <group ref={groupRef}>
        {/* Core burnt-orange / copper dodecahedron */}
        <mesh>
          <dodecahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#F97316"
            emissive="#EA580C"
            emissiveIntensity={0.28}
            roughness={0.22}
            metalness={0.68}
          />
        </mesh>

        {/* Wireframe outer geodesic shell */}
        <mesh scale={1.38}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#FDBA74" wireframe transparent opacity={0.34} />
        </mesh>

        {/* Orbital rings */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <torusGeometry args={[1.82, 0.016, 16, 90]} />
          <meshBasicMaterial color="#F97316" transparent opacity={0.7} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.1, -0.35, 0]}>
          <torusGeometry args={[2.02, 0.012, 16, 90]} />
          <meshBasicMaterial color="#FDBA74" transparent opacity={0.55} />
        </mesh>

        {/* Orbiting node satellites */}
        <mesh ref={satOneRef} position={[1.82, 0, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#FDBA74" emissive="#FB923C" emissiveIntensity={0.9} />
        </mesh>

        <mesh ref={satTwoRef} position={[-1.4, 0.7, 0.8]}>
          <octahedronGeometry args={[0.13, 0]} />
          <meshStandardMaterial color="#F97316" emissive="#EA580C" emissiveIntensity={0.85} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Projects3DOrb() {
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
        camera={{ position: [0, 0, 5.1], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 5, 4]} intensity={1.45} color="#FFF7ED" />
        <pointLight position={[-4, -2, 3]} intensity={1.5} color="#F97316" />
        <pointLight position={[3, 2, -2]} intensity={1.25} color="#FB923C" />

        <ArchitectureCluster pointerRef={pointerRef} />

        <Sparkles count={28} scale={5} size={2} speed={0.35} opacity={0.6} color="#FDBA74" />
      </Canvas>
    </div>
  );
}
