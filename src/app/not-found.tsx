import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export const metadata: Metadata = { title: `Page not found | ${site.shortName}` };

export default function NotFound() {
  return (
    <div className="shell first-screen flex flex-col items-start justify-center pb-20">
      <h1 className="display-1 max-w-[14ch]">We can’t find that page</h1>
      <p className="lede mt-5 max-w-[34rem]">The address may have changed or been typed incorrectly. You can go back to the home page, or call us on {site.phone.display}.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild><Link href="/">Go to Home</Link></Button>
        <Button asChild variant="outline"><Link href="/services">Our Services</Link></Button>
      </div>
    </div>
  );
}
