const $=s=>document.querySelector(s);
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#nav').onclick=()=>$('#nav').classList.remove('open');
if($('#plans')){
 $('#plans').innerHTML=PLANS.map((p,i)=>`<article style="--c:${p.color}"><span>0${i+1}</span><h3>${p.name}</h3><strong>${p.price}</strong><small>per month</small><p>${p.text}</p>${p.soon?`<b>${p.soon}</b>`:''}<button data-i="${i}">Get started</button></article>`).join('');
 $('#plans').onclick=e=>{const p=PLANS[e.target.dataset.i];if(!p)return;p.link?location.href=p.link:$('#note').textContent=p.name+' premium features will be added soon. Payments are not open, so nothing has been charged.'};
 $('#compare').innerHTML='<tr><th>Compare'+PLANS.map(p=>'<th>'+p.name).join('')+ROWS.map(r=>'<tr><th>'+r[0]+r.slice(1).map(c=>'<td>'+c).join('')).join('');
 $('#contact').onsubmit=e=>{e.preventDefault();const f=e.target;if(!SUPPORT_EMAIL){f.querySelector('p').textContent='The support address is not set up yet, so this was not sent.';return}location.href=`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(f.querySelector('select').value)}&body=${encodeURIComponent(f.querySelector('textarea').value)}`};
}
const box=$('#orb');
if(box&&window.THREE)try{
 const r=new THREE.WebGLRenderer({alpha:true,antialias:true}),s=new THREE.Scene(),c=new THREE.PerspectiveCamera(45,1,.1,20);c.position.z=4;
 const n=box.clientWidth;r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(n,n);box.append(r.domElement);box.classList.add('gl');
 const mesh=(rad,d,col)=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(rad,d),new THREE.MeshBasicMaterial({color:col,wireframe:true,transparent:true,opacity:.55}));s.add(m);return m};
 const a=mesh(1,3,0x4f8cff),b=mesh(1.4,1,0xc56bff);
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 (function f(t=0){a.rotation.y=t/4000;b.rotation.x=t/7000;b.rotation.y=-t/9000;r.render(s,c);if(!still)requestAnimationFrame(f)})();
}catch(e){}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,sky=$('#stars');
if(sky){const g=sky.getContext('2d'),dots=Array.from({length:70},()=>[Math.random(),Math.random(),Math.random()*1.6+.4]);
(function draw(t=0){sky.width=innerWidth;sky.height=innerHeight;g.fillStyle='#9fb6ff';for(const [x,y,r] of dots){g.globalAlpha=r/3;g.beginPath();g.arc(x*sky.width,(y*sky.height+t*r/200)%sky.height,r,0,7);g.fill()}if(!calm)requestAnimationFrame(draw)})()}
const net=$('#net');
if(net){const L=[3,5,5,2].map((n,i)=>Array.from({length:n},(_,j)=>[60+i*160,(j+1)*220/(n+1)]));let h='';
L.slice(1).forEach((l,i)=>L[i].forEach(a=>l.forEach(b=>h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`)));
net.innerHTML=h+L.flat().map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="9"/>`).join('')}
