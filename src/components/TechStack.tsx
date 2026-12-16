import { techStack } from "@/data/techStack";
import TechCard from "./TechCard";

export default function TechStack() {
  return (
    <section
      id="tech"
      aria-labelledby="tech-heading"
      className="mx-auto w-full max-w-350 scroll-mt-16 px-5 py-20 sm:px-10"
    >
      <p className="text-sm font-medium tracking-[0.2em] text-text uppercase">
        My tech stack
      </p>
      <h2
        id="tech-heading"
        className="mt-5 font-heading text-5xl font-medium text-text sm:text-6xl"
      >
        Behind the <em className="text-heading">scenes.</em>
      </h2>
      <p className="mt-3 text-lg text-text xl:text-xl">
        The things I use to make things.
      </p>

      <div className="mt-14 space-y-12">
        {techStack.map(({ title, items }, index) => (
          <div
            key={title}
            className="grid items-start gap-6 lg:grid-cols-[260px_1fr] lg:gap-8"
          >
            <div>
              <p
                aria-hidden="true"
                className="font-heading text-2xl text-heading italic"
              >
                0{index + 1}
              </p>
              <h3 className="font-heading text-3xl leading-tight font-medium text-text lg:max-w-52 lg:text-4xl">
                {title}
              </h3>
              {items.some((item) => item.favourite) && <FavouriteNote />}
            </div>
            <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {items.map((item) => (
                <TechCard key={item.name} {...item} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Handwritten note with an arrow to the first card, hidden on small screens */
function FavouriteNote() {
  return (
    <div className="mt-2 hidden items-center gap-1 whitespace-nowrap text-heading lg:flex">
      <p className="-rotate-3 font-handwriting text-2xl">
        Yes, I have favourites
      </p>
      <svg
        aria-hidden="true"
        viewBox="0 0 70 40"
        className="h-10 w-[70px] shrink-0 fill-none stroke-current stroke-2"
      >
        <path d="M3 28c22 10 46 2 62-20M52 10l13-2 1 13" />
      </svg>
    </div>
  );
}
