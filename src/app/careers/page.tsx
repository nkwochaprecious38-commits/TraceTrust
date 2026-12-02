import { PageHero, CtaBand } from "@/components/Page";
import ContactForm from "@/components/ContactForm";
export const metadata = { title: "Careers | TraceTrust" };
export default function Careers() { return (<>
  <PageHero eyebrow="Careers" title="Join a small team building for AI engineers" lead="There are no open roles listed right now. If you build developer tools or evaluation systems and want to talk, introduce yourself." />
  <section className="px-5 pb-20"><div className="mx-auto max-w-[640px]"><ContactForm topic="careers" button="Introduce yourself" showCompany={false} /></div></section><CtaBand /></>); }
