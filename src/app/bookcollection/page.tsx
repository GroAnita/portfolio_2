import Image from "next/image";
import ProjectCard from "@/components/ProjectCard";
import bookcollectionPreview from "../../../public/bookcollection-preview.png";
import homeScreenshot from "../../../public/bc1.jpg";
import shelfScreenshot from "../../../public/bc2.jpg";
import tierListScreenshot from "../../../public/bc3.jpg";
import battlesScreenshot from "../../../public/bc4.jpg";
import challengesScreenshot from "../../../public/bc5.jpg";
import themesScreenshot from "../../../public/bc6.jpg";

const screenshots = [
  {
    src: homeScreenshot,
    alt: "Book Collection home screen with reading streak, reading goal and shelf search",
    caption: "The home screen, with your streak, reading goal and shelf.",
    tagline: "What are we reading today?",
  },
  {
    src: shelfScreenshot,
    alt: "A wooden bookshelf with book spines, flowers and cats sitting on top",
    caption: "Your books on a shelf, with cats to keep them company.",
    tagline: "A shelf with personality.",
  },
  {
    src: tierListScreenshot,
    alt: "A tier list with book covers ranked from Super to D",
    caption: "Tier lists for ranking your books, ready to share.",
    tagline: "Rank your favourites.",
  },
  {
    src: battlesScreenshot,
    alt: "The Battles page with Book of the Year and a form for starting a new battle",
    caption: "Battles, where you pick between two books at a time.",
    tagline: "Let the books fight it out.",
  },
  {
    src: challengesScreenshot,
    alt: "Reading challenges shown as bingo cards with progress",
    caption: "Bingo cards with reading prompts, alone or with a book club.",
    tagline: "Try something new.",
  },
  {
    src: themesScreenshot,
    alt: "Theme picker with colour themes such as Cozy, Dark Academia and Forest",
    caption: "Everyday and seasonal themes that change the whole look.",
    tagline: "Make it yours.",
  },
];

export default function BookcollectionPage() {
  return (
    <main className="mx-auto w-full max-w-350 px-5 pt-36 pb-24 sm:px-10">
      <h1 className="mb-10 font-heading text-5xl font-medium text-heading">
        Bookcollection Page
      </h1>
      <ProjectCard
        title="The Bookcollection app"
        image={
          <Image
            src={bookcollectionPreview}
            alt="Screenshot of The Bookcollection app"
            sizes="(min-width: 768px) 600px, 100vw"
            className="h-auto w-full rounded-md border border-border"
          />
        }
      >
        <p>My personal project that is now out on App Store and Google Play.</p>
        <p>Can also be used on the webpage.</p>
        <p>Made for book lovers by another book lover.</p>
        <p className="flex flex-wrap gap-2">
          <a
            href="https://bookcollection.app"
            className="inline-block whitespace-nowrap rounded-lg border border-link px-6 py-3 font-medium text-link transition-colors hover:bg-link hover:text-button-text"
          >
            Visit the site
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
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 sm:gap-x-10 sm:gap-y-16 lg:grid-cols-3">
          {screenshots.map(({ src, alt, caption, tagline }) => (
            <figure key={tagline}>
              <Image
                src={src}
                alt={alt}
                sizes="(min-width: 1024px) 320px, 50vw"
                className="h-auto w-full rounded-2xl border border-border"
              />
              <figcaption className="mt-4 font-body text-base text-text sm:text-xl">
                {caption}
                <p className="font-heading text-2xl text-heading sm:text-3xl">
                  {tagline}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
