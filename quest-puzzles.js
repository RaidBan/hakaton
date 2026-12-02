function renderQuestPuzzle(map, panel, finish, cancel) {
  let lastChoice = -Infinity;
  function show(title, text, choices, detail = '') {
    panel.replaceChildren();
    const card = document.createElement('section');
    card.className = 'quest-card';

    const heading = document.createElement('h2');
    heading.textContent = title;
    const context = document.createElement('p');
    context.className = 'quest-context';
    context.textContent = detail;
    const description = document.createElement('p');
    description.textContent = text;
    card.append(context, heading, description);

    const actions = document.createElement('div');
    actions.className = 'quest-choices';
    for (const { label, select, disabled } of choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.disabled = Boolean(disabled);
      button.addEventListener('click', () => {
        if (!panel.contains(button) || (map === 'quest_signs' && performance.now() - lastChoice < 280)) return;
        lastChoice = performance.now();
        select();
      });
      actions.append(button);
    }
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'quest-back';
    back.textContent = 'Вернуться на карту';
    back.addEventListener('click', cancel);
    card.append(actions, back);
    panel.append(card);
    (actions.querySelector('button:not(:disabled)') || back).focus();
    return card;
  }

  if (map === 'quest_piano') {
    const notes = ['До', 'Ре', 'Ми', 'Соль'];
    const phrases = [[0, 2, 1], [1, 3, 2, 0], [0, 1, 3, 2, 0]];
    let phrase = 0;
    let played = 0;

    function preview(message = '') {
      played = 0;
      const sequence = phrases[phrase].map(index => notes[index]).join(' · ');
      show('Настройка рояля', [message, 'Запомни порядок нот:', sequence].filter(Boolean).join('\n'),
        [{ label: 'Сыграть по памяти', select: play }], `Мелодия ${phrase + 1} из ${phrases.length}`);
    }

    function play() {
      const current = phrases[phrase];
      show('Повтори мелодию', `Сыграно нот: ${played} из ${current.length}`, notes.map((label, index) => ({
        label,
        select() {
          if (current[played] !== index) { preview('Эта нота звучит не на своём месте. Попробуй ещё раз.'); return; }
          played++;
          if (played < current.length) play();
          else if (++phrase < phrases.length) preview('Мелодия совпала!');
          else finish(true);
        }
      })), `Мелодия ${phrase + 1} из ${phrases.length}`);
    }

    preview();
    return;
  }

  if (map === 'quest_medals') {
    const medals = ['☀ Солнце', '★ Звезда', '◆ Ромб', '♫ Лира'];
    const cards = [...medals, ...medals];
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    const matched = new Set();
    let open = [];

    function board() {
      const pairOpen = open.length === 2;
      const choices = cards.map((symbol, index) => ({
        label: open.includes(index) || matched.has(index) ? symbol : `Медаль ${index + 1}`,
        disabled: pairOpen || open.includes(index) || matched.has(index),
        select() { open.push(index); board(); }
      }));
      if (pairOpen) {
        const [first, second] = open;
        const match = cards[first] === cards[second];
        choices.push({
          label: match ? 'Сохранить пару' : 'Перевернуть обратно',
          select() {
            if (match) { matched.add(first); matched.add(second); }
            open = [];
            if (matched.size === cards.length) finish(true);
            else board();
          }
        });
      }
      show('Музейные медали', 'Переворачивай по две медали и запоминай, где спрятаны одинаковые знаки.',
        choices, `Найдено пар: ${matched.size / 2} из ${medals.length}`);
    }

    board();
    return;
  }

  if (map === 'quest_tower') {
    const stages = [
      { part: 'Фундамент', hint: 'Начни с опоры, которая распределит вес башни по земле.' },
      { part: 'Стены', hint: 'Опора готова. Теперь возведи то, что будет держать перекрытие.' },
      { part: 'Перекрытие', hint: 'Закрой верх стен, чтобы появилось основание для крыши.' },
      { part: 'Крыша', hint: 'Заверши башню деталью, которая укроет её от дождя.' }
    ];
    let stage = 0;

    function build(message = '') {
      const choices = [2, 0, 3, 1].filter(index => index >= stage).map(index => ({
        label: stages[index].part,
        select() {
          if (index !== stage) { build('Эту часть пока не на что поставить.'); return; }
          if (++stage === stages.length) finish(true);
          else build('Деталь на месте.');
        }
      }));
      show('Башня плотника', [message, stages[stage].hint].filter(Boolean).join('\n'),
        choices, `Готово частей: ${stage} из ${stages.length}`);
    }

    build();
    return;
  }

  async function loadShurale() {
    const loading = show('Испытания Шурале', 'Загружаем вопросы…', []);
    try {
      const { quiz } = await EchoContent.load('shurale.json');
      if (!panel.contains(loading)) return;
      const rounds = EchoContent.shuraleRounds(quiz);
      let roundIndex = 0;
      let questionIndex = 0;
      const total = rounds.reduce((count, round) => count + round.questions.length, 0);
      let answered = 0;
      const firstAnswers = new Map();

      function ask() {
        const round = rounds[roundIndex];
        const question = round.questions[questionIndex];
        const detail = `Задание ${answered + 1} из ${total} · ${round.title}`;
        show(question.speaker, question.question, EchoContent.shuffle(question.options).map(option => ({
          label: option.text,
          select() {
            const correct = option.correct;
            if (!firstAnswers.has(question.id)) firstAnswers.set(question.id, correct);
            show(question.speaker, correct ? question.reaction_correct : question.reaction_wrong, [{
              label: correct ? 'Дальше' : 'Ответить ещё раз',
              select() {
                if (!correct) { ask(); return; }
                answered++;
                if (++questionIndex < round.questions.length) { ask(); return; }
                questionIndex = 0;
                if (++roundIndex < rounds.length) { ask(); return; }
                function complete() {
                  for (const round of rounds) {
                    const score = round.questions.filter(question => firstAnswers.get(question.id)).length;
                    EchoStorage.record(round.questions[0].materialId, score, round.questions.length);
                  }
                  finish(true);
                }
                const repeated = EchoStorage.learning().routes.includes(map);
                const result = show(quiz.final.speaker, quiz.final.text, [{
                  label: 'Завершить испытание', select: complete
                }], repeated ? 'Повторная проверка' : `Награда — ${quiz.final.reward}`);
                const atlas = document.createElement('a');
                atlas.className = 'loc-btn';
                atlas.href = 'legends/legends.html?material=shurale';
                atlas.textContent = 'Завершить и открыть атлас';
                atlas.addEventListener('click', complete);
                result.querySelector('.quest-choices').append(atlas);
                result.querySelector('.quest-back').remove();
              }
            }], detail);
          }
        })), detail);
      }

      show(quiz.title, quiz.intro.text, [{ label: 'Начать испытание', select: ask }], 'Свияжск · Шурале');
    } catch (error) {
      if (panel.contains(loading)) {
        console.warn('Не удалось загрузить испытание Шурале', error);
        show('Испытания Шурале', 'Не удалось загрузить вопросы.', [{ label: 'Загрузить ещё раз', select: loadShurale }]);
      }
    }
  }

  loadShurale();
}
