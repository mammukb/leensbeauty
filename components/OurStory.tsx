import Image from "next/image";

export default function OurStory() {
  return (
    <section id="story" className="bg-warmwhite px-4 py-20 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="relative mx-auto h-[380px] w-[300px]">
          <div className="absolute inset-2 rounded-[40px] border-2 border-gold" />
          <div className="absolute inset-0  rounded-[40px] border-2 border-gold " >
            <Image
              src="/images/logo.jpg"
              alt="Newborn's care product"
              fill
              loading="lazy"
              className="object-cover"
            />
          </div>
          
        
        </div>

        <div>
          <p className="text-sm uppercase tracking-widest text-gold">
            OUR STORY
          </p>
          <h2 className="mt-3 text-4xl text-charcoal md:text-5xl">
            Crafted with Love, Rooted in Nature
          </h2>
          <p className="mt-5 leading-7 text-text-body">
            Leen&apos;s Beauty was born from a simple belief: nature holds the
            purest answers for skin and hair care. Every formula is handcrafted
            with thoughtfully selected ingredients, blending tradition and care
            into each bottle. We create products for families who value gentle,
            effective, and naturally beautiful results.
          </p>
          <hr className="mt-6 w-10 border-gold border-t-2" />
        </div>
      </div>
    </section>
  );
}
