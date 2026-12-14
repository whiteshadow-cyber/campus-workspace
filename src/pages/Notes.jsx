// Import React state and icons.
import { useState } from "react";
import { RefreshCw } from "lucide-react";
// Import UI pieces.
import NoteForm from "../components/NoteForm";
import NoteItem from "../components/NoteItem";
import PageHeading from "../components/PageHeading";
import { Alert } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../components/ui/dialog";

// Notes: private page where the user adds, views, edits and deletes notes.
// Props (from App): notes, loading, error, onReload, onAdd, onUpdate, onDelete.
export default function Notes({ notes, loading, error, onReload, onAdd, onUpdate, onDelete }) {
  // Message shown after a successful action.
  const [message, setMessage] = useState("");
  // The note being edited (null = edit dialog closed).
  const [editingNote, setEditingNote] = useState(null);
  // The note waiting for delete confirmation (null = confirm dialog closed).
  const [deletingNote, setDeletingNote] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // ADD: NoteForm calls this with the typed values.
  async function handleAdd(values) {
    await onAdd(values);
    setMessage("Note added.");
  }

  // EDIT (save): runs when the form inside the edit dialog is submitted.
  async function handleSaveEdit(values) {
    await onUpdate(editingNote.id, values);
    setEditingNote(null);
    setMessage("Note updated.");
  }

  // DELETE (confirm): runs when the user clicks Delete inside the confirm dialog.
  async function handleConfirmDelete() {
    setDeleteBusy(true);
    setDeleteError("");
    try {
      await onDelete(deletingNote.id);
      setDeletingNote(null);
      setMessage("Note deleted.");
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleteBusy(false);
    }
  }

  return (
    <div>
      <PageHeading title="My Notes" description="Add, edit and remove your personal notes. Only you can see them.">
        <Button variant="outline" onClick={onReload} disabled={loading}>
          <RefreshCw className={loading ? "h-4 w-4 animate-spin" : "h-4 w-4"} aria-hidden="true" />
          Refresh
        </Button>
      </PageHeading>

      {message && (
        <Alert variant="success" className="mb-4">
          {message}
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        {/* 1. ADD FORM */}
        <section aria-labelledby="add-note-heading" className="lg:sticky lg:top-24 lg:self-start">
          <Card>
            <CardHeader>
              <CardTitle id="add-note-heading">Add a note</CardTitle>
              <CardDescription>Give it a short title and write the details below.</CardDescription>
            </CardHeader>
            <CardContent>
              <NoteForm idPrefix="add" submitLabel="Save note" onSubmit={handleAdd} resetOnSuccess />
            </CardContent>
          </Card>
        </section>

        {/* 2. NOTES LIST */}
        <section aria-labelledby="list-heading" className="space-y-4">
          <h2 id="list-heading" className="text-lg font-semibold text-slate-900">
            Your notes {!loading && <span className="text-slate-500">({notes.length})</span>}
          </h2>

          {error && (
            <Alert variant="destructive" className="flex flex-wrap items-center justify-between gap-2">
              <span>{error}</span>
              <Button size="sm" variant="outline" onClick={onReload}>
                Try again
              </Button>
            </Alert>
          )}

          {loading && notes.length === 0 ? (
            <p className="text-sm text-slate-600" role="status">
              Loading your notes...
            </p>
          ) : notes.length === 0 && !error ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="font-medium text-slate-900">No notes yet</p>
              <p className="mt-1 text-sm text-slate-600">Use the form to write your first note.</p>
            </div>
          ) : (
            notes.map((note) => (
              <NoteItem key={note.id} note={note} onEdit={setEditingNote} onDelete={setDeletingNote} />
            ))
          )}
        </section>
      </div>

      {/* 3. EDIT DIALOG: open whenever editingNote has a note. key resets the form for each note. */}
      <Dialog open={Boolean(editingNote)} onOpenChange={(open) => !open && setEditingNote(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit note</DialogTitle>
            <DialogDescription>Change the title or text, then save.</DialogDescription>
          </DialogHeader>
          {editingNote && (
            <NoteForm
              key={editingNote.id}
              idPrefix="edit"
              initialValues={{ title: editingNote.title, content: editingNote.content }}
              submitLabel="Save changes"
              onSubmit={handleSaveEdit}
              onCancel={() => setEditingNote(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* 4. DELETE CONFIRMATION DIALOG */}
      <Dialog
        open={Boolean(deletingNote)}
        onOpenChange={(open) => {
          if (!open) {
            setDeletingNote(null);
            setDeleteError("");
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this note?</DialogTitle>
            <DialogDescription>
              {deletingNote ? `"${deletingNote.title}" will be removed permanently.` : "This cannot be undone."}
            </DialogDescription>
          </DialogHeader>
          {deleteError && <Alert variant="destructive">{deleteError}</Alert>}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingNote(null)} disabled={deleteBusy}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete} disabled={deleteBusy}>
              {deleteBusy ? "Deleting..." : "Delete note"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
