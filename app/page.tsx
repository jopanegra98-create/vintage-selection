import Image from "next/image";

const products = [
  {
    number: "01",
    name: "Selected piece 01",
    detail: "VINTAGE · ONE OF ONE",
    image: "/images/product-1.jpg",
  },
  {
    number: "02",
    name: "Selected piece 02",
    detail: "ARCHIVE SELECTION",
    image: "/images/product-2.jpg",
  },
  {
    number: "03",
    name: "Selected piece 03",
    detail: "CURATED VINTAGE",
    image: "/images/product-3.jpg",
  },
  {
    number: "04",
    name: "Selected piece 04",
    detail: "VINTAGE · ONE OF ONE",
    image: "/images/product-4.jpg",
  },
];

export default function Home() {
  return (
    <main className="bg-[#f0ede6] text-[#171512]">
      <section className="relative min-h-screen overflow-hidden">
        <nav className="absolute left-0 top-0 z-20 flex w-full items-center justify-between px-6 py-6 md:px-10">
          <a
            href="#top"
            className="text-sm font-semibold uppercase tracking-[0.2em]"
          >
            Vintage Selection
          </a>

          <div className="hidden items-center gap-8 text-[11px] uppercase tracking-[0.18em] md:flex">
            <a href="#shop">Shop</a>
            <a href="#story">Story</a>
            <a href="#visit">Visit</a>
          </div>

          <a
            href="https://www.vintageselection.pl/shop-1"
            target="_blank"
            rel="noreferrer"
            className="text-[11px] uppercase tracking-[0.18em]"
          >
            Online shop ↗
          </a>
        </nav>

        <div id="top" className="grid min-h-screen lg:grid-cols-2">
          <div className="relative order-2 flex flex-col justify-end px-6 pb-10 pt-32 md:px-10 lg:order-1 lg:pb-12">
            <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-black/45">
              Poznań · Jeżyce
            </p>

            <h1 className="max-w-4xl font-serif text-[clamp(4.4rem,9vw,9rem)] leading-[0.78] tracking-[-0.07em]">
              Curated
              <br />
              pieces from
              <br />
              another time.
            </h1>

            <div className="mt-10 flex max-w-xl gap-5 border-t border-black/20 pt-5">
              <p className="max-w-md text-sm leading-6 text-black/55">
                Selected vintage clothing, natural fabrics and one-of-one
                pieces chosen for their character, quality and story.
              </p>
            </div>
          </div>

          <div className="relative order-1 min-h-[60vh] lg:order-2 lg:min-h-screen">
            <Image
              src="/images/hero.jpg"
              alt="Vintage fashion editorial"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/5" />

            <div className="absolute bottom-6 right-6 text-[10px] uppercase tracking-[0.2em] text-white">
              Vintage Selection · Poznań
            </div>
          </div>
        </div>
      </section>

      <section
        id="shop"
        className="border-t border-black/15 px-6 py-24 md:px-10 md:py-32"
      >
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-black/40">
                01 — New arrivals
              </p>

              <h2 className="font-serif text-[clamp(3.8rem,8vw,8rem)] leading-[0.8] tracking-[-0.06em]">
                Selected
                <br />
                now.
              </h2>
            </div>

            <a
              href="https://www.vintageselection.pl/shop-1"
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-[0.2em] underline underline-offset-8"
            >
              View all pieces ↗
            </a>
          </div>

          <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => (
              <article key={product.name} className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-black/5">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.025]"
                  />

                  <div className="absolute left-4 top-4 text-[9px] uppercase tracking-[0.2em] text-white">
                    0{index + 1}
                  </div>
                </div>

                <div className="mt-4 border-t border-black/15 pt-4">
                  <h3 className="font-serif text-2xl tracking-[-0.03em]">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-black/45">
                    {product.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="story"
        className="grid min-h-screen border-t border-black/15 lg:grid-cols-2"
      >
        <div className="relative min-h-[70vh]">
          <Image
            src="/images/editorial.jpg"
            alt="Vintage fashion editorial"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between bg-[#1d1b18] px-6 py-16 text-[#f0ede6] md:px-10 md:py-20 lg:p-16">
          <div className="flex justify-between border-b border-white/15 pb-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
              02 — Story
            </p>

            <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
              Second life
            </p>
          </div>

          <div className="my-20">
            <h2 className="font-serif text-[clamp(4rem,7vw,8rem)] leading-[0.8] tracking-[-0.06em]">
              Pieces
              <br />
              worth
              <br />
              keeping.
            </h2>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <p className="max-w-sm text-base leading-7">
                Vintage Selection is built around carefully chosen pieces with
                character, history and quality that survives trends.
              </p>

              <p className="max-w-sm text-sm leading-6 text-white/50">
                Natural fabrics, unique details and garments that deserve a
                second life — curated for people who want something less
                obvious.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 border-t border-white/15 pt-7 sm:grid-cols-4">
            {["Merino", "Cashmere", "Silk", "Leather"].map((item) => (
              <p
                key={item}
                className="border-white/10 py-3 text-[10px] uppercase tracking-[0.2em] text-white/45 sm:border-r sm:last:border-r-0"
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/15 px-6 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-black/40">
            03 — Philosophy
          </p>

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-serif text-[clamp(4rem,9vw,10rem)] leading-[0.78] tracking-[-0.07em]">
                Unique pieces.
                <br />
                Natural
                <br />
                materials.
              </h2>
            </div>

            <div className="flex items-end lg:col-span-4">
              <p className="max-w-md text-sm leading-7 text-black/55">
                A slower approach to fashion. Fewer pieces, better materials
                and clothing selected to stay relevant long after the season
                ends.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="visit"
        className="border-t border-black/15 bg-[#d9d2c6] px-6 py-24 md:px-10 md:py-32"
      >
        <div className="mx-auto max-w-[1600px]">
          <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-black/40">
            04 — Visit
          </p>

          <div className="grid gap-16 lg:grid-cols-2">
            <h2 className="font-serif text-[clamp(4rem,9vw,9rem)] leading-[0.78] tracking-[-0.07em]">
              See it.
              <br />
              Feel it.
              <br />
              Try it.
            </h2>

            <div className="flex flex-col justify-end">
              <div className="grid gap-10 border-t border-black/20 pt-7 sm:grid-cols-2">
                <div>
                  <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-black/40">
                    Address
                  </p>

                  <p className="font-serif text-2xl leading-8">
                    Wawrzyniaka 28/30
                    <br />
                    Poznań · Jeżyce
                  </p>
                </div>

                <div>
                  <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-black/40">
                    Contact
                  </p>

                  <p className="text-sm leading-7">
                    +48 669 097 440
                    <br />
                    vintageselectionshop@gmail.com
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Vintage+Selection+Wawrzyniaka+28%2F30+Pozna%C5%84"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-black/25 px-6 py-4 text-[10px] uppercase tracking-[0.2em] transition hover:bg-black hover:text-white"
                >
                  Google Maps ↗
                </a>

                <a
                  href="https://www.vintageselection.pl/shop-1"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-black/25 px-6 py-4 text-[10px] uppercase tracking-[0.2em] transition hover:bg-black hover:text-white"
                >
                  Shop online ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#171512] px-6 py-10 text-[#f0ede6] md:px-10">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-10 border-t border-white/15 pt-8 md:flex-row">
          <div>
            <p className="font-serif text-3xl tracking-[-0.04em]">
              Vintage Selection
            </p>

            <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-white/35">
              Poznań · Poland
            </p>
          </div>

          <div className="text-[10px] uppercase leading-7 tracking-[0.18em] text-white/50 md:text-right">
            <a
              href="https://www.vintageselection.pl/shop-1"
              target="_blank"
              rel="noreferrer"
              className="block transition hover:text-white"
            >
              Online shop ↗
            </a>

            <a
              href="mailto:vintageselectionshop@gmail.com"
              className="block transition hover:text-white"
            >
              Email ↗
            </a>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1600px] justify-between border-t border-white/10 pt-5 text-[9px] uppercase tracking-[0.16em] text-white/25">
          <span>Concept redesign</span>
          <span>2026</span>
        </div>
      </footer>
    </main>
  );
}