/** True when the file is really there (a missing file answers 404 or an HTML page). */
async function exists(file) {
  try {
    const response = await fetch(file, { method: 'HEAD', cache: 'no-cache' });
    return response.ok && !(response.headers.get('content-type') ?? '').includes('text/html');
  } catch {
    return false;
  }
}

/**
 * Returns only the CV files that are enabled and available, so visitors never see a broken button.
 * `word` is the primary download; `pdf` is the alternative and the preview.
 */
export async function resolveResume(config) {
  if (!config?.enabled) return null;
  const [word, pdf] = await Promise.all([config, config.pdf].map(async (entry) =>
    (entry?.file && await exists(entry.file) ? entry : null)));
  if (!word && !pdf) return null;
  return { word, pdf, preview: config.previewEnabled && pdf ? config.previewLabel : null };
}
