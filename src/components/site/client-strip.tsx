import Image from "next/image";
import { clients } from "@/content/clients";

/** The strip slides by half its length, so each half must be wider than any screen: three sets of logos, about 4,500 pixels. */
const COPIES = [1, 2, 3, 4, 5];

/** Glass strip of client logos. It needs a picture or light behind it. The pause control in the footer stops it. */
export function ClientStrip() {
  const row = (copy: boolean, key?: number) => (
    <ul key={key} aria-hidden={copy || undefined} className="flex shrink-0 items-center gap-x-[clamp(3rem,5vw,5.5rem)] pr-[clamp(3rem,5vw,5.5rem)] motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6 motion-reduce:pr-0">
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
          <div className="contents motion-reduce:hidden">{COPIES.map((k) => row(true, k))}</div>
        </div>
      </div>
    </div>
  );
}
