import Image from "next/image"

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Boutique Nail Studio
          </span>

          <h1 className="font-heading text-5xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl lg:text-7xl">
            Nails worth
            <br />
            <span className="italic text-primary">obsessing</span> over.
          </h1>

          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            Clawed by Lala is a bespoke nail atelier where every set is sculpted,
            painted, and finished by hand. Bold art, clean technique, zero rush.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contact"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Book an appointment
            </a>
            <a
              href="#gallery"
              className="rounded-full border border-border bg-card px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              View the gallery
            </a>
          </div>

        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm">
            <Image
              src="/hero-nails.jpg"
              alt="Hands with glossy soft pink manicured nails"
              width={720}
              height={820}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
