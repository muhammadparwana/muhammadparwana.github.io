// Use content.js to manage games, text, and links. Existing HTML cards are the fallback if JS fails.
(function(){
  const byId=id=>document.getElementById(id);
  if(typeof SITE!=='undefined'){
    if(SITE.studioName) {byId('brand').textContent=SITE.studioName;byId('headline').innerHTML=SITE.tagline.replace(/extraordinary\./i,'<em>extraordinary.</em>');}
    if(SITE.heroText) byId('hero-description').textContent=SITE.heroText;
    if(SITE.about) byId('aboutCopy').textContent=SITE.about;
    if(SITE.email){let mail=byId('contactMail');mail.textContent=SITE.email+' ↗';mail.href='mailto:'+SITE.email;}
    if(Array.isArray(SITE.socials))byId('socials').innerHTML=SITE.socials.filter(s=>s.name&&s.url).map(s=>'<a href="'+encodeURI(s.url)+'" target="_blank" rel="noopener">'+s.name+' ↗</a>').join('');
    if(Array.isArray(SITE.games)){
      const escape=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      const games=SITE.games.map(g=>`<article class="game-card" data-category="${escape(g.category)}"><div class="game-cover"><img loading="lazy" alt="${escape(g.title)} gameplay screenshot" src="${escape(g.image||g.fallback)}" data-fallback="${escape(g.fallback||'assets/car-fallback.svg')}"><span class="tag">${escape(g.category)}</span></div><div class="game-body"><h3>${escape(g.title)}</h3><p>${escape(g.desc)}</p><a class="card-button" target="_blank" rel="noopener noreferrer" href="${escape(g.url)}">View on Google Play <span>↗</span></a></div></article>`).join('');
      byId('gamesGrid').innerHTML=games;
    }
  }
  document.querySelectorAll('img[data-fallback]').forEach(img=>{img.addEventListener('error',function(){if(this.src.includes(this.dataset.fallback))return;this.src=this.dataset.fallback;});});
  let current='All';
  const update=()=>{const q=(byId('gameSearch')?.value||'').toLowerCase().trim();let n=0;document.querySelectorAll('.game-card').forEach(card=>{const show=(current==='All'||card.dataset.category===current)&&card.textContent.toLowerCase().includes(q);card.hidden=!show;if(show)n++});byId('noResults').hidden=n>0;};
  document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{current=btn.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b===btn));update();}));
  byId('gameSearch')?.addEventListener('input',update);
  const toggle=document.querySelector('.mobile-toggle');toggle?.addEventListener('click',()=>{let nav=byId('nav'),expanded=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(expanded));});
  document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>byId('nav').classList.remove('open')));
  byId('year').textContent=String(new Date().getFullYear());
})();