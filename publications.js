(() => {
  const filters = document.querySelector('[data-paper-filters]');
  const cards = [...document.querySelectorAll('[data-paper-topics]')];
  const count = document.querySelector('[data-paper-count]');
  if (!filters || !cards.length) return;
  filters.classList.add('is-ready');
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-paper-filter]');
    if (!button) return;
    const topic = button.dataset.paperFilter;
    filters.querySelectorAll('button').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    let visible = 0;
    cards.forEach(card => {
      card.hidden = topic !== 'All Topics' && !JSON.parse(card.dataset.paperTopics).includes(topic);
      if (!card.hidden) visible++;
    });
    count.textContent = `${visible} ${visible === 1 ? 'White Paper' : 'White Papers'}`;
  });
})();
