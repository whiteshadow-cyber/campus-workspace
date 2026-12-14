// Import the Card and Alert pieces.
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

// SetupRequired: friendly screen shown when the .env file is missing or incomplete.
// Props: missingKeys (array of variable names that are still empty).
export default function SetupRequired({ missingKeys }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl items-center px-4 py-10">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Firebase setup needed</CardTitle>
          <CardDescription>The app cannot start until your Firebase web config is in a .env file.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-700">
          <ol className="list-decimal space-y-1 pl-5">
            <li>Copy <code className="rounded bg-slate-100 px-1">.env.example</code> to <code className="rounded bg-slate-100 px-1">.env</code>.</li>
            <li>Paste your six Firebase values (Firebase console, Project settings, Your apps).</li>
            <li>Stop the dev server and run <code className="rounded bg-slate-100 px-1">npm run dev</code> again.</li>
          </ol>
          <div>
            <p className="font-medium">Still empty:</p>
            <ul className="mt-1 list-disc pl-5 font-mono text-xs">
              {missingKeys.map((key) => (
                <li key={key}>{key}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
