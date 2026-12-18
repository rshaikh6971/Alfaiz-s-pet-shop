export type PetCategory = "All" | "Dogs" | "Cats" | "Small Pets" | "Nutrition" | "Spa & Care";

export type Model3DKind =
  | "collar"
  | "bowl"
  | "bed"
  | "toy"
  | "nutrition"
  | "grooming";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<PetCategory, "All">;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  badge?: "Bestseller" | "Vet Pick" | "7-Year Icon" | "Organic";
  colorHex: string;
  accentHex: string;
  model3D: Model3DKind;
  image: string;
  description: string;
  highlights: string[];
  sizes?: string[];
}

export interface Companion {
  id: string;
  name: string;
  species: "Dog" | "Cat" | "Bunny";
  breed: string;
  age: string;
  temperament: string[];
  vaccinated: boolean;
  story: string;
  accentColor: string;
  coatColor: string;
  image: string;
  heroPreset: "dog" | "cat" | "bunny";
}

export interface CarePillar {
  id: string;
  title: string;
  subtitle: string;
  yearsBadge: string;
  description: string;
  metrics: { label: string; value: string }[];
  accentHex: string;
}

export interface ReviewItem {
  id: string;
  owner: string;
  petName: string;
  city: string;
  rating: number;
  tenure: string;
  quote: string;
  purchasedItem: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "heritage-brass-collar",
    name: "Atelier Saddle Leather Collar",
    subtitle: "Hand-stitched vegetable-tanned leather with solid brass bell",
    category: "Dogs",
    price: 54,
    originalPrice: 68,
    rating: 4.9,
    reviewsCount: 342,
    badge: "7-Year Icon",
    colorHex: "#C96B3B",
    accentHex: "#E8B857",
    model3D: "collar",
    image: "/images/collar.jpg",
    description:
      "Born in our founding 2019 workshop, this supple full-grain collar molds gently to your companion's neck and features an engraved solid brass chime tag.",
    highlights: ["Full-grain botanical leather", "Hypoallergenic brass hardware", "Lifetime stitch guarantee"],
    sizes: ["XS (20-26cm)", "S (26-34cm)", "M (34-44cm)", "L (44-56cm)"],
  },
  {
    id: "ergo-ceramic-bowl",
    name: "Elevated Slow-Feeder Ceramic Bowl",
    subtitle: "15° ergonomic tilt for calm digestion and posture",
    category: "Cats",
    price: 42,
    rating: 4.9,
    reviewsCount: 219,
    badge: "Vet Pick",
    colorHex: "#2F6F5E",
    accentHex: "#FAF6F0",
    model3D: "bowl",
    image: "/images/bowl.jpg",
    description:
      "Kiln-fired stoneware angled precisely to prevent whisker fatigue and reduce bloating. Weighted non-slip walnut base keeps mealtime serene.",
    highlights: ["Lead-free glazed stoneware", "Whisker-friendly wide rim", "Dishwasher-safe top"],
    sizes: ["Standard 350ml", "Large 650ml"],
  },
  {
    id: "cloud-orthopedic-bed",
    name: "CloudNest Orthopedic Lounge Bed",
    subtitle: "Dual-density memory foam wrapped in washable bouclé",
    category: "Dogs",
    price: 128,
    originalPrice: 155,
    rating: 5.0,
    reviewsCount: 488,
    badge: "Bestseller",
    colorHex: "#E5D7C4",
    accentHex: "#E86A42",
    model3D: "bed",
    image: "/images/bed.jpg",
    description:
      "Engineered with veterinary physiotherapists for deep joint relief. Breathable organic cotton bouclé cover unzips in seconds for effortless machine washing.",
    highlights: ["CertiPUR orthopedic core", "Waterproof inner liner", "360° bolster headrest"],
    sizes: ["Medium (75cm)", "Large (95cm)", "XL (115cm)"],
  },
  {
    id: "botanical-salmon-elixir",
    name: "Wild Salmon & Kelp Coat Elixir",
    subtitle: "Cold-pressed Omega-3 & prebiotic daily nutrition topper",
    category: "Nutrition",
    price: 36,
    rating: 4.8,
    reviewsCount: 274,
    badge: "Organic",
    colorHex: "#E86A42",
    accentHex: "#2F6F5E",
    model3D: "nutrition",
    image: "/images/nutrition.jpg",
    description:
      "Formulated over 7 years with holistic pet nutritionists. Two pumps daily restore glossy coat luster, soothe seasonal itching, and support mobility.",
    highlights: ["Wild-caught Alaskan salmon", "Zero synthetic fillers", "Human-grade cold press"],
    sizes: ["250ml Glass", "500ml Studio Refill"],
  },
  {
    id: "orbit-bounce-sphere",
    name: "Kinetic Orbit Treat Puzzle",
    subtitle: "Self-righting natural rubber sphere with aromatic mint core",
    category: "Small Pets",
    price: 28,
    rating: 4.8,
    reviewsCount: 163,
    badge: "Bestseller",
    colorHex: "#E5A93B",
    accentHex: "#2F6F5E",
    model3D: "toy",
    image: "/images/toy.jpg",
    description:
      "Crafted from sustainably tapped Hevea tree rubber. Unpredictable 3D bounce geometry keeps curious pups, cats, and bunnies mentally engaged for hours.",
    highlights: ["100% natural tree rubber", "Dishwasher safe", "BPA & phthalate free"],
    sizes: ["Mini (5cm)", "Classic (7.5cm)"],
  },
  {
    id: "chamomile-hydro-mist",
    name: "Oatmeal & Chamomile Hydro Spa Kit",
    subtitle: "pH-balanced botanical cleanser + bamboo massage brush",
    category: "Spa & Care",
    price: 49,
    originalPrice: 59,
    rating: 4.9,
    reviewsCount: 195,
    badge: "Vet Pick",
    colorHex: "#3C7A68",
    accentHex: "#E5A93B",
    model3D: "grooming",
    image: "/images/grooming.jpg",
    description:
      "Bring our signature hydro-spa ritual home. Ultra-mild colloidal oat foam gently lifts dirt while soothing sensitive skin without stripping natural oils.",
    highlights: ["Vet dermatologist tested", "Silicone-free formula", "Includes bamboo slicker"],
    sizes: ["Full Spa Kit"],
  },
];

