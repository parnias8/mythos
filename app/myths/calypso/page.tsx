
import Navbar from "../../components/navbar";
import MythPage from "../../components/MythPage";

export default function CalypsoPage() {
  return (
    <>
      <Navbar />

      <MythPage
        name="CALYPSO"
        image="/images/myths/calypso.jpeg"
        characters={[
          {
            name: "Calypso",
            description:
              "Calypso was a beautiful and powerful nymph who lived on the remote island of Ogygia. In Homer's Odyssey, she is described as the daughter of the Titan Atlas. She possessed divine beauty and immortality, and lived in a magnificent cave surrounded by forests, flowers, and flowing springs. When Odysseus arrived on her island, she fell in love with him and wished to keep him beside her forever."
          },
          {
            name: "Odysseus",
            description:
              "Odysseus was the king of Ithaca and the hero of Homer's Odyssey. After surviving years of danger following the Trojan War, he was shipwrecked on Ogygia, where Calypso found him. Although she offered him immortality and eternal youth, Odysseus longed to return home to his wife Penelope and his kingdom."
          },
          {
            name: "Hermes",
            description:
              "Hermes was the messenger of the gods and the protector of travelers. Zeus sent him to Ogygia with a message ordering Calypso to release Odysseus. Hermes delivered the divine command, reminding Calypso that Odysseus was destined to return to Ithaca."
          },
          {
            name: "Zeus",
            description:
              "Zeus was the king of the Olympian gods and ruler of Mount Olympus. He ordered Calypso to release Odysseus after the other gods discussed the hero's fate. Although Calypso was reluctant, she had to obey the authority of Zeus and allow Odysseus to continue his journey."
          },
          {
            name: "Poseidon",
            description:
              "Poseidon was the god of the sea and one of Odysseus's greatest enemies. His anger toward Odysseus made the hero's journey home extremely difficult. Although Poseidon was not directly involved in Calypso's decision to release him, his hostility continued to threaten Odysseus even after he left Ogygia."
          },
          {
            name: "Atlas",
            description:
              "Atlas was a Titan condemned to hold up the heavens. In Homer's Odyssey, Calypso is identified as his daughter. Her divine ancestry connects her to the ancient generation of Titans and the powerful beings who existed before the Olympian gods."
          }
        ]}
        relations={[
          {
            title: "Calypso and Odysseus",
            description:
              "Calypso and Odysseus shared a complicated relationship. After finding him shipwrecked on Ogygia, Calypso cared for him and eventually fell in love with him. She wanted him to remain with her forever and offered him immortality. However, Odysseus never stopped longing for his wife Penelope and his home in Ithaca. Although Calypso loved him, her desire to keep him on the island became a form of captivity."
          },
          {
            title: "Calypso and Hermes",
            description:
              "Hermes visited Calypso on behalf of Zeus to deliver the command that Odysseus must be released. Calypso was unhappy with the order and complained that male gods were allowed to love mortal women while goddesses were criticized for loving mortal men. Nevertheless, she agreed to help Odysseus leave the island."
          },
          {
            title: "Calypso and Zeus",
            description:
              "Calypso was subject to the authority of Zeus, king of the gods. When Zeus decided that Odysseus had suffered enough and deserved to return home, Calypso was required to obey. Their encounter reveals the limits of her power despite her divine nature and immortality."
          },
          {
            title: "Calypso and Atlas",
            description:
              "Calypso is described in the Odyssey as the daughter of Atlas. Her connection to the Titan places her among the divine beings of the older generation. Some later traditions give Calypso different family relationships, so her genealogy is not identical in every ancient source."
          },
          {
            title: "Calypso and Odysseus's Family",
            description:
              "Calypso stood between Odysseus and the family he desperately wanted to return to. Penelope, his wife, and Telemachus, his son, represented his home and mortal life in Ithaca. Although Calypso could offer him an immortal existence, she could not replace the relationships and responsibilities that mattered most to him."
          }
        ]}
        story="After leaving the island of the goddess Circe, Odysseus continued his long journey home to Ithaca. However, his voyage was far from over. The sea god Poseidon still held a grudge against him, and another terrible storm destroyed his ship, leaving him alone in the open sea.\n\nAfter struggling through the waves, Odysseus eventually reached the remote island of Ogygia. The island was home to Calypso, a beautiful and immortal nymph who lived in a magnificent cave surrounded by trees, flowers, and natural springs. When she discovered the exhausted hero, she welcomed him into her home and cared for him.\n\nCalypso soon fell deeply in love with Odysseus. She offered him comfort, food, shelter, and a life without aging or death. She even promised him immortality if he agreed to remain with her forever. Yet despite everything she offered, Odysseus could not forget Ithaca. He longed for his wife Penelope, his son Telemachus, and the home he had been trying to reach for years.\n\nFor seven years, Odysseus remained on Ogygia. Although Calypso treated him as a beloved companion, he spent much of his time sitting by the shore, staring across the sea and grieving over his separation from home. Calypso could offer him eternal life, but she could not give him the life he truly wanted.\n\nMeanwhile, the gods on Mount Olympus discussed Odysseus's fate. Athena, who had always protected the hero, asked Zeus to allow him to return to Ithaca. Zeus agreed and sent Hermes to Ogygia with an important message: Calypso must release Odysseus so that he could continue his journey.\n\nWhen Hermes arrived, Calypso was unhappy with the command. She complained that the gods often criticized goddesses for loving mortal men, even though male gods were free to pursue mortal women. Despite her frustration, she accepted Zeus's decision and agreed to let Odysseus go.\n\nCalypso told Odysseus that he was free to leave. She even helped him prepare by providing tools and supplies so that he could build a raft. Before his departure, she once again offered him immortality and eternal youth, hoping he might change his mind. Odysseus refused, explaining that he still wished to return to Penelope and his homeland.\n\nAfter building his raft, Odysseus finally sailed away from Ogygia. Calypso watched him leave, knowing that she would not see him again. Although she had tried to keep him beside her, she ultimately allowed him to follow his own destiny.\n\nThe journey was not yet over. Poseidon would soon send another storm against Odysseus, but his departure from Ogygia marked an important turning point. Calypso's island represented the temptation to abandon the struggles of mortal life in exchange for comfort and immortality. Odysseus's decision showed that love, identity, and the desire to return home meant more to him than living forever."
        facts={[
          "Calypso appears in Book 5 of Homer's Odyssey, where her island becomes an important part of Odysseus's journey.",
          "Her home was the island of Ogygia, described as a beautiful and isolated paradise.",
          "Calypso offered Odysseus immortality and eternal youth, but he chose to return to his mortal life.",
          "In Homer's Odyssey, Odysseus remains on Ogygia for seven years.",
          "Calypso's name is often associated with the Greek word meaning to conceal or hide.",
          "She was traditionally described as the daughter of Atlas, the Titan who held up the heavens.",
          "Calypso's story explores the conflict between temptation, freedom, love, and the longing for home."
        ]}
      />
    </>
  );
}
