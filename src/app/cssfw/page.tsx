import Image from "next/image";
import ProjectCard from "@/components/ProjectCard";
import pinkClubPreview from "../../../public/PinkClub.png";
import feedScreenshot from "../../../public/pink1.jpg";
import profileScreenshot from "../../../public/pink2.jpg";

export default function CssfwPage() {
  return (
    <main className="mx-auto w-full max-w-350 px-5 pt-36 pb-24 sm:px-10">
      <h1 className="mb-10 font-heading text-5xl font-medium text-heading">
        CSS Framework Page
      </h1>
      <ProjectCard
        title="Pink Club"
        image={
          <Image
            src={pinkClubPreview}
            alt="Screenshot of Pink Club"
            sizes="(min-width: 768px) 600px, 100vw"
            className="h-auto w-full rounded-md border border-border"
          />
        }
      >
        <p>A project showcasing my CSS framework skills, Tailwind CSS.</p>
        <p>
          Built with a custom CSS framework to demonstrate responsive design,
          component styling, and layout techniques. All by only using the color
          pink, I call it a study in Pink.
        </p>
        <p className="flex flex-wrap gap-2">
          <a
            href="https://groanita.github.io/CSS_FW/"
            className="inline-block whitespace-nowrap rounded-lg border border-link px-6 py-3 font-medium text-link transition-colors hover:bg-link hover:text-button-text"
          >
            Visit the site
          </a>
          <a
            href="https://github.com/GroAnita/CSS_FW"
            className="inline-block whitespace-nowrap rounded-lg border border-link px-6 py-3 font-medium text-link transition-colors hover:bg-link hover:text-button-text"
          >
            View the code <span aria-hidden="true">↗</span>
          </a>
        </p>
      </ProjectCard>

      <section
        aria-labelledby="closer-look"
        className="mx-auto mt-24 max-w-4xl"
      >
        <h2
          id="closer-look"
          className="font-heading text-4xl font-medium text-heading"
        >
          A closer look
        </h2>
        <div className="mt-10 space-y-16">
          <figure>
            <Image
              src={feedScreenshot}
              alt="Pink Club feed with a row of members, a search field and posts"
              sizes="(min-width: 896px) 896px, 100vw"
              className="h-auto w-full rounded-md border border-border"
            />
            <figcaption className="mt-4 font-body text-xl text-text">
              The feed, with search, sorting and posts from other members.
              <p className="font-heading text-3xl text-heading">
                Share your day in pink.
              </p>
            </figcaption>
          </figure>
          <figure>
            <Image
              src={profileScreenshot}
              alt="Pink Club profile page with a photo, follower counts and a bio"
              sizes="(min-width: 896px) 896px, 100vw"
              className="h-auto w-full rounded-md border border-border"
            />
            <figcaption className="mt-4 font-body text-xl text-text">
              The profile page, with followers, social links and a short bio.
              <p className="font-heading text-3xl text-heading">
                Get to know the members.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>
    </main>
  );
}
