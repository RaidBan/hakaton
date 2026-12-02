// The original keys remain readable by older versions of the project.
const EchoStorage = (() => {
  const keys = ['playerName', 'unlockedHeroes', 'gameSave', 'teleportTarget',
    'italmasQuestCompleted', 'shuraleQuestReward', 'sessionStart', 'echoLearningV1', 'echoElikCollapsed', 'echoElikRegions', 'echoTouchMode'];
  const memory = new Map();
  const validId = value => typeof value === 'string' && /^[a-z0-9_-]+$/.test(value);
  function get(key) {
    try { return localStorage.getItem(key); } catch { return memory.get(key) ?? null; }
  }
  function set(key, value) {
    try { localStorage.setItem(key, value); } catch { memory.set(key, String(value)); }
  }
  function remove(key) {
    memory.delete(key);
    try { localStorage.removeItem(key); } catch { /* Storage is unavailable. */ }
  }
  function json(key) {
    try { return JSON.parse(get(key)); } catch { return null; }
  }
  const ids = value => Array.isArray(value) ? [...new Set(value.filter(validId))] : [];
  function encountered() {
    return ids(json('unlockedHeroes')).filter(id => id !== 'italmas')
      .map(id => ({ italmas_met: 'italmas', domov: 'korkamurt' }[id] ?? id));
  }
  function meet(id) {
    if (!validId(id)) return;
    const saved = ids(json('unlockedHeroes'));
    const legacy = id === 'italmas' ? 'italmas_met' : id;
    if (!saved.includes(legacy)) set('unlockedHeroes', JSON.stringify([...saved, legacy]));
  }
  function learning() {
    const saved = json('echoLearningV1');
    const materialIds = ids(saved?.studied);
    const oldHouse = json('gameSave')?.houseItems?.udmurt_house;
    for (const id of ['shtory', 'sunduk', 'pechka', 'pryalka']) {
      if (oldHouse?.[id] === true) materialIds.push(`udmurt_${id}`);
    }
    const routes = ids(saved?.routes);
    if (get('italmasQuestCompleted') === 'true') routes.push('quest_italmas');
    if (get('shuraleQuestReward') === 'чак-чак') routes.push('quest_signs');
    const results = Object.create(null);
    for (const [id, result] of Object.entries(saved?.results ?? {})) {
      if (validId(id) && Number.isInteger(result?.correct) && Number.isInteger(result?.total) &&
          result.total > 0 && result.correct >= 0 && result.correct <= result.total) results[id] = result;
    }
    return { studied: [...new Set(materialIds)], routes: [...new Set(routes)], results };
  }
  function update(callback) {
    const progress = learning();
    callback(progress);
    set('echoLearningV1', JSON.stringify(progress));
  }
  function study(id) {
    if (validId(id)) update(progress => {
      if (!progress.studied.includes(id)) progress.studied.push(id);
    });
  }
  function completeRoute(id) {
    if (validId(id)) update(progress => {
      if (!progress.routes.includes(id)) progress.routes.push(id);
    });
  }
  function record(id, correct, total) {
    if (!validId(id) || !Number.isInteger(correct) || !Number.isInteger(total) || total < 1 || correct < 0 || correct > total) return;
    update(({ results }) => {
      const old = results[id];
      if (!old || correct / total >= old.correct / old.total) results[id] = { correct, total };
    });
  }
  return { get, set, remove, json, encountered, meet, learning, study, completeRoute, record,
    reset: () => keys.forEach(remove) };
})();
