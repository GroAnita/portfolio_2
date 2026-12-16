import type { ReactNode } from "react";

type ProjectCardProps = {
  title: string;
  image: ReactNode;
  children: ReactNode;
};

export default function ProjectCard({
  title,
  image,
  children,
}: ProjectCardProps) {
  return (
    <article className="grid items-center gap-10 border-2 border-border bg-surface p-6 sm:p-10 md:grid-cols-2 lg:gap-16">
      <div className="w-full ">{image}</div>
      <div>
        <h3 className="font-heading text-4xl font-medium text-heading sm:text-5xl">
          {title}
        </h3>
        <div className="mt-8 space-y-5 font-light wrap-break-word text-text sm:text-lg">
          {children}
        </div>
      </div>
    </article>
  );
}
