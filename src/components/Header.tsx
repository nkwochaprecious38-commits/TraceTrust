"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const menus: Record<string, { label: string; desc: string; href: string }[]> = {
  Docs: [
    { label: "TraceTrust Cloud", desc: "Managed AI engineering platform", href: "/docs" },
    { label: "Open-source SDK", desc: "Open-source observability and evals", href: "/docs/sdk" },
  ],
  Learn: [
    { label: "Blog", desc: "AI engineering best practices", href: "/blog" },
    { label: "Resources", desc: "Guides, templates, and reports", href: "/resources" },
    { label: "Glossary", desc: "Learn AI engineering terminology", href: "/glossary" },
    { label: "Customers", desc: "How teams ship production AI", href: "/customers" },
    { label: "Community", desc: "Connect with AI engineers", href: "/community" },
  ],
  Company: [
    { label: "About", desc: "Why we build TraceTrust", href: "/about" },
    { label: "Careers", desc: "Join a world class team", href: "/careers" },
    { label: "Partners", desc: "Partner with us", href: "/partners" },
    { label: "Press", desc: "Updates from the newsroom", href: "/press" },
    { label: "Security", desc: "We take your trust seriously", href: "/trust-center" },
  ],
};

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  return (
    <div className="sticky top-0 z-50">
      <Link
        href="/products/signal"
        className="block bg-[#3a1b9a] py-2 text-center text-[15px] text-white hover:brightness-110"
      >
        Signal is here: <span className="underline-offset-4 hover:underline">Find issues. Get proposed fixes →</span>
      </Link>
      <header className="border-b border-line bg-[#0c0c0d] text-white" onMouseLeave={() => setOpen(null)}>
        <div className="mx-auto flex h-12 max-w-[1440px] items-center gap-6 px-4">
          <Link href="/" aria-label="TraceTrust home" className="flex shrink-0 items-center">
            <Image src="/logo.png" alt="TraceTrust" width={92} height={37} priority className="h-10 w-auto rounded-sm" />
          </Link>
          <nav className="mono-label hidden items-center gap-6 lg:flex">
            <Link href="/products/cloud" className="hover:text-pink">Cloud</Link>
            <Link href="/sdk" className="hover:text-pink">Open SDK</Link>
            {Object.keys(menus).map((k) => (
              <div key={k} className="relative" onMouseEnter={() => setOpen(k)}>
                <button className="mono-label flex items-center gap-1 hover:text-pink" aria-expanded={open === k}>
                  {k} <span className="text-[9px]">▾</span>
                </button>
                {open === k && (
                  <div className="absolute left-0 top-full w-72 border border-line bg-[#141416] p-2 shadow-2xl">
                    {menus[k].map((i) => (
                      <Link key={i.href} href={i.href} className="block px-3 py-2 normal-case hover:bg-white/5">
                        <span className="block text-[15px] text-white">{i.label}</span>
                        <span className="block font-sans text-[13px] normal-case text-white/60">{i.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/pricing" className="hover:text-pink">Pricing</Link>
          </nav>
          <div className="ml-auto hidden items-center gap-4 lg:flex">
            <a href="https://github.com/nkwochaprecious38-commits/TraceTrust" aria-label="GitHub" className="text-white/80 hover:text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
            </a>
            <Link href="/login" className="mono-label hover:text-pink">Sign in</Link>
            <Link href="/signup" className="btn btn-pink btn-sm">Start free</Link>
            <Link href="/request-a-demo" className="btn btn-outline btn-sm">Book a demo</Link>
          </div>
          <button className="ml-auto lg:hidden" aria-label="Menu" onClick={() => setMobile(!mobile)}>
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none"><path d={mobile ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} /></svg>
          </button>
        </div>
        {mobile && (
          <div className="max-h-[80vh] overflow-y-auto border-t border-line px-4 pb-6 lg:hidden">
            {[["Cloud", "/products/cloud"], ["Open SDK", "/sdk"], ["Pricing", "/pricing"]].map(([l, h]) => (
              <Link key={h} href={h} onClick={() => setMobile(false)} className="mono-label block border-b border-line py-3">{l}</Link>
            ))}
            {Object.entries(menus).map(([k, items]) => (
              <div key={k} className="border-b border-line py-3">
                <div className="mono-label mb-2 text-white/50">{k}</div>
                {items.map((i) => (
                  <Link key={i.href} href={i.href} onClick={() => setMobile(false)} className="block py-1.5 text-[15px]">{i.label}</Link>
                ))}
              </div>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <Link href="/signup" className="btn btn-pink">Start free</Link>
              <Link href="/request-a-demo" className="btn btn-outline">Book a demo</Link>
              <Link href="/login" className="btn btn-outline">Sign in</Link>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
