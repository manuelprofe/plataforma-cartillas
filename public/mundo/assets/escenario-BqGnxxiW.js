import{I as e,It as t,Lt as n,Pt as r,W as i,an as a,dt as o,ft as s,kn as c,ot as l}from"./index-BFOdeyyd.js";import{a as u,r as d,t as f}from"./particulas-DrUTEXWp.js";import{t as p}from"./cielo-BvZhDslB.js";import{i as m,n as h,r as g,t as _}from"./arboles-BafUOq2p.js";import{t as v}from"./decoradoRally-Blvv9bPk.js";var y={alta:[9e3,7e3],media:[3e3,1800],baja:[900,0]};function b(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function x(){let e=new Float32Array(90),t=new Float32Array(90),n=new Float32Array(30),r=new Uint16Array(54),i=b(4217),a=0,o=0;for(let s=0;s<6;s++){let c=a,l=s/6*Math.PI*2+(i()-.5)*.45,u=Math.cos(l),d=Math.sin(l),f=-d,p=u,m=u*(.04+i()*.08),h=d*(.04+i()*.08),g=.46+i()*.18,_=.055+i()*.02,v=.14+i()*.1,y=(r,i,o,s)=>{e[a*3]=m+f*r+u*o,e[a*3+1]=i,e[a*3+2]=h+p*r+d*o,t[a*3]=0,t[a*3+1]=1,t[a*3+2]=0,n[a]=s,a++};y(-_,0,0,0),y(_,0,0,0),y(-_*.58,g*.54,v*.36,.52),y(_*.58,g*.54,v*.36,.52),y(0,g,v,1),r[o++]=c,r[o++]=c+1,r[o++]=c+2,r[o++]=c+1,r[o++]=c+3,r[o++]=c+2,r[o++]=c+2,r[o++]=c+3,r[o++]=c+4}return{pos:e,norm:t,alturaT:n,idx:r}}function S(t,a,u,d){let f=new l,p=x(),m={value:0},h=new i(u.colores.pasto),g=new i(u.colores.pastoPunta),_=new i(`#c8a858`),v=i=>{let l=new s;l.setAttribute(`position`,new e(p.pos.slice(),3)),l.setAttribute(`normal`,new e(p.norm.slice(),3)),l.setAttribute(`aT`,new e(p.alturaT.slice(),1)),l.setIndex(new e(p.idx.slice(),1));let d=new Float32Array(i.maxCopias*4),v=new Float32Array(i.maxCopias*2),y=b(i.semilla);for(let e=0;e<i.maxCopias;e++){let t=e%2==0?1:-1,n=y(),r=t*(i.xMin+n*n*(i.xMax-i.xMin)),a=(e+y())/i.maxCopias*i.largo,o=y()>.84?.55+y()*.45:y()*.25,s=(i.eMin+y()*(i.eMax-i.eMin))*(1+o*.35),c=y()*Math.PI*2;d[e*4]=r,d[e*4+1]=a,d[e*4+2]=s,d[e*4+3]=c,v[e*2]=o,v[e*2+1]=y()*Math.PI*2}l.setAttribute(`aInst`,new o(d,4)),l.setAttribute(`aTono`,new o(v,2));let x={uAtras:{value:i.atras},uLargo:{value:i.largo},uFadeA:{value:new c(i.fadeInicioA,i.fadeFinA)},uFadeB:{value:new c(i.fadeInicioB,i.fadeFinB)},uJugador:m,uColorBase:{value:h},uColorPunta:{value:g},uColorSeco:{value:_}},S=new n({color:`#ffffff`,side:2});S.customProgramCacheKey=()=>`aventura-pasto-${u.id}${u.vuelo?`-vuelo`:``}`,S.onBeforeCompile=e=>{Object.assign(e.uniforms,x),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
${a.glsl}`).replace(`#include <beginnormal_vertex>`,`float adelanteP = mod(aInst.y - uS + uAtras, uLargo) - uAtras;
float sAbsP = uS + adelanteP;
float xP = aInst.x;
float hC = altura(xP, sAbsP);
float epsP = 0.6;
float hX = altura(xP + epsP, sAbsP);
float hS = altura(xP, sAbsP + epsP);
vec3 normalTerreno = normalize(vec3(-(hX - hC) / epsP, 1.0, (hS - hC) / epsP));
vec3 objectNormal = normalTerreno;`).replace(`#include <begin_vertex>`,`float bordeP = bordeCamino(sAbsP);
float enPasto = ${u.vuelo?`smoothstep(bordeP + 1.6, bordeP + 3.6, abs(xP))`:`smoothstep(bordeP - 0.15, bordeP + 0.85, abs(xP))`};
float pendienteP = 1.0 - normalTerreno.y;
float sinRoca = 1.0 - ${u.vuelo?`smoothstep(0.30, 0.46, pendienteP)`:`smoothstep(0.14, 0.27, pendienteP)`};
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
${a.glsl}`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <map_fragment>`,`float manchaP = sin(vPosS.x * 0.075 + sin(vPosS.y * 0.045) * 1.4) * cos(vPosS.y * 0.052 - vPosS.x * 0.04);
vec3 baseCol = mix(uColorBase * 0.72, mix(uColorBase * 0.85, uColorPunta * 0.8, 0.35), smoothstep(-0.58, 0.62, manchaP));
vec3 puntaCol = mix(uColorPunta, uColorSeco, vSeco);
vec3 colHoja = mix(baseCol, puntaCol, smoothstep(0.08, 0.96, vT));
colHoja += puntaCol * (vBrillo * 0.16);
float sombraNube = mix(1.0, 0.76, nube(vPosS.x, vPosS.y, uTiempo));
diffuseColor.rgb *= colHoja * sombraNube;`)},t.doblar(S);let C=new r(l,S);return C.receiveShadow=!0,C.frustumCulled=!1,f.add(C),{geo:l,mat:S,malla:C}},S=v({maxCopias:y.alta[0],atras:8,largo:46,xMin:Math.max(4,u.calzada-.6),xMax:36,eMin:.82,eMax:1.25,fadeInicioA:0,fadeFinA:0,fadeInicioB:31,fadeFinB:38,semilla:1013}),C=v({maxCopias:y.alta[1],atras:-31,largo:64,xMin:Math.max(4,u.calzada-.4),xMax:56,eMin:1.35,eMax:2.05,fadeInicioA:31,fadeFinA:38,fadeInicioB:80,fadeFinB:95,semilla:2029}),w=e=>{let[t,n]=y[e];S.geo.instanceCount=t,C.geo.instanceCount=n,C.malla.visible=n>0};return w(d),{grupo:f,actualizar:e=>{m.value=e},cambiarCalidad:w,disponer:()=>{S.geo.dispose(),S.mat.dispose(),C.geo.dispose(),C.mat.dispose()}}}var C=180,w=16,T=new Set([`mata_flores`,`helecho`,`pasto_seco`]),E=new Set([`ceiba`,`arbol`,`guayacan`,`frailejon`,`casa_blanca`,`finca`,`casa_azul`]);function D(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function O(e,t,n,r,i,a,o){let s=e.onBeforeCompile,c=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${c.call(e)}|siembra-${i}${r?`-s`:``}-${a}`,e.onBeforeCompile=(i,c)=>{s.call(e,i,c),i.uniforms.uMaxSombra=n,i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aInst;
uniform float uMaxSombra;
${t}`).replace(`#include <defaultnormal_vertex>`,`float cgN = cos(aInst.w);
float sgN = sin(aInst.w);
objectNormal = vec3(
  objectNormal.x * cgN + objectNormal.z * sgN,
  objectNormal.y,
  -objectNormal.x * sgN + objectNormal.z * cgN
);
#include <defaultnormal_vertex>`).replace(`#include <morphtarget_vertex>`,`float adelanteI = mod(aInst.y - uS + ${a}.0, ${C}.0) - ${a}.0;
float sAbsI = uS + adelanteI;
float xI = aInst.x;
float fadeI = 1.0 - smoothstep(${C-a-20}.0, ${C-a}.0, adelanteI);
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
#include <morphtarget_vertex>`)},e.needsUpdate=!0,e}function k(t,n){let r=new s;t.index&&r.setIndex(new e(t.index.array,1));for(let n of[`position`,`normal`,`uv`,`color`,`aViento`]){let i=t.attributes[n];i instanceof e&&r.setAttribute(n,new e(i.array,i.itemSize,i.normalized))}return r.setAttribute(`aInst`,new o(n,4)),r.instanceCount=n.length/4,r}function A(e,i,o,s){let c=new l,u=[],d=[],f=!!o.prado,p=f?42:w,m={value:s===`alta`?C:40},y=h(e);O(y.material,i.glsl,m,!1,`fol-${o.id}`,p,f),O(y.sombra,i.glsl,m,!0,`fol-${o.id}`,p,f);let b=new n({vertexColors:!0,side:2});b.customProgramCacheKey=()=>`aventura-pieza`,b.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb = pow(diffuseColor.rgb, vec3(0.76));`)};let x=e.doblar(b);O(x,i.glsl,m,!1,`pza-${o.id}`,p,f);let S=e.doblar(new t({depthPacking:a,side:2}));O(S,i.glsl,m,!0,`pza-${o.id}`,p,f),u.push(x,S);let A=s,j=!0,M=[],N=(e,t,n)=>M.every(r=>{let i=Math.abs(t-r.s);return Math.hypot(e-r.x,Math.min(i,C-i))>n+r.r}),P=D(8191+o.id.length*131),F=e=>e.mira?4.6:e.pieza===`ceiba`?4.2:e.pieza===`arbol`||e.pieza===`guayacan`||e.pieza===`yarumo`||e.pieza===`palma_cera`?2.8:e.pieza===`roca`||e.pieza===`arbusto`||e.pieza===`platano`?1.5:.9,I=e=>{let t=[],n=F(e),r=Math.max(e.x0,o.calzada+1.5+n*.45),a=Math.max(r+.5,e.x1),s=e.pieza===`roca`;for(let o=0;o<e.copias;o++){let c=e.lado??(o%2==0?1:-1);for(let l=0;l<32;l++){let u=e.lado??(l%2==0?c:-c),d=l<12?(o+.1+P()*.8)/e.copias*C:P()*C,f=u*(r+P()*(a-r)),p=Math.abs(i.altura(f+.8,d)-i.altura(f-.8,d))/1.6;if(!s&&p>.85||!N(f,d,n*(l>20?.55:1)))continue;M.push({x:f,s:d,r:n});let m=e.e0+P()*(e.e1-e.e0),h=e.mira?-u*Math.PI/2+u*.35:P()*Math.PI*2;t.push(f,d,m,h);break}}return new Float32Array(t)},L=(e,t)=>{let n=t===`alta`?!0:t===`media`?e.visibleEnMedia:e.visibleEnBaja;e.malla.visible=n,e.malla.castShadow=n&&(t===`alta`?e.proyectaSombraAlta:t===`media`&&e.proyectaSombraMedia),e.geo.instanceCount=t===`baja`?Math.max(1,Math.ceil(e.total/2)):e.total},R=(e,t,n,i,a,o,s,l)=>{let f=t.length/4;if(f===0)return;let p=k(e,t),m=new r(p,n);m.customDepthMaterial=i,m.receiveShadow=!0,m.frustumCulled=!1;let h={geo:p,malla:m,total:f,proyectaSombraAlta:a,proyectaSombraMedia:o,visibleEnMedia:s,visibleEnBaja:l};L(h,A),d.push(h),u.push(p),c.add(m)},z=[...o.siembra].sort((e,t)=>F(t)-F(e)),B=[];for(let e=0;e<z.length;e++){let t=z[e],n=I(t),r=n.length/4;if(r!==0){if(g(t.pieza)){let i=t.pieza,a=f?t.x0>=34?1:r>=6?2:1:r>=6?3:r>=2?2:1,o=Array.from({length:a},()=>[]);for(let e=0;e<r;e++)o[e%a].push(n[e*4],n[e*4+1],n[e*4+2],n[e*4+3]);let s=!T.has(i)&&(!f||t.x0<24&&i!==`arbusto`);for(let t=0;t<a;t++){if(o[t].length===0)continue;let n=_(i,e*31+t*17+7),r=s&&(!f||i!==`guayacan`||t===0),a=f?s&&t===0&&i===`arbol`:s,c=!f||t===0,l=!f||t===0&&E.has(i);R(n,new Float32Array(o[t]),y.material,y.sombra,r,a,c,l),n.dispose()}}else B.push({siembra:t,datos:n})}}let V=B.length?v().then(e=>{if(j)for(let{siembra:t,datos:n}of B){let r=e.get(t.pieza);if(!r)continue;let i=!T.has(t.pieza)&&(!f||t.x0<24&&t.pieza!==`roca`&&t.pieza!==`cafeto`),a=!f&&i,o=!f||E.has(t.pieza);R(r,n,x,S,i,a,!0,o)}},()=>{}):Promise.resolve();return{grupo:c,listo:Promise.all([y.listo,V]).then(()=>void 0),cambiarCalidad:e=>{A=e,m.value=e===`alta`?C:e===`media`?40:0;for(let t of d)L(t,e)},disponer:()=>{j=!1,y.disponer();for(let e of u)e.dispose()}}}function j(e,t){let n=u(t.paisaje.perfil),r=d(e,t),i=m(n,t.paisaje,t.calidad),a=S(n,i,t.paisaje,t.calidad),o=A(n,i,t.paisaje,t.calidad),s=p(n,t.paisaje,t.calidad),c=f(n,t.calidad);r.escena.add(i.malla,a.grupo,o.grupo,s.grupo,c.puntos);let l=r.alCambiarCalidad(e=>{a.cambiarCalidad(e),o.cambiarCalidad(e),s.cambiarCalidad(e),c.cambiarCalidad(e)}),h=0,g=0,_=!1;return{lienzo:r,camino:n,relieve:i,particulas:c,listo:Promise.all([i.listo,o.listo,s.listo]).then(()=>void 0),actualizar:(e,t,r)=>{h+=e;let o=_?t-g:0;_=!0,g=t,n.mover(t,h),i.actualizar(),a.actualizar(r),s.actualizar(e,t,h),c.actualizar(e,o)},disponer:()=>{l(),i.disponer(),a.disponer(),o.disponer(),s.disponer(),c.disponer(),n.sombra.dispose(),r.disponer()}}}export{j as t};