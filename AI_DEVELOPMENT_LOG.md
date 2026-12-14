# AI-Assisted Development Log

**Student:** <your name and ID>  
**Course / assessment:** CSE-2340 Software Development I, MP5 + MP6  
**Project:** Campus Workspace

> The sections marked **YOU WRITE THIS** must describe what you actually did. Delete the grey instruction lines when you finish. You must be able to explain every file in the project during the individual evaluation.

## 1. Task understanding

I was asked to extend my earlier Secure Login Portal and Notes project into a multi-page React SPA (MP5) and connect it to Firebase (MP6).

- MP5: Vite + React, React Router with five routes and a fallback, shared layout, reusable components, props and state, at least three shadcn/ui components, active-page navigation, responsive layout, deployment.
- MP6: Firebase Web SDK, email/password auth limited to `@ac.bd`, compulsory email verification, optional Google sign-in with the same checks, persistent auth state, protected routes, sign-out, one Firestore collection `notes` (title, content, userId, createdAt), CRUD limited to the owner's UID, Firestore Security Rules, environment variables with `.env.example`, deployment and live testing.

**YOU WRITE THIS:** add one or two sentences in your own words about what you thought was the hardest part before starting.

## 2. AI assistance used

- Tool: Claude (Anthropic).
- What it helped with: generating the first version of the project structure, components, routes, Firebase helper functions, Firestore rules, README and this log template.
- What I did myself: **YOU WRITE THIS** (for example: created the Firebase project, enabled Authentication and Firestore, filled `.env`, read through each file, changed ..., deployed, tested).

## 3. Implementation decisions

- Auth state and notes state are kept in `App.jsx` and passed down as props (no Context API, as taught in week 14).
- Firebase calls are grouped in `src/lib/auth.js` and `src/lib/notes.js`, so pages stay small and readable.
- A user counts as signed in only if the email is verified and ends in `ac.bd` (`isAllowedUser`). Unverified accounts are signed out after registration.
- The domain rule is checked in the interface and again in `firestore.rules`.
- Notes are fetched with `where("userId", "==", uid)` and sorted in JavaScript, which avoids creating a Firestore index.
- `createdAt` uses `serverTimestamp()`, and the rules require it to equal the server time on create and to stay unchanged on update.
- Edit and delete use shadcn/ui Dialog components so the user can cancel safely.
- `.env` is git-ignored; `.env.example` contains placeholders only.

**YOU WRITE THIS:** add any decision you made or changed yourself (colours, wording, extra validation, deployment platform).

## 4. Testing performed

**YOU WRITE THIS:** record what you really tested, with the date, on the deployed site. Use the checklist in `README.md` and write the result for each line, for example "Registered with name@iiuc.ac.bd: verification email arrived in 2 minutes".

| Test | Result |
|---|---|
| Register with a non-ac.bd email | |
| Register with an ac.bd email, receive verification mail | |
| Login before verifying | |
| Login after verifying | |
| Refresh on /dashboard | |
| Add / edit / delete a note | |
| Open /notes after sign out | |
| Second account cannot see first account's notes | |
| Mobile width layout | |

## 5. One error investigated and fixed

**YOU WRITE THIS:** describe one real problem you met while setting up or testing. Use this structure.

- What happened (exact error message or behaviour):
- Where I looked (browser console, Network tab, Firebase console, Rules tab):
- Cause:
- Fix:
- What I learned:

## 6. Personal reflection

**YOU WRITE THIS:** 5 to 8 sentences in your own words. What did you learn about authentication, security rules and React state? What would you improve with more time? How did using an AI tool help, and what did you have to check or correct yourself?
