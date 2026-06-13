import { Link } from 'react-router-dom';

export default function Logo({ to = '/', dark = false, size = 'md', className = '' }) {
  const dim = size === 'lg' ? 'w-11 h-11' : size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const text = size === 'lg' ? 'text-2xl' : 'text-xl';

  const inner = (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className={`${dim} rounded-xl bg-white shadow-sm ring-1 ring-black/5 flex items-center justify-center overflow-hidden shrink-0`}>
        <img src="/plateful-logo.png" alt="Plateful logo" className="w-full h-full object-contain p-0.5" />
      </span>
      <span className={`font-display font-semibold tracking-tight ${text} ${dark ? 'text-white' : 'text-stone-900'}`}>
        Plateful
      </span>
    </span>
  );

  if (!to) return inner;
  return <Link to={to} className="shrink-0">{inner}</Link>;
}
