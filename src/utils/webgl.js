import { useEffect, useState } from 'react';

// Shared high-frequency telemetry object read inside R3F useFrame at 60fps without triggering React re-renders
export const sceneTelemetry = {
  scrollProgress: 0,
  activeChapter: 0,
  pointerX: 0,
  pointerY: 0,
  pulseEnergy: 0,
  activeSkillCategory: 0,
};

export function triggerScenePulse(strength = 1) {
  sceneTelemetry.pulseEnergy = Math.min(2.2, sceneTelemetry.pulseEnergy + strength);
}

export function setActiveSkillTelemetry(categoryIndex) {
  sceneTelemetry.activeSkillCategory = categoryIndex;
}

export function detectWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}
