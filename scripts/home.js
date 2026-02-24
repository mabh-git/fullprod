import { getSiteData } from './data.js';
import { setupShell, renderFooter, renderStats } from './main.js';

function renderPortfolioPreview() {
  const data = getSiteData();
  const wrap = document.querySelector('[data-portfolio-preview]');
  const filters = document.querySelector('[data-preview-filters]');
  const modal = document.querySelector('[data-modal]');
  if (!wrap || !filters || !modal) return;

  let current = 'All';
  const cats = ['All', ...new Set(data.portfolio.map((p) => p.category))];
  filters.innerHTML = cats.map((c, i) => `<button class="filter-pill ${i === 0 ? 'active' : ''}" data-filter="${c}">${c}</button>`).join('');

  const draw = () => {
    const list = data.portfolio.filter((p) => current === 'All' || p.category === current).slice(0, 6);
    wrap.innerHTML = list.map((item) => `
      <article class="gallery-item reveal">
        <div class="thumb">${item.category}</div>
        <div class="meta">
          <h4>${item.title}</h4>
          <p>${item.results}</p>
          <button class="button ghost" data-open="${item.id}">View Details</button>
        </div>
      </article>
    `).join('');
  };

  draw();
  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    current = btn.dataset.filter;
    filters.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
    draw();
  });

  wrap.addEventListener('click', (e) => {
    const open = e.target.closest('[data-open]');
    if (!open) return;
    const item = data.portfolio.find((p) => p.id === open.dataset.open);
    if (!item) return;
    modal.classList.add('open');
    modal.querySelector('[data-modal-body]').innerHTML = `
      <div class="thumb">${item.type.toUpperCase()}</div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <p><strong>Results:</strong> ${item.results}</p>
    `;
  });
  modal.addEventListener('click', (e) => {
    if (e.target.matches('[data-close]') || e.target === modal) modal.classList.remove('open');
  });
}

function renderTestimonials() {
  const data = getSiteData();
  const track = document.querySelector('[data-testimonial-track]');
  if (!track) return;
  track.innerHTML = data.testimonials.map((t) => `
    <article class="testimonial card">
      <p>“${t.feedback}”</p>
      <strong>${t.name}</strong>
      <div>${t.business}</div>
    </article>
  `).join('');
  let index = 0;
  setInterval(() => {
    index = (index + 1) % data.testimonials.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  }, 3600);
}

setupShell();
renderFooter();
renderStats();
renderPortfolioPreview();
renderTestimonials();
