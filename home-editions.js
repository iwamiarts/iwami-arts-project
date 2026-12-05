/* Homepage interactions for the English, Korean and Simplified Chinese editions. */
(() => {
  const language = document.documentElement.lang.split('-')[0];
  const copy = {
    en: { open: 'Show the latest posts on X', close: 'Hide the X timeline', failed: 'The timeline could not load. You can still open our official X account.' },
    ko: { open: 'X 최신 게시물 보기', close: 'X 타임라인 닫기', failed: '타임라인을 불러오지 못했습니다. 공식 X 계정에서 최신 게시물을 확인하실 수 있습니다.' },
    zh: { open: '显示 X 最新动态', close: '收起 X 动态', failed: '未能加载动态。您仍可前往我们的 X 官方账号查看。' }
  }[language];
  if (!copy) return;

  const gallery = document.getElementById('gallery');
  const toolbar = gallery?.querySelector('.gallery-toolbar');
  if (toolbar) {
    const filters = [...toolbar.querySelectorAll('button[data-filter]')];
    const items = [...gallery.querySelectorAll('[data-category]')];
    toolbar.addEventListener('click', event => {
      const selected = event.target.closest('button[data-filter]');
      if (!filters.includes(selected)) return;
      for (const filter of filters) {
        filter.setAttribute('aria-pressed', String(filter === selected));
        filter.classList.toggle('is-active', filter === selected);
      }
      for (const item of items) {
        item.hidden = selected.dataset.filter !== 'all' && selected.dataset.filter !== item.dataset.category;
      }
    });
    toolbar.hidden = false;
  }

  const button = document.querySelector('.x-load');
  const panel = button && document.getElementById(button.getAttribute('aria-controls'));
  const mount = panel?.querySelector('.x-timeline-mount');
  if (!mount) return;
  let started = false;
  button.hidden = false;
  button.addEventListener('click', () => {
    const open = panel.hidden;
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? copy.close : copy.open;
    if (!open || started) return;
    started = true;
    const link = document.createElement('a');
    link.href = 'https://twitter.com/ARTS_IWAMI';
    link.className = 'twitter-timeline';
    link.dataset.height = '410';
    link.dataset.lang = language === 'zh' ? 'zh-cn' : language;
    link.textContent = '@ARTS_IWAMI';
    mount.replaceChildren(link);
    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.async = true;
    script.addEventListener('error', () => {
      mount.textContent = copy.failed;
      script.remove();
      started = false;
    }, { once: true });
    document.body.append(script);
  });
})();
