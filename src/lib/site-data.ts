import type {
  NavLink,
  Service,
  Project,
  Stat,
  ProcessStep,
  PricingPlan,
  BlogPost,
  FaqItem,
  SocialLink,
} from "@/types";

export const navLinks: NavLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "#blog" },
];

export const services: Service[] = [
  {
    title: "Website Design",
    description:
      "We design and build websites that do more than look good. Every layout, interaction, and detail is crafted to reflect your brand authentically — and to turn visitors into clients. From landing pages to full multi-page builds, we make sure your website works as hard as you do.",
    image: "/images/services/website-design.jpg",
  },
  {
    title: "Product Design",
    description:
      "From early research to polished, testable prototypes, we design digital products rooted in how real people think and behave. Intuitive flows, purposeful interfaces, and thoughtful detail at every stage — so your product launches strong and scales without friction.",
    image: "/images/services/product-design.jpg",
  },
  {
    title: "Development",
    description:
      "Clean, performant code that brings the design to life exactly as intended. We build for speed, reliability, and long-term flexibility — so your product handles growth, adapts to new needs, and never leaves users waiting. No shortcuts, no technical debt, no compromises.",
    image: "/images/services/development.jpg",
  },
  {
    title: "Branding",
    description:
      "A brand is more than a logo — it's the first impression you never get to redo. We build complete visual identities from the ground up, covering strategy, typography, color systems, and motion, so every touchpoint communicates who you are before you say a single word.",
    image: "/images/services/branding.jpg",
  },
];

export const stats: Stat[] = [
  { value: "85+", label: "Projects", caption: "SUCCESSFULLY DELIVERED" },
  { value: "25+", label: "Specialists", caption: "ON OUR TEAM" },
  { value: "1.47x", label: "Revenue", caption: "AVERAGE CLIENT GROWTH" },
  { value: "Your\nVision", label: "", caption: "PERFECTLY EXECUTED" },
];

export const projects: Project[] = [
  {
    name: "Colorado",
    description:
      "A full brand overhaul and website redesign for a premium stationery brand ready to match their product quality with their digital presence.",
    tag: "Branding",
    image: "/images/projects/colorado.jpg",
    href: "#",
  },
  {
    name: "Kinetic",
    description:
      "A brand identity and website redesign for a high-growth motion technology company ready to match their product with their presence.",
    tag: "Branding",
    image: "/images/projects/kinetic.jpg",
    href: "#",
  },
  {
    name: "GrowthView",
    description:
      "A complete brand and product design overhaul for an analytics platform ready to move from scrappy startup to market authority.",
    tag: "Branding",
    image: "/images/projects/growthview.jpg",
    href: "#",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Strategy & Research",
    description:
      "We start by understanding your business, your goals, and your market. This sets the foundation for work that actually performs.",
  },
  {
    number: "02",
    title: "Design & Prototype",
    description:
      "From rough sketches to working prototypes, we design solutions that solve real problems while looking great.",
  },
  {
    number: "03",
    title: "Build, Test & Optimize",
    description:
      "We carefully build your solution, test with real users, and refine based on data and feedback to ensure everything works flawlessly.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "After a smooth launch, we monitor performance and provide support to ensure your product continues to deliver value over time.",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    price: "$2,999+",
    period: "Per project",
    badge: "Quote within 48hrs",
    subtitle: "Fixed scope, fixed price",
    description:
      "Tailored to your scope, delivered on a defined timeline. Perfect for specific projects with clear goals.",
    cta: "Start a project",
    featured: false,
  },
  {
    price: "$3,999",
    period: "Monthly retainer",
    badge: "3/5 slots available",
    subtitle: "Ongoing design partnership",
    description:
      "A dedicated design team, 80 h monthly, no long-term commitment. Cancel anytime with 30 days notice.",
    cta: "Become a design partner",
    featured: true,
  },
];

export const blogPosts: BlogPost[] = [
  {
    category: "TRENDS",
    title: "Why Visual Hierarchy Determines Digital Success",
    excerpt:
      "Visual hierarchy isn't about making things organized — it's about creating clarity that enables action.",
    image: "/images/blog/visual-hierarchy.jpg",
    href: "#",
  },
  {
    category: "ACCESSIBILITY",
    title: "Why Accessibility Should Be Your Competitive Advantage",
    excerpt:
      "Proactive accessibility integration expands market reach while transforming compliance requirements into competitive advantages.",
    image: "/images/blog/accessibility.jpg",
    href: "#",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "What makes Deformo different from other design agencies?",
    answer:
      "We don't follow trends—we disrupt them. Our approach combines deliberate innovation with functional design to create experiences that defy boundaries and establish unique identities.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most websites take 4-8 weeks, while branding projects range from 6-12 weeks. We'll provide a detailed timeline during our discovery call.",
  },
  {
    question: "Do you work with startups or only established businesses?",
    answer:
      "We work with ambitious clients at any stage—from disruptive startups to established brands seeking distinctive approaches. What matters is your vision.",
  },
  {
    question: "What's included in your design process?",
    answer:
      "Our process includes discovery, creative development, design and prototyping, development, and launch support. We maintain close collaboration throughout for exceptional results.",
  },
  {
    question: "Can you redesign our existing website?",
    answer:
      "Absolutely. We specialize in transforming outdated digital experiences into bold, memorable ones that truly stand out in your industry.",
  },
];

export const footerLinks: NavLink[] = [
  { label: "Home", href: "#" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "X", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
];
