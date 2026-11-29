import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { URL } from "node:url";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const PRICE = /\$(?:149|64|85|70|79|12)(?:\.00)?(?![0-9])/;

const guideContentDir = "app/(site)/guides/[state]/birth-certificate/content";
const guideContentFiles = readdirSync(new URL(`../${guideContentDir}/`, import.meta.url))
  .filter((name) => name.endsWith(".ts"))
  .map((name) => `${guideContentDir}/${name}`);

const publicCopy = [
  "app/(site)/state/[state]/page.tsx",
  "app/(site)/guides/[state]/birth-certificate/guide-content.ts",
  "app/(site)/guides/[state]/birth-certificate/page.tsx",
  ...guideContentFiles,
  "app/(site)/faq/faq-data.ts",
  "app/(site)/page.tsx",
  "app/(site)/find-your-state/page.tsx",
  "app/(site)/guides/topic-guides.ts",
  "app/(site)/guides/topic-page.tsx",
  "app/(site)/guides/record-guide-content.ts",
  "app/(site)/guides/record-guide-data.ts",
  "app/(site)/guides/page.tsx",
];

test("public marketing copy does not publish USVC prices", () => {
  for (const file of publicCopy) {
    assert.doesNotMatch(read(file), PRICE, `${file} must not contain a public price`);
    // Computed prices bypass the literal check, so public copy may not use the price helpers.
    assert.doesNotMatch(
      read(file),
      /FIRST_COPY_CENTS|ADDITIONAL_COPY_CENTS|copyPricing\(|copyMoney/,
      `${file} must not render prices`,
    );
  }
});

test("the order form remains the only price surface", () => {
  for (const file of [
    "app/(site)/state/[state]/[certificate]/copy-quantity.tsx",
    "app/(site)/state/[state]/[certificate]/order-form.tsx",
    "lib/form-config.ts",
  ]) {
    assert.match(read(file), PRICE, `${file} should show the approved price`);
  }
});
