const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
if (menu && navigation) {
  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    navigation.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
}
const lightbox = document.querySelector('.lightbox');
if (lightbox && typeof lightbox.showModal === 'function') {
  const items = [...document.querySelectorAll('.gallery-item')];
  let current;
  function display(item) {
    const source = item.querySelector('img');
    if (!source) return;
    current = item;
    const image = lightbox.querySelector('img');
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    lightbox.querySelector('figcaption').textContent = item.dataset.caption || source.alt;
  }
  function advance(by) {
    const visible = items.filter(item => !item.hidden);
    if (visible.length) display(visible[(visible.indexOf(current) + by + visible.length) % visible.length]);
  }
  items.forEach(item => item.addEventListener('click', () => { display(item); lightbox.showModal(); }));
  lightbox.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox.close());
  lightbox.querySelector('.lightbox-prev')?.addEventListener('click', () => advance(-1));
  lightbox.querySelector('.lightbox-next')?.addEventListener('click', () => advance(1));
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') advance(-1);
    if (event.key === 'ArrowRight') advance(1);
  });
}
const consultation = document.querySelector('#biz-form');
if (consultation) {
  const submit = consultation.querySelector('button[type="submit"]');
  submit.hidden = false;
  const topic = consultation.querySelector('select');
  document.querySelector('[data-topic]')?.addEventListener('click', () => {
    topic.value = '赞助合作';
  });
  consultation.addEventListener('submit', event => {
    event.preventDefault();
    const lines = [...new FormData(consultation)].filter(([, value]) => value.trim())
      .map(([label,value]) => label + '：' + value);
    const body = lines.join('\n');
    const draft = document.querySelector('#biz-draft');
    draft.querySelector('textarea').value = body;
    draft.hidden = false;
    window.location.href = 'mailto:iwami_arts@yahoo.co.jp?subject=' +
      encodeURIComponent('合作咨询：' + topic.value) + '&body=' + encodeURIComponent(body);
  });
}
