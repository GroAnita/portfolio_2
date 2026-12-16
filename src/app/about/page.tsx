import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TechStack from "@/components/TechStack";
import TapedPhoto from "@/components/TapedPhoto";
import catPhoto from "../../../public/mons.webp";
import odinSticker from "../../../public/kitty-black-sitting.png";
import monsSticker from "../../../public/kitty-ginger-sitting.png";
import deskPhoto from "../../../public/workwithaview.webp";

export const metadata: Metadata = {
  title: "About | GAB",
};

export default function AboutPage() {
  return (
    <div className="relative overflow-x-clip">
      <main>
        <div className="mx-auto grid min-h-svh w-full max-w-350 items-center gap-16 px-5 pt-36 pb-36 sm:px-10 lg:grid-cols-[5fr_7fr] lg:gap-12">
          {/* Left: text */}
          <section>
            <p className="text-sm font-medium tracking-[0.2em] text-text uppercase">
              A little about me
            </p>
            <h1 className="mt-8 font-heading text-5xl leading-none font-medium text-text sm:text-6xl xl:text-7xl">
              Hi, I’m Gro Anita.
              <em className="block text-heading">Curiosity won.</em>
            </h1>
            <div className="mt-8 max-w-lg space-y-5 text-lg font-light text-text xl:text-xl">
              <p>
                I’m a frontend developer based in Norway. I tend to turn my
                hobbies into apps.
              </p>
              <p>
                I wanted a place to keep track of my books. A few too many late
                nights later, I’d built Bookcollection.
              </p>
            </div>
            <section
              aria-label="Call to action"
              className="mt-10 flex flex-wrap gap-2"
            >
              <Link
                href="/#work"
                className="inline-block whitespace-nowrap rounded-lg border border-link px-6 py-3 font-medium text-link transition-colors hover:bg-link hover:text-button-text"
              >
                Explore my work <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="#tech"
                className="inline-block whitespace-nowrap rounded-lg border border-link px-6 py-3 font-medium text-link transition-colors hover:bg-link hover:text-button-text"
              >
                My Tech Stack <span aria-hidden="true">↗</span>
              </Link>
            </section>
          </section>

          {/* Right: photos */}
          <section aria-label="Photos" className="relative pb-24 lg:pr-20">
            <TapedPhoto
              src={deskPhoto}
              alt="A person coding at a desk by a window, with a snowy farm outside"
              sizes="(min-width: 1024px) 700px, 100vw"
              className="relative w-[92%] -rotate-4"
              imageClassName="aspect-5/4"
            />
            <TapedPhoto
              src={catPhoto}
              alt="An orange and white cat sitting on a log under a blue sky"
              sizes="(min-width: 1024px) 250px, 35vw"
              className="absolute right-0 bottom-0 w-[36%] rotate-12"
              imageClassName="aspect-4/5"
              polaroid
            />
            {/* Handwritten note and arrow, hidden on small screens */}
            <div className="absolute right-0 bottom-[calc(36%+8rem)] hidden font-handwriting text-3xl text-heading lg:block">
              <p className="-rotate-6">My first love</p>
              <svg
                aria-hidden="true"
                viewBox="0 0 40 80"
                className="ml-auto h-20 w-10 fill-none stroke-current stroke-2"
              >
                <path d="M22 4c16 24 12 48-10 68M11 58l1 14 13-5" />
              </svg>
            </div>
          </section>
        </div>

        {/* My cats Mons and Odin sitting on the line */}
        <div className="relative mx-5 sm:mx-7">
          <div className="absolute bottom-0 left-2 flex items-end gap-2 sm:left-8">
            <Image
              src={monsSticker}
              alt="Mons, an orange and white cat"
              className="w-24 translate-y-[7%] sm:w-28"
            />
            <Image
              src={odinSticker}
              alt="Odin, a black cat"
              className="w-24 translate-y-[5%] drop-shadow-[0_0_6px_#c9a9b8] sm:w-28"
            />
          </div>
          <hr className="border-border" />
        </div>

        {/* More text below the line */}
        <section className="mx-auto w-full max-w-350 px-5 py-20 sm:px-10">
          <h2 className="font-heading text-5xl font-medium text-body sm:text-5xl">
            Meet the <p className="font-heading text-heading inline">QA</p>{" "}
            Team{" "}
          </h2>
          <div className="mt-8 max-w-2xl space-y-5 text-lg font-light xl:text-xl">
            <p className="text-heading font-body">
              They mostly test the keyboard and mouse interactions in our apps.
            </p>
          </div>
        </section>

        <hr className="mx-5 border-border sm:mx-7" />

        <TechStack />
      </main>
    </div>
  );
}
