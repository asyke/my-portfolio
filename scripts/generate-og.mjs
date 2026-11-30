import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { siteData } from "../src/content/siteData.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const chrome = process.env.CHROME_PATH || (process.platform === "win32"
  ? join(process.env.ProgramFiles, "Google", "Chrome", "Application", "chrome.exe")
  : "chromium");
const font = (name) => readFileSync(join(root, "src", "assets", "fonts", name), "base64");

const html = `<!doctype html>
<meta charset="utf-8">
<style>
  @font-face {
    font-family: Fraunces;
    font-weight: 600;
    src: url(data:font/woff2;base64,${font("fraunces-latin.woff2")}) format("woff2");
  }
  @font-face {
    font-family: Sora;
    font-weight: 400;
    src: url(data:font/woff2;base64,${font("sora-latin.woff2")}) format("woff2");
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    width: 1200px;
    height: 630px;
    padding: 60px 76px;
    background: radial-gradient(ellipse at top left, #fff8e9, transparent 68%), #f3efe6;
    color: #1a1714;
  }
  header, footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-color: #d8cfc0;
    color: #0f5c4c;
  }
  header {
    padding-bottom: 20px;
    border-bottom: 1px solid #d8cfc0;
    font: 19px ui-monospace, monospace;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  h1 {
    margin: 48px 0 32px;
    width: min-content;
    font: 600 124px/0.93 Fraunces, Georgia, serif;
    letter-spacing: -0.047em;
  }
  footer {
    padding-top: 22px;
    border-top: 1px solid #d8cfc0;
    font: 27px Sora, sans-serif;
  }
</style>
<header><span>${new URL(siteData.url).host}</span><span>${siteData.location}</span></header>
<h1>${siteData.name}</h1>
<footer>Full-stack software engineer</footer>`;

const dir = mkdtempSync(join(tmpdir(), "portfolio-og-"));
try {
  const page = join(dir, "card.html");
  const png = join(dir, "og.png");
  writeFileSync(page, html);
  execFileSync(chrome, [
    "--headless",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=1500",
    `--user-data-dir=${join(dir, "profile")}`,
    `--screenshot=${png}`,
    pathToFileURL(page).href,
  ], { timeout: 30_000 });
  copyFileSync(png, join(root, "public", "og.png"));
  console.log("Wrote public/og.png");
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
}
