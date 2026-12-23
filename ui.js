const relogio=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+(t%60).toFixed(1).padStart(4,'0');
function missao(){const n=S.nivel||0,t=n%3,alvo=[300+n*100,15+n*4,8+n*2][t];
 return{texto:['Corra '+alvo+' m','Pegue '+alvo+' moedas','Pule '+alvo+' vezes'][t]+' numa corrida (+150)',ok:(d,m,p)=>[d,m,p][t]>=alvo}}
const ADM={vel:1,dif:1,obs:true,teste:false,ok:false};
const admAtivo=()=>ADM.teste||!ADM.obs||ADM.vel!==1||ADM.dif!==1;
function admin(){if(ADM.ok)return painel();
 UI.tela('<h2>Painel ADMIN</h2><input id="senha" type="password" placeholder="Senha" autocomplete="off">',[['ENTRAR',async()=>{
  const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode($('senha').value));
  if([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')!=="527aa9f431539da8e151d5434d1d5e611d973f601d8e970790882624554146b0")return aviso('Senha incorreta');
  ADM.ok=true;painel()},'main'],['VOLTAR',()=>UI.menu()]])}
function painel(){const dif={.7:'Fácil',1:'Normal',1.4:'Difícil'};
 UI.tela(`<h2>Painel ADMIN</h2><label>Velocidade<input type="range" min="0.5" max="2" step="0.25" value="${ADM.vel}" oninput="ADM.vel=+this.value"></label>
 <label>Personagem (1 a 300)<input type="number" min="1" max="300" value="${S.char+1}" onchange="S.char=Math.min(299,Math.max(0,(this.value|0)-1));salvar()"></label>
 <label>Mapa<select onchange="S.map=+this.value;salvar()">${MAPS.map((m,i)=>`<option value="${i}" ${i===S.map?'selected':''}>${m.nome}</option>`).join('')}</select></label>
 <p>Partidas: ${S.runs} · Distância: ${S.dist} m · Recorde: ${S.max} m · Moedas: ${S.coins}<br>Ajustes ativos não gravam recordes.</p>`,
 [['Dificuldade: '+dif[ADM.dif],()=>{ADM.dif=ADM.dif===.7?1:ADM.dif===1?1.4:.7;painel()}],
  ['Obstáculos: '+(ADM.obs?'ligados':'desligados'),()=>{ADM.obs=!ADM.obs;painel()}],
  ['Modo de teste (imortal): '+(ADM.teste?'ligado':'desligado'),()=>{ADM.teste=!ADM.teste;painel()}],
  ...CHARS.slice(300).map((c,k)=>['✨ '+c.nome,()=>{S.char=300+k;salvar();aviso(c.nome+' em uso');UI.menu()},S.char===300+k?'on':'']),
  ...[1,2,4,8,18,27].map(n=>[n===1?'Sem evento':'💰 Evento '+n+'x moedas',()=>{S.evento=n;salvar();aviso(n===1?'Evento encerrado':'Evento '+n+'x ativado!');painel()},(S.evento||1)===n?'on':'']),
  ['Zerar recordes',()=>UI.tela('<h2>Zerar todos os recordes?</h2>',[['SIM, ZERAR',()=>{Object.assign(S,{rec:[],recNC:[],tempos:[],max:0,nc:0});salvar();painel()},'main'],['CANCELAR',painel]])],
  ['VOLTAR',()=>UI.menu(),'main']])}
function aviso(txt){const t=$('toast');t.textContent=txt;t.hidden=false;setTimeout(()=>t.hidden=true,3500)}
function telaCheia(alternar){const d=document,e=d.documentElement,ativa=d.fullscreenElement||d.webkitFullscreenElement,pedir=e.requestFullscreen||e.webkitRequestFullscreen;
 const falha=()=>{if(alternar)aviso('Tela cheia bloqueada neste navegador')};
 if(ativa){if(alternar)(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
 if(!pedir)return falha();try{const p=pedir.call(e);p&&p.catch(falha)}catch(x){falha()}}
const $=id=>document.getElementById(id);let cena,semMoeda=false;
const UI={
 tela(html,botoes){const u=$('ui');u.hidden=false;u.className='';u.innerHTML=html;
  botoes.forEach(([txt,fn,cls])=>{const b=document.createElement('button');b.innerHTML=txt;b.className=cls||'';b.onclick=()=>{Som.iniciar();Som.botao();fn()};u.appendChild(b)});u.scrollTop=0},
 menu(){cena.estado='menu';cena.reset();Som.faixa='menu';$('hud').hidden=true;
  this.tela(`<h1>RUNNERLINE</h1><p>${MAPS[S.map].nome} · ${CHARS[S.char].nome}${S.evento>1?'<br>💰 EVENTO '+S.evento+'x MOEDAS':''}<br>🎯 ${missao().texto}</p>`,[
   ['▶ JOGAR',()=>this.jogar(false),'main'],['🚫 MODO NO COIN',()=>this.jogar(true)],['😎 PERSONAGENS',()=>this.loja()],
   ['🗺️ MAPAS',()=>this.mapas()],['🏆 RECORDES',()=>this.recordes()],['⚙️ CONFIGURAÇÕES',()=>this.config()],['⛶ TELA CHEIA',()=>telaCheia(true)],['🔒 ADMIN',()=>admin()],...(S.dia===new Date().toDateString()?[]:[['🎁 PRÊMIO DIÁRIO',()=>{S.dia=new Date().toDateString();S.coins+=100;salvar();aviso('+100 moedas!');this.menu()}]])]);$('ui').className='menu'},
 jogar(nc){semMoeda=nc;if(matchMedia('(pointer:coarse)').matches)telaCheia();if(!S.tutorial)return this.tutorial(()=>this.jogar(nc));
  $('ui').hidden=true;$('hud').hidden=false;
  $('mode').textContent=nc?'MODO NO COIN':'';$('best').textContent='Recorde: '+(nc?relogio(S.tempos[0]||0):(S.rec[0]||0)+' m');cena.comecar(nc)},
 tutorial(depois){this.tela('<h2>Como jogar</h2><p>Deslize para os lados para trocar de pista. Deslize para cima (ou toque) para pular e para baixo para passar por baixo.</p><p>Pegue o escudo para aguentar uma batida e o ímã para puxar moedas. Poderes: foguete (laranja), escudo, ímã, super pulo (verde) e moedas em dobro (roxo). Suba nos trens pela rampa amarela ou pulando. Barreira baixa: pule. Barra alta: deslize. Bloco grande: troque de pista.</p><p>No computador: setas ou WASD. P pausa.</p>',
  [['ENTENDI',()=>{S.tutorial=true;salvar();depois()},'main']])},
 pausa(){if(cena.estado!=='jogo')return;cena.estado='pausa';this.tela('<h2>Pausado</h2>',[['CONTINUAR',()=>this.continuar(),'main'],['REINICIAR',()=>this.jogar(semMoeda)],['MENU',()=>this.menu()]])},
 continuar(){$('ui').hidden=true;cena.estado='jogo'},
 fim(d,m,novo){if(cena.estado!=='fim')return;this.conquistas();
  this.tela(`<h2>${novo?'Novo recorde!':'Game Over'}</h2><h1>${d} m</h1><p>${semMoeda?'NO COIN: ⏱ '+relogio(cena.tempo):'Moedas: +'+m}</p>`,[['JOGAR DE NOVO',()=>this.jogar(semMoeda),'main'],['MENU',()=>this.menu()]])},
 conquistas(){CONQ.forEach(([n,,ok])=>{if(!S.conq.includes(n)&&ok(S)){S.conq.push(n);const t=$('toast');t.textContent='Conquista: '+n;t.hidden=false;setTimeout(()=>t.hidden=true,2500)}});salvar()},
 loja(pg=Math.floor(S.char/8)){cena.estado='menu';const ult=Math.ceil(CHARS.length/8)-1;pg=(pg+ult+1)%(ult+1);
  this.tela(`<h2>${CHARS[S.char].nome}</h2><p>Moedas: ${S.coins} · Página ${pg+1} de ${ult+1}</p>`,[...CHARS.slice(pg*8,pg*8+8).map((c,k)=>{const i=pg*8+k,tem=S.owned.includes(i);
   return[`<i style="background:#${c.cor.toString(16).padStart(6,'0')}"></i>${c.nome}<br><small>${i===S.char?'em uso':tem?'usar':c.preco.toLocaleString('pt-BR')+' moedas'}</small>`,()=>{
    if(!tem){if(S.coins<c.preco)return aviso('Faltam '+(c.preco-S.coins).toLocaleString('pt-BR')+' moedas');S.coins-=c.preco;S.owned.push(i)}S.char=i;salvar();this.loja(pg)},i===S.char?'on':'']}),
   ['✨ Skins Admin',()=>this.loja(Math.floor(300/8))],['◀ Anterior',()=>this.loja(pg-1)],['Próxima ▶',()=>this.loja(pg+1)],['VOLTAR',()=>this.menu(),'main']]);$('ui').className='loja'},
 mapas(){this.tela('<h2>Mapas</h2>',[...MAPS.map((m,i)=>[m.nome,()=>{S.map=i;salvar();this.menu()},i===S.map?'on':'']),['VOLTAR',()=>this.menu()]])},
 recordes(aba='nc'){const lista=aba==='nc'?S.tempos:S.rec,fmt=v=>aba==='nc'?relogio(v):v+' m';
  const corpo=aba==='conq'?`<p>${S.runs} partidas, ${S.dist} m no total</p><p>${CONQ.map(([n,d])=>(S.conq.includes(n)?'★ ':'☆ ')+n+': '+d).join('<br>')}</p>`
   :`<ul>${Array.from({length:100},(_,k)=>100-k).map(p=>`<li class="p${p}"><b>${p}º</b><span>${lista[p-1]?fmt(lista[p-1]):'—'}</span></li>`).join('')}</ul>`;
  this.tela(`<h2>🏆 ${aba==='nc'?'Rank NO COIN':aba==='dist'?'Rank distância':'Conquistas'}</h2>${corpo}`,[['✕',()=>this.menu(),'sair'],
   ['NO COIN',()=>this.recordes('nc'),aba==='nc'?'on':''],['Distância',()=>this.recordes('dist'),aba==='dist'?'on':''],['Conquistas',()=>this.recordes('conq'),aba==='conq'?'on':'']]);$('ui').className='rank'},
 config(){const s=(k,n)=>`<label>${n}<input type="range" min="0" max="1" step="0.1" value="${S[k]}" oninput="S.${k}=+this.value;salvar()"></label>`;
  this.tela('<h2>Configurações</h2>'+s('musica','Música')+s('sfx','Efeitos'),[['VER TUTORIAL',()=>this.tutorial(()=>this.config())],
   ['TELA CHEIA',()=>telaCheia(true)],['VOLTAR',()=>this.menu()]])}
};
if(!CHARS[S.char]||CHARS[S.char].admin&&!S.owned.includes(S.char))S.char=0;
$('pause').onclick=()=>UI.pausa();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cena)UI.pausa()});
try{cena=new Jogo();UI.menu()}
catch(e){console.warn(e);$('ui').innerHTML='<h1>RUNNERLINE</h1><p>Não foi possível abrir o 3D. Confira a internet e recarregue a página.</p>'}
