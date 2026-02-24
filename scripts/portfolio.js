import { getSiteData } from './data.js';
import { setupShell, renderFooter } from './main.js';

function renderPortfolioPage() {
  const data = getSiteData();
  const grid = document.querySelector('[data-portfolio-grid]');
  const filters = document.querySelector('[data-filters]');
  const search = document.querySelector('[data-search]');
  if (!grid || !filters || !search) return;

  const cats = ['All', ...new Set(data.portfolio.map((p) => p.category))];
  let category = 'All';
  let term = '';

  filters.innerHTML = cats.map((c, i) => `<button class="filter-pill ${i === 0 ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');

  const draw = () => {
    const items = data.portfolio.filter((p) => {
      const c = category === 'All' || p.category === category;
      const s = [p.title, p.description, p.results].join(' ').toLowerCase().includes(term);
      return c && s;
    });

    grid.innerHTML = items.map((p) => `
      <article class="gallery-item">
        <div class="thumb">${p.category}</div>
        <div class="meta">
          <h4>${p.title}</h4>
          <p>${p.description}</p>
          <a class="button ghost" href="case-study.html?id=${p.id}">Read case study</a>
        </div>
      </article>
    `).join('') || '<p>No items match your search.</p>';
  };

  draw();
  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    category = btn.dataset.cat;
    filters.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
    draw();
  });

  search.addEventListener('input', () => {
    term = search.value.trim().toLowerCase();
    draw();
  });
}

setupShell();
renderFooter();
renderPortfolioPage();
