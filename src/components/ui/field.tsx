import { ChevronDown } from "lucide-react";
import { Label as LabelPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-xl border border-edge bg-night/60 px-4 text-base text-foam transition-colors placeholder:text-mist/80 hover:border-mist focus-visible:border-foam aria-invalid:border-danger";

export function Label({ className, ...props }: ComponentProps<typeof LabelPrimitive.Root>) {
  return <LabelPrimitive.Root className={cn("block text-[0.9375rem] font-semibold text-foam", className)} {...props} />;
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(control, "min-h-40 resize-y py-3 leading-relaxed", className)} {...props} />;
}

/** Native select: reliable on mobile and with assistive technology. */
export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <span className="relative block">
      <select className={cn(control, "h-12 appearance-none pr-11", className)} {...props}>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-foam" />
    </span>
  );
}
