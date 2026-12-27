'use strict';

/* Site-wide language navigation. Translation is opened only by visitor choice.
   Google Translate's public website feature is used, not its legacy widget. */
(function setupLanguageNavigation(){
  const header=document.querySelector('.site-header');
  if(!header)return;
  const initialBar=header.nextElementSibling?.matches('[data-language-fallback]') ? header.nextElementSibling : null;
  if(!initialBar && document.querySelector('.iap-language-bar'))return;
  const here=new URL(window.location.href);
  const original=new URL('https://iwamiarts.jp'+here.pathname);
  // Keep public section links; do not send arbitrary query parameters to a third party.
  original.hash=here.hash;
  const selected=here.hostname==='iwamiarts.jp'||here.hostname==='www.iwamiarts.jp'?'ja':(here.searchParams.get('_x_tr_tl')||'ja');
  const languages=[
    ['ja','日本語','ja'],['en','English','en'],['ko','한국어','ko'],['zh-CN','简体中文','zh-Hans']
  ];
  const bar=document.createElement('div');
  bar.className='iap-language-bar notranslate';
  bar.setAttribute('translate','no');
  const inner=document.createElement('nav');
  inner.className='iap-language-inner';
  inner.setAttribute('aria-label','Language / 言語 / 언어 / 语言');
  const label=document.createElement('span');
  label.className='iap-language-label';label.textContent='LANGUAGE';
  inner.append(label);
  function destination(code){
    if(code==='ja')return original.href;
    const target=new URL('https://translate.google.com/translate');
    target.searchParams.set('sl','ja');
    target.searchParams.set('tl',code);
    target.searchParams.set('hl',code);
    target.searchParams.set('u',original.href);
    return target.href;
  }
  languages.forEach(([code,name,lang])=>{
    const link=document.createElement('a');
    link.className='iap-language-link';
    link.lang=lang;link.hreflang=lang;link.textContent=name;
    link.href=destination(code);
    if(code===selected)link.setAttribute('aria-current','true');
    // Update the destination when a visitor has navigated to a new section.
    link.addEventListener('click',()=>{original.hash=window.location.hash;link.href=destination(code)});
    inner.append(link);
  });
  const note=document.createElement('span');
  note.className='iap-language-note';note.textContent='自動翻訳 / Machine translation';
  inner.append(note);bar.append(inner);
  const style=document.createElement('style');
  style.textContent=`
    .iap-language-bar{background:#f4f0e8;border-bottom:1px solid #e2ded5;color:#294446}
    .iap-language-inner{max-width:1600px;margin:auto;padding:7px 24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:6px}
    .iap-language-label{font-size:10px;font-weight:700;letter-spacing:.1em;margin-right:5px}
    .iap-language-link{font-size:13px;font-weight:600;line-height:1.4;display:inline-flex;align-items:center;justify-content:center;min-height:34px;padding:5px 12px;border:1px solid #b9c5bb;border-radius:3px;background:#fcfaf5;white-space:nowrap}
    .iap-language-link[aria-current="true"],.iap-language-link:hover{color:#fff;background:#294446;border-color:#294446}
    .iap-language-note{font-size:10px;color:#4c605c;margin-left:5px}
    @media(max-width:590px){.iap-language-inner{padding:7px 12px;justify-content:center;gap:5px}.iap-language-label{display:none}.iap-language-link{font-size:12px;min-height:44px;padding:6px 10px;flex:1 1 auto}.iap-language-note{flex-basis:100%;text-align:center;margin:0}}
  `;
  document.head.append(style);
  if(initialBar) initialBar.replaceWith(bar);
  else header.insertAdjacentElement('afterend',bar);
})();

