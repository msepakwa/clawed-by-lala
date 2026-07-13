import Image from "next/image"
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="overflow-hidden rounded-[2.5rem] border border-border bg-card">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-64 md:min-h-full">
            <Image
              src="/studio-photo.jpg"
              alt="Interior of the Clawed by Lala nail studio"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-8 p-8 md:p-12">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-widest text-primary">
                Book Your Visit
              </p>
              <h2 className="font-heading text-4xl font-semibold tracking-tight text-foreground text-balance">
                Let&apos;s make something pretty
              </h2>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                Slots fill fast. Send your preferred date and inspo, and I&apos;ll
                lock you in.
              </p>
            </div>

            <div className="flex flex-col gap-4 text-sm">
              <div className="flex items-center gap-3 text-foreground">
                <MapPin className="size-5 shrink-0 text-primary" />
                Mumsy Complex Salon, Letlhakane
              </div>
              <div className="flex items-center gap-3 text-foreground">
                <Clock className="size-5 shrink-0 text-primary" />
                Mon – Sat · 9am – 7pm
              </div>
              <a
                href="tel:+26771909410"
                className="flex items-center gap-3 text-foreground hover:text-primary"
              >
                <Phone className="size-5 shrink-0 text-primary" />
                71 909 410
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/26771909410"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <MessageCircle className="size-4" />
                Book on WhatsApp
              </a>
              <a
                href="tel:+26771909410"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <Phone className="size-4" />
                Call to book
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
