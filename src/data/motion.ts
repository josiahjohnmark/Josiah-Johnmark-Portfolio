/* ==========================================================================
   Motion work. Files live in /public/motion (720p H.264, fast-start) with a
   poster frame in /public/motion/posters. Order here is display order:
   the strongest brand pieces lead.
   ========================================================================== */

export type MotionCategory = "Brand" | "Tech & SaaS" | "Identity & Type";

export type MotionPiece = {
  slug: string;
  title: string;
  /** One-line description shown under the title */
  line: string;
  category: MotionCategory;
  /** Width / height of the source video */
  aspect: "9/16" | "4/5" | "16/9";
  /** Brand concepts are unofficial spec work, labelled as such */
  concept?: boolean;
};

/** The short story behind each film: the brief, the idea, what to notice.
    The brief doubles as the one line under each card. */
export type Story = { brief: string; idea: string; craft: string };


/** Second the poster frame was taken from; inline previews start here so a
    card never opens on a blank intro frame. */
export const posterTime: Record<string, number> = {
  "nike-air": 3.8,
  "porsche-911-gt3": 11.0,
  "omega-speedmaster": 11.0,
  "spotify-motion": 8.2,
  "galaxy-s26-a": 5.2,
  "figma-concept": 11.8,
  "notion-saas": 8.8,
  "linear-one-bug": 10.1,
  "vercel-saas": 13.8,
  "uber-eats": 21.7,
  "teenage-engineering": 6.3,
  "raycast": 13.8,
  "linear-app": 13.8,
  "galaxy-s26-b": 1.0,
  "galaxy-s26-c": 1.0,
  "figma-saas": 11.3,
  "hook-finder": 13.7,
  "sync-kinetic-type": 3.4,
  "liquid-glass-lab": 9.8,
  "updraft-identity": 6.0,
  "jj-mark": 17.9,
  "johnmark-studio-promo": 4.1,
  "selah-app": 1.6,
  "hi-im-josiah": 11.0,
};

export const motionPieces: MotionPiece[] = [
  { slug: "nike-air", title: "Nike Air", line: "Product film", category: "Brand", aspect: "9/16", concept: true },
  { slug: "figma-concept", title: "Figma", line: "Design-system brand film", category: "Tech & SaaS", aspect: "9/16", concept: true },
  { slug: "porsche-911-gt3", title: "Porsche 911 GT3", line: "Automotive spot", category: "Brand", aspect: "9/16", concept: true },
  { slug: "notion-saas", title: "Notion", line: "SaaS product promo", category: "Tech & SaaS", aspect: "9/16", concept: true },
  { slug: "omega-speedmaster", title: "Omega Speedmaster", line: "Luxury product film", category: "Brand", aspect: "9/16", concept: true },
  { slug: "linear-one-bug", title: "Linear — One Bug", line: "Product story, bug to merge", category: "Tech & SaaS", aspect: "4/5", concept: true },
  { slug: "spotify-motion", title: "Spotify", line: "App UI motion", category: "Brand", aspect: "9/16", concept: true },
  { slug: "vercel-saas", title: "Vercel", line: "Developer platform promo", category: "Tech & SaaS", aspect: "9/16", concept: true },
  { slug: "galaxy-s26-a", title: "Galaxy S26 Ultra — Night", line: "Camera feature film", category: "Brand", aspect: "9/16", concept: true },
  { slug: "raycast", title: "Raycast", line: "Productivity app walkthrough", category: "Tech & SaaS", aspect: "9/16", concept: true },
  { slug: "uber-eats", title: "Uber Eats", line: "Narrative app story", category: "Brand", aspect: "9/16", concept: true },
  { slug: "teenage-engineering", title: "Teenage Engineering", line: "Hardware product film", category: "Brand", aspect: "9/16", concept: true },
  { slug: "linear-app", title: "Linear", line: "SaaS feature promo", category: "Tech & SaaS", aspect: "9/16", concept: true },
  { slug: "galaxy-s26-b", title: "Galaxy S26 Ultra — Armor", line: "Industrial design film", category: "Brand", aspect: "9/16", concept: true },
  { slug: "galaxy-s26-c", title: "Galaxy S26 — Privacy", line: "Feature film", category: "Brand", aspect: "9/16", concept: true },
  { slug: "figma-saas", title: "Figma — Canvas to Product", line: "SaaS product promo", category: "Tech & SaaS", aspect: "9/16", concept: true },
  { slug: "hook-finder", title: "Hook Finder", line: "YouTube Studio feature concept", category: "Tech & SaaS", aspect: "16/9", concept: true },
  { slug: "selah-app", title: "Selah", line: "App promo — my own product", category: "Tech & SaaS", aspect: "9/16" },
  { slug: "sync-kinetic-type", title: "SYNC", line: "Kinetic typography", category: "Identity & Type", aspect: "9/16" },
  { slug: "liquid-glass-lab", title: "Liquid Glass Lab", line: "Material & type study", category: "Identity & Type", aspect: "9/16" },
  { slug: "updraft-identity", title: "Updraft", line: "Brand identity reveal", category: "Identity & Type", aspect: "9/16" },
  { slug: "jj-mark", title: "JJ Mark", line: "Logo construction", category: "Identity & Type", aspect: "9/16" },
  { slug: "johnmark-studio-promo", title: "JOHNMARK Studio", line: "Studio promo", category: "Identity & Type", aspect: "9/16" },
];

