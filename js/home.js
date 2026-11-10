/* Homepage interactions. Review-only demo messaging is intentionally omitted. */
(() => {
  const menu = document.getElementById('home-menu');
  const toggle = document.querySelector('.menu-toggle');
  const mobile = window.matchMedia('(max-width: 650px)');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }

  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      setMenu(false);
      const section = document.querySelector(link.hash);
      section?.setAttribute('tabindex', '-1');
      section?.focus({ preventScroll: true });
    });
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('#nav')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  mobile.addEventListener('change', () => setMenu(false));

  const reader = document.getElementById('reader');
  const image = document.getElementById('reader-image');
  const title = document.getElementById('reader-title');
  const close = document.getElementById('close-reader');
  const comics = [
    { title: 'お姉ちゃんは、なんも言わん🖤', image: 'assets/comic-1.png' },
    { title: 'なうとねるの夏の終わり🖤', image: 'assets/comic-2.png' },
  ];
  let current = 0;
  let opener;
  let previousOverflow = '';

  function readComic(index) {
    current = index;
    title.textContent = comics[index].title;
    image.src = comics[index].image;
    image.alt = `${comics[index].title}：漫画全編`;
    if (!reader.open) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      reader.showModal();
    }
    close.focus({ preventScroll: true });
    reader.scrollTop = 0;
  }

  document.querySelectorAll('[data-comic]').forEach(card => {
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-controls', 'reader');
    card.addEventListener('click', () => {
      opener = card;
      readComic(Number(card.dataset.comic) - 1);
    });
  });
  close.addEventListener('click', () => reader.close());
  document.getElementById('next-comic').addEventListener('click', () => {
    readComic((current + 1) % comics.length);
  });
  document.getElementById('reader-book').addEventListener('click', () => reader.close());
  reader.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    opener?.focus({ preventScroll: true });
  });
})();
