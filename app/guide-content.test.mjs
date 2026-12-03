import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const guides = {
  california: "app/(site)/guides/[state]/birth-certificate/content/california.ts",
  texas: "app/(site)/guides/[state]/birth-certificate/content/texas.ts",
  florida: "app/(site)/guides/[state]/birth-certificate/content/florida.ts",
  "new-york": "app/(site)/guides/[state]/birth-certificate/content/new-york.ts",
  pennsylvania: "app/(site)/guides/[state]/birth-certificate/content/pennsylvania.ts",
  illinois: "app/(site)/guides/[state]/birth-certificate/content/illinois.ts",
  ohio: "app/(site)/guides/[state]/birth-certificate/content/ohio.ts",
  georgia: "app/(site)/guides/[state]/birth-certificate/content/georgia.ts",
  "north-carolina": "app/(site)/guides/[state]/birth-certificate/content/north-carolina.ts",
  michigan: "app/(site)/guides/[state]/birth-certificate/content/michigan.ts",
  "new-jersey": "app/(site)/guides/[state]/birth-certificate/content/new-jersey.ts",
  virginia: "app/(site)/guides/[state]/birth-certificate/content/virginia.ts",
  washington: "app/(site)/guides/[state]/birth-certificate/content/washington.ts",
};

const registeredGuides = read("app/(site)/guides/[state]/birth-certificate/guide-content.ts");

for (const [slug, file] of Object.entries(guides)) {
  test(`${slug} has a complete, registered guide`, () => {
    const source = read(file);
    const title = source.match(/metaTitle:\s*"([^"]+)"/)?.[1] ?? "";
    const description = source.match(/metaDescription:\s*"([^"]+)"/)?.[1] ?? "";

    assert.match(registeredGuides, new RegExp(`"${slug}"|\\b${slug}:`));
    assert.ok(title.length >= 15 && title.length <= 150, `${slug} title length`);
    assert.ok(description.length >= 25 && description.length <= 150, `${slug} description length`);
    assert.ok((source.match(/\n\s+id: "/g) ?? []).length >= 6, `${slug} sections`);
    assert.ok((source.match(/\n\s+question: /g) ?? []).length >= 9, `${slug} FAQs`);
    assert.ok((source.match(/\n\s+\{ label: /g) ?? []).length >= 7, `${slug} sources`);
    // Texas re-checked against DSHS on 12/04/2026; the rest on 10/22/2026.
    assert.match(source, /sourceChecked: "(10\/22|12\/04)\/2026"/);
    assert.match(source, /ctaLabel: "Start Your /);
  });
}
