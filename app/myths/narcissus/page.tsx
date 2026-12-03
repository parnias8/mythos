
import Navbar from "../../components/navbar";
import MythPage from "../../components/MythPage";

export default function NarcissusPage() {
  return (
    <>
      <Navbar />

      <MythPage
        name="NARCISSUS & ECHO"
        image="/images/myths/narcy.jpeg"
        characters={[
          {
            name: "Narcissus",
            description:
              "Narcissus was an exceptionally handsome young man whose beauty attracted the admiration of many. However, he was proud and uninterested in the people who fell in love with him. His rejection of others eventually led to a divine punishment. When he saw his own reflection in a pool of water, he became completely captivated by the beautiful image, unaware that it was himself."
          },
          {
            name: "Echo",
            description:
              "Echo was an Oread, a mountain nymph known for her beautiful voice and love of conversation. After angering Hera, she was cursed so that she could no longer speak freely. Instead, she could only repeat the final words spoken by another person. When Echo fell in love with Narcissus, her inability to express her feelings made her love even more tragic."
          },
          {
            name: "Nemesis",
            description:
              "Nemesis was the goddess of divine retribution and justice, responsible for punishing arrogance and excessive pride. After hearing about Narcissus's cruel treatment of those who loved him, she decided that he should experience an unfulfilled love of his own. She led him to the pool where he would become obsessed with his reflection."
          },
          {
            name: "Hera",
            description:
              "Hera was the queen of the Olympian gods and wife of Zeus. She became angry with Echo because the nymph repeatedly distracted her with conversation while Zeus was secretly meeting other nymphs. As punishment, Hera took away Echo's ability to speak freely, leaving her able only to repeat the words of others."
          },
          {
            name: "Tiresias",
            description:
              "Tiresias was a famous blind prophet of Greek mythology. Before Narcissus was born, his mother, Liriope, asked Tiresias whether her son would live a long life. The prophet gave a mysterious answer: Narcissus would live a long life if he never came to know himself. This prophecy became meaningful when Narcissus eventually encountered his reflection."
          },
          {
            name: "Liriope",
            description:
              "Liriope was a beautiful water nymph and the mother of Narcissus. In the best-known version of the myth, she was the daughter of the river god Cephissus. Concerned about her son's future, she consulted Tiresias about his fate and received the mysterious prophecy that shaped the story."
          }
        ]}
        relations={[
          {
            title: "Narcissus and Echo",
            description:
              "Echo fell deeply in love with Narcissus after seeing him in the forest. However, she could not express her feelings because of Hera's curse, which allowed her only to repeat the words of others. When Narcissus rejected her, Echo withdrew into the mountains, consumed by sadness. According to the myth, she eventually faded away until only her voice remained. Their relationship represents unreturned love and the pain of being unable to communicate one's feelings."
          },
          {
            title: "Narcissus and Nemesis",
            description:
              "Nemesis became involved in Narcissus's story after hearing about his cruel treatment of those who admired him. She decided that his pride and rejection of others deserved punishment. By leading him to a pool where he could see his reflection, she caused him to experience the same kind of unfulfilled desire that he had inflicted on others."
          },
          {
            title: "Echo and Hera",
            description:
              "Echo's fate began when she repeatedly distracted Hera with conversation to help Zeus conceal his relationships with other nymphs. When Hera discovered the deception, she punished Echo by taking away her ability to speak freely. From then on, Echo could only repeat the final words spoken by someone else."
          },
          {
            title: "Narcissus and Liriope",
            description:
              "Narcissus was the son of Liriope, a water nymph. Before his birth, the prophet Tiresias predicted that Narcissus would live a long life as long as he never came to know himself. Liriope's concern for her son introduced the prophecy that would eventually be fulfilled through his obsession with his own reflection."
          },
          {
            title: "Narcissus and His Reflection",
            description:
              "Narcissus's relationship with his own reflection became the central tragedy of the myth. When he saw his image in the water, he believed he had discovered someone extraordinarily beautiful. Unable to understand that the image was himself, he became obsessed with someone he could never reach or possess."
          }
        ]}
        story="Narcissus was a young man of extraordinary beauty. Wherever he traveled, people admired him, and many fell in love with him. Yet Narcissus showed little interest in anyone who approached him. He rejected admirers without sympathy, believing that no one was worthy of his affection.\n\nAmong those who loved him was Echo, a mountain nymph known for her beautiful voice. However, Echo had been punished by Hera and could no longer speak freely. After distracting Hera while Zeus secretly met other nymphs, she was cursed to repeat only the final words spoken by someone else.\n\nOne day, Echo saw Narcissus walking through the forest and immediately fell in love with him. She followed him quietly, hoping to approach him. When Narcissus noticed that someone was nearby, he called out, asking whether anyone was there. Echo could only repeat his final words. Eventually, she stepped out of the forest and tried to embrace him.\n\nNarcissus rejected her cruelly. Heartbroken, Echo fled into the mountains. She became so overwhelmed by sadness that her body slowly faded away, leaving only her voice behind. From then on, her voice could still be heard repeating the words of others through valleys and caves.\n\nThe goddess Nemesis heard about Narcissus's cruelty and decided that he should experience the pain of unreturned love. She led him to a clear pool of water hidden in the forest. When Narcissus leaned over the water to drink, he saw a beautiful face looking back at him.\n\nHe immediately fell in love with the image. He did not realize that he was looking at his own reflection. Every time he reached toward the figure, the water moved and the image disappeared. When he pulled away, it returned. He became trapped in a cycle of desire and disappointment, unable to leave the pool.\n\nNarcissus tried to speak to the beautiful stranger, but the reflection could only imitate his movements. He slowly understood that the person he desired could never be separated from himself. His love was impossible because the object of his affection was only an image.\n\nUnable to turn away, Narcissus remained beside the water, neglecting food and rest. His strength gradually disappeared as he continued staring at his reflection. Eventually, he died beside the pool, consumed by a love that could never be returned.\n\nWhen others came to mourn him, they discovered that his body had disappeared. In its place, a flower had grown near the water. It was named the narcissus, preserving his memory through nature.\n\nEcho also remained, her voice continuing to repeat the words of travelers who passed through the mountains. The myth of Narcissus and Echo became a tragic story about pride, obsession, unreturned love, and the consequences of refusing to recognize the feelings of others."
        facts={[
          "The story is famously told by the Roman poet Ovid in his work Metamorphoses.",
          "Narcissus's mother was Liriope, a water nymph, and his father was traditionally the river god Cephissus.",
          "The prophet Tiresias predicted that Narcissus would live a long life if he never came to know himself.",
          "Echo was punished by Hera and could only repeat the final words spoken by other people.",
          "The flower called the narcissus is traditionally associated with the young man who died beside the pool.",
          "The modern psychological term 'narcissism' takes its name from Narcissus and refers to excessive self-admiration or self-focus.",
          "The myth has inspired paintings, sculptures, poetry, and psychological interpretations for centuries."
        ]}
      />
    </>
  );
}
