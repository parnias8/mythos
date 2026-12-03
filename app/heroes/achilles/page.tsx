
import Navbar from "../../components/navbar";
import HeroPage from "../../components/HeroPage";

export default function AchillesPage() {
  return (
    <>
      <Navbar />

      <HeroPage
        name="ACHILLES"
        image= "/images/heroes/achillies.jpeg"
        backstory="Achilles was the greatest warrior among the Greeks during the Trojan War, celebrated for his unmatched fighting skill, fierce pride, and tragic fate. He was the son of Peleus, a mortal king, and Thetis, a sea nymph. According to a famous later tradition, Thetis tried to make her son invulnerable by dipping him in the River Styx, holding him by one heel. That heel remained vulnerable. Achilles grew into a formidable fighter and joined the Greek expedition against Troy, knowing that he could choose between a long, unremarkable life and a short life filled with everlasting glory. His story, most famously told in Homer's Iliad, explores rage, honor, friendship, grief, and the terrible cost of war."
        parents="Achilles was the son of Peleus, king of the Myrmidons in Phthia, and Thetis, a divine sea nymph. The gods had arranged Thetis's marriage to Peleus because a prophecy foretold that her son would become greater than his father. Thetis loved Achilles and tried to protect him from his mortal fate, while Peleus raised him to become a warrior."
        wife="Achilles is not consistently described as having a wife in the earliest surviving Greek accounts. In later traditions, he is associated with Deidamia, daughter of King Lycomedes, whom he encountered while hidden on the island of Scyros. Some later accounts also connect Achilles romantically with Helen or Medea after death, but these stories vary considerably between sources."
        children="Neoptolemus, also called Pyrrhus, is the best-known son associated with Achilles. In a common tradition, he was the son of Achilles and Deidamia and was brought to Troy after Achilles' death because a prophecy said the Greeks could not win without him. Some later traditions attribute other children to Achilles, but the details are not consistent across ancient sources."
        myths={[
          {
            title: "Achilles and the Trojan War",
            description:
              "Achilles joined the Greek campaign against Troy and became its most formidable fighter. In Homer's Iliad, his quarrel with Agamemnon over Briseis leads him to withdraw from battle. His absence allows the Trojans to gain ground and highlights how personal pride can endanger an entire army.",
          },
          {
            title: "The Death of Patroclus",
            description:
              "Achilles' beloved companion Patroclus entered battle wearing Achilles' armor in an attempt to help the Greeks. Hector killed Patroclus, devastating Achilles. Overwhelmed by grief and rage, Achilles returned to battle, determined to avenge his companion's death.",
          },
          {
            title: "The Duel with Hector",
            description:
              "Achilles pursued Hector outside the walls of Troy and finally killed him in single combat. In his grief and fury, Achilles dragged Hector's body behind his chariot. Later, King Priam came secretly to Achilles to beg for his son's body. Moved by Priam's sorrow, Achilles returned it, allowing Hector to receive funeral rites. The Iliad ends with Hector's funeral rather than the fall of Troy.",
          },
          {
            title: "The Death of Achilles",
            description:
              "Achilles dies in traditions set after the events narrated in the Iliad. He is commonly killed by Paris, often with Apollo's assistance, through an arrow that strikes his vulnerable heel. The famous story of the heel comes from later traditions rather than Homer's Iliad itself.",
          },
        ]}
        facts={[
          "The phrase 'Achilles' heel' refers to a person's vulnerable point.",
          "The famous River Styx story is a later tradition, not part of Homer's Iliad.",
          "Achilles' anger is the central theme announced at the beginning of the Iliad.",
          "His armor was forged by the god Hephaestus after Patroclus died wearing Achilles' original armor.",
          "Achilles' son Neoptolemus appears in later stories about the final stages and aftermath of the Trojan War.",
        ]}
      />
    </>
  );
}
