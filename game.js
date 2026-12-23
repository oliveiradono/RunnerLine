const R=Math.random,T=window.THREE,GEO={},MAT={};
function tela(n,desenho){const c=document.createElement('canvas');c.width=c.height=n;desenho(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
function stud(x,cx,cy,r){x.fillStyle='#0004';x.beginPath();x.arc(cx+r*.18,cy+r*.22,r,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle='#d4d4d4';x.beginPath();x.arc(cx,cy,r*.75,0,7);x.fill()}
let TEX;
function mat(cor,janela){const k=cor+'_'+(janela||'');if(!janela)return liso(cor);
 return MAT[k]||(MAT[k]=new T.MeshToonMaterial({color:cor,gradientMap:degrade(),emissive:janela,emissiveMap:tela(64,x=>{x.fillStyle='#000';x.fillRect(0,0,64,64);x.fillStyle='#fff';x.fillRect(14,16,14,22);x.fillRect(40,16,14,22)})}))}
let DEG;function degrade(){if(!DEG){DEG=new T.DataTexture(new Uint8Array([140,140,140,205,205,205,255,255,255]),3,1,T.RGBFormat);DEG.minFilter=DEG.magFilter=T.NearestFilter;DEG.needsUpdate=true}return DEG}
const liso=cor=>MAT['l'+cor]||(MAT['l'+cor]=new T.MeshToonMaterial({color:cor,gradientMap:degrade()}));
function caixaGeo(w,h,d){const k=[w,h,d].join();if(GEO[k])return GEO[k];const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv,f=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
 for(let i=0;i<24;i++){const[a,b]=f[i>>2];uv.setXY(i,uv.getX(i)*a*.6,uv.getY(i)*b*.6)}return GEO[k]=g}
function peca(pai,geo,material,x,y,z){const m=new T.Mesh(geo,material);m.castShadow=m.receiveShadow=material.type==='MeshToonMaterial';m.position.set(x,y,z);pai.add(m);return m}
const esf=(r)=>GEO['e'+r]||(GEO['e'+r]=new T.SphereGeometry(r,20,14));
const cil=(a,b,h,n=12)=>GEO['c'+[a,b,h,n]]||(GEO['c'+[a,b,h,n]]=new T.CylinderGeometry(a,b,h,n));
function bloco(pai,w,h,d,cor,x,y,z,studs=true,janela){peca(pai,caixaGeo(w,h,d),mat(cor,janela),x,y,z);
}
// rosto pintado na cabeça; o centro da frente fica em x=384
function universo(x,w,h,cor){const hex='#'+cor.toString(16).padStart(6,'0');x.fillStyle='#05020f';x.fillRect(0,0,w,h);
 for(let k=0;k<14;k++){const a=R()*w,b=R()*h,r=w*(.08+R()*.14),g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,hex+'cc');g.addColorStop(1,hex+'00');x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)}
 x.fillStyle='#fff';for(let k=0;k<w;k++){x.beginPath();x.arc(R()*w,R()*h,R()<.05?w/170:w/420,0,7);x.fill()}}
function rosto(i,pele,cabelo,gal,panda,humano,meio){return tela(512,(x,n)=>{x.canvas.height=256;const hex=c=>'#'+c.toString(16).padStart(6,'0'),cx=384;
 x.fillStyle=hex(pele);x.fillRect(0,0,512,256);if(gal)universo(x,512,256,gal);if(meio){x.fillStyle='#a81e2c';x.fillRect(128,0,256,256)}x.lineCap='round';
 const oval=(a,b,rx,ry,c)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()},linha=(c,l,f)=>{x.strokeStyle=c;x.lineWidth=l;x.beginPath();f();x.stroke()};
 if(panda)for(const s of[-1,1]){x.fillStyle='#1c1a24';x.beginPath();x.ellipse(cx+s*37,134,25,30,s*.4,0,7);x.fill()}
 const y=132,escuro=gal||panda||pele<0x202020;
 for(const s of[-1,1]){const a=cx+s*35;if(escuro)oval(a,y,13,13,'#fff');oval(a,y,10,10,meio&&s<0?'#ffd21f':'#000')}
 x.globalAlpha=.45;for(const s of[-1,1])oval(cx+s*62,162,14,9,'#ff5c7c');x.globalAlpha=1;
 if(!gal&&!humano&&[0,2,4].includes(i%10))for(const s of[-1,1])for(const k of[-1,0,1])linha('#4a3040',2,()=>{x.moveTo(cx+s*46,172+k*8);x.lineTo(cx+s*76,170+k*14)});
})}
// caixa de cantos arredondados
function arred(w,h,d,r){const k='a'+[w,h,d,r];if(GEO[k])return GEO[k];const g=new T.BoxGeometry(w,h,d,8,8,8),p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3(),c=new T.Vector3(),m=new T.Vector3(w/2-r,h/2-r,d/2-r),men=m.clone().negate();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.copy(v).clamp(men,m);v.sub(c).normalize();n.setXYZ(i,v.x,v.y,v.z);c.addScaledVector(v,r);p.setXYZ(i,c.x,c.y,c.z)}return GEO[k]=g}
function heroi(i){const c=CHARS[i],{pele,cor:camisa,calca,det,especie:e,gal,mochila}=c;
 const g=new T.Group(),corpo=new T.Group();corpo.position.y=.9;g.add(corpo);
 const p=(pai,geo,cor,x,y,z)=>peca(pai,geo,liso(cor),x,y,z);
 const escuro=e===5?0x1c1a24:pele,claro=e===5?0x1c1a24:0xfff1dc;
 p(corpo,arred(.54,.62,.34,.11),camisa,0,.43,0);p(corpo,arred(.5,.22,.32,.08),calca,0,.08,0);
 if(mochila&&!gal)p(corpo,arred(.4,.46,.2,.08),det,0,.42,.26);
 const cab=new T.Group();cab.position.y=1.13;corpo.add(cab);cab.scale.setScalar(.88+(i%7)*.012);
 const pintura=null;
 peca(cab,GEO.cabeca=arred(.72,.68,.66,.18),liso(pele),0,0,0);
 const tinta=cor=>MAT['b'+cor]||(MAT['b'+cor]=new T.MeshBasicMaterial({color:cor}));
 const olho=tinta(gal||e===5||pele<0x202020?0xffffff:0x17121f);
 if(e===5)for(const x of[-.15,.15])p(cab,arred(.2,.22,.04,.015),0x1c1a24,x,.03,-.32);
 for(const x of[-.15,.15])peca(cab,arred(.075,.12,.03,.014),olho,x,.03,-.34);
 if(e<0){peca(cab,arred(.14,.03,.02,.008),tinta(0x5a1a28),0,-.16,-.335);
  for(const x of[-.38,.38])p(cab,arred(.08,.16,.14,.03),c.vfx==='metade'&&x>0?0xa81e2c:pele,x,-.02,0);
  const cabelo=(x,w,cor)=>{p(cab,arred(w,.18,.72,.07),cor,x,.34,.02);p(cab,arred(w,.48,.16,.07),cor,x,.1,.3)};
  if(c.vfx==='metade'){cabelo(-.19,.39,0xfff0b8);cabelo(.19,.39,0x1a0a10);p(cab,arred(.37,.66,.67,.16),0xa81e2c,.19,-.01,.001);peca(cab,arred(.075,.12,.03,.014),tinta(0xffd21f),.15,.03,-.345)}else cabelo(0,.78,c.cabelo);
  if(c.vfx==='anjo')p(cab,arred(.6,.5,.14,.06),c.cabelo,0,-.25,.32);
  if(c.vfx==='fogo'||c.vfx==='raio')for(const[x,h]of[[-.22,.22],[0,.36],[.22,.24]])p(cab,cil(0,.13,h,4),c.cabelo,x,.43+h/2,.04)}
 else{p(cab,arred(.32,.2,.12,.055),gal?pele:e===7?0xff8fb0:0xfff1dc,0,-.14,-.34);
  peca(cab,arred(.09,.055,.03,.012),tinta(e===2?0xff7a9c:0x1c1020),0,-.09,-.405);
  peca(cab,arred(.1,.022,.02,.008),tinta(0x5a1a28),0,-.18,-.402)}
 // orelhas e rabo
 for(const s of e<0?[]:[-1,1]){
  if(e===2){const o=p(cab,esf(.13),pele,s*.2,.66,0);o.scale.set(.9,2.6,.55);o.rotation.z=-s*.16;const m=p(cab,esf(.08),0xff9ab5,s*.2,.66,-.07);m.scale.set(.8,3,.3);m.rotation.z=-s*.16}
  else if(e===0||e===4||e===7)p(cab,cil(0,.17,.34,12),pele,s*.27,.45,0).rotation.z=-s*.45;
  else if(e===1){const o=p(cab,esf(.17),det,s*.45,.02,.04);o.scale.set(.55,1.5,.8);o.rotation.z=s*.25}
  else if(e===6){p(cab,esf(.16),pele,s*.22,.4,-.12);}
  else p(cab,esf(e===9?.24:.16),escuro,s*(e===9?.42:.33),.36,0)}
 if(e===8)p(cab,esf(.52),0xc4661a,0,.02,.2).scale.set(1.1,1.1,.6);
 if(e===2)p(corpo,esf(.17),0xffffff,0,.15,.4);
 else if([0,1,4,8].includes(e))for(let k=0;k<5;k++)p(corpo,esf(e===4?.17-k*.012:.09),e===4&&k===4?0xffffff:pele,0,.1+k*k*.035,.36+k*.13);
 if(!gal&&c.estilo===4){p(cab,new T.TorusGeometry(.47,.045,8,24,Math.PI),det,0,0,0);for(const s of[-1,1])p(cab,esf(.13),det,s*.46,0,0)}
 if(!gal&&c.estilo===9)p(corpo,cil(.25,.33,.14,18),det,0,.82,0);
 const membro=(x,y,r,cor,fim,ponta,tam)=>{const q=new T.Group(),j=new T.Group();q.position.set(x,y,0);corpo.add(q);j.position.y=-.4;q.add(j);
  const l=r*1.7;p(q,arred(l,.46,l,.05),cor,0,-.2,0);p(j,arred(l*.9,.44,l*.9,.05),fim,0,-.2,0);const m=p(j,arred(tam*1.6,tam*1.4,tam*1.6,.05),ponta,0,-.42,0);return{q,j,e:m}};
 const pernas=[-.18,.18].map(x=>{const m=membro(x,.02,.15,calca,calca,det,.17);m.e.scale.set(1,.8,1.6);m.e.position.z=-.09;return m});
 const bracos=[-.42,.42].map(x=>membro(x,.66,.115,camisa,escuro,escuro,.13));
 pernas.forEach(m=>{p(m.j,arred(.3,.07,.34,.02),0xffffff,0,-.55,-.01);p(m.j,arred(.24,.06,.24,.02),det,0,-.3,0)});
 bracos.forEach(m=>p(m.j,arred(.19,.09,.19,.025),det,0,-.31,0));
 p(corpo,arred(.3,.08,.3,.03),0xffffff,0,.75,0);p(corpo,arred(.56,.07,.36,.025),det,0,.24,0);p(corpo,arred(.42,.15,.16,.06),camisa,0,.68,.18);
 if(mochila){p(corpo,arred(.3,.15,.07,.025),camisa,0,.33,.37);p(corpo,arred(.2,.05,.04,.015),0xffffff,0,.54,.37)}
 else{const x=p(corpo,arred(.2,.2,.04,.012),det,0,.45,.18);x.rotation.z=i%3*.78;p(corpo,arred(.09,.09,.04,.012),0xffffff,0,.45,.195).rotation.z=x.rotation.z}
 let anima;
 if(gal){const tex=MAT['u'+gal]||(MAT['u'+gal]=new T.MeshBasicMaterial({map:tela(256,x=>universo(x,256,256,c.rgb?0:gal))}));
  const brilho=(o,op)=>new T.MeshBasicMaterial({color:o,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,side:T.BackSide});
  const partes=[];corpo.traverse(o=>{if(o.isMesh&&o.material.type==='MeshToonMaterial'&&!o.material.map&&o.geometry.parameters.radius!==.045&&o.geometry.parameters.radius!==.05)partes.push(o)});
  const halo=brilho(gal,.6),cor=new T.MeshBasicMaterial({color:gal}),fumo=brilho(gal,.14);
  const pelo=new T.MeshToonMaterial({color:0x101016,gradientMap:degrade()});
  for(const o of partes){o.material=c.rgb?pelo:tex;peca(o,o.geometry,halo,0,0,0).scale.setScalar(1.14)}
  if(c.rgb)[...pernas,...bracos].forEach(m=>m.e.material=cor);
  peca(cab,GEO.cabeca,halo,0,0,0).scale.setScalar(1.08);
  const capa=new T.Group();capa.position.set(0,.78,.34);corpo.add(capa);
  peca(capa,caixaGeo(.82,1.15,.04),c.rgb?cor:tex,0,-.57,0);for(const x of[-.43,.43])peca(capa,caixaGeo(.05,1.15,.06),cor,x,-.57,0);peca(capa,caixaGeo(.91,.06,.06),cor,0,-1.15,0);
  const luz=brilho(gal,.8);luz.side=T.FrontSide;
  const aura=Array.from({length:26},()=>peca(g,esf(.09),luz,0,0,0));peca(g,esf(.9),fumo,0,1.25,0).scale.y=1.55;
  const rastro=Array.from({length:22},(_,k)=>peca(g,caixaGeo(1,.07,.24),brilho(gal,.75*(1-k/22)),0,.5,.45+k*.23)),hist=[];
  rastro.forEach(q=>q.material.side=T.FrontSide);
  anima=(t,correndo,lado=0)=>{
    hist.unshift([g.position.x,g.position.y]);hist.length=Math.min(hist.length,44);
    rastro.forEach((q,k)=>{const[hx,hy]=hist[Math.min(k*2,hist.length-1)];q.visible=correndo;c.rgb&&q.material.color.setHSL((t*.8+k*.06)%1,1,.55);q.position.x=(hx-g.position.x)/.76;q.position.y=.55+(hy-g.position.y)/.76;q.scale.x=1.1*(1-k/26)})
   capa.rotation.x=correndo?-.7+Math.sin(t*11)*.16:-.12;
   if(c.rgb)[halo,cor,luz,fumo].forEach((m,k)=>m.color.setHSL((t*.4+k*.1)%1,1,.55));
   aura.forEach((a,k)=>{const f=(t*1.5+k/26)%1,ang=k*2.4+t*3;a.position.set(Math.cos(ang)*.55-lado*f*1.5,.1+f*2.3,Math.sin(ang)*.45+(correndo?f*.7:0));a.scale.setScalar(1.2*(1-f))})}}
 else{const partes=[];corpo.traverse(o=>{if(o.isMesh){o.geometry.boundingSphere||o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.radius>.15)partes.push(o)}});
  const borda=MAT.borda||(MAT.borda=new T.MeshBasicMaterial({color:0x1a1030,side:T.BackSide}));
  for(const o of partes)peca(o,o.geometry,borda,0,0,0).scale.setScalar(1.045)}
 if(c.vfx){const v=c.vfx,luz=(cor,op=.9)=>new T.MeshBasicMaterial({color:cor,transparent:true,opacity:op,depthWrite:false,blending:T.AdditiveBlending});
  const solido=cor=>new T.MeshBasicMaterial({color:cor});
  const asas=[];
  if(['anjo','demonio','metade'].includes(v))for(const s of[-1,1]){const tipo=v==='metade'?(s<0?'anjo':'demonio'):v;const a=new T.Group();a.position.set(s*.16,.62,.34);corpo.add(a);asas.push([a,s]);
   for(let k=0;k<6;k++){if(tipo==='anjo'){const f=peca(a,esf(.2),solido(k%2?0xffffff:0xfff0b8),s*(.2+k*.2),.3-k*k*.025,0);f.scale.set(.75,2.3-k*.2,.18);f.rotation.z=-s*(.5+k*.08)}
     else{const f=peca(a,cil(0,.19,1-k*.08,3),solido(k%2?0x8a0f1f:0x2a060c),s*(.2+k*.2),.25-k*.02,0);f.rotation.z=Math.PI-s*.35;f.scale.z=.15;peca(a,caixaGeo(.24,.07,.07),solido(0xff3b1f),s*(.15+k*.2),.55+Math.sin(k*.6)*.2,0).rotation.z=s*(.35-k*.15)}}}
  if(v==='anjo'||v==='metade'){const arco=v==='anjo'?Math.PI*2:Math.PI,h=peca(corpo,new T.TorusGeometry(.34,.05,8,32,arco),solido(0xffe45c),0,1.88,0);h.rotation.x=Math.PI/2;if(v==='metade')h.rotation.z=Math.PI/2;peca(h,new T.TorusGeometry(.34,.13,8,32,arco),luz(0xffd21f,.35),0,0,0)}
  if(v==='demonio'||v==='metade'){for(const s of v==='metade'?[1]:[-1,1])peca(corpo,cil(0,.1,.45,10),solido(0xff2a1a),s*.27,1.62,-.05).rotation.z=-s*.55;for(let k=0;k<6;k++)peca(corpo,esf(.07),solido(0x8a0f1f),0,.12-k*.04,.35+k*.14);peca(corpo,cil(0,.14,.28,4),solido(0xff2a1a),0,-.06,1.2).rotation.x=Math.PI/2}
  if(v==='metade'){const escuro=liso(0x2a060c),meia=(geo,y,sy)=>{const o=peca(corpo,geo,escuro,0,y,0);o.scale.set(1.04,sy*1.04,.89)};
   p(corpo,arred(.28,.64,.355,.11),0x2a060c,.137,.43,0);p(corpo,arred(.26,.23,.335,.08),0x2a060c,.128,.08,0);
   for(const m of[bracos[1],pernas[1]])m.q.traverse(o=>{if(o.isMesh&&o.material!==MAT.borda)o.material=escuro})}
  const cores={anjo:[0xffffff,0xffd21f],demonio:[0xff2a00,0x8a00ff],fogo:[0xff6a00,0xffd21f],gelo:[0x8ee8ff,0xffffff],raio:[0xfff200,0x4ab8ff],metade:[0xffffff,0xff2a00]}[v];
  const geo=v==='gelo'?GEO.floco||(GEO.floco=new T.OctahedronGeometry(.12)):v==='raio'?caixaGeo(.04,.42,.04):v==='anjo'?esf(.07):cil(0,.11,.3,6);
  const part=Array.from({length:28},(_,k)=>peca(g,geo,luz(cores[k%2]),0,0,0));
  const fumo=peca(g,esf(.95),luz(cores[0],.14),0,1.25,0);fumo.scale.y=1.5;
  anima=(t,correndo)=>{asas.forEach(([a,s])=>a.rotation.y=s*(.25+Math.sin(t*(correndo?9:4))*.4));fumo.scale.x=fumo.scale.z=1+Math.sin(t*5)*.08;
   part.forEach((p,k)=>{const f=(t*(v==='anjo'?.6:1.5)+k/28)%1,ang=k*2.4+t*(v==='gelo'?3:1.2),r=.55+(k%3)*.14,tr=correndo?f*1.1:0;
    if(v==='gelo'){p.position.set(Math.cos(ang)*(r+.2),.4+(k%7)*.3+Math.sin(t*3+k)*.12,Math.sin(ang)*(r+.2));p.rotation.set(t*2,ang,0)}
    else if(v==='raio'){const q=Math.floor(t*14)+k*7;p.position.set(Math.sin(q*12.9)*.85,1.2+Math.sin(q*7.7)*1.1,Math.sin(q*3.3)*.6);p.rotation.z=Math.sin(q*5.1)*2;p.visible=q%3>0}
    else{p.position.set(Math.cos(ang)*r,(v==='anjo'?2.6-f*2.6:.05+f*2.4),Math.sin(ang)*r*.7+tr);p.scale.setScalar(1.3*(1-f))}})}}
 g.scale.setScalar(.76);g.userData={corpo,pernas,bracos,pintura,anima};return g}
