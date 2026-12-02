import { PageHero, CardGrid } from "@/components/Page";
import Newsletter from "@/components/Newsletter";
export const metadata = { title: "Community | TraceTrust" };
export default function Community() { return (<>
  <PageHero eyebrow="Community" title="Connect with AI engineers" lead="We’re building TraceTrust in the open with the people who use it. Tell us what you’d like to see." />
  <CardGrid cols={2} items={[{ title: "Share feedback", text: "Send ideas and bug reports through the contact page. We read every one.", href: "/contact" }, { title: "Read the blog", text: "Practical notes on tracing and evaluating agents.", href: "/blog" }]} />
  <Newsletter /></>); }
