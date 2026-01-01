import type { Testimonial } from "@/types";

// Placeholder avatar images
const avatar1 = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80";
const avatar2 = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80";
const avatar3 = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=80";
const avatar4 = "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80";
const avatar5 = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80";
const avatar6 = "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&q=80";

export const testimonials: Testimonial[] = [
  {
    id: "1",
    content: "The GAN 14 completely transformed my solving. Achieved my first sub-10 within a week! The magnetic strength is exactly where it needs to be for high-speed solves.",
    author: "Marcus V.",
    role: "Professional Cuber",
    rating: 5,
    avatar: avatar1,
    verified: true,
  },
  {
    id: "2",
    content: "Stunning design and performance. SpeedCubeHub has become my go-to store for all my competition needs. Same-day delivery in Dubai was incredible.",
    author: "Elena K.",
    role: "Speedcube Enthusiast",
    rating: 5,
    avatar: avatar2,
    verified: true,
  },
  {
    id: "3",
    content: "The attention to detail in these cubes is remarkable. Fast shipping and premium packaging. Finally found a store that understands speedcubers. The selection is unmatched!",
    author: "David R.",
    role: "Collector",
    rating: 5,
    avatar: avatar3,
    verified: true,
  },
  {
    id: "4",
    content: "Best customer service I've experienced. They helped me choose the perfect cube for my skill level. The GAN 356 M is buttery smooth!",
    author: "Sarah M.",
    role: "Beginner Cuber",
    rating: 5,
    avatar: avatar4,
    verified: true,
  },
  {
    id: "5",
    content: "I've ordered from many stores worldwide, but SpeedCubeHub's UAE delivery is unbeatable. Got my order the same day! Will definitely be back.",
    author: "Ahmed K.",
    role: "Competition Cuber",
    rating: 5,
    avatar: avatar5,
    verified: true,
  },
  {
    id: "6",
    content: "The smart cube changed how I practice. The app integration is seamless and the tracking accuracy is incredible. Highly recommend for serious cubers.",
    author: "James L.",
    role: "Tech Enthusiast",
    rating: 5,
    avatar: avatar6,
    verified: true,
  },
];
