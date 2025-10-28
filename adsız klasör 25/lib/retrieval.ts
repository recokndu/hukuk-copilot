import statutes from "../data/mevzuat-sample.json";

export interface StatuteEntry {
  id: string;
  law: string;
  article: string;
  text: string;
}

export interface RetrievedStatute extends StatuteEntry {
  score: number;
}

const STOP_WORDS = new Set([
  "ve",
  "veya",
  "ile",
  "de",
  "da",
  "bir",
  "için",
  "olan",
  "olanlar",
  "gibi",
  "ile",
  "olan",
  "olup",
  "daha",
  "her",
  "herkes",
  "şu",
  "bu",
  "şekilde"
]);

function tokenize(text: string) {
  return text
    .toLocaleLowerCase("tr")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

export function searchStatutes(query: string, limit = 5): RetrievedStatute[] {
  const tokens = tokenize(query);

  if (tokens.length === 0) {
    return [];
  }

  const results = (statutes as StatuteEntry[])
    .map((entry) => {
      const entryTokens = tokenize(`${entry.law} ${entry.article} ${entry.text}`);
      const frequency = tokens.reduce((acc, token) => {
        return acc + entryTokens.filter((entryToken) => entryToken === token).length;
      }, 0);
      const coverage = tokens.reduce((acc, token) => acc + (entryTokens.includes(token) ? 1 : 0), 0);
      const score = frequency * 1.5 + coverage;
      return { ...entry, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return results;
}
