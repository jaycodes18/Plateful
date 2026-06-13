import { useEffect, useRef, useState } from 'react';
import DonationCard from '../components/DonationCard';
import { useToast } from '../components/ToastContext';
import {
  getDonationsByCity, getSheltersByCity, claimDonation,
  getShelterProfile, saveShelterProfile,
} from '../utils/localStorage';
import {
  calcUrgencyScore, calcDietaryMatch, calcPriorityScore,
} from '../utils/aiScoring';
import { DIETARY_TAGS, CATEGORIES } from '../utils/mockData';
import { IconFilter, IconPhone, IconPin, IconX } from '../components/Icons';
import { useApp } from '../context/AppContext';
import { getCity, cityLabel } from '../utils/cities';

function defaultProfileForCity(city, user) {
  const first = getSheltersByCity(city)[0];
  const meta = getCity(city);
  return {
    name: user?.role === 'shelter' ? user.name : (first?.name || 'Local Shelter'),
    address: first?.address || `${meta.name}, ${meta.state}`,
    residents: first?.residents || 80,
    tags: first?.tags || ['Halal', 'Gluten-Free'],
  };
}

export default function ShelterPortal() {
  const showToast = useToast();
  const { city, user } = useApp();
  const [profile, setProfile] = useState(() => getShelterProfile() || defaultProfileForCity(city, user));
  const [profileOpen, setProfileOpen] = useState(false);
  const [filters, setFilters] = useState({ category: 'All', minMatch: 0, urgency: 'All' });
  const [claimedModal, setClaimedModal] = useState(null);
  const [, setRefresh] = useState(0);

  useEffect(() => { saveShelterProfile(profile); }, [profile]);

  // When the user switches city, point at that city's shelter for matching.
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    setProfile(defaultProfileForCity(city, user));
  }, [city]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleTag = (tag) =>
    setProfile((p) => ({
      ...p,
      tags: p.tags.includes(tag) ? p.tags.filter((t) => t !== tag) : [...p.tags, tag],
    }));

  const scored = getDonationsByCity(city)
    .filter((d) => !d.claimedBy)
    .map((donation) => {
      const urgency  = calcUrgencyScore(donation.expiry);
      const match    = calcDietaryMatch(donation.tags, profile.tags);
      const priority = calcPriorityScore(urgency, match);
      return { donation, urgency, match, priority };
    })
    .filter(({ donation, urgency, match }) => {
      if (filters.category !== 'All' && donation.category !== filters.category) return false;
      if (match < filters.minMatch) return false;
      if (filters.urgency === 'High (8+)'   && urgency < 8) return false;
      if (filters.urgency === 'Medium (5–7)'&& (urgency < 5 || urgency > 7)) return false;
      if (filters.urgency === 'Low (1–4)'   && urgency > 4) return false;
      return true;
    })
    .sort((a, b) => b.priority - a.priority);

  const handleClaim = (donation) => {
    const claimed = claimDonation(donation.id, profile.name);
    if (claimed) { setClaimedModal(claimed); showToast(`Claimed "${claimed.foodName}"!`); setRefresh((n) => n + 1); }
  };

  const hasFilters = filters.category !== 'All' || filters.minMatch > 0 || filters.urgency !== 'All';

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-bold text-brand-600 uppercase tracking-widest mb-1">Shelter Portal · {cityLabel(city)}</p>
        <h1 className="text-3xl font-black text-stone-900">Available donations</h1>
        <p className="text-stone-500 mt-1.5 text-sm">
          Ranked by AI for <span className="font-semibold text-stone-700">{profile.name}</span> — highest priority first.
        </p>
      </div>

      {/* Profile card */}
      <div className="card mb-6 overflow-hidden">
        <button
          onClick={() => setProfileOpen((o) => !o)}
          className="w-full flex items-center justify-between px-6 py-4 hover:bg-stone-50 transition-colors text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-brand-600">
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
              </svg>
            </div>
            <div>
              <p className="font-bold text-stone-900 text-sm">{profile.name}</p>
              <p className="text-xs text-stone-400">
                {profile.residents} residents
                {profile.tags.length > 0 && ` · needs ${profile.tags.join(', ')}`}
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-stone-400 border border-stone-200 px-2.5 py-1 rounded-lg hover:bg-stone-100">
            {profileOpen ? 'Close' : 'Edit Profile'}
          </span>
        </button>

        {profileOpen && (
          <div className="border-t border-stone-100 px-6 py-5 space-y-5 bg-stone-50/50">
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="label">Shelter name</label>
                <input className="input" value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              </div>
              <div>
                <label className="label">Address</label>
                <input className="input" value={profile.address}
                  onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
              </div>
              <div>
                <label className="label">Residents</label>
                <input type="number" min="1" className="input" value={profile.residents}
                  onChange={(e) => setProfile({ ...profile, residents: Number(e.target.value) })} />
              </div>
            </div>
            <div>
              <label className="label">Resident dietary needs — affects AI ranking instantly</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {DIETARY_TAGS.map((tag) => (
                  <label key={tag} className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all select-none ${
                    profile.tags.includes(tag)
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                  }`}>
                    <input type="checkbox" className="sr-only" checked={profile.tags.includes(tag)} onChange={() => toggleTag(tag)} />
                    {tag}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Filter bar */}
      <div className="card px-5 py-4 mb-6 flex flex-wrap items-end gap-4">
        <div className="flex items-center gap-1.5 text-stone-400 mr-1">
          <IconFilter className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wide">Filters</span>
        </div>
        <div>
          <label className="label text-[10px]">Category</label>
          <select className="input text-xs py-2" value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
            <option>All</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label text-[10px]">Min match</label>
          <select className="input text-xs py-2" value={filters.minMatch}
            onChange={(e) => setFilters({ ...filters, minMatch: Number(e.target.value) })}>
            <option value={0}>Any</option>
            <option value={50}>50%+</option>
            <option value={75}>75%+</option>
            <option value={100}>100%</option>
          </select>
        </div>
        <div>
          <label className="label text-[10px]">Urgency</label>
          <select className="input text-xs py-2" value={filters.urgency}
            onChange={(e) => setFilters({ ...filters, urgency: e.target.value })}>
            <option>All</option>
            <option>High (8+)</option>
            <option>Medium (5–7)</option>
            <option>Low (1–4)</option>
          </select>
        </div>
        {hasFilters && (
          <button onClick={() => setFilters({ category: 'All', minMatch: 0, urgency: 'All' })}
            className="flex items-center gap-1 text-xs text-stone-400 hover:text-stone-600 transition-colors mt-auto pb-2">
            <IconX className="w-3.5 h-3.5" /> Clear
          </button>
        )}
        <div className="ml-auto text-sm text-stone-400 pb-2">
          <span className="text-stone-900 font-bold">{scored.length}</span> donation{scored.length !== 1 && 's'}
        </div>
      </div>

      {/* Donation grid */}
      {scored.length === 0 ? (
        <div className="card p-14 flex flex-col items-center text-center gap-3 border-dashed">
          <div className="w-12 h-12 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center">
            <IconFilter className="w-5 h-5 text-stone-300" />
          </div>
          <p className="font-semibold text-stone-600">No donations match your current filters.</p>
          <p className="text-sm text-stone-400">Try widening filters, or check back soon — new donations appear as donors post them.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {scored.map(({ donation, match, priority }) => (
            <DonationCard
              key={donation.id}
              donation={donation}
              matchPercent={match}
              priorityScore={priority}
              onClaim={handleClaim}
              view="shelter"
            />
          ))}
        </div>
      )}

      {/* Claim modal */}
      {claimedModal && (
        <div className="fixed inset-0 z-[3000] bg-black/60 flex items-center justify-center px-4"
          onClick={() => setClaimedModal(null)}>
          <div className="animate-slide-up bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}>
            <div className="bg-stone-900 px-8 py-7">
              <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <h3 className="text-xl font-black text-white">Donation claimed!</h3>
              <p className="text-stone-400 text-sm mt-1">The donor has been notified. Here are your pickup details.</p>
            </div>
            <div className="px-8 py-6 space-y-3">
              {[
                { label: 'Food', value: `${claimedModal.foodName} (${claimedModal.quantity} ${claimedModal.unit})` },
                { label: 'From', value: claimedModal.donorName },
                { label: 'Address', value: claimedModal.address },
                { label: 'Pickup window', value: `${claimedModal.pickupStart} – ${claimedModal.pickupEnd}` },
                { label: 'Contact', value: claimedModal.phone },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-3 text-sm">
                  <span className="font-semibold text-stone-500 w-28 shrink-0">{label}</span>
                  <span className="text-stone-900 font-medium">{value}</span>
                </div>
              ))}
              <button onClick={() => setClaimedModal(null)}
                className="w-full mt-4 py-3 rounded-xl bg-stone-900 text-white font-bold hover:bg-stone-800 transition-colors">
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
