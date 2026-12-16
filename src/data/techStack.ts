type Tech = {
  name: string;
  icon: string; // file in public/tech
  favourite?: boolean;
};

type TechGroup = {
  title: string;
  items: Tech[];
};

export const techStack: TechGroup[] = [
  {
    title: "The building blocks",
    items: [
      { name: "HTML5", icon: "/tech/html5.svg" },
      { name: "CSS3", icon: "/tech/css3.svg" },
      { name: "JavaScript", icon: "/tech/javascript.svg" },
      { name: "TypeScript", icon: "/tech/typescript.svg" },
    ],
  },
  {
    title: "The usual suspects",
    items: [
      { name: "React", icon: "/tech/react.svg", favourite: true },
      { name: "Next.js", icon: "/tech/nextjs.svg" },
      { name: "Tailwind CSS", icon: "/tech/tailwindcss.svg" },
      { name: "Supabase", icon: "/tech/supabase.svg" },
    ],
  },
  {
    title: "My partners in crime",
    items: [
      { name: "Figma", icon: "/tech/figma.svg" },
      { name: "GitHub", icon: "/tech/github.svg" },
      { name: "VS Code", icon: "/tech/vscode.svg" },
      { name: "Vercel", icon: "/tech/vercel.svg" },
    ],
  },
];
