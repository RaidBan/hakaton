const EchoElik = (() => {
  const scriptUrl = document.currentScript.src;
  let speech;
  let portrait;
  let sprite;
  const moods = {
    greeting: { label: 'Приветствие', image: 'greeting' },
    praise: { label: 'Похвала', image: 'happy' },
    hint: { label: 'Подсказка', image: 'support' }
  };
  const sprites = new Map(Object.entries(moods).map(([mood, { image }]) => [
    mood, new URL(`../pers/elik/${image}.png`, scriptUrl).href
  ]));

  function spriteFor(mood) {
    return sprites.get(mood) ?? sprites.get('hint');
  }

  function say(message, mood = 'hint') {
    if (!speech) return;
    if (!sprites.has(mood)) mood = 'hint';
    portrait.dataset.mood = mood;
    portrait.textContent = moods[mood].label;
    sprite.src = spriteFor(mood);
    speech.textContent = message;
  }

  function mount(host, greeting) {
    if (!host) return;
    host.className = 'elik-guide';
    const details = document.createElement('details');
    details.open = EchoStorage.get('echoElikCollapsed') !== 'true';
    const summary = document.createElement('summary');
    summary.textContent = 'Элик · помощник';
    sprite = document.createElement('img');
    sprite.alt = '';
    sprite.width = 44;
    sprite.height = 44;
    const body = document.createElement('div');
    body.className = 'elik-message';
    portrait = document.createElement('span');
    portrait.className = 'elik-mood';
    const text = document.createElement('div');
    text.setAttribute('role', 'status');
    speech = document.createElement('p');
    text.append(portrait, speech);
    body.append(sprite, text);
    details.append(summary, body);
    host.replaceChildren(details);
    details.addEventListener('toggle', () => EchoStorage.set('echoElikCollapsed', String(!details.open)));
    say(greeting, 'greeting');
  }

  function mountWorld(host) {
    const image = host.querySelector('img');
    const line = host.querySelector('p');
    const replay = host.querySelector('button');
    let latest, region, timer;

    function display(note) {
      clearTimeout(timer);
      latest = note;
      image.src = spriteFor(note.mood);
      line.textContent = note.message;
      line.scrollTop = 0;
      timer = setTimeout(() => { line.textContent = ''; }, 18000);
    }

    replay.addEventListener('click', () => display(latest || region));
    region = { message: 'Подойди к персонажу или предмету, чтобы узнать больше.', mood: 'hint' };
    return {
      say(message, mood = 'hint') { display({ message, mood }); },
      enter(id, message) {
        if (!message) return;
        region = { message, mood: 'greeting' };
        latest = region;
        const seen = EchoStorage.json('echoElikRegions');
        const visited = Array.isArray(seen) ? seen : [];
        if (visited.includes(id)) {
          clearTimeout(timer);
          line.textContent = '';
          return;
        }
        EchoStorage.set('echoElikRegions', JSON.stringify([...visited, id]));
        display(region);
        return true;
      }
    };
  }

  return { mount, mountWorld, say, spriteFor };
})();
