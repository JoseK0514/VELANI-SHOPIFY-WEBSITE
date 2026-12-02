// The drawn NEVORA screens are quoted product UI, in the product's own words. Page-copy checks look at the page without them.
// Removes every <div class="nv-screen ..."> through its matching </div>.
export function withoutScreens(html) {
  let out = '', at = 0;
  for (;;) {
    const start = html.indexOf('<div class="nv-screen', at);
    if (start < 0) return out + html.slice(at);
    out += html.slice(at, start);
    const tag = /<div\b|<\/div>/g;
    tag.lastIndex = start;
    let depth = 0, m;
    while ((m = tag.exec(html))) { depth += m[0] === '</div>' ? -1 : 1; if (!depth) break; }
    if (!m) throw new Error('a drawn screen is not closed');
    at = tag.lastIndex;
  }
}
