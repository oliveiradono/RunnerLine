// áudio sintetizado (sem arquivos para baixar)
const Som={ctx:null,faixa:'menu',n:0,
 iniciar(){if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C();setInterval(()=>this.passo(),160)}if(this.ctx.state==='suspended')this.ctx.resume()},
 nota(f,d,v,tipo='square',fim){if(!this.ctx||v<=0)return;const c=this.ctx,o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
  o.type=tipo;o.frequency.setValueAtTime(f,t);if(fim)o.frequency.exponentialRampToValueAtTime(fim,t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d)},
 passo(){if(!this.faixa||document.hidden)return;const i=this.n++,jogo=this.faixa==='jogo';
  if(!jogo&&i%2)return;
  const mel=jogo?[330,392,494,392,440,523,494,392]:[262,330,392,330,220,262,330,262];
  this.nota(mel[(jogo?i:i/2)%8],.15,.07*S.musica,jogo?'square':'triangle');
  if(i%4===0)this.nota(jogo?(i%16<8?82:110):65,.3,.18*S.musica,'triangle')},
 pulo(){this.nota(300,.18,.2*S.sfx,'square',700)},desliza(){this.nota(400,.2,.15*S.sfx,'sawtooth',120)},
 moeda(){this.nota(990,.09,.1*S.sfx,'square',1500)},bate(){this.nota(180,.5,.35*S.sfx,'sawtooth',40)},botao(){this.nota(600,.06,.12*S.sfx)}};
