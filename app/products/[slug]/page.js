import Image from "@/components/BaseImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct } from "@/data/products";
import { finishes } from "@/data/company";
import ProductShowcase from "./ProductShowcase";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reveal from "@/components/motion/Reveal";
import "./product-detail.css";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return {
      title: "Product | AF7",
    };
  }

  return {
    title: product.title,
    description: product.description,
  };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const isMetalProduct = ["metal", "aluminium"].includes(product.family);
  const related = [
    ...products.filter((p) => p.slug !== slug && p.family === product.family),
    ...products.filter((p) => p.slug !== slug && p.family !== product.family),
  ].slice(0, 4);

  const specs = [
    ["Reference", product.code],
    ["Size", product.size ?? "On request"],
    ["Construction", product.familyLabel],
    ["Material", product.material],
    ["Category", product.category],
    ["Applications", product.applications],
    ["Made in", "Lahore, Pakistan"],
  ];

  return (
    <main className="product-detail-page">
      <section className="product-detail-intro">
        <div className="product-detail-container">
          <Reveal className="product-detail-topline" y={16}>
            <nav className="product-detail-crumbs" aria-label="Breadcrumb">
              <Link href="/products">Products</Link>
              <span aria-hidden="true">/</span>
              <span>{product.familyLabel}</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{product.title}</span>
            </nav>
            <span>
              {product.number} / {String(products.length).padStart(2, "0")}
            </span>
          </Reveal>

          <ProductShowcase
            images={product.images}
            tapes={product.tapes}
            title={product.title}
            isVislon={product.slug === "vislon-zippers"}
            actions={
                <div className="product-detail-actions">
                  <WhatsAppButton product={product.title} />
                  <Link
                    href={`/contact?product=${product.slug}`}
                    className="af7-button af7-button-dark product-detail-enquire"
                  >
                    <span>Send a Product Enquiry</span>
                  </Link>
                </div>
            }
          >
            <span className="product-detail-eyebrow">
              {product.familyLabel} · {product.code}
            </span>
            <h1 className="product-detail-title">{product.title}</h1>
            <p className="product-detail-lead">{product.description}</p>

            <dl className="product-spec-table">
              {specs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            {isMetalProduct ? (
              <div className="product-panel-block">
                <div className="product-panel-block-head">
                  <span>Available finishes</span>
                  <strong>{finishes.items.length} options</strong>
                </div>
                <ul className="product-finish-chips">
                  {finishes.items.map((finish) => (
                    <li key={finish.name}>
                      <span style={{ background: finish.swatch }} aria-hidden="true" />
                      {finish.name}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

          </ProductShowcase>
        </div>
      </section>

      <section className="product-related" aria-labelledby="product-related-title">
        <div className="product-detail-container">
          <div className="product-related-head">
            <h2 id="product-related-title">More from the range</h2>
            <Link href="/products" className="product-related-all">
              All products
            </Link>
          </div>
          <ul className="product-related-grid">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/products/${item.slug}`} className="product-related-card">
                  <div className="product-related-image">
                    <Image
                      src={item.cover}
                      alt={`AF7 ${item.title}`}
                      fill
                      sizes="(max-width: 800px) 50vw, 300px"
                    />
                  </div>
                  <span>{item.familyLabel}</span>
                  <strong>{item.title}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
