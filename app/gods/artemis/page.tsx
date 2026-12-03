import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";

export default function ArtemisPage() {
  return (
    <>
      <Navbar />
      
      <GodPage
        name="ARTEMIS"
        image= "/images/gods/artemis.jpeg"
        backstory="Artemis is the goddess of the hunt, wilderness, and wild animals. She is also associated with the moon and is often depicted as a huntress carrying a bow and arrows. Artemis is known for her independence and strength, often protecting young women and children. She is the twin sister of Apollo and the daughter of Zeus and Leto."
        domains="Hunt · Wilderness · Wild Animals · Moon · Protector of Young Women"
        symbols="Bow and Arrow · Deer · Crescent Moon · Hunting Dog"
        parents="Zeus and Leto"
        siblings="Apollo (twin brother)"
        consort="None; she is a virgin goddess"
        facts={[
          "Artemis was one of the most widely venerated deities in ancient Greece, with numerous temples dedicated to her.",
          "She was known for her fierce protection of her chastity and would punish those who threatened it.",
          "The festival of Artemis, known as the Brauronia, was celebrated in her honor, where young girls would participate in rituals to prepare for womanhood.",      
    "Artemis is often associated with the moon, while her brother Apollo is associated with the sun.",
        ]}
      />
    </>
  );
}  