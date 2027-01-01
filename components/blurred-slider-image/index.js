import Image from "next/image";

export default function BlurredSliderImage({ src, alt }) {
  return (
    <div className="relative h-full w-full">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 660px, 85vw"
        className="object-cover"
        draggable={false}
      />
    </div>
  );
}
