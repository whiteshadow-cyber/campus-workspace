// Import router link and UI pieces.
import { Link } from "react-router-dom";
import { buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { cn } from "../lib/utils";

// NotFound: fallback page for any address that does not match a route.
export default function NotFound() {
  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <p className="text-sm font-semibold text-indigo-600">Error 404</p>
          <CardTitle className="text-2xl">Page not found</CardTitle>
          <CardDescription>The page you are looking for does not exist or has been moved.</CardDescription>
        </CardHeader>
        <CardContent>
          <Link to="/" className={cn(buttonVariants())}>
            Back to home
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
