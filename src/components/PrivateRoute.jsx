// Import Navigate to redirect people who are not allowed in.
import { Navigate } from "react-router-dom";

// PrivateRoute: shows the page only for a signed-in, verified @ac.bd user.
// Props: user (null when not allowed) and children (the private page).
// App already waits for Firebase to finish checking, so user === null really means "not signed in".
export default function PrivateRoute({ user, children }) {
  if (!user) {
    // replace: the private URL is not kept in the browser history.
    return <Navigate to="/login" replace state={{ notice: "Please log in with your verified institutional email to open that page." }} />;
  }
  return children;
}
