import Image from "next/image";

const categories: string[] = [
  "Breakfast",
  "Lunch",
  "Snacks",
  "Dinner",
  "Drinks",
  "Desserts",
];

export default function Home() {
  return (
    <>
      <header className="flex items-center gap-2 px-[7%] py-5">
        <Image
          src="/images/bowl.svg"
          alt=""
          width={40}
          height={40}
        />

        <span className="font-display text-3xl font-bold">
          Flavorly
        </span>
      </header>

      <main>
        <section className="hero">
          <div className="intro px-[7%] pt-10 text-center md:py-[8vw] md:text-left">
            <h1 className="font-display text-[clamp(2.3rem,5.4vw,6rem)] leading-tight font-semibold tracking-tight">
              What are we
              <br />
              cooking <span className="text-rust">today?</span>
            </h1>

            <p className="mx-auto my-6 max-w-sm text-lg md:mx-0 md:max-w-[39vw]">
              Find a recipe you’ll love, from quick bites to slow
              Sunday dinners.
            </p>

            <a
              href="#categories"
              className="inline-block rounded-full bg-forest px-6 py-3 font-semibold text-white transition duration-300 ease-in-out hover:bg-rust motion-safe:hover:-translate-y-[2px]"
            >
              Browse categories
            </a>
          </div>
        </section>
        <section id="categories" className="px-[7%] py-12">
          <h2 className="font-display text-3xl font-semibold">
            Browse by category
          </h2>

          <ul className="mt-8 grid grid-cols-3 gap-5 md:grid-cols-6">
            {categories.map((name) => (
              <li
                key={name}
                className="text-center font-semibold"
              >
                <Image
                  src={`/images/${name.toLowerCase()}.webp`}
                  alt=""
                  width={120}
                  height={120}
                  className="mx-auto mb-3 mix-blend-multiply transition-transform duration-300 ease-in-out motion-safe:hover:scale-[1.08]"
                />

                {name}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}