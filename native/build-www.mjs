// Copies the website (../index.html, icons, manifest) into www/, which Capacitor bundles into the app.
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "..");
const out = path.resolve(import.meta.dirname, "www");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const f of ["index.html", "manifest.webmanifest", "privacy.html", "support.html"]) {
  if (fs.existsSync(path.join(root, f))) fs.copyFileSync(path.join(root, f), path.join(out, f));
}
fs.cpSync(path.join(root, "icons"), path.join(out, "icons"), { recursive: true });
console.log("www/ ready:", fs.readdirSync(out).join(", "));
