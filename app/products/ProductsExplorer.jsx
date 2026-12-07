"use client";

import { useState } from "react";
import Image from "@/components/BaseImage";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { productFilters, products } from "@/data/products";

const filters = productFilters.map((f) => ({
  label: f.label,
  match: (p) => f.id === "all" || p.family === f.id,
}));

const ease = [0.16, 1, 0.3, 1];

export default function ProductsExplorer() {
  const [filter, setFilter] = useState("All");
  const active = filters.find((item) => item.label === filter);
  const visible = products.filter(active.match);

  return (
    <LayoutGroup>
      <div className="products-catalog">
        <aside className="products-rail" aria-label="Product categories">
          <span className="products-rail-label">Categories</span>
          <div className="products-filters" role="toolbar" aria-label="Filter products">
            {filters.map((item) => {
              const count = products.filter(item.match).length;
              const isActive = item.label === filter;
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`products-filter ${isActive ? "is-active" : ""}`}
                  onClick={() => setFilter(item.label)}
                  aria-pressed={isActive}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="products-filter-pill"
                      className="products-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  ) : null}
                  <span className="products-filter-label">{item.label}</span>
                  <span className="products-filter-count">{String(count).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>

          <div className="products-rail-help">
            <strong>Need a specific spec?</strong>
            <p>Size, tape colour, finish and puller can be matched to your sample.</p>
            <Link href="/contact" className="products-rail-link">
              Send an enquiry
            </Link>
          </div>
        </aside>

        <div className="products-results">
          <div className="products-results-head">
            <span>{filter === "All" ? "All products" : filter}</span>
            <span>{String(visible.length).padStart(2, "0")} items</span>
          </div>

          <motion.div layout className="products-grid">
            <AnimatePresence mode="popLayout">
              {visible.map((product, index) => (
                <motion.article
                  layout
                  key={product.slug}
                  className="products-card"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.6, delay: index * 0.04, ease }}
                >
                  <Link href={`/products/${product.slug}`} className="products-card-link">
                    <div className="products-card-image">
                      <Image
                        src={product.cover}
                        alt={`AF7 ${product.title}`}
                        fill
                        sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 260px"
                      />
                      <span className="products-card-tag">{product.code}</span>
                    </div>
                    <div className="products-card-body">
                      <h3>{product.title}</h3>
                      <div className="products-card-meta">
                        <span>{product.familyLabel}</span>
                        <span>
                          {product.images.length} {product.images.length === 1 ? "view" : "views"}
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </LayoutGroup>
  );
}
