import Image from "next/image";
import odinSticker from "../../public/kitty-black-sitting.png";
import monsSticker from "../../public/kitty-ginger-sitting.png";
import ContactForm from "./ContactForm";

const email = "hello@nestundigital.no";

const profiles = [
  { label: "GitHub", href: "https://github.com/GroAnita" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gro-anita-brathen-2a0513154/",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto grid w-full max-w-350 scroll-mt-8 items-center lg:scroll-mt-0 gap-x-16 gap-y-44 px-5 pt-24 pb-24 sm:px-10 lg:grid-cols-[4fr_5fr] lg:pt-56"
    >
      {/* Left: text and links */}
      <div>
        <p className="text-sm font-medium tracking-[0.2em] text-text uppercase">
          Get in touch
        </p>
        <h2
          id="contact-heading"
          className="mt-8 font-heading text-5xl leading-none font-medium text-text sm:text-7xl xl:text-8xl"
        >
          Let’s talk
          <em className="block text-heading">over coffee.</em>
        </h2>
        <p className="mt-8 max-w-md text-lg font-light text-text xl:text-xl">
          Have a project in mind, a job opportunity, or a book I absolutely have
          to read?
        </p>
        <a
          href={`mailto:${email}`}
          className="mt-8 inline-block border-b-2 border-link pb-1 font-medium text-link transition-colors hover:text-text sm:text-xl"
        >
          {email} <span aria-hidden="true">↗</span>
        </a>
        <ul className="mt-10 flex gap-10">
          {profiles.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="transition-colors hover:text-link">
                {label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: form with Mons and Odin sitting on top */}
      <div className="relative">
        <div className="absolute right-4 bottom-full flex items-end sm:right-10">
          <div className="mr-1 mb-14 font-handwriting text-2xl text-heading sm:text-3xl">
            <p className="-rotate-6">Inbox supervisors</p>
            <svg
              aria-hidden="true"
              viewBox="0 0 60 40"
              className="ml-auto h-10 w-15 fill-none stroke-current stroke-2"
            >
              <path d="M10 4c4 18 18 26 42 26M42 21l11 9-12 7" />
            </svg>
          </div>
          <Image
            src={monsSticker}
            alt="Mons, an orange and white cat"
            className="w-24 translate-y-[7%] sm:w-32"
          />
          <Image
            src={odinSticker}
            alt="Odin, a black cat"
            className="w-24 translate-y-[5%] drop-shadow-[0_0_6px_#c9a9b8] sm:w-32"
          />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
