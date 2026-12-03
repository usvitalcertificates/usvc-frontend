// Dependency-free copy helpers (record-guides.test.mjs inlines this file).

/**
 * "a" or "an" before a word, by sound: "an Ohio", "an Illinois", but
 * "a Utah" (yoo sound). Used wherever copy puts an article before a state name.
 */
export function indefiniteArticle(word: string): "a" | "an" {
  if (/^(u[bcfgklmnrst][aeiou]|uni|use|usu|uta|eu|one)/i.test(word)) return "a";
  return /^[aeiou]/i.test(word) ? "an" : "a";
}

/** `word` with its article: withArticle("Ohio") → "an Ohio". */
export function withArticle(word: string, capitalize = false): string {
  const article = indefiniteArticle(word);
  return `${capitalize ? article[0].toUpperCase() + article.slice(1) : article} ${word}`;
}

/**
 * Shorter name for <title> tags only, so long names stay under ~60 characters
 * in search results. Page copy keeps the full name.
 */
export function titleStateName(name: string): string {
  return name === "District of Columbia" ? "DC" : name;
}
