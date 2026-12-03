
import Navbar from "../../components/navbar";
import HeroPage from "../../components/HeroPage";

export default function PerseusPage() {
  return (
    <>
      <Navbar />

      <HeroPage
        name="PERSEUS"
        image="/images/heroes/perceus.jpeg"
        backstory="Perseus was a legendary Greek hero, the son of Zeus and Danaë. His grandfather, King Acrisius, feared a prophecy that Danaë's son would kill him, so he cast mother and child into the sea in a wooden chest. They survived and reached the island of Seriphos. Years later, Perseus was sent to retrieve the head of Medusa, a Gorgon whose gaze turned people to stone. With help from the gods and a collection of magical tools, he defeated Medusa and became one of the most celebrated heroes in Greek mythology."
        parents="Zeus, king of the gods, and Danaë, daughter of King Acrisius of Argos."
        wife="Andromeda, an Ethiopian princess whom Perseus rescued from a sea monster. They married after her rescue."
        children="Their children are commonly named as Perses, Alcaeus, Heleus, Mestor, Sthenelus, Electryon, and Gorgophone, although details vary between ancient sources."
        myths={[
          {
            title: "The Slaying of Medusa",
            description:
              "Perseus was sent to bring back Medusa's head. With help from Athena and Hermes, he obtained special equipment and used a reflective shield to avoid looking directly at her. He beheaded Medusa while she slept and carried her head away safely.",
          },
          {
            title: "The Rescue of Andromeda",
            description:
              "Perseus found Andromeda chained to a rock as a sacrifice to a sea monster. He defeated the monster and rescued her. The two later married and founded a royal family.",
          },
          {
            title: "The Return to Seriphos",
            description:
              "Perseus returned to Seriphos and used Medusa's head to turn King Polydectes and his supporters to stone, protecting his mother Danaë from the king's demands.",
          },
          {
            title: "The Prophecy of Acrisius",
            description:
              "A prophecy foretold that Perseus would kill his grandfather Acrisius. In one account, the prophecy came true accidentally when Perseus struck Acrisius with a discus during athletic games.",
          },
        ]}
        facts={[
          "Perseus used a reflective shield to avoid Medusa's deadly gaze.",
          "Athena placed Medusa's head on her protective aegis in some traditions.",
          "Perseus and Andromeda became the namesakes of constellations.",
          "Perseus is traditionally connected to the founding of the royal dynasty of Mycenae.",
        ]}
      />
    </>
  );
}
