// Import React state and router pieces.
import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
// Import UI pieces and helpers.
import { Alert } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import GoogleSignInButton from "../components/GoogleSignInButton";
import { ENABLE_GOOGLE_SIGN_IN, friendlyAuthError, loginWithEmail, loginWithGoogle, resendVerificationEmail } from "../lib/auth";

// Login: public page. Props: user (if already signed in we redirect to the dashboard).
export default function Login({ user }) {
  // location.state carries a message from Register or PrivateRoute.
  const location = useLocation();

  // Controlled form state.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(location.state?.notice || "");
  const [needsVerification, setNeedsVerification] = useState(false);
  const [busy, setBusy] = useState(false);

  // Already signed in: go straight to the dashboard.
  if (user) return <Navigate to="/dashboard" replace />;

  // Clear old messages before a new request.
  function clearMessages() {
    setError("");
    setNotice("");
    setNeedsVerification(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    clearMessages();
    setBusy(true);
    try {
      await loginWithEmail(email, password);
      // Success: App hears about the new user from Firebase and this page redirects automatically.
    } catch (err) {
      setError(friendlyAuthError(err));
      setNeedsVerification(err.code === "unverified");
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    clearMessages();
    setBusy(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    clearMessages();
    setBusy(true);
    try {
      await resendVerificationEmail(email, password);
      setNotice("A new verification email has been sent. Check your inbox and spam folder.");
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Sign in</CardTitle>
          <CardDescription>Use your verified institutional email (ending in .ac.bd).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {notice && <Alert variant="success">{notice}</Alert>}
          {error && <Alert variant="destructive">{error}</Alert>}
          {needsVerification && (
            <Button type="button" variant="secondary" className="w-full" onClick={handleResend} disabled={busy}>
              Resend verification email
            </Button>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="login-email">Institutional email</Label>
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="name@iiuc.ac.bd"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="login-password">Password</Label>
              <Input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "Please wait..." : "Sign in"}
            </Button>
          </form>

          {ENABLE_GOOGLE_SIGN_IN && (
            <>
              <p className="text-center text-xs uppercase tracking-wide text-slate-400">or</p>
              <GoogleSignInButton onClick={handleGoogle} disabled={busy} />
            </>
          )}

          <p className="text-center text-sm text-slate-600">
            New here?{" "}
            <Link to="/register" className="font-medium text-indigo-600 hover:underline">
              Create an account
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
