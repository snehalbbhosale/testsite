import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  // Fragment sections: [0] nav (Resources+Login), [1] social icons, [2] legal+copyright, [3] empty
  const sections = [...footer.children];

  // Convert <p> nav-column headings (Resources, Login) to <strong>
  if (sections[0]) {
    sections[0].querySelectorAll('li > p').forEach((p) => {
      const heading = document.createElement('strong');
      heading.textContent = p.textContent;
      p.replaceWith(heading);
    });
    sections[0].classList.add('footer-nav');
  }
  if (sections[1]) sections[1].classList.add('footer-social');
  if (sections[2]) sections[2].classList.add('footer-legal');

  // Right column: social stacked above legal/copyright — sits parallel to nav
  const sideCol = document.createElement('div');
  sideCol.classList.add('footer-side');
  if (sections[1]) sideCol.append(sections[1]);
  if (sections[2]) sideCol.append(sections[2]);

  // Single row: nav (left) | side column (right)
  const inner = document.createElement('div');
  inner.classList.add('footer-inner');
  if (sections[0]) inner.append(sections[0]);
  inner.append(sideCol);

  footer.innerHTML = '';
  footer.append(inner);
  block.append(footer);
}
