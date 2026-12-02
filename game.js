const VOTKINSK_STOP_ARRIVAL = { x: 115, y: 545 };
const ITALMAS_AFTER_QUEST = { x: 1055, y: 400, approach: [1000, 550] };

/* карты */
const MAPS = {
  electron: {
    name: 'ДК «Электрон»',
    bg: 'map1/electron.jpg',
    start: { x: 910, y: 850 },
    zones: [
      { x: 108, y: 430, w: 1704, h: 520 },
      { x: 850, y: 416, w: 220, h: 144 },
      { x: 842, y: 944, w: 236, h: 136 }
    ],
    blockers: [
      [97, 430, 163, 544], [176, 430, 574, 545],
      [1400, 430, 1460, 546], [1473, 430, 1756, 545], [1775, 430, 1820, 545],
      [775, 430, 836, 484], [1088, 430, 1143, 484],
      [97, 811, 163, 943], [170, 738, 570, 944],
      [1407, 738, 1770, 944], [1775, 805, 1820, 943]
    ],
    stops: [],
    exit: { x: 960, y: 424, markerY: 363, target: 'votkinsk', label: 'Дверь в Воткинск', automatic: true }
  },
  votkinsk: {
    name: 'Воткинск',
    bg: 'map1/Votkinsk-resized.webp',
    mask: 'map1/mask/votkinsk-roads.png',
    blockers: [
      [440, 26, 713, 191], [827, 42, 1058, 193], [1380, 27, 1720, 188],
      [710, 330, 1305, 503], [857, 536, 1060, 614], [1520, 337, 1802, 546],
      [383, 831, 810, 1008], [931, 843, 1214, 1003], [1521, 718, 1658, 902]
    ],
    start: { x: 1340, y: 640 },
    zones: [
      { x: 0, y: 700, w: 2800, h: 70 },
      { x: 0, y: 200, w: 2800, h: 70 },
      { x: 1350, y: 200, w: 100, h: 1000 },
      { x: 200, y: 200, w: 100, h: 1000 },
      { x: 1180, y: 0, w: 100, h: 200 },
      { x: 150, y: 0, w: 100, h: 200 }
    ],
    stops: [
      {
        x: 165, y: 630, label: 'Остановка', targets: [
          { map: 'izhevsk', spawnPos: { x: 1750, y: 600 }, name: 'Ижевск' }
        ]
      }
    ]
  },
  izhevsk: {
    name: 'Ижевск',
    bg: 'map1/Izhevsk-resized.webp',
    mask: 'map1/mask/izhevsk-roads.png',
    blockers: [
      [231, 141, 373, 274], [455, 205, 594, 285], [669, 145, 790, 282],
      [840, 355, 1082, 544], [911, 586, 1022, 670],
      [304, 425, 583, 612], [299, 661, 643, 765],
      [1368, 446, 1655, 590], [1357, 699, 1640, 765]
    ],
    start: { x: 662, y: 540 },
    zones: [
      { x: 0, y: 780, w: 2800, h: 70 },
      { x: 200, y: 300, w: 2000, h: 70 },
      { x: 880, y: 100, w: 160, h: 200 },
      { x: 680, y: 300, w: 70, h: 2000 },
      { x: 1200, y: 300, w: 70, h: 2000 },
      { x: 150, y: 300, w: 70, h: 1800 },
      { x: 1750, y: 300, w: 70, h: 2000 }
    ],
    stops: [
      {
        x: 1785, y: 635, label: 'Остановка', targets: [
          { map: 'votkinsk', spawnPos: VOTKINSK_STOP_ARRIVAL, name: 'Воткинск' }
        ]
      },
      {
        x: 165, y: 635, label: 'Остановка', targets: [
          { map: 'kazan', spawnPos: { x: 1720, y: 530 }, name: 'Казань' }
        ]
      }
    ]
  },
  forest: {
    name: 'Лес',
    bg: 'map1/forest-resized.webp',
    mask: 'map1/mask/forest-roads.png',
    start: { x: 960, y: 880 },
    zones: [
      { x: 900, y: 0, w: 150, h: 2000 }
    ],
    stops: []
  },
  kazan: {
    name: 'Казань',
    bg: 'map1/Kazan-resized.webp',
    mask: 'map1/mask/kazan-roads.png',
    blockers: [
      [736, 15, 961, 158], [1171, 14, 1501, 158],
      [621, 261, 846, 501], [877, 260, 1031, 528], [1100, 385, 1494, 557],
      [329, 611, 1665, 680], [368, 844, 921, 1039], [1149, 839, 1547, 1040]
    ],
    start: { x: 1700, y: 540 },
    zones: [
      { x: 0, y: 750, w: 2000, h: 50 },
      { x: 560, y: 200, w: 1200, h: 50 },
      { x: 1700, y: 200, w: 100, h: 1000 },
      { x: 200, y: 600, w: 100, h: 1000 },
      { x: 250, y: 400, w: 50, h: 500 }
    ],
    stops: [
      {
        x: 1775, y: 565, label: 'Остановка', targets: [
          { map: 'izhevsk', spawnPos: { x: 130, y: 600 }, name: 'Ижевск' }
        ]
      },
      {
        x: 285, y: 585, label: 'Остановка', targets: [
          { map: 'sviyagsk', spawnPos: { x: 1740, y: 610 }, name: 'Свияжск' }
        ]
      }
    ]
  },
  sviyagsk: {
    name: 'Поляна Шурале',
    bg: 'map1/shurale.jpg',
    mask: 'map1/mask/forest-roads.png',
    start: { x: 900, y: 750 },
    zones: [
      { x: 250, y: 780, w: 1400, h: 40 },
      { x: 720, y: 800, w: 900, h: 40 },
      { x: 900, y: 800, w: 150, h: 70 },
      { x: 250, y: 650, w: 40, h: 150 },
      { x: 1600, y: 650, w: 100, h: 150 }
    ],
        stops: [
      {
        // Остановка на Удмуртию (сделаем её сверху)
        x: 1000, y: 100, label: 'Причал', targets: [
          { map: 'udmurt', spawnPos: { x: 1000, y: 890 }, name: 'Удмуртия' }
        ]
      },
      {
        // Остановка на Казань (сделаем её снизу)
        x: 1000, y: 1000, label: 'Причал', targets: [
          { map: 'kazan', spawnPos: { x: 200, y: 540 }, name: 'Казань' }
        ]
      }
    ]
  },

  udmurt: {
    name: 'Удмуртия',
    bg: 'map1/udmurt.webp',
    mask: 'map1/mask/udmurt-roads.png',
    start: { x: 1000, y: 890 },
    zones: [
      { x: 0, y: 0, w: 1920, h: 1080 }
    ],
    stops: [
      {
        x: 1055, y: 1020, label: 'Остановка', targets: [
          { map: 'sviyagsk', spawnPos: { x: 140, y: 620 }, name: 'Поляна Шурале' }
        ]
      }
    ],
    
    house: { x: 939, y: 244, target: 'udmurt_house', spawnPos: { x: 960, y: 700 } }
  },

  udmurt_house: {
    name: 'Дом в Удмуртии',
    bg: 'map1/udmurt_house.webp',
    mask: 'map1/mask/udmurt_house-walkable.png',
    start: { x: 960, y: 700 },
    zones: [{ x: 0, y: 0, w: 1920, h: 1080 }],
    stops: [],
    exit: { x: 905, y: 963, target: 'udmurt', spawnPos: { x: 870, y: 205 } }
  },

  quest_italmas: { name: 'Поляна Италмас', bg: 'mini-games/italmas/field.webp', start: { x: 910, y: 540 }, zones: [{ x: 100, y: 100, w: 1720, h: 880 }], stops: [] },
  quest_piano: { name: 'Рояль', bg: 'map1/Votkinsk-resized.webp', start: { x: 960, y: 540 }, zones: [{ x: 0, y: 0, w: 1920, h: 1080 }], stops: [] },
  quest_medals: { name: 'Музей', bg: 'map1/Izhevsk-resized.webp', start: { x: 960, y: 540 }, zones: [{ x: 0, y: 0, w: 1920, h: 1080 }], stops: [] },
  quest_tower: { name: 'Стройка', bg: 'map1/Kazan-resized.webp', start: { x: 960, y: 540 }, zones: [{ x: 0, y: 0, w: 1920, h: 1080 }], stops: [] },
  quest_signs: { name: 'Поляна Шурале', bg: 'map1/forest-resized.webp', start: { x: 960, y: 540 }, zones: [{ x: 0, y: 0, w: 1920, h: 1080 }], stops: [] }
};

const QUESTS = {
  quest_italmas: { npc: 'italmas', from: 'forest', action: 'Помочь Италмас', icon: '🌼', goal: 'Цветы' },
  quest_piano: { npc: 'chaikovski', from: 'votkinsk', action: 'Настроить рояль', icon: '🎵' },
  quest_medals: { npc: 'kalashnikov', from: 'izhevsk', action: 'Разобрать музейные медали', icon: '🏅' },
  quest_tower: { npc: 'plotnik', from: 'kazan', action: 'Построить башню', icon: '🧱' },
  quest_signs: { npc: 'shurale', from: 'sviyagsk', action: 'Пройти испытания Шурале', icon: '🌿' }
};

