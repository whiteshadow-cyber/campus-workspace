# Campus Workspace

**CSE-2340 Software Development I | Mini Project 5 + 6 (individual)**
React SPA, Firebase Authentication (institutional email only) and Cloud Firestore notes.

- Live site: https://campus-workspace-5542f.web.app
- GitHub repository: https://github.com/whiteshadow-cyber/campus-workspace

## Description

Campus Workspace is a small online workspace for students. A student registers with an institutional email address (ending in `ac.bd`), verifies it, signs in, and keeps private notes. The app extends the earlier **Secure Login Portal and Notes** project: the same Firebase Auth and Firestore ideas, now organised as a multi-page React SPA with routing, reusable components and shadcn/ui.

## Features

| Area | What it does |
|---|---|
| Landing page (`/`) | Introduces the app with Sign in and Create account links |
| Register (`/register`) | Email + password + confirm; only `@ac.bd` (and subdomains such as `@iiuc.ac.bd`); sends a verification email, then signs the user out |
| Login (`/login`) | Email/password login; blocks wrong domains and unverified emails; "Resend verification email" button; optional Google sign-in with the same checks |
| Dashboard (`/dashboard`) | Private. Welcome message, summary cards (total notes, latest note, account status) and the three newest notes |
| My Notes (`/notes`) | Private. Add, view, edit (dialog) and delete (confirmation dialog) notes with validation and feedback messages |
| Navigation | Shared header with active-page highlight, current user's email and a Sign out button; works on mobile and desktop |
| Fallback | Any unknown address shows a Not Found page |
| Persistent sign-in | `onAuthStateChanged` keeps a valid user signed in after refresh |
| Access control | Only signed-in, email-verified `@ac.bd` users can open `/dashboard` and `/notes`; everyone else is redirected to `/login` |

## Technology

React 19, Vite, React Router, Tailwind CSS v4, shadcn/ui style components (Button, Card, Input, Textarea, Label, Alert, Dialog), lucide-react icons, Firebase Web SDK (Authentication + Firestore).

## Project structure

```text
campus-workspace/
├── .env.example          sample environment variables (placeholders only)
├── firestore.rules       Firestore Security Rules
├── firebase.json         Firebase Hosting + rules configuration
├── vercel.json           SPA rewrite (only needed for Vercel)
├── index.html
├── vite.config.js
├── AI_DEVELOPMENT_LOG.md
└── src/
    ├── main.jsx          mounts the app inside BrowserRouter
    ├── App.jsx           auth state, notes state, routes
    ├── firebase.js       Firebase setup from environment variables
    ├── index.css         Tailwind import + base styles
    ├── lib/
    │   ├── institutional.js   ac.bd email rules (no Firebase code)
    │   ├── auth.js            register, login, Google, resend, sign out
    │   ├── notes.js           Firestore CRUD for the "notes" collection + validation
    │   └── utils.js           cn() class helper
    ├── components/
    │   ├── Layout.jsx  PageHeading.jsx  SummaryCard.jsx
    │   ├── NoteForm.jsx  NoteItem.jsx  PrivateRoute.jsx
    │   ├── GoogleSignInButton.jsx  SetupRequired.jsx
    │   └── ui/ (button, card, input, textarea, label, alert, dialog)
    └── pages/  Home, Login, Register, Dashboard, Notes, NotFound
```

## Installation and local run

Requirements: Node.js 20 or newer (LTS), npm, Git.

```bash
npm install
cp .env.example .env      # on Windows PowerShell: Copy-Item .env.example .env
# open .env and paste your Firebase values (next section)
npm run dev
```

Open the address printed in the terminal (usually `http://localhost:5173`). If `.env` is missing or incomplete the app shows a "Firebase setup needed" screen instead of a blank page.

## Environment variables

Create a `.env` file in the project root (next to `package.json`). It is listed in `.gitignore`, so it is never pushed to GitHub or included in the submitted ZIP. Only `.env.example` is shared.

