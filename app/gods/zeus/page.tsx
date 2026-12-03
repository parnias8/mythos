import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";

export default function ZeusPage() {
  return (
    <>
      <Navbar />

      <GodPage
        name="ZEUS"
        image= "/images/gods/zeus.jpeg"
        backstory="Zeus is the king of the Olympian gods and ruler of Mount Olympus. He is the god of the sky, thunder, lightning, law, and justice. As the youngest son of Cronus and Rhea, Zeus led his siblings in their rebellion against the Titans and became ruler of the heavens after their victory."
        domains="Sky · Thunder · Lightning · Justice · Kingship"
        symbols="Lightning bolt · Eagle · Oak tree · Aegis"
        parents="Cronus and Rhea"
        siblings="Hera · Poseidon · Hades · Demeter · Hestia"
        consort="Hera"
        facts={[
          "Zeus was the youngest of the six children of Cronus and Rhea.",
          "The eagle was one of Zeus's sacred animals and a symbol of his power.",
          "Zeus's famous thunderbolt was forged by the Cyclopes.",
          "After defeating the Titans, Zeus, Poseidon, and Hades divided the cosmos among themselves. Zeus received the sky, Poseidon the sea, and Hades the underworld.",
        ]}
      />
    </>
  );
}