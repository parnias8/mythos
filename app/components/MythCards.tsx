
import Image from "next/image";
import Link from "next/link";

type MythCardProps = {
  title: string;
  image: string;
  href: string;
};

export default function MythCards({
  title,
  image,
  href,
}: MythCardProps) {
  return (
    <Link
      href={href}
      className="
        group relative block h-[440px]
        overflow-hidden rounded-[80px]
        border border-white/20 cursor-pointer
      "
    >
      {/* Sculpture */}
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="
          object-cover
          transition-all duration-700 ease-in-out
          group-hover:blur-[2px]
        "
      />

      {/* Permanent black overlay + hover darkening */}
      <div
        className="
          absolute inset-0 z-10
          bg-black/20
          transition-colors duration-700
          group-hover:bg-black/35
        "
      />

      {/* Centered title */}
      <div
        className="
          absolute inset-0 z-20
          flex items-center justify-center
          opacity-0
          transition-opacity duration-500 ease-in-out
          group-hover:opacity-100
        "
      >
        <h2
          className="
            text-center
            font-[family-name:var(--font-montage)]
            text-4xl md:text-5xl
            tracking-wider
            text-white
          "
        >
          {title}
        </h2>
      </div>
    </Link>
  );
}