const DEFAULT_DATA = {
  portfolio: [
    { id: 'p1', title: 'Restaurant Reels Campaign', category: 'Reels', type: 'video', media: '', description: 'Short-form content launch for a local restaurant.', results: '+220% reach in 30 days', goal: 'Increase local foot traffic', strategy: 'Reels-first storytelling with weekly hooks', content: '8 reels + 12 stories + UGC remix', kpis: '3.8x engagement, 41K views' },
    { id: 'p2', title: 'E-commerce Meta Ads', category: 'Ads', type: 'image', media: '', description: 'Performance-focused ad creatives for online store.', results: 'CPA reduced by 34%', goal: 'Lower acquisition cost', strategy: 'Audience segmentation + creative testing', content: '12 ad variants + funnel retargeting', kpis: 'ROAS 4.1, +73% purchases' },
    { id: 'p3', title: 'Beauty Brand Visual Identity', category: 'Design', type: 'image', media: '', description: 'Premium social templates and branding refresh.', results: 'Brand consistency across all channels', goal: 'Improve premium perception', strategy: 'Unified brand grid and color-led hierarchy', content: '24 templates + brand guide', kpis: '+59% saves, +33% profile visits' },
    { id: 'p4', title: 'Gym Promo Shooting', category: 'Shooting', type: 'video', media: '', description: 'On-site production for gym launch month.', results: '+400 qualified leads', goal: 'Generate memberships', strategy: 'Hero video + offer-driven cutdowns', content: '1 hero video + 10 clips', kpis: 'Leads CPL -28%, CTR 3.9%' }
  ],
  testimonials: [
    { id: 't1', name: 'Lina A.', business: 'Fashion Boutique', feedback: 'FULL PROD transformed our Instagram presence and helped us scale with confidence.' },
    { id: 't2', name: 'Mourad K.', business: 'Restaurant Chain', feedback: 'Great team, fast delivery, and clear reporting every week. Real growth, not vanity metrics.' },
    { id: 't3', name: 'Sana B.', business: 'Beauty Studio', feedback: 'Their ads and reels consistently bring qualified leads. Highly recommended.' }
  ],
  counters: [
    { label: 'Projects Delivered', value: 160 },
    { label: 'Reels Produced', value: 420 },
    { label: 'Ad Campaigns Managed', value: 110 }
  ],
  blog: []
};

const STORAGE_KEY = 'fullprod_content_v1';

export function getSiteData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return structuredClone(DEFAULT_DATA);
  try {
    const parsed = JSON.parse(stored);
    return {
      ...structuredClone(DEFAULT_DATA),
      ...parsed,
      portfolio: parsed.portfolio?.length ? parsed.portfolio : DEFAULT_DATA.portfolio,
      testimonials: parsed.testimonials?.length ? parsed.testimonials : DEFAULT_DATA.testimonials,
      counters: parsed.counters?.length ? parsed.counters : DEFAULT_DATA.counters
    };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

export function saveSiteData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function uid(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
