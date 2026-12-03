
import Navbar from "../../components/navbar";
import MythPage from "../../components/MythPage";

export default function CircePage() {
  return (
    <>
      <Navbar />

      <MythPage
        name="CIRCE"
        image="/images/myths/circe.jpeg"
        characters={[
          {
            name: "Circe",
            description:
              "Circe was a powerful enchantress and goddess of magic who lived on the island of Aeaea. She was known for her knowledge of herbs, potions, and transformation spells. Through her magic, she could change humans into animals, most famously transforming Odysseus's companions into pigs. Although feared for her powers, Circe was also intelligent, independent, and capable of showing kindness."
          },
          {
            name: "Odysseus",
            description:
              "Odysseus was the clever king of Ithaca and the hero of Homer's Odyssey. During his journey home from the Trojan War, he arrived on Circe's island with his remaining crew. When she transformed his men into pigs, Odysseus confronted her with help from the god Hermes. His intelligence and courage eventually earned Circe's respect."
          },
          {
            name: "Hermes",
            description:
              "Hermes was the messenger god and protector of travelers. When Odysseus approached Circe's home, Hermes appeared and gave him a magical plant called moly. The plant protected Odysseus from Circe's enchantments and allowed him to resist her magic. Hermes also advised him on how to confront the enchantress."
          },
          {
            name: "Aeetes",
            description:
              "Aeetes was the king of Colchis and Circe's brother in the family traditions that identify them as children of Helios and Perse. He was also the father of Medea, another famous enchantress in Greek mythology. Through her family, Circe was connected to several important stories involving magic and heroic quests."
          },
          {
            name: "Helios",
            description:
              "Helios was the divine personification of the Sun and Circe's father. He was one of the Titans who traveled across the sky in his golden chariot, bringing daylight to the world. Circe's divine heritage helped establish her identity as a powerful and unusual figure among the inhabitants of Greek mythology."
          }
        ]}
        relations={[
          {
            title: "Circe and Odysseus",
            description:
              "Circe and Odysseus first met when he arrived on Aeaea during his journey home. After transforming his companions into pigs, she encountered Odysseus, who was protected by Hermes' magical plant. Rather than defeating her through violence, Odysseus negotiated with her. Circe eventually restored his companions and welcomed the crew into her home. In the Odyssey, Odysseus and Circe also become lovers, and she later helps him prepare for the next stage of his journey."
          },
          {
            title: "Circe and Hermes",
            description:
              "Hermes played an important role in the encounter between Circe and Odysseus. Although Hermes and Circe were both associated with divine powers, Hermes helped Odysseus overcome her enchantments. Their connection also appears in later mythological traditions, which sometimes describe Hermes as the father of Circe's son Latinus."
          },
          {
            title: "Circe and Helios",
            description:
              "Circe was the daughter of Helios, the Sun god, and the Oceanid Perse. Her divine family connected her to the powerful forces of nature and the supernatural world. She was also the sister of Aeetes and Pasiphae in common traditions."
          },
          {
            title: "Circe and Medea",
            description:
              "Circe and Medea were relatives, commonly described as aunt and niece. Both were famous enchantresses with extraordinary knowledge of magic, herbs, and potions. Their stories connect two important parts of Greek mythology: the adventures of Odysseus and the quest of Jason and the Argonauts."
          },
          {
            title: "Circe and Telegonus",
            description:
              "In later traditions, Circe and Odysseus had a son named Telegonus. According to the story of the Telegony, Telegonus eventually traveled to Ithaca searching for his father, setting in motion a tragic encounter between them."
          }
        ]}
        story="Circe was a powerful enchantress who lived alone on the mysterious island of Aeaea. Her home stood in a beautiful clearing surrounded by forests and wild animals. Although the island appeared peaceful, it held a dangerous secret: Circe possessed the ability to transform anyone who entered her home through her magical potions and spells.\n\nOne day, Odysseus and his remaining companions arrived on Aeaea while searching for a way home after the Trojan War. Exhausted from their travels, the sailors explored the island. A group of men led by Eurylochus discovered Circe's magnificent home, where they were welcomed inside and offered food and drink.\n\nHowever, the meal was enchanted. Circe touched the men with her wand, transforming them into pigs while allowing them to retain their human minds. Eurylochus managed to escape and returned to warn Odysseus about what had happened.\n\nDetermined to rescue his companions, Odysseus set out for Circe's home. Along the way, the messenger god Hermes appeared before him. Hermes gave him a magical herb called moly, which would protect him from Circe's spells. He also explained how Odysseus should confront the enchantress when her magic failed.\n\nWhen Odysseus arrived, Circe offered him the same enchanted drink she had given his companions. But the moly protected him, and her spell had no effect. Odysseus drew his sword and confronted her. Surprised by his resistance, Circe recognized that he was no ordinary mortal and invited him to stay.\n\nOdysseus demanded that she restore his companions to their human forms. Circe agreed, and the sailors were transformed back into men. What began as a dangerous encounter gradually became a period of hospitality and companionship. Odysseus and his crew remained on the island for an entire year, enjoying food, shelter, and rest.\n\nEventually, Odysseus decided that it was time to continue his journey to Ithaca. Circe did not attempt to stop him. Instead, she offered valuable advice about the dangers that awaited him. She instructed him to travel to the Underworld to seek guidance from the prophet Tiresias, who could reveal the way home.\n\nBefore the crew departed, Circe also warned Odysseus about the Sirens, the dangerous sea monsters Scylla and Charybdis, and the sacred cattle of the Sun god. Her knowledge helped prepare him for the challenges ahead.\n\nCirce's story is more than an encounter with a dangerous sorceress. She represents the mysterious power of magic, transformation, temptation, and knowledge. Although she initially appears as an enemy, she becomes one of the most important helpers in Odysseus's journey home."
        facts={[
          "Circe's island was called Aeaea and was described as a mysterious place filled with wild animals and magical dangers.",
          "The magical plant moly was given to Odysseus by Hermes to protect him from Circe's enchantments.",
          "Circe transformed Odysseus's companions into pigs, but they retained their human thoughts and memories.",
          "Circe and Medea were relatives, and both were famous for their knowledge of magic and potions.",
          "In later traditions, Circe and Odysseus had a son named Telegonus.",
          "Circe appears in Book 10 of Homer's Odyssey, where she becomes an important guide for Odysseus.",
          "Unlike many figures who oppose Odysseus, Circe eventually becomes one of the people who helps him reach home."
        ]}
      />
    </>
  );
}
