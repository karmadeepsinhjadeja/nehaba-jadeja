// Everything you are likely to edit lives in this file.
// Names, numbers and projects below are placeholders: replace them with your own.

export const site = {
  name: "Nehaba Jadeja",
  initials: "NJ",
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
  { label: "About", href: "#about", note: "who's behind this" },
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

export type Project = {
  slug: string; // the page address: /work/<slug>
  title: string;
  kind: string;
  year: string;
  blurb: string;
  tags: string[];
  cover: CoverKey;
  // Case-study page content
  client: string;
  role: string;
  timeline: string;
  tools: string[];
  brief: string;
  problem: string;
  process: { title: string; body: string }[];
  palette: { name: string; hex: string }[];
  typeface: { name: string; note: string };
  results: { value: string; label: string }[];
  note: string; // the handwritten aside on the page
};

export const projects: Project[] = [
  {
    slug: "tide",
    title: "Tide",
    kind: "Mobile banking app",
    year: "2026",
    blurb: "A banking app for first-time earners. Onboarding went from eleven screens to four.",
    tags: ["UX research", "UI design", "Prototype"],
    cover: "tide",
    client: "Tide Financial",
    role: "Lead product designer",
    timeline: "14 weeks",
    tools: ["Figma", "FigJam", "Maze"],
    brief:
      "Tide wanted a bank account that someone with their first salary could open on the bus ride home, without calling a parent for help.",
    problem:
      "The old sign-up asked for everything up front: eleven screens, three documents and a selfie. Six in ten people gave up before the end, most of them on the same two screens.",
    process: [
      { title: "Listen", body: "Twelve interviews with people in their first job. Nobody was confused by banking. They were confused by our words for it." },
      { title: "Map", body: "I laid out every step of the old flow on one board and marked where people left. Two screens did most of the damage." },
      { title: "Prototype", body: "Three versions of a shorter flow, tested with fifteen people each. The one that asked for documents last won clearly." },
      { title: "Design", body: "A small component library, large type for money, and one yellow that only ever means 'this is yours'." },
      { title: "Hand over", body: "Tokens, specs and a recorded walkthrough for the developers, then two rounds of QA on real devices." },
    ],
    palette: [
      { name: "Deep water", hex: "#2a45ff" },
      { name: "Payday", hex: "#dfff4f" },
      { name: "Ink", hex: "#101319" },
      { name: "Paper", hex: "#eceee8" },
    ],
    typeface: { name: "Bricolage Grotesque", note: "Big, friendly numerals for balances" },
    results: [
      { value: "4", label: "screens to open an account, down from 11" },
      { value: "72%", label: "of people now finish sign-up" },
      { value: "4.7", label: "average app store rating after launch" },
    ],
    note: "money should feel calm.",
  },
  {
    slug: "kiln",
    title: "Kiln",
    kind: "Coffee roaster identity",
    year: "2026",
    blurb: "Logo, packaging and menu boards for a small-batch roaster that fires its beans in clay.",
    tags: ["Brand identity", "Packaging", "Print"],
    cover: "kiln",
    client: "Kiln Coffee Roasters",
    role: "Brand and packaging designer",
    timeline: "8 weeks",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    brief:
      "Kiln roasts in clay drums, the slow way. They needed a brand that looked as considered as the coffee tastes, on a budget that allowed one print colour per bag.",
    problem:
      "On the shelf the old bags vanished between louder brands, and every roast looked the same. Regulars were picking up the wrong one.",
    process: [
      { title: "Visit", body: "A morning at the roastery with a sketchbook. The bean-shaped vent on the clay drum became the logo." },
      { title: "Sketch", body: "Forty marks on paper, four on screen, one on the wall. The founders chose it in under a minute." },
      { title: "Build the kit", body: "A condensed wordmark, a deep green, a warm paper stock and one bright colour per roast." },
      { title: "Package", body: "Kraft bags with a single-colour print and a sticker for the roast, so new blends cost almost nothing to launch." },
      { title: "Roll out", body: "Menu boards, cups, a stamp for takeaway boxes and a twelve-page guide the cafe staff actually use." },
    ],
    palette: [
      { name: "Roastery green", hex: "#1d3b2c" },
      { name: "Unbleached", hex: "#eadfca" },
      { name: "Dark roast", hex: "#e2572f" },
      { name: "Ink", hex: "#101319" },
    ],
    typeface: { name: "Bricolage Condensed", note: "Tall and tight, like a stack of bags" },
    results: [
      { value: "38%", label: "more bags sold in the first quarter" },
      { value: "6", label: "roasts told apart by colour alone" },
      { value: "1", label: "print colour per bag, as promised" },
    ],
    note: "smells better in person.",
  },
  {
    slug: "orbit",
    title: "Orbit",
    kind: "Analytics dashboard",
    year: "2025",
    blurb: "A design system and dashboard for a logistics team that lived in spreadsheets.",
    tags: ["Design system", "Web app", "Data viz"],
    cover: "orbit",
    client: "Orbit Logistics",
    role: "UI designer, design system owner",
    timeline: "5 months",
    tools: ["Figma", "Storybook", "Notion"],
    brief:
      "Orbit's dispatchers tracked a thousand deliveries a week across nine spreadsheets. They asked for one screen that answers 'what needs me right now?'",
    problem:
      "Every team had built its own sheet, with its own colours and its own meaning of 'late'. Nobody trusted anyone else's numbers.",
    process: [
      { title: "Shadow", body: "Three days sitting next to dispatchers. They check four numbers constantly and ignore the other sixty." },
      { title: "Define", body: "One shared definition for each metric, agreed with every team lead before a single pixel moved." },
      { title: "Systemise", body: "Forty-two components, a dark theme for the control room and colour reserved for things that need action." },
      { title: "Design", body: "A dashboard that opens on the four numbers, with everything else one click down." },
      { title: "Document", body: "Usage notes written next to every component, so the system survives after I leave." },
    ],
    palette: [
      { name: "Control room", hex: "#101319" },
      { name: "Panel", hex: "#1f2530" },
      { name: "Signal blue", hex: "#2a45ff" },
      { name: "Needs you", hex: "#dfff4f" },
    ],
    typeface: { name: "Bricolage Grotesque", note: "Tabular figures, so columns line up" },
    results: [
      { value: "9", label: "spreadsheets replaced by one dashboard" },
      { value: "42", label: "components in the shared library" },
      { value: "38 min", label: "saved per dispatcher, every shift" },
    ],
    note: "four numbers. that's it.",
  },
  {
    slug: "folk-fest",
    title: "Folk Fest",
    kind: "Festival poster series",
    year: "2025",
    blurb: "Twelve posters, one grid, and a lot of pink for a three-day music festival.",
    tags: ["Posters", "Typography", "Social kit"],
    cover: "folk",
    client: "Riverside Folk Festival",
    role: "Graphic designer",
    timeline: "6 weeks",
    tools: ["Illustrator", "After Effects", "Risograph"],
    brief:
      "Three days of folk music by the river, and a committee that wanted the posters to feel hand-made without looking old-fashioned.",
    problem:
      "Twelve acts needed twelve posters that worked alone on a lamp post and together on a wall, printed in three colours.",
    process: [
      { title: "Collect", body: "Old gig flyers, block prints and sweet wrappers pinned to a wall until a palette showed itself." },
      { title: "Set the grid", body: "One layout with fixed places for name, date and shape, so every poster is clearly part of the family." },
      { title: "Draw", body: "A simple shape for each act: a sun, a wave, a star. Cut from paper first, then traced." },
      { title: "Print", body: "Three-colour risograph on recycled stock. The slight misalignment is the point." },
      { title: "Adapt", body: "The same grid resized for stories, tickets, wristbands and a nine-metre stage banner." },
    ],
    palette: [
      { name: "Highlighter", hex: "#dfff4f" },
      { name: "Bubblegum", hex: "#ff5fa2" },
      { name: "River blue", hex: "#2a45ff" },
      { name: "Ink", hex: "#101319" },
    ],
    typeface: { name: "Bricolage Condensed", note: "Readable from across the street" },
    results: [
      { value: "12", label: "posters from a single grid" },
      { value: "3", label: "ink colours across the whole festival" },
      { value: "2 days", label: "for tickets to sell out" },
    ],
    note: "best viewed on a lamp post.",
  },
];

export const about = {
  heading: "Half pixel-pusher, half poster-maker.",
  paragraphs: [
    "I'm Nehaba, a designer who never managed to choose between screens and print, so I do both.",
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
