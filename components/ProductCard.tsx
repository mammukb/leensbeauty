"use client";

import Image from "next/image";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

type ProductCardProps = {
  product: Product;
  price: number;
  showToast: () => void;
};

export default function ProductCard({
  product,
  price,
  showToast,
}: ProductCardProps) {
  const { dispatch } = useCart();

  const addToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price,
        qty: 1,
        image: product.image,
      },
    });
    showToast();
  };

  return (
    <article className="rounded-2xl bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="w-full overflow-hidden rounded-xl">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={750}
          loading="lazy"
          className="h-auto w-full object-contain object-center transition-transform duration-300 hover:scale-105"
        />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-charcoal">
        {product.name}
      </h3>
      <p className="mt-1 text-sm text-text-muted">{product.desc}</p>
      <p className="mt-3 text-2xl font-bold text-gold">₹{price}</p>
      <button
        onClick={addToCart}
        className="mt-4 w-full rounded-lg bg-gold px-4 py-2 font-medium text-charcoal transition hover:bg-gold/80"
      >
        Add to Cart
      </button>
    </article>
  );
}
