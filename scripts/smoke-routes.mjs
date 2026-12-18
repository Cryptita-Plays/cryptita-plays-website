#!/usr/bin/env node

import assert from "node:assert/strict";

const baseUrl = process.argv[2];
if (!baseUrl) {
  console.error("Usage: node scripts/smoke-routes.mjs <base-url>");
  process.exit(2);
}

async function readRoute(path) {
  const response = await fetch(new URL(path, baseUrl), { redirect: "manual" });
  return { status: response.status, html: await response.text() };
}

const title = (html) => html.match(/<title>([^<]+)<\/title>/i)?.[1] ?? "";
const navCurrentPaths = new Set(["/", "/contact", "/who-we-are", "/initiatives", "/partners", "/stories"]);
const publicPaths = ["/", "/contact", "/faq", "/who-we-are", "/engage", "/initiatives", "/partners", "/stories", "/terms", "/privacy", "/cookies"];
const publicPages = await Promise.all(publicPaths.map(readRoute));
const titles = new Set();

for (const [index, page] of publicPages.entries()) {
  const path = publicPaths[index];
  assert.equal(page.status, 200, `${path} should return HTTP 200`);
  assert.match(page.html, /<h1\b/i, `${path} should have a server-rendered heading`);
  assert.match(page.html, /<meta\s+name="description"/i, `${path} should have a description`);
  assert.ok(title(page.html), `${path} should have a title`);
  assert.ok(!titles.has(title(page.html)), `${path} should have a distinct title`);
  titles.add(title(page.html));
  assert.match(page.html, /class="[^"]*menu-trigger/, `${path} should render a mobile menu trigger`);
  if (navCurrentPaths.has(path)) {
    // Utility routes (/faq, /engage, /terms, /privacy, /cookies) have no primary-nav
    // entry, so there is no link that can truthfully mark itself as the current page.
    assert.match(page.html, /<a [^>]*aria-current="page"/, `${path} should mark the current page`);
  }
  for (const label of ["Home", "Who we are", "Initiatives", "Field notes &amp; events", "Partners"]) {
    assert.ok(page.html.includes(`>${label}<`), `${path} should include nav label ${label}`);
  }
}

const articlePaths = ["/initiatives/builder-programs"];
const articlePages = await Promise.all(articlePaths.map(readRoute));
for (const [index, page] of articlePages.entries()) {
  const path = articlePaths[index];
  assert.equal(page.status, 200, `${path} should return HTTP 200`);
  assert.match(page.html, /<h1\b/i, `${path} should have a server-rendered heading`);
  assert.match(page.html, /class="[^"]*menu-trigger/, `${path} should render a mobile menu trigger`);
}

const home = publicPages[publicPaths.indexOf("/")];
const contact = publicPages[publicPaths.indexOf("/contact")];
const partners = publicPages[publicPaths.indexOf("/partners")];
const stories = publicPages[publicPaths.indexOf("/stories")];
const initiativeArticle = await readRoute("/initiatives/builder-programs");

assert.match(contact.html, /See all frequently asked questions/, "Contact should link to the full FAQ");
assert.match(contact.html, /class="connect-faq-note"[\s\S]{0,300}?href="\/faq"[^>]*>See all frequently asked questions/, "Contact FAQ note should link to /faq");
assert.equal((contact.html.match(/class="connect-faq-item"/g) || []).length, 3, "Contact should render 3 FAQ previews");
for (const question of [
  "What is Cryptita Plays?",
  "Who are the programs for?",
  "How can my school or organization work with Cryptita Plays?",
]) {
  assert.ok(contact.html.includes(question), `Contact FAQ preview should include: ${question}`);
}

const footer = home.html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
for (const href of ["/who-we-are", "/engage"]) {
  assert.equal((footer.match(new RegExp(`href="${href}"`, "g")) || []).length, 1, `Footer should link to ${href} once`);
}

assert.match(partners.html, /<h1[^>]*>Partners<\/h1>/, "Partners needs a visible page heading");
assert.ok(!partners.html.includes("places-section"), "Partners should not render the Places Reached photo journal");
assert.ok(stories.html.includes("places-section"), "Stories should render the Places Reached photo journal");
assert.ok(stories.html.includes('href="/initiatives/web3-on-campus"'), "Stories place cards should link to their initiatives");
assert.match(initiativeArticle.html, /Back to all initiatives/, "Initiative detail should name its back destination");

const oldDonationRoute = await fetch(new URL("/donate", baseUrl), { redirect: "manual" });
assert.equal(oldDonationRoute.status, 301, "The former donation URL should redirect");
assert.equal(oldDonationRoute.headers.get("location"), "/contact");

for (const path of ["/404", "/this-page-does-not-exist", "/initiatives/does-not-exist", "/stories/does-not-exist"]) {
  const page = await readRoute(path);
  assert.equal(page.status, 404, `${path} should return HTTP 404`);
  assert.match(page.html, /<meta\s+name="robots"\s+content="noindex"/i, `${path} should not be indexed`);
  assert.match(page.html, /class="[^"]*site-header/, `${path} should include the site header`);
  assert.match(page.html, /<footer[^>]*class="[^"]*site-footer/, `${path} should include the site footer`);
  assert.match(page.html, /href="\/"/, `${path} should offer a route home`);
}

const heroImage = await fetch(new URL("/images/learning-event.jpg", baseUrl), { method: "HEAD" });
assert.equal(heroImage.status, 200, "The public hero image should be available");
assert.match(heroImage.headers.get("content-type") ?? "", /^image\//i, "The hero asset should be an image");

console.log(`Route smoke checks passed: ${publicPaths.length} public routes, 404 responses, and hero image.`);
