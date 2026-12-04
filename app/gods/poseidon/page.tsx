import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";

export default function PoseidonPage() {
  return (
    <>
      <Navbar />

      <GodPage
        name="POSEIDON"
        image= "/images/gods/Poseidon.jpeg"
        backstory="Poseidon is the god of the sea, earthquakes, and horses. Son of Cronus and Rhea, he fought alongside his siblings to overthrow the Titans. After their victory, the realms were divided among the gods, and Poseidon received dominion over the seas. With his mighty trident, he could summon storms, stir the waves, and shake the earth."
        domains="Sea · Oceans · Earthquakes · Horses · Storms"
        symbols="Trident · Horse · Dolphin · Bull"
        parents="Cronus and Rhea"
        siblings="Zeus · Hades · Hera · Demeter · Hestia"
        consort="Amphitrite"
        facts={[
          "Poseidon's trident is his most recognizable symbol and weapon.",
          "The ancient Greeks called him the Earth-Shaker because he was associated with earthquakes.",
          "Poseidon competed with Athena to become the patron deity of Athens. Athena won the contest.",
          "Although he ruled the sea, Poseidon was also strongly associated with horses.",
        ]}
      />
    </>
  );
}