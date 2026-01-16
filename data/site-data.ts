import type { TrustBadge, Stat, Feature, SkillLevel, HeroSlide, FeaturedProduct } from "@/types";

// Placeholder cube images from Unsplash
const cubeImg1 = "https://images.unsplash.com/photo-1577401239170-897942555fb3?w=800&q=80";
const cubeImg2 = "https://images.unsplash.com/photo-1591991731833-b4807cf7ef94?w=800&q=80";
const cubeImg3 = "https://images.unsplash.com/photo-1587837073080-448bc6a2329b?w=800&q=80";

export const trustBadges: TrustBadge[] = [
  {
    id: "official-dealer",
    icon: "Award01Icon",
    title: "Official Dealer",
    description: "Authorized GAN & MoYu",
  },
  {
    id: "same-day",
    icon: "TruckIcon",
    title: "Same-Day Dispatch",
    description: "Dubai orders by 2PM",
  },
  {
    id: "cod",
    icon: "Money01Icon",
    title: "Cash on Delivery",
    description: "Pay when you receive",
  },
  {
    id: "returns",
    icon: "RefreshIcon",
    title: "7-Day Returns",
    description: "Easy hassle-free",
  },
  {
    id: "genuine",
    icon: "CheckmarkCircle01Icon",
    title: "Genuine Products",
    description: "100% authentic cubes",
  },
  {
    id: "whatsapp",
    icon: "WhatsappIcon",
    title: "WhatsApp Support",
    description: "Quick responses",
  },
];

export const stats: Stat[] = [
  { icon: "GroupIcon", value: "5000+", label: "UAE CUBERS SERVED" },
  { icon: "PackageIcon", value: "50+", label: "BRANDS AVAILABLE" },
  { icon: "StarIcon", value: "4.9/5", label: "AVERAGE RATING" },
  { icon: "TruckIcon", value: "24HRS", label: "AVG. DELIVERY TIME" },
];

export const ganFeatures: Feature[] = [
  {
    icon: "TruckIcon",
    title: "Fast UAE Delivery",
    description: "Same-day dispatch for Dubai orders before 2PM. Free delivery on orders over AED 150.",
    stat: "24H",
    statLabel: "AVG. DELIVERY",
  },
  {
    icon: "CheckmarkCircle01Icon",
    title: "100% Genuine Products",
    description: "Official authorized dealer for GAN, MoYu, QiYi and all major brands. No fakes, ever.",
    stat: "50+",
    statLabel: "BRANDS AVAILABLE",
  },
  {
    icon: "CustomerService01Icon",
    title: "Expert WhatsApp Support",
    description: "Get cube recommendations, solve issues, and track orders via WhatsApp. Real cubers helping cubers.",
    stat: "5000+",
    statLabel: "CUBERS SERVED",
  },
];

export const skillLevels: SkillLevel[] = [
  {
    id: "beginner",
    level: "beginner",
    title: "BEGINNER",
    subtitle: "Start Your Journey",
    color: "#22c55e",
    image: cubeImg1,
    priceRange: "AED 30-50",
    features: ["Non-Magnetic", "Smooth Turning", "Budget Friendly"],
  },
  {
    id: "intermediate",
    level: "intermediate",
    title: "INTERMEDIATE",
    subtitle: "Level Up Your Times",
    color: "#3b82f6",
    image: cubeImg2,
    priceRange: "AED 80-150",
    features: ["Magnetic", "Corner Magnets", "Adjustable Tension"],
  },
  {
    id: "competition",
    level: "competition",
    title: "COMPETITION",
    subtitle: "Break World Records",
    color: "#dc2626",
    image: cubeImg3,
    priceRange: "AED 150-250",
    features: ["MagLev System", "Pro Adjustments", "Competition Ready"],
  },
];

export const heroSlides: HeroSlide[] = [
  {
    id: "gan-356-i3",
    badge: "SMART TECH",
    stockBadge: "In Stock",
    title: "GAN 356",
    subtitle: "i3 BLUETOOTH",
    description: "Train Smarter. Solve Faster.",
    image: cubeImg1,
    specs: [
      { icon: "Gyroscope01Icon", label: "TRACKING", value: "Gyroscope 3.0" },
      { icon: "Battery01Icon", label: "BATTERY", value: "15 Hours" },
      { icon: "SmartPhone01Icon", label: "APP", value: "CubeStation" },
    ],
    price: 225,
    currency: "AED",
    ctaPrimary: { label: "ADD TO CART", href: "/product/gan-356-i3-bluetooth" },
    ctaSecondary: { label: "LEARN MORE", href: "/product/gan-356-i3-bluetooth" },
  },
  {
    id: "gan-14-maglev",
    badge: "FLAGSHIP",
    stockBadge: "Limited Stock",
    title: "GAN 14",
    subtitle: "MAGLEV PRO",
    description: "Experience the future of speedcubing.",
    image: cubeImg2,
    specs: [
      { icon: "Scale01Icon", label: "WEIGHT", value: "56g" },
      { icon: "Settings01Icon", label: "PIECES", value: "48pcs" },
      { icon: "Ruler01Icon", label: "SIZE", value: "56mm" },
    ],
    price: 249,
    currency: "AED",
    ctaPrimary: { label: "ADD TO CART", href: "/product/gan-14-maglev-pro" },
    ctaSecondary: { label: "LEARN MORE", href: "/product/gan-14-maglev-pro" },
  },
  {
    id: "moyu-wrm-v9",
    badge: "NEW ARRIVAL",
    stockBadge: "In Stock",
    title: "MOYU WEILONG",
    subtitle: "WRM V9 MAGLEV",
    description: "Ball-core technology for ultimate stability.",
    image: cubeImg3,
    specs: [
      { icon: "Target01Icon", label: "CORE", value: "Ball Core" },
      { icon: "Magnet01Icon", label: "MAGNETS", value: "MagLev" },
      { icon: "Sparkles01Icon", label: "FINISH", value: "UV Coated" },
    ],
    price: 165,
    currency: "AED",
    ctaPrimary: { label: "ADD TO CART", href: "/product/moyu-weilong-wrm-v9" },
    ctaSecondary: { label: "LEARN MORE", href: "/product/moyu-weilong-wrm-v9" },
  },
];

export const instagramPosts = [
  { id: "1", image: cubeImg1, link: "https://instagram.com/speedcubehub" },
  { id: "2", image: cubeImg2, link: "https://instagram.com/speedcubehub" },
  { id: "3", image: cubeImg3, link: "https://instagram.com/speedcubehub" },
  { id: "4", image: cubeImg1, link: "https://instagram.com/speedcubehub" },
  { id: "5", image: cubeImg2, link: "https://instagram.com/speedcubehub" },
  { id: "6", image: cubeImg3, link: "https://instagram.com/speedcubehub" },
  { id: "7", image: cubeImg1, link: "https://instagram.com/speedcubehub" },
  { id: "8", image: cubeImg2, link: "https://instagram.com/speedcubehub" },
];

export const featuredProduct: FeaturedProduct = {
  id: "gan-356-m-e",
  eyebrow: "ENGINEERED FOR VICTORY",
  name: "GAN 356 M E",
  rating: 4.9,
  reviewsCount: 1882,
  description: "Outstanding performance with the latest magnetic positioning system. Enhanced durability and ultra-smooth turning mechanism for speedcubing enthusiasts of all levels.",
  image: cubeImg1,
  ctaLabel: "ORDER NOW",
  ctaHref: "/product/gan-356-m-standard",
};