```text
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Restart `npm run dev` after changing `.env`. Variables starting with `VITE_` are included in the browser bundle. Firebase web config is not a password, but real protection comes from the Security Rules below.

## Firebase configuration

1. Go to the Firebase console and create a project (Google Analytics is not needed).
2. Project overview, click the web icon `</>`, register an app and copy the six config values into `.env`.
3. **Authentication**: Get started, Sign-in method, enable **Email/Password** (and **Google** if you want the optional button).
4. **Firestore Database**: Create database, choose **production mode** and a region. The `notes` collection is created automatically when the first note is saved.
5. **Rules**: Firestore Database, Rules tab, paste the rules below, click **Publish** (or run `firebase deploy --only firestore:rules`).
6. After deploying the site, add your live domain under Authentication, Settings, **Authorized domains** if it is not already listed.

### Firestore collection

One collection only: `notes`.

| Field | Type |
|---|---|
| `title` | string (1 to 100 characters) |
| `content` | string (1 to 2000 characters) |
| `userId` | string (Firebase Authentication UID) |
| `createdAt` | Firestore Timestamp (server time) |

### Firestore Security Rules

The same file is in `firestore.rules`.

```text
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    // Only the "notes" collection exists in this project.
    match /notes/{noteId} {

      // A user may use the app only when: signed in, email verified, and an @ac.bd address.
      function isInstitutionalUser() {
        return request.auth != null
          && request.auth.token.email_verified == true
          && request.auth.token.email.lower().matches('.*@([a-z0-9-]+\\.)*ac\\.bd$');
      }

      // The note must have exactly the four allowed fields with the right types and sizes.
      function hasValidNoteFields(data) {
        return data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
          && data.title is string
          && data.title.size() > 0
          && data.title.size() <= 100
          && data.content is string
          && data.content.size() > 0
          && data.content.size() <= 2000
          && data.userId is string
          && data.createdAt is timestamp;
      }

      // Read and delete: only your own notes.
      allow read, delete: if isInstitutionalUser()
        && resource.data.userId == request.auth.uid;

      // Create: the note must belong to you and use the server time as createdAt.
      allow create: if isInstitutionalUser()
        && hasValidNoteFields(request.resource.data)
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.createdAt == request.time;

      // Update: only your own note; owner and creation time cannot change.
      allow update: if isInstitutionalUser()
        && resource.data.userId == request.auth.uid
        && hasValidNoteFields(request.resource.data)
        && request.resource.data.userId == resource.data.userId
        && request.resource.data.createdAt == resource.data.createdAt;
    }
  }
}
```

What the rules enforce: the user is signed in, the email is verified, the email ends in `ac.bd`, the note belongs to the user's UID (read, update, delete), a new note has the user's own UID and server time, only the four allowed fields exist, and `userId` and `createdAt` cannot be changed by an update. There is no public read or write access.

## Deployment (Firebase Hosting)

```bash
npm install -g firebase-tools       # once
firebase login
firebase use --add                  # choose your Firebase project
npm run build
firebase deploy --only hosting      # publishes the "dist" folder
firebase deploy --only firestore:rules   # optional: publish the rules from the file
```

`firebase.json` rewrites every path to `index.html`, so refreshing `/dashboard` or `/notes` on the live site works. For Vercel, import the repository, add the six `VITE_FIREBASE_*` variables in the project settings and deploy; `vercel.json` provides the same rewrite.

## Testing checklist (run on the deployed site)

- [ ] `/`, `/login`, `/register` open without signing in
- [ ] `/dashboard` and `/notes` redirect to `/login` when signed out
- [ ] Unknown address (for example `/abc`) shows the Not Found page
- [ ] Registering with a Gmail address is rejected
- [ ] Registering with an `@...ac.bd` address sends a verification email
- [ ] Logging in before verifying is rejected (and "Resend verification email" appears)
- [ ] After verifying, login opens the dashboard
- [ ] Refreshing the dashboard keeps the user signed in
- [ ] Add, edit and delete a note; each change appears in the list and in the Firebase console
- [ ] Notes of a second account are not visible
- [ ] Sign out returns to the home page and `/notes` is blocked again
- [ ] Layout works on a phone-width window and on desktop

## MP5 and MP6 requirement map

| Requirement | Where |
|---|---|
| Vite + React | `package.json`, `vite.config.js`, `src/main.jsx` |
| Routes `/`, `/login`, `/register`, `/dashboard`, `/notes` + fallback | `src/App.jsx` |
| Shared layout and reusable components | `Layout`, `PageHeading`, `SummaryCard`, `NoteForm`, `NoteItem`, `PrivateRoute` |
| Props and state | Handlers and data passed as props from `App.jsx`; `useState` in forms and pages |
| At least three shadcn/ui components | Button, Card, Input, Textarea, Label, Alert, Dialog in `src/components/ui` |
| Active page indication | `NavLink` in `Layout.jsx` |
| Responsive | Tailwind breakpoints; mobile-first layout |
| Firebase Web SDK + environment variables | `src/firebase.js`, `.env.example` |
| `@ac.bd` only (UI and rules) | `src/lib/institutional.js`, `src/lib/auth.js`, `firestore.rules` |
| Email verification compulsory | `registerWithEmail`, `loginWithEmail`, `isAllowedUser` |
| Persistent auth state | `onAuthStateChanged` in `App.jsx` |
| Protected routes and sign out | `PrivateRoute.jsx`, `handleSignOut` in `App.jsx` |
| One `notes` collection with CRUD, user-specific | `src/lib/notes.js`, `Notes.jsx`, `firestore.rules` |
| Security rules | `firestore.rules` |

## Security notes

- Passwords and tokens are never stored in Firestore or localStorage; Firebase Authentication manages sessions.
- The real `.env` is git-ignored; only `.env.example` is committed.
- Domain checks run in the interface and again in the Firestore rules, so editing the browser code cannot bypass them.
- Note text is rendered by React (escaped), never inserted as raw HTML.

## AI-assisted development

See `AI_DEVELOPMENT_LOG.md`.
