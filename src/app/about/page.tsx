import { PageHero, Prose, CardGrid, CtaBand } from "@/components/Page";
export const metadata = { title: "About | TraceTrust" };
export default function About() { return (<>
  <PageHero eyebrow="About" title="We help teams trust the agents they ship" lead="TraceTrust exists because understanding what an AI agent did should not take an afternoon of log archaeology." />
  <Prose sections={[{ h: "Our mission", p: ["Agents make decisions, and decisions need evidence. We build the tools that record what agents do, make it easy to inspect, and turn what you learn into measurable improvement."] }]} />
  <CardGrid items={[
    { title: "Evidence over opinion", text: "Every claim about quality should point at real traces." },
    { title: "Simple to adopt", text: "One HTTPS request should be enough to start. No lock-in." },
    { title: "Honest about limits", text: "We say what works today and what is still on the roadmap." },
  ]} /><CtaBand /></>); }
