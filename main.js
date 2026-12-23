const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const models=[
['Bantli to‘plam',1,[2,1],'Qizil, pushti va binafsha ranglarda. Polyester mato, 3 va 5 yosh uchun.'],
['Yashil to‘plam',2,[9,0,5],'Naqshli kofta va yashil shim. 4 va 6 yosh uchun polyester matoli variantlar.'],
['Pushti to‘plam',1,[7,8],'Rasmli kofta va bir xil rangdagi manjetli shim.'],
['O‘rgimchak odam',2,[3],'To‘r naqshli kofta va yashil sport shimi.'],
['Qizil gullar',1,[6],'Qizil gul naqshli kofta va qizil shim.'],
['Seven Six',2,[10],'Ko‘k rangli sport to‘plami. Kofta va shimda 76 raqami.'],
['Binafsha gullar',1,[4],'Gul naqshli kofta va binafsha shim. Polyester mato, 3 va 5 yosh uchun.']
]
const src=n=>'foto/'+n+(n>0&&n<5?'.jpg':'.webp')
const modal=$('dialog'),menu=$('#nav')
$('.numbers').innerHTML=$('#phones').innerHTML
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&e.clientX){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
function show(i){
 const m=models[i]
 modal.classList.toggle('only',!m)
 $('#name').textContent=m?m[0]:'Buyurtma berish'
 $('#desc').textContent=m?m[3]+' Buyurtma uchun qo‘ng‘iroq qiling.':'Model, o‘lcham va miqdorni kelishish uchun quyidagi raqamlardan biriga qo‘ng‘iroq qiling.'
 if(m){
 const photos=m[2]
 $('#thumbs').innerHTML=photos.length===1?'':photos.map((n,j)=>'<button aria-label="'+(j+1)+'-surat"><img src="'+src(n)+'" alt=""></button>').join('')
 let active=0
 const pick=j=>{active=(j+photos.length)%photos.length;$('#big').src=src(photos[active]);$('#big').alt=m[0]+' · '+(active+1)+'-surat';all('#thumbs button').forEach((b,k)=>b.setAttribute('aria-pressed',k===active))}
 all('#thumbs button').forEach((b,j)=>b.onclick=()=>pick(j))
 pick(0);swipe($('#big'),d=>pick(active+d))
 modal.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')pick(active+(e.key==='ArrowLeft'?-1:1))}
 }else modal.onkeydown=null
 modal.showModal();modal.scrollTop=0
}
all('.call').forEach(b=>b.onclick=()=>show())
function render(group){
 all('.tabs button').forEach((b,k)=>b.setAttribute('aria-pressed',group===k))
 $('#grid').innerHTML=models.map(([name,g,photos],i)=>group&&g!==group?'':`<button class="card" data-i="${i}" aria-label="${name} — batafsil"><div class="pic"><img loading="lazy" src="${src(photos[0])}" alt="${name}"><i><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></i></div><h3>${name}</h3><small>${g===1?'Qizlar':'O‘g‘il bolalar'} uchun</small></button>`).join('')
 all('.card').forEach(b=>b.onclick=()=>show(+b.dataset.i))
}
render(0);all('.tabs button').forEach((b,i)=>b.onclick=()=>render(i))
function swipe(el,fn){let x,y;el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};el.ontouchend=e=>{let t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-y))fn(dx<0?1:-1)}}
let current=0
const pairs=[[4,1],[0,3],[2,1]]
$('.dots').innerHTML=pairs.map(([a,b])=>'<button aria-label="'+models[a][0]+' va '+models[b][0]+'"></button>').join('')
function slide(k){
 current=(k+pairs.length)%pairs.length
 all('.frame').forEach((b,j)=>{
 const i=pairs[current][j],m=models[i],img=b.querySelector('img')
 b.onclick=()=>show(i);b.setAttribute('aria-label',m[0]);img.alt=m[0]
 const photo=current===2&&j===1?0:m[2][0]
 if(img.getAttribute('src')!==src(photo)){img.src=src(photo);img.classList.remove('enter');void img.offsetWidth;img.classList.add('enter')}
 })
 all('.dots button').forEach((b,i)=>b.setAttribute('aria-pressed',i===current))
}
slide(0);all('.dots button').forEach((b,i)=>b.onclick=()=>slide(i));swipe($('.art'),d=>slide(current+d))
function nav(on){menu.classList.toggle('open',on);$('#toggle').setAttribute('aria-expanded',on)}
$('#toggle').onclick=()=>nav(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))nav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)})
