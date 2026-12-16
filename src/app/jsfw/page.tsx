import Image from "next/image";
import ProjectCard from "@/components/ProjectCard";
import everythingStorePreview from "../../../public/TheEveryThingStore.png";
import productScreenshot from "../../../public/everything1.jpg";
import suggestionsScreenshot from "../../../public/everything2.jpg";

export default function JsfwPage() {
  return (
    <main className="mx-auto w-full max-w-350 px-5 pt-36 pb-24 sm:px-10">
      <h1 className="mb-10 font-heading text-5xl font-medium text-heading">
        JavaScript Frameworks Page
      </h1>
      <ProjectCard
        title="The Everything Store"
        image={
          <Image
            src={everythingStorePreview}
            alt="Screenshot of The Everything Store"
            sizes="(min-width: 768px) 600px, 100vw"
            className="h-auto w-full rounded-md border border-border"
          />
        }
      >
        <p>
          An online shop with product search, product pages and a shopping cart.
        </p>
        <p>
          My introduction to Next.js, built with React, TypeScript and Tailwind
          CSS as a school project at Noroff.
        </p>
        <p className="flex flex-wrap gap-2">
          <a
            href="https://jsf-ca-black.vercel.app"
            className="inline-block whitespace-nowrap rounded-lg border border-link px-6 py-3 font-medium text-link transition-colors hover:bg-link hover:text-button-text"
          >
            Visit the site
          </a>
          <a
            href="https://github.com/GroAnita/JSF_CA"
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
              src={productScreenshot}
              alt="The Everything Store product page for gold headphones, with price and reviews"
              sizes="(min-width: 896px) 896px, 100vw"
              className="h-auto w-full rounded-md border border-border"
            />
            <figcaption className="mt-4 font-body text-xl text-text">
              The product page, with the discount, price and customer reviews.
              <p className="font-heading text-3xl text-heading">
                See what you are getting.
              </p>
            </figcaption>
          </figure>
          <figure>
            <Image
              src={suggestionsScreenshot}
              alt="Three suggested products with prices, ratings and add to cart buttons"
              sizes="(min-width: 896px) 896px, 100vw"
              className="h-auto w-full rounded-md border border-border"
            />
            <figcaption className="mt-4 font-body text-xl text-text">
              Suggested products, ready to add straight to the cart.
              <p className="font-heading text-3xl text-heading">
                Find something extra.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>
    </main>
  );
}