const TRANSITIONS = {
  izhevsk: { up: { map: 'forest', spawn: 'bottom' } },
  forest: { down: { map: 'izhevsk', spawn: 'top' } }
};

const BLOOM_BACKGROUND = 'mini-games/italmas/forest_italmas.webp';
const DIRECTIONS = ['up', 'down', 'left', 'right'];
const ASSETS = {
  hero: 'img/hero/walk.webp',
  elik: 'pers/elik/walk.webp',
  heroPortrait: 'img/hero/portrait.webp'
};
const WALK_FRAMES = [1, 0, 2, 0];
const HERO_STEP_DISTANCE = 22;
const WORLD_W = 1920, WORLD_H = 1080, HERO_W = 100, HERO_H = 100, HERO_SPEED = 5;
const SPAWN_MARGIN = 80, SPAWN_SEARCH_RADIUS = 800;
const INTERACTION_DISTANCE = 130;

const state = {
  map: 'electron', started: false, transitioning: false,
  dialogOpen: false, dialogJustOpened: false, stopDialogOpen: false,
  debugZones: false, dialogPages: [], dialogPageIndex: 0,
  npcs: {}, currentNpcId: null, forestBloom: EchoStorage.get('italmasQuestCompleted') === 'true',
  currentStop: null,
  quest: { active: false, collected: 0, total: 10, timeLeft: 60, flowers: [], sparks: [], spawnTimer: 0, result: null },
  houseItems: {},
  domovVisible: false,
  domovDialog: null,
  houseItemsData: {},
  domovData: null,
  domovQuiz: null
};

const hero = { x: 1700, y: 540, direction: 'down', walkDistance: 0 };

const elik = { x: 0, y: 0, direction: 'down', walkTime: 0 };
const ELIK_DISTANCE = 85;
const ELIK_FRAME_DURATION = 0.12;

const world = document.getElementById('world');
const mapViewport = document.getElementById('mapViewport');
const touchDpad = document.getElementById('touchDpad');
const touchMedia = window.matchMedia('(any-pointer: coarse)');
const game = document.getElementById('game');
const worldHeader = document.getElementById('worldHeader');
const touchInteract = document.getElementById('touchInteract');
const joystickView = document.getElementById('floatingJoystick');
const joystickKnob = document.getElementById('joystickKnob');
const controlsSettings = document.getElementById('controlsSettings');
const worldMenu = document.getElementById('worldMenu');
const openWorldMenu = document.getElementById('openWorldMenu');
const routeGuide = document.getElementById('routeGuide');
const routeList = document.getElementById('routeList');
const routeInstructions = document.getElementById('routeInstructions');
const touchCapable = () => touchMedia.matches || navigator.maxTouchPoints > 0;
const interactionTargets = new Map();
// Map coordinates for objects whose visual centers are off the walkable path.
const approachPoints = {
  sunduk: [1455, 765], pechka: [420, 569], pryalka: [402, 760],
  kalashnikov: [664, 680], plotnik: [860, 302]
};
const camera = createWorldCamera(world, mapViewport, WORLD_W, WORLD_H);
const bgEl = document.getElementById('bg');
const heroEl = document.getElementById('hero');
const elikEl = document.getElementById('elik');
const worldGuideHost = document.getElementById('worldGuide');
const worldGuide = EchoElik.mountWorld(worldGuideHost);
let elikEmoteTimer;
let elikMood;

function setElikMood(mood, duration) {
  clearTimeout(elikEmoteTimer);
  elikMood = mood;
  elikEmoteTimer = setTimeout(() => {
    elikMood = null;
  }, duration);
}

function showElikEmote(win) {
  setElikMood(win ? 'praise' : 'hint', 4200);
  const message = win ? 'Отличная работа! Задание выполнено.' : 'Хорошая попытка! Можно попробовать ещё раз.';
  worldGuide.say(message, win ? 'praise' : 'hint');
}
const houseHint = document.getElementById('houseHint');
const npcsLayer = document.getElementById('npcsLayer');
const stopsLayer = document.getElementById('stopsLayer');
const questLayer = document.getElementById('questLayer');
const questPanel = document.getElementById('questPanel');
const forestShortcut = document.getElementById('forestShortcut');
forestShortcut.addEventListener('click', () => {
  worldMenu.close();
  if (canControlWorld()) goToMap('forest');
});
const transitionsLayer = document.getElementById('transitionsLayer');
const zonesLayer = document.getElementById('zonesLayer');
const statusEl = document.getElementById('status');
const dialog = document.getElementById('dialog');
const dlgHeroImg = document.getElementById('dlgHeroImg');
const dlgTitle = document.getElementById('dlgTitle');
const dlgSubtitle = document.getElementById('dlgSubtitle');
const dlgText = document.getElementById('dlgText');
const dlgCounter = document.getElementById('dlgCounter');
const dlgPage = document.getElementById('dlgPage');
const btnClose = document.getElementById('btnClose');
const btnQuest = document.getElementById('btnQuest');
const itemAtlas = document.getElementById('itemAtlas');
document.getElementById('worldNav').addEventListener('click', event => {
  if (event.target.closest('a') && !state.transitioning) saveGamePosition();
});
const loading = document.getElementById('sceneLoading');
const loadingMessage = document.getElementById('loadingMessage');
const loadingProgress = document.getElementById('loadingProgress');
const loadingPercent = document.getElementById('loadingPercent');
const retryScene = document.getElementById('retryScene');
let retryLoad;
let shuraleQuiz;
const debugHint = document.getElementById('debugHint');

const stopDialog = document.getElementById('stopDialog');
const stopDialogIcon = document.getElementById('stopDialogIcon');
const stopTitle = document.getElementById('stopTitle');
const stopQuestion = document.getElementById('stopQuestion');
const btnStopConfirm = document.getElementById('btnStopConfirm');
const btnStopCancel = document.getElementById('btnStopCancel');

const NPC_TO_LEGEND_ID = {
  domov: 'korkamurt',
  italmas: 'italmas'
};

async function loadMapNpcs(mapId) {
  if (state.npcs[mapId]) return state.npcs[mapId];
  const catalog = await EchoContent.load('data/catalog.json');
  const url = catalog.locations[mapId];
  if (!url) return [];
  const data = await EchoContent.load(url);
  state.npcs[mapId] = data.npcs || [];
  if (data.houseItems) state.houseItemsData[mapId] = data.houseItems;
  if (data.domovQuiz) state.domovQuiz = EchoContent.houseQuestions(data);
  const domovNpc = (data.npcs || []).find(n => n.id === 'domov');
  if (domovNpc) {
    state.domovData = {
      x: domovNpc.x,
      y: domovNpc.y,
      sprite: domovNpc.sprite,
      dialogSprite: domovNpc.dialogSprite
    };
  }
  return state.npcs[mapId];
}

const collisionMasks = new Map();
let currentMask = null;
let npcFootprints = [];

async function loadCollisionMask(map) {
  if (!map.mask) return null;
  if (collisionMasks.has(map.mask)) return collisionMasks.get(map.mask);

  const image = await EchoAssets.image(map.mask);
  EchoAssets.discard(map.mask);
  const canvas = document.createElement('canvas');
  canvas.width = WORLD_W;
  canvas.height = WORLD_H;
  const context = canvas.getContext('2d');
  context.drawImage(image, 0, 0, WORLD_W, WORLD_H);
  const pixels = context.getImageData(0, 0, WORLD_W, WORLD_H).data;
  const walkable = new Uint8Array(WORLD_W * WORLD_H);
  for (let i = 0; i < walkable.length; i++) {
    walkable[i] = pixels[4 * i] >= 170 && pixels[4 * i + 3] >= 128 ? 1 : 0;
  }
  if (!walkable.includes(1)) throw new Error(`Маска без проходов: ${map.mask}`);
  collisionMasks.set(map.mask, walkable);
  return walkable;
}

function isWalkablePixel(x, y) {
  if (x < 0 || y < 0 || x >= WORLD_W || y >= WORLD_H) return false;
  const { blockers, zones } = MAPS[state.map];
  if (blockers?.some(([left, top, right, bottom]) => x >= left && x <= right && y >= top && y <= bottom)) return false;
  if (currentMask) return currentMask[Math.floor(y) * WORLD_W + Math.floor(x)] === 1;
  return zones.some(z => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h);
}

function canStandAt(x, y) {
  const footX = x + HERO_W / 2;
  const footY = y + HERO_H - 6;
  return [-11, 0, 11].every(offset => isWalkablePixel(footX + offset, footY)) &&
    !npcFootprints.some(npc => Math.abs(footX - npc.x) < 33 && Math.abs(footY - npc.y) < 23);
}

