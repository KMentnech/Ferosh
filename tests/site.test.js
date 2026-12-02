import { describe, it, expect } from "vitest";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { INSTALLS } from "../public/js/data.js";
import { NAV } from "../public/js/ui.js";

const PUB = "public";
const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const pages = walk(PUB).filter((p) => p.endsWith(".html"));
const resolves = (href) => {
  const path = href.split(/[?#]/)[0];
  if (path === "/") return existsSync(join(PUB, "index.html"));
  const f = join(PUB, path);
  return path.endsWith("/") ? existsSync(join(f, "index.html")) : existsSync(f);
};
const BANNED = ["Demo", "demo", "cart.html", "admin.html", "Sample review", "Northvalley", "Rev Coffee", "revcoffee"];

describe("every page", () => {
  it("finds the 13 pages", () => expect(pages).toHaveLength(13));
  for (const p of pages) {
    describe(p, () => {
      const src = readFileSync(p, "utf8");
      it("has a CSP meta tag", () => expect(src).toContain('<meta http-equiv="Content-Security-Policy"'));
      it("has a title ending in the brand", () => expect(src).toMatch(/<title>[^<]+ - This Just Brewed<\/title>/));
      it("has a non-empty description", () => expect(src).toMatch(/<meta name="description" content="[^"]+">/));
      it("has no inline script or style", () => {
        expect(src).not.toMatch(/<script(?![^>]*\bsrc=)/);
        expect(src).not.toMatch(/<style|\sstyle=/);
      });
      it("contains no banned words", () => {
        for (const w of BANNED) expect(src, w).not.toContain(w);
      });
      it("links only to files that exist", () => {
        for (const m of src.matchAll(/(?:href|src)="(\/[^"]*)"/g)) expect(resolves(m[1]), m[1]).toBe(true);
      });
    });
  }
});

describe("site", () => {
  it("navigation points at existing pages", () => {
    for (const [href] of NAV) expect(resolves(href), href).toBe(true);
  });
  it("has the custom domain and no Jekyll", () => {
    expect(readFileSync(join(PUB, "CNAME"), "utf8")).toBe("getthisjustbrewed.com\n");
    expect(existsSync(join(PUB, ".nojekyll"))).toBe(true);
  });
  it("install photos exist and have captions", () => {
    expect(INSTALLS.length).toBeGreaterThan(0);
    for (const i of INSTALLS) {
      expect(existsSync(join(PUB, i.src)), i.src).toBe(true);
      expect(i.caption.length).toBeGreaterThan(0);
    }
  });
});
