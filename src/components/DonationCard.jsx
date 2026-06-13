import { useEffect, useState } from 'react';
import UrgencyBadge from './UrgencyBadge';
import MatchBadge from './MatchBadge';
import { IconClock, IconPin, IconPhone, CATEGORY_ICON_MAP } from './Icons';
import {
  calcUrgencyScore,
  timeRemaining,
  isUrgentUnclaimed,
} from '../utils/aiScoring';

export default function DonationCard({
  donation,
  matchPercent,
  priorityScore,
  onClaim,
  view = 'shelter',
}) {
  const [, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 30000);
    return () => clearInterval(t);
  }, []);

  const urgency = calcUrgencyScore(donation.expiry);
  const urgent  = isUrgentUnclaimed(donation);
  const claimed = Boolean(donation.claimedBy);
  const CategoryIcon = CATEGORY_ICON_MAP[donation.category] || CATEGORY_ICON_MAP['Other'];

  return (
    <div className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden hover:shadow-card-hover ${
      urgent   ? 'border-red-300 shadow-sm shadow-red-100'
      : claimed ? 'border-stone-200 opacity-70'
      :           'border-stone-200 shadow-card'
    }`}>

      {/* Urgent banner */}
      {urgent && (
        <div className="animate-pulse-urgent bg-red-500 px-5 py-2 flex items-center gap-2">
          <span className="animate-pulse-ring w-2 h-2 rounded-full bg-white inline-block" />
          <span className="text-white text-xs font-bold tracking-wide uppercase">
            Urgent — Unclaimed &amp; Expiring Soon
          </span>
        </div>
      )}

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center shrink-0">
            <CategoryIcon className="w-5 h-5 text-brand-600" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-bold text-stone-900 text-base leading-snug">
                  {donation.foodName}
                </h3>
                <p className="text-sm text-stone-500 mt-0.5">
                  {donation.quantity} {donation.unit} · {donation.category}
                </p>
              </div>

              {/* Priority score — shelter view only */}
              {view === 'shelter' && priorityScore != null && !claimed && (
                <div className="shrink-0 text-center">
                  <div className="w-12 h-12 rounded-xl bg-stone-900 flex flex-col items-center justify-center">
                    <span className="text-lg font-black text-white leading-none">{priorityScore}</span>
                    <span className="text-[9px] text-stone-400 uppercase tracking-wide mt-0.5">AI</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <UrgencyBadge score={urgency} />
          {view === 'shelter' && matchPercent != null && (
            <MatchBadge percent={matchPercent} />
          )}
          <span className="inline-flex items-center gap-1.5 text-xs text-stone-500 font-medium">
            <IconClock className="w-3.5 h-3.5" />
            {timeRemaining(donation.expiry)}
          </span>
        </div>

        {/* Tags */}
        {donation.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {donation.tags.map((tag) => (
              <span key={tag} className="tag-chip">{tag}</span>
            ))}
          </div>
        )}

        {/* Pickup details */}
        <div className="mt-4 pt-4 border-t border-stone-100 space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <IconPin className="w-3.5 h-3.5 shrink-0 text-stone-400" />
            <span><strong className="text-stone-700">{donation.donorName}</strong> · {donation.address}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <IconPhone className="w-3.5 h-3.5 shrink-0 text-stone-400" />
            <span>Pickup {donation.pickupStart}–{donation.pickupEnd} · {donation.phone}</span>
          </div>
        </div>

        {/* Action */}
        <div className="mt-4">
          {claimed ? (
            <div className="w-full text-center py-2.5 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-semibold">
              Claimed by {donation.claimedBy}
            </div>
          ) : view === 'shelter' ? (
            <button
              onClick={() => onClaim?.(donation)}
              className="btn-primary w-full justify-center py-2.5"
            >
              Claim This Donation
            </button>
          ) : (
            <div className="w-full text-center py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-stone-500 text-sm font-medium">
              Waiting for a shelter to claim
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
