export default function decorate(block) {
  const cols = [...block.firstElementChild.children];

  cols.forEach((col) => {
    if (col.querySelector('picture, img')) {
      col.classList.add('teaser-image-col');
    } else {
      col.classList.add('teaser-text-col');
    }
  });

  const textCol = block.querySelector('.teaser-text-col');
  if (textCol) {
    textCol.querySelectorAll('a').forEach((a) => {
      a.classList.add('button', 'primary');
      const p = a.closest('p');
      if (p) p.classList.add('button-wrapper');
    });
  }
}
