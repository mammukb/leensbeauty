"use client";

import Image from "next/image";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/banner.jpg"
          alt="Leen Beauty banner"
          fill
          className="object-cover brightness-50"
          priority
        />
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1
          className="animate-fadeInUp text-8xl italic text-gold md:text-9xl"
          style={{ animationDelay: "0.1s" }}
        >
          Leen&apos;s
        </h1>
        <p
          className="animate-fadeInUp mt-3 text-lg uppercase tracking-widest text-warmwhite"
          style={{ animationDelay: "0.25s" }}
        >
          Pure Nature. Timeless Beauty.
        </p>
        <div
          className="animate-fadeInUp mt-8 flex flex-col gap-3 sm:flex-row"
          style={{ animationDelay: "0.4s" }}
        >
          <button
            onClick={() => scrollTo("products")}
            className="rounded-lg bg-gold px-6 py-3 font-medium text-charcoal transition hover:bg-gold/80"
          >
            Explore Products
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="rounded-lg border border-gold px-6 py-3 font-medium text-gold transition hover:bg-gold hover:text-charcoal"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
