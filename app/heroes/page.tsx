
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
    <main className="min-h-screen bg-[#00030d] text-white">
      <Navbar />

      <section
        className="
          min-h-screen
          px-5 md:px-12
          pt-12 md:pt-16
          pb-24
          bg-[url('/images/stars.jpeg')]
          bg-cover bg-center
        "
      >
        <h1
          className="
            text-center
            font-[family-name:var(--font-montage)]
            text-4xl md:text-6xl
            tracking-[0.12em]
            mb-14 md:mb-16
          "
        >
          THE HEROES
        </h1>

        <div
          className="
            max-w-[1100px]
            mx-auto
            grid grid-cols-1
            md:grid-cols-2
            gap-8 md:gap-10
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
