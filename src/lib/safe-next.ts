/** Only allow same-site relative redirects (blocks //evil.com and backslash tricks). */
export function safeNext(v: unknown, fallback = "/dashboard") {
  return typeof v === "string" && v.startsWith("/") && !v.startsWith("//") && !v.includes("\\") ? v : fallback;
}
