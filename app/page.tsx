
import Navbar from "./components/navbar";
import MythCards from "./components/MythCards";

export default function Home() {
  return (
    <main
      className="
        min-h-screen
        bg-[#00030d]
        bg-[url('/images/stars.jpeg')]
        bg-cover
        bg-center
        bg-fixed
        text-white
      "
    >
      <Navbar />

      <section className="px-14 pt-12">
        <h1 className="font-[family-name:var(--font-montage)] text-7xl">
          MYTHOS
        </h1>

        <p className="mt-3 text-2xl tracking-[0.12em]">
          Gods. Heroes. Monsters. Stories that shaped the ancient world.
        </p>

        <div className="mx-auto mt-16 grid max-w-[1120px] grid-cols-1 gap-12 md:grid-cols-3">

          <MythCards
            title="MYTHS"
            image="/images/mainpage/myths.png"
            href="/myths"
          />

          <MythCards
            title="GODS"
            image="/images/mainpage/gods.png"
            href="/gods"
          />

          <MythCards
            title="HEROES"
            image="/images/mainpage/heroes.png"
            href="/heroes"
          />

        </div>
      </section>
    </main>
  );
}

