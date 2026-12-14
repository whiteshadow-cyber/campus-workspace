// Import the Card pieces.
import { Card, CardContent } from "./ui/card";

// SummaryCard: one small statistic on the dashboard.
// Props: icon (a lucide icon component), label, value and an optional hint line.
export default function SummaryCard({ icon: Icon, label, value, hint }) {
  return (
    <Card>
      <CardContent className="flex items-start gap-4 pt-5 sm:pt-6">
        {/* Icon in a soft coloured square. */}
        <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-700">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-sm text-slate-600">{label}</p>
          <p className="mt-0.5 truncate text-xl font-semibold text-slate-900">{value}</p>
          {hint && <p className="mt-0.5 text-xs text-slate-500">{hint}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
