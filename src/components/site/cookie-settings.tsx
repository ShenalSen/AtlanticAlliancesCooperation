"use client";

import { Check, X } from "lucide-react";
import Link from "next/link";
import { Dialog, Switch } from "radix-ui";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cookieGroups, type CookieGroupId } from "@/content/cookies";
import { allOptional, hasConsent, saveConsent, setCookiePanelOpen, useCookiePanelOpen } from "@/lib/consent";
import { startMotionPreference } from "@/lib/motion-preference";

/** Opens the settings from anywhere, such as the footer. */
export function CookieSettingsLink({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <button type="button" data-needs-js className={className} onClick={() => setCookiePanelOpen(true)}>
      {children}
    </button>
  );
}

function Panel({ onSave }: { onSave: (allowed: CookieGroupId[]) => void }) {
  const [allowed, setAllowed] = useState(() => allOptional.filter(hasConsent));
  return (
    <>
      <div className="overflow-y-auto overscroll-contain p-6 pb-4">
        <Dialog.Title className="display-3 pr-10">Cookie settings</Dialog.Title>
        <Dialog.Description className="mt-2">
          Optional cookies stay off unless you allow them. You can change your choice here at any time.{" "}
          <Link href="/cookie-policy" className="text-link" onClick={() => setCookiePanelOpen(false)}>Cookie Policy</Link>
        </Dialog.Description>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {cookieGroups.map((g) => (
            <li key={g.id} className="flex items-start justify-between gap-5 py-3.5">
              <div>
                <h3 id={`cookie-${g.id}`} className="font-semibold text-foam">{g.name}</h3>
                <p id={`cookie-${g.id}-text`} className="mt-0.5 text-[0.9375rem] leading-snug">{g.text}</p>
              </div>
              {g.inUse && g.id !== "necessary" ? (
                <Switch.Root
                  aria-labelledby={`cookie-${g.id}`}
                  aria-describedby={`cookie-${g.id}-text`}
                  checked={allowed.includes(g.id)}
                  onCheckedChange={(on) => setAllowed((a) => (on ? [...a, g.id] : a.filter((id) => id !== g.id)))}
                  className="mt-0.5 h-7 w-12 shrink-0 rounded-full border border-edge bg-night transition-colors data-[state=checked]:border-blue data-[state=checked]:bg-blue"
                >
                  <Switch.Thumb className="block size-5 translate-x-0.5 rounded-full bg-mist transition-[translate,background-color] data-[state=checked]:translate-x-6 data-[state=checked]:bg-night" />
                </Switch.Root>
              ) : (
                <span className="mt-0.5 shrink-0 text-[0.9375rem] font-semibold text-foam">{g.inUse ? "Always on" : "Not in use"}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-2.5 p-6 pt-2">
        <Button className="px-3" onClick={() => onSave(allOptional)}>Accept All</Button>
        <Button className="px-3" onClick={() => onSave([])}>Reject Optional</Button>
        <Button variant="outline" className="col-span-2" onClick={() => onSave(allowed)}>Save My Preferences</Button>
      </div>
    </>
  );
}

/** Round cookie with a bite taken out of the top right. */
function CookieIcon() {
  return (
    <svg aria-hidden viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-7">
      <path d="M18.2 3.7A12.5 12.5 0 1 0 28.4 14.6a3.6 3.6 0 0 1-4.6-2.4 3.7 3.7 0 0 1-4.7-3.6 3.6 3.6 0 0 1-.9-4.9Z" />
      <circle cx="12.4" cy="11.4" r="2.1" />
      <circle cx="11" cy="19.4" r="2.5" />
      <circle cx="19.6" cy="21.2" r="2.1" />
      <circle cx="18" cy="15.2" r="1.1" />
      <g fill="currentColor" stroke="none"><circle cx="7.4" cy="15" r="1.1" /><circle cx="15.4" cy="24.6" r="1.1" /><circle cx="23.8" cy="17.2" r="1.1" /></g>
    </svg>
  );
}

/** Corner button and settings panel. It never opens by itself: nothing optional runs without a choice. */
export function CookieSettings() {
  const open = useCookiePanelOpen();
  const [saved, setSaved] = useState(false);
  const opener = useRef<Element | null>(null);

  useEffect(startMotionPreference, []);
  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(false), 3000);
    return () => clearTimeout(timer);
  }, [saved]);

  return (
    <section aria-label="Cookies" data-needs-js>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setCookiePanelOpen(true)}
        title="Cookie settings"
        className="fixed bottom-4 left-4 z-30 flex size-12 items-center justify-center rounded-full border border-foam/40 bg-shelf text-foam shadow-[inset_0_1px_0_rgb(234_241_248/0.25)] transition-colors hover:border-foam hover:bg-line print:hidden"
      >
        {saved ? <Check aria-hidden className="size-6" /> : <CookieIcon />}
        <span className="sr-only">{saved ? "Choices saved" : "Cookie settings"}</span>
      </button>
      <p role="status" className="sr-only">{saved ? "Your cookie choices are saved." : ""}</p>
      <Dialog.Root open={open} onOpenChange={setCookiePanelOpen} modal={false}>
        <Dialog.Portal>
          <Dialog.Content
            onOpenAutoFocus={(e) => {
              opener.current = document.activeElement;
              e.preventDefault();
              (e.currentTarget as HTMLElement).focus();
            }}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              // Leave focus alone if the visitor has already moved it by clicking elsewhere.
              if (document.activeElement === document.body && opener.current instanceof HTMLElement) opener.current.focus();
            }}
            className="settle fixed bottom-4 left-4 z-40 flex max-h-[calc(100dvh-7rem)] w-[min(27rem,calc(100vw-2rem))] flex-col rounded-2xl glass outline-none [--d:0s]"
          >
            <Panel
              onSave={(allowed) => {
                saveConsent(allowed);
                setSaved(true);
                setCookiePanelOpen(false);
              }}
            />
            <Dialog.Close aria-label="Close cookie settings" className="absolute right-2 top-2 inline-flex size-11 items-center justify-center text-foam hover:text-blue-text">
              <X aria-hidden className="size-5" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
