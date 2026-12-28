import { LegalPage } from "@/components/site/legal-page";
import { photos, type SitePhoto } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Image Credits", description: "Where the photographs and maps on the Atlantic Alliances website come from.", path: "/image-credits" });

export default function ImageCreditsPage() {
  return (
    <LegalPage title="Image Credits">
      <p>The photographs on this website illustrate our industry. They do not show our own premises, vehicles or staff. We have cropped them and adjusted their colours.</p>
      <h2>Photographs</h2>
      <p>All are from Unsplash, under the <a className="text-link" href="https://unsplash.com/license">Unsplash Licence</a>.</p>
      <ul>
        {Object.values<SitePhoto>(photos).map((p) => (
          <li key={p.src}><a className="text-link" href={p.source}>{p.alt}</a>{p.author && `, by ${p.author}`}</li>
        ))}
      </ul>
      <h2>Drawings and maps</h2>
      <p>The animated drawings were made for this website. The land shapes on the globe come from Natural Earth, which is in the public domain.</p>
      <h2>Client logos</h2>
      <p>Logos belong to their owners. We show them in one colour to identify our clients.</p>
    </LegalPage>
  );
}
