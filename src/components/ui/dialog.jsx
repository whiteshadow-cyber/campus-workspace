// Import Radix Dialog: it handles focus trapping, Escape key and screen readers for us.
import * as DialogPrimitive from "@radix-ui/react-dialog";
// Import the close icon and the class-name helper.
import { X } from "lucide-react";
import { cn } from "../../lib/utils";

// Dialog is controlled with state: <Dialog open={open} onOpenChange={setOpen}>.
export const Dialog = DialogPrimitive.Root;

// DialogContent shows the dark overlay and the white box in the middle of the screen.
export function DialogContent({ className, children, ...props }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-slate-900/50" />
      <DialogPrimitive.Content
        className={cn(
          "fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6",
          className
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close
          className="absolute right-4 top-4 rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label="Close dialog"
        >
          <X className="h-4 w-4" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

// DialogHeader groups the title and description.
export function DialogHeader({ className, ...props }) {
  return <div className={cn("mb-4 flex flex-col gap-1.5 pr-6", className)} {...props} />;
}

// DialogTitle is required by Radix for accessibility.
export function DialogTitle({ className, ...props }) {
  return <DialogPrimitive.Title className={cn("text-lg font-semibold text-slate-900", className)} {...props} />;
}

// DialogDescription explains the dialog in one sentence.
export function DialogDescription({ className, ...props }) {
  return <DialogPrimitive.Description className={cn("text-sm text-slate-600", className)} {...props} />;
}

// DialogFooter holds the action buttons (stacked on mobile, in a row on larger screens).
export function DialogFooter({ className, ...props }) {
  return <div className={cn("mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}
