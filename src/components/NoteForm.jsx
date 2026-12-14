// Import React state.
import { useState } from "react";
// Import UI pieces and note helpers.
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Alert } from "./ui/alert";
import { CONTENT_MAX, TITLE_MAX, validateNote } from "../lib/notes";

// NoteForm: one form used for both "add a note" and "edit a note".
// Props:
//   idPrefix        - makes input ids unique when two forms are on the page
//   initialValues   - { title, content } to start with
//   submitLabel     - text on the submit button
//   onSubmit(values)- async function from the parent; it throws an Error if saving fails
//   onCancel        - optional; shows a Cancel button
//   resetOnSuccess  - clear the form after saving (used for "add")
export default function NoteForm({
  idPrefix,
  initialValues = { title: "", content: "" },
  submitLabel,
  onSubmit,
  onCancel,
  resetOnSuccess = false,
}) {
  // Controlled form: React state is the single source of truth for what is typed.
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  // One handler for both fields: event.target.name tells us which one changed.
  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    // Stop the browser from reloading the page.
    event.preventDefault();
    setFormError("");

    // Validate first; show messages and stop if something is wrong.
    const foundErrors = validateNote(form);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setSaving(true);
    try {
      await onSubmit(form);
      if (resetOnSuccess) setForm({ title: "", content: "" });
    } catch (error) {
      setFormError(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {formError && <Alert variant="destructive">{formError}</Alert>}

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-title`}>Title</Label>
        <Input
          id={`${idPrefix}-title`}
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="For example: Database lab checklist"
          maxLength={TITLE_MAX + 20}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? `${idPrefix}-title-error` : undefined}
        />
        {errors.title && (
          <p id={`${idPrefix}-title-error`} className="text-sm text-red-600">
            {errors.title}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-content`}>Note</Label>
        <Textarea
          id={`${idPrefix}-content`}
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Write your note here..."
          aria-invalid={Boolean(errors.content)}
          aria-describedby={errors.content ? `${idPrefix}-content-error` : undefined}
        />
        <div className="flex items-start justify-between gap-2">
          {errors.content ? (
            <p id={`${idPrefix}-content-error`} className="text-sm text-red-600">
              {errors.content}
            </p>
          ) : (
            <span />
          )}
          <span className="text-xs text-slate-500">
            {form.content.trim().length}/{CONTENT_MAX}
          </span>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
