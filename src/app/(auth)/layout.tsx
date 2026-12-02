import Logo from "@/components/Logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative grid min-h-[calc(100vh-72px)] place-items-center overflow-hidden px-4 py-14">
      <div className="dots pointer-events-none absolute inset-0 text-white/[0.04]" aria-hidden />
      <div className="relative w-full max-w-[420px]">
        <div className="mb-8 flex justify-center"><Logo height={64} /></div>
        <div className="border border-line bg-page2 p-7 md:p-9">{children}</div>
      </div>
    </div>
  );
}
