// Import the class-name helper.
import { cn } from "../../lib/utils";

// Card is the white rounded box that groups related content (shadcn/ui Card).
export function Card({ className, ...props }) {
  return (
    <div
      className={cn("rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm", className)}
      {...props}
    />
  );
}

// CardHeader holds the title and description.
export function CardHeader({ className, ...props }) {
  return <div className={cn("flex flex-col gap-1.5 p-5 sm:p-6", className)} {...props} />;
}

// CardTitle is the heading inside a card.
export function CardTitle({ className, ...props }) {
  return <h3 className={cn("text-lg font-semibold leading-tight tracking-tight", className)} {...props} />;
}

// CardDescription is the small grey text under the title.
export function CardDescription({ className, ...props }) {
  return <p className={cn("text-sm text-slate-600", className)} {...props} />;
}

// CardContent holds the main body.
export function CardContent({ className, ...props }) {
  return <div className={cn("px-5 pb-5 sm:px-6 sm:pb-6", className)} {...props} />;
}

// CardFooter holds actions at the bottom.
export function CardFooter({ className, ...props }) {
  return <div className={cn("flex items-center gap-2 px-5 pb-5 sm:px-6 sm:pb-6", className)} {...props} />;
}
