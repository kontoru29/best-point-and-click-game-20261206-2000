// The whole game state in one place. Every flag the puzzles and the gull
// remember lives here, so a screenshot stage can set the same flags a real
// playthrough sets and the dialogue always reads from real state.
export const VIEW_W = 1280;
export const VIEW_H = 720;
export const FLOOR_Y = 470;

export const ITEM_DEFS = {
  map: { name: 'Torn map', blurb: 'A chart torn in half. Stars mark the keeper route.' },
  fish: { name: 'Dried fish', blurb: 'Salty and shiny. A gull would love this.' },
  key: { name: 'Brass key', blurb: 'Warm from a gull beak. It fits the sea chest.' },
  log: { name: 'Keeper log', blurb: 'The keeper last words, written in faded ink.' },
};

export function createState() {
  return {
    screen: 'play',
    wren: { x: 640, targetX: 640, walking: false, face: 1, step: 0 },
    flags: {
      fishFound: false,
      deskRead: false,
      gullMet: false,
      fishGiven: false,
      keyHeld: false,
      mapMatched: false,
      chestOpen: false,
      lightLit: false,
      logRead: false,
    },
    inventory: ['map'],
    selected: null,
    dialogue: { speaker: 'Wren', text: 'The keeper is gone, but the lamp room still smells of ink.' },
    drawerOpen: false,
    chartOpen: false,
    logOpen: false,
    gullLinesHeard: 0,
    stepsTaken: 0,
    hover: null,
    mouse: { x: 0, y: 0, inside: false },
    toast: '',
    toastUntil: 0,
  };
}

export function hasItem(state, id) {
  return state.inventory.indexOf(id) >= 0;
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  const at = state.inventory.indexOf(id);
  if (at >= 0) state.inventory.splice(at, 1);
  if (state.selected === id) state.selected = null;
}

export function flag(state, key) {
  return state.flags[key] === true;
}

export function setFlag(state, key) {
  state.flags[key] = true;
}

export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}
