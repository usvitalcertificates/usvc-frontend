import test from "node:test";
import assert from "node:assert/strict";
import { indefiniteArticle, titleStateName, withArticle } from "../lib/grammar.ts";

test("article follows the sound of state names", () => {
  for (const name of ["Ohio", "Illinois", "Arizona", "Iowa", "Oregon", "Alaska", "Indiana"])
    assert.equal(indefiniteArticle(name), "an", name);
  for (const name of ["Utah", "Texas", "New York", "District of Columbia", "Hawaii"])
    assert.equal(indefiniteArticle(name), "a", name);
  assert.equal(withArticle("Ohio"), "an Ohio");
  assert.equal(withArticle("Arizona", true), "An Arizona");
  assert.equal(withArticle("Utah", true), "A Utah");
});

test("title name shortens only the District of Columbia", () => {
  assert.equal(titleStateName("District of Columbia"), "DC");
  assert.equal(titleStateName("South Carolina"), "South Carolina");
});
