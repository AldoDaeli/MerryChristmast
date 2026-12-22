/* Christmas 2027 – 3D snow globe, cabin, greeting card and music box (three.js r147) */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let rnd=mul(7);

/* ===== dates ===== */
const now=new Date(),day0=new Date(now.getFullYear(),now.getMonth(),now.getDate());
let xm=new Date(now.getFullYear(),11,25);if(day0>xm)xm=new Date(now.getFullYear()+1,11,25);
const ny=new Date(now.getFullYear()+1,0,1),dd=a=>Math.round((a-day0)/864e5);


/* ===== card content ===== */
const card=()=>({to:'Ella',from:'Elly',msg:"Merry Christmas! Thank you for being such an amazing friend this year, for all the laughs, the random chats, and for always being there when it counted. I hope your Christmas is full of good food, cozy moments, and people who make you smile. May the new year bring you lots of good news, fun adventures, and every dream you are working toward. Can't wait to make more great memories together. Happy New Year 2027!"});

/* ===== audio ===== */
let ac,master,wet;
const vol=()=>.6;
const audio=()=>{if(ac){if(ac.state==='suspended')ac.resume();return ac}
 ac=new(window.AudioContext||window.webkitAudioContext)();
 const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);
 master=ac.createGain();master.gain.value=vol();master.connect(comp);
 const cv=ac.createConvolver(),len=ac.sampleRate*2.6|0,b=ac.createBuffer(2,len,ac.sampleRate);
 for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2)}
 cv.buffer=b;wet=ac.createGain();wet.gain.value=.32;wet.connect(cv);cv.connect(master);return ac};
const pluck=(t,m,v=1)=>{const f=440*2**((m-69)/12),d=clamp(2.8-(m-60)*.06,.8,2.8),g=ac.createGain();
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2*v,t+.003);g.gain.exponentialRampToValueAtTime(.0004,t+d);g.connect(master);g.connect(wet);
 [[1,1,d],[2,.16,d*.45],[4.16,.06,.16],[6.9,.035,.07]].forEach(([r,a,q])=>{const o=ac.createOscillator(),og=ac.createGain();o.frequency.value=f*r;og.gain.setValueAtTime(a,t);og.gain.exponentialRampToValueAtTime(.0004,t+q);o.connect(og);og.connect(g);o.start(t);o.stop(t+d+.05)})};
const bell=(v=1,f=1318,t)=>{audio();t=t??ac.currentTime;const g=ac.createGain();g.connect(master);g.connect(wet);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16*v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+1.8);
 [[1,1],[2.76,.4],[5.4,.2],[8.93,.08]].forEach(([r,a])=>{const o=ac.createOscillator(),og=ac.createGain();o.frequency.value=f*r;og.gain.value=a;o.connect(og);og.connect(g);o.start(t);o.stop(t+1.9)})};
const jingle=()=>{audio();const t=ac.currentTime;[[1568,0],[1318,.12],[1760,.22],[1568,.36]].forEach(([f,d],i)=>bell(.7-i*.1,f,t+d+Math.random()*.03))};
let clickBuf;
const ratchet=()=>{audio();if(!clickBuf){const n=ac.sampleRate*.03|0;clickBuf=ac.createBuffer(1,n,ac.sampleRate);const d=clickBuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,6)}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=clickBuf;f.type='bandpass';f.frequency.value=3200+Math.random()*800;g.gain.value=.5;s.connect(f);f.connect(g);g.connect(master);s.start()};

