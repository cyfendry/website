import Image from "next/image";

/**
 * Editorial photograph. Rendered in black and white so teal stays the only accent.
 * Sources and licences are listed in docs/brand/README.md.
 */
export default function Photo({
  src,
  alt,
  className = "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]",
  position = "50% 50%",
  sizes = "100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  position?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-carbon-700 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover grayscale" style={{ objectPosition: position }} />
    </div>
  );
}
