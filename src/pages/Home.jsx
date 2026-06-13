import { Link } from 'react-router-dom';
import ImpactCounter from '../components/ImpactCounter';
import {
  IconBox, IconZap, IconHome, IconLeaf, IconArrowRight, IconTrendUp, IconFire, IconTarget, IconHeart,
} from '../components/Icons';
import { getDonationsByCity, getSheltersByCity } from '../utils/localStorage';
import { estimateMeals, estimatePounds, CO2_PER_LB } from '../utils/aiScoring';
import { useApp } from '../context/AppContext';
import { getCity, cityLabel } from '../utils/cities';

function computeStats(city) {
  const donations = getDonationsByCity(city);
  const shelters = getSheltersByCity(city);
  const claimed = donations.filter((d) => d.claimedBy);
  const base = { meals: shelters.length * 1240 + 380, pounds: shelters.length * 620 + 190 };
  const meals = base.meals + claimed.reduce((s, d) => s + estimateMeals(d.quantity, d.unit), 0);
  const pounds = base.pounds + claimed.reduce((s, d) => s + estimatePounds(d.quantity, d.unit), 0);
  return { meals, pounds, shelters: shelters.length, co2: Math.round(pounds * CO2_PER_LB) };
}

const STEPS = [
  {
    Icon: IconBox,
    step: '01',
    title: 'Post surplus food',
    text: 'Restaurants and stores list what they have — food type, quantity, dietary tags, and when it expires. Under a minute.',
  },
  {
    Icon: IconZap,
    step: '02',
    title: 'AI ranks and matches',
    text: "Our engine scores every donation by urgency and dietary fit, then ranks it for each shelter's specific residents.",
  },
  {
    Icon: IconHome,
    step: '03',
    title: 'Shelter claims it',
    text: 'Shelters see a ranked feed and claim the best match in one click. Food gets eaten, not thrown out.',
  },
];

const STATS_STRIP = [
  { value: '40%', label: 'of US food is wasted' },
  { value: '1 in 8', label: 'Americans face food insecurity' },
  { value: '8%', label: 'of emissions from food waste' },
];

