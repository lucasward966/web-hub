'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const names = ['First Light','Nightfall','Sun Temple','Jade Hollow','Frost Gate','Ember Peak'];
// Coordinates use column then row. Corners are ordered along a solution.
const layouts = [
  [[ [0,4],[3,4],[3,1],[7,1],[7,3],[10,3] ],[3],[[5,3],[9,1]],[[1,2],[5,0],[8,5]]],
  [[ [0,2],[2,2],[2,5],[6,5],[6,1],[10,1] ],[1,3],[[4,2],[8,4]],[[3,3],[7,2],[9,5]]],
  [[ [0,1],[4,1],[4,4],[8,4],[8,2],[6,2],[6,0] ],[1,2,4],[[2,4],[9,1]],[[5,2],[7,3],[1,3]]],
  [[ [0,4],[2,4],[2,1],[5,1],[5,5],[9,5],[9,2],[7,2] ],[0,2,3,5],[[3,3],[7,4]],[[1,2],[4,4],[8,1]]],
  [[ [0,3],[3,3],[3,0],[8,0],[8,4],[5,4],[5,2],[10,2] ],[1,2,3,4,5],[[1,1],[9,5],[6,1]],[[2,4],[4,2],[7,5]]],
  [[ [0,5],[2,5],[2,1],[9,1],[9,4],[4,4],[4,2],[7,2],[7,5] ],[0,1,2,3,4,6],[[1,3],[6,3],[10,0]],[[3,3],[8,2],[5,5]]]
];
function setup(index){
  const [route,wrong,extra,blocks]=layouts[index];
  const mirrors=route.slice(1,-1).map(([x,y],i)=>{
    const [a,b]=route[i], [c,d]=route[i+2];
    const solution=Math.sign((c-a)*(d-b));
    return {x,y,solution,angle:wrong.includes(i)?-solution:solution};
  });
  extra.forEach(([x,y],i)=>mirrors.push({x,y,angle:i%2?1:-1}));
  return {start:route[0],target:route.at(-1),mirrors,blocks};
}
function trace({start,target,mirrors,blocks}){
  let [x,y]=start, dx=1,dy=0;
  const path=[start], visited=new Set();
  while(!visited.has([x,y,dx,dy].join())){
    visited.add([x,y,dx,dy].join());
    x+=dx; y+=dy;
    if(x<0||x>10||y<0||y>5||blocks.some(([a,b])=>x===a&&y===b)){
      path.push([x-dx*.5,y-dy*.5]);break;
    }
    path.push([x,y]);
    if(x===target[0]&&y===target[1])return {path,won:true};
    const m=mirrors.find(m=>m.x===x&&m.y===y);
    if(m)[dx,dy]=[dy*m.angle,dx*m.angle];
  }
  return {path,won:false};
}
const read=k=>{try{return localStorage.getItem('evrav-'+k)}catch{return null}};
function save(k,v){try{localStorage.setItem('evrav-'+k,v)}catch{}}
let sound=read('audio')==='on', audio;
function tone(freq=620){
  if(!sound||!window.AudioContext)return;
  audio ??= new AudioContext();
  const o=audio.createOscillator(), gain=audio.createGain();
  o.frequency.value=freq;gain.gain.value=.065;
  gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.2);
  o.connect(gain).connect(audio.destination);o.start();o.stop(audio.currentTime+.21);
}
const pressed=(b,v)=>b.setAttribute('aria-pressed',String(v));
pressed($('#sound'),sound);
$('#sound').onclick=()=>{sound=!sound;save('audio',sound?'on':'off');pressed($('#sound'),sound);tone()};
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
document.addEventListener('click',e=>{
  if(!e.target.closest('#menu')){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
});
const dialog=$('dialog');
function panel(content){
  $('#panel').innerHTML=content;
  dialog.showModal();
}
$('#close').onclick=()=>dialog.close();
for(const el of all('.instructions,#help'))el.onclick=()=>{
  panel('<h2>How to play</h2><p>Guide the pink laser into the blue crystal. Tap a silver mirror to turn it 90°. Stone blocks stop the light.</p><p>Use Tab and Enter to turn mirrors with a keyboard. Hint highlights one useful turn. Reset restores the board and clears your moves.</p><button class="pink" id="ready">Got it</button>');
  $('#ready').onclick=()=>dialog.close();
};
$('#search').onclick=()=>{
  panel('<h2>Find a level</h2><input aria-label="Search levels" placeholder="Name or level number"><div id="results"></div>');
  const input=$('input'); input.focus();
  input.oninput=()=>{
    $('#results').innerHTML=names.map((n,i)=>{
      const label='Level 0'+(i+1)+' · '+n;
      return label.toLowerCase().includes(input.value.toLowerCase().trim())?'<a href="play.html?level='+(i+1)+'">'+label+'</a>':'';
    }).join('')||'<p>No matching levels.</p>';
  };input.oninput();
};
const game=$('#game');
let board,index,moves,won;
function draw(){
  const ctx=$('canvas').getContext('2d');
  ctx.clearRect(0,0,1100,600);
  function line(points,color,width,blur=0){
    ctx.beginPath();points.forEach(([x,y])=>ctx.lineTo(x,y));
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.shadowColor=color;ctx.shadowBlur=blur;ctx.stroke();ctx.shadowBlur=0;
  }
  function poly(points,color){
    ctx.beginPath();points.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
  function at([x,y],paint){ctx.save();ctx.translate(x*100+50,y*100+50);paint();ctx.restore()}
  function box(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  for(let x=0;x<=1100;x+=100){
    line([[x,0],[x,600]],'#c1cdff30',2);
    for(let y=0;y<=600;y+=100)box(x-2,y-2,4,4,'#e1eaff88');
  }
  for(let y=0;y<=600;y+=100)line([[0,y],[1100,y]],'#c1cdff30',2);
  board.blocks.forEach(p=>at(p,()=>{
    box(-40,-39,80,81,'#141433');box(-36,-36,72,70,'#474976');box(-36,-36,72,8,'#8485b4');
    box(-28,-26,56,52,'#30315b');box(-19,-18,38,33,'#393963');
  }));
  const result=trace(board);won=result.won;
  const path=result.path.map(([x,y])=>[x*100+50,y*100+50]);
  ctx.lineJoin='round';
  line(path,'#ff006a',16,33);line(path,'#ff1a78',10,16);line(path,'#fff2fd',4);
  at(board.start,()=>{
    box(-39,-30,54,60,'#140c2c');box(-33,-24,42,48,'#ec1268');box(-27,-17,30,34,'#820448');
    box(9,-15,17,30,'#ff4691');box(12,-10,14,20,'white');
    poly([[-21,-10],[-21,10],[-6,0]],'white');
  });
  at(board.target,()=>{
    const shape=[[0,-40],[34,0],[0,40],[-34,0],[0,-40]];
    line(shape,'#05faff',6,28);poly(shape,'#007bdc');
    poly([[-34,0],[0,-40],[0,0]],'#adffff');poly([[0,40],[0,0],[34,0]],'#22edff');
    poly([[0,-21],[16,0],[0,21],[-16,0]],'white');
  });
  board.mirrors.forEach((m,i)=>at([m.x,m.y],()=>{
    ctx.rotate(m.angle*Math.PI/4);
    box(-51,-13,102,29,'#111535');box(-48,-10,96,22,'#7087cb');
    box(-46,-10,92,7,'white');box(-43,-3,86,8,'#b4e8ff');
    for(let x of [-51,40]){box(x,-14,12,29,'#53528c');box(x,-14,12,6,'#dde4ff')}
    const el=$('#mirrors').children[i];
    el.setAttribute('aria-label','Rotate mirror, column '+(m.x+1)+', row '+(m.y+1)+(m.angle===1?', falling':', rising'));
  }));
  $('#moves').textContent=moves+(moves===1?' move':' moves');
  if(won){
    const best=Math.min(Number(read(index))||Infinity,moves);
    save(index,best);records();tone(990);
    $('#hint').hidden=true;$('#advance').hidden=false;
    $('#status').textContent='Crystal lit! Best: '+best;
    panel('<h2>Level complete!</h2><p>'+names[index]+' solved in '+$('#moves').textContent+'. Personal best: '+best+'.</p><button id="next" class="pink">'+(index===5?'Back to level 01':'Next level →')+'</button><br><button id="again">Play again</button>');
    $('#next').onclick=()=>{dialog.close();select((index+1)%6)};
    $('#again').onclick=()=>{dialog.close();select(index)};
  }
}
function records(){
  all('.cards button').forEach((el,i)=>{
    const label=el.querySelector('small');
    label.dataset.base??=label.textContent;
    label.textContent=label.dataset.base+(read(i)?' · Best '+read(i):'');
  });
}
function select(i){
  index=i;board=setup(i);moves=0;won=false;
  $('#hint').hidden=false;$('#advance').hidden=true;
  game.style.setProperty('--world','url("'+new URL('./_assets/world'+i+'.svg',document.baseURI).href+'")');
  $('#level').textContent='Level 0'+(i+1);
  $('#status').textContent='Click a mirror to rotate it';
  all('[data-level]').forEach(el=>pressed(el,+el.dataset.level===i));
  all('aside button').forEach((el,k)=>{
    const n=(i+k+1)%6;el.dataset.level=n;
    el.querySelector('small').textContent='Level 0'+(n+1);
    el.querySelector('strong').textContent=names[n];
    el.querySelector('img').src='./_assets/world'+n+'.svg';pressed(el,false);
  });
  $('#mirrors').replaceChildren(...board.mirrors.map(m=>{
    const b=document.createElement('button');
    b.style.left=m.x*100/11+'%';b.style.top=m.y*100/6+'%';
    b.onclick=()=>{
      if(won)return;
      $('.clue')?.classList.remove('clue');
      m.angle*=-1;moves++;$('#status').textContent='Guide the beam to the crystal';
      draw();if(!won)tone();
    };return b;
  }));
  draw();
}
if(game){
  const n=Number(new URLSearchParams(location.search).get('level'));
  select(Number.isInteger(n)&&n>=1&&n<=6?n-1:0);records();
  all('[data-level]').forEach(el=>el.onclick=()=>{
    select(+el.dataset.level);
    if(game.getBoundingClientRect().top<65||game.getBoundingClientRect().bottom>innerHeight)game.scrollIntoView();
  });
  $('#advance').onclick=()=>select((index+1)%6);
  $('#reset').onclick=()=>select(index);
  $('#hint').onclick=()=>{
    if(won)return;
    const i=board.mirrors.findIndex(m=>m.solution&&m.solution!==m.angle);
    if(i>=0){
      $('#mirrors').children[i].classList.add('clue');
      $('#status').textContent='Turn the highlighted mirror';
    }
  };
  all('.filters button').forEach((el,i)=>{
    pressed(el,i===0);
    el.onclick=()=>{
      all('.filters button').forEach(b=>pressed(b,b===el));
      if(i&&Math.floor(index/2)!==i-1)select((i-1)*2);
      all('.cards button').forEach((b,k)=>b.hidden=i!==0&&Math.floor(k/2)!==i-1);
    };
  });
  $('#expand').onclick=async()=>{
    if(document.fullscreenElement){await document.exitFullscreen();return}
    if(game.classList.contains('expanded')){game.classList.remove('expanded');return}
    try{await game.requestFullscreen()}catch{game.classList.add('expanded')}
  };
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open)game.classList.remove('expanded')});
}
