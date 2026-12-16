(() => {
  const cfg = window.VELORA_CONFIG || {};
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const toggle = document.querySelector('.menu-toggle');
  if (toggle) toggle.addEventListener('click', () => document.querySelector('.nav')?.classList.toggle('nav-open'));
  document.querySelectorAll('[data-wa], [data-wa-service]').forEach(link => {
    const service = link.dataset.waService || 'a creative project';
    if (cfg.whatsappNumber) {
      link.href = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(`Hi VELORA! I'm interested in ${service}. Please share the details and quote.`)}`;
      link.target = '_blank'; link.rel = 'noopener';
    } else {
      link.href = '#'; link.addEventListener('click', e => { e.preventDefault(); alert('WhatsApp ordering is ready to activate. Add your business number in assets/config.js first.'); });
    }
  });
  const client = (cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase) ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey) : null;
  const galleries = { 'home-gallery':['ads','edit','production'], 'ads-gallery':['ads'], 'edit-gallery':['edit'], 'production-gallery':['production'] };
  Object.entries(galleries).forEach(async ([id, sections]) => {
    const root = document.getElementById(id); if (!root || !client) return;
    try {
      const { data, error } = await client.from('portfolio_items').select('*').eq('published', true).in('section', sections).order('created_at', {ascending:false});
      if (error) throw error;
      if (!data?.length) return;
      root.innerHTML = data.map(item => {
        const url = client.storage.from('portfolio').getPublicUrl(item.file_path).data.publicUrl;
        const video = item.media_type === 'video';
        const media = video ? `<video class="work-media" src="${url}" controls preload="metadata" playsinline></video>` : `<img class="work-media" src="${url}" alt="${escapeHTML(item.title)}" loading="lazy">`;
        return `<article class="work-card">${media}<div class="work-meta"><small>${escapeHTML(item.category || item.section.toUpperCase())}</small><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description || '')}</p></div></article>`;
      }).join('');
    } catch (err) { console.error('Portfolio could not load:', err.message); }
  });
  function escapeHTML(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
})();
