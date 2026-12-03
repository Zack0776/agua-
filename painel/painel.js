const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PRECO=14,brl=v=>'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
let orders=[
{id:1,c:'Padaria Pão Dourado',a:'Rua das Acácias, 120 – Centro',q:6,h:'08:10',s:'entregue'},
{id:2,c:'Marina Albuquerque',a:'Av. Brasil, 845 ap. 32',q:2,h:'08:45',s:'entregue'},
{id:3,c:'Clínica Sorriso Azul',a:'Rua Jasmim, 77 – Jd. Primavera',q:4,h:'09:30',s:'rota'},
{id:4,c:'Carlos Eduardo',a:'Rua Pereira Barreto, 310',q:1,h:'10:05',s:'rota'},
{id:5,c:'Academia Pulse',a:'Av. dos Estados, 2200',q:8,h:'10:40',s:'pendente'},
{id:6,c:'Fernanda Lopes',a:'Rua Marechal Deodoro, 59',q:2,h:'11:15',s:'pendente'},
{id:7,c:'Escritório Nexo',a:'Rua Jurubatuba, 410 – 5º andar',q:5,h:'11:50',s:'pendente'},
{id:8,c:'Restaurante Maré Alta',a:'Av. Kennedy, 1500',q:7,h:'12:20',s:'cancelado'},
{id:9,c:'João Pedro Silva',a:'Rua Sete de Setembro, 88',q:3,h:'13:00',s:'pendente'}];
const clientes=[['Padaria Pão Dourado','(11) 98111-0001','Centro','Semanal','24'],['Marina Albuquerque','(11) 98111-0002','Baeta Neves','Avulso','6'],['Clínica Sorriso Azul','(11) 98111-0003','Jd. Primavera','Semanal','16'],['Academia Pulse','(11) 98111-0004','Rudge Ramos','Semanal','32'],['Escritório Nexo','(11) 98111-0005','Centro','Quinzenal','10'],['Restaurante Maré Alta','(11) 98111-0006','Planalto','Semanal','28'],['Fernanda Lopes','(11) 98111-0007','Assunção','Avulso','4']];
const week=[['Seg',620],['Ter',540],['Qua',710],['Qui',680],['Sex',860],['Sáb',920],['Hoje',0]];
const st={pendente:'Pendente',rota:'Em rota',entregue:'Entregue',cancelado:'Cancelado'};let flt='todos';
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._);t._=setTimeout(()=>t.classList.remove('on'),2200)};
const ativos=()=>orders.filter(o=>o.s!=='cancelado');
function dash(){const vend=ativos().reduce((a,o)=>a+o.q*PRECO,0),ent=orders.filter(o=>o.s==='entregue').reduce((a,o)=>a+o.q,0),tot=ativos().reduce((a,o)=>a+o.q,0);
 $('#kpis').innerHTML=`<div class="kpi"><span>Pedidos do dia</span><strong>${orders.length}</strong><small>${orders.filter(o=>o.s==='pendente').length} pendentes</small></div>
 <div class="kpi"><span>Vendas do dia</span><strong>${brl(vend)}</strong><small>${tot} galões vendidos</small></div>
 <div class="kpi"><span>Galões entregues</span><strong>${ent}</strong><div class="bar"><i style="width:${tot?ent/tot*100:0}%"></i></div></div>`;
 week[6][1]=vend;const mx=Math.max(...week.map(w=>w[1]),1);
 $('#bars').innerHTML=week.map(w=>`<div><span>${Math.round(w[1])}</span><i style="height:${w[1]/mx*80}%"></i>${w[0]}</div>`).join('');
 $('#rec').innerHTML=[...orders].reverse().slice(0,5).map(o=>`<div class="rr"><div>${o.c}<small>${o.q} galões · ${o.h}</small></div><span class="st ${o.s}">${st[o.s]}</span></div>`).join('')}
function list(){const q=$('#q').value.toLowerCase();
 const r=orders.filter(o=>(flt==='todos'||o.s===flt)&&(o.c+o.a).toLowerCase().includes(q));
 $('#tb').innerHTML=r.map(o=>`<tr><td><b>${o.c}</b></td><td>${o.a}</td><td>${o.q}</td><td>${brl(o.q*PRECO)}</td><td>${o.h}</td><td><span class="st ${o.s}">${st[o.s]}</span></td>
 <td><div class="act"><button class="ok" data-a="e" data-i="${o.id}" ${o.s==='entregue'||o.s==='cancelado'?'disabled':''}>Entregue</button><button class="no" data-a="c" data-i="${o.id}" ${o.s==='entregue'||o.s==='cancelado'?'disabled':''}>Cancelar</button></div></td></tr>`).join('');
 $('#em').hidden=r.length>0;
 $('#chips').innerHTML=['todos','pendente','rota','entregue','cancelado'].map(f=>`<button data-f="${f}" class="${f===flt?'on':''}">${f==='todos'?'Todos':st[f]}</button>`).join('')}
