import { useState } from 'react';
import MapView from '../components/MapView';
import { useToast } from '../components/ToastContext';
import {
  getDonationsByCity, getSheltersByCity, claimDonation, getShelterProfile,
} from '../utils/localStorage';
import { useApp } from '../context/AppContext';
import { getCity, cityLabel } from '../utils/cities';

const LEGEND = [
  { color: '#EF4444', label: 'Critical urgency (8–10)' },
  { color: '#F97316', label: 'Moderate urgency (5–7)' },
  { color: '#22C55E', label: 'Low urgency (1–4)'     },
  { color: '#94A3B8', label: 'Already claimed'        },
  { color: '#3B82F6', label: 'Shelter location'       },
];

export default function MapPage() {
  const showToast = useToast();
  const { city } = useApp();
  const [refresh, setRefresh] = useState(0);
  const [claimed, setClaimed] = useState(null);

  const meta = getCity(city);
  const donations = getDonationsByCity(city);
  const shelters  = getSheltersByCity(city);

  const handleClaim = (donation) => {
    if (donation.claimedBy) return;
    const shelterName = getShelterProfile()?.name || shelters[0]?.name || 'Local Shelter';
    const result = claimDonation(donation.id, shelterName);
    if (result) {
      setClaimed(result);
      showToast(`Claimed "${result.foodName}" for ${shelterName}`);
      setRefresh((n) => n + 1);
    }
  };

  const unclaimed = donations.filter((d) => !d.claimedBy).length;

  return (
    <div className="relative" style={{ height: 'calc(100vh - 64px)' }}>
      {/* keyed on city only — claiming updates markers in place instead of
          tearing down the whole Leaflet map (which caused a blank screen). */}
      <MapView
        key={`${city}-${refresh}`}
        donations={donations}
        shelters={shelters}
        onClaim={handleClaim}
        center={meta.center}
        zoom={meta.zoom}
      />

      {/* Legend */}
      <div className="absolute bottom-6 left-6 z-[1000] bg-white rounded-2xl shadow-lg border border-stone-200 p-4 min-w-[220px]">
        <p className="text-xs font-bold text-stone-400 uppercase tracking-wide mb-3">Legend</p>
        <div className="space-y-2">
          {LEGEND.map(({ color, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
              <span className="text-xs text-stone-600 font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Live count badge */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] bg-ink-900 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg border border-white/10 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
        {unclaimed} available in {cityLabel(city)} · Click a pin to claim
      </div>

      {/* Claim confirmation */}
      {claimed && (
        <div className="fixed inset-0 z-[3000] bg-black/60 flex items-center justify-center px-4"
          onClick={() => setClaimed(null)}>
          <div className="animate-slide-up bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}>
            <div className="bg-ink-900 px-8 py-7">
              <div className="w-12 h-12 rounded-full bg-brand-500 flex items-center justify-center mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-2xl text-white">Donation claimed!</h3>
              <p className="text-stone-400 text-sm mt-1">The donor has been notified. Here are your pickup details.</p>
            </div>
            <div className="px-8 py-6 space-y-3">
              {[
                { label: 'Food', value: `${claimed.foodName} (${claimed.quantity} ${claimed.unit})` },
                { label: 'From', value: claimed.donorName },
                { label: 'Address', value: claimed.address },
                { label: 'Pickup window', value: `${claimed.pickupStart} – ${claimed.pickupEnd}` },
                { label: 'Contact', value: claimed.phone },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-3 text-sm">
                  <span className="font-semibold text-stone-500 w-28 shrink-0">{label}</span>
                  <span className="text-stone-900 font-medium">{value}</span>
                </div>
              ))}
              <button onClick={() => setClaimed(null)}
                className="w-full mt-4 py-3 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 transition-colors">
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
