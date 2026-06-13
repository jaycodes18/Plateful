import { useEffect, useRef, useState } from 'react';

export default function ImpactCounter({ value, label, Icon, suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const frame = useRef(null);

  useEffect(() => {
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplay(Math.round(value * eased));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [value]);

  return (
    <div className="card p-6 flex flex-col gap-3 hover:shadow-card-hover transition-shadow">
      <div className="w-10 h-10 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center">
        <Icon className="w-5 h-5 text-brand-600" />
      </div>
      <div>
        <div className="text-3xl font-black text-stone-900 tracking-tight tabular-nums">
          {display.toLocaleString()}{suffix}
        </div>
        <div className="text-sm text-stone-500 mt-0.5 font-medium">{label}</div>
      </div>
    </div>
  );
}