class Jogo{
 constructor(){TEX=null;
  this.r=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});this.r.setPixelRatio(Math.min(devicePixelRatio,2));
  const cv=this.r.domElement;document.getElementById('game').appendChild(cv);
  this.r.shadowMap.enabled=true;this.r.shadowMap.type=T.PCFSoftShadowMap;this.s=new T.Scene();this.cam=new T.PerspectiveCamera(60,1,.1,160);
  this.s.add(new T.HemisphereLight(0xffffff,0x666688,.72));const sol=new T.DirectionalLight(0xfff2dd,.6);sol.position.set(4,9,5);this.s.add(sol);const contra=new T.DirectionalLight(0x8fd0ff,.28);contra.position.set(-5,4,8);this.s.add(contra);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);sol.shadow.bias=-.002;Object.assign(sol.shadow.camera,{left:-18,right:18,top:35,bottom:-18,far:60});sol.shadow.camera.updateProjectionMatrix();
  this.palco=peca(this.s,cil(1.5,1.75,.18,40),liso(0x6d5bd0),0,-.1,0);this.anel=peca(this.s,new T.TorusGeometry(1.6,.06,8,60),new T.MeshBasicMaterial({color:0x67e8f9}),0,.02,0);this.anel.rotation.x=Math.PI/2;
  this.mundo=new T.Group();this.objs=new T.Group();this.s.add(this.mundo,this.objs);
  this.sombra=peca(this.s,new T.CircleGeometry(.7,20),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.3}),0,.03,0);this.sombra.rotation.x=-Math.PI/2;
  const ajusta=()=>{this.r.setSize(innerWidth,innerHeight);this.cam.aspect=innerWidth/innerHeight;this.cam.fov=this.cam.aspect<1?75:60;this.cam.updateProjectionMatrix()};
  addEventListener('resize',ajusta);ajusta();
  addEventListener('keydown',e=>{const k=e.key.toLowerCase();
   if(k==='escape'||k==='p'){this.estado==='jogo'?UI.pausa():this.estado==='pausa'&&UI.continuar();return}
   if(this.estado!=='jogo')return;
   const a={arrowleft:'e',a:'e',arrowright:'d',d:'d',arrowup:'c',w:'c',' ':'c',arrowdown:'b',s:'b'}[k];
   if(a){e.preventDefault();this.acao(a)}});
  let ini=null;cv.addEventListener('pointerdown',e=>ini={x:e.clientX,y:e.clientY});
  cv.addEventListener('pointermove',e=>{if(!ini||this.estado!=='jogo')return;const dx=e.clientX-ini.x,dy=e.clientY-ini.y;
   if(Math.max(Math.abs(dx),Math.abs(dy))<28)return;this.acao(Math.abs(dx)>Math.abs(dy)?(dx<0?'e':'d'):(dy<0?'c':'b'));ini=null});
  cv.addEventListener('pointerup',()=>{if(ini&&this.estado==='jogo')this.acao('c');ini=null});
  this.estado='menu';this.itens=[];this.part=[];this.reset();
  let antes=performance.now();const loop=a=>{this.update(Math.min((a-antes)/1000,.05));antes=a;requestAnimationFrame(loop)};requestAnimationFrame(loop)}
 reset(){if(this.mapaIni!=null){S.map=this.mapaIni;this.mapaIni=null}
  for(const o of[...this.itens,...this.part])this.objs.remove(o.m);
  Object.assign(this,{lane:0,x:0,vx:0,y:0,vy:0,ar:false,desl:0,d:0,v:14,t:0,prox:30,itens:[],part:[],moedas:0,tremor:0,ima:0,reviveu:false,tempo:0,parou:false,novoTempo:false,jet:-1,pulos:0,trecho:600,coy:.2,buf:0,sup:0,dobro:0,escudo:false})}
 comecar(nc){this.reset();this.mapaIni=S.map;this.nc=nc;this.estado='jogo';Som.faixa='jogo';if(!S.mapas.includes(S.map))S.mapas.push(S.map);salvar()}
 acao(a){if(a==='e'&&this.lane>-1)this.lane--;if(a==='d'&&this.lane<1)this.lane++;
  if(a==='c'){this.coy>0?this.saltar():this.buf=.3}
  if(a==='b'){if(this.ar)this.vy=-24;this.desl=.65;Som.desliza()}}
 pegar(){if(this.nc){if(this.estado==='jogo'&&!ADM.teste)this.morrer()}else this.moedas+=(this.dobro>0?2:1)*(S.evento||1)}
 parar(){if(this.parou)return;this.parou=true;if(this.estado==='jogo')aviso('Pegou moeda! Tempo parado');if(admAtivo())return;
  const t=Math.round(this.tempo*10)/10;this.novoTempo=t>(S.tempos[0]||0);S.tempos=[...S.tempos,t].sort((a,b)=>b-a).slice(0,100);S.dono={...S.dono,['t'+t]:S.nome};S.nc=Math.max(S.nc,Math.floor(this.d));salvar()}
 saltar(){this.vy=this.sup>0?21:15.5;this.ar=true;this.coy=0;this.buf=0;this.pulos++;this.desl=0;Som.pulo()}
 fita(){const cores=[0,0x22d3ee,0xff5fa8,0x84e23c,0xffd21f,-1],c=cores[S.rastro||0];
  if(!this.f){this.f=Array.from({length:14},(_,k)=>peca(this.s,caixaGeo(.5,.06,.24),new T.MeshBasicMaterial({transparent:true,opacity:.8*(1-k/14),depthWrite:false}),0,.2,.4+k*.25));this.hf=[]}
  this.hf.unshift([this.x*2,this.y]);this.hf.length=Math.min(this.hf.length,28);
  this.f.forEach((q,k)=>{q.visible=!!c&&this.estado==='jogo';const[x,y]=this.hf[Math.min(k*2,this.hf.length-1)];q.position.x=x;q.position.y=y+.35;c<0?q.material.color.setHSL((this.t+k*.07)%1,1,.55):q.material.color.setHex(c)})}
 montar(){const m=MAPS[S.map],w=this.mundo;this.mapa=S.map;w.clear();
  this.s.background=tela(128,x=>{const gr=x.createLinearGradient(0,0,0,70);const hex=n=>'#'+n.toString(16).padStart(6,'0');gr.addColorStop(0,hex(m.top));gr.addColorStop(1,hex(m.base));x.fillStyle=gr;x.fillRect(0,0,128,128)});this.s.fog=new T.Fog(m.base,35,100);
  (this.pisos||[]).forEach(p=>p.t.dispose());
  const PINO=GEO.pino||(GEO.pino=tela(256,x=>{const tons=['#e6e6e6','#d8d8d8','#dedede','#ececec'];
   for(let k=0;k<4;k++){const a=(k%2)*128,b=(k>>1)*128;x.fillStyle=tons[k];x.fillRect(a,b,128,128);x.fillStyle='#ffffffaa';x.fillRect(a+2,b+2,124,4);x.fillRect(a+2,b+2,4,124);x.fillStyle='#00000040';x.fillRect(a+2,b+122,124,5);x.fillRect(a+122,b+2,5,124);
    const g=x.createRadialGradient(a+54,b+52,4,a+64,b+64,36);g.addColorStop(0,'#fff');g.addColorStop(1,'#cfcfcf');x.fillStyle='#00000045';x.beginPath();x.arc(a+69,b+71,34,0,7);x.fill();x.fillStyle=g;x.beginPath();x.arc(a+64,b+64,33,0,7);x.fill()}
   for(let k=0;k<700;k++){x.fillStyle=R()<.5?'#00000014':'#ffffff40';x.fillRect(R()*256,R()*256,2,2)}}));
  this.pisos=[[80,m.chao,-.05,2],[6.6,m.pista,0,1.32]].map(([larg,cor,y,rep])=>{const t=PINO.clone();t.needsUpdate=true;t.repeat.set(larg/rep,160/rep);
   peca(w,new T.PlaneGeometry(larg,160),new T.MeshToonMaterial({color:cor,map:t,gradientMap:degrade()}),0,y,-70).rotation.x=-Math.PI/2;return{t,rep}});
  const noite=['torre','neon','predio'].includes(m.tipo)&&m.top<0x200000||m.nome==='Cidade futurista';
  const luz=(r,cor,o)=>peca(w,esf(r),new T.MeshBasicMaterial({color:cor,fog:false,transparent:true,opacity:o}),18,22,-90);
  const astro=noite?0xdfe8ff:0xfff2a8;luz(3,astro,1);luz(4.2,astro,.25);luz(6,astro,.1);
  if(noite){const pts=[];for(let i=0;i<300;i++)pts.push(R()*160-80,10+R()*45,-100);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));w.add(new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.45,fog:false})))}
  for(let i=0;i<22;i++){const h=5+(i*7)%11;peca(w,caixaGeo(5,h,3),liso(m.deco),(i-11)*5.5,h/2-1,-88-i%3*3)}
  for(let i=0;i<14;i++){const n=new T.Group(),branco=MAT.nuvem||(MAT.nuvem=new T.MeshBasicMaterial({color:0xffffff,fog:false,transparent:true,opacity:.85}));
   if(['neon','torre','predio','ruina'].includes(m.tipo))break;
   [[0,0,2],[-2,-.3,1.4],[2,-.2,1.5]].forEach(([x,y,l])=>peca(n,esf(l),branco,x,y,0));n.position.set((i%2?1:-1)*(7+i*2.3%18),10+i*7%9,-50-i*4);w.add(n)}
  for(const x of[-3.55,3.55])peca(w,caixaGeo(.45,.25,160),liso(m.faixa),x,.1,-70);
  this.faixas=[];for(let i=0;i<40;i++)this.faixas.push(peca(w,caixaGeo(.12,.16,2),liso(m.faixa),i%2?1:-1,.08,-Math.floor(i/2)*6));
  this.deco=[];for(let i=0;i<24;i++){const g=new T.Group(),s=i%2?1:-1,v=(i*7)%5,t=m.tipo;g.position.set(s*(6+v*.3),0,-Math.floor(i/2)*9);w.add(g);this.deco.push(g);
   const fx=s*4.6-g.position.x;for(let k=0;k<3;k++){const cor=[0xff5fa8,0xffd21f,0x67e8f9][(i+k)%3];peca(g,esf(.28),liso(m.tipo==='pinheiro'?0xffffff:m.tipo==='cacto'?0x8a6a45:0x3fae5a),fx,.2,k*2.4-2);if(!['cacto','ruina','pinheiro'].includes(m.tipo))peca(g,esf(.1),liso(cor),fx,.48,k*2.4-2)}
   if(i%4<2){const px=s*4.3-g.position.x;bloco(g,.15,3.2,.15,0x44445a,px,1.6,4,false);peca(g,esf(.25),liso(m.faixa),px,3.3,4)}
   if(t==='palmeira'){bloco(g,.45,3.2,.45,0x9a6b3a,0,1.6,0,false);for(let k=0;k<6;k++){const f=peca(g,esf(.6),liso(m.deco),Math.cos(k)*.85,3.3,Math.sin(k)*.85);f.scale.set(1.7,.25,.6);f.rotation.y=-k}peca(g,esf(.28),liso(0x7a4a1f),.2,3.05,.2)}
   else if(t==='arvore'){bloco(g,.6,2,.6,0x6e4525,0,1,0,false);peca(g,esf(1.3),liso(m.deco),0,2.8,0);peca(g,esf(.8),liso(m.deco),.3,3.9,0)}
   else if(t==='pinheiro'){bloco(g,.5,1,.5,0x6e4525,0,.5,0,false);[1.4,1.05,.7].forEach((l,k)=>peca(g,cil(0,l,1.4,10),liso(k===2?0xffffff:m.deco),0,1.6+k*.75,0))}
   else if(t==='cacto'){const h=2+v*.4;bloco(g,.7,h,.7,m.deco,0,h/2,0);bloco(g,.6,.4,.5,m.deco,-.6,1.2,0);bloco(g,.4,1,.5,m.deco,-.9,1.8,0)}
   else{const h=4+v*1.4,luz=t==='neon'?0xff2ee6:t==='torre'?0x2ef2ff:t==='ruina'?0x111111:0xbba860;
    bloco(g,3,h,3,m.deco,s,h/2,0,true,luz);
    if(t==='torre'||t==='neon')bloco(g,.2,2,.2,luz,s,h+1,0,false);
    if(t==='ruina')bloco(g,1.2,1,1.2,m.deco,s*.6,h+.5,.6)}}
  const n=m.tipo==='pinheiro'?400:m.tipo==='cacto'?200:['neon','torre','predio'].includes(m.tipo)?80:0,pos=[];
  for(let i=0;i<n;i++)pos.push(R()*24-12,R()*12,R()*-30);
  this.clima=null;if(n){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));this.clima=new T.Points(g,new T.PointsMaterial({color:m.tipo==='cacto'?0xf3d08a:0xffffff,size:.09}));w.add(this.clima)}}
 criar(l,z,tipo,y=0,rampa=false){const g=new T.Group(),m=MAPS[S.map];if(!ADM.obs&&typeof tipo==='number')return;let len=0;
  if(tipo==='m'){const ev=S.evento||1,q=(geo,mt,sy=1)=>{const o=peca(g,geo,mt,0,.9,0);o.scale.y=sy;return o},G=(k,f)=>GEO[k]||(GEO[k]=f());
   if(ev===2){for(const x of[-.18,.18])q(cil(.3,.3,.09,18),liso(0x35e06f)).position.x=x,g.children[g.children.length-1].rotation.x=Math.PI/2}
   else if(ev===4)q(G('gema',()=>new T.OctahedronGeometry(.42)),liso(0x2ea8ff),1.35)
   else if(ev===8){q(G('ico',()=>new T.IcosahedronGeometry(.3)),liso(0xb44cff));q(G('aro8',()=>new T.TorusGeometry(.45,.06,8,24)),liso(0xffd21f))}
   else if(ev===18){const gm=G('rubi',()=>new T.OctahedronGeometry(.25));q(gm,liso(0xff2740),2.2);for(const x of[-.34,.34])q(gm,liso(0xff7a1a),1.3).position.x=x}
   else if(ev===27){const m=MAT.ev27||(MAT.ev27=new T.MeshBasicMaterial({color:0xff0000}));q(G('ico',()=>new T.IcosahedronGeometry(.3)),m);for(const r of[0,1])q(G('aro27',()=>new T.TorusGeometry(.5,.05,8,28)),m).rotation.x=r*Math.PI/2}
   else q(cil(.4,.4,.1,18),liso(0xffd21f)).rotation.x=Math.PI/2}
  else if(tipo===0){bloco(g,1.7,.8,.6,m.obs,0,.4,0);bloco(g,1.72,.15,.62,0xffffff,0,.45,0,false)}
  else if(tipo===1){for(const s of[-.85,.85])bloco(g,.15,2.3,.3,0x555566,s,1.15,0,false);bloco(g,1.85,1,.5,m.obs,0,1.75,0)}
  else if('iepxjq'.includes(tipo)){const c={i:0xff3b3b,e:0x2ef2ff,p:0x84e23c,x:0xb45cff,j:0xff8a00,q:0xffffff}[tipo];peca(g,esf(.35),liso(c),0,1,0);peca(g,GEO.anel||(GEO.anel=new T.TorusGeometry(.55,.07,8,24)),liso(0xffffff),0,1,0)}
  else{len=5;for(const x of[-.45,.45])for(const q of[.6,1.9,3.2,4.4])peca(g,cil(.2,.2,.12),liso(m.obs),x,2.46,-q);if(rampa)peca(g,caixaGeo(1.7,.2,4.64),liso(0xffd21f),0,1.1,2).rotation.x=Math.atan(2.35/4);bloco(g,1.75,2,len,m.obs,0,1.35,-len/2);bloco(g,1.5,.6,.05,0x14203a,0,1.75,.03,false);bloco(g,1.78,.16,len+.02,0xffffff,0,1.12,-len/2,false);bloco(g,1.55,.08,len-.3,0xb8bccb,0,2.38,-len/2,false);bloco(g,.5,.08,.04,0xbfe9ff,-.35,1.9,.07,false);bloco(g,1.9,.22,.25,0x2b2b38,0,.42,0,false);
   for(const x of[-.89,.89])for(const q of[1,2.5,4])bloco(g,.04,.6,.9,0xbfe9ff,x,1.7,-q,false);
   for(const x of[-.75,.75]){for(const q of[.7,4.3])peca(g,cil(.33,.33,.25),liso(0x15151c),x,.33,-q).rotation.z=Math.PI/2;bloco(g,.3,.2,.05,0xfff3a0,x*.7,.75,.04,false)}}
  g.position.set(l*2,y,-z);this.objs.add(g);this.itens.push({m:g,l,z,tipo,len,y,rampa})}
 gerar(z){const livre=Math.floor(R()*3)-1,esp=Math.max(9,this.v*.75);let comp;
  if(this.d>150&&R()<.25){const tipo=R()<.5?0:1;[-1,0,1].forEach(l=>this.criar(l,z,tipo));comp=2}
  else{const n=2+Math.floor(R()*(this.d<300?2:3));
   const outras=[-1,0,1].filter(l=>l!==livre);if(this.nc)outras.splice(Math.floor(R()*2),1);
   for(const l of outras){const trem=R()<.5;
    for(let i=0;i<n;i++)this.criar(l,z+i*(trem?5.2:esp),trem?2:Math.floor(R()*2),0,trem&&!i&&R()<.7);
    if(trem)for(let k=0;k<(this.nc?2:3);k++)this.criar(l,z+1+k*(this.nc?7:3.8),'m',2.4)}
   comp=(n-1)*Math.max(esp,5.2)+5;
   if(this.d>80&&R()<.15)this.criar(livre,z+comp+3,(this.nc?'epj':'eipxjq')[Math.floor(R()*(this.nc?3:6))]);
   for(let i=0;i<(this.nc?3:5);i++)this.criar(livre,z+i*(this.nc?8:3.8),'m')}
  return comp}
 morrer(){if(this.estado==='fim')return;this.estado='fim';if(this.nc)this.parar();this.tremor=.4;Som.bate();Som.faixa=null;navigator.vibrate&&navigator.vibrate(120);
  for(let i=0;i<24;i++){const m=peca(this.objs,caixaGeo(.22,.22,.22),mat(CHARS[S.char].cor),this.x*2,1,0);this.part.push({m,vx:R()*8-4,vy:R()*8,vz:R()*8-4})}
  if(!this.nc&&!this.reviveu&&S.coins>=150){setTimeout(()=>UI.reviver(),700);return}
  this.finalizar()}
 reviver(){S.coins-=150;salvar();this.reviveu=true;this.estado='jogo';Som.faixa='jogo';this.jet=0;
  for(const o of[...this.itens,...this.part])(o.z===undefined||o.z<30)&&this.objs.remove(o.m);this.itens=this.itens.filter(o=>o.z>=30);this.part=[]}
 finalizar(){
  if(admAtivo()){const x=Math.floor(this.d);setTimeout(()=>UI.fim(x,0,false),800);return}
  const d=Math.floor(this.d),k=this.nc?'recNC':'rec',novo=d>(S[k][0]||0);
  if(!this.nc){S.rec=[...S.rec,d].sort((a,b)=>b-a).slice(0,100);S.dono={...S.dono,['d'+d]:S.nome}}S.runs++;S.dist+=d;S.coins+=this.moedas;S.total+=this.moedas;
  S.max=Math.max(S.max,d);const nv=nivelXP();S.xp=(S.xp||0)+d;if(nivelXP()>nv){S.coins+=100*(nivelXP()-nv);setTimeout(()=>aviso('Nível '+nivelXP()+'! Ganhou moedas'),1800)}const ms=missao();if(ms.ok(d,this.moedas,this.pulos)){S.nivel=(S.nivel||0)+1;S.coins+=150;setTimeout(()=>aviso('Missão cumprida: +150 moedas'),900)}salvar();setTimeout(()=>UI.fim(d,this.moedas,this.nc?this.novoTempo:novo),800)}
 update(dt){MAT.ev27&&MAT.ev27.color.setHSL((this.t*.6)%1,1,.55);if(this.mapa!==S.map)this.montar();
  if(this.char!==S.char){this.char=S.char;this.h&&(this.s.remove(this.h),this.h.userData.pintura?.dispose());this.h=heroi(S.char);this.s.add(this.h)}
  const jogo=this.estado==='jogo',menu=this.estado==='menu';
  if(jogo||menu){this.t+=dt;this.v=jogo?Math.min(36,14+this.d/90)*ADM.vel:6;const passo=this.v*dt;this.d+=passo;
   for(const p of this.pisos)p.t.offset.y=(this.d/p.rep)%1;
   for(const f of this.faixas){f.position.z+=passo;if(f.position.z>8)f.position.z-=120}
   for(const g of this.deco){g.position.z+=passo;if(g.position.z>12)g.position.z-=108}
   if(this.clima){const a=this.clima.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*2;a.setY(i,y<0?12:y)}a.needsUpdate=true}
   this.vx+=((this.lane-this.x)*220-this.vx*29)*dt;this.x+=this.vx*dt;
   let f=0;for(const o of this.itens){if(o.tipo!==2||Math.abs(o.l-this.x)>.55)continue;
    const h=o.z<=.8&&o.z+o.len>=-.8?2.4:o.rampa&&o.z>0&&o.z<4?2.4*(1-o.z/4):0;if(h-this.y<1.3)f=Math.max(f,h)}
   this.jet-=dt;if(this.jet>0){this.vy=0;this.y+=(5.5-this.y)*Math.min(1,dt*5)}else{this.vy-=45*dt;this.y+=this.vy*dt}if(this.y<=f){this.y=f;this.vy=0}this.ar=this.y>f+.05;this.base=f;this.coy=this.ar?this.coy-dt:.22;this.buf-=dt;if(this.buf>0&&!this.ar&&jogo)this.saltar();
   this.desl=Math.max(0,this.desl-dt)}
  const alt=this.y,d=this.desl>0;
  if(jogo){if(this.nc&&!this.parou)this.tempo+=dt;if(this.d>this.trecho){this.trecho+=600;S.map=(S.map+1)%MAPS.length;S.mapas.includes(S.map)||S.mapas.push(S.map);aviso('Novo mapa: '+MAPS[S.map].nome)}
   this.prox-=this.v*dt;if(this.prox<=0){this.prox=this.gerar(70)+(this.v*.7+7)/ADM.dif}
   for(const o of this.itens){o.z-=this.v*dt;o.m.position.z=-o.z;if(o.tipo==='m')o.m.rotation.y+=dt*5;
    if(o.tipo==='m'&&this.ima>0&&o.z<8&&o.z>-1){o.fora=true;this.pegar();Som.moeda();continue}
    const ob=typeof o.tipo==='number',mz=ob?.3:this.nc&&o.tipo==='m'?.6:.8;if(ob&&this.jet>-1)continue;if(o.z>mz||o.z+o.len<-mz||Math.abs(o.l-this.x)>(ob||this.nc?.4:.6))continue;
    if('iepxjq'.includes(o.tipo)&&typeof o.tipo==='string'){o.fora=true;const up=k=>((S.up||{})[k]||0)*2;
     if(o.tipo==='q'){const n=(50+Math.floor(R()*6)*50)*(S.evento||1);this.moedas+=n;aviso('🎁 Caixa surpresa: +'+n+' moedas')}if(o.tipo==='j'){this.jet=7+up('j');if(!this.nc)for(let k=0;k<40;k++)this.criar(Math.floor(k/8)%3-1,18+k*4,'m',5.5)}if(o.tipo==='i')this.ima=8+up('i');if(o.tipo==='e')this.escudo=true;if(o.tipo==='p')this.sup=8+up('p');if(o.tipo==='x')this.dobro=10+up('x');Som.moeda();continue}
    if(o.tipo==='m'){if(Math.abs(o.y-alt)<1.3){o.fora=true;this.pegar();Som.moeda()}}
    else if(o.tipo===0?alt<.5:o.tipo===1?!d&&alt<1.9:alt<1.4){if(this.escudo){this.escudo=false;o.fora=true;Som.bate()}else if(!ADM.teste){this.morrer();break}}}
   this.ima=Math.max(0,this.ima-dt);this.sup=Math.max(0,this.sup-dt);this.dobro=Math.max(0,this.dobro-dt);
   this.itens=this.itens.filter(o=>{const some=o.fora||o.z+o.len<-6;if(some)this.objs.remove(o.m);return!some});
   document.getElementById('dist').textContent=Math.floor(this.d)+' m'+(this.nc?'  ⏱ '+relogio(this.tempo)+(this.parou?' parado':''):'  ● '+this.moedas)+(this.escudo?'  🛡️':'')+(this.ima>0?'  🧲 '+Math.ceil(this.ima):'')+(this.sup>0?'  👟 '+Math.ceil(this.sup):'')+(this.dobro>0?'  ✖2 '+Math.ceil(this.dobro):'')+(this.jet>0?'  🚀 '+Math.ceil(this.jet):'')}
  if(this.estado!=='pausa')for(const q of this.part){q.vy-=18*dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;q.m.rotation.x+=dt*6}
  const h=this.h,{corpo,pernas,bracos}=h.userData,c=Math.sin(this.d*1.3),ar=this.ar,k=menu?0:1;
  const incl=Math.max(-1,Math.min(1,this.vx/7));
  h.visible=this.estado!=='fim';h.position.set(this.x*2,alt+(d||ar||menu?0:Math.abs(incl)*.18),0);
  h.rotation.set(0,menu?Math.PI+Math.sin(this.t)*.5:-incl*.45,menu?0:-incl*.28);
  const ras=d?Math.min(1,(.65-this.desl)/.1+.3,this.desl/.1+.3):0,giro=d?1.25*ras:-.14*k;corpo.scale.setScalar(1);corpo.rotation.x=giro;
  corpo.position.set(0,d?.9-.52*ras:.9+(ar||menu?0:Math.abs(c)*.12),0);
  pernas.forEach((m,n)=>{const f=n?c:-c;m.q.rotation.x=d?(n?.35:1.1)*ras:ar?(n?1.1:-.3):f*.95*k;m.j.rotation.x=d?(n?0:-1.9)*ras:ar?-1.3:-(.2+Math.max(0,-f)*1.3)*k});
  h.userData.anima&&h.userData.anima(this.t,!menu,this.lane-this.x);
  bracos.forEach((m,n)=>{const f=n?-c:c;m.q.rotation.x=d?(n?-1.9:-.9)*ras:ar?2.4:f*k;m.q.rotation.z=(n?1:-1)*(.15+Math.abs(incl)*.7);m.j.rotation.x=d||ar?.3:1.2*k+.1});
  this.sombra.position.x=this.x*2;this.sombra.position.y=(this.base||0)+.03;
  this.tremor=Math.max(0,this.tremor-dt);
  if(menu){this.cam.position.set(0,1.8,3.7);this.cam.lookAt(0,.7,0)}
  else{this.cam.position.set(this.x*1.2+(R()-.5)*this.tremor,4.1+this.y*.7+(R()-.5)*this.tremor,5.8);this.cam.lookAt(this.x*1.2,1.3+this.y*.6,-6)}
  this.fita();this.palco.visible=this.anel.visible=menu;this.anel.scale.setScalar(1+Math.sin(this.t*3)*.04);this.r.render(this.s,this.cam)}
}
