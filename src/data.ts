// Every fact on the creative site lives here.
// Sources: the Delivery Hassan brand files (marketing/instagram), the Cuisine
// Externe site, THE OTHER SIDE season script, and Ali's marketing CV.
// Rule: no result, employer or number goes in unless it can be proved.

export const IMG = `${import.meta.env.BASE_URL}img/`;
export const MEDIA = `${import.meta.env.BASE_URL}media/`;

export const contact = {
  email: "ali.balti19999@gmail.com",
  linkedin: "https://www.linkedin.com/in/ali-balti-979875339",
  cv: `${import.meta.env.BASE_URL}cv/Ali_Balti_CV_Marketing.pdf`,
  cvImage: `${IMG}cv.webp`,
};

export type Kind = "Client work" | "Independent project";

export type Shot = { src: string; alt: string; note?: string; w: number; h: number };

/** A strategy note, pinned at x/y (percent) on the artwork. */
export type Note = { x: number; y: number; text: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  kind: Kind;
  client: string;
  line: string;
  cover: Shot;
  notes: Note[];
  objective: string;
  audience: string;
  insight: string;
  direction: string;
  execution: string;
  deliverables: string[];
  results: string;
  shots: Shot[];
  link?: { label: string; href: string };
  extra?: "ad" | "grid" | "guide" | "machine" | "side";
};

const post = (n: string, alt: string, note?: string): Shot => ({
  src: `${IMG}post-${n}.webp`, alt, note, w: 900, h: 1125,
});
const offer = (n: string, alt: string, note?: string): Shot => ({
  src: `${IMG}offer-${n}.webp`, alt, note, w: 900, h: 1125,
});

export const categories = [
  "Advertising & campaign concepts",
  "Social media & content creation",
  "Branding & art direction",
  "Creative storytelling",
  "Experimental projects",
] as const;

const NO_NUMBERS = "No verified numbers yet, so none are shown here.";

