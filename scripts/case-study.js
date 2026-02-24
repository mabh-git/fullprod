import { getSiteData } from './data.js';
import { setupShell, renderFooter } from './main.js';

setupShell();
renderFooter();

const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const data = getSiteData();
const item = data.portfolio.find((p) => p.id === id) || data.portfolio[0];

const target = document.querySelector('[data-case]');
if (target && item) {
  target.innerHTML = `
    <h1>${item.title}</h1>
    <p class="section-subtitle">${item.description}</p>
    <div class="grid-4">
      <article class="card"><h3>Goal</h3><p>${item.goal}</p></article>
      <article class="card"><h3>Strategy</h3><p>${item.strategy}</p></article>
      <article class="card"><h3>Content</h3><p>${item.content}</p></article>
      <article class="card"><h3>Results</h3><p>${item.kpis}</p></article>
    </div>
    <div class="cta-row" style="margin-top:1rem;">
      <a class="button" href="https://wa.me/21626488694" target="_blank" rel="noopener">Launch a similar campaign</a>
      <a class="button ghost" href="portfolio.html">Back to portfolio</a>
    </div>
  `;
}
