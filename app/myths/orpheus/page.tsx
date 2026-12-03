
import Navbar from "../../components/navbar";
import MythPage from "../../components/MythPage";

export default function OrpheusPage() {
  return (
    <>
      <Navbar />

      <MythPage
        name="ORPHEUS & EURYDICE"
        image="/images/myths/orphy.jpeg"
        characters={[
          {
            name: "Orpheus",
            description:
              "Orpheus was a legendary musician, poet, and prophet whose music possessed extraordinary power. He was the son of the Muse Calliope and, in many traditions, the god Apollo. His music could charm wild animals, move trees and rocks, and even influence the forces of nature. His extraordinary gift became the key to his journey into the Underworld."
          },
          {
            name: "Eurydice",
            description:
              "Eurydice was a beautiful nymph and the beloved wife of Orpheus. Her life was tragically cut short when she died shortly after their wedding. In the best-known version of the myth, she was bitten by a venomous snake while fleeing from Aristaeus. Her death inspired Orpheus to undertake an impossible journey to bring her back."
          },
          {
            name: "Hades",
            description:
              "Hades was the god and ruler of the Underworld, the realm of the dead. He rarely allowed the souls of the departed to return to the world of the living. However, he was deeply moved by Orpheus's music and agreed to make an extraordinary exception, allowing Eurydice to follow her husband back to the surface under one strict condition."
          },
          {
            name: "Persephone",
            description:
              "Persephone was the queen of the Underworld and wife of Hades. Once a goddess associated with spring and growth, she also became a ruler of the dead after her marriage to Hades. Moved by Orpheus's sorrow and the beauty of his music, she helped persuade Hades to grant Eurydice a chance to return."
          },
          {
            name: "Aristaeus",
            description:
              "Aristaeus was a shepherd, beekeeper, and minor Greek deity associated with agriculture and animal husbandry. In one important version of the myth, he pursued Eurydice, causing her to flee through the grass where she was bitten by a poisonous snake. His actions indirectly led to the tragedy that changed Orpheus's life."
          }
        ]}
        relations={[
          {
            title: "Orpheus and Eurydice",
            description:
              "Orpheus and Eurydice were husband and wife, deeply devoted to one another. Their marriage was tragically short because Eurydice died soon after their wedding. Orpheus's love for her was so powerful that he was willing to challenge the laws of death and descend into the Underworld to bring her back."
          },
          {
            title: "Hades and Persephone",
            description:
              "Hades and Persephone ruled the Underworld together as king and queen. Although Hades was known for his strict authority over the dead, Persephone's compassion played an important role in Orpheus's story. Together, they listened to his music and allowed him the possibility of taking Eurydice home."
          },
          {
            title: "Calliope and Orpheus",
            description:
              "Calliope, the Muse of epic poetry and eloquence, was traditionally Orpheus's mother. His extraordinary musical talent was often connected to his divine heritage, and some traditions also described Apollo as his father. Through his music, Orpheus inherited a gift capable of moving both mortals and gods."
          },
          {
            title: "Aristaeus and Eurydice",
            description:
              "In one version of the myth, Aristaeus pursued Eurydice shortly after her marriage to Orpheus. As she tried to escape him, she stepped on a snake and died from its bite. This event set the tragedy in motion and led Orpheus to seek help from the rulers of the Underworld."
          }
        ]}
        story="Orpheus was unlike any other musician in Greek mythology. His lyre produced music so beautiful that animals gathered around him, rivers seemed to pause, and even stones were said to move at the sound of his melodies. He fell deeply in love with Eurydice, a beautiful nymph, and the two were soon married.\n\nTheir happiness, however, did not last. Shortly after their wedding, Eurydice was walking through the countryside when she encountered Aristaeus, who pursued her in some versions of the story. As she fled through the grass, she stepped on a poisonous snake. Its bite proved fatal, and Eurydice died.\n\nDevastated by the loss of his wife, Orpheus could no longer find comfort in music or life among the living. He made a decision that no mortal had ever successfully attempted: he would travel into the Underworld and ask Hades to return Eurydice to him.\n\nCarrying his lyre, Orpheus descended into the realm of the dead. Along the way, his music softened even the darkest parts of the Underworld. The spirits stopped to listen, the terrible guardian Cerberus became calm, and the punishment of the dead seemed to pause. His melodies moved the rulers of the Underworld, Hades and Persephone, who were deeply touched by his grief and devotion.\n\nHades eventually agreed to release Eurydice, but only under one condition. Orpheus had to walk ahead of her as they traveled back toward the world of the living. He must not turn around to look at her until they had both reached the surface. If he looked back too soon, Eurydice would be lost to him forever.\n\nOrpheus began the journey upward, listening carefully for the sound of Eurydice's footsteps behind him. The path was long and dark, and he could not see whether she was truly following. As he approached the entrance to the living world, doubt and fear began to overcome him. Just before reaching the surface, he turned around to make sure Eurydice was still there.\n\nFor one brief moment, he saw her reaching toward him. But she had not yet crossed the boundary into the world of the living. The condition had been broken. Eurydice was pulled back into the darkness of the Underworld, disappearing from his sight for a second and final time.\n\nOrpheus tried desperately to follow her, but he was no longer allowed to enter the realm of the dead. He returned to the world above alone, carrying the memory of the love he had almost recovered. The myth became one of the most enduring tragedies of Greek mythology, exploring the power of love, the fear of loss, and the painful limits of human hope."
        facts={[
          "Orpheus was traditionally the son of Calliope, one of the nine Muses, and in some traditions Apollo.",
          "His music was said to have the power to charm wild animals, move trees, and soften the hearts of gods.",
          "Cerberus, the three-headed guardian of the Underworld, was calmed by Orpheus's music.",
          "The condition that Orpheus must not look back became one of the most famous elements of the myth.",
          "The story inspired countless works of art, music, literature, opera, and theatre throughout history.",
          "The ancient Greek myth has several versions, and details such as the cause of Eurydice's death vary between them."
        ]}
      />
    </>
  );
}
