
import Navbar from "../components/navbar";
import MythCards from "../components/MythCards";

const heroes = [
  {
    name: "PERSEUS",
    image: "/images/heroes/perceus.jpeg",
    href: "/heroes/perseus",
  },
  {
    name: "HERACLES",
    image: "/images/heroes/herculus.jpeg",
    href: "/heroes/heracles",
  },
  {
    name: "ACHILLES",
    image: "/images/heroes/achillies.jpeg",
    href: "/heroes/achilles",
  },
  {
    name: "ODYSSEUS",
    image: "/images/heroes/oddysseus.jpeg",
    href: "/heroes/odysseus",
  },
  {
    name: "JASON",
    image: "/images/heroes/jason.jpeg",
    href: "/heroes/jason",
  },
];

export default function HeroesPage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#00030d] text-white">
      <Navbar />

      <section
        className="
          min-h-screen
          w-full
          px-4 sm:px-6 md:px-10 lg:px-12
          pt-10 sm:pt-12 md:pt-16
          pb-16 sm:pb-20 md:pb-24
          bg-[url('/images/stars.jpg')]
          bg-cover bg-center
        "
      >
        {/* Heading */}
        <h1
          className="
            text-center
            font-[family-name:var(--font-montage)]
            text-3xl sm:text-4xl md:text-5xl lg:text-6xl
            tracking-[0.12em]
            mb-10 sm:mb-12 md:mb-16
          "
        >
          THE HEROES
        </h1>

        {/* Hero Cards */}
        <div
          className="
            w-full
            max-w-[1100px]
            mx-auto
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6 sm:gap-7 md:gap-8 lg:gap-10
          "
        >
          {heroes.map((hero) => (
            <MythCards
              key={hero.name}
              title={hero.name}
              image={hero.image}
              href={hero.href}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