const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.site-nav');
if(menuToggle&&nav){
  if (!nav.querySelector('a[href="business.html"]')) {
    const businessLink = document.createElement('a');
    businessLink.href = 'business.html';
    businessLink.textContent = '企業・行政の皆様へ';
    nav.insertBefore(businessLink, nav.querySelector('.nav-contact'));
  }
  const setMenu=(open)=>{menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');nav.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);};
  menuToggle.addEventListener('click',()=>setMenu(menuToggle.getAttribute('aria-expanded')!=='true'));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuToggle.focus();
    }
  });
  const compactHeader = window.matchMedia('(max-width: 1250px)');
  compactHeader.addEventListener('change', () => setMenu(false));
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && event.target !== menuToggle) setMenu(false);
  });
}
document.querySelectorAll('.year').forEach(el=>{el.textContent=new Date().getFullYear()});
for(const img of document.querySelectorAll('img[data-fallback]')){
  img.addEventListener('error',()=>{
    if(img.dataset.fallback&&img.src!==new URL(img.dataset.fallback,document.baseURI).href){
      img.src=img.dataset.fallback;img.alt+='（活動写真を読み込めなかったため、写真準備中の案内を表示しています）';
      const box=img.closest('.gallery-item');if(box){box.dataset.caption+='（写真が読み込めませんでした）';box.dataset.category='pending';}
    }
  });
}
const filterButtons=[...document.querySelectorAll('.filter-chip')];
const galleryItems=[...document.querySelectorAll('.gallery-item')];
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.filter;
  filterButtons.forEach(b=>{const active=b===button;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});
  galleryItems.forEach(item=>item.hidden=filter!=='all'&&item.dataset.category!==filter);
}));
const dialog=document.querySelector('.lightbox');
if(dialog){
 const largeImage=dialog.querySelector('figure img');const caption=dialog.querySelector('figcaption');let currentIndex=0;
 largeImage.addEventListener('load', () => {
   if (dialog.open && largeImage.animate && matchMedia('(prefers-reduced-motion:no-preference)').matches) {
     largeImage.animate([{ opacity:.65 }, { opacity:1 }], { duration:200, easing:'ease-out' });
   }
 });
 const visibleItems=()=>galleryItems.filter(x=>!x.hidden);
 const show=(index)=>{const visible=visibleItems();if(!visible.length)return;currentIndex=(index+visible.length)%visible.length;const item=visible[currentIndex];const img=item.querySelector('img');largeImage.src=img.currentSrc||img.src;largeImage.alt=img.alt;caption.textContent=item.dataset.caption||img.alt;};
 galleryItems.forEach(item=>item.addEventListener('click',()=>{show(visibleItems().indexOf(item));if(typeof dialog.showModal==='function')dialog.showModal();}));
 dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());
 dialog.querySelector('.lightbox-prev').addEventListener('click',()=>show(currentIndex-1));
 dialog.querySelector('.lightbox-next').addEventListener('click',()=>show(currentIndex+1));
 dialog.addEventListener('click',(e)=>{if(e.target===dialog)dialog.close();});
 document.addEventListener('keydown',(e)=>{if(!dialog.open)return;if(e.key==='ArrowLeft')show(currentIndex-1);if(e.key==='ArrowRight')show(currentIndex+1);});
}

// X timeline is loaded only after explicit visitor interaction.
const xLoadButton=document.querySelector('.x-load');
if(xLoadButton){
 xLoadButton.addEventListener('click',()=>{
  const host=document.querySelector('.x-timeline');
  const mount=document.querySelector('.x-timeline-mount');
  if(!host||!mount)return;
  if(!host.hidden){host.hidden=true;xLoadButton.setAttribute('aria-expanded','false');xLoadButton.innerHTML='Xの最新投稿を表示 <span>↓</span>';return;}
  host.hidden=false;xLoadButton.setAttribute('aria-expanded','true');xLoadButton.innerHTML='タイムラインを閉じる <span>↑</span>';
  if(mount.dataset.initialized)return;
  mount.dataset.initialized='true';
  const link=document.createElement('a');
  link.className='twitter-timeline';link.href='https://twitter.com/ARTS_IWAMI';
  link.setAttribute('data-height','410');link.setAttribute('data-chrome','noheader nofooter');
  link.textContent='イワミアーツプロジェクトの投稿をXで見る';
  mount.appendChild(link);
  const script=document.createElement('script');
  script.async=true;script.charset='utf-8';script.src='https://platform.twitter.com/widgets.js';
  document.body.appendChild(script);
 });
}


