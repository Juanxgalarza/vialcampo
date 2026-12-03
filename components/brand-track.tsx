import Image from "next/image";

const partnerBrands = [
  {
    name: "VIGIA",
    logo: "/assets/site/brand/vigia-logo.webp",
    className: "brand-track-logo-vigia",
    width: 600,
    height: 280,
  },
  {
    name: "COLVEN",
    logo: "/assets/site/brand/partners/colven-logo-short.webp",
    className: "brand-track-logo-colven",
    width: 408,
    height: 83,
  },
  {
    name: "IVECO",
    logo: "/assets/site/brand/partners/IVECO_Logo_RGB_web.jpg",
    className: "brand-track-logo-iveco",
    width: 2010,
    height: 326,
  },
  {
    name: "FIAT Repuestos",
    logo: "/assets/site/brand/partners/fiat-repuestos-logo.png",
    className: "brand-track-logo-fiat",
    width: 694,
    height: 152,
  },
];

export function BrandTrack({ className = "" }: { className?: string }) {
  return (
    <div
      className={`brand-track ${className}`.trim()}
      role="region"
      aria-label="Marcas y sistemas que acompañamos"
    >
      <div className="brand-track-viewport">
        <div className="brand-track-rail">
          {[0, 1].map((groupIndex) => (
            <div
              className="brand-track-group"
              aria-hidden={groupIndex === 1 ? true : undefined}
              key={groupIndex}
            >
              {partnerBrands.map((brand) => (
                <div className="brand-track-item" key={`${groupIndex}-${brand.name}`}>
                  <Image
                    className={brand.className}
                    src={brand.logo}
                    alt={groupIndex === 0 ? brand.name : ""}
                    width={brand.width}
                    height={brand.height}
                    sizes="(max-width: 700px) 180px, 240px"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
