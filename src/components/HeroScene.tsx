import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Points, PointMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField() {
  const count = 1800;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // distribute in a sphere shell
      const r = 6 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const ref = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
    ref.current.rotation.x += delta * 0.01;
    // subtle parallax with mouse
    const mx = state.pointer.x * 0.3;
    const my = state.pointer.y * 0.3;
    ref.current.position.x += (mx * 1.2 - ref.current.position.x) * 0.04;
    ref.current.position.y += (my * 1.2 - ref.current.position.y) * 0.04;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#3B82F6"
        size={0.035}
        sizeAttenuation
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  );
}

function FloatingLaptop() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.3) * 0.25 + state.pointer.x * 0.4;
    group.current.rotation.x = Math.cos(t * 0.2) * 0.08 - state.pointer.y * 0.2;
  });

  // base dimensions
  const w = 2.4;
  const h = 1.5;
  const d = 0.12;

  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.6}>
      <group ref={group} rotation={[-0.2, 0.4, 0]} position={[0, 0, 0]}>
        {/* screen */}
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial
            color="#0B1120"
            metalness={0.7}
            roughness={0.25}
            emissive="#3B82F6"
            emissiveIntensity={0.15}
          />
        </mesh>
        {/* glowing screen face */}
        <mesh position={[0, 0.6, d / 2 + 0.001]}>
          <planeGeometry args={[w - 0.18, h - 0.18]} />
          <meshBasicMaterial color="#06B6D4" toneMapped={false} />
        </mesh>
        {/* keyboard base */}
        <mesh position={[0, -0.18, 0.7]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[w, 0.05, 1.2]} />
          <meshStandardMaterial color="#111827" metalness={0.6} roughness={0.4} />
        </mesh>
        {/* trackpad */}
        <mesh position={[0, -0.14, 1.1]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[0.8, 0.02, 0.5]} />
          <meshStandardMaterial color="#1f2937" metalness={0.5} roughness={0.5} />
        </mesh>
        {/* glow ring underneath */}
        <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.4, 1.8, 64]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.18} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  );
}

function GeometricShapes() {
  const shapesRef = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (shapesRef.current) {
      shapesRef.current.rotation.y += delta * 0.05;
      shapesRef.current.children.forEach((c, i) => {
        c.rotation.x += delta * (0.2 + i * 0.05);
        c.rotation.z += delta * (0.1 + i * 0.03);
      });
    }
  });

  return (
    <group ref={shapesRef}>
      <mesh position={[3.2, 1.8, -2]}>
        <icosahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color="#8B5CF6"
          metalness={0.6}
          roughness={0.3}
          emissive="#8B5CF6"
          emissiveIntensity={0.3}
          wireframe
        />
      </mesh>
      <mesh position={[-3.4, -1.4, -1]}>
        <torusGeometry args={[0.4, 0.14, 16, 48]} />
        <meshStandardMaterial
          color="#06B6D4"
          metalness={0.7}
          roughness={0.25}
          emissive="#06B6D4"
          emissiveIntensity={0.25}
        />
      </mesh>
      <mesh position={[2.6, -1.8, 1]}>
        <octahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial
          color="#10B981"
          metalness={0.6}
          roughness={0.3}
          emissive="#10B981"
          emissiveIntensity={0.25}
        />
      </mesh>
      <mesh position={[-2.8, 1.6, 1.5]}>
        <dodecahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color="#3B82F6"
          metalness={0.6}
          roughness={0.3}
          emissive="#3B82F6"
          emissiveIntensity={0.3}
          wireframe
        />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#3B82F6" />
      <pointLight position={[-5, -3, 2]} intensity={1} color="#8B5CF6" />
      <pointLight position={[0, 3, -4]} intensity={0.8} color="#06B6D4" />

      <ParticleField />
      <FloatingLaptop />
      <GeometricShapes />
      <Sparkles
        count={50}
        scale={10}
        size={2}
        speed={0.3}
        opacity={0.5}
        color="#94A3B8"
      />
    </Canvas>
  );
}