// お知らせは news-data.js の window.IAP_NEWS だけを編集すれば更新できます。
(function renderNews(){
  const raw = Array.isArray(window.IAP_NEWS) ? window.IAP_NEWS : [];
  const articles=raw.filter(item=>item && /^\d{4}-\d{2}-\d{2}$/.test(item.date||'') && item.id && item.title)
    .sort((a,b)=>b.date.localeCompare(a.date));
  const home=document.getElementById('home-news-list');
  const archive=document.getElementById('news-archive');
  const text=(v)=>String(v??'');
  const displayDate=(v)=>v.replaceAll('-','.');
  const safeLink=(url)=>{
    if(!url)return '';
    try{const u=new URL(url,document.baseURI);return ['http:','https:'].includes(u.protocol) ? u.href : '';}catch(e){return '';}
  };
  if(home && Array.isArray(window.IAP_NEWS)){
    home.replaceChildren();
    articles.slice(0,4).forEach(item=>{
      const a=document.createElement('a'); a.href=safeLink(item.homeLink) || 'news.html#'+encodeURIComponent(item.id);
      const date=document.createElement('time');date.dateTime=item.date;date.textContent=displayDate(item.date);
      const cat=document.createElement('span');cat.className='news-category';cat.textContent=text(item.category||'お知らせ');
      const title=document.createElement('strong');title.textContent=text(item.title);
      const mark=document.createElement('b');mark.textContent='↗';
      a.append(date,cat,title,mark);home.append(a);
    });
    if(!articles.length){const p=document.createElement('p');p.textContent='お知らせは準備中です。';home.append(p)}
  }
  if(archive && Array.isArray(window.IAP_NEWS)){
    archive.replaceChildren();
    articles.forEach(item=>{
      const article=document.createElement('article');article.className='news-article';article.id=item.id;
      const meta=document.createElement('div');meta.className='news-article-meta';
      const date=document.createElement('time');date.dateTime=item.date;date.textContent=displayDate(item.date);
      const cat=document.createElement('span');cat.className='news-article-category';cat.textContent=text(item.category||'お知らせ');
      meta.append(date,cat);
      const h=document.createElement('h2');h.textContent=text(item.title);
      article.append(meta,h);
      text(item.body).split(/\n+/).filter(Boolean).forEach(part=>{const body=document.createElement('p');body.textContent=part;article.append(body)});
      const href=safeLink(item.link);
      if(href){const link=document.createElement('a');link.href=href;link.className='arrow-link';link.textContent=text(item.linkText||'詳しく見る')+' ↗';if(new URL(href,document.baseURI).origin!==location.origin){link.target='_blank';link.rel='noopener noreferrer'}article.append(link)}
      archive.append(article);
    });
    if(!articles.length){const p=document.createElement('p');p.textContent='お知らせは準備中です。';archive.append(p)}
    if(location.hash){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return;}const target=articles.find(x=>x.id===id)?document.getElementById(id):null;if(target)requestAnimationFrame(()=>target.scrollIntoView())}
  }
})();

/* Animate once on arrival. Without observer support the static layout is complete. */
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion:no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('iap-enter');
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll('.intro-copy, .intro-media, .featured-content, .featured-photo, .recognition .container > *, .section-top, .international-photo, .iap-routes, .timeline-item, .iap-project-card, .archive-item, .award-gallery-grid figure, .award-article h2').forEach(element => observer.observe(element));
}
