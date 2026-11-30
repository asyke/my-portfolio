import assert from "node:assert/strict";
import test from "node:test";
import { siteData } from "./siteData.js";

test("site identity is complete", () => {
  assert.equal(siteData.name, "Asylbek Ibrakhimov");
  assert.match(siteData.location, /Chicago/);
  assert.match(siteData.line, /6\+ years/);
  assert.doesNotMatch(siteData.line, /\bsmall\b/i);
  assert.equal(siteData.url, "https://asylbek.dev/");
  assert.match(siteData.emailHref, /^mailto:/);
});

test("recent experience covers two employers only", () => {
  assert.equal(siteData.experience.heading, "Professional Experience");
  assert.equal(siteData.experience.selectedHeading, "Selected Recent Roles");
  assert.equal(siteData.experience.tenure, "6+ years in software engineering");
  assert.match(siteData.experience.earlier, /frontend engineering and web application development/);
  assert.equal(siteData.experience.roles.length, 2);

  const [eidra, genpact] = siteData.experience.roles;
  assert.equal(eidra.company, "Eidra");
  assert.equal(eidra.title, "Web Developer");
  assert.equal(eidra.dates, "2025–Present");
  assert.equal(genpact.company, "Genpact");
  assert.equal(genpact.title, "Software Engineer");
  assert.equal(genpact.dates, "2023–2025");

  for (const role of siteData.experience.roles) {
    const words = role.summary.trim().split(/\s+/).length;
    assert.ok(words >= 40 && words <= 60, `${role.company} summary has ${words} words`);
    assert.ok(role.tech.length >= 3);
    assert.doesNotMatch(role.summary, /\b(client|confidential|internal)\b/i);
  }
});

test("featured products stay real and ordered", () => {
  assert.deepEqual(
    siteData.products.map((product) => product.id),
    ["pdflines", "whatismyiper", "math-ort"]
  );

  for (const product of siteData.products) {
    assert.ok(product.lead);
    assert.ok(product.owned);
    assert.ok(product.story);
    assert.ok(product.href.startsWith("https://"));
    assert.ok(product.architecture?.length >= 2);
    assert.ok(product.imageKey);
  }

  assert.equal(siteData.products[0].flagship, true);
  assert.match(siteData.products[0].story, /Redis/i);
  assert.match(siteData.products[0].story, /server-sent events/i);
  assert.match(siteData.products[0].story, /signed download links expire after 15 minutes/i);
  assert.ok(siteData.products[0].architecture.some((item) => item.includes("idempotent")));
  assert.match(siteData.products[1].owned, /Cloudflare Workers/);
  assert.ok(siteData.products[1].curl.includes("curl"));
  assert.match(siteData.products[1].imageAlt, /203\.0\.113\.42/);
  assert.ok(siteData.products[2].repo?.href.includes("gitlab"));
  assert.equal(siteData.products[2].href, "https://math-ort.netlify.app/?lang=en");
  assert.match(siteData.products[2].imageAlt, /English/);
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
