import { PageHero, CardGrid, CtaBand } from "@/components/Page";
export const metadata = { title: "Customers | TraceTrust" };
export default function Customers() { return (<>
  <PageHero eyebrow="Customers" title="How teams use trace data to ship better agents" lead="Customer stories will be published here with permission. Until then, these are illustrative scenarios, not real customers." />
  <CardGrid items={[
    { title: "Support automation", text: "Scenario: a team traces every ticket-resolving run and finds that most failures happen at one retrieval step.", badge: "Illustrative" },
    { title: "Research assistants", text: "Scenario: a team compares step counts before and after a prompt change to catch a regression that raised cost.", badge: "Illustrative" },
    { title: "Internal copilots", text: "Scenario: a team saves failing traces as a test set and replays it before every release.", badge: "Illustrative" },
  ]} /><CtaBand title="Want to be our first story?" text="Early teams get hands-on help integrating." /></>); }
