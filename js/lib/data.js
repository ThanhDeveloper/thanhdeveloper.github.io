/** Loads every content file in data/. Add a file name here to introduce a new data source. */
const FILES = ['profile', 'navigation', 'experience', 'projects', 'skills', 'certifications', 'achievements', 'education'];

export async function loadContent() {
  const entries = await Promise.all(FILES.map(async (name) => {
    const response = await fetch(`data/${name}.json`);
    if (!response.ok) throw new Error(`data/${name}.json returned ${response.status}`);
    return [name, await response.json()];
  }));
  return Object.fromEntries(entries);
}
