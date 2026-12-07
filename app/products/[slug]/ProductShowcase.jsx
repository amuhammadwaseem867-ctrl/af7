"use client";

import { useCallback, useState } from "react";
import Image from "@/components/BaseImage";
import { AnimatePresence, motion } from "framer-motion";
import Lightbox from "@/components/Lightbox";

const ease = [0.16, 1, 0.3, 1];

// Spec-sheet style product header: a compact image viewer with thumbnails on
// the left, product information and the tape colour picker on the right.
export default function ProductShowcase({ images, tapes, title, isVislon, actions, children }) {
  const [view, setView] = useState({ kind: "image", index: 0 });
  const [openIndex, setOpenIndex] = useState(null);
  const closeLightbox = useCallback(() => setOpenIndex(null), []);

  const tape = view.kind === "tape" ? tapes[view.index] : null;
  const src = tape ? tape.image : images[view.index];
  const alt = tape
    ? `AF7 ${title}, ${tape.name.toLowerCase()} tape`
    : `AF7 ${title} ${view.index + 1}`;

  return (
    <div className="product-showcase">
      <div className="product-media">
        <button
          type="button"
          className="product-media-main"
          onClick={() => setOpenIndex(view.kind === "image" ? view.index : 0)}
          aria-label={`Enlarge ${title} image`}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={src}
              className="product-media-frame"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease }}
            >
              <Image src={src} alt={alt} fill preload sizes="(max-width: 800px) 100vw, 480px" />
            </motion.div>
          </AnimatePresence>
          <span className="product-media-hint">
            {tape ? `${tape.name} tape` : `${view.index + 1} / ${images.length}`}
          </span>
        </button>

        {images.length > 1 ? (
          <div className="product-media-thumbs" role="list" aria-label={`${title} views`}>
            {images.map((image, index) => {
              const isActive = view.kind === "image" && view.index === index;
              return (
                <button
                  key={image}
                  type="button"
                  role="listitem"
                  className={`product-media-thumb ${isActive ? "is-active" : ""}`}
                  onClick={() => setView({ kind: "image", index })}
                  aria-label={`Show ${title} view ${index + 1}`}
                  aria-current={isActive}
                >
                  <Image src={image} alt="" fill sizes="80px" />
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      <div className="product-panel">
        {children}

        {tapes ? (
          <div className="product-panel-block">
            <div className="product-panel-block-head">
              <span>Tape colour</span>
              <strong>{tape ? tape.name : "Pick to preview"}</strong>
            </div>
            <div className="product-swatches" role="radiogroup" aria-label="Tape colour">
              {tapes.map((option, index) => {
                const isActive = view.kind === "tape" && view.index === index;
                return (
                  <button
                    key={option.name}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    aria-label={option.name}
                    title={option.name}
                    className={isActive ? "is-active" : ""}
                    onClick={() => setView({ kind: "tape", index })}
                  >
                    <span style={{ background: option.color }} />
                  </button>
                );
              })}
            </div>
            <p className="product-panel-note">
              {isVislon
                ? "Tape and teeth come in the same colour. Other colours on request."
                : "Teeth, slider and finish stay the same. Exact shades are matched to your sample."}
            </p>
          </div>
        ) : null}

        {actions}
      </div>

      <AnimatePresence>
        {openIndex !== null ? (
          <Lightbox
            images={images.map((image, index) => ({ src: image, alt: `${title} ${index + 1}` }))}
            title={title}
            index={openIndex}
            onClose={closeLightbox}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
