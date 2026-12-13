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
import saiPriya from "@/assets/team/sai-priya.webp";
import shrenikOphir from "@/assets/team/shrenik-ophir.webp";

/*
 * Everyone on /team, in display order. The order and departments follow the FinFoundry roster.
 *
 * To add someone's details: run `node scripts/team-photo.mjs` for the photo (put the
 * person on the same green backdrop as the others first), import it above, then
 * fill in `photo`, `teaser` and `intro`. Until all three are there the card shows initials and
 * "Intro coming soon". Intros are each person's own words; the teaser is a sentence from the intro.
 * A title ("Production Head") is only set when the person holds it, never guessed.
 */

export interface TeamProfile {
  photo: StaticImageData;
  teaser: string;
  /** One string per paragraph. */
  intro: readonly string[];
  linkedin?: string;
}

export interface TeamMember {
  name: string;
  /** Title for office holders and heads, department for everyone else. */
  role: string;
  /** Shown next to a head's title when the title alone does not name the department. */
  department?: string;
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
    profile: {
      photo: pranathiVemuri,
      teaser: "I’m your most approachable point of contact for everything FinForge 2027.",
      intro: [
        "Hi! :)",
        "I’m Pranathi Vemuri, a third-year Artificial Intelligence and Data Science undergraduate at CBIT. While my academic journey began in technology, my interests eventually found their way to finance - a field I discovered not merely as an area of interest, but as something I could see myself pursuing for a lifetime. Today, I’m actively working towards that ambition as a CFA candidate.",
        "My journey through college has been shaped just as much by people and experiences as it has by academics. Having previously served as the External Affairs In-charge of NSS and as a member of the Secretariat of the Model UN Club at CBIT, I’ve had the opportunity to navigate diverse responsibilities, work with people from different backgrounds and grow through experiences that have challenged me both professionally and personally.",
        "These experiences have shaped my understanding of leadership. To me, leadership goes beyond taking charge; it is about building an environment where people feel empowered to think independently, challenge themselves and grow into the best versions of who they can be. I strongly believe in thoughtful leadership, individual ownership and creating spaces where collective ambition translates into meaningful action.",
        "Beyond work, I’m an avid reader with an unapologetic preference for non-fiction. History, politics, psychology, business - I’m drawn to anything that offers a different perspective or challenges the way I think. I’m also a trained singer, and music remains one of my greatest sources of joy. I enjoy intellectual discourse, engaging with unfamiliar ideas and, above all, forming opinions of my own through rigorous debates.",
        "And while all of that tells you a little about me, here’s what matters most: I’m your most approachable point of contact for everything FinForge 2027. Whether it’s an idea, a question or simply a conversation, I’d love to hear from you.",
        "So, hello again! :)",
        "I’m Pranathi Vemuri,\nThe President of CBIT FinFoundry, and I’m looking forward to welcoming you to FinForge 2027.",
      ],
    },
  },
  { name: "Mayank Raaj Naidu", role: "Vice President" },
  {
    name: "Partheev Kouda",
    role: "Vice President",
    profile: {
      photo: partheevKouda,
      teaser:
        "I enjoy getting things started, working on ideas and seeing them turn into something real.",
      intro: [
        "Hi!",
        "I’m Partheev Kouda, a third-year undergraduate at Chaitanya Bharathi Institute of Technology (CBIT). My college journey has been about much more than academics. I've always felt that college is just as much about the experiences you have, the people you meet and the things you do along the way as it is about what you learn in a classroom.",
        "Being involved in different student clubs and communities, and taking up responsibilities such as Joint Secretary, has given me the chance to work with different people, take on challenges and try things outside my comfort zone. Every experience has taught me something new, but one thing I've always believed in is taking ownership of whatever I choose to be a part of. I enjoy getting things started, working on ideas and seeing them turn into something real.",
        "As the Vice President of CBIT FinFoundry, I'm looking forward to bringing the same enthusiasm and commitment to the club. I believe leadership isn't just about holding a position or being the person in charge. It's about taking initiative, working with people, recognising what they bring to the table and making sure everyone's efforts count. For me, being part of something is also about contributing to it and leaving it a little better than I found it.",
        "Outside college and all the responsibilities that come with it, I enjoy meeting new people, exploring different interests, exchanging ideas and taking up experiences that challenge me. I'm always curious to try something new, and I think some of the best memories come from the most unexpected experiences, conversations and plans.",
        "If there's one thing I believe in, it's that simply being present isn't enough. Whatever I choose to be a part of, I want to give it my best and make my time there count.",
        "Anyway, that a little about me!",
        "I'm Partheev Kouda, Vice President of CBIT FinFoundry, and I'm excited to be part of this journey and welcome you all to FinForge 2027!",
        "Looking forward to a great experience together.",
      ],
    },
  },
  {
    name: "Krisha Bukka",
    role: "General Secretary",
    profile: {
      photo: krishaBukka,
      teaser: "I believe that learning goes far beyond classrooms and textbooks.",
      intro: [
        "Hey!",
        "I’m Krisha Bukka, a third-year undergraduate student pursuing Civil Engineering at Chaitanya Bharathi Institute of Technology (CBIT), Hyderabad. My college journey has been a constant process of exploring new interests, meeting different people, taking up responsibilities and discovering opportunities beyond academics.",
        "I believe that learning goes far beyond classrooms and textbooks. My internship experience at Sunshine Developers, Nanakramguda, gave me practical exposure to construction planning, design, site supervision and coordination. It also helped me develop a deeper interest in the construction and real estate industry.",
        "As the General Secretary of CBIT FinFoundry, I look forward to being part of a community that encourages innovation, entrepreneurship, financial awareness and new perspectives. I’m excited about the opportunity to contribute, collaborate with like-minded individuals and learn more about the world of business, startups and finance.",
        "I would describe myself as someone who enjoys taking initiative, meeting new people, exploring ideas and stepping outside my comfort zone. I love a good conversation, believe in making the most of opportunities and am always eager to learn something new.",
        "I believe that every great idea starts somewhere, and sometimes all it takes is the right people, the right conversations and the willingness to take that first step.",
        "So,",
        "I’m Krisha Bukka, the General Secretary of CBIT FinFoundry, and I’m excited to be part of this journey!",
      ],
    },
  },
];

