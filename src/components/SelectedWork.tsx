import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto w-full max-w-300 scroll-mt-8 px-5 py-24 lg:pt-48 lg:pb-64"
    >
      <p className="font-medium tracking-widest text-text uppercase">
        Selected work
      </p>
      <h2
        id="work-heading"
        className="mt-3 font-heading text-4xl font-medium text-heading sm:text-5xl"
      >
        A few things I have built
      </h2>

      <div className="mt-10 grid gap-10">
        {projects.map(({ title, href, preview, description }) => (
          <ProjectCard
            key={title}
            title={title}
            image={
              <Link href={href} className="block">
                <Image
                  src={preview}
                  alt={`More about ${title}`}
                  sizes="(min-width: 768px) 520px, 100vw"
                  className="h-auto w-full rounded-md border border-border"
                />
              </Link>
            }
          >
            {description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <Link
                href={href}
                className="underline-offset-4 transition-colors hover:text-link hover:underline"
              >
                More about this project
              </Link>
            </p>
          </ProjectCard>
        ))}
      </div>
    </section>
  );
}
