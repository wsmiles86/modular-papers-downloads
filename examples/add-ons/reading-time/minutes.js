// How long a work takes, from the words of its files. This script stands before main.js in add-on.json, so main.js finds
// its functions.

/** The words of every file by the file's key, for each library. A change of the library empties this list. */
const known = new Map();
modpaper.on('change', ({ library }) => known.delete(library));

function textsOf(library) {
  if (!known.has(library)) known.set(library, modpaper.request('GET', `/libraries/${library}/texts`));
  return known.get(library);
}

/** The words of a work's files, or null where the search has read none of them. */
async function wordsOf(library, key, kind) {
  const texts = await textsOf(library);
  const files = kind === 'attachment' ? [key] : (await modpaper.records.children(key, { library })).map((child) => child.key);
  const counts = files.flatMap((file) => (texts[file] ? [texts[file].words] : []));
  return counts.length ? Math.max(...counts) : null;
}

const minutesFor = (words) => Math.max(1, Math.round(words / modpaper.settings.get('speed')));

function inWords(minutes) {
  if (minutes < 60) return modpaper.text('minutes', { n: minutes });
  return modpaper.text('hours', { h: Math.floor(minutes / 60), n: minutes % 60 });
}
