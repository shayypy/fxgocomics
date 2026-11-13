import type { ComicPageLinkedData } from "./types";

export const parseLinkedDataScripts = (raw: string[]): ComicPageLinkedData[] =>
  raw
    .map((text) => {
      try {
        return JSON.parse(text) as ComicPageLinkedData;
      } catch {
        return null;
      }
    })
    .filter((v) => v !== null);

export const headers = {
  // agent and language seem to be what's necessary here
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:159.0) Gecko/20100101 Firefox/159.0",
  Accept: "*/*",
  "Accept-Language": "en-US,en;q=0.9",
  "Sec-GPC": "1",
  "Upgrade-Insecure-Requests": "1",
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Site": "none",
  "Sec-Fetch-User": "?1",
  Priority: "u=0, i",
};

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvxyz1234567890";
export const generateRsc = (): string =>
  new Array(16)
    .fill(undefined)
    .map(() => chars.charAt(Math.random() * chars.length))
    .join("");