function findNearestWalkablePosition(startX, startY, maxRadius = SPAWN_SEARCH_RADIUS) {
  if (canStandAt(startX, startY)) return { x: startX, y: startY };
  for (let radius = 10; radius <= maxRadius; radius += 10) {
    for (let dy = -radius; dy <= radius; dy += 10) {
      for (let dx = -radius; dx <= radius; dx += 10) {
        if (Math.abs(dx) !== radius && Math.abs(dy) !== radius) continue;
        const x = startX + dx, y = startY + dy;
        if (x >= 0 && y >= 0 && x <= WORLD_W - HERO_W && y <= WORLD_H - HERO_H && canStandAt(x, y)) return { x, y };
      }
    }
  }
  return null;
}

function renderDebugZones() {
  zonesLayer.innerHTML = '';
  zonesLayer.style.backgroundImage = '';
  if (!state.debugZones) return;
  if (currentMask) {
    zonesLayer.style.backgroundImage = `url("${MAPS[state.map].mask}")`;
    for (const [left, top, right, bottom] of MAPS[state.map].blockers || []) {
      const wall = document.createElement('div');
      wall.className = 'zone-blocker';
      Object.assign(wall.style, { left: `${left}px`, top: `${top}px`, width: `${right - left}px`, height: `${bottom - top}px` });
      zonesLayer.appendChild(wall);
    }
    return;
  }
  MAPS[state.map].zones.forEach((z, i) => {
    const div = document.createElement('div');
    div.className = 'zone-debug';
    div.style.left = z.x + 'px'; div.style.top = z.y + 'px';
    div.style.width = z.w + 'px'; div.style.height = z.h + 'px';
    div.dataset.label = `#${i}`;
    zonesLayer.appendChild(div);
  });
}

function spawnPosition(spawn) {
  switch (spawn) {
    case 'left': return { x: SPAWN_MARGIN, y: WORLD_H / 2 - HERO_H / 2 };
    case 'right': return { x: WORLD_W - HERO_W - SPAWN_MARGIN, y: WORLD_H / 2 - HERO_H / 2 };
    case 'top': return { x: WORLD_W / 2 - HERO_W / 2, y: SPAWN_MARGIN };
    case 'bottom': return { x: WORLD_W / 2 - HERO_W / 2, y: WORLD_H - HERO_H - SPAWN_MARGIN };
    default: return null;
  }
}

// Position and compatibility with older saves.
function saveGamePosition() {
  if (Object.hasOwn(MAPS, state.map) && !QUESTS[state.map] && Number.isFinite(hero.x) && Number.isFinite(hero.y)) {
    const saveData = { map: state.map, x: hero.x, y: hero.y, houseItems: state.houseItems, timestamp: Date.now() };
    EchoStorage.set('gameSave', JSON.stringify(saveData));
  }
}
function loadGamePosition() {
  const saved = EchoStorage.get('gameSave');
  if (!saved) return null;
  try {
    const position = JSON.parse(saved);
    if (position?.map === 'mariyl') return { ...position, map: 'sviyagsk', ...MAPS.sviyagsk.start };
    if (!position || !Object.hasOwn(MAPS, position.map) || !Number.isFinite(position.x) || !Number.isFinite(position.y)) return null;
    // Old saves may still be on the isolated pavement at the former Votkinsk stop.
    const footX = position.x + HERO_W / 2;
    const footY = position.y + HERO_H - 6;
    if (position.map === 'votkinsk' && footX >= 130 && footX <= 207 && footY >= 353 && footY <= 489) {
      return { ...position, ...VOTKINSK_STOP_ARRIVAL };
    }
    return position;
  } catch {
    // A broken save should still allow the game to start.
  }
  return null;
}

function updateRouteGuide(map) {
  const edges = { up: 'Север', down: 'Юг', left: 'Запад', right: 'Восток' };
  const routes = map.stops.map(stop => {
    const direction = stop.x < WORLD_W / 3 ? edges.left : stop.x > WORLD_W * 2 / 3 ? edges.right :
      stop.y < WORLD_H / 2 ? edges.up : edges.down;
    return [direction, `${stop.label} · ${stop.targets[0].name}`];
  });
  const transitions = Object.entries(TRANSITIONS[state.map] || {});
  for (const [edge, target] of transitions) {
    routes.push([edges[edge], `Дорога · ${MAPS[target.map].name}`]);
  }
  if (map.house) routes.push([edges.up, 'Вход в дом']);
  if (map.exit) routes.push([map.exit.y < WORLD_H / 2 ? edges.up : edges.down, map.exit.label || 'Выход из дома']);
  routeList.replaceChildren(...routes.map(([direction, name]) => {
    const item = document.createElement('li');
    const side = document.createElement('span');
    side.textContent = direction;
    item.append(side, name);
    return item;
  }));
  const instructions = [];
  if (map.stops.length) instructions.push('Подойди к остановке или причалу с названием пункта назначения.');
  if (transitions.length) instructions.push('Дороги между картами отмечены у края.');
  routeInstructions.textContent = instructions.join(' ');
  routeInstructions.hidden = !instructions.length;
  routeGuide.hidden = !routes.length;
}

function npcPlacement(npc) {
  return npc.id === 'italmas' && state.forestBloom ? ITALMAS_AFTER_QUEST : npc;
}

function beginLoading() {
  loading.hidden = false;
  mapViewport.setAttribute('aria-busy', 'true');
  loading.classList.remove('leaving');
  retryScene.hidden = true;
  loadingProgress.hidden = false;
  loadingProgress.removeAttribute('value');
  loadingPercent.textContent = '';
  loadingMessage.textContent = 'Элик: готовимся к путешествию.';
  worldHeader.inert = mapViewport.inert = worldGuideHost.inert = true;
}

async function finishLoading() {
  retryLoad = null;
  loading.classList.add('leaving');
  // Progress has reached 100%. Wait only for the optional visual transition.
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  loading.hidden = true;
  mapViewport.removeAttribute('aria-busy');
  worldHeader.inert = mapViewport.inert = worldGuideHost.inert = false;
}

function failLoading(error, retry) {
  console.error(error);
  loadingMessage.textContent = 'Элик: не получилось загрузить локацию. Попробуем ещё раз?';
  loadingProgress.hidden = true;
  loadingPercent.textContent = '';
  retryLoad = retry;
  retryScene.hidden = false;
  retryScene.focus();
}

retryScene.addEventListener('click', () => {
  const retry = retryLoad;
  retryLoad = null;
  retry?.();
});

async function prepareScene(mapId) {
  beginLoading();
  const map = MAPS[mapId];
  const background = mapId === 'forest' && state.forestBloom ? BLOOM_BACKGROUND : map.bg;
  const [npcs, catalog] = await Promise.all([loadMapNpcs(mapId), EchoContent.load('data/catalog.json')]);
  const pictures = new Set([background, ...Object.values(ASSETS),
    ...['greeting', 'praise', 'hint'].map(EchoElik.spriteFor),
    ...npcs.flatMap(npc => [npc.sprite, npc.dialogSprite]).filter(Boolean)]);
  if (map.stops.length) pictures.add('map1/ost.png');
  if (mapId === 'quest_italmas') {
    pictures.add('mini-games/italmas/flower.png');
    pictures.add('mini-games/italmas/iskra.png');
  }
  const tasks = [...pictures].map(path => EchoAssets.image(path));
  const maskIndex = map.mask ? tasks.push(loadCollisionMask(map)) - 1 : -1;
  const quizIndex = ['sviyagsk', 'quest_signs'].includes(mapId) ? tasks.push(EchoContent.load('shurale.json')) - 1 : -1;
  let loaded = 1 + Number(Boolean(catalog.locations[mapId]));
  const total = loaded + tasks.length;
  function showProgress() {
    loadingProgress.max = total;
    loadingProgress.value = loaded;
    const percent = Math.floor(loaded / total * 100);
    loadingPercent.textContent = `${percent}%`;
    const message = percent >= 60 ? 'Элик: скоро отправимся исследовать новый край!' :
      percent >= 25 ? 'Элик: открываем страницы легенд.' : 'Элик: готовимся к путешествию.';
    if (message !== loadingMessage.textContent) loadingMessage.textContent = message;
  }
  showProgress();
  const reports = await Promise.allSettled(tasks.map(async task => {
    const result = await task;
    loaded++;
    showProgress();
    return result;
  }));
  const failed = reports.find(report => report.status === 'rejected');
  if (failed) throw failed.reason;
  if (quizIndex >= 0) shuraleQuiz = reports[quizIndex].value.quiz;
  return { npcs, mask: maskIndex < 0 ? null : reports[maskIndex].value, background, guide: catalog.regionGuides?.[mapId] };
}

