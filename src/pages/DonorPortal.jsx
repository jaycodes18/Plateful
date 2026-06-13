import { useState } from 'react';
import { Link } from 'react-router-dom';
import DonationCard from '../components/DonationCard';
import { useToast } from '../components/ToastContext';
import { addDonation, getDonations } from '../utils/localStorage';
import { DIETARY_TAGS, CATEGORIES } from '../utils/mockData';
import { IconPlus } from '../components/Icons';
import { useApp } from '../context/AppContext';
import { getCity, cityLabel, randomSpot } from '../utils/cities';

const EMPTY_FORM = {
  donorName: '', foodName: '', category: CATEGORIES[0],
  quantity: '', unit: 'servings', tags: [],
  expiry: '', address: '', pickupStart: '', pickupEnd: '', phone: '',
};

export default function DonorPortal() {
  const showToast = useToast();
  const { city, user } = useApp();
  const meta = getCity(city);
  const [form, setForm] = useState(() => ({
    ...EMPTY_FORM,
    donorName: user?.role === 'donor' ? user.name : '',
  }));
  const [sessionIds, setSessionIds] = useState([]);
  const [posted, setPosted] = useState(null);
  const [, setRefresh] = useState(0);

  const donations = getDonations();
  const myDonations = donations.filter((d) => sessionIds.includes(d.id));

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const toggleTag = (tag) =>
    setForm((p) => ({
      ...p,
      tags: p.tags.includes(tag) ? p.tags.filter((t) => t !== tag) : [...p.tags, tag],
    }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const donation = {
      id: `donation-${Date.now()}`,
      city,
      ...form,
      quantity: Number(form.quantity),
      postedAt: new Date().toISOString(),
      claimedBy: null,
      ...randomSpot(city),
    };
    addDonation(donation);
    setSessionIds((p) => [donation.id, ...p]);
    setForm({ ...EMPTY_FORM, donorName: form.donorName });
    setPosted(donation);
    showToast(`Donation posted in ${meta.name}! Shelters are being notified.`);
    setRefresh((n) => n + 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      {/* Page header */}
      <div className="mb-8">
        <p className="text-xs font-bold text-brand-600 uppercase tracking-widest mb-1">Donor Portal · {cityLabel(city)}</p>
        <h1 className="text-3xl font-black text-stone-900">Post surplus food</h1>
        <p className="text-stone-500 mt-1.5 text-sm">
          Our AI routes your donation to the shelter that needs it most — based on urgency and dietary fit.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_420px] gap-8 items-start">
        {/* Form */}
        <form onSubmit={handleSubmit} className="card p-8 space-y-5">
          <h2 className="font-bold text-stone-900 text-lg">Donation details</h2>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="label">Your name / organization</label>
              <input required className="input" placeholder="e.g. Spice Garden Restaurant"
                value={form.donorName} onChange={set('donorName')} />
            </div>
            <div>
              <label className="label">Food description</label>
              <input required className="input" placeholder="e.g. Pasta Primavera, Bread Rolls"
                value={form.foodName} onChange={set('foodName')} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-1">
              <label className="label">Category</label>
              <select className="input" value={form.category} onChange={set('category')}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Quantity</label>
              <input required type="number" min="1" className="input" value={form.quantity} onChange={set('quantity')} />
            </div>
            <div>
              <label className="label">Unit</label>
              <select className="input" value={form.unit} onChange={set('unit')}>
                <option value="servings">servings</option>
                <option value="lbs">lbs</option>
                <option value="items">items</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label">Dietary tags</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {DIETARY_TAGS.map((tag) => (
                <label key={tag} className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all select-none ${
                  form.tags.includes(tag)
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                }`}>
                  <input type="checkbox" className="sr-only" checked={form.tags.includes(tag)} onChange={() => toggleTag(tag)} />
                  {tag}
                </label>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="label">Expires at</label>
              <input required type="datetime-local" className="input" value={form.expiry} onChange={set('expiry')} />
            </div>
            <div>
              <label className="label">Contact phone</label>
              <input required type="tel" className="input" placeholder="(212) 555-0148"
                value={form.phone} onChange={set('phone')} />
            </div>
          </div>

          <div>
            <label className="label">Pickup address</label>
            <input required className="input" placeholder={`e.g. 212 Main St, ${meta.name}, ${meta.state}`}
              value={form.address} onChange={set('address')} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Pickup window — start</label>
              <input required type="time" className="input" value={form.pickupStart} onChange={set('pickupStart')} />
            </div>
            <div>
              <label className="label">Pickup window — end</label>
              <input required type="time" className="input" value={form.pickupEnd} onChange={set('pickupEnd')} />
            </div>
          </div>

          <button type="submit" className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 active:scale-[0.99] transition-all">
            <IconPlus className="w-4 h-4" />
            Post Donation in {meta.name}
          </button>
        </form>

        {/* My donations sidebar */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-stone-900">Your Active Donations</h2>
            {myDonations.length > 0 && (
              <span className="text-xs font-semibold text-stone-400 bg-stone-100 px-2.5 py-1 rounded-lg">
                {myDonations.length} posted
              </span>
            )}
          </div>
          {myDonations.length === 0 ? (
            <div className="card p-10 flex flex-col items-center text-center gap-3 border-dashed">
              <div className="w-12 h-12 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center">
                <IconPlus className="w-5 h-5 text-stone-300" />
              </div>
              <p className="font-semibold text-stone-600 text-sm">No donations yet this session</p>
              <p className="text-xs text-stone-400">Fill in the form and post your first donation — it takes under a minute.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {myDonations.map((donation) => (
                <DonationCard key={donation.id} donation={donation} view="donor" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Posted confirmation */}
      {posted && (
        <div className="fixed inset-0 z-[3000] bg-black/60 flex items-center justify-center px-4"
          onClick={() => setPosted(null)}>
          <div className="animate-slide-up bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}>
            <div className="bg-ink-900 px-8 py-7">
              <div className="w-12 h-12 rounded-full bg-brand-500 flex items-center justify-center mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-2xl text-white">Donation posted!</h3>
              <p className="text-stone-400 text-sm mt-1">
                Our AI is notifying nearby shelters in {meta.name}, ranked by urgency and dietary fit.
              </p>
            </div>
            <div className="px-8 py-6 space-y-3">
              {[
                { label: 'Food', value: `${posted.foodName} (${posted.quantity} ${posted.unit})` },
                { label: 'Category', value: posted.category },
                { label: 'Pickup', value: `${posted.pickupStart} – ${posted.pickupEnd}` },
                { label: 'Address', value: posted.address },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-3 text-sm">
                  <span className="font-semibold text-stone-500 w-24 shrink-0">{label}</span>
                  <span className="text-stone-900 font-medium">{value}</span>
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button onClick={() => setPosted(null)}
                  className="flex-1 py-3 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 transition-colors">
                  Post another
                </button>
                <Link to="/map"
                  className="flex-1 text-center py-3 rounded-xl border border-stone-200 text-stone-700 font-bold hover:bg-stone-50 transition-colors">
                  View on map
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
