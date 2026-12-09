'use strict';
const reader = document.querySelector('#reader');
if (reader && typeof reader.showModal === 'function' && location.protocol !== 'file:') {
  const body = reader.querySelector('.reader-body');
  const standalone = reader.querySelector('#standalone');
  const close = reader.querySelector('#reader-close');
  let opener = null;
  let request = null;
  let outsidePress = false;

  close.addEventListener('click', () => reader.close());
  reader.addEventListener('pointerdown', (event) => { outsidePress = event.target === reader; });
  reader.addEventListener('click', (event) => {
    if (outsidePress && event.target === reader) reader.close();
    outsidePress = false;
  });
  reader.addEventListener('close', () => {
    if (reader.open) return;
    request?.abort();
    request = null;
    document.body.classList.remove('reading');
    document.body.style.removeProperty('--reader-scrollbar');
    body.replaceChildren();
    opener?.focus({preventScroll: true});
    opener = null;
  });

  for (const link of document.querySelectorAll('[data-case]')) {
    link.addEventListener('click', async (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      request?.abort();
      const controller = new AbortController();
      request = controller;
      opener = link;
      standalone.setAttribute('href', link.getAttribute('href'));
      const status = document.createElement('p');
      status.setAttribute('role', 'status');
      status.textContent = '正在打开案例…';
      body.replaceChildren(status);
      if (!reader.open) {
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        reader.showModal();
        document.body.style.setProperty('--reader-scrollbar', `${scrollbarWidth}px`);
        document.body.classList.add('reading');
      }
      body.scrollTop = 0;
      try {
        const response = await fetch(link.href, {signal: controller.signal});
        if (!response.ok) throw new Error('Case unavailable');
        const parsed = new DOMParser().parseFromString(await response.text(), 'text/html');
        const article = parsed.querySelector('[data-case-content]');
        if (!article) throw new Error('Case content missing');
        for (const node of article.querySelectorAll('[src], [href]')) {
          for (const attr of ['src', 'href']) {
            const value = node.getAttribute(attr);
            if (value?.startsWith('../')) node.setAttribute(attr, './' + value.slice(3));
          }
        }
        if (reader.open && request === controller) body.replaceChildren(article);
      } catch {
        if (reader.open && request === controller && !controller.signal.aborted) {
          status.textContent = '暂时无法在抽屉内加载。';
          const retry = document.createElement('a');
          retry.href = link.getAttribute('href');
          retry.textContent = '直接打开案例页';
          status.append(' ', retry);
        }
      }
    });
  }
}
