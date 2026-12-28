import { site, type SocialLink } from "@/content/site";
import { cn } from "@/lib/utils";

const icons: Record<SocialLink["id"], string> = {
  facebook: "M14 22v-8.5h2.9l.5-3.5H14V7.8c0-1 .4-1.8 1.9-1.8h1.6V2.9C17.1 2.8 16.2 2.7 15.2 2.7c-2.9 0-4.7 1.7-4.7 4.8V10H7.5v3.5h3V22z",
  instagram:
    "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z",
  linkedin:
    "M3.5 9h3.7v12H3.5zM5.3 3a2.2 2.2 0 1 1 0 4.3 2.2 2.2 0 0 1 0-4.3zM9.5 9H13v1.7c.6-1 1.9-2 3.8-2 3.5 0 4.7 2.2 4.7 5.5V21h-3.7v-6.2c0-1.7-.5-2.9-2.1-2.9-1.7 0-2.5 1.2-2.5 2.9V21H9.5z",
};

/** Plain links, so nothing loads from the networks. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {site.social.map((s) => (
        <li key={s.id}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} (opens in a new tab)`}
            className="inline-flex size-11 items-center justify-center rounded-full glass text-foam transition-colors hover:border-foam/60"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" className="size-5" aria-hidden focusable="false">
              <path d={icons[s.id]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
