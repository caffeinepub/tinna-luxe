import type React from "react";

interface FeatureCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: FeatureCard[] = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <title>Sparkle</title>
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      </svg>
    ),
    title: "Trendy Styles",
    description:
      "Stay ahead of fashion trends with our carefully curated collections updated weekly.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <title>Diamond</title>
        <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.57a2.41 2.41 0 0 0 3.41 0l7.57-7.57a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
      </svg>
    ),
    title: "Premium Quality",
    description:
      "Every piece is crafted with premium fabrics and fine attention to detail for lasting wear.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <title>Price Tag</title>
        <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
        <path d="M7 7h.01" />
      </svg>
    ),
    title: "Affordable Prices",
    description:
      "Luxury fashion doesn't have to break the bank. We offer stylish pieces at prices that work for every budget.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <title>Fast Response</title>
        <path d="m13 2-2 2.5h3L12 7" />
        <path d="M10 14v-3" />
        <path d="M14 14v-3" />
        <path d="M11 19c-1.7 0-3.1-1.3-3.2-3L7 10h10l-.8 6c-.1 1.7-1.5 3-3.2 3Z" />
        <path d="m9 10-1-5.4A2 2 0 0 1 10 2h4a2 2 0 0 1 2 2.5L15 10" />
      </svg>
    ),
    title: "Fast Response",
    description:
      "We respond to all WhatsApp orders quickly. Your style journey is just one message away.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-20 md:py-28"
      style={{ backgroundColor: "oklch(0.12 0.008 285)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-4">
            Why Women Love TINNA LUXE
          </h2>
          <p
            className="font-inter text-sm uppercase tracking-[0.2em] font-medium"
            style={{ color: "oklch(0.80 0.065 20)" }}
          >
            Designed for bold, confident, and stylish women.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feat, i) => (
            <div
              key={feat.title}
              className={`reveal reveal-delay-${i + 1} text-center p-8 border transition-all duration-300 hover:-translate-y-1`}
              style={{
                borderColor: "oklch(0.22 0.01 285)",
                backgroundColor: "oklch(0.16 0.008 285)",
              }}
              data-ocid={`features.card.${i + 1}`}
            >
              <div
                className="inline-flex items-center justify-center w-14 h-14 mb-6"
                style={{ color: "oklch(0.80 0.065 20)" }}
              >
                {feat.icon}
              </div>
              <h3 className="font-playfair text-lg font-semibold text-white mb-3">
                {feat.title}
              </h3>
              <p
                className="font-inter text-sm leading-relaxed"
                style={{ color: "oklch(0.65 0.005 285)" }}
              >
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
