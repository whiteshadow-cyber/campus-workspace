// Import icons and UI pieces.
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { formatDate } from "../lib/notes";

// NoteItem: shows one note with Edit and Delete buttons.
// Props: note, onEdit(note), onDelete(note). The parent page decides what those buttons do.
export default function NoteItem({ note, onEdit, onDelete }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="break-words">{note.title}</CardTitle>
        <p className="text-xs text-slate-500">
          Created <time>{formatDate(note.createdAt)}</time>
        </p>
      </CardHeader>
      <CardContent>
        {/* React escapes the text, so it is safe to show. whitespace-pre-wrap keeps line breaks. */}
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-700">{note.content}</p>
        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm" onClick={() => onEdit(note)} aria-label={`Edit note: ${note.title}`}>
            <Pencil className="h-4 w-4" aria-hidden="true" />
            Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-red-600 hover:bg-red-50 hover:text-red-700"
            onClick={() => onDelete(note)}
            aria-label={`Delete note: ${note.title}`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
