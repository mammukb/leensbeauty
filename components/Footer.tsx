export default function Footer() {
  return (
    <footer className="bg-charcoal px-4 py-12 text-warmwhite md:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-3xl italic text-gold">Leen&apos;s</h3>
          <p className="mt-2 text-sm text-gold-light">
            Pure natural care for timeless beauty.
          </p>
        </div>
        <div>
          <h4 className="font-medium">Navigation</h4>
          <ul className="mt-2 space-y-1 text-sm text-gold-light">
            <li>Home</li>
            <li>Our Story</li>
            <li>Products</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium">Social</h4>
          <p className="mt-2 text-sm text-gold-light">
            Instagram: @leen_official__
          </p>
          <p className="text-sm text-gold-light">WhatsApp: +91 9999965478</p>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-gold-light/30 pt-4 text-center text-xs text-gold-light">
        © 2025 Leen&apos;s. All rights reserved. | Crafted with ❤️
      </div>
    </footer>
  );
}
