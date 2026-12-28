"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;
export const SheetTitle = Dialog.Title;

export function SheetContent({ className, children, ...props }: ComponentProps<typeof Dialog.Content>) {
  return (
    <Dialog.Portal>
      <Dialog.Content
        aria-describedby={undefined}
        className={cn("fixed inset-0 z-50 flex flex-col overflow-y-auto bg-night text-foam", className)}
        {...props}
      >
        {children}
        <Dialog.Close className="absolute right-3 top-3 inline-flex size-12 items-center justify-center" aria-label="Close menu">
          <X aria-hidden className="size-6" />
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
