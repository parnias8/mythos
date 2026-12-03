import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";

export default function AresPage() {
  return (
    <>
      <Navbar />

      <GodPage
      name= "ARES"
      image= "/images/gods/Ares.jpeg"
      backstory="Ares is the Greek god of war, violence, and conflict. He is the son of Zeus and Hera, and the brother of Hebe. Ares is often depicted as a fierce warrior with a spear and shield, symbolizing his association with battle and combat."

        domains="War · Violence · Conflict"
        symbols="Spear · Shield · Blood"
        parents="Zeus and Hera"
        siblings="Hebe (sister)"
        consort="Aphrodite (in some versions)"
        facts={[
          "Ares is the Greek god of war, violence, and conflict.",
          "He is the son of Zeus and Hera, and the brother of Hebe.",
          "Ares is often depicted as a fierce warrior with a spear and shield.",
          "He is associated with battle and combat in Greek mythology."
        ]}
      />
    </>
  );}