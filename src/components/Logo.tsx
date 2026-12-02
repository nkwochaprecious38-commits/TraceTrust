import Image from "next/image";
import Link from "next/link";

/** TraceTrust logo (transparent cut-out of the supplied artwork). On the light theme it sits on a dark chip so the white "Trace" stays legible, unless `onDark` says the surface behind it is always dark. */
export default function Logo({ height = 36, href = "/", className = "", onDark = false }: { height?: number; href?: string; className?: string; onDark?: boolean }) {
  const width = Math.round(height * (563 / 175));
  return (
    <Link href={href} aria-label="TraceTrust home" className={`${onDark ? "" : "logo-wrap"} inline-flex shrink-0 items-center ${className}`}>
      <Image src="/logo.png" alt="TraceTrust" width={width} height={height} priority style={{ height, width }} />
    </Link>
  );
}
