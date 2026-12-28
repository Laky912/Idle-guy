import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const pixelArt = readFileSync(new URL("../assets/lunaria-pixel-pack.svg", import.meta.url), "utf8");
const scriptStart = html.indexOf("<script>");
const scriptEnd = html.indexOf("</script>", scriptStart);
const js = scriptStart >= 0 && scriptEnd > scriptStart
  ? html.slice(scriptStart + "<script>".length, scriptEnd)
  : "";

function assert(condition, message) {
  if (!condition) {
    console.error("FAIL: " + message);
    process.exitCode = 1;
  } else {
    console.log("PASS: " + message);
  }
}

assert(html.startsWith("<!doctype html>"), "Lunaria is a standalone HTML document");
assert(html.includes('<html lang="es">'), "the game declares Spanish");
assert(html.includes('id="world"'), "the playable world canvas exists");
assert(html.includes("assets/lunaria-pixel-pack.svg") && html.includes("assets/mmo/kenney-data.js"), "the original Lunaria art pack and required world sprites are loaded");
assert(!html.includes('id="start-screen"') && !html.includes('id="start-form"'), "the game launches directly without a registration or start form");
assert(html.includes('data-panel="settings"') && html.includes('settings-tool'), "configuration is accessible from the upper gear button");
assert(html.includes(".world-panel{position:absolute;inset:0") && !html.includes('class="bottom-nav"'), "the world fills the screen without sidebars or bottom navigation");
assert(!html.includes("start-screen") && !html.includes("start-form"), "the obsolete welcome/register screen has been removed from the runtime");
assert(html.includes('id="panel-overlay"'), "in-game panels are available");
assert(js.includes("canvas.addEventListener('pointerdown'") && js.includes("moveTarget={x:clamp(camera.x+sx"), "clicking the world sets a walk destination");
assert(html.includes('data-panel="inventory"') && html.includes('data-panel="quests"'), "inventory and quests are reachable");
assert(html.includes("pixel-icon icon-character") && html.includes("pixel-icon icon-settings") && html.includes("background-size:256px 64px"), "top menu uses matching custom pixel-art icons");
assert(html.includes("--bg:#0b0d1b") && html.includes("LUNARIA NIGHTFALL UI") && html.includes(".panel{background:#17192f"), "the game UI uses the new midnight violet and gold RPG theme instead of green panels");
assert(pixelArt.includes('#477449') && pixelArt.includes('#2c6878') && pixelArt.includes('#c7ad77'), "grass, water and sand use the refreshed detailed terrain palette");
assert(pixelArt.includes('width="256" height="64" viewBox="0 0 256 64"') && pixelArt.includes('y="54"'), "the sprite pack includes original 16px menu and item icons as well as world sprites");
assert(js.includes("const itemIconNames=") && js.includes("icon-item-") && js.includes("itemIconNames[k]"), "inventory and shop cards display custom item sprites");

assert(js.includes("localStorage.setItem(SAVE_KEY"), "game progress saves locally");
assert(js.includes("function updatePlayer(dt)"), "movement is updated using frame delta time");
assert(js.includes("function buildGroundLayer()") && js.includes("function buildStaticWorldLayer()") && js.includes("staticWorldReady=true") && js.includes("ctx.drawImage(staticWorldLayer,sx,sy,sw,sh,sx-viewX,sy-viewY,sw,sh)"), "the full static world is cached and only the visible camera region is blitted each frame");
assert(js.includes("if(n.x<viewX-24||n.x>viewX+vw+24") && js.includes("cachedNpcHour!==hour"), "off-screen resources are culled and NPC positions are cached by in-game hour");
assert(js.includes("OBSTACLE_CELL=64") && js.includes("function hitsObstacle(box)"), "movement collision checks use a spatial grid instead of scanning every obstacle");
assert(js.includes("const speed=148") && js.includes("Math.hypot(moveTarget.x-player.x,moveTarget.y-player.y)") && js.includes("player.walk+=dt"), "click-to-move uses smooth animated travel with arrival handling");
assert(js.includes("medium:{scale:1,maxDpr:1}") && js.includes("low:{scale:.5,maxDpr:1}"), "the main pixel-art modes retain crisp integer-grid rendering");

