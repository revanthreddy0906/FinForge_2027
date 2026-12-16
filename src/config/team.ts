import type { StaticImageData } from "next/image";
import harshaMathi from "@/assets/team/harsha-mathi.webp";
import koushikTalla from "@/assets/team/koushik-talla.webp";
import krishaBukka from "@/assets/team/krisha-bukka.webp";
import manaswiniKatragadda from "@/assets/team/manaswini-katragadda.webp";
import meghashyam from "@/assets/team/meghashyam.webp";
import mohdAnas from "@/assets/team/mohd-anas.webp";
import mohitAngo from "@/assets/team/mohit-ango.webp";
import monikaThatavarthi from "@/assets/team/monika-thatavarthi.webp";
import partheevKouda from "@/assets/team/partheev-kouda.webp";
import pranathiVemuri from "@/assets/team/pranathi-vemuri.webp";
import rahulPathlavath from "@/assets/team/rahul-pathlavath.webp";
import revanthReddy from "@/assets/team/revanth-reddy.webp";
import rithvikKarthikeyan from "@/assets/team/rithvik-karthikeyan.webp";
import saiPriya from "@/assets/team/sai-priya.webp";
import shrenikOphir from "@/assets/team/shrenik-ophir.webp";

/*
 * Everyone on /team, in display order. The order and titles follow the FinFoundry roster.
 *
 * To add someone's details: run `node scripts/team-photo.mjs` for the photo (put the
 * person on the same gold backdrop as the others first), import it above and set `photo`. Without a
 * photo the card shows initials. Add `profile` (teaser and intro) once the intro arrives; until then
 * the card says "Intro coming soon". Intros are each person's own words; the teaser is a sentence
 * from the intro.
 * Titles are written exactly as the club gave them, never guessed.
 */

export interface TeamProfile {
  teaser: string;
  /** One string per paragraph. */
  intro: readonly string[];
  linkedin?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photo?: StaticImageData;
  profile?: TeamProfile;
}

/*
 * The groups only keep this file easy to order. Visitors see one plain list (`team`, below),
 * with no headings or levels.
 */
