(() => {
  const page = document.body.dataset.page;
  const query = new URLSearchParams(location.search);
  const requested = query.get('view');
  const view = page === 'study' ? (['practice', 'progress', 'center'].includes(requested) ? requested : 'practice') : page;
  const root = page === 'atlas' ? '../' : '';
  const main = document.getElementById('view');
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  function link(label, path, style = '') {
    const node = element('a', label, style);
    node.href = root + path;
    return node;
  }
  function button(label, action, style = '') {
    const node = element('button', label, style);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }
  const linkButton = (label, path) => link(label, path, 'button secondary');
  const atlasPath = id => `legends/legends.html?material=${encodeURIComponent(id)}`;
  const practicePath = id => `study.html?view=practice&material=${encodeURIComponent(id)}`;
  function actions(...nodes) {
    const row = element('div', '', 'actions');
    row.append(...nodes);
    return row;
  }

  const nav = element('nav', '', 'site-nav');
  nav.setAttribute('aria-label', 'Разделы платформы');
  for (const [id, label, href] of [
    ['home', 'Эхо предков', 'index.html'], ['world', 'Мир', 'game.html'],
    ['atlas', 'Атлас', 'legends/legends.html'], ['practice', 'Самопроверка', 'study.html?view=practice'],
    ['progress', 'Прогресс', 'study.html?view=progress'], ['center', 'ДК «Электрон»', 'study.html?view=center']
  ]) {
    const item = link(label, href, id === 'home' ? 'brand' : '');
    if (id === view) item.setAttribute('aria-current', 'page');
    nav.append(item);
  }
  document.getElementById('navigation').append(nav);
  const footer = element('footer', 'Эхо предков · ЭтноКод', 'site-footer');
  document.body.append(footer);

  const headings = {
    practice: ['Проверить знания', 'Выбери культуру или отдельную тему. После ответа можно вернуться к материалу.'],
    progress: ['Мой прогресс', 'Здесь сохраняется то, что ты сделал в мире, в атласе и на самопроверке.'],
    center: ['О культурном центре', 'Подготовься к знакомству с культурным наследием в ДК «Электрон».']
  };
  if (headings[view]) {
    const [title, lead] = headings[view];
    document.getElementById('pageTitle').textContent = title;
    document.getElementById('pageLead').textContent = lead;
    document.title = `${title} · Эхо предков`;
  }
  EchoElik.mount(document.getElementById('elikGuide'), {
    home: 'Привет! Я Элик. Пойдём в мир или выберем тему в атласе.',
    atlas: 'Открой любую карточку. Если хочешь запомнить её, отметь, что прочитал.',
    practice: 'Давай проверим, что запомнилось. Если ошибёшься, посмотрим материал вместе.',
    progress: 'Здесь видно, что уже получилось. Выбери тему, которую хочется повторить.',
    center: 'Перед посещением культурного центра можно познакомиться с предметами удмуртского дома.'
  }[view]);
  function reset() {
    if (window.confirm('Начать заново? Удалятся материалы, результаты и позиция этого путешествия.')) {
      EchoStorage.reset();
      location.href = root + 'index.html';
    }
  }
  if (page === 'home') {
    const progress = EchoStorage.learning();
    const hasSave = Boolean(EchoStorage.json('gameSave'));
    if (hasSave) document.getElementById('explore').textContent = 'Продолжить исследование';
    const control = document.getElementById('resetProgress');
    control.hidden = !(hasSave || EchoStorage.get('playerName') || progress.studied.length ||
      progress.routes.length || Object.keys(progress.results).length || EchoStorage.encountered().length);
    control.addEventListener('click', reset);
    return;
  }

  function select(label, options, value) {
    const wrapper = element('label', label);
    const input = element('select');
    for (const [id, name] of options) {
      const option = element('option', name);
      option.value = id;
      input.append(option);
    }
    input.value = options.some(([id]) => id === value) ? value : options[0][0];
    wrapper.append(input);
    return [wrapper, input];
  }

  function renderAtlas(data) {
    let selected = data.entries.find(entry => entry.id === query.get('material'));
    const [cultureLabel, culture] = select('Культура', [['all', 'Все культуры'], ...Object.entries(data.cultures)], 'all');
    const [categoryLabel, category] = select('Раздел', [['all', 'Все разделы'], ...Object.entries(data.categories)], 'all');
    const filters = element('div', '', 'filters');
    filters.append(cultureLabel, categoryLabel);
    const cards = element('div', '', 'grid');
    const clear = button('Все материалы', () => { selected = null; update(); }, 'secondary');
    main.replaceChildren(filters, clear, cards);
        function makeCard(entry) {
      const article = element('article', '', 'card');

      // --- ВЕРХНЯЯ ЧАСТЬ: ФОТО И ИМЯ (ВСЕГДА ВИДНЫ) ---
      if (entry.image) {
        const picture = element('img', '', 'card-image');
        picture.src = EchoContent.asset(entry.image);
        picture.alt = entry.title;
        picture.loading = 'lazy';
        article.append(picture);
      }
      article.append(element('h2', entry.title, 'hero-name-card')); // Используем класс для стилизации

      // --- РАСКРЫВАЮЩИЙСЯ СПИСОК (СКРЫТАЯ ИНФА) ---
      const details = element('details');
      details.append(element('summary', 'Подробнее'));

      // Внутри details:
      const content = element('div', '', 'card-content-expanded');
      
      // 1. Категория и культура
      content.append(element('p', `${data.cultures[entry.culture]} · ${data.categories[entry.category]}`, 'eyebrow'));
      
      // 2. Описание
      content.append(element('p', entry.description));

      // 3. Статус (изучено/встречено)
      const status = element('p', '', 'card-facts');
      status.setAttribute('role', 'status');
      const refreshStatus = () => {
        const { studied, results } = EchoStorage.learning();
        const result = results[entry.id];
        const fragments = [studied.includes(entry.id) ? 'Материал изучен' : 'Можно изучить'];
        if (entry.npc) fragments.push(EchoStorage.encountered().includes(entry.id) ? 'Встреча состоялась' : 'Можно встретить в мире');
        if (result) fragments.push(`Проверка: ${result.correct} из ${result.total}`);
        status.textContent = fragments.join(' · ');
      };
      content.append(status);

      // 4. Страницы диалога (если есть)
      const pages = entry.pages?.filter(text => text !== entry.description);
      if (pages?.length) {
        const pageDetails = element('details');
        pageDetails.append(element('summary', entry.npc ? 'Читать диалог' : 'Читать подробнее'));
        for (const text of pages) pageDetails.append(element('p', text));
        content.append(pageDetails);
      }

      // 5. Связанные материалы
      if (entry.related.length) {
        const list = element('ul');
        for (const id of entry.related) {
          const item = element('li');
          item.append(link(data.entries.find(record => record.id === id)?.title ?? id, atlasPath(id), 'text-link'));
          list.append(item);
        }
        content.append(element('p', 'Связанные материалы'), list);
      }

      // 6. Источник
      const source = element('p', '', 'source-note');
      if (entry.sourceTitle) source.textContent = entry.sourceTitle;
      else source.append(document.createTextNode('Материал команды '), link(entry.source, entry.source),
        document.createTextNode('. Внешний источник не указан.'));
      content.append(source);
      
      if (entry.id.startsWith('tatar_round_')) content.append(element('p', 'Комментарии даны от лица персонажа.', 'source-note'));

      // 7. Кнопки
      const mark = button('Отметить изученным', () => {
        EchoStorage.study(entry.id);
        mark.disabled = true;
        refreshStatus();
        EchoElik.say(`Отлично! «${entry.title}» теперь в твоём списке изученных материалов.`, 'praise');
      });
      mark.disabled = EchoStorage.learning().studied.includes(entry.id);
      
      const controls = [mark, linkButton('Посетить локацию', `game.html?location=${encodeURIComponent(entry.location)}`)];
      if (entry.npc && EchoStorage.encountered().includes(entry.id)) {
        controls.push(linkButton('Телепорт к персонажу', `game.html?character=${encodeURIComponent(entry.id)}`));
      }
      if (entry.questions.length) controls.push(linkButton('Проверить знания', practicePath(entry.id)));
      
      content.append(actions(...controls));

      // Собираем всё
      details.append(content);
      article.append(details);
      refreshStatus();
      return article;
    }
    function update() {
      clear.hidden = !selected;
      const matches = data.entries.filter(entry => selected ? entry === selected :
        (culture.value === 'all' || entry.culture === culture.value) &&
        (category.value === 'all' || entry.category === category.value));
      cards.replaceChildren(...(matches.length ? matches.map(makeCard) : [element('p', 'В этой подборке пока нет материалов.')]));
    }
    for (const filter of [culture, category]) filter.addEventListener('change', () => { selected = null; update(); });
    update();
  }

  function renderPractice(data) {
    const available = data.entries.filter(entry => entry.questions.length &&
      (!query.has('excursion') || data.excursion.materials.includes(entry.id)));
    const selected = available.find(entry => entry.id === query.get('material'));
    const [cultureLabel, culture] = select('Культура', [['all', 'Все культуры'],
      ...Object.entries(data.cultures).filter(([id]) => available.some(entry => entry.culture === id))], selected?.culture);
    const [topicLabel, topic] = select('Тема', [['all', 'Все темы']], 'all');
    const picker = element('div', '', 'filters');
    picker.append(cultureLabel, topicLabel);
    const panel = element('section', '', 'sheet');
    main.replaceChildren(picker, panel);

    function topics(id) {
      topic.replaceChildren();
      for (const [value, name] of [['all', 'Все темы'], ...available
        .filter(entry => culture.value === 'all' || entry.culture === culture.value)
        .map(entry => [entry.id, entry.title])]) {
        const option = element('option', name);
        option.value = value;
        topic.append(option);
      }
      topic.value = id && [...topic.options].some(option => option.value === id) ? id : 'all';
    }
    function choose() {
      panel.replaceChildren(element('h2', 'Готов к самопроверке?'),
        element('p', 'После каждого ответа ты увидишь результат и сможешь открыть материал.'),
        button('Начать проверку', start));
    }
    function start() {
      const entries = available.filter(entry => (culture.value === 'all' || entry.culture === culture.value) &&
        (topic.value === 'all' || entry.id === topic.value));
      const questions = entries.flatMap(entry => entry.questions);
      if (!questions.length) {
        panel.replaceChildren(element('p', 'Для этой темы пока нет вопросов.'));
        return;
      }
      const studied = new Set(EchoStorage.learning().studied);
      const unread = entries.filter(entry => !studied.has(entry.id));
      if (unread.length) {
        const note = unread.length === 1 ? `Сначала можешь открыть «${unread[0].title}» в атласе.` :
          `Ты ещё не отметил изученными некоторые темы. Начни с материала «${unread[0].title}».`;
        EchoElik.say(`${note} Самопроверка всё равно доступна.`, 'hint');
      }
      let index = 0;
      const outcomes = new Map(entries.map(entry => [entry.id, 0]));
      function result() {
        const total = [...outcomes.values()].reduce((sum, score) => sum + score, 0);
        const learned = [], review = [];
        for (const entry of entries) {
          const score = outcomes.get(entry.id);
          EchoStorage.record(entry.id, score, entry.questions.length);
          (score === entry.questions.length ? learned : review).push(entry);
        }
        const heading = element('h2', `Правильных ответов: ${total} из ${questions.length}`);
        heading.tabIndex = -1;
        panel.replaceChildren(heading);
        for (const [title, list] of [['Темы, которые получились', learned], ['Что стоит повторить', review]]) {
          if (!list.length) continue;
          panel.append(element('h3', title), actions(...list.map(entry => linkButton(entry.title, atlasPath(entry.id)))));
        }
        panel.append(actions(button('Повторить проверку', start), button('Сменить тему', choose, 'secondary')));
        EchoElik.say(review.length ? 'Хорошая попытка. Открой темы, в которых были ошибки, и попробуй снова.' :
          'Отлично! Ты ответил правильно на все вопросы.', review.length ? 'hint' : 'praise');
        heading.focus();
      }
      function ask() {
        const question = questions[index];
        const entry = entries.find(candidate => candidate.id === question.materialId);
        const heading = element('h2', question.question);
        heading.tabIndex = -1;
        const choices = element('div', '', 'quiz-options');
        const feedback = element('div', '', 'quiz-feedback');
        feedback.setAttribute('role', 'status');
        feedback.hidden = true;
        const hint = button('Подсказка Элика', () => {
          const message = `Вспомни материал «${entry.title}» и сравни варианты. Можно вернуться к карточке после ответа.`;
          EchoElik.say(message, 'hint');
          hintText.textContent = message;
        }, 'secondary');
        const hintText = element('p');
        hintText.setAttribute('role', 'status');
        const after = actions();
        let answered = false;
        for (const option of EchoContent.shuffle(question.options)) {
          choices.append(button(option.text, () => {
            if (answered) return;
            answered = true;
            if (option.correct) outcomes.set(entry.id, outcomes.get(entry.id) + 1);
            for (const child of choices.children) child.disabled = true;
            const answer = question.options.find(candidate => candidate.correct);
            feedback.textContent = option.correct ? 'Верно!' : `Правильный ответ: ${answer.text}`;
            feedback.hidden = false;
            if (!option.correct) feedback.dataset.wrong = '';
            const more = button(index === questions.length - 1 ? 'Показать результат' : 'Следующий вопрос', () => {
              if (++index < questions.length) ask();
              else result();
            });
            after.append(more, linkButton('Открыть материал', atlasPath(entry.id)));
            EchoElik.say(option.correct ? 'Здорово! Давай дальше.' : 'Ошибаться нормально. Сравни свой ответ с правильным.', option.correct ? 'praise' : 'hint');
            more.focus();
          }, 'secondary'));
        }
        panel.replaceChildren(element('p', `Вопрос ${index + 1} из ${questions.length}`, 'eyebrow'),
          heading, choices, hint, hintText, feedback, after);
        heading.focus();
      }
      ask();
    }
    culture.addEventListener('change', () => { topics(); choose(); });
    topic.addEventListener('change', choose);
    topics(selected?.id);
    choose();
  }

  function renderProgress(data) {
    const { studied, routes, results } = EchoStorage.learning();
    const met = new Set(EchoStorage.encountered());
    const full = entry => results[entry.id]?.correct === entry.questions.length &&
      results[entry.id]?.total === entry.questions.length;
    const counts = entries => {
      const checks = entries.filter(entry => entry.questions.length);
      const people = entries.filter(entry => entry.npc);
      return {
        done: entries.filter(entry => studied.includes(entry.id)).length +
          people.filter(entry => met.has(entry.id)).length + checks.filter(full).length,
        total: entries.length + people.length + checks.length
      };
    };
    const stats = element('div', '', 'grid metrics');
    for (const [label, value] of [
      ['Предметов изучено', data.entries.filter(entry => entry.category === 'household' && studied.includes(entry.id)).length],
      ['Материалов изучено', data.entries.filter(entry => studied.includes(entry.id)).length],
      ['Персонажей открыто', data.entries.filter(entry => entry.npc && met.has(entry.id)).length],
      ['Маршрутов завершено', data.routes.filter(route => routes.includes(route.id)).length],
      ['Тем проверено без ошибок', data.entries.filter(entry => entry.questions.length && full(entry)).length]
    ]) {
      const card = element('section', '', 'card');
      card.append(element('strong', String(value)), element('p', label));
      stats.append(card);
    }
    const cultures = element('div', '', 'grid home-sections');
    let allDone = true;
    for (const [id, title] of Object.entries(data.cultures)) {
      const group = data.entries.filter(entry => entry.culture === id);
      const relatedRoutes = data.routes.filter(route => route.culture === id);
      const { done, total } = counts(group);
      const achieved = done + relatedRoutes.filter(route => routes.includes(route.id)).length;
      const possible = total + relatedRoutes.length;
      const percent = possible ? Math.floor(100 * achieved / possible) : 0;
      allDone &&= percent === 100;
      const bar = element('progress');
      bar.max = possible || 1;
      bar.value = achieved;
      bar.setAttribute('aria-label', title);
      const card = element('section', '', 'card');
      card.append(element('h2', title), bar, element('p', `${percent}% · ${achieved} из ${possible} действий`));
      cultures.append(card);
    }
    const repeat = data.entries.filter(entry => results[entry.id] && !full(entry));
    const review = element('section', '', 'sheet home-sections');
    review.append(element('h2', 'Повторение'), repeat.length
      ? actions(...repeat.map(entry => linkButton(entry.title, atlasPath(entry.id))))
      : element('p', 'Можно повторить любую тему в разделе самопроверки.'));
    if (allDone) EchoElik.say('Здорово, ты прошёл все маршруты! Можно открыть любимый материал или повторить проверку.', 'praise');
    main.replaceChildren(stats, cultures, review, actions(linkButton('Проверить знания', 'study.html?view=practice'),
      button('Начать заново', reset, 'secondary')));
  }

  async function renderCenter() {
    const { entries, excursion } = await EchoContent.catalog();
    const section = element('section', '', 'sheet');
    section.append(element('h2', excursion.organization),
      element('p', 'По предоставленным материалам экскурсии мы собрали карточки и вопросы о быте.'),
      element('h3', excursion.theme), element('p', excursion.introduction));
    const grid = element('div', '', 'grid');
    for (const id of excursion.materials) {
      const material = entries.find(entry => entry.id === id);
      if (!material) continue;
      const card = element('article', '', 'card');
      card.append(element('h3', material.title), element('p', material.description),
        element('p', material.sourceTitle, 'source-note'),
        actions(linkButton('Открыть в атласе', atlasPath(id)), linkButton('Проверить себя', practicePath(id))));
      grid.append(card);
    }
    section.append(grid, actions(linkButton('Исследовать удмуртский дом', 'game.html?location=udmurt_house'),
      linkButton('Сравнить предметы: самопроверка', 'study.html?view=practice&excursion=1')));
    main.replaceChildren(section);
  }

  async function render() {
    main.setAttribute('aria-busy', 'true');
    try {
      if (view === 'center') await renderCenter();
      else {
        const data = await EchoContent.catalog();
        ({ atlas: renderAtlas, practice: renderPractice, progress: renderProgress })[view](data);
      }
    } catch (error) {
      console.warn('Не удалось загрузить раздел', error);
      main.replaceChildren(element('p', 'Не удалось загрузить материалы.'), button('Попробовать ещё раз', render));
    } finally { main.setAttribute('aria-busy', 'false'); }
  }
  render();
})();
