import{$t as e,Dn as t,Dt as n,En as r,Et as i,Ft as a,Hn as o,Ht as s,I as c,It as l,J as u,Jt as d,K as f,L as p,Mn as m,Nn as h,Nt as g,Qt as _,R as v,U as y,Wi as b,X as x,an as S,ct as C,dn as w,en as T,hn as ee,ht as E,jn as te,ln as D,lr as ne,mt as O,nn as re,nt as ie,or as k,ot as A,pn as j,pt as M,rt as ae,tt as N,xn as P,zt as F}from"./index-B6i7piFy.js";import{a as oe,i as se,n as I,r as ce,t as L}from"./fundir-BEOIg2th.js";import{i as R}from"./RegistroMinijuegos-CCLc87MW.js";import{t as le}from"./MotorAventura-cvKGSPol.js";import{i as z}from"./preguntasCarrera-DPLxKBX1.js";import{t as ue,x as de}from"./puertasPista-DPOER66z.js";import{t as B}from"./audioJuego-jUbyCWQj.js";import{t as V}from"./sonidosReales-C8XFufCW.js";import{t as H}from"./amigo-Dj2h-2qb.js";import{t as fe}from"./cielo-C7dGjZVr.js";import{n as pe,r as me,t as he}from"./particulas-DFVcOgZs.js";import{i as ge,o as _e,r as ve,s as U}from"./piezas-D9VkWqfZ.js";import{t as ye}from"./suelto-7h2bR9Bo.js";import{t as be}from"./decoradoRally-BPCxlsLf.js";import{t as xe}from"./carteles-CnhVL15K.js";import{t as Se}from"./animales-DFQDVp6J.js";b();var Ce=[`El frailejón atrapa el agua de la niebla.`,`El musgo guarda agua como una esponja.`,`El páramo suelta el agua poco a poco.`,`El oso de anteojos también vive en el páramo.`,`Del páramo baja el agua que tomamos.`,`El cóndor vuela sobre el páramo.`,`Cuidar el páramo es cuidar el agua.`],we={primeraBajada:`Muévete para recoger las gotas.`,sugerencia:`Gira la guadua que se mueve.`,llegada:`¡El agua llegó a la plaza!`},Te=new r,Ee=(e,t)=>{let n=()=>{},r=new Promise(e=>n=e),i=Te.load(ne(e),()=>n(),void 0,()=>n());return i.wrapS=i.wrapT=w,i.anisotropy=t===`alta`?8:t===`media`?4:1,{t:i,listo:r}};function De(e,t,n){let r=Ee(`/texturas/mar/agua_normal.webp`,t),i=Ee(`/texturas/mar/espuma.webp`,t);return{uniforms:{uTiempo:n,tOndas:{value:r.t},tEspumas:{value:i.t},uSolD:{value:pe.clone()},uClara:{value:new f(e.agua.clara)},uProfunda:{value:new f(e.agua.profunda)},uEspuma:{value:new f(e.agua.espuma)},uBrillo:{value:new f(e.agua.brillo)},uCieloA:{value:new f(e.colores.cielo).lerp(new f(`#ffffff`),.35)}},listo:Promise.all([r.listo,i.listo]).then(()=>void 0),disponer:()=>{r.t.dispose(),i.t.dispose()}}}var Oe=`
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
`,ke=`/modelos/aventura/agua.glb`,Ae=.5,W=.42,je=[-2.8,0,2.8];function Me(e,t=new m){let n=Math.max(0,Math.min(8,e));return t.set(3*Math.sin(1.7*n),-5*n,26*n)}function Ne(e,t,n){return e+(n-1-t)*Ae}function Pe(e,t,n){let r=n>=5?-.5:0;return e+(t-(n-1)*.5)*2+r}function Fe(e){return e+5.6}function Ie(e,t,n){n!==void 0&&(e.uniforms.uTiempo.value=n);let r=-Math.round(Math.max(126,Math.min(248,t+38)));if(e.uniforms.uCurva0.value!==r){let t=e.uniforms.uCurva.value;for(let e=0;e<t.length;e++)t[e].set(0,0,-(r+e*4),0);e.uniforms.uCurva0.value=r}}Math.tan(g.degToRad(23));var Le={rumbo:()=>0,alto:()=>0},Re=[{id:`santurban`,nombre:`Santurbán`,frase:`Aquí nace el agua de muchos pueblos.`,fondo:`paramo`,tinte:`#f7e5cf`,colores:{niebla:`#dce4de`,cielo:`#95c4e2`,sol:`#ffe8bf`,luzCielo:`#f2f8ff`,luzSuelo:`#8b997a`,pasto:`#7b9c62`,pastoPunta:`#c9d689`,tierra:`#9c7b56`,roca:`#78807c`},luz:{sol:2.05,ambiente:1.45},calzada:8,perfil:Le,loma:14,risco:12,siembra:[],agua:{clara:`#4cd2e4`,profunda:`#1875a8`,espuma:`#f3fcff`,brillo:`#fff6de`},seco:{pasto:`#b5a87a`,tierra:`#b89f78`,roca:`#8d877a`},neblina:{color:`#eef5f2`,densidad:.72}},{id:`tama`,nombre:`El Tamá`,frase:`Montañas verdes entre la niebla.`,fondo:`paramo`,tinte:`#dcf0e4`,colores:{niebla:`#cce0d6`,cielo:`#7cc2e6`,sol:`#fff4cf`,luzCielo:`#eefcff`,luzSuelo:`#6f9268`,pasto:`#6c965b`,pastoPunta:`#bdd47f`,tierra:`#8d6c49`,roca:`#6a7874`},luz:{sol:2.15,ambiente:1.42},calzada:8,perfil:Le,loma:15,risco:14,siembra:[],agua:{clara:`#39cfa8`,profunda:`#146f8a`,espuma:`#f2fffd`,brillo:`#fff9e6`},seco:{pasto:`#aca375`,tierra:`#a8926e`,roca:`#7d8177`},neblina:{color:`#e3f3ec`,densidad:.66}},{id:`almorzadero`,nombre:`El Almorzadero`,frase:`Frailejones y lagunas de agua fría.`,fondo:`paramo`,tinte:`#ffd7a4`,colores:{niebla:`#ead8b8`,cielo:`#88b3d6`,sol:`#ffd285`,luzCielo:`#fff3dc`,luzSuelo:`#99825c`,pasto:`#7e9959`,pastoPunta:`#cdcf7b`,tierra:`#a67b4d`,roca:`#85786c`},luz:{sol:2.3,ambiente:1.38},calzada:8,perfil:Le,loma:14,risco:13,siembra:[],agua:{clara:`#49c5d4`,profunda:`#1a6894`,espuma:`#fffaf0`,brillo:`#ffe6ad`},seco:{pasto:`#c2ab74`,tierra:`#be9b6d`,roca:`#948675`},neblina:{color:`#f8ebd4`,densidad:.55}}],ze=e=>Re.find(t=>t.id===e)??Re[0],Be=Array.from({length:9},(e,t)=>Me(t)),Ve=19.5;function He(e){return 3*Math.sin(e/26*1.7)}function G(e,t){let n=t/26*-5+5.4*U(0,-28,t),r=Math.abs(e-He(t)),i=U(8.2,42,r),a=.78+.16*Math.sin(t*.052+e*.068)+.09*Math.cos(t*.115-e*.095+1.2),o=15.5*(1-.38*U(135,215,t))*i*Math.sqrt(Math.max(0,i))*a,s=(Math.sin(e*.24+t*.19)*.14+Math.cos(e*.41-t*.33)*.08)*U(6.5,13.5,r),c=Math.hypot((e-.2)*.72,(t+15.5)*1.05),l=-2.2*(1-U(4.8,12.2,c)),u=n+o+s+l;for(let n=0;n<9;n++){let r=Be[n],i=t-r.z;if(Math.abs(i)>13.5)continue;let a=Math.hypot(e-r.x,i);if(a<13.5){let e=Math.min(1-U(7.5,12.8,a),1-U(4.6,7.4,-i));u+=(r.y-u)*e}}return u}var K=[];for(let e=-48;e<-14;e+=3.4)K.push(e);for(let e=-14;e<=14.01;e+=1.4)K.push(Number(e.toFixed(2)));for(let e=17.4;e<=48.1;e+=3.4)K.push(Number(e.toFixed(2)));var q=1.7,Ue=[];for(let e=-34;e<=236.1;e+=q)Ue.push(Number(e.toFixed(2)));function We(e,t){let n=0;for(;n<K.length-2&&K[n+1]<e;)n++;let r=g.clamp(Math.floor((t-Ue[0])/q),0,Ue.length-2),i=g.clamp((e-K[n])/(K[n+1]-K[n]),0,1),a=g.clamp((t-Ue[r])/q,0,1),o=G(K[n+1],Ue[r]),s=G(K[n],Ue[r+1]);if(i+a<1){let e=G(K[n],Ue[r]);return e+i*(o-e)+a*(s-e)}let c=G(K[n+1],Ue[r+1]);return c+(1-i)*(s-c)+(1-a)*(o-c)}function Ge(){let e=K,t=Ue,n=e.length,r=t.length,i=n*r,a=new Float32Array(i*3),o=new Float32Array(i*3),s=.55,c=0;for(let i=0;i<r;i++){let r=t[i];for(let t=0;t<n;t++){let n=e[t],i=G(n,r),l=G(n+s,r)-G(n-s,r),u=G(n,r+s)-G(n,r-s),d=1/Math.hypot(-l/(2*s),1,-u/(2*s));a[c]=n,a[c+1]=i,a[c+2]=r,o[c]=-l/(2*s)*d,o[c+1]=d,o[c+2]=-u/(2*s)*d,c+=3}}let l=new Uint32Array((n-1)*(r-1)*6),u=0;for(let e=0;e<r-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t,i=r+1,a=r+n,o=a+1;l[u++]=r,l[u++]=a,l[u++]=i,l[u++]=i,l[u++]=a,l[u++]=o}let d=new v;return d.setAttribute(`position`,new p(a,3)),d.setAttribute(`normal`,new p(o,3)),d.setIndex(new p(l,1)),d}function Ke(e,t,n){let r=Be[e.estacion],i=e.sale??r.z+7.6,a=i+(t.z-i)*n,o=Math.max(1,t.estacion-e.estacion),s=Math.sin(n*Math.PI),c=g.lerp(r.x-He(i),t.x-He(t.z),U(0,1,n))+He(a),l=Math.sin(n*Math.PI*o)*(e.estacion%2==0?1.7:-1.7)+Math.sin(n*Math.PI*3*o+e.estacion)*.35*s,u=1-U(.02,.3/o,n);return{x:c+l,z:a,medio:2.15+u*1.5-U(1-.24/o,1,n)*.85+Math.sin(n*17*o+e.estacion*2.1)*.16}}function qe(e){let t=[-1,-.8,-.4,0,.4,.8,1],n=[],r=[],i=[],a=[];for(let o=0;o<e.length-1;o++){let s=n.length/3,c=46*Math.max(1,e[o+1].estacion-e[o].estacion),l=0,u=Ke(e[o],e[o+1],0);for(let a=0;a<=c;a++){let s=a/c,d=Ke(e[o],e[o+1],s);l+=Math.hypot(d.x-u.x,d.z-u.z),u=d;let f=g.clamp((We(d.x,d.z-.5)-We(d.x,d.z+.9))*1.1-.12,0,1);for(let e of t){let t=d.x+e*d.medio,a=We(t,d.z)+.13-Math.abs(e)**4*.22;n.push(t,a,d.z),r.push(e*d.medio,l),i.push(o,s,f,Math.abs(e))}}let d=t.length;for(let e=0;e<c;e++)for(let t=0;t<d-1;t++){let n=s+e*d+t;a.push(n,n+d,n+1,n+1,n+d,n+d+1)}}let o=new v;return o.setAttribute(`position`,new A(n,3)),o.setAttribute(`aMet`,new A(r,2)),o.setAttribute(`aDatos`,new A(i,4)),o.setIndex(a),o}function Je(){let e=[],t=[],n=[],r=[],i=ge(3119);for(let a=0;a<5;a++){let o=e.length/3,s=a/5*Math.PI*2+(i()-.5)*.4,c=Math.cos(s),l=Math.sin(s),u=-l,d=c,f=.05+i()*.06,p=.44+i()*.18,m=.062+i()*.018,h=.14+i()*.1,g=(r,i,a,o)=>{e.push(c*(f+a)+u*r,i,l*(f+a)+d*r),t.push(0,1,0),n.push(o)};g(-m,0,0,0),g(m,0,0,0),g(-m*.55,p*.55,h*.4,.55),g(m*.55,p*.55,h*.4,.55),g(0,p,h,1),r.push(o,o+1,o+2,o+1,o+3,o+2,o+2,o+3,o+4)}let a=new v;return a.setAttribute(`position`,new A(e,3)),a.setAttribute(`normal`,new A(t,3)),a.setAttribute(`aT`,new A(n,1)),a.setIndex(r),a}function Ye(){let e=[],t=[],n=[],r=[],i=(r,i,a,o,s,c,l)=>{let u=e.length/3;return e.push(r,i,a),t.push(o,s,c),n.push(l),u},a=i(-.02,0,0,0,0,1,0),o=i(.02,0,0,0,0,1,0),s=i(.015,.34,0,0,0,1,0),c=i(-.015,.34,0,0,0,1,0);r.push(a,o,s,a,s,c);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=Math.cos(t),a=Math.sin(t),o=-a,s=n,c=i(n*.03,.35,a*.03,0,1,0,1),l=i(n*.13+o*.065,.385,a*.13+s*.065,0,1,0,1),u=i(n*.21,.37,a*.21,0,1,0,1),d=i(n*.13-o*.065,.385,a*.13-s*.065,0,1,0,1);r.push(c,l,u,c,u,d)}let l=i(0,.40499999999999997,0,0,1,0,2);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=(e+1)/5*Math.PI*2,a=i(Math.cos(t)*.055,.38,Math.sin(t)*.055,0,1,0,2),o=i(Math.cos(n)*.055,.38,Math.sin(n)*.055,0,1,0,2);r.push(l,a,o)}let u=new v;return u.setAttribute(`position`,new A(e,3)),u.setAttribute(`normal`,new A(t,3)),u.setAttribute(`aParte`,new A(n,1)),u.setIndex(r),u}var Xe=`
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
`;function Ze(e,t,n,r){let i=new s({vertexColors:!0,roughness:n?.8:.72,metalness:.02,side:n?2:0});return i.customProgramCacheKey=()=>`agua-ladera-pieza-${r}`,i.onBeforeCompile=r=>{r.uniforms.uRiego=e,r.uniforms.uTiempo=t,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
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
#include <opaque_fragment>`)},i}function Qe(){let e=new x(.18,.28,1.3,7);e.translate(0,.65,0);let t=e.attributes.position.count,n=new Float32Array(t*3),r=new f(`#6b5a42`),i=new f(`#8ea882`),a=new f;for(let o=0;o<t;o++){let t=e.attributes.position.getY(o);a.copy(r).lerp(i,U(.45,1.15,t)).toArray(n,o*3)}return e.setAttribute(`color`,new p(n,3)),e}function $e(e){let{paisaje:t}=e,o=e.calmado??!1,s=new C,c=[],u=e=>(c.push(e),e),d=e.calidad,p=!0,_=Array.from({length:9},()=>new h(0,0,0,0)),v={value:_},b={value:Array(8).fill(0)},x=e.agua.uniforms.uTiempo,te=new r,D=e=>{let t=()=>{},r=new Promise(e=>{t=e}),a=te.load(ne(e),()=>t(),void 0,()=>t());return a.colorSpace=j,a.wrapS=a.wrapT=w,a.generateMipmaps=!0,a.minFilter=n,a.magFilter=i,a.anisotropy=d===`alta`?8:d===`media`?4:1,u(a),{tex:a,promesa:r}},re=D(`/texturas/aventura/pasto.webp`),k=D(`/texturas/aventura/tierra.webp`),A=D(`/texturas/aventura/roca.webp`),N=u(Ge()),P=u(new F({color:`#ffffff`}));P.customProgramCacheKey=()=>`agua-terreno-${t.id}`,P.onBeforeCompile=e=>{e.uniforms.uRiego=v,e.uniforms.uTiempo=x,e.uniforms.uTexPasto={value:re.tex},e.uniforms.uTexTierra={value:k.tex},e.uniforms.uTexRoca={value:A.tex},e.uniforms.uPastoVivo={value:new f(t.colores.pasto)},e.uniforms.uPastoPunta={value:new f(t.colores.pastoPunta)},e.uniforms.uTierraViva={value:new f(t.colores.tierra)},e.uniforms.uRoca={value:new f(t.colores.roca)},e.uniforms.uPastoSeco={value:new f(t.seco.pasto)},e.uniforms.uTierraSeca={value:new f(t.seco.tierra)},e.uniforms.uRocaSeca={value:new f(t.seco.roca)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
diffuseColor.rgb *= albedo;`)};let oe=new l(N,P);oe.receiveShadow=!0,oe.frustumCulled=!1,s.add(oe);let I=new a,L=new m,R=new S,le=new m(1,1,1),z=u(new y(9.4,40));z.rotateX(-Math.PI*.5);let ue=u(new ee({uniforms:{...e.agua.uniforms},vertexShader:`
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
        ${Oe}
        void main() {
          vec2 q = (vUv - 0.5) * 2.0;
          float r = length(q) + 0.05 * sin(atan(q.y, q.x) * 5.0 + 0.8) + 0.03 * sin(atan(q.y, q.x) * 11.0);
          if (r > 1.0) discard;
          vec4 c = aguaViva(vMundo.xz * 0.6, vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vec3(0.0, 1.4, 0.0), 0.22, 0.0, smoothstep(0.35, 1.0, r), smoothstep(0.88, 1.0, r) * 0.4, vMundo);
          gl_FragColor = vec4(c.rgb, c.a * (1.0 - smoothstep(0.93, 1.0, r)));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1})),de=new l(z,ue);de.position.set(.2,G(.2,-15.5)+1.05,-15.5),de.renderOrder=2,s.add(de);let B=u(new ee({uniforms:{...e.agua.uniforms,uQuebrada:b,uNiebla:{value:new f(t.colores.niebla)}},vertexShader:`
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
        ${Oe}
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
      `,transparent:!0,depthWrite:!1,side:2})),V=Array(9).fill(-1),H=ge(7331+t.id.length*41),fe=u(Je()),pe=u(Ye()),me=(e,t,n,r,i,a)=>{let o=t*9,s=u(new O);e.index&&s.setIndex(e.index);for(let t of Object.keys(e.attributes))s.setAttribute(t,e.attributes[t]);let c=new Float32Array(o*4),l=new Float32Array(o*2),d=0;for(let e=0;e<9;e++){let o=Be[e];for(let e=0;e<t;e++){let e=H()*Math.PI*2,t=n+Math.sqrt(H())*(r-n),s=o.x+Math.cos(e)*t,u=o.z+Math.sin(e)*t,f=Math.abs(s-o.x)<5&&u>o.z-6.2&&u<o.z+7.2?o.x+(s>=o.x?1:-1)*(5.6+H()*7.5):s,p=u,m=G(f,p)-.04;c[d*4]=f,c[d*4+1]=m,c[d*4+2]=p,c[d*4+3]=i+H()*(a-i),l[d*2]=H()*Math.PI*2,l[d*2+1]=H(),d++}}return s.setAttribute(`aPosE`,new M(c,4)),s.setAttribute(`aExtra`,new M(l,2)),s.instanceCount=o,{geo:s,total:o}},he=me(fe,430,5.2,22,.8,1.35),_e={value:13},ye={value:62},xe=u(new F({color:`#ffffff`,side:2}));xe.customProgramCacheKey=()=>`agua-pasto-${t.id}-z`,xe.onBeforeCompile=e=>{e.uniforms.uRiego=v,e.uniforms.uTiempo=x,e.uniforms.uZCam=_e,e.uniforms.uAlcancePasto=ye,e.uniforms.uPastoVivo={value:new f(t.colores.pasto)},e.uniforms.uPastoPunta={value:new f(t.colores.pastoPunta)},e.uniforms.uPastoSeco={value:new f(t.seco.pasto)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
float viento = sin(uTiempo * ${o?`1.3`:`2.2`} + aPosE.x * 0.25 + aPosE.z * 0.2 + aExtra.y * 6.0) * 0.14 * aT * aT * escY;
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
diffuseColor.rgb *= mix(colSeco, colVivo, vRiego);`)};let Se=new l(he.geo,xe);Se.receiveShadow=!0,Se.frustumCulled=!1,s.add(Se);let Ce=me(pe,96,5.2,19,.85,1.45),we=u(new F({color:`#ffffff`,side:2}));we.customProgramCacheKey=()=>`agua-flores-${t.id}-z`,we.onBeforeCompile=e=>{e.uniforms.uRiego=v,e.uniforms.uTiempo=x,e.uniforms.uZCam=_e,e.uniforms.uAlcancePasto=ye,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
diffuseColor.rgb *= cFlor;`)};let Te=new l(Ce.geo,we);Te.frustumCulled=!1,s.add(Te);let Ee=u(new T(1,1)),De=u(new O);De.index=Ee.index,De.setAttribute(`position`,Ee.attributes.position),De.setAttribute(`uv`,Ee.attributes.uv);let Ae=new Float32Array(112),W=new Float32Array(84);for(let e=0;e<28;e++){let n=-18+e/28*168+(H()-.5)*10,r=e%2==0?-1:1,i=He(n)+r*(9+H()*20),a=G(i,n)+2.4+H()*3.8,o=1-U(55,165,n);Ae[e*4]=i,Ae[e*4+1]=a,Ae[e*4+2]=n,Ae[e*4+3]=22+H()*18,W[e*3]=7+H()*5,W[e*3+1]=(.28+.52*o)*t.neblina.densidad,W[e*3+2]=H()*Math.PI*2}De.setAttribute(`aNebPos`,new M(Ae,4)),De.setAttribute(`aNebMeta`,new M(W,3)),De.instanceCount=28;let je=u(new ee({uniforms:{uTiempo:x,uColor:{value:new f(t.neblina.color)}},vertexShader:`
        attribute vec4 aNebPos;
        attribute vec3 aNebMeta;
        uniform float uTiempo;
        varying vec2 vUv;
        varying float vAlfa;
        void main() {
          vUv = uv;
          float deriva = sin(uTiempo * ${o?`0.09`:`0.18`} + aNebMeta.z) * 4.5;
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
      `,transparent:!0,depthWrite:!1,side:2})),Me=new l(De,je);Me.frustumCulled=!1,Me.renderOrder=8,s.add(Me);let Ne=u(Ze(v,x,!0,`veg`)),Pe=u(Ze(v,x,!1,`solido`)),Fe=[],Ie=u(Qe()),Le=u(ce(`/texturas/aventura/roca.webp`,d===`alta`?8:2)),Re=u(se(Ze(v,x,!1,`piedra`),Le,.34,.95)),ze=null,K=(e,t,n,r,i)=>{if(n.length===0)return;let a=new E(e,t,n.length);a.instanceMatrix.setUsage(ie),a.frustumCulled=!1,a.receiveShadow=!0,a.castShadow=i&&d!==`baja`,s.add(a),Fe.push({malla:a,items:n,detalle:r,sombra:i})},q=(e,t,n,r,i,a,o,s=!1)=>{let c=[];for(let l=e;l<=t;l++){let e=Be[l];for(let t=0;t<n;t++){let n=(t%2==0?-1:1)>0?(H()-.5)*1.9:Math.PI+(H()-.5)*1.9,l=r+H()*(i-r),u=e.x+Math.cos(n)*l,d=e.z+Math.sin(n)*l*1.15;if(Math.hypot(u-e.x,d-e.z)<8.8)continue;let f=G(u,d)-.12,p=a+H()*(o-a),m=s?Math.atan2(e.x-u,e.z-d):H()*Math.PI*2;c.push({x:u,y:f,z:d,escala:p,giro:m})}}return c},Ue=ve(ke).catch(()=>new Map),$e=be().catch(()=>new Map),et=Promise.all([re.promesa,k.promesa,A.promesa,Ue,$e,e.agua.listo]).then(([,,,e,t])=>{if(!p)return;let n=e.get(`frailejon_a`)??t.get(`frailejon`)??Ie,r=e.get(`frailejon_b`)??t.get(`frailejon`),i=e.get(`frailejon_c`),a=q(0,2,8,10.2,27,.95,1.4);for(let e=0;e<9;e++){let t=Math.PI*.9+e/8*Math.PI*1.2,n=.2+Math.cos(t)*(10.5+H()*4.5),r=-15.5+Math.sin(t)*(9.5+H()*3.5);a.push({x:n,y:G(n,r)-.1,z:r,escala:1.05+H()*.45,giro:H()*Math.PI*2})}K(i||n,Ne,a,!1,!0),r&&K(r,Ne,q(0,2,11,9.4,25,.85,1.25),!1,!0),K(n,Ne,q(0,2,10,9,22,.85,1.25),!0,!1);let o=e.get(`paja`)??t.get(`pasto_seco`);o&&K(o,Ne,q(0,2,14,8.8,22,.9,1.5),!0,!1);let s=e.get(`cojin_musgo`);s&&K(s,Ne,q(0,2,10,8.8,19,.9,1.4),!0,!1);let c=e.get(`piedra_laguna`)??t.get(`roca`);if(ze=e.get(`piedra_rio`)??c??null,c){let e=q(0,4,5,9.2,22,.8,1.45);for(let t=0;t<12;t++){let n=t/12*Math.PI*2+H()*.25,r=.2+Math.cos(n)*(8.6+H()*1.6),i=-15.5+Math.sin(n)*(8.4+H()*1.6);e.push({x:r,y:G(r,i)-.15,z:i,escala:.85+H()*.65,giro:H()*Math.PI*2})}K(c,Re,e,!1,!0)}if(c){let e=[];for(let t=0;t<8;t++)for(let n of[-1,1])for(let r=0;r<7;r++){let i=n*(.56+r*.125+H()*.05),a=8.35+H()*.3,o=Be[t].x+Math.sin(i)*a,s=Be[t].z+Math.cos(i)*a,c=.42+H()*.34;e.push({x:o,y:We(o,s)-c*.3,z:s,escala:c,giro:H()*6.28})}K(c,Re,e,!0,!0)}let l=t.get(`roble`)??t.get(`arbol`);l&&K(l,Ne,q(3,4,10,10.5,28,1.15,1.8),!1,!0);let u=t.get(`yarumo`);u&&K(u,Ne,q(3,4,6,11,26,1.1,1.55),!1,!0);let d=e.get(`helecho`)??t.get(`helecho`);d&&K(d,Ne,q(3,4,14,8.8,20,1,1.6),!0,!1);let f=t.get(`tronco`);f&&K(f,Pe,q(3,4,4,9.5,18,.9,1.25),!0,!1);let m=t.get(`valla`);if(m){let e=[];for(let t=5;t<=6;t++){let n=Be[t];for(let t of[-1,1])for(let r=-2;r<=2;r++){let i=n.x+t*11.2,a=n.z+r*4.4;e.push({x:i,y:G(i,a)-.08,z:a,escala:1.15,giro:Math.PI*.5})}}K(m,Pe,e,!0,!1)}let h=t.get(`guayacan`);h&&K(h,Ne,q(5,6,6,12,28,1.1,1.65),!1,!0);let g=t.get(`cafeto`);g&&K(g,Ne,q(5,6,12,9.4,21,.95,1.3),!0,!1);let _=t.get(`finca`);_&&K(_,Pe,q(5,6,2,16,24,1.35,1.5,!0),!1,!0);let v=t.get(`casa_blanca`);v&&K(v,Pe,q(7,8,4,12.5,24,1.35,1.65,!0),!1,!0);let y=t.get(`casa_azul`);y&&K(y,Pe,q(7,8,3,13,25,1.35,1.6,!0),!1,!0);let b=t.get(`casa_amarilla`);b&&K(b,Pe,q(7,8,3,13,25,1.35,1.6,!0),!1,!0);let x=t.get(`iglesia`);if(x){let e=Be[8],t=e.x-14.5,n=e.z-8.5;K(x,Pe,[{x:t,y:G(t,n)-.15,z:n,escala:1.7,giro:Math.atan2(e.x-t,e.z-n)}],!1,!0)}rt(_e.value,!0)}),tt=-1/0,nt=new ae,rt=(e,t=!1)=>{if(!t&&Math.abs(e-tt)<3)return;tt=e;let n=d===`alta`?62:d===`media`?48:34,r=d===`alta`?80:d===`media`?62:44,i=d===`alta`?2:d===`media`?3:4,a=I.elements;for(let t=0;t<Fe.length;t++){let o=Fe[t],s=o.malla.instanceMatrix.array,c=0,l=!1;for(let t=0;t<o.items.length;t++){let u=o.items[t],f=e-u.z;if(f<-3)continue;let p=1;if(o.detalle){if(d===`baja`&&t%2==1||f>=n)continue;p=1-U(n-10,n,f)}else if(t%i!==0){if(f>=r)continue;p=1-U(r-10,r,f)}L.set(u.x,u.y,u.z),R.setFromEuler(nt.set(0,u.giro,0)),le.setScalar(u.escala*p),I.compose(L,R,le);let m=c*16,h=!0;for(let e=0;e<16;e++)if(s[m+e]!==Math.fround(a[e])){h=!1;break}h||(o.malla.setMatrixAt(c,I),l=!0),c++}o.malla.count=c,o.malla.visible=c>0,l&&c>0&&(o.malla.instanceMatrix.needsUpdate=!0)}},J=e=>{d=e;let t=e===`alta`?8:e===`media`?4:1;re.tex.anisotropy=t,k.tex.anisotropy=t,A.tex.anisotropy=t;let n=e===`alta`?1:e===`media`?.65:.35;he.geo.instanceCount=Math.round(he.total*n),Ce.geo.instanceCount=Math.round(Ce.total*n),ye.value=e===`alta`?62:e===`media`?46:30,De.instanceCount=e===`alta`?28:e===`media`?18:8;for(let t=0;t<Fe.length;t++)Fe[t].malla.castShadow=Fe[t].sombra&&e!==`baja`;rt(_e.value,!0)};return J(d),{grupo:s,listo:et,altura:G,regar:(e,t,n,r)=>{if(e<0||e>=9)return;let i=g.clamp(r,0,1),a=Ve*(1-(1-i)*(1-i)),o=U(0,.14,i);_[e].set(t,n,a,o)},trazar:e=>{let t=e[0],n=t&&t.estacion>0?[{estacion:0,x:.2,z:0,sale:-7.4},...e]:e,r=u(qe(n)),i=new l(r,B);i.frustumCulled=!1,i.renderOrder=3,s.add(i),V.fill(-1);for(let e=0;e<n.length-1;e++)V[n[e].estacion]=e;n!==e&&(b.value[0]=1);let a=e=>{for(let t=0;t<n.length-1;t++){let r=n[t].sale??Be[n[t].estacion].z+7.6;if(e>=r-.6&&e<=n[t+1].z+.4)return Ke(n[t],n[t+1],g.clamp((e-r)/(n[t+1].z-r),0,1))}return null};for(let{geo:e}of[he,Ce]){let t=e.getAttribute(`aPosE`);for(let e=0;e<t.count;e++){let n=a(t.getZ(e));n&&Math.abs(t.getX(e)-n.x)<n.medio+.1&&t.setW(e,0)}t.needsUpdate=!0}for(let e of Fe)for(let t of e.items){let n=a(t.z),r=n?n.medio+(e.detalle?.7:2.4):0;!n||Math.abs(t.x-n.x)>r||(t.x=n.x+(t.x<n.x?-1:1)*(r+H()*1.6),t.y=G(t.x,t.z)-.12)}if(!ze){rt(_e.value,!0);return}let o=[];for(let e=0;e<n.length-1;e++){let t=30*Math.max(1,n[e+1].estacion-n[e].estacion);for(let r=0;r<t;r++){let i=.03+(r+H()*.7)/t*.95,a=Ke(n[e],n[e+1],i),s=r%2==0?-1:1,c=a.x+s*(a.medio-.1+H()*.5),l=.24+H()**2*.5;o.push({x:c,y:We(c,a.z)-l*.2,z:a.z,escala:l,giro:H()*6.28})}}K(ze,Re,o,!0,!1),rt(_e.value,!0)},quebrada:(e,t)=>{let n=V[e]??-1;n>=0&&(b.value[n]=g.clamp(t,0,1))},actualizar:(e,t,n)=>{x.value=t,_e.value=n.position.z,rt(n.position.z)},cambiarCalidad:J,disponer:()=>{p=!1;for(let e of Fe)e.malla.dispose();for(let e of c)e.dispose()}}}var et=26,tt=22,nt=6,rt=.85,J=.15,it=.22;function at(e,t){let n=new f(t),r=new Float32Array(e.attributes.position.count*3);for(let t=0;t<e.attributes.position.count;t++)n.toArray(r,t*3);return e.setAttribute(`color`,new p(r,3)),e}function ot(){let e=new c(1.7,.24,2.5);return e.translate(0,.12,0),at(e,`#9a8c4a`)}function st(){let e=new P(.35,10,8);return e.scale(.85,1.15,.85),e.computeBoundingBox(),at(e,`#4cc3ee`)}function ct(e){let{camino:t,calidad:n,calmado:r,nivel:i}=e,o=new C,s=[],c=e=>(s.push(e),e),u=new C;o.add(u);let d=c(_e(t,{roughness:.6,metalness:.03})),f=c(_e(t,{roughness:.24,metalness:.08})),p=c(ot()),h=c(st()),_=null,v=null,y=1,b=0,x=!0,w=ve(ke).catch(()=>new Map),T=be().catch(()=>new Map),ee=Promise.all([w,T]).then(([e,r])=>{if(!x)return;let i=e.get(`balsa`)??p;_=new l(i,d),_.frustumCulled=!1,_.receiveShadow=!0,_.castShadow=n!==`baja`,_.castShadow&&(_.customDepthMaterial=t.sombra),u.add(_);let a=r.get(`gota`)??h;a.boundingBox||a.computeBoundingBox();let s=a.boundingBox;s&&(y=.8/Math.max(.05,s.max.y-s.min.y),b=(s.min.y+s.max.y)*.5),v=new E(a,f,et),v.instanceMatrix.setUsage(ie),v.frustumCulled=!1,v.castShadow=!1,v.receiveShadow=!1,v.count=0,v.visible=!1,o.add(v)}),te=new m,D={estacion:0,x:0,z:-4},ne={estacion:1,x:0,z:22},O=7.6,re=10.2,k=20.6,A=!1,j=0,M=0,N=10.2,P=0,F=0,oe=0,se=0,I=0,ce=0,L=!1,R=0,le=0,z=0,ue=0,de=0,B={x:0,y:0,z:10.2,suelo:0,vel:0,lado:0,giro:0,enAire:!1},V={alRecoger:()=>{},alCaer:()=>{},alSalpicar:()=>{}},H=Array.from({length:et},()=>({activa:!1,recogida:!1,tRecogida:0,x:0,y:0,z:0,fase:0})),fe=new a,pe=new m,me=new S,he=new ae(0,0,0,`YXZ`),ge=new m,ye=e=>{let t=Math.max(.01,ne.z-O),n=g.clamp((e-O)/t,0,1);return Ke(D,ne,n)},xe=(e,t)=>{u.position.set(j,M,N),u.rotation.set(le,z+t,ue,`YXZ`),_&&(_.position.y=-.05*e),B.x=j,B.y=M,B.z=N,B.suelo=F,B.vel=oe,B.lado=se,B.giro=z+t,B.enAire=L},Se=(e,t,n)=>{D=e,ne=t,Me(e.estacion,te),O=e.sale??te.z+7.6,re=te.z+10.2,k=Math.max(re+1,t.z-n),A=!1,L=!1,oe=0,P=0,ce=0,R=0,de=0,N=re;let r=ye(N),i=Math.max(.5,r.medio-1);se=I=g.clamp(.9/i,-1,1),j=r.x+.9,F=We(j,N),M=F;let a=ye(N-1),o=ye(N+1),s=We(a.x,N-1),c=We(o.x,N+1);le=Math.atan2(s-c,2),z=Math.atan2(o.x-a.x,2),ue=0,xe(0,0);for(let e=0;e<et;e++)H[e].activa=!1,H[e].recogida=!1,H[e].tRecogida=0;let l=te.z+13.5,u=k-4,d=0;for(let t=0;d<et;t++){let n=l+t*2.3;if(n>u)break;if(t%6==5)continue;let r=ye(n),i=Math.sin(d*.55+e.estacion)*.85,a=r.x+i*Math.max(.5,r.medio-1),o=We(a,n)+.13+.75,s=H[d];s.activa=!0,s.recogida=!1,s.tRecogida=0,s.x=a,s.y=o,s.z=n,s.fase=d*.72,d++}},Ce=(e,t)=>{let n=i===0?1.6:1.15,a=0;for(let i=0;i<et;i++){let o=H[i];if(!o.activa)continue;!o.recogida&&A&&Math.abs(N-o.z)<1&&Math.abs(j-o.x)<n&&(o.recogida=!0,o.tRecogida=0,V.alRecoger(o.x,o.y,o.z));let s=1;if(o.recogida&&(o.tRecogida+=e,s=Math.max(0,1-o.tRecogida/J),s<=.001))o.activa=!1;else if(v){let e=Math.sin(t*3.1+o.fase)*(r?.05:.12),n=y*s;pe.set(o.x,o.y+e-b*n,o.z),me.setFromEuler(he.set(0,t*2.1+o.fase,0,`YXZ`)),ge.setScalar(n),fe.compose(pe,me,ge),v.setMatrixAt(a++,fe)}}v&&(v.count=a,v.visible=a>0,a>0&&(v.instanceMatrix.needsUpdate=!0))};return{grupo:o,listo:ee,momento:B,esperar:Se,arrancar:()=>{A=!0,L=!1,R=0},arrastrar:e=>{A&&(I=g.clamp(I+e,-1,1))},timon:e=>{ce=g.clamp(e,-1,1)},brincar:()=>!A||L?!1:(P=nt,L=!0,R=r?0:rt,!0),actualizar:(e,t,n)=>{let a=Math.max(0,e),o=Math.max(.01,ne.z-O),s=g.clamp((N-O)/o,0,1),c=U(s-.03,s+.02,n),l=!1;if(!A){oe=0,P=0,L=!1,F=We(j,N)+c*.13;let e=c*Math.sin(t*2.5)*(r?.012:.03);M=F+e;let n=a>0?1-Math.exp(-6*a):1;return ue+=(c*Math.sin(t*1.9)*.035-ue)*n,xe(c,0),Ce(a,t),!1}oe+=((r?5:i===0?6:7.4)-oe)*(1-Math.exp(-1.6*a));let u=Math.max(0,k-N);oe=Math.min(oe,Math.sqrt(Math.max(0,12*u))),N+=oe*a,(N>=k-.05||u<.06)&&(N=k,oe=0,A=!1,l=!0),I=g.clamp(I+ce*2.2*a,-1,1);let d=se;se+=(I-se)*(1-Math.exp(-7*a));let f=a>1e-5?(se-d)/a:0,p=ye(N);j=p.x+se*Math.max(.5,p.medio-1);let m=We(j,N)+.13;F=m;let h=M;P-=tt*a,M+=P*a,M<=m?(L&&-P>2.5&&(V.alCaer(g.clamp((-P-2.5)/8,.25,1)),V.alSalpicar(j,m,N)),M=m,P=a>1e-4?Math.min(2.2,(m-h)/a):0,L=!1):M>m+.05&&(L=!0),de-=a,!L&&oe>2.4&&de<=0&&(de=r?.34:.2,V.alSalpicar(j,m+.04,N+1.05)),R>0&&(R=Math.max(0,R-a));let _=R>0?U(0,1,1-R/rt)*Math.PI*2:0,v=ye(N-1),y=ye(N+1),b=We(j,N-1),x=We(j,N+1),S=L?g.clamp(-P*.045,-.35,.42):Math.atan2(b-x,2),C=Math.atan2(y.x-v.x,2)+ce*.22+g.clamp(f*.08,-.18,.18),w=g.clamp(-f*.09,-.22,.22),T=a>0?1-Math.exp(-7*a):1;return le+=(S-le)*T,z+=(C-z)*T,ue+=(w-ue)*T,xe(1,_),Ce(a,t),l},asiento:e=>e.set(0,it,0).applyQuaternion(u.quaternion).add(u.position),avisos:V,xAdelante:e=>ye(N+e).x,avance:()=>g.clamp((N-re)/Math.max(.1,k-re),0,1),disponer:()=>{x=!1,v?.dispose(),v=null,_=null,o.clear();for(let e of s)e.dispose()}}}var lt=()=>({p:new m,m:new m,fov:46}),ut=Array.from({length:32},()=>new m),dt=0,ft=(e,t,n)=>{ut[dt++].set(e,t,n)},Y=new m,X=new m,pt=new m,Z=new m,mt=new m,ht=new m(0,1,0);function gt(e,t,n,r,i){X.crossVectors(Y,ht).normalize(),pt.crossVectors(X,Y);let a=Math.tan(g.degToRad(e/2)),o=a*t*(1-2*n.der),s=a*t*(1-2*n.izq),c=a*(1-2*n.arriba),l=a*(1-2*n.abajo),u=-1/0,d=1/0,f=-1/0,p=1/0;for(let e=0;e<dt;e++){let t=ut[e],n=t.dot(X),r=t.dot(pt),i=t.dot(Y);u=Math.max(u,n-o*i),d=Math.min(d,n+s*i),f=Math.max(f,r-c*i),p=Math.min(p,r+l*i)}let m=Math.min((d-u)/(s+o),(p-f)/(c+l)),h=(u+o*m+d-s*m)/2,_=g.lerp(f+c*m,p-l*m,r);i.p.set(0,0,0).addScaledVector(X,h).addScaledVector(pt,_).addScaledVector(Y,m),i.m.copy(i.p).addScaledVector(Y,24),i.fov=e}var _t=(e,t=0)=>{let n=g.degToRad(e),r=g.degToRad(t);Y.set(Math.sin(r)*Math.cos(n),-Math.sin(n),-Math.cos(r)*Math.cos(n))};function vt(e,t,n,r,i){Me(t,i);let a=Fe(i.z);return e===`salida`?i.z+=9.8:e===`tablero`?(i.x-=r?2.5:5.75,i.z=a+(r?2.7:1.5)):e===`pregunta`?(i.x-=r?2.3:6.25,i.z=a+(r?4.9:1.5)):e===`riego`?(i.x+=n*5.5,i.z=a+1.4):(i.x+=r?1.5:2.4,i.z+=3.6),i}var yt=(e,t=2.1)=>{for(let n of[-.8,.8])ft(e.x+n,e.y-.05,e.z),ft(e.x+n,e.y+t,e.z)};function bt(e,t,n,r,i){let a=n<1;vt(e,t.estacion,t.lado,a,mt),Me(t.estacion,Z);let o=Fe(Z.z);if(dt=0,e===`tablero`){for(let e of[0,t.filas-1]){let n=Ne(Z.y,e,t.filas),r=Pe(Z.z,e,t.filas)+(e===0?-1.3:1);for(let i of[-1,1])ft(Z.x+i*(t.columnas+.25),n+(e===0?1.5:.4),r)}for(let e of[-1,1])ft(Z.x+e*(a?3.2:4.4),Z.y+.5,o+(a?1.2:1.5));a?ft(mt.x,mt.y,mt.z):yt(mt),_t(a?41:33),gt(a?50:46,n,{arriba:Math.max(.1,r),abajo:a?.17:.05,izq:a?.025:.02,der:a?.025:.16},.72,i)}else if(e===`pregunta`){let e=t.letreros,s=e.y+e.alto/2;for(let t of[0,2]){let n=e.x[t]+(t===0?-1:1)*(e.ancho/2+.06);ft(n,s+(a?.7:.35),e.z),ft(n,e.y-e.alto/2,e.z)}for(let e of[-3.4,3.4])ft(Z.x+e,Z.y-(a?.5:.15),o+2.5);a?ft(mt.x,mt.y,mt.z):yt(mt),_t(a?13:11),gt(a?50:44,n,{arriba:Math.max(.12,r+.012),abajo:a?.16:.03,izq:.015,der:.015},a?.78:1,i)}else if(e===`riego`){let e=Z.x+t.lado*6.85;for(let t of[-1,1])ft(e+t*2.5,Z.y,Z.z+1.4),ft(e+t*2.5,Z.y+2.6,Z.z-2);yt(mt),a||ft(Z.x+t.lado*.4,Z.y,o+2.4),_t(a?20:16,t.lado*7),gt(a?52:46,n,{arriba:Math.max(a?.2:.1,r+.02),abajo:a?.18:.05,izq:.03,der:.03},.6,i)}else if(e===`salida`){for(let e of[-1,1])ft(mt.x+e*(a?1.25:2.6),mt.y-.15,mt.z),ft(mt.x+e*(a?1.25:2.6),mt.y+(a?2.6:3.1),mt.z);_t(6,0),gt(48,n,{arriba:a?.34:.2,abajo:a?.14:.05,izq:.02,der:.02},1,i)}else{for(let e of[-1,1])ft(Z.x+e*(a?2.7:5.2),Z.y-.1,Z.z+2.2),ft(Z.x+e*(a?1.6:4.6),Z.y+5.6,Z.z);yt(mt),_t(2.5,0),gt(a?54:46,n,{arriba:a?.2:.08,abajo:.06,izq:.02,der:.02},1,i)}}function xt(e,t,n,r,i,a){let o=i<1,s=o?13.2:10.6;a.p.set(g.lerp(e,r,.62),t+(o?8.6:5.9),n+s),a.m.set(g.lerp(e,r,.3),t+(o?-.9:.1),n+(o?3:1.4)),a.fov=o?56:50}var Q=8;function St(e,t){let n=new f(t),r=new Float32Array(e.attributes.position.count*3);for(let t=0;t<e.attributes.position.count;t++)n.toArray(r,t*3);return e.setAttribute(`color`,new p(r,3)),e}function Ct(){let e=new c(8.4,1.3,1.8);return e.translate(0,.65,0),St(e,`#8a5d38`)}function wt(){let e=new c(1.7,1.5,.24);return e.translate(0,.75,0),St(e,`#6f482a`)}function Tt(){let e=new c(1.3,1.15,.14);return e.translate(0,.58,0),St(e,`#b07b46`)}function Et(){return St(new t(.42,.075,8,16),`#5d3b22`)}function Dt(){let e=new c(2.3,2.2,.14);return e.translate(0,1.1,0),St(e,`#7b5230`)}function Ot(){let e=new c(1.22,.26,2.5);return e.translate(0,-.14,1.25),St(e,`#7c766d`)}function kt(){let e=[],t=[],n=[];for(let n=0;n<=12;n++){let r=n/12,i=r*2.55,a=.26*(1-r)-r*r*.55,o=.44*(.9+.18*r);e.push(-o,a,i,o,a,i),t.push(0,r,1,r)}for(let e=0;e<12;e++){let t=e*2;n.push(t,t+2,t+1,t+1,t+2,t+3)}let r=new v;return r.setAttribute(`position`,new A(e,3)),r.setAttribute(`uv`,new A(t,2)),r.setIndex(n),r}function At(e){let{camino:t}=e,n=e.calmado??!1,r=new C,i=[],o=e=>(i.push(e),e),s=e.agua.uniforms.uTiempo,c=o(ce(`/texturas/golf/madera.webp`,e.aniso)),u=o(se(_e(t,{roughness:.68,metalness:.04}),c,.42,.7)),d=new C;r.add(d);let p=o(Ct()),h=o(wt()),_=o(Tt()),v=o(Et()),y=o(Dt()),b=o(Ot()),x=o(kt()),w=null,D=null,ne=null,O=null,re=null,k=new E(b,u,3);k.frustumCulled=!1,k.receiveShadow=!0,k.castShadow=e.calidad!==`baja`,k.castShadow&&(k.customDepthMaterial=t.sombra),d.add(k);let A=o(new T(7.96,1.46,1,1).rotateX(-Math.PI*.5)),j={value:new te(0,0)},M=o(new ee({uniforms:{...e.agua.uniforms,uCae:j},vertexShader:`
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
        ${Oe}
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
      `,transparent:!0,depthWrite:!1})),N=new l(A,M);N.renderOrder=4,N.visible=!1,d.add(N);let P=t=>o(new ee({uniforms:{...e.agua.uniforms,uFlujo:t},vertexShader:`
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
          ${Oe}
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
        `,transparent:!0,depthWrite:!1,side:2})),F=[0,1,2].map(e=>{let t={value:0},n=new l(x,P(t));return n.visible=!1,n.renderOrder=6,n.position.set(je[e],-.46,.94),n.rotation.y=(e-1)*.16,d.add(n),{malla:n,uFlujo:t}}),oe=(n,r)=>{let i=new E(n,u,3);return i.instanceMatrix.setUsage(ie),i.frustumCulled=!1,i.receiveShadow=!0,i.castShadow=r&&e.calidad!==`baja`,i.castShadow&&(i.customDepthMaterial=t.sombra),d.add(i),i},R=!0,le=ve(ke).catch(()=>new Map).then(n=>{R&&(w=new l(n.get(`tanque`)??p,u),w.position.set(0,-.88,0),w.frustumCulled=!1,w.receiveShadow=!0,w.castShadow=e.calidad!==`baja`,w.castShadow&&(w.customDepthMaterial=t.sombra),d.add(w),D=oe(n.get(`compuerta`)??h,!0),ne=oe(n.get(`compuerta_hoja`)??_,!0),O=oe(n.get(`compuerta_rueda`)??v,!0),re=oe(n.get(`poste_letrero`)??y,!1))}),z=xe(e.aniso),de=o(new T(1,1)),B=z.materiales.map((e,t)=>{let n=new C,i=new l(de,e);i.renderOrder=t===1?13:12;let a=new l(de,z.equis);return a.renderOrder=14,a.visible=!1,n.add(i,a),n.visible=!1,r.add(n),{raiz:n,hoja:i,equis:a}}),V=[0,1,2].map(()=>({estado:`oculto`,t:0,abre:0,abreMeta:0,ruedaAng:0,escalaLet:0,opacLet:1})),H=Me(0),fe=!1,pe=.69,me=null,he=[],ge=0,U=0,ye=0,be=!1,Se=new f(`#ffffff`),Ce=new f(`#9ea5ab`),we=ue.map(e=>new f(e).lerp(Se,.58)),Te=()=>fe?2.74:3.52,Ee=()=>1.32+Te()*pe/2,De=1.16,Ae=e=>(e-1)*(fe?2.8:3.65),W=new a,Ne=new m,Pe=new S,Le=new ae,Re=new m,ze=new m,Be=new m,Ve=new a().makeScale(0,0,0),He=e=>{Me(e,H);let n=Fe(H.z);d.position.set(H.x,H.y,n),Ie(t,H.z);for(let e=0;e<3;e++)Ne.set(je[e],-.62,.92),Pe.setFromEuler(Le.set(.18,(e-1)*.16,0,`YXZ`)),Re.set(1,1,1),W.compose(Ne,Pe,Re),k.setMatrixAt(e,W);k.instanceMatrix.needsUpdate=!0};return He(0),{grupo:r,listo:le,poner:(e,t,n)=>{he=t,pe=z.poner(e,t,n)},entrar:e=>{fe=e,be=!0,me=null;for(let e=0;e<3;e++){let t=V[e];t.estado=`entra`,t.t=-e*.08,t.escalaLet=.01,t.opacLet=0,t.abreMeta=0,t.abre=0}},marcar:e=>{me=e},abrir:(e,t)=>{e<0||e>2||(V[e].abreMeta=g.clamp(t,0,1))},acierto:e=>{if(!(e<0||e>2)){me=null;for(let t=0;t<3;t++)V[t].t=0,t===e?(V[t].estado=`acierto`,V[t].abreMeta=1):V[t].estado!==`oculto`&&(V[t].estado=`sale`)}},error:e=>{e<0||e>2||(he.includes(e)||(he=[...he,e]),V[e].estado=`no`,V[e].t=0,V[e].abreMeta=0,me=null)},salir:()=>{be=!1,me=null;for(let e=0;e<3;e++)V[e].estado=`oculto`,V[e].opacLet=0,B[e].raiz.visible=!1},llenar:(e,t)=>{ge=g.clamp(e,0,1),t!==void 0&&(j.value.x=t-H.x,ye=1)},medidas:()=>{let e=Te();return{ancho:e,alto:e*pe,x:[0,1,2].map(e=>H.x+Ae(e)),y:H.y+Ee(),z:Fe(H.z)+De}},estacion:e=>{He(e)},centro:(e,t)=>{let n=Math.max(0,Math.min(2,e));return t.set(H.x+je[n],H.y+.15,Fe(H.z)+.92)},tope:()=>{let e=Te()*pe;return H.y+Ee()+e*.5+.45},enPantalla:(e,t,n,r)=>{let i=Te(),a=i*pe,o=Fe(H.z);for(let s=0;s<3;s++){let c=V[s];if(!be||c.estado===`oculto`||c.estado===`sale`){r(s,0,0,0,0);continue}let l=H.x+Ae(s),u=H.y+Ee(),d=i*.5;if(ze.set(l-d,u+a*.5,o+De).project(e),Be.set(l+d,H.y-.9,o+.96).project(e),ze.z>1||Be.z>1){r(s,0,0,0,0);continue}let f=(ze.x+1)*.5*t,p=(Be.x+1)*.5*t,m=(1-ze.y)*.5*n,h=(1-Be.y)*.5*n;r(s,Math.min(f,p),Math.min(m,h),Math.abs(p-f),Math.abs(h-m))}},congelar:()=>{let e=new C;d.updateMatrixWorld(!0);let t=d.matrixWorld,n=[...I(k,t),...I(D,t),...I(ne,t),...I(O,t)];w&&n.push({geo:w.geometry,m:w.matrixWorld.clone()});let r=new l(L(n),u);if(r.receiveShadow=!0,e.add(r),N.visible){let t=new l(A,M);t.position.setFromMatrixPosition(N.matrixWorld),t.renderOrder=4,e.add(t)}for(let t of F){if(!t.malla.visible)continue;let n=new l(x,P({value:t.uFlujo.value}));n.applyMatrix4(t.malla.matrixWorld),n.renderOrder=6,e.add(n)}return{grupo:e,disponer:()=>{e.removeFromParent(),r.geometry.dispose()}}},ocultar:()=>{be=!1,ge=0,U=0,ye=0,j.value.y=0;for(let e=0;e<3;e++)V[e].estado=`oculto`,V[e].abre=0,V[e].abreMeta=0,F[e].malla.visible=!1,B[e].raiz.visible=!1},actualizar:(e,r,i)=>{let a=Math.max(0,e);s.value=i,Ie(t,H.z,i),U+=(ge-U)*(a>0?1-Math.exp(-5.5*a):1),j.value.y+=(ye-j.value.y)*(1-Math.exp(-4*a)),N.visible=U>.01,N.visible&&N.position.set(0,-.74+U*1.02,0);let o=Te(),c=o*pe,l=Fe(H.z),u=n?.45:1;for(let e=0;e<3;e++){let t=V[e],n=je[e],i=he.includes(e);t.t+=a;let s=0,d=0;if(t.estado===`entra`){let e=Math.min(1,Math.max(0,t.t/.42));t.escalaLet=1-(1-e)**3+Math.sin(e*Math.PI)*.08,t.opacLet=Math.min(1,e*1.6),e>=1&&(t.estado=`quieto`)}else if(t.estado===`no`){let e=Math.max(0,1-t.t/.85);s=Math.sin(t.t*36)*.08*e*u,d=Math.sin(t.t*10)*.55*e,t.abreMeta=0,t.escalaLet+=((i?.92:1)-t.escalaLet)*(1-Math.exp(-10*a)),t.t>.9&&(t.estado=`quieto`)}else if(t.estado===`acierto`){t.abreMeta=1;let e=Math.min(1,t.t/.55);t.escalaLet=1+Math.sin(e*Math.PI)*.14,t.opacLet=Math.max(0,1-Math.max(0,(t.t-.55)/.5))}else t.estado===`sale`?(t.escalaLet+=(.72-t.escalaLet)*(1-Math.exp(-8*a)),t.opacLet=Math.max(0,1-t.t/.45),t.opacLet<=.01&&(t.estado=`oculto`)):t.estado===`quieto`&&(t.escalaLet+=((i?.9:me===e?1.08:1)-t.escalaLet)*(a>0?1-Math.exp(-10*a):1),t.opacLet=1);t.abre+=(t.abreMeta-t.abre)*(a>0?1-Math.exp(-6.5*a):1);let f=-t.abre*Math.PI*2.6+d;t.ruedaAng+=(f-t.ruedaAng)*(a>0?1-Math.exp(-10*a):1),D&&(Ne.set(n,-.94,.92),Pe.identity(),Re.set(1,1,1),W.compose(Ne,Pe,Re),D.setMatrixAt(e,W),D.setColorAt(e,i?Ce:we[e])),ne&&(Ne.set(n+s,-.92+t.abre*.94,.95),Pe.identity(),Re.set(1,1,1),W.compose(Ne,Pe,Re),ne.setMatrixAt(e,W)),O&&(Ne.set(n,.58,1.12),Pe.setFromEuler(Le.set(0,0,t.ruedaAng)),Re.set(1,1,1),W.compose(Ne,Pe,Re),O.setMatrixAt(e,W));let p=F[e];p.uFlujo.value=t.abre,p.malla.visible=t.abre>.03;let m=Ae(e),h=be&&t.estado!==`oculto`&&t.opacLet>.02;re&&(h?(Ne.set(m,-.25,.36),Pe.identity(),Re.set(o/2.25*t.escalaLet,(Ee()+c/2+.52)/2*t.escalaLet,1),W.compose(Ne,Pe,Re),re.setMatrixAt(e,W)):re.setMatrixAt(e,Ve));let g=B[e];if(g.raiz.visible=h,h){let n=H.y+Ee()+(me===e?.14:0);g.raiz.position.set(H.x+m,n,l+De),g.raiz.quaternion.copy(r.quaternion),t.estado===`no`?g.raiz.rotateZ(s*1.4):i&&g.raiz.rotateZ(-.05),g.raiz.scale.setScalar(t.escalaLet),g.hoja.scale.set(o,c,1),g.equis.scale.setScalar(o*.28),g.equis.position.set(o*.42,c*.38,.04),z.materiales[e].opacity=t.opacLet,g.equis.visible=i&&t.opacLet>.4}}D&&(D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0)),ne&&(ne.instanceMatrix.needsUpdate=!0),O&&(O.instanceMatrix.needsUpdate=!0),re&&(re.instanceMatrix.needsUpdate=!0)},disponer:()=>{R=!1,k.dispose(),D?.dispose(),ne?.dispose(),O?.dispose(),re?.dispose(),z.disponer();for(let e of i)e.dispose()}}}function $(e,t){let n=new f(t),r=new Float32Array(e.attributes.position.count*3);for(let t=0;t<e.attributes.position.count;t++)n.toArray(r,t*3);return e.setAttribute(`color`,new p(r,3)),e}function jt(e){return{surcos:e($(new c(4,.22,3).translate(0,.11,0),`#826142`)),mataFresa:e($(new N(.32,0).translate(0,.28,0),`#489e3c`)),mataPapa:e($(new N(.42,0).translate(0,.38,0),`#58a842`)),mataCebolla:e($(new u(.24,.85,6).translate(0,.42,0),`#56b248`)),bebedero:e($(new c(2.2,.65,.9).translate(0,.32,0),`#7a5233`)),fuente:e($(new x(.45,1.35,3,10).translate(0,1.5,0),`#a8a092`)),molino:e($(new c(2.6,2.5,2.4).translate(0,1.25,0),`#b69c7e`)),rueda:e($(new t(1.4,.16,8,16).rotateY(Math.PI*.5),`#6e492a`)),colibri:e($(new u(.09,.38,6).rotateX(Math.PI*.5),`#25a882`)),ala:e($(new T(.26,.12).translate(.13,0,0),`#4bdcb0`)),trucha:e($(new u(.12,.68,6).rotateX(-Math.PI*.5),`#72a8b8`)),rana:e($(new P(.16,8,6).translate(0,.14,0),`#4eb842`)),piedra:e($(new N(.46,0).scale(1.2,.6,1).translate(0,.2,0),`#7c807c`)),flor:e($(new P(.26,7,5).translate(0,.45,0),`#f26b8a`))}}function Mt(){let e=[],t=[],n=[],r=[];for(let i=0;i<10;i++){let a=i/10*Math.PI*2,o=Math.cos(a),s=Math.sin(a),c=e.length/3;for(let r=0;r<=9;r++){let i=r/9,a=.06+i*1.2,c=1.35*i-3.45*i*i,l=.035+i*.075;for(let r of[-1,1])e.push(o*a-s*l*r,c,s*a+o*l*r),t.push(o*.6,.8,s*.6),n.push((r+1)/2,1-i)}for(let e=0;e<9;e++){let t=c+e*2;r.push(t,t+2,t+1,t+1,t+2,t+3)}}let i=new v;return i.setAttribute(`position`,new A(e,3)),i.setAttribute(`normal`,new A(t,3)),i.setAttribute(`uv`,new A(n,2)),i.setIndex(r),i}function Nt(e){let t=g.clamp(e,0,1);if(t<=0)return 0;let n=t-1;return Math.max(0,1+2.70158*n*n*n+1.70158*n*n)}function Pt(e){let{camino:t,calidad:n}=e,r=e.calmado??!1,i=new C,o=[],s=e=>(o.push(e),e),c=s(_e(t,{roughness:.72,metalness:.03})),u=s(_e(t,{roughness:.68,metalness:.02,side:2})),f=s(_e(t,{roughness:.35,metalness:.2,side:2})),p=t=>s(new ee({uniforms:{...e.agua.uniforms},vertexShader:`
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
          ${Oe}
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
        `,transparent:!0,depthWrite:!1,side:2})),m=p(!1),h=p(!0),_=s(new T(1.75,.56).rotateX(-Math.PI*.5)),v=s(new y(1,20).rotateX(-Math.PI*.5)),b=s(new x(.1,.24,1.6,8,1,!0)),S=s(Mt()),w=jt(s),te=new Map,D=!0,ne=!1,O=[],re=new Map,k=new Map,A=[],j=(e,t)=>te.get(e)??t,M=(e,r,i=!0)=>{let a=new l(e,r);return a.frustumCulled=!1,a.receiveShadow=!0,a.castShadow=i&&n!==`baja`,a.castShadow&&(a.customDepthMaterial=t.sombra),a},ae=[],N=(e,r,i,a)=>{let o=new E(e,r,i);return o.instanceMatrix.setUsage(ie),o.frustumCulled=!1,o.receiveShadow=!0,o.castShadow=a&&n!==`baja`,o.castShadow&&(o.customDepthMaterial=t.sombra),ae.push(o),o},P=new d,F=new d,oe=new a,se=(e,t,n,r)=>{if(Math.abs(t-e.puesto)<1e-4&&(r===0||t<.02))return;e.puesto=t;let i=e.sitios.length;if(e.malla.visible=t>.004,e.malla.visible){for(let a=0;a<i;a++){let o=e.sitios[a],s=Math.max(.001,Nt((t-a/i*e.reparto)/e.dura));P.position.set(o.x,o.y,o.z),P.rotation.set(0,o.giro,r?Math.sin(n*2.4+a*.9)*.05*r:0),P.scale.setScalar(s),P.updateMatrix(),e.malla.setMatrixAt(a,P.matrix)}e.malla.instanceMatrix.needsUpdate=!0}},I=(e,a)=>{let o=k.get(e),s=re.get(e)??(o?o.u:0);o&&(o.raiz.removeFromParent(),o.vaca&&o.vaca.grupo.removeFromParent(),k.delete(e));let d=Me(e),p=e%2==0?1:-1,g=new C,y=e===8;g.position.set(d.x+(y?0:p*6.85),d.y,d.z-.55),g.rotation.y=y?0:-p*.32,i.add(g);let x={estacion:e,tipo:a,u:s,uSuave:s,raiz:g,lado:p,matas:null,rana:null,aguaDisco:null,vaca:null,vacaPosX:0,colibries:null,rueda:null,chorroMolino:null,truchas:null,platosAgua:[],chorroFuente:null};if(a===`fresas`||a===`papas`||a===`cebolla`){let e=M(j(`surcos`,w.surcos),c,!1);g.add(e);let t=a===`fresas`?j(`mata_fresa`,w.mataFresa):a===`papas`?j(`mata_papa`,w.mataPapa):j(`mata_cebolla`,w.mataCebolla),r=n===`baja`?3:4,i=[];for(let e=0;e<5;e++)for(let t=0;t<r;t++)i.push({x:-1.4+t*2.8/(r-1)+(e%2==0?.12:-.12),y:.16,z:-1.1+e*.55,giro:(e*1.3+t*2.1)%(Math.PI*2)});x.matas={malla:N(t,u,i.length,n===`alta`),sitios:i,reparto:.68,dura:.32,puesto:-1},g.add(x.matas.malla);let o=M(j(`rana`,w.rana),u,!1);o.position.set(-p*1.75,.04,1.25),o.scale.setScalar(.001),g.add(o),x.rana=o}else if(a===`bebedero`){let e=M(j(`bebedero`,w.bebedero),c,!0);g.add(e);let i=new l(_,m);i.position.set(0,.18,0),i.visible=!1,i.renderOrder=4,g.add(i),x.aguaDisco=i;let a=Se(`vaca`,{camino:t,calidad:n,calmado:r});A.push(a),a.grupo.position.set(p*2.9,0,.45),a.grupo.rotation.y=p>0?Math.PI*.55:-Math.PI*.55,g.add(a.grupo),x.vaca=a,x.vacaPosX=p*2.9}else if(a===`flores`){let e=M(j(`surcos`,w.surcos),c,!1);e.scale.set(.88,.75,.92),g.add(e);let t=j(`mata_mora`,w.flor),n=[];for(let e=0;e<14;e++){let t=e*2.4,r=.35+Math.sqrt(e/14)*1.35;n.push({x:Math.cos(t)*r,y:.12,z:Math.sin(t)*r*.78,giro:t})}x.matas={malla:N(t,u,n.length,!1),sitios:n,reparto:.55,dura:.35,puesto:-1},g.add(x.matas.malla),x.colibries={cuerpos:N(j(`colibri`,w.colibri),f,3,!1),alas:N(j(`colibri_ala`,w.ala),f,6,!1)},x.colibries.cuerpos.visible=x.colibries.alas.visible=!1,g.add(x.colibries.cuerpos,x.colibries.alas)}else if(a===`molino`){let e=M(j(`molino_agua`,w.molino),c,!0);g.add(e);let t=M(j(`molino_rueda`,w.rueda),c,!0);t.position.set(-p*1.48,1.38,.15),g.add(t),x.rueda=t;let n=new l(b,h);n.position.set(-p*1.48,2.35,-.35),n.scale.set(.85,.95,.85),n.visible=!1,n.renderOrder=5,g.add(n),x.chorroMolino=n}else if(a===`truchas`){let e=j(`piedra_laguna`,w.piedra),t=N(e,c,9,!1);for(let e=0;e<9;e++){let n=e/9*Math.PI*2;P.position.set(Math.cos(n)*2.05,-.12,Math.sin(n)*1.75),P.rotation.set(0,n+.5,0),P.scale.setScalar(.5+e%3*.12),P.updateMatrix(),t.setMatrixAt(e,P.matrix)}g.add(t);let n=new l(v,m);n.scale.set(1.85,1,1.55),n.position.set(0,.04,0),n.visible=!1,n.renderOrder=4,g.add(n),x.aguaDisco=n,x.truchas=N(j(`trucha`,w.trucha),f,3,!1),x.truchas.visible=!1,g.add(x.truchas);let r=M(j(`rana`,w.rana),u,!1);r.position.set(-1.55,.34,1.1),r.scale.setScalar(.001),g.add(r),x.rana=r}else{let e=M(j(`fuente`,w.fuente),c,!0);g.add(e);let t=[{y:2.52,r:.48},{y:1.62,r:.86},{y:.68,r:1.32}];for(let e=0;e<t.length;e++){let n=new l(v,m);n.position.set(0,t[e].y,0),n.scale.set(t[e].r,1,t[e].r),n.visible=!1,n.renderOrder=4,g.add(n),x.platosAgua.push(n)}let n=new l(S,h);n.position.set(0,2.95,0),n.visible=!1,n.renderOrder=5,g.add(n),x.chorroFuente=n}k.set(e,x)};return{grupo:i,listo:ve(ke).catch(()=>new Map).then(e=>{if(D){te=e,ne=!0;for(let e=0;e<O.length;e++)I(O[e].estacion,O[e].tipo);O.length=0}}),poner:(e,t)=>{if(!(e<0||e>=9)){if(ne)I(e,t);else{let n=O.findIndex(t=>t.estacion===e);n>=0?O[n].tipo=t:O.push({estacion:e,tipo:t})}}},crecer:(e,t)=>{let n=g.clamp(t,0,1);re.set(e,n);let r=k.get(e);r&&(r.u=n)},actualizar:(e,t,n)=>{let i=Math.max(0,e),a=r?.5:1;k.forEach(e=>{let o=Math.abs(e.estacion-n)<1.6;e.uSuave+=(e.u-e.uSuave)*(i>0?1-Math.exp(-5*i):1);let s=e.uSuave;if(e.tipo===`fresas`||e.tipo===`papas`||e.tipo===`cebolla`){if(e.matas&&se(e.matas,s,t,o?a:0),e.rana){let n=Nt((s-.58)/.3),r=n>.5?Math.max(0,Math.sin(t*3.1+e.estacion))**4*.42*a:0;e.rana.scale.setScalar(Math.max(.001,n)),e.rana.position.y=.04+r}}else if(e.tipo===`bebedero`){if(e.aguaDisco&&(e.aguaDisco.visible=s>.03,e.aguaDisco.position.y=.2+s*.34),e.vaca){let t=e.lado*g.lerp(2.9,1.38,U(.12,.65,s))-e.vacaPosX,n=i>0?Math.sign(t)*Math.min(Math.abs(t),1.45*i):t;e.vacaPosX+=n,e.vaca.grupo.position.x=e.vacaPosX;let r=i>0?Math.abs(n)/i:0,a=U(.62,.88,s)*+(r<.2);o&&e.vaca.actualizar(i,{vel:r,pasta:a})}}else if(e.tipo===`flores`){e.matas&&se(e.matas,s,t,o?a:0);let n=s>.28&&o,i=e.colibries;if(i&&(i.cuerpos.visible=i.alas.visible=n,n)){let e=U(.28,.58,s)*1.5;for(let n=0;n<3;n++){let o=n*2.15,s=.75+n*.38,c=t*.45+o,l=(Math.floor(c)+U(.6,1,c%1))*1.57+o,u=Math.cos(l)*s+Math.sin(t*1.4+o)*.14,d=Math.sin(l)*s*.8+Math.cos(t*1.2+o)*.14,f=1.25+n*.28+Math.sin(t*4.2+o)*.09*a;P.position.set(u,f,d),P.rotation.set(0,Math.atan2(-u,-d),0),P.scale.setScalar(e),P.updateMatrix(),i.cuerpos.setMatrixAt(n,P.matrix);let p=Math.sin(t*(r?18:42)+o)*.95;for(let e of[1,-1])F.position.set(.04*e,.04,0),F.rotation.set(0,0,p*e),F.scale.set(e,1,1),F.updateMatrix(),i.alas.setMatrixAt(n*2+(e>0?0:1),oe.multiplyMatrices(P.matrix,F.matrix))}i.cuerpos.instanceMatrix.needsUpdate=!0,i.alas.instanceMatrix.needsUpdate=!0}}else if(e.tipo===`molino`){if(e.chorroMolino&&(e.chorroMolino.visible=s>.08,e.chorroMolino.scale.set(.85*U(.08,.35,s),.95,.85*U(.08,.35,s))),e.rueda){let t=U(.12,.85,s)*(r?1.15:2.1);e.rueda.rotation.x+=t*i}}else if(e.tipo===`truchas`){if(e.aguaDisco){e.aguaDisco.visible=s>.04;let t=U(.04,.55,s);e.aguaDisco.scale.set(1.85*t,1,1.55*t),e.aguaDisco.position.y=.04+t*.14}if(e.truchas&&(e.truchas.visible=s>.38&&o,e.truchas.visible)){for(let n=0;n<3;n++){let r=(t*.55+n*.33)%1,i=t*.9+n*2.1,o=.65+n*.25,s=-.12,c=0;if(r<.42){let e=r/.42;s=.08+Math.sin(e*Math.PI)*1.25*a,c=(.5-e)*1.45}P.position.set(Math.cos(i)*o,s,Math.sin(i)*o*.85),P.rotation.set(c,-i,0,`YXZ`),P.scale.setScalar(1.25),P.updateMatrix(),P.rotation.order=`XYZ`,e.truchas.setMatrixAt(n,P.matrix)}e.truchas.instanceMatrix.needsUpdate=!0}if(e.rana){let n=Nt((s-.45)/.3),r=n>.5?Math.max(0,Math.sin(t*2.8+1.2))**5*.36*a:0;e.rana.scale.setScalar(Math.max(.001,n)),e.rana.position.y=.34+r}}else{let t=[[.05,.38],[.32,.68],[.6,.98]],n=[.48,.86,1.32];for(let r=0;r<e.platosAgua.length;r++){let i=U(t[r][0],t[r][1],s),a=e.platosAgua[r];a.visible=i>.02,a.scale.set(n[r]*i,1,n[r]*i)}if(e.chorroFuente){let t=U(.05,.45,s);e.chorroFuente.visible=t>.02,e.chorroFuente.scale.set(.3+.7*t,t,.3+.7*t)}}})},disponer:()=>{D=!1;for(let e=0;e<A.length;e++)A[e].disponer();A.length=0,k.clear(),i.clear(),ae.forEach(e=>e.dispose());for(let e of o)e.dispose()}}}var Ft={recta:[0,2],curva:[2,1],te:[1,2,3],cruz:[0,1,2,3],roca:[]},It=[0,1,0,-1],Lt=[-1,0,1,0];function Rt(e){return(e+2)%4}function zt(e,t){return(e+t)%4}function Bt(e,t){let n=Ft[e],r=(t%4+4)%4,i=[];for(let e=0;e<n.length;e++)i.push(zt(n[e],r));return i}function Vt(e,t){let n=Bt(e,t),r=0;for(let e=0;e<n.length;e++)r|=1<<n[e];return r}function Ht(e){return e===`recta`?1:e===`curva`||e===`te`?3:0}function Ut(e){let t=[`recta`,`curva`,`te`,`cruz`];for(let n=0;n<t.length;n++){let r=t[n];for(let t=0;t<4;t++){let n=t;if(Vt(r,n)===e)return{pieza:r,giro:n}}}return{pieza:`roca`,giro:0}}function Wt(e,t,n){if(n<=t)return t;let r=Math.min(.9999999,Math.max(0,e()));return t+Math.floor(r*(n-t+1))}function Gt(e,t){for(let n=e.length-1;n>0;n--){let r=Wt(t,0,n),i=e[n];e[n]=e[r],e[r]=i}return e}function Kt(e,t,n,r){return r<t?0:n>e?1:r>t?2:3}function qt(e,t){let n=Math.max(0,Math.min(5,Math.floor(e))),r=Math.max(0,Math.min(7,Math.floor(t)));return n===0?{columnas:2,filas:r<4?2:3,minGiros:r===0||r<4?1:2,maxGiros:r===0?1:3,dosSalidas:!1,permitirRoca:!1,permitirTe:!1,permitirCruz:!1,soloUnaLosa:r===0}:n===1||n===2?{columnas:3,filas:3,minGiros:r===0?2:3,maxGiros:r===0?3:6,dosSalidas:!1,permitirRoca:!0,permitirTe:!1,permitirCruz:!1,soloUnaLosa:!1}:n===3?{columnas:4,filas:r<4?3:4,minGiros:r===0?3:5,maxGiros:r===0?5:10,dosSalidas:!1,permitirRoca:!0,permitirTe:!1,permitirCruz:!0,soloUnaLosa:!1}:{columnas:4,filas:r<4?4:5,minGiros:r===0?4:5,maxGiros:r===0?6:10,dosSalidas:n===5&&r%2==1,permitirRoca:!0,permitirTe:!0,permitirCruz:!0,soloUnaLosa:!1}}function Jt(e){let t=0;for(let n=0;n<e.length;n++){if(e[n]===0)continue;let{pieza:r}=Ut(e[n]);t+=Ht(r)}return t}function Yt(e){let t=0;for(let n=0;n<e.length;n++)e[n]!==0&&t++;return t}function Xt(e,t,n,r,i,a){let o=e*t,s=(t,n)=>n*e+t,c=t=>{let n=Array(o).fill(0);for(let r=0;r<t.length;r++){let i=t[r],a=i%e,o=(i-a)/e,s=r===0?0:Kt(a,o,t[r-1]%e,Math.floor(t[r-1]/e)),c=r===t.length-1?2:Kt(a,o,t[r+1]%e,Math.floor(t[r+1]/e));n[i]=1<<s|1<<c}return n};for(let l=0;l<60;l++){let l=Wt(a,0,e-1),u=s(l,0),d=new Uint8Array(o);d[u]=1;let f=[u],p=0,m=null,h=l=>{if(p++,p>220)return!1;let u=l%e,g=(l-u)/e;if(g===t-1){let e=Jt(c(f)),s=o-f.length;if(e>=n&&s>=r&&f.length<=i&&(f.length>=t+1||a()<.45||n<=2))return m=f.slice(),!0}if(f.length>=i)return!1;let _=Gt([0,1,2,3],a);_.sort((e,t)=>(e===0)-+(t===0));for(let n=0;n<_.length;n++){let r=_[n],i=u+It[r],a=g+Lt[r];if(i<0||i>=e||a<0||a>=t)continue;let o=s(i,a);if(!d[o]&&!(a===0&&g>0&&e===2)){if(d[o]=1,f.push(o),h(o))return!0;f.pop(),d[o]=0}}return!1};if(h(u)&&m!==null){let t=m;return{entrada:l,salidas:[t[t.length-1]%e],mascaras:c(t)}}}let l=[];if(e===2&&t===2)n<=1?l.push(s(0,0),s(0,1)):l.push(s(0,0),s(1,0),s(1,1));else if(e===2&&t===3)l.push(s(0,0),s(1,0),s(1,1),s(0,1),s(0,2));else if(e===3&&t===3)l.push(s(0,0),s(1,0),s(1,1),s(2,1),s(2,2));else{l.push(s(0,0),s(1,0),s(1,1),s(2,1),s(3,1),s(3,2));for(let e=3;e<t;e++)l.push(s(3,e))}let u=l[l.length-1];return{entrada:l[0]%e,salidas:[u%e],mascaras:c(l)}}function Zt(e,t,n,r,i,a,o){let s=e*t,c=(t,n)=>n*e+t,l=new Uint8Array(s);l[n]=1;let u=[n],d=0,f=r%e,p=(r-f)/e,m=n=>{if(d++,d>160)return!1;if(n===r)return!0;if(u.length>=a)return!1;let s=n%e,h=(n-s)/e,g=[];for(let n=0;n<4;n++){let r=s+It[n],a=h+Lt[n];if(r<0||r>=e||a<0||a>=t)continue;let u=c(r,a);if(i[u]||l[u])continue;let d=Math.abs(r-f)+Math.abs(a-p);g.push({sig:u,dist:d,ruido:o()})}g.sort((e,t)=>e.dist-t.dist+(e.ruido-t.ruido)*2.2);for(let e=0;e<g.length;e++){let t=g[e].sig;if(l[t]=1,u.push(t),m(t))return!0;u.pop(),l[t]=0}return!1};return m(n)?u:null}function Qt(e,t,n,r){let i=e*t,a=(t,n)=>n*e+t,o=(t,n,r)=>{let a=Array(i).fill(0),o=t[t.length-1],s=o%e,c=(o-s)/e;for(let n=0;n<t.length;n++){let r=t[n],i=r%e,o=(r-i)/e,s=n===0?0:Kt(i,o,t[n-1]%e,Math.floor(t[n-1]/e));if(a[r]|=1<<s,n<t.length-1){let s=t[n+1],c=Kt(i,o,s%e,Math.floor(s/e));a[r]|=1<<c}}let l=n[0],u=r[0];a[o]|=1<<Kt(s,c,l%e,Math.floor(l/e)),a[o]|=1<<Kt(s,c,u%e,Math.floor(u/e));let d=t=>{for(let n=0;n<t.length;n++){let r=t[n],i=r%e,s=(r-i)/e,c=n===0?o:t[n-1],l=Kt(i,s,c%e,Math.floor(c/e)),u=n===t.length-1?2:Kt(i,s,t[n+1]%e,Math.floor(t[n+1]/e));a[r]=1<<l|1<<u}};d(n),d(r);let f=n[n.length-1]%e,p=r[r.length-1]%e,m=f<p?[f,p]:[p,f];return{entrada:t[0]%e,salidas:m,mascaras:a}};for(let s=0;s<90;s++){let s=Wt(r,0,e-1),c=Wt(r,0,e-1),l=Wt(r,1,t-2),u=a(c,l),d=a(s,0),f=new Uint8Array(i);for(let n=0;n<e;n++)f[a(n,t-1)]=1;let p=Zt(e,t,d,u,f,5,r);if(!p)continue;let m=Gt([0,1,2,3].slice(0,e),r),h=Math.min(m[0],m[1]),g=Math.max(m[0],m[1]),_=a(h,t-1),v=a(g,t-1),y=new Uint8Array(i);for(let e=0;e<p.length;e++)y[p[e]]=1;let b=[];for(let n=0;n<4;n++){let r=c+It[n],i=l+Lt[n];if(r<0||r>=e||i<0||i>=t)continue;let o=a(r,i);y[o]||b.push(o)}if(b.length<2)continue;Gt(b,r);let x=b[0],S=b[1];if(x%e>S%e){let e=x;x=S,S=e}let C=y.slice();S!==_&&(C[S]=1),C[v]=1;let w=Zt(e,t,x,_,C,6,r);if(!w)continue;let T=y.slice();for(let e=0;e<w.length;e++)T[w[e]]=1;if(T[S]||T[v])continue;let ee=Zt(e,t,S,v,T,6,r);if(!ee)continue;let E=o(p,w,ee),te=Yt(E.mascaras);if(Jt(E.mascaras)>=n&&i-te>=2)return E}let s=[a(1,0),a(1,1)],c=[];for(let e=1;e<t;e++)c.push(a(0,e));let l=[a(2,1)];for(let e=1;e<t;e++)l.push(a(3,e));return o(s,c,l)}function $t(e,t,n,r){let i=[];for(let n=0;n<e.length;n++)t[n]===-1&&i.push(n);if(i.length===0)return;Gt(i,r);let a=!1;for(let n=0;n<e.length;n++)if(t[n]!==-1&&e[n].pieza===`te`){a=!0;break}let o=0;if(n.permitirTe&&!a&&o<i.length){let t=i[o++];e[t].pieza=`te`,e[t].giro=Wt(r,0,3),e[t].fija=!1}if(n.permitirRoca&&o<i.length){let t=Math.min(i.length-o,n.columnas<=3?2:3),a=Wt(r,1,Math.max(1,t));for(let t=0;t<a&&o<i.length;t++){let t=i[o++];e[t].pieza=`roca`,e[t].giro=0,e[t].fija=!0}}let s=[`recta`,`curva`,`curva`];for(n.permitirTe&&s.push(`te`),n.permitirCruz&&s.push(`cruz`);o<i.length;){let t=i[o++],n=s[Wt(r,0,s.length-1)];e[t].pieza=n,e[t].giro=Wt(r,0,3),e[t].fija=!1}}function en(e,t,n){let{losas:r,solucion:i,entrada:a}=e,o=[],s=0;for(let e=0;e<r.length;e++){if(i[e]===-1)continue;r[e].fija=!1,r[e].giro=i[e];let t=Ht(r[e].pieza);t>0&&(o.push(e),s+=t)}let c=Math.min(t.minGiros,s),l=Math.min(t.maxGiros,s),u=e=>{for(let t=0;t<o.length;t++){let n=o[t],a=i[n],s=e.get(n)??0;r[n].giro=(a-s+4)%4,r[n].fija=!1}};for(let a=0;a<24;a++){let a=Wt(n,c,l),s=new Map,d=a,f=Gt(o.slice(),n);for(let e=0;e<f.length&&d>0;e++){let t=f[e];s.set(t,1),d--}let p=0;for(;d>0&&p<64;){p++;let e=f[Wt(n,0,f.length-1)],t=s.get(e)??0;t<Ht(r[e].pieza)&&(s.set(e,t+1),d--)}if(u(s),!nn(e).completo){if(t.soloUnaLosa)for(let e=0;e<o.length;e++){let t=o[e];(s.get(t)??0)===0&&(r[t].fija=!0)}return}for(let e=0;e<r.length;e++)i[e]===-1&&!r[e].fija&&(r[e].giro=(r[e].giro+1)%4)}let d=Math.max(1,c),f=new Map,p=d;if(i[a]!==-1){let e=r[a].pieza,t=i[a],n=Math.min(p,Ht(e)),o=0;for(let r=1;r<=n;r++)if(!(Vt(e,(t-r+4)%4)&1)){o=r;break}o===0&&n>0&&(o=1),o>0&&(f.set(a,o),p-=o)}for(let e=0;e<o.length&&p>0;e++){let t=o[e],n=f.get(t)??0,i=Ht(r[t].pieza),a=Math.min(p,i-n);a>0&&(f.set(t,n+a),p-=a)}u(f)}function tn(e,t,n){let r=qt(e,t),{columnas:i,filas:a}=r,o=i*a,s=r.permitirRoca||r.permitirTe?2:+!r.soloUnaLosa,c=r.soloUnaLosa?Math.min(3,o):Math.max(a+1,o-s),l=r.dosSalidas?Qt(i,a,r.maxGiros,n):Xt(i,a,r.maxGiros,s,c,n),u=Array(o),d=Array(o).fill(-1);for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*i+t,r=l.mascaras[n];if(r!==0){let{pieza:i,giro:a}=Ut(r);u[n]={col:t,fila:e,pieza:i,giro:a,fija:!1},d[n]=a}else u[n]={col:t,fila:e,pieza:`recta`,giro:0,fija:!1},d[n]=-1}$t(u,d,r,n);let f={columnas:i,filas:a,losas:u,entrada:l.entrada,salidas:l.salidas,solucion:d};return en(f,r,n),f}function nn(e){let{columnas:t,filas:n,losas:r,entrada:i,salidas:a}=e,o=[],s=a.map(()=>!1),c=[];if(i<0||i>=t||r.length===0)return{mojadas:o,llega:s,completo:!1,fugas:c};let l=i,u=r[l];if(!(Vt(u.pieza,u.giro)&1))return{mojadas:o,llega:s,completo:!1,fugas:c};let d=new Uint8Array(r.length);d[l]=1;let f=[{losa:l,entra:0,paso:1}],p=0;for(;p<f.length;){let e=f[p++],i=r[e.losa],l=Bt(i.pieza,i.giro),u=[];for(let o=0;o<l.length;o++){let p=l[o];if(p===e.entra)continue;if(u.push(p),i.fila===n-1&&p===2){let e=a.indexOf(i.col);if(e!==-1){s[e]=!0;continue}}let m=i.col+It[p],h=i.fila+Lt[p];if(m<0||m>=t||h<0||h>=n){c.push({losa:e.losa,lado:p});continue}let g=h*t+m,_=Rt(p);Vt(r[g].pieza,r[g].giro)&1<<_?d[g]||(d[g]=1,f.push({losa:g,entra:_,paso:e.paso+1})):c.push({losa:e.losa,lado:p})}o.push({losa:e.losa,entra:e.entra,sale:u,paso:e.paso})}return{mojadas:o,llega:s,completo:s.length>0&&s.every(Boolean)&&c.length===0,fugas:c}}function rn(e){if(nn(e).completo)return-1;let{columnas:t,filas:n,losas:r,entrada:i,solucion:a}=e,o=i;if(o>=0&&o<r.length&&a[o]!==-1){let e=new Uint8Array(r.length);e[o]=1;let i=[o],s=0;for(;s<i.length;){let o=i[s++],c=r[o],l=a[o];if(!c.fija&&Vt(c.pieza,c.giro)!==Vt(c.pieza,l))return o;let u=Bt(c.pieza,l);for(let o=0;o<u.length;o++){let s=u[o],l=c.col+It[s],d=c.fila+Lt[s];if(l<0||l>=t||d<0||d>=n)continue;let f=d*t+l;e[f]||a[f]===-1||Vt(r[f].pieza,a[f])&1<<Rt(s)&&(e[f]=1,i.push(f))}}}for(let e=0;e<r.length;e++){let t=a[e];if(!(t===-1||r[e].fija)&&Vt(r[e].pieza,r[e].giro)!==Vt(r[e].pieza,t))return e}return-1}var an=20,on=28,sn=16,cn=180,ln=.22,un=.35,dn=4,fn=[0,1,0,-1],pn=[-1,0,1,0];function mn(){let e=new c(1.94,W,1.94);e.translate(0,W*.5,0);let t=new f(`#9c9487`),n=new Float32Array(e.attributes.position.count*3);for(let r=0;r<e.attributes.position.count;r++)t.toArray(n,r*3);return e.setAttribute(`color`,new p(n,3)),e}function hn(e){let t=e===`roca`?new N(.68,0):new x(.32,.32,1.96,8,1,!0,0,Math.PI);e===`roca`?(t.scale(1.15,.72,1.05),t.translate(0,.42,0)):(t.rotateZ(Math.PI),t.rotateX(Math.PI*.5),t.translate(0,.32,0));let n=new f(e===`roca`?`#7a7e77`:`#8da34f`),r=new Float32Array(t.attributes.position.count*3);for(let e=0;e<t.attributes.position.count;e++)n.toArray(r,e*3);return t.setAttribute(`color`,new p(r,3)),t}function gn(){let e=new c(2.3,1.1,.9);e.translate(0,.55,0);let t=new f(`#7f7a72`),n=new Float32Array(e.attributes.position.count*3);for(let r=0;r<e.attributes.position.count;r++)t.toArray(n,r*3);return e.setAttribute(`color`,new p(n,3)),e}function _n(){let e=[],t=[],n=[];for(let n=0;n<=10;n++){let r=n/10,i=r,a=-r*r,o=.24*(1-r*.18);e.push(-o,a,i,o,a,i),t.push(0,r,1,r)}for(let e=0;e<10;e++){let t=e*2;n.push(t,t+2,t+1,t+1,t+2,t+3)}let r=new v;return r.setAttribute(`position`,new A(e,3)),r.setAttribute(`uv`,new A(t,2)),r.setIndex(n),r}function vn(t){let{camino:n,paisaje:r}=t,i=t.calmado??!1,o=new C,s=[],u=e=>(s.push(e),e),d=t.agua.uniforms.uTiempo,h=u(ce(`/texturas/aventura/roca.webp`,t.calidad===`alta`?8:2)),_=u(se(_e(n,{roughness:.78,metalness:.02}),h,.4,.8));_.color.setRGB(2.1,2,1.86);let b=u(_e(n,{roughness:.56,metalness:.04,side:2})),x=u(new c(1.94,1,1.94));x.translate(0,-.5,0);{let e=x.attributes.position.count,t=new Float32Array(e*3),n=new f(`#8e8679`),r=new f(`#666057`),i=new f;for(let a=0;a<e;a++){let e=x.attributes.position.getY(a);i.copy(r).lerp(n,e+1).toArray(t,a*3)}x.setAttribute(`color`,new p(t,3))}let w=new E(x,_,21);w.instanceMatrix.setUsage(ie),w.frustumCulled=!1,w.receiveShadow=!0,w.castShadow=t.calidad!==`baja`,w.castShadow&&(w.customDepthMaterial=n.sombra),w.count=0,o.add(w);let ne=u(mn()),k=u(gn()),A={recta:u(hn(`recta`)),curva:u(hn(`curva`)),te:u(hn(`te`)),cruz:u(hn(`cruz`)),roca:u(hn(`roca`))},j=null,N={recta:null,curva:null,te:null,cruz:null,roca:null},P=null,F=(e,r,i,a)=>{let s=new E(e,r,i);return s.instanceMatrix.setUsage(ie),s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=a&&t.calidad!==`baja`,s.castShadow&&(s.customDepthMaterial=n.sombra),s.count=0,o.add(s),s},oe=!0,R=ve(ke).catch(()=>new Map).then(e=>{oe&&(j=F(e.get(`losa`)??ne,_,an,!0),N.recta=F(e.get(`guadua_recta`)??A.recta,b,an,!0),N.curva=F(e.get(`guadua_curva`)??A.curva,b,an,!0),N.te=F(e.get(`guadua_te`)??A.te,b,an,!0),N.cruz=F(e.get(`guadua_cruz`)??A.cruz,b,an,!0),N.roca=F(e.get(`roca_losa`)??A.roca,_,an,!0),P=new l(e.get(`bocatoma`)??k,_),P.frustumCulled=!1,P.receiveShadow=!0,P.castShadow=t.calidad!==`baja`,P.castShadow&&(P.customDepthMaterial=n.sombra),P.visible=!1,o.add(P))}),le=u(new T(2,2,1,1).rotateX(-Math.PI*.5)),z=u(new O);z.index=le.index,z.setAttribute(`position`,le.attributes.position),z.setAttribute(`uv`,le.attributes.uv);let ue=new Float32Array(60),de=new Float32Array(an),B=new Float32Array(80),V=new Float32Array(an),H=new Float32Array(an),fe=new M(ue,3),pe=new M(de,1),me=new M(B,4),he=new M(V,1),ge=new M(H,1);for(let e of[fe,pe,me,he,ge])e.setUsage(ie);z.setAttribute(`aCentro`,fe),z.setAttribute(`aEntra`,pe),z.setAttribute(`aSale`,me),z.setAttribute(`aPaso`,he),z.setAttribute(`aNivel`,ge),z.instanceCount=0;let ye=u(new ee({uniforms:{...t.agua.uniforms},vertexShader:`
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
        ${Oe}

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
      `,transparent:!0,depthWrite:!1,side:2})),be=new l(z,ye);be.frustumCulled=!1,be.renderOrder=4,o.add(be);let xe=u(_n()),Se=u(new ee({uniforms:{...t.agua.uniforms},vertexShader:`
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
        ${Oe}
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
      `,transparent:!0,depthWrite:!1,side:2})),Ce=new E(xe,Se,on);Ce.instanceMatrix.setUsage(ie),Ce.frustumCulled=!1,Ce.renderOrder=5,Ce.count=0,o.add(Ce);let we=u(new y(.68,16).rotateX(-Math.PI*.5)),Te=u(new ee({uniforms:{uTiempo:d,uClara:{value:new f(r.agua.clara)},uProfunda:{value:new f(r.agua.profunda)},uEspuma:{value:new f(r.agua.espuma)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1})),Ee=new E(we,Te,sn);Ee.instanceMatrix.setUsage(ie),Ee.frustumCulled=!1,Ee.renderOrder=3,Ee.count=0,o.add(Ee);let De=u(new T(2.36,2.36).rotateX(-Math.PI*.5)),je=u(new ee({uniforms:{uTiempo:d},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:2})),Le=new l(De,je);Le.visible=!1,Le.renderOrder=6,o.add(Le);let Re=new Float32Array(540),ze=new Float32Array(540),Be=new Float32Array(cn),Ve=new Float32Array(cn),He=new Float32Array(cn),G=new Float32Array(cn),K=new Float32Array(cn),q=new Float32Array(cn),Ue=new Float32Array(cn),We=new Float32Array(cn),Ge=0,Ke=0,qe=u(new v),Je=new p(Re,3),Ye=new p(ze,3),Xe=new p(Be,1),Ze=new p(Ve,1);for(let e of[Je,Ye,Xe,Ze])e.setUsage(ie);qe.setAttribute(`position`,Je),qe.setAttribute(`aColor`,Ye),qe.setAttribute(`aTam`,Xe),qe.setAttribute(`aOp`,Ze);let Qe=u(new ee({vertexShader:`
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
      `,transparent:!0,depthWrite:!1})),$e=new re(qe,Qe);$e.frustumCulled=!1,$e.renderOrder=7,$e.visible=!1,o.add($e);let et=new f,tt=(e,t,n,r,i,a,o,s,c,l)=>{let u=Ge;Ge=(Ge+1)%cn,q[u]<=0&&Ke++,Re[u*3]=e,Re[u*3+1]=t,Re[u*3+2]=n,He[u]=r,G[u]=i,K[u]=a,q[u]=o,Ue[u]=o,Be[u]=s,Ve[u]=.84,We[u]=c,et.set(l),ze[u*3]=et.r,ze[u*3+1]=et.g,ze[u*3+2]=et.b,$e.visible=!0},nt=(e,n,r)=>{let i=t.calidad===`baja`?5:10;for(let t=0;t<i;t++){let a=t/i*Math.PI*2+Math.random()*.4,o=.8+Math.random()*.9;tt(e+Math.cos(a)*.72,n+.08,r+Math.sin(a)*.72,Math.cos(a)*o,.55+Math.random()*.55,Math.sin(a)*o,.48+Math.random()*.22,.34+Math.random()*.2,1.2,`#d9ccb2`)}},rt=(e,n,i)=>{t.calidad===`baja`&&Math.random()>.4||tt(e+(Math.random()-.5)*.28,n+.05,i+(Math.random()-.5)*.28,(Math.random()-.5)*1.4,1.1+Math.random()*1.4,(Math.random()-.5)*1.4,.34+Math.random()*.2,.16+Math.random()*.1,9.6,Math.random()>.45?r.agua.espuma:r.agua.clara)},J=null,it=new m,at={mojadas:[],llega:[],completo:!1,fugas:[]},ot=0,st=0,ct=!1,lt=!1,ut=null,dt=-1,ft=0,Y=Array.from({length:an},()=>({tx:0,ty:0,tz:0,angActual:0,angIni:0,angFin:0,tGiro:0,girando:!1,polvoHecho:!0,entra:-1,sale0:0,sale1:0,sale2:0,sale3:0,paso:0,nivel:0,mojadaAviso:!1,conectada:!1})),X=Array.from({length:sn},()=>({activo:!1,regando:!1,x:0,y:0,z:0,nivel:0})),pt={alMojar:()=>{},alCompletar:()=>{}},Z=e=>{if(!J)return;at=nn(J);let t=Math.min(an,J.losas.length);for(let e=0;e<t;e++)Y[e].conectada=!1;st=0;for(let e=0;e<at.mojadas.length;e++){let n=at.mojadas[e];if(n.losa<0||n.losa>=t)continue;let r=Y[n.losa];r.conectada=!0,r.entra=n.entra,r.sale0=+!!n.sale.includes(0),r.sale1=+!!n.sale.includes(1),r.sale2=+!!n.sale.includes(2),r.sale3=+!!n.sale.includes(3),r.paso=n.paso,n.paso>st&&(st=n.paso)}if(e!==void 0){ot=Math.min(ot,e);for(let n=0;n<t;n++)Y[n].conectada&&Y[n].paso>=e&&(Y[n].mojadaAviso=!1)}at.completo||(ct=!1,lt=!1)},mt=(e,t)=>{J=e,Me(t,it),Ie(n,it.z),ot=0,ct=!1,lt=!1,ut=null,dt=-1,Le.visible=!1;let r=Math.min(an,e.losas.length);for(let t=0;t<r;t++){let n=e.losas[t],r=Y[t];r.tx=it.x+(n.col-(e.columnas-1)*.5)*2,r.ty=Ne(it.y,n.fila,e.filas),r.tz=Pe(it.z,n.fila,e.filas);let i=-n.giro*(Math.PI*.5);r.angActual=i,r.angIni=i,r.angFin=i,r.tGiro=0,r.girando=!1,r.polvoHecho=!0,r.entra=-1,r.sale0=0,r.sale1=0,r.sale2=0,r.sale3=0,r.paso=0,r.nivel=0,r.mojadaAviso=!1,r.conectada=!1}for(let e=0;e<sn;e++)X[e].activo=!1,X[e].regando=!1,X[e].nivel=0;Z(0)},ht=e=>{if(!J||e<0||e>=J.losas.length)return!1;let t=J.losas[e];if(t.fija||t.pieza===`roca`)return!1;let n=Y[e],r=n.conectada?n.paso:st+1;return t.giro=(t.giro+1)%4,n.angIni=n.angActual,n.angFin-=Math.PI*.5,n.tGiro=0,n.girando=!0,n.polvoHecho=!1,dt===e&&(dt=-1),Z(r),!0},gt=new D,_t=new te,vt=new e(new m(0,1,0),0),yt=new m,bt=new a,xt=new m,Q=new S,St=new ae,Ct=new m,wt=new f(`#c8d1c2`),Tt=new f(`#ffffff`),Et=new f(`#fff1c7`),Dt=(e,t,n)=>{if(!J)return-1;_t.set(e,t),gt.setFromCamera(_t,n);let r=Math.min(an,J.losas.length),i=-1,a=1/0,o=-1,s=1.38;for(let e=0;e<r;e++){let t=Y[e];if(vt.constant=-(t.ty+W),!gt.ray.intersectPlane(vt,yt))continue;let n=Math.abs(yt.x-t.tx),r=Math.abs(yt.z-t.tz),c=Math.hypot(n,r);n<=1.04&&r<=1.04?c<a&&(a=c,i=e):c<s&&(s=c,o=e)}return i>=0?i:o},Ot=(e,t,n)=>{for(let t=0;t<sn;t++){let r=X[t];if(r.activo&&Math.hypot(r.x-e,r.z-n)<.7){r.regando=!0;return}}for(let r=0;r<sn;r++){let i=X[r];if(!i.activo){i.activo=!0,i.regando=!0,i.x=e,i.y=t,i.z=n,i.nivel=.15;return}}};return{grupo:o,listo:R,congelar:()=>{let e=new C,t=[],n=(n,r)=>{if(n.length===0)return;let i=new l(L(n),r);t.push(i.geometry),i.receiveShadow=!0,e.add(i)},r=[...I(w),...I(j),...I(N.roca)];if(P?.visible&&(P.updateMatrixWorld(),r.push({geo:P.geometry,m:P.matrixWorld.clone()})),n(r,_),n([...I(N.recta),...I(N.curva),...I(N.te),...I(N.cruz)],b),z.instanceCount>0){let t=new O;t.setIndex(z.index);for(let e of Object.keys(z.attributes)){let n=z.attributes[e];t.setAttribute(e,n instanceof M?n.clone():n)}t.instanceCount=z.instanceCount;let n=new l(t,ye);n.frustumCulled=!1,n.renderOrder=be.renderOrder,e.add(n)}if(Ce.count>0){let n=new E(Ce.geometry,Ce.material,Ce.count),r=new a;for(let e=0;e<Ce.count;e++)Ce.getMatrixAt(e,r),n.setMatrixAt(e,r);n.renderOrder=Ce.renderOrder,t.push(n),e.add(n)}return{grupo:e,disponer:()=>{e.removeFromParent(),t.forEach(e=>e.dispose())}}},sitio:(e,t)=>t.set(Y[e]?.tx??0,(Y[e]?.ty??0)+W,Y[e]?.tz??0),poner:mt,bajo:Dt,girar:ht,marcar:e=>{ut=e},sugerir:e=>{dt=e},actualizar:(e,r)=>{let a=Math.max(0,e);if(d.value=r,!J)return;Ie(n,it.z,r);let o=Math.min(an,J.losas.length),s=st+1.15;ot<s&&(ot=Math.min(s,ot+dn*a));let c=0,l=0,u=0,f=0,p=0,m=0,h=0,_=0,v=it.x+(J.entrada-(J.columnas-1)*.5)*2,y=Ne(it.y,0,J.filas),b=Pe(it.z,0,J.filas);P&&(P.visible=!0,P.position.set(v,y,b-1.48)),y-it.y>.05&&(xt.set(v,y+.05,b-1.34),Q.identity(),Ct.set(1.2,y-it.y+.3,.36),bt.compose(xt,Q,Ct),w.setMatrixAt(c++,bt)),_<on&&(xt.set(v,y+W+.36,b-1.18),Q.identity(),Ct.set(1.05,.22,.36),bt.compose(xt,Q,Ct),Ce.setMatrixAt(_++,bt)),ft-=a;let x=ft<=0;x&&(ft=t.calidad===`baja`?.14:.065);for(let e=0;e<o;e++){let t=J.losas[e],n=Y[e],o=0,s=0,d=0;if(n.girando){if(n.tGiro+=a/ln,n.tGiro>=1)n.tGiro=1,n.girando=!1,n.angActual=n.angFin,n.polvoHecho||(n.polvoHecho=!0,nt(n.tx,n.ty,n.tz));else{let e=n.tGiro,t=1-(1-e)**3,r=Math.sin(e*Math.PI)*.18+(e>.78?Math.sin((e-.78)/.22*Math.PI)*.025:0);n.angActual=n.angIni+(n.angFin-n.angIni)*t,o=r,!n.polvoHecho&&e>=.86&&(n.polvoHecho=!0,nt(n.tx,n.ty,n.tz))}}else if(dt===e&&!t.fija){let e=i?.03:.075;d=Math.sin(r*5.2)*e,s=Math.cos(r*4.4)*e*.5,o=(Math.sin(r*5.2)*.5+.5)*(i?.02:.05)}if(n.conectada&&!n.girando){let e=g.clamp(ot-n.paso,0,1);e>n.nivel?n.nivel=Math.min(e,n.nivel+dn*a):e<n.nivel&&(n.nivel=Math.max(e,n.nivel-a/un)),!n.mojadaAviso&&n.nivel>=.25&&(n.mojadaAviso=!0,pt.alMojar(n.paso))}else n.nivel=Math.max(0,n.nivel-a/un),n.nivel<=.001&&(n.entra=-1);let v=n.ty-it.y;if(v>.05&&(xt.set(n.tx,n.ty+.02,n.tz),Q.identity(),Ct.set(1,v+.18,1),bt.compose(xt,Q,Ct),w.setMatrixAt(c++,bt)),xt.set(n.tx,n.ty+o,n.tz),Q.setFromEuler(St.set(s,n.angActual,d,`YXZ`)),Ct.setScalar(1),bt.compose(xt,Q,Ct),j&&(j.setMatrixAt(e,bt),j.setColorAt(e,t.fija?wt:dt===e?Et:Tt)),xt.set(n.tx,n.ty+o+W,n.tz),bt.compose(xt,Q,Ct),t.pieza===`recta`&&N.recta?N.recta.setMatrixAt(l++,bt):t.pieza===`curva`&&N.curva?N.curva.setMatrixAt(u++,bt):t.pieza===`te`&&N.te?N.te.setMatrixAt(f++,bt):t.pieza===`cruz`&&N.cruz?N.cruz.setMatrixAt(p++,bt):t.pieza===`roca`&&N.roca&&N.roca.setMatrixAt(m++,bt),n.nivel>.004&&n.entra>=0&&!n.girando&&(ue[h*3]=n.tx,ue[h*3+1]=n.ty+W+.19,ue[h*3+2]=n.tz,de[h]=n.entra,B[h*4]=n.sale0,B[h*4+1]=n.sale1,B[h*4+2]=n.sale2,B[h*4+3]=n.sale3,V[h]=n.paso,H[h]=n.nivel,h++,n.sale2>.5&&n.nivel>=.92&&_<on)){let e=t.fila===J.filas-1,r=e?Math.max(.55,Fe(it.z)-.72-(n.tz+.96)):.34,i=e?.56:Ae;xt.set(n.tx,n.ty+W+.19,n.tz+.95),Q.identity(),Ct.set(1,i,r),bt.compose(xt,Q,Ct),Ce.setMatrixAt(_++,bt),x&&rt(n.tx,n.ty+W+.19-i,n.tz+.95+r)}}for(let e=0;e<sn;e++)X[e].regando=!1;for(let e=0;e<at.fugas.length;e++){let t=at.fugas[e];if(t.losa<0||t.losa>=o)continue;let n=Y[t.losa];if(n.girando||n.nivel<.88)continue;let r=fn[t.lado],i=pn[t.lado],a=n.tx+r*.98,s=n.ty+W+.18,c=n.tz+i*.98,l=Math.max(.45,s-it.y);if(_<on){let e=Math.atan2(r,i);xt.set(a,s,c),Q.setFromEuler(St.set(0,e,0)),Ct.set(.88,l,.55),bt.compose(xt,Q,Ct),Ce.setMatrixAt(_++,bt)}let u=a+r*.55,d=c+i*.55;Ot(u,it.y+.04,d),x&&rt(u,it.y+.08,d)}let S=0;for(let e=0;e<sn;e++){let t=X[e];if(t.activo){if(t.regando)t.nivel=Math.min(1,t.nivel+a*1.4);else if(t.nivel=Math.max(0,t.nivel-a*.78),t.nivel<=.01){t.activo=!1;continue}xt.set(t.x,t.y,t.z),Q.identity(),Ct.setScalar(U(0,1,t.nivel)),bt.compose(xt,Q,Ct),Ee.setMatrixAt(S++,bt)}}if(at.completo&&!ct){let e=J.salidas.length>0;for(let t=0;t<J.salidas.length;t++){let n=J.salidas[t],r=(J.filas-1)*J.columnas+n;if(r<0||r>=o||Y[r].nivel<.98){e=!1;break}}e&&(ct=!0,lt||(lt=!0,pt.alCompletar()))}if(ut!==null&&ut>=0&&ut<o){let e=Y[ut];Le.visible=!0,Le.position.set(e.tx,e.ty+W+.05,e.tz)}else Le.visible=!1;let C=(e,t,n=!1)=>{e&&(e.count=t,e.visible=t>0,t>0&&(e.instanceMatrix.needsUpdate=!0,n&&e.instanceColor&&(e.instanceColor.needsUpdate=!0)))};if(C(w,c),C(j,o,!0),C(N.recta,l),C(N.curva,u),C(N.te,f),C(N.cruz,p),C(N.roca,m),C(Ce,_),C(Ee,S),z.instanceCount=h,be.visible=h>0,h>0&&(fe.needsUpdate=!0,pe.needsUpdate=!0,me.needsUpdate=!0,he.needsUpdate=!0,ge.needsUpdate=!0),Ke>0){let e=0;for(let t=0;t<cn;t++){if(q[t]<=0)continue;if(q[t]-=a,q[t]<=0){q[t]=0,Ve[t]=0;continue}e++;let n=1-q[t]/Ue[t];G[t]-=We[t]*a,Re[t*3]+=He[t]*a,Re[t*3+1]+=G[t]*a,Re[t*3+2]+=K[t]*a,Ve[t]=.84*(1-n*n)}Ke=e,$e.visible=Ke>0,Je.needsUpdate=!0,Ye.needsUpdate=!0,Xe.needsUpdate=!0,Ze.needsUpdate=!0}},get corrio(){return ct},avisos:pt,salir:()=>{J=null,ut=null,dt=-1,ct=!1,Le.visible=!1,P&&(P.visible=!1),w.count=0,w.visible=!1,j&&(j.count=0,j.visible=!1);for(let e of[`recta`,`curva`,`te`,`cruz`,`roca`]){let t=N[e];t&&(t.count=0,t.visible=!1)}Ce.count=0,Ce.visible=!1,Ee.count=0,Ee.visible=!1,z.instanceCount=0,be.visible=!1},disponer:()=>{oe=!1,w.dispose(),j?.dispose();for(let e of[`recta`,`curva`,`te`,`cruz`,`roca`])N[e]?.dispose();Ce.dispose(),Ee.dispose();for(let e of s)e.dispose()}}}var yn=[[6],[2,5],[0,3,6],[0,2,4,6],[0,1,3,5,7],[0,1,3,4,6,7],[0,1,2,3,5,6,7],[0,1,2,3,4,5,6,7]],bn=[`truchas`,`flores`,`papas`,`fresas`,`cebolla`,`bebedero`,`flores`,`molino`,`fuente`],xn=[`goma`,`cuadrito`,`renglon`,`postal`],Sn=[[-2.3,2.5],[-3.9,1.1],[4.3,1.4]],Cn=[`quebrada`,`pajaros`,`madera`,`borde`,`arpa`,`no`,`chapuzon-1`,`chapuzon-2`,`aplausos`,`celebran-1`,`vaca-1`,`gallo`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],wn=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Tn=[`#ffd23f`,...ue,`#7ddc6f`,`#ff9ec4`],En=new m(0,1,0),Dn=e=>e%2==0?1:-1;function On(e,t,n){let r=((t-e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return r>Math.PI&&(r-=Math.PI*2),e+r*Math.min(1,n)}function kn(e,t){let n=0,r=Ke(e,t,0);for(let i=1;i<=16;i++){let a=Ke(e,t,i/16);n+=Math.hypot(a.x-r.x,a.z-r.z),r=a}return Math.max(8,n)}function An(e,t){let{datos:n,avisos:r,calmado:i}=t,a=z(n.grado),o=ze(t.paisaje.id),s=me(e,{paisaje:o,calidad:t.calidad,alPerderse:r.alPerderse}),{escena:c,camara:l,sol:u,renderer:d}=s,f=c.fog;f.near=60,f.far=240,Object.assign(u.shadow.camera,{left:-34,right:34,top:28,bottom:-28,near:10,far:148}),u.shadow.camera.updateProjectionMatrix();let p=pe.clone(),h=new m().crossVectors(En,p).normalize(),v=new m().crossVectors(p,h).normalize(),y=ye(),b=De(o,t.calidad,{value:0}),x=fe(y,o,t.calidad),S=$e({paisaje:o,agua:b,calidad:t.calidad,calmado:i}),C=vn({camino:y,paisaje:o,agua:b,calidad:t.calidad,calmado:i}),w=t.calidad===`baja`?1:d.capabilities.getMaxAnisotropy(),T=At({camino:y,agua:b,calidad:t.calidad,aniso:w,calmado:i}),ee=Pt({camino:y,agua:b,calidad:t.calidad,calmado:i}),E=ct({camino:y,calidad:t.calidad,calmado:i,nivel:a}),te=he(y,t.calidad),D=H({camino:y,calidad:t.calidad,calmado:i}),ne=D.poner(t.piloto);c.add(x.grupo,S.grupo,C.grupo,T.grupo,ee.grupo,E.grupo,D.grupo,te.puntos);let O=V(),re=null,ie=null,k=e=>{re?.detener(),ie?.detener(),re=e?O.bucle(`quebrada`,.05):null,ie=e?O.bucle(`pajaros`,.1):null},A=!0,j=Promise.all([b.listo,x.listo,S.listo,C.listo,T.listo,ee.listo,E.listo,ne,O.cargar(Cn).catch(()=>void 0)]).then(()=>void 0),M=!1,ae=!1,N=`salida`,P=0,F=0,oe=!1,se=[],I=[],ce=0,L=0,R=tn(a,0,ge(n.id.length*97+1)),le=null,_e=0,ve=0,U=0,be=!1,xe=0,Se=0,Te=null,Ee=[],Oe=null,ke=null,Ae=!1,W=0,Ne=!1,Pe=!1,Le=!1,Re=0,Be=!1,Ve=!1,He=0,G=0,K=0,q=0,Ue=9,Ge=0,Ke=0,qe=0,Je=0,Ye=0,Xe=0,Ze=[],Qe=[],et=[],tt=[],nt=[],rt=[],J=!1,it=!1,at=0,ot=0,st=0,ut=4,dt=Math.PI,ft=new m,Y=new m,X=new m,pt=new m,Z=new m,mt=Me(0),ht=Me(0),gt=new m,_t=new m,yt=()=>l.aspect<1,St=()=>{let t=e.clientWidth||390,n=e.clientHeight||700;return(t<n?t*.31:Math.min(t*.24,n*.44))*s.nitidez()},Ct=(e,t,n)=>te.confeti(e.x,e.y,-e.z,t,n),wt=(e,t,n,r=Math.PI,i=0)=>{ot=e,st=t,ut=n,dt=r,at=i,it=!0,i<=0&&D.soltar()},Tt=e=>{N=e,F=0},Et=`salida`,Dt=0,Ot=R,kt=lt(),$=lt(),jt=lt(),Mt=new m,Nt=new m,Ft=new m,It=new m,Lt=0,Rt=0,zt={estacion:0,columnas:3,filas:3,letreros:T.medidas(),lado:1},Bt=()=>N===`lee`||N===`pregunta`||N===`cruce`||N===`vuelve`||N===`riego`,Vt=(e,t,n,r,i)=>{if(e===`balsa`){let e=E.momento.x,t=E.momento.z+r;xt(e,(We(e,t-4)+We(e,t)+We(e,t+4))/3+.13,t,E.xAdelante(8),l.aspect,i)}else zt.estacion=t,zt.columnas=n.columnas,zt.filas=n.filas,zt.letreros=T.medidas(),zt.lado=Dn(t),bt(e,zt,l.aspect,Bt()?Ye:0,i)},Ht=(e,t=L,n=R)=>{if(e===Et&&t===Dt&&n===Ot)return;let r=1/60;Vt(Et,Dt,Ot,0,$),Vt(Et,Dt,Ot,Et===`balsa`?E.momento.vel*r:0,jt),Mt.add($.p),Nt.add($.m),Lt+=$.fov,Ft.addScaledVector(jt.p,1/r).addScaledVector($.p,-1/r),It.addScaledVector(jt.m,1/r).addScaledVector($.m,-1/r),Et=e,Dt=t,Ot=n,Vt(Et,Dt,Ot,0,$),Vt(Et,Dt,Ot,Et===`balsa`?E.momento.vel*r:0,jt),Mt.sub($.p),Nt.sub($.m),Lt-=$.fov,Ft.addScaledVector(jt.p,-1/r).addScaledVector($.p,1/r),It.addScaledVector(jt.m,-1/r).addScaledVector($.m,1/r)},Ut=e=>{Vt(Et,Dt,Ot,0,$),e(),Vt(Et,Dt,Ot,0,jt),Mt.add($.p).sub(jt.p),Nt.add($.m).sub(jt.m),Lt+=$.fov-jt.fov},Wt=(e,t,n)=>{Et=e,Dt=t,Ot=n,Mt.set(0,0,0),Nt.set(0,0,0),Ft.set(0,0,0),It.set(0,0,0),Lt=0,Rt=0},Gt=(e,t,n,r)=>{let i=Math.exp(-n*r);for(let a of[`x`,`y`,`z`]){let o=t[a]+n*e[a];t[a]=(t[a]-n*o*r)*i,e[a]=(e[a]+o*r)*i}},Kt=(e,t=!1)=>{N===`balsa`?ht.set(E.momento.x,E.momento.suelo,E.momento.z):Me(L,ht),t?mt.copy(ht):mt.lerp(ht,1-Math.exp(-3*e)),gt.set(mt.x,mt.y,mt.z-6);let n=Math.round(gt.dot(h)/.05)*.05,r=Math.round(gt.dot(v)/.05)*.05,i=gt.dot(p);u.target.position.set(0,0,0).addScaledVector(h,n).addScaledVector(v,r).addScaledVector(p,i),u.position.copy(u.target.position).addScaledVector(pe,72),u.target.updateMatrixWorld(),x.grupo.position.copy(mt),Ie(y,mt.z,P)},qt=e=>{let t=Et===`fin`?1.5:Et===`riego`?2.2:Et===`pregunta`?3:2.6;Gt(Mt,Ft,t,e),Gt(Nt,It,t*1.15,e);let n=Rt+t*Lt,r=Math.exp(-t*e);Rt=(Rt-t*n*e)*r,Lt=(Lt+n*e)*r,Vt(Et,Dt,Ot,0,kt),l.position.copy(kt.p).add(Mt),X.copy(kt.m).add(Nt);let i=g.clamp(kt.fov+Lt,28,86);Math.abs(l.fov-i)>.02&&(l.fov=i,l.updateProjectionMatrix()),l.lookAt(X),l.updateMatrixWorld()},Jt=()=>{let e=s.calidad(),t=e===`alta`?1/0:e===`media`?3:1;for(;nt.length>t;){let e=nt.shift();e&&(e.tab.disponer(),e.comp.disponer())}},Yt=s.alCambiarCalidad(e=>{S.cambiarCalidad(e),x.cambiarCalidad(e),te.cambiarCalidad(e),Jt()}),Xt=e=>{le=e,C.marcar(e)},Zt=()=>{let e=rn(R);if(e>=0)return e;for(let e=0;e<R.losas.length;e++){let t=R.losas[e];if(!t.fija&&t.pieza!==`roca`)return e}return-1},Qt=e=>{N!==`tablero`||e<0||e>=R.losas.length||(_e=0,C.girar(e)?O.sonar(`madera`,{volumen:.5,tono:.9+Math.random()*.25})||B.sonarCambioCarril():(C.sugerir(e),O.sonar(`borde`,{volumen:.25})||B.sonarReboteBum()))},$t=(e,t)=>{if(N!==`tablero`)return;if(_e=0,le===null){let e=Zt();e>=0&&(Xt(e),B.sonarCambioCarril());return}let{columnas:n,filas:r,losas:i}=R,a=le%n,o=Math.floor(le/n);for(;a+=e,o+=t,!(a<0||a>=n||o<0||o>=r);){let e=o*n+a,t=i[e];if(!t.fija&&t.pieza!==`roca`){Xt(e),B.sonarCambioCarril();return}}},en=e=>{e!==Oe&&(Oe=e,T.marcar(e),r.alCarril(e))},nn=e=>{if(N!==`pregunta`||ke!==null)return;let t=Oe===null?e>0?-1:3:Oe;Oe===null&&!Ee.includes(1)&&(t=1-e);for(let n=0;n<3&&(t=(t+e+3)%3,Ee.includes(t));n++);Ee.includes(t)||(en(t),B.sonarCambioCarril())},an=e=>{if(N!==`pregunta`||ke!==null||Ee.includes(e))return;ke=e,en(e),r.alElegir(e),Me(L,Z);let t=Z.x+je[e],n=Fe(Z.z)+2.15,i=Math.hypot(t-D.grupo.position.x,n-D.grupo.position.z);wt(t,n,Math.max(4.5,i/.7),0,0),Ae=!1,W=0,Ne=!1,Tt(`cruce`)},on=()=>{Xt(null),Me(L,Z);let e=R.salidas[0]??0;xe=Z.x+(e-(R.columnas-1)/2)*2,O.sonar(`chapuzon-1`,{volumen:.35})||B.sonarCruceRioRally(),Tt(`llena`)},sn=()=>{Pe=!1,Le=!1;let e=se[ce+1];e&&Qe.push({estacion:L,t:0,largo:kn(se[ce],e),u:0}),Tt(`riego`)},cn=()=>{let e=C.congelar(),t=T.congelar();if(c.add(e.grupo,t.grupo),nt.push({tab:e,comp:t}),Jt(),T.ocultar(),ce+1<I.length){let e=se[ce+1].estacion;C.poner(I[ce+1],e),T.estacion(e),T.grupo.visible=!0}else{C.salir(),T.grupo.visible=!1,J=!0;for(let e=0;e<rt.length;e++)rt[e].grupo.visible=!0}et.length=0;let n=se[ce+1]?.estacion??Q;for(let e=L+1;e<n;e++)Me(e,Z),et.push({estacion:e,x:Z.x,z:Z.z,iniciada:!1});it=!1,at=0,D.soltar(),ft.copy(D.grupo.position),Ht(`balsa`),Tt(`monta`)};C.avisos.alMojar=e=>{N===`tablero`&&(O.sonar(wn[e%5],{volumen:.35})||B.sonarColeccionableParamo(!0))},C.avisos.alCompletar=()=>{N===`tablero`&&on()},E.avisos.alRecoger=(e,t,n)=>{K++,G=Math.min(100,G+4),q=Ue<1.2?Math.min(wn.length-1,q+1):0,Ue=0,O.sonar(wn[q],{volumen:.42})||B.sonarColeccionableParamo(!0),q===wn.length-1&&(q=0),te.salpicar(e,t,-n,5,[`#ffffff`,`#9be2ff`])},E.avisos.alCaer=e=>{O.sonar(`chapuzon-1`,{volumen:.24+e*.24})||B.sonarAterrizajeRally(e)},E.avisos.alSalpicar=(e,t,n)=>{te.salpicar(e,t,-n,6,`#ffffff`)};let ln=()=>{for(let e=0;e<rt.length;e++)rt[e].grupo.removeFromParent(),rt[e].disponer();rt.length=0,J=!1},un=e=>{M=!0;let r=yn[g.clamp(Math.round(e),1,8)-1],o=ge(n.id.length*97+Math.floor(Math.random()*9973)+1);I=[],se=[];for(let e=0;e<r.length;e++){let t=r[e],n=tn(a,e,o);I.push(n),Me(t,Z),se.push({estacion:t,x:Z.x+(n.entrada-(n.columnas-1)/2)*2,z:Z.z-n.filas-1.2})}Me(Q,Z),se.push({estacion:Q,x:Z.x,z:Z.z-5.2}),S.listo.then(()=>{A&&!ae&&(ae=!0,S.trazar(se))});for(let e=0;e<9;e++)ee.poner(e,bn[e]);let l=r[0];for(let e=0;e<l;e++)Me(e,Z),S.regar(e,Z.x,Z.z,1),ee.crecer(e,1);ce=0,L=l,R=I[0],C.poner(R,L),T.estacion(L),T.grupo.visible=!0,vt(`salida`,L,Dn(L),yt(),X),D.grupo.position.set(X.x,S.altura(X.x,X.z),X.z),D.grupo.rotation.set(0,Math.PI,0),it=!1,at=0,dt=Math.PI,E.esperar(se[0],se[1],se[1].estacion===Q?.6:1.4),ln();let u=xn.filter(e=>e!==t.piloto),d=s.calidad()===`baja`?1:u.length;Me(Q,Z);for(let e=0;e<d;e++){let n=H({camino:y,calidad:t.calidad,calmado:i}),[r,a]=Sn[e],o=Z.x+r,s=Z.z+a;n.grupo.position.set(o,S.altura(o,s),s),n.grupo.rotation.set(0,Math.PI,0),n.grupo.visible=!1,n.poner(u[e]),c.add(n.grupo),rt.push(n)}Wt(`salida`,L,R),Kt(0,!0),qt(0)};{for(let e=0;e<9;e++)ee.poner(e,bn[e]);L=0,C.poner(R,0),T.estacion(0),Me(0,Z);let e={estacion:0,x:Z.x+(R.entrada-(R.columnas-1)/2)*2,z:Z.z-R.filas-1.2};Me(1,pt);let t={estacion:1,x:pt.x,z:pt.z-4.2};E.esperar(e,t,1.4),vt(`salida`,0,Dn(0),yt(),X),D.grupo.position.set(X.x,S.altura(X.x,X.z),X.z),D.grupo.rotation.set(0,Math.PI,0),Wt(`salida`,0,R),Kt(0,!0)}let dn=t=>{if(N!==`tablero`||oe||!t.isPrimary||de(t,`button, a, input, select, [data-pregunta]`))return;let n=e.getBoundingClientRect();if(n.width<=0||n.height<=0)return;let r=(t.clientX-n.left)/n.width*2-1,i=-((t.clientY-n.top)/n.height)*2+1,a=C.bajo(r,i,l);a>=0&&(Xt(a),Qt(a))};window.addEventListener(`pointerdown`,dn);let fn=e=>{if(N!==`tablero`||oe)return;let t=e.key===`ArrowUp`||e.code===`KeyW`,n=e.key===`ArrowDown`||e.code===`KeyS`;(t||n)&&(e.preventDefault(),e.stopPropagation(),e.repeat||$t(0,t?-1:1))};window.addEventListener(`keydown`,fn,!0);let pn=e=>{let t=0;for(let n=Qe.length-1;n>=0;n--){let r=Qe[n];r.t+=e,r.u=g.clamp(9*Math.max(0,r.t-.35)/r.largo,0,1),S.quebrada(r.estacion,r.u),r.estacion===L&&(t=r.u),r.u>=1&&r.estacion!==L&&Qe.splice(n,1)}return t},mn=e=>{for(let t=tt.length-1;t>=0;t--){let n=tt[t];n.t+=e;let r=g.clamp(n.t/1.8,0,1);S.regar(n.estacion,n.x,n.z,r),ee.crecer(n.estacion,r),r>=1&&tt.splice(t,1)}},hn=e=>{if(at>0)at-=e,at<=0&&D.soltar(),D.actualizar(e,{vel:0,giro:0,enAire:!1});else if(it){let t=ot-D.grupo.position.x,n=st-D.grupo.position.z,r=Math.hypot(t,n);if(r<=.08)D.grupo.position.x=ot,D.grupo.position.z=st,D.grupo.position.y=S.altura(ot,st),it=!1,D.actualizar(e,{vel:0,giro:0,enAire:!1});else{let i=Math.min(r,ut*e);D.grupo.position.x+=t/r*i,D.grupo.position.z+=n/r*i,D.grupo.position.y=S.altura(D.grupo.position.x,D.grupo.position.z),D.grupo.rotation.y=On(D.grupo.rotation.y,Math.atan2(-t,-n),12*e);let a=e>1e-5?i/e:0;D.actualizar(e,{vel:a,giro:0,enAire:!1})}}else D.grupo.position.y=S.altura(D.grupo.position.x,D.grupo.position.z),D.grupo.rotation.y=On(D.grupo.rotation.y,dt,8*e),D.actualizar(e,{vel:0,giro:0,enAire:!1})},gn=n=>{let i=Math.max(0,n);P+=i,F+=i,Ue+=i;let o=pn(i);if(mn(i),N===`tablero`){_e+=i,ve+=i,U+=i,G=Math.min(100,G+100/18*i);let e=ve>=40?8:ce===0&&a<=1?6:12;if(_e>=e&&U>=e){let e=rn(R);e>=0&&(C.sugerir(e),U=0,be||(be=!0,t.alAnunciar?.(we.sugerencia)))}}else if(N===`llena`)T.llenar(g.clamp(F/1.1,0,1),xe),F>=1.1&&(T.llenar(1,xe),Te=r.pedirPregunta(),Te?(Se=0,Ht(`pregunta`),vt(`pregunta`,L,Dn(L),yt(),X),wt(X.x,X.z,2.4,Math.PI,0),Tt(`lee`)):(T.abrir(1,1),sn()));else if(N===`lee`){if(Se+=i,Te&&Se>=Te.segundos&&(Se>Te.segundos+6||!B.estaHablando())){let e=Te;Te=null,Ee=e.probadas,ke=null,Oe=null,Ut(()=>{T.poner(e.opciones,e.probadas,St()),T.entrar(yt())}),r.alPuente(),Tt(`pregunta`)}}else if(N===`cruce`)!Ae&&(!it||F>=.9)&&(Ae=!0,it=!1,W=0,D.grupo.position.set(ot,S.altura(ot,st),st),D.grupo.rotation.y=0,dt=0,D.animar()),Ae&&(W+=i,W>=.3&&!Ne&&ke!==null&&(Ne=!0,r.alCruzar(ke)));else if(N===`vuelve`)F>=.95&&(ke=null,Ne=!1,Tt(`pregunta`),r.alPuente());else if(N===`riego`)Me(L,Z),F>=1&&!Le&&(Le=!0,Ht(`riego`),vt(`riego`,L,Dn(L),yt(),X),wt(X.x,X.z,4.2,Math.PI,0)),S.regar(L,Z.x,Z.z,(F-.5)/2.6),ee.crecer(L,(F-1)/2.2),L===5&&!Pe&&F>=2.2&&(Pe=!0,O.sonar(`vaca-1`,{volumen:.55})),F>3.6&&(!B.estaHablando()||F>8.5)&&(S.regar(L,Z.x,Z.z,1),ee.crecer(L,1),cn());else if(N===`monta`)F>=.65&&(E.arrancar(),Be=!1,Tt(`balsa`));else if(N===`balsa`){if(!Be&&F>=.9){Be=!0;let e=Re===0?we.primeraBajada:Ce[(Re-1)%Ce.length];t.alAnunciar?.(e)}for(let e=0;e<et.length;e++){let t=et[e];!t.iniciada&&E.momento.z>=t.z-6&&(t.iniciada=!0,tt.push({estacion:t.estacion,x:t.x,z:t.z,t:0}))}}else if(N===`brinca`){if(F>=1.15){if(D.grupo.position.copy(Y),D.grupo.rotation.y=Math.PI,dt=Math.PI,te.polvo(Y.x,Y.y,-Y.z,10,`#d9ccb2`),B.sonarAterrizajeRally(.5),L<Q){let e=se[ce+1];e&&E.esperar(se[ce],e,e.estacion===Q?.6:1.4),_e=0,ve=0,U=0,Xt(null),Tt(`tablero`)}else{Ve=!1,He=0,O.sonar(`aplausos`,{volumen:.6}),O.sonar(`celebran-1`,{volumen:.65}),t.alAnunciar?.(we.llegada),D.celebrar();for(let e=0;e<rt.length;e++)rt[e].celebrar();Tt(`final`)}}}else if(N===`final`){let e=g.clamp(F/3.4,0,1);Me(Q,Z),S.regar(Q,Z.x,Z.z,e),ee.crecer(Q,e),f.near=g.lerp(60,110,e),f.far=g.lerp(240,430,e),He-=i,He<=0&&(He=.35,Ct(X.set(Z.x+(Math.random()-.5)*7,Z.y+4.8,Z.z+(Math.random()-.5)*5),14,Tn)),!Ve&&F>=2&&(Ve=!0,O.sonar(`gallo`,{volumen:.4})),F>=3.4&&(r.alMeta(),Tt(`fin`))}else if(N===`fin`){if(Me(Q,Z),Math.random()<i*.65){D.celebrar();for(let e=0;e<rt.length;e++)rt[e].celebrar()}Math.random()<i*1.2&&Ct(X.set(Z.x+(Math.random()-.5)*8,Z.y+5.2,Z.z+(Math.random()-.5)*6),14,Tn)}let s=E.actualizar(i,P,N===`balsa`?1:o);if(N===`monta`){let e=g.clamp(F/.65,0,1);E.asiento(X),D.grupo.position.lerpVectors(ft,X,e),D.grupo.position.y+=Math.sin(e*Math.PI)*1.3,D.grupo.rotation.y=On(D.grupo.rotation.y,Math.PI+E.momento.giro,10*i),D.actualizar(i,{vel:0,giro:0,enAire:e>.05&&e<.95})}else if(N===`balsa`)E.asiento(D.grupo.position),D.grupo.rotation.y=Math.PI+E.momento.giro,D.actualizar(i,{vel:0,giro:Ge,enAire:E.momento.enAire}),s&&(Re++,ft.copy(D.grupo.position),ce++,L=se[ce]?.estacion??Q,L<Q?(R=I[ce],vt(`tablero`,L,Dn(L),yt(),Y),Y.y=S.altura(Y.x,Y.z),Ht(`tablero`,L,R)):(vt(`fin`,Q,Dn(Q),yt(),Y),Y.y=S.altura(Y.x,Y.z),Ht(`fin`,Q,R)),Tt(`brinca`));else if(N===`brinca`){let e=g.clamp(F/1.15,0,1);D.grupo.position.lerpVectors(ft,Y,e),D.grupo.position.y+=Math.sin(e*Math.PI)*4.2;let t=Y.x-ft.x,n=Y.z-ft.z,r=e<.7?Math.atan2(-t,-n):Math.PI;D.grupo.rotation.y=On(D.grupo.rotation.y,r,8*i),D.actualizar(i,{vel:0,giro:0,enAire:!0})}else hn(i);if(J)for(let e=0;e<rt.length;e++)rt[e].actualizar(i,{vel:0,giro:0,enAire:!1});let c=N===`balsa`?g.clamp(E.momento.z/26,0,Q):L;S.actualizar(i,P,l),C.actualizar(i,P),T.actualizar(i,l,P),ee.actualizar(i,P,c),x.actualizar(i,0,P),te.actualizar(i,0);let u=Bt()?Je:0;if(Ye+=(u-Ye)*(1-Math.exp(-4*i)),qt(i),Kt(i),N!==`pregunta`||ke!==null)for(let e=0;e<Ze.length;e++){let t=Ze[e];t&&t.style.display!==`none`&&(t.style.display=`none`)}else T.enPantalla(l,e.clientWidth,e.clientHeight,(e,t,n,r,i)=>{let a=Ze[e];a&&(a.style.display=r>=40&&!Ee.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)});let d=N===`balsa`?.26:N===`salida`||N===`tablero`?.05:.16;if(re?.volumen(d),O.actualizar(),B.actualizarMusicaAmbiente(B.estaHablando(),N===`balsa`||N===`final`?.6:0,!1),Xe+=i,Xe>.12){Xe=0,Je=r.tapado()/Math.max(1,e.clientHeight||700);let t=N===`salida`?0:N===`tablero`?.1:N===`llena`?.3:N===`lee`||N===`pregunta`||N===`cruce`||N===`vuelve`?.5:N===`riego`||N===`monta`?.7:N===`balsa`||N===`brinca`?.75+E.avance()*.25:1;r.alMarcador({turbo:Math.round(G),enTurbo:!1,gotas:K,tramo:t,iman:!1,burbuja:!1})}};gn(1/60),s.iniciar(gn);let _n=e=>{k(e),e?B.iniciarMusicaAmbiente(`alegre`):B.detenerMusicaAmbiente()},An=()=>{document.hidden?_n(!1):A&&N!==`fin`&&!oe&&_n(!0)};document.addEventListener(`visibilitychange`,An);let jn=()=>{if(N!==`tablero`)return!1;if(le===null){let e=Zt();e>=0&&Xt(e)}return le!==null&&(Qt(le),!0)};return{lista:j,escena:c,preparar:un,correr:()=>{N===`salida`&&(M||un(5),D.animar(),vt(`tablero`,L,Dn(L),yt(),X),wt(X.x,X.z,4.2,Math.PI,.35),_e=0,ve=0,U=0,Ht(`tablero`),Tt(`tablero`))},arrastrar:t=>{N===`pregunta`&&ke===null?(qe+=t,Math.abs(qe)>74&&(nn(qe>0?1:-1),qe=0)):N===`balsa`&&E.arrastrar(t*2/(.3*Math.min(e.clientWidth||390,560)))},girar:e=>{if(Ge=g.clamp(e,-1,1),E.timon(Ge),Math.abs(e)>.5&&Math.abs(Ke)<=.5){let t=e>0?1:-1;N===`tablero`?$t(t,0):N===`pregunta`&&nn(t)}Ke=e},saltar:()=>{N===`tablero`?jn():N===`balsa`&&E.brincar()&&(B.sonarSaltoRampaRally(),te.salpicar(E.momento.x,E.momento.suelo,-E.momento.z,8,`#ffffff`))},turbo:()=>{if(N!==`tablero`||G<100)return;let e=rn(R);e>=0&&C.sugerir(e),O.sonar(`arpa`,{volumen:.35})||B.sonarCampanitaAro(),G=0,U=0},elegir:an,ponerBotones:e=>{Ze=e},confirmar:()=>N===`tablero`?jn():N===`pregunta`&&ke===null&&Oe!==null&&!Ee.includes(Oe)&&(an(Oe),!0),acierto:()=>{let e=ke??1;T.acierto(e),T.centro(e,X),X.y=T.medidas().y,Ct(X,28,[ue[e],`#ffd23f`,`#ffffff`,`#7ddc6f`]),O.sonar(`arpa`,{volumen:.6})||B.sonarAciertoGota(),O.sonar(`chapuzon-2`,{volumen:.5}),D.celebrar(),G=Math.min(100,G+25),en(null),sn()},error:e=>{let t=ke??0;Ee=e.probadas,Ut(()=>{T.poner(e.opciones,e.probadas,St())}),T.error(t),O.sonar(`no`,{volumen:.4})||B.sonarReboteBum(),en(null),vt(`pregunta`,L,Dn(L),yt(),X),wt(X.x,X.z,4.2,Math.PI,0),Tt(`vuelve`)},pausar:e=>{oe=e,s.pausar(e),k(!e)},sonar:_n,gotas:()=>K,fotos:()=>{D.celebrar();for(let e=0;e<rt.length;e++)rt[e].celebrar();for(let e=0;e<26;e++)gn(1/60);let t=new _(36,l.aspect,.1,420),n=l.aspect<1?1.35/l.aspect:1;Me(Q,Z),t.position.set(Z.x+1.2,Z.y+2.3+.3*n,Z.z+9.2*n),t.lookAt(Z.x+.6,Z.y+1.45,Z.z+1.1);let r=s.copiar(560,270,t),i=e.clientWidth||390,a=e.clientHeight||700;return{carroYAmigo:r,vidrio:s.copiar(48,Math.max(24,Math.round(48*a/i)))}},adelantar:e=>{for(let t=0;t<e*60;t++)gn(1/60)},estado:()=>{let t=null;if(L<Q){let n=rn(R);if(n>=0){C.sitio(n,_t),_t.project(l);let r=e.clientWidth||390,i=e.clientHeight||700;t={i:n,x:Math.round((_t.x+1)*.5*r),y:Math.round((1-_t.y)*.5*i)}}}return{fase:N,plano:Et,parada:ce,estacion:L,columnas:R.columnas,filas:R.filas,completo:C.corrio,siguiente:t,gotas:K,carga:G,marcada:N===`pregunta`?Oe:le,balsa:{z:+E.momento.z.toFixed(2),lado:+E.momento.lado.toFixed(2),vel:+E.momento.vel.toFixed(2)},calidad:s.calidad(),dibujos:d.info.render.calls,triangulos:d.info.render.triangles,camara:l.position.toArray().map(e=>+e.toFixed(1))}},disponer:()=>{A=!1,window.removeEventListener(`pointerdown`,dn),window.removeEventListener(`keydown`,fn,!0),document.removeEventListener(`visibilitychange`,An),Yt();for(let e=0;e<nt.length;e++)nt[e].tab.disponer(),nt[e].comp.disponer();nt.length=0,_n(!1),O.disponer(),E.disponer(),D.disponer(),ln(),C.disponer(),T.disponer(),ee.disponer(),S.disponer(),x.disponer(),te.disponer(),b.disponer(),y.sombra.dispose(),s.disponer()}}}var jn=k(),Mn=({className:e=`h-6 w-6`})=>(0,jn.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,jn.jsx)(`path`,{d:`M14 3.2 C14 3.2 5.6 12.6 5.6 18.2 A8.4 8.4 0 0 0 22.4 18.2 C22.4 12.6 14 3.2 14 3.2 Z`,fill:`#4cc3ee`,stroke:`#0b5f8a`,strokeWidth:`2.1`,strokeLinejoin:`round`}),(0,jn.jsx)(`path`,{d:`M11 14.5 C9.4 16.4 9.2 19.2 10.7 21`,fill:`none`,stroke:`#ffffff`,strokeWidth:`2.2`,strokeLinecap:`round`})]}),Nn=le({motor:`agua_paramo`,marca:`agua`,llave:`cuaderno_goma_agua_v1`,paisajes:[...Re],paisajeInicial:e=>e===`bosque_montana`?`tama`:e===`valle_rio`?`almorzadero`:`santurban`,crear:An,preguntas:e=>e,tope:5,acciones:{confirmar:{texto:`Abrir`,Icono:oe,color:`#1f7a44`},saltar:{texto:`Girar`,Icono:o,color:`#8a4fd3`},turbo:{texto:`Pista`,Icono:R,color:`#c74a06`}},Icono:Mn,textos:{titulo:`El agua del páramo`,lugar:`Escoge la montaña`,empezar:`¡Que corra el agua!`,preparando:`Preparando la montaña…`,dedo:`Toca una guadua para girarla`,teclado:`Muévete con las flechas y gira con la barra de espacio`,toca:`Abre la compuerta con tu respuesta.`,otroPaisaje:`Otra montaña`,llegada:`¡El agua llegó al pueblo!`,foto:`Tu amigo celebra junto a la fuente`,premio:[`estación`,`estaciones`],recurso:[`gota`,`gotas`],reunio:e=>e===1?`Regaste 1 estación`:`Regaste ${e} estaciones`}});export{Nn as MotorAgua};