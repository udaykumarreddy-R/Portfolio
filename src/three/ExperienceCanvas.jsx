import React, { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneTelemetry } from '../utils/webgl';

function seeded(index, salt = 1) {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const EMBER_COUNT = 260;
const EMBER_BASE = (() => {
  const arr = new Float32Array(EMBER_COUNT * 4); // x, y, z, speed
  for (let i = 0; i < EMBER_COUNT; i += 1) {
    arr[i * 4] = (seeded(i, 1) - 0.5) * 22;
    arr[i * 4 + 1] = (seeded(i, 2) - 0.5) * 14;
    arr[i * 4 + 2] = -3 - seeded(i, 3) * 9;
    arr[i * 4 + 3] = 0.12 + seeded(i, 4) * 0.34;
  }
  return arr;
})();

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback || null;
    return this.props.children;
  }
}

/* Drifting golden embers rising like sparks from palace lamps */
function GoldenEmbers() {
  const pointsRef = useRef(null);
  const positions = useMemo(() => new Float32Array(EMBER_COUNT * 3), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pts = pointsRef.current;
    if (!pts) return;
    const attr = pts.geometry.attributes.position;
    for (let i = 0; i < EMBER_COUNT; i += 1) {
      const bx = EMBER_BASE[i * 4];
      const by = EMBER_BASE[i * 4 + 1];
      const bz = EMBER_BASE[i * 4 + 2];
      const sp = EMBER_BASE[i * 4 + 3];
      const rise = (by + 7 + t * sp * 1.4) % 14;
      attr.array[i * 3] = bx + Math.sin(t * 0.4 + i) * 0.28;
      attr.array[i * 3 + 1] = rise - 7;
      attr.array[i * 3 + 2] = bz;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={EMBER_COUNT} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        color="#e8c85a"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* A vast, slow Sudarshan-style chakra turning far behind the palace */
function RoyalChakra() {
  const groupRef = useRef(null);
  const { size } = useThree();

  const spokeGeo = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 24; i += 1) {
      const a = (i / 24) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * 1.1, Math.sin(a) * 1.1, 0), new THREE.Vector3(Math.cos(a) * 4.6, Math.sin(a) * 4.6, 0));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const g = groupRef.current;
    if (!g) return;
    g.rotation.z += dt * 0.035;
    const mobile = size.width < 860;
    g.position.x = THREE.MathUtils.damp(g.position.x, mobile ? 0 : 0, 3, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, 0.4 - sceneTelemetry.scrollProgress * 1.2, 3, dt);
    g.scale.setScalar(mobile ? 0.62 : 1);
  });

  return (
    <group ref={groupRef} position={[0, 0.4, -9]}>
      {[4.7, 4.2, 2.6, 1.1].map((r, i) => (
        <mesh key={`chakra-ring-${r}`}>
          <torusGeometry args={[r, i === 0 ? 0.045 : 0.022, 10, 128]} />
          <meshBasicMaterial color="#d4af37" transparent opacity={i === 0 ? 0.2 : 0.13} />
        </mesh>
      ))}
      <lineSegments geometry={spokeGeo}>
        <lineBasicMaterial color="#d4af37" transparent opacity={0.13} />
      </lineSegments>
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return (
          <mesh key={`chakra-bead-${i}`} position={[Math.cos(a) * 4.7, Math.sin(a) * 4.7, 0]}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshBasicMaterial color="#e8c85a" transparent opacity={0.3} />
          </mesh>
        );
      })}
    </group>
  );
}

function ParallaxRig() {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 6));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    target.current.set(sceneTelemetry.pointerX * 0.5, sceneTelemetry.pointerY * 0.3, 6);
    camera.position.lerp(target.current, 1 - Math.exp(-2.6 * dt));
    camera.lookAt(0, 0, -4);
  });

  return null;
}

export default function ExperienceCanvas({ fallback }) {
  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div className="webgl-stage" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6], fov: 50, near: 0.1, far: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#140c08']} />
          <fog attach="fog" args={['#140c08', 6, 20]} />
          <ParallaxRig />
          <RoyalChakra />
          <GoldenEmbers />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
