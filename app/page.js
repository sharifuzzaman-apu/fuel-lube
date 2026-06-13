import Image from "next/image";

const productRows = [
  ["Grade", "20W-40"],
  ["Blend", "4T synthetic"],
  ["Pack", "1L bottle"],
];

const cards = [
  {
    title: "Built to stand out",
    text: "A darker, sharper layout with strong contrast, metallic framing, and product-led composition.",
  },
  {
    title: "Fast visual read",
    text: "The logo, bottle art, and CTA hierarchy are designed so the brand is understood in a second.",
  },
  {
    title: "Responsive by default",
    text: "Everything collapses into a single-column flow on smaller screens without losing impact.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,rgba(255,179,0,0.18),transparent_26%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.22),transparent_26%),linear-gradient(180deg,#020617_0%,#050814_52%,#020617_100%)] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[72px_72px] opacity-25 mask-[linear-gradient(to_bottom,black,transparent_88%)]" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/88 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-3">
            <Image
              src="/images/logo.svg.png"
              alt="Fuel Lubricants logo"
              width={320}
              height={96}
              priority
              className="h-20 w-auto object-contain sm:h-28"
            />
          </a>
          <a
            href="#contact"
            className="rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-400/20"
          >
            Contact
          </a>
        </div>
      </header>

      <section id="top" className="mx-auto grid w-full max-w-7xl gap-12 px-6 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:pb-24 lg:pt-16">
        <div className="flex flex-col justify-center">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            New homepage direction
          </p>

          <h1 className="mt-6 max-w-2xl text-5xl font-black tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Fuel Lubricants, reworked for a sharper first impression.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
            This page starts fresh with a race-luxury direction: darker surfaces, brighter highlights, a stronger product spotlight, and a cleaner visual path from logo to bottle to contact.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#product"
              className="inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-slate-950 transition-transform hover:-translate-y-0.5"
            >
              Explore product
            </a>
            <a
              href="#cards"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10"
            >
              View details
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {productRows.map(([label, value]) => (
              <div key={label} className="rounded-4xl border border-white/10 bg-white/5 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.18)] backdrop-blur">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 -z-10 rounded-4xl bg-[radial-gradient(circle_at_center,rgba(255,179,0,0.28),transparent_38%),radial-gradient(circle_at_70%_20%,rgba(59,130,246,0.26),transparent_34%)] blur-3xl" />
          <div className="w-full overflow-hidden rounded-4xl border border-white/10 bg-slate-950/70 shadow-[0_28px_90px_rgba(0,0,0,0.42)]">
            <div className="relative aspect-4/5 w-full bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0))] p-6 sm:p-8">
              <Image
                src="/images/WhatsApp%20Image%202026-06-13%20at%2010.47.07%20AM.jpeg"
                alt="Fuel Lubricants product artwork"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-contain object-center p-4 sm:p-6"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="cards" className="mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <article key={card.title} className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur">
              <h2 className="text-2xl font-bold text-white">{card.title}</h2>
              <p className="mt-3 text-base leading-7 text-slate-300">{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="product" className="mx-auto grid w-full max-w-7xl gap-8 px-6 pb-16 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-12 lg:pb-24">
        <div className="rounded-4xl border border-white/10 bg-slate-950/75 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-amber-300">Spotlight</p>
          <h2 className="mt-4 max-w-lg text-4xl font-black tracking-tight text-white sm:text-5xl">
            A clean landing page with a stronger brand presence.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
            The new file intentionally keeps the layout simple: one hero, one product focus, a set of concise value cards, and a closing contact block.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-white/5 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.18),rgba(2,6,23,0.88))]" />
          <div className="relative min-h-105 p-6 sm:p-8">
            <Image
              src="/images/WhatsApp%20Image%202026-06-13%20at%2010.47.07%20AM.jpeg"
              alt="Fuel Lubricants bottle illustration"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-contain object-center p-4 sm:p-8"
            />
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-7xl px-6 pb-12 sm:px-8 lg:px-12 lg:pb-16">
        <div className="rounded-4xl border border-white/10 bg-linear-to-r from-slate-950 to-slate-900 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-amber-300">Contact</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
                Ready for the next version.
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                This is now a clean new base. If you want, I can push it harder toward luxury, industrial, or full race styling next.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="mailto:hello@fuel-lubricants.com" className="rounded-full bg-amber-400 px-6 py-3 text-center text-sm font-bold uppercase tracking-[0.2em] text-slate-950 transition-transform hover:-translate-y-0.5">
                hello@fuel-lubricants.com
              </a>
              <p className="text-sm text-slate-400">Industrial District, Fuel Lubricants HQ</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
