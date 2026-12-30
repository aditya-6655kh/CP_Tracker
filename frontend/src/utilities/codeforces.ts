/** Codeforces rank colors; purple and green are lightened to stay readable on dark cards. */
export function getRankColor(rank: string | null): string {
  if (!rank) return "#94A3B8";
  const r = rank.toLowerCase();
  if (r.includes("grandmaster")) return "#FF0000";
  if (r.includes("international master")) return "#FF8C00";
  // Must come before the plain "master" check, which also matches it.
  if (r.includes("candidate master")) return "#D65CD6";
  if (r.includes("master")) return "#FF8C00";
  if (r.includes("expert")) return "#6B90E8";
  if (r.includes("specialist")) return "#03A89E";
  if (r.includes("pupil")) return "#2EAD2E";
  return "#9CA3AF";
}
