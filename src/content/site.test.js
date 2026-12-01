import assert from "node:assert/strict";
import test from "node:test";
import { siteData } from "./siteData.js";

test("site identity is complete", () => {
  assert.equal(siteData.name, "Asylbek Ibrakhimov");
  assert.match(siteData.role, /Chicago/);
  assert.doesNotMatch(siteData.line, /\bsmall\b/i);
  assert.equal(siteData.url, "https://asylbek.dev/");
  assert.match(siteData.emailHref, /^mailto:/);
});

test("experience lists real roles with dates and points", () => {
  assert.ok(siteData.experience.roles.length >= 4);

  for (const role of siteData.experience.roles) {
    assert.ok(role.company);
    assert.ok(role.title);
    assert.ok(role.location);
    assert.ok(role.start);
    assert.ok(role.end);
    assert.ok(role.points.length >= 1);
  }

  assert.equal(siteData.experience.roles[0].company, "Eidra");
});

test("featured products stay real and ordered", () => {
  assert.deepEqual(
    siteData.products.map((product) => product.id),
    ["pdflines", "whatismyiper", "math-ort"]
  );

  for (const product of siteData.products) {
    assert.ok(product.problem);
    assert.ok(product.audience);
    assert.ok(product.owned);
    assert.ok(product.story);
    assert.ok(product.href.startsWith("https://"));
    assert.ok(product.facts.length >= 3);
    assert.ok(product.architecture?.length >= 2);
    assert.ok(product.tradeoffs?.length >= 2);
    assert.ok(product.imageKey);
  }

  assert.equal(siteData.products[0].flagship, true);
  assert.equal(siteData.products[0].diagram, true);
  assert.match(siteData.products[0].story, /Redis/i);
  assert.match(siteData.products[0].story, /server-sent events/i);
  assert.match(siteData.products[1].owned, /Cloudflare Workers/);
  assert.ok(siteData.products[1].curl.includes("curl"));
  assert.ok(siteData.products[2].repo?.href.includes("gitlab"));
});

test("stack distinguishes product and professional tools", () => {
  const labels = siteData.stack.map((group) => group.label);
  assert.ok(labels.includes("Frontend"));
  assert.ok(labels.includes("Backend"));
  assert.ok(labels.includes("Cloud and delivery"));

  for (const group of siteData.stack) {
    assert.ok(group.items.length > 0);
    assert.ok(group.note);
  }
});

test("contact channels stay present", () => {
  assert.ok(siteData.linkedin.href.includes("linkedin.com"));
  assert.ok(siteData.github.href.includes("github.com"));
  assert.ok(siteData.gitlab.href.includes("gitlab.com"));
});
