
import Link from "next/link";
import Navbar from "../components/navbar";
import MythCards from "../components/MythCards";

const gods = [
  {
    name: "ZEUS",
    image: "/images/gods/zeus.jpeg",
    href: "/gods/zeus",
  },
  {
    name: "POSEIDON",
    image: "/images/gods/Poseidon.jpeg",
    href: "/gods/poseidon",
  },
  {
    name: "HADES",
    image: "/images/gods/hades.jpeg",
    href: "/gods/hades",
  },
  {
    name: "HERA",
    image: "/images/gods/hera.png",
    href: "/gods/hera",
  },
  {
    name: "APHRODITE",
    image: "/images/gods/aphrodite.jpeg",
    href: "/gods/aphrodite",
  },
  {
    name: "ATHENA",
    image: "/images/gods/athena.jpeg",
    href: "/gods/athena",
  },
  {
    name: "HERMES",
    image: "/images/gods/hermes.jpeg",
    href: "/gods/hermes",
  },
  {
    name: "ARTEMIS",
    image: "/images/gods/artemis.jpeg",
    href: "/gods/artemis",
  },
  {
    name: "APOLLO",
    image: "/images/gods/apolo.jpeg",
    href: "/gods/apollo",
  },
  {
    name: "DEMETER",
    image: "/images/gods/demeter.jpeg",
    href: "/gods/demeter",
  },
  {
    name: "ARES",
    image: "/images/gods/Ares.jpeg",
    href: "/gods/ares",
  },
  {
    name: "HEPHAESTUS",
    image: "/images/gods/hephaestus.jpeg",
    href: "/gods/hephaestus",
  },
];

export default function GodsPage() {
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
          bg-[url('/images/stars.jpeg')]
          bg-cover bg-center
        "
      >
        <h1
          className="
            text-center
            font-(family-name:--font-montage)
            text-3xl sm:text-4xl md:text-5xl lg:text-6xl
            tracking-[0.12em]
            mb-10 sm:mb-12 md:mb-16
          "
        >
          THE GODS
        </h1>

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
          {gods.map((god) => (
            <MythCards
              key={god.name}
              title={god.name}
              image={god.image}
              href={god.href}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
