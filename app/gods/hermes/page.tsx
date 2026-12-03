import Navbar from "@/app/components/navbar";
import GodPage from "@/app/components/GodPage";

export default function HermesPage() {
  return (
    <>
      <Navbar />
      
      <GodPage
        name="HERMES"
        image= "/images/gods/hermes.jpeg"
        backstory="Hermes is the god of trade, thieves, travelers, sports, athletes, and border crossings. He is also known as the messenger of the gods. Hermes is often depicted wearing winged sandals and a winged hat, carrying a caduceus (a staff entwined with two snakes). He is known for his speed and cunning, and he serves as a guide for souls to the underworld."
        domains="Trade · Thieves · Travelers · Sports · Messenger of the Gods"
        symbols="Caduceus · Winged Sandals · Winged Hat · Tortoise"
        parents="Zeus and Maia"
        siblings="Ares, Apollo, Artemis, Athena, Dionysus, Hephaestus, Hermes (half-siblings)"
        consort="None specifically mentioned in myths"
        facts={[
          "Hermes invented the lyre using a tortoise shell.",
          "He is known for his role in guiding souls to the underworld, acting as a psychopomp.",
          "Hermes is often depicted as a trickster and is associated with cunning and cleverness.",
          "He played a key role in many myths, including aiding heroes like Perseus and Odysseus.",
        ]}
      />
    </>
  );
}
