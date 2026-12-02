// Catalog metadata references the same JSON used by the virtual world.
const EchoContent = (() => {
  const root = new URL('../', document.currentScript.src);
  const files = new Map();
  function load(path) {
    if (!files.has(path)) {
      const request = fetch(new URL(path, root), { signal: AbortSignal.timeout?.(30000) }).then(response => {
        if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
        return response.json();
      }).catch(error => { files.delete(path); throw error; });
      files.set(path, request);
    }
    return files.get(path);
  }
  const asset = path => new URL(path, root).href;
  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const index = Math.floor(Math.random() * (i + 1));
      [result[i], result[index]] = [result[index], result[i]];
    }
    return result;
  }
  const houseMaterialId = id => `udmurt_${id}`;
  function houseQuestions(data) {
    return (data.domovQuiz ?? []).map(question => ({
      ...question, id: `house_${question.itemId}`, materialId: houseMaterialId(question.itemId)
    }));
  }
  const shuraleMaterialId = round => round === 3 ? 'shurale' : `tatar_round_${round}`;

  function shuraleReadiness(quiz) {
    const { studied, routes } = EchoStorage.learning();
    const required = [1, 2, 3].map(round => ({
      id: shuraleMaterialId(round),
      title: quiz?.rounds.find(topic => topic.round === round)?.title
    }));
    const missing = required.filter(({ id }) => !studied.includes(id));
    return { missing, total: required.length, ready: !missing.length || routes.includes('quest_signs') };
  }
  function shuraleRounds(quiz) {
    return quiz.rounds.map(round => ({
      ...round,
      questions: round.questions.map(question => ({
        ...question, id: `shurale_${question.id}`,
        materialId: shuraleMaterialId(round.round),
        options: question.options.map((text, index) => ({ text, correct: index === question.correct }))
      }))
    }));
  }
  async function catalog() {
    const meta = await load('data/catalog.json');
    const [maps, { quiz }, excursion] = await Promise.all([
      Promise.all(Object.entries(meta.locations).map(async ([id, path]) => [id, await load(path)])),
      load('shurale.json'),
      load('data/excursion.json')
    ]);
    const locations = Object.fromEntries(maps);
    const rounds = shuraleRounds(quiz);
    const house = locations[meta.household.location];
    const questions = houseQuestions(house);
    const entries = meta.characters.map(character => {
      const npc = locations[character.location].npcs.find(entry => entry.id === character.npc);
      const pages = npc.pages.map(page => typeof page === 'string' ? page : page.text);
      const lesson = rounds.find(round => round.round === character.round);
      if (lesson) pages.push(lesson.study);
      return {
        ...character, title: npc.title, image: npc.dialogSprite, pages,
        description: pages[0], source: meta.locations[character.location],
        related: character.id === meta.household.character ? house.houseItems.map(item => houseMaterialId(item.id)) :
          character.id === meta.traditions.character ? meta.traditions.rounds.map(round => `tatar_round_${round}`) : [],
        questions: rounds.find(round => round.round === character.round)?.questions ?? []
      };
    });
    entries.push(...house.houseItems.map(item => ({
      id: houseMaterialId(item.id), title: item.label, description: item.description,
      culture: meta.household.culture, category: 'household', location: meta.household.location,
      related: [meta.household.character], source: meta.locations[meta.household.location], sourceTitle: item.sourceTitle,
      questions: questions.filter(question => question.itemId === item.id)
    })));
    entries.push(...rounds.filter(round => meta.traditions.rounds.includes(round.round)).map(round => ({
      id: `tatar_round_${round.round}`, title: round.title,
      description: round.study,
      pages: [],
      culture: meta.traditions.culture, category: 'traditions', location: meta.traditions.location,
      related: [meta.traditions.character], source: 'shurale.json', questions: round.questions
    })));
    entries.push(...excursion.entries);
    return { ...meta, entries, excursion };
  }
  return { load, asset, catalog, shuffle, houseMaterialId, houseQuestions, shuraleRounds, shuraleReadiness };
})();
