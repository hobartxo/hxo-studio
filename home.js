// Filter bar: shows only the rows whose data-kind matches the chosen button.
const rail = document.querySelector('.rail');
const bar = rail.querySelector('.filters');
const buttons = [...bar.querySelectorAll('button')];
const rows = [...rail.querySelectorAll('.row')];

bar.addEventListener('click', (event) => {
  const chosen = event.target.closest('button');
  if (!chosen) return;
  const kind = chosen.dataset.filter;
  buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === chosen)));
  rows.forEach((row) => {
    row.hidden = kind !== 'all' && row.dataset.kind !== kind;
  });
  // If the visitor had scrolled into the list, bring its first row back under the pinned bar.
  if (rail.getBoundingClientRect().top < 0) window.scrollTo(0, rail.offsetTop);
});

bar.hidden = false;
