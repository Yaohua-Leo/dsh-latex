/** In Unicode mode a valid surrogate pair matches as one non-surrogate code point. */
export function stripLoneSurrogates(text) {
  return text.replace(/[\uD800-\uDFFF]/gu, '');
}

/** Return the exclusive end offset for slice(), stopping before a partial pair. */
export function prefixEnd(text, max, unit = 'codePoint') {
  if (text.length <= max) return text.length;
  let end = 0;
  for (const char of text) {
    max -= unit === 'utf16' ? char.length : 1;
    if (max < 0) break;
    end += char.length;
  }
  return end;
}

export function truncateText(value, max, unit, suffix = '') {
  const text = stripLoneSurrogates(value);
  const end = prefixEnd(text, max, unit);
  return end === text.length ? text : text.slice(0, end) + suffix;
}
