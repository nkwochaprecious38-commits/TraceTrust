import type { Section } from "@/components/Page";
export interface Article { slug: string; title: string; eyebrow: string; lead: string; sections: Section[]; date?: string }