assert(js.includes("requestAnimationFrame(loop)"), "the game has a live animation loop");
assert(js.includes("function drawWorld()") && js.includes("function drawCharacter("), "the pixel-art world and characters render on canvas");
assert(js.includes("function interact()") && js.includes("function openConversation("), "nearby NPCs and objects can be interacted with");
assert(js.includes("function talkToNpc(") && js.includes("function giftNpc("), "NPC conversations and relationships are implemented");
assert(js.includes("function npcAt("), "NPC daily routines are implemented");
assert(js.includes("worldView.w=Math.max(240,Math.floor(rect.width))") && js.includes("ctx.setTransform(dpr,0,0,dpr,0,0)"), "high-DPI canvas keeps world coordinates and camera aligned");
assert(js.includes("name:'Iris',role:'Librera',x:27*TILE+44,y:38*TILE+28"), "the librarian stands outside the library entrance");
assert(js.includes("function checkQuests(") && js.includes("function claimQuest("), "quest progress and rewards are implemented");
assert(js.includes("function gatherNode("), "world resources can be collected");
assert(js.includes("function startShift(") && js.includes("function workChoice(") && js.includes("function finishShift("), "jobs require completing tasks before payment");
assert(js.includes("orders:['Una bebida de café recién molido.") && js.includes("¿Qué acción o producto corresponde a esta situación?"), "job shifts use contextual orders rather than repeating the answer verbatim");
assert(js.includes("workHits*5-workWrong*2") && js.includes("state.energy=clamp(state.energy-17"), "job accuracy affects pay and shifts consume energy");

assert(js.includes("function buyItem(") && js.includes("function useItem(") && js.includes("function sellItem("), "the shop and inventory have working item actions");
assert(js.includes("function restAtHome("), "resting advances time and restores needs");

assert(js.includes("WORLD_W=88*TILE,WORLD_H=64*TILE"), "the overworld is expanded to 88 by 64 tiles");
assert(js.includes("Math.min(WORLD_W,viewX+vw)") && js.includes("Math.min(WORLD_H,viewY+vh)"), "camera bounds clip the expanded map correctly");
assert(js.includes("function drawEasternLandmarks(") && js.includes("function isWater(tx,ty)") && js.includes("Costa de la Bruma"), "the eastern forest and coast have distinct terrain and region names");
assert(js.includes("[72,4,0]") && !js.includes("[73,4,0]") && !js.includes("[84,23,4]"), "trees no longer obstruct the main eastern travel routes");
assert(js.includes("id:'observatory'") && js.includes("id:'pier'"), "the expanded map has a new observatory and pier");
assert(js.includes('class="world-map"') && js.includes('class="map-pin"') && js.includes('class="map-player"'), "the map panel renders the world, destinations and live player marker");
assert(js.includes("skinTones=[") && js.includes("hairTones=[") && js.includes("outfitStyles=[") && js.includes("accessoryStyles=["), "the character has expanded skin hair outfit and accessory palettes");
assert(js.includes("c.dir==='left'") && js.includes("c.dir==='right'") && js.includes("c.dir==='up'"), "the avatar face and hair react to facing direction");
assert(js.includes('data-action="appearance"') && js.includes("state.profile[slot]=value"), "appearance choices apply instantly and persist");
assert(js.includes("makeChoices('outfit'") && js.includes("makeChoices('accessory'"), "character appearance options remain accessible from the in-game character menu");


