// cores: céu topo, céu base, chão, pista, faixa, decoração, obstáculo
const MAPS=[
['Cidade moderna',0x4aa8ff,0xbfe4ff,0x7a8190,0x3a3f4b,0xffffff,0x8d6cab,0xe8533f,'predio'],
['Cidade futurista',0x0b1e4a,0x2bb3c0,0x233a5e,0x17233d,0x2ef2ff,0x4d6fa8,0x9b5cff,'torre'],
['Floresta',0x6cc9a0,0xd9f5c8,0x3f8f45,0x8a6a45,0xe9d29a,0x1f6b34,0x6e4525,'arvore'],
['Deserto',0xff9a56,0xffe0a3,0xe0b060,0xb98a50,0xfff0c8,0x3f8a55,0xa5532f,'cacto'],
['Neve',0x8fb4dd,0xeef6ff,0xf2f8ff,0x9db4cc,0xffffff,0x2f6655,0x4fa3d9,'pinheiro'],
['Cidade abandonada',0x4b4a44,0xa69a7a,0x55564a,0x3b3a36,0xc2a64a,0x6b665c,0x8a5a3a,'ruina'],
['Mundo neon',0x050010,0x3a0066,0x10002b,0x08001a,0xff2ee6,0x00ffd0,0x39ff14,'neon'],
['Metrópole noturna',0x03061a,0x27305e,0x1b1f30,0x12141f,0xffc83d,0x252b4a,0xd93a5b,'predio'],
['Praia tropical',0x00a8ff,0x9ff3ff,0xffd873,0xc9955a,0xffffff,0x12b84a,0xff5a5f,'palmeira'],
['Vulcão',0x2a0505,0xff5a1f,0x3a2320,0x1f1412,0xffb000,0x4a2a24,0xe02d12,'ruina'],
['Terra dos doces',0xff8ad8,0xffe3f6,0x8ff0c8,0xb46be0,0xffffff,0xff4fa8,0xffb627,'arvore'],
['Espaço sideral',0x02010a,0x1c0b4a,0x2b2545,0x14102b,0x00e5ff,0x3b2d72,0xff2e97,'torre'],
['Outono',0xff9f43,0xffe8b0,0xb8792f,0x6e4f3a,0xfff1c9,0xe0521b,0x8c3b22,'arvore'],
['Reino de gelo',0x1746a2,0x9fe8ff,0xdff8ff,0x67b7d9,0xffffff,0x2bb8d6,0x5a6cf0,'pinheiro'],
['Jardim das cerejeiras',0x7ec8ff,0xffe4f0,0x9bd67a,0xa98f8f,0xffffff,0xff8fc4,0xc0392b,'arvore'],
['Cânion vermelho',0x3f8efc,0xffd2a8,0xc8613a,0x8c3f28,0xffe0b0,0xa84a2c,0x5b2a1c,'cacto'],
['Cyberpunk',0x0a0018,0xff2e88,0x1a1030,0x0d0820,0xfcee0a,0x2a1650,0x00f0ff,'neon'],
['Pântano sombrio',0x0f1f1a,0x5a8f5a,0x2f4a2a,0x3b3022,0x9dff6a,0x1f3a22,0x6a4a2a,'ruina'],
['Cidade dourada',0xff8c1a,0xfff0b0,0xd8a828,0x7a5a12,0xffffff,0xf2c230,0xb0301a,'predio'],
['Aurora boreal',0x04102a,0x1fd6a0,0xcfeaf5,0x34506e,0x7dffd4,0x1d5a66,0x7a4ae0,'pinheiro']
].map(a=>({nome:a[0],top:a[1],base:a[2],chao:a[3],pista:a[4],faixa:a[5],deco:a[6],obs:a[7],tipo:a[8]}));
const CHARS=(()=>{const n='Rafa Duda Leo Bia Caio Nina Theo Lara Davi Mel Igor Yara Enzo Luna Kauã'.split(' '),
 a='Grafite Skate Turbo Flash Neon Pixel Rima Trilho Spray Vento Beat Raio Salto Drift Nitro Eco Onda Faísca Zum Pulo'.split(' '),
 esp='Gato Cão Coelho Urso Raposa Panda Sapo Porco Leão Coala'.split(' '),
 pelos=[[0xf59a3c,0x8f929e,0xf2e6d8],[0xc98d55,0x8a5a36,0xe8d5b5],[0xf4f4f8,0xd8b99a,0xb9bccb],[0x9a6238,0x6b4228,0xc9995f],[0xf0701f,0xd9531e,0xb9c4d6],
  [0xf7f7fa,0xf7f7fa,0xeee3d3],[0x6fce3f,0x2fae7a,0xa8d83a],[0xffa9c0,0xf58cab,0xffc4b0],[0xf2b441,0xe09a2c,0xf7cf72],[0xa7adba,0x8b93a3,0xc2c6cf]],
 roupa=[0x22d3ee,0xff5fa8,0x84e23c,0xff6a1f,0x6d5bd0,0xffcc22,0xe3394a,0x1fb28a,0x3b82f6,0xf5f5f5,0x2b2b38,0xb45cff],calca=[0x27346b,0x2b2b33,0x5b3f9e,0x2f4a2f,0x7a5230];
 const lista=Array.from({length:300},(_,i)=>({nome:esp[i%10]+' '+n[i%15]+' '+a[Math.floor(i/15)],preco:i?30+i*5:0,especie:i%10,pele:pelos[i%10][Math.floor(i/10)%3],
  cor:roupa[(i*7)%12],calca:calca[Math.floor(i/60)],det:roupa[(i*7+5)%12],estilo:Math.floor(i/3)%10,mochila:i%3===0}));
 [['Raposa','Verde',0x22ff88,1e7,4],['Gato','Azul',0x2e8bff,1.5e7,0],['Leão','Roxo',0xb44cff,2e7,8]].forEach(([an,nm,c,preco,especie])=>lista.push({nome:an+' Galáxia '+nm,admin:true,preco,especie,pele:0x0a0618,cor:c,calca:c,det:c,gal:c,estilo:0}));
 lista.push({nome:'Coelho RGB',admin:true,rgb:true,preco:1e9,especie:2,pele:0x08080c,cor:0xff2e97,calca:0x08080c,det:0xff2e97,gal:0xff0044,estilo:0});
  [['Anjo Celestial','anjo',0xffdbac,0xfff2c0,0xf0f0ff,0xffd21f,0xffe08a],['Demônio Infernal','demonio',0xc22b36,0x1a0a10,0x2a060c,0xff3b1f,0x1a0a10],['Guerreiro Fênix','fogo',0xc68642,0x8a1a0a,0x3a0d05,0xffd21f,0xff5a00],
  ['Mago do Gelo','gelo',0xffdbac,0x2f8fd8,0x1c4f8a,0xffffff,0xeaf8ff],['Herói Trovão','raio',0x8d5524,0x23235c,0x15153a,0x4ab8ff,0xfff200],['Meio Anjo Meio Demônio','metade',0xffdbac,0xf5f5ff,0xf0f0ff,0xffd21f,0xfff0b8]]
  .forEach(([nome,vfx,pele,cor,calca,det,cabelo])=>lista.push({nome,vfx,especie:-1,pele,cor,calca,det,cabelo,admin:true,preco:5e7,estilo:0}));
 return lista})();