export const projects: Project[] = [
  {
    slug: "hungry",
    title: "Hungry? On our way.",
    category: categories[0],
    kind: "Client work",
    client: "Delivery Hassan",
    line: "A 16-second ad where the hero is a delivery box.",
    cover: { src: `${IMG}ad-poster.webp`, alt: "A crispy chicken burger rising out of a black delivery box on amber", w: 576, h: 1024 },
    notes: [
      { x: 8, y: 14, text: "Name the dish. Name the place. Nothing else to read." },
      { x: 30, y: 46, text: "Food stops the thumb." },
      { x: 12, y: 74, text: "The box never leaves the frame, so the brand doesn’t either." },
    ],
    objective: "Make a new delivery service recognisable before its app reaches Google Play.",
    audience: "People in Bizerte who decide what to eat with a phone in their hand.",
    insight: "Nobody opens Instagram to read about logistics. Hunger looks before it reads.",
    direction: "Amber, then off-white, then amber. One black box, always centre frame. A diagonal cut that feels like a sharp turn on a scooter.",
    execution: "It opens on “Faim ? On arrive.” Five dishes jump out of the same box, each with its name and its restaurant. The last thing out of the box is the app.",
    deliverables: ["Vertical video, 9:16", "16 seconds, with sound", "French on-screen copy"],
    results: NO_NUMBERS,
    shots: [],
    extra: "ad",
  },
  {
    slug: "one-sentence-each",
    title: "Fifteen posts, one sentence each.",
    category: categories[1],
    kind: "Client work",
    client: "Delivery Hassan",
    line: "The feed that explains four services without a manual.",
    cover: post("09", "Black poster with giant white and amber letters: Payez à la porte. Pay at the door."),
    notes: [
      { x: 8, y: 10, text: "The doubt: “I don’t have a bank card.”" },
      { x: 8, y: 48, text: "So the answer gets the biggest letters in the whole feed." },
      { x: 8, y: 80, text: "Three proofs. All three are in the app." },
    ],
    objective: "Let a first-time visitor understand what, where, how and when in three seconds.",
    audience: "Instagram users in Bizerte who have never heard of the app.",
    insight: "People rarely say no. They say “yes, but”. So the most practical doubts each get a post of their own.",
    direction: "Three kinds of post take turns: black type, real food, white space. The profile reads as three clean stripes.",
    execution: "A plain statement, then a payoff. One idea per post, and one action at the end of each caption, never three.",
    deliverables: ["15 feed posts", "8 stories and 6 highlight covers", "Captions in French and Tunisian Derja", "15 Reel concepts", "A 30-day calendar"],
    results: NO_NUMBERS,
    shots: [
      post("02", "Vos restos préférés, chez vous", "Your favourite restaurants, at home."),
      post("03", "Restos. Courses. Colis. Factures.", "Restaurants. Groceries. Parcels. Bills."),
      post("04", "Le marché, sans le trajet", "The market, without the trip."),
      post("05", "Ce soir, on ne cuisine pas", "Tonight, we’re not cooking."),
      post("06", "Plus de file au guichet", "No more queue at the counter."),
      post("07", "Tout se voit en direct", "See everything live."),
      post("08", "Un colis à envoyer en ville ?", "A parcel to send across town?"),
      post("09", "Payez à la porte", "Pay at the door."),
      post("10", "Sans oignon. Sauce en plus. Comme vous l’aimez.", "No onion. Extra sauce. The way you like it."),
      post("11", "Pain. Fruits. Lait. La liste, livrée.", "Bread. Fruit. Milk. The list, delivered."),
      post("12", "D’une adresse à l’autre, dans Bizerte", "From one address to another, in Bizerte."),
      post("13", "Une semaine sans courir", "A week without running around."),
    ],
    extra: "grid",
  },
  {
    slug: "the-price-is-the-picture",
    title: "The price is the picture.",
    category: categories[0],
    kind: "Client work",
    client: "Delivery Hassan, with restaurants in Bizerte",
    line: "Offer posters where the number does the selling.",
    cover: offer("baguettes", "Offer poster: three stuffed baguettes for 25 dinars at La Mama"),
    notes: [
      { x: 8, y: 12, text: "The offer, in three words." },
      { x: 24, y: 40, text: "The number is the headline." },
      { x: 8, y: 72, text: "The restaurant’s own product, close enough to smell." },
    ],
    objective: "Give people a reason to order today, and give small restaurants a poster that looks like a big brand’s.",
    audience: "Hungry locals comparing options, and the restaurant owners whose name is on the poster.",
    insight: "In a local offer the price isn’t the small print. It’s the message.",
    direction: "The dark ground of the brand, one dish lit like a portrait, and the price as a giant numeral, a sticker or the receipt itself.",
    execution: "Every poster exists as a post and as a story. An offer only goes out if it can really be ordered in the app at that price.",
    deliverables: ["Offer posters for three partner restaurants", "Post and story formats", "A reusable poster template"],
    results: NO_NUMBERS,
    shots: [
      offer("baguettes", "3 baguettes farcies, 25 DT", "Three stuffed baguettes. The number is the poster."),
      offer("receipt", "Tout ça, pour 20 DT", "All of this for 20 dinars. No photo, just the bill."),
      offer("chawarma", "2 sandwichs chawarma, 20 DT", "Two chawarma sandwiches, held up to the camera."),
      offer("tacos", "2 tacos XL + 1 pizza mini, 20 DT", "Two XL tacos and a mini pizza. The price is a sticker."),
    ],
  },
  {
    slug: "night-white-amber",
    title: "Night, white, amber.",
    category: categories[2],
    kind: "Client work",
    client: "Delivery Hassan",
    line: "A brand guide built mostly out of things we don’t say.",
    cover: post("12", "Two map pins joined by a dotted amber line on black"),
    notes: [
      { x: 44, y: 18, text: "Two pins and a line. You understand it in any language." },
      { x: 10, y: 62, text: "Amber marks one thing per post: here, arrival." },
      { x: 10, y: 84, text: "The city is named. The brand is a neighbour." },
    ],
    objective: "Make the app, the website and the feed feel like one company.",
    audience: "Anyone who has to make the next post, including me in six months.",
    insight: "A delivery brand earns trust by promising less. One late order cancels every “super fast”.",
    direction: "Night #0F1013, white #FFFFFF and one amber #FFB020 that appears once per post, on the thing that matters.",
    execution: "Colours, type, layout, imagery and tone of voice, plus a list of claims that are banned because the app can’t guarantee them.",
    deliverables: ["Brand guide", "Tone of voice in French and Derja", "Feed, story and highlight system", "Google Play store visuals"],
    results: NO_NUMBERS,
    shots: [post("05", "Ce soir, on ne cuisine pas", "The photo type"), post("03", "Restos. Courses. Colis. Factures.", "The black type"), post("13", "Une semaine sans courir", "The white type")],
    extra: "guide",
  },
  {
    slug: "cuisine-externe",
    title: "A website that behaves like a kitchen.",
    category: categories[2],
    kind: "Client work",
    client: "Ghassen Barkaoui, Cuisine Externe",
    line: "A studio called “external kitchen” gets a site that cooks.",
    cover: { src: `${IMG}cuisine-home.webp`, alt: "Cuisine Externe home page: We cook visual dishes, beside a fried egg on cobalt blue", w: 1374, h: 866 },
    notes: [
      { x: 5, y: 30, text: "The studio’s name is the idea. I only had to take it literally." },
      { x: 62, y: 46, text: "One egg instead of a showreel wall." },
      { x: 80, y: 6, text: "The contact form is an order." },
    ],
    objective: "Show a photographer and filmmaker’s work, and make his studio impossible to confuse with a production company.",
    audience: "Brands, agencies and collaborators looking for someone with a point of view.",
    insight: "Every creative studio says it’s different. This one had already said it, in its name.",
    direction: "Cobalt, egg-yolk yellow and white. Heavy condensed letters. An egg.",
    execution: "Services are a menu with starters and desserts. The process is a recipe. Clients fill in an order ticket for the kitchen. I designed it and built it.",
    deliverables: ["Website concept and art direction", "Design and build", "Site copy", "Photo and film galleries"],
    results: "Live, on a temporary address while the studio’s own domain is set up.",
    shots: [
      { src: `${IMG}cuisine-carte.webp`, alt: "La Carte: services listed as a restaurant menu, above an order ticket", note: "Services are a menu. Contact is an order ticket.", w: 1374, h: 868 },
      { src: `${IMG}cuisine-kitchen.webp`, alt: "The kitchen: four steps, idea, direction, shoot, serve", note: "The process ends with “Serve”.", w: 1374, h: 868 },
    ],
    link: { label: "Visit Cuisine Externe", href: "https://cuisine-externe-theta.vercel.app" },
  },
  {
    slug: "the-other-side",
    title: "THE OTHER SIDE",
    category: categories[3],
    kind: "Independent project",
    client: "My own series",
    line: "She types a message and deletes it. Something answers.",
    cover: { src: `${IMG}side-bed.webp`, alt: "A woman lying awake in the dark, her face lit by her phone", w: 558, h: 992 },
    notes: [
      { x: 8, y: 12, text: "Vertical, because the story happens on a phone and so do you." },
      { x: 8, y: 52, text: "The only light in the room is the message." },
      { x: 8, y: 80, text: "Hook: everyone has deleted one of these." },
    ],
    objective: "Find out whether an original story can earn an audience on its own.",
    audience: "People who watch short vertical video and would rather have a mystery than an explanation.",
    insight: "Everybody has typed something at night, looked at it, and deleted it.",
    direction: "Blue darkness, one light source, long silences. Amber is saved for the thing you should be worried about.",
    execution: "Episode 1 runs 78 seconds: a burst of news about AI, then one woman, one phone and one word that shouldn’t be there. A full season of eight episodes is written.",
    deliverables: ["Eight-episode season script", "Episode 1, finished", "Shot-by-shot storyboard", "Sound design"],
    results: "Independent project. No audience numbers to show yet.",
    shots: [],
    extra: "side",
  },
  {
    slug: "poster-machine",
    title: "The poster machine.",
    category: categories[4],
    kind: "Client work",
    client: "Delivery Hassan",
    line: "What if the restaurant could make the next poster without me?",
    cover: { src: `${IMG}studio-tool.webp`, alt: "The offer poster tool: a form on the left, a finished poster on the right", w: 1440, h: 900 },
    notes: [
      { x: 6, y: 14, text: "Only the questions that change the poster." },
      { x: 47, y: 16, text: "Good taste is locked in. Nobody can pick a bad font." },
      { x: 52, y: 84, text: "Post and story, from one form." },
    ],
    objective: "Keep every new offer on-brand without redesigning it each time.",
    audience: "The person running the shop, on a phone, between two orders.",
    insight: "Small businesses don’t lack offers. They lack the time to make each one look good.",
    direction: "Three styles: night, white and ticket. The type, spacing and colour are decided. The offer is yours.",
    execution: "One file that works offline. Fill in the form, download the post or the story. Try the small version below.",
    deliverables: ["Poster generator", "Three poster styles", "Post and story export"],
    results: "A working tool. Usage hasn’t been measured.",
    shots: [
      { src: `${IMG}studio-a.webp`, alt: "Sample poster in the night style, minus ten percent", note: "Night", w: 720, h: 900 },
      { src: `${IMG}studio-b.webp`, alt: "Sample poster in the white style, minus five dinars", note: "White", w: 720, h: 900 },
      { src: `${IMG}studio-c.webp`, alt: "Sample poster in the ticket style, fifteen dinars", note: "Ticket", w: 720, h: 900 },
    ],
    extra: "machine",
  },
];

