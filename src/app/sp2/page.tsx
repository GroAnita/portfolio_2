import Image from "next/image";
import ProjectCard from "@/components/ProjectCard";
import lemonBidsPreview from "../../../public/LemonBids.png";
import listingsScreenshot from "../../../public/lemonbids2.jpg";
import profileScreenshot from "../../../public/lemonbid3.jpg";

export default function Sp2Page() {
  return (
    <main className="mx-auto w-full max-w-350 px-5 pt-36 pb-24 sm:px-10">
      <h1 className="mb-10 font-heading text-5xl font-medium text-heading">
        Semester Project 2 Page
      </h1>
      <ProjectCard
        title="LemonBids"
        image={
          <Image
            src={lemonBidsPreview}
            alt="Screenshot of LemonBids"
            sizes="(min-width: 768px) 600px, 100vw"
            className="h-auto w-full rounded-md border border-border"
          />
        }
      >
        <p>
          An auction site where users can create listings, place bids and manage
          their profile.
        </p>
        <p>
          Built with vanilla JavaScript, Tailwind CSS and Vite as a semester
          project at Noroff.
        </p>
        <p className="flex flex-wrap gap-2">
          <a
            href="https://groanita.github.io/SP_2/"
            className="inline-block whitespace-nowrap rounded-lg border border-link px-6 py-3 font-medium text-link transition-colors hover:bg-link hover:text-button-text"
          >
            Visit the site
          </a>
          <a
            href="https://github.com/GroAnita/SP_2"
            className="inline-block whitespace-nowrap rounded-lg border border-link px-6 py-3 font-medium text-link transition-colors hover:bg-link hover:text-button-text"
          >
            View the code <span aria-hidden="true">↗</span>
          </a>
        </p>
      </ProjectCard>

      <section
        aria-labelledby="closer-look"
        className="mx-auto mt-24 max-w-5xl"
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
              src={listingsScreenshot}
              alt="LemonBids listings page with a grid of auctions"
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="h-auto w-full rounded-md border border-border"
            />
            <figcaption className="mt-4 font-body text-xl text-text">
              All listings, with the highest bid and time left on each one.
              <p className="font-heading text-3xl text-heading">
                Sell your items easily.
              </p>
            </figcaption>
          </figure>
          <figure>
            <Image
              src={profileScreenshot}
              alt="LemonBids profile page with user details and buttons for listings and bids"
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="h-auto w-full rounded-md border border-border"
            />
            <figcaption className="mt-4 font-body text-xl text-text">
              The profile page, where users create listings and find their own
              bids.
              <p className="font-heading text-3xl text-heading">
                Manage your profile and listings efficiently.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>
    </main>
  );
}
