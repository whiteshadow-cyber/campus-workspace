// Import router link and icons.
import { Link } from "react-router-dom";
import { ArrowRight, MailCheck, NotebookPen, ShieldCheck } from "lucide-react";
// Import UI pieces.
import { buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { cn } from "../lib/utils";

// Data for the three feature cards (an array of objects, rendered with map).
const features = [
  {
    icon: ShieldCheck,
    title: "Institutional access",
    text: "Only email addresses ending in ac.bd can register or sign in, for example student@iiuc.ac.bd.",
  },
  {
    icon: MailCheck,
    title: "Verified accounts",
    text: "Every new account must confirm its email address before the private workspace opens.",
  },
  {
    icon: NotebookPen,
    title: "Private notes",
    text: "Write, edit and delete personal notes. Each note belongs to you and nobody else can read it.",
  },
];

// Data for the "how it works" steps.
const steps = [
  "Create an account with your institutional email.",
  "Open the verification link we send to your inbox.",
  "Log in and start keeping notes in your dashboard.",
];

// Home: public landing page. Props: user (to change the buttons when signed in).
export default function Home({ user }) {
  return (
    <div className="space-y-12">
      {/* 1. HERO */}
      <section className="py-4 sm:py-10">
        <p className="mb-3 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          For students with an ac.bd email
        </p>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          A calm, private workspace for your course notes
        </h1>
        <p className="mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Campus Workspace lets you sign in with your institutional email and keep personal notes that stay
          available whenever you log in.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {user ? (
            <Link to="/dashboard" className={cn(buttonVariants({ size: "lg" }))}>
              Open my workspace
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : (
            <>
              <Link to="/login" className={cn(buttonVariants({ size: "lg" }))}>
                Sign in
              </Link>
              <Link to="/register" className={cn(buttonVariants({ size: "lg", variant: "outline" }))}>
                Create an account
              </Link>
            </>
          )}
        </div>
      </section>

      {/* 2. FEATURES */}
      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="mb-4 text-xl font-semibold text-slate-900">
          What you get
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <div className="mb-1 w-fit rounded-lg bg-indigo-50 p-2.5 text-indigo-700">
                  <feature.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section aria-labelledby="steps-heading">
        <Card>
          <CardHeader>
            <CardTitle id="steps-heading">How it works</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