export const rules = [
  { rule: "One idea per post.", why: "If it needs a second sentence, it needs a second post.", shot: post("05", "Ce soir, on ne cuisine pas") },
  { rule: "If I can’t prove it, I don’t write it.", why: "The Delivery Hassan guide bans delivery times, “everywhere” and “24/7”. The app can’t promise them, so the brand doesn’t.", shot: post("09", "Payez à la porte") },
  { rule: "Ask for one thing.", why: "Every caption ends with one action, never three.", shot: post("04", "Le marché, sans le trajet") },
  { rule: "Change one thing at a time.", why: "The hour, the hook or the format. Otherwise you learn nothing from the numbers.", shot: post("12", "D’une adresse à l’autre") },
];

export type CaseStep = { label: string; head: string; body: string; shot?: Shot; list?: string[] };
export type Case = { id: string; name: string; kind: Kind; kindNote: string; title: string; steps: CaseStep[] };

const bed = projects[5].cover;
const face: Shot = { src: `${IMG}side-face.webp`, alt: "A woman staring at her phone in the early morning", w: 558, h: 992 };
const door: Shot = { src: `${IMG}side-door.webp`, alt: "A woman facing a closed bedroom door in the dark", w: 556, h: 992 };
const phone: Shot = { src: `${IMG}side-phone.webp`, alt: "A hand holding a dark phone", w: 556, h: 992 };

