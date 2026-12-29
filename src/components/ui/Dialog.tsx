import { type MouseEvent, type ReactNode, useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface DialogProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  /** Extra controls shown next to the close button. */
  actions?: ReactNode;
}

/**
 * Modal built on the native <dialog>: the browser handles the focus trap, Escape,
 * inert background and returning focus. Mount it to open, unmount it to close.
 */
export const Dialog = ({ title, subtitle, onClose, children, actions }: DialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);

  // Layout effect: its cleanup runs while the dialog is still in the DOM, so close() can restore focus
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const closeOnBackdrop = (event: MouseEvent) => {
    if (event.target === ref.current) onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={closeOnBackdrop}
      className="dialog"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-8">
          <div>
            <h2 id="dialog-title" className="text-xl font-semibold text-balance sm:text-2xl">
              {title}
            </h2>
            {subtitle && <p className="mt-1 text-sm text-mute">{subtitle}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {actions}
            <button type="button" onClick={onClose} aria-label="Close" className="icon-button">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        </header>
        <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-8">{children}</div>
      </div>
    </dialog>
  );
};
