import Link from "next/link";
import { Closing } from "@/components/site/closing";
import { PageTitle } from "@/components/site/page-title";
import { ProductShowcase } from "@/components/site/product-showcase";
import { products, productsPage } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Products",
  description: "Products we can help you source: car speakers, smart cameras, lunch boxes, PP cups, baby suits, PVC foam boards, mill rollers and floral foam.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <ProductShowcase>
        <PageTitle crumbs={[{ label: "Products" }]} title={productsPage.title} lede={productsPage.lede} />
      </ProductShowcase>
      <section className="section bg-deep">
        <div className="shell">
          <h2 className="display-2">What to tell us</h2>
          <p className="lede mt-4 max-w-[38rem]">These details help a supplier give you a real price. For every product, tell us the quantity too.</p>
          <ul className="mt-10 border-b border-line">
            {products.map((p) => (
              <li key={p.id} className="grid gap-x-10 gap-y-1 border-t border-line py-4 lg:grid-cols-[1.25fr_1.5fr_auto] lg:items-center">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p>{p.tell}</p>
                <Link href={`/contact?product=${p.id}`} className="text-link inline-flex min-h-11 items-center justify-self-start">Ask<span className="sr-only"> about {p.name}</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing {...productsPage.other} />
    </>
  );
}
