// Import cva for style variants and the class-name helper.
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

// Alert colours: info (default), success, warning and destructive (error).
const alertVariants = cva("rounded-lg border px-4 py-3 text-sm", {
  variants: {
    variant: {
      default: "border-indigo-200 bg-indigo-50 text-indigo-900",
      success: "border-emerald-200 bg-emerald-50 text-emerald-900",
      warning: "border-amber-200 bg-amber-50 text-amber-900",
      destructive: "border-red-200 bg-red-50 text-red-900",
    },
  },
  defaultVariants: { variant: "default" },
});

// Alert shows feedback. Errors use role="alert", other messages use role="status".
export function Alert({ className, variant, ...props }) {
  const role = variant === "destructive" ? "alert" : "status";
  return <div role={role} className={cn(alertVariants({ variant }), className)} {...props} />;
}

// AlertTitle is the bold first line.
export function AlertTitle({ className, ...props }) {
  return <p className={cn("font-semibold", className)} {...props} />;
}

// AlertDescription is the normal text below it.
export function AlertDescription({ className, ...props }) {
  return <div className={cn("leading-relaxed", className)} {...props} />;
}