export const COMPANIONS: Companion[] = [
  {
    id: "sunny",
    name: "Sunny",
    species: "Dog",
    breed: "Shiba Inu",
    age: "6 Months",
    temperament: ["Playful", "House-Trained", "Loves Fetch"],
    vaccinated: true,
    story:
      "Raised in our behavioral socialization program with gentle daily enrichment. Greets every visitor with a signature helicopter tail.",
    accentColor: "#E86A42",
    coatColor: "#D98A4E",
    image: "/images/sunny-shiba.jpg",
    heroPreset: "dog",
  },
  {
    id: "mochi",
    name: "Mochi",
    species: "Cat",
    breed: "British Shorthair Mix",
    age: "8 Months",
    temperament: ["Affectionate", "Purr Engine", "Window Watcher"],
    vaccinated: true,
    story:
      "Calm, velvet-coated companion who adores warm sunlit cushions and interactive feather-wand sessions.",
    accentColor: "#2F6F5E",
    coatColor: "#9CA3AF",
    image: "/images/mochi-cat.jpg",
    heroPreset: "cat",
  },
  {
    id: "pippin",
    name: "Pippin",
    species: "Bunny",
    breed: "Holland Lop",
    age: "5 Months",
    temperament: ["Gentle", "Litter-Trained", "Curious"],
    vaccinated: true,
    story:
      "Hand-socialized since week four on organic timothy hay and fresh herbs. Loves soft ear rubs and binkies.",
    accentColor: "#E5A93B",
    coatColor: "#EAE0D5",
    image: "/images/pippin-bunny.jpg",
    heroPreset: "bunny",
  },
];

