// The Jethur pitch. Everything here comes from jethur.com as the public sees it,
// or is Ali's own proposal. Nothing from private Jethur files belongs in this file.

export const buyers = [
  {
    who: "Head of internal audit",
    ask: "This finding is still open. Who owns it?",
    askAr: "هذه الملاحظة ما زالت مفتوحة. من المسؤول عنها؟",
    say: "Every finding has an owner and a date. Follow-ups go out by themselves.",
    make: "A 40-second product video: one finding, from open to closed.",
    area: "Audit management",
  },
  {
    who: "Compliance officer",
    ask: "The review is on Sunday. Where is the evidence?",
    askAr: "المراجعة يوم الأحد. أين الأدلة؟",
    say: "The control, the proof and the person are in the same place.",
    make: "A plain-language guide to one framework at a time, starting with SAMA and NCA.",
    area: "Governance, risk and compliance",
  },
  {
    who: "Chief risk officer",
    ask: "What changed since last month?",
    askAr: "ما الذي تغيّر منذ الشهر الماضي؟",
    say: "One view of risk that the board can read in a minute.",
    make: "A carousel: the same risk report, before and after.",
    area: "Enterprise risk management",
  },
  {
    who: "Head of cybersecurity",
    ask: "Can we prove this control works?",
    askAr: "هل يمكننا إثبات أن هذا الضابط فعّال؟",
    say: "Controls are monitored, so proof exists before anyone asks for it.",
    make: "A short live demo, led by one of Jethur’s own experts.",
    area: "Automated control monitoring",
  },
  {
    who: "Continuity manager",
    ask: "The system is down. Who does what?",
    askAr: "توقّف النظام. من يفعل ماذا؟",
    say: "The plan is already open, and everyone knows their first step.",
    make: "An interactive scenario: ten minutes into an outage.",
    area: "Business continuity",
  },
];

export const moves = [
  { h: "Lead with the question", p: "“Complete GRC control” is true, but nobody wakes up needing it. They wake up with one open finding. Start there, and let the platform be the answer." },
  { h: "Show it, don’t describe it", p: "Replace adjectives with the product. One task, one screen, under a minute. If the software is easy, the video will say so." },
  { h: "Write in Arabic first", p: "Jethur already promises tailored Arabic. The marketing should prove it: Arabic written as Arabic, then English, never the other way round." },
];

export const week = [
  { day: "Sunday", what: "The question", p: "One real problem, in one sentence. Arabic first. The comments tell us which problem hurts most." },
  { day: "Tuesday", what: "The proof", p: "A short product video that solves Sunday’s question. It ends on “Schedule demo”." },
  { day: "Thursday", what: "The lesson", p: "One rule or standard explained without jargon, useful even to someone who never buys." },
];

export const days = [
  { t: "Days 1 to 30", h: "Listen", p: "Sit in on demos and support calls. Write down the exact words customers use. Check which pages lead to demo requests, and record today’s numbers." },
  { t: "Days 31 to 60", h: "Make", p: "Choose two buyers, not five. Publish the weekly rhythm for them, build one landing page each, and give sales the same material." },
  { t: "Days 61 to 90", h: "Prove", p: "Compare the two. Keep what brings good conversations, stop what doesn’t, and write a guide so the team can run it without me." },
];

export const measures = ["Demo requests, by question", "Demos with the right job title", "Saves and shares from the target sector", "Material that sales really uses"];

export const proofs = [
  { slug: "hungry", need: "Product videos", has: "I turned a delivery box into a 16-second ad." },
  { slug: "one-sentence-each", need: "A weekly rhythm", has: "15 posts, 8 stories and a 30-day calendar from one idea." },
  { slug: "night-white-amber", need: "One clear voice", has: "A brand guide that says what we can’t promise." },
  { slug: "poster-machine", need: "A team that can run it", has: "A tool that makes on-brand posters without a designer." },
];
