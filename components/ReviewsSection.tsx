const reviews = [
  {
    name: "Fathima R.",
    quote:
      "The Hair Care Oil made my hair so thick and shiny within weeks! Completely natural and smells amazing.",
  },
  {
    name: "Priya M.",
    quote:
      "I've been using the Skin Whitening Oil for my baby and she has gorgeous glowing skin. So gentle!",
  },
  {
    name: "Sara K.",
    quote:
      "The Beetroot Lip Balm is my favourite. Gives a natural tint and keeps lips soft all day.",
  },
];

export default function ReviewsSection() {
  return (
    <section className="bg-warmwhite px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center text-5xl text-charcoal">
          What Our Customers Say
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="rounded-2xl bg-white p-6 shadow-md"
            >
              <p className="mb-3 text-gold">★★★★★</p>
              <p className="text-text-body">“{review.quote}”</p>
              <p
                className="mt-4 text-xl font-bold text-charcoal"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                {review.name}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
