// Import router link and icons.
import { Link } from "react-router-dom";
import { BadgeCheck, CalendarClock, FileText, Plus } from "lucide-react";
// Import UI pieces and helpers.
import PageHeading from "../components/PageHeading";
import SummaryCard from "../components/SummaryCard";
import { Alert } from "../components/ui/alert";
import { Button, buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { displayNameOf } from "../lib/institutional";
import { formatDate } from "../lib/notes";
import { cn } from "../lib/utils";

// Dashboard: private page. Props: user, notes, loading, error, onReload (all come from App).
export default function Dashboard({ user, notes, loading, error, onReload }) {
  // Only the three newest notes are shown here (notes are already sorted newest first).
  const recentNotes = notes.slice(0, 3);
  const latest = notes[0];

  return (
    <div>
      <PageHeading
        title={`Welcome back, ${displayNameOf(user)}`}
        description="Here is a quick overview of your workspace."
      >
        <Link to="/notes" className={cn(buttonVariants())}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          New note
        </Link>
      </PageHeading>

      {error && (
        <Alert variant="destructive" className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span>{error}</span>
          <Button size="sm" variant="outline" onClick={onReload}>
            Try again
          </Button>
        </Alert>
      )}

      {/* 1. SUMMARY CARDS */}
      <section aria-label="Summary" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard icon={FileText} label="Total notes" value={loading ? "..." : notes.length} hint="Stored in your private collection" />
        <SummaryCard
          icon={CalendarClock}
          label="Latest note"
          value={loading ? "..." : latest ? formatDate(latest.createdAt) : "None yet"}
          hint={latest ? latest.title : "Write your first note"}
        />
        <SummaryCard icon={BadgeCheck} label="Account status" value="Verified" hint={user.email} />
      </section>

      {/* 2. RECENT NOTES */}
      <section className="mt-8" aria-labelledby="recent-heading">
        <Card>
          <CardHeader className="flex-row items-start justify-between gap-2 space-y-0">
            <div className="space-y-1.5">
              <CardTitle id="recent-heading">Recent notes</CardTitle>
              <CardDescription>Your three newest notes.</CardDescription>
            </div>
            <Link to="/notes" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
              View all
            </Link>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-sm text-slate-600" role="status">
                Loading your notes...
              </p>
            ) : recentNotes.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center">
                <p className="text-sm text-slate-600">You have no notes yet.</p>
                <Link to="/notes" className={cn(buttonVariants({ size: "sm" }), "mt-3")}>
                  Write your first note
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-slate-200">
                {recentNotes.map((note) => (
                  <li key={note.id} className="py-3 first:pt-0 last:pb-0">
                    <p className="break-words font-medium text-slate-900">{note.title}</p>
                    <p className="line-clamp-2 break-words text-sm text-slate-600">{note.content}</p>
                    <p className="mt-1 text-xs text-slate-500">{formatDate(note.createdAt)}</p>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
