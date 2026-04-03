interface Props {
  waLink: string;
}

export default function AboutSection({ waLink }: Props) {
  return (
    <section
      id="about"
      className="py-20 md:py-28"
      style={{ backgroundColor: "oklch(0.97 0.012 30)" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="reveal">
          <p className="section-label mb-4">ABOUT US</p>
          <h2 className="section-title mb-8">The TINNA LUXE Story</h2>
        </div>

        <div className="reveal reveal-delay-1">
          <p className="font-inter text-base md:text-lg text-muted-foreground leading-relaxed mb-6 max-w-3xl mx-auto">
            TINNA LUXE is a fashion brand focused on delivering trendy, stylish,
            and high-quality outfits that make every woman feel confident and
            beautiful.
          </p>
          <p className="font-inter text-base text-muted-foreground leading-relaxed mb-10 max-w-3xl mx-auto">
            We believe every woman deserves to feel stunning every day. Our
            carefully curated collections are designed to blend elegance with
            everyday wearability — because you shouldn't have to choose between
            comfort and style.
          </p>
        </div>

        {/* Stats row */}
        <div className="reveal reveal-delay-2 grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-12">
          {[
            { value: "500+", label: "Happy Customers" },
            { value: "6", label: "Collections" },
            { value: "100%", label: "Quality Assured" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="py-6 px-4 border"
              style={{ borderColor: "oklch(0.88 0.04 25)" }}
            >
              <p className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </p>
              <p className="font-inter text-xs uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="reveal reveal-delay-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-blush text-xs inline-flex items-center gap-2"
            data-ocid="about.primary_button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <title>WhatsApp</title>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Chat With Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
