import Navbar from "../../components/navbar";
import GodPage from "../../components/GodPage";

export default function HeraPage() {
  return (
    <>
      <Navbar />

      <GodPage
       name="HERA"
        image= "public/images/gods/hera.png"
        backstory="Hera is the queen of the Olympian gods and goddess of marriage, women, and family. Daughter of Cronus and Rhea, she helped her siblings overthrow the Titans and became queen of Olympus as the wife of Zeus. Known for her majesty and fierce pride, Hera was a powerful protector of marriage and legitimate heirs. Her myths often portray her defending her position among the gods while confronting Zeus's many affairs."
        domains="Marriage · Women · Family · Queenship · Childbirth"
        symbols="Peacock · Pomegranate · Diadem · Cow"
        parents="Cronus and Rhea"
        siblings="Zeus · Poseidon · Hades · Demeter · Hestia"
        consort="Zeus"
        facts={[
            "The peacock became one of Hera's most recognizable sacred animals.",
      "Hera was worshipped as a protector of marriage and married women.",
      "In one famous myth, Hera helped Jason and the Argonauts by supporting their quest for the Golden Fleece.",
      "Hera and Zeus were both siblings and spouses in Greek mythology.",
        ]}
      />
    </>
  );
}