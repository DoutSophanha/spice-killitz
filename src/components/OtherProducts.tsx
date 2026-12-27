"use client";

import { useRef } from "react";
import { OTHER_PRODUCTS_ORDER, getProductBySlug, type ProductItem } from "@/data/products";
import ProductCard from "./ProductCard";
import SplitHeading from "./SplitHeading";

interface OtherProductsProps {
  currentSlug: string;
}

export default function OtherProducts({ currentSlug }: OtherProductsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const items: ProductItem[] = OTHER_PRODUCTS_ORDER.filter(
    (slug) => slug !== currentSlug
  )
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is ProductItem => Boolean(p));

  const onMouseDown = (e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el || !dragRef.current.active) return;
    const x = e.pageX - el.offsetLeft;
    el.scrollLeft = dragRef.current.scrollLeft - (x - dragRef.current.startX);
  };

  const onMouseUp = () => {
    dragRef.current.active = false;
  };

  return (
    <section className="other-products">
      <div style={{ padding: "0 clamp(30px, 2vw, 40px)", width: "100%" }}>
        <div className="page-hero__grid">
          <SplitHeading
            as="h2"
            lines={["The other products"]}
            className="other-products__heading"
          />
        </div>
      </div>

      <div className="other-products__track-wrap">
        <div
          ref={trackRef}
          className="other-products__track"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          {items.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