async function buildMap(spawn, spawnPos, mapId = state.map) {
  const { npcs, mask, background, guide } = await prepareScene(mapId);
  state.map = mapId;
  const firstVisit = worldGuide.enter(mapId, guide);
  const map = MAPS[mapId];
  const quest = QUESTS[state.map];
  updateRouteGuide(map);
  forestShortcut.hidden = state.map !== 'sviyagsk' || EchoStorage.get('shuraleQuestReward') === null;
  bgEl.style.backgroundImage = `url("${background}")`;
  statusEl.textContent = map.name;
  const inHouse = state.map === 'udmurt_house';
  world.classList.toggle('in-house', inHouse);
  houseHint.hidden = !inHouse;

  currentMask = mask;
  interactionTargets.clear();
  npcFootprints = [];
  npcsLayer.innerHTML = '';
  npcs.forEach(npc => {
    if (npc.id === 'domov') return;
    const placement = npcPlacement(npc);
    const footX = placement.x + 60, footY = placement.y + 150;
    npcFootprints.push({ x: footX, y: footY });
    const el = document.createElement('button');
    el.className = 'npc';
    el.dataset.npcId = npc.id;
    el.style.left = `${placement.x}px`; el.style.top = `${placement.y}px`;
    el.style.backgroundImage = `url("${npc.sprite}")`;
    if (npc.id !== 'italmas' || !state.forestBloom) {
      el.innerHTML = '<span class="npc-badge" aria-hidden="true">!</span>';
    }
    const [x, y] = placement.approach || approachPoints[npc.id] || [footX, footY];
    addInteraction(el, npc.title || 'Персонаж', x, y, 5, () => openNpc(npc));
    npcsLayer.appendChild(el);
  });

  stopsLayer.innerHTML = '';
  (map.stops || []).forEach((stop, i) => {
    const el = document.createElement('button');
    el.className = 'stop';
    el.dataset.stopIndex = i;
    el.style.left = `${stop.x}px`;
    el.style.top = `${stop.y}px`;
    const icon = document.createElement('span');
    icon.className = 'stop-marker';
    icon.innerHTML = '<img src="map1/ost.png" alt="">';
    const destination = document.createElement('span');
    destination.className = 'stop-destination';
    destination.textContent = stop.targets[0].name;
    el.append(icon, destination);
    addInteraction(el, `${stop.label} · ${destination.textContent}`, stop.x, stop.y, 4,
      () => openStopDialog(i));
    stopsLayer.appendChild(el);
  });

  const houseLayer = document.getElementById('houseLayer');
  if (houseLayer) houseLayer.innerHTML = '';

  if (map.house) {
    const h = document.createElement('button');
    h.className = 'house-marker';
    h.style.left = map.house.x + 'px'; h.style.top = map.house.y + 'px';
    h.innerHTML = '<span class="npc-badge" aria-hidden="true">!</span>';
    addInteraction(h, 'Войти в дом', map.house.x, map.house.y, 1,
      () => goToMap(map.house.target, null, map.house.spawnPos));
    if (houseLayer) houseLayer.appendChild(h);
  }

  const itemsData = state.houseItemsData[state.map] || [];
  if (itemsData.length) {
    if (!state.houseItems[state.map]) state.houseItems[state.map] = {};
    itemsData.forEach(item => {
      const el = document.createElement('button');
      el.className = 'item-marker';
      el.dataset.itemId = item.id;
      el.style.left = item.x + 'px'; el.style.top = item.y + 'px';
      el.innerHTML = '<span class="npc-badge" aria-hidden="true">!</span>';
      if (mapId === 'electron') el.classList.add('exhibit-marker');
      if (state.houseItems[state.map][item.id]) el.classList.add('studied');
      const [x, y] = item.approach || approachPoints[item.id] || [item.x, item.y];
      addInteraction(el, item.label, x, y, 2, () => studyItem(item));
      if (houseLayer) houseLayer.appendChild(el);
    });
  }

  if (inHouse) {
    state.domovVisible = itemsData.length > 0 && itemsData.every(item => state.houseItems[state.map][item.id] === true);
    renderDomov();
  }

  if (map.exit) {
    const ex = document.createElement('button');
    ex.className = 'exit-marker';
    ex.style.left = map.exit.x + 'px'; ex.style.top = (map.exit.markerY ?? map.exit.y) + 'px';
    ex.innerHTML = '<span class="npc-badge" aria-hidden="true">!</span>';
    if (map.exit.automatic) ex.classList.add('exhibit-marker');
    addInteraction(ex, map.exit.label || 'Выйти из дома', map.exit.x, map.exit.y, map.exit.automatic ? 3 : 0,
      () => goToMap(map.exit.target, null, map.exit.spawnPos));
    if (houseLayer) houseLayer.appendChild(ex);
  }

  buildTransitionZones();
  renderDebugZones();

  const pos = spawnPos || (spawn ? spawnPosition(spawn) : null) || map.start;
  setHeroPosition(pos.x, pos.y);
  const nearest = findNearestWalkablePosition(hero.x, hero.y) || findNearestWalkablePosition(map.start.x, map.start.y);
  if (nearest) setHeroPosition(nearest.x, nearest.y);
  updateCamera();
  hero.walkDistance = 0;
  hero.direction = 'down';
  drawHero(0);

  elik.x = hero.x >= ELIK_DISTANCE ? hero.x - ELIK_DISTANCE : hero.x + ELIK_DISTANCE;
  elik.y = hero.y;
  elik.direction = 'down';
  elik.walkTime = 0;
  if (firstVisit) setElikMood('greeting', 2400);
  updateElik(0);
  elikEl.hidden = false;

  if (quest) startQuest(quest); else stopQuest();
}

function buildTransitionZones() {
  transitionsLayer.innerHTML = '';
 
}

function addZone(side, text) {
  const zone = document.createElement('div');
  zone.className = 'transition-zone';
  if (side === 'left') zone.classList.add('zone-left');
  if (side === 'right') zone.classList.add('zone-right');
  if (side === 'top') zone.classList.add('zone-top');
  if (side === 'bottom') zone.classList.add('zone-bottom');
  zone.textContent = text;
  transitionsLayer.appendChild(zone);
}

function setHeroPosition(x, y) {
  hero.x = Math.max(0, Math.min(WORLD_W - HERO_W, x));
  hero.y = Math.max(0, Math.min(WORLD_H - HERO_H, y));
  heroEl.style.left = `${hero.x}px`;
  heroEl.style.top = `${hero.y}px`;
}

function updateElik(dt) {
  const dx = hero.x - elik.x;
  const dy = hero.y - elik.y;
  const distance = Math.hypot(dx, dy);

  let frame = 0;
  if (distance > ELIK_DISTANCE + 0.01) {
    const step = Math.min(HERO_SPEED * 72 * dt, distance - ELIK_DISTANCE);
    elik.x += dx / distance * step;
    elik.y += dy / distance * step;
    if (Math.abs(dx) >= Math.abs(dy)) {
      elik.direction = dx < 0 ? 'left' : 'right';
    } else {
      elik.direction = dy < 0 ? 'up' : 'down';
    }
    const frameIndex = Math.floor(elik.walkTime / ELIK_FRAME_DURATION);
    frame = WALK_FRAMES[frameIndex % WALK_FRAMES.length];
    elik.walkTime += dt;
  } else {
    elik.walkTime = 0;
  }

  if (elikMood) {
    elikEl.style.backgroundImage = `url("${EchoElik.spriteFor(elikMood)}")`;
    elikEl.style.backgroundPosition = 'center';
    elikEl.style.backgroundSize = '100% 100%';
  } else drawSprite(elikEl, ASSETS.elik, elik.direction, frame);
  elikEl.style.left = `${elik.x}px`;
  elikEl.style.top = `${elik.y + 18}px`;
}

function renderDomov() {
  const houseLayer = document.getElementById('houseLayer');
  if (state.map !== 'udmurt_house' || !state.domovData || !state.domovVisible ||
      houseLayer.querySelector('.domov-marker')) return;

  const d = document.createElement('button');
  d.className = 'domov-marker';
  d.style.left = state.domovData.x + 'px'; d.style.top = state.domovData.y + 'px';
  d.style.backgroundImage = `url("${state.domovData.sprite}")`;
  d.innerHTML = '<span class="npc-badge" aria-hidden="true">!</span>';
  addInteraction(d, 'Домовой', state.domovData.x, state.domovData.y + 44, 3, startDomovDialog);
  houseLayer.appendChild(d);
  npcFootprints.push({ x: state.domovData.x, y: state.domovData.y + 44 });
}

function showHousePopup(title, subtitle, text) {
  dlgHeroImg.src = ASSETS.heroPortrait;
  dlgTitle.textContent = title;
  dlgSubtitle.textContent = subtitle;
  dlgText.textContent = text;
  dlgText.scrollTop = 0;
  dlgPage.textContent = '';
  dlgCounter.textContent = '';
  btnClose.textContent = 'Закрыть';
  btnQuest.style.display = 'none';
  state.currentNpcId = null;
  state.dialogPages = [];
  dialog.classList.add('house-popup', 'open');
  state.dialogOpen = true;
  clearMovement();
  btnClose.focus({ preventScroll: true });
}

houseHint.addEventListener('click', () => {
  if (state.map !== 'udmurt_house' || !canControlWorld()) return;
  const studied = state.houseItems.udmurt_house || {};
  const next = (state.houseItemsData.udmurt_house || []).find(item => !studied[item.id]);
  const text = next
    ? `Осмотри предмет «${next.label}». ${touchCapable() ? 'Подойди к отметке и коснись её.' : 'Подойди к отметке и нажми E.'}`
    : `Ты осмотрел все вещи. ${touchCapable() ? 'Подойди к домовому и коснись его.' : 'Подойди к домовому и нажми E, чтобы поговорить.'}`;
  worldGuide.say(text);
});

