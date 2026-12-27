"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProductItem } from "@/data/products";

interface ProductCardProps {
  product: ProductItem;
  className?: string;
}

export default function ProductCard({ product, className = "" }: ProductCardProps) {
  const [active, setActive] = useState(false);

  return (
    <article
      className={`product-card ${active ? "is-active" : ""} ${className}`}
      aria-label={product.name}
      style={{
        backgroundColor: active ? product.hoverBg : "var(--c7)",
      }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <div
        className="product-card__bg"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${product.hoverBg} 0%, ${product.hoverBg} 68%, rgba(255, 255, 255, 0.28) 100%)`,
        }}
      />
      <figure className="product-card__figure">
        <img
          className="product-card__img"
          alt={product.name}
          src={product.cardImg}
          width={352}
          height={460}
        />
      </figure>
      <Link
        className="product-card__link"
        aria-label={product.name}
        href={`/en/dispensa/${product.slug}`}
      />
    </article>
  );
}