/* ===== songs (all public domain) ===== */
const NM={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midi=s=>{const m=s.match(/^([A-G])(#|b)?(\d)$/);return 12*(+m[3]+1)+NM[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)};
const seq=(str,v)=>{let t=0;const out=[];str.trim().split(/\s+/).forEach(k=>{const[n,d]=k.split(':');if(n!=='r')out.push({t,m:midi(n),v});t+=+d});return{out,len:t}};
const B6={C:'C4:3 G3:3',G:'G3:3 D4:3',F:'F3:3 C4:3'},B4={C:'C4:2 G3:2',F:'F3:2 C4:2',D:'D4:2 A3:2',G:'G3:2 D4:2'};
const SONGS=[
 {name:'Silent Night',sub:'Franz Xaver Gruber',bpm:150,mel:'G5:3 A5:1 G5:2 E5:6 G5:3 A5:1 G5:2 E5:6 D6:4 D6:2 B5:6 C6:4 C6:2 G5:6 A5:4 A5:2 C6:3 B5:1 A5:2 G5:3 A5:1 G5:2 E5:6 A5:4 A5:2 C6:3 B5:1 A5:2 G5:3 A5:1 G5:2 E5:6 D6:4 D6:2 F6:3 D6:1 B5:2 C6:6 E6:6 C6:3 G5:1 E5:2 G5:3 F5:1 D5:2 C5:12',
  bass:'CCCCGGCCFFCCFFCCGGCCCGCC'.split('').map(c=>B6[c]).join(' '),gap:4},
 {name:'Jingle Bells',sub:'James Lord Pierpont',bpm:138,mel:'E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2 E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 G5:1 G5:1 F5:1 D5:1 C5:4',
  bass:'CCCCFCDGCCCCFCGC'.split('').map(c=>B4[c]).join(' '),gap:2},
 {name:'We Wish You a Merry Christmas',sub:'English folk carol',bpm:128,mel:'D5:1 G5:1 G5:.5 A5:.5 G5:.5 F#5:.5 E5:1 E5:1 E5:1 A5:1 A5:.5 B5:.5 A5:.5 G5:.5 F#5:1 D5:1 D5:1 B5:1 B5:.5 C6:.5 B5:.5 A5:.5 G5:1 E5:1 D5:.5 D5:.5 E5:1 A5:1 F#5:1 G5:3',
  bass:'r:1 G3:3 C4:3 A3:3 D4:3 B3:3 E4:3 C4:1.5 D4:1.5 G3:3',gap:2},
 {name:'Deck the Halls',sub:'Welsh melody',bpm:120,mel:'G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2 G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2 D5:1.5 E5:.5 F5:1 D5:1 E5:1.5 F5:.5 G5:1 D5:1 E5:.5 F#5:.5 G5:1 A5:.5 B5:.5 C6:1 B5:1 A5:1 G5:2 G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5 E5:1 D5:1 C5:2',
  bass:'C4:2 G3:2 C4:2 G3:2 G3:2 C4:2 G3:2 C4:2 C4:2 G3:2 C4:2 G3:2 G3:2 C4:2 G3:2 C4:2 G3:2 D4:2 C4:2 G3:2 D4:2 A3:2 G3:2 D4:2 C4:2 G3:2 C4:2 G3:2 F3:2 C4:2 G3:2 C4:2',gap:2}
].map(s=>{const a=seq(s.mel,1),b=seq(s.bass,.5);s.notes=[...a.out,...b.out].sort((x,y)=>x.t-y.t);s.L=Math.max(a.len,b.len)+s.gap;return s});
const PITCH=[...new Set(SONGS.flatMap(s=>s.notes.map(n=>n.m)))].sort((a,b)=>a-b);

/* ===== music box engine ===== */
const M={song:0,play:false,pos:0,ni:0,loop:0,last:0,rate:0,tension:.7,windLeft:0,vis:[],onSong:()=>{},onPluck:()=>{}};
const speed=()=>M.tension>.14?1:Math.max(.3,M.tension/.14);
const setPlay=on=>{if(on){audio();if(M.tension<=.01){M.onEmpty();return}M.last=ac.currentTime}M.play=on};
const pickSong=i=>{M.song=i;M.pos=0;M.ni=0;M.loop=0;M.onSong(i)};
M.onEmpty=()=>{};
setInterval(()=>{
 if(!ac||!M.play){if(ac)M.last=ac.currentTime;return}
 const now=ac.currentTime,dt=Math.min(now-M.last,.2);M.last=now;while(M.vis.length>120)M.vis.shift();
 M.tension=Math.max(0,M.tension-dt*.0075);
 if(M.tension<=0){setPlay(false);return}
 const s=SONGS[M.song];M.rate=s.bpm/60*speed();M.pos+=dt*M.rate;
 const look=.18*M.rate;
 while(M.loop*s.L+s.notes[M.ni].t<M.pos+look){const n=s.notes[M.ni],at=Math.max(now,now+(M.loop*s.L+n.t-M.pos)/M.rate);pluck(at,n.m,n.v);M.vis.push([at,PITCH.indexOf(n.m)]);if(++M.ni>=s.notes.length){M.ni=0;M.loop++}}
},25);

/* ===== layout & routes ===== */
const VIEWS=['globe','house'];let wantFocus=null;
let route='globe',layoutSoon=()=>{};
const go=()=>{let h=location.hash.slice(1);if(h==='card'||h==='music'){wantFocus=h==='card'?'card':'music';h='house'}route=VIEWS.includes(h)?h:'globe';
 $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+route));
 $$('nav a').forEach(a=>a.getAttribute('href')==='#'+route?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 onRoute();layoutSoon()};
let onRoute=()=>{};
addEventListener('hashchange',go);

/* ===== 3D ===== */
const T=window.THREE;
if(!T){$('#load').textContent='The 3D scene could not be loaded in this browser.';go()}
else try{start()}catch(e){console.error(e);$('#load').textContent='This device cannot display the 3D scene.';go()}

function start(){
 T.ColorManagement.legacyMode=false;
 const syncTheme=()=>document.body.classList.toggle('light',route==='globe'&&!MOOD.night);
 const MOOD={night:false},COARSE=matchMedia('(pointer: coarse)').matches,SH=COARSE?1024:2048;
 const cvEl=$('#gl'),R=new T.WebGLRenderer({canvas:cvEl,antialias:true,powerPreference:'high-performance'});
 R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
 const cam=new T.PerspectiveCamera(30,1,.05,80),tanV=Math.tan(15*Math.PI/180);
 const ANI=R.capabilities.getMaxAnisotropy();

 /* --- helpers --- */
 const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
 const tex=(c,srgb=true,rep)=>{const t=new T.CanvasTexture(c);if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=ANI;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t};
 const noise=(x,w,h,a,cell)=>{const s=cvs(Math.ceil(w/cell),Math.ceil(h/cell),(c,W,H)=>{const d=c.createImageData(W,H);for(let i=0;i<d.data.length;i+=4){const v=rnd()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}c.putImageData(d,0,0)});x.save();x.globalAlpha=a;x.globalCompositeOperation='overlay';x.drawImage(s,0,0,w,h);x.restore()};
 const std=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.8},o));
 const phys=(c,o={})=>new T.MeshPhysicalMaterial(Object.assign({color:c,roughness:.8},o));
 const mesh=(g,m,p=[0,0,0],cast=true)=>{const x=new T.Mesh(g,m);x.position.set(p[0],p[1],p[2]);x.castShadow=cast;x.receiveShadow=true;return x};
 const proxy=(g,p)=>{const m=new T.Mesh(g,new T.MeshBasicMaterial());m.material.visible=false;m.position.set(p[0],p[1],p[2]);return m};
 const rbox=(w,h,d,r=.02)=>{r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);const sh=new T.Shape(),x=w/2-r,y=h/2-r;sh.moveTo(-x,-y);sh.lineTo(x,-y);sh.lineTo(x,y);sh.lineTo(-x,y);sh.lineTo(-x,-y);const g=new T.ExtrudeGeometry(sh,{depth:d-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:3});g.translate(0,0,-(d-2*r)/2);g.computeVertexNormals();return g};
 const ribbon=(pts,w,side,seg=90,cut=0)=>{const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],p[1],p[2])),false,'catmullrom',.5),P=[],U=[],I=[],tg=new T.Vector3(),s=new T.Vector3(),sv=new T.Vector3(side[0],side[1],side[2]);
  for(let i=0;i<=seg;i++){const u=i/seg,p=c.getPointAt(u);c.getTangentAt(u,tg);s.copy(sv).addScaledVector(tg,-sv.dot(tg)).normalize();const k=i===seg?cut*w:0;
   P.push(p.x+s.x*w/2,p.y+s.y*w/2,p.z+s.z*w/2,p.x-s.x*w/2-tg.x*k,p.y-s.y*w/2-tg.y*k,p.z-s.z*w/2-tg.z*k);U.push(u*6,0,u*6,1);if(i<seg){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g};
 const glowTex=tex(cvs(128,128,(x)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.2,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}),false);
 const glow=(col,s,op=1)=>{const m=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:col,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:op,toneMapped:false}));m.scale.set(s,s,1);return m};
 const flakeTex=tex(cvs(64,64,(x)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}),false);
 const bumpTex=tex(cvs(256,256,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);noise(x,w,h,1,1);noise(x,w,h,.6,4)}),false,[6,6]);
 const velvet=(c)=>phys(c,{roughness:.85,sheen:1,sheenRoughness:.42,sheenColor:new T.Color('#b8505f'),bumpMap:bumpTex,bumpScale:.0025,side:T.DoubleSide,envMapIntensity:.4});
 const brass=std('#c9a15c',{metalness:1,roughness:.26,envMapIntensity:1.1}),champ=std('#d8c29a',{metalness:1,roughness:.2,envMapIntensity:1.1}),steel=std('#cdd2d8',{metalness:1,roughness:.2});
 const snowM=std('#f6f4f0',{roughness:.92,envMapIntensity:.6}),needleM=std('#ffffff',{roughness:.88,envMapIntensity:.4});
 const woodC=cvs(1024,512,(x,w,h)=>{x.fillStyle='#4b2a19';x.fillRect(0,0,w,h);for(let i=0;i<240;i++){const y0=rnd()*h,a=3+rnd()*12,f=.003+rnd()*.008,p=rnd()*6;x.beginPath();for(let X=0;X<=w;X+=8){const Y=y0+Math.sin(X*f+p)*a+Math.sin(X*f*3.3+p*2)*a*.25;X?x.lineTo(X,Y):x.moveTo(X,Y)}x.strokeStyle=rnd()<.55?`rgba(24,10,4,${.12+rnd()*.35})`:`rgba(150,90,50,${.06+rnd()*.16})`;x.lineWidth=.6+rnd()*2.6;x.stroke()}noise(x,w,h,.18,2)});
 const woodTex=tex(woodC),woodM=phys('#ffffff',{map:woodTex,roughness:.42,clearcoat:.7,clearcoatRoughness:.22,envMapIntensity:.5});
 const lace=tex(cvs(1024,1024,(x,w)=>{const c=w/2,ring=(n,r,rr)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2;x.beginPath();x.arc(c+Math.cos(a)*r,c+Math.sin(a)*r,rr,0,7);x.fill()}};
   x.fillStyle='#000';x.fillRect(0,0,w,w);x.fillStyle='#fff';x.beginPath();x.arc(c,c,w*.44,0,7);x.fill();ring(60,w*.447,w*.028);
   x.fillStyle='#000';ring(60,w*.452,w*.010);ring(60,w*.418,w*.007);
   for(let k=0;k<5;k++){const r=w*(.2+k*.04),n=Math.round(2*Math.PI*r/(w*.028));ring(n,r,w*(.008+k*.0012))}
   for(let i=0;i<30;i++){const a=i/30*Math.PI*2;x.save();x.translate(c+Math.cos(a)*w*.385,c+Math.sin(a)*w*.385);x.rotate(a);x.beginPath();x.ellipse(0,0,w*.022,w*.009,0,0,7);x.fill();x.restore()}
   x.strokeStyle='#000';x.lineWidth=2;for(let i=0;i<48;i++){const a=i/48*Math.PI*2;x.beginPath();x.moveTo(c+Math.cos(a)*w*.12,c+Math.sin(a)*w*.12);x.lineTo(c+Math.cos(a)*w*.18,c+Math.sin(a)*w*.18);x.stroke()}
   x.fillStyle='#000';ring(16,w*.07,w*.012)}),false);
 const doily=(r)=>{const m=mesh(new T.CircleGeometry(r,96),std('#efe3cc',{alphaMap:lace,alphaTest:.5,roughness:.95,side:T.DoubleSide}),[0,.002,0],false);m.rotation.x=-Math.PI/2;return m};
 const envScene=(warm)=>{const es=new T.Scene();es.add(new T.Mesh(new T.BoxGeometry(14,14,14),new T.MeshBasicMaterial({color:warm,side:T.BackSide})));
  [[-5,5,4,4,3,6],[5,3,-2,3,4,2.4],[0,7,0,7,2,3],[0,-6,0,9,9,.25],[-6,1,-4,2,5,1.6]].forEach(([x,y,z,w,h,k])=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k*.92,k*.8),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)});
  const pm=new T.PMREMGenerator(R),t=pm.fromScene(es,.04).texture;pm.dispose();return t};
 const backdrop=(S,c)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex(c),fog:false,depthWrite:false,toneMapped:false}));m.renderOrder=-10;S.add(m);return m};
 const keyLight=(S,p,i,b=3.4)=>{const k=new T.DirectionalLight('#fff0dc',i);k.position.set(p[0],p[1],p[2]);k.castShadow=true;k.shadow.mapSize.set(SH,SH);Object.assign(k.shadow.camera,{left:-b,right:b,top:b,bottom:-b,near:.5,far:30});k.shadow.bias=-.0004;k.shadow.normalBias=.02;k.shadow.radius=4;S.add(k);S.add(k.target);return k};

 /* --- realistic pine tree built from hundreds of branches --- */
 const barkM=std('#4a3020',{roughness:.95});
 const bGeo=new T.ConeGeometry(.5,1,5);bGeo.rotateZ(-Math.PI/2);bGeo.translate(.5,0,0);
 const pine=(h,seed,snow=1)=>{const rr=mul(seed),g=new T.Group(),r0=h*.36,L=[];
  g.add(mesh(new T.CylinderGeometry(h*.02,h*.035,h*.3,8),barkM,[0,h*.12,0]));
  const W=Math.round(12+h*8);
  for(let i=0;i<W;i++){const f=i/(W-1),y=h*(.14+.8*f),len=r0*(1-f*.93)*(.82+rr()*.32)+h*.025,n=Math.max(5,Math.round(10-f*5));
   for(let k=0;k<n;k++)L.push({y:y+rr()*h*.02,yaw:k/n*6.283+i*.9+rr()*.5,len,dr:.3+rr()*.25+(1-f)*.12})}
  const im=new T.InstancedMesh(bGeo,needleM,L.length),sm=new T.InstancedMesh(bGeo,snowM,L.length),o=new T.Object3D(),c=new T.Color();
  L.forEach((b,i)=>{o.position.set(0,b.y,0);o.rotation.set(0,b.yaw,-b.dr);o.scale.set(b.len,b.len*.3,b.len*.55);o.updateMatrix();im.setMatrixAt(i,o.matrix);
   c.setStyle(`hsl(${140+rr()*14},${30+rr()*16}%,${11+rr()*8}%)`);im.setColorAt(i,c);
   o.position.y=b.y+b.len*.075;o.scale.set(b.len*.78,b.len*.13*snow,b.len*.4);o.updateMatrix();sm.setMatrixAt(i,o.matrix)});
  im.castShadow=sm.castShadow=true;im.receiveShadow=sm.receiveShadow=true;g.add(im);if(snow>0)g.add(sm);
  const top=mesh(new T.ConeGeometry(h*.045,h*.16,6),needleM,[0,h*.97,0]);top.material=std('#1d3a26',{roughness:.9});g.add(top);return g};


 /* --- shared Christmas decorations --- */
 const sprigS=(len,seed,th=.012)=>{const rr=mul(seed),g=new T.Group(),pts=[];for(let i=0;i<6;i++)pts.push(new T.Vector3(i/5*len,.03+Math.sin(i)*.01,(rr()-.5)*.08*i/5));const cv=new T.CatmullRomCurve3(pts);g.add(mesh(new T.TubeGeometry(cv,24,th,6),barkM));
  const nd=new T.CylinderGeometry(.004,.006,1,4);nd.translate(0,.5,0);const n=Math.round(len*260),im=new T.InstancedMesh(nd,needleM,n),o=new T.Object3D(),c=new T.Color(),up=new T.Vector3(0,1,0);
  for(let i=0;i<n;i++){const u=i/n,p=cv.getPointAt(u),tg=cv.getTangentAt(u),sd=(i%2?1:-1),d=new T.Vector3(-tg.z*sd,.35+rr()*.4,tg.x*sd).add(tg.clone().multiplyScalar(.5)).normalize();o.position.copy(p);o.quaternion.setFromUnitVectors(up,d);o.scale.set(1,.11+rr()*.04-u*.03,1);o.updateMatrix();im.setMatrixAt(i,o.matrix);c.setStyle(`hsl(${140+rr()*14},35%,${13+rr()*8}%)`);im.setColorAt(i,c)}
  im.castShadow=true;g.add(im);return g};
 const coneS=()=>{const g=new T.Group(),sc=new T.SphereGeometry(.05,8,6);sc.scale(1,.45,1.2);const n=90,im=new T.InstancedMesh(sc,std('#6b4428',{roughness:.85}),n),o=new T.Object3D();for(let i=0;i<n;i++){const u=i/n,a=i*2.4,y=.02+u*.36,r=.12*Math.sin(Math.PI*Math.min(1,u*1.1+.08));o.position.set(Math.cos(a)*r,y,Math.sin(a)*r);o.rotation.set(0,-a,-.6);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.castShadow=true;g.add(im);g.rotation.z=Math.PI/2;return g};
 const berryS=phys('#a3172a',{roughness:.25,clearcoat:1,clearcoatRoughness:.08});
 const LCOL=['#ff5a4a','#ffd27a','#7ad08a','#fff0d0','#7ab4ff'];
 const lightStr=(par,pts,size,list,step)=>{const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],p[1],p[2])),false,'catmullrom',0.1),n=Math.max(2,Math.round(c.getLength()/step));for(let i=0;i<=n;i++){const g=glow(LCOL[i%5],size,.9);g.position.copy(c.getPointAt(i/n));par.add(g);list.push({g,ph:rnd()*6})}};
 const twinkle=(list,t,k=1)=>{for(const l of list)l.g.material.opacity=(reduce?.9:.35+.65*(.5+.5*Math.sin(t*2.4+l.ph)))*k};
 const caneTex=tex(cvs(256,32,(x,w,h)=>{x.fillStyle='#f7f1e8';x.fillRect(0,0,w,h);x.fillStyle='#b3122a';for(let i=-2;i<16;i++){x.beginPath();x.moveTo(i*20,0);x.lineTo(i*20+9,0);x.lineTo(i*20+25,h);x.lineTo(i*20+16,h);x.fill()}}),true,[10,1]);
 const cane=s=>{const pts=[[0,0,0],[0,0,1.1],[0,0,1.38],[.12,0,1.54],[.26,0,1.5],[.31,0,1.34]].map(p=>new T.Vector3(p[0]*s,p[1]*s,p[2]*s));return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),60,.045*s,12),phys('#ffffff',{map:caneTex,roughness:.22,clearcoat:1}))};
 const bauble=(c,r)=>{const g=new T.Group();g.add(mesh(new T.SphereGeometry(r,32,24),phys(c,{metalness:c==='#d9b46a'?1:.15,roughness:.14,clearcoat:1,envMapIntensity:1.3}),[0,r,0]));const cap=mesh(new T.CylinderGeometry(r*.24,r*.24,r*.32,16),champ,[r*1.08,r,0]);cap.rotation.z=Math.PI/2;g.add(cap);const lp=mesh(new T.TorusGeometry(r*.12,r*.03,6,16),champ,[r*1.3,r,0]);lp.rotation.y=Math.PI/2;g.add(lp);return g};

 /* ================= SCENE 1: SNOW GLOBE ================= */
 const buildGlobe=()=>{
  const S=new T.Scene();S.environment=envScene('#6e5a4c');S.fog=new T.Fog('#a08f82',7,19);
  const bd=backdrop(S,cvs(1024,640,(x,w,h)=>{const g=x.createRadialGradient(w*.36,h*.32,20,w*.5,h*.5,w*.75);g.addColorStop(0,'#d8c8b8');g.addColorStop(.55,'#ab998b');g.addColorStop(1,'#8f7c6f');x.fillStyle=g;x.fillRect(0,0,w,h);const fg=x.createLinearGradient(0,h*.35,0,h*.62);fg.addColorStop(0,'rgba(160,143,130,0)');fg.addColorStop(1,'rgba(160,143,130,1)');x.fillStyle=fg;x.fillRect(0,0,w,h);
   x.globalCompositeOperation='lighter';[[.12,.16],[.3,.1],[.5,.07]].forEach(([p,a])=>{x.save();x.translate(w*p,0);x.rotate(-.5);const gg=x.createLinearGradient(-60,0,60,0);gg.addColorStop(0,'rgba(255,240,220,0)');gg.addColorStop(.5,`rgba(255,240,220,${a})`);gg.addColorStop(1,'rgba(255,240,220,0)');x.fillStyle=gg;x.fillRect(-60,-100,120,h*2.2);x.restore()});for(let i=0;i<34;i++){const X=rnd()*w,Y=rnd()*h*.45,r=8+rnd()*26,c=['255,214,150','255,170,130','255,236,200'][i%3],al=.05+rnd()*.12,gr=x.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,`rgba(${c},${al})`);gr.addColorStop(.8,`rgba(${c},${al*.8})`);gr.addColorStop(1,`rgba(${c},0)`);x.fillStyle=gr;x.beginPath();x.arc(X,Y,r,0,7);x.fill()}noise(x,w,h,.05,1)}));
  const hemi=new T.HemisphereLight('#fff1e0','#4a3a30',.45);S.add(hemi);
  const key=keyLight(S,[-5,7,3.5],2.3,3.2);
  const rim=new T.DirectionalLight('#ffd8b0',.9);rim.position.set(4,3,-4);S.add(rim);
  const fade=tex(cvs(256,256,(x)=>{const g=x.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'#fff');g.addColorStop(.55,'#fff');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,256,256)}),false);
  const floor=mesh(new T.PlaneGeometry(16,16),std('#a6938a',{roughness:.95,alphaMap:fade,transparent:true}),[0,-1.8,0],false);floor.rotation.x=-Math.PI/2;S.add(floor);
  // cream gift box
  const paperT=tex(cvs(512,512,(x,w,h)=>{x.fillStyle='#e2d1bc';x.fillRect(0,0,w,h);noise(x,w,h,.25,1);noise(x,w,h,.12,6)}),true,[2,2]);
  const boxG=rbox(3.4,1.8,3.0,.035);
  const gift=mesh(boxG,std('#ffffff',{map:paperT,roughness:.86,envMapIntensity:.5}),[0,-.9,0]);S.add(gift);
  // snow dust on the box
  {const n=1400,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(rnd()-.5)*3.3;p[i*3+1]=.004;p[i*3+2]=(rnd()-.5)*2.9}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));S.add(new T.Points(g,new T.PointsMaterial({size:.018,map:flakeTex,transparent:true,depthWrite:false,color:'#ffffff'})))}
  const G=new T.Group();S.add(G);
  // globe base: champagne metal
  G.add(mesh(new T.LatheGeometry([[0,0],[.98,0],[1.0,.025],[.985,.06],[.92,.095],[.87,.13],[.865,.3],[.83,.345],[.78,.385],[.74,.42],[0,.42]].map(a=>new T.Vector2(a[0],a[1])),96),champ));
  [.06,.33].forEach(y=>{const t=mesh(new T.TorusGeometry(y<.1?.96:.82,.008,8,96),champ,[0,y,0]);t.rotation.x=Math.PI/2;G.add(t)});
  const velM=velvet('#4a0915');
  G.add(mesh(new T.CylinderGeometry(.876,.876,.15,96,1,true),velM,[0,.215,0]));
  // velvet ribbon and bell
  const bow=new T.Group(),ang=.32;bow.position.set(Math.sin(ang)*.9,.215,Math.cos(ang)*.9);bow.rotation.y=ang;G.add(bow);
  [1,-1].forEach(s=>{bow.add(mesh(ribbon([[0,0,.02],[.1*s,.075,.06],[.26*s,.14,.06],[.4*s,.08,.04],[.37*s,-.045,.04],[.18*s,-.06,.05],[.03*s,-.01,.03]],.16,[0,0,1]),velM));});
  bow.add(mesh(ribbon([[0,0,.03],[.06,-.1,.1],[.1,-.2,.22],[.14,-.213,.45],[.18,-.213,.68],[.2,-.25,.77],[.21,-.5,.8],[.22,-.72,.8]],.15,[1,0,0],90,.6),velM));
  bow.add(mesh(ribbon([[0,0,.03],[-.07,-.12,.1],[-.15,-.2,.25],[-.28,-.213,.42],[-.42,-.213,.55],[-.52,-.213,.62]],.15,[1,0,0],90,.6),velM));
  bow.add(mesh(rbox(.1,.12,.07,.025),velM,[0,0,.05]));
  const bellG=new T.Group();bellG.position.set(0,-.06,.1);bow.add(bellG);
  bellG.add(mesh(new T.LatheGeometry([[0,-.15],[.085,-.15],[.08,-.13],[.058,-.09],[.045,-.05],[.03,-.02],[.012,-.008],[0,-.005]].map(a=>new T.Vector2(a[0],a[1])),40),Object.assign(champ.clone(),{side:T.DoubleSide})));
  bellG.add(mesh(new T.SphereGeometry(.02,12,8),champ,[0,-.155,0]));
  // snowy ground inside the globe
  const gY=(x,z)=>.62+.1*(1-(x*x+z*z)/.76)+.018*Math.sin(x*7)*Math.cos(z*6)+.012*Math.sin(x*13+z*9);
  const gg=new T.RingGeometry(0,.87,128,30);gg.rotateX(-Math.PI/2);{const p=gg.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,gY(p.getX(i),p.getZ(i)));gg.computeVertexNormals()}
  G.add(mesh(gg,snowM,[0,0,0],false));
  G.add(mesh(new T.LatheGeometry([new T.Vector2(.73,.42),new T.Vector2(.8,.5),new T.Vector2(.86,.58),new T.Vector2(.87,gY(.87,0))],96),snowM,[0,0,0],false));
  {const n=900,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*.85,x=Math.cos(a)*r,z=Math.sin(a)*r;p[i*3]=x;p[i*3+1]=gY(x,z)+.004;p[i*3+2]=z}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));G.add(new T.Points(g,new T.PointsMaterial({size:.012,map:flakeTex,transparent:true,depthWrite:false,color:'#ffffff',opacity:.9})))}
  // trees
  [[-.34,-.12,1.0,11],[-.02,-.5,.72,12],[.56,-.38,.5,13],[-.62,.3,.38,14],[-.72,-.3,.5,15],[.3,.58,.3,16]].forEach(([x,z,h,s])=>{const p=pine(h,s);p.position.set(x,gY(x,z)-.02,z);p.rotation.y=rnd()*6;G.add(p)});
  // log cabin
  const hut=new T.Group();hut.position.set(.36,gY(.36,.14)-.01,.14);hut.rotation.y=-.55;G.add(hut);
  {const hb=new T.Mesh(new T.BoxGeometry(.75,.75,.7),new T.MeshBasicMaterial());hb.material.visible=false;hb.position.y=.28;hut.add(hb)}
  const logM=std('#6b4128',{roughness:.85}),W=.44,D=.36,lr=.021,rows=7,H=lr*2+rows*lr*1.85;
  {const lg=new T.CylinderGeometry(lr,lr,1,10);lg.rotateZ(Math.PI/2);const im=new T.InstancedMesh(lg,logM,rows*4),o=new T.Object3D(),c=new T.Color();let k=0;
   for(let i=0;i<rows;i++){const y=lr+i*lr*1.85;[D/2,-D/2].forEach(z=>{o.position.set(0,y,z);o.rotation.set(0,0,0);o.scale.set(W+.08,1,1);o.updateMatrix();im.setMatrixAt(k,o.matrix);c.setStyle(`hsl(24,${38+rnd()*10}%,${22+rnd()*8}%)`);im.setColorAt(k++,c)});
    [W/2,-W/2].forEach(x=>{o.position.set(x,y+lr*.9,0);o.rotation.set(0,Math.PI/2,0);o.scale.set(D+.08,1,1);o.updateMatrix();im.setMatrixAt(k,o.matrix);c.setStyle(`hsl(24,${38+rnd()*10}%,${22+rnd()*8}%)`);im.setColorAt(k++,c)})}
   im.castShadow=im.receiveShadow=true;hut.add(im)}
  hut.add(mesh(new T.BoxGeometry(W-.03,H,D-.03),std('#3b2416'),[0,H/2,0]));
  {const tri=new T.Shape();tri.moveTo(-W/2,0);tri.lineTo(W/2,0);tri.lineTo(0,.2);tri.lineTo(-W/2,0);const tg=new T.ExtrudeGeometry(tri,{depth:D,bevelEnabled:false});tg.translate(0,0,-D/2);hut.add(mesh(tg,logM,[0,H,0]))}
  const rAng=Math.atan2(.2,W/2),rLen=Math.hypot(.2,W/2)+.08;
  [-1,1].forEach(s=>{const roof=mesh(rbox(rLen,.035,D+.14,.012),std('#4a2a1e'),[s*W/4,H+.1+.018,0]);roof.rotation.z=-s*rAng;hut.add(roof);
   const sn=mesh(rbox(rLen+.03,.06,D+.2,.028),snowM,[s*W/4+s*.008,H+.1+.058,0]);sn.rotation.z=-s*rAng;hut.add(sn)});
  for(let i=0;i<5;i++)hut.add(mesh(new T.BoxGeometry(.075,.045,.075),std(`hsl(20,8%,${30+rnd()*14}%)`),[.12,H+.12+i*.045,-.06]));
  hut.add(mesh(rbox(.1,.04,.1,.018),snowM,[.12,H+.12+5*.045,-.06]));
  const winM=new T.MeshBasicMaterial({color:'#ffc477',toneMapped:false});
  const win=mesh(new T.PlaneGeometry(.11,.1),winM,[-.1,.15,D/2+lr+.002],false);hut.add(win);
  const fr=std('#2a170d');[[0,0,.12,.012],[0,0,.012,.11],[0,.056,.13,.014],[0,-.056,.13,.014]].forEach(([x,y,w,h])=>hut.add(mesh(new T.BoxGeometry(w,h,.012),fr,[-.1+x,.15+y,D/2+lr+.006],false)));
  const win2=mesh(new T.CircleGeometry(.032,24),winM,[0,H+.08,D/2+.004],false);hut.add(win2);
  hut.add(mesh(new T.BoxGeometry(.1,.2,.02),std('#3a2010'),[.11,.1,D/2+lr+.004]));
  const glows=[glow('#ffb060',.4,.8),glow('#ffb060',.2,.7),glow('#ffcc88',.14,.9)];glows[0].position.set(-.1,.15,D/2+.07);glows[1].position.set(0,H+.08,D/2+.05);glows[2].position.set(.19,.2,D/2+.06);glows.forEach(g=>hut.add(g));
  hut.add(mesh(new T.SphereGeometry(.014,10,8),new T.MeshBasicMaterial({color:'#ffd9a0',toneMapped:false}),[.19,.2,D/2+.045],false));
  const lamp=new T.PointLight('#ffa24a',1.6,1.4,2);lamp.position.set(-.05,.2,D/2+.25);hut.add(lamp);
  {const dr=mesh(new T.SphereGeometry(.2,24,12),snowM,[-.22,-.05,.16]);dr.scale.set(1,.3,.8);hut.add(dr)}
  // Christmas decorations inside the globe
  const fx=[],bigT=new T.Group();
  [-1,1].forEach(sd=>lightStr(hut,[[sd*(W/2+.06),H+.0,-D/2-.09],[sd*(W/2+.06),H+.0,D/2+.09]],.075,fx,.055));
  lightStr(hut,[[-W/2-.06,H+.005,D/2+.1],[0,H+.225,D/2+.11],[W/2+.06,H+.005,D/2+.1]],.075,fx,.055);
  bigT.position.set(-.34,gY(-.34,-.12)-.02,-.12);G.add(bigT);
  for(let i=0;i<30;i++){const f=i/30,y=1.0*(.18+.74*f),r=.36*(1-f*.93)*.9+.012,a=i*2.3;const g=glow(LCOL[i%5],.055,.9);g.position.set(Math.cos(a)*r,y,Math.sin(a)*r);bigT.add(g);fx.push({g,ph:rnd()*6})}
  {const st=mesh(new T.OctahedronGeometry(.032),std('#f2c35a',{metalness:.7,roughness:.25,emissive:'#9a6a10',emissiveIntensity:1}),[0,1.0,0]);bigT.add(st);const sg=glow('#ffd88a',.16,.9);sg.position.y=1.0;bigT.add(sg);fx.push({g:sg,ph:0})}
  // snowman
  const smn=new T.Group();smn.position.set(-.04,gY(-.04,.5)-.012,.5);smn.rotation.y=.35;G.add(smn);
  [[.075,.065],[.056,.172],[.041,.258]].forEach(([r,y])=>smn.add(mesh(new T.SphereGeometry(r,28,18),snowM,[0,y,0])));
  const coal=std('#141414',{roughness:.45});[[-.014,.268,.036],[.014,.268,.036],[0,.205,.053],[0,.178,.056],[0,.15,.054]].forEach(p=>smn.add(mesh(new T.SphereGeometry(.0058,8,6),coal,p,false)));
  {const n=mesh(new T.ConeGeometry(.008,.045,10),std('#e0701c',{roughness:.6}),[0,.256,.06],false);n.rotation.x=Math.PI/2;smn.add(n)}
  {const sc=mesh(new T.TorusGeometry(.046,.013,8,28),velvet('#8c1424'),[0,.218,0]);sc.rotation.x=Math.PI/2;smn.add(sc);smn.add(mesh(new T.BoxGeometry(.022,.07,.008),velvet('#8c1424'),[.032,.18,.038]))}
  {const hat=new T.Group();hat.position.y=.293;smn.add(hat);hat.add(mesh(new T.CylinderGeometry(.046,.046,.006,24),coal));hat.add(mesh(new T.CylinderGeometry(.028,.03,.048,24),coal,[0,.026,0]));hat.add(mesh(new T.CylinderGeometry(.0305,.0305,.01,24),velvet('#8c1424'),[0,.01,0]))}
  [-1,1].forEach(sd=>{const a=mesh(new T.CylinderGeometry(.003,.004,.11,5),barkM,[sd*.085,.19,0]);a.rotation.z=sd*-1.05;smn.add(a)});
  // lantern & small presents
  const lan=new T.Group();lan.position.set(.74,gY(.74,.3)-.01,.3);G.add(lan);lan.add(mesh(new T.CylinderGeometry(.005,.006,.24,8),coal,[0,.12,0]));lan.add(mesh(new T.BoxGeometry(.035,.045,.035),std('#1d1d1d',{roughness:.4}),[0,.26,0]));
  lan.add(mesh(new T.BoxGeometry(.026,.032,.026),new T.MeshBasicMaterial({color:'#ffcc7a',toneMapped:false}),[0,.26,0],false));const lg=glow('#ffb35a',.16,.9);lg.position.y=.26;lan.add(lg);
  [['#8c1424',-.16,.24,.06],['#2f5a3a',-.09,.3,.045],['#e8dcc4',-.2,.33,.04]].forEach(([c,x,z,sz])=>{const g=new T.Group();g.position.set(x,gY(x,z)-.004,z);g.rotation.y=rnd()*2;G.add(g);g.add(mesh(rbox(sz,sz*.8,sz,.004),std(c,{roughness:.6}),[0,sz*.4,0]));g.add(mesh(new T.BoxGeometry(sz*1.03,sz*.82,sz*.2),champ,[0,sz*.41,0]));g.add(mesh(new T.BoxGeometry(sz*.2,sz*.82,sz*1.03),champ,[0,sz*.41,0]))});
  // chimney smoke
  const smN=36,smP=new Float32Array(smN*3),smA=new Float32Array(smN);for(let i=0;i<smN;i++){smA[i]=rnd();smP[i*3]=.12;smP[i*3+1]=H+.38+smA[i]*.4;smP[i*3+2]=-.06}
  const smG=new T.BufferGeometry();smG.setAttribute('position',new T.BufferAttribute(smP,3));const smoke=new T.Points(smG,new T.PointsMaterial({size:.07,map:flakeTex,transparent:true,depthWrite:false,color:'#d9d2cb',opacity:.28}));hut.add(smoke);
  // decorations on the gift box
  [[-1.25,-1.0,.5,1.0,41],[-1.35,-.85,1.3,.8,42],[-1.2,.95,-.4,.9,43],[1.3,-.95,2.4,.9,44],[1.3,-.95,3.1,.7,45]].forEach(([x,z,r,l,sd])=>{const g=sprigS(l,sd);g.position.set(x,0,z);g.rotation.y=r;S.add(g)});
  [[-1.0,.1,1.18],[1.35,.1,-.45]].forEach(p=>{const c=coneS();c.position.set(p[0],p[1],p[2]);c.rotation.y=rnd()*3;S.add(c)});
  [[-1.28,-.82],[-1.2,-.88],[-1.22,-.76],[1.22,-.86],[1.3,-.8],[-1.12,1.02],[-1.05,.95]].forEach(([x,z])=>S.add(mesh(new T.SphereGeometry(.045,20,14),berryS,[x,.045,z])));
  {const b1=bauble('#d9b46a',.13);b1.position.set(-1.38,0,.32);b1.rotation.y=2.2;S.add(b1);const b2=bauble('#8c1424',.11);b2.position.set(1.4,0,.62);b2.rotation.y=.6;S.add(b2);const b3=bauble('#e9e2d4',.09);b3.position.set(-1.1,0,.6);b3.rotation.y=-1;S.add(b3)}
  {const c=cane(.55);c.position.set(-.55,.025,1.3);c.rotation.y=-1.9;S.add(c)}
  // snowflakes inside the globe
  const C=new T.Vector3(0,1.18,0),N=650,P=new Float32Array(N*3),V=new Float32Array(N*3),ph=new Float32Array(N);
  for(let i=0;i<N;i++){let x,y,z;do{x=(rnd()*2-1)*.95;z=(rnd()*2-1)*.95;y=C.y+(rnd()*2-1)*.95}while(Math.hypot(x,y-C.y,z)>.95||y<gY(x,z));if(rnd()<.5||reduce)y=gY(x,z)+.003;P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z;ph[i]=rnd()*6.28}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(P,3));G.add(new T.Points(sg,new T.PointsMaterial({size:.026,map:flakeTex,transparent:true,depthWrite:false,color:'#ffffff'})));
  // glass
  const glass=mesh(new T.SphereGeometry(1.05,96,64),phys('#ffffff',{transparent:true,opacity:.08,roughness:0,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1.7,depthWrite:false}),[0,C.y,0],false);glass.receiveShadow=false;G.add(glass);
  const fres=new T.Mesh(new T.SphereGeometry(1.053,96,64),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',fragmentShader:'varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-max(dot(vN,vV),0.),3.);gl_FragColor=vec4(1.,.97,.93,f*.5);}'}));fres.position.copy(C);G.add(fres);
  const gProxy=proxy(new T.SphereGeometry(1.12,16,12),[0,C.y,0]);G.add(gProxy);const bProxy=proxy(new T.BoxGeometry(3.4,1.8,3),[0,-.9,0]);S.add(bProxy);
  const spark=glow('#fff6e8',.34,1);S.add(spark);
  const sparkX=tex(cvs(128,128,(x)=>{const g=x.createLinearGradient(0,64,128,64);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,63,128,2);x.save();x.translate(64,64);x.rotate(Math.PI/2);x.fillRect(-64,-1,128,2);x.restore()}),false);
  const star=new T.Sprite(new T.SpriteMaterial({map:sparkX,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false}));star.scale.set(.5,.5,1);S.add(star);
  // light shafts & floating dust
  const shaftT=tex(cvs(64,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-in';const v=x.createLinearGradient(0,0,0,h);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(.3,'rgba(0,0,0,1)');v.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=v;x.fillRect(0,0,w,h)}),false);
  const shafts=[];[[-2.6,.16,1.3],[-1.2,.1,.9],[.6,.07,1.1]].forEach(([x,o,w])=>{const m=new T.Mesh(new T.PlaneGeometry(w,14),new T.MeshBasicMaterial({map:shaftT,color:'#fff0dc',transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,fog:false,toneMapped:false}));m.position.set(x,2,-2.5);m.rotation.z=-.5;m.userData.o=o;shafts.push(m);S.add(m)});
  const mN=260,mp=new Float32Array(mN*3);for(let i=0;i<mN;i++){mp[i*3]=(rnd()-.5)*6;mp[i*3+1]=rnd()*4-1;mp[i*3+2]=(rnd()-.5)*4-1}
  const mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(mp,3));const motes=new T.Points(mg,new T.PointsMaterial({size:.02,map:flakeTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:'#ffe9cc',opacity:.55}));S.add(motes);
  // night mood: dark sky, snowfall outside the globe
  const bdN=backdrop(S,cvs(1024,640,(x,w,h)=>{const g=x.createRadialGradient(w*.3,h*.2,10,w*.5,h*.5,w*.8);g.addColorStop(0,'#3a4660');g.addColorStop(.5,'#1b2234');g.addColorStop(1,'#10141f');x.fillStyle=g;x.fillRect(0,0,w,h);
   const fg=x.createLinearGradient(0,h*.35,0,h*.62);fg.addColorStop(0,'rgba(20,26,38,0)');fg.addColorStop(1,'rgba(20,26,38,1)');x.fillStyle=fg;x.fillRect(0,0,w,h);x.globalCompositeOperation='lighter';
   for(let i=0;i<40;i++){const X=rnd()*w,Y=rnd()*h*.5,r=6+rnd()*26,a=.03+rnd()*.08,gr=x.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,`rgba(255,200,140,${a})`);gr.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=gr;x.beginPath();x.arc(X,Y,r,0,7);x.fill()}noise(x,w,h,.05,1)}));
  bdN.material.transparent=true;bdN.material.opacity=0;bdN.renderOrder=-9;
  const fN=2200,fp=new Float32Array(fN*3),fs=new Float32Array(fN);for(let i=0;i<fN;i++){fp[i*3]=(rnd()-.5)*12;fp[i*3+1]=rnd()*7-2;fp[i*3+2]=(rnd()-.5)*9-1.5;fs[i]=.25+rnd()*.35}
  const fg2=new T.BufferGeometry();fg2.setAttribute('position',new T.BufferAttribute(fp,3));
  const fall=new T.Points(fg2,new T.PointsMaterial({size:.045,map:flakeTex,transparent:true,depthWrite:false,color:'#ffffff',opacity:0,fog:false}));fall.visible=false;S.add(fall);
  const DAY={fog:new T.Color('#a08f82'),floor:new T.Color('#a6938a'),key:new T.Color('#fff0dc'),sky:new T.Color('#fff1e0')},NIGHT={fog:new T.Color('#141a26'),floor:new T.Color('#1c2230'),key:new T.Color('#9db2e0'),sky:new T.Color('#5d6f96')};
  const winOff=new T.Color('#2a2420'),winOn=new T.Color('#ffc477'),envDay=S.environment,envNight=envScene('#151b28');
  // interaction
  let shakeT=0,swing=0,night=false,m=0;
  const shake=()=>{shakeT=.8;swing=1;for(let i=0;i<N;i++){V[i*3]+=(rnd()-.5)*2.2;V[i*3+1]+=.9+rnd()*1.5;V[i*3+2]+=(rnd()-.5)*2.2}jingle()};
  const ICON={moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>'};
  const moodBtn=$('#bMood'),setMood=v=>{night=v;MOOD.night=v;syncTheme();moodBtn.innerHTML=night?ICON.sun:ICON.moon;moodBtn.setAttribute('aria-pressed',night);moodBtn.setAttribute('aria-label',night?'Switch to morning':'Switch to night');if(night)bell(.5,1046)};
  setMood(false);moodBtn.addEventListener('click',()=>setMood(!night));
  const tmp=new T.Vector3();
  return{S,bd,bds:[bd,bdN],rig:{t:new T.Vector3(0,1.12,0),th:0,ph:1.33,R:1,lim:[-1,1,.95,1.5],th0:0,auto:true},hut,click:[[hut,()=>enterHouse()],[gProxy,shake],[bProxy,shake]],
   update(dt,t,rg){
    if(!busy){rg.R=globeR();rg.t.y=globeY()}
    if(shakeT>0){shakeT-=dt;const k=Math.max(shakeT,0)/.8;G.rotation.z=Math.sin(t*34)*.045*k;G.position.y=Math.abs(Math.sin(t*30))*.05*k}else{G.rotation.z=0;G.position.y=0}
    if(swing>.001){swing*=Math.pow(.25,dt);bellG.rotation.z=Math.sin(t*12)*.5*swing}
    const sw=rg.vth*.6;let mv=false;
    for(let i=0;i<N;i++){const j=i*3;let x=P[j],y=P[j+1],z=P[j+2];let air=y>gY(x,z)+.004||V[j+1]>0;
     if(!air&&m>.5&&rnd()<dt*.09){const a=rnd()*6.283,r=Math.sqrt(rnd())*.6;x=Math.cos(a)*r;z=Math.sin(a)*r;y=C.y+.6+rnd()*.25;V[j]=V[j+1]=V[j+2]=0;air=true}
     if(air||Math.abs(sw)>.4){V[j]+=-z*sw*dt;V[j+2]+=x*sw*dt;V[j+1]-=.42*dt;const d=Math.pow(.1,dt);V[j]*=d;V[j+1]*=d;V[j+2]*=d;
      x+=V[j]*dt+Math.sin(t*1.3+ph[i])*.035*dt;y+=V[j+1]*dt;z+=V[j+2]*dt+Math.cos(t*1.1+ph[i])*.035*dt;
      const dx=x,dy=y-C.y,dz=z,r=Math.hypot(dx,dy,dz);if(r>.95){const k=.95/r;x=dx*k;y=C.y+dy*k;z=dz*k;V[j]*=-.3;V[j+1]*=-.3;V[j+2]*=-.3}
      const g=gY(x,z)+.003;if(y<g){y=g;V[j]=V[j+1]=V[j+2]=0}P[j]=x;P[j+1]=y;P[j+2]=z;mv=true}}
    if(mv)sg.attributes.position.needsUpdate=true;
    if(!reduce){const a=mg.attributes.position;for(let i=0;i<mN;i++){let y=a.getY(i)+dt*.04;if(y>3)y=-1;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(t*.3+i)*.0008)}a.needsUpdate=true}
    m+=((night?1:0)-m)*Math.min(1,dt*(reduce?30:1.6));
    const f=reduce?1:.88+.12*Math.sin(t*9)*Math.sin(t*5.3);
    lamp.intensity=2.2*m*f;glows.forEach((g,k)=>{g.visible=m>.02;g.material.opacity=(k?.8:.9)*m*(k?1:f)});winM.color.copy(winOff).lerp(winOn,m);
    S.fog.color.copy(DAY.fog).lerp(NIGHT.fog,m);floor.material.color.copy(DAY.floor).lerp(NIGHT.floor,m);
    key.intensity=2.3-1.8*m;key.color.copy(DAY.key).lerp(NIGHT.key,m);hemi.intensity=.45-.3*m;hemi.color.copy(DAY.sky).lerp(NIGHT.sky,m);rim.intensity=.9-.55*m;
    bdN.material.opacity=m;bdN.visible=m>.01;shafts.forEach(s=>s.material.opacity=s.userData.o*(1-m));motes.material.opacity=.55*(1-m);spark.material.opacity=1-.6*m;star.material.opacity=1-.6*m;
    fall.visible=m>.01;fall.material.opacity=.9*m;twinkle(fx,t,.45+.55*m);lg.material.opacity=.4+.5*m;
    if(!reduce){for(let i=0;i<smN;i++){smA[i]+=dt*.12;if(smA[i]>1)smA[i]-=1;smP[i*3]=.12+Math.sin(smA[i]*5+i)*.03*smA[i];smP[i*3+1]=H+.38+smA[i]*.45;smP[i*3+2]=-.06+smA[i]*.05}smG.attributes.position.needsUpdate=true;smoke.material.opacity=.28*(1-.3*m)}S.environment=m>.5?envNight:envDay;glass.material.envMapIntensity=1.2-.7*m;
    if(fall.visible&&!reduce){const a=fg2.attributes.position;for(let i=0;i<fN;i++){let y=a.getY(i)-dt*fs[i];if(y<-1.8)y+=7;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(t*.6+i)*.0016)}a.needsUpdate=true}
    tmp.set(-.55,.62,.75).normalize();const camDir=cam.position.clone().sub(C).normalize();tmp.add(camDir).normalize().multiplyScalar(1.05).add(C);spark.position.copy(tmp);star.position.copy(tmp);star.material.rotation=t*.1;
   }};
 };

 /* ================= SCENE 2: GREETING CARD ================= */
 const buildCard=()=>{
  const S=new T.Group();
  S.add(doily(2.25));
  // card textures
  const CW=800,CH=1120,paper=(x,base)=>{x.fillStyle=base;x.fillRect(0,0,CW,CH);noise(x,CW,CH,.07,1);const g=x.createRadialGradient(CW/2,CH/2,CH*.25,CW/2,CH/2,CH*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(90,60,30,.16)');x.fillStyle=g;x.fillRect(0,0,CW,CH)};
  const laceEdge=(x,col,hole)=>{const s=28,m=26;x.fillStyle=col;const edge=(n,f)=>{for(let i=0;i<=n;i++)f(i/n)};
   edge(Math.round((CW-2*m)/s),u=>{const X=m+u*(CW-2*m);[m,CH-m].forEach(Y=>{x.beginPath();x.arc(X,Y,s*.42,0,7);x.fill()})});
   edge(Math.round((CH-2*m)/s),u=>{const Y=m+u*(CH-2*m);[m,CW-m].forEach(X=>{x.beginPath();x.arc(X,Y,s*.42,0,7);x.fill()})});
   x.fillStyle=hole;edge(Math.round((CW-2*m)/s),u=>{const X=m+u*(CW-2*m);[m,CH-m].forEach(Y=>{x.beginPath();x.arc(X,Y,4,0,7);x.fill()})});edge(Math.round((CH-2*m)/s),u=>{const Y=m+u*(CH-2*m);[m,CW-m].forEach(X=>{x.beginPath();x.arc(X,Y,4,0,7);x.fill()})});
   x.strokeStyle=col;x.lineWidth=2;x.strokeRect(54,54,CW-108,CH-108);x.setLineDash([2,9]);x.lineCap='round';x.lineWidth=3;x.strokeRect(66,66,CW-132,CH-132);x.setLineDash([])};
  const holly=(x,X,Y,s)=>{x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#2f5a3a';[-1,1].forEach(d=>{x.save();x.rotate(d*.5);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(d*30,-28,d*70,-8);x.quadraticCurveTo(d*34,8,0,0);x.fill();x.restore()});x.fillStyle='#a3202f';[[-8,-6],[6,-8],[0,4]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,8,0,7);x.fill()});x.restore()};
  const cOut=cvs(CW,CH,()=>{}),cGold=cvs(CW,CH,()=>{}),cCal=cvs(CW,CH,()=>{}),cMsg=cvs(CW,CH,()=>{});
  const tOut=tex(cOut),tGold=tex(cGold,false),tCal=tex(cCal),tMsg=tex(cMsg);
  const drawStatic=()=>{
   let x=cOut.getContext('2d');x.fillStyle='#1b3a29';x.fillRect(0,0,CW,CH);noise(x,CW,CH,.12,1);
   x.globalAlpha=.12;x.strokeStyle='#0c2017';x.lineWidth=5;[[150,240,70],[640,880,90],[120,930,50],[660,170,44]].forEach(([X,Y,r])=>{for(let k=0;k<6;k++){x.save();x.translate(X,Y);x.rotate(k*Math.PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-r);x.moveTo(0,-r*.55);x.lineTo(r*.22,-r*.75);x.moveTo(0,-r*.55);x.lineTo(-r*.22,-r*.75);x.stroke();x.restore()}});x.globalAlpha=1;
   x.fillStyle='#b8303f';for(let X=60;X<=CW-60;X+=22){x.beginPath();x.arc(X,60,4,0,7);x.arc(X,CH-60,4,0,7);x.fill()}for(let Y=82;Y<=CH-82;Y+=22){x.beginPath();x.arc(60,Y,4,0,7);x.arc(CW-60,Y,4,0,7);x.fill()}
   x.save();x.translate(150,980);x.rotate(-.08);x.fillStyle='#9e2434';x.fillRect(-90,-46,180,92);x.strokeStyle='#f3dccf';x.setLineDash([5,5]);x.lineWidth=3;x.strokeRect(-80,-37,160,74);x.setLineDash([]);x.fillStyle='#f6e4d6';x.font='42px "Great Vibes"';x.textAlign='center';x.fillText('Merry',0,-3);x.fillText('Christmas',0,32);x.restore();
   x=cGold.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,CW,CH);x.fillStyle='#fff';x.strokeStyle='#fff';x.textAlign='center';
   x.font='170px "Great Vibes"';x.fillText('Merry',CW/2,460);x.fillText('Christmas',CW/2,650);
   x.font="italic 600 52px 'Cormorant Garamond'";x.fillText('and a Happy New Year 2027',CW/2,775);x.lineWidth=2.5;x.beginPath();x.moveTo(CW/2-120,705);x.quadraticCurveTo(CW/2,690,CW/2+120,705);x.stroke();
   x.lineWidth=3;x.strokeRect(96,96,CW-192,CH-192);x.lineWidth=1.5;x.strokeRect(108,108,CW-216,CH-216);
   x.save();x.translate(CW/2,250);x.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?16:42;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();x.restore();
   x=cCal.getContext('2d');paper(x,'#f2e8d6');laceEdge(x,'#e2d3ba','#f2e8d6');x.textAlign='center';x.fillStyle='#4a3424';
   x.font='130px "Great Vibes"';const Y=now.getFullYear();x.fillText('December',CW/2,280);x.font="600 40px 'Cormorant Garamond'";x.fillText(String(Y),CW/2,335);
   const first=new Date(Y,11,1).getDay(),gx=110,gw=(CW-220)/7,gy=420,gh=96;x.font="600 26px 'Cormorant Garamond'";x.fillStyle='#6b5446';['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach((d,i)=>x.fillText(d,gx+gw*(i+.5),gy-18));
   x.strokeStyle='#cdb99c';x.lineWidth=1.5;for(let r=0;r<=6;r++){x.beginPath();x.moveTo(gx,gy+r*gh);x.lineTo(gx+7*gw,gy+r*gh);x.stroke()}for(let c=0;c<=7;c++){x.beginPath();x.moveTo(gx+c*gw,gy);x.lineTo(gx+c*gw,gy+6*gh);x.stroke()}
   x.font="italic 600 46px 'Cormorant Garamond', Georgia, serif";for(let d=1;d<=31;d++){const k=first+d-1,cx=gx+gw*(k%7+.5),cy=gy+gh*(Math.floor(k/7)+.5);
    if(d===25){x.fillStyle='#8c1c2c';x.beginPath();x.arc(cx,cy,34,0,7);x.fill();x.fillStyle='#f8ecdc'}else x.fillStyle='#4a3424';
    if(now.getMonth()===11&&now.getFullYear()===Y&&now.getDate()===d){x.strokeStyle='#b88a3a';x.lineWidth=4;x.beginPath();x.arc(cx,cy,36,0,7);x.stroke()}
    x.fillText(String(d),cx,cy+14)}
   x.font="italic 500 26px 'Cormorant Garamond'";x.fillStyle='#6b5446';x.fillText('Gold ring: today  ·  Red: Christmas Day',CW/2,gy+6*gh+50);holly(x,CW/2,CH-120,.9);
   tOut.needsUpdate=tGold.needsUpdate=tCal.needsUpdate=true};
  const drawMsg=()=>{const x=cMsg.getContext('2d'),c=card(),INK='#14110f',L=110,MW=CW-2*L;paper(x,'#f4ebdb');laceEdge(x,'#e4d5bc','#f4ebdb');x.textAlign='left';x.fillStyle=INK;
   x.font="italic 600 46px Lora, Georgia, serif";x.fillText('Hi '+c.to+'!',L,190);
   let fs=40,lh,lines;for(;;){x.font="500 "+fs+"px Lora, Georgia, serif";lh=fs*1.5;const w=c.msg.split(/\s+/);lines=[];let l='';for(const word of w){const t=l?l+' '+word:word;if(x.measureText(t).width>MW&&l){lines.push(l);l=word}else l=t}if(l)lines.push(l);if(lines.length*lh<640||fs<=24)break;fs-=1}
   lines.forEach((l,i)=>x.fillText(l,L,265+i*lh));
   const sy=Math.max(265+lines.length*lh+40,CH-250);x.font="italic 500 34px Lora, Georgia, serif";x.fillText('Your friend,',L,sy);x.font="600 46px Lora, Georgia, serif";x.fillText(c.from,L,sy+62);holly(x,CW-170,CH-160,.75);tMsg.needsUpdate=true};
  drawStatic();drawMsg();document.fonts?.ready.then(()=>{drawStatic();drawMsg()});
  Promise.all([document.fonts?.load('60px "Great Vibes"'),document.fonts?.load("italic 600 40px 'Cormorant Garamond'"),document.fonts?.load("600 40px 'Cormorant Garamond'"),document.fonts?.load('36px Lora'),document.fonts?.load('italic 600 46px Lora'),document.fonts?.load('600 46px Lora')]).then(()=>{drawStatic();drawMsg()}).catch(()=>{});
  // card: back panel + hinged cover
  const edgeM=std('#efe5d3',{roughness:.9}),CWd=2,CHd=2.8,th=.012;
  const back=new T.Group();S.add(back);
  back.add(mesh(new T.BoxGeometry(CWd,th,CHd),edgeM,[0,th/2,0]));
  const pTop=new T.PlaneGeometry(CWd,CHd);pTop.rotateX(-Math.PI/2);
  back.add(mesh(pTop,std('#ffffff',{map:tMsg,roughness:.88,envMapIntensity:.4}),[0,th+.0006,0],false));
  const hinge=new T.Group();hinge.position.set(-CWd/2,th+.002,0);S.add(hinge);
  const cov=new T.Group();cov.position.x=CWd/2;hinge.add(cov);
  cov.add(mesh(new T.BoxGeometry(CWd,th,CHd),edgeM,[0,th/2,0]));
  cov.add(mesh(pTop.clone(),std('#ffffff',{map:tOut,roughness:.72,envMapIntensity:.5}),[0,th+.0006,0]));
  cov.add(mesh(pTop.clone(),std('#ecc77e',{metalness:1,roughness:.24,alphaMap:tGold,alphaTest:.45,envMapIntensity:2.2,emissive:'#5a3f12',emissiveIntensity:.5}),[0,th+.0012,0],false));
  const pBot=new T.PlaneGeometry(CWd,CHd);pBot.rotateX(-Math.PI/2);pBot.rotateZ(Math.PI);
  cov.add(mesh(pBot,std('#ffffff',{map:tCal,roughness:.88,envMapIntensity:.4}),[0,-.0006,0],false));
  // pine sprigs, pine cone, berries, candle, ribbon
  const sprig=(len,seed)=>{const rr=mul(seed),g=new T.Group(),pts=[];for(let i=0;i<6;i++)pts.push(new T.Vector3(i/5*len,.03+Math.sin(i)*.01,(rr()-.5)*.08*i/5));const cv=new T.CatmullRomCurve3(pts);g.add(mesh(new T.TubeGeometry(cv,24,.012,6),barkM));
   const nd=new T.CylinderGeometry(.004,.006,1,4);nd.translate(0,.5,0);const n=Math.round(len*260),im=new T.InstancedMesh(nd,needleM,n),o=new T.Object3D(),c=new T.Color(),up=new T.Vector3(0,1,0);
   for(let i=0;i<n;i++){const u=i/n,p=cv.getPointAt(u),tg=cv.getTangentAt(u),side=(i%2?1:-1),d=new T.Vector3(-tg.z*side,.35+rr()*.4,tg.x*side).add(tg.clone().multiplyScalar(.5)).normalize();o.position.copy(p);o.quaternion.setFromUnitVectors(up,d);o.scale.set(1,.11+rr()*.04-u*.03,1);o.updateMatrix();im.setMatrixAt(i,o.matrix);c.setStyle(`hsl(${140+rr()*14},35%,${13+rr()*8}%)`);im.setColorAt(i,c)}
   im.castShadow=true;g.add(im);return g};
  [[1.05,-1.4,-.4,1.2,1],[1.1,-1.35,-1.1,1.0,2],[.95,-1.45,.35,.9,3],[-1.15,1.55,2.6,1.0,4],[-1.05,1.45,3.3,.8,5]].forEach(([x,z,r,l,s])=>{const g=sprig(l,s);g.position.set(x,0,z);g.rotation.y=r;S.add(g)});
  const cone=new T.Group();{const sc=new T.SphereGeometry(.05,8,6);sc.scale(1,.45,1.2);const n=90,im=new T.InstancedMesh(sc,std('#6b4428',{roughness:.85}),n),o=new T.Object3D();for(let i=0;i<n;i++){const u=i/n,a=i*2.4,y=.02+u*.36,r=.12*Math.sin(Math.PI*Math.min(1,u*1.1+.08));o.position.set(Math.cos(a)*r,y,Math.sin(a)*r);o.rotation.set(0,-a,-.6);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.castShadow=true;cone.add(im)}
  cone.rotation.z=Math.PI/2;cone.position.set(.3,.12,1.95);S.add(cone);
  const berryM=phys('#a3172a',{roughness:.25,clearcoat:1,clearcoatRoughness:.08});[[1.3,-1.15],[1.36,-1.08],[1.25,-1.05],[-1.3,1.3],[-1.22,1.36]].forEach(([x,z])=>S.add(mesh(new T.SphereGeometry(.045,20,14),berryM,[x,.045,z])));
  const candle=new T.Group();candle.position.set(-1.85,0,-2.05);S.add(candle);
  candle.add(mesh(new T.CylinderGeometry(.16,.16,.7,40),std('#f1e6d2',{roughness:.6,emissive:'#ffb070',emissiveIntensity:.05}),[0,.35,0]));
  candle.add(mesh(new T.CylinderGeometry(.005,.005,.05,6),std('#222'),[0,.72,0]));
  const flame=glow('#ffb35a',.2,1);flame.position.set(0,.79,0);flame.scale.set(.09,.2,1);candle.add(flame);const halo=glow('#ff9c40',.9,.35);halo.position.set(0,.8,0);candle.add(halo);
  const cl=new T.PointLight('#ffaa55',1.2,4,2);cl.position.set(0,.95,0);candle.add(cl);
  candle.add(mesh(new T.CylinderGeometry(.3,.32,.04,40),champ,[0,.02,0]));
  const velM=velvet('#4a0915'),bow=new T.Group();bow.position.set(.4,.02,-1.62);bow.rotation.set(-Math.PI/2+.08,0,.15);S.add(bow);
  [1,-1].forEach(s=>bow.add(mesh(ribbon([[0,0,.02],[.1*s,.075,.06],[.26*s,.14,.05],[.37*s,.08,.03],[.34*s,-.035,.03],[.18*s,-.05,.04],[.03*s,-.01,.03]],.14,[0,0,1]),velM)));
  bow.add(mesh(ribbon([[0,0,.02],[.05,-.15,.02],[.12,-.35,.01],[.2,-.55,.01]],.14,[0,0,1],60,.6),velM));bow.add(mesh(ribbon([[0,0,.02],[-.06,-.14,.02],[-.16,-.33,.01],[-.28,-.5,.01]],.14,[0,0,1],60,.6),velM));
  bow.add(mesh(rbox(.1,.12,.06,.025),velM,[0,0,.04]));
  const bel=mesh(new T.LatheGeometry([[0,-.15],[.085,-.15],[.08,-.13],[.058,-.09],[.045,-.05],[.03,-.02],[.012,-.008],[0,-.005]].map(a=>new T.Vector2(a[0],a[1])),40),Object.assign(champ.clone(),{side:T.DoubleSide}),[0,-.08,.12]);bel.rotation.x=-.9;bow.add(bel);
  // open/close
  let open=false,ang=0;const rig={t:new T.Vector3(.25,0,.1),th:0,ph:.78,R:1.95,lim:[-.8,.8,.35,1.15],th0:0};
  const toggle=()=>{open=!open;rig.t.set(open?-.15:.25,0,.15);rig.R=open?1.75:1.95;bell(.6,1568)};
  const cProxy=proxy(new T.BoxGeometry(4.5,.6,3.3),[-1,.25,0]);S.add(cProxy);
  return{S,rig,click:[[cProxy,toggle]],update(dt,t){ang+=((open?Math.PI*.94:0)-ang)*Math.min(1,dt*(reduce?30:3.2));hinge.rotation.z=ang;
   if(!reduce){const f=.85+.15*Math.sin(t*13)*Math.sin(t*7.7);cl.intensity=1.2*f;flame.scale.set(.09,.2*(.9+.12*f),1);halo.material.opacity=.3*f}}};
 };

 /* ================= SCENE 3: MUSIC BOX ================= */
 const buildMusicBox=()=>{
  const S=new T.Group();
  S.add(doily(2.1));
  const BW=2.6,BD=1.7,BH=.9,TH=.08,box=new T.Group();box.position.y=.07;S.add(box);
  const wm=woodM;
  [[BW,BH,TH,0,BH/2,BD/2-TH/2],[BW,BH,TH,0,BH/2,-BD/2+TH/2],[TH,BH,BD-2*TH,BW/2-TH/2,BH/2,0],[TH,BH,BD-2*TH,-BW/2+TH/2,BH/2,0],[BW,TH,BD,0,TH/2,0],[.05,BH*.78,BD-2*TH,.6,BH*.39,0]].forEach(([w,h,d,x,y,z])=>box.add(mesh(rbox(w,h,d,.008),wm,[x,y,z])));
  const velM=velvet('#4a0915');box.add(mesh(new T.BoxGeometry(BW-2*TH,.01,BD-2*TH),velM,[0,TH+.005,0],false));
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{box.add(mesh(new T.BoxGeometry(.1,BH+.012,.1),brass,[a*(BW/2-.03),BH/2,b*(BD/2-.03)]));const f=mesh(new T.SphereGeometry(.07,20,12),brass,[a*(BW/2-.12),-.03,b*(BD/2-.12)]);f.scale.y=.7;box.add(f)});
  const esc=mesh(new T.CircleGeometry(.07,32),brass,[0,BH*.62,BD/2+.002]);box.add(esc);box.add(mesh(new T.PlaneGeometry(.02,.06),std('#120a06'),[0,BH*.6,BD/2+.004],false));
  // lid with lace panel and gold lettering
  const lid=new T.Group();lid.position.set(0,BH,-BD/2);lid.rotation.x=0;box.add(lid);
  lid.add(mesh(rbox(BW,TH,BD,.01),wm,[0,TH/2,BD/2]));
  const lidC=cvs(1024,670,(x,w,h)=>{x.fillStyle='#f0e4cf';x.fillRect(0,0,w,h);noise(x,w,h,.08,1);x.fillStyle='#e0cfb2';for(let X=24;X<w;X+=26)[22,h-22].forEach(Y=>{x.beginPath();x.arc(X,Y,11,0,7);x.fill()});for(let Y=48;Y<h-30;Y+=26)[22,w-22].forEach(X=>{x.beginPath();x.arc(X,Y,11,0,7);x.fill()});x.strokeStyle='#d7c3a2';x.lineWidth=2;x.strokeRect(46,46,w-92,h-92)});
  const lidIn=new T.PlaneGeometry(BW-.24,BD-.24);lidIn.rotateX(Math.PI/2);
  lid.add(mesh(lidIn,std('#ffffff',{map:tex(lidC),roughness:.9}),[0,-.001,BD/2],false));
  const goldC=cvs(1024,670,()=>{}),gT=tex(goldC,false),drawGold=()=>{const x=goldC.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,670);x.fillStyle='#fff';x.textAlign='center';x.font='150px "Great Vibes"';x.fillText('Merry Christmas',512,330);x.font="italic 600 70px 'Cormorant Garamond'";x.fillText('and a Happy New Year 2027',512,445);x.lineWidth=3;x.strokeStyle='#fff';x.beginPath();x.moveTo(392,360);x.quadraticCurveTo(512,345,632,360);x.stroke();gT.needsUpdate=true};
  drawGold();Promise.all([document.fonts?.load('60px "Great Vibes"'),document.fonts?.load("italic 600 40px 'Cormorant Garamond'")]).then(drawGold).catch(()=>{});
  const lg2=lidIn.clone();lid.add(mesh(lg2,std('#ecc77e',{metalness:1,roughness:.24,alphaMap:gT,alphaTest:.45,envMapIntensity:2.2,emissive:'#5a3f12',emissiveIntensity:.5}),[0,-.002,BD/2],false));
  // mechanism
  const mech=new T.Group();mech.position.set(-.33,TH,0);box.add(mech);
  mech.add(mesh(new T.BoxGeometry(1.55,.03,1.35),brass,[0,.03,0]));
  const DR=.15,DL=1.1,DY=.36,DZ=-.22,drum=new T.Group();drum.position.set(0,DY,DZ);mech.add(drum);
  const dg=new T.CylinderGeometry(DR,DR,DL,64);dg.rotateZ(Math.PI/2);drum.add(mesh(dg,brass));
  [-1,1].forEach(s=>{mech.add(mesh(new T.BoxGeometry(.04,.42,.36),brass,[s*(DL/2+.05),.24,DZ]));drum.add(mesh(new T.CylinderGeometry(.03,.03,DL+.14,16).rotateZ(Math.PI/2),steel))});
  const gear=new T.Group();gear.position.x=DL/2+.1;drum.add(gear);gear.add(mesh(new T.CylinderGeometry(.19,.19,.02,48).rotateZ(Math.PI/2),brass));
  {const tg=new T.BoxGeometry(.02,.03,.025),im=new T.InstancedMesh(tg,brass,48),o=new T.Object3D();for(let i=0;i<48;i++){const a=i/48*6.283;o.position.set(0,Math.cos(a)*.2,Math.sin(a)*.2);o.rotation.set(a,0,0);o.updateMatrix();im.setMatrixAt(i,o.matrix)}gear.add(im)}
  const pinG=new T.CylinderGeometry(.006,.006,.035,6);pinG.translate(0,.0175,0);const pins=new T.InstancedMesh(pinG,steel,400);drum.add(pins);
  const nT=PITCH.length,tx=i=>-DL/2+(i+.5)*DL/nT;
  const pinsFor=(pm,i)=>{const s=SONGS[i],o=new T.Object3D(),up=new T.Vector3(0,1,0),dir=new T.Vector3();
   s.notes.forEach((n,k)=>{const a=n.t/s.L*Math.PI*2;dir.set(0,Math.sin(a),Math.cos(a));o.position.set(tx(PITCH.indexOf(n.m)),0,0).addScaledVector(dir,DR);o.quaternion.setFromUnitVectors(up,dir);o.updateMatrix();pm.setMatrixAt(k,o.matrix)});
   pm.count=s.notes.length;pm.instanceMatrix.needsUpdate=true};
  const CAPS=['#7a1a2a','#2f5a3a','#d9b46a','#efe3cc'];
  const capM=CAPS.map(c=>std(c,{roughness:.45,metalness:c==='#d9b46a'?1:0}));
  const drumCap=mesh(new T.CylinderGeometry(DR+.006,DR+.006,.03,48).rotateZ(Math.PI/2),capM[M.song],[-DL/2-.015,0,0]);drum.add(drumCap);
  // spare cylinder rack: pick a cylinder = pick a song
  const rack=new T.Group();rack.position.set(-2.25,0,.05);S.add(rack);
  rack.add(mesh(rbox(1.42,.08,1.78,.02),woodM,[0,.04,0]));
  const slots=SONGS.map((sg,i)=>{const z=-.66+i*.44,g=new T.Group();g.position.set(0,.08+DR+.035,z);rack.add(g);
   [-1,1].forEach(sd=>rack.add(mesh(new T.BoxGeometry(.07,.13,.28),woodM,[sd*.52,.145,z])));
   const c=new T.Group();g.add(c);c.add(mesh(dg.clone(),brass));c.add(mesh(new T.CylinderGeometry(.03,.03,DL+.14,16).rotateZ(Math.PI/2),steel));
   c.add(mesh(new T.CylinderGeometry(DR+.006,DR+.006,.03,48).rotateZ(Math.PI/2),capM[i],[-DL/2-.015,0,0]));
   const pm=new T.InstancedMesh(pinG,steel,400);c.add(pm);pinsFor(pm,i);c.rotation.x=i*1.3;
   const lc=cvs(512,120,(x,w,h)=>{x.fillStyle='#f3e9d6';x.beginPath();x.roundRect?x.roundRect(4,4,w-8,h-8,18):x.rect(4,4,w-8,h-8);x.fill();x.fillStyle=CAPS[i];x.beginPath();x.arc(52,h/2,20,0,7);x.fill();x.fillStyle='#3a2618';x.font="600 46px 'Cormorant Garamond', Georgia, serif";x.textBaseline='middle';x.fillText(sg.name.length>20?sg.name.slice(0,19)+'…':sg.name,90,h/2+2)});
   const lt=tex(lc),lab=new T.Sprite(new T.SpriteMaterial({map:lt,transparent:true,depthWrite:false}));lab.scale.set(.86,.2,1);lab.position.set(-1.05,.14,z);rack.add(lab);
   document.fonts?.load("600 46px 'Cormorant Garamond'").then(()=>{const x=lc.getContext('2d');x.clearRect(0,0,512,120);x.fillStyle='#f3e9d6';x.beginPath();x.roundRect?x.roundRect(4,4,504,112,18):x.rect(4,4,504,112);x.fill();x.fillStyle=CAPS[i];x.beginPath();x.arc(52,60,20,0,7);x.fill();x.fillStyle='#3a2618';x.font="600 46px 'Cormorant Garamond', Georgia, serif";x.textBaseline='middle';x.fillText(sg.name.length>20?sg.name.slice(0,19)+'…':sg.name,90,62);lt.needsUpdate=true}).catch(()=>{});
   g.add(proxy(new T.BoxGeometry(1.32,.4,.42),[0,0,0]));
   return{g,c,lab,pop:0}});
  const showSlots=()=>slots.forEach((sl,i)=>sl.c.visible=i!==M.song);
  M.onSong=i=>{pinsFor(pins,i);drumCap.material=capM[i];showSlots()};
  pinsFor(pins,M.song);showSlots();
  const choose=i=>{if(i===M.song){setPlay(!M.play);return}audio();slots[M.song].pop=1;ratchet();setTimeout(ratchet,90);pickSong(i);setPlay(true)};
  const tipZ=DZ+DR+.02,tl=i=>.42-.2*i/(nT-1),tw=DL/nT*.78;
  const teeth=new T.InstancedMesh(new T.BoxGeometry(1,1,1),steel,nT),amp=new Float32Array(nT),to=new T.Object3D(),tq=new T.Matrix4(),tr=new T.Matrix4(),ts=new T.Matrix4(),tt=new T.Matrix4();
  const setTooth=(i,a)=>{const L=tl(i);tt.makeTranslation(tx(i),DY+.01,tipZ+L);tr.makeRotationX(a);ts.makeTranslation(0,0,-L/2).multiply(tq.makeScale(tw,.014,L));teeth.setMatrixAt(i,tt.clone().multiply(tr).multiply(ts))};
  for(let i=0;i<nT;i++)setTooth(i,0);teeth.castShadow=true;mech.add(teeth);
  {const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),steel,nT),o=new T.Object3D();for(let i=0;i<nT;i++){const z0=tipZ+tl(i),z1=tipZ+.5;o.position.set(tx(i),DY-.015,(z0+z1)/2);o.scale.set(DL/nT*.98,.06,z1-z0);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.castShadow=im.receiveShadow=true;mech.add(im)}
  mech.add(mesh(new T.BoxGeometry(DL+.06,.08,.16),steel,[0,DY-.02,tipZ+.42+.07]));
  mech.add(mesh(new T.BoxGeometry(DL+.1,.2,.06),brass,[0,.14,tipZ+.42+.07]));
  const barrel=new T.Group();barrel.position.set(-.3,.25,-.52);mech.add(barrel);barrel.add(mesh(new T.CylinderGeometry(.18,.18,.3,40).rotateZ(Math.PI/2),brass));
  const gov=new T.Group();gov.position.set(.58,.06,.42);mech.add(gov);gov.add(mesh(new T.CylinderGeometry(.008,.008,.42,8),steel,[0,.21,0]));
  [1,-1].forEach(s=>gov.add(mesh(new T.BoxGeometry(.16,.12,.008),brass,[s*.08,.36,0])));
  mech.add(mesh(new T.BoxGeometry(.06,.04,.36),brass,[.58,.42,.32]));
  // glass cover over the mechanism
  mech.add(mesh(new T.BoxGeometry(1.68,.008,1.5),phys('#ffffff',{transparent:true,opacity:.12,roughness:.03,clearcoat:1,envMapIntensity:1.6,depthWrite:false}),[.03,BH-TH-.08,0],false));
  // right compartment: small spinning tree
  const turn=new T.Group();turn.position.set(.92,TH+.03,0);box.add(turn);turn.add(mesh(new T.CylinderGeometry(.22,.24,.04,48),brass));
  const tp=pine(.62,21,.8);tp.position.y=.02;turn.add(tp);
  [['#8c1c2c',.07,.09],['#e0d0b4',-.1,.06]].forEach(([c,x,s])=>{turn.add(mesh(rbox(s,s,s,.008),std(c,{roughness:.6}),[x,.02+s/2,.14]))});
  const tstar=mesh(new T.OctahedronGeometry(.03),std('#f2c35a',{metalness:.8,roughness:.25,emissive:'#7a5010',emissiveIntensity:.8}),[0,.66,0]);turn.add(tstar);
  // brass winding key
  const key=new T.Group();key.position.set(BW/2+.03,.42,.25);box.add(key);key.add(proxy(new T.SphereGeometry(.3,12,8),[.14,0,0]));
  const boxProxy=proxy(new T.BoxGeometry(2.9,2.1,2.0),[0,.95,-.1]);box.add(boxProxy);
  key.add(mesh(new T.CylinderGeometry(.025,.025,.14,16).rotateZ(Math.PI/2),brass,[.07,0,0]));
  {const sh=new T.Shape();sh.absarc(0,.11,.085,0,Math.PI*2,false);const h1=new T.Path();h1.absarc(0,.11,.04,0,Math.PI*2,true);sh.holes.push(h1);
   [1,-1].forEach(s=>{const g=new T.ExtrudeGeometry(sh,{depth:.022,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2});g.rotateY(Math.PI/2);g.scale(1,s,1);key.add(mesh(g,brass,[.15,0,0]))})}
  // controls
  const rig={t:new T.Vector3(-.6,.55,.05),th:.18,ph:.98,R:2.0,lim:[-.9,1.2,.4,1.35],th0:.18};
  let keyRot=0,clickAcc=0,dpos=0,lidA=0,wig=0;
  M.onEmpty=()=>{wig=1;ratchet()};
  M.onPluck=i=>amp[i]=1;
  return{S,rig,key,click:[[key,()=>{audio();M.windLeft=Math.min(1-M.tension,M.windLeft+.3)}],...slots.map((sl,i)=>[sl.g,()=>choose(i)]),...slots.map((sl,i)=>[sl.lab,()=>choose(i)]),[boxProxy,()=>setPlay(!M.play)]],
   drag(dy){audio();M.windLeft=Math.min(1-M.tension,M.windLeft+Math.abs(dy)*.0025)},
   update(dt,t){
    if(ac){while(M.vis.length&&M.vis[0][0]<=ac.currentTime)amp[M.vis.shift()[1]]=1}
    const s=SONGS[M.song];if(M.play&&ac){dpos=M.pos+Math.max(0,ac.currentTime-M.last)*M.rate}drum.rotation.x=-(((dpos%s.L)+s.L)%s.L)/s.L*Math.PI*2;
    let any=false;for(let i=0;i<nT;i++)if(amp[i]>.002){amp[i]*=Math.pow(.004,dt);setTooth(i,Math.sin(t*90+i)*.05*amp[i]);any=true}else if(amp[i]>0){amp[i]=0;setTooth(i,0);any=true}
    if(any)teeth.instanceMatrix.needsUpdate=true;
    const r=M.play?M.rate:0;gov.rotation.y+=dt*r*28;barrel.rotation.x+=dt*r*.15;turn.rotation.y+=dt*r*.35;
    if(M.windLeft>0){const d=Math.min(M.windLeft,dt*.5);M.tension=Math.min(1,M.tension+d);M.windLeft-=d;keyRot+=d*16;clickAcc+=d;if(clickAcc>.03){clickAcc=0;ratchet()}if(M.tension>=1)M.windLeft=0}
    if(wig>.01){wig*=Math.pow(.05,dt)}key.rotation.x=keyRot+Math.sin(t*40)*.25*wig;
    lidA+=((M.play?-1.92:0)-lidA)*Math.min(1,dt*(reduce?30:2.6));lid.rotation.x=lidA;
    slots.forEach(sl=>{if(sl.pop>.01){sl.pop*=Math.pow(.02,dt);sl.g.position.y=.08+DR+.035+Math.sin(sl.pop*Math.PI)*.05}});
   }};
 };


 /* ================= SCENE: INSIDE THE CABIN ================= */
 const buildHouse=()=>{
  const S=new T.Scene();S.environment=envScene('#5a4030');
  const RW=22,FL=-10,BZ=-18;
  // log wall texture
  const logT=tex(cvs(1024,1024,(x,w,h)=>{const n=12,lh=h/n;for(let i=0;i<n;i++){const y=i*lh,g=x.createLinearGradient(0,y,0,y+lh);g.addColorStop(0,'#1e110a');g.addColorStop(.16,'#6e4329');g.addColorStop(.48,'#8a5737');g.addColorStop(.84,'#5e3822');g.addColorStop(1,'#1a0f08');x.fillStyle=g;x.fillRect(0,y,w,lh);
    for(let k=0;k<26;k++){x.strokeStyle=`rgba(28,12,5,${.08+rnd()*.22})`;x.lineWidth=1+rnd()*2;x.beginPath();const yy=y+lh*(.22+rnd()*.56),ph=rnd()*6;x.moveTo(0,yy);for(let X=0;X<=w;X+=32)x.lineTo(X,yy+Math.sin(X*.008+ph)*3);x.stroke()}}noise(x,w,h,.15,2)}),true,[2,1.4]);
  const wallM=std('#ffffff',{map:logT,roughness:.86,envMapIntensity:.25});
  const plankT=tex(cvs(1024,1024,(x,w,h)=>{const pw=w/8;for(let i=0;i<8;i++){x.drawImage(woodC,rnd()*400,0,500,512,i*pw,0,pw,h);x.fillStyle=`rgba(${rnd()<.5?'0,0,0':'120,70,40'},${rnd()*.18})`;x.fillRect(i*pw,0,pw,h);x.fillStyle='#120804';x.fillRect(i*pw,0,3,h);const cy=rnd()*h;x.fillRect(i*pw,cy,pw,3)}}),true,[3,3]);
  const wall=(w,h,p,ry)=>{const m=mesh(new T.PlaneGeometry(w,h),wallM,p,false);m.rotation.y=ry;S.add(m);return m};
  const room=new T.Group();S.add(room);
  [[RW*2,34,[0,FL+17,BZ],0],[36,34,[-RW,FL+17,0],Math.PI/2],[36,34,[RW,FL+17,0],-Math.PI/2],[RW*2,34,[0,FL+17,18],Math.PI]].forEach(a=>room.add(wall(...a)));
  const floor=mesh(new T.PlaneGeometry(RW*2,36),std('#ffffff',{map:plankT,roughness:.6,envMapIntensity:.35}),[0,FL,0],false);floor.rotation.x=-Math.PI/2;room.add(floor);
  const ceil=mesh(new T.PlaneGeometry(RW*2,36),std('#3a2416',{roughness:.9}),[0,FL+34,0],false);ceil.rotation.x=Math.PI/2;room.add(ceil);
  // rug
  const rugT=tex(cvs(1024,640,(x,w,h)=>{x.fillStyle='#5a1320';x.fillRect(0,0,w,h);noise(x,w,h,.3,1);x.strokeStyle='#e6d2b0';x.lineWidth=14;x.strokeRect(40,40,w-80,h-80);x.lineWidth=4;x.strokeRect(70,70,w-140,h-140);x.fillStyle='#e6d2b0';for(let X=100;X<w-90;X+=60){x.beginPath();x.moveTo(X,100);x.lineTo(X+15,115);x.lineTo(X,130);x.lineTo(X-15,115);x.fill();x.beginPath();x.moveTo(X,h-100);x.lineTo(X+15,h-115);x.lineTo(X,h-130);x.lineTo(X-15,h-115);x.fill()}}));
  const rug=mesh(new T.PlaneGeometry(26,15),std('#ffffff',{map:rugT,roughness:.95,bumpMap:bumpTex,bumpScale:.004}),[1.2,FL+.02,0],false);rug.rotation.x=-Math.PI/2;room.add(rug);
  // wooden table and runner
  const tblM=phys('#ffffff',{map:tex(woodC,true,[2,1]),roughness:.38,clearcoat:.6,clearcoatRoughness:.25,envMapIntensity:.5});
  const table=new T.Group();S.add(table);
  table.add(mesh(rbox(12.4,.6,6.4,.12),tblM,[1.2,-.3,0]));
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>table.add(mesh(new T.LatheGeometry([[0,0],[.55,0],[.55,.3],[.38,.6],[.42,2],[.3,3.6],[.36,6.6],[.5,7.4],[.5,8.9],[.6,9.4],[0,9.4]].map(v=>new T.Vector2(v[0],v[1])),24),tblM,[1.2+a*5.3,FL,b*2.5])));
  const runM=velvet('#4a0915');table.add(mesh(new T.BoxGeometry(13.2,.02,3.2),runM,[1.2,.012,.1]));
  [-1,1].forEach(s=>table.add(mesh(new T.BoxGeometry(.02,2.6,3.2),runM,[1.2+s*6.6,-1.28,.1])));
  // greeting card and music box on the table
  const cd=buildCard(),mb=buildMusicBox();cd.S.position.set(-1.6,.025,.1);mb.S.position.set(3.9,.025,.05);S.add(cd.S);S.add(mb.S);
  // fireplace
  const stoneT=tex(cvs(1024,1024,(x,w,h)=>{x.fillStyle='#3d3833';x.fillRect(0,0,w,h);for(let r=0;r<14;r++){let X=-rnd()*60;const rh=h/14;while(X<w){const sw=60+rnd()*110,l=38+rnd()*22;x.fillStyle=`hsl(${28+rnd()*12},${8+rnd()*10}%,${l}%)`;x.beginPath();x.roundRect?x.roundRect(X+3,r*rh+3,sw-6,rh-6,14):x.rect(X+3,r*rh+3,sw-6,rh-6);x.fill();X+=sw}}noise(x,w,h,.3,1)}),true,[1,1]);
  const stoneM=std('#ffffff',{map:stoneT,roughness:.95,bumpMap:stoneT,bumpScale:.03,envMapIntensity:.2});
  const fp=new T.Group();fp.position.set(4,FL,BZ+1.2);S.add(fp);const fpProxy=proxy(new T.BoxGeometry(13,14,3),[0,7,0]);fp.add(fpProxy);
  fp.add(mesh(new T.BoxGeometry(3.2,13,2.4),stoneM,[-4.6,6.5,0]));fp.add(mesh(new T.BoxGeometry(3.2,13,2.4),stoneM,[4.6,6.5,0]));fp.add(mesh(new T.BoxGeometry(12.4,5.6,2.4),stoneM,[0,10.2,0]));
  fp.add(mesh(new T.BoxGeometry(6,7.4,.4),std('#0d0705',{roughness:1}),[0,3.7,-1]));
  fp.add(mesh(new T.BoxGeometry(13,.5,3.4),stoneM,[0,.25,.4]));
  fp.add(mesh(rbox(14,.7,3,.1),tblM,[0,13.3,.2]));
  const logM2=std('#4a2c1a',{roughness:.9,emissive:'#ff5a10',emissiveIntensity:.0});
  [[-1,0,.3],[1,.1,-.3],[0,.6,0]].forEach(([x,y,r])=>{const l=mesh(new T.CylinderGeometry(.42,.42,4.4,14).rotateZ(Math.PI/2),logM2,[x*.6,1.0+y,-.1+r]);l.rotation.y=r;fp.add(l)});
  const fireG=[];for(let i=0;i<7;i++){const g=glow(i%2?'#ffb347':'#ff6a1a',1.6+rnd()*1.4,.85);g.position.set((rnd()-.5)*3,1.8+rnd()*1.4,.2);fp.add(g);fireG.push({g,ph:rnd()*6,b:g.scale.x})}
  const ember=glow('#ff4a10',6,.35);ember.position.set(0,1.6,.6);fp.add(ember);
  const fireL=new T.PointLight('#ff8a3a',1.8,45,1.4);fireL.position.set(0,3,2.5);fp.add(fireL);
  [-5.6,5.6].forEach(x=>{fp.add(mesh(new T.CylinderGeometry(.25,.25,1.6,24),std('#f1e6d2',{roughness:.6}),[x,14.45,0]));const f=glow('#ffb35a',.5,1);f.scale.set(.25,.55,1);f.position.set(x,15.5,0);fp.add(f);fireG.push({g:f,ph:rnd()*6,b:.25,c:1})});
  // pine wreath above the fireplace
  {const wr=new T.Group();wr.position.set(0,16.2,-.6);fp.add(wr);const n=150,im=new T.InstancedMesh(bGeo,needleM,n),o=new T.Object3D(),c=new T.Color();for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=1.6+(rnd()-.5)*.4;o.position.set(Math.cos(a)*r,Math.sin(a)*r,rnd()*.3);o.rotation.set(rnd()*.6,rnd()*.6,a+Math.PI/2+(rnd()-.5)*.8);const L=.6+rnd()*.3;o.scale.set(L,L*.3,L*.5);o.updateMatrix();im.setMatrixAt(i,o.matrix);c.setStyle(`hsl(${140+rnd()*14},35%,${12+rnd()*8}%)`);im.setColorAt(i,c)}wr.add(im);
   const bm=phys('#a3172a',{roughness:.25,clearcoat:1});for(let i=0;i<14;i++){const a=rnd()*6.28;wr.add(mesh(new T.SphereGeometry(.13,12,8),bm,[Math.cos(a)*1.7,Math.sin(a)*1.7,.35]))}}
  // snowy window
  const outC=n=>cvs(512,640,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);if(n){g.addColorStop(0,'#0c1322');g.addColorStop(.6,'#1f2c47');g.addColorStop(1,'#3a4866')}else{g.addColorStop(0,'#b9c7d6');g.addColorStop(.6,'#e2e8ee');g.addColorStop(1,'#f3f5f7')}x.fillStyle=g;x.fillRect(0,0,w,h);
   if(n){const m=x.createRadialGradient(130,120,4,130,120,90);m.addColorStop(0,'rgba(255,250,230,1)');m.addColorStop(.12,'rgba(255,250,230,.9)');m.addColorStop(1,'rgba(255,250,230,0)');x.fillStyle=m;x.fillRect(0,0,w,h)}
   for(let i=0;i<9;i++){const X=rnd()*w,b=h*(.62+rnd()*.12),th=120+rnd()*160;x.fillStyle=n?'#0b1220':'#3d5547';x.beginPath();x.moveTo(X,b-th);x.lineTo(X+th*.28,b);x.lineTo(X-th*.28,b);x.fill();x.fillStyle=n?'#c9d3e6':'#ffffff';x.beginPath();x.moveTo(X,b-th);x.lineTo(X+th*.08,b-th*.7);x.lineTo(X-th*.08,b-th*.7);x.fill()}
   x.fillStyle=n?'#c9d3e6':'#ffffff';x.beginPath();x.moveTo(0,h*.72);for(let X=0;X<=w;X+=32)x.lineTo(X,h*.72+Math.sin(X*.02)*10);x.lineTo(w,h);x.lineTo(0,h);x.fill();
   if(n){x.fillStyle='rgba(255,190,110,.9)';x.fillRect(380,430,14,12)}});
  const outD=tex(outC(0)),outN=tex(outC(1));
  const win=new T.Group();win.position.set(-11,5,BZ+.05);S.add(win);
  const view=mesh(new T.PlaneGeometry(8,10),new T.MeshBasicMaterial({map:outD,toneMapped:false}),[0,0,0],false);win.add(view);
  const frM=std('#3a2214',{roughness:.7});[[0,5.2,8.8,.5],[0,-5.2,8.8,.5],[-4.2,0,.5,10.8],[4.2,0,.5,10.8],[0,0,8,.25],[0,2.6,8,.2],[0,-2.6,8,.2],[0,0,.25,10]].forEach(([x,y,w,h])=>win.add(mesh(new T.BoxGeometry(w,h,.5),frM,[x,y,.25])));
  win.add(mesh(rbox(9.6,.5,1.6,.1),frM,[0,-5.5,.7]));win.add(mesh(rbox(8.6,.35,.8,.15),snowM,[0,-5,.35]));
  const sN=500,sp=new Float32Array(sN*3);for(let i=0;i<sN;i++){sp[i*3]=(rnd()-.5)*7.6;sp[i*3+1]=(rnd()-.5)*9.6;sp[i*3+2]=.05}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));const snowOut=new T.Points(sg,new T.PointsMaterial({size:.12,map:flakeTex,transparent:true,depthWrite:false,color:'#ffffff'}));win.add(snowOut);
  const winL=new T.DirectionalLight('#dfe8ff',.45);winL.position.set(-11,8,-10);S.add(winL);
  // exit door
  const door=new T.Group();door.position.set(15,FL,BZ+.1);S.add(door);
  const dT=tex(cvs(512,1024,(x,w,h)=>{for(let i=0;i<5;i++){x.drawImage(woodC,rnd()*500,0,300,512,i*w/5,0,w/5,h);x.fillStyle='rgba(20,8,3,.35)';x.fillRect(i*w/5,0,4,h)}x.fillStyle='rgba(20,8,3,.4)';x.fillRect(0,h*.2,w,22);x.fillRect(0,h*.75,w,22)}));
  door.add(mesh(new T.BoxGeometry(6.6,14.4,.4),std('#ffffff',{map:dT,roughness:.6}),[0,7.2,.2]));
  [[-3.6,7.4,.7,15.2],[3.6,7.4,.7,15.2],[0,14.9,7.9,.8]].forEach(([x,y,w,h])=>door.add(mesh(new T.BoxGeometry(w,h,.7),frM,[x,y,.35])));
  door.add(mesh(new T.SphereGeometry(.3,20,14),brass,[2.4,7,.6]));
  {const wr=new T.Group();wr.position.set(0,10.6,.6);door.add(wr);const n=90,im=new T.InstancedMesh(bGeo,needleM,n),o=new T.Object3D(),c=new T.Color();for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=1.25+(rnd()-.5)*.3;o.position.set(Math.cos(a)*r,Math.sin(a)*r,rnd()*.2);o.rotation.set(rnd()*.5,rnd()*.5,a+Math.PI/2+(rnd()-.5)*.8);const L=.5+rnd()*.25;o.scale.set(L,L*.3,L*.5);o.updateMatrix();im.setMatrixAt(i,o.matrix);c.setStyle(`hsl(${140+rnd()*14},35%,${12+rnd()*8}%)`);im.setColorAt(i,c)}wr.add(im);
   const vm=velvet('#5a0f1c');[1,-1].forEach(s=>wr.add(mesh(ribbon([[0,0,.1],[.3*s,.25,.2],[.75*s,.35,.15],[.95*s,.12,.1],[.85*s,-.15,.1],[.4*s,-.15,.12],[.05*s,-.02,.1]],.35,[0,0,1]),vm)));wr.position.y=10.6}
  // Christmas tree
  const tree=new T.Group();tree.position.set(-16,FL,-11.5);S.add(tree);
  const big=pine(23,31,0);tree.add(big);
  const ornM=[phys('#a3172a',{roughness:.2,clearcoat:1}),phys('#d9b46a',{metalness:1,roughness:.2}),phys('#e9e2d4',{roughness:.3,clearcoat:1})];
  const lights=[];for(let i=0;i<70;i++){const f=.06+rnd()*.86,y=23*(.14+.8*f),r=23*.36*(1-f*.93)*.82,a=rnd()*6.283;
   if(i<40)tree.add(mesh(new T.SphereGeometry(.32,16,12),ornM[i%3],[Math.cos(a)*r,y-.3,Math.sin(a)*r]));
   const g=glow(['#ffcf7a','#ff8a6a','#fff2d6'][i%3],.9,.9);g.position.set(Math.cos(a+1)*r*.98,y,Math.sin(a+1)*r*.98);tree.add(g);lights.push({g,ph:rnd()*6})}
  {const sh=new T.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.PI/2,rr=i%2?.45:1.1;sh[i?'lineTo':'moveTo'](Math.cos(a)*rr,Math.sin(a)*rr)}const st=mesh(new T.ExtrudeGeometry(sh,{depth:.25,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:1}),std('#f2c35a',{metalness:.7,roughness:.25,emissive:'#9a6a10',emissiveIntensity:1}),[0,23.6,0]);tree.add(st);const sg2=glow('#ffd88a',4,.7);sg2.position.set(0,23.7,.3);tree.add(sg2)}
  tree.add(mesh(new T.CylinderGeometry(5.5,5.5,.1,48),velvet('#4a0915'),[0,.06,0]));
  [[2.6,1.6,'#7a1424','#d9b46a'],[-2.4,1.2,'#2f5a3a','#e9dcc4'],[.4,2.2,'#e9dcc4','#7a1424'],[3.2,-1.4,'#d9b46a','#5a0f1c']].forEach(([x,z,c,r],i)=>{const s=1.2+i*.3,g=new T.Group();g.position.set(x,.1,z+2.5);g.rotation.y=rnd();tree.add(g);g.add(mesh(rbox(s,s*.8,s,.05),std(c,{roughness:.6}),[0,s*.4,0]));g.add(mesh(new T.BoxGeometry(s*1.02,s*.82,s*.18),std(r,{roughness:.5,metalness:r==='#d9b46a'?1:0}),[0,s*.41,0]));g.add(mesh(new T.BoxGeometry(s*.18,s*.82,s*1.02),std(r,{roughness:.5,metalness:r==='#d9b46a'?1:0}),[0,s*.41,0]))});
  const treeL=new T.PointLight('#ffb070',.7,24,1.5);treeL.position.set(-13,5,-8);S.add(treeL);
  // pendant lamp above the table
  const lampG=new T.Group();lampG.position.set(1.2,10.5,0);S.add(lampG);
  lampG.add(mesh(new T.CylinderGeometry(.04,.04,13,6),std('#111'),[0,6.5,0]));
  lampG.add(mesh(new T.LatheGeometry([[.15,.9],[.6,.75],[1.6,.1],[1.8,-.2],[1.75,-.25],[1.5,0],[.5,.6],[.1,.75]].map(v=>new T.Vector2(v[0],v[1])),40),Object.assign(brass.clone(),{side:T.DoubleSide})));
  const bulb=glow('#ffe2b0',2.2,.9);bulb.position.y=-.1;lampG.add(bulb);
  const spot=new T.SpotLight('#ffdcae',2.6,40,.95,.75,1);spot.position.set(1.2,10,0);spot.target.position.set(1.2,0,0);spot.castShadow=true;spot.shadow.mapSize.set(SH,SH);spot.shadow.bias=-.0004;spot.shadow.normalBias=.02;spot.shadow.camera.near=2;spot.shadow.camera.far=30;S.add(spot);S.add(spot.target);
  const hemi=new T.HemisphereLight('#ffe2c4','#2a170e',.3);S.add(hemi);
  // extra Christmas decorations inside the cabin
  const ifx=[],flames=[];
  lightStr(win,[[-4.7,-5.4,.65],[-4.7,5.7,.65],[4.7,5.7,.65],[4.7,-5.4,.65]],.7,ifx,.75);
  lightStr(door,[[-4.0,.3,.85],[-4.0,15.4,.85],[4.0,15.4,.85],[4.0,.3,.85]],.7,ifx,.8);
  {const mg=[];for(let i=0;i<=48;i++){const u=i/48;mg.push([-7.2+u*14.4,12.95-Math.abs(Math.sin(u*Math.PI*4))*1.0,1.95])}
   lightStr(fp,mg,.6,ifx,.55);
   const n=320,im=new T.InstancedMesh(bGeo,needleM,n),o=new T.Object3D(),c=new T.Color(),cv=new T.CatmullRomCurve3(mg.map(p=>new T.Vector3(p[0],p[1]+.12,p[2]-.12)));
   for(let i=0;i<n;i++){o.position.copy(cv.getPointAt(i/n));o.rotation.set(rnd()*6,rnd()*6,rnd()*6);const L=.6+rnd()*.35;o.scale.set(L,L*.3,L*.5);o.updateMatrix();im.setMatrixAt(i,o.matrix);c.setStyle(`hsl(${140+rnd()*14},35%,${12+rnd()*8}%)`);im.setColorAt(i,c)}fp.add(im);
   [-5,-1.4,1.4,5].forEach((x,k)=>{const b=bauble(['#8c1424','#d9b46a','#e9e2d4','#8c1424'][k],.28);b.position.set(x,11.6,2.1);b.rotation.z=Math.PI/2;fp.add(b)})}
  const stick=(x,z,h)=>{const g=new T.Group();g.position.set(x,.025,z);S.add(g);g.add(mesh(new T.LatheGeometry([[0,0],[.45,0],[.45,.08],[.2,.2],[.12,.9],[.25,1.0],[.25,1.1],[0,1.1]].map(v=>new T.Vector2(v[0],v[1])),32),brass));
   g.add(mesh(new T.CylinderGeometry(.14,.14,h,24),std('#f3e9d8',{roughness:.6}),[0,1.1+h/2,0]));const f=glow('#ffc070',.5,1);f.scale.set(.26,.62,1);f.position.set(0,1.1+h+.28,0);g.add(f);flames.push(f);const hl=glow('#ff9c40',1.6,.3);hl.position.set(0,1.1+h+.35,0);g.add(hl);g.add(mesh(new T.CylinderGeometry(.012,.012,.12,6),std('#222'),[0,1.1+h+.06,0],false));
   const L=new T.PointLight('#ffb060',.5,9,2);L.position.set(0,1.1+h+.5,0);g.add(L)};
  stick(6.85,-2.25,1.6);stick(6.25,-2.7,1.0);
  {const pl=new T.Group();pl.position.set(-4.25,.025,2.15);S.add(pl);pl.add(mesh(new T.LatheGeometry([[0,0],[.6,0],[.85,.1],[.95,.16],[.92,.17],[.8,.12],[0,.08]].map(v=>new T.Vector2(v[0],v[1])),48),phys('#f6f1e8',{roughness:.2,clearcoat:1})));
   const sh=new T.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.PI/2,r=i%2?.12:.27;sh[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
   const ck=new T.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});ck.rotateX(-Math.PI/2);const ic=ck.clone();ic.scale(.78,.4,.78);
   [[0,0,.15],[.42,.2,-.1],[-.4,.18,.3],[.1,-.42,.8],[-.25,-.35,-.6]].forEach(([x,z,r])=>{pl.add(mesh(ck,std('#9a5a2a',{roughness:.8}),[x,.12,z]).rotateY(r));pl.add(mesh(ic,std('#f8f2ea',{roughness:.5}),[x,.21,z]).rotateY(r))})}
  {const mg2=new T.Group();mg2.position.set(6.55,.025,1.95);S.add(mg2);mg2.add(mesh(new T.CylinderGeometry(.36,.32,.8,32,1,true),phys('#8c1424',{roughness:.25,clearcoat:1,side:T.DoubleSide}),[0,.4,0]));mg2.add(mesh(new T.CylinderGeometry(.32,.32,.04,32),phys('#8c1424',{roughness:.3}),[0,.02,0]));
   mg2.add(mesh(new T.CylinderGeometry(.34,.34,.02,32),std('#4a2414',{roughness:.3}),[0,.7,0]));const h=mesh(new T.TorusGeometry(.2,.05,10,24,Math.PI),phys('#8c1424',{roughness:.25,clearcoat:1}),[.36,.42,0]);h.rotation.z=-Math.PI/2;mg2.add(h);
   [[.1,.05],[-.12,.08],[0,-.12],[.13,-.1]].forEach(([x,z])=>mg2.add(mesh(rbox(.11,.09,.11,.03),std('#fbf7f0',{roughness:.7}),[x,.74,z]).rotateY(rnd()*2)))}
  // camera focus
  const over={t:new T.Vector3(1.2,1.5,.3),R:4.1};
  const rig={t:over.t.clone(),th:0,ph:1.16,R:over.R,lim:[-.8,.8,.5,1.35],th0:0};
  let focus=null;const v3=new T.Vector3();
  const aim=()=>{if(focus==='card'){rig.t.copy(cd.rig.t).add(cd.S.position);rig.R=cd.rig.R}else if(focus==='music'){rig.t.copy(mb.rig.t).add(mb.S.position);rig.R=mb.rig.R}else{rig.t.copy(over.t);rig.R=over.R}};
  let phGoal=null,phT=0;
  const setFocus=f=>{focus=f;aim();phGoal=f==='card'?.62:f==='music'?.98:1.16;phT=1.4};
  const wrap=(f,fn)=>()=>{if(focus!==f)setFocus(f);fn()};
  const obj={S,bds:[],rig,key:mb.key,drag:mb.drag,door,setFocus,
   click:[...mb.click.map(([o,fn])=>[o,wrap('music',fn)]),...cd.click.map(([o,fn])=>[o,wrap('card',fn)]),[door,()=>leaveHouse()],[table,()=>setFocus(null),1],[room,()=>setFocus(null),1],[fpProxy,()=>setFocus(null),1]],
   update(dt,t){cd.update(dt,t);mb.update(dt,t);aim();if(phT>0&&phGoal!==null){phT-=dt;rig.ph+=(phGoal-rig.ph)*Math.min(1,dt*(reduce?30:4));rig.th+=(0-rig.th)*Math.min(1,dt*(reduce?30:4));rig.idle=0}
    const fl=reduce?1:.82+.18*Math.sin(t*11)*Math.sin(t*6.7+1)+.06*Math.sin(t*23);fireL.intensity=1.8*fl;logM2.emissiveIntensity=.25*fl;ember.material.opacity=.35*fl;
    fireG.forEach((o,i)=>{const k=reduce?1:.75+.35*Math.sin(t*(o.c?9:7)+o.ph)*Math.sin(t*(o.c?5:4.3)+o.ph*2);o.g.material.opacity=.85*k;if(!o.c)o.g.scale.setScalar(o.b*(.9+.2*k))});
    lights.forEach((l,i)=>l.g.material.opacity=reduce?.9:.45+.45*(.5+.5*Math.sin(t*1.8+l.ph)));twinkle(ifx,t);flames.forEach((f,i)=>{const k=reduce?1:.85+.15*Math.sin(t*12+i*3)*Math.sin(t*7+i);f.scale.set(.26,.62*k,1);f.material.opacity=k});
    const n=MOOD.night;view.material.map=n?outN:outD;winL.intensity=n?.12:.45;winL.color.set(n?'#8aa0d8':'#dfe8ff');hemi.intensity=n?.22:.32;
    if(!reduce){const a=sg.attributes.position;for(let i=0;i<sN;i++){let y=a.getY(i)-dt*(.6+(i%7)*.12);if(y<-4.8)y+=9.6;a.setY(i,y);a.setX(i,clamp(a.getX(i)+Math.sin(t+i)*.004,-3.8,3.8))}a.needsUpdate=true}
   }};
  return obj;
 };
 /* ===== render engine ===== */
 const SCN={},BUILD={globe:buildGlobe,house:buildHouse};
 let W=1,H=1,free={l:0,t:0,r:1,b:1};
 const measure=()=>{W=innerWidth;H=innerHeight;R.setSize(W,H,true);cam.aspect=W/H;
  free={l:0,t:$('nav').getBoundingClientRect().bottom,r:W,b:H};
  $$('#v-'+route+' .blk').forEach(el=>{const r=el.getBoundingClientRect();if(!r.width)return;if(r.left>W*.45&&r.height>H*.5)free.r=Math.min(free.r,r.left-12);else if(r.right<W*.5&&r.top>H*.12)free.l=Math.max(free.l,r.right+16);else if(r.top>H*.45)free.b=Math.min(free.b,r.top-6);else free.t=Math.max(free.t,r.bottom+6)})};
 layoutSoon=()=>requestAnimationFrame(()=>{measure();setTimeout(measure,320)});
 addEventListener('resize',layoutSoon);
 let cur=null;
 const fadeEl=$('#fade');let busy=false;
 const globeR=()=>1.32,globeY=()=>1.0;
 onRoute=()=>{syncTheme();if(!SCN[route]){SCN[route]=BUILD[route]();SCN[route].rig.d=0}cur=SCN[route];const rg=cur.rig;
  if(route==='globe'){rg.t.set(0,globeY(),0);rg.R=globeR();rg.tc=null;rg.d=0}
  if(route==='house'){cur.setFocus(wantFocus);wantFocus=null;rg.tc=null;rg.d=reduce?0:16}
  if(!busy){fadeEl.style.transition='none';fadeEl.classList.add('on');requestAnimationFrame(()=>{fadeEl.style.transition='';fadeEl.classList.remove('on')})}};
 const travel=(to,pre)=>{if(busy)return;busy=true;pre();setTimeout(()=>{fadeEl.classList.add('on');setTimeout(()=>{location.hash='#'+to;setTimeout(()=>{fadeEl.classList.remove('on');busy=false},80)},360)},reduce?0:420)};
 const enterHouse=()=>travel('house',()=>{const b=SCN.globe,v=new T.Vector3();b.hut.getWorldPosition(v);v.y+=.15;b.rig.t.copy(v);b.rig.R=.09;bell(.5,1175)});
 const leaveHouse=()=>travel('globe',()=>{const r=SCN.house,v=new T.Vector3();r.door.getWorldPosition(v);v.y+=7;r.rig.t.copy(v);r.rig.R=1.2});
 go();
 $('#load').classList.add('gone');
 const tgt=new T.Vector3();
 const place=(rg,dt)=>{const fw=Math.max(80,free.r-free.l),fh=Math.max(80,free.b-free.t),need=rg.R/tanV*Math.max(H/fh,H/fw);
  const sp=busy?7:4;rg.d=rg.d?rg.d+(need-rg.d)*Math.min(1,dt*sp):need;rg.tc=rg.tc||rg.t.clone();rg.tc.lerp(rg.t,Math.min(1,dt*(sp-1)));
  const{th,ph,d,tc}=rg;cam.position.set(tc.x+d*Math.sin(ph)*Math.sin(th),tc.y+d*Math.cos(ph),tc.z+d*Math.sin(ph)*Math.cos(th));cam.lookAt(tc);if(cur.S.fog){cur.S.fog.near=d+1.5;cur.S.fog.far=d+15}
  cam.setViewOffset(W,H,W/2-(free.l+free.r)/2,H/2-(free.t+free.b)/2,W,H);cam.updateProjectionMatrix()};
 const fitBd=bd=>{cam.getWorldDirection(tgt);bd.position.copy(cam.position).addScaledVector(tgt,40);bd.quaternion.copy(cam.quaternion);const h=2*40*tanV*1.9;bd.scale.set(h*cam.aspect,h,1)};
 // pointer
 const ray=new T.Raycaster(),ndc=new T.Vector2();let drag=null;
 const pick=e=>{ndc.set(e.clientX/W*2-1,-(e.clientY/H)*2+1);ray.setFromCamera(ndc,cam);for(const c of cur.click){if(ray.intersectObject(c[0],true).length)return c}return null};
 let hov=0,lastE=null;
 cvEl.addEventListener('pointerdown',e=>{const h=pick(e);drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t0:performance.now(),tol:e.pointerType==='mouse'?6:14,key:h&&cur.key&&h[0]===cur.key};cvEl.setPointerCapture(e.pointerId);cur.rig.idle=0});
 cvEl.addEventListener('pointermove',e=>{if(drag&&!drag.moving){if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<drag.tol)return;drag.moving=1;drag.x=e.clientX;drag.y=e.clientY}if(!drag){lastE=e;if(!hov&&e.pointerType==='mouse'){hov=1;requestAnimationFrame(()=>{hov=0;const h=lastE&&pick(lastE);cvEl.style.cursor=h&&!h[2]?'pointer':'grab'})}return}const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;const rg=cur.rig;
  if(drag.key){cur.drag(dy+dx);return}
  rg.th=clamp(rg.th-dx*.006,rg.lim[0],rg.lim[1]);rg.ph=clamp(rg.ph-dy*.004,rg.lim[2],rg.lim[3]);rg.vth=-dx*.006*60;rg.vph=-dy*.004*60});
 cvEl.addEventListener('pointerup',e=>{if(!drag)return;const mv=Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy);if(mv<drag.tol||(mv<24&&performance.now()-drag.t0<220)){const h=pick(e);if(h)h[1]()}drag=null});
 cvEl.addEventListener('pointercancel',()=>drag=null);
 // loop
 const clock=new T.Clock();let t=0,ft=16,adj=0;const maxPR=Math.min(devicePixelRatio,1.5);let fN=0;let pr=maxPR;R.setPixelRatio(pr);
 const tick=()=>{const dt=Math.min(clock.getDelta(),.05);t+=dt;const rg=cur.rig;rg.idle=(rg.idle||0)+dt;rg.vth=rg.vth||0;rg.vph=rg.vph||0;
  if(!drag){rg.th=clamp(rg.th+rg.vth*dt,rg.lim[0],rg.lim[1]);rg.ph=clamp(rg.ph+rg.vph*dt,rg.lim[2],rg.lim[3]);rg.vth*=Math.pow(.05,dt);rg.vph*=Math.pow(.05,dt);
   if(rg.idle>4&&!reduce)rg.th+=(rg.th0+Math.sin(t*.12)*(rg.auto?.45:.15)-rg.th)*dt*.25}
  ft=ft*.9+dt*100;adj+=dt;if(adj>1.2){adj=0;if(ft>24&&pr>.6){pr=Math.max(.6,pr-.2);R.setPixelRatio(pr);measure()}else if(ft<14&&pr<maxPR){pr=Math.min(maxPR,pr+.15);R.setPixelRatio(pr);measure()}}
  cur.update(dt,t,rg);place(rg,dt);cur.bds.forEach(fitBd);R.shadowMap.needsUpdate=busy||(fN++%3===0);R.render(cur.S,cam);requestAnimationFrame(tick)};
 measure();tick();
}
}
