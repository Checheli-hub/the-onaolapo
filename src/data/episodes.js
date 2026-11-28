import gold from "../assets/images/gold.png";
import goldnoah from "../assets/images/goldnoah.jpg";
import noah from "../assets/images/noah.png";
import golds from "../assets/images/golds.jpg";
import goldie from "../assets/images/goldie.jpg";

const episodes = [
  {
    id: 1,
    type: "intro",
    title: "Welcome to The Onaolapo Podcast",
    category: "introduction",
    shortDescription:
      "Meet your hosts and discover the conversations that inspire this podcast.",
    description:
      "Welcome to The Onaolapo Podcast, hosted by Noah and Heavenly-Gold. This is a space for honest conversations about children, parenting, education, family life, and the issues shaping our communities. Through stories, shared experiences, and meaningful discussions, we hope to inspire awareness, encourage positive change, and give a voice to conversations that matter.",
    thumbnail: goldnoah,
    presenter: "Noah & Heavenly-Gold",
    videoUrl: null,
    duration: null,
    featured: true,
    published: true,
  },
  {
    id: 2,
    type: "episode",
    title: "Every Child Deserves to Feel Safe",
    category: "child protection",
    shortDescription:
      "Creating safer spaces where children feel protected and heard.",
    description:
      "Every child deserves to grow up in an environment where they feel safe, valued, and protected. In this conversation, Noah explores the importance of child protection, the responsibility adults have to safeguard children, and the need to create spaces where children can speak openly about their experiences. It is a reminder that protecting children requires awareness, compassion, and action from everyone.",
    thumbnail: noah,
    presenter: "Mr Noah",
    videoUrl: null,
    duration: null,
    featured: false,
    published: true,
    publishedAt: "2026-11-20",
  },
  {
    id: 3,
    type: "episode",
    title: "Her Voice. Her Future. Her Rights.",
    category: "girl child empowerment",
    shortDescription: "Why listening to girls can help shape a better future.",
    description:
      "Every girl deserves the freedom to express herself, pursue her dreams, and participate in decisions that affect her life. This conversation explores the importance of listening to girls, recognising their abilities, and creating opportunities for them to grow with confidence. Noah and Heavenly-Gold reflect on how families and communities can support girls and help them realise their full potential.",
    thumbnail: gold,
    presenter: "Heavenly-Gold",
    videoUrl: null,
    duration: null,
    featured: false,
    published: true,
    publishedAt: "2026-11-21",
  },
  {
    id: 4,
    type: "episode",
    title: "Listening Is Where Change Begins",
    category: "parenting",
    shortDescription:
      "Building stronger relationships through understanding and communication.",
    description:
      "Parenting goes beyond providing for a child's physical needs. It also involves listening, understanding, and building a relationship where children feel comfortable expressing themselves. In this episode, Noah explores the importance of communication between parents and children, the value of trust, and how everyday conversations can strengthen family relationships. Because meaningful change often begins when parents take the time to listen.",
    thumbnail: noah,
    presenter: "Mr Noah",
    videoUrl: null,
    duration: null,
    featured: false,
    published: true,
    publishedAt: "2026-11-22",
  },
  {
    id: 5,
    type: "episode",
    title: "A Classroom. A Chance. A Future.",
    category: "education",
    shortDescription:
      "Opening doors to opportunity through access to education.",
    description:
      "Education gives children the opportunity to discover their abilities, develop their potential, and build a better future. This conversation examines why every child deserves access to quality education, the challenges that prevent some children from attending school, and the role families and communities can play in supporting learning. It highlights the importance of making education accessible so that every child has a fair chance to succeed.",
    thumbnail: golds,
    presenter: "Heavenly-Gold",
    videoUrl: null,
    duration: null,
    featured: false,
    published: true,
    publishedAt: "2026-11-23",
  },
  {
    id: 6,
    type: "episode",
    title: "Let's Talk About Speaking Up",
    category: "child protection",
    shortDescription:
      "Helping children understand that their voices deserve to be heard.",
    description:
      "Children should never feel that they have to remain silent when something makes them uncomfortable or unsafe. In this episode, Noah and Heavenly-Gold explore why it is important to encourage children to speak up, identify trusted adults, and feel confident sharing their concerns. The discussion also highlights the responsibility of adults to listen without judgment and respond with care whenever a child asks for help.",
    thumbnail: noah,
    presenter: "Heavenly-Gold",
    videoUrl: null,
    duration: null,
    featured: false,
    published: true,
    publishedAt: "2026-11-24",
  },
  {
    id: 7,
    type: "episode",
    title: "Big Dreams Belong to Every Girl",
    category: "girl child empowerment",
    shortDescription:
      "Encouraging girls to believe in themselves and pursue their ambitions.",
    description:
      "A girl's dreams should never be limited by the circumstances around her. This conversation explores the importance of confidence, encouragement, and equal opportunities in helping girls pursue their ambitions. Noah and Heavenly-Gold discuss how parents, schools, and communities can create an environment where girls feel supported to explore their interests, develop their talents, and believe that their dreams are worth pursuing.",
    thumbnail: goldie,
    presenter: "Heavenly-Gold",
    videoUrl: null,
    duration: null,
    featured: false,
    published: true,
    publishedAt: "2026-11-25",
  },
];

export default episodes;
