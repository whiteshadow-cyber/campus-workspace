// Import React state and router pieces.
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
// Import UI pieces and helpers.
import { Alert } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import GoogleSignInButton from "../components/GoogleSignInButton";
import { ENABLE_GOOGLE_SIGN_IN, friendlyAuthError, loginWithGoogle, registerWithEmail } from "../lib/auth";
import { DOMAIN_HELP, isAcBdEmail, normalizeEmail } from "../lib/institutional";

// Register: public page. Props: user (if already signed in we redirect to the dashboard).
export default function Register({ user }) {
  const navigate = useNavigate();

  // Controlled form state.
  const [form, setForm] = useState({ email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  // One handler for all three inputs (matched by the input's name).
  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  // Check the form and return an object of messages (empty = valid).
  function validate() {
    const found = {};
    if (!isAcBdEmail(form.email)) found.email = DOMAIN_HELP;
    if (form.password.length < 8) found.password = "Password must be at least 8 characters.";
    if (form.confirmPassword !== form.password) found.confirmPassword = "Passwords do not match.";
    return found;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      await registerWithEmail(form.email, form.password);
      // Account created, verification email sent and user signed out. Go to login with a message.
      navigate("/login", {
        state: {
          notice: `Account created. We sent a verification link to ${normalizeEmail(form.email)}. Verify your email, then log in.`,
        },
      });
    } catch (err) {
      setFormError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    setFormError("");
    setBusy(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setFormError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Create your account</CardTitle>
          <CardDescription>Only institutional emails ending in .ac.bd can register.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {formError && <Alert variant="destructive">{formError}</Alert>}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="register-email">Institutional email</Label>
              <Input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@iiuc.ac.bd"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="register-password">Password</Label>
              <Input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                aria-invalid={Boolean(errors.password)}
              />
              {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="register-confirm">Confirm password</Label>
              <Input
                id="register-confirm"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={handleChange}
                aria-invalid={Boolean(errors.confirmPassword)}
              />
              {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword}</p>}
            </div>
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "Creating account..." : "Create account"}
            </Button>
          </form>

          {ENABLE_GOOGLE_SIGN_IN && (
            <>
              <p className="text-center text-xs uppercase tracking-wide text-slate-400">or</p>
              <GoogleSignInButton onClick={handleGoogle} disabled={busy} />
            </>
          )}

          <p className="text-center text-sm text-slate-600">
            Already registered?{" "}
            <Link to="/login" className="font-medium text-indigo-600 hover:underline">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
