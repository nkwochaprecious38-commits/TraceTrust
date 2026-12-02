# Stage 1: Reference Audit (arize.com), homepage complete, other pages pending

Source: live fetch + Playwright screenshots (1440 / 820 / 390 px) taken 2026-12-02.
Screenshots: /tmp/claude-0/-home-user/4cd97dcb-cb75-5b76-b6a4-1755c9cd5cda/scratchpad/shots/

## Product understood
AI agent observability + evaluation platform. Two products: **AX** (managed SaaS) and **Phoenix** (open-source).
Sub-products: **Alyx** (AI engineering agent), **ADB** (datastore for GenAI traces), **Signal** (issue detection + proposed fixes), self-hosted AX.
Core workflow: Observe (traces/spans/sessions) -> Evaluate (span/trace/session evals, LLM-as-judge) -> Learn (prompt playground/experiments) -> Alyx (agent that debugs and fixes).
App (app.arize.com) is behind login: NOT inspected; will be built from public screenshots and docs only.

## Design tokens (measured)
- Page bg `#0C0C0D`, text `#FCFBF7`, dark theme default with a light/dark toggle in the footer.
- Section accents: periwinkle `#908AFF` (product shot), deep violet `#320E7E`/indigo (security + CTA), teal-navy `#0C4B6A` (newsletter), hot pink CTA (~`#FF3DA5`).
- Fonts: headings **GT Alpina Light** (serif; h1 60/72, h2 48/57.6, weight 300); h3 **Geist** 24/32 w500; body Rubik 16/24; nav/buttons/eyebrows **Geist Mono** 14px uppercase; code **IBM Plex Mono** 11px.
- Header 48px, solid `#0C0C0D`, with a purple announcement bar above it. Square-cornered buttons (0 radius), cards 4-16px radius.
- Stack seen: WordPress theme + Tailwind utility classes. Docs on a separate path (`/docs`).

## Homepage section order (14 blocks)
1. Announcement bar ("Signal is here ...")
2. Header: logo, AX, Phoenix OSS, Docs v, Learn v, Company v, Pricing | GitHub icon, Sign in, Start free (pink), Book a demo (outline)
3. Hero: serif H1, subcopy, 2 CTAs, install-command tabs (npx / uvx / prompt) with copy button
4. Logo marquee, two rows scrolling opposite ways ("Powering the world's leading AI teams")
5. Product screenshot on periwinkle band with streaking-lines texture + tab pill (Observe / Evaluate / Learn / Alyx)
6. Stats trio (1 Trillion spans / 1 Billion evals / 5 Million downloads)
7. "Agent debugging needs end-to-end workflows": eyebrow, H2, 3 stacked items with tags (Observe/Evaluate/Learn) beside a large animated trace-tree visual on dotted-pattern panel
8. "Infrastructure for self-improving agents": 2 cards (Alyx, AI-native coding agents carousel) + 1 full-width card (ADB diagram with Snowflake/Databricks/BigQuery)
9. Security band (violet): SOC 2, PCI, ISO, GDPR, HIPAA badges, Trust Center link, waveform graphic
10. "Built on open source & open standards": Phoenix + OpenInference panel
11. Testimonial carousel (photo with pink corner + blue stripe block, quote, 3-dot progress, arrows)
12. Newsletter band (teal): "The Evaluator" email signup
13. FAQ accordion (5 items, 2-column)
14. Final CTA ("Don't ship vibes.") on violet, dotted strip, 2 CTAs
15. Footer: 5 columns (Platform, Learn, Topics, Company, CTA/links), logo, copyright, theme toggle

## Page inventory (from homepage + llms/sitemap; each still needs its own audit pass)
Marketing: /products/ax, /products/alyx, /products/adb, /products/self-hosted, /products/signal, /phoenix, /pricing, /about, /careers, /press, /partners, /customers, /community, /contact, /request-a-demo, /trust-center, /brand, /privacy-policy
Content: /blog (+posts), /resources (+6 guides), /glossary, /guides/llm-as-a-judge, /ai-courses-and-certifications, /ai-agents/agent-evaluation(+metrics)
Compare: /compare/arize-vs-braintrust, -langsmith, -langfuse
Docs: /docs/ax (+ get-started, integrations, cookbooks, selfhosting, alyx), /docs/phoenix
Auth/app: login, join (external app, not inspectable)

## Gaps / constraints
- Not yet audited page-by-page: everything except the homepage.
- Fonts GT Alpina is commercial. Will substitute a close licensed/open serif (e.g. Newsreader/Source Serif light) unless you hold a licence. This is a visible deviation.
- Customer logos (Uber, DoorDash, Spotify, etc.), the testimonial person and compliance badges are Arize's real claims. I will NOT reuse them as TraceTrust's customers or certifications. Placeholders marked clearly, to be replaced with your real ones.
- Stats (1T spans etc.) will be placeholders unless you supply real numbers.
