import { getSiteData, saveSiteData, uid } from './data.js';
import { setupShell, renderFooter } from './main.js';

setupShell();
renderFooter();

let data = getSiteData();
const portfolioList = document.querySelector('[data-admin-portfolio-list]');
const testimonialsList = document.querySelector('[data-admin-testimonials-list]');

function redraw() {
  portfolioList.innerHTML = data.portfolio.map((item) => `
    <article class="card">
      <strong>${item.title}</strong>
      <div>${item.category} · ${item.results}</div>
      <button class="button ghost" data-del-portfolio="${item.id}">Delete</button>
    </article>
  `).join('');

  testimonialsList.innerHTML = data.testimonials.map((t) => `
    <article class="card">
      <strong>${t.name}</strong>
      <div>${t.business}</div>
      <small>${t.feedback}</small>
      <button class="button ghost" data-del-testimonial="${t.id}">Delete</button>
    </article>
  `).join('');
}

redraw();

document.querySelector('[data-portfolio-form]')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  data.portfolio.unshift({
    id: uid('p'),
    title: fd.get('title'),
    category: fd.get('category'),
    type: fd.get('type'),
    media: fd.get('media') || '',
    description: fd.get('description'),
    results: fd.get('results'),
    goal: fd.get('goal'),
    strategy: fd.get('strategy'),
    content: fd.get('content'),
    kpis: fd.get('kpis')
  });
  saveSiteData(data);
  e.target.reset();
  redraw();
});

document.querySelector('[data-testimonial-form]')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  data.testimonials.unshift({ id: uid('t'), name: fd.get('name'), business: fd.get('business'), feedback: fd.get('feedback') });
  saveSiteData(data);
  e.target.reset();
  redraw();
});

portfolioList?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-del-portfolio]');
  if (!btn) return;
  data.portfolio = data.portfolio.filter((p) => p.id !== btn.dataset.delPortfolio);
  saveSiteData(data);
  redraw();
});

testimonialsList?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-del-testimonial]');
  if (!btn) return;
  data.testimonials = data.testimonials.filter((t) => t.id !== btn.dataset.delTestimonial);
  saveSiteData(data);
  redraw();
});

document.querySelector('[data-reset]')?.addEventListener('click', () => {
  localStorage.removeItem('fullprod_content_v1');
  window.location.reload();
});
