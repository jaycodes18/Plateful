export default function MatchBadge({ percent }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border bg-blue-50 text-blue-600 border-blue-200">
      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
      {percent}% match
    </span>
  );
}
