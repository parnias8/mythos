
import Navbar from "../../components/navbar";
import HeroPage from "../../components/HeroPage";

export default function OdysseusPage() {
  return (
    <>
      <Navbar />

      <HeroPage
        name="ODYSSEUS"
        image="/images/heroes/oddysseus.jpeg"
        backstory="Odysseus was the king of Ithaca and one of the most resourceful heroes of Greek mythology. Famous for his intelligence, eloquence, and ability to devise clever plans, he played a crucial role in the Greek victory in the Trojan War. He is traditionally credited with conceiving the plan of the Trojan Horse, which allowed Greek warriors to enter Troy hidden inside a wooden horse. Yet his greatest adventure began after the war, when his journey home became a ten-year struggle against monsters, hostile gods, dangerous temptations, and his own mistakes. Homer's Odyssey tells the story of his determination to return to his kingdom, his wife Penelope, and his son Telemachus."
        parents="Odysseus was the son of Laertes, king of Ithaca, and Anticlea. His grandfather on his mother's side was Autolycus, a famous trickster known for his cunning. Some ancient traditions give Odysseus a different father, Sisyphus, but Laertes is his usual father in the best-known accounts."
        wife="Penelope was Odysseus's faithful wife. During his long absence, she faced pressure from numerous suitors who wanted to marry her and claim Odysseus's kingdom. She delayed them through clever schemes, including promising to choose a husband after finishing a burial shroud for Laertes, which she secretly unraveled each night. Her intelligence and patience mirror Odysseus's own cunning."
        children="Telemachus is Odysseus and Penelope's best-known son. He grows from an uncertain young man into someone capable of helping his father reclaim their household. Some later traditions also attribute a son named Telegonus to Odysseus and the enchantress Circe. Stories about Odysseus's other children vary between ancient sources."
        myths={[
          {
            title: "The Trojan Horse",
            description:
              "After years of fighting outside Troy, the Greeks used a deception traditionally attributed to Odysseus. They built a huge wooden horse and hid soldiers inside it, while the rest of the army appeared to sail away. The Trojans brought the horse into their city, and the hidden warriors opened the gates at night, allowing the Greek army to enter. The episode is famous in later accounts of the war, though it is not narrated directly in Homer's Iliad.",
          },
          {
            title: "The Cyclops Polyphemus",
            description:
              "During his journey home, Odysseus and his men became trapped in the cave of Polyphemus, a Cyclops and son of Poseidon. Odysseus blinded the giant after getting him drunk and escaped by hiding beneath the bellies of his sheep. However, Odysseus revealed his true name while sailing away. Polyphemus then prayed to Poseidon for revenge, helping bring about the many hardships that followed.",
          },
          {
            title: "Circe and the Sirens",
            description:
              "The enchantress Circe transformed some of Odysseus's men into pigs before eventually helping the crew continue their voyage. Later, Odysseus wanted to hear the Sirens' irresistible song without being drawn to his death. He ordered his sailors to plug their ears with wax and tie him to the mast, instructing them not to release him until they had sailed beyond danger.",
          },
          {
            title: "The Return to Ithaca",
            description:
              "After years away, Odysseus finally returned to Ithaca disguised as a beggar. With help from Telemachus and a few loyal servants, he confronted Penelope's suitors, who had taken over his home and wasted his wealth. Odysseus proved his identity and defeated them, reclaiming his household. The reunion with Penelope completes the central journey of the Odyssey.",
          },
        ]}
        facts={[
          "The word 'odyssey' now describes a long journey filled with challenges and discoveries.",
          "Odysseus is especially known for his cunning, a quality often described by the Greek word metis.",
          "His ten-year journey home followed the ten-year Trojan War in the traditional chronology.",
          "Poseidon became his enemy after Odysseus blinded Polyphemus, Poseidon's son.",
          "The Odyssey begins with Odysseus already absent from home for many years and follows the struggle to return to Ithaca.",
        ]}
      />
    </>
  );
}
