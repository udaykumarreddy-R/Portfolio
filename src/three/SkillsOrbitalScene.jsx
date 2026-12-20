import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function createBadgeTexture(label, accentColor, isSelected) {
  const canvas = document.createElement('canvas');
  const width = 384;
  const height = 88;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, width, height);

  ctx.font = '600 24px "JetBrains Mono", monospace';
  const textMetrics = ctx.measureText(label);
  const pillW = Math.min(width - 16, Math.max(136, textMetrics.width + 48));
  const pillH = 54;
  const x = (width - pillW) / 2;
  const y = (height - pillH) / 2;
  const r = 27;

  ctx.beginPath();
  ctx.roundRect(x, y, pillW, pillH, r);
  ctx.fillStyle = isSelected ? 'rgba(20, 12, 8, 0.96)' : 'rgba(20, 12, 8, 0.88)';
  ctx.fill();

  ctx.lineWidth = isSelected ? 3 : 1.75;
  ctx.strokeStyle = isSelected ? accentColor : 'rgba(226, 232, 240, 0.26)';
  ctx.stroke();

  ctx.fillStyle = isSelected ? '#ffffff' : '#cbd5e1';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, width / 2, height / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function SkillNodeSprite({ label, accent, isSelected, onClick }) {
  const texture = useMemo(
    () => createBadgeTexture(label, accent, isSelected),
    [label, accent, isSelected]
  );

  useEffect(() => {
    return () => {
      if (texture) texture.dispose();
    };
  }, [texture]);

  if (!texture) return null;

  return (
    <sprite
      position={[0, 0.36, 0]}
      scale={isSelected ? [1.72, 0.39, 1] : [1.56, 0.36, 1]}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function OrbitalCluster({ category, selectedSkillIndex, onSelectSkill }) {
  const { size } = useThree();
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const orbitRadius = size.width < 360 ? 1.56 : 1.92;

  const nodes = useMemo(() => {
    const count = category.skills.length;
    return category.skills.map((skill, idx) => {
      const angle = (idx / count) * Math.PI * 2;
      const y = (idx % 2 === 0 ? 1 : -1) * 0.44;
      return {
        skill,
        idx,
        pos: [Math.cos(angle) * orbitRadius, y, Math.sin(angle) * orbitRadius],
      };
    });
  }, [category, orbitRadius]);

  const linesGeometry = useMemo(() => {
    const points = [];
    nodes.forEach((n) => {
      points.push(new THREE.Vector3(0, 0, 0));
      points.push(new THREE.Vector3(n.pos[0], n.pos[1], n.pos[2]));
    });
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [nodes]);

  useEffect(() => {
    return () => {
      linesGeometry.dispose();
    };
  }, [linesGeometry]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.18;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += dt * 0.35;
      coreRef.current.rotation.y -= dt * 0.45;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Category Hub */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[0.48, 0]} />
        <meshStandardMaterial
          color="#24160f"
          emissive={category.accent}
          emissiveIntensity={0.55}
          metalness={0.85}
          roughness={0.2}
          flatShading
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[orbitRadius, 0.012, 12, 96]} />
        <meshBasicMaterial color={category.accent} transparent opacity={0.32} />
      </mesh>

      <lineSegments geometry={linesGeometry}>
        <lineBasicMaterial color={category.accent} transparent opacity={0.28} />
      </lineSegments>

      {nodes.map(({ skill, idx, pos }) => {
        const isSelected = selectedSkillIndex === idx;
        return (
          <group key={skill.name} position={pos}>
            <mesh
              scale={isSelected ? 1.35 : 1}
              onClick={(e) => {
                e.stopPropagation();
                onSelectSkill(idx);
              }}
            >
              <octahedronGeometry args={[0.17, 0]} />
              <meshStandardMaterial
                color={isSelected ? category.accent : '#3a2415'}
                emissive={category.accent}
                emissiveIntensity={isSelected ? 0.9 : 0.38}
                metalness={0.8}
                roughness={0.22}
              />
            </mesh>
            <SkillNodeSprite
              label={skill.name}
              accent={category.accent}
              isSelected={isSelected}
              onClick={() => onSelectSkill(idx)}
            />
          </group>
        );
      })}
    </group>
  );
}

export default function SkillsOrbitalScene({ category, selectedSkillIndex, onSelectSkill }) {
  return (
    <div
      className="skills-orbital-canvas"
      role="region"
      aria-label={`Interactive 3D visualization for ${category.title}`}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.35, 5.4], fov: 44 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 4]} intensity={1.4} color="#ffffff" />
        <pointLight position={[0, 0, 2]} intensity={1.3} color={category.accent} />

        <OrbitalCluster
          category={category}
          selectedSkillIndex={selectedSkillIndex}
          onSelectSkill={onSelectSkill}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.65}
          minPolarAngle={Math.PI * 0.24}
          maxPolarAngle={Math.PI * 0.72}
        />
      </Canvas>
      <div className="orbital-caption">
        <span>DRAG TO ORBIT · TAP ANY 3D NODE TO INSPECT</span>
      </div>
    </div>
  );
}
