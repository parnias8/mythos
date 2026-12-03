import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";
export default function ApoloPage() {
  return (
    <>
      <Navbar />
        <GodPage    
        name= "APOLO"
        image= "/images/gods/apolo.jpeg"
        backstory="Apollo is the Greek god of music, poetry, prophecy, and healing. He is the son of Zeus and Leto, and the twin brother of Artemis. Apollo is often depicted as a handsome young man with a lyre or a bow and arrow. He is associated with the sun and light, and is known for his artistic talents and his ability to bring both joy and destruction."
        domains="Music · Poetry · Prophecy · Healing · Sun"
        symbols="Lyre · Bow and Arrow · Laurel Wreath"
        parents="Zeus and Leto"
        siblings="Artemis (twin sister)"
        consort="None specifically mentioned in myths"
        facts={[
          "Apollo is the Greek god of music, poetry, prophecy, and healing.",
          "He is the son of Zeus and Leto, and the twin brother of Artemis.",
          "Apollo is often depicted as a handsome young man with a lyre or a bow and arrow.",
          "He is associated with the sun and light, and is known for his artistic talents and his ability to bring both joy and destruction."
        ]}
      />
    </>
  );
}