assert(html.includes('assets/mmo/kenney-dungeon-data.js') && html.includes("window.LUNARIA_DUNGEON"), "Tiny Dungeon CC0 sprites are bundled locally");
assert(js.includes("function drawDungeonWorld(") && js.includes("function drawDungeonKenney("), "the separate dungeon scene renders from pixel-art assets");
assert(js.includes("function enterDungeon(") && js.includes("function leaveDungeon("), "the crypt can be entered and exited through the same door");
assert(js.includes("if(id==='ruins'){enterDungeon();return;}"), "interacting with the ruins opens the crypt");
assert(js.includes("state.location=dungeonMode?'dungeon':'town'") && js.includes("state.returnPosition"), "crypt location and town return point are saved");
assert(js.includes("type:'chest'") && js.includes("type:'crystal'") && js.includes("type:'enemy'") && js.includes("type:'exit'"), "the crypt contains a chest, mining nodes, monsters and an exit");
assert(js.includes("addItem('moonstone',1)") && js.includes("addItem('relic',1)"), "crypt rewards enter the normal inventory");
assert(js.includes("id:'crypt',title:'Ecos bajo la piedra'") && js.includes("goal:'moonstone'"), "Leo offers a repeatable crypt discovery quest");
assert(js.includes("function updateDungeonPlayer(") && js.includes("dungeonMode){updateDungeonPlayer(dt);return;}"), "the crypt uses room-specific movement and collisions");

assert(js.includes("state.dungeonOpened['crypt-guardian']") && js.includes("El guardián mantiene el sello dormido"), "the guardian must be defeated before activating the seal");
assert(js.includes("removeItem('moonstone',3)") && js.includes("crypt-hidden-chest"), "the secret chamber consumes three moonstones and reveals bonus loot");
assert(js.includes("t.id==='crypt-guardian'&&state.dungeonOpened[t.id]"), "the main guardian does not respawn after defeat");
assert(js.includes("scale=Math.min(1,vw/DUNGEON_W,vh/DUNGEON_H)") && js.includes("ctx.scale(scale,scale)"), "the crypt scales to fit narrow mobile screens");


assert(js.includes("type:'altar'") && js.includes("requiresSeal:true"), "a rune seal gates a hidden bonus chamber");
assert(js.includes("state.inventory.moonstone||0)<3") && js.includes("removeItem('moonstone',3)"), "three moonstones are required to activate the chamber seal");
assert(js.includes("state.progress.guardian=(state.progress.guardian||0)+1"), "defeating the guardian advances Leo's quest");
assert(js.includes("id:'crypt-wisp'") && js.includes("id:'crypt-sentinel'"), "the crypt has additional enemy encounters");
assert(js.includes("if(type==='map'&&dungeonMode)"), "the dungeon map shows its own objectives and progress");
assert(js.includes("state.energy=clamp(state.energy-6,0,100)"), "entering the crypt consumes energy");



assert(html.includes('assets/mmo/kenney-farm-data.js') && html.includes("window.LUNARIA_FARM"), "Tiny Farm CC0 assets are loaded locally");
assert(js.includes("function drawFarmYard(") && js.includes("function drawFarmCrop("), "farm plots and growing crop stages are rendered");
assert(js.includes("id:'vera'") && js.includes("function npcAt("), "the farmer NPC is part of the town");
assert(js.includes("id:'carrot-1'") && js.includes("id:'tomato-1'") && js.includes("id:'corn-1'"), "multiple crops have harvestable world nodes");
assert(js.includes("state.progress[n.type]=(state.progress[n.type]||0)+1"), "harvested crops advance their matching quest progress");
assert(js.includes("id:'harvest'") && js.includes("goal:'carrot'"), "Vera offers a vegetable harvesting quest");
assert(js.includes("farm-soup") && js.includes("pumpkin-cookie"), "farm produce can be cooked into food");
assert(js.includes("name:'Ayudante de huerta'") && js.includes("data-job=\"farm\""), "the farm offers a playable paid work shift");
assert(js.includes("function drawFarmAnimals(") && js.includes("120+frame"), "the chicken pen displays animated farm animals");
assert(js.includes("id:'egg-a'") && js.includes("id:'egg-b'") && js.includes("type:'egg'"), "eggs can be collected from the farm pen");
assert(js.includes("id:'eggs'") && js.includes("goal:'egg'"), "Vera has a second egg-collection quest");
assert(js.includes("egg:{name:'Huevo fresco'"), "eggs can be stored, eaten and sold");
assert(!js.includes("[64,41,5]"), "forest collision trees stay clear of the crop beds");


