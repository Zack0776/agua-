const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const hd=$('#hd'),jug=$('#jug'),nav=$('#nav');
// ribbed lines on jug
$('#jb').innerHTML=[270,300,520,550,580].map(y=>`<path d="M52 ${y}Q200 ${y+14} 348 ${y}"/>`).join('');
// bubbles
const bb=$('#bubbles');for(let i=0;i<22;i++){const s=document.createElement('span');s.className='bub';const z=6+Math.random()*16;s.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;animation-duration:${9+Math.random()*12}s;animation-delay:${-Math.random()*15}s;--dx:${(Math.random()-.5)*80}px`;bb.appendChild(s)}
// reveal in/out
const io=new IntersectionObserver(es=>es.forEach(e=>{const r=e.boundingClientRect;if(e.isIntersecting){e.target.classList.remove('out-up');e.target.classList.add('in')}else{e.target.classList.remove('in');if(r.top<0)e.target.classList.add('out-up')}}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));
// parallax + header
let tick=false;
addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const y=scrollY;hd.classList.toggle('sc',y>30);
 if(y<innerHeight*1.2){jug.style.transform=`translateY(${y*.12}px) rotate(${y*.015}deg)`;$('.glow').style.transform=`translateY(${y*.2}px)`}
 $$('.card,.step').forEach((c,i)=>{});tick=false})},{passive:true});
// menu
$('#bg').onclick=()=>nav.classList.toggle('open');$$('nav a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
// form
const qt=$('#qt'),tt=$('#tt');const upd=()=>{let v=Math.max(1,Math.min(20,+qt.value||1));qt.value=v;tt.textContent='R$ '+(v*14).toFixed(2).replace('.',',')};
$('#mn').onclick=()=>{qt.value=+qt.value-1;upd()};$('#pl').onclick=()=>{qt.value=+qt.value+1;upd()};qt.oninput=upd;
$('#fp').addEventListener('submit',e=>{e.preventDefault();let ok=true;['nm','tl','ed'].forEach(id=>{const f=$('#'+id);const bad=!f.value.trim();f.style.borderColor=bad?'#ff5d7a':'';if(bad)ok=false});
 if(!ok)return;$('#ovt').textContent=`Obrigado, ${$('#nm').value.split(' ')[0]}! ${qt.value} galão(ões) para ${$('#ed').value}. Demonstração: nenhum dado foi enviado.`;$('#ov').classList.add('on');e.target.reset();qt.value=2;upd()});
$('#ovc').onclick=()=>$('#ov').classList.remove('on');$('#ov').onclick=e=>{if(e.target.id==='ov')e.target.classList.remove('on')};
addEventListener('keydown',e=>{if(e.key==='Escape')$('#ov').classList.remove('on')});