function other(){$('#tc').innerHTML=clientes.map(c=>`<tr><td><b>${c[0]}</b></td><td>${c[1]}</td><td>${c[2]}</td><td>${c[3]}</td><td>${c[4]}</td></tr>`).join('');
 const e=[['Galões cheios',142,200],['Galões vazios (retorno)',58,120],['Lacres',860,1000],['Bombas manuais',23,40]];
 $('#est').innerHTML=e.map(x=>`<div class="kpi"><span>${x[0]}</span><strong>${x[1]}</strong><small>de ${x[2]}</small><div class="bar"><i style="width:${x[1]/x[2]*100}%"></i></div></div>`).join('');
 $('#mov').innerHTML=[['Entrada de 60 galões cheios','07:30'],['Saída de 24 galões (rota Centro)','08:00'],['Retorno de 18 cascos vazios','12:10'],['Reposição de lacres (200 un.)','Ontem']].map(m=>`<div class="rr"><div>${m[0]}</div><small>${m[1]}</small></div>`).join('');
 const l=[['01/12','Vendas do dia anterior','Receita',4180],['01/12','Compra de galões (fornecedor)','Despesa',1650],['02/12','Vendas do dia anterior','Receita',3920],['02/12','Combustível das rotas','Despesa',480],['02/12','Manutenção da van','Despesa',350],['03/12','Vendas de hoje (parcial)','Receita',0]];
 const rec=l.filter(x=>x[2]==='Receita').reduce((a,x)=>a+x[3],0)+ativos().reduce((a,o)=>a+o.q*PRECO,0),des=l.filter(x=>x[2]==='Despesa').reduce((a,x)=>a+x[3],0);
 l[5][3]=ativos().reduce((a,o)=>a+o.q*PRECO,0);
 $('#fk').innerHTML=`<div class="kpi"><span>Receitas</span><strong>${brl(rec)}</strong></div><div class="kpi"><span>Despesas</span><strong>${brl(des)}</strong></div><div class="kpi"><span>Saldo</span><strong>${brl(rec-des)}</strong><small>período fictício</small></div>`;
 $('#tf').innerHTML=l.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td><span class="st ${x[2]==='Receita'?'entregue':'cancelado'}">${x[2]}</span></td><td>${brl(x[3])}</td></tr>`).join('')}
const render=()=>{dash();list();other()};
function go(v){$$('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));$$('#menu button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));$('#ttl').textContent=$(`#menu [data-v=${v}]`).textContent;$('#side').classList.remove('open');history.replaceState(null,'','#'+v);scrollTo(0,0)}
$('#menu').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.v)};
$('#mb').onclick=()=>$('#side').classList.toggle('open');
$('#q').oninput=list;
$('#chips').onclick=e=>{const b=e.target.closest('button');if(b){flt=b.dataset.f;list()}};
$('#tb').onclick=e=>{const b=e.target.closest('button');if(!b)return;const o=orders.find(x=>x.id==b.dataset.i);o.s=b.dataset.a==='e'?'entregue':'cancelado';toast(o.s==='entregue'?'Pedido marcado como entregue':'Pedido cancelado');render()};
const ov=$('#ov');$('#novo').onclick=()=>{ov.classList.add('on');$('#n1').focus()};$('#nc').onclick=()=>ov.classList.remove('on');ov.onclick=e=>{if(e.target===ov)ov.classList.remove('on')};
addEventListener('keydown',e=>{if(e.key==='Escape')ov.classList.remove('on')});
$('#nf').onsubmit=e=>{e.preventDefault();const d=new Date();orders.push({id:Date.now(),c:$('#n1').value,a:$('#n2').value,q:Math.max(1,+$('#n3').value||1),h:d.toTimeString().slice(0,5),s:'pendente'});e.target.reset();$('#n3').value=2;ov.classList.remove('on');toast('Pedido registrado (fictício)');render();go('pedidos')};
render();const h=location.hash.slice(1);if(['dash','pedidos','clientes','estoque','fin'].includes(h))go(h);
