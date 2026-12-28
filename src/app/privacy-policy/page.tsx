import Link from "next/link";
import { LegalPage } from "@/components/site/legal-page";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What personal information the Atlantic Alliances website collects, why we use it, who handles it and how to contact us about it.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="28 December 2026">
      <p>
        This policy explains what personal information {site.name} (“we”, “us”) collects through this website and what we do with it. The site
        has no customer accounts, payments, shipment tracking, analytics or advertising.
      </p>

      <h2>Information you give us</h2>
      <p>When you send the enquiry form, we receive:</p>
      <ul>
        <li>your name and email address</li>
        <li>your company name and phone number, if you choose to give them</li>
        <li>the type of enquiry, any freight details you add, and your message</li>
      </ul>
      <p>If you email or call us instead, we receive whatever you choose to share. Please do not send sensitive personal information.</p>

      <h2>Information handled automatically</h2>
      <p>
        Like most websites, ours runs on a hosting service that processes technical details, such as your IP address and browser type, to deliver
        pages and keep the service secure. The enquiry form also uses your IP address for a short time to limit repeated submissions.
      </p>

      <h2>How we use it</h2>
      <p>
        We use enquiry details to read, answer and follow up your enquiry. We do not sell them, and the website does not use them for advertising
        or add you to a mailing list.
      </p>

      <h2>Who else handles it</h2>
      <ul>
        <li>Our website hosting provider, which runs the site.</li>
        <li>Resend, an email delivery service, which passes form messages to our inbox when online sending is switched on.</li>
        <li>Our email provider, where messages are received.</li>
      </ul>
      <p>These providers may process information outside Sri Lanka. We may also disclose information where the law requires it.</p>

      <h2>How long we keep it</h2>
      <p>
        The website itself does not store enquiries in a database. Messages stay in our email inbox for as long as we need them to deal with your
        enquiry and any business that follows. You can ask us to delete yours.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask what information we hold about you, or ask us to correct or delete it. You may also have rights under data protection law
        where you live, including in Sri Lanka.
      </p>

      <h2>Links to other sites</h2>
      <p>
        We link to Facebook, Instagram, LinkedIn, Google Maps, Sri Lanka Customs and Unsplash. Those sites open only if you follow the
        link, and their own privacy policies apply there.
      </p>

      <h2>Cookies</h2>
      <p>This website sets a cookie only when you save a choice in Cookie Settings, and it does not track you. See our{" "}
        <Link href="/cookie-policy" className="text-link">Cookie Policy</Link>.</p>

      <h2>Contact and changes</h2>
      <p>
        For any privacy question, email <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a> or write to us at{" "}
        {site.address.street}, {site.address.locality}, {site.address.country}. If this policy changes, we will update this page and its date.
      </p>
    </LegalPage>
  );
}
