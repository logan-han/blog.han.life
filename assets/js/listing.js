// Sorts and filters the post listing. The rows are already in the page, newest first, so
// without this script the list is simply complete.
(() => {
  const table = document.querySelector('.listing');
  const body = table.tBodies[0];
  const form = document.querySelector('.find');
  const none = document.querySelector('.none');
  const all = document.querySelector('.all');
  const inside = none.querySelector('a');
  const search = inside.getAttribute('href');

  const rows = [...body.rows].map((row, i) => {
    const text = (name) => row.querySelector(`.${name}`).textContent.trim();
    return {
      row,
      date: -i,
      title: text('title'),
      topics: text('topics').split(', '),
      words: Number(text('words').replace(/\D/g, '')),
    };
  });

  let key = 'date';
  let down = true;
  // Phones start with the first 24 rows; site.css hides the rest.
  let short = rows.length > 24;

  const show = () => {
    const query = form ? form.elements.q.value.trim() : '';
    const topic = form ? form.elements.topic.value : '';
    const found = rows.filter((r) => (!topic || r.topics.includes(topic))
      && `${r.title} ${r.topics.join(' ')}`.toLowerCase().includes(query.toLowerCase()));
    found.sort((a, b) => (key === 'title' ? a.title.localeCompare(b.title) : a[key] - b[key]) * (down ? -1 : 1));
    body.replaceChildren(...found.map((r) => r.row));

    for (const button of table.querySelectorAll('[data-sort]')) {
      if (button.dataset.sort === key) button.parentNode.setAttribute('aria-sort', down ? 'descending' : 'ascending');
      else button.parentNode.removeAttribute('aria-sort');
    }

    const cut = short && !query && !topic;
    table.classList.toggle('short', cut);
    all.hidden = !cut;
    none.hidden = found.length > 0;
    inside.href = `${search}?q=${encodeURIComponent(query)}`;
    if (form) {
      form.querySelector('output').textContent = found.length === rows.length
        ? `${rows.length} posts` : `${found.length} of ${rows.length} posts`;
    }
  };

  table.tHead.addEventListener('click', (event) => {
    const button = event.target.closest('[data-sort]');
    if (!button) return;
    down = button.dataset.sort === key ? !down : button.dataset.sort !== 'title';
    key = button.dataset.sort;
    show();
  });

  all.addEventListener('click', () => {
    short = false;
    show();
    body.rows[24]?.querySelector('a').focus();
  });

  if (form) {
    form.addEventListener('input', show);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      form.elements.q.blur();
    });
    // Coming back to the page can restore the box and the menu without an input event.
    addEventListener('pageshow', show);
  }

  show();
})();
