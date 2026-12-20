import React, { useEffect, useState } from 'react';
import { markGateSeen } from '../utils/gate';
import './Royal.css';

/* Grand palace-gate reveal: two carved doors part on first visit.
   Never blocks interaction (pointer-events none). `play` is decided once by App. */
export default function GateReveal({ play }) {
  const [phase, setPhase] = useState(play ? 'closed' : 'done');

  useEffect(() => {
    if (!play) return undefined;
    markGateSeen();
    const open = window.setTimeout(() => setPhase('open'), 450);
    const finish = window.setTimeout(() => setPhase('done'), 2500);
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(finish);
    };
  }, [play]);

  if (phase === 'done') return null;

  return (
    <div className={`gate-reveal ${phase === 'open' ? 'is-open' : ''}`} aria-hidden="true">
      <div className="gate-door gate-door-left">
        <div className="gate-door-lattice" />
      </div>
      <div className="gate-door gate-door-right">
        <div className="gate-door-lattice" />
      </div>
      <div className="gate-seam" />
      <div className="gate-crest">
        <span>HASTINAPUR</span>
      </div>
    </div>
  );
}