function studyItem(item) {
  const mapId = state.map;
  const studied = state.houseItems[mapId] ||= {};
  studied[item.id] = true;
  if (mapId === 'udmurt_house') EchoStorage.study(EchoContent.houseMaterialId(item.id));
  const marker = document.querySelector(`.item-marker[data-item-id="${item.id}"]`);
  if (marker) marker.classList.add('studied');

  const items = state.houseItemsData[mapId] || [];
  const count = items.filter(entry => studied[entry.id]).length;
  const collection = mapId === 'electron' ? 'Экспонаты ДК «Электрон»' : 'Предметы дома';
  showHousePopup(item.label, `${collection} · ${count} / ${items.length}`, item.description);
  if (mapId === 'udmurt_house') {
    itemAtlas.href = `legends/legends.html?material=${EchoContent.houseMaterialId(item.id)}`;
    itemAtlas.hidden = false;
  }
  if (mapId === 'udmurt_house' && count === items.length) {
    state.domovVisible = true;
    renderDomov();
  }
  saveGamePosition();
}

function startDomovDialog() {
  if (state.map !== 'udmurt_house' || !state.domovVisible || !state.domovQuiz?.length) return;
  dialog.classList.add('house-popup');
  const legendId = NPC_TO_LEGEND_ID['domov'] || 'domov';
  EchoStorage.meet(legendId);
  state.domovDialog = { index: 0, correct: 0, total: state.domovQuiz.length, answers: [] };
  showDomovQuestion();
}

function showDomovQuestion() {
  const quiz = state.domovQuiz;
  const q = quiz[state.domovDialog.index];
  if (!q) { finishDomovDialog(); return; }

  dlgHeroImg.src = state.domovData?.dialogSprite || ASSETS.heroPortrait;
  dlgTitle.textContent = q.speaker;
  dlgSubtitle.textContent = 'Домовой';
  dlgText.textContent = q.question;
  dlgPage.textContent = `${state.domovDialog.index + 1} / ${quiz.length}`;
  dlgCounter.textContent = `Правильно: ${state.domovDialog.correct}`;

  let optionsWrap = document.getElementById('domovOptions');
  if (!optionsWrap) {
    optionsWrap = document.createElement('div');
    optionsWrap.id = 'domovOptions';
    optionsWrap.className = 'domov-options';
    document.querySelector('.dialog-text-block').appendChild(optionsWrap);
  }
  optionsWrap.innerHTML = '';
  optionsWrap.style.display = 'flex';

  EchoContent.shuffle(q.options).forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'domov-option';
    btn.textContent = `${i + 1}. ${opt.text}`;
    btn.addEventListener('click', () => answerDomov(opt.correct));
    optionsWrap.appendChild(btn);
  });

  dialog.classList.add('open');
  state.dialogOpen = true;
  clearMovement();
  state.dialogJustOpened = true;
  setTimeout(() => { state.dialogJustOpened = false; }, 150);
  btnClose.textContent = 'Закрыть';
  btnClose.style.display = '';
  btnQuest.style.display = 'none';
  optionsWrap.firstElementChild?.focus();
}

function answerDomov(isCorrect) {
  if (!state.domovDialog || performance.now() - lastDialogueAction < 300) return;
  lastDialogueAction = performance.now();
  const question = state.domovQuiz[state.domovDialog.index];
  state.domovDialog.answers.push([question.materialId, Number(isCorrect)]);
  if (isCorrect) state.domovDialog.correct++;
  state.domovDialog.index++;
  if (state.domovDialog.index >= state.domovQuiz.length) finishDomovDialog();
  else showDomovQuestion();
}

function finishDomovDialog() {
  const wrap = document.getElementById('domovOptions');
  if (wrap) { wrap.innerHTML = ''; wrap.style.display = 'none'; }
  btnClose.style.display = '';
  btnQuest.style.display = 'none';

  const correct = state.domovDialog.correct;
  const total = state.domovDialog.total;
  for (const [id, score] of state.domovDialog.answers) EchoStorage.record(id, score, 1);
  if (correct === total) EchoStorage.completeRoute('house');
  dlgText.textContent = correct === total ? `Молодец! Ты знаешь все предметы дома. Домовой доволен твоими ответами.` : `Ты ответил правильно на ${correct} из ${total}. Домовой предлагает ещё раз осмотреть вещи.`;
  dlgPage.textContent = '';
  dlgCounter.textContent = '';
  state.domovDialog = null;
  state.domovResult = correct === total;

  btnClose.textContent = 'Закрыть';
  btnClose.style.display = '';
}

const directionCodes = {
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down'
};
const pressedKeys = new Set();
const touchDirections = new Map();

const joystickRadius = 34;
const joystickDeadZone = 7;
const worldTaps = new Map();
const dpadKeys = new Set();
let joystick = null;
let blockedTime = 0;
let touchMode = EchoStorage.get('echoTouchMode') === 'buttons' ? 'buttons' : 'joystick';
controlsSettings.querySelector(`[value="${touchMode}"]`).checked = true;

function canControlWorld() {
  return state.started && !document.hidden && !state.dialogOpen && !state.stopDialogOpen &&
    !state.transitioning && questPanel.hidden && !worldMenu.open && !(QUESTS[state.map] && state.quest.result);
}

function isDirectionPressed(direction) {
  return [...pressedKeys].some(code => directionCodes[code] === direction) ||
    [...touchDirections.values()].includes(direction) ||
    [...dpadKeys].some(button => button.dataset.direction === direction);
}

function releasePointer(element, id) {
  if (element.hasPointerCapture(id)) element.releasePointerCapture(id);
}

function positionJoystick(map = mapViewport.getBoundingClientRect()) {
  if (!joystick) return;
  const bounds = game.getBoundingClientRect();
  const radius = joystickView.offsetWidth / 2;
  if (map.width < 2 * radius || map.height < 2 * radius) {
    endJoystick();
    return;
  }
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  joystickView.style.left = `${clamp(joystick.startX, map.left + radius, map.right - radius) - bounds.left}px`;
  joystickView.style.top = `${clamp(joystick.startY, map.top + radius, map.bottom - radius) - bounds.top}px`;
}

function endJoystick() {
  if (!joystick) return;
  const { id } = joystick;
  joystick = null;
  joystickView.hidden = true;
  releasePointer(mapViewport, id);
}

function clearMovement() {
  blockedTime = 0;
  hero.walkDistance = 0;
  drawHero(0);
  pressedKeys.clear();
  dpadKeys.clear();
  worldTaps.clear();
  endJoystick();
  const ids = [...touchDirections.keys()];
  touchDirections.clear();
  ids.forEach(id => releasePointer(touchDpad, id));
  touchInteract.hidden = true;
}

document.addEventListener('keydown', event => {
  const { code, repeat } = event;
  if (event.altKey || event.ctrlKey || event.metaKey) return;

  if (worldMenu.open) return;
  if (code === 'Escape') {
    if (!questPanel.hidden) cancelPuzzle();
    else if (state.stopDialogOpen) closeStopDialog();
    else if (state.dialogOpen) closeDialog();
    return;
  }
  if (!questPanel.hidden || state.stopDialogOpen) return;

  if (directionCodes[code]) {
    event.preventDefault();
    if (!repeat && canControlWorld()) pressedKeys.add(code);
    return;
  }

  if (state.dialogOpen) {
    const nativeButton = event.target instanceof Element && event.target.closest('button, a, input');
    if (code === 'KeyE' || (!nativeButton && (code === 'Space' || code === 'Enter'))) {
      event.preventDefault();
      if (!repeat) advanceDialogue();
    }
    return;
  }

  if (code === 'KeyE' || code === 'KeyG') event.preventDefault();
  if (repeat) return;
  if (code === 'KeyE') tryInteract();
  if (code === 'KeyG') {
    state.debugZones = !state.debugZones;
    zonesLayer.classList.toggle('visible', state.debugZones);
    debugHint.classList.toggle('visible', state.debugZones);
    renderDebugZones();
  }
});

document.addEventListener('keyup', event => pressedKeys.delete(event.code));
window.addEventListener('blur', clearMovement);
window.addEventListener('pagehide', clearMovement);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearMovement();
  lastTime = performance.now();
});

openWorldMenu.addEventListener('click', () => {
  if (!canControlWorld()) return;
  clearMovement();
  worldMenu.showModal();
});
controlsSettings.addEventListener('change', event => {
  if (event.target.name !== 'touchMode') return;
  clearMovement();
  touchMode = event.target.value;
  EchoStorage.set('echoTouchMode', touchMode);
});
worldMenu.addEventListener('close', clearMovement);

