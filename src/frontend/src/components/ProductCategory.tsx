const WaIcon = () => (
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
);

interface Props {
  id: string;
  label: string;
  tagline: string;
  description: string;
  images: string[];
  imageAlts: string[];
  waLink: string;
  bgLight?: boolean;
}

export default function ProductCategory({
  id,
  label,
  tagline,
  description,
  images,
  imageAlts,
  waLink,
  bgLight = false,
}: Props) {
  const gridCols =
    images.length >= 4
      ? "grid-cols-2 sm:grid-cols-2 lg:grid-cols-4"
      : images.length === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : "grid-cols-1 sm:grid-cols-2";

  return (
    <section
      id={id}
      className={`py-20 md:py-28 ${bgLight ? "bg-secondary" : "bg-background"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 reveal">
          <p className="section-label mb-3">{label}</p>
          <h2 className="section-title mb-4">{tagline}</h2>
          <p className="font-inter text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        {/* Product Grid */}
        <div className={`grid ${gridCols} gap-4 md:gap-6`}>
          {images.map((src, i) => (
            <div
              key={src}
              className={`product-card group reveal reveal-delay-${Math.min(
                i + 1,
                4,
              )}`}
              data-ocid={`${id}.item.${i + 1}`}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[3/4] bg-nude">
                <img
                  src={src}
                  alt={imageAlts[i] ?? label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-end justify-center p-4 opacity-0 group-hover:opacity-100">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark text-xs w-full text-center"
                    data-ocid={`${id}.secondary_button.${i + 1}`}
                  >
                    <WaIcon />
                    Order on WhatsApp
                  </a>
                </div>
              </div>

              {/* Card Info */}
              <div className="pt-4 pb-2">
                <p className="font-inter text-[11px] text-muted-foreground uppercase tracking-widest mb-2">
                  Affordable prices available – message us to order
                </p>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-foreground hover:text-blush-dark transition-colors duration-200"
                  data-ocid={`${id}.primary_button.${i + 1}`}
                >
                  <WaIcon />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center reveal">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-blush text-xs inline-flex items-center gap-2"
            data-ocid={`${id}.primary_button`}
          >
            <WaIcon />
            Order This Collection on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