export const cases: Case[] = [
  {
    id: "delivery-hassan",
    name: "Delivery Hassan",
    kind: "Client work",
    kindNote: "Freelance, for a delivery service in Bizerte, since August 2026.",
    title: "Explain it before it exists.",
    steps: [
      { label: "The brief", head: "Introduce an app nobody can download yet.", body: "Restaurant meals, groceries, parcels and bill payments, delivered in Bizerte. The Instagram had to start while the app was still on its way to Google Play.", shot: post("03", "Restos. Courses. Colis. Factures.") },
      { label: "Business objective", head: "Be known in one city by launch day.", body: "Not millions of followers. Most of Bizerte’s Instagram users knowing the app exists, then profile visits turning into installs.", shot: post("14", "Bizerte, à table") },
      { label: "Target audience", head: "People who still order by phone call.", body: "Instagram users in Bizerte. The ones who call the restaurant, queue at the counter to pay a bill, or carry the shopping home.", shot: post("06", "Plus de file au guichet") },
      { label: "Audience insight", head: "“Yes, but.”", body: "Yes, but I don’t have a card. Yes, but when will it arrive? This is my working assumption, not survey data, so the calendar includes polls and questions to test it.", shot: post("09", "Payez à la porte") },
      { label: "Creative strategy", head: "Answer one doubt at a time.", body: "Name the city, show the real app, and never claim something the service can’t do.", shot: post("07", "Tout se voit en direct") },
      { label: "The big idea", head: "All of Bizerte, at your door.", body: "“Tout Bizerte, livré à votre porte.” The city is the product. The delivery is only how it gets to you.", shot: post("12", "D’une adresse à l’autre, dans Bizerte") },
      { label: "Creative execution", head: "Three kinds of post, taking turns.", body: "Black type, real food, white space. Fifteen posts, eight stories, six highlight covers, the offer posters and a 16-second ad, all from one guide.", shot: post("02", "Vos restos préférés, chez vous") },
      { label: "Distribution", head: "Thirty days, one piece a day.", body: "Fifteen posts carry the message, ten Reels reach new people and five interactive stories start conversations. Partner restaurants are asked to share the launch post.", list: ["15 posts", "10 Reels", "5 interactive stories"] },
      { label: "KPIs and measurement", head: "Five numbers, checked monthly.", body: "One change at a time, compared over two weeks.", list: ["Link taps per profile visit", "Reach of Reels against posts", "Saves and shares", "Poll votes and story replies", "Followers who really live in Bizerte"] },
      { label: "Results and learnings", head: "No numbers here yet.", body: "I don’t have verified results, so I’m not going to decorate this step. The first comparison I’ll run: practical posts against food posts, by saves and shares.", shot: post("13", "Une semaine sans courir") },
    ],
  },
  {
    id: "the-other-side",
    name: "THE OTHER SIDE",
    kind: "Independent project",
    kindNote: "Self-initiated. No client, no brand, no media budget.",
    title: "A story that ends in the comments.",
    steps: [
      { label: "The brief", head: "Make strangers finish it, then argue about it.", body: "I set this one myself: an original science-fiction series, made for a phone screen.", shot: bed },
      { label: "Objective", head: "Earn an audience without a brand behind it.", body: "It’s a test. Can an original story, made by one person with AI tools, get people to come back for a second episode?", shot: phone },
      { label: "Target audience", head: "People who’d rather have the mystery.", body: "Viewers of short vertical video who like working things out, and who feel uneasy about AI without being able to say exactly why.", shot: face },
      { label: "Audience insight", head: "Everyone has deleted a message at night.", body: "It’s tiny, it’s private and nobody ever talks about it. That makes it a good place to be frightened.", shot: bed },
      { label: "Creative strategy", head: "Start with the fear everyone shares.", body: "Open on fourteen seconds of news about AI, faster and faster. Then cut to one quiet bedroom, and make it personal.", shot: face },
      { label: "The big idea", head: "What if something answered the message you never sent?", body: "One question is enough to carry eight episodes.", shot: phone },
      { label: "Creative execution", head: "78 seconds, and very few words.", body: "Clues are placed early and paid off late. Sound does half of the work: the breath, the buzz, the knock.", shot: door },
      { label: "Distribution", head: "The pinned comment is part of the script.", body: "Vertical video, one episode at a time. Every episode ends on a question, pinned in the comments. Episode 1 asks: “Who knocked?”", list: ["9:16 video", "60 to 90 seconds", "One pinned question per episode"] },
      { label: "KPIs and measurement", head: "Theories matter more than likes.", body: "If people write their own explanation, the story works.", list: ["Viewers still there at the final knock", "Comments that answer the question", "Viewers who return for Episode 2"] },
      { label: "Results and learnings", head: "The first lesson was the budget.", body: "There are no audience numbers yet. But Episode 1 taught me that realistic shots of the same character cost more than a solo project can carry, so the look is moving to drawn animation.", shot: door },
    ],
  },
];

