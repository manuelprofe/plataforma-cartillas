import{Dt as e,En as t,Et as n,It as r,K as i,L as a,Mn as o,Nt as s,R as c,Rt as l,dn as u,lr as d,ot as f,pn as p,sn as m,zt as h}from"./index-DbyjQJwZ.js";var g=220,_=18,v=2,y=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function b(e){let t=[0];for(let e=1.2;e<=12.01;e+=1.2)t.push(Number(e.toFixed(2)));for(let e=13.6;e<=36.01;e+=1.6)t.push(Number(e.toFixed(2)));for(let e=40;e<=72.01;e+=4)t.push(e);e&&t.push(78,86,96);let n=[];for(let e=t.length-1;e>=1;e--)n.push(-t[e]);for(let e=0;e<t.length;e++)n.push(t[e]);return n}function x(e){let t=b(e),n=t.length,r=e?48:_,i=e?g+(r-_):g,o=Math.round(i/v)+1,s=n*o,l=new Float32Array(s*3),u=new Float32Array(s*3),d=0;for(let e=0;e<o;e++){let i=r-e*v;for(let e=0;e<n;e++)l[d*3]=t[e],l[d*3+1]=0,l[d*3+2]=i,u[d*3]=0,u[d*3+1]=1,u[d*3+2]=0,d++}let f=(n-1)*(o-1),p=new Uint32Array(f*6),m=0;for(let e=0;e<o-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t,i=r+1,a=r+n,o=a+1;p[m++]=r,p[m++]=i,p[m++]=a,p[m++]=i,p[m++]=o,p[m++]=a}let h=new c;return h.setAttribute(`position`,new a(l,3)),h.setAttribute(`normal`,new a(u,3)),h.setIndex(new a(p,1)),h}function S(e){let t=e.calzada,n=e.loma,r=e.risco,i=e=>Number.isInteger(e)?`${e}.0`:`${e}`;if(e.prado)return{altura:(e,n)=>{let r=Math.abs(e),i=(Math.sin(n*.13+e*.45)*.015+Math.sin(n*.31-e*.7)*.01)*y(t-1,t+5,r),a=.85+.09*Math.sin(n*.024+e*.04)+.06*Math.cos(n*.047-e*.055),o=1.8*y(t+3,34,r),s=12.8*y(34,70,r),c=3.6*y(70,96,r);return i+(o+s+c)*a},glsl:`
float bordeCamino(float s) {
  return ${i(t)} + 0.55 * sin(s * 0.23) + 0.35 * sin(s * 0.57 + 1.4);
}
float altura(float x, float s) {
  float ax = abs(x);
  float ondas = (sin(s * 0.13 + x * 0.45) * 0.015 + sin(s * 0.31 - x * 0.7) * 0.01)
    * smoothstep(${i(t-1)}, ${i(t+5)}, ax);
  float ond = 0.85 + 0.09 * sin(s * 0.024 + x * 0.04) + 0.06 * cos(s * 0.047 - x * 0.055);
  float bordeSuave = 1.8 * smoothstep(${i(t+3)}, 34.0, ax);
  float subida = 12.8 * smoothstep(34.0, 70.0, ax);
  float horizonte = 3.6 * smoothstep(70.0, 96.0, ax);
  return ondas + (bordeSuave + subida + horizonte) * ond;
}
float nube(float x, float s, float tiempo) {
  float u = x * 0.022 + tiempo * 0.045;
  float v = s * 0.018 - tiempo * 0.032;
  float n = sin(u + sin(v * 0.8)) * 0.5 + sin(v * 1.15 - u * 0.65 + 1.3) * 0.5;
  return smoothstep(0.15, 0.78, n);
}
`};let a=e.vuelo?50:62,o=n=>e.vuelo?-.95+1.85*y(t-1.2,t+2.8,n):0,s=e.vuelo?` - 0.95 + 1.85 * smoothstep(${i(t-1.2)}, ${i(t+2.8)}, ax)`:``;return{altura:(e,i)=>{let s=Math.abs(e),c=Math.sin(i*.13+e*.45)*.025+Math.sin(i*.31-e*.7)*.015,l=y(t+.6,t+6.5,s)*(.32+.24*Math.sin(i*.06+e*.18)+.14*Math.cos(i*.11-e*.25)),u=y(t+4,a,s),d=.78+.14*Math.sin(i*.023+e*.035)+.08*Math.sin(i*.051-e*.065),f=n*u*Math.sqrt(u)*d,p=Math.sin(i*.028+.7)+.35*Math.sin(i*.013-.4),m=y(.22,.58,p),h=y(.22,.58,-p),g=27.2+2.2*Math.sin(i*.073+.5)+1.1*Math.sin(i*.17-1.2),_=y(g,g+6,e)*m+y(g,g+6,-e)*h,v=r*_*(.88+.12*Math.sin(i*.09+e*.2));return c+l+f+v+o(s)},glsl:`
float bordeCamino(float s) {
  return ${i(t)} + 0.55 * sin(s * 0.23) + 0.35 * sin(s * 0.57 + 1.4);
}
float altura(float x, float s) {
  float ax = abs(x);
  float ondas = sin(s * 0.13 + x * 0.45) * 0.025 + sin(s * 0.31 - x * 0.7) * 0.015;
  float hombro = smoothstep(${i(t+.6)}, ${i(t+6.5)}, ax)
    * (0.32 + 0.24 * sin(s * 0.06 + x * 0.18) + 0.14 * cos(s * 0.11 - x * 0.25));
  float tLoma = smoothstep(${i(t+4)}, ${i(a)}, ax);
  float ondulacion = 0.78 + 0.14 * sin(s * 0.023 + x * 0.035) + 0.08 * sin(s * 0.051 - x * 0.065);
  float lomaVal = ${i(n)} * tLoma * sqrt(tLoma) * ondulacion;
  float olaRisco = sin(s * 0.028 + 0.7) + 0.35 * sin(s * 0.013 - 0.4);
  float rDer = smoothstep(0.22, 0.58, olaRisco);
  float rIzq = smoothstep(0.22, 0.58, -olaRisco);
  float bordeRisco = 27.2 + 2.2 * sin(s * 0.073 + 0.5) + 1.1 * sin(s * 0.17 - 1.2);
  float pared = smoothstep(bordeRisco, bordeRisco + 6.0, x) * rDer
    + smoothstep(bordeRisco, bordeRisco + 6.0, -x) * rIzq;
  float riscoVal = ${i(r)} * pared * (0.88 + 0.12 * sin(s * 0.09 + x * 0.2));
  return ondas + hombro + lomaVal + riscoVal${s};
}
float nube(float x, float s, float tiempo) {
  float u = x * 0.022 + tiempo * 0.045;
  float v = s * 0.018 - tiempo * 0.032;
  float n = sin(u + sin(v * 0.8)) * 0.5 + sin(v * 1.15 - u * 0.65 + 1.3) * 0.5;
  return smoothstep(0.15, 0.78, n);
}
`}}function C(a,o,s){let c=!!o.prado,{altura:l,glsl:f}=S(o),m=x(c),g=s===`alta`?8:s===`media`?4:1,_=new t,v=!0,y=[],b=t=>{let r=()=>{},i=new Promise(e=>{r=e}),a=_.load(d(t),()=>{v&&r()},void 0,()=>r());return a.colorSpace=p,a.wrapS=u,a.wrapT=u,a.generateMipmaps=!0,a.minFilter=e,a.magFilter=n,a.anisotropy=g,y.push(a),{tex:a,promesa:i}},C=b(`/texturas/aventura/pasto.webp`),w=b(`/texturas/aventura/tierra.webp`),T=b(`/texturas/aventura/roca.webp`),E=Promise.all([C.promesa,w.promesa,T.promesa]).then(()=>void 0),D={uTexPasto:{value:C.tex},uTexTierra:{value:w.tex},uTexRoca:{value:T.tex},uColorPasto:{value:new i(o.colores.pasto)},uColorPastoPunta:{value:new i(o.colores.pastoPunta)},uColorTierra:{value:new i(o.colores.tierra)},uColorRoca:{value:new i(o.colores.roca)}},O=new h({color:`#ffffff`,transparent:!0});O.customProgramCacheKey=()=>`aventura-relieve-${o.id}${c?`-prado`:``}${o.vuelo?`-vuelo`:``}`;let k=c?`// Prado recién cortado en franjas de 2 m que cruzan el camino, con margaritas diminutas.
float borde = bordeCamino(sT);
float enPrado = 1.0 - smoothstep(borde - 1.1, borde + 0.9, axT);
float franja = smoothstep(-0.22, 0.22, sin(sT * 1.5707963));
vec3 colPrado = mix(colPasto * 0.90, colPasto * 1.11 + vec3(0.025, 0.045, 0.008), franja);
vec2 celdaF = floor(vec2(xT, sT) * 1.45);
vec2 fCelda = fract(vec2(xT, sT) * 1.45) - 0.5;
float h1 = fract(sin(dot(celdaF, vec2(127.1, 311.7))) * 43758.5453);
float h2 = fract(sin(dot(celdaF, vec2(269.5, 183.3))) * 43758.5453);
vec2 offF = (vec2(h1, h2) - 0.5) * 0.58;
float dFlor = length(fCelda - offF);
float tieneFlor = step(0.76, fract(h1 * 17.3 + h2 * 31.7));
float cercaFlor = 1.0 - smoothstep(18.0, 52.0, sT - uS);
float petalo = (1.0 - smoothstep(0.055, 0.11, dFlor)) * tieneFlor * cercaFlor;
float centroF = (1.0 - smoothstep(0.018, 0.048, dFlor)) * tieneFlor * cercaFlor;
colPrado = mix(colPrado, vec3(0.98, 0.97, 0.92), petalo * 0.88);
colPrado = mix(colPrado, vec3(0.98, 0.82, 0.20), centroF * 0.95);

// Roca proyectada de frente (s, altura) / 7 donde la pendiente es fuerte.
vec3 rTex = texture2D(uTexRoca, vec2(sT, yT) / 7.0).rgb;
float detR = dot(rTex, vec3(0.299, 0.587, 0.114));
vec3 colRoca = uColorRoca * (0.58 + 1.42 * detR) + (rTex - vec3(detR)) * 0.24;
float factorRoca = smoothstep(0.14, 0.34, vPendiente);

vec3 albedo = mix(colPasto, colPrado, enPrado);
albedo = mix(albedo, colRoca, factorRoca);

float aoOrilla = 1.0;`:o.vuelo?`// Orilla de arena húmeda, playa clara y laderas verdes con roca solo en lo más parado.
float borde = bordeCamino(sT);
float enPlaya = 1.0 - smoothstep(borde + 1.6, borde + 3.0, axT + 0.7 * sin(sT * 0.31 + xT * 0.5));
vec3 tA = texture2D(uTexTierra, vec2(xT, sT) / 5.5).rgb;
float detT = dot(tA, vec3(0.299, 0.587, 0.114));
vec3 colArena = mix(uColorTierra, vec3(0.80, 0.70, 0.50), 0.55) * (0.62 + 0.95 * detT);
colArena *= mix(0.58, 1.0, smoothstep(0.24, 0.62, yT));

vec3 rTex = texture2D(uTexRoca, vec2(sT, yT) / 7.0).rgb;
float detR = dot(rTex, vec3(0.299, 0.587, 0.114));
vec3 colRoca = uColorRoca * (0.62 + 1.42 * detR) + (rTex - vec3(detR)) * 0.24;
float vetas = 0.10 * sin(sT * 0.19 + yT * 0.45) + 0.06 * sin(sT * 0.43 - yT * 0.8);
float factorRoca = smoothstep(0.38, 0.56, vPendiente + vetas);

// Potreros de distintos verdes, separados por hileras, como se ven las montañas desde el aire.
float parcela = sin(xT * 0.16 + sin(sT * 0.05) * 2.0) * sin(sT * 0.085 + sin(xT * 0.09) * 1.6);
colPasto *= 1.0 + 0.16 * smoothstep(0.08, 0.34, parcela) - 0.12 * smoothstep(0.08, 0.34, -parcela);
float hilera = 1.0 - smoothstep(0.0, 0.07, abs(parcela - 0.08));
colPasto *= 1.0 - 0.22 * hilera * smoothstep(12.0, 18.0, axT);
// Caminitos de vaca que rayan las laderas paradas.
float caminito = smoothstep(0.45, 1.0, sin(yT * 4.4 + 1.7 * sin(sT * 0.11 + xT * 0.07) + 0.8 * sin(sT * 0.37)));
colPasto *= 1.0 - 0.24 * caminito * smoothstep(0.10, 0.28, vPendiente) * (1.0 - smoothstep(55.0, 105.0, sT - uS));

vec3 albedo = mix(colPasto, colArena, enPlaya);
albedo = mix(albedo, colRoca, factorRoca);
float aoOrilla = 1.0;`:`// Calzada de tierra con orilla irregular y dos huellas más oscuras y lisas a ±1.5 m.
float borde = bordeCamino(sT);
float enCamino = 1.0 - smoothstep(borde - 0.85, borde + 0.65, axT);
vec3 tA = texture2D(uTexTierra, vec2(xT, sT) / 5.5).rgb;
vec3 tB = texture2D(uTexTierra, vec2(xT, sT) / 14.0 + vec2(0.21, 0.48)).rgb;
vec3 tTex = mix(tA, tB, 0.35);
float dHuella = (axT - 1.5) * 1.85;
float huella = exp(-(dHuella * dHuella)) * enCamino;
float detT = dot(tTex, vec3(0.299, 0.587, 0.114));
float detSuave = mix(detT, 0.38, huella * 0.55);
vec3 colTierra = uColorTierra * (0.60 + 1.08 * detSuave) + (tTex - vec3(detT)) * (0.30 * (1.0 - huella * 0.5));
colTierra *= mix(1.0, 0.80, huella * 0.85);

// Roca proyectada de frente (s, altura) / 7 donde la pendiente es fuerte.
vec3 rTex = texture2D(uTexRoca, vec2(sT, yT) / 7.0).rgb;
float detR = dot(rTex, vec3(0.299, 0.587, 0.114));
vec3 colRoca = uColorRoca * (0.58 + 1.42 * detR) + (rTex - vec3(detR)) * 0.24;
float factorRoca = smoothstep(0.14, 0.34, vPendiente);

vec3 albedo = mix(colPasto, colTierra, enCamino);
albedo = mix(albedo, colRoca, factorRoca);

// Sombra suave a la orilla del camino, al pie del risco y nubes lentas cruzando el valle.
float dOrilla = (axT - borde) * 1.35;
float aoOrilla = 1.0 - 0.13 * exp(-(dOrilla * dOrilla));`;O.onBeforeCompile=e=>{Object.assign(e.uniforms,D),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTerreno;
varying float vPendiente;
${f}`).replace(`#include <beginnormal_vertex>`,`float corrimiento = mod(uS, 2.0);
float zLocal = position.z + corrimiento;
float sAbs = uS - zLocal;
float hC = altura(position.x, sAbs);
float eps = 0.6;
float hX = altura(position.x + eps, sAbs);
float hS = altura(position.x, sAbs + eps);
vec3 objectNormal = normalize(vec3(-(hX - hC) / eps, 1.0, (hS - hC) / eps));
vTerreno = vec3(position.x, hC, sAbs);
vPendiente = 1.0 - objectNormal.y;`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position.x, hC, zLocal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uTexPasto;
uniform sampler2D uTexTierra;
uniform sampler2D uTexRoca;
uniform vec3 uColorPasto;
uniform vec3 uColorPastoPunta;
uniform vec3 uColorTierra;
uniform vec3 uColorRoca;
uniform float uTiempo;
uniform float uS;
varying vec3 vTerreno;
varying float vPendiente;
${f}`).replace(`#include <map_fragment>`,`float xT = vTerreno.x;
float yT = vTerreno.y;
float sT = vTerreno.z;
float axT = abs(xT);
// El final del valle se desvanece, como neblina, sobre el paisaje pintado.
diffuseColor.a *= 1.0 - smoothstep(146., 196., sT - uS);
if (diffuseColor.a < 0.01) discard;

// Pasto a dos escalas distintas para romper la repetición + manchas grandes de luz y sombra.
vec3 pA = texture2D(uTexPasto, vec2(xT, sT) / 6.0).rgb;
vec3 pB = texture2D(uTexPasto, vec2(xT, sT) / 17.3 + vec2(0.37, 0.61)).rgb;
vec3 pTex = mix(pA, pB, 0.42);
float detP = dot(pTex, vec3(0.299, 0.587, 0.114));
vec3 colPasto = uColorPasto * (0.64 + 1.32 * detP) + (pTex - vec3(detP)) * 0.28;
float mancha = sin(xT * 0.075 + sin(sT * 0.045) * 1.4) * cos(sT * 0.052 - xT * 0.04);
colPasto = mix(colPasto * 0.85, mix(colPasto, uColorPastoPunta, 0.42), smoothstep(-0.58, 0.62, mancha));

// Donde ya no hay matas, el suelo toma el tono del pasto alto para que la loma combine.
vec3 colAlto = mix(uColorPasto, uColorPastoPunta, 0.52) * (0.62 + 0.86 * detP);
colPasto = mix(colPasto, colAlto, 0.5 + 0.35 * max(smoothstep(16.0, 34.0, axT), smoothstep(26.0, 70.0, sT - uS)));

${k}
float pieRisco = smoothstep(0.04, 0.18, vPendiente) * (1.0 - smoothstep(0.24, 0.55, vPendiente)) * smoothstep(20.0, 27.0, axT);
float aoRisco = 1.0 - 0.24 * pieRisco;
float sombraNube = mix(1.0, 0.76, nube(xT, sT, uTiempo));

diffuseColor.rgb *= albedo * aoOrilla * aoRisco * sombraNube;`)},a.doblar(O);let A=new r(m,O);return A.receiveShadow=!0,A.frustumCulled=!1,A.renderOrder=-3,{malla:A,altura:l,glsl:f,listo:E,actualizar:()=>{},disponer:()=>{v=!1,m.dispose(),O.dispose();for(let e of y)e.dispose()}}}var w=new Set([`ceiba`,`arbol`,`guayacan`,`arbusto`,`mata_flores`]),T=e=>w.has(e),E={ancha:[.005,.505,.495,.995],menuda:[.505,.505,.995,.995],flores:[.005,.005,.495,.495],helecho:[.505,.005,.995,.495]},D=.008,O=.992;function k(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function A(){return{pos:[],norm:[],uv:[],col:[],viento:[],idx:[]}}function j(e,t,n,r,i,a,o,s,c,l,u){let d=e.pos.length/3;return e.pos.push(t,n,r),e.norm.push(i,a,o),e.uv.push(s,c),e.col.push(l.r,l.g,l.b),e.viento.push(u),d}function M(e,t,n,r,a,s){let c=new o,l=new o,u=new o,d=new o,f=new i,p=[];for(let i=0;i<t.length;i++){let o=t[i];i===0?c.subVectors(t[1],o).normalize():i===t.length-1?c.subVectors(o,t[i-1]).normalize():c.subVectors(t[i+1],t[i-1]).normalize(),l.set(+(Math.abs(c.y)>.9),Math.abs(c.y)>.9?0:1,0),u.crossVectors(c,l).normalize(),d.crossVectors(c,u).normalize();let m=i/(t.length-1);f.copy(a).lerp(s,m);let h=n[i],g=[];for(let t=0;t<r;t++){let n=t/r*Math.PI*2,i=Math.cos(n),a=Math.sin(n),s=u.x*i+d.x*a,c=u.y*i+d.y*a,l=u.z*i+d.z*a,p=.85+.15*m,_=f.clone().multiplyScalar(p);g.push(j(e,o.x+s*h,o.y+c*h,o.z+l*h,s,c,l,D,O,_,0))}p.push(g)}for(let t=0;t<p.length-1;t++){let n=p[t],i=p[t+1];for(let t=0;t<r;t++){let a=(t+1)%r;e.idx.push(n[t],n[a],i[t],n[a],i[a],i[t])}}}function N(e,t,n,r,a,c,l,u,d,f,p,m,h=!1){let g=new o().subVectors(t,r);g.lengthSq()<1e-4?g.set(0,1,0):g.normalize();let _=Math.abs(g.y)>.92?new o(1,0,0):new o(0,1,0),v=new o().crossVectors(_,g).normalize(),y=new o().crossVectors(g,v).normalize(),b=h?(m()-.5)*.4:m()*Math.PI*2,x=Math.cos(b),S=Math.sin(b),C=new o().addScaledVector(v,x).addScaledVector(y,S),w=new o().addScaledVector(v,-S).addScaledVector(y,x);if(h)C.crossVectors(new o(0,1,0),g).normalize(),w.copy(g).multiplyScalar(.65).add(new o(0,.76,0)).normalize();else{let e=(m()-.5)*.65;C.addScaledVector(g,e).normalize(),w.addScaledVector(g,(m()-.5)*.65).normalize()}let T=a*.5,E=h?[[-T,0],[T,0],[T,a],[-T,a]]:[[-T,-T],[T,-T],[T,T],[-T,T]],[D,O,k,A]=c,M=[[D,O],[k,O],[k,A],[D,A]],N=(m()-.5)*.035,P=(m()-.5)*.07,F=new o,I=new o,L=new o().copy(n).lerp(r,.35),R=new i,z=[];for(let r=0;r<4;r++){let[i,a]=E[r];F.copy(t).addScaledVector(C,i).addScaledVector(w,a),I.subVectors(F,L),I.y+=.25,I.lengthSq()<1e-4?I.set(0,1,0):I.normalize();let o=s.clamp((F.y-d)/Math.max(.2,f-d),0,1),c=s.clamp(F.distanceTo(n)/Math.max(.3,p),0,1),m=s.clamp(.18+.52*o+.36*c,0,1);R.copy(l).lerp(u,m),R.offsetHSL(N,0,P);let h=s.clamp(.16+.84*c*(.35+.65*o),.14,1);z.push(j(e,F.x,F.y,F.z,I.x,I.y,I.z,M[r][0],M[r][1],R,h))}e.idx.push(z[0],z[1],z[2],z[0],z[2],z[3])}function P(e,t,n,r,i,a,s,c,l){let u=new o,d=1/0,f=-1/0;for(let e of t)u.x+=e.cx,u.y+=e.cy,u.z+=e.cz,d=Math.min(d,e.cy-e.ry),f=Math.max(f,e.cy+e.ry);u.divideScalar(t.length);let p=.5;for(let e of t){let t=Math.hypot(e.cx-u.x,e.cy-u.y,e.cz-u.z)+Math.max(e.rx,e.ry,e.rz);t>p&&(p=t)}let m=new o,h=new o,g=Math.PI*(3-Math.sqrt(5));for(let o=0;o<n;o++){let _=t[o%t.length],v=Math.floor(o/t.length),y=Math.ceil(n/t.length),b=1-(v+.5)/y*1.85,x=Math.sqrt(Math.max(0,1-b*b)),S=v*g+l()*.7,C=.62+l()*.44;m.set(_.cx,_.cy,_.cz),h.set(_.cx+Math.cos(S)*x*_.rx*C,_.cy+b*_.ry*C,_.cz+Math.sin(S)*x*_.rz*C),N(e,h,u,m,r+l()*(i-r),a[Math.floor(l()*a.length)],s,c,d,f,p,l)}}function F(e,t){let n=k(t+17),r=A();if(e===`ceiba`){let e=new i(`#5a5045`),t=new i(`#847768`),a=(n()-.5)*.35,s=(n()-.5)*.35;M(r,[new o(0,-.5,0),new o(a*.3,1.3,s*.3),new o(a*.7,2.8,s*.7),new o(a,4.1,s)],[.64,.46,.38,.32],7,e,t);for(let i=0;i<4;i++){let a=i/4*Math.PI*2+n()*.45,s=Math.cos(a),c=Math.sin(a);M(r,[new o(s*.25,.95,c*.25),new o(s*.75,.15,c*.75),new o(s*1.3,-.55,c*1.3)],[.26,.19,.11],5,e,t)}let c=[{cx:a,cy:5.7,cz:s,rx:2.5,ry:1.35,rz:2.5}];for(let i=0;i<5;i++){let l=i/5*Math.PI*2+n()*.35,u=2.1+n()*1.05,d=a+Math.cos(l)*u,f=4.9+n()*.75,p=s+Math.sin(l)*u;c.push({cx:d,cy:f+.35,cz:p,rx:1.85+n()*.45,ry:1.05+n()*.25,rz:1.85+n()*.45}),i<4&&M(r,[new o(a,3.6,s),new o((a+d)*.55,4.35,(s+p)*.55),new o(d*.85,f,p*.85)],[.24,.17,.1],5,e,t)}P(r,c,150,1.35,2.1,[E.ancha,E.ancha,E.menuda],new i(`#275424`),new i(`#7ebc46`),n)}else if(e===`arbol`||e===`guayacan`){let t=e===`guayacan`,a=new i(t?`#563c27`:`#5a3d28`),s=new i(t?`#7d5a3d`:`#7b583c`),c=(n()-.5)*.3,l=(n()-.5)*.3,u=t?2.7:2.9;M(r,[new o(0,-.45,0),new o(c*.4,u*.5,l*.4),new o(c,u,l)],[.36,.26,.2],6,a,s);for(let e=0;e<3;e++){let t=e/3*Math.PI*2+n()*.6;M(r,[new o(Math.cos(t)*.15,.5,Math.sin(t)*.15),new o(Math.cos(t)*.68,-.45,Math.sin(t)*.68)],[.16,.08],4,a,s)}let d=[{cx:c,cy:u+1.45,cz:l,rx:1.65,ry:1.45,rz:1.65}];for(let e=0;e<3;e++){let t=e/3*Math.PI*2+n()*.5,i=1.15+n()*.45,f=c+Math.cos(t)*i,p=u+.85+n()*.55,m=l+Math.sin(t)*i;d.push({cx:f,cy:p+.25,cz:m,rx:1.3+n()*.3,ry:1.15+n()*.25,rz:1.3+n()*.3}),M(r,[new o(c,u-.3,l),new o(f*.82,p-.1,m*.82)],[.14,.07],4,a,s)}P(r,d,90,1.15,1.75,t?[E.flores,E.flores,E.menuda]:[E.ancha,E.menuda],t?new i(`#c97e0c`):new i(`#285926`),t?new i(`#ffe44c`):new i(`#86c449`),n)}else if(e===`arbusto`){let e=new i(`#4d3523`),t=new i(`#6a4b32`);M(r,[new o(0,-.25,0),new o(0,.5,0)],[.14,.08],5,e,t),P(r,[{cx:0,cy:.72,cz:0,rx:1.05,ry:.72,rz:1.05},{cx:.65,cy:.56,cz:.2,rx:.78,ry:.58,rz:.78},{cx:-.6,cy:.54,cz:-.25,rx:.76,ry:.56,rz:.76},{cx:.05,cy:.52,cz:-.58,rx:.72,ry:.54,rz:.72}],30,.78,1.18,[E.ancha,E.menuda],new i(`#285c27`),new i(`#7cbf47`),n);let a=new o(0,.55,0);for(let e=0;e<6;e++){let t=e/6*Math.PI*2+n()*.4;N(r,new o(Math.cos(t)*.42,.05,Math.sin(t)*.42),a,new o(0,.05,0),.95+n()*.35,E.helecho,new i(`#2c6328`),new i(`#80c44d`),0,1.1,1.2,n,!0)}}else{let e=[[`#b53a64`,`#ff9ec2`],[`#c97e12`,`#ffe05c`],[`#6a3ea1`,`#cf9eff`],[`#c75b2b`,`#ffab73`],[`#98a8b5`,`#ffffff`]],[a,s]=e[Math.abs(t)%e.length],c=new o(0,.38,0);for(let e=0;e<4;e++){let t=e/4*Math.PI*2+n()*.4;N(r,new o(Math.cos(t)*.2,.02,Math.sin(t)*.2),c,new o(0,.02,0),.65+n()*.2,E.helecho,new i(`#2c6127`),new i(`#75b842`),0,.75,.75,n,!0)}P(r,[{cx:0,cy:.42,cz:0,rx:.48,ry:.34,rz:.48},{cx:.28,cy:.32,cz:.14,rx:.36,ry:.26,rz:.36},{cx:-.25,cy:.3,cz:-.16,rx:.34,ry:.25,rz:.34}],10,.46,.72,[E.flores],new i(a),new i(s),n)}let a=new c;return a.setAttribute(`position`,new f(r.pos,3)),a.setAttribute(`normal`,new f(r.norm,3)),a.setAttribute(`uv`,new f(r.uv,2)),a.setAttribute(`color`,new f(r.col,3)),a.setAttribute(`aViento`,new f(r.viento,1)),a.setIndex(r.idx),a}function I(r){let a=!0,o=()=>{},s=new Promise(e=>{o=e}),c=new t().load(d(`/texturas/aventura/hojas.webp`),()=>{a&&o()},void 0,()=>o());c.colorSpace=p,c.generateMipmaps=!0,c.minFilter=e,c.magFilter=n;let u=`
attribute float aViento;
varying float vHoja;
`,f=`
#include <begin_vertex>
vHoja = step(0.01, aViento);
float faseHoja = uTiempo * 2.1 + transformed.x * 0.7 + transformed.z * 0.55 + aViento * 1.9;
transformed.x += sin(faseHoja) * 0.14 * aViento;
transformed.z += cos(faseHoja * 0.85 + 1.1) * 0.09 * aViento;
transformed.y += sin(faseHoja * 1.35) * 0.04 * aViento;
`,g=`
#ifdef USE_MAP
  // Descarta la esquina blanca de 24 px en tarjetas de hojas (se reserva solo para troncos y ramas).
  if (vHoja > 0.5 && vMapUv.x < 0.055 && vMapUv.y > 0.945) discard;
  vec4 sampledDiffuseColor = texture2D( map, vMapUv );
  diffuseColor *= sampledDiffuseColor;
#endif
`,_=new h({color:new i(1.34,1.3,1.12),map:c,alphaTest:.45,side:2,vertexColors:!0});_.customProgramCacheKey=()=>`aventura-follaje`,_.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${u}`).replace(`#include <begin_vertex>`,f),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHoja;`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <map_fragment>`,g).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
  float contraSol = pow(saturate(dot(-geometryViewDir, directionalLights[0].direction)), 2.4);
  reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * (0.28 * contraSol * vHoja);
#endif`)},r.doblar(_);let v=new l({depthPacking:m,map:c,alphaTest:.45,side:2});return v.customProgramCacheKey=()=>`aventura-follaje-sombra`,v.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${u}`).replace(`#include <begin_vertex>`,f),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHoja;`).replace(`#include <map_fragment>`,g)},r.doblar(v),{material:_,sombra:v,listo:s,disponer:()=>{a=!1,_.dispose(),v.dispose(),c.dispose()}}}export{C as i,I as n,T as r,F as t};