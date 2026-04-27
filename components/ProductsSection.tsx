"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import Toast from "@/components/Toast";
import { products } from "@/data/products";

type ToastItem = {
  id: number;
  message: string;
};

export default function ProductsSection() {
  const [prices, setPrices] = useState<Record<number, number>>({});
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const generatedPrices = products.reduce<Record<number, number>>(
      (acc, product) => {
        acc[product.id] = Math.floor(Math.random() * (800 - 299 + 1)) + 299;
        return acc;
      },
      {},
    );
    setPrices(generatedPrices);
  }, []);

  const showToast = () => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message: "Added to cart ✓" }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 2000);
  };

  return (
    <section id="products" className="bg-cream px-4 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 text-center text-5xl text-charcoal">
          Our Products
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              price={prices[product.id] ?? 0}
              showToast={showToast}
            />
          ))}
        </div>
      </div>
      <Toast toasts={toasts} />
    </section>
  );
}