export type Level = "In client work" | "In my own work" | "Developing";
export const capabilities: { name: string; level: Level; proof: string; shot: string }[] = [
  { name: "Creative strategy", level: "In client work", proof: "One doubt, one post. The plan behind the Delivery Hassan feed.", shot: "post-09" },
  { name: "Campaign ideation", level: "In client work", proof: "A 16-second ad where every dish jumps out of the same box.", shot: "ad-poster" },
  { name: "Brand storytelling", level: "In client work", proof: "A studio called “external kitchen”, told as a kitchen.", shot: "cuisine-home" },
  { name: "Copywriting", level: "In client work", proof: "Headlines and captions in French and Tunisian Derja. The site you’re reading, in English.", shot: "post-05" },
  { name: "Social media strategy", level: "In client work", proof: "A feed plan, a 30-day calendar and an organic launch plan.", shot: "post-03" },
  { name: "Content creation", level: "In client work", proof: "15 posts, 8 stories, 6 highlight covers, one video ad.", shot: "post-02" },
  { name: "Art direction", level: "In client work", proof: "Night, white, amber. And the discipline to use amber once.", shot: "post-12" },
  { name: "Visual communication", level: "In client work", proof: "Four services, understood without a manual.", shot: "post-04" },
  { name: "Creative problem-solving", level: "In client work", proof: "Too many offers to design by hand, so I built a poster machine.", shot: "studio-tool" },
  { name: "Digital marketing", level: "Developing", proof: "Organic planning so far: profile, content, launch week. I have no paid campaign to show yet.", shot: "post-07" },
  { name: "Audience research", level: "Developing", proof: "Polls and questions built into the calendar. I have no formal study to show yet.", shot: "post-06" },
  { name: "Marketing analytics", level: "Developing", proof: "I choose what to measure before I publish. I have no verified results to show yet.", shot: "post-13" },
];

