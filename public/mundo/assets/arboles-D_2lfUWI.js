import{An as e,I as t,It as n,L as r,Lt as i,Pt as a,Tt as o,W as s,an as c,dn as l,it as u,jt as d,ln as f,lr as p,wn as m,wt as h}from"./index-xs-ur_fI.js";var g=220,_=18,v=2,y=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function b(e){let t=[0];for(let e=1.2;e<=12.01;e+=1.2)t.push(Number(e.toFixed(2)));for(let e=13.6;e<=36.01;e+=1.6)t.push(Number(e.toFixed(2)));for(let e=40;e<=72.01;e+=4)t.push(e);e&&t.push(78,86,96);let n=[];for(let e=t.length-1;e>=1;e--)n.push(-t[e]);for(let e=0;e<t.length;e++)n.push(t[e]);return n}function x(e){let n=b(e),i=n.length,a=e?48:_,o=e?g+(a-_):g,s=Math.round(o/v)+1,c=i*s,l=new Float32Array(c*3),u=new Float32Array(c*3),d=0;for(let e=0;e<s;e++){let t=a-e*v;for(let e=0;e<i;e++)l[d*3]=n[e],l[d*3+1]=0,l[d*3+2]=t,u[d*3]=0,u[d*3+1]=1,u[d*3+2]=0,d++}let f=(i-1)*(s-1),p=new Uint32Array(f*6),m=0;for(let e=0;e<s-1;e++)for(let t=0;t<i-1;t++){let n=e*i+t,r=n+1,a=n+i,o=a+1;p[m++]=n,p[m++]=r,p[m++]=a,p[m++]=r,p[m++]=o,p[m++]=a}let h=new r;return h.setAttribute(`position`,new t(l,3)),h.setAttribute(`normal`,new t(u,3)),h.setIndex(new t(p,1)),h}function S(e){let t=e.calzada,n=e.loma,r=e.risco,i=e=>Number.isInteger(e)?`${e}.0`:`${e}`;if(e.prado)return{altura:(e,n)=>{let r=Math.abs(e),i=(Math.sin(n*.13+e*.45)*.015+Math.sin(n*.31-e*.7)*.01)*y(t-1,t+5,r),a=.85+.09*Math.sin(n*.024+e*.04)+.06*Math.cos(n*.047-e*.055),o=1.8*y(t+3,34,r),s=12.8*y(34,70,r),c=3.6*y(70,96,r);return i+(o+s+c)*a},glsl:`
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
`}}function C(e,t,n){let r=!!t.prado,{altura:c,glsl:u}=S(t),d=x(r),g=n===`alta`?8:n===`media`?4:1,_=new m,v=!0,y=[],b=e=>{let t=()=>{},n=new Promise(e=>{t=e}),r=_.load(p(e),()=>{v&&t()},void 0,()=>t());return r.colorSpace=l,r.wrapS=f,r.wrapT=f,r.generateMipmaps=!0,r.minFilter=o,r.magFilter=h,r.anisotropy=g,y.push(r),{tex:r,promesa:n}},C=b(`/texturas/aventura/pasto.webp`),w=b(`/texturas/aventura/tierra.webp`),T=b(`/texturas/aventura/roca.webp`),E=Promise.all([C.promesa,w.promesa,T.promesa]).then(()=>void 0),D={uTexPasto:{value:C.tex},uTexTierra:{value:w.tex},uTexRoca:{value:T.tex},uColorPasto:{value:new s(t.colores.pasto)},uColorPastoPunta:{value:new s(t.colores.pastoPunta)},uColorTierra:{value:new s(t.colores.tierra)},uColorRoca:{value:new s(t.colores.roca)}},O=new i({color:`#ffffff`,transparent:!0});O.customProgramCacheKey=()=>`aventura-relieve-${t.id}${r?`-prado`:``}${t.vuelo?`-vuelo`:``}`;let k=r?`// Prado recién cortado en franjas de 2 m que cruzan el camino, con margaritas diminutas.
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

float aoOrilla = 1.0;`:t.vuelo?`// Orilla de arena húmeda, playa clara y laderas verdes con roca solo en lo más parado.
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
${u}`).replace(`#include <beginnormal_vertex>`,`float corrimiento = mod(uS, 2.0);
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
${u}`).replace(`#include <map_fragment>`,`float xT = vTerreno.x;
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

diffuseColor.rgb *= albedo * aoOrilla * aoRisco * sombraNube;`)},e.doblar(O);let A=new a(d,O);return A.receiveShadow=!0,A.frustumCulled=!1,A.renderOrder=-3,{malla:A,altura:c,glsl:u,listo:E,actualizar:()=>{},disponer:()=>{v=!1,d.dispose(),O.dispose();for(let e of y)e.dispose()}}}var w=new Set([`ceiba`,`arbol`,`guayacan`,`arbusto`,`mata_flores`]),T=e=>w.has(e),E={ancha:[.005,.505,.495,.995],menuda:[.505,.505,.995,.995],flores:[.005,.005,.495,.495],helecho:[.505,.005,.995,.495]},D=.008,O=.992;function k(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function A(){return{pos:[],norm:[],uv:[],col:[],viento:[],idx:[]}}function j(e,t,n,r,i,a,o,s,c,l,u){let d=e.pos.length/3;return e.pos.push(t,n,r),e.norm.push(i,a,o),e.uv.push(s,c),e.col.push(l.r,l.g,l.b),e.viento.push(u),d}function M(t,n,r,i,a,o){let c=new e,l=new e,u=new e,d=new e,f=new s,p=[];for(let e=0;e<n.length;e++){let s=n[e];e===0?c.subVectors(n[1],s).normalize():e===n.length-1?c.subVectors(s,n[e-1]).normalize():c.subVectors(n[e+1],n[e-1]).normalize(),l.set(+(Math.abs(c.y)>.9),Math.abs(c.y)>.9?0:1,0),u.crossVectors(c,l).normalize(),d.crossVectors(c,u).normalize();let m=e/(n.length-1);f.copy(a).lerp(o,m);let h=r[e],g=[];for(let e=0;e<i;e++){let n=e/i*Math.PI*2,r=Math.cos(n),a=Math.sin(n),o=u.x*r+d.x*a,c=u.y*r+d.y*a,l=u.z*r+d.z*a,p=.85+.15*m,_=f.clone().multiplyScalar(p);g.push(j(t,s.x+o*h,s.y+c*h,s.z+l*h,o,c,l,D,O,_,0))}p.push(g)}for(let e=0;e<p.length-1;e++){let n=p[e],r=p[e+1];for(let e=0;e<i;e++){let a=(e+1)%i;t.idx.push(n[e],n[a],r[e],n[a],r[a],r[e])}}}function N(t,n,r,i,a,o,c,l,u,f,p,m,h=!1){let g=new e().subVectors(n,i);g.lengthSq()<1e-4?g.set(0,1,0):g.normalize();let _=Math.abs(g.y)>.92?new e(1,0,0):new e(0,1,0),v=new e().crossVectors(_,g).normalize(),y=new e().crossVectors(g,v).normalize(),b=h?(m()-.5)*.4:m()*Math.PI*2,x=Math.cos(b),S=Math.sin(b),C=new e().addScaledVector(v,x).addScaledVector(y,S),w=new e().addScaledVector(v,-S).addScaledVector(y,x);if(h)C.crossVectors(new e(0,1,0),g).normalize(),w.copy(g).multiplyScalar(.65).add(new e(0,.76,0)).normalize();else{let e=(m()-.5)*.65;C.addScaledVector(g,e).normalize(),w.addScaledVector(g,(m()-.5)*.65).normalize()}let T=a*.5,E=h?[[-T,0],[T,0],[T,a],[-T,a]]:[[-T,-T],[T,-T],[T,T],[-T,T]],[D,O,k,A]=o,M=[[D,O],[k,O],[k,A],[D,A]],N=(m()-.5)*.035,P=(m()-.5)*.07,F=new e,I=new e,L=new e().copy(r).lerp(i,.35),R=new s,z=[];for(let e=0;e<4;e++){let[i,a]=E[e];F.copy(n).addScaledVector(C,i).addScaledVector(w,a),I.subVectors(F,L),I.y+=.25,I.lengthSq()<1e-4?I.set(0,1,0):I.normalize();let o=d.clamp((F.y-u)/Math.max(.2,f-u),0,1),s=d.clamp(F.distanceTo(r)/Math.max(.3,p),0,1),m=d.clamp(.18+.52*o+.36*s,0,1);R.copy(c).lerp(l,m),R.offsetHSL(N,0,P);let h=d.clamp(.16+.84*s*(.35+.65*o),.14,1);z.push(j(t,F.x,F.y,F.z,I.x,I.y,I.z,M[e][0],M[e][1],R,h))}t.idx.push(z[0],z[1],z[2],z[0],z[2],z[3])}function P(t,n,r,i,a,o,s,c,l){let u=new e,d=1/0,f=-1/0;for(let e of n)u.x+=e.cx,u.y+=e.cy,u.z+=e.cz,d=Math.min(d,e.cy-e.ry),f=Math.max(f,e.cy+e.ry);u.divideScalar(n.length);let p=.5;for(let e of n){let t=Math.hypot(e.cx-u.x,e.cy-u.y,e.cz-u.z)+Math.max(e.rx,e.ry,e.rz);t>p&&(p=t)}let m=new e,h=new e,g=Math.PI*(3-Math.sqrt(5));for(let e=0;e<r;e++){let _=n[e%n.length],v=Math.floor(e/n.length),y=Math.ceil(r/n.length),b=1-(v+.5)/y*1.85,x=Math.sqrt(Math.max(0,1-b*b)),S=v*g+l()*.7,C=.62+l()*.44;m.set(_.cx,_.cy,_.cz),h.set(_.cx+Math.cos(S)*x*_.rx*C,_.cy+b*_.ry*C,_.cz+Math.sin(S)*x*_.rz*C),N(t,h,u,m,i+l()*(a-i),o[Math.floor(l()*o.length)],s,c,d,f,p,l)}}function F(t,n){let i=k(n+17),a=A();if(t===`ceiba`){let t=new s(`#5a5045`),n=new s(`#847768`),r=(i()-.5)*.35,o=(i()-.5)*.35;M(a,[new e(0,-.5,0),new e(r*.3,1.3,o*.3),new e(r*.7,2.8,o*.7),new e(r,4.1,o)],[.64,.46,.38,.32],7,t,n);for(let r=0;r<4;r++){let o=r/4*Math.PI*2+i()*.45,s=Math.cos(o),c=Math.sin(o);M(a,[new e(s*.25,.95,c*.25),new e(s*.75,.15,c*.75),new e(s*1.3,-.55,c*1.3)],[.26,.19,.11],5,t,n)}let c=[{cx:r,cy:5.7,cz:o,rx:2.5,ry:1.35,rz:2.5}];for(let s=0;s<5;s++){let l=s/5*Math.PI*2+i()*.35,u=2.1+i()*1.05,d=r+Math.cos(l)*u,f=4.9+i()*.75,p=o+Math.sin(l)*u;c.push({cx:d,cy:f+.35,cz:p,rx:1.85+i()*.45,ry:1.05+i()*.25,rz:1.85+i()*.45}),s<4&&M(a,[new e(r,3.6,o),new e((r+d)*.55,4.35,(o+p)*.55),new e(d*.85,f,p*.85)],[.24,.17,.1],5,t,n)}P(a,c,150,1.35,2.1,[E.ancha,E.ancha,E.menuda],new s(`#275424`),new s(`#7ebc46`),i)}else if(t===`arbol`||t===`guayacan`){let n=t===`guayacan`,r=new s(n?`#563c27`:`#5a3d28`),o=new s(n?`#7d5a3d`:`#7b583c`),c=(i()-.5)*.3,l=(i()-.5)*.3,u=n?2.7:2.9;M(a,[new e(0,-.45,0),new e(c*.4,u*.5,l*.4),new e(c,u,l)],[.36,.26,.2],6,r,o);for(let t=0;t<3;t++){let n=t/3*Math.PI*2+i()*.6;M(a,[new e(Math.cos(n)*.15,.5,Math.sin(n)*.15),new e(Math.cos(n)*.68,-.45,Math.sin(n)*.68)],[.16,.08],4,r,o)}let d=[{cx:c,cy:u+1.45,cz:l,rx:1.65,ry:1.45,rz:1.65}];for(let t=0;t<3;t++){let n=t/3*Math.PI*2+i()*.5,s=1.15+i()*.45,f=c+Math.cos(n)*s,p=u+.85+i()*.55,m=l+Math.sin(n)*s;d.push({cx:f,cy:p+.25,cz:m,rx:1.3+i()*.3,ry:1.15+i()*.25,rz:1.3+i()*.3}),M(a,[new e(c,u-.3,l),new e(f*.82,p-.1,m*.82)],[.14,.07],4,r,o)}P(a,d,90,1.15,1.75,n?[E.flores,E.flores,E.menuda]:[E.ancha,E.menuda],n?new s(`#c97e0c`):new s(`#285926`),n?new s(`#ffe44c`):new s(`#86c449`),i)}else if(t===`arbusto`){let t=new s(`#4d3523`),n=new s(`#6a4b32`);M(a,[new e(0,-.25,0),new e(0,.5,0)],[.14,.08],5,t,n),P(a,[{cx:0,cy:.72,cz:0,rx:1.05,ry:.72,rz:1.05},{cx:.65,cy:.56,cz:.2,rx:.78,ry:.58,rz:.78},{cx:-.6,cy:.54,cz:-.25,rx:.76,ry:.56,rz:.76},{cx:.05,cy:.52,cz:-.58,rx:.72,ry:.54,rz:.72}],30,.78,1.18,[E.ancha,E.menuda],new s(`#285c27`),new s(`#7cbf47`),i);let r=new e(0,.55,0);for(let t=0;t<6;t++){let n=t/6*Math.PI*2+i()*.4;N(a,new e(Math.cos(n)*.42,.05,Math.sin(n)*.42),r,new e(0,.05,0),.95+i()*.35,E.helecho,new s(`#2c6328`),new s(`#80c44d`),0,1.1,1.2,i,!0)}}else{let t=[[`#b53a64`,`#ff9ec2`],[`#c97e12`,`#ffe05c`],[`#6a3ea1`,`#cf9eff`],[`#c75b2b`,`#ffab73`],[`#98a8b5`,`#ffffff`]],[r,o]=t[Math.abs(n)%t.length],c=new e(0,.38,0);for(let t=0;t<4;t++){let n=t/4*Math.PI*2+i()*.4;N(a,new e(Math.cos(n)*.2,.02,Math.sin(n)*.2),c,new e(0,.02,0),.65+i()*.2,E.helecho,new s(`#2c6127`),new s(`#75b842`),0,.75,.75,i,!0)}P(a,[{cx:0,cy:.42,cz:0,rx:.48,ry:.34,rz:.48},{cx:.28,cy:.32,cz:.14,rx:.36,ry:.26,rz:.36},{cx:-.25,cy:.3,cz:-.16,rx:.34,ry:.25,rz:.34}],10,.46,.72,[E.flores],new s(r),new s(o),i)}let o=new r;return o.setAttribute(`position`,new u(a.pos,3)),o.setAttribute(`normal`,new u(a.norm,3)),o.setAttribute(`uv`,new u(a.uv,2)),o.setAttribute(`color`,new u(a.col,3)),o.setAttribute(`aViento`,new u(a.viento,1)),o.setIndex(a.idx),o}function I(e){let t=!0,r=()=>{},a=new Promise(e=>{r=e}),u=new m().load(p(`/texturas/aventura/hojas.webp`),()=>{t&&r()},void 0,()=>r());u.colorSpace=l,u.generateMipmaps=!0,u.minFilter=o,u.magFilter=h;let d=`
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
`,_=new i({color:new s(1.34,1.3,1.12),map:u,alphaTest:.45,side:2,vertexColors:!0});_.customProgramCacheKey=()=>`aventura-follaje`,_.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${d}`).replace(`#include <begin_vertex>`,f),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHoja;`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <map_fragment>`,g).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
  float contraSol = pow(saturate(dot(-geometryViewDir, directionalLights[0].direction)), 2.4);
  reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * (0.28 * contraSol * vHoja);
#endif`)},e.doblar(_);let v=new n({depthPacking:c,map:u,alphaTest:.45,side:2});return v.customProgramCacheKey=()=>`aventura-follaje-sombra`,v.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${d}`).replace(`#include <begin_vertex>`,f),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHoja;`).replace(`#include <map_fragment>`,g)},e.doblar(v),{material:_,sombra:v,listo:a,disponer:()=>{t=!1,_.dispose(),v.dispose(),u.dispose()}}}export{C as i,I as n,T as r,F as t};