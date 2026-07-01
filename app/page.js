import Image from "next/image";

const navItems = ["HOME", "ABOUT", "OUR PRODUCTS", ];

function NavLink({ label, active = false, href = "#" }) {
  return (
    <a
      href={href}
      className={[
        "px-5 py-6 text-sm font-bold uppercase tracking-[0.08em] transition-colors",
        active ? "bg-white text-[#115c4f]" : "text-white hover:bg-white/10",
      ].join(" ")}
    >
      {label}
    </a>
  );
}

const productCards = [
  {
    title: "20W-50 Motor Oil",
    image: "/images/Gemini_Generated_Image_1l3anc1l3anc1l3a.png",
    details: ["Grade: 20W-50", "Best for engine protection", "Smooth daily performance"],
  },
  {
    title: "10W-30 Motor Oil",
    image: "/images/Gemini_Generated_Image_nty1q7nty1q7nty1.png",
    details: ["Grade: 10W-30", "Best for engine protection", "Smooth daily performance"],
  },
  {
    title: "20W-40 Motor Oil",
    image: "/images/WhatsApp Image 2026-06-13 at 10.47.07 AM.jpeg",
    details: ["Grade: 20W-40", "Best for engine protection", "Smooth daily performance"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#eef2ee] text-[#0c1a14]">
      <section className="bg-[#13a28f] text-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-6">
            <a href="#top" className="shrink-0">
              <Image
                src="/images/logo.svg.png"
                alt="Fuel Lubricants logo"
                width={180}
                height={64}
                className="h-14 w-auto object-contain sm:h-16"
              />
            </a>

            <nav className="flex flex-wrap items-stretch justify-start">
              {navItems.map((item) => (
                <NavLink
                  key={item}
                  label={item}
                  active={item === "HOME"}
                  href={item === "ABOUT" ? "#about" : item === "OUR PRODUCTS" ? "#products" : "#"}
                />
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#eef2ee]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{ backgroundImage: "url('/images/WhatsApp%20Image%202026-06-25%20at%2012.44.24.jpeg')" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(19,162,143,0.04),transparent_28%),radial-gradient(circle_at_20%_60%,rgba(19,162,143,0.03),transparent_22%),radial-gradient(circle_at_80%_60%,rgba(17,92,79,0.02),transparent_20%)]" />

        <div className="relative mx-auto min-h-144 max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
          <div className="flex min-h-96 items-center justify-start">
            <div className="max-w-xl rounded-2xl bg-white/10 border border-white/20 px-6 py-10 backdrop-blur-lg sm:px-10 sm:py-12">
              <p className="text-5xl font-black tracking-tight text-black sm:text-6xl lg:text-5xl">FUEL LUBRICANTS</p>
              <p className="mt-2 text-2xl font-medium tracking-[0.24em] text-black sm:text-xl">By Rupali Enterprise</p>

              <div className="mt-8 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-white shadow-[0_0_0_2px_rgba(255,255,255,0.8)]" />
                <span className="h-3 w-3 rounded-full bg-white/70" />
                <span className="h-3 w-3 rounded-full bg-[#f4c20d]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* <div className="rounded-3xl bg-white p-8 shadow-[0_18px_60px_rgba(0,0,0,0.08)] sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#115c4f]">About Fuel Lubricants</p>
            <h2 className="mt-3 text-3xl font-black text-[#0c1a14] sm:text-4xl">How we make our premiumness</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              We focus on quality ingredients, consistent blending, and product presentation that makes every lubricant feel reliable and premium.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-[#eef8f5] p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#115c4f]">Quality</p>
                <p className="mt-2 text-base leading-7 text-slate-700">Carefully selected oil grades and dependable formulation.</p>
              </div>
              <div className="rounded-2xl bg-[#eef8f5] p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#115c4f]">Consistency</p>
                <p className="mt-2 text-base leading-7 text-slate-700">Every pack is built to keep the same smooth performance.</p>
              </div>
              <div className="rounded-2xl bg-[#eef8f5] p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#115c4f]">Trust</p>
                <p className="mt-2 text-base leading-7 text-slate-700">A clear brand identity that customers can recognize easily.</p>
              </div>
            </div>
          </div> */}
          <div
  className="relative overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat p-8 shadow-[0_18px_60px_rgba(0,0,0,0.08)] sm:p-10"
  style={{
    backgroundImage: "url('/images/WhatsApp%20Image%202026-06-25%20at%2012.44.23.jpeg')",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/60"></div>

  {/* Content */}
  <div className="relative z-10">
    <p className="text-sm font-semibold uppercase tracking-[0.32em] text-green-300">
      About Fuel Lubricants
    </p>

    <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
      How we make our premiumness
    </h2>

    <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-200">
      We focus on quality ingredients, consistent blending, and product
      presentation that makes every lubricant feel reliable and premium.
    </p>

    <div className="mt-8 grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl bg-white/10 backdrop-blur-md p-5 border border-white/20">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-green-300">
          Quality
        </p>
        <p className="mt-2 text-base leading-7 text-slate-100">
          Carefully selected oil grades and dependable formulation.
        </p>
      </div>

      <div className="rounded-2xl bg-white/10 backdrop-blur-md p-5 border border-white/20">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-green-300">
          Consistency
        </p>
        <p className="mt-2 text-base leading-7 text-slate-100">
          Every pack is built to keep the same smooth performance.
        </p>
      </div>

      <div className="rounded-2xl bg-white/10 backdrop-blur-md p-5 border border-white/20">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-green-300">
          Trust
        </p>
        <p className="mt-2 text-base leading-7 text-slate-100">
          A clear brand identity that customers can recognize easily.
        </p>
      </div>
    </div>
  </div>
</div>

          {/* <div className="rounded-3xl bg-[#115c4f] p-8 text-white shadow-[0_18px_60px_rgba(0,0,0,0.08)] sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#a6ffe9]">Why Fuel Lubricants</p>
            <h3 className="mt-3 text-3xl font-black sm:text-4xl">Built for performance and clarity</h3>
            <p className="mt-4 text-lg leading-8 text-white/85">
              Fuel Lubricants is presented simply so customers can quickly understand the product, the grade, and the value behind the brand.
            </p>

            <ul className="mt-8 space-y-4 text-base leading-7 text-white/90">
              <li className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#f4c20d]" />
                <span>Reliable lubricant products for everyday engine use.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#f4c20d]" />
                <span>Simple product details that are easy to read and compare.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#f4c20d]" />
                <span>A premium look that matches the brand and product cards.</span>
              </li>
            </ul>
          </div> */}
          <div
  className="relative overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat p-8 text-white shadow-[0_18px_60px_rgba(0,0,0,0.08)] sm:p-10"
  style={{
    backgroundImage: "url('/images/WhatsApp%20Image%202026-06-25%20at%2012.44.25.jpeg')",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/60"></div>

  {/* Content */}
  <div className="relative z-10">
    <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#a6ffe9]">
      Why Fuel Lubricants
    </p>

    <h3 className="mt-3 text-3xl font-black sm:text-4xl">
      Built for performance and clarity
    </h3>

    <p className="mt-4 text-lg leading-8 text-white/85">
      Fuel Lubricants is presented simply so customers can quickly understand
      the product, the grade, and the value behind the brand.
    </p>

    <ul className="mt-8 space-y-4 text-base leading-7 text-white/90">
      <li className="flex gap-3">
        <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#f4c20d]" />
        <span>Reliable lubricant products for everyday engine use.</span>
      </li>

      <li className="flex gap-3">
        <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#f4c20d]" />
        <span>Simple product details that are easy to read and compare.</span>
      </li>

      <li className="flex gap-3">
        <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#f4c20d]" />
        <span>A premium look that matches the brand and product cards.</span>
      </li>
    </ul>
  </div>
</div>
        </div>
      </section>
      {/* Information Section */}

      {/* <section className="mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8 lg:px-12">
        <div className="rounded-3xl bg-white p-8 shadow-[0_18px_60px_rgba(0,0,0,0.08)] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#115c4f]">Fuel Lubricants information</p>
          <h2 className="mt-3 text-3xl font-black text-[#0c1a14] sm:text-4xl">FUEL LUBRICANTS</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Fuel Lubricants offers reliable lubricant products designed to support engine performance, smooth operation, and everyday protection.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-[#eef8f5] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#115c4f]">Focus</p>
              <p className="mt-2 text-base leading-7 text-slate-700">Engine oils and lubricant products.</p>
            </div>
            <div className="rounded-2xl bg-[#eef8f5] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#115c4f]">Purpose</p>
              <p className="mt-2 text-base leading-7 text-slate-700">Help improve protection and performance.</p>
            </div>
            <div className="rounded-2xl bg-[#eef8f5] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#115c4f]">Style</p>
              <p className="mt-2 text-base leading-7 text-slate-700">Clear, simple, and product-focused branding.</p>
            </div>
          </div>
        </div>
      </section> */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8 lg:px-12">
  <div
    className="relative overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat min-h-[550px] p-8 shadow-[0_18px_60px_rgba(0,0,0,0.08)] sm:p-10"
    style={{
      backgroundImage: "url('/images/logo.svg.png')",
    }}
  >
    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/60" />

    {/* Content */}
    <div className="relative z-10 flex h-full flex-col justify-center">
      <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#a6ffe9]">
        Fuel Lubricants Information
      </p>

      <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl md:text-5xl">
        FUEL LUBRICANTS
      </h2>

      <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">
        Fuel Lubricants offers reliable lubricant products designed to support
        engine performance, smooth operation, and everyday protection.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#a6ffe9]">
            Focus
          </p>
          <p className="mt-2 text-base leading-7 text-white/90">
            Engine oils and lubricant products.
          </p>
        </div>

        <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#a6ffe9]">
            Purpose
          </p>
          <p className="mt-2 text-base leading-7 text-white/90">
            Help improve protection and performance.
          </p>
        </div>

        <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#a6ffe9]">
            Style
          </p>
          <p className="mt-2 text-base leading-7 text-white/90">
            Clear, simple, and product-focused branding.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* <section id="products" className="mx-auto w-full max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#115c4f]"></p>
            <h2 className="mt-2 text-3xl font-black text-[#0c1a14] sm:text-4xl">Products details</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-600">
            Explore our range of high-performance fuel and lubricant products.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {productCards.map((card) => (
            <article
              key={card.title}
              className="overflow-hidden rounded-3xl bg-white shadow-[0_18px_60px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-1"
            >
              <div className="relative aspect-4/3 bg-[#eef2ee] p-4">
                <Image src={card.image} alt={card.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="rounded-2xl object-contain p-2" />
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#115c4f]">Fuel Lubricants</p>
                <h3 className="mt-2 text-2xl font-black text-[#0c1a14]">{card.title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                  {card.details.map((detail) => (
                    <li key={detail} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f4c20d]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section> */}
      <section
  id="products"
  className="mx-auto w-full max-w-7xl px-6 pb-20 sm:px-8 lg:px-12"
>
  <div
    className="relative overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat p-8 sm:p-10"
    style={{
      backgroundImage: "url('/images/products-bg.jpg')",
    }}
  >
    {/* Overlay */}
    <div className="absolute inset-0 bg-black/60" />

    {/* Content */}
    <div className="relative z-10">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">
            Products Details
          </h2>
        </div>

        <p className="max-w-xl text-sm leading-6 text-white/80">
          Explore our range of high-performance fuel and lubricant products.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {productCards.map((card) => (
          <article
            key={card.title}
            className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md shadow-[0_18px_60px_rgba(0,0,0,0.15)] transition-transform hover:-translate-y-1"
          >
            <div className="relative aspect-[4/3] bg-white/5 p-4">
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="rounded-2xl object-contain p-2"
              />
            </div>

            <div className="p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#a6ffe9]">
                Fuel Lubricants
              </p>

              <h3 className="mt-2 text-2xl font-black text-white">
                {card.title}
              </h3>

              <ul className="mt-4 space-y-2 text-sm leading-6 text-white/80">
                {card.details.map((detail) => (
                  <li key={detail} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f4c20d]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </div>
</section>
    </main>
  );
}
