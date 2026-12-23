import type { ReactNode } from "react";

// Use a native button. Tracked anchors can navigate after analytics finishes,
// even if a click listener already opened the dialog and prevented default.
export function InstallButton({ children, className, event }: {
  children: ReactNode;
  className?: string;
  event?: string;
}) {
  return (
    <button type="button" className={className} aria-haspopup="dialog" aria-controls="install-pop"
      data-install-open=""
      data-umami-event={event}>
      {children}
    </button>
  );
}
