import Image from "next/image";
import Link from "next/link";
import heroImage from "../../public/plum-desk-hero.webp";

const buttonStyles =
  "rounded-lg border px-6 py-3 text-base font-medium transition-colors";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col items-center justify-center px-5 pt-32 pb-24 text-center">
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover object-left sm:object-center"
      />
      {/* Fades the photo into the page background */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-background to-transparent"
      />

      <h1 className="font-heading text-5xl leading-none font-medium text-text sm:text-7xl lg:text-8xl">
        Frontend developer
        <em className="block text-heading">&amp; curious creator.</em>
      </h1>
      <p className="mt-5 font-heading text-2xl font-medium text-text sm:text-3xl lg:text-4xl">
        Thoughtful digital experiences, inspired by everyday life
      </p>

      <div className="mt-12 flex flex-wrap justify-center gap-5 sm:gap-10">
        <a
          href="#work"
          className={`${buttonStyles} border-transparent bg-button-background text-button-text hover:bg-button-hover`}
        >
          Explore my work
        </a>
        <Link
          href="/about"
          className={`${buttonStyles} border-link text-link hover:bg-link hover:text-button-text`}
        >
          A little about me
        </Link>
      </div>

      <a
        href="#work"
        className="mt-20 flex flex-col items-center gap-6 text-sm font-semibold tracking-widest text-text uppercase transition-colors hover:text-link"
      >
        Scroll to explore
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className="size-9 fill-none stroke-decoration stroke-3"
        >
          <path d="M16 2v27M3 16l13 13 13-13" />
        </svg>
      </a>
    </section>
  );
}
