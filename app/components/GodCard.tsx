
import Image from "next/image";
import Link from "next/link";

type GodCardProps = {
  name: string;
  image: string;
  description?: string;
  href: string;
};

export default function GodCard({
  name,
  image,
  description,
  href,
}: GodCardProps) {
  return (
    <Link
      href={href}
      className="
        group relative block
        h-[340px] sm:h-[390px] md:h-[420px] lg:h-[440px]
        overflow-hidden
        rounded-[38px] sm:rounded-[55px] lg:rounded-[80px]
        border border-white/20
        bg-[#080b14]
        cursor-pointer
      "
    >
      {/* Statue */}
      <div className="
        absolute inset-x-0
        top-0 bottom-[76px] sm:bottom-[85px] md:bottom-[90px]
        overflow-hidden
      ">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="
            object-contain
            p-3 sm:p-4 md:p-5
            transition-all duration-700 ease-in-out
            md:group-hover:scale-105
            md:group-hover:blur-[3px]
          "
        />

        {/* Dark overlay */}
        <div className="
          absolute inset-0
          bg-black/30 md:bg-black/0
          transition-all duration-700
          md:group-hover:bg-black/55
        " />

        {/* Description */}
        {description && (
          <div className="
            absolute inset-0 z-10
            flex items-center justify-center
            px-5 sm:px-8 md:px-10
            opacity-100
            md:opacity-0
            transition-all duration-500 ease-in-out
            md:group-hover:opacity-100
          ">
            <p className="
              max-w-[380px]
              text-center
              text-white/90
              text-sm sm:text-base md:text-xl
              leading-relaxed
              tracking-wide
              drop-shadow-lg
            ">
              {description}
            </p>
          </div>
        )}
      </div>

      {/* Name */}
      <div className="
        absolute bottom-0 inset-x-0
        h-[76px] sm:h-[85px] md:h-[90px]
        z-20
        flex items-center justify-center
        border-t border-white/10
        bg-black/70
        backdrop-blur-sm
      ">
        <h2 className="
          font-[family-name:var(--font-montage)]
          text-xl sm:text-2xl md:text-4xl
          tracking-[0.12em] md:tracking-[0.18em]
          text-white
          text-center
          px-2
          transition-all duration-500
          md:group-hover:tracking-[0.24em]
        ">
          {name}
        </h2>
      </div>
    </Link>
  );
}
