import { PageHero } from "@/components/Page";
import ContactForm from "@/components/ContactForm";
export const metadata = { title: "Book a demo | TraceTrust" };
export default function Demo() {
  return (<><PageHero eyebrow="Book a demo" title="See TraceTrust on your own agents" lead="Tell us what you’re building and we’ll walk through tracing, evaluation and how a rollout would look for your team." />
    <section className="px-5 pb-24"><div className="mx-auto max-w-[640px]"><ContactForm topic="demo" button="Request a demo" /></div></section></>);
}
