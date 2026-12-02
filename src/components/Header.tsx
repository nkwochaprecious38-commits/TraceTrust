"use client";
import Link from "next/link";
import Logo from "@/components/Logo";
import { useState } from "react";

const menus: Record<string, { label: string; desc: string; href: string }[]> = {
  Docs: [
    { label: "Quickstart", desc: "Send your first trace in minutes", href: "/docs/quickstart" },
    { label: "Ingest API", desc: "Endpoint, auth and payload reference", href: "/docs/api" },
    { label: "All documentation", desc: "Guides for every part of TraceTrust", href: "/docs" },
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
        href="/products/beacon"
        className="block bg-[#3a1b9a] py-2 text-center text-[15px] text-white hover:brightness-110"
      >
        Beacon is here: <span className="underline-offset-4 hover:underline">Find issues. Get proposed fixes →</span>
      </Link>
      <header className="border-b border-line bg-[#0c0c0d] text-white" onMouseLeave={() => setOpen(null)}>
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-4">
          <Logo height={44} onDark />
          <nav className="mono-label hidden items-center gap-6 lg:flex">
            <Link href="/products/cloud" className="hover:text-pink">Cloud</Link>
            <Link href="/products/tracestore" className="hover:text-pink">TraceStore</Link>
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
            {[["Cloud", "/products/cloud"], ["TraceStore", "/products/tracestore"], ["Pricing", "/pricing"]].map(([l, h]) => (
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
