import{a as e,r as t,t as n}from"./particulas-DXGcPb0f.js";import{t as r}from"./cielo-CTl1orcm.js";import{At as i,Cn as a,Ct as o,F as s,Ft as c,I as l,It as u,Nt as d,On as f,U as p,at as m,cn as h,dt as g,in as _,kn as v,rt as y,sr as b,un as x,ut as S,wt as C}from"./index-BunAl7Y5.js";import{t as w}from"./decoradoRally-PD3HnaWk.js";var T={alta:[9e3,7e3],media:[3e3,1800],baja:[900,0]};function E(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function D(){let e=new Float32Array(90),t=new Float32Array(90),n=new Float32Array(30),r=new Uint16Array(54),i=E(4217),a=0,o=0;for(let s=0;s<6;s++){let c=a,l=s/6*Math.PI*2+(i()-.5)*.45,u=Math.cos(l),d=Math.sin(l),f=-d,p=u,m=u*(.04+i()*.08),h=d*(.04+i()*.08),g=.46+i()*.18,_=.055+i()*.02,v=.14+i()*.1,y=(r,i,o,s)=>{e[a*3]=m+f*r+u*o,e[a*3+1]=i,e[a*3+2]=h+p*r+d*o,t[a*3]=0,t[a*3+1]=1,t[a*3+2]=0,n[a]=s,a++};y(-_,0,0,0),y(_,0,0,0),y(-_*.58,g*.54,v*.36,.52),y(_*.58,g*.54,v*.36,.52),y(0,g,v,1),r[o++]=c,r[o++]=c+1,r[o++]=c+2,r[o++]=c+1,r[o++]=c+3,r[o++]=c+2,r[o++]=c+2,r[o++]=c+3,r[o++]=c+4}return{pos:e,norm:t,alturaT:n,idx:r}}function O(e,t,n,r){let i=new m,a=D(),o={value:0},c=new p(n.colores.pasto),l=new p(n.colores.pastoPunta),h=new p(`#c8a858`),_=r=>{let p=new g;p.setAttribute(`position`,new s(a.pos.slice(),3)),p.setAttribute(`normal`,new s(a.norm.slice(),3)),p.setAttribute(`aT`,new s(a.alturaT.slice(),1)),p.setIndex(new s(a.idx.slice(),1));let m=new Float32Array(r.maxCopias*4),_=new Float32Array(r.maxCopias*2),v=E(r.semilla);for(let e=0;e<r.maxCopias;e++){let t=e%2==0?1:-1,n=v(),i=t*(r.xMin+n*n*(r.xMax-r.xMin)),a=(e+v())/r.maxCopias*r.largo,o=v()>.84?.55+v()*.45:v()*.25,s=(r.eMin+v()*(r.eMax-r.eMin))*(1+o*.35),c=v()*Math.PI*2;m[e*4]=i,m[e*4+1]=a,m[e*4+2]=s,m[e*4+3]=c,_[e*2]=o,_[e*2+1]=v()*Math.PI*2}p.setAttribute(`aInst`,new S(m,4)),p.setAttribute(`aTono`,new S(_,2));let y={uAtras:{value:r.atras},uLargo:{value:r.largo},uFadeA:{value:new f(r.fadeInicioA,r.fadeFinA)},uFadeB:{value:new f(r.fadeInicioB,r.fadeFinB)},uJugador:o,uColorBase:{value:c},uColorPunta:{value:l},uColorSeco:{value:h}},b=new u({color:`#ffffff`,side:2});b.customProgramCacheKey=()=>`aventura-pasto-${n.id}${n.vuelo?`-vuelo`:``}`,b.onBeforeCompile=e=>{Object.assign(e.uniforms,y),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aT;
attribute vec4 aInst;
attribute vec2 aTono;
uniform float uAtras;
uniform float uLargo;
uniform vec2 uFadeA;
uniform vec2 uFadeB;
uniform float uJugador;
varying float vT;
varying float vSeco;
varying float vBrillo;
varying vec2 vPosS;
${t.glsl}`).replace(`#include <beginnormal_vertex>`,`float adelanteP = mod(aInst.y - uS + uAtras, uLargo) - uAtras;
float sAbsP = uS + adelanteP;
float xP = aInst.x;
float hC = altura(xP, sAbsP);
float epsP = 0.6;
float hX = altura(xP + epsP, sAbsP);
float hS = altura(xP, sAbsP + epsP);
vec3 normalTerreno = normalize(vec3(-(hX - hC) / epsP, 1.0, (hS - hC) / epsP));
vec3 objectNormal = normalTerreno;`).replace(`#include <begin_vertex>`,`float bordeP = bordeCamino(sAbsP);
float enPasto = ${n.vuelo?`smoothstep(bordeP + 1.6, bordeP + 3.6, abs(xP))`:`smoothstep(bordeP - 0.15, bordeP + 0.85, abs(xP))`};
float pendienteP = 1.0 - normalTerreno.y;
float sinRoca = 1.0 - ${n.vuelo?`smoothstep(0.30, 0.46, pendienteP)`:`smoothstep(0.14, 0.27, pendienteP)`};
float fadeEntrada = uFadeA.y > uFadeA.x ? smoothstep(uFadeA.x, uFadeA.y, adelanteP) : 1.0;
float fadeSalida = 1.0 - smoothstep(uFadeB.x, uFadeB.y, adelanteP);
float escalaP = aInst.z * enPasto * sinRoca * fadeEntrada * fadeSalida;

float cg = cos(aInst.w);
float sg = sin(aInst.w);
vec3 localP = vec3(
  position.x * cg + position.z * sg,
  position.y,
  -position.x * sg + position.z * cg
) * escalaP;

// Olas de viento que cruzan el valle y pequeño temblor propio de cada mata.
float olaV = sin(xP * 0.13 + sAbsP * 0.10 - uTiempo * 2.3) * 0.6
  + sin(xP * 0.25 - sAbsP * 0.08 - uTiempo * 3.3) * 0.4;
float rafaga = smoothstep(-0.2, 0.85, olaV);
float temblor = sin(uTiempo * 5.2 + aTono.y + xP * 1.6) * 0.05;
float flex = (0.10 + rafaga * 0.34 + temblor) * aT * aT * escalaP;
localP.x += flex * 0.82;
localP.z += flex * 0.55;
localP.y -= abs(flex) * 0.18;

// Las matas se apartan cuando pasa el jugador (a menos de 1,3 m).
vec2 dJug = vec2(xP - uJugador, adelanteP);
float distJ = length(dJug);
float aparta = (1.0 - smoothstep(0.15, 1.3, distJ)) * aT * step(0.001, escalaP);
vec2 dirJ = distJ > 0.001 ? dJug / distJ : vec2(1.0, 0.0);
localP.x += dirJ.x * aparta * 0.62;
localP.z -= dirJ.y * aparta * 0.62;
localP.y *= 1.0 - aparta * 0.32;

vec3 transformed = vec3(xP + localP.x, hC + localP.y - 0.04, -adelanteP + localP.z);
vT = aT;
vSeco = aTono.x;
vBrillo = rafaga * aT;
vPosS = vec2(xP, sAbsP);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uColorBase;
uniform vec3 uColorPunta;
uniform vec3 uColorSeco;
uniform float uTiempo;
varying float vT;
varying float vSeco;
varying float vBrillo;
varying vec2 vPosS;
${t.glsl}`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <map_fragment>`,`float manchaP = sin(vPosS.x * 0.075 + sin(vPosS.y * 0.045) * 1.4) * cos(vPosS.y * 0.052 - vPosS.x * 0.04);
vec3 baseCol = mix(uColorBase * 0.72, mix(uColorBase * 0.85, uColorPunta * 0.8, 0.35), smoothstep(-0.58, 0.62, manchaP));
vec3 puntaCol = mix(uColorPunta, uColorSeco, vSeco);
vec3 colHoja = mix(baseCol, puntaCol, smoothstep(0.08, 0.96, vT));
colHoja += puntaCol * (vBrillo * 0.16);
float sombraNube = mix(1.0, 0.76, nube(vPosS.x, vPosS.y, uTiempo));
diffuseColor.rgb *= colHoja * sombraNube;`)},e.doblar(b);let x=new d(p,b);return x.receiveShadow=!0,x.frustumCulled=!1,i.add(x),{geo:p,mat:b,malla:x}},v=_({maxCopias:T.alta[0],atras:8,largo:46,xMin:Math.max(4,n.calzada-.6),xMax:36,eMin:.82,eMax:1.25,fadeInicioA:0,fadeFinA:0,fadeInicioB:31,fadeFinB:38,semilla:1013}),y=_({maxCopias:T.alta[1],atras:-31,largo:64,xMin:Math.max(4,n.calzada-.4),xMax:56,eMin:1.35,eMax:2.05,fadeInicioA:31,fadeFinA:38,fadeInicioB:80,fadeFinB:95,semilla:2029}),b=e=>{let[t,n]=T[e];v.geo.instanceCount=t,y.geo.instanceCount=n,y.malla.visible=n>0};return b(r),{grupo:i,actualizar:e=>{o.value=e},cambiarCalidad:b,disponer:()=>{v.geo.dispose(),v.mat.dispose(),y.geo.dispose(),y.mat.dispose()}}}var k=220,A=18,j=2,M=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function N(e){let t=[0];for(let e=1.2;e<=12.01;e+=1.2)t.push(Number(e.toFixed(2)));for(let e=13.6;e<=36.01;e+=1.6)t.push(Number(e.toFixed(2)));for(let e=40;e<=72.01;e+=4)t.push(e);e&&t.push(78,86,96);let n=[];for(let e=t.length-1;e>=1;e--)n.push(-t[e]);for(let e=0;e<t.length;e++)n.push(t[e]);return n}function P(e){let t=N(e),n=t.length,r=e?48:A,i=e?k+(r-A):k,a=Math.round(i/j)+1,o=n*a,c=new Float32Array(o*3),u=new Float32Array(o*3),d=0;for(let e=0;e<a;e++){let i=r-e*j;for(let e=0;e<n;e++)c[d*3]=t[e],c[d*3+1]=0,c[d*3+2]=i,u[d*3]=0,u[d*3+1]=1,u[d*3+2]=0,d++}let f=(n-1)*(a-1),p=new Uint32Array(f*6),m=0;for(let e=0;e<a-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t,i=r+1,a=r+n,o=a+1;p[m++]=r,p[m++]=i,p[m++]=a,p[m++]=i,p[m++]=o,p[m++]=a}let h=new l;return h.setAttribute(`position`,new s(c,3)),h.setAttribute(`normal`,new s(u,3)),h.setIndex(new s(p,1)),h}function F(e){let t=e.calzada,n=e.loma,r=e.risco,i=e=>Number.isInteger(e)?`${e}.0`:`${e}`;if(e.prado)return{altura:(e,n)=>{let r=Math.abs(e),i=(Math.sin(n*.13+e*.45)*.015+Math.sin(n*.31-e*.7)*.01)*M(t-1,t+5,r),a=.85+.09*Math.sin(n*.024+e*.04)+.06*Math.cos(n*.047-e*.055),o=1.8*M(t+3,34,r),s=12.8*M(34,70,r),c=3.6*M(70,96,r);return i+(o+s+c)*a},glsl:`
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
`};let a=e.vuelo?50:62,o=n=>e.vuelo?-.95+1.85*M(t-1.2,t+2.8,n):0,s=e.vuelo?` - 0.95 + 1.85 * smoothstep(${i(t-1.2)}, ${i(t+2.8)}, ax)`:``;return{altura:(e,i)=>{let s=Math.abs(e),c=Math.sin(i*.13+e*.45)*.025+Math.sin(i*.31-e*.7)*.015,l=M(t+.6,t+6.5,s)*(.32+.24*Math.sin(i*.06+e*.18)+.14*Math.cos(i*.11-e*.25)),u=M(t+4,a,s),d=.78+.14*Math.sin(i*.023+e*.035)+.08*Math.sin(i*.051-e*.065),f=n*u*Math.sqrt(u)*d,p=Math.sin(i*.028+.7)+.35*Math.sin(i*.013-.4),m=M(.22,.58,p),h=M(.22,.58,-p),g=27.2+2.2*Math.sin(i*.073+.5)+1.1*Math.sin(i*.17-1.2),_=M(g,g+6,e)*m+M(g,g+6,-e)*h,v=r*_*(.88+.12*Math.sin(i*.09+e*.2));return c+l+f+v+o(s)},glsl:`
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
`}}function I(e,t,n){let r=!!t.prado,{altura:i,glsl:s}=F(t),c=P(r),l=n===`alta`?8:n===`media`?4:1,f=new a,m=!0,g=[],_=e=>{let t=()=>{},n=new Promise(e=>{t=e}),r=f.load(b(e),()=>{m&&t()},void 0,()=>t());return r.colorSpace=x,r.wrapS=h,r.wrapT=h,r.generateMipmaps=!0,r.minFilter=C,r.magFilter=o,r.anisotropy=l,g.push(r),{tex:r,promesa:n}},v=_(`/texturas/aventura/pasto.webp`),y=_(`/texturas/aventura/tierra.webp`),S=_(`/texturas/aventura/roca.webp`),w=Promise.all([v.promesa,y.promesa,S.promesa]).then(()=>void 0),T={uTexPasto:{value:v.tex},uTexTierra:{value:y.tex},uTexRoca:{value:S.tex},uColorPasto:{value:new p(t.colores.pasto)},uColorPastoPunta:{value:new p(t.colores.pastoPunta)},uColorTierra:{value:new p(t.colores.tierra)},uColorRoca:{value:new p(t.colores.roca)}},E=new u({color:`#ffffff`,transparent:!0});E.customProgramCacheKey=()=>`aventura-relieve-${t.id}${r?`-prado`:``}${t.vuelo?`-vuelo`:``}`;let D=r?`// Prado recién cortado en franjas de 2 m que cruzan el camino, con margaritas diminutas.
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
float aoOrilla = 1.0 - 0.13 * exp(-(dOrilla * dOrilla));`;E.onBeforeCompile=e=>{Object.assign(e.uniforms,T),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTerreno;
varying float vPendiente;
${s}`).replace(`#include <beginnormal_vertex>`,`float corrimiento = mod(uS, 2.0);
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
${s}`).replace(`#include <map_fragment>`,`float xT = vTerreno.x;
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

${D}
float pieRisco = smoothstep(0.04, 0.18, vPendiente) * (1.0 - smoothstep(0.24, 0.55, vPendiente)) * smoothstep(20.0, 27.0, axT);
float aoRisco = 1.0 - 0.24 * pieRisco;
float sombraNube = mix(1.0, 0.76, nube(xT, sT, uTiempo));

diffuseColor.rgb *= albedo * aoOrilla * aoRisco * sombraNube;`)},e.doblar(E);let O=new d(c,E);return O.receiveShadow=!0,O.frustumCulled=!1,O.renderOrder=-3,{malla:O,altura:i,glsl:s,listo:w,actualizar:()=>{},disponer:()=>{m=!1,c.dispose(),E.dispose();for(let e of g)e.dispose()}}}var L=new Set([`ceiba`,`arbol`,`guayacan`,`arbusto`,`mata_flores`]),R=e=>L.has(e),z={ancha:[.005,.505,.495,.995],menuda:[.505,.505,.995,.995],flores:[.005,.005,.495,.495],helecho:[.505,.005,.995,.495]},B=.008,V=.992;function H(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function U(){return{pos:[],norm:[],uv:[],col:[],viento:[],idx:[]}}function W(e,t,n,r,i,a,o,s,c,l,u){let d=e.pos.length/3;return e.pos.push(t,n,r),e.norm.push(i,a,o),e.uv.push(s,c),e.col.push(l.r,l.g,l.b),e.viento.push(u),d}function G(e,t,n,r,i,a){let o=new v,s=new v,c=new v,l=new v,u=new p,d=[];for(let f=0;f<t.length;f++){let p=t[f];f===0?o.subVectors(t[1],p).normalize():f===t.length-1?o.subVectors(p,t[f-1]).normalize():o.subVectors(t[f+1],t[f-1]).normalize(),s.set(+(Math.abs(o.y)>.9),Math.abs(o.y)>.9?0:1,0),c.crossVectors(o,s).normalize(),l.crossVectors(o,c).normalize();let m=f/(t.length-1);u.copy(i).lerp(a,m);let h=n[f],g=[];for(let t=0;t<r;t++){let n=t/r*Math.PI*2,i=Math.cos(n),a=Math.sin(n),o=c.x*i+l.x*a,s=c.y*i+l.y*a,d=c.z*i+l.z*a,f=.85+.15*m,_=u.clone().multiplyScalar(f);g.push(W(e,p.x+o*h,p.y+s*h,p.z+d*h,o,s,d,B,V,_,0))}d.push(g)}for(let t=0;t<d.length-1;t++){let n=d[t],i=d[t+1];for(let t=0;t<r;t++){let a=(t+1)%r;e.idx.push(n[t],n[a],i[t],n[a],i[a],i[t])}}}function K(e,t,n,r,a,o,s,c,l,u,d,f,m=!1){let h=new v().subVectors(t,r);h.lengthSq()<1e-4?h.set(0,1,0):h.normalize();let g=Math.abs(h.y)>.92?new v(1,0,0):new v(0,1,0),_=new v().crossVectors(g,h).normalize(),y=new v().crossVectors(h,_).normalize(),b=m?(f()-.5)*.4:f()*Math.PI*2,x=Math.cos(b),S=Math.sin(b),C=new v().addScaledVector(_,x).addScaledVector(y,S),w=new v().addScaledVector(_,-S).addScaledVector(y,x);if(m)C.crossVectors(new v(0,1,0),h).normalize(),w.copy(h).multiplyScalar(.65).add(new v(0,.76,0)).normalize();else{let e=(f()-.5)*.65;C.addScaledVector(h,e).normalize(),w.addScaledVector(h,(f()-.5)*.65).normalize()}let T=a*.5,E=m?[[-T,0],[T,0],[T,a],[-T,a]]:[[-T,-T],[T,-T],[T,T],[-T,T]],[D,O,k,A]=o,j=[[D,O],[k,O],[k,A],[D,A]],M=(f()-.5)*.035,N=(f()-.5)*.07,P=new v,F=new v,I=new v().copy(n).lerp(r,.35),L=new p,R=[];for(let r=0;r<4;r++){let[a,o]=E[r];P.copy(t).addScaledVector(C,a).addScaledVector(w,o),F.subVectors(P,I),F.y+=.25,F.lengthSq()<1e-4?F.set(0,1,0):F.normalize();let f=i.clamp((P.y-l)/Math.max(.2,u-l),0,1),p=i.clamp(P.distanceTo(n)/Math.max(.3,d),0,1),m=i.clamp(.18+.52*f+.36*p,0,1);L.copy(s).lerp(c,m),L.offsetHSL(M,0,N);let h=i.clamp(.16+.84*p*(.35+.65*f),.14,1);R.push(W(e,P.x,P.y,P.z,F.x,F.y,F.z,j[r][0],j[r][1],L,h))}e.idx.push(R[0],R[1],R[2],R[0],R[2],R[3])}function q(e,t,n,r,i,a,o,s,c){let l=new v,u=1/0,d=-1/0;for(let e of t)l.x+=e.cx,l.y+=e.cy,l.z+=e.cz,u=Math.min(u,e.cy-e.ry),d=Math.max(d,e.cy+e.ry);l.divideScalar(t.length);let f=.5;for(let e of t){let t=Math.hypot(e.cx-l.x,e.cy-l.y,e.cz-l.z)+Math.max(e.rx,e.ry,e.rz);t>f&&(f=t)}let p=new v,m=new v,h=Math.PI*(3-Math.sqrt(5));for(let g=0;g<n;g++){let _=t[g%t.length],v=Math.floor(g/t.length),y=Math.ceil(n/t.length),b=1-(v+.5)/y*1.85,x=Math.sqrt(Math.max(0,1-b*b)),S=v*h+c()*.7,C=.62+c()*.44;p.set(_.cx,_.cy,_.cz),m.set(_.cx+Math.cos(S)*x*_.rx*C,_.cy+b*_.ry*C,_.cz+Math.sin(S)*x*_.rz*C),K(e,m,l,p,r+c()*(i-r),a[Math.floor(c()*a.length)],o,s,u,d,f,c)}}function J(e,t){let n=H(t+17),r=U();if(e===`ceiba`){let e=new p(`#5a5045`),t=new p(`#847768`),i=(n()-.5)*.35,a=(n()-.5)*.35;G(r,[new v(0,-.5,0),new v(i*.3,1.3,a*.3),new v(i*.7,2.8,a*.7),new v(i,4.1,a)],[.64,.46,.38,.32],7,e,t);for(let i=0;i<4;i++){let a=i/4*Math.PI*2+n()*.45,o=Math.cos(a),s=Math.sin(a);G(r,[new v(o*.25,.95,s*.25),new v(o*.75,.15,s*.75),new v(o*1.3,-.55,s*1.3)],[.26,.19,.11],5,e,t)}let o=[{cx:i,cy:5.7,cz:a,rx:2.5,ry:1.35,rz:2.5}];for(let s=0;s<5;s++){let c=s/5*Math.PI*2+n()*.35,l=2.1+n()*1.05,u=i+Math.cos(c)*l,d=4.9+n()*.75,f=a+Math.sin(c)*l;o.push({cx:u,cy:d+.35,cz:f,rx:1.85+n()*.45,ry:1.05+n()*.25,rz:1.85+n()*.45}),s<4&&G(r,[new v(i,3.6,a),new v((i+u)*.55,4.35,(a+f)*.55),new v(u*.85,d,f*.85)],[.24,.17,.1],5,e,t)}q(r,o,150,1.35,2.1,[z.ancha,z.ancha,z.menuda],new p(`#275424`),new p(`#7ebc46`),n)}else if(e===`arbol`||e===`guayacan`){let t=e===`guayacan`,i=new p(t?`#563c27`:`#5a3d28`),a=new p(t?`#7d5a3d`:`#7b583c`),o=(n()-.5)*.3,s=(n()-.5)*.3,c=t?2.7:2.9;G(r,[new v(0,-.45,0),new v(o*.4,c*.5,s*.4),new v(o,c,s)],[.36,.26,.2],6,i,a);for(let e=0;e<3;e++){let t=e/3*Math.PI*2+n()*.6;G(r,[new v(Math.cos(t)*.15,.5,Math.sin(t)*.15),new v(Math.cos(t)*.68,-.45,Math.sin(t)*.68)],[.16,.08],4,i,a)}let l=[{cx:o,cy:c+1.45,cz:s,rx:1.65,ry:1.45,rz:1.65}];for(let e=0;e<3;e++){let t=e/3*Math.PI*2+n()*.5,u=1.15+n()*.45,d=o+Math.cos(t)*u,f=c+.85+n()*.55,p=s+Math.sin(t)*u;l.push({cx:d,cy:f+.25,cz:p,rx:1.3+n()*.3,ry:1.15+n()*.25,rz:1.3+n()*.3}),G(r,[new v(o,c-.3,s),new v(d*.82,f-.1,p*.82)],[.14,.07],4,i,a)}q(r,l,90,1.15,1.75,t?[z.flores,z.flores,z.menuda]:[z.ancha,z.menuda],t?new p(`#c97e0c`):new p(`#285926`),t?new p(`#ffe44c`):new p(`#86c449`),n)}else if(e===`arbusto`){let e=new p(`#4d3523`),t=new p(`#6a4b32`);G(r,[new v(0,-.25,0),new v(0,.5,0)],[.14,.08],5,e,t),q(r,[{cx:0,cy:.72,cz:0,rx:1.05,ry:.72,rz:1.05},{cx:.65,cy:.56,cz:.2,rx:.78,ry:.58,rz:.78},{cx:-.6,cy:.54,cz:-.25,rx:.76,ry:.56,rz:.76},{cx:.05,cy:.52,cz:-.58,rx:.72,ry:.54,rz:.72}],30,.78,1.18,[z.ancha,z.menuda],new p(`#285c27`),new p(`#7cbf47`),n);let i=new v(0,.55,0);for(let e=0;e<6;e++){let t=e/6*Math.PI*2+n()*.4;K(r,new v(Math.cos(t)*.42,.05,Math.sin(t)*.42),i,new v(0,.05,0),.95+n()*.35,z.helecho,new p(`#2c6328`),new p(`#80c44d`),0,1.1,1.2,n,!0)}}else{let e=[[`#b53a64`,`#ff9ec2`],[`#c97e12`,`#ffe05c`],[`#6a3ea1`,`#cf9eff`],[`#c75b2b`,`#ffab73`],[`#98a8b5`,`#ffffff`]],[i,a]=e[Math.abs(t)%e.length],o=new v(0,.38,0);for(let e=0;e<4;e++){let t=e/4*Math.PI*2+n()*.4;K(r,new v(Math.cos(t)*.2,.02,Math.sin(t)*.2),o,new v(0,.02,0),.65+n()*.2,z.helecho,new p(`#2c6127`),new p(`#75b842`),0,.75,.75,n,!0)}q(r,[{cx:0,cy:.42,cz:0,rx:.48,ry:.34,rz:.48},{cx:.28,cy:.32,cz:.14,rx:.36,ry:.26,rz:.36},{cx:-.25,cy:.3,cz:-.16,rx:.34,ry:.25,rz:.34}],10,.46,.72,[z.flores],new p(i),new p(a),n)}let i=new l;return i.setAttribute(`position`,new y(r.pos,3)),i.setAttribute(`normal`,new y(r.norm,3)),i.setAttribute(`uv`,new y(r.uv,2)),i.setAttribute(`color`,new y(r.col,3)),i.setAttribute(`aViento`,new y(r.viento,1)),i.setIndex(r.idx),i}function Y(e){let t=!0,n=()=>{},r=new Promise(e=>{n=e}),i=new a().load(b(`/texturas/aventura/hojas.webp`),()=>{t&&n()},void 0,()=>n());i.colorSpace=x,i.generateMipmaps=!0,i.minFilter=C,i.magFilter=o;let s=`
attribute float aViento;
varying float vHoja;
`,l=`
#include <begin_vertex>
vHoja = step(0.01, aViento);
float faseHoja = uTiempo * 2.1 + transformed.x * 0.7 + transformed.z * 0.55 + aViento * 1.9;
transformed.x += sin(faseHoja) * 0.14 * aViento;
transformed.z += cos(faseHoja * 0.85 + 1.1) * 0.09 * aViento;
transformed.y += sin(faseHoja * 1.35) * 0.04 * aViento;
`,d=`
#ifdef USE_MAP
  // Descarta la esquina blanca de 24 px en tarjetas de hojas (se reserva solo para troncos y ramas).
  if (vHoja > 0.5 && vMapUv.x < 0.055 && vMapUv.y > 0.945) discard;
  vec4 sampledDiffuseColor = texture2D( map, vMapUv );
  diffuseColor *= sampledDiffuseColor;
#endif
`,f=new u({color:new p(1.34,1.3,1.12),map:i,alphaTest:.45,side:2,vertexColors:!0});f.customProgramCacheKey=()=>`aventura-follaje`,f.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${s}`).replace(`#include <begin_vertex>`,l),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHoja;`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <map_fragment>`,d).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
  float contraSol = pow(saturate(dot(-geometryViewDir, directionalLights[0].direction)), 2.4);
  reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * (0.28 * contraSol * vHoja);