export const officeHolders: readonly TeamMember[] = [
  {
    name: "Pranathi Vemuri",
    role: "President",
    photo: pranathiVemuri,
    profile: {
      teaser:
        "I’m your most approachable point of contact for everything related to FinForge 2027.",
      intro: [
        "Hi! :)",
        "I’m Pranathi Vemuri, a third-year Artificial Intelligence and Data Science undergraduate at CBIT. While my academic journey began in technology, my interests eventually found their way to finance - a field I discovered not merely as an area of interest, but as something I could see myself pursuing for a lifetime. Today, I’m actively working towards that ambition as a CFA candidate.",
        "My journey through college has been shaped just as much by people and experiences as it has by academics. Having previously served as the External Affairs In-charge of NSS and as a member of the Secretariat of the Model UN Club at CBIT, I’ve had the opportunity to navigate diverse responsibilities, work with people from different backgrounds and grow through experiences that have challenged me both professionally and personally.",
        "These experiences have shaped my understanding of leadership. To me, leadership goes beyond taking charge; it is about building an environment where people feel empowered to think independently, challenge themselves and grow into the best versions of who they can be. I strongly believe in thoughtful leadership, individual ownership and creating spaces where collective ambition translates into meaningful action.",
        "Beyond work, I’m an avid reader with an unapologetic preference for non-fiction. History, politics, psychology, business - I’m drawn to anything that offers a different perspective or challenges the way I think. I’m also a trained singer, and music remains one of my greatest sources of joy. I enjoy intellectual discourse, engaging with unfamiliar ideas and, above all, forming opinions of my own through rigorous debates.",
        "And while all of that tells you a little about me, here’s what matters most: I’m your most approachable point of contact for everything related to FinForge 2027. Whether it’s an idea, a question or simply a conversation, I’d love to hear from you.",
        "So, hello again! :)",
        "I’m Pranathi Vemuri,\nAlso the President of CBIT FinFoundry, and I’m looking forward to welcome you to FinForge 2027.",
      ],
    },
  },
  { name: "Mayank Raaj Naidu", role: "Vice President (Operations)" },
  {
    name: "Partheev Kouda",
    role: "Vice President (Production)",
    photo: partheevKouda,
    profile: {
      teaser:
        "I love getting things started, throwing ideas around and staying with them until they turn into something real.",
      intro: [
        "Hey everyone! I'm Partheev Kouda, a third-year student at CBIT and Vice President of CBIT FinFoundry.",
        "For me, college has never been only about classrooms, lectures and exams. It's just as much about the experiences you collect, the people you meet and the things you do along the way. Being part of different clubs and communities, and taking on roles like Joint Secretary, has pushed me to work with all kinds of people, face new challenges and step well outside my comfort zone. Some things went to plan, plenty didn't, and every bit of it taught me something.",
        "The biggest lesson? Own whatever you choose to be a part of. I love getting things started, throwing ideas around and staying with them until they turn into something real. There's a special kind of satisfaction in seeing a rough thought from a random conversation become something people can actually experience.",
        "As Vice President, I want to bring that same energy to FinFoundry. To me, leadership isn't about a title or being the one in charge. It's about taking initiative, listening, recognising what each person brings to the table, making sure their effort counts and leaving things a little better than you found them.",
        "Outside all the responsibilities, you'll find me meeting new people, exploring new interests, swapping ideas and saying yes to plans I didn't see coming. Some of my best memories started exactly that way.",
        "That's what I hope FinForge gives you too. So don't just show up. Jump in, share your ideas, talk to someone you don't know yet, ask questions and try the thing you're unsure about. You might walk away with a new skill, a new friend or an idea worth chasing.",
        "I'm excited to welcome you all to FinForge 2027, and I can't wait to see what we create together!",
      ],
      linkedin: "https://www.linkedin.com/in/partheev-kouda-7724aa3a2",
    },
  },
  {
    name: "Krisha Bukka",
    role: "General Secretary",
    photo: krishaBukka,
    profile: {
      teaser:
        "I believe every great idea starts somewhere, and sometimes all it takes is the right people, the right conversation and the courage to take that first step.",
      intro: [
        "Hey everyone! I'm Krisha Bukka, a third-year Civil Engineering student at CBIT, Hyderabad, and General Secretary of CBIT FinFoundry. College for me has been one long round of trying new things: picking up interests I didn't expect, meeting all kinds of people, taking on responsibilities and finding opportunities well beyond academics.",
        "Some of my best lessons have come from outside the classroom. During my internship at Sunshine Developers, Nanakramguda, I saw up close how construction planning, design, site supervision and coordination come together. It made me genuinely curious about the construction and real estate industry. I'm someone who likes to take initiative, loves a good conversation and doesn't mind stepping out of my comfort zone, especially when there's something new to learn.",
        "That's what draws me to FinFoundry, a community that makes room for innovation, entrepreneurship, financial awareness and fresh perspectives. I'm looking forward to contributing, working with like-minded people and learning more about business, startups and finance. I believe every great idea starts somewhere, and sometimes all it takes is the right people, the right conversation and the courage to take that first step. I'm so excited to be part of this journey and to take that step with all of you!",
      ],
    },
  },
];

