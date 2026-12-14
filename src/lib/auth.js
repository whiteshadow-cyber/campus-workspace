// All Firebase Authentication actions live here so pages stay short.
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendEmailVerification,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase";
import { DOMAIN_HELP, isAcBdEmail, normalizeEmail } from "./institutional";

// Optional feature from the brief. Set to false to hide the Google button.
export const ENABLE_GOOGLE_SIGN_IN = true;

// Error type used for our own readable messages (wrong domain, unverified email).
export class AppAuthError extends Error {
  constructor(message, code = "app-error") {
    super(message);
    this.code = code;
  }
}

// Turn Firebase error codes into messages a student can understand.
export function friendlyAuthError(error) {
  if (error instanceof AppAuthError) return error.message;

  const messages = {
    "auth/email-already-in-use": "An account with this email already exists. Try logging in instead.",
    "auth/invalid-email": "That email address is not valid.",
    "auth/weak-password": "Password is too weak. Use at least 6 characters.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/user-not-found": "Email or password is incorrect.",
    "auth/wrong-password": "Email or password is incorrect.",
    "auth/too-many-requests": "Too many attempts. Please wait a few minutes and try again.",
    "auth/network-request-failed": "Network problem. Check your internet connection and try again.",
    "auth/popup-closed-by-user": "The Google sign-in window was closed before finishing.",
    "auth/popup-blocked": "Your browser blocked the Google sign-in popup. Allow popups and try again.",
    "auth/operation-not-allowed": "This sign-in method is not enabled in the Firebase console yet.",
    "auth/unauthorized-domain": "This website address is not in Firebase Authorized domains yet.",
  };
  return messages[error?.code] || "Something went wrong. Please try again.";
}

// REGISTER: create the account, send the verification email, then sign out again.
export async function registerWithEmail(email, password) {
  const cleanEmail = normalizeEmail(email);
  if (!isAcBdEmail(cleanEmail)) throw new AppAuthError(DOMAIN_HELP);

  const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  await sendEmailVerification(credential.user);
  // The user must verify first, so they are not allowed to stay signed in.
  await signOut(auth);
}

// LOGIN: sign in, then make sure the email is verified.
export async function loginWithEmail(email, password) {
  const cleanEmail = normalizeEmail(email);
  if (!isAcBdEmail(cleanEmail)) throw new AppAuthError(DOMAIN_HELP);

  const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
  if (!credential.user.emailVerified) {
    await signOut(auth);
    throw new AppAuthError(
      "Your email is not verified yet. Open the verification link we sent to your inbox, then log in again.",
      "unverified"
    );
  }
}

// RESEND: sign in briefly, send a new verification email, then sign out.
export async function resendVerificationEmail(email, password) {
  const cleanEmail = normalizeEmail(email);
  if (!isAcBdEmail(cleanEmail)) throw new AppAuthError(DOMAIN_HELP);

  const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
  if (credential.user.emailVerified) {
    await signOut(auth);
    throw new AppAuthError("This email is already verified. You can log in now.");
  }
  await sendEmailVerification(credential.user);
  await signOut(auth);
}

// GOOGLE (optional): apply exactly the same domain and verified-email checks.
export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, new GoogleAuthProvider());

  if (!isAcBdEmail(result.user.email)) {
    await signOut(auth);
    throw new AppAuthError(DOMAIN_HELP);
  }
  if (!result.user.emailVerified) {
    await signOut(auth);
    throw new AppAuthError("Your Google account email must be verified before you can continue.");
  }
}

// SIGN OUT
export function logout() {
  return signOut(auth);
}
