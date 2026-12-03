import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";

export default function AthenaPage() {
  return (
    <>
      <Navbar />

      <GodPage
        name="ATHENA"
        image= "/images/gods/athena.jpeg"
        backstory="Athena is the Greek goddess of wisdom, strategic warfare, and skilled crafts. According to one of the best-known myths, she sprang fully grown and armed from the head of Zeus after he swallowed Metis, her mother. Athena became the patron goddess of Athens after winning a contest against Poseidon by offering the city an olive tree, a symbol of peace and prosperity. Unlike Ares, who represented the brutal force of war, Athena was associated with strategy, discipline, and intelligent leadership."
        domains="Wisdom · Strategy · Warfare · Crafts · Civilization"
        symbols="Owl · Olive Tree · Aegis · Spear · Helmet"
        parents="Zeus and Metis"
        siblings="Ares · Apollo · Artemis · Hermes · Hephaestus · Dionysus, among others"
        consort="None traditionally; Athena is a virgin goddess"
        facts={[
          "The owl became one of Athena's most recognizable symbols, representing wisdom.",
          "Athens was named after Athena following her contest with Poseidon.",
          "Athena helped several Greek heroes, including Odysseus and Perseus.",
          "Her Roman counterpart was Minerva.",
        ]}
      />
    </>
  );
}