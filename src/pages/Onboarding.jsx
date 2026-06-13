import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CITIES } from '../utils/cities';
import { IconArrowRight, IconCheck, IconPin, IconUsers } from '../components/Icons';

const ROLES = [
  { id: 'donor',   title: 'I have food to donate',  desc: 'Restaurant, grocer, caterer or event with surplus food.' },
  { id: 'shelter', title: 'I run / help a shelter',  desc: 'Shelter, food bank or community kitchen that feeds people.' },
];

export default function Onboarding() {
  const { login } = useApp();
  const [step, setStep] = useState(0);
  const [account, setAccount] = useState({ name: '', email: '', password: '', confirm: '', role: 'donor' });
  const [cityId, setCityId] = useState('');
  const [error, setError] = useState('');

  const set = (f) => (e) => setAccount({ ...account, [f]: e.target.value });

  const validateAccount = () => {
    if (!account.name.trim()) return 'Please enter your name or organization.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(account.email)) return 'Please enter a valid email address.';
    if (account.password.length < 6) return 'Password must be at least 6 characters.';
    if (account.password !== account.confirm) return 'Passwords do not match.';
    return '';
  };

  const nextFromAccount = (e) => {
    e.preventDefault();
    const err = validateAccount();
    if (err) { setError(err); return; }
    setError('');
    setStep(1);
  };

  const finish = () => {
    if (!cityId) { setError('Pick the city you operate in.'); return; }
    login({
      name: account.name.trim(),
      email: account.email.trim(),
      role: account.role,
      city: cityId,
    });
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-[1.05fr_1fr]">
      {/* Brand / mission panel */}
      <aside className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden bg-gradient-to-br from-ink-950 via-ink-900 to-emerald-950">
        <div className="absolute inset-0 opacity-[0.10] bg-leaf-pattern" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-brand-500/25 blur-[140px] rounded-full" />

        <div className="relative flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-white flex items-center justify-center overflow-hidden shadow-lg">
            <img src="/plateful-logo.png" alt="Plateful logo" className="w-full h-full object-contain p-0.5" />
          </span>
          <span className="text-white font-display font-semibold text-2xl tracking-tight">Plateful</span>
        </div>

        <div className="relative max-w-md">
          <div className="mb-7 rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl shadow-black/40">
            <img src="/hero-charity.png" alt="Volunteers sharing rescued food" className="w-full h-44 object-cover" />
          </div>
          <h1 className="text-4xl font-display font-semibold text-white leading-[1.05]">
            No good food<br /><span className="text-brand-400 italic">goes to waste.</span>
          </h1>
          <p className="mt-5 text-stone-400 leading-relaxed">
            Plateful uses AI to route surplus food from restaurants and stores to the
            nearby shelter that needs it most — in minutes, not days.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              'Post surplus food in under a minute',
              'AI ranks every donation by urgency + dietary fit',
              'Shelters claim the best match in one click',
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm text-stone-300">
                <span className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0">
                  <IconCheck className="w-3 h-3 text-brand-400" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative grid grid-cols-3 gap-4">
          {[['40%', 'US food wasted'], ['1 in 8', 'face hunger'], ['8%', 'of emissions']].map(([v, l]) => (
            <div key={l}>
              <div className="text-2xl font-black text-brand-400">{v}</div>
              <div className="text-xs text-stone-500 mt-0.5">{l}</div>
            </div>
          ))}
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center bg-[#f4f8f5] px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <span className="w-9 h-9 rounded-xl bg-white ring-1 ring-black/5 flex items-center justify-center overflow-hidden">
              <img src="/plateful-logo.png" alt="Plateful logo" className="w-full h-full object-contain p-0.5" />
            </span>
            <span className="font-display font-semibold text-2xl tracking-tight text-stone-900">Plateful</span>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-7">
            {['Create account', 'Choose location'].map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  i < step ? 'bg-brand-600 text-white'
                  : i === step ? 'bg-brand-600 text-white'
                  : 'bg-stone-200 text-stone-400'
                }`}>
                  {i < step ? <IconCheck className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span className={`text-xs font-semibold ${i === step ? 'text-stone-900' : 'text-stone-400'}`}>{label}</span>
                {i === 0 && <span className="w-6 h-px bg-stone-200" />}
              </div>
            ))}
          </div>

          {step === 0 && (
            <form onSubmit={nextFromAccount} className="card p-7">
              <h2 className="text-2xl font-black text-stone-900">Create your account</h2>
              <p className="text-sm text-stone-500 mt-1 mb-6">Join the food rescue network. It's free.</p>

              <div className="space-y-4">
                <div>
                  <label className="label">Name or organization</label>
                  <input className="input" placeholder="e.g. Spice Garden Kitchen" value={account.name} onChange={set('name')} />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input className="input" type="email" placeholder="you@example.com" value={account.email} onChange={set('email')} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Password</label>
                    <input className="input" type="password" placeholder="••••••••" value={account.password} onChange={set('password')} />
                  </div>
                  <div>
                    <label className="label">Confirm</label>
                    <input className="input" type="password" placeholder="••••••••" value={account.confirm} onChange={set('confirm')} />
                  </div>
                </div>

                <div>
                  <label className="label">I am a…</label>
                  <div className="grid gap-2.5">
                    {ROLES.map((r) => (
                      <label key={r.id} className={`cursor-pointer flex items-start gap-3 rounded-xl border p-3.5 transition-all ${
                        account.role === r.id ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-400/20' : 'border-stone-200 hover:border-stone-300'
                      }`}>
                        <input type="radio" name="role" className="sr-only" checked={account.role === r.id} onChange={() => setAccount({ ...account, role: r.id })} />
                        <span className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          account.role === r.id ? 'border-brand-600' : 'border-stone-300'
                        }`}>
                          {account.role === r.id && <span className="w-2 h-2 rounded-full bg-brand-600" />}
                        </span>
                        <span>
                          <span className="block text-sm font-bold text-stone-800">{r.title}</span>
                          <span className="block text-xs text-stone-500 mt-0.5">{r.desc}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {error && <p className="text-sm text-red-600 mt-4 font-medium">{error}</p>}

              <button type="submit" className="w-full mt-6 flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 active:scale-[0.99] transition-all">
                Continue <IconArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {step === 1 && (
            <div className="card p-7">
              <h2 className="text-2xl font-black text-stone-900">Where do you operate?</h2>
              <p className="text-sm text-stone-500 mt-1 mb-6">
                We'll show donations and shelters near you. You can switch cities anytime.
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                {CITIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { setCityId(c.id); setError(''); }}
                    className={`text-left rounded-xl border p-4 transition-all ${
                      cityId === c.id ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-400/20' : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <IconPin className={`w-4 h-4 ${cityId === c.id ? 'text-brand-600' : 'text-stone-400'}`} />
                      <span className="font-bold text-sm text-stone-900">{c.name}</span>
                    </div>
                    <span className="text-xs text-stone-500 mt-1 block">{c.state}</span>
                  </button>
                ))}
              </div>

              {error && <p className="text-sm text-red-600 mt-4 font-medium">{error}</p>}

              <div className="flex items-center gap-3 mt-6">
                <button onClick={() => setStep(0)} className="px-5 py-3 rounded-xl border border-stone-200 text-stone-600 font-semibold text-sm hover:bg-stone-50">
                  Back
                </button>
                <button onClick={finish} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 active:scale-[0.99] transition-all">
                  Enter Plateful <IconArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          <p className="text-center text-xs text-stone-400 mt-6 flex items-center justify-center gap-1.5">
            <IconUsers className="w-3.5 h-3.5" /> Built for STEMINATE Hacks 2026 — a food-rescue demo.
          </p>
        </div>
      </main>
    </div>
  );
}
