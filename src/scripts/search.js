// The static index is shared by every theme and fetched on first use.
const dialog = document.querySelector('.srch-panel');
const input = dialog.querySelector('.srch-input');
const clear = dialog.querySelector('.srch-clear');
const list = dialog.querySelector('.srch-list');
const message = dialog.querySelector('.srch-message');
const more = dialog.querySelector('.srch-more');
const headings = { post: 'Writing', project: 'Tool shelf', page: 'Pages' };
let items;
let loading = false;
let rows = [];
let active = -1;

function showMessage(title, detail) {
  const heading = document.createElement('strong');
  heading.textContent = title;
  const description = document.createElement('p');
  description.textContent = detail;
  message.replaceChildren(heading, description);
  message.hidden = false;
  list.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  more.hidden = true;
}

function highlight(tag, text, query) {
  const el = document.createElement(tag);
  const pos = query ? text.toLowerCase().indexOf(query) : -1;
  if (pos < 0) {
    el.textContent = text;
  } else {
    const mark = document.createElement('mark');
    mark.textContent = text.slice(pos, pos + query.length);
    el.append(text.slice(0, pos), mark, text.slice(pos + query.length));
  }
  return el;
}

function select(index) {
  rows[active]?.setAttribute('aria-selected', 'false');
  active = index;
  rows[index].setAttribute('aria-selected', 'true');
  input.setAttribute('aria-activedescendant', rows[index].id);
}

function result(item, sub, query, index) {
  const row = document.createElement('a');
  row.className = 'srch-row';
  row.href = item.href;
  row.id = 'result-' + index;
  row.tabIndex = -1;
  row.setAttribute('role', 'option');
  row.setAttribute('aria-selected', 'false');
  if (item.icon) {
    const icon = document.createElement('img');
    icon.src = item.icon;
    icon.alt = '';
    icon.width = 47;
    icon.height = 38;
    row.append(icon);
  }
  const copy = document.createElement('span');
  copy.className = 'srch-copy';
  copy.append(highlight('strong', item.title, query), highlight('small', sub, query));
  const arrow = document.createElement('span');
  arrow.className = 'srch-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '›';
  row.append(copy, arrow);
  row.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse' && active !== index) select(index);
  });
  return row;
}

function updateCue() {
  // The list's bottom padding can still scroll after the final result is visible.
  const last = rows.at(-1);
  more.hidden = !last || last.getBoundingClientRect().bottom <= list.getBoundingClientRect().bottom + 1;
}

function filter() {
  clear.hidden = !input.value;
  if (!items) return;
  const query = input.value.trim().toLowerCase();
  list.replaceChildren();
  input.removeAttribute('aria-activedescendant');
  active = -1;
  rows = [];
  let group;
  let previous;
  for (const item of items) {
    // Keep title + language searches working even when rows use the shorter label.
    const matches = (sub) => [item.title, sub, item.type].join(' ').toLowerCase().includes(query);
    const sub = item.short && matches(item.short) ? item.short : item.sub;
    if (!matches(sub)) continue;
    if (previous !== item.type) {
      previous = item.type;
      group = document.createElement('div');
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', headings[item.type]);
      const heading = document.createElement('div');
      heading.className = 'srch-group';
      heading.setAttribute('aria-hidden', 'true');
      heading.textContent = headings[item.type];
      group.append(heading);
      list.append(group);
    }
    const row = result(item, sub, query, rows.length);
    group.append(row);
    rows.push(row);
  }
  if (!rows.length) {
    showMessage('No matches', 'Try “fleet”, “Loom” or “agent”.');
    return;
  }
  message.hidden = true;
  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  list.scrollTop = 0;
  select(0);
  updateCue();
}

function fitViewport() {
  if (dialog.open && window.visualViewport) {
    dialog.style.setProperty('--search-height', window.visualViewport.height + 'px');
  }
}

async function openSearch() {
  if (dialog.open) return;
  input.value = '';
  clear.hidden = true;
  dialog.showModal();
  fitViewport();
  input.focus();
  if (items) return filter();
  if (loading) return;
  loading = true;
  showMessage('Loading search…', '');
  try {
    const response = await fetch('/search.json');
    if (!response.ok) throw new Error('Search index unavailable');
    items = await response.json();
  } catch {
    showMessage('Search couldn’t load', 'Check your connection and reopen search to try again.');
    return;
  } finally {
    loading = false;
  }
  if (dialog.open) filter();
}

input.addEventListener('input', filter);
input.addEventListener('keydown', (event) => {
  if (event.isComposing || !rows.length) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const delta = event.key === 'ArrowDown' ? 1 : -1;
    select((active + delta + rows.length) % rows.length);
    if (active === 0) list.scrollTop = 0;
    else rows[active].scrollIntoView({ block: 'nearest' });
  } else if (event.key === 'Enter') {
    event.preventDefault();
    rows[active].click();
  }
});
clear.addEventListener('click', () => {
  input.value = '';
  filter();
  input.focus();
});
dialog.querySelector('.srch-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
list.addEventListener('scroll', updateCue);
new ResizeObserver(updateCue).observe(list);
window.visualViewport?.addEventListener('resize', fitViewport);
document.querySelectorAll('.searchbtn').forEach((button) => button.addEventListener('click', openSearch));
document.addEventListener('keydown', (event) => {
  if (event.isComposing || event.defaultPrevented) return;
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (dialog.open) dialog.close();
    else openSearch();
  } else if (event.key === '/' && !dialog.open && !event.target.isContentEditable &&
             !event.target.matches('input, textarea, select')) {
    event.preventDefault();
    openSearch();
  }
});