export const processSteps = [
  { name: "Discover", text: "Start with a doubt, not a design. “What if I don’t have a bank card?”" },
  { name: "Research", text: "Check what is true. In the app you pay in cash, you see the total before you order, and you can follow the courier." },
  { name: "Strategize", text: "Choose one message and give up the others. This post is about trust, so speed and choice have to wait." },
  { name: "Create", text: "Say it the way a neighbour would. Four words, as big as the page allows, with amber on the one that matters." },
  { name: "Execute", text: "Add the proof and the signature. It goes out on day 17, once people already know what the app does." },
  { name: "Analyze", text: "Decide what would count as working before it goes live: the comments it asks for, and the saves." },
];

export type Cue = "news" | "keys" | "heart" | "tone" | "rope" | "buzz" | "breath" | "knock" | "last";
export const storyboard: { t: string; see: string; hear: string; cue: Cue; img?: Shot; draw?: "news" | "line" | "strand" | "stars"; screen?: string }[] = [
  { t: "0:00", see: "News about AI, faster and faster. Then a warning.", hear: "Notifications over a low drone", cue: "news", draw: "news" },
  { t: "0:14", see: "3:07 in the morning. She types.", hear: "Keys, a clock", cue: "keys", img: phone, screen: "Are you there?" },
  { t: "0:23", see: "Her thumb waits over send. She deletes it, letter by letter.", hear: "Her heartbeat", cue: "heart", img: bed },
  { t: "0:30", see: "Somewhere else, a line of light touches still water.", hear: "One long note", cue: "tone", draw: "line" },
  { t: "0:43", see: "The line starts to rise. One thread in it is amber.", hear: "Rope under tension", cue: "rope", draw: "strand" },
  { t: "0:58", see: "Morning. 3:07 again. The phone lights up.", hear: "Two buzzes", cue: "buzz", img: phone, screen: "Still." },
  { t: "1:03", see: "Her face. The screen goes dark.", hear: "Her breath", cue: "breath", img: face },
  { t: "1:08", see: "The door shakes.", hear: "Three knocks", cue: "knock", img: door },
  { t: "1:12", see: "Two stars. One of them is dark.", hear: "One more knock", cue: "last", draw: "stars" },
];
