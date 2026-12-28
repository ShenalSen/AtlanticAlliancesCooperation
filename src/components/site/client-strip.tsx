import Image from "next/image";
import { clients } from "@/content/clients";

/** Glass strip of client logos. It needs a picture or light behind it. The pause control in the footer stops it. */
export function ClientStrip() {
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 items-center gap-x-[clamp(3rem,5vw,5.5rem)] pr-[clamp(3rem,5vw,5.5rem)] motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6 motion-reduce:pr-0">
      {clients.map((c) => (
        <li key={c.file} className="shrink-0">
          <Image src={`/images/clients/${c.file}.png`} alt={copy ? "" : c.name} width={c.width} height={c.height} unoptimized loading="eager" style={{ height: `${3.6 * c.scale}rem` }} className="w-auto max-w-none" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="glass relative border-x-0 py-6">
      <h2 className="sr-only">Our clients</h2>
      <div className="overflow-hidden mask-r-from-90% mask-r-to-100% mask-l-from-85% mask-l-to-94% motion-reduce:mask-none motion-reduce:px-6">
        <div className="marquee-track flex w-max motion-reduce:w-auto">
          {row(false)}
          <div className="contents motion-reduce:hidden">{row(true)}</div>
        </div>
      </div>
    </div>
  );
}
