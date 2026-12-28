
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
        group relative block
        w-full
        h-[340px] sm:h-[380px] md:h-[400px] lg:h-[440px]
        overflow-hidden
        rounded-[38px] sm:rounded-[55px] lg:rounded-[80px]
        border border-white/20
        cursor-pointer
      "
    >
      {/* Sculpture */}
      <Image
        src={image}
        alt={title}
        fill
        sizes="
          (max-width: 640px) 100vw,
          (max-width: 1024px) 50vw,
          33vw
        "
        className="
          object-cover
          transition-all duration-700 ease-in-out
          group-hover:blur-[2px]
          md:group-hover:scale-105
        "
      />

      {/* Permanent overlay */}
      <div
        className="
          absolute inset-0 z-10
          bg-black/20
          transition-colors duration-700
          group-hover:bg-black/35
        "
      />

      {/* Mobile title gradient */}
      <div
        className="
          absolute inset-x-0 bottom-0 z-10
          h-32
          bg-gradient-to-t from-black/70 to-transparent
          md:hidden
        "
      />

      {/* Title */}
      <div
        className="
          absolute inset-0 z-20
          flex items-center justify-center
          opacity-100
          md:opacity-0
          transition-opacity duration-500 ease-in-out
          md:group-hover:opacity-100
        "
      >
        <h2
          className="
            text-center
            font-[family-name:var(--font-montage)]
            text-3xl sm:text-4xl md:text-5xl
            tracking-wider
            text-white
            drop-shadow-lg
          "
        >
          {title}
        </h2>
      </div>
    </Link>
  );
}
