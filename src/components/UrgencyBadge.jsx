import { urgencyColor } from '../utils/aiScoring';

const STYLES = {
  red:    'bg-red-50 text-red-600 border-red-200',
  orange: 'bg-orange-50 text-orange-600 border-orange-200',
  green:  'bg-green-50 text-green-700 border-green-200',
};

const DOT = {
  red:    'bg-red-500',
  orange: 'bg-orange-500',
  green:  'bg-green-500',
};

export default function UrgencyBadge({ score }) {
  const color = urgencyColor(score);
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${STYLES[color]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${DOT[color]}`} />
      Urgency {score}/10
    </span>
  );
}
