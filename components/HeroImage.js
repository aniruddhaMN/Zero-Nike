import Image from "next/image";

// width/height are the photo's intrinsic pixels (375 x 450 CSS px at 3x). The
// browser derives the aspect ratio from them, so the space is reserved before
// the file arrives. Swap the file and keep the 5:6 shape, or update both values.
export default function HeroImage({ productName, colorway }) {
  return (
    <div className="hero">
      <Image
        className="hero__img"
        src="/images/pegasus-43-hero-placeholder.png"
        alt={`${productName} in ${colorway}`}
        width={1125}
        height={1350}
        sizes="(max-width: 480px) 100vw, 480px"
        preload
      />
    </div>
  );
}
