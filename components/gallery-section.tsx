import Image from "next/image"

const items = [
  {
    src: "/IMG-20260608-WA0038.jpg",
    alt: "Elegant nail design with soft pink tones and detailed accents",
    tag: "Soft Glam",
  },
  {
    src: "/IMG-20260608-WA0039.jpg",
    alt: "Bright nail art featuring bold color and sleek finish",
    tag: "Bold Color",
  },
  {
    src: "/IMG-20260608-WA0041.jpg",
    alt: "Stylish manicure with a refined, modern look",
    tag: "Modern Finish",
  },
  {
    src: "/IMG-20260608-WA0042.jpg",
    alt: "Nail design with elegant detailing and glossy shine",
    tag: "Glossy Detail",
  },
  {
    src: "/IMG-20260608-WA0043.jpg",
    alt: "Beautiful nail art with a polished and feminine aesthetic",
    tag: "Polished Look",
  },
]

export function GallerySection() {
  return (
    <section id="gallery" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-primary">
              The Gallery
            </p>
            <h2 className="font-heading text-4xl font-semibold tracking-tight text-foreground text-balance md:text-5xl">
              A few recent favorites
            </h2>
          </div>
          <a
            href="#contact"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Want yours featured? Book in →
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {items.map((item, i) => (
            <div
              key={item.src}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-card ${
                i % 2 === 1 ? "md:mt-8" : ""
              }`}
            >
              <Image
                src={item.src || "/placeholder.svg"}
                alt={item.alt}
                width={400}
                height={500}
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
