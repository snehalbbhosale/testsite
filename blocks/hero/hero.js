export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  let titleDiv;
  let descDiv;

  if (cols.length >= 2) {
    // Two-column document: left = title, right = desc+CTA
    titleDiv = cols[0];
    descDiv = cols[1];
    titleDiv.classList.add('hero-title');
    descDiv.classList.add('hero-desc');
  } else if (cols.length === 1) {
    // Single-column document: split heading from rest
    const cell = cols[0];
    const heading = cell.querySelector('h1, h2, h3');
    if (!heading) return;
    const rest = [...cell.children].filter((el) => el !== heading);

    titleDiv = document.createElement('div');
    titleDiv.classList.add('hero-title');
    titleDiv.append(heading);

    descDiv = document.createElement('div');
    descDiv.classList.add('hero-desc');
    rest.forEach((el) => descDiv.append(el));

    row.replaceChildren(titleDiv, descDiv);
  }
}
