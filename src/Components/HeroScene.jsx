import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const LiquidSculpture = ({ darkMode, paused }) => {
  const meshRef = useRef(null);
  const haloRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((state, delta) => {
    if (paused) return;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    if (meshRef.current) {
      meshRef.current.rotation.y += dt * 0.12;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        pointer.current.y * 0.3 + Math.sin(t * 0.35) * 0.12,
        0.04
      );
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        -pointer.current.x * 0.22,
        0.04
      );
      meshRef.current.position.y = Math.sin(t * 0.65) * 0.12;
    }

    if (haloRef.current) {
      haloRef.current.rotation.z += dt * 0.08;
      haloRef.current.rotation.x = Math.PI / 2.25 + Math.sin(t * 0.28) * 0.08;
    }
  });

  const bodyColor = darkMode ? '#1c1816' : '#e4dacb';
  const emissiveColor = darkMode ? '#3b2416' : '#c9b194';
  const ringColor = darkMode ? '#d8b98a' : '#9c6b3f';

  return (
    <group scale={1.18}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.55, 128, 128]} />
        <MeshDistortMaterial
          color={bodyColor}
          emissive={emissiveColor}
          emissiveIntensity={darkMode ? 0.35 : 0.15}
          roughness={darkMode ? 0.14 : 0.24}
          metalness={darkMode ? 0.96 : 0.72}
          distort={0.36}
          speed={paused ? 0 : 1.35}
        />
      </mesh>

      {/* Delicate floating sculptural halo */}
      <mesh ref={haloRef}>
        <torusGeometry args={[2.32, 0.011, 24, 160]} />
        <meshStandardMaterial
          color={ringColor}
          metalness={0.95}
          roughness={0.18}
          transparent
          opacity={darkMode ? 0.65 : 0.55}
        />
      </mesh>
    </group>
  );
};

const HeroScene = ({ darkMode, paused }) => {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <ambientLight intensity={darkMode ? 0.45 : 0.85} />
      <directionalLight
        position={[5, 6, 4]}
        intensity={darkMode ? 2.4 : 2.1}
        color={darkMode ? '#f5dcc0' : '#fff7eb'}
      />
      <pointLight
        position={[-5, -2, 3]}
        intensity={darkMode ? 3.2 : 1.6}
        color={darkMode ? '#e86f4a' : '#d68c64'}
      />
      <pointLight
        position={[4, -4, -2]}
        intensity={darkMode ? 2.0 : 1.2}
        color={darkMode ? '#d8b98a' : '#9c6b3f'}
      />
      <LiquidSculpture darkMode={darkMode} paused={paused} />
    </Canvas>
  );
};

export default HeroScene;
