import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// 1. PADMA-CHAKRAVYUHA (5-Tier Concentric Interrupted Labyrinth for Atlas PMS)
function ChakravyuhaFormation({ layerCount, activeLayer, onSelectLayer }) {
  const ringsRef = useRef([]);
  const coreRef = useRef(null);
  const lotusCageRef = useRef(null);
  const packetRef = useRef(null);

  const tiers = useMemo(() => {
    const count = Math.max(3, layerCount);
    return Array.from({ length: count }, (_, idx) => {
      const radius = 2.15 - idx * 0.34;
      const z = -0.24 + idx * 0.13;
      const speed = (idx % 2 === 0 ? 1 : -1) * (0.18 + idx * 0.07);
      return { idx, radius, z, speed, arc: Math.PI * 0.78 };
    });
  }, [layerCount]);

  const spiralCurve = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 40; i += 1) {
      const u = i / 40;
      const r = THREE.MathUtils.lerp(2.2, 0.2, u);
      const a = u * Math.PI * 3.1;
      const z = THREE.MathUtils.lerp(-0.24, 0.32, u);
      pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, z));
    }
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  const spiralGeo = useMemo(() => new THREE.TubeGeometry(spiralCurve, 64, 0.011, 6, false), [spiralCurve]);

  useEffect(() => {
    return () => spiralGeo.dispose();
  }, [spiralGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    ringsRef.current.forEach((grp, idx) => {
      if (!grp) return;
      const isSelected = activeLayer === idx;
      grp.rotation.z += dt * tiers[idx].speed * (isSelected ? 1.6 : 1);
      const targetScale = isSelected ? 1.045 : 1.0;
      grp.scale.setScalar(THREE.MathUtils.damp(grp.scale.x, targetScale, 6, dt));
    });

    if (coreRef.current) {
      coreRef.current.rotation.z += dt * 0.55;
      coreRef.current.rotation.x += dt * 0.3;
    }
    if (lotusCageRef.current) {
      lotusCageRef.current.rotation.z -= dt * 0.32;
    }
    if (packetRef.current) {
      const u = (t * 0.26) % 1;
      packetRef.current.position.copy(spiralCurve.getPointAt(u));
    }
  });

  return (
    <group rotation={[-0.48, -0.22, 0]}>
      {/* Spiraling Golden Ingress Path */}
      <mesh geometry={spiralGeo}>
        <meshBasicMaterial color="#e2a84b" transparent opacity={0.32} />
      </mesh>
      <mesh ref={packetRef}>
        <sphereGeometry args={[0.055, 14, 14]} />
        <meshBasicMaterial color="#E8C85A" />
      </mesh>

      {/* Central Sanctum Core */}
      <group position={[0, 0, 0.34]}>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial
            color="#18130d"
            emissive="#D4AF37"
            emissiveIntensity={0.62}
            metalness={0.88}
            roughness={0.18}
            flatShading
          />
        </mesh>
        <mesh ref={lotusCageRef} rotation={[0, 0, Math.PI / 4]}>
          <dodecahedronGeometry args={[0.48, 0]} />
          <meshStandardMaterial
            color="#f3c677"
            emissive="#e2a84b"
            emissiveIntensity={0.35}
            wireframe
            transparent
            opacity={0.52}
          />
        </mesh>
      </group>

      {/* 5 Stepped Chakravyuha Labyrinth Tiers */}
      {tiers.map((tier) => {
        const isSelected = activeLayer === tier.idx;
        const primaryColor = isSelected ? '#f3c677' : '#64748b';
        const signalColor = isSelected ? '#D4AF37' : '#e2a84b';

        return (
          <group
            key={`vyuha-ring-${tier.idx}`}
            position={[0, 0, tier.z]}
            rotation={[0, 0, tier.idx * 0.7]}
            ref={(el) => {
              ringsRef.current[tier.idx] = el;
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectLayer(tier.idx);
            }}
          >
            <mesh rotation={[0, 0, 0.1]}>
              <torusGeometry args={[tier.radius, isSelected ? 0.028 : 0.018, 14, 72, tier.arc]} />
              <meshStandardMaterial
                color={primaryColor}
                emissive={isSelected ? '#e2a84b' : '#000000'}
                emissiveIntensity={isSelected ? 0.45 : 0}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
            <mesh rotation={[0, 0, Math.PI + 0.1]}>
              <torusGeometry args={[tier.radius, isSelected ? 0.028 : 0.018, 14, 72, tier.arc]} />
              <meshStandardMaterial
                color={primaryColor}
                emissive={isSelected ? '#e2a84b' : '#000000'}
                emissiveIntensity={isSelected ? 0.45 : 0}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
            {/* Gateway Pillar Nodes */}
            <mesh position={[tier.radius, 0, 0]}>
              <octahedronGeometry args={[isSelected ? 0.085 : 0.06, 0]} />
              <meshBasicMaterial color={signalColor} />
            </mesh>
            <mesh position={[-tier.radius, 0, 0]}>
              <octahedronGeometry args={[isSelected ? 0.085 : 0.06, 0]} />
              <meshBasicMaterial color={isSelected ? '#C9965A' : '#cbd5e1'} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// 2. VAJRA-BANDHA (4 Interlocked Diamond Yantra Gates for Atlas Homestays Atomic OTP & Payment Lock)
function VajraDiamondFormation({ layerCount, activeLayer, onSelectLayer }) {
  const gatesRef = useRef([]);
  const coreRef = useRef(null);

  const gates = useMemo(() => {
    const count = Math.max(3, layerCount);
    return Array.from({ length: count }, (_, idx) => ({
      idx,
      radius: 2.05 - idx * 0.38,
      z: -0.22 + idx * 0.16,
      rotOffset: (idx * Math.PI) / 4,
    }));
  }, [layerCount]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    gatesRef.current.forEach((grp, idx) => {
      if (!grp) return;
      const dir = idx % 2 === 0 ? 1 : -1;
      grp.rotation.z += dt * 0.16 * dir;
    });
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.65;
      coreRef.current.rotation.x += dt * 0.4;
    }
  });

  return (
    <group rotation={[-0.45, 0.25, 0]}>
      <mesh ref={coreRef} position={[0, 0, 0.36]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#24160f"
          emissive="#C9965A"
          emissiveIntensity={0.65}
          metalness={0.85}
          roughness={0.16}
          flatShading
        />
      </mesh>

      {gates.map((gate) => {
        const isSelected = activeLayer === gate.idx;
        return (
          <group
            key={`vajra-gate-${gate.idx}`}
            position={[0, 0, gate.z]}
            rotation={[0, 0, gate.rotOffset]}
            ref={(el) => {
              gatesRef.current[gate.idx] = el;
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectLayer(gate.idx);
            }}
          >
            {/* 4-sided precision diamond torus (radialSegments=12, tubularSegments=4 creates a sharp architectural square/diamond!) */}
            <mesh>
              <torusGeometry args={[gate.radius, isSelected ? 0.032 : 0.019, 12, 4]} />
              <meshStandardMaterial
                color={isSelected ? '#f3c677' : '#94a3b8'}
                emissive={isSelected ? '#D4AF37' : '#3a2415'}
                emissiveIntensity={isSelected ? 0.6 : 0.15}
                metalness={0.9}
                roughness={0.18}
              />
            </mesh>
            {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((cornerAngle) => (
              <mesh
                key={`corner-${gate.idx}-${cornerAngle}`}
                position={[
                  Math.cos(cornerAngle) * gate.radius,
                  Math.sin(cornerAngle) * gate.radius,
                  0,
                ]}
              >
                <octahedronGeometry args={[isSelected ? 0.085 : 0.055, 0]} />
                <meshBasicMaterial color={isSelected ? '#D4AF37' : '#e2a84b'} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

// 3. TRI-MANDALA (Tri-Sector Hierarchical Relational Formation for Institutional Student CRM)
function TriMandalaFormation({ layerCount, activeLayer, onSelectLayer }) {
  const outerGroupRef = useRef(null);
  const vaultRef = useRef(null);

  const pillars = useMemo(() => {
    const count = Math.max(3, layerCount);
    return Array.from({ length: count }, (_, idx) => {
      const angle = (idx / count) * Math.PI * 2;
      return {
        idx,
        angle,
        x: Math.cos(angle) * 1.65,
        y: Math.sin(angle) * 1.65,
      };
    });
  }, [layerCount]);

  const spokeGeo = useMemo(() => {
    const pts = [];
    pillars.forEach((p) => {
      pts.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(p.x, p.y, 0));
    });
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [pillars]);

  useEffect(() => {
    return () => spokeGeo.dispose();
  }, [spokeGeo]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (outerGroupRef.current) {
      outerGroupRef.current.rotation.z += dt * 0.2;
    }
    if (vaultRef.current) {
      vaultRef.current.rotation.y += dt * 0.45;
    }
  });

  return (
    <group rotation={[-0.52, -0.18, 0]} ref={outerGroupRef}>
      {/* Central Normalized MySQL Relational Sanctum */}
      <mesh ref={vaultRef} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.48, 0.48, 0.42, 6]} />
        <meshStandardMaterial
          color="#131926"
          emissive="#e2a84b"
          emissiveIntensity={0.48}
          metalness={0.86}
          roughness={0.2}
          flatShading
        />
      </mesh>

      {/* Concentric Hexagonal Mandala Perimeter Rings */}
      <mesh>
        <torusGeometry args={[1.65, 0.018, 12, 6]} />
        <meshStandardMaterial color="#e2a84b" metalness={0.88} roughness={0.22} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 6]}>
        <torusGeometry args={[2.08, 0.013, 12, 6]} />
        <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.28} />
      </mesh>

      <lineSegments geometry={spokeGeo}>
        <lineBasicMaterial color="#e2a84b" transparent opacity={0.4} />
      </lineSegments>

      {pillars.map((p) => {
        const isSelected = activeLayer === p.idx;
        return (
          <group
            key={`mandala-node-${p.idx}`}
            position={[p.x, p.y, isSelected ? 0.16 : 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectLayer(p.idx);
            }}
          >
            <mesh scale={isSelected ? 1.32 : 1}>
              <dodecahedronGeometry args={[0.24, 0]} />
              <meshStandardMaterial
                color={isSelected ? '#D4AF37' : '#3a2415'}
                emissive={isSelected ? '#D4AF37' : '#C9965A'}
                emissiveIntensity={isSelected ? 0.85 : 0.35}
                metalness={0.85}
                roughness={0.2}
                flatShading
              />
            </mesh>
            <mesh>
              <ringGeometry args={[0.34, 0.365, 6]} />
              <meshBasicMaterial
                color={isSelected ? '#f3c677' : '#64748b'}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// 4. VEGA-CHAKRA (12-Spoke High-Velocity Precision Wheel for Reactive Food Ordering Engine)
function VegaChakraFormation({ layerCount, activeLayer, onSelectLayer }) {
  const wheelRef = useRef(null);
  const innerHubRef = useRef(null);

  const spokesGeo = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0),
        new THREE.Vector3(Math.cos(a) * 2.02, Math.sin(a) * 2.02, 0)
      );
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useEffect(() => {
    return () => spokesGeo.dispose();
  }, [spokesGeo]);

  const rings = useMemo(() => {
    const count = Math.max(3, layerCount);
    return Array.from({ length: count }, (_, idx) => ({
      idx,
      radius: 2.02 - idx * 0.56,
    }));
  }, [layerCount]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (wheelRef.current) {
      wheelRef.current.rotation.z -= dt * 0.42;
    }
    if (innerHubRef.current) {
      innerHubRef.current.rotation.z += dt * 0.85;
    }
  });

  return (
    <group rotation={[-0.44, 0.22, 0]}>
      <group ref={wheelRef}>
        <lineSegments geometry={spokesGeo}>
          <lineBasicMaterial color="#e2a84b" transparent opacity={0.38} />
        </lineSegments>

        {/* 12 Outer Rim Precision Teeth / Nodes */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh
              key={`rim-tooth-${i}`}
              position={[Math.cos(a) * 2.08, Math.sin(a) * 2.08, 0]}
              rotation={[0, 0, a]}
            >
              <octahedronGeometry args={[0.075, 0]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#D4AF37' : '#f3c677'} />
            </mesh>
          );
        })}

        {rings.map((r) => {
          const isSelected = activeLayer === r.idx;
          return (
            <mesh
              key={`chakra-ring-${r.idx}`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectLayer(r.idx);
              }}
            >
              <torusGeometry args={[r.radius, isSelected ? 0.032 : 0.018, 16, 96]} />
              <meshStandardMaterial
                color={isSelected ? '#f3c677' : '#94a3b8'}
                emissive={isSelected ? '#D4AF37' : '#000000'}
                emissiveIntensity={isSelected ? 0.65 : 0}
                metalness={0.9}
                roughness={0.18}
              />
            </mesh>
          );
        })}
      </group>

      <mesh ref={innerHubRef}>
        <icosahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color="#16120c"
          emissive="#D4AF37"
          emissiveIntensity={0.7}
          metalness={0.88}
          roughness={0.18}
          flatShading
        />
      </mesh>
    </group>
  );
}

export default function VyuhaProjectStage({ project, activeLayer, onSelectLayer }) {
  const layerCount = project.architecture ? project.architecture.length : 4;

  const renderFormation = () => {
    switch (project.formationType) {
      case 'chakravyuha':
        return (
          <ChakravyuhaFormation
            layerCount={layerCount}
            activeLayer={activeLayer}
            onSelectLayer={onSelectLayer}
          />
        );
      case 'vajra':
        return (
          <VajraDiamondFormation
            layerCount={layerCount}
            activeLayer={activeLayer}
            onSelectLayer={onSelectLayer}
          />
        );
      case 'mandala':
        return (
          <TriMandalaFormation
            layerCount={layerCount}
            activeLayer={activeLayer}
            onSelectLayer={onSelectLayer}
          />
        );
      case 'chakra':
      default:
        return (
          <VegaChakraFormation
            layerCount={layerCount}
            activeLayer={activeLayer}
            onSelectLayer={onSelectLayer}
          />
        );
    }
  };

  return (
    <div
      className="vyuha-3d-canvas-wrap"
      role="region"
      aria-label={`Interactive 3D architectural formation for ${project.title}`}
    >
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 5.7], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[5, 6, 5]} intensity={1.65} color="#fff3db" />
        <directionalLight position={[-5, -4, 3]} intensity={0.95} color="#C9965A" />
        <pointLight position={[0, 0, 2.5]} intensity={1.55} color="#D4AF37" />

        {renderFormation()}

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.65}
          minPolarAngle={Math.PI * 0.2}
          maxPolarAngle={Math.PI * 0.8}
        />
      </Canvas>
    </div>
  );
}