mapViewport.addEventListener('pointerdown', event => {
  if (event.button !== 0 || !canControlWorld()) return;
  const target = event.target.closest('[data-world-action]');
  if (interactionTargets.has(target)) {
    worldTaps.set(event.pointerId, { target, x: event.clientX, y: event.clientY });
    return;
  }
  if (event.pointerType === 'mouse' || touchMode !== 'joystick' || joystick) return;

  const map = mapViewport.getBoundingClientRect();
  if (event.clientX > map.left + map.width * 0.6) return;
  joystickView.hidden = false;
  joystickKnob.style.transform = '';
  joystick = { id: event.pointerId, startX: event.clientX, startY: event.clientY, x: 0, y: 0 };
  positionJoystick(map);
  if (!joystick) return;
  mapViewport.setPointerCapture(event.pointerId);
  event.preventDefault();
});

mapViewport.addEventListener('pointermove', event => {
  const tap = worldTaps.get(event.pointerId);
  if (tap && Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 10) worldTaps.delete(event.pointerId);

  if (joystick?.id !== event.pointerId) return;
  const dx = event.clientX - joystick.startX, dy = event.clientY - joystick.startY;
  const distance = Math.hypot(dx, dy);
  const reach = Math.min(distance, joystickRadius);
  const scale = distance ? reach / distance : 0;
  const strength = Math.max(0, (reach - joystickDeadZone) / (joystickRadius - joystickDeadZone));
  joystick.x = distance ? dx / distance * strength : 0;
  joystick.y = distance ? dy / distance * strength : 0;
  joystickKnob.style.transform = `translate(${dx * scale}px, ${dy * scale}px)`;
});

for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  mapViewport.addEventListener(type, event => {
    if (joystick?.id === event.pointerId) endJoystick();
    const tap = worldTaps.get(event.pointerId);
    worldTaps.delete(event.pointerId);
    if (type !== 'pointerup' || !tap || Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 10) return;
    if (tap.target.contains(document.elementFromPoint(event.clientX, event.clientY))) {
      interactWith(tap.target, event.pointerType !== 'mouse');
    }
  });
}

function trackTouchDirection(event) {
  const button = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-direction]');
  touchDirections.set(event.pointerId, button && touchDpad.contains(button) ? button.dataset.direction : null);
}