export const teamHeads: readonly TeamMember[] = [
  {
    name: "Rahul Pathlavath",
    role: "Head of Media and Publicity",
    photo: rahulPathlavath,
    profile: {
      teaser: "I enjoy being around people, exchanging perspectives and discovering new ideas.",
      intro: [
        "Hey, I’m Rahul!",
        "I’m a third-year Civil Engineering undergraduate at CBIT, with a keen interest in the construction industry and a long-term ambition of building something of my own in the construction business.",
        "As the Head of Media and Publicity at CBIT FinFoundry, I get to bring together creativity, communication and people. From shaping our social media presence to driving promotions and building connections, I enjoy being part of the process that gives an initiative its identity and brings people together.",
        "Beyond academics and college, I have a strong inclination towards acting and hope to explore it professionally someday. I’m also someone who can never quite say no to a good comedy or thriller. And when I’m not watching movies or exploring my creative side, there’s a good chance you’ll find me at the gym.",
        "I enjoy being around people, exchanging perspectives and discovering new ideas. I believe every individual brings something unique to a team, and the best experiences come from creating an environment where everyone has the freedom to contribute, collaborate and grow.",
        "Here’s to fresh ideas, great conversations, new experiences and an incredible journey ahead with FinFoundry",
      ],
      linkedin: "https://www.linkedin.com/in/rahul-p-95458231b",
    },
  },
  {
    name: "Mohd Anas",
    role: "Head of Operations",
    photo: mohdAnas,
    profile: {
      teaser: "I thrive in environments where creativity meets execution.",
      intro: [
        "Hey, I’m Mohammed Anas! A third-year Civil Engineering undergraduate at CBIT, naturally drawn to challenges, unconventional ideas and anything that gives me an opportunity to create something meaningful. I’m a curious learner who enjoys exploring beyond the boundaries of my own field.",
        "I thrive in environments where creativity meets execution. Whether it’s managing people, organising events or figuring things out amidst last-minute chaos, I genuinely enjoy the process. I believe great experiences are built through collaboration, adaptability and a little humour when things don't go as planned.",
        "Outside work, you’ll find me capturing moments, making spontaneous plans or switching between philosophical conversations and absolutely meaningless banter. As the Operations Head of CBIT FinFoundry, I look forward to bringing ideas to life and making FinForge 2027 an experience worth remembering. Until then, don’t hesitate to say hi! :)",
      ],
      linkedin: "https://www.linkedin.com/in/mohammed-anas-2546b03a1",
    },
  },
  {
    name: "Revanth Reddy Lingala",
    role: "Head of Production",
    photo: revanthReddy,
    profile: {
      teaser: "Finance pulls me in because it's where numbers meet human behaviour.",
      intro: [
        "Hi! :)",
        "I'm Revanth Reddy, an Information Technology undergraduate at CBIT and the Production Head of CBIT FinFoundry. I like turning \"wouldn't it be cool if...\" into something that actually happens, whether that's a line of code or a stage full of lights.",
        "Finance pulls me in because it's where numbers meet human behaviour. I'm curious about markets, investing and how technology is changing the way people make money decisions.",
        "On the tech side, I work on backend, full-stack and applied machine learning. That has led to a Top 10 finish among 1,650 teams at Flipkart Gridlock 2.0, a client portal for an interior design company and research including a paper on post-quantum cryptography on arXiv.",
        "Then there's my other life in clubs. As Content and PR Lead of Chaitanya Samskruthi, I teamed up to organise Shruti, one of CBIT's biggest cultural events: a musical night with notable singers and bands and a crowd of 8,000 to 10,000+. I'm also on the Chaitanya Kreeda organising committee and the AURA sponsorship team. These experiences have taught me that great events come together through good people, clear communication and always having a backup plan.",
        "Away from all this, you'll find me travelling, watching movies, trying new places to eat or reading up on Hyderabad's history.",
        "As Production Head, my job is to make sure FinForge 2027 works as well as it sounds. I'm also building the website, so if it loaded quickly, you're welcome.",
        "See you at FinForge!",
      ],
      linkedin: "https://www.linkedin.com/in/revanth-reddy-lingala",
    },
  },
  {
    name: "Shrenik Ophir",
    role: "Head of Design",
    photo: shrenikOphir,
    profile: {
      teaser: "Here's to good ideas, bold experiments and creating things worth remembering!",
      intro: [
        "Hey everyone! I'm Kathi Shrenik Ophir, a second-year AI and Data Science student at CBIT, a freelancer and someone who simply loves making things. Art was part of my life long before I thought of it as work, and it has since grown into two years of freelancing across paintings, illustrations, digital design, photo and video editing and even interiors. I also experiment with cinematography and content, because for me creativity is about spotting possibilities others might walk past, on a canvas, a screen or anywhere else.",
        "Business is the other thing that gets me excited. I love the idea of taking a spark, giving it direction and building something meaningful out of it, and I really look forward to starting ventures of my own someday. That, along with my love for technology and design, made FinFoundry feel like a natural home. As Design Head, I get to shape how the club looks and feels through visuals and creative direction. I don't think you have to pick between being technical, artistic or business-minded. There's room to be all three!",
        "Away from the design desk, you'll probably find me with a paintbrush, a camera or a piano, or deep into anything on wheels. I enjoy sports, biking, driving, music and fitness, and I'm a follower of Christ, with faith at the heart of my life. Start a conversation with me about Christianity, business or an interesting idea, and I'll likely have far more to say than either of us expected. Here's to good ideas, bold experiments and creating things worth remembering!",
      ],
    },
  },
  {
    name: "Y.V Meghashyam",
    role: "Head of Cinematography",
    photo: meghashyam,
    profile: {
      teaser: "So if you have a story that needs capturing, come say hi. I’ll bring the camera.",
      intro: [
        "Hey there!",
        "I’m Meghashyam, but Meg works just fine. I’m a second-year Mechanical Engineering student at CBIT, which means I spend a fair amount of time thinking about how things move, and how to make them move faster.",
        "At CBIT Motorsports, I work on intake and cooling for our Formula-style race car. In short, I help the engine breathe and keep its cool, even when the team can’t.",
        "Outside the workshop, I swap torque for timelines. I’m Logistics and Management Head at Athena Events, a distributor for ARC Productions and outreach manager at Damn Coffee. Parties, passes and coffee: I’ve got the whole night and the morning after covered.",
        "I’m also an avid photographer and cinematographer. I love finding the frame others might walk past and turning a moment into something you want to watch again.",
        "As Cinematography Head, I’ll make sure I live up to the responsibility: planning our shoots well, backing my team and delivering work we’re all proud of.",
        "So if you have a story that needs capturing, come say hi. I’ll bring the camera.",
        "Y.V.Meghashyam\nCinematography Head",
      ],
      linkedin: "https://www.linkedin.com/in/meghashyam-yenugutala-venkata-056456274",
    },
  },
  {
    name: "Sai Priya Reddy",
    role: "Head of Operations",
    photo: saiPriya,
    profile: {
      teaser:
        "I consider myself proactive, adaptable, and enthusiastic about taking on new challenges.",
      intro: [
        "I’m Sai Priya, a Mechanical Engineering student at CBIT, currently serving as the External Affairs Head of CBIT NSS and Joint Secretary of Design and Documentation. I have strong communication, leadership, and event management skills, with experience in sponsor coordination, networking, and team management. I consider myself proactive, adaptable, and enthusiastic about taking on new challenges. Outside academics and leadership roles, I enjoy travelling, hitting the gym, exploring new places, and trying new experiences that help me grow and broaden my perspective.",
      ],
    },
  },
  {
    name: "Harsha Mathi",
    role: "Head of Production",
    photo: harshaMathi,
    profile: {
      teaser:
        "I enjoy collaborating with people, taking initiative, and being actively involved in campus activities.",
      intro: [
        "I'm Harsha Mathi, a third-year B.Tech student pursuing Mechanical Engineering at CBIT. I enjoy collaborating with people, taking initiative, and being actively involved in campus activities. I thrive in team-oriented environments, value taking ownership of responsibilities, and see every opportunity as a chance to learn, contribute, and grow.",
      ],
      linkedin: "https://www.linkedin.com/in/harsha-mathi-902917308",
    },
  },
  {
    name: "Koushik Talla",
    role: "Head of Design",
    photo: koushikTalla,
    profile: {
      teaser: "I'm always looking for something new to learn or build.",
      intro: [
        "Hey! I'm Koushik, an AI & Data Science student with a curious mind and probably more interests than I know what to do with.",
        "I'm fascinated by the intersection of technology, finance, and creativity. I love exploring new ideas, figuring out how things work, and occasionally going down rabbit holes that I didn't intend to spend three hours in. Whether it's experimenting with AI, working on a creative project, or exploring the world of finance, I'm always looking for something new to learn or build.",
        "Outside academics, you'll probably find me playing basketball, exploring new interests, or volunteering at events organised by CBIT NSS as my way of giving back to the community.",
        "I'm someone who believes in trying things before knowing everything about them, asking questions that don't always have straightforward answers, and making the most of every opportunity.",
        "Basically, I'm here to learn, create, experiment, and hopefully leave things a little better than I found them.",
      ],
    },
  },
];

