import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const scriptStart = html.indexOf("<script>");
const scriptEnd = html.indexOf("</script>", scriptStart);

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${message}`);
  }
}

assert(html.startsWith("<!doctype html>"), "index.html is a standalone HTML document");
assert(html.includes('<html lang="es">'), "the page declares Spanish language");
assert(html.includes('name="viewport"'), "the page has a responsive viewport");
assert(html.includes('id="setup-modal"'), "new-player setup is present");
assert(html.includes('id="page-content"'), "the game interface root is present");
assert(scriptStart >= 0 && scriptEnd > scriptStart, "the game has an inline JavaScript entry point");

const js = scriptStart >= 0 && scriptEnd > scriptStart
  ? html.slice(scriptStart + "<script>".length, scriptEnd)
  : "";

assert(js.includes('localStorage.setItem(SAVE_KEY'), "save data is persisted locally");
assert(js.includes('localStorage.getItem(SAVE_KEY)'), "saved games are restored");
assert(js.includes('OFFLINE_CAP_SECONDS = 12 * 60 * 60'), "offline progression is capped at 12 hours");
assert(js.includes('game.stats.hunger=clamp(game.stats.hunger+1.08*hours)'), "hunger increases as game time passes");
assert(js.includes('s.hunger=clamp(s.hunger-43)'), "eating reduces hunger");
assert(js.includes('s.hunger=clamp(s.hunger+11)'), "a side job increases hunger");
assert(js.includes('s.hunger=clamp(s.hunger+17)'), "a work shift increases hunger");
assert(js.includes('game.stats.health=clamp(game.stats.health-.58*hours)'), "very high hunger can affect health");
assert(js.includes('game.appearance==="olive"?"#b87e58"'), "appearance selection changes the room character");
assert(html.includes('data-tab="career"') && html.includes('data-tab="social"'), "career and social sections are linked");

if (process.exitCode) {
  console.error("Static game checks failed.");
} else {
  console.log("All static game checks passed.");
}
