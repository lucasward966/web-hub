const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const catalog = [
 ['Rock de Garagem','Rock',4,'Guitarras cruas, bateria acelerada e a energia dos primeiros shows em porões lotados.','The Strokes — Reptilia','The White Stripes — Fell in Love with a Girl','The Hives — Hate to Say I Told You So','The Sonics — Have Love Will Travel'],
 ['Cidade Elétrica','Eletrônica',1,'Baixos pulsantes e sintetizadores para ver a cidade acender pela janela do ônibus.','Kavinsky — Nightcall','M83 — Midnight City','Justice — D.A.N.C.E.','Daft Punk — Voyager'],
 ['Manhã Solar','Brasil',2,'Uma batida leve para abrir as janelas, passar o café e deixar o dia ganhar velocidade.','Gilberto Gil — Aquele Abraço','Jorge Ben Jor — Chove Chuva','Gal Costa — Baby','Tim Maia — Azul da Cor do Mar'],
 ['Estrada aberta','Rock',0,'Um riff depois do outro, para quando os prédios começam a dar lugar ao horizonte.','Steppenwolf — Born to Be Wild','Fleetwood Mac — The Chain','Tom Petty — Free Fallin’','America — Ventura Highway'],
 ['Depois das onze','Eletrônica',3,'As luzes baixam aos poucos em quatro gravações de batidas lentas e vozes próximas.','Massive Attack — Teardrop','Portishead — Roads','Air — All I Need','Zero 7 — Destiny'],
 ['Violão na varanda','Brasil',5,'Da delicadeza de João ao balanço de Baden, um passeio pelas cordas brasileiras.','João Gilberto — Desafinado','Nara Leão — O Barquinho','Baden Powell — Samba Triste','Toquinho — Aquarela'],
 ['Foco contínuo','Eletrônica',4,'Texturas instrumentais que se repetem e mudam de cor enquanto você trabalha.','Tycho — Awake','Bonobo — Cirrus','Four Tet — Two Thousand and Seventeen','Boards of Canada — Dayvan Cowboy'],
 ['Amplificador ligado','Rock',3,'O peso do baixo abre caminho para uma sequência de refrões dos anos noventa.','Pixies — Here Comes Your Man','Nirvana — In Bloom','Blur — Song 2','Weezer — Buddy Holly'],
 ['Samba de domingo','Brasil',0,'Palmas, cavaquinho e uma roda que continua depois que a mesa já foi recolhida.','Cartola — Alvorada','Clara Nunes — O Mar Serenou','Beth Carvalho — Vou Festejar','Paulinho da Viola — Foi um Rio Que Passou em Minha Vida'],
 ['Clube da esquina','Brasil',2,'Vozes de Minas e harmonias que pedem uma segunda volta no disco.','Milton Nascimento — Cais','Lô Borges — O Trem Azul','Beto Guedes — Sol de Primavera','A Cor do Som — Beleza Pura']
].map(([title,genre,art,text,...tracks],id)=>({title,genre,art,text,tracks,id}))
const cover = item => '<img alt="" src="./_assets/cover'+item.art+'.svg">'
const card = item => '<button class="card" data-id="'+item.id+'">'+cover(item)+'<strong>'+item.title+'</strong><small>'+item.genre+' · 4 faixas</small><span>'+item.text+'</span></button>'
const key = 'beneovoice-salvas'
let saved = new Set()
try { saved = new Set(JSON.parse(localStorage.getItem(key) || '[]')) } catch {}
const menu = $('#menu')
menu.onclick = () => menu.setAttribute('aria-expanded',$('#rail').classList.toggle('show'))
function hideNav(){
 $('#rail').classList.remove('show')
 menu.setAttribute('aria-expanded','false')
}
function activeLink(){
 const hash = location.hash
 all('#rail a').forEach(a=>{
  const active = a.pathname===location.pathname && a.hash===hash
  if(active) a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 })
}
activeLink()
window.addEventListener('hashchange',activeLink)
const library = $('#library')
function renderLibrary(){
 if(!library) return
 const filters = all('[data-filter]')
 const choice = filters.find(b=>encodeURI(b.dataset.filter)===location.hash.slice(1)) || filters[0]
 filters.forEach(b=>b.setAttribute('aria-pressed',b===choice))
 const f = choice.dataset.filter
 library.innerHTML = catalog.filter(x=>f==='all'||x.genre===f||(f==='salvas'&&saved.has(x.id))).map(card).join('') || '<p>Você ainda não salvou uma seleção. Abra uma capa em Todas e escolha Salvar.</p>'
}
all('[data-filter]').forEach(b=>b.onclick=()=>{location.hash=b.dataset.filter})
window.addEventListener('hashchange',renderLibrary)
renderLibrary()
const search = $('.search input')
const results = $('#results')
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
function findItems(){
 const query = normalize(search.value.trim())
 results.hidden = !query
 results.innerHTML = catalog.filter(x=>normalize([x.title,x.genre,...x.tracks].join(' ')).includes(query))
 .map(x=>'<button data-id="'+x.id+'">'+cover(x)+x.title+'</button>').join('') || '<p>Nenhuma seleção encontrada.</p>'
}
search.oninput = search.onfocus = findItems
search.onkeydown = e=>{if(e.key==='Enter'&&!results.hidden) results.querySelector('button')?.click()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){results.hidden=true;hideNav()}
})
document.addEventListener('focusin',e=>{if(!e.target.closest('.search')) results.hidden=true})
const modal = $('dialog')
$('.close').onclick = ()=>modal.close()
function showItem(id){
 const x = catalog[id]
 results.hidden=true
 $('#detail').innerHTML = cover(x)+'<h2 id="detailTitle">'+x.title+'</h2><p>'+x.text+'</p><ol>'+x.tracks.map(t=>'<li>'+t+'</li>').join('')+'</ol><button class="cta" id="save"></button><small role="status"></small>'
 const save = $('#save')
 const update = ()=>save.textContent=saved.has(id)?'Remover das salvas':'Salvar'
 update()
 save.onclick=()=>{
  if(saved.has(id)) saved.delete(id)
  else saved.add(id)
  try {localStorage.setItem(key,JSON.stringify([...saved]))}
  catch {$('#detail small').textContent='Alteração válida apenas nesta página.'}
  update()
  renderLibrary()
 }
 modal.showModal()
}
document.addEventListener('click',e=>{
 if(!e.target.closest('#menu')) hideNav()
 if(!e.target.closest('.search')) results.hidden=true
 const target=e.target.closest('[data-id]')
 if(target) showItem(Number(target.dataset.id))
})
if($('.hero')){
 $('#popular').innerHTML=[3,1,2,4].map(i=>card(catalog[i])).join('')
 let slide=0
 const dots=all('.dots button')
 function change(n){
  slide=(n+3)%3
  const x=catalog[slide]
  $('.copy h1').innerHTML=x.title.replace(/ (\S+)$/,'<br><em>$1</em>')
  $('.copy p').textContent=x.text
  $('.record').style.transform='rotate('+[ -14,20,-32 ][slide]+'deg)'
  $('.art').style.filter='hue-rotate('+[0,225,38][slide]+'deg)'
  dots.forEach((b,i)=>b.setAttribute('aria-pressed',i===slide))
 }
 $('.left').onclick=()=>change(slide-1)
 $('.right').onclick=()=>change(slide+1)
 dots.forEach((b,i)=>b.onclick=()=>change(i))
 $('#open').onclick=()=>showItem(slide)
 const tabs=all('[role=tab]')
 function switchTab(index){
  tabs.forEach((b,i)=>{
   b.tabIndex=i===index?0:-1
   b.setAttribute('aria-selected',i===index)
  })
  const x=catalog[[2,6,4][index]]
  const bars=Array.from({length:64},(_,i)=>{
   const h=10+Math.abs(Math.sin(i*.27+index)*Math.cos(i*1.75+index))*[112,65,88][index]
   return '<rect x="'+(i*6)+'" y="'+(70-h/2)+'" width="3" height="'+h+'" rx="1.5"/>'
  }).join('')
  $('#moment').setAttribute('aria-labelledby',tabs[index].id)
  $('#moment').innerHTML='<div><h3>'+x.title+'</h3><p>'+x.text+'</p><button class="cta" data-id="'+x.id+'">Ver seleção</button></div><svg aria-hidden="true" viewBox="0 0 384 140">'+bars+'</svg>'
 }
 tabs.forEach((b,i)=>{
  b.onclick=()=>switchTab(i)
  b.onkeydown=e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){
    const n=(i+(e.key==='ArrowRight'?1:2))%3
    switchTab(n)
    tabs[n].focus()
   }
  }
 })
 switchTab(0)
 const duration=$('[type=range]')
 function estimate(){
  const m=+duration.value, avg=+$('select').value, n=Math.floor(m/avg)
  $('#mins').value=m+' min'
  $('#count').value=n+' faixa'+(n===1?'':'s')+' · '+(m%avg)+' min livres'
 }
 duration.oninput=$('select').onchange=estimate
 estimate()
}
