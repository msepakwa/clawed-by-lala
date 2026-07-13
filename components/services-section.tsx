const menus = [
  {
    title: "Adult Nails",
    items: [
      { name: "Gel on Natural", price: "P100" },
      { name: "Gel on Tips", price: "P150" },
      { name: "Gel on Stick On", price: "P120" },
      { name: "Gel on Toes", price: "P100" },
    ],
  },
  {
    title: "Lashes",
    featured: true,
    items: [
      { name: "Cluster (fix & supply)", price: "P100" },
      { name: "Cluster (fix only)", price: "P80" },
      { name: "Strip Lashes (fix & supply)", price: "P50" },
      { name: "Strip Lashes (fix only)", price: "P40" },
    ],
  },
  {
    title: "Kiddies Nails",
    items: [
      { name: "Gel on Natural", price: "P60" },
      { name: "Gel on Tips", price: "P90" },
      { name: "Gel on Stick On", price: "P70" },
      { name: "Gel on Toes", price: "P60" },
    ],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-primary">
            Services & Pricing
          </p>
          <h2 className="font-heading text-4xl font-semibold tracking-tight text-foreground text-balance md:text-5xl">
            The full price menu
          </h2>
        </div>
        <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
          Every appointment is one-on-one and tailored to you — from tiny hands
          to a full glam set.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {menus.map((menu) => (
          <div
            key={menu.title}
            className={`flex flex-col rounded-3xl border p-8 transition-colors ${
              menu.featured
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-card-foreground"
            }`}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-heading text-2xl font-semibold">{menu.title}</h3>
              {menu.featured && (
                <span className="rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-medium">
                  Lashes
                </span>
              )}
            </div>

            <ul className="mt-6 flex flex-col gap-4 border-t border-current/10 pt-6 text-sm">
              {menu.items.map((item) => (
                <li key={item.name} className="flex items-center justify-between gap-3">
                  <span
                    className={
                      menu.featured ? "text-primary-foreground/90" : "text-muted-foreground"
                    }
                  >
                    {item.name}
                  </span>
                  <span className="font-heading text-base font-semibold">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`mt-8 rounded-full px-5 py-3 text-center text-sm font-medium transition-opacity hover:opacity-90 ${
                menu.featured
                  ? "bg-primary-foreground text-primary"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              Book this
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
