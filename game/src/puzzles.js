// The puzzle chain. Each hotspot answers from the story, not from mashing
// items together: the desk hides fish, the gull trades fish for the brass
// key, the telescope chart only makes sense beside the torn map, and the
// sea chest only opens when the key is turned the way the chart teaches.
// Every act returns a small report so the game can play the right sound.
import { addItem, flag, hasItem, removeItem, say, setFlag } from './state.js';

export function actOn(id, state) {
  if (state.screen === 'won') return { sound: 'none' };
  if (id === 'desk') return actDesk(state);
  if (id === 'gull') return actGull(state);
  if (id === 'telescope') return actTelescope(state);
  if (id === 'chest') return actChest(state);
  return { sound: 'none' };
}

function actDesk(state) {
  if (!flag(state, 'fishFound')) {
    setFlag(state, 'fishFound');
    state.drawerOpen = true;
    addItem(state, 'fish');
    say(state, 'Wren', 'A tin of dried fish, tucked in the drawer. The gull on the barrel has been eyeing it all morning.');
    return { sound: 'pickup', toast: 'Found: Dried fish' };
  }
  if (!flag(state, 'deskRead')) {
    setFlag(state, 'deskRead');
    state.drawerOpen = true;
    say(state, 'Wren', 'The keeper note says: the gull loves shiny fish, and the star chart only answers a torn map. The chest key never leaves the gull sight.');
    return { sound: 'click' };
  }
  state.drawerOpen = true;
  say(state, 'Wren', 'Charts, ink, and one cold candle. The drawer is empty now. The keeper kept this room tidy to the last day.');
  return { sound: 'click' };
}

function actGull(state) {
  state.gullLinesHeard += 1;
  if (!flag(state, 'fishGiven')) {
    setFlag(state, 'gullMet');
    if (hasItem(state, 'fish')) {
      setFlag(state, 'fishGiven');
      removeItem(state, 'fish');
      addItem(state, 'key');
      setFlag(state, 'keyHeld');
      say(state, 'Pip', 'Fish! Oh, fine, fair trade. The brass key is yours. It opens the sea chest, but the chart knows the trick. Turn it twice.');
      return { sound: 'chime', toast: 'Traded fish for the Brass key' };
    }
    if (state.selected === 'map') {
      say(state, 'Pip', 'A torn map! Half a sky. Show it to the telescope and the stars will line up. Bring me fish and I will trade you the key.');
      return { sound: 'caw' };
    }
    say(state, 'Pip', 'A cartographer! I guard this room for the keeper. Bring me something shiny to eat and I will trade fair.');
    return { sound: 'caw' };
  }
  if (flag(state, 'chestOpen')) {
    say(state, 'Pip', 'The log! Read it aloud, quick. The keeper wrote the light back into being.');
    return { sound: 'caw' };
  }
  if (flag(state, 'mapMatched')) {
    say(state, 'Pip', 'You matched the stars and you fed me. Turn the key twice, mind. Twice, like a gull blinks.');
    return { sound: 'caw' };
  }
  say(state, 'Pip', 'You fed me, so I remember you. The chart by the telescope knows the chest secret. Show it your torn map.');
  return { sound: 'caw' };
}

function actTelescope(state) {
  if (!flag(state, 'mapMatched')) {
    if (hasItem(state, 'map') || state.selected === 'map') {
      setFlag(state, 'mapMatched');
      state.chartOpen = true;
      say(state, 'Wren', 'The torn edge fits the chart exactly. Three stars point at the chest, and a note in the margin says: turn the key twice, never once.');
      return { sound: 'chime', toast: 'Star chart matched' };
    }
    say(state, 'Wren', 'The brass telescope shows a star chart with a torn edge. Something is missing. A map fragment would fit here.');
    return { sound: 'click' };
  }
  state.chartOpen = true;
  say(state, 'Wren', 'Three stars point at the chest. Turn the key twice, never once. The keeper wrote it plain as day.');
  return { sound: 'click' };
}

function actChest(state) {
  if (flag(state, 'chestOpen')) {
    state.logOpen = true;
    if (!flag(state, 'logRead')) {
      setFlag(state, 'logRead');
      addItem(state, 'log');
      say(state, 'Keeper log', 'If you read this, the light has slept long enough. Speak the lamp awake: the keeper light answers a kind hand, not a key.');
      return { sound: 'pickup', toast: 'Found: Keeper log' };
    }
    say(state, 'Keeper log', 'The keeper last page asks only one thing: light the lamp and let the bay see the shore again.');
    return { sound: 'click' };
  }
  if (!flag(state, 'keyHeld')) {
    say(state, 'Wren', 'Locked tight, and the lock is older than the room. The gull keeps eyeing the keyhole like it knows where the key sleeps.');
    return { sound: 'locked' };
  }
  if (!flag(state, 'mapMatched')) {
    say(state, 'Wren', 'The key turns halfway and sticks. The chart on the telescope must know why. Match the torn map to it first.');
    return { sound: 'locked' };
  }
  setFlag(state, 'chestOpen');
  state.logOpen = true;
  state.chartOpen = false;
  state.drawerOpen = false;
  addItem(state, 'log');
  setFlag(state, 'logRead');
  say(state, 'Wren', 'Twice, like Pip said. The chest opens on the keeper log, and the last page is a plea: light the lamp.');
  return { sound: 'chime', toast: 'The sea chest is open' };
}

export function lightTheLamp(state) {
  if (state.screen === 'won') return { sound: 'none' };
  if (!flag(state, 'chestOpen')) return { sound: 'none' };
  setFlag(state, 'lightLit');
  state.screen = 'won';
  state.logOpen = false;
  state.chartOpen = false;
  say(state, 'Wren', 'The light is lit again. The bay glows, the gulls cry, and the keeper room feels like home.');
  return { sound: 'win' };
}

export function progressText(state) {
  const done = ['fishFound', 'fishGiven', 'mapMatched', 'chestOpen', 'lightLit'].filter((k) => flag(state, k)).length;
  return done + ' of 5 clues found';
}
