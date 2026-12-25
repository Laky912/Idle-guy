import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const sprites = readFileSync(new URL("../assets/sprites.svg", import.meta.url), "utf8");
const scriptStart = html.indexOf("<script>");
const scriptEnd = html.indexOf("</script>", scriptStart);
const js = scriptStart >= 0 && scriptEnd > scriptStart
  ? html.slice(scriptStart + "<script>".length, scriptEnd)
  : "";

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${message}`);
  }
}

assert(html.startsWith("<!doctype html>"), "the game is a standalone HTML document");
assert(html.includes('<html lang="es">'), "the game declares Spanish");
assert(html.includes('name="viewport"'), "the game has a responsive viewport");
assert(html.includes('id="scene"'), "the main game world is a canvas");
assert(html.includes('spriteSheet.src="assets/sprites.svg"'), "the game loads its original SVG sprite atlas");
assert(sprites.includes('viewBox="0 0 512 512"'), "the sprite atlas has a 4-by-4 tile layout");
assert(sprites.includes('<!-- character: idle -->') && sprites.includes('<!-- character: walking -->'), "the atlas includes character idle and walking poses");
assert(sprites.includes('<!-- house -->') && sprites.includes('<!-- shop -->') && sprites.includes('<!-- university -->') && sprites.includes('<!-- clinic -->'), "the atlas includes location building sprites");
assert(html.includes('class="bottom"'), "the game has an in-game bottom navigation dock");
assert(html.includes('id="panel-backdrop"'), "game menus open as in-game panels");
assert(html.includes('id="start-screen"'), "a new-game start screen is present");
assert(html.includes('data-start="street"') && html.includes('data-start="parents"'), "the player can choose a starting situation");
assert(scriptStart >= 0 && scriptEnd > scriptStart, "the game has an inline JavaScript entry point");

assert(js.includes('localStorage.setItem(SAVE_KEY'), "game saves persist locally");
assert(js.includes('localStorage.getItem(SAVE_KEY)'), "saved games are restored");
assert(js.includes('const OFFLINE_LIMIT=4*60*60'), "offline progress is capped");
assert(js.includes('function advance(minutes'), "the game has a time simulation");
assert(js.includes('function nextDay()'), "calendar days and daily income are simulated");
assert(js.includes('state.stats.hunger=clamp(state.stats.hunger+.045*step)'), "hunger increases over time");
assert(js.includes('s.hunger=clamp(s.hunger-34)'), "buying food reduces hunger");
assert(js.includes('case "scrap"'), "the player can earn starter money");
assert(js.includes('case "workshift"'), "the player can actively work a shift");
assert(js.includes('function applyJob(id)'), "the player can apply for jobs");
assert(js.includes('case "enroll"') && js.includes('case "study"'), "university and studying are implemented");
assert(js.includes('case "dorm"'), "the player can rent a room");
assert(js.includes('case "friend"') && js.includes('case "date"'), "friendship and dating are implemented");
assert(js.includes('case "clinic"'), "health treatment is implemented");
assert(js.includes('case "bowling"') && js.includes('case "concert"'), "leisure activities are implemented");
assert(js.includes('function drawWorld()') && js.includes('function drawPlayer('), "the cartoon world and player are drawn on canvas");
assert(js.includes('function drawSprite(') && js.includes('ctx.drawImage(spriteSheet'), "the game renders atlas sprites on the canvas");
assert(js.includes('function drawGrassTexture(') && js.includes('function drawAsphaltTexture('), "grass and asphalt receive deterministic surface textures");
assert(js.includes('function drawPavementTexture(') && js.includes('function drawWoodTexture('), "pavement and wood floor receive material patterns");
assert(js.includes('function drawWallTexture(') && js.includes('function drawTileTexture('), "walls and tiled locations receive material patterns");
assert(js.includes('function drawBrickTexture(') && js.includes('function drawWindowDetails('), "buildings receive brick masonry and detailed windows");
assert(js.includes('function drawMaterialOverlay()'), "location-specific ground materials are rendered");
assert(js.includes('function drawRoofTexture(') && js.includes('function drawConcreteTexture('), "roof tiles and weathered concrete textures are rendered");
assert(js.includes('function drawMetalTexture(') && js.includes('function drawFabricTexture('), "metal and fabric receive material details");
assert(js.includes('function drawGlow(') && js.includes('function drawAtmosphere('), "window lighting and time-of-day atmosphere are rendered");
assert(js.includes('drawRoofTexture(x,y-12,w,10') && js.includes('drawConcreteTexture(x,y+h-8,w,8'), "buildings have textured roofs and foundations");
assert(js.includes('Study desk, drawers, monitor') && js.includes('Wooden floor and woven rug'), "the bedroom includes a detailed desk and textile surfaces");

assert(js.includes('drawWallTexture(0,0,w,h*.72') && js.includes('drawWoodTexture(0,h*.72,w,h*.28'), "the bedroom has textured walls and wooden flooring");
assert(js.includes('playerPose=2') && js.includes('playerPose=3'), "actions switch the character to activity poses");
assert(js.includes('drawSprite(15'), "the room uses the bed sprite");
assert(js.includes('requestAnimationFrame(gameLoop)'), "the game has a live animation loop");
assert(js.includes('function travel(where)'), "the player can travel between locations");
assert(js.includes('function openPanel(id)'), "in-game menus are interactive");
assert(js.includes('function randomEvent()'), "random life events are implemented");

if (process.exitCode) {
  console.error("Static game checks failed.");
} else {
  console.log("All static game checks passed.");
}
