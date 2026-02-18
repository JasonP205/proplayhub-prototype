"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import { cn } from "@/lib/utils";

type BottomSheetContextType = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const BottomSheetContext = createContext<BottomSheetContextType | null>(null);

function useBottomSheet() {
  const ctx = useContext(BottomSheetContext);
  if (!ctx) throw new Error("BottomSheet must be used inside BottomSheet");
  return ctx;
}

/* ================= Root ================= */

type BottomSheetProps = {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function BottomSheet({
  children,
  open: controlledOpen,
  onOpenChange,
}: BottomSheetProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = (value: boolean) => {
    if (!isControlled) {
      setUncontrolledOpen(value);
    }
    onOpenChange?.(value);
  };

  return (
    <BottomSheetContext.Provider value={{ open, setOpen }}>
      {children}
    </BottomSheetContext.Provider>
  );
}

/* ================= Trigger ================= */

export function BottomSheetTrigger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { setOpen } = useBottomSheet();

  return (
    <div
      onClick={() => setOpen(true)}
      className={cn("inline-block cursor-pointer", className)}
    >
      {children}
    </div>
  );
}

/* ================= Overlay ================= */

export function BottomSheetOverlay({
  className,
}: {
  className?: string;
}) {
  const { open, setOpen } = useBottomSheet();

  return (
    <div
      onClick={() => setOpen(false)}
      className={cn(
        "fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 z-40",
        open ? "opacity-100 visible" : "opacity-0 invisible",
        className
      )}
    />
  );
}

/* ================= Content ================= */

export function BottomSheetContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { open, setOpen } = useBottomSheet();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  return (
    <>
      <BottomSheetOverlay />

      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ease-out",
          open ? "translate-y-0" : "translate-y-full"
        )}
      >
        <div
          className={cn(
            "w-full bg-white dark:bg-[#0b1121] rounded-t-4xl max-h-[95vh] overflow-y-auto scrollbar-hide shadow-2xl relative",
            className
          )}
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/10 dark:bg-white/10 text-slate-500 dark:text-white flex items-center justify-center backdrop-blur active:scale-90 transition"
          >
            ✕
          </button>

          {children}
        </div>
      </div>
    </>
  );
}
