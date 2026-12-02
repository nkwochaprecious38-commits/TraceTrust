import Link from "next/link";
export default function NotFound() { return (
  <section className="grid min-h-[60vh] place-items-center px-5 text-center"><div>
    <p className="eyebrow">404</p><h1 className="serif mt-3 text-5xl">That page isn’t here</h1>
    <p className="mt-4 text-dim">It may have moved, or it may not exist yet.</p>
    <Link href="/" className="btn btn-pink mt-8">Back to home</Link></div></section>); }
