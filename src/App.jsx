// Import React hooks and router pieces.
import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
// Import Firebase objects and our helper functions.
import { auth, isFirebaseConfigured, missingFirebaseKeys } from "./firebase";
import { logout } from "./lib/auth";
import { isAllowedUser } from "./lib/institutional";
import { createNote, deleteNote, fetchNotes, friendlyFirestoreError, updateNote } from "./lib/notes";
// Import shared components.
import Layout from "./components/Layout";
import PrivateRoute from "./components/PrivateRoute";
import SetupRequired from "./components/SetupRequired";
// Import pages.
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Notes from "./pages/Notes";
import NotFound from "./pages/NotFound";

export default function App() {
  const navigate = useNavigate();

  // AUTH STATE (kept here and passed down as props, no Context API in week 14).
  // user is null unless the person is signed in, email-verified and uses an @ac.bd address.
  const [user, setUser] = useState(null);
  // true until Firebase tells us whether someone is already signed in (for example after a refresh).
  const [authLoading, setAuthLoading] = useState(isFirebaseConfigured);

  // NOTES STATE (lifted up so both Dashboard and Notes can use it).
  const [notes, setNotes] = useState([]);
  const [notesLoading, setNotesLoading] = useState(false);
  const [notesError, setNotesError] = useState("");

  // 1. Listen to Firebase auth changes. This keeps users signed in after a browser refresh.
  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // Unverified or non-ac.bd accounts are treated as "not signed in".
      setUser(isAllowedUser(currentUser) ? currentUser : null);
      setAuthLoading(false);
    });

    // Cleanup: stop listening when App is removed.
    return () => unsubscribe();
  }, []);

  // 2. Load this user's notes whenever the signed-in user changes.
  const uid = user?.uid;
  useEffect(() => {
    if (uid) {
      loadNotes(uid);
    } else {
      // Signed out: clear notes from memory so the next user never sees them.
      setNotes([]);
      setNotesError("");
    }
  }, [uid]);

  // Read the notes from Firestore.
  async function loadNotes(ownerId) {
    setNotesLoading(true);
    setNotesError("");
    try {
      setNotes(await fetchNotes(ownerId));
    } catch (error) {
      setNotesError(friendlyFirestoreError(error));
    } finally {
      setNotesLoading(false);
    }
  }

  // The three handlers below are passed to the Notes page as props.
  // They throw an Error with a readable message so the form can show it.
  async function handleAddNote(values) {
    try {
      await createNote(user.uid, values);
    } catch (error) {
      throw new Error(friendlyFirestoreError(error));
    }
    await loadNotes(user.uid);
  }

  async function handleUpdateNote(noteId, values) {
    try {
      await updateNote(noteId, values);
    } catch (error) {
      throw new Error(friendlyFirestoreError(error));
    }
    await loadNotes(user.uid);
  }

  async function handleDeleteNote(noteId) {
    try {
      await deleteNote(noteId);
    } catch (error) {
      throw new Error(friendlyFirestoreError(error));
    }
    await loadNotes(user.uid);
  }

  // Sign out: go to the home page first, then end the session.
  async function handleSignOut() {
    navigate("/");
    await logout();
  }

  // If the .env file is missing, explain what to do instead of showing a blank page.
  if (!isFirebaseConfigured) {
    return <SetupRequired missingKeys={missingFirebaseKeys} />;
  }

  // Wait for the first auth check so private pages do not flash or redirect wrongly.
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-2 text-slate-600" role="status">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        Checking sign-in status...
      </div>
    );
  }

  return (
    <Routes>
      {/* Layout is the parent route: header + footer around every page. */}
      <Route element={<Layout user={user} onSignOut={handleSignOut} />}>
        {/* Public routes */}
        <Route index element={<Home user={user} />} />
        <Route path="login" element={<Login user={user} />} />
        <Route path="register" element={<Register user={user} />} />

        {/* Protected routes */}
        <Route
          path="dashboard"
          element={
            <PrivateRoute user={user}>
              <Dashboard
                user={user}
                notes={notes}
                loading={notesLoading}
                error={notesError}
                onReload={() => loadNotes(user.uid)}
              />
            </PrivateRoute>
          }
        />
        <Route
          path="notes"
          element={
            <PrivateRoute user={user}>
              <Notes
                notes={notes}
                loading={notesLoading}
                error={notesError}
                onReload={() => loadNotes(user.uid)}
                onAdd={handleAddNote}
                onUpdate={handleUpdateNote}
                onDelete={handleDeleteNote}
              />
            </PrivateRoute>
          }
        />

        {/* Fallback for any other address */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
