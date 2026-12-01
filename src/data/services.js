
// -----------------------------------------------------Services data for compliancemate-restraunt/src/data/services.js-----------------------------
import {
  MapPin,
  UtensilsCrossed,
  Wallet,
  ChefHat,
  ClipboardCheck,
  Rocket,
} from "lucide-react";

export const services = [
  {
    id: 1,
    title: "Location & Strategy",
    slug: "location-strategy",
    path: "/services/location-strategy",
    icon: MapPin,
    image: "/images/location.jpeg",

    tagline: "Start with the right concept",

    description:
      "Identify the right business concept, target audience and commercially suitable location for your restaurant or café.",

    features: [
      "Concept and positioning",
      "Target audience identification",
      "Location finalization",
      "Competition and footfall analysis",
      "Site feasibility assessment",
      "Location comparison and decision support",
    ],
  },

  {
    id: 2,
    title: "Menu & Recipe Development",
    slug: "menu-development",
    path: "/services/menu-development",
    icon: UtensilsCrossed,
    image: "/images/menu.jpeg",

    tagline: "Create a menu worth returning for",

    description:
      "Develop distinctive menus, standardized recipes and practical food costing strategies for a consistent dining experience.",

    features: [
      "Menu engineering",
      "Signature dish development",
      "Recipe standardization",
      "Portion size and pricing",
      "Food costing and ingredient sourcing",
      "Quality and consistency standards",
    ],
  },

  {
    id: 3,
    title: "Financial Planning",
    slug: "financial-planning",
    path: "/services/financial-planning",
    icon: Wallet,
    image: "/images/finance.jpeg",

    tagline: "Plan the capital. Know the costs.",

    description:
      "Understand your investment requirements and operating expenses through structured financial and commercial planning.",

    features: [
      "CAPEX planning",
      "Working capital estimation",
      "Operating expense planning",
      "Revenue projections",
      "Break-even analysis",
      "Vendor quotation and budget control",
    ],
  },

  {
    id: 4,
    title: "Chef & Kitchen Setup",
    slug: "kitchen-setup",
    path: "/services/kitchen-setup",
    icon: ChefHat,
    image: "/images/chef.jpeg",

    tagline: "Build a team that delivers",

    description:
      "Prepare your kitchen and service team with the right professionals, equipment and operational procedures.",

    features: [
      "Chef selection and skill assessment",
      "Kitchen layout planning",
      "Commercial kitchen equipment",
      "Staffing and role definitions",
      "Inventory and stock control",
      "Standard operating procedures",
    ],
  },

  {
    id: 5,
    title: "Licensing & Compliance",
    slug: "licensing",
    path: "/services/licensing",
    icon: ClipboardCheck,
    image: "/images/compliance.jpeg",

    tagline: "Build your business on the right foundation",

    description:
      "Identify applicable restaurant licences, food safety requirements and regulatory approvals for your business format.",

    features: [
      "Food safety licensing assistance",
      "Local trade licence guidance",
      "Applicable fire safety approvals",
      "Premises-specific compliance",
      "Hygiene and safety planning",
      "Regulatory readiness assessment",
    ],
  },

  {
    id: 6,
    title: "Restaurant Launch",
    slug: "restaurant-launch",
    path: "/services/restaurant-launch",
    icon: Rocket,
    image: "/images/launch.jpeg",

    tagline: "Launch with confidence",

    description:
      "Coordinate the final stages of restaurant development, operational readiness and opening-day preparations.",

    features: [
      "Pre-opening coordination",
      "Equipment installation readiness",
      "Vendor onboarding",
      "Menu trials and team training",
      "Soft launch and guest feedback",
      "Final operational handover",
    ],
  },
];

export default services;
