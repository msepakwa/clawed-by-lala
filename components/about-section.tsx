import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="relative order-2 md:order-1">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm">
            <Image
              src="/technician-portrait.jpg"
              alt="Lala, the nail technician, in her studio"
              width={680}
              height={760}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="order-1 flex flex-col gap-6 md:order-2">
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            Meet Lala
          </p>
          <h2 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-foreground text-balance md:text-5xl">
            The hands behind the claws
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            I&apos;m Larona Sepakwa, founder and lead nail technician at Clawed by Lala, who turned a lifelong obsession with
            detail into a tiny studio with a big personality. I believe a great set is
            equal parts art and care: healthy nails first, show-stopping design second.
          </p>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Every appointment is one-on-one, unrushed, and tailored to you. No
            assembly-line manicures here, just you and nails you&apos;ll
            keep sneaking glances at.
          </p>
        </div>
      </div>
    </section>
  )
}
