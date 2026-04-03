import { Toaster } from "@/components/ui/sonner";
import { useEffect, useRef } from "react";
import AboutSection from "./components/AboutSection";
import AnnouncementBar from "./components/AnnouncementBar";
import ContactSection from "./components/ContactSection";
import FeaturesSection from "./components/FeaturesSection";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import FooterSection from "./components/FooterSection";
import HeroSection from "./components/HeroSection";
import Navigation from "./components/Navigation";
import ProductCategory from "./components/ProductCategory";
import { useActor } from "./hooks/useActor";

const WA_LINK =
  "https://wa.me/2348122458721?text=Hello%2C%20I'm%20interested%20in%20your%20outfits%20from%20TINNA%20LUXE.%20Please%20I'd%20like%20to%20place%20an%20order.";

export const WHATSAPP_LINK = WA_LINK;

export default function App() {
  const { actor } = useActor();
  const hasTracked = useRef(false);

  useEffect(() => {
    if (actor && !hasTracked.current) {
      hasTracked.current = true;
      actor.incrementVisitorCount().catch(() => {});
    }
  }, [actor]);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    const elements = document.querySelectorAll(".reveal");
    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      <AnnouncementBar />
      <Navigation waLink={WA_LINK} />
      <main>
        <HeroSection waLink={WA_LINK} />
        <ProductCategory
          id="maxi-skirts"
          label="MAXI SKIRTS"
          tagline="Graceful, classy, and perfect for any occasion."
          description="Elevate your wardrobe with our stunning collection of flowing maxi skirts. Each piece is crafted to move beautifully and make every step feel like a runway moment."
          images={[
            "/assets/generated/maxi-skirt-1.dim_600x800.jpg",
            "/assets/generated/maxi-skirt-2.dim_600x800.jpg",
            "/assets/generated/maxi-skirt-3.dim_600x800.jpg",
            "/assets/generated/maxi-skirt-4.dim_600x800.jpg",
          ]}
          imageAlts={[
            "Elegant blush maxi skirt",
            "Satin navy maxi skirt",
            "Floral printed maxi skirt",
            "Sleek black maxi skirt",
          ]}
          waLink={WA_LINK}
          bgLight
        />
        <ProductCategory
          id="jorts-jeans"
          label="JORTS & BOYFRIEND JEANS"
          tagline="Effortless street style with a bold edge."
          description="From relaxed boyfriend jeans to chic denim jorts, our denim collection brings the perfect blend of comfort and street-style confidence."
          images={[
            "/assets/generated/jorts-1.dim_600x800.jpg",
            "/assets/generated/jorts-2.dim_600x800.jpg",
            "/assets/generated/boyfriend-jeans-1.dim_600x800.jpg",
          ]}
          imageAlts={[
            "Stylish denim jorts",
            "Trendy casual jorts",
            "Relaxed boyfriend jeans",
          ]}
          waLink={WA_LINK}
        />
        <ProductCategory
          id="dresses"
          label="DRESSES & DINNER GOWNS"
          tagline="Turn heads wherever you go."
          description="From everyday chic to show-stopping dinner gowns, our dress collection is designed to make every occasion unforgettable. Wear confidence. Wear TINNA LUXE."
          images={[
            "/assets/generated/dinner-gown-1.dim_600x800.jpg",
            "/assets/generated/dinner-gown-2.dim_600x800.jpg",
            "/assets/generated/dress-1.dim_600x800.jpg",
            "/assets/generated/dress-2.dim_600x800.jpg",
            "/assets/generated/dress-3.dim_600x800.jpg",
          ]}
          imageAlts={[
            "Elegant dinner gown",
            "Gold sequin formal gown",
            "Blush midi dress",
            "Black bodycon dress",
            "Floral summer dress",
          ]}
          waLink={WA_LINK}
          bgLight
        />
        <ProductCategory
          id="shorts"
          label="BUM SHORTS & LOUNGE SHORTS"
          tagline="Comfort meets style."
          description="Relax in style. Our lounge shorts and bum shorts collection proves that comfortable wear can always be fashion-forward and effortlessly chic."
          images={[
            "/assets/generated/bum-shorts-1.dim_600x800.jpg",
            "/assets/generated/lounge-shorts-1.dim_600x800.jpg",
          ]}
          imageAlts={["High-waisted bum shorts", "Silky lounge shorts"]}
          waLink={WA_LINK}
        />
        <ProductCategory
          id="denim-skirts"
          label="DENIM SHORT SKIRTS"
          tagline="Chic, bold, and irresistible."
          description="Our denim mini skirts are the ultimate statement piece — youthful, bold, and endlessly versatile. Style them up or down for any vibe."
          images={[
            "/assets/generated/denim-skirt-1.dim_600x800.jpg",
            "/assets/generated/denim-skirt-2.dim_600x800.jpg",
          ]}
          imageAlts={["Frayed denim mini skirt", "Button-front denim skirt"]}
          waLink={WA_LINK}
          bgLight
        />
        <ProductCategory
          id="palazzo"
          label="PALAZZO PANTS & TOPS"
          tagline="Style with comfort and elegance."
          description="Float through your day in our wide-leg palazzo pants. Effortlessly elegant and supremely comfortable, these pieces redefine power dressing."
          images={[
            "/assets/generated/palazzo-pants-1.dim_600x800.jpg",
            "/assets/generated/palazzo-pants-2.dim_600x800.jpg",
          ]}
          imageAlts={["Ivory chiffon palazzo pants", "Printed palazzo pants"]}
          waLink={WA_LINK}
        />
        <FeaturesSection />
        <AboutSection waLink={WA_LINK} />
        <ContactSection waLink={WA_LINK} actor={actor} />
      </main>
      <FooterSection waLink={WA_LINK} />
      <FloatingWhatsApp waLink={WA_LINK} />
    </div>
  );
}
