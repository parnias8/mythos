import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";

export default function DemeterPage() {
  return (
    <>
      <Navbar />

      <GodPage
      name= "DEMETER"
      image= "/images/gods/demeter.jpeg"
      backstory="Demeter is the Greek goddess of the harvest, agriculture, and the cycles of life and death. She is the daughter of Cronus and Rhea, and the sister of Zeus. Demeter is often depicted as a mature woman with a sheaf of wheat or a torch, symbolizing her connection to the earth and the seasons. Her most famous myth involves her daughter Persephone, who was abducted by Hades and became the queen of the underworld."

        domains="Harvest · Agriculture · Seasons · Life and Death"
        symbols="Wheat · Torch · Sickle"
        parents="Cronus and Rhea"
        siblings="Zeus (brother)"
        consort="Pluto (in some versions)"
        facts={[
          "Demeter is the Greek goddess of the harvest, agriculture, and the cycles of life and death.",
          "She is the daughter of Cronus and Rhea, and the sister of Zeus.",
          "Demeter is often depicted as a mature woman with a sheaf of wheat or a torch.",
          "Her most famous myth involves her daughter Persephone, who was abducted by Hades."
        ]}
      />
    </>
  );
}