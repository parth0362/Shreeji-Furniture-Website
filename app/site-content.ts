export const OWNER_NAME = "Nilesh Panchal";
export const OWNER_ALIAS = "Narayanbhai";
export const OWNER_DISPLAY = "Nilesh Panchal (Narayanbhai)";
export const VISITING_CARD_PATH = "/Shreeji-Furniture-Visiting-Card.pdf";
export const PHONE_RAW = "919824734090";
export const PHONE_DISPLAY = "+91 98247 34090";
export const INSTAGRAM_URL = "https://www.instagram.com/shreejifurniture_ahmedabad/";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=100082607265019";
export const INSTAGRAM_HANDLE = "@shreejifurniture_ahmedabad";

const DEFAULT_WHATSAPP =
  "Hello Shreeji Furniture, I am interested in a complete furniture/interior solution for my home. I would like to get an estimate.";

export function whatsappUrl(message = DEFAULT_WHATSAPP) {
  return `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

export function estimateUrl(home: string) {
  return whatsappUrl(
    `Hello Shreeji Furniture, I would like an estimate for a ${home} complete furniture and turnkey interior solution. Please help me plan my home.`
  );
}

export const NAV_LINKS = [
  { label: "Story", id: "about" },
  { label: "Services", id: "services" },
  { label: "Projects", id: "projects" },
  { label: "Packages", id: "packages" },
  { label: "Process", id: "process" },
] as const;

export const TRUST_ITEMS = [
  "22+ Years Experience",
  "One Point of Contact",
  "Custom-Made for Your Home",
  "Complete Turnkey Handover",
] as const;

export interface PackageItem {
  name: string;
  range: string;
  image: string;
  title: string;
  description: string;
  features: string[];
  featured?: boolean;
  badge?: string;
}

export const PACKAGES: PackageItem[] = [
  {
    name: "2 BHK",
    range: "10–12",
    image: "package-2bhk.webp",
    title: "Small space. Beautiful possibilities.",
    description:
      "Intelligent storage, a practical modular kitchen, and custom furniture that makes every corner count.",
    features: [
      "Modular kitchen & utility storage",
      "Custom wardrobes, beds & TV unit",
      "Lighting, painting & coordinated finishes",
    ],
  },
  {
    name: "3 BHK",
    range: "13–15",
    image: "package-3bhk.webp",
    title: "More room for the life you love.",
    description:
      "A thoughtfully connected family home, from the welcoming living room to restful bedrooms.",
    features: [
      "Full modular kitchen & dining zone",
      "3 bedrooms with custom furniture & storage",
      "False ceiling, electrical, lighting & finishes",
    ],
    featured: true,
    badge: "MOST POPULAR",
  },
  {
    name: "4 BHK",
    range: "18–20",
    image: "package-4bhk.webp",
    title: "A home with your signature.",
    description:
      "Refined materials, bespoke carpentry, and considered details throughout a generous family home.",
    features: [
      "Spacious custom kitchen & living layout",
      "4 bedrooms with full-height wardrobes",
      "End-to-end turnkey execution & handover",
    ],
  },
];

export const FEATURED_SERVICES = [
  {
    number: "01",
    name: "Modular Kitchen",
    desc: "Practical layouts crafted around everyday Indian cooking, smart storage, and lasting finishes.",
    image: "service-kitchen.webp",
  },
  {
    number: "02",
    name: "Custom Furniture",
    desc: "Sofas, TV units, dining tables, and living room pieces built specifically for your floor plan.",
    image: "service-furniture.webp",
  },
  {
    number: "03",
    name: "Wardrobes & Beds",
    desc: "Floor-to-ceiling wardrobes and comfortable beds with considered internal organization.",
    image: "service-wardrobe.webp",
  },
] as const;

export const SUPPORT_SERVICES = [
  {
    name: "Beds & Bedroom Sets",
    desc: "Comfort crafted around your room.",
    icon: "bed",
    image: "service-beds.webp",
  },
  {
    name: "False Ceiling",
    desc: "Clean profiles & recessed cove finishes.",
    icon: "layers",
    image: "service-ceiling.webp",
  },
  {
    name: "Electrical Work",
    desc: "Practical points planned before woodwork.",
    icon: "plug",
    image: "service-electrical.webp",
  },
  {
    name: "Decorative Lighting",
    desc: "Warm, layered mood in every room.",
    icon: "lamp",
    image: "service-lighting.webp",
  },
  {
    name: "Painting & Textures",
    desc: "Coordinated palettes that unify the space.",
    icon: "paintbrush",
    image: "service-painting.webp",
  },
  {
    name: "Curtains & Blinds",
    desc: "Privacy, softness, and filtered daylight.",
    icon: "blinds",
    image: "service-curtains.webp",
  },
  {
    name: "Mattress Selection",
    desc: "Supportive comfort matched to your bed.",
    icon: "bed-double",
    image: "service-mattress.webp",
  },
  {
    name: "Bathroom Accessories",
    desc: "Coordinated everyday hardware & fittings.",
    icon: "bath",
    image: "service-bathroom.webp",
  },
  {
    name: "Interior Finishing",
    desc: "Final polish, alignment & handover care.",
    icon: "sparkles",
    image: "service-finishing.webp",
  },
] as const;

export const STORY_CHAPTERS = [
  { title: "Empty home", short: "Empty", copy: "A blank canvas. A world of possibilities." },
  { title: "Planning", short: "Planning", copy: "Every measurement. Every material. One considered plan." },
  { title: "Furniture", short: "Furniture", copy: "Custom furniture makes the most of every corner." },
  { title: "Kitchen", short: "Kitchen", copy: "A kitchen designed around everyday Indian living." },
  { title: "Electrical", short: "Electrical", copy: "Practical electrical points, planned from the start." },
  { title: "Lighting", short: "Lighting", copy: "Layered warm light brings depth to every room." },
  { title: "Ceiling", short: "Ceiling", copy: "A finished ceiling quietly ties the space together." },
  { title: "Curtains", short: "Curtains", copy: "Soft textures, privacy, and beautiful natural light." },
  { title: "Accessories", short: "Details", copy: "The small details that make a home feel yours." },
  { title: "Completed home", short: "Complete", copy: "You bring the vision. We bring it all home." },
] as const;

export const PROCESS_PHASES = [
  {
    phase: "Phase 01",
    label: "Understand & Measure",
    steps: [
      {
        num: "01",
        title: "Consultation",
        desc: "We listen to your requirements, family lifestyle, style preferences, and target budget.",
      },
      {
        num: "02",
        title: "Site Visit",
        desc: "We visit and measure your home in person to understand light, layout, and practical needs.",
      },
    ],
  },
  {
    phase: "Phase 02",
    label: "Design & Define",
    steps: [
      {
        num: "03",
        title: "Design & Planning",
        desc: "Furniture layouts, kitchen workflow, electrical points, lighting, and finishes come together.",
      },
      {
        num: "04",
        title: "Detailed Quotation",
        desc: "You receive a clear scope of work, material guidance, and defined budget estimate.",
      },
    ],
  },
  {
    phase: "Phase 03",
    label: "Craft & Execute",
    steps: [
      {
        num: "05",
        title: "Manufacturing",
        desc: "Your custom furniture takes shape with hands-on carpentry and careful joinery.",
      },
      {
        num: "06",
        title: "Interior Execution",
        desc: "On-site installation coordinated seamlessly with electrical work, ceiling, and painting.",
      },
    ],
  },
  {
    phase: "Phase 04",
    label: "Finish & Move In",
    steps: [
      {
        num: "07",
        title: "Final Setup",
        desc: "Curtains, mattress, hardware, lighting alignment, and final finishing touches.",
      },
      {
        num: "08",
        title: "Handover",
        desc: "A clean, complete, move-in-ready home backed by 22+ years of dependable work.",
      },
    ],
  },
] as const;

export const WHY_ITEMS = [
  {
    num: "01",
    title: "22+ Years Experience",
    desc: "Decades of practical, hands-on furniture and interior execution across Ahmedabad.",
  },
  {
    num: "02",
    title: "Complete Turnkey Solution",
    desc: "One trusted contractor coordinates your carpentry, kitchen, electrical, lighting, and paint.",
  },
  {
    num: "03",
    title: "Custom-Made for Your Space",
    desc: "No generic compromises — every unit is measured and crafted for your actual rooms.",
  },
  {
    num: "04",
    title: "Practical Indian Living",
    desc: "Smart storage, durable surfaces, and layouts designed around everyday family life.",
  },
  {
    num: "05",
    title: "Honest Material Guidance",
    desc: "Clear advice to help you choose the right boards, laminates, veneers, hardware, and colours.",
  },
  {
    num: "06",
    title: "End-to-End Involvement",
    desc: "Personal oversight from the very first site measurement right up to final handover.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Which areas do you serve?",
    a: "We are based in Ranip, Ahmedabad, Gujarat and handle complete furniture and turnkey interior projects across Ahmedabad and nearby areas.",
  },
  {
    q: "Do we need to hire separate electricians, painters, or ceiling contractors?",
    a: "No. That is the core advantage of working with Shreeji Furniture — we coordinate carpentry, modular kitchen, electrical work, lighting, false ceiling, painting, curtains, and final finishing under one roof.",
  },
  {
    q: "How is the final cost decided?",
    a: "Our 2 BHK (₹10–12L), 3 BHK (₹13–15L), and 4 BHK (₹18–20L) figures are typical starting ranges. Final pricing depends on your home's dimensions, chosen materials, finishes, hardware, and customization scope — all detailed clearly in your quotation before work begins.",
  },
  {
    q: "Can we contact you for only a modular kitchen or bedroom furniture?",
    a: "Yes. While most families prefer a full turnkey home package, we also take on custom modular kitchens, wardrobes, TV units, beds, and room-specific furniture requirements.",
  },
  {
    q: "How do we start a project?",
    a: "Simply call or send us a WhatsApp message with your property type and location. We will schedule a consultation and site visit to measure your space, understand your preferences, and prepare an estimate.",
  },
] as const;

export const PROPERTY_OPTIONS = ["2 BHK", "3 BHK", "4 BHK", "Kitchen Only", "Other"] as const;
