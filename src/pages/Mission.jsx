import { Link } from 'react-router-dom';
import {
  IconLeaf, IconFire, IconUsers, IconArrowRight, IconZap, IconTarget,
  IconHome, IconBox, IconCheck, IconTrendUp,
} from '../components/Icons';

const PROBLEM = [
  { value: '40%', label: 'of all food in the US is thrown away', sub: '~80 billion pounds every year.' },
  { value: '1 in 8', label: 'Americans don\'t know where their next meal comes from', sub: 'including millions of children.' },
  { value: '8%', label: 'of global greenhouse gas emissions come from wasted food', sub: 'rotting in landfills releases methane.' },
];

const WHY = [
  {
    Icon: IconZap,
    title: 'The food already exists',
    text: 'Restaurants, grocers and caterers throw out perfectly good food every single night — not because no one needs it, but because there\'s no fast way to get it to them before it spoils.',
  },
  {
    Icon: IconTarget,
    title: 'Timing is everything',
    text: 'A tray of hot meals is a gift at 8pm and trash at midnight. Existing donation systems run on phone calls and spreadsheets that are far too slow for food that expires in hours.',
  },
  {
    Icon: IconHome,
    title: 'Shelters are stretched thin',
    text: 'Shelters and food banks spend hours chasing down donations. They need the right food — Halal, vegan, gluten-free — for the people they actually serve, not whatever happens to show up.',
  },
];

const HOW = [
  { Icon: IconBox,  title: 'Donors post surplus',   text: 'Food type, quantity, dietary tags and expiry — in under a minute.' },
  { Icon: IconZap,  title: 'AI ranks every match',  text: 'Each donation is scored by urgency and dietary fit for every shelter nearby.' },
  { Icon: IconHome, title: 'Shelters claim it',     text: 'Shelters see a ranked feed and claim the best match in one click.' },
  { Icon: IconLeaf, title: 'Food gets eaten',       text: 'People are fed, waste is avoided, and emissions are cut. Everyone wins.' },
];

export default function Mission() {
  return (
    <div className="bg-[#f4f8f5]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-950 via-ink-900 to-emerald-950">
        <div className="absolute inset-0 opacity-[0.10] bg-leaf-pattern" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[340px] bg-brand-500/25 blur-[140px] rounded-full" />
        <div className="relative max-w-4xl mx-auto px-5 py-24 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs text-stone-300 font-medium mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
            Why we built Plateful
          </div>
          <h1 className="font-display font-semibold text-5xl sm:text-7xl text-white leading-[1.0] tracking-tight">
            We waste enough food to<br />
            <span className="text-brand-400 italic">feed everyone who's hungry.</span>
          </h1>
          <p className="mt-6 text-lg text-stone-400 max-w-2xl mx-auto leading-relaxed">
            Hunger isn't a food-supply problem — it's a logistics problem. Plateful exists to
            close the gap between food that's about to be thrown away and people who need it tonight.
          </p>
        </div>
      </section>

      {/* Image band */}
      <section className="max-w-6xl mx-auto px-5 -mt-12 relative z-10">
        <div className="rounded-[1.75rem] overflow-hidden ring-1 ring-emerald-900/10 shadow-2xl shadow-emerald-900/10">
          <img
            src="/hero-charity.png"
            alt="Volunteers handing rescued fresh food to a family at a community food bank"
            className="w-full h-64 sm:h-80 object-cover object-center"
          />
        </div>
      </section>

      {/* The problem */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-px flex-1 bg-stone-200 max-w-[40px]" />
          <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">The problem</span>
        </div>
        <h2 className="font-display font-semibold text-4xl sm:text-5xl text-stone-900 mb-10 tracking-tight">Two broken realities, side by side.</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {PROBLEM.map(({ value, label, sub }) => (
            <div key={label} className="card p-8">
              <div className="text-5xl font-black text-brand-600">{value}</div>
              <p className="font-bold text-stone-900 mt-4 leading-snug">{label}</p>
              <p className="text-sm text-stone-500 mt-2">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why this matters */}
      <section className="bg-white border-y border-emerald-900/10 py-20">
        <div className="max-w-7xl mx-auto px-5">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest">Why it happens</span>
          <h2 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-stone-900 mb-12 leading-[1.05] tracking-tight">
            Good food gets wasted for<br className="hidden sm:block" /> avoidable reasons.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {WHY.map(({ Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-emerald-900/10 p-7 hover:shadow-card-hover transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-brand-600" />
                </div>
                <h3 className="font-bold text-stone-900 text-lg mb-2">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our answer */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest">Our answer</span>
        <h2 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-stone-900 mb-12 leading-[1.05] tracking-tight">
          Turn surplus into supper, automatically.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW.map(({ Icon, title, text }, i) => (
            <div key={title} className="card p-7 relative">
              <span className="absolute top-6 right-6 text-3xl font-black text-stone-100">0{i + 1}</span>
              <div className="w-11 h-11 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center mb-5">
                <Icon className="w-5 h-5 text-brand-600" />
              </div>
              <h3 className="font-bold text-stone-900 mb-2">{title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-ink-900 py-20">
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">What we believe</span>
            <h2 className="mt-3 font-display font-semibold text-4xl sm:text-5xl text-white leading-[1.05] tracking-tight">
              Feeding people should be<br />the easiest thing in the world.
            </h2>
            <p className="mt-4 text-stone-400 leading-relaxed">
              Every meal rescued is a person fed, a dollar saved, and a little less carbon in the air.
              We measure our success in plates filled — not downloads.
            </p>
            <Link to="/donor" className="mt-8 btn-primary inline-flex">
              Start rescuing food <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {[
              { Icon: IconUsers, label: 'Dignity first', desc: 'The people we serve deserve good, appropriate food — matched to their dietary needs, every time.' },
              { Icon: IconFire,  label: 'Speed saves food', desc: 'Food expires in hours. We optimize for minutes-to-match, because slow help is no help.' },
              { Icon: IconTrendUp, label: 'Measurable impact', desc: 'Meals, pounds, and CO₂ avoided — tracked live so impact is never just a feeling.' },
            ].map(({ Icon, label, desc }) => (
              <div key={label} className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm mb-1">{label}</div>
                  <p className="text-stone-400 text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-5 py-20 text-center">
        <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center mx-auto mb-6">
          <IconLeaf className="w-6 h-6" stroke="white" />
        </div>
        <h2 className="font-display font-semibold text-4xl sm:text-5xl text-stone-900 tracking-tight">Join us. No good food goes to waste.</h2>
        <p className="text-stone-500 mt-4 max-w-xl mx-auto">
          Whether you have food to give or people to feed, you can start in the next sixty seconds.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/donor" className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 transition-all">
            I have food to donate <IconArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/shelter" className="flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-brand-600 text-brand-700 font-bold hover:bg-brand-50 transition-all">
            I run a shelter
          </Link>
        </div>
      </section>
    </div>
  );
}
