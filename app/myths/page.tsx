
import Navbar from "../components/navbar";
import MythCards from "../components/MythCards";

const myths = [
  {
    name: "ORPHEUS & EURYDICE",
    image: "/images/myths/orphy.jpeg",
    href: "/myths/orpheus",
  },
  {
    name: "CIRCE",
    image: "/images/myths/circe.jpeg",
    href: "/myths/circe",
  },
  {
    name: "CALYPSO",
    image: "/images/myths/calypso.jpeg",
    href: "/myths/calypso",
  },
  {
    name: "THE SIRENS",
    image: "/images/myths/sirens.jpeg",
    href: "/myths/sirens",
  },
  {
    name: "APOLLO & DAPHNE",
    image: "/images/myths/daphne.jpeg",
    href: "/myths/daphne",
  },
  {
    name: "Narcissus and Echo",
    image: "/images/myths/narcy.jpeg",
    href: "/myths/narcissus",
  },
 
];

export default function MythsPage() {
  return (
    <main className="min-h-screen bg-[#00030d] text-white">
      <Navbar />

      {/* Background */}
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
        {/* Heading */}
        <h1
          className="
            text-center
            font-[family-name:var(--font-montage)]
            text-4xl md:text-6xl
            tracking-[0.12em]
            mb-14 md:mb-16
          "
        >
          MYTHS & LEGENDS
        </h1>

        {/* Myth Cards */}
        <div
          className="
            max-w-[1000px]
            mx-auto
            grid grid-cols-1
            md:grid-cols-2
            gap-8 md:gap-10
          "
        >
          {myths.map((myth) => (
            <MythCards
              key={myth.name}
              title={myth.name}
              image={myth.image}
              href={myth.href}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
