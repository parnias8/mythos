import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";

export default function HadesPage() {
  return (
    <>
      <Navbar />

      <GodPage
      name="HADES"
      image= "/images/gods/hades.jpeg"
        backstory="Hades is the god of the underworld and ruler of the realm of the dead. Son of Cronus and Rhea, he helped his siblings overthrow the Titans. After their victory, the cosmos was divided among the three brothers: Zeus received the sky, Poseidon the sea, and Hades the underworld. Though often feared, Hades was not simply a god of evil; he governed the dead and the riches hidden beneath the earth."
        domains="Underworld · The Dead · Hidden Wealth · The Earth"
        symbols="Bident · Cerberus · Cypress · Helm of Darkness"
        parents="Cronus and Rhea"
        siblings="Zeus · Poseidon · Hera · Demeter · Hestia"
        consort="Persephone"
        facts={[
          "Hades is often depicted with his three-headed dog, Cerberus, who guards the entrance to the underworld.",
          "The Helm of Darkness, also known as the Cap of Invisibility, is one of Hades' most famous possessions.",
          "Hades is not considered evil in Greek mythology; he is a just ruler of the dead.",
          "The myth of Hades and Persephone explains the changing seasons, as Persephone spends part of the year in the underworld and part on Earth.",
        ]}  
      />

    </>
  );
}