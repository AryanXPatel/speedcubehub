import type { NavItem } from "@/types";

export const mainNavigation: NavItem[] = [
  {
    label: "Shop All",
    href: "/shop",
    featured: true,
  },
  {
    label: "3x3 Cubes",
    href: "/category/3x3-cubes",
    children: [
      { label: "Magnetic 3x3", href: "/category/3x3-cubes/magnetic" },
      { label: "Non-Magnetic 3x3", href: "/category/3x3-cubes/non-magnetic" },
      { label: "Budget 3x3", href: "/category/3x3-cubes/budget" },
      { label: "Competition 3x3", href: "/category/3x3-cubes/competition" },
    ],
  },
  {
    label: "Big Cubes",
    href: "/category/big-cubes",
    children: [
      { label: "4x4 Cubes", href: "/category/big-cubes/4x4" },
      { label: "5x5 Cubes", href: "/category/big-cubes/5x5" },
      { label: "6x6 Cubes", href: "/category/big-cubes/6x6" },
      { label: "7x7+ Cubes", href: "/category/big-cubes/7x7-plus" },
    ],
  },
  {
    label: "Smart Cubes",
    href: "/category/smart-cubes",
    children: [
      { label: "GAN Smart Cubes", href: "/category/smart-cubes/gan" },
      { label: "MoYu Smart Cubes", href: "/category/smart-cubes/moyu" },
      { label: "Smart Timers", href: "/category/smart-cubes/timers" },
    ],
  },
  {
    label: "Accessories",
    href: "/category/accessories",
    children: [
      { label: "Timers", href: "/category/accessories/timers" },
      { label: "Lubes", href: "/category/accessories/lubes" },
      { label: "Mats", href: "/category/accessories/mats" },
      { label: "Bags & Cases", href: "/category/accessories/bags" },
    ],
  },
  {
    label: "Bundles",
    href: "/category/bundles",
  },
  {
    label: "Puzzles",
    href: "/category/puzzles",
    children: [
      { label: "Mirror Cubes", href: "/category/puzzles/mirror-cubes" },
      { label: "Skewb", href: "/category/puzzles/skewb" },
      { label: "Megaminx", href: "/category/puzzles/megaminx" },
      { label: "Pyraminx", href: "/category/puzzles/pyraminx" },
    ],
  },
];

export const footerNavigation = {
  shop: [
    { label: "All Cubes", href: "/shop" },
    { label: "3x3 Cubes", href: "/category/3x3-cubes" },
    { label: "Big Cubes", href: "/category/big-cubes" },
    { label: "Smart Cubes", href: "/category/smart-cubes" },
    { label: "Accessories", href: "/category/accessories" },
    { label: "Bundles", href: "/category/bundles" },
    { label: "Puzzles", href: "/category/puzzles" },
  ],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "Shipping Info", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "Track Order", href: "/track-order" },
    { label: "FAQ", href: "/faq" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Story", href: "/our-story" },
    { label: "Wholesale", href: "/wholesale" },
    { label: "Club Registration", href: "/club" },
  ],
};
