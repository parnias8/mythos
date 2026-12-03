import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";

export default function AphroditePage() {
  return (
    <>
      <Navbar />

      <GodPage
        name="APHRODITE"
        image= "/images/gods/aphrodite.jpeg"
        backstory="Aphrodite is the goddess of love, beauty, desire, and attraction. In one famous Greek tradition, she emerged from the sea foam and arrived on the island of Cyprus, where she was welcomed by the Horae. In another tradition, she was the daughter of Zeus and Dione. Her influence reached across the mortal and divine worlds, inspiring passion, devotion, jealousy, and longing. Despite her beauty, Aphrodite's own myths reveal that love could bring both joy and suffering."
        domains="Love · Beauty · Desire · Passion · Fertility"
        symbols="Dove · Rose · Myrtle · Seashell · Girdle"
        parents="Uranus (in one tradition) · Zeus and Dione (in another)"
        siblings="Depends on the mythological tradition"
        consort="Hephaestus; also associated with Ares"
        facts={[
          "Aphrodite was closely associated with Cyprus, especially the ancient sanctuary at Paphos.",
          "Her Roman counterpart was Venus.",
          "The golden apple that helped spark the events leading to the Trojan War was awarded to Aphrodite by Paris.",
          "Doves, roses, and myrtle were among the symbols associated with Aphrodite.",
        ]}
      />
    </>
  );
}