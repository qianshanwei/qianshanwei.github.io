const theme = document.querySelector('#theme');
const root = document.documentElement;
theme.hidden = false;
theme.setAttribute('aria-pressed', root.dataset.theme === 'night');
theme.addEventListener('click', () => {
  const night = root.dataset.theme !== 'night';
  root.dataset.theme = night ? 'night' : 'day';
  theme.setAttribute('aria-pressed', night);
  try { localStorage.setItem('qw-theme', root.dataset.theme); } catch {}
});

const filters = document.querySelector('#filters');
const papers = [...document.querySelectorAll('.papers article')];
function filterPapers(key) {
  filters.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.filter === key);
  });
  let count = 0;
  for (const paper of papers) {
    paper.hidden = key !== 'all' && !paper.dataset.kind.split(' ').includes(key);
    if (!paper.hidden) count++;
  }
  document.querySelector('#result').textContent = count + ' papers shown';
}
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) filterPapers(button.dataset.filter);
});

// News links should still work after a visitor narrows the list.
function reveal(hash) {
  const paper = document.getElementById(hash.slice(1));
  if (paper?.matches('.papers article[hidden]')) {
    filterPapers('all');
    paper.scrollIntoView();
  }
}
document.querySelectorAll('.news a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => reveal(link.hash));
});
window.addEventListener('hashchange', () => reveal(location.hash));

const dialog = document.querySelector('dialog');
if (dialog.showModal) {
  document.querySelectorAll('.figure, .zoom').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const article = link.closest('article');
      const title = article.querySelector('h3').textContent;
      const image = dialog.querySelector('img');
      image.src = link.href;
      image.alt = article.querySelector('img')?.alt || title;
      dialog.querySelector('#caption').textContent = title;
      dialog.querySelector('a').href = link.href;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}
