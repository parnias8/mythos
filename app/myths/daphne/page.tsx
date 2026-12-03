
import Navbar from "../../components/navbar";
import MythPage from "../../components/MythPage";

export default function DaphnePage() {
  return (
    <>
      <Navbar />

      <MythPage
        name="APOLLO & DAPHNE"
        image="/images/myths/daphne.jpeg"
        characters={[
          {
            name: "Apollo",
            description:
              "Apollo was one of the twelve Olympian gods, associated with the sun, music, poetry, prophecy, healing, and archery. Known for his beauty and artistic talents, he was the son of Zeus and Leto and the twin brother of Artemis. After mocking the young god Eros, Apollo became the target of a golden arrow that made him fall deeply in love with Daphne. His pursuit of her became one of the most famous tragic love stories in Greek mythology."
          },
          {
            name: "Daphne",
            description:
              "Daphne was a beautiful nymph and a devoted follower of Artemis. She loved the freedom of the wilderness and wished to remain unmarried, dedicating her life to nature and independence. When Apollo began pursuing her, Daphne desperately tried to escape. As he finally caught up with her, she called upon her father, the river god Peneus, to save her. Her body transformed into a laurel tree, allowing her to escape Apollo forever."
          },
          {
            name: "Eros",
            description:
              "Eros was the god of love and desire, often associated with Cupid in Roman mythology. After Apollo mocked his archery skills, Eros decided to teach him a lesson. He shot Apollo with a golden arrow that inspired uncontrollable love, while Daphne was struck by a leaden arrow that caused her to reject romantic affection. These two arrows set the tragedy into motion."
          },
          {
            name: "Peneus",
            description:
              "Peneus was a river god associated with the river of the same name in Thessaly. He was Daphne's father and a powerful divine figure connected to the natural world. When Daphne begged for help while fleeing Apollo, Peneus answered her prayer by transforming her into a laurel tree."
          },
          {
            name: "Zeus",
            description:
              "Zeus was the king of the Olympian gods and the father of Apollo. Although he does not play a central role in the transformation of Daphne, his divine family connects Apollo to the wider Olympian world. Apollo's pride and behavior toward Eros help set the events of the myth in motion."
          }
        ]}
        relations={[
          {
            title: "Apollo and Daphne",
            description:
              "Apollo fell passionately in love with Daphne after being struck by Eros's golden arrow. However, Daphne had been struck by a leaden arrow, making her reject love and marriage. Apollo pursued her relentlessly, but Daphne wanted nothing to do with him. Their relationship became a tragic example of unreturned love, where one character's desire directly conflicted with the other's freedom."
          },
          {
            title: "Apollo and Eros",
            description:
              "The conflict began when Apollo mocked Eros for carrying a bow and arrows, suggesting that archery belonged to great warriors rather than a child. Insulted, Eros decided to demonstrate the power of his weapons. He struck Apollo with a golden arrow and Daphne with a leaden one, creating completely opposite feelings between them. His actions turned Apollo's confidence into uncontrollable desire."
          },
          {
            title: "Daphne and Peneus",
            description:
              "Daphne was the daughter of Peneus, the river god. When she could no longer escape Apollo, she desperately called upon her father to change her form and protect her. Peneus answered her prayer, transforming her into a laurel tree. Through this transformation, he saved her from Apollo's pursuit."
          },
          {
            title: "Apollo and the Laurel Tree",
            description:
              "Although Apollo could not have Daphne as a wife, he continued to honor her after her transformation. He declared the laurel tree sacred to him and made its leaves a symbol of victory, achievement, and honor. The wreath of laurel later became an important symbol used to crown poets, athletes, and victorious leaders."
          },
          {
            title: "Daphne and Artemis",
            description:
              "Daphne was traditionally associated with Artemis, the goddess of the hunt and wilderness. Like Artemis, Daphne valued independence and wished to remain unmarried. Her devotion to a life free from romantic relationships reflects the qualities associated with Artemis and her followers."
          }
        ]}
        story="Apollo and Daphne's story began with an argument between two gods. Apollo, the god of music, prophecy, and archery, encountered Eros, the young god of love. Proud of his own abilities with a bow, Apollo mocked Eros and suggested that the weapons of archery were too important to be carried by a child.\n\nEros was deeply offended. To punish Apollo for his arrogance, he prepared two magical arrows. One was made of gold and inspired irresistible love, while the other was made of lead and caused the person struck by it to reject romantic affection. Eros shot Apollo with the golden arrow and Daphne with the leaden one.\n\nDaphne was a beautiful nymph and the daughter of Peneus, a river god. She loved the wilderness and spent her days among forests and rivers. Like Artemis, she valued her independence and had no desire to marry. After being struck by Eros's arrow, her rejection of love became even stronger.\n\nApollo, however, became completely captivated by her. He followed Daphne through the countryside, declaring his love and attempting to convince her to stop running. He described his divine identity and promised that he would care for her, but Daphne was frightened by his pursuit and wanted only to escape.\n\nThe chase continued through forests and across open fields. Apollo was faster and gradually closed the distance between them. Exhausted and desperate, Daphne realized that she could no longer outrun the god. As Apollo reached for her, she called upon her father, Peneus, and begged him to change her form so that she could escape.\n\nHer prayer was answered. Her body began to transform. Her feet became rooted in the earth, her arms stretched into branches, and her hair turned into leaves. Her skin became bark, and her body slowly changed into a laurel tree. Apollo reached her just as the transformation was completed.\n\nAlthough Daphne had escaped his grasp, Apollo was heartbroken. He embraced the tree and declared that because she could no longer become his wife, she would forever remain sacred to him. He promised that the laurel would become a symbol of honor and victory, and that its leaves would be used to crown heroes, poets, and champions.\n\nFrom that moment onward, the laurel became closely associated with Apollo. The myth explains the symbolic connection between the god and the laurel wreath, while also exploring desire, rejection, freedom, and transformation. Daphne's transformation allowed her to escape Apollo, but her image remained forever connected to him through the sacred tree."
        facts={[
          "The story of Apollo and Daphne is famously told by the Roman poet Ovid in his work Metamorphoses.",
          "Eros used two different arrows: a golden arrow that inspired love and a leaden arrow that caused rejection.",
          "Daphne's name is associated with the Greek word for laurel.",
          "The laurel tree became sacred to Apollo after Daphne's transformation.",
          "In ancient Greece, laurel wreaths were awarded to victors and were associated with honor and achievement.",
          "The famous image of Daphne transforming into a tree has inspired countless paintings, sculptures, and literary works.",
          "The sculptor Gian Lorenzo Bernini created a celebrated marble sculpture depicting the moment Daphne transforms while Apollo reaches for her."
        ]}
      />
    </>
  );
}
