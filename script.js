const NOMBRE="Thali";
document.getElementById('nombre').textContent="Para mi "+NOMBRE+" hermosa";
const estilos=[
 "background:#c0502a;color:#e8c3d0;font-family:'Bevan',serif",
 "background:#e3c64b;color:#6b1536;font-family:'Playfair Display',serif;font-style:italic;font-weight:900",
 "background:#a53b63;color:#17060c;font-family:'Abril Fatface',serif",
 "background:#d29a2a;color:#a0105a;font-family:'Bevan',serif",
 "background:#6aa0a8;color:#e8d15a;font-family:'Abril Fatface',serif",
 "background:#171212;color:#d8cfc4;font-family:'Playfair Display',serif;font-weight:900",
 "background:#e6d4cf;color:#8a3a5c;font-family:'Playfair Display',serif;font-weight:900",
 "background:#b87b3d;color:#222;font-family:'Bevan',serif"];
let n=0;const tit=document.getElementById('titulo');
"Te amo|mi|corazón".split('|').forEach(p=>{const w=document.createElement('div');w.className='w';
 [...p].forEach(c=>{const s=document.createElement('span');s.className='l';s.textContent=c;
  s.style.cssText=estilos[n%estilos.length]+";transform:rotate("+((n*37%9)-4)+"deg) translateY("+((n*13%7)-3)+"px)";
  if(n%3==0)s.style.textTransform='uppercase';n++;w.appendChild(s)});tit.appendChild(w)});
const U=[
["pochacco","Pochacco y su amorcito","Tú serías la que me da el besito en la mejilla y yo, rojito de felicidad."],
["pucca","Pucca y su chico","Te perseguiría por todo el mundo, pero solo para darte besos."],
["snoopy","Snoopy y su novia","Un besito de nariz y se arregla cualquier mal día."],
["roblox","Roblox","De la mano por cualquier mapa, sin soltarnos nunca."],
["domo","Domo y Domo","Uno rosa, uno café, bien agarraditos de la mano."],
["fruta","Fresa y arándano","Dulces cada uno, pero mucho más dulces juntos."],
["pompom","Pompompurin y su amiga","Abrazaditos, con lazo y todo, viendo pasar la tarde."],
["monos","Monitos enamorados","Siempre cerquita, haciendo travesuras de a dos."],
["aliens","Alienígenas","Aunque viniéramos de planetas distintos, nos habríamos encontrado."],
["monitos","Monitos de verdad","Lengüetazos, cariñitos y cero vergüenza."],
["gatos","Gatitos","Frente con frente, ronroneando de lo felices que somos."],
["perritos","Cachorritos","Tú me cuidas y yo te cuido, así de simple."]];
const g=document.getElementById('grid');
const IM={"pochacco": "imagenes/img6.webp", "pucca": "imagenes/img7.webp", "snoopy": "imagenes/img8.webp", "roblox": "imagenes/img9.webp", "domo": "imagenes/img10.webp", "fruta": "imagenes/img11.webp", "pompom": "imagenes/img12.webp", "monos": "imagenes/img13.webp", "aliens": "imagenes/img14.webp", "monitos": "imagenes/img15.webp", "gatos": "imagenes/img16.webp", "perritos": "imagenes/img1.webp", "cachorro": "imagenes/img3.webp", "labios": "imagenes/img5.webp", "minecraft": "imagenes/img4.jpg", "snoopyatardecer": "imagenes/img2.jpg"};
U.forEach(([k,t,d])=>{const b=document.createElement('button');b.className='card';b.type='button';
 b.innerHTML='<div class="pic"><img src="'+IM[k]+'" alt="'+t+'"></div><h3>'+t+'</h3><p>'+d+'</p>';
 b.onclick=()=>{b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');pop(b)};g.appendChild(b)});
document.querySelectorAll('img[src^="{{"]').forEach(i=>{const k=i.getAttribute('src').slice(2,-2);if(IM[k])i.src=IM[k]});
function pop(el,k=6){const r=el.getBoundingClientRect();for(let i=0;i<k;i++){const h=document.createElement('div');h.className='fl';
 h.textContent=['♥','💗','💕','🌹'][i%4];h.style.left=(r.left+Math.random()*r.width)+'px';h.style.top=(r.top+r.height/2)+'px';
 h.style.setProperty('--r',(Math.random()*60-30)+'deg');document.body.appendChild(h);setTimeout(()=>h.remove(),1700)}}
const F=[[1,"Un poquito."],[5,"Ya son varios besitos."],[10,"Más que a mi comida favorita."],[20,"Más que a todos los atardeceres."],[35,"Hasta la luna, ida y vuelta."],[50,"Más que a todos los cachorritos del mundo."],[75,"Mi corazón ya no cabe en la pantalla."],[100,"Te quiero hasta el infinito. Y un poquito más."]];
let c=0;const cont=document.getElementById('cont'),fr=document.getElementById('frase'),btn=document.getElementById('btn');
btn.onclick=()=>{c++;cont.textContent=c;const f=F.filter(x=>c>=x[0]).pop();if(f)fr.textContent=f[1];pop(btn,c%10==0?14:4)};
const root=document.documentElement;
document.getElementById('tema').onclick=()=>{const d=matchMedia('(prefers-color-scheme:dark)').matches;
 const cur=root.dataset.theme||(d?'dark':'light');root.dataset.theme=cur==='dark'?'light':'dark'};

const vis=document.getElementById('visor');
document.querySelectorAll('.ph').forEach(b=>b.onclick=()=>{document.getElementById('vimg').src=b.dataset.src;document.getElementById('vimg').alt=b.dataset.cap;document.getElementById('vcap').textContent=b.dataset.cap;vis.showModal()});
document.getElementById('cerrar').onclick=()=>vis.close();
vis.addEventListener('click',e=>{if(e.target===vis)vis.close()});