assert(html.includes('assets/mmo/kenney-data.js'), "Kenney CC0 tile data is loaded locally");
assert(html.includes("window.LUNARIA_KENNEY") && html.includes("function drawKenney("), "the Kenney sprite atlas is decoded into runtime images");
assert(js.includes("function drawLunariaSprite(") && js.includes("function drawPathFringe(") && js.includes("function drawTree("), "ground, paths and trees use the aligned original Lunaria sprite sheet");
assert(html.includes("assets/lunaria-pixel-pack.svg") && js.includes("const sx=(id%16)*16"), "the original sprite sheet uses exact 16-pixel source cells");
assert(js.includes("function drawTownDecor(") && js.includes("function drawFence("), "town props, flowers, trees and fences use reusable sprites");
assert(js.includes("function drawCommunityGarden(") && js.includes("drawCommunityGarden();"), "the flower garden is composed from reusable pixel-art tiles");
assert(js.includes("flower-b") && js.includes("flower-c"), "garden flowers are collectible world resources");
assert((js.match(/\[\d+,\d+,\d+\]/g)||[]).length>55, "the expanded forest contains more environmental sprites");
assert(js.includes("Deep, layered roof with a bright ridge") && js.includes("Windows with warm interiors") && js.includes("Recessed entrance"), "houses have layered pixel roofs, framed windows and aligned doors");
assert(js.includes("const center=tx*TILE+8,base=ty*TILE+16,x=center-40,y=base-104") && js.includes("for(let i=0;i<26;i++)"), "trees render as large, layered, detailed canopies with a substantial trunk");
assert(js.includes("const fenceSolids=[") && js.includes("{x:77*TILE,y:25*TILE,w:8*TILE,h:16}") && js.includes("{x:54*TILE,y:36*TILE,w:16,h:9*TILE}"), "town, garden, eastern and rotated farm fences have solid collision shapes");
assert(js.includes("function renderAppearancePreview()") && html.includes('id="appearance-preview"') && js.includes("if(type==='character')renderAppearancePreview();"), "the character menu displays a live preview of the selected skin");

assert(js.includes("function soundEffect(") && js.includes("function syncMusic("), "sound effects and optional ambient music are implemented");
assert(js.includes('data-setting="quality"') && js.includes('data-setting="fps"'), "graphics quality and frame-rate settings are available");
assert(js.includes("quality.scale") && js.includes("canvas.width=Math.max(240"), "graphics quality changes internal render resolution");
assert(js.includes("function handleGameKeyDown(") && js.includes("waitingForKey"), "keyboard bindings can be reassigned interactively");
assert(js.includes("function updateDungeonPlayer(dt)") && js.includes("moveTarget={x:clamp((sx-ox)/scale"), "the dungeon also uses click-to-move instead of directional keys");
assert(js.includes('data-setting="effects"') && js.includes('data-setting="music"') && js.includes('data-setting="volume"'), "effects, ambient music and master volume have controls");
assert(js.includes("const frameLimit=1000/Math.max(30,Math.min(60,Number(state.settings.fps)||60))") && js.includes("fps:60") && js.includes("const dt=Math.min(.05"), "the render loop targets 60 FPS by default with a stable delta cap and an adjustable lower cap");
assert(!html.includes("Idle Guy Life"), "the previous idle-game title has been replaced");

if (scriptStart >= 0 && scriptEnd > scriptStart) {
  const file = "/tmp/lunaria-game.js";
  writeFileSync(file, js);
  execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
  unlinkSync(file);
} else {
  assert(false, "inline JavaScript entry point exists");
}

if (process.exitCode) {
  console.error("Lunaria static checks failed.");
} else {
  console.log("All Lunaria static checks passed.");
}
