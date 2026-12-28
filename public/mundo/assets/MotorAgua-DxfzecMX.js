import{$ as e,An as t,Bn as n,Bt as r,F as i,I as a,J as o,K as s,Kt as c,L as l,Lt as u,Nt as d,Pt as f,Qt as p,Tn as m,Tt as h,V as g,W as _,Wi as v,Xt as y,Zt as ee,dn as b,dt as x,en as S,et as C,ft as w,it as T,jn as te,jt as E,kn as D,ln as ne,lr as O,or as k,ot as re,pn as ie,pt as ae,rn as oe,sn as se,tt as ce,wn as A,wt as j,yn as M}from"./index-BVFPKKSq.js";import{a as le,i as ue,n as N,r as de,t as P}from"./fundir-ClhWcWrZ.js";import{i as F}from"./RegistroMinijuegos-CT-SQ0I8.js";import{t as fe}from"./MotorAventura-s6D0vZSD.js";import{i as I}from"./preguntasCarrera-BTsJEd6d.js";import{t as pe,y as me}from"./puertasPista-B6H9KLHs.js";import{t as L}from"./audioJuego-YGvnUA6a.js";import{t as R}from"./sonidosReales-BniutTM-.js";import{t as z}from"./amigo-BxG4PQmE.js";import{t as he}from"./cielo-Bc1Squbh.js";import{n as ge,r as _e,t as ve}from"./particulas-CSwa1JFu.js";import{i as ye,o as be,r as xe,s as B}from"./piezas-Bq8rCrou.js";import{t as Se}from"./suelto-CF2z5tpU.js";import{t as Ce}from"./decoradoRally-C9Y1J8NY.js";import{t as we}from"./carteles-y7t3oWC_.js";import{t as Te}from"./animales-DZG_5IEw.js";v();var V=[`El frailejón atrapa el agua de la niebla.`,`El musgo guarda agua como una esponja.`,`El páramo suelta el agua poco a poco.`,`El oso de anteojos también vive en el páramo.`,`Del páramo baja el agua que tomamos.`,`El cóndor vuela sobre el páramo.`,`Cuidar el páramo es cuidar el agua.`],Ee={primeraBajada:`Muévete para recoger las gotas.`,sugerencia:`Gira la guadua que se mueve.`,llegada:`¡El agua llegó a la plaza!`},De=new A,H=(e,t)=>{let n=()=>{},r=new Promise(e=>n=e),i=De.load(O(e),()=>n(),void 0,()=>n());return i.wrapS=i.wrapT=ne,i.anisotropy=t===`alta`?8:t===`media`?4:1,{t:i,listo:r}};function Oe(e,t,n){let r=H(`/texturas/mar/agua_normal.webp`,t),i=H(`/texturas/mar/espuma.webp`,t);return{uniforms:{uTiempo:n,tOndas:{value:r.t},tEspumas:{value:i.t},uSolD:{value:ge.clone()},uClara:{value:new _(e.agua.clara)},uProfunda:{value:new _(e.agua.profunda)},uEspuma:{value:new _(e.agua.espuma)},uBrillo:{value:new _(e.agua.brillo)},uCieloA:{value:new _(e.colores.cielo).lerp(new _(`#ffffff`),.35)}},listo:Promise.all([r.listo,i.listo]).then(()=>void 0),disponer:()=>{r.t.dispose(),i.t.dispose()}}}var ke=`
uniform sampler2D tOndas, tEspumas;
uniform float uTiempo;
uniform vec3 uSolD, uClara, uProfunda, uEspuma, uBrillo, uCieloA;

vec4 aguaViva(vec2 q, vec3 ejeX, vec3 ejeY, vec3 arr, float corre, float bravo, float orilla, float blanca, vec3 mundo) {
  float t = uTiempo * corre;
  vec2 a = texture2D(tOndas, vec2(q.x * 0.34, (q.y - t) * 0.2)).xy * 2.0 - 1.0;
  vec2 b = texture2D(tOndas, vec2(q.x * 0.8 + 0.37, (q.y - t * 1.5) * 0.46 + 0.21)).xy * 2.0 - 1.0;
  vec2 o = (a + b * 0.85) * (0.42 + bravo * 0.7);
  vec3 N = normalize(arr + ejeX * o.x + ejeY * o.y);
  vec3 V = normalize(cameraPosition - mundo);
  float fres = 0.05 + 0.95 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 4.0);

  float e1 = texture2D(tEspumas, vec2(q.x * 0.42 + o.x * 0.05, (q.y - t * 1.12) * 0.24)).r;
  float e2 = texture2D(tEspumas, vec2(q.x * 0.9 + 0.5, (q.y - t * 1.6) * 0.5 + o.y * 0.05)).r;
  float corte = 1.0 - clamp(blanca + orilla * orilla * 0.42 + bravo * 0.42, 0.0, 1.0);
  float espuma = smoothstep(corte - 0.02, corte + 0.34, e1 * 0.72 + e2 * 0.6);

  vec3 col = mix(uProfunda, uClara, clamp(0.34 + orilla * 0.46 + (o.x + o.y) * 0.32, 0.0, 1.0));
  col = mix(col, uCieloA, fres * 0.72);
  col = mix(col, uEspuma, espuma * 0.94);
  vec3 H = normalize(V + uSolD);
  float brilla = pow(max(dot(N, H), 0.0), 150.0) * 2.4 + pow(max(dot(N, H), 0.0), 26.0) * 0.2;
  col += uBrillo * brilla * (1.0 - espuma * 0.7);
  return vec4(col, mix(0.82, 0.98, max(espuma, fres)));
}
`,Ae=`/modelos/aventura/agua.glb`,je=.5,U=.42,Me=[-2.8,0,2.8];function W(e,n=new t){let r=Math.max(0,Math.min(8,e));return n.set(3*Math.sin(1.7*r),-5*r,26*r)}function Ne(e,t,n){return e+(n-1-t)*je}function Pe(e,t,n){let r=n>=5?-.5:0;return e+(t-(n-1)*.5)*2+r}function Fe(e){return e+5.6}function Ie(e,t,n){n!==void 0&&(e.uniforms.uTiempo.value=n);let r=-Math.round(Math.max(126,Math.min(248,t+38)));if(e.uniforms.uCurva0.value!==r){let t=e.uniforms.uCurva.value;for(let e=0;e<t.length;e++)t[e].set(0,0,-(r+e*4),0);e.uniforms.uCurva0.value=r}}Math.tan(E.degToRad(23));var Le={rumbo:()=>0,alto:()=>0},Re=[{id:`santurban`,nombre:`Santurbán`,frase:`Aquí nace el agua de muchos pueblos.`,fondo:`paramo`,tinte:`#f7e5cf`,colores:{niebla:`#dce4de`,cielo:`#95c4e2`,sol:`#ffe8bf`,luzCielo:`#f2f8ff`,luzSuelo:`#8b997a`,pasto:`#7b9c62`,pastoPunta:`#c9d689`,tierra:`#9c7b56`,roca:`#78807c`},luz:{sol:2.05,ambiente:1.45},calzada:8,perfil:Le,loma:14,risco:12,siembra:[],agua:{clara:`#4cd2e4`,profunda:`#1875a8`,espuma:`#f3fcff`,brillo:`#fff6de`},seco:{pasto:`#b5a87a`,tierra:`#b89f78`,roca:`#8d877a`},neblina:{color:`#eef5f2`,densidad:.72}},{id:`tama`,nombre:`El Tamá`,frase:`Montañas verdes entre la niebla.`,fondo:`paramo`,tinte:`#dcf0e4`,colores:{niebla:`#cce0d6`,cielo:`#7cc2e6`,sol:`#fff4cf`,luzCielo:`#eefcff`,luzSuelo:`#6f9268`,pasto:`#6c965b`,pastoPunta:`#bdd47f`,tierra:`#8d6c49`,roca:`#6a7874`},luz:{sol:2.15,ambiente:1.42},calzada:8,perfil:Le,loma:15,risco:14,siembra:[],agua:{clara:`#39cfa8`,profunda:`#146f8a`,espuma:`#f2fffd`,brillo:`#fff9e6`},seco:{pasto:`#aca375`,tierra:`#a8926e`,roca:`#7d8177`},neblina:{color:`#e3f3ec`,densidad:.66}},{id:`almorzadero`,nombre:`El Almorzadero`,frase:`Frailejones y lagunas de agua fría.`,fondo:`paramo`,tinte:`#ffd7a4`,colores:{niebla:`#ead8b8`,cielo:`#88b3d6`,sol:`#ffd285`,luzCielo:`#fff3dc`,luzSuelo:`#99825c`,pasto:`#7e9959`,pastoPunta:`#cdcf7b`,tierra:`#a67b4d`,roca:`#85786c`},luz:{sol:2.3,ambiente:1.38},calzada:8,perfil:Le,loma:14,risco:13,siembra:[],agua:{clara:`#49c5d4`,profunda:`#1a6894`,espuma:`#fffaf0`,brillo:`#ffe6ad`},seco:{pasto:`#c2ab74`,tierra:`#be9b6d`,roca:`#948675`},neblina:{color:`#f8ebd4`,densidad:.55}}],ze=e=>Re.find(t=>t.id===e)??Re[0],Be=Array.from({length:9},(e,t)=>W(t)),Ve=19.5;function He(e){return 3*Math.sin(e/26*1.7)}function G(e,t){let n=t/26*-5+5.4*B(0,-28,t),r=Math.abs(e-He(t)),i=B(8.2,42,r),a=.78+.16*Math.sin(t*.052+e*.068)+.09*Math.cos(t*.115-e*.095+1.2),o=15.5*(1-.38*B(135,215,t))*i*Math.sqrt(Math.max(0,i))*a,s=(Math.sin(e*.24+t*.19)*.14+Math.cos(e*.41-t*.33)*.08)*B(6.5,13.5,r),c=Math.hypot((e-.2)*.72,(t+15.5)*1.05),l=-2.2*(1-B(4.8,12.2,c)),u=n+o+s+l;for(let n=0;n<9;n++){let r=Be[n],i=t-r.z;if(Math.abs(i)>13.5)continue;let a=Math.hypot(e-r.x,i);if(a<13.5){let e=Math.min(1-B(7.5,12.8,a),1-B(4.6,7.4,-i));u+=(r.y-u)*e}}return u}var K=[];for(let e=-48;e<-14;e+=3.4)K.push(e);for(let e=-14;e<=14.01;e+=1.4)K.push(Number(e.toFixed(2)));for(let e=17.4;e<=48.1;e+=3.4)K.push(Number(e.toFixed(2)));var q=1.7,Ue=[];for(let e=-34;e<=236.1;e+=q)Ue.push(Number(e.toFixed(2)));function We(e,t){let n=0;for(;n<K.length-2&&K[n+1]<e;)n++;let r=E.clamp(Math.floor((t-Ue[0])/q),0,Ue.length-2),i=E.clamp((e-K[n])/(K[n+1]-K[n]),0,1),a=E.clamp((t-Ue[r])/q,0,1),o=G(K[n+1],Ue[r]),s=G(K[n],Ue[r+1]);if(i+a<1){let e=G(K[n],Ue[r]);return e+i*(o-e)+a*(s-e)}let c=G(K[n+1],Ue[r+1]);return c+(1-i)*(s-c)+(1-a)*(o-c)}function Ge(){let e=K,t=Ue,n=e.length,r=t.length,i=n*r,o=new Float32Array(i*3),s=new Float32Array(i*3),c=.55,u=0;for(let i=0;i<r;i++){let r=t[i];for(let t=0;t<n;t++){let n=e[t],i=G(n,r),a=G(n+c,r)-G(n-c,r),l=G(n,r+c)-G(n,r-c),d=1/Math.hypot(-a/(2*c),1,-l/(2*c));o[u]=n,o[u+1]=i,o[u+2]=r,s[u]=-a/(2*c)*d,s[u+1]=d,s[u+2]=-l/(2*c)*d,u+=3}}let d=new Uint32Array((n-1)*(r-1)*6),f=0;for(let e=0;e<r-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t,i=r+1,a=r+n,o=a+1;d[f++]=r,d[f++]=a,d[f++]=i,d[f++]=i,d[f++]=a,d[f++]=o}let p=new l;return p.setAttribute(`position`,new a(o,3)),p.setAttribute(`normal`,new a(s,3)),p.setIndex(new a(d,1)),p}function Ke(e,t,n){let r=Be[e.estacion],i=e.sale??r.z+7.6,a=i+(t.z-i)*n,o=Math.max(1,t.estacion-e.estacion),s=Math.sin(n*Math.PI),c=E.lerp(r.x-He(i),t.x-He(t.z),B(0,1,n))+He(a),l=Math.sin(n*Math.PI*o)*(e.estacion%2==0?1.7:-1.7)+Math.sin(n*Math.PI*3*o+e.estacion)*.35*s,u=1-B(.02,.3/o,n);return{x:c+l,z:a,medio:2.15+u*1.5-B(1-.24/o,1,n)*.85+Math.sin(n*17*o+e.estacion*2.1)*.16}}function qe(e){let t=[-1,-.8,-.4,0,.4,.8,1],n=[],r=[],i=[],a=[];for(let o=0;o<e.length-1;o++){let s=n.length/3,c=46*Math.max(1,e[o+1].estacion-e[o].estacion),l=0,u=Ke(e[o],e[o+1],0);for(let a=0;a<=c;a++){let s=a/c,d=Ke(e[o],e[o+1],s);l+=Math.hypot(d.x-u.x,d.z-u.z),u=d;let f=E.clamp((We(d.x,d.z-.5)-We(d.x,d.z+.9))*1.1-.12,0,1);for(let e of t){let t=d.x+e*d.medio,a=We(t,d.z)+.13-Math.abs(e)**4*.22;n.push(t,a,d.z),r.push(e*d.medio,l),i.push(o,s,f,Math.abs(e))}}let d=t.length;for(let e=0;e<c;e++)for(let t=0;t<d-1;t++){let n=s+e*d+t;a.push(n,n+d,n+1,n+1,n+d,n+d+1)}}let o=new l;return o.setAttribute(`position`,new T(n,3)),o.setAttribute(`aMet`,new T(r,2)),o.setAttribute(`aDatos`,new T(i,4)),o.setIndex(a),o}function Je(){let e=[],t=[],n=[],r=[],i=ye(3119);for(let a=0;a<5;a++){let o=e.length/3,s=a/5*Math.PI*2+(i()-.5)*.4,c=Math.cos(s),l=Math.sin(s),u=-l,d=c,f=.05+i()*.06,p=.44+i()*.18,m=.062+i()*.018,h=.14+i()*.1,g=(r,i,a,o)=>{e.push(c*(f+a)+u*r,i,l*(f+a)+d*r),t.push(0,1,0),n.push(o)};g(-m,0,0,0),g(m,0,0,0),g(-m*.55,p*.55,h*.4,.55),g(m*.55,p*.55,h*.4,.55),g(0,p,h,1),r.push(o,o+1,o+2,o+1,o+3,o+2,o+2,o+3,o+4)}let a=new l;return a.setAttribute(`position`,new T(e,3)),a.setAttribute(`normal`,new T(t,3)),a.setAttribute(`aT`,new T(n,1)),a.setIndex(r),a}function Ye(){let e=[],t=[],n=[],r=[],i=(r,i,a,o,s,c,l)=>{let u=e.length/3;return e.push(r,i,a),t.push(o,s,c),n.push(l),u},a=i(-.02,0,0,0,0,1,0),o=i(.02,0,0,0,0,1,0),s=i(.015,.34,0,0,0,1,0),c=i(-.015,.34,0,0,0,1,0);r.push(a,o,s,a,s,c);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=Math.cos(t),a=Math.sin(t),o=-a,s=n,c=i(n*.03,.35,a*.03,0,1,0,1),l=i(n*.13+o*.065,.385,a*.13+s*.065,0,1,0,1),u=i(n*.21,.37,a*.21,0,1,0,1),d=i(n*.13-o*.065,.385,a*.13-s*.065,0,1,0,1);r.push(c,l,u,c,u,d)}let u=i(0,.40499999999999997,0,0,1,0,2);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=(e+1)/5*Math.PI*2,a=i(Math.cos(t)*.055,.38,Math.sin(t)*.055,0,1,0,2),o=i(Math.cos(n)*.055,.38,Math.sin(n)*.055,0,1,0,2);r.push(u,a,o)}let d=new l;return d.setAttribute(`position`,new T(e,3)),d.setAttribute(`normal`,new T(t,3)),d.setAttribute(`aParte`,new T(n,1)),d.setIndex(r),d}var Xe=`
uniform vec4 uRiego[9];

vec2 medirRiego(vec2 xz) {
  float m = 0.0;
  float borde = 0.0;
  float n = sin(xz.x * 0.36 + xz.y * 0.28) * 0.65 + cos(xz.x * 0.72 - xz.y * 0.54) * 0.35;
  for (int i = 0; i < 9; i++) {
    vec4 r = uRiego[i];
    if (r.w <= 0.001 || r.z <= 0.001) continue;
    float d = length(xz - r.xy) + n * 0.85;
    float dentro = (1.0 - smoothstep(r.z - 2.3, r.z + 0.55, d)) * r.w;
    m = max(m, dentro);
    float dB = (d - (r.z - 0.65)) / 1.45;
    float anillo = exp(-(dB * dB)) * r.w * smoothstep(0.4, 2.2, r.z);
    borde = max(borde, anillo);
  }
  return vec2(clamp(m, 0.0, 1.0), clamp(borde, 0.0, 1.0));
}
`;function Ze(e,t,n,i){let a=new r({vertexColors:!0,roughness:n?.8:.72,metalness:.02,side:n?2:0});return a.customProgramCacheKey=()=>`agua-ladera-pieza-${i}`,a.onBeforeCompile=r=>{r.uniforms.uRiego=e,r.uniforms.uTiempo=t,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vMundoL;
varying float vRiegoP;
uniform float uTiempo;
${Xe}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 wBase = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
#ifdef USE_INSTANCING
  wBase = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
#endif
vec2 rInfo = medirRiego(wBase.xz);
vRiegoP = rInfo.x;
${n?`// Las plantas se yerguen y se mecen suaves al recibir agua.
float altoV = smoothstep(0.08, 1.4, transformed.y);
transformed.y *= mix(0.84, 1.04, rInfo.x);
transformed.x += sin(uTiempo * 1.8 + wBase.x * 0.4 + wBase.z * 0.3) * 0.055 * altoV * (0.45 + 0.55 * rInfo.x);`:``}`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vec4 wpL = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  wpL = instanceMatrix * wpL;
#endif
vMundoL = (modelMatrix * wpL).xyz;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vMundoL;
varying float vRiegoP;`).replace(`#include <color_fragment>`,`#include <color_fragment>
${n?`float gris = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
vec3 tonoSeco = gris * vec3(1.34, 1.06, 0.58) + vec3(0.03, 0.02, 0.0);
// En el páramo las plantas viven de la neblina: siempre conservan buena parte de su verde.
float humLaguna = 1.0 - smoothstep(60.0, 86.0, vMundoL.z);
float vivoP = max(vRiegoP, 0.35 + humLaguna * 0.4);
diffuseColor.rgb = mix(tonoSeco, diffuseColor.rgb * 1.08, vivoP);`:`diffuseColor.rgb = pow(diffuseColor.rgb, vec3(0.88));`}`).replace(`#include <opaque_fragment>`,`float deCaraL = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
float filoL = pow(1.0 - deCaraL, 2.8);
outgoingLight += vec3(1.0, 0.88, 0.62) * (filoL * 0.22);
outgoingLight += diffuseColor.rgb * (0.06 + 0.14 * deCaraL);
#include <opaque_fragment>`)},a}function Qe(){let e=new o(.18,.28,1.3,7);e.translate(0,.65,0);let t=e.attributes.position.count,n=new Float32Array(t*3),r=new _(`#6b5a42`),i=new _(`#8ea882`),s=new _;for(let a=0;a<t;a++){let t=e.attributes.position.getY(a);s.copy(r).lerp(i,B(.45,1.15,t)).toArray(n,a*3)}return e.setAttribute(`color`,new a(n,3)),e}function $e(e){let{paisaje:n}=e,r=e.calmado??!1,i=new re,a=[],o=e=>(a.push(e),e),s=e.calidad,c=!0,l=Array.from({length:9},()=>new te(0,0,0,0)),m={value:l},v={value:Array(8).fill(0)},y=e.agua.uniforms.uTiempo,ee=new A,S=e=>{let t=()=>{},n=new Promise(e=>{t=e}),r=ee.load(O(e),()=>t(),void 0,()=>t());return r.colorSpace=b,r.wrapS=r.wrapT=ne,r.generateMipmaps=!0,r.minFilter=h,r.magFilter=j,r.anisotropy=s===`alta`?8:s===`media`?4:1,o(r),{tex:r,promesa:n}},T=S(`/texturas/aventura/pasto.webp`),D=S(`/texturas/aventura/tierra.webp`),k=S(`/texturas/aventura/roca.webp`),se=o(Ge()),M=o(new u({color:`#ffffff`}));M.customProgramCacheKey=()=>`agua-terreno-${n.id}`,M.onBeforeCompile=e=>{e.uniforms.uRiego=m,e.uniforms.uTiempo=y,e.uniforms.uTexPasto={value:T.tex},e.uniforms.uTexTierra={value:D.tex},e.uniforms.uTexRoca={value:k.tex},e.uniforms.uPastoVivo={value:new _(n.colores.pasto)},e.uniforms.uPastoPunta={value:new _(n.colores.pastoPunta)},e.uniforms.uTierraViva={value:new _(n.colores.tierra)},e.uniforms.uRoca={value:new _(n.colores.roca)},e.uniforms.uPastoSeco={value:new _(n.seco.pasto)},e.uniforms.uTierraSeca={value:new _(n.seco.tierra)},e.uniforms.uRocaSeca={value:new _(n.seco.roca)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPosM;
varying float vPendM;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPosM = position;
vPendM = 1.0 - clamp(normal.y, 0.0, 1.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uTexPasto;
uniform sampler2D uTexTierra;
uniform sampler2D uTexRoca;
uniform vec3 uPastoVivo, uPastoPunta, uTierraViva, uRoca;
uniform vec3 uPastoSeco, uTierraSeca, uRocaSeca;
uniform float uTiempo;
varying vec3 vPosM;
varying float vPendM;
${Xe}`).replace(`#include <map_fragment>`,`vec2 xz = vPosM.xz;
float zM = xz.y;
vec3 pA = texture2D(uTexPasto, xz / 5.8).rgb;
vec3 pB = texture2D(uTexPasto, xz / 16.5 + vec2(0.31, 0.57)).rgb;
vec3 pTex = mix(pA, pB, 0.42);
float detP = dot(pTex, vec3(0.299, 0.587, 0.114));

vec3 tTex = texture2D(uTexTierra, xz / 5.4).rgb;
float detT = dot(tTex, vec3(0.299, 0.587, 0.114));

vec3 rTex = texture2D(uTexRoca, vec2(xz.x + xz.y * 0.5, vPosM.y) / 6.2).rgb;
float detR = dot(rTex, vec3(0.299, 0.587, 0.114));

// Pisos ecológicos: páramo arriba, bosque de niebla al medio, potreros y plaza del pueblo abajo.
float wBosque = smoothstep(56.0, 82.0, zM) * (1.0 - smoothstep(115.0, 136.0, zM));
float wPotrero = smoothstep(116.0, 138.0, zM) * (1.0 - smoothstep(166.0, 184.0, zM));
float wPueblo = smoothstep(168.0, 192.0, zM);

vec3 pastoZona = mix(uPastoVivo, uPastoVivo * vec3(0.84, 1.06, 0.86), wBosque);
float parcela = sin(xz.x * 0.18 + sin(zM * 0.09) * 1.4) * sin(zM * 0.11);
pastoZona *= 1.0 + wPotrero * 0.14 * smoothstep(-0.2, 0.4, parcela);

vec3 colVivo = pastoZona * (0.68 + 1.24 * detP) + (pTex - vec3(detP)) * 0.24;
float mancha = sin(xz.x * 0.085 + sin(zM * 0.05) * 1.3) * cos(zM * 0.065 - xz.x * 0.05);
colVivo = mix(colVivo * 0.9, mix(colVivo, uPastoPunta, 0.36), smoothstep(-0.5, 0.55, mancha));

// Suelo seco pálido y amarillento cuando aún no llega el agua.
vec3 colSeco = mix(uPastoSeco, uTierraSeca, 0.38) * (0.72 + 0.95 * detT);

// La laguna del páramo mantiene húmeda su orilla arriba de la estación 0.
float humLaguna = 1.0 - smoothstep(-3.0, 10.0, zM);
vec2 rData = medirRiego(xz);
float riego = max(rData.x, humLaguna * 0.78);
float borde = rData.y;

vec3 colBase = mix(colSeco, colVivo, riego);

// Borde húmedo y flores silvestres pintadas que brotan al crecer el círculo verde.
vec2 celdaF = floor(xz * 1.85);
vec2 fracF = fract(xz * 1.85) - 0.5;
float h1 = fract(sin(dot(celdaF, vec2(127.1, 311.7))) * 43758.5453);
float h2 = fract(sin(dot(celdaF, vec2(269.5, 183.3))) * 43758.5453);
float dFlor = length(fracF - (vec2(h1, h2) - 0.5) * 0.54);
float hayFlor = step(0.68, fract(h1 * 13.7 + h2 * 29.1));
float petalo = (1.0 - smoothstep(0.05, 0.12, dFlor)) * hayFlor * max(borde * 1.25, riego * 0.42);
vec3 colFlor = h1 < 0.33 ? vec3(1.0, 0.86, 0.24) : h1 < 0.66 ? vec3(0.98, 0.52, 0.70) : vec3(0.97, 0.97, 0.92);
colBase = mix(colBase, colBase * vec3(0.76, 0.96, 0.72), borde * 0.28);
colBase = mix(colBase, colFlor, clamp(petalo, 0.0, 0.92));

// Tierra compactada en la plaza del pueblo (estación 8) y roca en laderas empinadas.
float dPlaza = length(xz - vec2(${Be[8].x.toFixed(2)}, ${Be[8].z.toFixed(2)}));
float enPlaza = (1.0 - smoothstep(6.2, 9.6, dPlaza)) * wPueblo;
float adoquin = 0.92 + 0.08 * sin(xz.x * 5.2) * sin(xz.y * 5.2);
vec3 colPlaza = mix(vec3(0.74, 0.67, 0.58), vec3(0.84, 0.76, 0.64), detT) * adoquin;
colBase = mix(colBase, colPlaza, enPlaza * 0.82);

vec3 colRoca = mix(uRocaSeca, uRoca, riego * 0.6) * (0.62 + 1.28 * detR);
float factorRoca = smoothstep(0.16, 0.36, vPendM);
vec3 albedo = mix(colBase, colRoca, factorRoca);

// Leve sombra de nubes lentas sobre la montaña.
float nNube = sin(xz.x * 0.025 + uTiempo * 0.05) * 0.5 + cos(zM * 0.022 - uTiempo * 0.04) * 0.5;
albedo *= mix(1.0, 0.86, smoothstep(0.25, 0.82, nNube));
diffuseColor.rgb *= albedo;`)};let le=new f(se,M);le.receiveShadow=!0,le.frustumCulled=!1,i.add(le);let N=new d,P=new t,F=new oe,fe=new t(1,1,1),I=o(new g(9.4,40));I.rotateX(-Math.PI*.5);let pe=o(new ie({uniforms:{...e.agua.uniforms},vertexShader:`
        varying vec2 vUv;
        varying vec3 vMundo;
        void main() {
          vUv = uv;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vMundo = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying vec3 vMundo;
        ${ke}
        void main() {
          vec2 q = (vUv - 0.5) * 2.0;
          float r = length(q) + 0.05 * sin(atan(q.y, q.x) * 5.0 + 0.8) + 0.03 * sin(atan(q.y, q.x) * 11.0);
          if (r > 1.0) discard;
          vec4 c = aguaViva(vMundo.xz * 0.6, vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vec3(0.0, 1.4, 0.0), 0.22, 0.0, smoothstep(0.35, 1.0, r), smoothstep(0.88, 1.0, r) * 0.4, vMundo);
          gl_FragColor = vec4(c.rgb, c.a * (1.0 - smoothstep(0.93, 1.0, r)));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1})),me=new f(I,pe);me.position.set(.2,G(.2,-15.5)+1.05,-15.5),me.renderOrder=2,i.add(me);let L=o(new ie({uniforms:{...e.agua.uniforms,uQuebrada:v,uNiebla:{value:new _(n.colores.niebla)}},vertexShader:`
        attribute vec2 aMet;
        attribute vec4 aDatos;
        varying vec2 vMet;
        varying vec4 vDatos;
        varying vec3 vMundo;
        void main() {
          vMet = aMet;
          vDatos = aDatos;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vMundo = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:`
        uniform float uQuebrada[8];
        uniform vec3 uNiebla;
        varying vec2 vMet;
        varying vec4 vDatos;
        varying vec3 vMundo;
        ${ke}
        void main() {
          int id = int(floor(vDatos.x + 0.5));
          float avance = 0.0;
          for (int i = 0; i < 8; i++) {
            if (i == id) avance = uQuebrada[i];
          }
          float va = avance * 1.08;
          if (avance <= 0.002 || vDatos.y > va + 0.02) discard;
          float punta = 1.0 - smoothstep(va - 0.05, va + 0.015, vDatos.y);
          float llega = smoothstep(va - 0.1, va - 0.01, vDatos.y) * step(avance, 0.985);
          float bravo = vDatos.z;
          vec4 c = aguaViva(vMet, vec3(1.0, 0.0, 0.0), vec3(0.0, 0.25, 0.95), vec3(0.0, 1.0, 0.3 * bravo), 2.1 + bravo * 1.6, bravo, smoothstep(0.62, 1.0, vDatos.w), llega * 0.8, vMundo);
          float lejos = smoothstep(65.0, 225.0, distance(cameraPosition, vMundo));
          vec3 col = mix(c.rgb, uNiebla, lejos);
          float alfa = c.a * punta * (1.0 - smoothstep(0.86, 1.0, vDatos.w));
          if (alfa < 0.02) discard;
          gl_FragColor = vec4(col, alfa);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2})),R=Array(9).fill(-1),z=ye(7331+n.id.length*41),he=o(Je()),ge=o(Ye()),_e=(e,t,n,r,i,a)=>{let s=t*9,c=o(new w);e.index&&c.setIndex(e.index);for(let t of Object.keys(e.attributes))c.setAttribute(t,e.attributes[t]);let l=new Float32Array(s*4),u=new Float32Array(s*2),d=0;for(let e=0;e<9;e++){let o=Be[e];for(let e=0;e<t;e++){let e=z()*Math.PI*2,t=n+Math.sqrt(z())*(r-n),s=o.x+Math.cos(e)*t,c=o.z+Math.sin(e)*t,f=Math.abs(s-o.x)<5&&c>o.z-6.2&&c<o.z+7.2?o.x+(s>=o.x?1:-1)*(5.6+z()*7.5):s,p=c,m=G(f,p)-.04;l[d*4]=f,l[d*4+1]=m,l[d*4+2]=p,l[d*4+3]=i+z()*(a-i),u[d*2]=z()*Math.PI*2,u[d*2+1]=z(),d++}}return c.setAttribute(`aPosE`,new x(l,4)),c.setAttribute(`aExtra`,new x(u,2)),c.instanceCount=s,{geo:c,total:s}},ve=_e(he,430,5.2,22,.8,1.35),be={value:13},Se={value:62},we=o(new u({color:`#ffffff`,side:2}));we.customProgramCacheKey=()=>`agua-pasto-${n.id}-z`,we.onBeforeCompile=e=>{e.uniforms.uRiego=m,e.uniforms.uTiempo=y,e.uniforms.uZCam=be,e.uniforms.uAlcancePasto=Se,e.uniforms.uPastoVivo={value:new _(n.colores.pasto)},e.uniforms.uPastoPunta={value:new _(n.colores.pastoPunta)},e.uniforms.uPastoSeco={value:new _(n.seco.pasto)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aT;
attribute vec4 aPosE;
attribute vec2 aExtra;
uniform float uTiempo;
uniform float uZCam;
uniform float uAlcancePasto;
varying float vT;
varying float vRiego;
${Xe}`).replace(`#include <begin_vertex>`,`vec2 rP = medirRiego(aPosE.xz);
float humL = 1.0 - smoothstep(-2.0, 12.0, aPosE.z);
float vivo = max(rP.x, humL * 0.8);
// Solo se dibuja delante de la cámara y se encoge suave al final de su alcance.
float enVentana = step(aPosE.z, uZCam + 3.0) * (1.0 - smoothstep(uAlcancePasto - 12.0, uAlcancePasto, uZCam - aPosE.z));
float escY = mix(0.36, 1.16, vivo) * aPosE.w * enVentana;
float escXZ = mix(0.75, 1.05, vivo) * aPosE.w * enVentana;
float cg = cos(aExtra.x);
float sg = sin(aExtra.x);
vec3 lp = vec3(
  (position.x * cg + position.z * sg) * escXZ,
  position.y * escY,
  (-position.x * sg + position.z * cg) * escXZ
);
float viento = sin(uTiempo * ${r?`1.3`:`2.2`} + aPosE.x * 0.25 + aPosE.z * 0.2 + aExtra.y * 6.0) * 0.14 * aT * aT * escY;
lp.x += viento;
lp.z += viento * 0.5;
vec3 transformed = aPosE.xyz + lp;
vT = aT;
vRiego = vivo;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uPastoVivo, uPastoPunta, uPastoSeco;
varying float vT;
varying float vRiego;`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <map_fragment>`,`vec3 colSeco = mix(uPastoSeco * 0.78, uPastoSeco * 1.12, vT);
vec3 colVivo = mix(uPastoVivo * 0.75, uPastoPunta, smoothstep(0.1, 0.95, vT));
diffuseColor.rgb *= mix(colSeco, colVivo, vRiego);`)};let Te=new f(ve.geo,we);Te.receiveShadow=!0,Te.frustumCulled=!1,i.add(Te);let V=_e(ge,96,5.2,19,.85,1.45),Ee=o(new u({color:`#ffffff`,side:2}));Ee.customProgramCacheKey=()=>`agua-flores-${n.id}-z`,Ee.onBeforeCompile=e=>{e.uniforms.uRiego=m,e.uniforms.uTiempo=y,e.uniforms.uZCam=be,e.uniforms.uAlcancePasto=Se,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aParte;
attribute vec4 aPosE;
attribute vec2 aExtra;
uniform float uTiempo;
uniform float uZCam;
uniform float uAlcancePasto;
varying float vParte;
varying float vTono;
${Xe}`).replace(`#include <begin_vertex>`,`vec2 rF = medirRiego(aPosE.xz);
float enVentana = step(aPosE.z, uZCam + 3.0) * (1.0 - smoothstep(uAlcancePasto - 12.0, uAlcancePasto, uZCam - aPosE.z));
// Brote con pequeño rebote alegre justo en el borde del círculo verde.
float brote = smoothstep(0.08, 0.72, rF.x) + rF.y * 0.34;
float escF = aPosE.w * brote * enVentana;
float cg = cos(aExtra.x);
float sg = sin(aExtra.x);
vec3 lf = vec3(position.x * cg + position.z * sg, position.y, -position.x * sg + position.z * cg) * escF;
lf.x += sin(uTiempo * 2.6 + aExtra.y * 9.0) * 0.03 * step(0.5, aParte) * escF;
vec3 transformed = aPosE.xyz + lf;
vParte = aParte;
vTono = aExtra.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vParte;
varying float vTono;`).replace(`#include <map_fragment>`,`vec3 cPet = vTono < 0.25 ? vec3(1.0, 0.85, 0.22)
  : vTono < 0.50 ? vec3(0.98, 0.48, 0.68)
  : vTono < 0.75 ? vec3(0.68, 0.56, 0.98)
  : vec3(0.99, 0.97, 0.92);
vec3 cFlor = vParte < 0.5 ? vec3(0.26, 0.64, 0.24) : vParte < 1.5 ? cPet : vec3(1.0, 0.78, 0.12);
diffuseColor.rgb *= cFlor;`)};let De=new f(V.geo,Ee);De.frustumCulled=!1,i.add(De);let H=o(new p(1,1)),Oe=o(new w);Oe.index=H.index,Oe.setAttribute(`position`,H.attributes.position),Oe.setAttribute(`uv`,H.attributes.uv);let je=new Float32Array(112),U=new Float32Array(84);for(let e=0;e<28;e++){let t=-18+e/28*168+(z()-.5)*10,r=e%2==0?-1:1,i=He(t)+r*(9+z()*20),a=G(i,t)+2.4+z()*3.8,o=1-B(55,165,t);je[e*4]=i,je[e*4+1]=a,je[e*4+2]=t,je[e*4+3]=22+z()*18,U[e*3]=7+z()*5,U[e*3+1]=(.28+.52*o)*n.neblina.densidad,U[e*3+2]=z()*Math.PI*2}Oe.setAttribute(`aNebPos`,new x(je,4)),Oe.setAttribute(`aNebMeta`,new x(U,3)),Oe.instanceCount=28;let Me=o(new ie({uniforms:{uTiempo:y,uColor:{value:new _(n.neblina.color)}},vertexShader:`
        attribute vec4 aNebPos;
        attribute vec3 aNebMeta;
        uniform float uTiempo;
        varying vec2 vUv;
        varying float vAlfa;
        void main() {
          vUv = uv;
          float deriva = sin(uTiempo * ${r?`0.09`:`0.18`} + aNebMeta.z) * 4.5;
          vec3 centro = aNebPos.xyz + vec3(deriva, sin(uTiempo * 0.25 + aNebMeta.z) * 0.4, 0.0);
          // Plano orientado suavemente hacia la cámara (billboard cilíndrico en Y).
          vec3 aCam = cameraPosition - centro;
          vec3 der = normalize(vec3(aCam.z, 0.0, -aCam.x) + vec3(0.0001, 0.0, 0.0));
          vec3 posM = centro + der * (position.x * aNebPos.w) + vec3(0.0, position.y * aNebMeta.x, 0.0);
          vec4 mv = viewMatrix * vec4(posM, 1.0);
          gl_Position = projectionMatrix * mv;
          float dist = -mv.z;
          // Desvanece suave cerca de la cámara para no tapar el tablero.
          float cerca = smoothstep(10.0, 26.0, dist);
          float lejos = 1.0 - smoothstep(145.0, 215.0, dist);
          vAlfa = aNebMeta.y * cerca * lejos;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        varying vec2 vUv;
        varying float vAlfa;
        void main() {
          vec2 q = (vUv - 0.5) * 2.0;
          float r = length(vec2(q.x * 0.9, q.y * 1.15));
          float nube = smoothstep(1.0, 0.08, r);
          // Más espesa abajo, se disuelve hacia arriba.
          float alturaSoft = smoothstep(1.0, 0.3, vUv.y) * smoothstep(0.0, 0.35, vUv.y);
          float a = nube * nube * alturaSoft * vAlfa * 0.52;
          if (a < 0.008) discard;
          gl_FragColor = vec4(uColor, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2})),W=new f(Oe,Me);W.frustumCulled=!1,W.renderOrder=8,i.add(W);let Ne=o(Ze(m,y,!0,`veg`)),Pe=o(Ze(m,y,!1,`solido`)),Fe=[],Ie=o(Qe()),Le=o(de(`/texturas/aventura/roca.webp`,s===`alta`?8:2)),Re=o(ue(Ze(m,y,!1,`piedra`),Le,.34,.95)),ze=null,K=(e,t,n,r,a)=>{if(n.length===0)return;let o=new ae(e,t,n.length);o.instanceMatrix.setUsage(C),o.frustumCulled=!1,o.receiveShadow=!0,o.castShadow=a&&s!==`baja`,i.add(o),Fe.push({malla:o,items:n,detalle:r,sombra:a})},q=(e,t,n,r,i,a,o,s=!1)=>{let c=[];for(let l=e;l<=t;l++){let e=Be[l];for(let t=0;t<n;t++){let n=(t%2==0?-1:1)>0?(z()-.5)*1.9:Math.PI+(z()-.5)*1.9,l=r+z()*(i-r),u=e.x+Math.cos(n)*l,d=e.z+Math.sin(n)*l*1.15;if(Math.hypot(u-e.x,d-e.z)<8.8)continue;let f=G(u,d)-.12,p=a+z()*(o-a),m=s?Math.atan2(e.x-u,e.z-d):z()*Math.PI*2;c.push({x:u,y:f,z:d,escala:p,giro:m})}}return c},Ue=xe(Ae).catch(()=>new Map),$e=Ce().catch(()=>new Map),et=Promise.all([T.promesa,D.promesa,k.promesa,Ue,$e,e.agua.listo]).then(([,,,e,t])=>{if(!c)return;let n=e.get(`frailejon_a`)??t.get(`frailejon`)??Ie,r=e.get(`frailejon_b`)??t.get(`frailejon`),i=e.get(`frailejon_c`),a=q(0,2,8,10.2,27,.95,1.4);for(let e=0;e<9;e++){let t=Math.PI*.9+e/8*Math.PI*1.2,n=.2+Math.cos(t)*(10.5+z()*4.5),r=-15.5+Math.sin(t)*(9.5+z()*3.5);a.push({x:n,y:G(n,r)-.1,z:r,escala:1.05+z()*.45,giro:z()*Math.PI*2})}K(i||n,Ne,a,!1,!0),r&&K(r,Ne,q(0,2,11,9.4,25,.85,1.25),!1,!0),K(n,Ne,q(0,2,10,9,22,.85,1.25),!0,!1);let o=e.get(`paja`)??t.get(`pasto_seco`);o&&K(o,Ne,q(0,2,14,8.8,22,.9,1.5),!0,!1);let s=e.get(`cojin_musgo`);s&&K(s,Ne,q(0,2,10,8.8,19,.9,1.4),!0,!1);let l=e.get(`piedra_laguna`)??t.get(`roca`);if(ze=e.get(`piedra_rio`)??l??null,l){let e=q(0,4,5,9.2,22,.8,1.45);for(let t=0;t<12;t++){let n=t/12*Math.PI*2+z()*.25,r=.2+Math.cos(n)*(8.6+z()*1.6),i=-15.5+Math.sin(n)*(8.4+z()*1.6);e.push({x:r,y:G(r,i)-.15,z:i,escala:.85+z()*.65,giro:z()*Math.PI*2})}K(l,Re,e,!1,!0)}if(l){let e=[];for(let t=0;t<8;t++)for(let n of[-1,1])for(let r=0;r<7;r++){let i=n*(.56+r*.125+z()*.05),a=8.35+z()*.3,o=Be[t].x+Math.sin(i)*a,s=Be[t].z+Math.cos(i)*a,c=.42+z()*.34;e.push({x:o,y:We(o,s)-c*.3,z:s,escala:c,giro:z()*6.28})}K(l,Re,e,!0,!0)}let u=t.get(`roble`)??t.get(`arbol`);u&&K(u,Ne,q(3,4,10,10.5,28,1.15,1.8),!1,!0);let d=t.get(`yarumo`);d&&K(d,Ne,q(3,4,6,11,26,1.1,1.55),!1,!0);let f=e.get(`helecho`)??t.get(`helecho`);f&&K(f,Ne,q(3,4,14,8.8,20,1,1.6),!0,!1);let p=t.get(`tronco`);p&&K(p,Pe,q(3,4,4,9.5,18,.9,1.25),!0,!1);let m=t.get(`valla`);if(m){let e=[];for(let t=5;t<=6;t++){let n=Be[t];for(let t of[-1,1])for(let r=-2;r<=2;r++){let i=n.x+t*11.2,a=n.z+r*4.4;e.push({x:i,y:G(i,a)-.08,z:a,escala:1.15,giro:Math.PI*.5})}}K(m,Pe,e,!0,!1)}let h=t.get(`guayacan`);h&&K(h,Ne,q(5,6,6,12,28,1.1,1.65),!1,!0);let g=t.get(`cafeto`);g&&K(g,Ne,q(5,6,12,9.4,21,.95,1.3),!0,!1);let _=t.get(`finca`);_&&K(_,Pe,q(5,6,2,16,24,1.35,1.5,!0),!1,!0);let v=t.get(`casa_blanca`);v&&K(v,Pe,q(7,8,4,12.5,24,1.35,1.65,!0),!1,!0);let y=t.get(`casa_azul`);y&&K(y,Pe,q(7,8,3,13,25,1.35,1.6,!0),!1,!0);let ee=t.get(`casa_amarilla`);ee&&K(ee,Pe,q(7,8,3,13,25,1.35,1.6,!0),!1,!0);let b=t.get(`iglesia`);if(b){let e=Be[8],t=e.x-14.5,n=e.z-8.5;K(b,Pe,[{x:t,y:G(t,n)-.15,z:n,escala:1.7,giro:Math.atan2(e.x-t,e.z-n)}],!1,!0)}rt(be.value,!0)}),tt=-1/0,nt=new ce,rt=(e,t=!1)=>{if(!t&&Math.abs(e-tt)<3)return;tt=e;let n=s===`alta`?62:s===`media`?48:34,r=s===`alta`?80:s===`media`?62:44,i=s===`alta`?2:s===`media`?3:4,a=N.elements;for(let t=0;t<Fe.length;t++){let o=Fe[t],c=o.malla.instanceMatrix.array,l=0,u=!1;for(let t=0;t<o.items.length;t++){let d=o.items[t],f=e-d.z;if(f<-3)continue;let p=1;if(o.detalle){if(s===`baja`&&t%2==1||f>=n)continue;p=1-B(n-10,n,f)}else if(t%i!==0){if(f>=r)continue;p=1-B(r-10,r,f)}P.set(d.x,d.y,d.z),F.setFromEuler(nt.set(0,d.giro,0)),fe.setScalar(d.escala*p),N.compose(P,F,fe);let m=l*16,h=!0;for(let e=0;e<16;e++)if(c[m+e]!==Math.fround(a[e])){h=!1;break}h||(o.malla.setMatrixAt(l,N),u=!0),l++}o.malla.count=l,o.malla.visible=l>0,u&&l>0&&(o.malla.instanceMatrix.needsUpdate=!0)}},J=e=>{s=e;let t=e===`alta`?8:e===`media`?4:1;T.tex.anisotropy=t,D.tex.anisotropy=t,k.tex.anisotropy=t;let n=e===`alta`?1:e===`media`?.65:.35;ve.geo.instanceCount=Math.round(ve.total*n),V.geo.instanceCount=Math.round(V.total*n),Se.value=e===`alta`?62:e===`media`?46:30,Oe.instanceCount=e===`alta`?28:e===`media`?18:8;for(let t=0;t<Fe.length;t++)Fe[t].malla.castShadow=Fe[t].sombra&&e!==`baja`;rt(be.value,!0)};return J(s),{grupo:i,listo:et,altura:G,regar:(e,t,n,r)=>{if(e<0||e>=9)return;let i=E.clamp(r,0,1),a=Ve*(1-(1-i)*(1-i)),o=B(0,.14,i);l[e].set(t,n,a,o)},trazar:e=>{let t=e[0],n=t&&t.estacion>0?[{estacion:0,x:.2,z:0,sale:-7.4},...e]:e,r=o(qe(n)),a=new f(r,L);a.frustumCulled=!1,a.renderOrder=3,i.add(a),R.fill(-1);for(let e=0;e<n.length-1;e++)R[n[e].estacion]=e;n!==e&&(v.value[0]=1);let s=e=>{for(let t=0;t<n.length-1;t++){let r=n[t].sale??Be[n[t].estacion].z+7.6;if(e>=r-.6&&e<=n[t+1].z+.4)return Ke(n[t],n[t+1],E.clamp((e-r)/(n[t+1].z-r),0,1))}return null};for(let{geo:e}of[ve,V]){let t=e.getAttribute(`aPosE`);for(let e=0;e<t.count;e++){let n=s(t.getZ(e));n&&Math.abs(t.getX(e)-n.x)<n.medio+.1&&t.setW(e,0)}t.needsUpdate=!0}for(let e of Fe)for(let t of e.items){let n=s(t.z),r=n?n.medio+(e.detalle?.7:2.4):0;!n||Math.abs(t.x-n.x)>r||(t.x=n.x+(t.x<n.x?-1:1)*(r+z()*1.6),t.y=G(t.x,t.z)-.12)}if(!ze){rt(be.value,!0);return}let c=[];for(let e=0;e<n.length-1;e++){let t=30*Math.max(1,n[e+1].estacion-n[e].estacion);for(let r=0;r<t;r++){let i=.03+(r+z()*.7)/t*.95,a=Ke(n[e],n[e+1],i),o=r%2==0?-1:1,s=a.x+o*(a.medio-.1+z()*.5),l=.24+z()**2*.5;c.push({x:s,y:We(s,a.z)-l*.2,z:a.z,escala:l,giro:z()*6.28})}}K(ze,Re,c,!0,!1),rt(be.value,!0)},quebrada:(e,t)=>{let n=R[e]??-1;n>=0&&(v.value[n]=E.clamp(t,0,1))},actualizar:(e,t,n)=>{y.value=t,be.value=n.position.z,rt(n.position.z)},cambiarCalidad:J,disponer:()=>{c=!1;for(let e of Fe)e.malla.dispose();for(let e of a)e.dispose()}}}var et=26,tt=22,nt=6,rt=.85,J=.15,it=.22;function at(e,t){let n=new _(t),r=new Float32Array(e.attributes.position.count*3);for(let t=0;t<e.attributes.position.count;t++)n.toArray(r,t*3);return e.setAttribute(`color`,new a(r,3)),e}function ot(){let e=new i(1.7,.24,2.5);return e.translate(0,.12,0),at(e,`#9a8c4a`)}function st(){let e=new M(.35,10,8);return e.scale(.85,1.15,.85),e.computeBoundingBox(),at(e,`#4cc3ee`)}function ct(e){let{camino:n,calidad:r,calmado:i,nivel:a}=e,o=new re,s=[],c=e=>(s.push(e),e),l=new re;o.add(l);let u=c(be(n,{roughness:.6,metalness:.03})),p=c(be(n,{roughness:.24,metalness:.08})),m=c(ot()),h=c(st()),g=null,_=null,v=1,y=0,ee=!0,b=xe(Ae).catch(()=>new Map),x=Ce().catch(()=>new Map),S=Promise.all([b,x]).then(([e,t])=>{if(!ee)return;let i=e.get(`balsa`)??m;g=new f(i,u),g.frustumCulled=!1,g.receiveShadow=!0,g.castShadow=r!==`baja`,g.castShadow&&(g.customDepthMaterial=n.sombra),l.add(g);let a=t.get(`gota`)??h;a.boundingBox||a.computeBoundingBox();let s=a.boundingBox;s&&(v=.8/Math.max(.05,s.max.y-s.min.y),y=(s.min.y+s.max.y)*.5),_=new ae(a,p,et),_.instanceMatrix.setUsage(C),_.frustumCulled=!1,_.castShadow=!1,_.receiveShadow=!1,_.count=0,_.visible=!1,o.add(_)}),w=new t,T={estacion:0,x:0,z:-4},te={estacion:1,x:0,z:22},D=7.6,ne=10.2,O=20.6,k=!1,ie=0,se=0,A=10.2,j=0,M=0,le=0,ue=0,N=0,de=0,P=!1,F=0,fe=0,I=0,pe=0,me=0,L={x:0,y:0,z:10.2,suelo:0,vel:0,lado:0,giro:0,enAire:!1},R={alRecoger:()=>{},alCaer:()=>{},alSalpicar:()=>{}},z=Array.from({length:et},()=>({activa:!1,recogida:!1,tRecogida:0,x:0,y:0,z:0,fase:0})),he=new d,ge=new t,_e=new oe,ve=new ce(0,0,0,`YXZ`),ye=new t,Se=e=>{let t=Math.max(.01,te.z-D),n=E.clamp((e-D)/t,0,1);return Ke(T,te,n)},we=(e,t)=>{l.position.set(ie,se,A),l.rotation.set(fe,I+t,pe,`YXZ`),g&&(g.position.y=-.05*e),L.x=ie,L.y=se,L.z=A,L.suelo=M,L.vel=le,L.lado=ue,L.giro=I+t,L.enAire=P},Te=(e,t,n)=>{T=e,te=t,W(e.estacion,w),D=e.sale??w.z+7.6,ne=w.z+10.2,O=Math.max(ne+1,t.z-n),k=!1,P=!1,le=0,j=0,de=0,F=0,me=0,A=ne;let r=Se(A),i=Math.max(.5,r.medio-1);ue=N=E.clamp(.9/i,-1,1),ie=r.x+.9,M=We(ie,A),se=M;let a=Se(A-1),o=Se(A+1),s=We(a.x,A-1),c=We(o.x,A+1);fe=Math.atan2(s-c,2),I=Math.atan2(o.x-a.x,2),pe=0,we(0,0);for(let e=0;e<et;e++)z[e].activa=!1,z[e].recogida=!1,z[e].tRecogida=0;let l=w.z+13.5,u=O-4,d=0;for(let t=0;d<et;t++){let n=l+t*2.3;if(n>u)break;if(t%6==5)continue;let r=Se(n),i=Math.sin(d*.55+e.estacion)*.85,a=r.x+i*Math.max(.5,r.medio-1),o=We(a,n)+.13+.75,s=z[d];s.activa=!0,s.recogida=!1,s.tRecogida=0,s.x=a,s.y=o,s.z=n,s.fase=d*.72,d++}},V=(e,t)=>{let n=a===0?1.6:1.15,r=0;for(let a=0;a<et;a++){let o=z[a];if(!o.activa)continue;!o.recogida&&k&&Math.abs(A-o.z)<1&&Math.abs(ie-o.x)<n&&(o.recogida=!0,o.tRecogida=0,R.alRecoger(o.x,o.y,o.z));let s=1;if(o.recogida&&(o.tRecogida+=e,s=Math.max(0,1-o.tRecogida/J),s<=.001))o.activa=!1;else if(_){let e=Math.sin(t*3.1+o.fase)*(i?.05:.12),n=v*s;ge.set(o.x,o.y+e-y*n,o.z),_e.setFromEuler(ve.set(0,t*2.1+o.fase,0,`YXZ`)),ye.setScalar(n),he.compose(ge,_e,ye),_.setMatrixAt(r++,he)}}_&&(_.count=r,_.visible=r>0,r>0&&(_.instanceMatrix.needsUpdate=!0))};return{grupo:o,listo:S,momento:L,esperar:Te,arrancar:()=>{k=!0,P=!1,F=0},arrastrar:e=>{k&&(N=E.clamp(N+e,-1,1))},timon:e=>{de=E.clamp(e,-1,1)},brincar:()=>!k||P?!1:(j=nt,P=!0,F=i?0:rt,!0),actualizar:(e,t,n)=>{let r=Math.max(0,e),o=Math.max(.01,te.z-D),s=E.clamp((A-D)/o,0,1),c=B(s-.03,s+.02,n),l=!1;if(!k){le=0,j=0,P=!1,M=We(ie,A)+c*.13;let e=c*Math.sin(t*2.5)*(i?.012:.03);se=M+e;let n=r>0?1-Math.exp(-6*r):1;return pe+=(c*Math.sin(t*1.9)*.035-pe)*n,we(c,0),V(r,t),!1}le+=((i?5:a===0?6:7.4)-le)*(1-Math.exp(-1.6*r));let u=Math.max(0,O-A);le=Math.min(le,Math.sqrt(Math.max(0,12*u))),A+=le*r,(A>=O-.05||u<.06)&&(A=O,le=0,k=!1,l=!0),N=E.clamp(N+de*2.2*r,-1,1);let d=ue;ue+=(N-ue)*(1-Math.exp(-7*r));let f=r>1e-5?(ue-d)/r:0,p=Se(A);ie=p.x+ue*Math.max(.5,p.medio-1);let m=We(ie,A)+.13;M=m;let h=se;j-=tt*r,se+=j*r,se<=m?(P&&-j>2.5&&(R.alCaer(E.clamp((-j-2.5)/8,.25,1)),R.alSalpicar(ie,m,A)),se=m,j=r>1e-4?Math.min(2.2,(m-h)/r):0,P=!1):se>m+.05&&(P=!0),me-=r,!P&&le>2.4&&me<=0&&(me=i?.34:.2,R.alSalpicar(ie,m+.04,A+1.05)),F>0&&(F=Math.max(0,F-r));let g=F>0?B(0,1,1-F/rt)*Math.PI*2:0,_=Se(A-1),v=Se(A+1),y=We(ie,A-1),ee=We(ie,A+1),b=P?E.clamp(-j*.045,-.35,.42):Math.atan2(y-ee,2),x=Math.atan2(v.x-_.x,2)+de*.22+E.clamp(f*.08,-.18,.18),S=E.clamp(-f*.09,-.22,.22),C=r>0?1-Math.exp(-7*r):1;return fe+=(b-fe)*C,I+=(x-I)*C,pe+=(S-pe)*C,we(1,g),V(r,t),l},asiento:e=>e.set(0,it,0).applyQuaternion(l.quaternion).add(l.position),avisos:R,xAdelante:e=>Se(A+e).x,avance:()=>E.clamp((A-ne)/Math.max(.1,O-ne),0,1),disponer:()=>{ee=!1,_?.dispose(),_=null,g=null,o.clear();for(let e of s)e.dispose()}}}var lt=()=>({p:new t,m:new t,fov:46}),ut=Array.from({length:32},()=>new t),dt=0,ft=(e,t,n)=>{ut[dt++].set(e,t,n)},Y=new t,X=new t,pt=new t,Z=new t,mt=new t,ht=new t(0,1,0);function gt(e,t,n,r,i){X.crossVectors(Y,ht).normalize(),pt.crossVectors(X,Y);let a=Math.tan(E.degToRad(e/2)),o=a*t*(1-2*n.der),s=a*t*(1-2*n.izq),c=a*(1-2*n.arriba),l=a*(1-2*n.abajo),u=-1/0,d=1/0,f=-1/0,p=1/0;for(let e=0;e<dt;e++){let t=ut[e],n=t.dot(X),r=t.dot(pt),i=t.dot(Y);u=Math.max(u,n-o*i),d=Math.min(d,n+s*i),f=Math.max(f,r-c*i),p=Math.min(p,r+l*i)}let m=Math.min((d-u)/(s+o),(p-f)/(c+l)),h=(u+o*m+d-s*m)/2,g=E.lerp(f+c*m,p-l*m,r);i.p.set(0,0,0).addScaledVector(X,h).addScaledVector(pt,g).addScaledVector(Y,m),i.m.copy(i.p).addScaledVector(Y,24),i.fov=e}var _t=(e,t=0)=>{let n=E.degToRad(e),r=E.degToRad(t);Y.set(Math.sin(r)*Math.cos(n),-Math.sin(n),-Math.cos(r)*Math.cos(n))};function vt(e,t,n,r,i){W(t,i);let a=Fe(i.z);return e===`salida`?i.z+=9.8:e===`tablero`?(i.x-=r?2.5:5.75,i.z=a+(r?2.7:1.5)):e===`pregunta`?(i.x-=r?2.3:6.25,i.z=a+(r?4.9:1.5)):e===`riego`?(i.x+=n*5.5,i.z=a+1.4):(i.x+=r?1.5:2.4,i.z+=3.6),i}var yt=(e,t=2.1)=>{for(let n of[-.8,.8])ft(e.x+n,e.y-.05,e.z),ft(e.x+n,e.y+t,e.z)};function bt(e,t,n,r,i){let a=n<1;vt(e,t.estacion,t.lado,a,mt),W(t.estacion,Z);let o=Fe(Z.z);if(dt=0,e===`tablero`){for(let e of[0,t.filas-1]){let n=Ne(Z.y,e,t.filas),r=Pe(Z.z,e,t.filas)+(e===0?-1.3:1);for(let i of[-1,1])ft(Z.x+i*(t.columnas+.25),n+(e===0?1.5:.4),r)}for(let e of[-1,1])ft(Z.x+e*(a?3.2:4.4),Z.y+.5,o+(a?1.2:1.5));a?ft(mt.x,mt.y,mt.z):yt(mt),_t(a?41:33),gt(a?50:46,n,{arriba:Math.max(.1,r),abajo:a?.17:.05,izq:a?.025:.02,der:a?.025:.16},.72,i)}else if(e===`pregunta`){let e=t.letreros,s=e.y+e.alto/2;for(let t of[0,2]){let n=e.x[t]+(t===0?-1:1)*(e.ancho/2+.06);ft(n,s+(a?.7:.35),e.z),ft(n,e.y-e.alto/2,e.z)}for(let e of[-3.4,3.4])ft(Z.x+e,Z.y-(a?.5:.15),o+2.5);a?ft(mt.x,mt.y,mt.z):yt(mt),_t(a?13:11),gt(a?50:44,n,{arriba:Math.max(.12,r+.012),abajo:a?.16:.03,izq:.015,der:.015},a?.78:1,i)}else if(e===`riego`){let e=Z.x+t.lado*6.85;for(let t of[-1,1])ft(e+t*2.5,Z.y,Z.z+1.4),ft(e+t*2.5,Z.y+2.6,Z.z-2);yt(mt),a||ft(Z.x+t.lado*.4,Z.y,o+2.4),_t(a?20:16,t.lado*7),gt(a?52:46,n,{arriba:Math.max(a?.2:.1,r+.02),abajo:a?.18:.05,izq:.03,der:.03},.6,i)}else if(e===`salida`){for(let e of[-1,1])ft(mt.x+e*(a?1.25:2.6),mt.y-.15,mt.z),ft(mt.x+e*(a?1.25:2.6),mt.y+(a?2.6:3.1),mt.z);_t(6,0),gt(48,n,{arriba:a?.34:.2,abajo:a?.14:.05,izq:.02,der:.02},1,i)}else{for(let e of[-1,1])ft(Z.x+e*(a?2.7:5.2),Z.y-.1,Z.z+2.2),ft(Z.x+e*(a?1.6:4.6),Z.y+5.6,Z.z);yt(mt),_t(2.5,0),gt(a?54:46,n,{arriba:a?.2:.08,abajo:.06,izq:.02,der:.02},1,i)}}function xt(e,t,n,r,i,a){let o=i<1,s=o?13.2:10.6;a.p.set(E.lerp(e,r,.62),t+(o?8.6:5.9),n+s),a.m.set(E.lerp(e,r,.3),t+(o?-.9:.1),n+(o?3:1.4)),a.fov=o?56:50}var Q=8;function St(e,t){let n=new _(t),r=new Float32Array(e.attributes.position.count*3);for(let t=0;t<e.attributes.position.count;t++)n.toArray(r,t*3);return e.setAttribute(`color`,new a(r,3)),e}function Ct(){let e=new i(8.4,1.3,1.8);return e.translate(0,.65,0),St(e,`#8a5d38`)}function wt(){let e=new i(1.7,1.5,.24);return e.translate(0,.75,0),St(e,`#6f482a`)}function Tt(){let e=new i(1.3,1.15,.14);return e.translate(0,.58,0),St(e,`#b07b46`)}function Et(){return St(new m(.42,.075,8,16),`#5d3b22`)}function Dt(){let e=new i(2.3,2.2,.14);return e.translate(0,1.1,0),St(e,`#7b5230`)}function Ot(){let e=new i(1.22,.26,2.5);return e.translate(0,-.14,1.25),St(e,`#7c766d`)}function kt(){let e=[],t=[],n=[];for(let n=0;n<=12;n++){let r=n/12,i=r*2.55,a=.26*(1-r)-r*r*.55,o=.44*(.9+.18*r);e.push(-o,a,i,o,a,i),t.push(0,r,1,r)}for(let e=0;e<12;e++){let t=e*2;n.push(t,t+2,t+1,t+1,t+2,t+3)}let r=new l;return r.setAttribute(`position`,new T(e,3)),r.setAttribute(`uv`,new T(t,2)),r.setIndex(n),r}function At(e){let{camino:n}=e,r=e.calmado??!1,i=new re,a=[],o=e=>(a.push(e),e),s=e.agua.uniforms.uTiempo,c=o(de(`/texturas/golf/madera.webp`,e.aniso)),l=o(ue(be(n,{roughness:.68,metalness:.04}),c,.42,.7)),u=new re;i.add(u);let m=o(Ct()),h=o(wt()),g=o(Tt()),v=o(Et()),y=o(Dt()),ee=o(Ot()),b=o(kt()),x=null,S=null,w=null,T=null,te=null,ne=new ae(ee,l,3);ne.frustumCulled=!1,ne.receiveShadow=!0,ne.castShadow=e.calidad!==`baja`,ne.castShadow&&(ne.customDepthMaterial=n.sombra),u.add(ne);let O=o(new p(7.96,1.46,1,1).rotateX(-Math.PI*.5)),k={value:new D(0,0)},se=o(new ie({uniforms:{...e.agua.uniforms,uCae:k},vertexShader:`
        varying vec2 vUv;
        varying vec3 vMundo;
        void main() {
          vUv = uv;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vMundo = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:`
        uniform vec2 uCae;
        varying vec2 vUv;
        varying vec3 vMundo;
        ${ke}
        void main() {
          vec2 m = (vUv - 0.5) * vec2(7.96, 1.46);
          float orilla = max(smoothstep(3.55, 3.98, abs(m.x)), smoothstep(0.42, 0.73, abs(m.y)));
          // Anillos y espuma donde cae el chorro.
          float d = length(m - vec2(uCae.x, 0.5));
          float anillo = smoothstep(0.35, 0.95, sin(d * 9.0 - uTiempo * 7.0)) * exp(-d * 1.15) * uCae.y;
          float golpe = (1.0 - smoothstep(0.1, 0.75, d)) * uCae.y;
          vec4 c = aguaViva(m.yx * 0.8, vec3(0.0, 0.0, 1.0), vec3(1.0, 0.0, 0.0), vec3(0.0, 1.35, 0.0), 0.34, 0.0, orilla * 0.75, anillo * 0.42 + golpe * 0.85, vMundo);
          gl_FragColor = vec4(c.rgb, 0.95);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1})),A=new f(O,se);A.renderOrder=4,A.visible=!1,u.add(A);let j=t=>o(new ie({uniforms:{...e.agua.uniforms,uFlujo:t},vertexShader:`
          varying vec2 vUv;
          varying vec3 vMundo;
          void main() {
            vUv = uv;
            vec4 w = modelMatrix * vec4(position, 1.0);
            vMundo = w.xyz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }
        `,fragmentShader:`
          uniform float uFlujo;
          varying vec2 vUv;
          varying vec3 vMundo;
          ${ke}
          void main() {
            if (uFlujo <= 0.01 || vUv.y > uFlujo + 0.04) discard;
            float punta = 1.0 - smoothstep(uFlujo - 0.14, uFlujo + 0.02, vUv.y);
            float frente = smoothstep(uFlujo - 0.22, uFlujo - 0.02, vUv.y) * punta;
            float lado = abs(vUv.x - 0.5) * 2.0;
            vec4 c = aguaViva(
              vec2((vUv.x - 0.5) * 1.1, vUv.y * 2.6),
              vec3(1.0, 0.0, 0.0), vec3(0.0, -0.3, 0.95), vec3(0.0, 0.95, 0.3),
              3.1, 0.5, smoothstep(0.4, 1.0, lado), frente * 0.8, vMundo
            );
            float a = c.a * punta * (1.0 - smoothstep(0.78, 1.0, lado));
            if (a < 0.02) discard;
            gl_FragColor = vec4(c.rgb, a);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,transparent:!0,depthWrite:!1,side:2})),M=[0,1,2].map(e=>{let t={value:0},n=new f(b,j(t));return n.visible=!1,n.renderOrder=6,n.position.set(Me[e],-.46,.94),n.rotation.y=(e-1)*.16,u.add(n),{malla:n,uFlujo:t}}),le=(t,r)=>{let i=new ae(t,l,3);return i.instanceMatrix.setUsage(C),i.frustumCulled=!1,i.receiveShadow=!0,i.castShadow=r&&e.calidad!==`baja`,i.castShadow&&(i.customDepthMaterial=n.sombra),u.add(i),i},F=!0,fe=xe(Ae).catch(()=>new Map).then(t=>{F&&(x=new f(t.get(`tanque`)??m,l),x.position.set(0,-.88,0),x.frustumCulled=!1,x.receiveShadow=!0,x.castShadow=e.calidad!==`baja`,x.castShadow&&(x.customDepthMaterial=n.sombra),u.add(x),S=le(t.get(`compuerta`)??h,!0),w=le(t.get(`compuerta_hoja`)??g,!0),T=le(t.get(`compuerta_rueda`)??v,!0),te=le(t.get(`poste_letrero`)??y,!1))}),I=we(e.aniso),me=o(new p(1,1)),L=I.materiales.map((e,t)=>{let n=new re,r=new f(me,e);r.renderOrder=t===1?13:12;let a=new f(me,I.equis);return a.renderOrder=14,a.visible=!1,n.add(r,a),n.visible=!1,i.add(n),{raiz:n,hoja:r,equis:a}}),R=[0,1,2].map(()=>({estado:`oculto`,t:0,abre:0,abreMeta:0,ruedaAng:0,escalaLet:0,opacLet:1})),z=W(0),he=!1,ge=.69,_e=null,ve=[],ye=0,B=0,Se=0,Ce=!1,Te=new _(`#ffffff`),V=new _(`#9ea5ab`),Ee=pe.map(e=>new _(e).lerp(Te,.58)),De=()=>he?2.74:3.52,H=()=>1.32+De()*ge/2,Oe=1.16,je=e=>(e-1)*(he?2.8:3.65),U=new d,Ne=new t,Pe=new oe,Le=new ce,Re=new t,ze=new t,Be=new t,Ve=new d().makeScale(0,0,0),He=e=>{W(e,z);let t=Fe(z.z);u.position.set(z.x,z.y,t),Ie(n,z.z);for(let e=0;e<3;e++)Ne.set(Me[e],-.62,.92),Pe.setFromEuler(Le.set(.18,(e-1)*.16,0,`YXZ`)),Re.set(1,1,1),U.compose(Ne,Pe,Re),ne.setMatrixAt(e,U);ne.instanceMatrix.needsUpdate=!0};return He(0),{grupo:i,listo:fe,poner:(e,t,n)=>{ve=t,ge=I.poner(e,t,n)},entrar:e=>{he=e,Ce=!0,_e=null;for(let e=0;e<3;e++){let t=R[e];t.estado=`entra`,t.t=-e*.08,t.escalaLet=.01,t.opacLet=0,t.abreMeta=0,t.abre=0}},marcar:e=>{_e=e},abrir:(e,t)=>{e<0||e>2||(R[e].abreMeta=E.clamp(t,0,1))},acierto:e=>{if(!(e<0||e>2)){_e=null;for(let t=0;t<3;t++)R[t].t=0,t===e?(R[t].estado=`acierto`,R[t].abreMeta=1):R[t].estado!==`oculto`&&(R[t].estado=`sale`)}},error:e=>{e<0||e>2||(ve.includes(e)||(ve=[...ve,e]),R[e].estado=`no`,R[e].t=0,R[e].abreMeta=0,_e=null)},salir:()=>{Ce=!1,_e=null;for(let e=0;e<3;e++)R[e].estado=`oculto`,R[e].opacLet=0,L[e].raiz.visible=!1},llenar:(e,t)=>{ye=E.clamp(e,0,1),t!==void 0&&(k.value.x=t-z.x,Se=1)},medidas:()=>{let e=De();return{ancho:e,alto:e*ge,x:[0,1,2].map(e=>z.x+je(e)),y:z.y+H(),z:Fe(z.z)+Oe}},estacion:e=>{He(e)},centro:(e,t)=>{let n=Math.max(0,Math.min(2,e));return t.set(z.x+Me[n],z.y+.15,Fe(z.z)+.92)},tope:()=>{let e=De()*ge;return z.y+H()+e*.5+.45},enPantalla:(e,t,n,r)=>{let i=De(),a=i*ge,o=Fe(z.z);for(let s=0;s<3;s++){let c=R[s];if(!Ce||c.estado===`oculto`||c.estado===`sale`){r(s,0,0,0,0);continue}let l=z.x+je(s),u=z.y+H(),d=i*.5;if(ze.set(l-d,u+a*.5,o+Oe).project(e),Be.set(l+d,z.y-.9,o+.96).project(e),ze.z>1||Be.z>1){r(s,0,0,0,0);continue}let f=(ze.x+1)*.5*t,p=(Be.x+1)*.5*t,m=(1-ze.y)*.5*n,h=(1-Be.y)*.5*n;r(s,Math.min(f,p),Math.min(m,h),Math.abs(p-f),Math.abs(h-m))}},congelar:()=>{let e=new re;u.updateMatrixWorld(!0);let t=u.matrixWorld,n=[...N(ne,t),...N(S,t),...N(w,t),...N(T,t)];x&&n.push({geo:x.geometry,m:x.matrixWorld.clone()});let r=new f(P(n),l);if(r.receiveShadow=!0,e.add(r),A.visible){let t=new f(O,se);t.position.setFromMatrixPosition(A.matrixWorld),t.renderOrder=4,e.add(t)}for(let t of M){if(!t.malla.visible)continue;let n=new f(b,j({value:t.uFlujo.value}));n.applyMatrix4(t.malla.matrixWorld),n.renderOrder=6,e.add(n)}return{grupo:e,disponer:()=>{e.removeFromParent(),r.geometry.dispose()}}},ocultar:()=>{Ce=!1,ye=0,B=0,Se=0,k.value.y=0;for(let e=0;e<3;e++)R[e].estado=`oculto`,R[e].abre=0,R[e].abreMeta=0,M[e].malla.visible=!1,L[e].raiz.visible=!1},actualizar:(e,t,i)=>{let a=Math.max(0,e);s.value=i,Ie(n,z.z,i),B+=(ye-B)*(a>0?1-Math.exp(-5.5*a):1),k.value.y+=(Se-k.value.y)*(1-Math.exp(-4*a)),A.visible=B>.01,A.visible&&A.position.set(0,-.74+B*1.02,0);let o=De(),c=o*ge,l=Fe(z.z),u=r?.45:1;for(let e=0;e<3;e++){let n=R[e],r=Me[e],i=ve.includes(e);n.t+=a;let s=0,d=0;if(n.estado===`entra`){let e=Math.min(1,Math.max(0,n.t/.42));n.escalaLet=1-(1-e)**3+Math.sin(e*Math.PI)*.08,n.opacLet=Math.min(1,e*1.6),e>=1&&(n.estado=`quieto`)}else if(n.estado===`no`){let e=Math.max(0,1-n.t/.85);s=Math.sin(n.t*36)*.08*e*u,d=Math.sin(n.t*10)*.55*e,n.abreMeta=0,n.escalaLet+=((i?.92:1)-n.escalaLet)*(1-Math.exp(-10*a)),n.t>.9&&(n.estado=`quieto`)}else if(n.estado===`acierto`){n.abreMeta=1;let e=Math.min(1,n.t/.55);n.escalaLet=1+Math.sin(e*Math.PI)*.14,n.opacLet=Math.max(0,1-Math.max(0,(n.t-.55)/.5))}else n.estado===`sale`?(n.escalaLet+=(.72-n.escalaLet)*(1-Math.exp(-8*a)),n.opacLet=Math.max(0,1-n.t/.45),n.opacLet<=.01&&(n.estado=`oculto`)):n.estado===`quieto`&&(n.escalaLet+=((i?.9:_e===e?1.08:1)-n.escalaLet)*(a>0?1-Math.exp(-10*a):1),n.opacLet=1);n.abre+=(n.abreMeta-n.abre)*(a>0?1-Math.exp(-6.5*a):1);let f=-n.abre*Math.PI*2.6+d;n.ruedaAng+=(f-n.ruedaAng)*(a>0?1-Math.exp(-10*a):1),S&&(Ne.set(r,-.94,.92),Pe.identity(),Re.set(1,1,1),U.compose(Ne,Pe,Re),S.setMatrixAt(e,U),S.setColorAt(e,i?V:Ee[e])),w&&(Ne.set(r+s,-.92+n.abre*.94,.95),Pe.identity(),Re.set(1,1,1),U.compose(Ne,Pe,Re),w.setMatrixAt(e,U)),T&&(Ne.set(r,.58,1.12),Pe.setFromEuler(Le.set(0,0,n.ruedaAng)),Re.set(1,1,1),U.compose(Ne,Pe,Re),T.setMatrixAt(e,U));let p=M[e];p.uFlujo.value=n.abre,p.malla.visible=n.abre>.03;let m=je(e),h=Ce&&n.estado!==`oculto`&&n.opacLet>.02;te&&(h?(Ne.set(m,-.25,.36),Pe.identity(),Re.set(o/2.25*n.escalaLet,(H()+c/2+.52)/2*n.escalaLet,1),U.compose(Ne,Pe,Re),te.setMatrixAt(e,U)):te.setMatrixAt(e,Ve));let g=L[e];if(g.raiz.visible=h,h){let r=z.y+H()+(_e===e?.14:0);g.raiz.position.set(z.x+m,r,l+Oe),g.raiz.quaternion.copy(t.quaternion),n.estado===`no`?g.raiz.rotateZ(s*1.4):i&&g.raiz.rotateZ(-.05),g.raiz.scale.setScalar(n.escalaLet),g.hoja.scale.set(o,c,1),g.equis.scale.setScalar(o*.28),g.equis.position.set(o*.42,c*.38,.04),I.materiales[e].opacity=n.opacLet,g.equis.visible=i&&n.opacLet>.4}}S&&(S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0)),w&&(w.instanceMatrix.needsUpdate=!0),T&&(T.instanceMatrix.needsUpdate=!0),te&&(te.instanceMatrix.needsUpdate=!0)},disponer:()=>{F=!1,ne.dispose(),S?.dispose(),w?.dispose(),T?.dispose(),te?.dispose(),I.disponer();for(let e of a)e.dispose()}}}function $(e,t){let n=new _(t),r=new Float32Array(e.attributes.position.count*3);for(let t=0;t<e.attributes.position.count;t++)n.toArray(r,t*3);return e.setAttribute(`color`,new a(r,3)),e}function jt(t){return{surcos:t($(new i(4,.22,3).translate(0,.11,0),`#826142`)),mataFresa:t($(new e(.32,0).translate(0,.28,0),`#489e3c`)),mataPapa:t($(new e(.42,0).translate(0,.38,0),`#58a842`)),mataCebolla:t($(new s(.24,.85,6).translate(0,.42,0),`#56b248`)),bebedero:t($(new i(2.2,.65,.9).translate(0,.32,0),`#7a5233`)),fuente:t($(new o(.45,1.35,3,10).translate(0,1.5,0),`#a8a092`)),molino:t($(new i(2.6,2.5,2.4).translate(0,1.25,0),`#b69c7e`)),rueda:t($(new m(1.4,.16,8,16).rotateY(Math.PI*.5),`#6e492a`)),colibri:t($(new s(.09,.38,6).rotateX(Math.PI*.5),`#25a882`)),ala:t($(new p(.26,.12).translate(.13,0,0),`#4bdcb0`)),trucha:t($(new s(.12,.68,6).rotateX(-Math.PI*.5),`#72a8b8`)),rana:t($(new M(.16,8,6).translate(0,.14,0),`#4eb842`)),piedra:t($(new e(.46,0).scale(1.2,.6,1).translate(0,.2,0),`#7c807c`)),flor:t($(new M(.26,7,5).translate(0,.45,0),`#f26b8a`))}}function Mt(){let e=[],t=[],n=[],r=[];for(let i=0;i<10;i++){let a=i/10*Math.PI*2,o=Math.cos(a),s=Math.sin(a),c=e.length/3;for(let r=0;r<=9;r++){let i=r/9,a=.06+i*1.2,c=1.35*i-3.45*i*i,l=.035+i*.075;for(let r of[-1,1])e.push(o*a-s*l*r,c,s*a+o*l*r),t.push(o*.6,.8,s*.6),n.push((r+1)/2,1-i)}for(let e=0;e<9;e++){let t=c+e*2;r.push(t,t+2,t+1,t+1,t+2,t+3)}}let i=new l;return i.setAttribute(`position`,new T(e,3)),i.setAttribute(`normal`,new T(t,3)),i.setAttribute(`uv`,new T(n,2)),i.setIndex(r),i}function Nt(e){let t=E.clamp(e,0,1);if(t<=0)return 0;let n=t-1;return Math.max(0,1+2.70158*n*n*n+1.70158*n*n)}function Pt(e){let{camino:t,calidad:n}=e,r=e.calmado??!1,i=new re,a=[],s=e=>(a.push(e),e),l=s(be(t,{roughness:.72,metalness:.03})),u=s(be(t,{roughness:.68,metalness:.02,side:2})),m=s(be(t,{roughness:.35,metalness:.2,side:2})),h=t=>s(new ie({uniforms:{...e.agua.uniforms},vertexShader:`
          varying vec2 vUv;
          varying vec3 vMundo;
          varying vec3 vN;
          void main() {
            vUv = uv;
            vN = normalize(mat3(modelMatrix) * normal);
            vec4 w = modelMatrix * vec4(position, 1.0);
            vMundo = w.xyz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }
        `,fragmentShader:`
          varying vec2 vUv;
          varying vec3 vMundo;
          varying vec3 vN;
          ${ke}
          void main() {
            ${t?`float lado = abs(vUv.x - 0.5) * 2.0;
            vec4 c = aguaViva(vec2(vUv.x * 1.6, (1.0 - vUv.y) * 2.2), normalize(cross(vec3(0.0, 1.0, 0.0), vN) + 1e-4), vec3(0.0, -1.0, 0.0), vN, 2.9, 0.75, 0.35, 0.18, vMundo);
            gl_FragColor = vec4(c.rgb, 0.92);`:`float r = length(vUv - 0.5) * 2.0;
            float anillo = smoothstep(0.4, 1.0, sin(r * 11.0 - uTiempo * 4.4)) * (1.0 - r) * 0.34;
            vec4 c = aguaViva(vMundo.xz * 0.85, vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vec3(0.0, 1.3, 0.0), 0.28, 0.0, smoothstep(0.62, 1.0, r) * 0.7, anillo, vMundo);
            gl_FragColor = vec4(c.rgb, 0.95);`}
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,transparent:!0,depthWrite:!1,side:2})),_=h(!1),v=h(!0),y=s(new p(1.75,.56).rotateX(-Math.PI*.5)),ee=s(new g(1,20).rotateX(-Math.PI*.5)),b=s(new o(.1,.24,1.6,8,1,!0)),x=s(Mt()),S=jt(s),w=new Map,T=!0,te=!1,D=[],ne=new Map,O=new Map,k=[],oe=(e,t)=>w.get(e)??t,se=(e,r,i=!0)=>{let a=new f(e,r);return a.frustumCulled=!1,a.receiveShadow=!0,a.castShadow=i&&n!==`baja`,a.castShadow&&(a.customDepthMaterial=t.sombra),a},ce=[],A=(e,r,i,a)=>{let o=new ae(e,r,i);return o.instanceMatrix.setUsage(C),o.frustumCulled=!1,o.receiveShadow=!0,o.castShadow=a&&n!==`baja`,o.castShadow&&(o.customDepthMaterial=t.sombra),ce.push(o),o},j=new c,M=new c,le=new d,ue=(e,t,n,r)=>{if(Math.abs(t-e.puesto)<1e-4&&(r===0||t<.02))return;e.puesto=t;let i=e.sitios.length;if(e.malla.visible=t>.004,e.malla.visible){for(let a=0;a<i;a++){let o=e.sitios[a],s=Math.max(.001,Nt((t-a/i*e.reparto)/e.dura));j.position.set(o.x,o.y,o.z),j.rotation.set(0,o.giro,r?Math.sin(n*2.4+a*.9)*.05*r:0),j.scale.setScalar(s),j.updateMatrix(),e.malla.setMatrixAt(a,j.matrix)}e.malla.instanceMatrix.needsUpdate=!0}},N=(e,a)=>{let o=O.get(e),s=ne.get(e)??(o?o.u:0);o&&(o.raiz.removeFromParent(),o.vaca&&o.vaca.grupo.removeFromParent(),O.delete(e));let c=W(e),d=e%2==0?1:-1,p=new re,h=e===8;p.position.set(c.x+(h?0:d*6.85),c.y,c.z-.55),p.rotation.y=h?0:-d*.32,i.add(p);let g={estacion:e,tipo:a,u:s,uSuave:s,raiz:p,lado:d,matas:null,rana:null,aguaDisco:null,vaca:null,vacaPosX:0,colibries:null,rueda:null,chorroMolino:null,truchas:null,platosAgua:[],chorroFuente:null};if(a===`fresas`||a===`papas`||a===`cebolla`){let e=se(oe(`surcos`,S.surcos),l,!1);p.add(e);let t=a===`fresas`?oe(`mata_fresa`,S.mataFresa):a===`papas`?oe(`mata_papa`,S.mataPapa):oe(`mata_cebolla`,S.mataCebolla),r=n===`baja`?3:4,i=[];for(let e=0;e<5;e++)for(let t=0;t<r;t++)i.push({x:-1.4+t*2.8/(r-1)+(e%2==0?.12:-.12),y:.16,z:-1.1+e*.55,giro:(e*1.3+t*2.1)%(Math.PI*2)});g.matas={malla:A(t,u,i.length,n===`alta`),sitios:i,reparto:.68,dura:.32,puesto:-1},p.add(g.matas.malla);let o=se(oe(`rana`,S.rana),u,!1);o.position.set(-d*1.75,.04,1.25),o.scale.setScalar(.001),p.add(o),g.rana=o}else if(a===`bebedero`){let e=se(oe(`bebedero`,S.bebedero),l,!0);p.add(e);let i=new f(y,_);i.position.set(0,.18,0),i.visible=!1,i.renderOrder=4,p.add(i),g.aguaDisco=i;let a=Te(`vaca`,{camino:t,calidad:n,calmado:r});k.push(a),a.grupo.position.set(d*2.9,0,.45),a.grupo.rotation.y=d>0?Math.PI*.55:-Math.PI*.55,p.add(a.grupo),g.vaca=a,g.vacaPosX=d*2.9}else if(a===`flores`){let e=se(oe(`surcos`,S.surcos),l,!1);e.scale.set(.88,.75,.92),p.add(e);let t=oe(`mata_mora`,S.flor),n=[];for(let e=0;e<14;e++){let t=e*2.4,r=.35+Math.sqrt(e/14)*1.35;n.push({x:Math.cos(t)*r,y:.12,z:Math.sin(t)*r*.78,giro:t})}g.matas={malla:A(t,u,n.length,!1),sitios:n,reparto:.55,dura:.35,puesto:-1},p.add(g.matas.malla),g.colibries={cuerpos:A(oe(`colibri`,S.colibri),m,3,!1),alas:A(oe(`colibri_ala`,S.ala),m,6,!1)},g.colibries.cuerpos.visible=g.colibries.alas.visible=!1,p.add(g.colibries.cuerpos,g.colibries.alas)}else if(a===`molino`){let e=se(oe(`molino_agua`,S.molino),l,!0);p.add(e);let t=se(oe(`molino_rueda`,S.rueda),l,!0);t.position.set(-d*1.48,1.38,.15),p.add(t),g.rueda=t;let n=new f(b,v);n.position.set(-d*1.48,2.35,-.35),n.scale.set(.85,.95,.85),n.visible=!1,n.renderOrder=5,p.add(n),g.chorroMolino=n}else if(a===`truchas`){let e=oe(`piedra_laguna`,S.piedra),t=A(e,l,9,!1);for(let e=0;e<9;e++){let n=e/9*Math.PI*2;j.position.set(Math.cos(n)*2.05,-.12,Math.sin(n)*1.75),j.rotation.set(0,n+.5,0),j.scale.setScalar(.5+e%3*.12),j.updateMatrix(),t.setMatrixAt(e,j.matrix)}p.add(t);let n=new f(ee,_);n.scale.set(1.85,1,1.55),n.position.set(0,.04,0),n.visible=!1,n.renderOrder=4,p.add(n),g.aguaDisco=n,g.truchas=A(oe(`trucha`,S.trucha),m,3,!1),g.truchas.visible=!1,p.add(g.truchas);let r=se(oe(`rana`,S.rana),u,!1);r.position.set(-1.55,.34,1.1),r.scale.setScalar(.001),p.add(r),g.rana=r}else{let e=se(oe(`fuente`,S.fuente),l,!0);p.add(e);let t=[{y:2.52,r:.48},{y:1.62,r:.86},{y:.68,r:1.32}];for(let e=0;e<t.length;e++){let n=new f(ee,_);n.position.set(0,t[e].y,0),n.scale.set(t[e].r,1,t[e].r),n.visible=!1,n.renderOrder=4,p.add(n),g.platosAgua.push(n)}let n=new f(x,v);n.position.set(0,2.95,0),n.visible=!1,n.renderOrder=5,p.add(n),g.chorroFuente=n}O.set(e,g)};return{grupo:i,listo:xe(Ae).catch(()=>new Map).then(e=>{if(T){w=e,te=!0;for(let e=0;e<D.length;e++)N(D[e].estacion,D[e].tipo);D.length=0}}),poner:(e,t)=>{if(!(e<0||e>=9)){if(te)N(e,t);else{let n=D.findIndex(t=>t.estacion===e);n>=0?D[n].tipo=t:D.push({estacion:e,tipo:t})}}},crecer:(e,t)=>{let n=E.clamp(t,0,1);ne.set(e,n);let r=O.get(e);r&&(r.u=n)},actualizar:(e,t,n)=>{let i=Math.max(0,e),a=r?.5:1;O.forEach(e=>{let o=Math.abs(e.estacion-n)<1.6;e.uSuave+=(e.u-e.uSuave)*(i>0?1-Math.exp(-5*i):1);let s=e.uSuave;if(e.tipo===`fresas`||e.tipo===`papas`||e.tipo===`cebolla`){if(e.matas&&ue(e.matas,s,t,o?a:0),e.rana){let n=Nt((s-.58)/.3),r=n>.5?Math.max(0,Math.sin(t*3.1+e.estacion))**4*.42*a:0;e.rana.scale.setScalar(Math.max(.001,n)),e.rana.position.y=.04+r}}else if(e.tipo===`bebedero`){if(e.aguaDisco&&(e.aguaDisco.visible=s>.03,e.aguaDisco.position.y=.2+s*.34),e.vaca){let t=e.lado*E.lerp(2.9,1.38,B(.12,.65,s))-e.vacaPosX,n=i>0?Math.sign(t)*Math.min(Math.abs(t),1.45*i):t;e.vacaPosX+=n,e.vaca.grupo.position.x=e.vacaPosX;let r=i>0?Math.abs(n)/i:0,a=B(.62,.88,s)*+(r<.2);o&&e.vaca.actualizar(i,{vel:r,pasta:a})}}else if(e.tipo===`flores`){e.matas&&ue(e.matas,s,t,o?a:0);let n=s>.28&&o,i=e.colibries;if(i&&(i.cuerpos.visible=i.alas.visible=n,n)){let e=B(.28,.58,s)*1.5;for(let n=0;n<3;n++){let o=n*2.15,s=.75+n*.38,c=t*.45+o,l=(Math.floor(c)+B(.6,1,c%1))*1.57+o,u=Math.cos(l)*s+Math.sin(t*1.4+o)*.14,d=Math.sin(l)*s*.8+Math.cos(t*1.2+o)*.14,f=1.25+n*.28+Math.sin(t*4.2+o)*.09*a;j.position.set(u,f,d),j.rotation.set(0,Math.atan2(-u,-d),0),j.scale.setScalar(e),j.updateMatrix(),i.cuerpos.setMatrixAt(n,j.matrix);let p=Math.sin(t*(r?18:42)+o)*.95;for(let e of[1,-1])M.position.set(.04*e,.04,0),M.rotation.set(0,0,p*e),M.scale.set(e,1,1),M.updateMatrix(),i.alas.setMatrixAt(n*2+(e>0?0:1),le.multiplyMatrices(j.matrix,M.matrix))}i.cuerpos.instanceMatrix.needsUpdate=!0,i.alas.instanceMatrix.needsUpdate=!0}}else if(e.tipo===`molino`){if(e.chorroMolino&&(e.chorroMolino.visible=s>.08,e.chorroMolino.scale.set(.85*B(.08,.35,s),.95,.85*B(.08,.35,s))),e.rueda){let t=B(.12,.85,s)*(r?1.15:2.1);e.rueda.rotation.x+=t*i}}else if(e.tipo===`truchas`){if(e.aguaDisco){e.aguaDisco.visible=s>.04;let t=B(.04,.55,s);e.aguaDisco.scale.set(1.85*t,1,1.55*t),e.aguaDisco.position.y=.04+t*.14}if(e.truchas&&(e.truchas.visible=s>.38&&o,e.truchas.visible)){for(let n=0;n<3;n++){let r=(t*.55+n*.33)%1,i=t*.9+n*2.1,o=.65+n*.25,s=-.12,c=0;if(r<.42){let e=r/.42;s=.08+Math.sin(e*Math.PI)*1.25*a,c=(.5-e)*1.45}j.position.set(Math.cos(i)*o,s,Math.sin(i)*o*.85),j.rotation.set(c,-i,0,`YXZ`),j.scale.setScalar(1.25),j.updateMatrix(),j.rotation.order=`XYZ`,e.truchas.setMatrixAt(n,j.matrix)}e.truchas.instanceMatrix.needsUpdate=!0}if(e.rana){let n=Nt((s-.45)/.3),r=n>.5?Math.max(0,Math.sin(t*2.8+1.2))**5*.36*a:0;e.rana.scale.setScalar(Math.max(.001,n)),e.rana.position.y=.34+r}}else{let t=[[.05,.38],[.32,.68],[.6,.98]],n=[.48,.86,1.32];for(let r=0;r<e.platosAgua.length;r++){let i=B(t[r][0],t[r][1],s),a=e.platosAgua[r];a.visible=i>.02,a.scale.set(n[r]*i,1,n[r]*i)}if(e.chorroFuente){let t=B(.05,.45,s);e.chorroFuente.visible=t>.02,e.chorroFuente.scale.set(.3+.7*t,t,.3+.7*t)}}})},disponer:()=>{T=!1;for(let e=0;e<k.length;e++)k[e].disponer();k.length=0,O.clear(),i.clear(),ce.forEach(e=>e.dispose());for(let e of a)e.dispose()}}}var Ft={recta:[0,2],curva:[2,1],te:[1,2,3],cruz:[0,1,2,3],roca:[]},It=[0,1,0,-1],Lt=[-1,0,1,0];function Rt(e){return(e+2)%4}function zt(e,t){return(e+t)%4}function Bt(e,t){let n=Ft[e],r=(t%4+4)%4,i=[];for(let e=0;e<n.length;e++)i.push(zt(n[e],r));return i}function Vt(e,t){let n=Bt(e,t),r=0;for(let e=0;e<n.length;e++)r|=1<<n[e];return r}function Ht(e){return e===`recta`?1:e===`curva`||e===`te`?3:0}function Ut(e){let t=[`recta`,`curva`,`te`,`cruz`];for(let n=0;n<t.length;n++){let r=t[n];for(let t=0;t<4;t++){let n=t;if(Vt(r,n)===e)return{pieza:r,giro:n}}}return{pieza:`roca`,giro:0}}function Wt(e,t,n){if(n<=t)return t;let r=Math.min(.9999999,Math.max(0,e()));return t+Math.floor(r*(n-t+1))}function Gt(e,t){for(let n=e.length-1;n>0;n--){let r=Wt(t,0,n),i=e[n];e[n]=e[r],e[r]=i}return e}function Kt(e,t,n,r){return r<t?0:n>e?1:r>t?2:3}function qt(e,t){let n=Math.max(0,Math.min(5,Math.floor(e))),r=Math.max(0,Math.min(7,Math.floor(t)));return n===0?{columnas:2,filas:r<4?2:3,minGiros:r===0||r<4?1:2,maxGiros:r===0?1:3,dosSalidas:!1,permitirRoca:!1,permitirTe:!1,permitirCruz:!1,soloUnaLosa:r===0}:n===1||n===2?{columnas:3,filas:3,minGiros:r===0?2:3,maxGiros:r===0?3:6,dosSalidas:!1,permitirRoca:!0,permitirTe:!1,permitirCruz:!1,soloUnaLosa:!1}:n===3?{columnas:4,filas:r<4?3:4,minGiros:r===0?3:5,maxGiros:r===0?5:10,dosSalidas:!1,permitirRoca:!0,permitirTe:!1,permitirCruz:!0,soloUnaLosa:!1}:{columnas:4,filas:r<4?4:5,minGiros:r===0?4:5,maxGiros:r===0?6:10,dosSalidas:n===5&&r%2==1,permitirRoca:!0,permitirTe:!0,permitirCruz:!0,soloUnaLosa:!1}}function Jt(e){let t=0;for(let n=0;n<e.length;n++){if(e[n]===0)continue;let{pieza:r}=Ut(e[n]);t+=Ht(r)}return t}function Yt(e){let t=0;for(let n=0;n<e.length;n++)e[n]!==0&&t++;return t}function Xt(e,t,n,r,i,a){let o=e*t,s=(t,n)=>n*e+t,c=t=>{let n=Array(o).fill(0);for(let r=0;r<t.length;r++){let i=t[r],a=i%e,o=(i-a)/e,s=r===0?0:Kt(a,o,t[r-1]%e,Math.floor(t[r-1]/e)),c=r===t.length-1?2:Kt(a,o,t[r+1]%e,Math.floor(t[r+1]/e));n[i]=1<<s|1<<c}return n};for(let l=0;l<60;l++){let l=Wt(a,0,e-1),u=s(l,0),d=new Uint8Array(o);d[u]=1;let f=[u],p=0,m=null,h=l=>{if(p++,p>220)return!1;let u=l%e,g=(l-u)/e;if(g===t-1){let e=Jt(c(f)),s=o-f.length;if(e>=n&&s>=r&&f.length<=i&&(f.length>=t+1||a()<.45||n<=2))return m=f.slice(),!0}if(f.length>=i)return!1;let _=Gt([0,1,2,3],a);_.sort((e,t)=>(e===0)-+(t===0));for(let n=0;n<_.length;n++){let r=_[n],i=u+It[r],a=g+Lt[r];if(i<0||i>=e||a<0||a>=t)continue;let o=s(i,a);if(!d[o]&&!(a===0&&g>0&&e===2)){if(d[o]=1,f.push(o),h(o))return!0;f.pop(),d[o]=0}}return!1};if(h(u)&&m!==null){let t=m;return{entrada:l,salidas:[t[t.length-1]%e],mascaras:c(t)}}}let l=[];if(e===2&&t===2)n<=1?l.push(s(0,0),s(0,1)):l.push(s(0,0),s(1,0),s(1,1));else if(e===2&&t===3)l.push(s(0,0),s(1,0),s(1,1),s(0,1),s(0,2));else if(e===3&&t===3)l.push(s(0,0),s(1,0),s(1,1),s(2,1),s(2,2));else{l.push(s(0,0),s(1,0),s(1,1),s(2,1),s(3,1),s(3,2));for(let e=3;e<t;e++)l.push(s(3,e))}let u=l[l.length-1];return{entrada:l[0]%e,salidas:[u%e],mascaras:c(l)}}function Zt(e,t,n,r,i,a,o){let s=e*t,c=(t,n)=>n*e+t,l=new Uint8Array(s);l[n]=1;let u=[n],d=0,f=r%e,p=(r-f)/e,m=n=>{if(d++,d>160)return!1;if(n===r)return!0;if(u.length>=a)return!1;let s=n%e,h=(n-s)/e,g=[];for(let n=0;n<4;n++){let r=s+It[n],a=h+Lt[n];if(r<0||r>=e||a<0||a>=t)continue;let u=c(r,a);if(i[u]||l[u])continue;let d=Math.abs(r-f)+Math.abs(a-p);g.push({sig:u,dist:d,ruido:o()})}g.sort((e,t)=>e.dist-t.dist+(e.ruido-t.ruido)*2.2);for(let e=0;e<g.length;e++){let t=g[e].sig;if(l[t]=1,u.push(t),m(t))return!0;u.pop(),l[t]=0}return!1};return m(n)?u:null}function Qt(e,t,n,r){let i=e*t,a=(t,n)=>n*e+t,o=(t,n,r)=>{let a=Array(i).fill(0),o=t[t.length-1],s=o%e,c=(o-s)/e;for(let n=0;n<t.length;n++){let r=t[n],i=r%e,o=(r-i)/e,s=n===0?0:Kt(i,o,t[n-1]%e,Math.floor(t[n-1]/e));if(a[r]|=1<<s,n<t.length-1){let s=t[n+1],c=Kt(i,o,s%e,Math.floor(s/e));a[r]|=1<<c}}let l=n[0],u=r[0];a[o]|=1<<Kt(s,c,l%e,Math.floor(l/e)),a[o]|=1<<Kt(s,c,u%e,Math.floor(u/e));let d=t=>{for(let n=0;n<t.length;n++){let r=t[n],i=r%e,s=(r-i)/e,c=n===0?o:t[n-1],l=Kt(i,s,c%e,Math.floor(c/e)),u=n===t.length-1?2:Kt(i,s,t[n+1]%e,Math.floor(t[n+1]/e));a[r]=1<<l|1<<u}};d(n),d(r);let f=n[n.length-1]%e,p=r[r.length-1]%e,m=f<p?[f,p]:[p,f];return{entrada:t[0]%e,salidas:m,mascaras:a}};for(let s=0;s<90;s++){let s=Wt(r,0,e-1),c=Wt(r,0,e-1),l=Wt(r,1,t-2),u=a(c,l),d=a(s,0),f=new Uint8Array(i);for(let n=0;n<e;n++)f[a(n,t-1)]=1;let p=Zt(e,t,d,u,f,5,r);if(!p)continue;let m=Gt([0,1,2,3].slice(0,e),r),h=Math.min(m[0],m[1]),g=Math.max(m[0],m[1]),_=a(h,t-1),v=a(g,t-1),y=new Uint8Array(i);for(let e=0;e<p.length;e++)y[p[e]]=1;let ee=[];for(let n=0;n<4;n++){let r=c+It[n],i=l+Lt[n];if(r<0||r>=e||i<0||i>=t)continue;let o=a(r,i);y[o]||ee.push(o)}if(ee.length<2)continue;Gt(ee,r);let b=ee[0],x=ee[1];if(b%e>x%e){let e=b;b=x,x=e}let S=y.slice();x!==_&&(S[x]=1),S[v]=1;let C=Zt(e,t,b,_,S,6,r);if(!C)continue;let w=y.slice();for(let e=0;e<C.length;e++)w[C[e]]=1;if(w[x]||w[v])continue;let T=Zt(e,t,x,v,w,6,r);if(!T)continue;let te=o(p,C,T),E=Yt(te.mascaras);if(Jt(te.mascaras)>=n&&i-E>=2)return te}let s=[a(1,0),a(1,1)],c=[];for(let e=1;e<t;e++)c.push(a(0,e));let l=[a(2,1)];for(let e=1;e<t;e++)l.push(a(3,e));return o(s,c,l)}function $t(e,t,n,r){let i=[];for(let n=0;n<e.length;n++)t[n]===-1&&i.push(n);if(i.length===0)return;Gt(i,r);let a=!1;for(let n=0;n<e.length;n++)if(t[n]!==-1&&e[n].pieza===`te`){a=!0;break}let o=0;if(n.permitirTe&&!a&&o<i.length){let t=i[o++];e[t].pieza=`te`,e[t].giro=Wt(r,0,3),e[t].fija=!1}if(n.permitirRoca&&o<i.length){let t=Math.min(i.length-o,n.columnas<=3?2:3),a=Wt(r,1,Math.max(1,t));for(let t=0;t<a&&o<i.length;t++){let t=i[o++];e[t].pieza=`roca`,e[t].giro=0,e[t].fija=!0}}let s=[`recta`,`curva`,`curva`];for(n.permitirTe&&s.push(`te`),n.permitirCruz&&s.push(`cruz`);o<i.length;){let t=i[o++],n=s[Wt(r,0,s.length-1)];e[t].pieza=n,e[t].giro=Wt(r,0,3),e[t].fija=!1}}function en(e,t,n){let{losas:r,solucion:i,entrada:a}=e,o=[],s=0;for(let e=0;e<r.length;e++){if(i[e]===-1)continue;r[e].fija=!1,r[e].giro=i[e];let t=Ht(r[e].pieza);t>0&&(o.push(e),s+=t)}let c=Math.min(t.minGiros,s),l=Math.min(t.maxGiros,s),u=e=>{for(let t=0;t<o.length;t++){let n=o[t],a=i[n],s=e.get(n)??0;r[n].giro=(a-s+4)%4,r[n].fija=!1}};for(let a=0;a<24;a++){let a=Wt(n,c,l),s=new Map,d=a,f=Gt(o.slice(),n);for(let e=0;e<f.length&&d>0;e++){let t=f[e];s.set(t,1),d--}let p=0;for(;d>0&&p<64;){p++;let e=f[Wt(n,0,f.length-1)],t=s.get(e)??0;t<Ht(r[e].pieza)&&(s.set(e,t+1),d--)}if(u(s),!nn(e).completo){if(t.soloUnaLosa)for(let e=0;e<o.length;e++){let t=o[e];(s.get(t)??0)===0&&(r[t].fija=!0)}return}for(let e=0;e<r.length;e++)i[e]===-1&&!r[e].fija&&(r[e].giro=(r[e].giro+1)%4)}let d=Math.max(1,c),f=new Map,p=d;if(i[a]!==-1){let e=r[a].pieza,t=i[a],n=Math.min(p,Ht(e)),o=0;for(let r=1;r<=n;r++)if(!(Vt(e,(t-r+4)%4)&1)){o=r;break}o===0&&n>0&&(o=1),o>0&&(f.set(a,o),p-=o)}for(let e=0;e<o.length&&p>0;e++){let t=o[e],n=f.get(t)??0,i=Ht(r[t].pieza),a=Math.min(p,i-n);a>0&&(f.set(t,n+a),p-=a)}u(f)}function tn(e,t,n){let r=qt(e,t),{columnas:i,filas:a}=r,o=i*a,s=r.permitirRoca||r.permitirTe?2:+!r.soloUnaLosa,c=r.soloUnaLosa?Math.min(3,o):Math.max(a+1,o-s),l=r.dosSalidas?Qt(i,a,r.maxGiros,n):Xt(i,a,r.maxGiros,s,c,n),u=Array(o),d=Array(o).fill(-1);for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*i+t,r=l.mascaras[n];if(r!==0){let{pieza:i,giro:a}=Ut(r);u[n]={col:t,fila:e,pieza:i,giro:a,fija:!1},d[n]=a}else u[n]={col:t,fila:e,pieza:`recta`,giro:0,fija:!1},d[n]=-1}$t(u,d,r,n);let f={columnas:i,filas:a,losas:u,entrada:l.entrada,salidas:l.salidas,solucion:d};return en(f,r,n),f}function nn(e){let{columnas:t,filas:n,losas:r,entrada:i,salidas:a}=e,o=[],s=a.map(()=>!1),c=[];if(i<0||i>=t||r.length===0)return{mojadas:o,llega:s,completo:!1,fugas:c};let l=i,u=r[l];if(!(Vt(u.pieza,u.giro)&1))return{mojadas:o,llega:s,completo:!1,fugas:c};let d=new Uint8Array(r.length);d[l]=1;let f=[{losa:l,entra:0,paso:1}],p=0;for(;p<f.length;){let e=f[p++],i=r[e.losa],l=Bt(i.pieza,i.giro),u=[];for(let o=0;o<l.length;o++){let p=l[o];if(p===e.entra)continue;if(u.push(p),i.fila===n-1&&p===2){let e=a.indexOf(i.col);if(e!==-1){s[e]=!0;continue}}let m=i.col+It[p],h=i.fila+Lt[p];if(m<0||m>=t||h<0||h>=n){c.push({losa:e.losa,lado:p});continue}let g=h*t+m,_=Rt(p);Vt(r[g].pieza,r[g].giro)&1<<_?d[g]||(d[g]=1,f.push({losa:g,entra:_,paso:e.paso+1})):c.push({losa:e.losa,lado:p})}o.push({losa:e.losa,entra:e.entra,sale:u,paso:e.paso})}return{mojadas:o,llega:s,completo:s.length>0&&s.every(Boolean)&&c.length===0,fugas:c}}function rn(e){if(nn(e).completo)return-1;let{columnas:t,filas:n,losas:r,entrada:i,solucion:a}=e,o=i;if(o>=0&&o<r.length&&a[o]!==-1){let e=new Uint8Array(r.length);e[o]=1;let i=[o],s=0;for(;s<i.length;){let o=i[s++],c=r[o],l=a[o];if(!c.fija&&Vt(c.pieza,c.giro)!==Vt(c.pieza,l))return o;let u=Bt(c.pieza,l);for(let o=0;o<u.length;o++){let s=u[o],l=c.col+It[s],d=c.fila+Lt[s];if(l<0||l>=t||d<0||d>=n)continue;let f=d*t+l;e[f]||a[f]===-1||Vt(r[f].pieza,a[f])&1<<Rt(s)&&(e[f]=1,i.push(f))}}}for(let e=0;e<r.length;e++){let t=a[e];if(!(t===-1||r[e].fija)&&Vt(r[e].pieza,r[e].giro)!==Vt(r[e].pieza,t))return e}return-1}var an=20,on=28,sn=16,cn=180,ln=.22,un=.35,dn=4,fn=[0,1,0,-1],pn=[-1,0,1,0];function mn(){let e=new i(1.94,U,1.94);e.translate(0,U*.5,0);let t=new _(`#9c9487`),n=new Float32Array(e.attributes.position.count*3);for(let r=0;r<e.attributes.position.count;r++)t.toArray(n,r*3);return e.setAttribute(`color`,new a(n,3)),e}function hn(t){let n=t===`roca`?new e(.68,0):new o(.32,.32,1.96,8,1,!0,0,Math.PI);t===`roca`?(n.scale(1.15,.72,1.05),n.translate(0,.42,0)):(n.rotateZ(Math.PI),n.rotateX(Math.PI*.5),n.translate(0,.32,0));let r=new _(t===`roca`?`#7a7e77`:`#8da34f`),i=new Float32Array(n.attributes.position.count*3);for(let e=0;e<n.attributes.position.count;e++)r.toArray(i,e*3);return n.setAttribute(`color`,new a(i,3)),n}function gn(){let e=new i(2.3,1.1,.9);e.translate(0,.55,0);let t=new _(`#7f7a72`),n=new Float32Array(e.attributes.position.count*3);for(let r=0;r<e.attributes.position.count;r++)t.toArray(n,r*3);return e.setAttribute(`color`,new a(n,3)),e}function _n(){let e=[],t=[],n=[];for(let n=0;n<=10;n++){let r=n/10,i=r,a=-r*r,o=.24*(1-r*.18);e.push(-o,a,i,o,a,i),t.push(0,r,1,r)}for(let e=0;e<10;e++){let t=e*2;n.push(t,t+2,t+1,t+1,t+2,t+3)}let r=new l;return r.setAttribute(`position`,new T(e,3)),r.setAttribute(`uv`,new T(t,2)),r.setIndex(n),r}function vn(e){let{camino:n,paisaje:r}=e,o=e.calmado??!1,s=new re,c=[],u=e=>(c.push(e),e),m=e.agua.uniforms.uTiempo,h=u(de(`/texturas/aventura/roca.webp`,e.calidad===`alta`?8:2)),v=u(ue(be(n,{roughness:.78,metalness:.02}),h,.4,.8));v.color.setRGB(2.1,2,1.86);let y=u(be(n,{roughness:.56,metalness:.04,side:2})),b=u(new i(1.94,1,1.94));b.translate(0,-.5,0);{let e=b.attributes.position.count,t=new Float32Array(e*3),n=new _(`#8e8679`),r=new _(`#666057`),i=new _;for(let a=0;a<e;a++){let e=b.attributes.position.getY(a);i.copy(r).lerp(n,e+1).toArray(t,a*3)}b.setAttribute(`color`,new a(t,3))}let T=new ae(b,v,21);T.instanceMatrix.setUsage(C),T.frustumCulled=!1,T.receiveShadow=!0,T.castShadow=e.calidad!==`baja`,T.castShadow&&(T.customDepthMaterial=n.sombra),T.count=0,s.add(T);let te=u(mn()),ne=u(gn()),O={recta:u(hn(`recta`)),curva:u(hn(`curva`)),te:u(hn(`te`)),cruz:u(hn(`cruz`)),roca:u(hn(`roca`))},k=null,A={recta:null,curva:null,te:null,cruz:null,roca:null},j=null,M=(t,r,i,a)=>{let o=new ae(t,r,i);return o.instanceMatrix.setUsage(C),o.frustumCulled=!1,o.receiveShadow=!0,o.castShadow=a&&e.calidad!==`baja`,o.castShadow&&(o.customDepthMaterial=n.sombra),o.count=0,s.add(o),o},le=!0,F=xe(Ae).catch(()=>new Map).then(t=>{le&&(k=M(t.get(`losa`)??te,v,an,!0),A.recta=M(t.get(`guadua_recta`)??O.recta,y,an,!0),A.curva=M(t.get(`guadua_curva`)??O.curva,y,an,!0),A.te=M(t.get(`guadua_te`)??O.te,y,an,!0),A.cruz=M(t.get(`guadua_cruz`)??O.cruz,y,an,!0),A.roca=M(t.get(`roca_losa`)??O.roca,v,an,!0),j=new f(t.get(`bocatoma`)??ne,v),j.frustumCulled=!1,j.receiveShadow=!0,j.castShadow=e.calidad!==`baja`,j.castShadow&&(j.customDepthMaterial=n.sombra),j.visible=!1,s.add(j))}),fe=u(new p(2,2,1,1).rotateX(-Math.PI*.5)),I=u(new w);I.index=fe.index,I.setAttribute(`position`,fe.attributes.position),I.setAttribute(`uv`,fe.attributes.uv);let pe=new Float32Array(60),me=new Float32Array(an),L=new Float32Array(80),R=new Float32Array(an),z=new Float32Array(an),he=new x(pe,3),ge=new x(me,1),_e=new x(L,4),ve=new x(R,1),ye=new x(z,1);for(let e of[he,ge,_e,ve,ye])e.setUsage(C);I.setAttribute(`aCentro`,he),I.setAttribute(`aEntra`,ge),I.setAttribute(`aSale`,_e),I.setAttribute(`aPaso`,ve),I.setAttribute(`aNivel`,ye),I.instanceCount=0;let Se=u(new ie({uniforms:{...e.agua.uniforms},vertexShader:`
        attribute vec3 aCentro;
        attribute float aEntra;
        attribute vec4 aSale;
        attribute float aPaso;
        attribute float aNivel;
        varying vec2 vLocal;
        varying float vEntra;
        varying vec4 vSale;
        varying float vPaso;
        varying float vNivel;
        varying vec3 vMundo;
        void main() {
          vLocal = position.xz; // en [-1, 1] x [-1, 1]
          vEntra = aEntra;
          vSale = aSale;
          vPaso = aPaso;
          vNivel = aNivel;
          vec3 p = aCentro + position;
          vMundo = p;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vLocal;
        varying float vEntra;
        varying vec4 vSale;
        varying float vPaso;
        varying float vNivel;
        varying vec3 vMundo;
        ${ke}

        vec2 boca(int lado) {
          if (lado == 0) return vec2(0.0, -1.0);
          if (lado == 1) return vec2(1.0, 0.0);
          if (lado == 2) return vec2(0.0, 1.0);
          return vec2(-1.0, 0.0);
        }

        // Distancia a un segmento AB y parámetro t en [0, 1].
        vec2 segDist(vec2 p, vec2 a, vec2 b) {
          vec2 ab = b - a;
          float t = clamp(dot(p - a, ab) / max(0.0001, dot(ab, ab)), 0.0, 1.0);
          return vec2(length(p - (a + ab * t)), t);
        }

        void main() {
          if (vNivel <= 0.004 || vEntra < -0.5) discard;

          int eId = int(floor(vEntra + 0.5));
          vec2 pEnt = boca(eId);
          float radio = 0.255;

          // Cuenta cuántas salidas activas tiene esta losa para detectar curva pura.
          float sArr[4];
          sArr[0] = vSale.x; sArr[1] = vSale.y; sArr[2] = vSale.z; sArr[3] = vSale.w;
          int numSal = 0;
          int unicaSal = -1;
          for (int k = 0; k < 4; k++) {
            if (sArr[k] > 0.5) { numSal++; unicaSal = k; }
          }

          float dMin = 10.0;
          float prog = 0.0;
          vec2 dirFlujo = normalize(-pEnt);

          if (numSal == 1 && abs(dot(pEnt, boca(unicaSal))) < 0.1) {
            // Curva suave de cuarto de círculo entre pEnt y pSal.
            vec2 pSal = boca(unicaSal);
            vec2 centroArc = pEnt + pSal;
            vec2 v = vLocal - centroArc;
            float rArc = length(v);
            dMin = abs(rArc - 1.0);
            vec2 v0 = normalize(pEnt - centroArc);
            vec2 v1 = normalize(pSal - centroArc);
            vec2 vn = normalize(v + 0.0001);
            float a0 = acos(clamp(dot(vn, v0), -1.0, 1.0));
            prog = clamp(a0 / 1.5707963, 0.0, 1.0);
            // Tangente en el sentido de pEnt hacia pSal.
            vec2 tang = vec2(-vn.y, vn.x);
            if (dot(tang, v1 - v0) < 0.0) tang = -tang;
            dirFlujo = normalize(tang);
          } else if (numSal == 1 && dot(pEnt, boca(unicaSal)) < -0.5) {
            // Recta limpia de extremo a extremo.
            vec2 pSal = boca(unicaSal);
            vec2 st = segDist(vLocal, pEnt, pSal);
            dMin = st.x;
            prog = st.y;
            dirFlujo = normalize(pSal - pEnt);
          } else {
            // Te, cruz o boca sin salida: tramo de entrada hasta el centro + cada salida desde el centro.
            vec2 stIn = segDist(vLocal, pEnt, vec2(0.0));
            dMin = stIn.x;
            prog = stIn.y * 0.5;
            dirFlujo = normalize(-pEnt);
            for (int k = 0; k < 4; k++) {
              if (sArr[k] > 0.5) {
                vec2 pSal = boca(k);
                vec2 stOut = segDist(vLocal, vec2(0.0), pSal);
                if (stOut.x < dMin) {
                  dMin = stOut.x;
                  prog = 0.5 + stOut.y * 0.5;
                  dirFlujo = normalize(pSal);
                }
              }
            }
          }

          if (dMin > radio + 0.025) discard;

          // Frente animado de agua que avanza según vNivel.
          float corte = 1.0 - smoothstep(vNivel - 0.09, vNivel + 0.02, prog);
          if (corte < 0.02) discard;
          float frente = smoothstep(vNivel - 0.16, vNivel - 0.01, prog) * corte * step(vNivel, 0.995);

          // El agua corre por el eje del canal: a lo ancho se mide desde el centro, con su lado.
          vec2 alLado = vec2(-dirFlujo.y, dirFlujo.x);
          float lado = dMin * (dot(vLocal, alLado) < 0.0 ? -1.0 : 1.0);
          float orilla = smoothstep(0.3, 1.0, dMin / radio);
          vec4 c = aguaViva(
            vec2(lado * 1.7, (vPaso + prog) * 2.0),
            vec3(alLado.x, 0.0, alLado.y), vec3(dirFlujo.x, 0.0, dirFlujo.y), vec3(0.0, 1.0, 0.0),
            2.3, 0.16, orilla, frente * 0.75, vMundo
          );
          float bordeAlfa = 1.0 - smoothstep(radio - 0.03, radio + 0.02, dMin);
          float alfa = corte * bordeAlfa * c.a;
          if (alfa < 0.02) discard;
          gl_FragColor = vec4(c.rgb, alfa);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2})),Ce=new f(I,Se);Ce.frustumCulled=!1,Ce.renderOrder=4,s.add(Ce);let we=u(_n()),Te=u(new ie({uniforms:{...e.agua.uniforms},vertexShader:`
        varying vec2 vUv;
        varying vec3 vMundo;
        void main() {
          vUv = uv;
          vec4 w = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            w = instanceMatrix * w;
          #endif
          w = modelMatrix * w;
          vMundo = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying vec3 vMundo;
        ${ke}
        void main() {
          float lado = abs(vUv.x - 0.5) * 2.0;
          vec4 c = aguaViva(
            vec2((vUv.x - 0.5) * 0.9, vUv.y * 1.5),
            vec3(1.0, 0.0, 0.0), vec3(0.0, -0.6, 0.8), vec3(0.0, 0.8, 0.6),
            2.6, 0.55, smoothstep(0.4, 1.0, lado), smoothstep(0.7, 1.0, vUv.y) * 0.4, vMundo
          );
          float alfa = c.a * (1.0 - smoothstep(0.76, 1.0, lado));
          if (alfa < 0.02) discard;
          gl_FragColor = vec4(c.rgb, alfa);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2})),V=new ae(we,Te,on);V.instanceMatrix.setUsage(C),V.frustumCulled=!1,V.renderOrder=5,V.count=0,s.add(V);let Ee=u(new g(.68,16).rotateX(-Math.PI*.5)),De=u(new ie({uniforms:{uTiempo:m,uClara:{value:new _(r.agua.clara)},uProfunda:{value:new _(r.agua.profunda)},uEspuma:{value:new _(r.agua.espuma)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 w = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            w = instanceMatrix * w;
          #endif
          gl_Position = projectionMatrix * viewMatrix * modelMatrix * w;
        }
      `,fragmentShader:`
        uniform float uTiempo;
        uniform vec3 uClara, uProfunda, uEspuma;
        varying vec2 vUv;
        void main() {
          vec2 q = (vUv - 0.5) * 2.0;
          float r = length(q) + 0.08 * sin(atan(q.y, q.x) * 4.0);
          if (r > 1.0) discard;
          float onda = smoothstep(0.6, 0.96, sin(r * 14.0 - uTiempo * 6.0) * 0.5 + 0.5) * (1.0 - r);
          vec3 col = mix(uProfunda, uClara, 0.55) + uEspuma * onda * 0.45;
          float alfa = (1.0 - smoothstep(0.72, 1.0, r)) * 0.72;
          gl_FragColor = vec4(col, alfa);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1})),H=new ae(Ee,De,sn);H.instanceMatrix.setUsage(C),H.frustumCulled=!1,H.renderOrder=3,H.count=0,s.add(H);let Oe=u(new p(2.36,2.36).rotateX(-Math.PI*.5)),Me=u(new ie({uniforms:{uTiempo:m},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTiempo;
        varying vec2 vUv;
        void main() {
          vec2 q = abs(vUv - 0.5) * 2.0;
          float caja = max(q.x, q.y);
          float d = abs(caja - 0.86);
          float pulso = 0.76 + 0.24 * sin(uTiempo * 4.2);
          float brillo = smoothstep(0.11, 0.015, d) * pulso;
          if (brillo < 0.02) discard;
          vec3 col = mix(vec3(1.0, 0.94, 0.65), vec3(0.72, 0.98, 1.0), 0.32);
          gl_FragColor = vec4(col, brillo * 0.9);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,blending:2})),Le=new f(Oe,Me);Le.visible=!1,Le.renderOrder=6,s.add(Le);let Re=new Float32Array(540),ze=new Float32Array(540),Be=new Float32Array(cn),Ve=new Float32Array(cn),He=new Float32Array(cn),G=new Float32Array(cn),K=new Float32Array(cn),q=new Float32Array(cn),Ue=new Float32Array(cn),We=new Float32Array(cn),Ge=0,Ke=0,qe=u(new l),Je=new a(Re,3),Ye=new a(ze,3),Xe=new a(Be,1),Ze=new a(Ve,1);for(let e of[Je,Ye,Xe,Ze])e.setUsage(C);qe.setAttribute(`position`,Je),qe.setAttribute(`aColor`,Ye),qe.setAttribute(`aTam`,Xe),qe.setAttribute(`aOp`,Ze);let Qe=u(new ie({vertexShader:`
        attribute vec3 aColor;
        attribute float aTam;
        attribute float aOp;
        varying vec3 vColor;
        varying float vOp;
        void main() {
          vColor = aColor;
          vOp = aOp;
          if (aOp <= 0.01) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }
          vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aTam * 280.0 / max(1.0, -mv.z), 2.0, 46.0);
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOp;
        void main() {
          float a = smoothstep(0.5, 0.12, length(gl_PointCoord - 0.5)) * vOp;
          if (a < 0.015) discard;
          gl_FragColor = vec4(vColor, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1})),$e=new S(qe,Qe);$e.frustumCulled=!1,$e.renderOrder=7,$e.visible=!1,s.add($e);let et=new _,tt=(e,t,n,r,i,a,o,s,c,l)=>{let u=Ge;Ge=(Ge+1)%cn,q[u]<=0&&Ke++,Re[u*3]=e,Re[u*3+1]=t,Re[u*3+2]=n,He[u]=r,G[u]=i,K[u]=a,q[u]=o,Ue[u]=o,Be[u]=s,Ve[u]=.84,We[u]=c,et.set(l),ze[u*3]=et.r,ze[u*3+1]=et.g,ze[u*3+2]=et.b,$e.visible=!0},nt=(t,n,r)=>{let i=e.calidad===`baja`?5:10;for(let e=0;e<i;e++){let a=e/i*Math.PI*2+Math.random()*.4,o=.8+Math.random()*.9;tt(t+Math.cos(a)*.72,n+.08,r+Math.sin(a)*.72,Math.cos(a)*o,.55+Math.random()*.55,Math.sin(a)*o,.48+Math.random()*.22,.34+Math.random()*.2,1.2,`#d9ccb2`)}},rt=(t,n,i)=>{e.calidad===`baja`&&Math.random()>.4||tt(t+(Math.random()-.5)*.28,n+.05,i+(Math.random()-.5)*.28,(Math.random()-.5)*1.4,1.1+Math.random()*1.4,(Math.random()-.5)*1.4,.34+Math.random()*.2,.16+Math.random()*.1,9.6,Math.random()>.45?r.agua.espuma:r.agua.clara)},J=null,it=new t,at={mojadas:[],llega:[],completo:!1,fugas:[]},ot=0,st=0,ct=!1,lt=!1,ut=null,dt=-1,ft=0,Y=Array.from({length:an},()=>({tx:0,ty:0,tz:0,angActual:0,angIni:0,angFin:0,tGiro:0,girando:!1,polvoHecho:!0,entra:-1,sale0:0,sale1:0,sale2:0,sale3:0,paso:0,nivel:0,mojadaAviso:!1,conectada:!1})),X=Array.from({length:sn},()=>({activo:!1,regando:!1,x:0,y:0,z:0,nivel:0})),pt={alMojar:()=>{},alCompletar:()=>{}},Z=e=>{if(!J)return;at=nn(J);let t=Math.min(an,J.losas.length);for(let e=0;e<t;e++)Y[e].conectada=!1;st=0;for(let e=0;e<at.mojadas.length;e++){let n=at.mojadas[e];if(n.losa<0||n.losa>=t)continue;let r=Y[n.losa];r.conectada=!0,r.entra=n.entra,r.sale0=+!!n.sale.includes(0),r.sale1=+!!n.sale.includes(1),r.sale2=+!!n.sale.includes(2),r.sale3=+!!n.sale.includes(3),r.paso=n.paso,n.paso>st&&(st=n.paso)}if(e!==void 0){ot=Math.min(ot,e);for(let n=0;n<t;n++)Y[n].conectada&&Y[n].paso>=e&&(Y[n].mojadaAviso=!1)}at.completo||(ct=!1,lt=!1)},mt=(e,t)=>{J=e,W(t,it),Ie(n,it.z),ot=0,ct=!1,lt=!1,ut=null,dt=-1,Le.visible=!1;let r=Math.min(an,e.losas.length);for(let t=0;t<r;t++){let n=e.losas[t],r=Y[t];r.tx=it.x+(n.col-(e.columnas-1)*.5)*2,r.ty=Ne(it.y,n.fila,e.filas),r.tz=Pe(it.z,n.fila,e.filas);let i=-n.giro*(Math.PI*.5);r.angActual=i,r.angIni=i,r.angFin=i,r.tGiro=0,r.girando=!1,r.polvoHecho=!0,r.entra=-1,r.sale0=0,r.sale1=0,r.sale2=0,r.sale3=0,r.paso=0,r.nivel=0,r.mojadaAviso=!1,r.conectada=!1}for(let e=0;e<sn;e++)X[e].activo=!1,X[e].regando=!1,X[e].nivel=0;Z(0)},ht=e=>{if(!J||e<0||e>=J.losas.length)return!1;let t=J.losas[e];if(t.fija||t.pieza===`roca`)return!1;let n=Y[e],r=n.conectada?n.paso:st+1;return t.giro=(t.giro+1)%4,n.angIni=n.angActual,n.angFin-=Math.PI*.5,n.tGiro=0,n.girando=!0,n.polvoHecho=!1,dt===e&&(dt=-1),Z(r),!0},gt=new se,_t=new D,vt=new ee(new t(0,1,0),0),yt=new t,bt=new d,xt=new t,Q=new oe,St=new ce,Ct=new t,wt=new _(`#c8d1c2`),Tt=new _(`#ffffff`),Et=new _(`#fff1c7`),Dt=(e,t,n)=>{if(!J)return-1;_t.set(e,t),gt.setFromCamera(_t,n);let r=Math.min(an,J.losas.length),i=-1,a=1/0,o=-1,s=1.38;for(let e=0;e<r;e++){let t=Y[e];if(vt.constant=-(t.ty+U),!gt.ray.intersectPlane(vt,yt))continue;let n=Math.abs(yt.x-t.tx),r=Math.abs(yt.z-t.tz),c=Math.hypot(n,r);n<=1.04&&r<=1.04?c<a&&(a=c,i=e):c<s&&(s=c,o=e)}return i>=0?i:o},Ot=(e,t,n)=>{for(let t=0;t<sn;t++){let r=X[t];if(r.activo&&Math.hypot(r.x-e,r.z-n)<.7){r.regando=!0;return}}for(let r=0;r<sn;r++){let i=X[r];if(!i.activo){i.activo=!0,i.regando=!0,i.x=e,i.y=t,i.z=n,i.nivel=.15;return}}};return{grupo:s,listo:F,congelar:()=>{let e=new re,t=[],n=(n,r)=>{if(n.length===0)return;let i=new f(P(n),r);t.push(i.geometry),i.receiveShadow=!0,e.add(i)},r=[...N(T),...N(k),...N(A.roca)];if(j?.visible&&(j.updateMatrixWorld(),r.push({geo:j.geometry,m:j.matrixWorld.clone()})),n(r,v),n([...N(A.recta),...N(A.curva),...N(A.te),...N(A.cruz)],y),I.instanceCount>0){let t=new w;t.setIndex(I.index);for(let e of Object.keys(I.attributes)){let n=I.attributes[e];t.setAttribute(e,n instanceof x?n.clone():n)}t.instanceCount=I.instanceCount;let n=new f(t,Se);n.frustumCulled=!1,n.renderOrder=Ce.renderOrder,e.add(n)}if(V.count>0){let n=new ae(V.geometry,V.material,V.count),r=new d;for(let e=0;e<V.count;e++)V.getMatrixAt(e,r),n.setMatrixAt(e,r);n.renderOrder=V.renderOrder,t.push(n),e.add(n)}return{grupo:e,disponer:()=>{e.removeFromParent(),t.forEach(e=>e.dispose())}}},sitio:(e,t)=>t.set(Y[e]?.tx??0,(Y[e]?.ty??0)+U,Y[e]?.tz??0),poner:mt,bajo:Dt,girar:ht,marcar:e=>{ut=e},sugerir:e=>{dt=e},actualizar:(t,r)=>{let i=Math.max(0,t);if(m.value=r,!J)return;Ie(n,it.z,r);let a=Math.min(an,J.losas.length),s=st+1.15;ot<s&&(ot=Math.min(s,ot+dn*i));let c=0,l=0,u=0,d=0,f=0,p=0,h=0,g=0,_=it.x+(J.entrada-(J.columnas-1)*.5)*2,v=Ne(it.y,0,J.filas),y=Pe(it.z,0,J.filas);j&&(j.visible=!0,j.position.set(_,v,y-1.48)),v-it.y>.05&&(xt.set(_,v+.05,y-1.34),Q.identity(),Ct.set(1.2,v-it.y+.3,.36),bt.compose(xt,Q,Ct),T.setMatrixAt(c++,bt)),g<on&&(xt.set(_,v+U+.36,y-1.18),Q.identity(),Ct.set(1.05,.22,.36),bt.compose(xt,Q,Ct),V.setMatrixAt(g++,bt)),ft-=i;let ee=ft<=0;ee&&(ft=e.calidad===`baja`?.14:.065);for(let e=0;e<a;e++){let t=J.losas[e],n=Y[e],a=0,s=0,m=0;if(n.girando){if(n.tGiro+=i/ln,n.tGiro>=1)n.tGiro=1,n.girando=!1,n.angActual=n.angFin,n.polvoHecho||(n.polvoHecho=!0,nt(n.tx,n.ty,n.tz));else{let e=n.tGiro,t=1-(1-e)**3,r=Math.sin(e*Math.PI)*.18+(e>.78?Math.sin((e-.78)/.22*Math.PI)*.025:0);n.angActual=n.angIni+(n.angFin-n.angIni)*t,a=r,!n.polvoHecho&&e>=.86&&(n.polvoHecho=!0,nt(n.tx,n.ty,n.tz))}}else if(dt===e&&!t.fija){let e=o?.03:.075;m=Math.sin(r*5.2)*e,s=Math.cos(r*4.4)*e*.5,a=(Math.sin(r*5.2)*.5+.5)*(o?.02:.05)}if(n.conectada&&!n.girando){let e=E.clamp(ot-n.paso,0,1);e>n.nivel?n.nivel=Math.min(e,n.nivel+dn*i):e<n.nivel&&(n.nivel=Math.max(e,n.nivel-i/un)),!n.mojadaAviso&&n.nivel>=.25&&(n.mojadaAviso=!0,pt.alMojar(n.paso))}else n.nivel=Math.max(0,n.nivel-i/un),n.nivel<=.001&&(n.entra=-1);let _=n.ty-it.y;if(_>.05&&(xt.set(n.tx,n.ty+.02,n.tz),Q.identity(),Ct.set(1,_+.18,1),bt.compose(xt,Q,Ct),T.setMatrixAt(c++,bt)),xt.set(n.tx,n.ty+a,n.tz),Q.setFromEuler(St.set(s,n.angActual,m,`YXZ`)),Ct.setScalar(1),bt.compose(xt,Q,Ct),k&&(k.setMatrixAt(e,bt),k.setColorAt(e,t.fija?wt:dt===e?Et:Tt)),xt.set(n.tx,n.ty+a+U,n.tz),bt.compose(xt,Q,Ct),t.pieza===`recta`&&A.recta?A.recta.setMatrixAt(l++,bt):t.pieza===`curva`&&A.curva?A.curva.setMatrixAt(u++,bt):t.pieza===`te`&&A.te?A.te.setMatrixAt(d++,bt):t.pieza===`cruz`&&A.cruz?A.cruz.setMatrixAt(f++,bt):t.pieza===`roca`&&A.roca&&A.roca.setMatrixAt(p++,bt),n.nivel>.004&&n.entra>=0&&!n.girando&&(pe[h*3]=n.tx,pe[h*3+1]=n.ty+U+.19,pe[h*3+2]=n.tz,me[h]=n.entra,L[h*4]=n.sale0,L[h*4+1]=n.sale1,L[h*4+2]=n.sale2,L[h*4+3]=n.sale3,R[h]=n.paso,z[h]=n.nivel,h++,n.sale2>.5&&n.nivel>=.92&&g<on)){let e=t.fila===J.filas-1,r=e?Math.max(.55,Fe(it.z)-.72-(n.tz+.96)):.34,i=e?.56:je;xt.set(n.tx,n.ty+U+.19,n.tz+.95),Q.identity(),Ct.set(1,i,r),bt.compose(xt,Q,Ct),V.setMatrixAt(g++,bt),ee&&rt(n.tx,n.ty+U+.19-i,n.tz+.95+r)}}for(let e=0;e<sn;e++)X[e].regando=!1;for(let e=0;e<at.fugas.length;e++){let t=at.fugas[e];if(t.losa<0||t.losa>=a)continue;let n=Y[t.losa];if(n.girando||n.nivel<.88)continue;let r=fn[t.lado],i=pn[t.lado],o=n.tx+r*.98,s=n.ty+U+.18,c=n.tz+i*.98,l=Math.max(.45,s-it.y);if(g<on){let e=Math.atan2(r,i);xt.set(o,s,c),Q.setFromEuler(St.set(0,e,0)),Ct.set(.88,l,.55),bt.compose(xt,Q,Ct),V.setMatrixAt(g++,bt)}let u=o+r*.55,d=c+i*.55;Ot(u,it.y+.04,d),ee&&rt(u,it.y+.08,d)}let b=0;for(let e=0;e<sn;e++){let t=X[e];if(t.activo){if(t.regando)t.nivel=Math.min(1,t.nivel+i*1.4);else if(t.nivel=Math.max(0,t.nivel-i*.78),t.nivel<=.01){t.activo=!1;continue}xt.set(t.x,t.y,t.z),Q.identity(),Ct.setScalar(B(0,1,t.nivel)),bt.compose(xt,Q,Ct),H.setMatrixAt(b++,bt)}}if(at.completo&&!ct){let e=J.salidas.length>0;for(let t=0;t<J.salidas.length;t++){let n=J.salidas[t],r=(J.filas-1)*J.columnas+n;if(r<0||r>=a||Y[r].nivel<.98){e=!1;break}}e&&(ct=!0,lt||(lt=!0,pt.alCompletar()))}if(ut!==null&&ut>=0&&ut<a){let e=Y[ut];Le.visible=!0,Le.position.set(e.tx,e.ty+U+.05,e.tz)}else Le.visible=!1;let x=(e,t,n=!1)=>{e&&(e.count=t,e.visible=t>0,t>0&&(e.instanceMatrix.needsUpdate=!0,n&&e.instanceColor&&(e.instanceColor.needsUpdate=!0)))};if(x(T,c),x(k,a,!0),x(A.recta,l),x(A.curva,u),x(A.te,d),x(A.cruz,f),x(A.roca,p),x(V,g),x(H,b),I.instanceCount=h,Ce.visible=h>0,h>0&&(he.needsUpdate=!0,ge.needsUpdate=!0,_e.needsUpdate=!0,ve.needsUpdate=!0,ye.needsUpdate=!0),Ke>0){let e=0;for(let t=0;t<cn;t++){if(q[t]<=0)continue;if(q[t]-=i,q[t]<=0){q[t]=0,Ve[t]=0;continue}e++;let n=1-q[t]/Ue[t];G[t]-=We[t]*i,Re[t*3]+=He[t]*i,Re[t*3+1]+=G[t]*i,Re[t*3+2]+=K[t]*i,Ve[t]=.84*(1-n*n)}Ke=e,$e.visible=Ke>0,Je.needsUpdate=!0,Ye.needsUpdate=!0,Xe.needsUpdate=!0,Ze.needsUpdate=!0}},get corrio(){return ct},avisos:pt,salir:()=>{J=null,ut=null,dt=-1,ct=!1,Le.visible=!1,j&&(j.visible=!1),T.count=0,T.visible=!1,k&&(k.count=0,k.visible=!1);for(let e of[`recta`,`curva`,`te`,`cruz`,`roca`]){let t=A[e];t&&(t.count=0,t.visible=!1)}V.count=0,V.visible=!1,H.count=0,H.visible=!1,I.instanceCount=0,Ce.visible=!1},disponer:()=>{le=!1,T.dispose(),k?.dispose();for(let e of[`recta`,`curva`,`te`,`cruz`,`roca`])A[e]?.dispose();V.dispose(),H.dispose();for(let e of c)e.dispose()}}}var yn=[[6],[2,5],[0,3,6],[0,2,4,6],[0,1,3,5,7],[0,1,3,4,6,7],[0,1,2,3,5,6,7],[0,1,2,3,4,5,6,7]],bn=[`truchas`,`flores`,`papas`,`fresas`,`cebolla`,`bebedero`,`flores`,`molino`,`fuente`],xn=[`goma`,`cuadrito`,`renglon`,`postal`],Sn=[[-2.3,2.5],[-3.9,1.1],[4.3,1.4]],Cn=[`quebrada`,`pajaros`,`madera`,`borde`,`arpa`,`no`,`chapuzon-1`,`chapuzon-2`,`aplausos`,`celebran-1`,`vaca-1`,`gallo`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],wn=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Tn=[`#ffd23f`,...pe,`#7ddc6f`,`#ff9ec4`],En=new t(0,1,0),Dn=e=>e%2==0?1:-1;function On(e,t,n){let r=((t-e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return r>Math.PI&&(r-=Math.PI*2),e+r*Math.min(1,n)}function kn(e,t){let n=0,r=Ke(e,t,0);for(let i=1;i<=16;i++){let a=Ke(e,t,i/16);n+=Math.hypot(a.x-r.x,a.z-r.z),r=a}return Math.max(8,n)}function An(e,n){let{datos:r,avisos:i,calmado:a}=n,o=I(r.grado),s=ze(n.paisaje.id),c=_e(e,{paisaje:s,calidad:n.calidad,alPerderse:i.alPerderse}),{escena:l,camara:u,sol:d,renderer:f}=c,p=l.fog;p.near=60,p.far=240,Object.assign(d.shadow.camera,{left:-34,right:34,top:28,bottom:-28,near:10,far:148}),d.shadow.camera.updateProjectionMatrix();let m=ge.clone(),h=new t().crossVectors(En,m).normalize(),g=new t().crossVectors(m,h).normalize(),_=Se(),v=Oe(s,n.calidad,{value:0}),ee=he(_,s,n.calidad),b=$e({paisaje:s,agua:v,calidad:n.calidad,calmado:a}),x=vn({camino:_,paisaje:s,agua:v,calidad:n.calidad,calmado:a}),S=n.calidad===`baja`?1:f.capabilities.getMaxAnisotropy(),C=At({camino:_,agua:v,calidad:n.calidad,aniso:S,calmado:a}),w=Pt({camino:_,agua:v,calidad:n.calidad,calmado:a}),T=ct({camino:_,calidad:n.calidad,calmado:a,nivel:o}),te=ve(_,n.calidad),D=z({camino:_,calidad:n.calidad,calmado:a}),ne=D.poner(n.piloto);l.add(ee.grupo,b.grupo,x.grupo,C.grupo,w.grupo,T.grupo,D.grupo,te.puntos);let O=R(),k=null,re=null,ie=e=>{k?.detener(),re?.detener(),k=e?O.bucle(`quebrada`,.05):null,re=e?O.bucle(`pajaros`,.1):null},ae=!0,oe=Promise.all([v.listo,ee.listo,b.listo,x.listo,C.listo,w.listo,T.listo,ne,O.cargar(Cn).catch(()=>void 0)]).then(()=>void 0),se=!1,ce=!1,A=`salida`,j=0,M=0,le=!1,ue=[],N=[],de=0,P=0,F=tn(o,0,ye(r.id.length*97+1)),fe=null,be=0,xe=0,B=0,Ce=!1,we=0,Te=0,De=null,H=[],ke=null,Ae=null,je=!1,U=0,Ne=!1,Pe=!1,Le=!1,Re=0,Be=!1,Ve=!1,He=0,G=0,K=0,q=0,Ue=9,Ge=0,Ke=0,qe=0,Je=0,Ye=0,Xe=0,Ze=[],Qe=[],et=[],tt=[],nt=[],rt=[],J=!1,it=!1,at=0,ot=0,st=0,ut=4,dt=Math.PI,ft=new t,Y=new t,X=new t,pt=new t,Z=new t,mt=W(0),ht=W(0),gt=new t,_t=new t,yt=()=>u.aspect<1,St=()=>{let t=e.clientWidth||390,n=e.clientHeight||700;return(t<n?t*.31:Math.min(t*.24,n*.44))*c.nitidez()},Ct=(e,t,n)=>te.confeti(e.x,e.y,-e.z,t,n),wt=(e,t,n,r=Math.PI,i=0)=>{ot=e,st=t,ut=n,dt=r,at=i,it=!0,i<=0&&D.soltar()},Tt=e=>{A=e,M=0},Et=`salida`,Dt=0,Ot=F,kt=lt(),$=lt(),jt=lt(),Mt=new t,Nt=new t,Ft=new t,It=new t,Lt=0,Rt=0,zt={estacion:0,columnas:3,filas:3,letreros:C.medidas(),lado:1},Bt=()=>A===`lee`||A===`pregunta`||A===`cruce`||A===`vuelve`||A===`riego`,Vt=(e,t,n,r,i)=>{if(e===`balsa`){let e=T.momento.x,t=T.momento.z+r;xt(e,(We(e,t-4)+We(e,t)+We(e,t+4))/3+.13,t,T.xAdelante(8),u.aspect,i)}else zt.estacion=t,zt.columnas=n.columnas,zt.filas=n.filas,zt.letreros=C.medidas(),zt.lado=Dn(t),bt(e,zt,u.aspect,Bt()?Ye:0,i)},Ht=(e,t=P,n=F)=>{if(e===Et&&t===Dt&&n===Ot)return;let r=1/60;Vt(Et,Dt,Ot,0,$),Vt(Et,Dt,Ot,Et===`balsa`?T.momento.vel*r:0,jt),Mt.add($.p),Nt.add($.m),Lt+=$.fov,Ft.addScaledVector(jt.p,1/r).addScaledVector($.p,-1/r),It.addScaledVector(jt.m,1/r).addScaledVector($.m,-1/r),Et=e,Dt=t,Ot=n,Vt(Et,Dt,Ot,0,$),Vt(Et,Dt,Ot,Et===`balsa`?T.momento.vel*r:0,jt),Mt.sub($.p),Nt.sub($.m),Lt-=$.fov,Ft.addScaledVector(jt.p,-1/r).addScaledVector($.p,1/r),It.addScaledVector(jt.m,-1/r).addScaledVector($.m,1/r)},Ut=e=>{Vt(Et,Dt,Ot,0,$),e(),Vt(Et,Dt,Ot,0,jt),Mt.add($.p).sub(jt.p),Nt.add($.m).sub(jt.m),Lt+=$.fov-jt.fov},Wt=(e,t,n)=>{Et=e,Dt=t,Ot=n,Mt.set(0,0,0),Nt.set(0,0,0),Ft.set(0,0,0),It.set(0,0,0),Lt=0,Rt=0},Gt=(e,t,n,r)=>{let i=Math.exp(-n*r);for(let a of[`x`,`y`,`z`]){let o=t[a]+n*e[a];t[a]=(t[a]-n*o*r)*i,e[a]=(e[a]+o*r)*i}},Kt=(e,t=!1)=>{A===`balsa`?ht.set(T.momento.x,T.momento.suelo,T.momento.z):W(P,ht),t?mt.copy(ht):mt.lerp(ht,1-Math.exp(-3*e)),gt.set(mt.x,mt.y,mt.z-6);let n=Math.round(gt.dot(h)/.05)*.05,r=Math.round(gt.dot(g)/.05)*.05,i=gt.dot(m);d.target.position.set(0,0,0).addScaledVector(h,n).addScaledVector(g,r).addScaledVector(m,i),d.position.copy(d.target.position).addScaledVector(ge,72),d.target.updateMatrixWorld(),ee.grupo.position.copy(mt),Ie(_,mt.z,j)},qt=e=>{let t=Et===`fin`?1.5:Et===`riego`?2.2:Et===`pregunta`?3:2.6;Gt(Mt,Ft,t,e),Gt(Nt,It,t*1.15,e);let n=Rt+t*Lt,r=Math.exp(-t*e);Rt=(Rt-t*n*e)*r,Lt=(Lt+n*e)*r,Vt(Et,Dt,Ot,0,kt),u.position.copy(kt.p).add(Mt),X.copy(kt.m).add(Nt);let i=E.clamp(kt.fov+Lt,28,86);Math.abs(u.fov-i)>.02&&(u.fov=i,u.updateProjectionMatrix()),u.lookAt(X),u.updateMatrixWorld()},Jt=()=>{let e=c.calidad(),t=e===`alta`?1/0:e===`media`?3:1;for(;nt.length>t;){let e=nt.shift();e&&(e.tab.disponer(),e.comp.disponer())}},Yt=c.alCambiarCalidad(e=>{b.cambiarCalidad(e),ee.cambiarCalidad(e),te.cambiarCalidad(e),Jt()}),Xt=e=>{fe=e,x.marcar(e)},Zt=()=>{let e=rn(F);if(e>=0)return e;for(let e=0;e<F.losas.length;e++){let t=F.losas[e];if(!t.fija&&t.pieza!==`roca`)return e}return-1},Qt=e=>{A!==`tablero`||e<0||e>=F.losas.length||(be=0,x.girar(e)?O.sonar(`madera`,{volumen:.5,tono:.9+Math.random()*.25})||L.sonarCambioCarril():(x.sugerir(e),O.sonar(`borde`,{volumen:.25})||L.sonarReboteBum()))},$t=(e,t)=>{if(A!==`tablero`)return;if(be=0,fe===null){let e=Zt();e>=0&&(Xt(e),L.sonarCambioCarril());return}let{columnas:n,filas:r,losas:i}=F,a=fe%n,o=Math.floor(fe/n);for(;a+=e,o+=t,!(a<0||a>=n||o<0||o>=r);){let e=o*n+a,t=i[e];if(!t.fija&&t.pieza!==`roca`){Xt(e),L.sonarCambioCarril();return}}},en=e=>{e!==ke&&(ke=e,C.marcar(e),i.alCarril(e))},nn=e=>{if(A!==`pregunta`||Ae!==null)return;let t=ke===null?e>0?-1:3:ke;ke===null&&!H.includes(1)&&(t=1-e);for(let n=0;n<3&&(t=(t+e+3)%3,H.includes(t));n++);H.includes(t)||(en(t),L.sonarCambioCarril())},an=e=>{if(A!==`pregunta`||Ae!==null||H.includes(e))return;Ae=e,en(e),i.alElegir(e),W(P,Z);let t=Z.x+Me[e],n=Fe(Z.z)+2.15,r=Math.hypot(t-D.grupo.position.x,n-D.grupo.position.z);wt(t,n,Math.max(4.5,r/.7),0,0),je=!1,U=0,Ne=!1,Tt(`cruce`)},on=()=>{Xt(null),W(P,Z);let e=F.salidas[0]??0;we=Z.x+(e-(F.columnas-1)/2)*2,O.sonar(`chapuzon-1`,{volumen:.35})||L.sonarCruceRioRally(),Tt(`llena`)},sn=()=>{Pe=!1,Le=!1;let e=ue[de+1];e&&Qe.push({estacion:P,t:0,largo:kn(ue[de],e),u:0}),Tt(`riego`)},cn=()=>{let e=x.congelar(),t=C.congelar();if(l.add(e.grupo,t.grupo),nt.push({tab:e,comp:t}),Jt(),C.ocultar(),de+1<N.length){let e=ue[de+1].estacion;x.poner(N[de+1],e),C.estacion(e),C.grupo.visible=!0}else{x.salir(),C.grupo.visible=!1,J=!0;for(let e=0;e<rt.length;e++)rt[e].grupo.visible=!0}et.length=0;let n=ue[de+1]?.estacion??Q;for(let e=P+1;e<n;e++)W(e,Z),et.push({estacion:e,x:Z.x,z:Z.z,iniciada:!1});it=!1,at=0,D.soltar(),ft.copy(D.grupo.position),Ht(`balsa`),Tt(`monta`)};x.avisos.alMojar=e=>{A===`tablero`&&(O.sonar(wn[e%5],{volumen:.35})||L.sonarColeccionableParamo(!0))},x.avisos.alCompletar=()=>{A===`tablero`&&on()},T.avisos.alRecoger=(e,t,n)=>{K++,G=Math.min(100,G+4),q=Ue<1.2?Math.min(wn.length-1,q+1):0,Ue=0,O.sonar(wn[q],{volumen:.42})||L.sonarColeccionableParamo(!0),q===wn.length-1&&(q=0),te.salpicar(e,t,-n,5,[`#ffffff`,`#9be2ff`])},T.avisos.alCaer=e=>{O.sonar(`chapuzon-1`,{volumen:.24+e*.24})||L.sonarAterrizajeRally(e)},T.avisos.alSalpicar=(e,t,n)=>{te.salpicar(e,t,-n,6,`#ffffff`)};let ln=()=>{for(let e=0;e<rt.length;e++)rt[e].grupo.removeFromParent(),rt[e].disponer();rt.length=0,J=!1},un=e=>{se=!0;let t=yn[E.clamp(Math.round(e),1,8)-1],i=ye(r.id.length*97+Math.floor(Math.random()*9973)+1);N=[],ue=[];for(let e=0;e<t.length;e++){let n=t[e],r=tn(o,e,i);N.push(r),W(n,Z),ue.push({estacion:n,x:Z.x+(r.entrada-(r.columnas-1)/2)*2,z:Z.z-r.filas-1.2})}W(Q,Z),ue.push({estacion:Q,x:Z.x,z:Z.z-5.2}),b.listo.then(()=>{ae&&!ce&&(ce=!0,b.trazar(ue))});for(let e=0;e<9;e++)w.poner(e,bn[e]);let s=t[0];for(let e=0;e<s;e++)W(e,Z),b.regar(e,Z.x,Z.z,1),w.crecer(e,1);de=0,P=s,F=N[0],x.poner(F,P),C.estacion(P),C.grupo.visible=!0,vt(`salida`,P,Dn(P),yt(),X),D.grupo.position.set(X.x,b.altura(X.x,X.z),X.z),D.grupo.rotation.set(0,Math.PI,0),it=!1,at=0,dt=Math.PI,T.esperar(ue[0],ue[1],ue[1].estacion===Q?.6:1.4),ln();let u=xn.filter(e=>e!==n.piloto),d=c.calidad()===`baja`?1:u.length;W(Q,Z);for(let e=0;e<d;e++){let t=z({camino:_,calidad:n.calidad,calmado:a}),[r,i]=Sn[e],o=Z.x+r,s=Z.z+i;t.grupo.position.set(o,b.altura(o,s),s),t.grupo.rotation.set(0,Math.PI,0),t.grupo.visible=!1,t.poner(u[e]),l.add(t.grupo),rt.push(t)}Wt(`salida`,P,F),Kt(0,!0),qt(0)};{for(let e=0;e<9;e++)w.poner(e,bn[e]);P=0,x.poner(F,0),C.estacion(0),W(0,Z);let e={estacion:0,x:Z.x+(F.entrada-(F.columnas-1)/2)*2,z:Z.z-F.filas-1.2};W(1,pt);let t={estacion:1,x:pt.x,z:pt.z-4.2};T.esperar(e,t,1.4),vt(`salida`,0,Dn(0),yt(),X),D.grupo.position.set(X.x,b.altura(X.x,X.z),X.z),D.grupo.rotation.set(0,Math.PI,0),Wt(`salida`,0,F),Kt(0,!0)}let dn=t=>{if(A!==`tablero`||le||!t.isPrimary||me(t,`button, a, input, select, [data-pregunta]`))return;let n=e.getBoundingClientRect();if(n.width<=0||n.height<=0)return;let r=(t.clientX-n.left)/n.width*2-1,i=-((t.clientY-n.top)/n.height)*2+1,a=x.bajo(r,i,u);a>=0&&(Xt(a),Qt(a))};window.addEventListener(`pointerdown`,dn);let fn=e=>{if(A!==`tablero`||le)return;let t=e.key===`ArrowUp`||e.code===`KeyW`,n=e.key===`ArrowDown`||e.code===`KeyS`;(t||n)&&(e.preventDefault(),e.stopPropagation(),e.repeat||$t(0,t?-1:1))};window.addEventListener(`keydown`,fn,!0);let pn=e=>{let t=0;for(let n=Qe.length-1;n>=0;n--){let r=Qe[n];r.t+=e,r.u=E.clamp(9*Math.max(0,r.t-.35)/r.largo,0,1),b.quebrada(r.estacion,r.u),r.estacion===P&&(t=r.u),r.u>=1&&r.estacion!==P&&Qe.splice(n,1)}return t},mn=e=>{for(let t=tt.length-1;t>=0;t--){let n=tt[t];n.t+=e;let r=E.clamp(n.t/1.8,0,1);b.regar(n.estacion,n.x,n.z,r),w.crecer(n.estacion,r),r>=1&&tt.splice(t,1)}},hn=e=>{if(at>0)at-=e,at<=0&&D.soltar(),D.actualizar(e,{vel:0,giro:0,enAire:!1});else if(it){let t=ot-D.grupo.position.x,n=st-D.grupo.position.z,r=Math.hypot(t,n);if(r<=.08)D.grupo.position.x=ot,D.grupo.position.z=st,D.grupo.position.y=b.altura(ot,st),it=!1,D.actualizar(e,{vel:0,giro:0,enAire:!1});else{let i=Math.min(r,ut*e);D.grupo.position.x+=t/r*i,D.grupo.position.z+=n/r*i,D.grupo.position.y=b.altura(D.grupo.position.x,D.grupo.position.z),D.grupo.rotation.y=On(D.grupo.rotation.y,Math.atan2(-t,-n),12*e);let a=e>1e-5?i/e:0;D.actualizar(e,{vel:a,giro:0,enAire:!1})}}else D.grupo.position.y=b.altura(D.grupo.position.x,D.grupo.position.z),D.grupo.rotation.y=On(D.grupo.rotation.y,dt,8*e),D.actualizar(e,{vel:0,giro:0,enAire:!1})},gn=t=>{let r=Math.max(0,t);j+=r,M+=r,Ue+=r;let a=pn(r);if(mn(r),A===`tablero`){be+=r,xe+=r,B+=r,G=Math.min(100,G+100/18*r);let e=xe>=40?8:de===0&&o<=1?6:12;if(be>=e&&B>=e){let e=rn(F);e>=0&&(x.sugerir(e),B=0,Ce||(Ce=!0,n.alAnunciar?.(Ee.sugerencia)))}}else if(A===`llena`)C.llenar(E.clamp(M/1.1,0,1),we),M>=1.1&&(C.llenar(1,we),De=i.pedirPregunta(),De?(Te=0,Ht(`pregunta`),vt(`pregunta`,P,Dn(P),yt(),X),wt(X.x,X.z,2.4,Math.PI,0),Tt(`lee`)):(C.abrir(1,1),sn()));else if(A===`lee`){if(Te+=r,De&&Te>=De.segundos&&(Te>De.segundos+6||!L.estaHablando())){let e=De;De=null,H=e.probadas,Ae=null,ke=null,Ut(()=>{C.poner(e.opciones,e.probadas,St()),C.entrar(yt())}),i.alPuente(),Tt(`pregunta`)}}else if(A===`cruce`)!je&&(!it||M>=.9)&&(je=!0,it=!1,U=0,D.grupo.position.set(ot,b.altura(ot,st),st),D.grupo.rotation.y=0,dt=0,D.animar()),je&&(U+=r,U>=.3&&!Ne&&Ae!==null&&(Ne=!0,i.alCruzar(Ae)));else if(A===`vuelve`)M>=.95&&(Ae=null,Ne=!1,Tt(`pregunta`),i.alPuente());else if(A===`riego`)W(P,Z),M>=1&&!Le&&(Le=!0,Ht(`riego`),vt(`riego`,P,Dn(P),yt(),X),wt(X.x,X.z,4.2,Math.PI,0)),b.regar(P,Z.x,Z.z,(M-.5)/2.6),w.crecer(P,(M-1)/2.2),P===5&&!Pe&&M>=2.2&&(Pe=!0,O.sonar(`vaca-1`,{volumen:.55})),M>3.6&&(!L.estaHablando()||M>8.5)&&(b.regar(P,Z.x,Z.z,1),w.crecer(P,1),cn());else if(A===`monta`)M>=.65&&(T.arrancar(),Be=!1,Tt(`balsa`));else if(A===`balsa`){if(!Be&&M>=.9){Be=!0;let e=Re===0?Ee.primeraBajada:V[(Re-1)%V.length];n.alAnunciar?.(e)}for(let e=0;e<et.length;e++){let t=et[e];!t.iniciada&&T.momento.z>=t.z-6&&(t.iniciada=!0,tt.push({estacion:t.estacion,x:t.x,z:t.z,t:0}))}}else if(A===`brinca`){if(M>=1.15){if(D.grupo.position.copy(Y),D.grupo.rotation.y=Math.PI,dt=Math.PI,te.polvo(Y.x,Y.y,-Y.z,10,`#d9ccb2`),L.sonarAterrizajeRally(.5),P<Q){let e=ue[de+1];e&&T.esperar(ue[de],e,e.estacion===Q?.6:1.4),be=0,xe=0,B=0,Xt(null),Tt(`tablero`)}else{Ve=!1,He=0,O.sonar(`aplausos`,{volumen:.6}),O.sonar(`celebran-1`,{volumen:.65}),n.alAnunciar?.(Ee.llegada),D.celebrar();for(let e=0;e<rt.length;e++)rt[e].celebrar();Tt(`final`)}}}else if(A===`final`){let e=E.clamp(M/3.4,0,1);W(Q,Z),b.regar(Q,Z.x,Z.z,e),w.crecer(Q,e),p.near=E.lerp(60,110,e),p.far=E.lerp(240,430,e),He-=r,He<=0&&(He=.35,Ct(X.set(Z.x+(Math.random()-.5)*7,Z.y+4.8,Z.z+(Math.random()-.5)*5),14,Tn)),!Ve&&M>=2&&(Ve=!0,O.sonar(`gallo`,{volumen:.4})),M>=3.4&&(i.alMeta(),Tt(`fin`))}else if(A===`fin`){if(W(Q,Z),Math.random()<r*.65){D.celebrar();for(let e=0;e<rt.length;e++)rt[e].celebrar()}Math.random()<r*1.2&&Ct(X.set(Z.x+(Math.random()-.5)*8,Z.y+5.2,Z.z+(Math.random()-.5)*6),14,Tn)}let s=T.actualizar(r,j,A===`balsa`?1:a);if(A===`monta`){let e=E.clamp(M/.65,0,1);T.asiento(X),D.grupo.position.lerpVectors(ft,X,e),D.grupo.position.y+=Math.sin(e*Math.PI)*1.3,D.grupo.rotation.y=On(D.grupo.rotation.y,Math.PI+T.momento.giro,10*r),D.actualizar(r,{vel:0,giro:0,enAire:e>.05&&e<.95})}else if(A===`balsa`)T.asiento(D.grupo.position),D.grupo.rotation.y=Math.PI+T.momento.giro,D.actualizar(r,{vel:0,giro:Ge,enAire:T.momento.enAire}),s&&(Re++,ft.copy(D.grupo.position),de++,P=ue[de]?.estacion??Q,P<Q?(F=N[de],vt(`tablero`,P,Dn(P),yt(),Y),Y.y=b.altura(Y.x,Y.z),Ht(`tablero`,P,F)):(vt(`fin`,Q,Dn(Q),yt(),Y),Y.y=b.altura(Y.x,Y.z),Ht(`fin`,Q,F)),Tt(`brinca`));else if(A===`brinca`){let e=E.clamp(M/1.15,0,1);D.grupo.position.lerpVectors(ft,Y,e),D.grupo.position.y+=Math.sin(e*Math.PI)*4.2;let t=Y.x-ft.x,n=Y.z-ft.z,i=e<.7?Math.atan2(-t,-n):Math.PI;D.grupo.rotation.y=On(D.grupo.rotation.y,i,8*r),D.actualizar(r,{vel:0,giro:0,enAire:!0})}else hn(r);if(J)for(let e=0;e<rt.length;e++)rt[e].actualizar(r,{vel:0,giro:0,enAire:!1});let c=A===`balsa`?E.clamp(T.momento.z/26,0,Q):P;b.actualizar(r,j,u),x.actualizar(r,j),C.actualizar(r,u,j),w.actualizar(r,j,c),ee.actualizar(r,0,j),te.actualizar(r,0);let l=Bt()?Je:0;if(Ye+=(l-Ye)*(1-Math.exp(-4*r)),qt(r),Kt(r),A!==`pregunta`||Ae!==null)for(let e=0;e<Ze.length;e++){let t=Ze[e];t&&t.style.display!==`none`&&(t.style.display=`none`)}else C.enPantalla(u,e.clientWidth,e.clientHeight,(e,t,n,r,i)=>{let a=Ze[e];a&&(a.style.display=r>=40&&!H.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)});let d=A===`balsa`?.26:A===`salida`||A===`tablero`?.05:.16;if(k?.volumen(d),O.actualizar(),L.actualizarMusicaAmbiente(L.estaHablando(),A===`balsa`||A===`final`?.6:0,!1),Xe+=r,Xe>.12){Xe=0,Je=i.tapado()/Math.max(1,e.clientHeight||700);let t=A===`salida`?0:A===`tablero`?.1:A===`llena`?.3:A===`lee`||A===`pregunta`||A===`cruce`||A===`vuelve`?.5:A===`riego`||A===`monta`?.7:A===`balsa`||A===`brinca`?.75+T.avance()*.25:1;i.alMarcador({turbo:Math.round(G),enTurbo:!1,gotas:K,tramo:t,iman:!1,burbuja:!1})}};gn(1/60),c.iniciar(gn);let _n=e=>{ie(e),e?L.iniciarMusicaAmbiente(`alegre`):L.detenerMusicaAmbiente()},An=()=>{document.hidden?_n(!1):ae&&A!==`fin`&&!le&&_n(!0)};document.addEventListener(`visibilitychange`,An);let jn=()=>{if(A!==`tablero`)return!1;if(fe===null){let e=Zt();e>=0&&Xt(e)}return fe!==null&&(Qt(fe),!0)};return{lista:oe,escena:l,preparar:un,correr:()=>{A===`salida`&&(se||un(5),D.animar(),vt(`tablero`,P,Dn(P),yt(),X),wt(X.x,X.z,4.2,Math.PI,.35),be=0,xe=0,B=0,Ht(`tablero`),Tt(`tablero`))},arrastrar:t=>{A===`pregunta`&&Ae===null?(qe+=t,Math.abs(qe)>74&&(nn(qe>0?1:-1),qe=0)):A===`balsa`&&T.arrastrar(t*2/(.3*Math.min(e.clientWidth||390,560)))},girar:e=>{if(Ge=E.clamp(e,-1,1),T.timon(Ge),Math.abs(e)>.5&&Math.abs(Ke)<=.5){let t=e>0?1:-1;A===`tablero`?$t(t,0):A===`pregunta`&&nn(t)}Ke=e},saltar:()=>{A===`tablero`?jn():A===`balsa`&&T.brincar()&&(L.sonarSaltoRampaRally(),te.salpicar(T.momento.x,T.momento.suelo,-T.momento.z,8,`#ffffff`))},turbo:()=>{if(A!==`tablero`||G<100)return;let e=rn(F);e>=0&&x.sugerir(e),O.sonar(`arpa`,{volumen:.35})||L.sonarCampanitaAro(),G=0,B=0},elegir:an,ponerBotones:e=>{Ze=e},confirmar:()=>A===`tablero`?jn():A===`pregunta`&&Ae===null&&ke!==null&&!H.includes(ke)&&(an(ke),!0),acierto:()=>{let e=Ae??1;C.acierto(e),C.centro(e,X),X.y=C.medidas().y,Ct(X,28,[pe[e],`#ffd23f`,`#ffffff`,`#7ddc6f`]),O.sonar(`arpa`,{volumen:.6})||L.sonarAciertoGota(),O.sonar(`chapuzon-2`,{volumen:.5}),D.celebrar(),G=Math.min(100,G+25),en(null),sn()},error:e=>{let t=Ae??0;H=e.probadas,Ut(()=>{C.poner(e.opciones,e.probadas,St())}),C.error(t),O.sonar(`no`,{volumen:.4})||L.sonarReboteBum(),en(null),vt(`pregunta`,P,Dn(P),yt(),X),wt(X.x,X.z,4.2,Math.PI,0),Tt(`vuelve`)},pausar:e=>{le=e,c.pausar(e),ie(!e)},sonar:_n,gotas:()=>K,fotos:()=>{D.celebrar();for(let e=0;e<rt.length;e++)rt[e].celebrar();for(let e=0;e<26;e++)gn(1/60);let t=new y(36,u.aspect,.1,420),n=u.aspect<1?1.35/u.aspect:1;W(Q,Z),t.position.set(Z.x+1.2,Z.y+2.3+.3*n,Z.z+9.2*n),t.lookAt(Z.x+.6,Z.y+1.45,Z.z+1.1);let r=c.copiar(560,270,t),i=e.clientWidth||390,a=e.clientHeight||700;return{carroYAmigo:r,vidrio:c.copiar(48,Math.max(24,Math.round(48*a/i)))}},adelantar:e=>{for(let t=0;t<e*60;t++)gn(1/60)},estado:()=>{let t=null;if(P<Q){let n=rn(F);if(n>=0){x.sitio(n,_t),_t.project(u);let r=e.clientWidth||390,i=e.clientHeight||700;t={i:n,x:Math.round((_t.x+1)*.5*r),y:Math.round((1-_t.y)*.5*i)}}}return{fase:A,plano:Et,parada:de,estacion:P,columnas:F.columnas,filas:F.filas,completo:x.corrio,siguiente:t,gotas:K,carga:G,marcada:A===`pregunta`?ke:fe,balsa:{z:+T.momento.z.toFixed(2),lado:+T.momento.lado.toFixed(2),vel:+T.momento.vel.toFixed(2)},calidad:c.calidad(),dibujos:f.info.render.calls,triangulos:f.info.render.triangles,camara:u.position.toArray().map(e=>+e.toFixed(1))}},disponer:()=>{ae=!1,window.removeEventListener(`pointerdown`,dn),window.removeEventListener(`keydown`,fn,!0),document.removeEventListener(`visibilitychange`,An),Yt();for(let e=0;e<nt.length;e++)nt[e].tab.disponer(),nt[e].comp.disponer();nt.length=0,_n(!1),O.disponer(),T.disponer(),D.disponer(),ln(),x.disponer(),C.disponer(),w.disponer(),b.disponer(),ee.disponer(),te.disponer(),v.disponer(),_.sombra.dispose(),c.disponer()}}}var jn=k(),Mn=({className:e=`h-6 w-6`})=>(0,jn.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,jn.jsx)(`path`,{d:`M14 3.2 C14 3.2 5.6 12.6 5.6 18.2 A8.4 8.4 0 0 0 22.4 18.2 C22.4 12.6 14 3.2 14 3.2 Z`,fill:`#4cc3ee`,stroke:`#0b5f8a`,strokeWidth:`2.1`,strokeLinejoin:`round`}),(0,jn.jsx)(`path`,{d:`M11 14.5 C9.4 16.4 9.2 19.2 10.7 21`,fill:`none`,stroke:`#ffffff`,strokeWidth:`2.2`,strokeLinecap:`round`})]}),Nn=fe({motor:`agua_paramo`,marca:`agua`,llave:`cuaderno_goma_agua_v1`,paisajes:[...Re],paisajeInicial:e=>e===`bosque_montana`?`tama`:e===`valle_rio`?`almorzadero`:`santurban`,crear:An,preguntas:e=>e,tope:5,acciones:{confirmar:{texto:`Abrir`,Icono:le,color:`#1f7a44`},saltar:{texto:`Girar`,Icono:n,color:`#8a4fd3`},turbo:{texto:`Pista`,Icono:F,color:`#c74a06`}},Icono:Mn,textos:{titulo:`El agua del páramo`,lugar:`Escoge la montaña`,empezar:`¡Que corra el agua!`,preparando:`Preparando la montaña…`,dedo:`Toca una guadua para girarla`,teclado:`Muévete con las flechas y gira con Espacio`,toca:`Abre la compuerta con tu respuesta.`,otroPaisaje:`Otra montaña`,llegada:`¡El agua llegó al pueblo!`,foto:`Tu amigo celebra junto a la fuente`,premio:[`estación`,`estaciones`],recurso:[`gota`,`gotas`],reunio:e=>e===1?`Regaste 1 estación`:`Regaste ${e} estaciones`}});export{Nn as MotorAgua};