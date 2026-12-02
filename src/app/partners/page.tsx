import { PageHero, CardGrid } from "@/components/Page";
import ContactForm from "@/components/ContactForm";
export const metadata = { title: "Partners | TraceTrust" };
export default function Partners() { return (<>
  <PageHero eyebrow="Partners" title="Partner with TraceTrust" lead="We’re interested in working with agencies, consultancies and tool makers who build AI agents for others." />
  <CardGrid items={[{ title: "Agencies and consultancies", text: "Give your clients visibility into the agents you deliver." }, { title: "Tool and framework makers", text: "Let’s make sending traces from your framework a one-liner." }, { title: "Cloud and data teams", text: "Help us shape warehouse and export integrations." }]} />
  <section className="px-5 pb-20"><div className="mx-auto max-w-[640px]"><ContactForm topic="partners" button="Start the conversation" /></div></section></>); }