export default function Home() {
  const { city, user } = useApp();
  const stats = computeStats(city);
  const meta = getCity(city);

  return (
    <div className="bg-[#f4f8f5]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-950 via-ink-900 to-emerald-950">
        {/* Organic leaf / growth pattern — represents fresh, rescued food */}
        <div className="absolute inset-0 opacity-[0.10] bg-leaf-pattern" />
        {/* Warm vignette so the bottom grounds nicely */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
        {/* Soft ambient glows */}
        <div className="absolute -top-24 right-[-80px] w-[680px] h-[480px] bg-brand-500/25 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-100px] left-[-60px] w-[480px] h-[360px] bg-emerald-600/15 blur-[140px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 py-16 sm:py-24 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-10 items-center">
          {/* Left — copy */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs text-stone-300 font-medium mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              {user?.name ? `Welcome back, ${user.name.split(' ')[0]} · ` : ''}{cityLabel(city)}
            </div>

            <h1 className="font-display font-semibold text-white text-balance text-5xl sm:text-6xl lg:text-[4.5rem] leading-[0.98] tracking-tight">
              No good food <span className="text-brand-400 italic">goes&nbsp;to&nbsp;waste</span> when someone's hungry.
            </h1>

            <p className="mt-6 text-lg text-stone-400 max-w-xl leading-relaxed">
              Plateful connects surplus food from restaurants and stores directly
              to nearby shelters — matched by AI in seconds, not days.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/donor"
                className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-500 text-white font-bold text-base hover:bg-brand-400 transition-all shadow-lg shadow-brand-900/40 hover:-translate-y-0.5"
              >
                I Have Food to Donate
                <IconArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/shelter"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white font-bold text-base hover:bg-white/15 transition-all"
              >
                I Run a Shelter
              </Link>
            </div>

            {/* Stats strip */}
            <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-4">
              {STATS_STRIP.map(({ value, label }) => (
                <div key={label}>
                  <div className="font-display font-semibold text-2xl text-brand-400">{value}</div>
                  <div className="text-xs text-stone-500 mt-0.5 max-w-[140px]">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — image */}
          <div className="relative animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="absolute -inset-3 bg-gradient-to-tr from-brand-500/20 to-transparent blur-2xl rounded-[2rem]" />
            <div className="relative rounded-[1.75rem] overflow-hidden ring-1 ring-white/15 shadow-2xl shadow-black/50">
              <img
                src="/hero-charity.png"
                alt="Volunteers handing a box of rescued fresh food to a family"
                className="w-full h-[420px] sm:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent" />
            </div>

            {/* Floating live badge */}
            <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink-950/70 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              Live in {cityLabel(city)}
            </div>

            {/* Floating impact card */}
            <div className="absolute -bottom-5 -left-5 sm:-left-8 bg-white rounded-2xl shadow-2xl shadow-black/30 p-4 pr-6 flex items-center gap-3.5 animate-slide-up">
              <div className="w-11 h-11 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center">
                <IconFire className="w-5 h-5 text-brand-600" />
              </div>
              <div>
                <div className="font-display font-semibold text-2xl text-stone-900 leading-none tabular-nums">
                  {stats.meals.toLocaleString()}
                </div>
                <div className="text-xs text-stone-500 mt-1 font-medium">meals rescued so far</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-px flex-1 bg-stone-200 max-w-[40px]" />
          <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">How it works</span>
        </div>
        <h2 className="font-display font-semibold text-4xl sm:text-5xl text-stone-900 mb-12 tracking-tight">
          From surplus to served,<br className="hidden sm:block" /> in minutes.
        </h2>

        <div className="grid sm:grid-cols-3 gap-6">
          {STEPS.map(({ Icon, step, title, text }) => (
            <div key={step} className="card p-8 hover:shadow-card-hover transition-shadow group">
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center group-hover:bg-brand-100 transition-colors">
                  <Icon className="w-6 h-6 text-brand-600" />
                </div>
                <span className="text-4xl font-black text-stone-100">{step}</span>
              </div>
              <h3 className="font-bold text-stone-900 text-lg mb-2">{title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI explainer */}
      <section className="bg-ink-800 py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">The AI Layer</span>
              <h2 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-white leading-[1.05] tracking-tight">
                Not a chatbot. A logistics intelligence engine.
              </h2>
              <p className="mt-4 text-stone-400 leading-relaxed">
                Every donation gets scored in real-time using two signals — urgency and dietary fit.
                Change your shelter's profile and watch the entire feed re-rank instantly.
              </p>
              <Link to="/shelter" className="mt-8 btn-primary inline-flex">
                See it in action <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {[
                {
                  Icon: IconZap,
                  label: 'Urgency Score',
                  desc: 'Computed from time-to-expiry. Salmon plates expiring in 2 hours score 10/10. Canned goods score 1/10. Critical food surfaces first.',
                  tag: '0–10',
                  color: 'text-amber-300 bg-amber-900/30 border-amber-800',
                },
                {
                  Icon: IconTarget,
                  label: 'Dietary Match',
                  desc: "Cross-references each donation's tags against a shelter's resident needs. Halal food goes to shelters that need Halal — automatically.",
                  tag: '0–100%',
                  color: 'text-sky-300 bg-sky-900/30 border-sky-800',
                },
                {
                  Icon: IconTrendUp,
                  label: 'Priority Score',
                  desc: 'Combined: (urgency × 60%) + (match × 40%). The single number that ranks the entire feed — updated live as donations come in.',
                  tag: 'Combined',
                  color: 'text-brand-300 bg-brand-900/30 border-brand-800',
                },
              ].map(({ Icon, label, desc, tag, color }) => (
                <div key={label} className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-white text-sm">{label}</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${color}`}>{tag}</span>
                    </div>
                    <p className="text-stone-400 text-xs leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact counters */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
          <div>
            <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Live Impact · {cityLabel(city)}</span>
            <h2 className="font-display font-semibold text-4xl text-stone-900 mt-1 tracking-tight">Every claim counts.</h2>
          </div>
          <Link to="/impact" className="flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
            Full dashboard <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <ImpactCounter Icon={IconFire}   value={stats.meals}    label="Meals Rescued" />
          <ImpactCounter Icon={IconBox}    value={stats.pounds}   label="Pounds of Food Saved" />
          <ImpactCounter Icon={IconHome}   value={stats.shelters} label="Active Shelters" />
          <ImpactCounter Icon={IconLeaf}   value={stats.co2}      label="CO₂ Avoided (lbs)" />
        </div>
      </section>

      {/* Mission banner */}
      <section className="max-w-7xl mx-auto px-5 pb-20">
        <div className="rounded-3xl bg-ink-900 p-10 sm:p-14 relative overflow-hidden">
          <div className="absolute -bottom-20 -right-10 w-[360px] h-[360px] bg-brand-500/15 blur-[120px] rounded-full" />
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-brand-400 uppercase tracking-widest">
              <IconHeart className="w-4 h-4" /> Why we're doing this
            </span>
            <h2 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-white leading-[1.05] tracking-tight">
              We waste enough food to feed everyone who's hungry.
            </h2>
            <p className="mt-4 text-stone-400 leading-relaxed">
              Hunger isn't a supply problem — it's a logistics problem. Learn why we built Plateful
              and the impact we're chasing.
            </p>
            <Link to="/mission" className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 text-white font-bold hover:bg-brand-400 transition-all">
              Read our mission <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-emerald-900/10 bg-white">
        <div className="max-w-7xl mx-auto px-5 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-400">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-white ring-1 ring-black/5 flex items-center justify-center overflow-hidden">
              <img src="/plateful-logo.png" alt="Plateful logo" className="w-full h-full object-contain" />
            </span>
            <span className="font-display font-semibold text-base text-stone-800">Plateful</span>
            <span>— No good food goes to waste.</span>
          </div>
          <span>Built for STEMINATE Hacks 2026</span>
        </div>
      </footer>
    </div>
  );
}
