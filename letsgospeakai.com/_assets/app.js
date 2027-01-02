const $ = (selector, root = document) => root.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const articles = all('article');
const library = $('#library'), reader = $('#reader'), field = $('input', library);
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem('sg-stories') || '[]')); } catch {}
function refresh() {
  $('#count').textContent = saved.size;
  all('[data-pin]').forEach(button => {
    const active = saved.has(button.dataset.pin);
    button.setAttribute('aria-pressed', active);
    if (button.closest('dialog')) button.textContent = active ? 'Remove from saved' : 'Save story';
  });
}
refresh();
function results() {
  const term = field.value.trim().toLowerCase();
  const matches = articles.filter(a => field.hidden ? saved.has(a.dataset.id) :
    (a.dataset.category + ' ' + $('template', a).content.textContent).toLowerCase().includes(term));
  $('.results').replaceChildren(...matches.map(a => $('.cover', a).cloneNode(true)));
  $('[role=status]', library).textContent = matches.length ? matches.length + (matches.length === 1 ? ' story' : ' stories') :
    field.hidden ? 'No saved stories yet. Tap a bookmark to add one.' : 'No matches. Try a topic like food or travel.';
}
field.addEventListener('input', results);
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const {pin, read, library: mode} = button.dataset;
  if (button.matches('.close')) button.closest('dialog').close();
  if (mode) {
    if (!articles.length) {
      location.href = 'explore.html?' + mode;
      return;
    }
    field.hidden = mode === 'saved';
    field.value = '';
    $('h2', library).textContent = field.hidden ? 'Saved stories' : 'Search stories';
    results();
    library.showModal();
    if (!field.hidden) field.focus();
  }
  if (pin) {
    if (saved.has(pin)) saved.delete(pin);
    else saved.add(pin);
    try { localStorage.setItem('sg-stories', JSON.stringify([...saved])); } catch {}
    refresh();
    if (library.open && field.hidden) results();
  }
  if (read) {
    const article = articles.find(a => a.dataset.id === read);
    const save = document.createElement('button');
    save.dataset.pin = read;
    save.className = 'pill';
    $('div', reader).replaceChildren($('img', article).cloneNode(), $('template', article).content.cloneNode(true), save);
    refresh();
    reader.showModal();
    reader.scrollTop = 0;
  }
});
if (articles.length && /^\?(saved|search)$/.test(location.search)) {
  $('[data-library=' + location.search.slice(1) + ']').click();
  history.replaceState(null, '', location.pathname);
}
const slides = all('.slide'), dots = all('.dot');
let current = 0;
all('.controls button').forEach((button, index) => button.onclick = () => {
  current = (slides.length + (index === 0 ? current - 1 : index > slides.length ? current + 1 : index - 1)) % slides.length;
  slides.forEach((s,i) => {
    s.hidden = i !== current;
    dots[i].setAttribute('aria-pressed', i === current);
  });
});
const tabs = all('[role=tab]');
function filter(topic) {
  tabs.forEach(tab => {
    tab.setAttribute('aria-selected', tab.id === topic);
    tab.tabIndex = tab.id === topic ? 0 : -1;
  });
  $('#stories').setAttribute('aria-labelledby',topic);
  articles.forEach(a => a.hidden = topic !== 'All' && a.dataset.category !== topic);
}
if (tabs.length) {
  const update = () => filter(tabs.find(t => '#' + t.id === location.hash)?.id || 'All');
  update();
  window.addEventListener('hashchange', update);
  tabs.forEach((t,i) => {
    t.onclick = () => {
      history.replaceState(null, '', '#' + t.id);
      filter(t.id);
    };
    t.onkeydown = e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      next.focus();
      next.click();
    };
  });
}
const time = $('#time');
if (time) {
  time.oninput = () => {
    const minutes = Number(time.value), meal = Math.min(45, Math.round(minutes / 15) * 5);
    const walk = Math.round((minutes - meal) * 0.6);
    $('#total').textContent = minutes + ' minutes';
    let offset = 0;
    $('.breakdown div').replaceChildren(...[walk,meal,minutes-walk-meal].map((value,i) => {
      const circle = all('.breakdown circle')[i];
      const length = 96 * Math.PI * value / minutes;
      circle.style.strokeDasharray = length + ' 302';
      circle.style.strokeDashoffset = -offset;
      offset += length;
      const line = document.createElement('p');
      line.style.setProperty('--key',circle.getAttribute('stroke'));
      line.textContent = ['Walk','Eat','Rest'][i] + ' · ' + value + ' min';
      return line;
    }));
  };
  time.oninput();
}
all('details').forEach(item => item.ontoggle = () => {
  if (item.open) all('details').forEach(other => { if (other !== item) other.open = false; });
});
