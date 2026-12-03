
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
    <main className="min-h-screen bg-[#00030d] text-white">
      <Navbar />

      <section
        className="
          min-h-screen
          px-5 md:px-12
          pt-12 md:pt-16
          pb-24
          bg-[url('/images/stars.png')]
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
          THE GODS
        </h1>

        {/* God Cards */}
        <div
          className="
            max-w-[1100px]
            mx-auto
            grid grid-cols-1
            md:grid-cols-2
            gap-8 md:gap-10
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
