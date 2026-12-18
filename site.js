'use strict';

const sections = Array.from(document.querySelectorAll('main > section'));
const navigation = document.querySelectorAll('nav a');
const header = document.querySelector('header');
function highlightSection() {
  const offset = header.offsetHeight + 46;
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let section = sections[0];
  for (const item of sections) {
    if (item.getBoundingClientRect().top <= offset) section = item;
  }
  // Several headings can share the same scroll position on tall screens.
  if (bottom) {
    const target = sections.find(item => '#' + item.id === location.hash);
    if (target && target.getBoundingClientRect().top >= header.offsetHeight) section = target;
    else if (window.scrollY > 0) section = sections[sections.length - 1];
  }
  for (const link of navigation) {
    if (link.hash === '#' + section.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlightSection, {passive: true});
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);
window.addEventListener('pageshow', highlightSection);
highlightSection();

const references = {
  li2026: `@article{li2026quantization,
  author = {Li, James and Leong, Philip H. W. and Chaffey, Thomas},
  title = {Quantization Robustness of Monotone Operator Equilibrium Networks},
  journal = {IEEE Control Systems Letters},
  year = {2026},
  volume = {10},
  pages = {1651--1656},
  doi = {10.1109/LCSYS.2026.3703783}
}`,
  parkinson2025: `@article{parkinson2025venus,
  author = {Parkinson, C. D. and Bougher, S. W. and Mills, F. P. and Yung, Y. L. and Brecht, A. and Li, J. and Hu, R. and Gronoff, G.},
  title = {{Venus} as an Exoplanet: {I}. {An} Initial Exploration of the {3-D} Energy Balance for a {CO$_2$}-Rich Exoplanetary Atmosphere Around the {M}-Dwarf Star {GJ 436}},
  journal = {Journal of Geophysical Research: Planets},
  year = {2025},
  volume = {130},
  number = {10},
  pages = {e2024JE008540},
  doi = {10.1029/2024JE008540}
}`
};

const citation = document.querySelector('#citation');
const bib = document.querySelector('#citation-text');
const statusMessage = document.querySelector('#copy-status');
const download = document.querySelector('#save-bib');
for (const button of document.querySelectorAll('[data-cite]')) {
  button.addEventListener('click', () => {
    const key = button.dataset.cite;
    statusMessage.textContent = '';
    bib.textContent = references[key];
    download.href = 'data:application/x-bibtex;charset=utf-8,' + encodeURIComponent(bib.textContent + '\n');
    download.download = key + '.bib';
    citation.showModal();
    bib.scrollTop = 0;
  });
}
document.querySelector('#copy-bib').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(bib.textContent);
    statusMessage.textContent = 'Copied';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(bib);
    selection.removeAllRanges();
    selection.addRange(range);
    statusMessage.textContent = 'Citation selected. Use your device’s Copy command.';
  }
});

citation.addEventListener('click', event => {
  if (event.target !== citation) return;
  const box = citation.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) citation.close();
});
