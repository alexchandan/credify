"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  labelledBy?: string;
  label?: string;
  variant?: "modal" | "drawer";
  className?: string;
  children: ReactNode;
}

function isOutsideDialog(
  event: PointerEvent,
  dialog: HTMLDialogElement,
): boolean {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

/**
 * Accessible top-layer dialog powered by native `<dialog>` and `showModal()`.
 * Provides browser-managed focus containment, Esc dismissal, and focus return.
 */
export function ModalDialog({
  isOpen,
  onClose,
  labelledBy,
  label,
  variant = "modal",
  className = "",
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;

    function handlePointerDown(event: PointerEvent) {
      if (!dialog) return;
      pressedOutside = isOutsideDialog(event, dialog);
    }

    function handlePointerUp(event: PointerEvent) {
      if (!dialog) return;
      if (pressedOutside && isOutsideDialog(event, dialog)) {
        onClose();
      }
      pressedOutside = false;
    }

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isOpen, onClose]);

  const baseClasses =
    variant === "drawer"
      ? "fixed inset-y-0 right-0 ml-auto mr-0 my-0 h-dvh max-h-dvh w-full max-w-2xl overflow-y-auto bg-surface p-0 text-left shadow-xl backdrop:bg-slate-950/60"
      : "m-auto w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-border bg-surface p-0 text-left shadow-xl backdrop:bg-slate-950/60";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (isOpen) onClose();
      }}
      {...({ closedby: "any" } as Record<string, string>)}
      className={`${baseClasses} ${className}`.trim()}
    >
      {isOpen ? children : null}
    </dialog>
  );
}
