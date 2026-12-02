import type { ReactNode } from "react";
export const PageHead = ({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div><h1 className="serif text-4xl">{title}</h1>{sub && <p className="mt-2 text-dim">{sub}</p>}</div>{children}
  </div>
);
export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`border border-line bg-page2 p-5 ${className}`}>{children}</div>
);
export const Empty = ({ children }: { children: ReactNode }) => (
  <div className="border border-dashed border-line p-10 text-center text-dim">{children}</div>
);
export const inputCls = "w-full border border-line bg-white/[0.04] px-3 py-2.5 text-[15px] text-ink outline-none placeholder:text-faint focus:border-brand2";