export const stories: Record<string, Story> = {
  "nike-air": {
    brief: "Make cushioning feel physical in seconds, with the sound off.",
    idea: "The sole tells the story: drop, compress, rebound, then two words.",
    craft: "Spec figures count in like a data sheet, so the product stays the hero.",
  },
  "figma-concept": {
    brief: "Show real-time collaboration without a word of explanation.",
    idea: "Four named cursors build one checkout flow together, live on the canvas.",
    craft: "Cursors and screen states are timed so the eye always knows where to look.",
  },
  "porsche-911-gt3": {
    brief: "Bring track heritage into a short vertical spot.",
    idea: "Born on the track: darkness, a sweep of light, then the car.",
    craft: "Light reveals the shape slowly; the spec line lands last.",
  },
  "notion-saas": {
    brief: "Make one workspace feel calm, not crowded.",
    idea: "A single roadmap view assembles itself, block by block.",
    craft: "Serif type and soft easing match Notion's quiet tone.",
  },
  "omega-speedmaster": {
    brief: "Give a heritage watch the weight of a space mission.",
    idea: "Built for space: a slow, close orbit around the Speedmaster.",
    craft: "Reflections and pacing carry the luxury; type stays out of the way.",
  },
  "linear-one-bug": {
    brief: "Tell a full engineering story, bug to merge, in under a minute.",
    idea: "Follow one ticket: a checkout crash at 2:14 AM, the fix, review, ship.",
    craft: "Believable code and timestamps make a concept feel like a real day.",
  },
  "spotify-motion": {
    brief: "Promote an Amapiano night in Spotify's bold visual language.",
    idea: "The headline sits on a live waveform that moves with the track.",
    craft: "Warm light and big type keep the beat on screen, even with the sound off.",
  },
  "vercel-saas": {
    brief: "Make “instant global scale” something you can see.",
    idea: "Ship at the speed of thought: one deploy goes live across devices.",
    craft: "A dark interface and crisp cuts make the film feel as fast as the product.",
  },
  "galaxy-s26-a": {
    brief: "Prove a camera claim at night: 47% brighter in the dark.",
    idea: "Open close on the lens, then let the numbers land.",
    craft: "Macro hardware shots with minimal type, so the spec reads as fact.",
  },
  "raycast": {
    brief: "Show how quickly one keystroke gets you an answer.",
    idea: "Type a request and watch the AI answer appear in real time.",
    craft: "The typing rhythm drives the edit, so the speed is felt.",
  },
  "uber-eats": {
    brief: "Turn a food order into a story, not a feature list.",
    idea: "From craving to doorstep: one burger, tracked to delivery.",
    craft: "Warm light and the order-status card move the story forward.",
  },
  "teenage-engineering": {
    brief: "Sell a hardware instrument in its own playful design language.",
    idea: "One instrument, every sound: knobs turn and waveforms answer.",
    craft: "Clean product angles, with the interface and sound shapes in sync.",
  },
  "linear-app": {
    brief: "Show a team's progress as a feeling, not a dashboard.",
    idea: "94% shipped on schedule, and one velocity line climbing.",
    craft: "One chart, one number, nothing else on screen.",
  },
  "galaxy-s26-b": {
    brief: "Make “armor” feel premium, not rugged.",
    idea: "Machined to zero excess: light rakes across brushed metal.",
    craft: "Texture and slow camera moves carry the claim.",
  },
  "galaxy-s26-c": {
    brief: "Explain a privacy feature without showing a settings menu.",
    idea: "One line, “Your screen. For your eyes only.”, and the phone does the rest.",
    craft: "Soft light and calm pacing keep a technical feature human.",
  },
  "figma-saas": {
    brief: "Show the path from design file to shipped product.",
    idea: "From canvas to live product: components become a working app.",
    craft: "Design-system pieces snap into place, one step at a time.",
  },
  "hook-finder": {
    brief: "Imagine a YouTube Studio tool that finds a video's strongest hook.",
    idea: "It scans the timeline and surfaces the moments viewers replay.",
    craft: "A widescreen interface concept, designed for the creator's own screen.",
  },
  "selah-app": {
    brief: "Introduce my own Bible app as calm and personal.",
    idea: "Begin in stillness: the daily verse and devotional, unhurried.",
    craft: "Real app screens, gentle pacing and soft type.",
  },
  "sync-kinetic-type": {
    brief: "Make a single phrase land on every beat.",
    idea: "“Every single” snaps, stretches and resets with the rhythm.",
    craft: "Pure kinetic type, timed frame by frame to the music.",
  },
  "liquid-glass-lab": {
    brief: "Explore how type behaves as a material.",
    idea: "The word “flow” bends and refracts through liquid glass.",
    craft: "A material study: colour, refraction and motion, nothing else.",
  },
  "updraft-identity": {
    brief: "Reveal a new brand mark with a sense of lift.",
    idea: "Construction lines draw the mark, then it rises into place.",
    craft: "Geometry first and colour last, so the logic of the mark shows.",
  },
  "jj-mark": {
    brief: "Show how my JJ mark is built, not just how it looks.",
    idea: "Two strokes draw on, then lock together into one mark.",
    craft: "Shape construction and shadow, timed for a clean finish.",
  },
  "johnmark-studio-promo": {
    brief: "Introduce my studio in a few seconds.",
    idea: "“Hi, we're JOHNMARK Studio”: bold type and one accent dot.",
    craft: "Typographic and minimal, made for social feeds.",
  },
};

