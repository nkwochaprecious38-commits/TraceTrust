import { PageHero, Prose } from "@/components/Page";
export const metadata = { title: "Privacy Policy | TraceTrust" };
export default function Privacy() { return (<>
  <PageHero eyebrow="Legal" title="Privacy Policy" lead="Last updated: December 2, 2026. This is a plain-language summary and should be reviewed by legal counsel before launch." />
  <Prose sections={[
    { h: "What we collect", bullets: ["Account data: your name, email address and password (stored hashed by our authentication provider).", "Trace data: whatever you choose to send to the ingest API, including inputs, outputs and span attributes.", "Messages you send us through forms, and your email if you join the newsletter.", "Billing records: which plan you bought and the payment reference. We do not receive card numbers."] },
    { h: "How we use it", bullets: ["To provide, secure and improve the service.", "To verify payments and activate plans.", "To reply to your messages and send the newsletter you asked for."] },
    { h: "Who processes it", p: ["Supabase hosts our database and authentication. Selar processes payments. We do not sell personal data."] },
    { h: "Your choices", p: ["You can ask to access, correct, export or delete your data, and unsubscribe from emails at any time. Use the contact page to make a request."] },
    { h: "Retention", p: ["We keep account and trace data while your account is active and delete it on request, except records we must keep for legal or accounting reasons."] },
    { h: "Contact", p: ["Questions about this policy can be sent through the contact page."] },
  ]} /></>); }
