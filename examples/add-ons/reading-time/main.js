// The parts of the window that show the time. Each part has an id, a name, and functions that the window calls.

modpaper.columns.add({
  id: 'time',
  label: modpaper.text('column'),
  async cells(rows) {
    const cells = {};
    for (const { library, key, kind } of rows) {
      if (kind !== 'reference' && kind !== 'attachment') continue;
      const words = await wordsOf(library, key, kind);
      if (words !== null) cells[`${library}/${key}`] = inWords(minutesFor(words));
    }
    return cells;
  },
});

modpaper.infoRows.add({
  id: 'time',
  label: modpaper.text('column'),
  async value({ library, key, kind }) {
    const words = await wordsOf(library, key, kind);
    return words === null ? '' : inWords(minutesFor(words));
  },
});

/** Give a record the tag of the settings. The version of the record guards a change that somebody else makes meanwhile. */
async function mark(library, key) {
  const tag = modpaper.settings.get('tag');
  const record = await modpaper.records.get(key, { library });
  if (record.tags.some(({ name }) => name === tag)) return;
  await modpaper.records.change(record, { tags: [...record.tags, { name: tag }] }, { library });
}

modpaper.sections.add({
  id: 'time',
  title: modpaper.text('column'),
  icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0 -18 M12 7v5l3 2',
  async show({ library, key, kind }) {
    const words = await wordsOf(library, key, kind);
    if (words === null) return modpaper.text('unknown');
    const minutes = minutesFor(words);
    return [
      {
        facts: [
          { label: modpaper.text('words'), value: words.toLocaleString() },
          { label: modpaper.text('time', { speed: modpaper.settings.get('speed') }), value: inWords(minutes) },
        ],
      },
      { picture: { svg: clock(minutes), alt: inWords(minutes), width: 72 } },
      ...(kind === 'reference' ? [{ button: { id: 'mark', label: modpaper.text('mark') } }] : []),
    ];
  },
  async press(button, values, { library, key }) {
    await mark(library, key);
    await modpaper.window.say(modpaper.text('marked', { tag: modpaper.settings.get('tag') }));
  },
});

/** A clock whose filled part is the share of one hour. */
function clock(minutes) {
  const share = Math.min(0.999, minutes / 60);
  const angle = 2 * Math.PI * share;
  const [x, y] = [50 + 40 * Math.sin(angle), 50 - 40 * Math.cos(angle)];
  const slice = `M50 50 V10 A40 40 0 ${share > 0.5 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#7a8696" stroke-width="4"/><path d="${slice}" fill="#3a7ca5"/></svg>`;
}

modpaper.menus.add({
  id: 'mark',
  label: modpaper.text('markAll'),
  where: 'records',
  when: { kinds: ['reference'], least: 1 },
  async run({ library, keys }) {
    for (const key of keys) await mark(library, key);
    await modpaper.window.say(modpaper.text('marked', { tag: modpaper.settings.get('tag') }));
  },
});

modpaper.reader.add({
  id: 'passage',
  label: modpaper.text('selection'),
  where: 'selection',
  run: ({ text = '' }) => modpaper.window.say(inWords(minutesFor(text.split(/\s+/).filter(Boolean).length))),
});

// A format of its own: a plain list, which a person can write as well as read.
//   [ ] Lee 2020, Oxygen in cells
modpaper.formats.add({
  id: 'list',
  label: modpaper.text('list'),
  endings: ['.reading'],
  read({ text }) {
    return text.split(/\r?\n/).flatMap((line) => {
      const found = /^\[[ x]\] (?:(.*?) (\d{4}), )?(.+)$/.exec(line.trim());
      if (!found) return [];
      const [, author, issued, title] = found;
      return [{ type: 'document', fields: { title, ...(issued && { issued }) }, creators: author ? [{ role: 'author', name: author }] : [] }];
    });
  },
  write(works) {
    const lines = works.map(({ fields, creators, tags }) => {
      const [first] = creators;
      const who = first ? `${first.name ?? first.family} ` : '';
      const year = (fields.issued ?? '').slice(0, 4);
      return `[${tags.some(({ name }) => name === 'read') ? 'x' : ' '}] ${year ? `${who}${year}, ` : ''}${fields.title ?? ''}`;
    });
    return { name: 'Reading list.reading', content: `${lines.join('\n')}\n` };
  },
});
