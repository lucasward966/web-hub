const stories = [
  [
    "Resor",
    "Helgen vid sjön – så hittar du en egen oas i bergen",
    "Börja med sjön och arbeta dig utåt på kartan. Leta efter en stig som följer stranden en bit innan den viker upp mot en utsiktspunkt. Då har du två fina mål på samma tur.",
    "Boka två nätter på samma plats och låt morgonen styra. Ligger dimman kvar över bergen? Ta kaffet nere vid bryggan och spara höjden till efter lunch. Kolla sista bussen innan du ger dig av.",
    "background-image:url(./_assets/1470770841072-f978cf4d019e.jpg)"
  ],
  [
    "Hem",
    "Inredarens knep – så får du vardagsrummet att kännas större",
    "Prova att flytta soffan en handbredd från väggen. När du ser golvet fortsätta bakom benen känns möbeln lättare. Lägg sedan mattan en bit under både soffan och fåtöljen.",
    "Ta en bild från dörren. Vad hamnar mitt i blickfånget? Flytta höga växter från fönstrets mitt till sidorna och låt en låg möbel följa fönsterbrädan.",
    "background-image:url(./_assets/1600210492486-724fe5c67fb0.jpg)"
  ],
  [
    "Mat",
    "Middagen som gör en vanlig tisdag till en fest",
    "Ställ fram ett stort fat i mitten och låt var och en bygga sin portion. Rostade morötter, vita bönor och en skål citronyoghurt räcker långt.",
    "Blanda yoghurt med rivet citronskal och en nypa salt. Toppa morötterna med stekta brödsmulor precis när alla satt sig så att de behåller sitt knaster.",
    "background-image:url(./_assets/1476224203421-9ac39bcb3327.jpg)"
  ],
  [
    "Hälsa",
    "Byt ut lunchscrollandet mot en kvart i skogen",
    "Hitta en kort slinga från jobbet. Gå fem minuter åt ett håll, stanna vid ett träd och lyssna efter det mest avlägsna ljudet du kan höra.",
    "På vägen tillbaka kan du leta efter en detalj som ändras med årstiden. Går du samma väg nästa vecka har du redan något att spana efter.",
    "background-image:url(./_assets/1441974231531-c6227db76b6e.jpg)"
  ],
  [
    "Mat",
    "Därför smakar kaffet bättre på kafé – testa hemma",
    "Börja med att väga upp 30 gram kaffe till en halv liter vatten. Skölj pappersfiltret med hett vatten och häll ut det innan du fyller på med kaffe.",
    "Ändra en sak i taget. Smakar koppen tunt kan du mala lite finare nästa gång. Skriv upp inställningen på påsen när du hittar rätt.",
    "background-image:url(./_assets/1495474472287-4d71bcdd2085.jpg)"
  ],
  [
    "Stil",
    "Fem plagg som räcker hela långhelgen",
    "Lägg fram ett par byxor, en kjol, en tunn tröja, en skjorta och en kavaj. Välj två basfärger och låt skjortan stå för mönstret.",
    "Prova varje överdel till båda nederdelarna. Bär kavajen på resan och rulla tröjan i väskan. På kvällen blir skjortan en lätt jacka över tröjan.",
    "background-image:url(./_assets/1483985988355-763728e1935b.jpg)"
  ],
  [
    "Hem",
    "Odla på liten yta – tre örter för fönsterbrädan",
    "Persilja, gräslök och mynta kan få plats i samma fönster. Ge dem varsin kruka med hål i botten så kan du vattna i olika takt.",
    "Dela täta plantor från mataffären i mindre tuvor. Fyll på med ny jord runt rötterna och klipp lite i taget när du lagar mat.",
    "background-image:url(./_assets/1416879595882-3373a0480b5b.jpg)"
  ],
  [
    "Resor",
    "Packa lätt för en helg vid vattnet",
    "Lägg badhandduken överst och förvara blöta saker i en egen påse. En tunn skjorta fungerar både över badkläderna och till middagen.",
    "Lämna plats för matsäck och vatten. Ska du byta tåg flera gånger är en väska som ger dig båda händerna fria värd mer än ett extra ombyte.",
    "background-image:url(./_assets/1476514525535-07fb3b4ae5f1.jpg)"
  ],
  [
    "Mat",
    "Så bygger du en sallad som håller hela vägen till lunch",
    "Lägg dressingen i botten av en rymlig burk. Börja med fasta grönsaker som morot och kål och fyll på med kikärter och kokta gryn.",
    "Avsluta med torra salladsblad. Förvara burken kallt och vänd ut allt på en tallrik till lunch. Packa rostade frön vid sidan om.",
    "background-image:url(./_assets/1512621776951-a57141f2eefd.jpg)"
  ],
  [
    "Kultur",
    "Så får du tid att läsa ut boken på nattduksbordet",
    "Lägg boken där du brukar vänta. Några sidor medan kaffet rinner ner är en bra början, särskilt när kvällarna blir korta.",
    "Sätt en lapp vid en mening du vill minnas. Nästa gång du öppnar boken kan du börja där och snabbt hitta tillbaka till berättelsen.",
    "background-image:url(./_assets/1516979187457-637abb4f9353.jpg)"
  ],
  [
    "Resor",
    "Utflykten du kan göra utan att ta bilen",
    "Välj en hållplats längs en linje du brukar åka. Leta efter ett promenadstråk som leder till nästa hållplats och markera ett ställe för fikapausen.",
    "Titta på helgtidtabellen för hemresan. Ta med en termos och ett sittunderlag så fungerar även en stängd uteservering i närheten av en parkbänk.",
    "background-image:url(./_assets/1500530855697-b586d89ba3ee.jpg)"
  ],
  [
    "Ekonomi",
    "Matbudgeten – så räcker veckans inköp längre",
    "Börja med att skriva ner tre råvaror i kylen som behöver användas snart. Välj en middag där två av dem passar ihop och låt den tredje bli basen i morgondagens lunch.",
    "Räkna sedan antalet portioner du faktiskt äter hemma. En middag ute eller en jobbresa kan göra stor skillnad när du handlar färskvaror.",
    "background-image:url(./_assets/1498837167922-ddd27525d352.jpg)"
  ]
];
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const dialog = $('dialog'), results = $('.results'), query = $('dialog input');
const ids = stories.map((_, i) => i);
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem('neoaiol') || '[]')); } catch {}
function paint() {
  all('.save').forEach(button => {
    const active = saved.has(+button.dataset.id);
    button.setAttribute('aria-pressed',active);
    button.setAttribute('aria-label',active ? 'Ta bort bokmärke' : 'Spara artikel');
  });
}
paint();
function panel(title, mode) {
  $('dialog h2').textContent = title;
  query.hidden = mode !== 'search';
  $('.drawer').hidden = mode !== 'menu';
  results.replaceChildren();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  (query.hidden ? $('.close') : query).focus();
}
function matches(i, text) {
  return stories[i].slice(0,4).join(' ').toLowerCase().includes(text.trim().toLowerCase());
}
function list(items, empty) {
  results.innerHTML = items.map(i => `<button data-read="${i}"><small>${stories[i][0]}</small>${stories[i][1]}</button>`).join('') || '<p>'+empty+'</p>';
}
function search() {
  list(ids.filter(i => matches(i,query.value)), 'Inga träffar. Prova ett annat sökord.');
}
query.oninput = search;
function read(i) {
  const [category,title,first,last,image] = stories[i];
  panel(category,'article');
  results.innerHTML = `<article class="prose"><div class="photo" style="${image}"></div><h2>${title}</h2><p>${first}</p><p>${last}</p><button class="pill save" data-id="${i}"><img src="./_assets/book.svg" width="18" height="18" alt=""> Bokmärke</button></article>`;
  paint();
}
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (e.target === dialog || e.target.closest('.drawer a')) dialog.close();
  if (!b) return;
  if (b.matches('.close')) dialog.close();
  if (b.matches('.save')) {
    const i = +b.dataset.id;
    if (saved.has(i)) saved.delete(i); else saved.add(i);
    try { localStorage.setItem('neoaiol',JSON.stringify([...saved])); } catch {}
    paint();
  }
  if (b.dataset.read) read(+b.dataset.read);
  switch (b.dataset.open) {
    case 'menu': panel('Meny','menu'); break;
    case 'saved': panel('Sparat','saved'); list(ids.filter(i=>saved.has(i)), 'Tryck på bokmärket i en bild för att spara artikeln här.'); break;
    case 'search': panel('Sök','search'); query.value=''; search(); break;
  }
});
const library = $('.library');
if (library) {
  const field = $('.library input');
  function filter() {
    let hash = '';
    try { hash = decodeURIComponent(location.hash.slice(1)); } catch {}
    const cat = stories.some(s=>s[0]===hash) ? hash : 'Alla';
    all('.filters a').forEach(a=>a.setAttribute('aria-current',a.textContent===cat));
    let count = 0;
    all('.library article').forEach((el,i)=>{
      el.hidden = !(matches(i,field.value) && (cat==='Alla'||cat===stories[i][0]));
      if (!el.hidden) count++;
    });
    $('.library p').textContent = count===1?'1 artikel':count+' artiklar';
  }
  function route() {
    const id = location.hash.match(/^#artikel-(\d+)$/);
    if (id && stories[+id[1]]) read(+id[1]);
    else if (dialog.open) dialog.close();
    filter();
  }
  dialog.onclose = () => {
    if (location.hash.startsWith('#artikel-')) history.replaceState(null,'',location.pathname+location.search);
  };
  window.onhashchange = route;
  field.oninput = filter;
  route();
}
const rail = $('.rail');
if (rail) {
  const prev = rail.previousElementSibling, next = rail.nextElementSibling;
  prev.onclick = () => rail.scrollBy({left:-rail.clientWidth*.8});
  next.onclick = () => rail.scrollBy({left:rail.clientWidth*.8});
  rail.onscroll = () => {
    prev.hidden = rail.scrollLeft < 2;
    next.hidden = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth-2;
  };
  const tabs = all('[role=tab]');
  tabs.forEach((tab,j)=>{
    tab.onclick = () => {
      tabs.forEach(t=>t.setAttribute('aria-selected',t===tab));
      const i = [7,6,8][j];
      $('#pick a').href='explore.html#artikel-'+i;
      $('#pick .photo').style.cssText=stories[i][4];
      $('#pick .title').textContent=stories[i][1];
      $('#pick button').dataset.id=i;
      paint();
    };
    tab.onkeydown = e => {
      if (['ArrowLeft','ArrowRight'].includes(e.key)) {
        const t=tabs[(j+(e.key==='ArrowRight'?1:2))%3];
        t.focus(); t.click();
      }
    };
  });
  const fields = all('.calc input');
  $('.calc').oninput = () => {
    const [people,...costs] = fields.map(f=>Number(f.value));
    $('output').textContent = people && fields.every(f=>f.validity.valid)
      ? Math.round(costs.reduce((x,y)=>x+y,0)/people).toLocaleString('sv-SE')+' kr per person'
      : 'Ange hela tal och minst en person.';
  };
  all('details').forEach(d => d.ontoggle = () => {
    if (d.open) all('details').filter(other=>other!==d).forEach(other=>other.open=false);
  });
}
