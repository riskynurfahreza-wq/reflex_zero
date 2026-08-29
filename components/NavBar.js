import Link from "next/link";

export default function NavBar() {
  const links = [
    { label: "About", href: "/about" },
    { label: "How it works", href: "/how-it-works" },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-brand-900/10 bg-sand-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 font-display text-sm text-sand-50">
            R
          </span>
          <span className="font-display text-lg tracking-tight text-brand-900">Reflex</span>
        </Link>
        <nav className="hidden gap-8 text-sm text-brand-900/70 md:flex">
          {links.map((l) =>
            l.href.startsWith("/") ? (
              <Link key={l.href} href={l.href} className="hover:text-brand-900">
                {l.label}
              </Link>
            ) : (
              <a key={l.href} href={l.href} className="hover:text-brand-900">
                {l.label}
              </a>
            )
          )}
        </nav>
        <Link
          href="/demo"
          className="rounded-full bg-brand-600 px-4 py-2 text-sm text-sand-50 transition hover:bg-brand-700"
        >
          Try the demo
        </Link>
      </div>
    </header>
  );
}
