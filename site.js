const filters = document.querySelector('#filters');
const cards = [...document.querySelectorAll('.project')];
const statusLine = document.querySelector('#status');
const dialog = document.querySelector('#detail');
const content = document.querySelector('#content');
const closeButton = document.querySelector('#close');

filters.hidden = false;
filters.addEventListener('click', event => {
  const choice = event.target.closest('button');
  if (!choice) return;
  const category = choice.dataset.filter;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === choice));
  }
  for (const card of cards) {
    card.hidden = category !== 'All' && !card.dataset.cat.split(' ').includes(category);
  }
  statusLine.textContent = cards.filter(card => !card.hidden).length + ' projects shown';
});

if (typeof dialog.showModal === 'function') {
  for (const card of cards) {
    const button = card.querySelector('.more');
    button.hidden = false;
    button.addEventListener('click', () => {
      content.replaceChildren(card.querySelector('template').content.cloneNode(true));
      content.querySelector('h2').id = 'detail-title';
      dialog.showModal();
      dialog.scrollTop = 0;
      closeButton.focus();
    });
  }
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
