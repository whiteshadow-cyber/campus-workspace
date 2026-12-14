// Rules about who may use the workspace. These functions have no Firebase code,
// so they are easy to read and easy to test.

// Text shown whenever an email is rejected.
export const DOMAIN_HELP =
  "Use your institutional email ending in .ac.bd (for example, name@iiuc.ac.bd).";

// Clean an email: remove spaces around it and make it lowercase.
export function normalizeEmail(email) {
  return (email || "").trim().toLowerCase();
}

// Accept student@ac.bd and student@iiuc.ac.bd (subdomains of ac.bd are allowed).
// Lookalikes such as student@iiuc.ac.bd.com or student@fake-ac.bd are rejected.
export function isAcBdEmail(email) {
  return /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/.test(normalizeEmail(email));
}

// A user may enter the private workspace only if the email is verified AND ends in ac.bd.
export function isAllowedUser(user) {
  return Boolean(user && user.emailVerified && isAcBdEmail(user.email));
}

// Short name for the welcome message: the part of the email before "@".
export function displayNameOf(user) {
  if (!user) return "";
  return user.displayName || (user.email || "").split("@")[0];
}
