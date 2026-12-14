// Import the class-name helper.
import { cn } from "../../lib/utils";

// Label is the text above a field. Use htmlFor so clicking it focuses the input.
export function Label({ className, ...props }) {
  return <label className={cn("text-sm font-medium text-slate-800", className)} {...props} />;
}