/** In-charges. */
export const teamMembers: readonly TeamMember[] = [
  {
    name: "Mohit Ango",
    role: "Incharge of Media and Publicity",
    photo: mohitAngo,
    profile: {
      teaser: "A little curiosity, a little chaos, and a rather ambitious appetite for life.",
      intro: [
        "A little curiosity, a little chaos, and a rather ambitious appetite for life. Hello!",
        "I'm A.Mohit a Civil Engineering undergraduate at Chaitanya Bharathi Institute of Technology (CBIT). While my degree concerns itself with structures and foundations, my interests have taken a rather unconventional detour into marketing, branding, entrepreneurship, business and the intricacies of human psychology. I'm particularly fascinated by the art of communication, understanding what makes people tick and turning seemingly ordinary ideas into something worth paying attention to. As part of FinFoundry's Media & Publicity team, I'm keen on bringing creativity and strategy together to build a compelling identity, spark conversations and make our initiatives resonate with a wider audience.",
        "Beyond academics, I'm an incurably curious individual with an appetite for new experiences, meaningful conversations and ideas that challenge conventional thinking. I'm drawn to human behaviour, creative pursuits, entrepreneurship and the occasional philosophical rabbit hole that makes you question your existence at 2 AM. I appreciate intellectual banter, unapologetic sarcasm and people who don't take themselves too seriously. After all, life's already doing enough of that on our behalf.",
        "I believe in staying curious, embracing calculated risks and occasionally figuring things out along the way  because having everything sorted out sounds terribly convenient, but rather unrealistic. I'm always up for an interesting conversation, an absurdly ambitious idea or a collaboration that might just turn into something worthwhile. And if nothing else, I'm fairly certain we can at least make the process entertaining . :)",
      ],
    },
  },
  {
    name: "Monika Thatavarthi",
    role: "Incharge of Media and Publicity",
    photo: monikaThatavarthi,
    profile: {
      teaser:
        "I'm someone who loves exploring new things, meeting people and learning through new experiences.",
      intro: [
        "Hi!",
        "I'm a student at Chaitanya Bharathi Institute of Technology (CBIT). I'm someone who loves exploring new things, meeting people and learning through new experiences. I'm interested in creativity, communication, media and entrepreneurship.",
        "I believe media is not just about promoting events, but also about how you share ideas, connect with people and make things memorable. That's what makes being a part of the Media & Publications team at CBIT FinFoundry exciting for me.",
        "I look forward to coming up with new ideas, working on content and publicity, learning along the way and making the most of this experience.",
      ],
    },
  },
  {
    name: "Manaswini Katragadda",
    role: "Incharge of Operations",
    photo: manaswiniKatragadda,
    profile: {
      teaser:
        "I enjoy learning new concepts, exploring technology, solving problems, and working collaboratively with others.",
      intro: [
        "I am Katragadda Manaswini, an undergraduate student pursuing Artificial Intelligence and Data Science at Chaitanya Bharathi Institute of Technology, Hyderabad. I enjoy learning new concepts, exploring technology, solving problems, and working collaboratively with others.",
        "As an NSS volunteer, I have been involved in college and community service activities. I have gained experience in coordinating activities, working with team members, supporting event arrangements, and helping ensure that tasks run smoothly.",
        "My interests include artificial intelligence, data science, emerging technologies, and practical problem-solving. I value teamwork, communication, organization, and continuous learning.",
      ],
    },
  },
  {
    name: "Rithvik Karthikeyan",
    role: "Incharge of Production",
    photo: rithvikKarthikeyan,
    profile: {
      teaser:
        "An extrovert by nature, I’d describe myself as ambitious, approachable and someone who enjoys bringing a little humour into everything I do.",
      intro: [
        "Hey! :)",
        "I’m Rithvik Karthikeyan, a second-year Artificial Intelligence and Data Science undergraduate at CBIT, currently serving as the In-charge of Production.",
        "While my academic journey revolves around technology, my interests extend beyond it. I have a keen interest in business, entrepreneurship and public administration, and I’m currently exploring the possibility of pursuing civil services through UPSC.",
        "Having previously served as the External Affairs In-charge of a college club, I’ve had the opportunity to interact with diverse individuals, take on responsibilities and understand the importance of teamwork, leadership and communication.",
        "An extrovert by nature, I’d describe myself as ambitious, approachable and someone who enjoys bringing a little humour into everything I do. I love travelling, exploring new places, meeting people and engaging in conversations about almost anything under the sun.",
        "I’m always excited to work with new people, take on challenges and explore opportunities that push me beyond my comfort zone. I look forward to creating meaningful connections, sharing experiences and making some unforgettable memories along the way!",
      ],
    },
  },
];

/** Hidden for now. To show them again, add `...organisingCommittee` to the end of `team` below. */
export const organisingCommittee: readonly TeamMember[] = [
  { name: "Chiranmai", role: "OC" },
  { name: "Aleti Uday", role: "OC" },
  { name: "Sriram", role: "OC" },
];

/** Everyone, in the order the page shows them. */
export const team: readonly TeamMember[] = [...officeHolders, ...teamHeads, ...teamMembers];

/** "Pranathi Vemuri" -> "PV", "Y.V Meghashyam" -> "YM": first and last word. */
export function initials(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  const first = words[0]?.charAt(0) ?? "";
  const last = words.length > 1 ? (words.at(-1)?.charAt(0) ?? "") : "";
  return (first + last).toUpperCase();
}
