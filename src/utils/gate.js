const SEEN_KEY = 'hastinapur-gate-seen';

/* Decide synchronously whether the gate reveal will play on this visit. */
export function shouldPlayGate(reducedMotion) {
  if (typeof window === 'undefined' || reducedMotion) return false;
  try {
    return !window.sessionStorage.getItem(SEEN_KEY);
  } catch {
    return false;
  }
}

export function markGateSeen() {
  try {
    window.sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* storage unavailable */
  }
}
