import type { StaticImageData } from "next/image";
import bookcollectionPreview from "../../public/bookcollection-preview.png";
import everythingStorePreview from "../../public/TheEveryThingStore.png";
import lemonBidsPreview from "../../public/LemonBids.png";
import pinkClubPreview from "../../public/PinkClub.png";

type Project = {
  title: string;
  url: string;
  preview: StaticImageData;
  /** One string per paragraph */
  description: string[];
};

export const projects: Project[] = [
  {
    title: "The Bookcollection app",
    url: "https://bookcollection.app",
    preview: bookcollectionPreview,
    description: [
      "My personal project that is now out on App Store and Google Play.",
      "Can also be used on the webpage.",
      "Made for book lovers by another book lover",
    ],
  },
  {
    title: "LemonBids",
    url: "https://groanita.github.io/SP_2/",
    preview: lemonBidsPreview,
    description: [
      "An auction site where users can create listings, place bids and manage their profile.",
      "Built with vanilla JavaScript, Tailwind CSS and Vite as a semester project at Noroff.",
    ],
  },
  {
    title: "The Everything Store",
    url: "https://jsf-ca-black.vercel.app",
    preview: everythingStorePreview,
    description: [
      "An online shop with product search, product pages and a shopping cart.",
      "My introduction to Next.js, built with React, TypeScript and Tailwind CSS as a school project at Noroff.",
    ],
  },
  {
    title: "Pink Club",
    url: "https://groanita.github.io/CSS_FW/",
    preview: pinkClubPreview,
    description: [
      "A playful, pink-themed social media site with a focus on clean UI and accessibility.",
      "Built with HTML, Tailwind CSS and vanilla JavaScript.",
    ],
  },
];
