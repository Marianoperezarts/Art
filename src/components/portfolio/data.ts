import stoneImg from "@/assets/stone-publishing.jpg";
import arImg from "@/assets/ar-glass.jpg";
import greenImg from "@/assets/green.jpg";
import munchImg from "@/assets/munch.jpg";
import googleVoiceImg from "@/assets/google-voice.jpg";
import ekoMusicImg from "@/assets/eko-music.jpg";
import mercuryImg from "@/assets/mercury-ventures.jpg";
import tempoImg from "@/assets/tempo.jpg";
import artemisImg from "@/assets/artemis.jpg";
import motionGraphicsImg from "@/assets/motion-graphics.jpg";

export type Project = {
  id: string;
  index: string;
  title: string;
  caption: string;
  category: string;
  year: string;
  accent: "yellow" | "red";
  img: string;
  imgAlt: string;
  span: string; // tailwind grid span classes
  // Detail page fields
  client: string;
  role: string;
  scope: string[];
  overview: string;
  approach: string;
  deliverables: string[];
};

export const projects: Project[] = [
  {
    id: "stone-publishing",
    index: "01",
    title: "Stone Publishing",
    caption: "An editorial system for an independent publishing house — typography, print, and a quiet digital reading surface.",
    category: "Editorial / Identity",
    year: "2025",
    accent: "yellow",
    img: stoneImg,
    imgAlt: "Stone Publishing — minimalist book layout on textured paper with brutalist typography",
    span: "md:col-span-7 md:row-span-6",
    client: "Stone Publishing House",
    role: "Art Direction, Identity, Type System",
    scope: ["Brand Identity", "Editorial System", "Web Reading Surface", "Print Templates"],
    overview:
      "Stone Publishing needed an identity that could carry decades of long-form work without becoming a trend. We built a quiet, opinionated system rooted in serif rhythm and rigorous grids.",
    approach:
      "We started with the printed page — measuring leading, gutters and ink density across formats — then translated that calm into a paired digital reading surface that prioritises text over chrome.",
    deliverables: ["Wordmark & secondary marks", "Custom display cuts", "Editorial grid system", "Reader-first web platform"],
  },
  {
    id: "ar-glass",
    index: "02",
    title: "AR Glass",
    caption: "Interface language and product design for a near-future spatial computing headset.",
    category: "Spatial / Product",
    year: "2025",
    accent: "red",
    img: arImg,
    imgAlt: "AR Glass — futuristic smart glasses with glowing red interface nodes on dark glass",
    span: "md:col-span-5 md:row-span-4",
    client: "Confidential — Spatial Computing",
    role: "Lead Product & Interface Designer",
    scope: ["Interaction Model", "Spatial UI Kit", "Motion Language", "Industrial Concepting"],
    overview:
      "An interface system designed for a head-worn device where attention is the scarcest resource. Information is given weight, distance and decay.",
    approach:
      "We treated UI as architecture. Surfaces are sized in real-world units, depth carries hierarchy, and motion is reserved for things that genuinely move.",
    deliverables: ["Spatial component library", "Gesture & gaze model", "Motion principles document", "Hardware-facing concept models"],
  },
  {
    id: "green",
    index: "03",
    title: "Green Reform",
    caption: "Brand identity and data visualisation for a regenerative agriculture cooperative.",
    category: "Identity / Data Vis",
    year: "2024",
    accent: "yellow",
    img: greenImg,
    imgAlt: "Green Reform — abstract glowing yellow data dots overlaid on deep green foliage",
    span: "md:col-span-5 md:row-span-5",
    client: "Green Reform Cooperative",
    role: "Identity & Data Visualisation Lead",
    scope: ["Identity System", "Data Visualisation", "Annual Report", "Field Signage"],
    overview:
      "A cooperative of farms practising regenerative agriculture needed an honest visual language — one that could carry rigorous soil data alongside warm, human storytelling.",
    approach:
      "The system pairs an agronomic data layer (charts, soil indices, yield maps) with hand-set type and natural photography. Reports read as both science and almanac.",
    deliverables: ["Logo & visual identity", "Reusable chart library", "Annual impact report", "On-farm signage"],
  },
  {
    id: "munch",
    index: "04",
    title: "Munch Ecosystem",
    caption: "Product design for a culinary platform connecting kitchens, growers, and home cooks.",
    category: "Product / Brand",
    year: "2024",
    accent: "red",
    img: munchImg,
    imgAlt: "Munch — macro photograph of red berries and citrus with water droplets on dark background",
    span: "md:col-span-7 md:row-span-3",
    client: "Munch",
    role: "Product Designer, Brand Systems",
    scope: ["Consumer App", "Operator Dashboard", "Brand System", "Photography Direction"],
    overview:
      "Munch connects independent kitchens with the growers and cooks around them. The product had to feel as warm as the food and as precise as a working line.",
    approach:
      "We built a layered system — an editorial brand for the public surface, a stripped-back operator interface for the kitchen, and a shared component library underneath both.",
    deliverables: ["iOS consumer app", "Operator dashboard", "Component library", "Photography & art direction"],
  },
  {
    id: "google-voice",
    index: "05",
    title: "Google Voice",
    caption: "Conversational UI and sound-driven motion language for the next iteration of Google Voice.",
    category: "Product / Sound",
    year: "2024",
    accent: "yellow",
    img: googleVoiceImg,
    imgAlt: "Google Voice — soft blue sound waves curving across a deep navy field",
    span: "md:col-span-6 md:row-span-4",
    client: "Google",
    role: "Senior Product & Motion Designer",
    scope: ["Conversational UI", "Sound-Reactive Motion", "Accessibility", "Design Tokens"],
    overview:
      "A re-think of Voice as a quiet, ambient surface — one that listens, transcribes and responds without demanding constant attention.",
    approach:
      "Motion is tied directly to audio amplitude and confidence. The interface becomes a calm visualisation of speech, not a competing voice.",
    deliverables: ["Conversational design patterns", "Motion + sound system", "Accessibility audit", "Token-driven UI kit"],
  },
  {
    id: "eko-music",
    index: "06",
    title: "Eko Music",
    caption: "Brand and product design for a discovery platform built around independent labels and artists.",
    category: "Brand / Product",
    year: "2023",
    accent: "red",
    img: ekoMusicImg,
    imgAlt: "Eko Music — macro photo of a vinyl record with warm red and yellow light reflections",
    span: "md:col-span-6 md:row-span-5",
    client: "Eko",
    role: "Brand & Product Lead",
    scope: ["Identity", "Mobile Product", "Label Tooling", "Editorial"],
    overview:
      "Eko surfaces independent music through human editorial rather than algorithmic sameness. The brand had to feel like a magazine, the product like a record shop.",
    approach:
      "We separated discovery (editorial, slow, opinionated) from playback (fast, ambient). Each label gets a templated identity space within the system.",
    deliverables: ["Brand identity", "iOS & Android app", "Label microsite system", "Editorial templates"],
  },
  {
    id: "mercury-ventures",
    index: "07",
    title: "Mercury Ventures",
    caption: "Identity and reporting system for an early-stage capital firm investing in atoms-and-bits hybrids.",
    category: "Identity / System",
    year: "2023",
    accent: "yellow",
    img: mercuryImg,
    imgAlt: "Mercury Ventures — liquid mercury silver ripples on a dark surface",
    span: "md:col-span-5 md:row-span-4",
    client: "Mercury Ventures",
    role: "Identity Director",
    scope: ["Identity", "LP Reporting", "Web", "Document System"],
    overview:
      "Mercury invests at the seam between hardware and software. The identity had to read as serious capital without losing the founder-energy that defines the firm.",
    approach:
      "A monolithic wordmark anchors a flexible document system. LP reports, memos and the website all share a single typographic scaffold.",
    deliverables: ["Wordmark & system", "LP reporting templates", "Website", "Memo & deck framework"],
  },
  {
    id: "tempo",
    index: "08",
    title: "Tempo",
    caption: "Workflow application for film editors — keyboard-first, timeline-aware, built for long sessions.",
    category: "Product / Tooling",
    year: "2023",
    accent: "yellow",
    img: tempoImg,
    imgAlt: "Tempo — yellow motion-blurred clock pendulum in a kinetic dark interior",
    span: "md:col-span-7 md:row-span-4",
    client: "Tempo",
    role: "Product Designer",
    scope: ["Desktop App", "Keyboard System", "Timeline UX", "Plugin Surface"],
    overview:
      "A workflow tool that lives next to an NLE. Tempo helps editors track versions, notes and review cycles without leaving their timeline.",
    approach:
      "Every action has a key. The interface degrades into pure keyboard when an editor is in flow, and resurfaces when they need to review or share.",
    deliverables: ["macOS & Windows app", "Keyboard shortcut system", "Review web surface", "Plugin API surface"],
  },
  {
    id: "artemis",
    index: "09",
    title: "Artemis",
    caption: "Concept identity for a lunar exploration program — typography, marks, mission iconography.",
    category: "Identity / Concept",
    year: "2022",
    accent: "red",
    img: artemisImg,
    imgAlt: "Artemis — crescent lunar surface in silver and shadow on a black sky",
    span: "md:col-span-6 md:row-span-5",
    client: "Self-initiated / Concept",
    role: "Designer & Art Director",
    scope: ["Identity", "Mission Iconography", "Typeface", "Editorial"],
    overview:
      "A speculative identity system for a long-running lunar program — designed to outlast administrations, hardware revisions and PR cycles.",
    approach:
      "The system is built around a generative mission-patch grammar. Each mission inherits the same geometry but carries its own crew, payload and date.",
    deliverables: ["Program identity", "Mission patch system", "Custom display typeface", "Crew documentation templates"],
  },
  {
    id: "motion-graphics",
    index: "10",
    title: "Motion Graphics",
    caption: "A rotating archive of broadcast titles, brand idents and kinetic typography studies.",
    category: "Motion / Film",
    year: "2022–2025",
    accent: "red",
    img: motionGraphicsImg,
    imgAlt: "Motion Graphics — red and orange kinetic light streaks across a black frame",
    span: "md:col-span-6 md:row-span-4",
    client: "Various",
    role: "Motion Director & Animator",
    scope: ["Broadcast Titles", "Brand Idents", "Kinetic Type", "Title Sequences"],
    overview:
      "A four-year archive of motion work — broadcast title cards, brand idents, conference openers and kinetic typography studies built between client engagements.",
    approach:
      "Every piece begins as a typographic question and ends as a timing problem. Frame rate, easing and silence are treated with the same care as colour and form.",
    deliverables: ["Broadcast title packages", "Brand ident loops", "Conference openers", "Kinetic type studies"],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
