import { PageHero, Prose, CardGrid, CtaBand } from "@/components/Page";
export const metadata = { title: "Trust Center | TraceTrust" };
export default function Trust() { return (<>
  <PageHero eyebrow="Trust Center" title="Security you can verify" lead="A plain description of how TraceTrust protects your data today, including what we do not yet have." />
  <CardGrid items={[
    { title: "Tenant isolation", text: "Row-level security on every workspace table so users only read their own workspace’s data." },
    { title: "Hashed API keys", text: "Keys are stored as SHA-256 hashes and can be revoked instantly." },
    { title: "HTTPS everywhere", text: "All traffic to TraceTrust is encrypted in transit." },
  ]} />
  <Prose sections={[
    { h: "Certifications", p: ["TraceTrust does not currently hold SOC 2, ISO 27001, HIPAA or PCI certifications, and we do not claim compliance with them. If you need one, contact us so we can discuss timelines honestly."] },
    { h: "Your data", p: ["You control what goes into a trace. Avoid sending secrets or personal data you do not need. You can ask us to export or delete your workspace data at any time through the contact page."] },
    { h: "Infrastructure", p: ["Data is stored in a managed PostgreSQL database provided by Supabase. Payments are handled by Selar; TraceTrust does not see or store card details."] },
    { h: "Report a vulnerability", p: ["If you believe you have found a security issue, send the details through the contact page marked “security” and we will respond promptly."] },
  ]} /><CtaBand /></>); }
