import Image, { type StaticImageData } from "next/image";

type TapedPhotoProps = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string; // position, width and rotation
  imageClassName?: string; // shape of the photo
  polaroid?: boolean; // thicker border at the bottom
};

export default function TapedPhoto({
  src,
  alt,
  sizes,
  className = "",
  imageClassName = "",
  polaroid = false,
}: TapedPhotoProps) {
  return (
    <div className="flex flex-col ">
      <section
        className={`bg-[#e6cfc0] p-2 shadow-2xl sm:p-3 ${polaroid ? "pb-8 sm:pb-11" : ""} ${className}`}
      >
        {/* The strip of tape */}
        <div
          aria-hidden="true"
          className="absolute -top-4 left-1/2 z-10 h-8 w-1/4 -translate-x-1/2 -rotate-3 bg-[#b79a98]/75"
        />
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          className={`w-full object-cover ${imageClassName}`}
        />
      </section>
    </div>
  );
}
