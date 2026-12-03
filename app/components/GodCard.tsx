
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
        group relative block h-[440px]
        overflow-hidden rounded-[80px]
        border border-white/20
        bg-[#080b14]
        cursor-pointer
      "
    >
      {/* Statue */}
      <div className="
        absolute inset-x-0
        top-0 bottom-[90px]
        overflow-hidden
      ">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="
            object-contain p-5
            transition-all duration-700 ease-in-out
            group-hover:scale-105
            group-hover:blur-[3px]
          "
        />

        {/* Dark overlay */}
        <div className="
          absolute inset-0
          bg-black/0
          transition-all duration-700
          group-hover:bg-black/55
        " />

        {/* Description */}
        <div className="
          absolute inset-0
          z-10
          flex items-center justify-center
          px-10
          opacity-0
          transition-all duration-500 ease-in-out
          group-hover:opacity-100
        ">
          <p className="
            max-w-[380px]
            text-center
            text-white/90
            text-lg md:text-xl
            leading-relaxed
            tracking-wide
            drop-shadow-lg
          ">
            {description}
          </p>
        </div>
      </div>

      {/* Name */}
      <div className="
        absolute bottom-0 inset-x-0
        h-[90px]
        z-20
        flex items-center justify-center
        border-t border-white/10
        bg-black/70
        backdrop-blur-sm
      ">
        <h2 className="
          font-[family-name:var(--font-montage)]
          text-3xl md:text-4xl
          tracking-[0.18em]
          text-white
          transition-all duration-500
          group-hover:tracking-[0.24em]
        ">
          {name}
        </h2>
      </div>
    </Link>
  );
}
