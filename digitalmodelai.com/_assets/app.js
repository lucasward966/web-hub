const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const date = new Date();
one('time').textContent = date.toLocaleDateString('en-US', {weekday:'long', month:'long', day:'numeric', year:'numeric'});
one('time').dateTime = date.toISOString();
one('.menu').onclick = event => {
  const open = one('nav').classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
};
const slides = all('.slide');
let current = 0;
all('.arrows button').forEach((button, i) => {
  button.onclick = () => {
    current = (current + (i ? 1 : -1) + slides.length) % slides.length;
    slides.forEach((slide, n) => {
      slide.hidden = n !== current;
      all('.dots i')[n].classList.toggle('on', n === current);
    });
  };
});

const saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem('digitalmodel-stories'));
  if (Array.isArray(ids)) ids.forEach(id => saved.add(id));
} catch {}
const params = new URLSearchParams(location.search);
const search = one('.query input');
const savedOnly = search && params.has('saved');
const filters = all('[data-filter]');
let topic = search && filters.some(el => el.dataset.filter === params.get('topic')) ? params.get('topic') : 'All';
function updateStories() {
  const query = search ? search.value.trim().toLowerCase() : '';
  let count = 0;
  filters.forEach(el => el.setAttribute('aria-pressed', String(el.dataset.filter === topic)));
  all('.card').forEach(card => {
    const matches = (topic === 'All' || card.dataset.topic === topic)
      && (!savedOnly || saved.has(card.dataset.id))
      && card.textContent.toLowerCase().includes(query);
    card.hidden = !matches || (!search && topic === 'All' && count >= 6);
    if (!card.hidden) count++;
  });
  if (search) one('[role=status]').textContent = count ? count + (count === 1 ? ' story' : ' stories') :
    savedOnly && !saved.size ? 'No saved stories yet. Open a story and choose Save story.' : 'No matches. Try a different topic or a shorter search.';
}
if (search) {
  if (savedOnly) one('h1').textContent = 'Saved stories';
  if (params.has('search')) search.focus();
  search.oninput = updateStories;
}
filters.forEach(el => el.onclick = () => {
  topic = el.dataset.filter;
  updateStories();
});
updateStories();

const modal = one('dialog');
let selected;
function updateSave() {
  one('#save span').textContent = saved.has(selected) ? 'Remove from saved' : 'Save story';
  one('#save').setAttribute('aria-pressed', String(saved.has(selected)));
}
all('[data-read]').forEach(button => button.onclick = () => {
  selected = button.dataset.read;
  one('dialog div').replaceChildren(document.getElementById(selected).content.cloneNode(true));
  updateSave();
  modal.showModal();
  modal.scrollTop = 0;
});
one('#save').onclick = () => {
  if (saved.has(selected)) saved.delete(selected);
  else saved.add(selected);
  updateSave();
  try { localStorage.setItem('digitalmodel-stories', JSON.stringify([...saved])); }
  catch { if (saved.has(selected)) one('#save span').textContent = 'Saved for this page only · Remove'; }
  updateStories();
};
const fields = all('.fields input');
function estimate() {
  const [people,nights,stay,daily] = fields.map(input => input.valueAsNumber);
  one('output').textContent = fields.some(el => !el.value || !el.validity.valid)
    ? 'Enter whole amounts within the indicated limits.'
    : 'Estimated total  ·  $' + (stay*nights + people*(nights+1)*daily).toLocaleString('en-US');
}
fields.forEach(el => el.oninput = estimate);
if (fields.length) estimate();
