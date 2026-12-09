import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface NeuralSphereProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isCompact: boolean;
}

function NeuralCore({ pointerRef, isCompact }: NeuralSphereProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1.52, isCompact ? 1 : 2);
    const pos = ico.attributes.position;
    const unique = new Map<string, [number, number, number]>();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!unique.has(key)) {
        unique.set(key, [x, y, z]);
      }
    }
    ico.dispose();
    return Array.from(unique.values());
  }, [isCompact]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetY = pointerRef.current.x * 0.45 + state.clock.elapsedTime * 0.14;
      const targetX = -pointerRef.current.y * 0.35;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, dt * 3);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, dt * 3);
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += dt * 0.25;
      ringOneRef.current.rotation.x = Math.PI / 2.6 + Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= dt * 0.18;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.22;
      innerRef.current.rotation.z += dt * 0.12;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.22} floatIntensity={0.45}>
      <group ref={groupRef}>
        {/* Translucent glass-like core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#3B82F6"
            emissiveIntensity={0.35}
            roughness={0.22}
            metalness={0.65}
            transparent
            opacity={0.86}
          />
        </mesh>

        {/* Outer geodesic wireframe lattice */}
        <mesh>
          <icosahedronGeometry args={[1.52, isCompact ? 1 : 2]} />
          <meshBasicMaterial color="#3B82F6" wireframe transparent opacity={0.32} />
        </mesh>

        {/* Secondary fine neural shell */}
        <mesh rotation={[0.4, 0.7, 0]}>
          <icosahedronGeometry args={[1.76, 1]} />
          <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.18} />
        </mesh>

        {/* Vertex synaptic nodes */}
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[idx % 4 === 0 ? 0.048 : 0.032, 12, 12]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#67E8F9' : idx % 2 === 0 ? '#8B5CF6' : '#3B82F6'}
              emissive={idx % 3 === 0 ? '#67E8F9' : '#8B5CF6'}
              emissiveIntensity={0.85}
            />
          </mesh>
        ))}

        {/* Orbiting synaptic rings */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <torusGeometry args={[2.08, 0.012, 12, 96]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.48} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.2, -0.35, 0]}>
          <torusGeometry args={[2.28, 0.009, 12, 96]} />
          <meshBasicMaterial color="#67E8F9" transparent opacity={0.55} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroCanvas({ isCompact }: { isCompact: boolean }) {
  const pointerRef = useRef({ x: 0, y: 0 });

  return (
    <div
      className="w-full h-full relative"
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
        dpr={[1, isCompact ? 1.25 : 1.75]}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 4]} intensity={1.35} color="#EEF2FF" />
        <pointLight position={[-4, -2, 3]} intensity={1.5} color="#8B5CF6" />
        <pointLight position={[3, 2, -2]} intensity={1.2} color="#3B82F6" />

        <NeuralCore pointerRef={pointerRef} isCompact={isCompact} />

        <Sparkles
          count={isCompact ? 24 : 48}
          scale={5.2}
          size={2.2}
          speed={0.35}
          opacity={0.65}
          color="#8B5CF6"
        />
      </Canvas>
    </div>
  );
}
