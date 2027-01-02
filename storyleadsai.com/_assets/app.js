const one = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const stories = all('#library section');
const modal = one('dialog');
const content = one('#body');
const menu = one('#menu');
const toggle = one('#toggle');
function showMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', open);
}
toggle.onclick = () => showMenu(menu.hidden);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !menu.hidden) {
    showMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) showMenu(false);
  const marker = e.target.closest('.save');
  if (marker) changeSaved(Number(marker.closest('article').dataset.id));
});

let saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.getItem('storyleads') || '[]').filter(i => Number.isInteger(i) && stories[i]));
} catch {}
function refresh() {
  all('.save').forEach(button => {
    const article = button.closest('article');
    button.setAttribute('aria-pressed', saved.has(Number(article.dataset.id)));
    button.setAttribute('aria-label','Guardar '+article.querySelector('h1,h2').textContent);
  });
}
function changeSaved(i) {
  if (saved.has(i)) saved.delete(i);
  else saved.add(i);
  try { localStorage.setItem('storyleads',JSON.stringify([...saved])); } catch {}
  refresh();
}
refresh();

function openModal() {
  content.querySelector('h2').id = 'modalTitle';
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  one('.close').focus();
}
function row(i) {
  const link = document.createElement('a');
  link.href = 'explore.html#nota-'+i;
  link.append(stories[i].querySelector('img').cloneNode(), stories[i].querySelector('h2').textContent);
  link.className = 'row';
  return link;
}
function savedList() {
  content.innerHTML = '<h2>Mis guardados</h2>';
  if (!saved.size) content.insertAdjacentHTML('beforeend','<p>Tu lista está vacía. Usá el marcador de una historia para guardarla acá.</p>');
  saved.forEach(i => {
    const link = row(i);
    link.onclick = e => { e.preventDefault(); read(i,true); };
    content.append(link);
  });
  openModal();
}
all('.saved').forEach(b => b.onclick = savedList);
function read(i, fromList=false) {
  const button = document.createElement('button');
  const label = () => button.textContent = saved.has(i) ? 'Quitar de guardados' : 'Guardar historia';
  label();
  button.onclick = () => { changeSaved(i); label(); };
  content.replaceChildren(stories[i].cloneNode(true),button);
  if (fromList) {
    const back = document.createElement('button');
    back.textContent = 'Volver a mis guardados';
    back.onclick = savedList;
    content.append(document.createElement('br'),back);
  }
  openModal();
}
one('.close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
modal.onclose = () => {
  if (location.hash.startsWith('#nota-')) history.replaceState(null,'',location.pathname+location.search);
};
function route() {
  const match = location.hash.match(/^#nota-(\d)$/);
  if (match) read(Number(match[1]));
  else {
    modal.close();
    if (location.hash === '#buscar') one('#buscar input')?.focus({preventScroll:true});
  }
}
window.addEventListener('hashchange', route);
route();

const lead = one('.lead article');
if (lead) {
  let slide = 0;
  lead.setAttribute('aria-live','polite');
  all('.slides button').forEach((btn,n) => btn.onclick = () => {
    slide = (slide + (n ? 1 : 2)) % 3;
    const i = [0,7,6][slide];
    const story = stories[i];
    lead.dataset.id = i;
    lead.querySelector('a').href = 'explore.html#nota-'+i;
    lead.querySelector('img').src = story.querySelector('img').src;
    for (const tag of ['span','h1','p']) lead.querySelector(tag).textContent = story.querySelector(tag==='h1'?'h2':tag).textContent;
    lead.querySelector('.meta').firstChild.data = story.dataset.topic+' ・ Storyleads';
    one('.slides small').textContent = (slide+1)+' / 3';
    refresh();
  });
}

const search = one('#buscar input');
if (search) {
  const tabs = all('.filters button');
  const results = one('.results');
  one('.filters').setAttribute('role','tablist');
  one('.filters').setAttribute('aria-label','Secciones');
  results.id = 'historias';
  results.setAttribute('role','tabpanel');
  const clean = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const texts = stories.map(s => clean([s.dataset.topic,...Array.from(s.children,c=>c.textContent)].join(' ')));
  let topic = tabs.find(t => t.textContent===new URLSearchParams(location.search).get('tema')) || tabs[0];
  function filter() {
    tabs.forEach(t => {
      t.setAttribute('aria-selected',t===topic);
      t.tabIndex = t===topic ? 0 : -1;
    });
    results.setAttribute('aria-labelledby',topic.id);
    results.replaceChildren();
    const words = clean(search.value.trim()).split(/\s+/);
    stories.forEach((s,i) => {
      if ((topic===tabs[0] || topic.textContent===s.dataset.topic) && words.every(w=>texts[i].includes(w))) results.append(row(i));
    });
    const total = results.childElementCount;
    one('#buscar small').textContent = total ? total+(total===1?' historia':' historias') : 'Sin resultados. Probá con otra palabra o sección.';
  }
  tabs.forEach((t,i) => {
    t.id = 'tema-'+i;
    t.removeAttribute('aria-pressed');
    t.setAttribute('role','tab');
    t.setAttribute('aria-controls',results.id);
    t.onclick = () => { topic=t; filter(); };
    t.onkeydown = e => {
      const next = {ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
      if (next===undefined) return;
      e.preventDefault();
      const tab = tabs[(next+tabs.length)%tabs.length];
      tab.click();
      tab.focus();
    };
  });
  search.oninput = filter;
  filter();
  const fields = all('#plan input');
  const money = new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS'});
  function calculate() {
    const [people,...amounts] = fields.map(f=>f.valueAsNumber);
    const share = amounts.reduce((sum,n)=>sum+n,0)/people;
    one('output').textContent = Number.isInteger(people) && people>0 && amounts.every(n=>n>=0) && Number.isFinite(share)
      ? money.format(share)+' por persona' : 'Ingresá personas enteras y costos de cero o más.';
  }
  fields.forEach(f=>f.oninput=calculate);
  calculate();
}

const questions = all('#faq details');
questions.forEach(question => question.addEventListener('toggle', () => {
  if (question.open) questions.forEach(other => {
    if (other !== question) other.open = false;
  });
}));
