// Everything you are likely to edit lives in this file.
// Names, numbers and projects below are placeholders: replace them with your own.

export const site = {
  name: "Karmadeepsinh Jadeja",
  initials: "KJ",
  role: "UI/UX & graphic designer",
  location: "India",
  availability: "Open for freelance work in 2027",
  email: "hello@example.com", // TODO: your contact email
  portrait: null as string | null, // e.g. "/me.jpg" (put the file in /public)
  socials: [
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ],
};

export const nav = [
  { label: "Work", href: "#work", note: "the good stuff" },
  { label: "About", href: "#about", note: "who's this guy" },
  { label: "Services", href: "#services", note: "what you can hire me for" },
  { label: "Questions", href: "#questions", note: "before you ask" },
  { label: "Contact", href: "#contact", note: "say hello" },
];

export const disciplines = [
  "UI design",
  "UX research",
  "Brand identity",
  "Design systems",
  "Posters",
  "Packaging",
  "Prototyping",
  "Social graphics",
];

export const manifesto =
  "I design apps and websites that are easy to use, and the logos, posters and packaging that make people notice them in the first place. Screens and print, one pair of hands.";

export type CoverKey = "tide" | "kiln" | "orbit" | "folk";

export const projects: {
  title: string;
  kind: string;
  year: string;
  blurb: string;
  tags: string[];
  cover: CoverKey;
  href?: string; // link to a case study, Behance project, etc.
}[] = [
  {
    title: "Tide",
    kind: "Mobile banking app",
    year: "2026",
    blurb: "A banking app for first-time earners. Onboarding went from eleven screens to four.",
    tags: ["UX research", "UI design", "Prototype"],
    cover: "tide",
  },
  {
    title: "Kiln",
    kind: "Coffee roaster identity",
    year: "2026",
    blurb: "Logo, packaging and menu boards for a small-batch roaster that fires its beans in clay.",
    tags: ["Brand identity", "Packaging", "Print"],
    cover: "kiln",
  },
  {
    title: "Orbit",
    kind: "Analytics dashboard",
    year: "2025",
    blurb: "A design system and dashboard for a logistics team that lived in spreadsheets.",
    tags: ["Design system", "Web app", "Data viz"],
    cover: "orbit",
  },
  {
    title: "Folk Fest",
    kind: "Festival poster series",
    year: "2025",
    blurb: "Twelve posters, one grid, and a lot of pink for a three-day music festival.",
    tags: ["Posters", "Typography", "Social kit"],
    cover: "folk",
  },
];

export const about = {
  heading: "Half pixel-pusher, half poster-maker.",
  paragraphs: [
    "I'm Karmadeepsinh, a designer who never managed to choose between screens and print, so I do both.",
    "On the product side I research, wireframe, prototype and build design systems in Figma. On the graphic side I draw logos, set type and get ink on my hands. Each side makes the other better: my interfaces have a point of view, and my posters are easy to read.",
    "When I'm not designing I'm collecting packaging I like, redrawing bad signboards in my head, and losing arguments about fonts.",
  ],
  stats: [
    { value: 4, suffix: "+", label: "years designing" },
    { value: 40, suffix: "+", label: "projects shipped" },
    { value: 25, suffix: "+", label: "clients who came back" },
  ],
};

export const services = [
  {
    title: "UX & product design",
    body: "The thinking before the pretty part. I talk to users, map the flows and test a prototype before anyone argues about colours.",
    items: ["User research", "User flows", "Wireframes", "Prototypes", "Usability testing"],
  },
  {
    title: "UI & design systems",
    body: "Clean, consistent interfaces with components and tokens your developers will actually thank you for.",
    items: ["Mobile apps", "Websites", "Dashboards", "Component libraries", "Dev handoff"],
  },
  {
    title: "Brand identity",
    body: "A logo is the start. I build the whole kit (type, colour, voice and rules) so the brand looks like itself everywhere.",
    items: ["Logo design", "Visual identity", "Brand guidelines", "Naming support"],
  },
  {
    title: "Graphic & print design",
    body: "Posters, packaging, social posts and anything else that needs to stop a thumb or a passer-by.",
    items: ["Posters", "Packaging", "Social media kits", "Pitch decks", "Illustration"],
  },
];

export const questions = [
  { q: "What do you actually do?", a: "apps and websites, plus the logos and graphics that go around them." },
  { q: "Which tools do you use?", a: "Figma all day. Illustrator, Photoshop and After Effects when things get graphic." },
  { q: "How soon can you start?", a: "usually within a week or two. ask me, I might surprise you." },
  { q: "Do you work with developers?", a: "happily. tidy files, tokens and specs, and I stick around for QA." },
  { q: "Freelance or full-time?", a: "open to both, if the work is good." },
  { q: "What don't you do?", a: "design by a committee of twelve. three is plenty." },
];
