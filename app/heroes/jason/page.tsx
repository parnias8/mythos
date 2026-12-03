import Navbar from "../../components/navbar";
import HeroPage from "../../components/HeroPage";

export default function JasonPage() {
  return (
    <>
      <Navbar />
      <HeroPage
        name="JASON"
        image="/images/heroes/jason.jpeg"
        backstory="Jason was the legendary leader of the Argonauts, a band of heroes who sailed aboard the ship Argo in search of the Golden Fleece. He was the son of Aeson, the rightful king of Iolcus, but his throne was seized by his uncle Pelias. To protect him, Jason was raised by the wise centaur Chiron. When he grew up, Jason returned to Iolcus to claim his inheritance. Pelias agreed to surrender the throne only if Jason completed a seemingly impossible quest: bringing him the Golden Fleece from the distant land of Colchis. Jason gathered some of the greatest heroes of Greece and began one of the most famous adventures in Greek mythology."
        parents="Jason was the son of Aeson, the rightful king of Iolcus, and traditionally Polymede, although some ancient accounts give his mother a different name. His uncle Pelias took control of the kingdom while Jason was young. Jason was raised by Chiron, the wise centaur who also trained heroes such as Achilles and Asclepius."
        wife="Medea, a powerful sorceress and princess of Colchis, became Jason's wife in the best-known version of their story. She helped him overcome the challenges set by her father, King Aeëtes, and escape with the Golden Fleece. Their relationship later ended in tragedy when Jason abandoned Medea to marry the princess Glauce, leading to one of the darkest stories in Greek mythology."
        children="Jason and Medea's children are named differently in ancient traditions. They are often identified as Mermerus and Pheres, though other versions give different names or numbers. After Jason's relationship with Medea collapsed, their family became central to the tragic events of the play Medea by Euripides."
        myths={[
          {
            title: "The Quest for the Golden Fleece",
            description:
              "Jason assembled a crew of legendary heroes known as the Argonauts and sailed aboard the Argo to Colchis. Their mission was to retrieve the Golden Fleece, the magical skin of a golden ram guarded in a sacred grove. The voyage brought the heroes through dangerous waters and unfamiliar lands, testing their courage, loyalty, and endurance."
          },
          {
            title: "The Trials of King Aeëtes",
            description:
              "King Aeëtes agreed to surrender the Golden Fleece only if Jason completed a series of seemingly impossible tasks. Jason had to yoke fire-breathing bulls, plow a field with them, sow dragon's teeth, and defeat the armed warriors that sprang from the ground. Medea, who had fallen in love with Jason, used her knowledge of magic to help him survive these challenges."
          },
          {
            title: "The Golden Fleece",
            description:
              "With Medea's help, Jason reached the grove where the Golden Fleece was kept and overcame its guardian, often described as a sleepless dragon or serpent. Jason and Medea escaped with the fleece, but their journey home was filled with danger. Medea's betrayal of her own family to help Jason would have lasting consequences for them both."
          },
          {
            title: "Jason and Medea's Tragedy",
            description:
              "Years after their adventures, Jason abandoned Medea to marry Glauce, the daughter of King Creon of Corinth. Medea, devastated and enraged by his betrayal, took terrible revenge. In Euripides' tragedy Medea, she kills Glauce and Creon and murders her own children. The story transforms Jason's heroic quest into a tragedy about ambition, betrayal, and the consequences of broken promises."
          }
        ]}
        facts={[
          "The name Argonauts comes from the Argo, the ship that carried Jason and his crew.",
          "The Argonauts included famous heroes such as Heracles, Orpheus, and the twins Castor and Pollux in various traditions.",
          "The Golden Fleece originally belonged to a magical ram that rescued Phrixus, a prince in Greek mythology.",
          "Medea's magical knowledge was essential to Jason's success; he would probably not have completed the quest without her help.",
          "Jason's story is unusual because his legendary triumph is followed by personal tragedy rather than a simple happy ending."
        ]}
      />
    </>
  );
}