export const CARE_PILLARS: CarePillar[] = [
  {
    id: "nutrition",
    title: "Holistic Nutrition Lab",
    subtitle: "Small-batch raw, freeze-dried & botanical toppers",
    yearsBadge: "7 Years Formulated",
    description:
      "Every recipe is vetted by board-certified veterinary nutritionists. Zero meat by-products, zero artificial preservatives—only traceable whole ingredients.",
    metrics: [
      { label: "Traceable Farms", value: "42+" },
      { label: "Digestibility Score", value: "96.4%" },
    ],
    accentHex: "#E86A42",
  },
  {
    id: "spa",
    title: "Hydro-Microbubble Spa",
    subtitle: "Fear-free grooming in sunlit acoustic suites",
    yearsBadge: "18,400+ Spa Sessions",
    description:
      "Our cage-free grooming sanctuary pairs oxygen-infused microbubble baths with warm towel wraps and certified fear-free handlers.",
    metrics: [
      { label: "Stress-Free Rating", value: "99.2%" },
      { label: "Botanical Formulas", value: "100% Pure" },
    ],
    accentHex: "#2F6F5E",
  },
  {
    id: "adoption",
    title: "Ethical Companion Matching",
    subtitle: "Health-screened, socialized & lifetime supported",
    yearsBadge: "1,280+ Forever Homes",
    description:
      "We partner exclusively with ethical guardians and rescue sanctuaries, providing full DNA/wellness panels and 6 months of complimentary vet check-ins.",
    metrics: [
      { label: "Health Guarantee", value: "365 Days" },
      { label: "Trainer Support", value: "Lifetime" },
    ],
    accentHex: "#E5A93B",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    owner: "Elena Rostova",
    petName: "Barnaby (Golden Retriever)",
    city: "Seattle, WA",
    rating: 5,
    tenure: "Client for 5 Years",
    quote:
      "We adopted Barnaby through Pawcraft's ethical matching program in 2021 and haven't bought food anywhere else since. Their hydro-spa team turns grooming day into his favorite day of the month.",
    purchasedItem: "CloudNest Orthopedic Lounge Bed",
  },
  {
    id: "rev-2",
    owner: "Marcus Vance",
    petName: "Yuzu (Shiba Inu)",
    city: "Austin, TX",
    rating: 5,
    tenure: "Client for 3 Years",
    quote:
      "The 3D interactive preview let me see the brass hardware and collar proportions before ordering. Seven years of real craft shows in every stitch.",
    purchasedItem: "Atelier Saddle Leather Collar",
  },
  {
    id: "rev-3",
    owner: "Priya Nair",
    petName: "Clover (Holland Lop)",
    city: "Portland, OR",
    rating: 5,
    tenure: "Client for 2 Years",
    quote:
      "Finding a boutique shop that treats small pets with the exact same veterinary rigor as dogs and cats is rare. Clover's coat and energy transformed within three weeks.",
    purchasedItem: "Wild Salmon & Kelp Coat Elixir",
  },
];

export const HERITAGE_MILESTONES = [
  {
    year: "2019",
    title: "The First Workbench",
    detail: "Opened our 600 sq ft neighborhood apothecary & leather collar studio.",
  },
  {
    year: "2021",
    title: "Fear-Free Hydro Spa",
    detail: "Introduced cage-free microbubble grooming suites and holistic nutritionists.",
  },
  {
    year: "2024",
    title: "15,000th Companion",
    detail: "Expanded ethical rescue matching and veterinary-formulated elixir line.",
  },
  {
    year: "2026",
    title: "7 Years & 3D Studio",
    detail: "Launched interactive 3D custom sizing and virtual companion previews.",
  },
];

export const GALLERY_PHOTOS = [
  {
    id: "gal-1",
    src: "/images/sunny-shiba.jpg",
    title: "Sunny in the Courtyard",
    caption: "Morning socialization walk after a botanical coat mist session.",
    tag: "Shiba Companion",
  },
  {
    id: "gal-2",
    src: "/images/grooming.jpg",
    title: "Hydro-Microbubble Suite",
    caption: "Oxygen-rich warm bath ritual with fear-free certified handlers.",
    tag: "Spa Sanctuary",
  },
  {
    id: "gal-3",
    src: "/images/mochi-cat.jpg",
    title: "Mochi's Sunlit Perch",
    caption: "Quiet acoustic cat suite designed for zero-stress boarding & visits.",
    tag: "Feline Lounge",
  },
  {
    id: "gal-4",
    src: "/images/gallery-boutique.jpg",
    title: "Golden Puppy Graduation",
    caption: "8-week puppy confidence & nutrition onboarding milestone.",
    tag: "7-Year Program",
  },
  {
    id: "gal-5",
    src: "/images/gallery-spa.jpg",
    title: "Freshly Styled & Collared",
    caption: "Custom-fitted atelier hardware paired with coat conditioning.",
    tag: "Bespoke Fit",
  },
  {
    id: "gal-6",
    src: "/images/pippin-bunny.jpg",
    title: "Pippin's Herb Garden",
    caption: "Organic timothy hay & fresh botanical enrichment for small pets.",
    tag: "Small Pet Care",
  },
];
