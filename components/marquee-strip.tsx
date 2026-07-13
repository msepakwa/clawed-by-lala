const marqueeItems = [
  "Gel Extensions",
  "Nail Art",
  "Bridal Sets",
  "Chrome & Cat-Eye",
  "Builder Gel",
  "Classic Manicure",
  "Pedicure",
  "Hand-Painted Designs",
]

export function MarqueeStrip() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <section aria-hidden="true" className="border-y border-border bg-primary py-4">
      <div className="flex overflow-hidden">
        <div className="flex animate-[marquee_30s_linear_infinite] items-center gap-8 whitespace-nowrap pr-8">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="font-heading text-lg italic text-primary-foreground">
                {item}
              </span>
              <span className="text-primary-foreground/50">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
