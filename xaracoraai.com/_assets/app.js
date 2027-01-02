const $ = selector => document.querySelector(selector);
const guides = [
  ['The Art of','Slowing Down','Mindfulness',15,'lake',
    'A quiet lakeside ritual to help you step out of the rush and find your own pace.',
    'Find a seat by water or a window. Put your phone face down and give your eyes a minute to settle on the furthest edge of the view.',
    'Spend ten minutes following a single changing detail. Watch a ripple widen, a shadow shift or a cloud lose its shape. When your mind wanders, return to that detail.',
    'Use the last few minutes to name one thing that can wait until tomorrow. Leave it there when you stand up.'],
  ['A Walk to','Wake Up','Movement',20,'ridge',
    'Take the long way around the block and give a familiar morning a new rhythm.',
    'Choose a ten-minute route away from your door. Start slowly and notice how your feet meet the ground.',
    'At each corner, look for a new shape along the skyline. Let the next shape set a comfortable destination.',
    'Turn around halfway. Walk home at an easy pace and notice how the light changes in the other direction.'],
  ['The Last','Light','Home',10,'dusk',
    'A simple evening reset for a softer transition from work to home.',
    'Pick the surface you see first when you finish work. Return three objects to their usual places.',
    'Switch on a warm lamp and close the laptop. Spend five minutes setting out something for the evening, like a book and a glass of water.',
    'Sit in the pool of light. Decide which part of this transition you want to repeat tomorrow.'],
  ['Five Minutes','of Sound','Mindfulness',5,'ridge',
    'Listen for layers of sound from a doorstep, park bench or open window.',
    'Settle in one place. Spend a minute finding the sound nearest to you.',
    'Listen past it for something further away. Alternate between these distances for three minutes.',
    'For the last minute, listen to the whole soundscape at once. Name the sound you would miss most.'],
  ['A Pocket','Sketchbook','Creativity',15,'dusk',
    'Draw a small record of the shapes you pass every day.',
    'Fold a sheet of paper into quarters. Take it and a pencil to a window.',
    'Fill three panels with quick silhouettes of a roof, a tree or a passing bicycle. Give each drawing three minutes.',
    'In the last panel, redraw your favorite silhouette from memory. Date the page and tuck it into a book.'],
  ['The Kitchen','Pause','Home',5,'lake',
    'Turn the wait for a cup of tea into a little space of your own.',
    'Choose a favorite mug and put the kettle on. Clear just enough space at the table for one place setting.',
    'While the tea steeps, follow the steam and notice the color spreading through the water.',
    'Take the first sip at the table. Leave your phone on the counter until you finish.'],
  ['A Longer','Lunch Break','Movement',30,'ridge',
    'Map a walking loop with a bench halfway through.',
    'Choose a nearby public garden or shaded street. Allow twelve minutes to get there.',
    'Stop for six minutes. Sit or stand comfortably and count the different greens around you.',
    'Return by a parallel street if time allows. Keep one landmark in mind for your next walk.'],
  ['Colors of','Twilight','Creativity',10,'dusk',
    'Collect a palette of late-day colors in three short lines.',
    'Look outside as the daylight begins to fade. Pick out a bright area, a shadow and a surface that catches the sky.',
    'Give each color a name borrowed from your kitchen. Try plum skin, toasted oats or the inside of a lime.',
    'After five minutes, read the names again. Rewrite the one that has changed the most.'],
  ['The Quiet','Shelf','Home',20,'lake',
    'Give one small shelf a purpose and a little breathing room.',
    'Choose a shelf you can reach easily. Decide what you want to find there on a busy morning.',
    'Take everything off, wipe the surface and put back the things that serve that purpose. Keep a hand-width of space free.',
    'Spend the final five minutes returning the remaining objects to their homes. Try using the shelf once before you finish.']
].map(([first,last,topic,time,art,description,...steps],id) =>
  ({id,first,last,title:first+' '+last,topic,time,art,description,steps}));

