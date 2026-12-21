/*
 * All content-driven pages rendered by app/[slug]/page.tsx.
 * To add a page: add an entry to one of these files (the key is the URL slug).
 */
import type { PageData } from "./types";
import { servicePages } from "./services";
import { benefitPages } from "./benefits";
import { groupPages } from "./groups";
import { infoPages } from "./info";

export type { Block, CTA, PageData, Tier } from "./types";

export const pages: Record<string, PageData> = {
  ...servicePages,
  ...benefitPages,
  ...groupPages,
  ...infoPages,
};
