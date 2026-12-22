const $=id=>document.getElementById(id),dlg=$('dlg'),key='vszh.50a'
const titles=['Моральное состояние','Деньги','Силы','Отношения'],short=['Настрой','Деньги','Силы','Близкие']
const icons=['M12 1A11 11 0 1 1 11.99 1M6 8v3h3V8zm9 0v3h3V8zM5 14Q12 25 19 14h-3q-4 5-8 0z','M2 4h20v16H2zm3 4v8h14V8zm7 0a4 4 0 1 0 .01 0','M14 1L3 14h7l-1 9 12-13h-8z','M12 22L2 12Q-2 4 5 2Q9 1 12 6Q16 0 20 3Q25 6 22 12Z']
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+icons[k]+'"/></svg>'
function replace(i,face,q,a,b,x,y){events[i]={face,name:face===18?'Илья Мэддисон':'Алекс Гуфовский',story:q,options:[a,b],effects:[x,y]}}
replace(70,18,'На экране Мэддисон разбирает старую игру. Ты тоже нашёл диск «500 игр». Там одна игра и пятьсот сохранений чужого школьника.','Пройти его самый трудный уровень','Обменять диск на барахолке',[7,0,-8,3],[-3,8,-3,-2])
replace(77,18,'После старого обзора Мэддисона соседи собирают турнир по локалке. Кабель уже протянут через дырку в стене. Ты пятый.','Тащить системник на кухню','Уступить слот и выспаться',[5,-3,-9,7],[-2,0,9,-5])
replace(97,18,'На старом жёстком диске нашлась папка «Мэддисон». Все файлы называются «Смешное», один весит восемь гигабайт. Друзья уже выдвинулись.','Устроить вечер старых обзоров','Продать диск вместе с компьютером',[7,-6,-4,6],[-5,11,-2,-4])
replace(85,19,'После озвучки Гуфовского приятель придумал тебе роль. В любительском переводе фильма ты будешь голосом навигатора, который вырос у гаражей.','Записать все повороты за ночь','Попросить гонорар за километр',[8,0,-10,5],[-3,9,-3,-4])
replace(90,19,'Слушаешь Гуфовского. Звук из наушников совпал с движениями губ главы управы на телевизоре в МФЦ. В очереди просят включить погромче.','Устроить народный дубляж','Сберечь заряд и подремать',[7,0,-5,3],[-4,1,8,-4])
replace(93,19,'Оставил на паузе перевод презентации от Гуфовского. Сосед показывает новый перфоратор. Идея для следующей озвучки пришла сама.','Снять пародию на презентацию','Отправиться с ним на халтуру',[6,-2,-6,6],[-5,10,-8,1])
events[11].story='«Свет в окне!» На экране Симонов. В столовой над вами люстра на сорок лампочек. Горит одна. «Да-да, не удивляйтесь». Снимете обзор?'
events[11].options=['Взять два обеда для съёмки','Снять только люстру и уйти']
const guests=[9,10,11,12,13,18,19]
function shuffle(a){for(let n=a.length-1;n;n--){let r=Math.floor(Math.random()*(n+1));[a[r],a[n]]=[a[n],a[r]]}return a}
function fresh(){
let ids=events.map((_,i)=>i),special=shuffle(guests.slice()).map(face=>shuffle(ids.filter(i=>events[i].face===face))[0])
let recent=shuffle(ids.slice(100,105)).slice(0,4)
let pool=shuffle(ids.filter(i=>(i<100||i>=105)&&!guests.includes(events[i].face))).slice(0,39).concat(recent,special)
shuffle(pool)
let order=[]
while(pool.length){
let j=pool.findIndex(id=>{let f=events[id].face;return f!==events[order.at(-1)]?.face&&(!guests.includes(f)||!order.slice(-3).some(i=>guests.includes(events[i].face)))})
if(j<0){pool=shuffle(pool.concat(order));order=[];continue}
order.push(pool.splice(j,1)[0])
}
return {order,letter:Math.random()<.5?'Е':'Ш',vals:[57,68,68,55],log:[]}
}
let game,local=true
try{game=JSON.parse(localStorage.getItem(key))}catch{local=false}
if(!game?.order||game.order.length!==50)game=fresh()
function save(){try{localStorage.setItem(key,JSON.stringify(game))}catch{local=false}}
function effect(d){return d.map((x,i)=>Math.min(100,Math.max(0,game.vals[i]+x))-game.vals[i])}
const fmt=x=>(x>0?'+':'')+x
function marks(d){return '<div class="changes">'+d.map((x,i)=>'<span title="'+titles[i]+'" aria-label="'+titles[i]+' '+fmt(x)+'" class="'+(x>0?'up':x<0?'down':'dim')+'">'+icon(i)+' '+fmt(x)+'</span>').join('')+'</div>'}
function story(ev){return ev.story.replace('{Б}',game.letter||'Ш')}
function bg(face){if(face>=20)return 'background-image:url(winter.png);background-position:'+([.6,50,99.4][(face-20)%3])+'% '+[.6,50,99.4][Math.floor((face-20)/3)]+'%;'+(face===21&&game.letter==='Е'?'transform:rotate(90deg)':'')
let n=face>=18?2:3,i=face>=18?face-18:face%9;return 'background-image:url('+(face>=18?'evening.png':face>=9?'people.png':'yard.png')+');background-size:'+(101*n)+'% '+(101*n)+'%;background-position:'+(i%n/(n-1)*99+.5)+'% '+(Math.floor(i/n)/(n-1)*99+.5)+'%'}
const done=()=>game.vals.includes(0)||game.log.length>=50
let drag=null
let lock=false,armed=null,held=null
const sign=x=>x>0?'+'+x:String(x)
function hud(actual=null){
let ds=actual
$('hud').innerHTML=game.vals.map((v,i)=>{
let a=ds?.[i]||0,end=v,start=v-a
return '<div class="meter '+(actual&&a?'flash':'')+'" title="'+titles[i]+'"><span>'+icon(i)+short[i]+'</span><div class="values"><b class="'+(end<=15?'down':'')+'">'+v+'</b><em class="'+(a>0?'up':a<0?'down':'dim')+'">'+(a?sign(a):'')+'</em></div><div class="bar"><i style="width:'+v+'%;background:'+['#e8b366','#94c69b','#78bef0','#db9288'][i]+'"></i><u style="left:'+Math.min(start,end)+'%;width:'+Math.abs(a)+'%;background:'+(a<0?'#fe6550':'#a6ff99')+'"></u></div></div>'
}).join('')
}
function tilt(dx,ready=false){
let c=$('swipe');if(!c||done()||lock)return
let x=Math.max(-1,Math.min(1,dx/Math.max(64,c.clientWidth*.32))),side=Math.abs(dx)<9?null:+(dx>0)
c.style.setProperty('--dx',x*23+'%')
c.style.setProperty('--ang',x*15+'deg')
c.style.setProperty('--yaw',x*-12+'deg')
let hint=$('preview'),stage=$('stage')
stage.dataset.side=side===null?'':String(side)
stage.classList.toggle('ready',ready)
if(side!==armed){
armed=side;if(side!==null)hud()
hint.textContent=side===null?'':events[game.order[game.log.length]].options[side]
}

}
function clearTilt(){drag=null;held=null;if($('swipe')&&!lock){$('swipe').classList.remove('grip');tilt(0)}}
function aim(s){
if(lock||drag||done()||dlg.open)return
if(armed===s)return commit(s)
tilt(s?82:-82)

}
function commit(s){
if(lock||done()||dlg.open)return
drag=null;held=null;tilt(s?120:-120,true)
lock=true
let c=$('swipe');c.classList.remove('grip');c.classList.add(s?'goRight':'goLeft')
$('stage').classList.add('away')

let n=game.log.length,id=game.order[n],d=effect(events[id].effects[s])
game.vals=game.vals.map((x,k)=>x+d[k]);game.log.push({id,s,d});save()
setTimeout(()=>{lock=false;render(d);window.scrollTo(0,0)},matchMedia('(prefers-reduced-motion: reduce)').matches?50:245)
}
function render(delta=null){
$('home').hidden=true;$('play').hidden=false
drag=null;armed=null;held=null;save()
const n=game.log.length
hud(delta)
if(done())return result()
let id=game.order[n],ev=events[id],guest=guests.includes(ev.face)

let face='<div class="face" role="img" aria-label="'+ev.name+'" style="'+bg(ev.face)+'"></div>'
$('scene').innerHTML='<div class="brief"><p class="story">'+story(ev)+'</p></div><div id="stage" data-side="" class="'+(guest?'guest':'')+'"><button class="dir left" aria-label="Наклонить влево" onclick="aim(0)">❮</button>'+(guest?face:'')+'<div id="swipe" class="frame"><div class="paper">'+(guest?'':face)+'<div class="caption"><small>'+(n+1)+'/50</small><b>'+ev.name+'</b></div></div></div><button class="dir right" aria-label="Наклонить вправо" onclick="aim(1)">❯</button><div id="preview" aria-live="polite"></div></div>'

let el=$('swipe'),threshold=()=>Math.min(60,el.clientWidth*.22)
el.onpointerdown=e=>{if(lock||e.button!==0||drag||held)return;el.setPointerCapture(e.pointerId);drag={x:e.clientX,id:e.pointerId};el.classList.add('grip');tilt(0)}
el.onpointermove=e=>{if(drag?.id===e.pointerId){let dx=e.clientX-drag.x;tilt(dx,Math.abs(dx)>=threshold())}}
el.onpointerup=e=>{if(drag?.id!==e.pointerId)return;let dx=e.clientX-drag.x;if(Math.abs(dx)>=threshold())commit(+(dx>0));else clearTilt()}
el.onlostpointercapture=el.onpointercancel=()=>{if(drag)clearTilt()}
}
const endings=[
['Сел на кухне и завис','В третий раз греешь один и тот же чайник. Даже мем от приятеля не хочется открывать. Берёшь паузу, ставишь телефон на беззвучный и оставляешь весь район до завтра.'],
['До зарплаты не дотянул','На карте ноль. В кармане жетон от тележки и две пуговицы. Вечером идёшь к знакомым ужинать и договариваться о деньгах до пятницы.'],
['Остановка «Конечная»','Ты присел в маршрутке на пять минут и проснулся в депо. Дальше только плед, отключённый будильник и длинный выходной.'],
['В чате тишина','Знакомые привыкли, что у тебя на всё один ответ — «Потом». Вечером ты впервые сам зовёшь их на кухню. Сообщение прочитано всеми. Приходить никто не собирается.']]
function outcome(){
let k=game.vals.indexOf(0)
if(k>=0)return endings[k]
let w=game.vals.indexOf(Math.max(...game.vals))
return [['Канал добра и позитива','Пришло зачисление. Ты взял два пакета макарон и большую бутылку кетчупа. У подъезда тебя теперь встречают словами «А соус есть?»'],['Финансовый гений района','Зарплата пришла, а от прошлой ещё что-то осталось. Соседи просят вести кружок экономики. Вход со своим чаем.'],['Проснулся до будильника','Ты выспался, успел на первую маршрутку и увидел уведомление о зарплате. Кажется, впервые за месяц у тебя свободный вечер.'],['Свой человек','На кухне все свои. Кто-то принёс пирог, кто-то починил кран. Зарплата пришла в 21:04. Ты заметил это только утром.']][w]
}
function result(){
let n=game.log.length,l=game.log.at(-1),[t,p]=outcome(),bad=game.vals.includes(0)
let why=game.vals.map((x,k)=>x?'':'<h3 class="down">'+titles[k]+' · 0</h3>'+game.log.map((r,i)=>({...r,i})).filter(r=>r.d[k]<0).slice(-3).reverse().map(r=>'<div class="line">№'+(r.i+1)+' · '+events[r.id].options[r.s]+'<b class="down">'+r.d[k]+'</b></div>').join('')).join('')
$('scene').innerHTML='<section class="panel end"><div class="label">'+(bad?'Проигрыш':'Победа')+' · '+n+' из 50</div><h2>'+t+'</h2><p class="story">'+p+'</p><div>Последний выбор — «'+events[l.id].options[l.s]+'».'+marks(l.d)+'</div>'+why+'<div class="row"><button onclick="report()">Скачать итог</button><button class="mainbtn" onclick="again()">Ещё раз</button></div></section>'

}
function show(title,body){if(lock)return;clearTilt();dlg.innerHTML='<div class="row"><h2>'+title+'</h2><button onclick="dlg.close()" aria-label="Закрыть">×</button></div>'+body;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function help(){show('Как играть','<p>Ты обычный парень из ЦХЗ, вымышленного района Челябинска. В партии 50 случайных событий из 120. До зарплаты нужно сохранить хотя бы по одной единице каждого показателя.</p>'+titles.map((l,i)=>'<div class="line">'+icon(i)+' '+l+'<small>'+game.vals[i]+' / 100</small></div>').join('')+'<p>Зелёные цифры показывают прибавку, красные — потерю. Если шкала уже заполнена, прибавить больше нельзя.</p><p>Потяни карту, чтобы прочитать ответ. Изменения появятся только после выбора. Отпусти, когда рамка станет зелёной, или верни карту в центр для отмены. Боковая кнопка наклоняет карту, второе нажатие подтверждает выбор. На клавиатуре удерживай стрелку для просмотра, отпусти для выбора. Esc отменяет наклон. Прогресс остаётся в этом браузере.</p><p>Это вымышленная дворовая комедия. Сценки с известными людьми придуманы для игры.</p><button onclick="again()">Новая партия</button>')}
function journal(){show('Журнал','<p>Пройдено '+game.log.length+' из 50</p><button onclick="report()">Сохранить TXT</button>'+game.log.map((r,i)=>'<div class="log"><small>№'+(i+1)+' · '+events[r.id].name+'</small><p>'+story(events[r.id])+'</p><b>'+events[r.id].options[r.s]+'</b>'+marks(r.d)+'</div>').reverse().join(''))}
function again(){show('Новая партия','<p>Текущий журнал заменится. Сохранить его можно перед началом новой партии.</p><div class="row"><button onclick="report()">Скачать</button><button class="mainbtn" onclick="dlg.close();game=fresh();render();window.scrollTo(0,0)">Начать заново</button></div>')}
function report(){let a=document.createElement('a');a.download='ВСЖ — '+game.log.length+'.txt';a.href=URL.createObjectURL(new Blob(['\ufeffВ какой стране живешь?\n',done()?outcome().join('\n'):'Партия продолжается','\n',titles.map((t,k)=>t+' '+game.vals[k]).join(' · '),'\n',game.log.map((r,i)=>(i+1)+'. '+story(events[r.id])+'\n'+events[r.id].options[r.s]+' • '+r.d.map(fmt).join(' / ')).join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
document.addEventListener('keydown',e=>{
if(!$("home").hidden||e.repeat||dlg.open||lock||drag||done())return
if(e.key==='Escape'){clearTilt();return}
if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();held=e.key;tilt(e.key==='ArrowRight'?110:-110,true)}
})
document.addEventListener('keyup',e=>{if(held&&e.key===held)commit(+(held==='ArrowRight'))})
window.addEventListener('blur',clearTilt)
function home(){
dlg.close();$('play').hidden=true;$('home').hidden=false
$('start').textContent=game.log.length?(done()?'Итог':'Продолжить'):'Играть'
$('new').hidden=!game.log.length
}
function settings(){
show('Меню','<div class="menu"><button onclick="journal()">Журнал</button><button onclick="help()">Правила</button><button onclick="home()">На главную</button><button onclick="again()">Новая игра</button></div>')
}
function winter(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
let c=$('snow'),ctx=c.getContext('2d'),last=0
let flakes=Array.from({length:155},()=>[Math.random(),Math.random(),Math.random()**2*5+1])
function tick(t){
requestAnimationFrame(tick)
if(t-last<40)return
let dt=Math.min(80,t-last)/1000;last=t
if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight}
ctx.clearRect(0,0,c.width,c.height)
for(let p of flakes){
let r=p[2];p[0]=(p[0]+dt*r*(7+5*Math.sin(t/1700+r))/c.width)%1;p[1]=(p[1]+dt*(24+r*16)/c.height)%1
let x=Math.floor(p[0]*c.width),y=Math.floor(p[1]*c.height)
ctx.fillStyle='rgba(223,241,255,'+(.18+r*.08)+')'
ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x+r*.6,y-r);ctx.lineTo(x+r*Math.cos(t/480+r),y+r*.72);ctx.fill()
}
}
requestAnimationFrame(tick)
}
home()
winter()




