import { readFileSync } from "node:fs";
import path from "node:path";

type Resource = {
  name: string
  link: string
}

export type Arc = {
  slug: string;
  title: string;
  description?: string;
  start: string; // ISO date, inclusive
  end?: string; // not needed for current arc
  resource?: Resource
};

export const arcs: Arc[] = JSON.parse(readFileSync(path.join(process.cwd(), "data", "arcs.json"), "utf8"));

export function superhellPager(): {prev: string, next: string} {
  for (let i = 0; i < arcs.length; i++) {
    if (arcs[i].slug == "superhell") {
      return { prev: arcs[i - 1].slug, next: arcs[i + 1].slug };
    }
  }
  return { prev: "", next: "" };
}