export const teamHeads: readonly TeamMember[] = [
  {
    name: "Rahul Pathlavath",
    role: "Head of Media and Publicity",
    profile: {
      photo: rahulPathlavath,
      teaser: "I enjoy being around people, exchanging perspectives and discovering new ideas.",
      intro: [
        "Hey, I’m Rahul!",
        "I’m a third-year Civil Engineering undergraduate at CBIT, with a keen interest in the construction industry and a long-term ambition of building something of my own in the construction business.",
        "As the Head of Media and Publicity at CBIT FinFoundry, I get to bring together creativity, communication and people. From shaping our social media presence to driving promotions and building connections, I enjoy being part of the process that gives an initiative its identity and brings people together.",
        "Beyond academics and college, I have a strong inclination towards acting and hope to explore it professionally someday. I’m also someone who can never quite say no to a good comedy or thriller. And when I’m not watching movies or exploring my creative side, there’s a good chance you’ll find me at the gym.",
        "I enjoy being around people, exchanging perspectives and discovering new ideas. I believe every individual brings something unique to a team, and the best experiences come from creating an environment where everyone has the freedom to contribute, collaborate and grow.",
        "Here’s to fresh ideas, great conversations, new experiences and an incredible journey ahead with FinFoundry",
      ],
    },
  },
  {
    name: "Mohd Anas",
    role: "Operations Head",
    profile: {
      photo: mohdAnas,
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
    role: "Production Head",
    profile: {
      photo: revanthReddy,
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
    role: "Design Head",
    department: "Design/Videography",
    profile: {
      photo: shrenikOphir,
      teaser: "Creativity has never really been limited to one medium for me.",
      intro: [
        "Creativity has never really been limited to one medium for me. I'm Kathi Shrenik Ophir, a second-year Artificial Intelligence and Data Science undergraduate at CBIT, a freelancer, and an enthusiast of pretty much anything that involves creating, experimenting or building something new.",
        "My journey with art started long before I considered it a professional pursuit. Over time, that passion evolved into two years of freelance experience, taking me through paintings, illustrations, digital design, photo and video editing, and even interior design. I also explore cinematography and content creation independently, constantly experimenting with perspectives, visuals and storytelling. For me, creativity isn't restricted to what happens on a canvas or a screen; it's about seeing possibilities in things that others might overlook.",
        "Then there's business. I've always been drawn to the idea of entrepreneurship, the process of taking an idea, giving it direction and turning it into something meaningful. The prospect of building ventures of my own is an ambition I genuinely look forward to pursuing. This interest, alongside my inclination towards technology and creativity, made FinFoundry a natural space for me to be part of. As the Design Head, I get to contribute to the club's identity through visual communication, creative direction and design.",
        "Outside the design desk and academics, there's quite a lot going on. I'm equally happy spending time with a paintbrush, a camera, a piano or exploring anything related to automobiles. I enjoy sports, biking, driving, photography, music and fitness. I'm also a follower of Christ, and my faith is an important part of my life. Give me a conversation about Christianity, business or an interesting idea, and there's a good chance I'll have far more to say than initially intended.",
        "I'm naturally someone who enjoys people, conversations and new experiences. I like taking initiative, exploring unfamiliar territory and learning things beyond what I'm expected to. I don't particularly believe in having to choose between being technical, artistic or business-minded; there's room to be all three.",
        "I'm Kathi Shrenik Ophir, Design Head at CBIT FinFoundry. Here's to good ideas, bold experiments and creating things worth remembering.",
      ],
    },
  },
  {
    name: "Y.V Meghashyam",
    role: "Cinematography Head",
    profile: {
      photo: meghashyam,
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
    },
  },
];

/** Department members. */
export const teamMembers: readonly TeamMember[] = [
  {
    name: "Mohit Ango",
    role: "Media and Publicity",
    profile: {
      photo: mohitAngo,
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
    role: "Media and Publicity",
    profile: {
      photo: monikaThatavarthi,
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
    name: "Sai Priya Reddy",
    role: "Operations",
    profile: {
      photo: saiPriya,
      teaser:
        "I consider myself proactive, adaptable, and enthusiastic about taking on new challenges.",
      intro: [
        "I’m Sai Priya, a Mechanical Engineering student at CBIT, currently serving as the External Affairs Head of CBIT NSS and Joint Secretary of Design and Documentation. I have strong communication, leadership, and event management skills, with experience in sponsor coordination, networking, and team management. I consider myself proactive, adaptable, and enthusiastic about taking on new challenges. Outside academics and leadership roles, I enjoy travelling, hitting the gym, exploring new places, and trying new experiences that help me grow and broaden my perspective.",
      ],
    },
  },
  {
    name: "Manaswini Katragadda",
    role: "Operations",
    profile: {
      photo: manaswiniKatragadda,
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
    name: "Harsha Mathi",
    role: "Production",
    profile: {
      photo: harshaMathi,
      teaser:
        "I enjoy collaborating with people, taking initiative, and being actively involved in campus activities.",
      intro: [
        "I'm Harsha Mathi, a third-year B.Tech student pursuing Mechanical Engineering at CBIT. I enjoy collaborating with people, taking initiative, and being actively involved in campus activities. I thrive in team-oriented environments, value taking ownership of responsibilities, and see every opportunity as a chance to learn, contribute, and grow.",
      ],
    },
  },
  { name: "Rithvik Karthikeyan", role: "Production" },
  {
    name: "Koushik Talla",
    role: "Design/Videography",
    profile: {
      photo: koushikTalla,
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