#endif`)},e.doblar(f);let m=new c({depthPacking:_,map:i,alphaTest:.45,side:2});return m.customProgramCacheKey=()=>`aventura-follaje-sombra`,m.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${s}`).replace(`#include <begin_vertex>`,l),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHoja;`).replace(`#include <map_fragment>`,d)},e.doblar(m),{material:f,sombra:m,listo:r,disponer:()=>{t=!1,f.dispose(),m.dispose(),i.dispose()}}}var X=180,ee=16,Z=new Set([`mata_flores`,`helecho`,`pasto_seco`]),Q=new Set([`ceiba`,`arbol`,`guayacan`,`frailejon`,`casa_blanca`,`finca`,`casa_azul`]);function te(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function $(e,t,n,r,i,a,o){let s=e.onBeforeCompile,c=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${c.call(e)}|siembra-${i}${r?`-s`:``}-${a}`,e.onBeforeCompile=(i,c)=>{s.call(e,i,c),i.uniforms.uMaxSombra=n,i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aInst;
uniform float uMaxSombra;
${t}`).replace(`#include <defaultnormal_vertex>`,`float cgN = cos(aInst.w);
float sgN = sin(aInst.w);
objectNormal = vec3(
  objectNormal.x * cgN + objectNormal.z * sgN,
  objectNormal.y,
  -objectNormal.x * sgN + objectNormal.z * cgN
);
#include <defaultnormal_vertex>`).replace(`#include <morphtarget_vertex>`,`float adelanteI = mod(aInst.y - uS + ${a}.0, ${X}.0) - ${a}.0;
float sAbsI = uS + adelanteI;
float xI = aInst.x;
float fadeI = 1.0 - smoothstep(${X-a-20}.0, ${X-a}.0, adelanteI);
${r?`fadeI *= step(adelanteI, uMaxSombra);${o?`
fadeI *= step(abs(xI), 24.0);`:``}`:``}
float escalaI = aInst.z * fadeI;
float cgI = cos(aInst.w);
float sgI = sin(aInst.w);
transformed = vec3(
  transformed.x * cgI + transformed.z * sgI,
  transformed.y,
  -transformed.x * sgI + transformed.z * cgI
) * escalaI;
// Toma el punto más bajo alrededor de la base y la hunde un poco para que nada flote en la cuesta.
float hCentro = altura(xI, sAbsI);
float hIzq = altura(xI - 1.3, sAbsI);
float hDer = altura(xI + 1.3, sAbsI);
float yBase = min(hCentro, min(hIzq, hDer)) - 0.18;
transformed += vec3(xI, yBase, -adelanteI);
#include <morphtarget_vertex>`)},e.needsUpdate=!0,e}function ne(e,t){let n=new g;e.index&&n.setIndex(new s(e.index.array,1));for(let t of[`position`,`normal`,`uv`,`color`,`aViento`]){let r=e.attributes[t];r instanceof s&&n.setAttribute(t,new s(r.array,r.itemSize,r.normalized))}return n.setAttribute(`aInst`,new S(t,4)),n.instanceCount=t.length/4,n}function re(e,t,n,r){let i=new m,a=[],o=[],s=!!n.prado,l=s?42:ee,f={value:r===`alta`?X:40},p=Y(e);$(p.material,t.glsl,f,!1,`fol-${n.id}`,l,s),$(p.sombra,t.glsl,f,!0,`fol-${n.id}`,l,s);let h=new u({vertexColors:!0,side:2});h.customProgramCacheKey=()=>`aventura-pieza`,h.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb = pow(diffuseColor.rgb, vec3(0.76));`)};let g=e.doblar(h);$(g,t.glsl,f,!1,`pza-${n.id}`,l,s);let v=e.doblar(new c({depthPacking:_,side:2}));$(v,t.glsl,f,!0,`pza-${n.id}`,l,s),a.push(g,v);let y=r,b=!0,x=[],S=(e,t,n)=>x.every(r=>{let i=Math.abs(t-r.s);return Math.hypot(e-r.x,Math.min(i,X-i))>n+r.r}),C=te(8191+n.id.length*131),T=e=>e.mira?4.6:e.pieza===`ceiba`?4.2:e.pieza===`arbol`||e.pieza===`guayacan`||e.pieza===`yarumo`||e.pieza===`palma_cera`?2.8:e.pieza===`roca`||e.pieza===`arbusto`||e.pieza===`platano`?1.5:.9,E=e=>{let r=[],i=T(e),a=Math.max(e.x0,n.calzada+1.5+i*.45),o=Math.max(a+.5,e.x1),s=e.pieza===`roca`;for(let n=0;n<e.copias;n++){let c=e.lado??(n%2==0?1:-1);for(let l=0;l<32;l++){let u=e.lado??(l%2==0?c:-c),d=l<12?(n+.1+C()*.8)/e.copias*X:C()*X,f=u*(a+C()*(o-a)),p=Math.abs(t.altura(f+.8,d)-t.altura(f-.8,d))/1.6;if(!s&&p>.85||!S(f,d,i*(l>20?.55:1)))continue;x.push({x:f,s:d,r:i});let m=e.e0+C()*(e.e1-e.e0),h=e.mira?-u*Math.PI/2+u*.35:C()*Math.PI*2;r.push(f,d,m,h);break}}return new Float32Array(r)},D=(e,t)=>{let n=t===`alta`?!0:t===`media`?e.visibleEnMedia:e.visibleEnBaja;e.malla.visible=n,e.malla.castShadow=n&&(t===`alta`?e.proyectaSombraAlta:t===`media`&&e.proyectaSombraMedia),e.geo.instanceCount=t===`baja`?Math.max(1,Math.ceil(e.total/2)):e.total},O=(e,t,n,r,s,c,l,u)=>{let f=t.length/4;if(f===0)return;let p=ne(e,t),m=new d(p,n);m.customDepthMaterial=r,m.receiveShadow=!0,m.frustumCulled=!1;let h={geo:p,malla:m,total:f,proyectaSombraAlta:s,proyectaSombraMedia:c,visibleEnMedia:l,visibleEnBaja:u};D(h,y),o.push(h),a.push(p),i.add(m)},k=[...n.siembra].sort((e,t)=>T(t)-T(e)),A=[];for(let e=0;e<k.length;e++){let t=k[e],n=E(t),r=n.length/4;if(r!==0){if(R(t.pieza)){let i=t.pieza,a=s?t.x0>=34?1:r>=6?2:1:r>=6?3:r>=2?2:1,o=Array.from({length:a},()=>[]);for(let e=0;e<r;e++)o[e%a].push(n[e*4],n[e*4+1],n[e*4+2],n[e*4+3]);let c=!Z.has(i)&&(!s||t.x0<24&&i!==`arbusto`);for(let t=0;t<a;t++){if(o[t].length===0)continue;let n=J(i,e*31+t*17+7),r=c&&(!s||i!==`guayacan`||t===0),a=s?c&&t===0&&i===`arbol`:c,l=!s||t===0,u=!s||t===0&&Q.has(i);O(n,new Float32Array(o[t]),p.material,p.sombra,r,a,l,u),n.dispose()}}else A.push({siembra:t,datos:n})}}let j=A.length?w().then(e=>{if(b)for(let{siembra:t,datos:n}of A){let r=e.get(t.pieza);if(!r)continue;let i=!Z.has(t.pieza)&&(!s||t.x0<24&&t.pieza!==`roca`&&t.pieza!==`cafeto`),a=!s&&i,o=!s||Q.has(t.pieza);O(r,n,g,v,i,a,!0,o)}},()=>{}):Promise.resolve();return{grupo:i,listo:Promise.all([p.listo,j]).then(()=>void 0),cambiarCalidad:e=>{y=e,f.value=e===`alta`?X:e===`media`?40:0;for(let t of o)D(t,e)},disponer:()=>{b=!1,p.disponer();for(let e of a)e.dispose()}}}function ie(i,a){let o=e(a.paisaje.perfil),s=t(i,a),c=I(o,a.paisaje,a.calidad),l=O(o,c,a.paisaje,a.calidad),u=re(o,c,a.paisaje,a.calidad),d=r(o,a.paisaje,a.calidad),f=n(o,a.calidad);s.escena.add(c.malla,l.grupo,u.grupo,d.grupo,f.puntos);let p=s.alCambiarCalidad(e=>{l.cambiarCalidad(e),u.cambiarCalidad(e),d.cambiarCalidad(e),f.cambiarCalidad(e)}),m=0,h=0,g=!1;return{lienzo:s,camino:o,relieve:c,particulas:f,listo:Promise.all([c.listo,u.listo,d.listo]).then(()=>void 0),actualizar:(e,t,n)=>{m+=e;let r=g?t-h:0;g=!0,h=t,o.mover(t,m),c.actualizar(),l.actualizar(n),d.actualizar(e,t,m),f.actualizar(e,r)},disponer:()=>{p(),c.disponer(),l.disponer(),u.disponer(),d.disponer(),f.disponer(),o.sombra.dispose(),s.disponer()}}}export{ie as t};