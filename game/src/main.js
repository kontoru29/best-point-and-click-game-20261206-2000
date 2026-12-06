// Bootstrap: find the canvas, start the game, and stage the screenshot
// scenes. A shot is a real game state, set through the same flags a real
// playthrough sets, with dialogue read from the game own lines. The auto
// test plays the whole puzzle chain through the real click path.
import { createGame } from './game.js';
import { addItem, hasItem, say, setFlag } from './state.js';
import { gullLine } from './gull.js';

const canvas = document.getElementById('game');
const game = createGame(canvas);
const state = game.state;

function stageCover() {
  setFlag(state, 'fishFound');
  addItem(state, 'fish');
  state.drawerOpen = true;
  state.wren.x = 430;
  state.wren.targetX = 430;
  say(state, 'Pip', gullLine(state));
}

function stageDesk() {
  setFlag(state, 'fishFound');
  addItem(state, 'fish');
  state.drawerOpen = true;
  state.wren.x = 250;
  state.wren.targetX = 250;
  say(state, 'Wren', 'A tin of dried fish, tucked in the drawer. The gull on the barrel has been eyeing it all morning.');
}

function stageTelescope() {
  setFlag(state, 'fishFound');
  setFlag(state, 'fishGiven');
  setFlag(state, 'keyHeld');
  setFlag(state, 'mapMatched');
  addItem(state, 'key');
  state.chartOpen = true;
  state.wren.x = 980;
  state.wren.targetX = 980;
  say(state, 'Wren', 'The torn edge fits the chart exactly. Three stars point at the chest, and a note in the margin says: turn the key twice, never once.');
}

function stageChest() {
  setFlag(state, 'fishFound');
  setFlag(state, 'fishGiven');
  setFlag(state, 'keyHeld');
  setFlag(state, 'mapMatched');
  setFlag(state, 'chestOpen');
  setFlag(state, 'logRead');
  setFlag(state, 'lightLit');
  addItem(state, 'key');
  addItem(state, 'log');
  state.screen = 'won';
  state.wren.x = 810;
  state.wren.targetX = 810;
  state.stepsTaken = 14;
  state.gullLinesHeard = 4;
  say(state, 'Wren', 'The light is lit again. The bay glows, the gulls cry, and the keeper room feels like home.');
}

export function stageShot(name) {
  if (name === 'desk') stageDesk();
  else if (name === 'telescope') stageTelescope();
  else if (name === 'chest') stageChest();
  else stageCover();
  return name;
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) stageShot(shot);

if (params.get('test') === 'auto') {
  window.__testDone = false;
  window.__testResult = '';
  setTimeout(() => {
    const steps = [];
    try {
      game.actNow('desk');
      steps.push('fish:' + (hasItem(state, 'fish') ? 'yes' : 'no'));
      game.actNow('gull');
      steps.push('key:' + (hasItem(state, 'key') ? 'yes' : 'no'));
      game.actNow('telescope');
      steps.push('chart:' + (state.flags.mapMatched ? 'yes' : 'no'));
      game.actNow('chest');
      steps.push('chest:' + (state.flags.chestOpen ? 'yes' : 'no'));
      game.actNow('chest');
      steps.push('log:' + (hasItem(state, 'log') ? 'yes' : 'no'));
      game.lightTheLamp();
      steps.push('lit:' + (state.flags.lightLit ? 'yes' : 'no'));
      steps.push('screen:' + state.screen);
      window.__testResult = steps.join(' ');
      document.title = 'TEST ' + window.__testResult;
    } catch (err) {
      window.__testResult = 'ERROR ' + err.message;
      document.title = 'TEST ' + window.__testResult;
    }
    window.__testDone = true;
  }, 600);
}
