/**
 * A+ lives under /a-plus. These helpers are the only place that prefix is spelled
 * out, so redirects, stored-href migration, and in-app links stay the same list.
 * Redirects are temporary (307). A later change can mark them permanent.
 */

export const APLUS_PREFIX = "/a-plus";

export function aplus(path: string): string {
  if (path === APLUS_PREFIX || path.startsWith(`${APLUS_PREFIX}/`)) return path;
  if (!path.startsWith("/")) return `${APLUS_PREFIX}/${path}`;
  return `${APLUS_PREFIX}${path}`;
}

export const APLUS_LESSON_ONE = aplus(
  "/course/core-1/domain-1/1-1-laptop-hardware/laptop-battery-keyboard",
);

export type AplusRedirect = {
  source: string;
  destination: string;
};

/** Specific rules before wildcards. The migrator also ranks by specificity. */
export const APLUS_REDIRECTS: readonly AplusRedirect[] = [
  { source: "/start", destination: aplus("/start") },
  { source: "/onboarding", destination: aplus("/onboarding") },
  { source: "/dashboard", destination: aplus("/dashboard") },
  { source: "/progress", destination: aplus("/progress") },
  { source: "/notes", destination: aplus("/notes") },
  { source: "/objectives", destination: aplus("/objectives") },
  { source: "/settings", destination: aplus("/settings") },
  { source: "/compare", destination: aplus("/compare") },
  { source: "/cram", destination: aplus("/cram") },
  { source: "/session", destination: aplus("/session") },
  { source: "/references", destination: aplus("/references") },
  { source: "/search", destination: aplus("/search") },
  { source: "/glossary", destination: aplus("/glossary") },
  { source: "/review", destination: aplus("/review") },
  { source: "/practice/core-1", destination: aplus("/practice/core-1") },
  { source: "/practice/core-2", destination: aplus("/practice/core-2") },
  { source: "/practice", destination: aplus("/practice") },
  { source: "/exam/:core", destination: aplus("/exam/:core") },
  { source: "/exam", destination: aplus("/exam") },
  { source: "/labs/:slug", destination: aplus("/labs/:slug") },
  { source: "/labs", destination: aplus("/labs") },
  { source: "/tools/ports", destination: aplus("/tools/ports") },
  {
    source: "/course/foundation/what-a-plus-is",
    destination: APLUS_LESSON_ONE,
  },
  {
    source: "/a-plus/course/foundation/what-a-plus-is",
    destination: APLUS_LESSON_ONE,
  },
  {
    source: "/course/foundation/:slug",
    destination: aplus("/course/foundation/:slug"),
  },
  { source: "/course/foundation", destination: aplus("/course/foundation") },
  {
    source: "/course/:core/:domain/quiz",
    destination: aplus("/course/:core/:domain/quiz"),
  },
  {
    source: "/course/:core/:domain/review",
    destination: aplus("/course/:core/:domain/review"),
  },
  {
    source: "/course/:core/:domain/:objective/:lesson",
    destination: aplus("/course/:core/:domain/:objective/:lesson"),
  },
  {
    source: "/course/:core/:domain/:objective",
    destination: aplus("/course/:core/:domain/:objective"),
  },
  {
    source: "/course/:core/:domain",
    destination: aplus("/course/:core/:domain"),
  },
  { source: "/course/:core", destination: aplus("/course/:core") },
  { source: "/course", destination: aplus("/course") },
];

function specificity(source: string): number {
  const segments = source.split("/").filter(Boolean);
  const staticCount = segments.filter((segment) => !segment.startsWith(":")).length;
  return staticCount * 100 + segments.length;
}

const RANKED_REDIRECTS = [...APLUS_REDIRECTS].sort(
  (a, b) => specificity(b.source) - specificity(a.source),
);

function matchPattern(
  path: string,
  source: string,
): Record<string, string> | null {
  const actual = path.split("/").filter(Boolean);
  const pattern = source.split("/").filter(Boolean);
  if (actual.length !== pattern.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < pattern.length; i++) {
    const token = pattern[i]!;
    const value = actual[i]!;
    if (token.startsWith(":")) params[token.slice(1)] = value;
    else if (token !== value) return null;
  }
  return params;
}

function fill(destination: string, params: Record<string, string>): string {
  return destination.replace(/:([A-Za-z]+)/g, (_, key: string) => params[key] ?? "");
}

/** Rewrite a stored A+ href onto /a-plus. Leaves /, /api, and unknown paths alone. */
export function migrateAplusHref(href: string | null | undefined): string | null {
  if (href == null) return null;
  const hashAt = href.indexOf("#");
  const hash = hashAt >= 0 ? href.slice(hashAt) : "";
  const withoutHash = hashAt >= 0 ? href.slice(0, hashAt) : href;
  const queryAt = withoutHash.indexOf("?");
  const query = queryAt >= 0 ? withoutHash.slice(queryAt) : "";
  let path = queryAt >= 0 ? withoutHash.slice(0, queryAt) : withoutHash;
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (path === "" || path === "/") return `${path || "/"}${query}${hash}`;

  for (const rule of RANKED_REDIRECTS) {
    const params = matchPattern(path, rule.source);
    if (params) return `${fill(rule.destination, params)}${query}${hash}`;
  }
  return href;
}
