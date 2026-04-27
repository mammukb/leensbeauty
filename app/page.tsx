import dynamic from "next/dynamic";
import CartDrawer from "@/components/CartDrawer";
import Navbar from "@/components/Navbar";
import ScrollReveal from "@/components/ScrollReveal";

const HeroSection = dynamic(() => import("@/components/HeroSection"));
const OurStory = dynamic(() => import("@/components/OurStory"));
const ProductsSection = dynamic(() => import("@/components/ProductsSection"));
const ReviewsSection = dynamic(() => import("@/components/ReviewsSection"));
const ContactSection = dynamic(() => import("@/components/ContactSection"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <ScrollReveal>
          <HeroSection />
        </ScrollReveal>
        <ScrollReveal>
          <OurStory />
        </ScrollReveal>
        <ScrollReveal>
          <ProductsSection />
        </ScrollReveal>
        <ScrollReveal>
          <ReviewsSection />
        </ScrollReveal>
        <ScrollReveal>
          <ContactSection />
        </ScrollReveal>
      </main>
      <ScrollReveal>
        <Footer />
      </ScrollReveal>
      <CartDrawer />
    </>
  );
}
