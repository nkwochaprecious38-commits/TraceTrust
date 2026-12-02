import { PageHero } from "@/components/Page";
import ContactForm from "@/components/ContactForm";
export const metadata = { title: "Contact | TraceTrust" };
export default function Contact() {
  return (<><PageHero eyebrow="Contact" title="Talk to the TraceTrust team" lead="Questions about plans, security or integrating your agents? Send a note and we’ll reply by email." />
    <section className="px-5 pb-24"><div className="mx-auto max-w-[640px]"><ContactForm topic="contact" /></div></section></>);
}
