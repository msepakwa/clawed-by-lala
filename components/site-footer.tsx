export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center gap-8 text-center">
          <a href="#top" className="flex items-center gap-2">
            <span className="font-heading text-2xl font-semibold tracking-tight text-foreground">
              Clawed
            </span>
            <span className="font-heading text-2xl italic text-primary">by Lala</span>
          </a>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            Bespoke nail artistry, crafted by hand in Letlhakane.
          </p>

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
            <a href="#services" className="text-muted-foreground hover:text-foreground">
              Services
            </a>
            <a href="#gallery" className="text-muted-foreground hover:text-foreground">
              Gallery
            </a>
            <a href="#about" className="text-muted-foreground hover:text-foreground">
              About
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/larona.sepakwa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-5"
                aria-hidden="true"
              >
                <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@clawedbylalah?_r=1&_t=ZS-973KBu1pOtU"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-5"
                aria-hidden="true"
              >
                <path d="M16.6 5.82a4.28 4.28 0 0 1-1.02-2.82h-3.3v12.4a2.48 2.48 0 0 1-2.48 2.48 2.48 2.48 0 0 1 0-4.96c.26 0 .5.04.74.11v-3.36a5.83 5.83 0 0 0-.74-.05A5.84 5.84 0 1 0 15.4 15.4V9.01a7.55 7.55 0 0 0 4.4 1.41V7.1a4.27 4.27 0 0 1-3.2-1.28Z" />
              </svg>
            </a>
          </div>

          <div className="w-full border-t border-border pt-6">
            <p className="text-xs text-muted-foreground">
              &copy;2026 Clawed by Lala. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
