import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "./site";

/** Checked at build time: drop a file into public/assets and redeploy to use it. */
export function asset(name: string): string | null {
  return existsSync(join(process.cwd(), "public", "assets", name)) ? `/assets/${name}` : null;
}

export function apkHref(): string | null {
  if (!site.apk.url.startsWith("/")) return site.apk.url;
  return asset("majlisGo.apk");
}