touchDpad.addEventListener('pointerdown', event => {
  if (event.button !== 0 || !canControlWorld() || !event.target.closest('[data-direction]')) return;
  event.preventDefault();
  touchDpad.setPointerCapture(event.pointerId);
  trackTouchDirection(event);
});
touchDpad.addEventListener('pointermove', event => {
  if (touchDirections.has(event.pointerId)) trackTouchDirection(event);
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  touchDpad.addEventListener(type, event => touchDirections.delete(event.pointerId));
}
touchDpad.addEventListener('keydown', event => {
  if (!['Space', 'Enter'].includes(event.code) || !canControlWorld() || !event.target.dataset.direction) return;
  event.preventDefault();
  dpadKeys.add(event.target);
});
touchDpad.addEventListener('keyup', event => {
  if (['Space', 'Enter'].includes(event.code)) dpadKeys.delete(event.target);
});
touchDpad.addEventListener('focusout', event => dpadKeys.delete(event.target));
touchInteract.addEventListener('click', tryInteract);

function syncWorldControls() {
  const enabled = canControlWorld();
  const modal = state.transitioning || state.dialogOpen || state.stopDialogOpen || !questPanel.hidden;
  if (worldHeader.inert !== modal) {
    worldHeader.inert = mapViewport.inert = houseHint.inert = worldGuideHost.inert = modal;
  }
  const touchEnabled = enabled && touchCapable();
  touchDpad.hidden = !touchEnabled || touchMode !== 'buttons';
  touchInteract.hidden = !touchEnabled || !nearInteraction;
  if (!touchInteract.hidden) {
    const label = `Действие — ${nearInteraction.label}`;
    if (touchInteract.getAttribute('aria-label') !== label) touchInteract.setAttribute('aria-label', label);
  }
}

function updateHero(dt) {
  if (!canControlWorld()) return;

  let dx = Number(isDirectionPressed('right')) - Number(isDirectionPressed('left')) + (joystick?.x || 0);
  let dy = Number(isDirectionPressed('down')) - Number(isDirectionPressed('up')) + (joystick?.y || 0);

  const previousX = hero.x, previousY = hero.y;
  if (dx !== 0 || dy !== 0) {
    const len = Math.hypot(dx, dy);
    const step = HERO_SPEED * dt * 60 * Math.min(1, len);
    dx = (dx / len) * step; dy = (dy / len) * step;
    const steps = Math.max(1, Math.ceil(step));
    for (let i = 0; i < steps; i++) {
      const nextX = Math.max(0, Math.min(WORLD_W - HERO_W, hero.x + dx / steps));
      const nextY = Math.max(0, Math.min(WORLD_H - HERO_H, hero.y + dy / steps));
      if (canStandAt(nextX, nextY)) setHeroPosition(nextX, nextY);
      else {
        if (canStandAt(nextX, hero.y)) setHeroPosition(nextX, hero.y);
        if (canStandAt(hero.x, nextY)) setHeroPosition(hero.x, nextY);
      }
    }
  }

  const movedX = hero.x - previousX;
  const distance = Math.hypot(movedX, hero.y - previousY);
  if (!distance && (dx || dy)) {
    const previous = blockedTime;
    blockedTime += dt;
    if (previous < 1.4 && blockedTime >= 1.4) worldGuide.say('Здесь не пройти. Попробуй обойти по тропе.');
  } else blockedTime = 0;
  if (distance) {
    const movedY = hero.y - previousY;
    const difference = Math.abs(movedX) - Math.abs(movedY);
    const horizontal = Math.abs(difference) < .01
      ? hero.direction === 'left' || hero.direction === 'right'
      : difference > 0;
    hero.direction = horizontal
      ? (movedX < 0 ? 'left' : 'right')
      : (movedY < 0 ? 'up' : 'down');
  }
  hero.walkDistance = distance
    ? (hero.walkDistance + distance) % (WALK_FRAMES.length * HERO_STEP_DISTANCE)
    : 0;

  drawHero(distance);
  updateNearHint();
  checkTransitionZones();
}

function drawHero(distance) {
  const phase = hero.walkDistance / HERO_STEP_DISTANCE;
  const frame = distance ? WALK_FRAMES[Math.floor(phase)] : 0;
  const lift = distance ? Math.sin((phase % 1) * Math.PI) * 2 : 0;
  drawSprite(heroEl, ASSETS.hero, hero.direction, frame);
  heroEl.style.transform = `translateY(${-lift}px)`;
}

function drawSprite(element, atlas, direction, frame) {
  element.style.backgroundImage = `url("${atlas}")`;
  element.style.backgroundSize = '300% 400%';
  element.style.backgroundPosition = `${frame * 50}% ${DIRECTIONS.indexOf(direction) * 100 / 3}%`;
}

function addInteraction(button, label, x, y, priority, activate) {
  button.type = 'button';
  button.dataset.worldAction = '';
  button.setAttribute('aria-label', label);
  interactionTargets.set(button, { label, x, y, priority, activate });
  button.addEventListener('click', event => {
    if (event.detail === 0) interactWith(button, false);
  });
}

function canReach({ x, y }) {
  const footX = hero.x + HERO_W / 2;
  const footY = hero.y + HERO_H - 6;
  const distance = Math.hypot(x - footX, y - footY);
  
  // Если расстояние больше 130 пикселей — не достаем
  if (distance >= INTERACTION_DISTANCE) return false;

  // Если стоим вплотную (меньше 80 пикселей), разрешаем взаимодействие
  // даже если маска считает это место непроходимым (как в Свияжске)
  if (distance < 80) return true;

  // Проверка невидимых стен (только если стоим чуть дальше)
  const steps = Math.max(1, Math.ceil(distance));
  for (let i = 1; i <= steps; i++) {
    if (!isWalkablePixel(footX + (x - footX) * i / steps, footY + (y - footY) * i / steps)) return false;
  }
  return true;
}

let nearInteraction;
function updateNearHint() {
  nearInteraction = null;
  let nearestDistance = Infinity;
  for (const [button, target] of interactionTargets) {
    const reachable = canReach(target);
    button.classList.toggle('near', reachable);
    if (!reachable) continue;
    const distance = Math.hypot(target.x - hero.x - HERO_W / 2, target.y - hero.y - HERO_H + 6);
    if (!nearInteraction || target.priority < nearInteraction.priority ||
        (target.priority === nearInteraction.priority && distance < nearestDistance)) {
      nearInteraction = target;
      nearestDistance = distance;
    }
  }
}

function interactWith(button, showHint) {
  if (!canControlWorld()) return;
  const target = interactionTargets.get(button);
  if (!target) return;
  if (canReach(target)) target.activate();
  else if (showHint) {
    setElikMood('hint', 3200);
    worldGuide.say('Подойди ближе по свободному пути.');
  }
}

function checkTransitionZones() {
  if (state.transitioning || state.map.startsWith('quest_')) return;
  const exit = MAPS[state.map].exit;
  if (exit?.automatic && Math.abs(hero.x + HERO_W / 2 - exit.x) <= 48 && hero.y + HERO_H - 6 <= exit.y) {
    goToMap(exit.target, null, exit.spawnPos);
    return;
  }
  const map = TRANSITIONS[state.map];
  if (!map) return;
  const centerX = hero.x + HERO_W / 2, centerY = hero.y + HERO_H / 2;
  const inCenterX = centerX > WORLD_W / 2 - 130 && centerX < WORLD_W / 2 + 130;
  const inCenterY = centerY > WORLD_H / 2 - 130 && centerY < WORLD_H / 2 + 130;
  if (map.up && hero.y <= 10 && inCenterX) goToMap(map.up.map, map.up.spawn, map.up.spawnPos);
  if (map.down && hero.y >= WORLD_H - HERO_H - 10 && inCenterX) goToMap(map.down.map, map.down.spawn, map.down.spawnPos);
  if (map.left && hero.x <= 10 && inCenterY) goToMap(map.left.map, map.left.spawn, map.left.spawnPos);
  if (map.right && hero.x >= WORLD_W - HERO_W - 10 && inCenterY) goToMap(map.right.map, map.right.spawn, map.right.spawnPos);
}

async function goToMap(mapId, spawn, spawnPos) {
  if (state.transitioning || !MAPS[mapId]) return;
  if (mapId === 'quest_signs' && !EchoContent.shuraleReadiness().ready) return;
  state.transitioning = true;
  clearMovement();
  try {
    await buildMap(spawn, spawnPos, mapId);
    saveGamePosition();
    await finishLoading();
    state.transitioning = false;
    return true;
  } catch (error) {
    failLoading(error, () => {
      state.transitioning = false;
      goToMap(mapId, spawn, spawnPos);
    });
    return false;
  }
}

function openStopDialog(index) {
  const stop = MAPS[state.map].stops[index];
  if (!stop) return;
  state.currentStop = { stop, index };
  stopDialogIcon.src = 'map1/ost.png';
  const target = stop.targets[0];
  stopTitle.textContent = `${stop.label} • ${MAPS[state.map].name}`;
  stopQuestion.textContent = `Пункт назначения — ${target.name}`;
  stopDialog.classList.add('open');
  state.stopDialogOpen = true;
  clearMovement();
  btnStopConfirm.focus();
}

function closeStopDialog() { stopDialog.classList.remove('open'); state.stopDialogOpen = false; state.currentStop = null; }

btnStopConfirm.addEventListener('click', () => {
  if (!state.currentStop) return;
  const target = state.currentStop.stop.targets[0];
  closeStopDialog();
  goToMap(target.map, null, target.spawnPos);
});
btnStopCancel.addEventListener('click', closeStopDialog);

function resizeWorldFit() {
  const touch = touchCapable();
  game.classList.toggle('touch-input', touch);
  controlsSettings.hidden = !touch;
  camera.resize(touch, hero.x + HERO_W / 2, hero.y + HERO_H / 2);
  positionJoystick();
}

function updateCamera(dt) {
  camera.follow(hero.x + HERO_W / 2, hero.y + HERO_H / 2, dt);
}

window.addEventListener('resize', resizeWorldFit);
window.visualViewport?.addEventListener('resize', resizeWorldFit);
touchMedia.addEventListener('change', () => { clearMovement(); resizeWorldFit(); });
screen.orientation?.addEventListener('change', clearMovement);
window.addEventListener('orientationchange', clearMovement);
window.matchMedia('(orientation: portrait)').addEventListener('change', clearMovement);
new ResizeObserver(resizeWorldFit).observe(mapViewport);
resizeWorldFit();

function cancelPuzzle() {
  const quest = QUESTS[state.map];
  if (!quest || questPanel.hidden) return;
  questPanel.hidden = true;
  questPanel.replaceChildren();
  goToMap(quest.from);
}

function startQuest(quest) {
  state.quest.result = null;
  if (quest.npc !== 'italmas') {
    stopQuest();
    questPanel.hidden = false;
    clearMovement();
    renderQuestPuzzle(state.map, questPanel, finishQuest, cancelPuzzle);
    return;
  }

  state.quest.active = true;
  state.quest.collected = 0;
  state.quest.timeLeft = 60;
  state.quest.flowers = [];
  state.quest.sparks = [];
  state.quest.spawnTimer = 0;
  questLayer.innerHTML = '';

  let hudQ = document.getElementById('questHud');
  if (!hudQ) {
    hudQ = document.createElement('div');
    hudQ.id = 'questHud';
    mapViewport.appendChild(hudQ);
  }
  hudQ.style.display = 'flex';

  for (let i = 0; i < state.quest.total; i++) {
    const flower = { x: 150 + Math.random() * 1600, y: 150 + Math.random() * 780, el: document.createElement('div') };
    flower.el.className = 'flower';
    flower.el.style.left = flower.x + 'px'; flower.el.style.top = flower.y + 'px';
    questLayer.appendChild(flower.el);
    state.quest.flowers.push(flower);
  }
  updateQuestHud();
}

function updateQuestHud() {
  const hudQ = document.getElementById('questHud');
  const quest = QUESTS[state.map];
  const text = `${quest.icon} ${quest.goal} ${state.quest.collected} из ${state.quest.total} · ${Math.ceil(state.quest.timeLeft)} с`;
  if (hudQ && hudQ.textContent !== text) hudQ.textContent = text;
}

function stopQuest() {
  state.quest.active = false;
  questPanel.hidden = true;
  questPanel.replaceChildren();
  questLayer.innerHTML = '';
  const hudQ = document.getElementById('questHud');
  if (hudQ) hudQ.style.display = 'none';
}

function updateQuest(dt) {
  if (!state.quest.active) return;
  state.quest.timeLeft -= dt;
  if (state.quest.timeLeft <= 0 && !state.quest.result) { finishQuest(false); return; }

  state.quest.spawnTimer -= dt;
  if (state.quest.spawnTimer <= 0) {
    state.quest.spawnTimer = 2.5;
    if (state.quest.sparks.length < 5) {
      const edge = Math.floor(Math.random() * 4);
      let sx, sy;
      if (edge === 0) { sx = Math.random() * WORLD_W; sy = 0; }
      else if (edge === 1) { sx = Math.random() * WORLD_W; sy = WORLD_H; }
      else if (edge === 2) { sx = 0; sy = Math.random() * WORLD_H; }
      else { sx = WORLD_W; sy = Math.random() * WORLD_H; }
      const el = document.createElement('div');
      el.className = 'spark';
      questLayer.appendChild(el);
      state.quest.sparks.push({ x: sx, y: sy, el });
    }
  }

  const hx = hero.x + HERO_W / 2, hy = hero.y + HERO_H / 2;
  state.quest.sparks.forEach(s => {
    const dx = hx - s.x, dy = hy - s.y, d = Math.hypot(dx, dy) || 1;
    const speed = 120 * dt;
    s.x += (dx / d) * speed; s.y += (dy / d) * speed;
    s.el.style.left = (s.x - 40) + 'px'; s.el.style.top = (s.y - 40) + 'px';
    s.el.style.transform = `rotate(${Math.atan2(dy, dx) - 145 * Math.PI / 180}rad)`;
    if (d < 60) {
      if (state.quest.collected > 0) {
        state.quest.collected--;
        const f = state.quest.flowers.find(f => f.el.classList.contains('collected'));
        if (f) f.el.classList.remove('collected');
      } else state.quest.timeLeft -= 3;
      s.el.remove(); s.dead = true;
    }
  });
  state.quest.sparks = state.quest.sparks.filter(s => !s.dead);
  if (state.quest.timeLeft <= 0) { finishQuest(false); return; }

  state.quest.flowers.forEach(f => {
    if (f.el.classList.contains('collected')) return;
    if (Math.hypot((f.x + 30) - hx, (f.y + 30) - hy) < 60) {
      f.el.classList.add('collected');
      state.quest.collected++;
      if (state.quest.collected >= state.quest.total) finishQuest(true);
    }
  });
  if (state.quest.active) updateQuestHud();
}

function finishQuest(win) {
  if (state.quest.result) return;
  const questMap = state.map;
  const quest = QUESTS[questMap];
  const wasPuzzle = !questPanel.hidden;
  state.quest.result = win ? 'win' : 'lose';
  state.quest.active = false;
  questPanel.hidden = true;
  questPanel.replaceChildren();

  if (win) EchoStorage.completeRoute(questMap);
  if (win && state.map === 'quest_italmas') {
    state.forestBloom = true;
    EchoStorage.set('italmasQuestCompleted', 'true');
  } else if (win && questMap === 'quest_signs' && !EchoStorage.get('shuraleQuestReward')) {
    EchoStorage.set('shuraleQuestReward', 'чак-чак');
  }

  const hudQ = document.getElementById('questHud');
  if (hudQ) {
    hudQ.textContent = win ? 'Задание выполнено. Возвращаемся…' : 'Время вышло. Возвращаемся…';
    hudQ.style.color = win ? '#4ade80' : '#f87171';
  }

  showElikEmote(win);
  setTimeout(() => {
    if (state.map !== questMap) return;
    if (hudQ) hudQ.style.color = '';
    goToMap(quest.from).then(ready => { if (ready) showElikEmote(win); });
  }, wasPuzzle ? 950 : 1600);
}

function tryInteract() {
  if (!canControlWorld()) return;
  updateNearHint();
  if (nearInteraction) nearInteraction.activate();
  else worldGuide.say('Подойди к персонажу, предмету или указателю на карте.');
}

function openNpc(npc) {
  const legendId = NPC_TO_LEGEND_ID[npc.id] || npc.id;
  EchoStorage.meet(legendId);

  dlgHeroImg.src = npc.dialogSprite || ASSETS.heroPortrait;
  dlgTitle.textContent = npc.title || '';
  dlgSubtitle.textContent = npc.subtitle || '';
  state.dialogPages = npc.pages ? npc.pages.slice() : [{ text: npc.text || '' }];
  state.dialogPageIndex = 0;
  state.currentNpcId = npc.id;
  updateDialogPage();
  dialog.classList.add('open');
  state.dialogOpen = true;
  clearMovement();
  state.dialogJustOpened = true;
  btnClose.focus({ preventScroll: true });
  setTimeout(() => { state.dialogJustOpened = false; }, 150);
}

function updateDialogPage() {
  const total = state.dialogPages.length;
  const idx = state.dialogPageIndex;
  const page = state.dialogPages[idx];
  const isObject = typeof page === 'object' && page !== null;
  const text = isObject ? page.text : page;
  const speaker = isObject ? page.speaker : null;
  const img = isObject ? page.img : null;

  dlgText.textContent = text || '';
  dlgText.scrollTop = 0;
  animateDialogueText();

  if (speaker) { dlgTitle.textContent = speaker; if (img) dlgHeroImg.src = img; }
  else {
    const npc = state.npcs[state.map]?.find(n => n.id === state.currentNpcId);
    dlgTitle.textContent = npc?.title || '';
    dlgHeroImg.src = npc?.dialogSprite || ASSETS.heroPortrait;
  }

  if (total > 1) {
    dlgPage.textContent = `${idx + 1} / ${total}`;
    btnClose.textContent = (idx === total - 1) ? 'Закрыть' : 'Далее';
  } else {
    dlgPage.textContent = ''; btnClose.textContent = 'Закрыть';
  }
  dlgCounter.textContent = '';

  const quest = Object.values(QUESTS).find(entry => entry.npc === state.currentNpcId && entry.from === state.map);
  const canStart = quest && idx === total - 1 && (quest.npc !== 'italmas' || !state.forestBloom);
  btnQuest.style.display = canStart ? 'block' : 'none';
  if (canStart) btnQuest.textContent = `${quest.icon} ${quest.action}`;
  if (canStart && state.currentNpcId === 'shurale') {
    const { ready, total, missing } = EchoContent.shuraleReadiness();
    dlgCounter.textContent = `Изучено ${total - missing.length} из ${total} материалов`;
    if (!ready) btnQuest.textContent = 'Подготовиться к испытанию';
  }
}

function nextDialogPage() {
  if (!state.dialogOpen) return;
  if (state.domovDialog) return;
  const total = state.dialogPages.length;
  if (total <= 1) { closeDialog(); return; }
  if (state.dialogPageIndex < total - 1) { state.dialogPageIndex++; updateDialogPage(); }
  else closeDialog();
}

function closeDialog() {
  dialog.classList.remove('open', 'house-popup');
  itemAtlas.hidden = true;
  document.getElementById('questMaterials').replaceChildren();
  state.domovDialog = null;
  const options = document.getElementById('domovOptions');
  if (options) options.style.display = 'none';
  btnClose.style.display = '';
  if (typeof state.domovResult === 'boolean') {
    showElikEmote(state.domovResult);
    state.domovResult = null;
  }
  state.dialogOpen = false;
  state.dialogJustOpened = false;
  state.dialogPages = [];
  state.dialogPageIndex = 0;
  state.currentNpcId = null;
}

btnQuest.addEventListener('click', (e) => {
  e.stopPropagation();
  const quest = Object.entries(QUESTS).find(([, entry]) => entry.npc === state.currentNpcId && entry.from === state.map);
  if (!quest || (quest[1].npc === 'italmas' && state.forestBloom)) return;
  closeDialog();
  if (quest[0] === 'quest_signs') {
    const { ready, missing, total } = EchoContent.shuraleReadiness(shuraleQuiz);
    if (!ready) {
      const message = 'Изучи материалы в атласе и отметь их как прочитанные. Потом возвращайся к Шурале.';
      worldGuide.say(message);
      showHousePopup('Элик', `Изучено ${total - missing.length} из ${total} материалов`, message);
      dlgHeroImg.src = EchoElik.spriteFor('hint');
      const items = document.getElementById('questMaterials');
      for (const { id, title } of missing) {
        const link = document.createElement('a');
        link.className = 'loc-btn';
        link.href = `legends/legends.html?material=${id}`;
        link.textContent = title;
        items.append(link);
      }
      return;
    }
  }
  goToMap(quest[0]);
});

let dialogueAnimation;
let lastDialogueAction = -Infinity;

function animateDialogueText() {
  dialogueAnimation?.cancel();
  if (dlgText.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dialogueAnimation = dlgText.animate([{ opacity: .35 }, { opacity: 1 }], 180);
  }
}

function advanceDialogue() {
  if (state.dialogJustOpened) return;
  if (dialogueAnimation?.playState === 'running') {
    dialogueAnimation.finish();
    return;
  }
  const now = performance.now();
  if (now - lastDialogueAction < 280) return;
  lastDialogueAction = now;
  if (state.domovDialog) closeDialog();
  else nextDialogPage();
}

btnClose.addEventListener('click', advanceDialogue);
dlgText.addEventListener('click', () => {
  if (dialogueAnimation?.playState === 'running') dialogueAnimation.finish();
});

async function initGame() {
  const playerName = EchoStorage.get('playerName');
  const query = new URLSearchParams(window.location.search);
  if (!playerName) { window.location.replace('login.html' + window.location.search); return false; }
  const infoEl = document.getElementById('playerInfo');
  if (infoEl) infoEl.textContent = 'Путник: ' + playerName;

  const savedGame = loadGamePosition();
  for (const mapId of ['electron', 'udmurt_house']) {
    const items = savedGame?.houseItems?.[mapId];
    if (items && typeof items === 'object' && !Array.isArray(items)) {
      state.houseItems[mapId] = items;
    }
  }

  const legacyTarget = EchoStorage.get('teleportTarget');
  const target = query.get('character') || (legacyTarget === 'italmas_met' ? 'italmas' : legacyTarget);
  if (target && EchoStorage.encountered().includes(target)) {
    const catalog = await EchoContent.load('data/catalog.json').catch(() => null);
    const character = catalog?.characters.find(entry => entry.id === target);
    if (character && Object.hasOwn(MAPS, character.location)) {
      const npcs = await loadMapNpcs(character.location);
      const npc = npcs.find(entry => entry.id === character.npc);
      if (npc) {
        state.map = character.location;
        const { approach } = npcPlacement(npc);
        const arrival = approach
          ? { x: approach[0] - HERO_W / 2, y: approach[1] - HERO_H + 6 }
          : { x: npc.x, y: npc.y + 45 };
        await buildMap(null, arrival);
        saveGamePosition();
        return;
      }
    }
  }
  const location = query.get('location');
  if (location && Object.hasOwn(MAPS, location) && !Object.hasOwn(QUESTS, location)) {
    state.map = location;
    await buildMap(null);
    saveGamePosition();
    return;
  }

  // Restore the last map when there is no teleport.
  if (savedGame && QUESTS[savedGame.map]) {
    state.map = QUESTS[savedGame.map].from;
    await buildMap(null);
  } else if (savedGame && MAPS[savedGame.map]) {
    state.map = savedGame.map;
    await buildMap(null, { x: savedGame.x, y: savedGame.y });
  } else {
    await buildMap(null);
  }
}

let lastTime = performance.now();
let saveTimer = 0;

function loop(now) {
  const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
  lastTime = now;
  updateHero(dt);
  if (!state.transitioning) updateCamera(dt);
  syncWorldControls();
  if (!elikEl.hidden && !state.transitioning) updateElik(dt);
  if (state.quest.active && canControlWorld()) updateQuest(dt);

  saveTimer += dt;
  if (saveTimer > 2 && !state.dialogOpen && !state.transitioning) {
    saveGamePosition();
    saveTimer = 0;
  }

  requestAnimationFrame(loop);
}

async function startGame() {
  beginLoading();
  try {
    if (await initGame() === false) return;
    if (EchoStorage.get('teleportTarget')) EchoStorage.remove('teleportTarget');
    await finishLoading();
    state.started = true;
    lastTime = performance.now();
    requestAnimationFrame(loop);
  } catch (error) {
    failLoading(error, startGame);
  }
}
startGame();
