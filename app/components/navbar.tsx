
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full h-[100px] bg-[#030613] border-b border-white/10 flex items-center justify-between px-10">

      {/* Logo */}
      <Link href="/" className="flex items-center">
        <Image
          src="/logo.svg"
          alt="Mythos"
          width={90}
          height={90}
          priority
          className="object-contain"
        />
      </Link>

      {/* Navigation */}
      <div className="flex items-center gap-7">
        {[
          { name: "Myths", href: "/myths" },
          { name: "Gods", href: "/gods" },
          { name: "Heroes", href: "/heroes" },
        ].map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="
              px-5 py-2
              border border-white/15
              rounded-full
              text-white text-lg tracking-wide
              transition-all duration-300 ease-in-out
              hover:bg-white/10
              hover:border-white/50
              hover:shadow-[0_0_12px_rgba(255,255,255,0.08)]
            "
          >
            {item.name}
          </Link>
        ))}
      </div>

    </nav>
  );
}