const CONQ=[
['Primeiros passos','Corra 500 m',s=>s.max>=500],['Maratonista','Corra 2000 m',s=>s.max>=2000],
['Cofre cheio','Junte 200 moedas no total',s=>s.total>=200],['Sem trocados','500 m no modo NO COIN',s=>s.nc>=500],
['Turista','Jogue nos 8 mapas',s=>s.mapas.length>=8]];
CONQ.push(['Lenda','Corra 5000 m',s=>s.max>=5000],['Colecionador','Tenha 10 personagens',s=>s.owned.length>=10],['Ricaço','Junte 10000 moedas no total',s=>s.total>=10000],['Fugitivo','30 s no NO COIN',s=>(s.tempos[0]||0)>=30]);
const nivelXP=()=>Math.floor(Math.sqrt((S.xp||0)/200))+1;
const PADRAO={coins:0,total:0,max:0,nc:0,runs:0,dist:0,mapas:[],owned:[0],char:0,map:0,rec:[],recNC:[],tempos:[],up:{},xp:0,rastro:0,rastros:[0],codigos:[],teclas:0,nome:'',dono:{},conq:[],musica:.5,sfx:.8,tutorial:false};
let S={...PADRAO};
try{S={...PADRAO,...JSON.parse(localStorage.getItem('runner')||'{}')}}catch(e){}
function salvar(){try{localStorage.setItem('runner',JSON.stringify(S))}catch(e){}}