export const MOTION_CATEGORIES: ("All" | MotionCategory)[] = [
  "All",
  "Brand",
  "Tech & SaaS",
  "Identity & Type",
];

export const motionSrc = (slug: string) => `/motion/${slug}.mp4`;
export const motionPoster = (slug: string) => `/motion/posters/${slug}.webp`;

/** Poster widths [small, full], for srcset; small copies live in posters/sm/ */
const posterWidths: Record<string, [number, number]> = {"figma-concept": [360, 540], "figma-saas": [360, 540], "galaxy-s26-a": [360, 540], "galaxy-s26-b": [360, 540], "galaxy-s26-c": [360, 540], "hi-im-josiah": [360, 540], "hook-finder": [640, 960], "jj-mark": [360, 540], "johnmark-studio-promo": [360, 540], "linear-app": [360, 540], "linear-one-bug": [360, 540], "liquid-glass-lab": [360, 540], "nike-air": [360, 540], "notion-saas": [360, 540], "omega-speedmaster": [360, 540], "porsche-911-gt3": [360, 540], "raycast": [360, 540], "selah-app": [360, 540], "spotify-motion": [360, 540], "sync-kinetic-type": [360, 540], "teenage-engineering": [360, 540], "uber-eats": [360, 540], "updraft-identity": [360, 540], "vercel-saas": [360, 540]};

export const motionPosterSet = (slug: string) => {
  const w = posterWidths[slug];
  return w ? `/motion/posters/sm/${slug}.webp ${w[0]}w, /motion/posters/${slug}.webp ${w[1]}w` : undefined;
};

/** Personal intro, shown in About rather than the work grid */
export const introPiece: MotionPiece = {
  slug: "hi-im-josiah",
  title: "Hi, I'm Josiah",
  line: "Personal intro film",
  category: "Identity & Type",
  aspect: "9/16",
};
