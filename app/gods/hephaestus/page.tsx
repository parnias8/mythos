import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";

export default function HephaestusPage() {
  return (
    <>
      <Navbar />

      <GodPage
      name= "HEPHAESTUS"
      image= "/images/gods/hephaestus.jpeg"
      backstory="Hephaestus is the Greek god of fire, metalworking, and craftsmanship. He is the son of Zeus and Hera, and is often depicted as a skilled blacksmith working at his forge. Hephaestus is known for creating magnificent weapons and armor for the gods, as well as various mechanical devices. Despite his physical imperfections, he is highly respected for his ingenuity and creativity."
        domains="Fire · Metalworking · Craftsmanship"
        symbols="Hammer · Anvil · Fire"
        parents="Zeus and Hera"
        siblings="Athena (sister)"
        consort="Aphrodite (in some versions)"
        facts={[
          "Hephaestus is the Greek god of fire, metalworking, and craftsmanship.",
          "He is the son of Zeus and Hera, and is often depicted as a skilled blacksmith working at his forge.",
          "Hephaestus is known for creating magnificent weapons and armor for the gods.",
          "Despite his physical imperfections, he is highly respected for his ingenuity and creativity."
        ]}
      />
    </>
  );
}
      