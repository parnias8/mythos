import Navbar from "../../components/navbar";
import HeroPage from "../../components/HeroPage";

export default function HeraclesPage() {
  return (
    <>
      <Navbar />

      <HeroPage
        name="HERACLES"
        image= "/images/heroes/herculus.jpeg"
        backstory="Heracles, known to the Romans as Hercules, was the greatest hero of Greek mythology, celebrated for his extraordinary strength, courage, and endurance. He was the son of Zeus and the mortal Alcmene. Zeus's wife, Hera, resented the child born from her husband's affair and persecuted him throughout his life. Even as an infant, Heracles displayed remarkable strength, reportedly strangling two serpents sent to kill him in his cradle. After Hera drove him into a terrible madness that led him to kill his own family in a well-known tradition, Heracles sought purification and was commanded to serve King Eurystheus. This led to the legendary Twelve Labors, a series of seemingly impossible tasks that established his place among Greece's greatest heroes."
        parents="Heracles was the son of Zeus, king of the gods, and Alcmene, a mortal princess descended from Perseus. Zeus visited Alcmene while disguised as her husband, Amphitryon. Hera, furious at Zeus's infidelity, became Heracles' lifelong divine adversary. Despite her hostility, Heracles eventually achieved immortality in many versions of the myth."
        wife="Heracles had several wives in different traditions. His best-known wife was Deianira, whom he married after winning a contest for her hand. Another important wife was Megara, the daughter of King Creon of Thebes, whom Heracles married before the tragedy that led to his labors. In some accounts, Hebe, the goddess of youth, became his wife after he was welcomed among the Olympian gods."
        children="Heracles had many children with different partners. With Megara, he had several children, whose deaths during his madness became the tragedy that led to his service under Eurystheus. With Deianira, he had children including Hyllus, who played an important role in traditions about Heracles' family after his death. Other children were attributed to him by various mortal women, reflecting the many regional traditions surrounding the hero."
        myths={[
          {
            title: "The Twelve Labors",
            description:
              "As punishment and a path toward purification, Heracles was ordered by King Eurystheus to complete a series of dangerous tasks. These included killing the Nemean Lion, defeating the Lernaean Hydra, capturing the Ceryneian Hind, cleaning the Augean stables, obtaining the belt of Hippolyta, and capturing Cerberus, the three-headed guardian of the Underworld. The tasks tested not only his strength but also his endurance and cleverness.",
          },
          {
            title: "Heracles and the Nemean Lion",
            description:
              "The Nemean Lion had a hide that ordinary weapons could not pierce. Heracles first tried to defeat it with arrows and a club, but eventually wrestled the beast with his bare hands and strangled it. He then used the lion's own claws to skin it and wore its hide as armor, which became one of his most recognizable attributes.",
          },
          {
            title: "Heracles and Cerberus",
            description:
              "For his final labor in a common version of the story, Heracles descended into the Underworld to capture Cerberus, the monstrous three-headed dog guarding the realm of the dead. With permission from Hades and without relying on weapons in many accounts, Heracles wrestled the creature into submission and brought it to Eurystheus before returning it to the Underworld.",
          },
          {
            title: "The Death and Apotheosis of Heracles",
            description:
              "Heracles' wife Deianira unknowingly gave him a garment treated with what she believed was a love charm, but it caused unbearable pain. Realizing that his death was approaching, Heracles built a funeral pyre on Mount Oeta. After his mortal body was consumed, he was taken to Olympus and granted immortality in a well-known version of the myth, where he was reconciled with Hera and married the goddess Hebe.",
          },
        ]}
        facts={[
          "Heracles is the Greek name; Hercules is the Roman form of his name.",
          "The Twelve Labors became the most famous cycle of stories about him, although ancient sources differ in how some tasks are counted.",
          "His traditional attributes include a lion-skin cloak and a heavy club.",
          "Heracles was eventually worshipped both as a hero and, in many traditions, as a god.",
          "Despite his strength, many of his stories focus on suffering, atonement, endurance, and the consequences of anger.",
        ]}
      />
    </>
  );
}
