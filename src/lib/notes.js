// All Firestore code for the single "notes" collection lives here.
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase";

// Limits are repeated in firestore.rules, so the database enforces them too.
export const TITLE_MAX = 100;
export const CONTENT_MAX = 2000;

// Check the form values and return an object of error messages (empty object = valid).
export function validateNote({ title, content }) {
  const errors = {};
  const cleanTitle = title.trim();
  const cleanContent = content.trim();

  if (cleanTitle.length === 0) errors.title = "Title is required.";
  else if (cleanTitle.length > TITLE_MAX) errors.title = `Title must be ${TITLE_MAX} characters or fewer.`;

  if (cleanContent.length === 0) errors.content = "Note content is required.";
  else if (cleanContent.length > CONTENT_MAX) errors.content = `Content must be ${CONTENT_MAX} characters or fewer.`;

  return errors;
}

// Convert a Firestore Timestamp into readable text.
export function formatDate(timestamp) {
  const date = timestamp?.toDate?.();
  if (!date) return "Just now";
  return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

// READ: only this user's notes (where userId equals their UID), newest first.
export async function fetchNotes(uid) {
  const notesQuery = query(collection(db, "notes"), where("userId", "==", uid));
  const snapshot = await getDocs(notesQuery);
  const notes = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  // Sorting in JavaScript avoids needing a Firestore index.
  return notes.sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0));
}

// CREATE: store title, content, userId and createdAt (server time).
export function createNote(uid, { title, content }) {
  return addDoc(collection(db, "notes"), {
    title: title.trim(),
    content: content.trim(),
    userId: uid,
    createdAt: serverTimestamp(),
  });
}

// UPDATE: change only title and content (userId and createdAt stay the same).
export function updateNote(id, { title, content }) {
  return updateDoc(doc(db, "notes", id), {
    title: title.trim(),
    content: content.trim(),
  });
}

// DELETE
export function deleteNote(id) {
  return deleteDoc(doc(db, "notes", id));
}

// Turn Firestore errors into readable messages.
export function friendlyFirestoreError(error) {
  if (error?.code === "permission-denied") {
    return "Permission denied. Check that your email is verified and that the Firestore rules are published.";
  }
  if (error?.code === "unavailable") {
    return "Cannot reach the database. Check your internet connection and try again.";
  }
  return "Something went wrong while talking to the database. Please try again.";
}
