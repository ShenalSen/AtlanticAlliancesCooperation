import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

/** Closing call to action. The two curves are the logo's arrows: overseas, then home. */
export function Closing({ title, text }: { title: string; text: string }) {
  return (
    <section className="on-light relative overflow-hidden bg-blue text-night">
      <svg aria-hidden viewBox="0 0 800 400" preserveAspectRatio="xMaxYMid slice" className="absolute inset-y-0 right-0 hidden h-full w-[62%] lg:block">
        <path d="M60 470C330 460 560 330 690 60l-46 2 82-110 58 128-40-10C610 390 370 520 60 470z" className="fill-foam/25" />
        <path d="M150 560C420 560 620 440 740 210l-36 0 78-84 40 112-32-10C680 480 460 610 150 560z" className="fill-teal/60" />
      </svg>
      <div className="shell section relative">
        <h2 className="display-2 max-w-[16ch] text-night">{title}</h2>
        <p className="lede mt-5 max-w-[36rem]">{text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild variant="night"><Link href="/contact">Send an Enquiry</Link></Button>
          <Button asChild variant="nightOutline"><a href={site.phone.href}><Phone aria-hidden />{site.phone.display}</a></Button>
          <Button asChild variant="nightOutline"><a href={`mailto:${site.email}`}><Mail aria-hidden />Email us</a></Button>
        </div>
      </div>
    </section>
  );
}