const key = 'xaracora-books';
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch {}
const bookmark = $('.saved svg').outerHTML;
const saveButton = id => `<button class="circle" data-save="${id}" aria-label="Save ${guides[id].title}">${bookmark}</button>`;
function updateBookmarks(){
  document.querySelectorAll('[data-save]').forEach(button => {
    button.setAttribute('aria-pressed',saved.has(Number(button.dataset.save)));
  });
}
const meta = g => `<small>${g.topic} · ${g.time} min</small>`;
const art = g => `<img alt="" src="./_assets/${g.art}.svg">`;
function renderLibrary(){
  if (!$('.results')) return;
  const onlySaved = location.hash === '#saved';
  const query = $('input[type=search]').value.trim().toLowerCase();
  const topic = $('select').value;
  const matches = guides.filter(g => (!onlySaved || saved.has(g.id)) &&
    (topic === 'All topics' || g.topic === topic) &&
    [g.title,g.topic,g.time+' min',g.description,...g.steps].join(' ').toLowerCase().includes(query));
  const shown = $('.hero') && !query && topic === 'All topics' && !onlySaved ? matches.slice(3,6) : matches;
  document.querySelectorAll('.lead a').forEach((a,i)=>a.setAttribute('aria-current',Boolean(i)===onlySaved?'page':'false'));
  $('#count').textContent = shown.length ? `${shown.length} of ${guides.length} guides` :
    onlySaved && !saved.size ? 'No saved guides yet. Tap the bookmark on any guide to keep it here.' : 'No matches. Try a shorter search or choose All topics.';
  $('.results').innerHTML = shown.map(g => `<div class="card"><button data-open="${g.id}">${art(g)}${meta(g)}<strong>${g.title}</strong><span>${g.description}</span></button>${saveButton(g.id)}</div>`).join('');
  updateBookmarks();
}
if ($('.library')){
  $('input[type=search]').oninput = renderLibrary;
  $('select').onchange = renderLibrary;
  window.addEventListener('hashchange',renderLibrary);
  renderLibrary();
}
const modal = $('dialog');
$('.close').onclick = () => modal.close();
document.addEventListener('click',event=>{
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-save')){
    const id = Number(button.dataset.save);
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    try { localStorage.setItem(key,JSON.stringify([...saved])); } catch {}
    if (location.hash === '#saved') renderLibrary();
    updateBookmarks();
  }
  if (button.hasAttribute('data-open')){
    const g = guides[button.dataset.open];
    $('dialog article').innerHTML = `${art(g)}<div>${meta(g)}<h2 id="guideTitle">${g.title}</h2><ol>${g.steps.map(s=>'<li>'+s+'</li>').join('')}</ol>${saveButton(g.id)}</div>`;
    updateBookmarks();
    modal.showModal();
    modal.scrollTop = 0;
  }
});
if ($('.hero')){
  let current = 0;
  const dots = [...document.querySelectorAll('.dots button')];
  function show(index){
    current = (index+3)%3;
    const g = guides[current];
    $('.scene').src = './_assets/'+g.art+'.svg';
    $('h1').innerHTML = g.first+'<br><em>'+g.last+'</em>';
    $('.intro').textContent = g.description;
    $('.read').dataset.open = current;
    $('.hero [data-save]').dataset.save = current;
    dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',i===current));
    updateBookmarks();
  }
  dots.forEach((dot,i)=>dot.onclick=()=>show(i));
  $('.next').onclick=()=>show(current+1);
  $('.prev').onclick=()=>show(current-1);
  const tabs = [...document.querySelectorAll('[role=tab]')];
  function choose(i){
    tabs.forEach((tab,j)=>{
      tab.setAttribute('aria-selected',i===j);
      tab.tabIndex = i===j ? 0 : -1;
    });
    const g = guides[[3,6,7][i]];
    $('#panel').setAttribute('aria-labelledby',tabs[i].id);
    $('#panel').innerHTML = `${art(g)}<div>${meta(g)}<h3>${g.title}</h3><p>${g.description}</p><button class="btn" data-open="${g.id}">Read guide →</button></div>`;
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>choose(i);
    tab.onkeydown=e=>{
      const next = {ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2}[e.key];
      if(next===undefined) return;
      e.preventDefault();
      tabs[next].focus();
      choose(next);
    };
  });
  choose(0);
  const slider = $('#minutes');
  function plan(){
    const total = Number(slider.value);
    const start = Math.round(total*.25), walk = Math.round(total*.45);
    $('output').textContent = total+' min';
    $('#plan').innerHTML = ['Morning listening','Afternoon walk','Evening sketch'].map((label,i)=>
      `<div>${label}<b>${[start,walk,total-start-walk][i]} min</b></div>`).join('');
  }
  slider.oninput = plan;
  plan();
  document.querySelectorAll('details').forEach(item=>item.ontoggle=()=>{
    if(item.open) document.querySelectorAll('details[open]').forEach(other=>{if(item!==other) other.open=false;});
  });
}
