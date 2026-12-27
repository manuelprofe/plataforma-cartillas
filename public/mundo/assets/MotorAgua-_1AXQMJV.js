import{$ as e,An as t,Bn as n,Bt as r,F as i,I as a,J as o,K as s,Kt as c,L as l,Lt as u,Mt as d,Nt as f,Pt as p,Qt as m,Tn as h,Tt as g,V as _,W as v,Wi as y,Xt as ee,Zt as b,ar as x,dn as S,dt as C,en as te,et as w,ft as ne,it as T,jn as re,jt as E,kn as D,ln as O,lr as k,or as A,ot as ie,pn as j,pt as ae,rn as oe,sn as M,tt as N,wn as P,wt as se,yn as F}from"./index-BFOdeyyd.js";import{i as ce}from"./RegistroMinijuegos-lovsjvjg.js";import{t as I}from"./MotorAventura-BuMrB8C7.js";import{i as le}from"./preguntasCarrera-BpQQg4l8.js";import{b as ue,t as de}from"./puertasPista-CR1U6rqi.js";import{t as L}from"./audioJuego-Db0x4PVP.js";import{t as R}from"./sonidosReales-Do4Srkbr.js";import{t as fe}from"./amigo-DBD8dJ1V.js";import{t as z}from"./cielo-BvZhDslB.js";import{n as pe,r as me,t as he}from"./particulas-DrUTEXWp.js";import{i as ge,o as B,r as V,s as H}from"./piezas-w1Z1klGT.js";import{t as _e}from"./suelto-C6rPG64W.js";import{t as ve}from"./decoradoRally-Blvv9bPk.js";import{t as ye}from"./carteles-Dml9YwWE.js";import{t as U}from"./animales-Bd5Ek-Yv.js";var be=x(`door-open`,[[`path`,{d:`M11 20H2`,key:`nlcfvz`}],[`path`,{d:`M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z`,key:`au4z13`}],[`path`,{d:`M11 4H8a2 2 0 0 0-2 2v14`,key:`74r1mk`}],[`path`,{d:`M14 12h.01`,key:`1jfl7z`}],[`path`,{d:`M22 20h-3`,key:`vhrsz`}]]);y();var xe=[`El frailejón atrapa el agua de la niebla.`,`El musgo guarda agua como una esponja.`,`El páramo suelta el agua poco a poco.`,`El oso de anteojos también vive en el páramo.`,`Del páramo baja el agua que tomamos.`,`El cóndor vuela sobre el páramo.`,`Cuidar el páramo es cuidar el agua.`],Se={primeraBajada:`Muévete para recoger las gotas.`,sugerencia:`Gira la guadua que se mueve.`,llegada:`¡El agua llegó a la plaza!`},Ce=new P,we=(e,t)=>{let n=()=>{},r=new Promise(e=>n=e),i=Ce.load(k(e),()=>n(),void 0,()=>n());return i.wrapS=i.wrapT=O,i.anisotropy=t===`alta`?8:t===`media`?4:1,{t:i,listo:r}};function Te(e,t,n){let r=we(`/texturas/mar/agua_normal.webp`,t),i=we(`/texturas/mar/espuma.webp`,t);return{uniforms:{uTiempo:n,tOndas:{value:r.t},tEspumas:{value:i.t},uSolD:{value:pe.clone()},uClara:{value:new v(e.agua.clara)},uProfunda:{value:new v(e.agua.profunda)},uEspuma:{value:new v(e.agua.espuma)},uBrillo:{value:new v(e.agua.brillo)},uCieloA:{value:new v(e.colores.cielo).lerp(new v(`#ffffff`),.35)}},listo:Promise.all([r.listo,i.listo]).then(()=>void 0),disponer:()=>{r.t.dispose(),i.t.dispose()}}}var Ee=`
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
`,W=new P;function De(e,t){let n=W.load(k(e));return n.wrapS=n.wrapT=O,n.anisotropy=t,n}function Oe(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey();return e.customProgramCacheKey=()=>`${a}-grano-${n}-${r}`,e.onBeforeCompile=(a,o)=>{i.call(e,a,o),a.uniforms.tGrano={value:t},a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGranoP;
varying vec3 vGranoN;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 pGrano = vec4(transformed, 1.0);
vec3 nGrano = objectNormal;
#ifdef USE_INSTANCING
  pGrano = instanceMatrix * pGrano;
  nGrano = mat3(instanceMatrix) * nGrano;
#endif
vGranoP = (modelMatrix * pGrano).xyz;
vGranoN = mat3(modelMatrix) * nGrano;`),a.fragmentShader=a.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tGrano;
varying vec3 vGranoP;
varying vec3 vGranoN;`).replace(`#include <roughnessmap_fragment>`,`vec3 wG = pow(abs(normalize(vGranoN)), vec3(4.0));
wG /= wG.x + wG.y + wG.z;
vec3 gG = texture2D(tGrano, vGranoP.zy * ${n.toFixed(3)}).rgb * wG.x + texture2D(tGrano, vGranoP.xz * ${n.toFixed(3)}).rgb * wG.y + texture2D(tGrano, vGranoP.xy * ${n.toFixed(3)}).rgb * wG.z;
float mG = dot(textureLod(tGrano, vec2(0.5), 12.0).rgb, vec3(0.299, 0.587, 0.114));
diffuseColor.rgb *= clamp(1.0 + (dot(gG, vec3(0.299, 0.587, 0.114)) / max(mG, 0.04) - 1.0) * ${r.toFixed(3)}, 0.35, 1.7);
#include <roughnessmap_fragment>`)},e}var ke=`/modelos/aventura/agua.glb`,Ae=.5,je=.42,Me=[-2.8,0,2.8];function G(e,n=new t){let r=Math.max(0,Math.min(8,e));return n.set(3*Math.sin(1.7*r),-5*r,26*r)}function Ne(e,t,n){return e+(n-1-t)*Ae}function Pe(e,t,n){let r=n>=5?-.5:0;return e+(t-(n-1)*.5)*2+r}function Fe(e){return e+5.6}function Ie(e,t,n){n!==void 0&&(e.uniforms.uTiempo.value=n);let r=-Math.round(Math.max(126,Math.min(248,t+38)));if(e.uniforms.uCurva0.value!==r){let t=e.uniforms.uCurva.value;for(let e=0;e<t.length;e++)t[e].set(0,0,-(r+e*4),0);e.uniforms.uCurva0.value=r}}Math.tan(E.degToRad(23));var Le={rumbo:()=>0,alto:()=>0},Re=[{id:`santurban`,nombre:`Santurbán`,frase:`Aquí nace el agua de muchos pueblos.`,fondo:`paramo`,tinte:`#f7e5cf`,colores:{niebla:`#dce4de`,cielo:`#95c4e2`,sol:`#ffe8bf`,luzCielo:`#f2f8ff`,luzSuelo:`#8b997a`,pasto:`#7b9c62`,pastoPunta:`#c9d689`,tierra:`#9c7b56`,roca:`#78807c`},luz:{sol:2.05,ambiente:1.45},calzada:8,perfil:Le,loma:14,risco:12,siembra:[],agua:{clara:`#4cd2e4`,profunda:`#1875a8`,espuma:`#f3fcff`,brillo:`#fff6de`},seco:{pasto:`#b5a87a`,tierra:`#b89f78`,roca:`#8d877a`},neblina:{color:`#eef5f2`,densidad:.72}},{id:`tama`,nombre:`El Tamá`,frase:`Montañas verdes entre la niebla.`,fondo:`paramo`,tinte:`#dcf0e4`,colores:{niebla:`#cce0d6`,cielo:`#7cc2e6`,sol:`#fff4cf`,luzCielo:`#eefcff`,luzSuelo:`#6f9268`,pasto:`#6c965b`,pastoPunta:`#bdd47f`,tierra:`#8d6c49`,roca:`#6a7874`},luz:{sol:2.15,ambiente:1.42},calzada:8,perfil:Le,loma:15,risco:14,siembra:[],agua:{clara:`#39cfa8`,profunda:`#146f8a`,espuma:`#f2fffd`,brillo:`#fff9e6`},seco:{pasto:`#aca375`,tierra:`#a8926e`,roca:`#7d8177`},neblina:{color:`#e3f3ec`,densidad:.66}},{id:`almorzadero`,nombre:`El Almorzadero`,frase:`Frailejones y lagunas de agua fría.`,fondo:`paramo`,tinte:`#ffd7a4`,colores:{niebla:`#ead8b8`,cielo:`#88b3d6`,sol:`#ffd285`,luzCielo:`#fff3dc`,luzSuelo:`#99825c`,pasto:`#7e9959`,pastoPunta:`#cdcf7b`,tierra:`#a67b4d`,roca:`#85786c`},luz:{sol:2.3,ambiente:1.38},calzada:8,perfil:Le,loma:14,risco:13,siembra:[],agua:{clara:`#49c5d4`,profunda:`#1a6894`,espuma:`#fffaf0`,brillo:`#ffe6ad`},seco:{pasto:`#c2ab74`,tierra:`#be9b6d`,roca:`#948675`},neblina:{color:`#f8ebd4`,densidad:.55}}],ze=e=>Re.find(t=>t.id===e)??Re[0],Be=Array.from({length:9},(e,t)=>G(t)),Ve=19.5;function He(e){return 3*Math.sin(e/26*1.7)}function Ue(e,t){let n=t/26*-5+5.4*H(0,-28,t),r=Math.abs(e-He(t)),i=H(8.2,42,r),a=.78+.16*Math.sin(t*.052+e*.068)+.09*Math.cos(t*.115-e*.095+1.2),o=15.5*(1-.38*H(135,215,t))*i*Math.sqrt(Math.max(0,i))*a,s=(Math.sin(e*.24+t*.19)*.14+Math.cos(e*.41-t*.33)*.08)*H(6.5,13.5,r),c=Math.hypot((e-.2)*.72,(t+15.5)*1.05),l=-2.2*(1-H(4.8,12.2,c)),u=n+o+s+l;for(let n=0;n<9;n++){let r=Be[n],i=t-r.z;if(Math.abs(i)>13.5)continue;let a=Math.hypot(e-r.x,i);if(a<13.5){let e=Math.min(1-H(7.5,12.8,a),1-H(4.6,7.4,-i));u+=(r.y-u)*e}}return u}var K=[];for(let e=-48;e<-14;e+=3.4)K.push(e);for(let e=-14;e<=14.01;e+=1.4)K.push(Number(e.toFixed(2)));for(let e=17.4;e<=48.1;e+=3.4)K.push(Number(e.toFixed(2)));var We=1.7,Ge=[];for(let e=-34;e<=236.1;e+=We)Ge.push(Number(e.toFixed(2)));function Ke(e,t){let n=0;for(;n<K.length-2&&K[n+1]<e;)n++;let r=E.clamp(Math.floor((t-Ge[0])/We),0,Ge.length-2),i=E.clamp((e-K[n])/(K[n+1]-K[n]),0,1),a=E.clamp((t-Ge[r])/We,0,1),o=Ue(K[n+1],Ge[r]),s=Ue(K[n],Ge[r+1]);if(i+a<1){let e=Ue(K[n],Ge[r]);return e+i*(o-e)+a*(s-e)}let c=Ue(K[n+1],Ge[r+1]);return c+(1-i)*(s-c)+(1-a)*(o-c)}function qe(){let e=K,t=Ge,n=e.length,r=t.length,i=n*r,o=new Float32Array(i*3),s=new Float32Array(i*3),c=.55,u=0;for(let i=0;i<r;i++){let r=t[i];for(let t=0;t<n;t++){let n=e[t],i=Ue(n,r),a=Ue(n+c,r)-Ue(n-c,r),l=Ue(n,r+c)-Ue(n,r-c),d=1/Math.hypot(-a/(2*c),1,-l/(2*c));o[u]=n,o[u+1]=i,o[u+2]=r,s[u]=-a/(2*c)*d,s[u+1]=d,s[u+2]=-l/(2*c)*d,u+=3}}let d=new Uint32Array((n-1)*(r-1)*6),f=0;for(let e=0;e<r-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t,i=r+1,a=r+n,o=a+1;d[f++]=r,d[f++]=a,d[f++]=i,d[f++]=i,d[f++]=a,d[f++]=o}let p=new l;return p.setAttribute(`position`,new a(o,3)),p.setAttribute(`normal`,new a(s,3)),p.setIndex(new a(d,1)),p}function Je(e,t,n){let r=Be[e.estacion],i=e.sale??r.z+7.6,a=i+(t.z-i)*n,o=Math.max(1,t.estacion-e.estacion),s=Math.sin(n*Math.PI),c=E.lerp(r.x-He(i),t.x-He(t.z),H(0,1,n))+He(a),l=Math.sin(n*Math.PI*o)*(e.estacion%2==0?1.7:-1.7)+Math.sin(n*Math.PI*3*o+e.estacion)*.35*s,u=1-H(.02,.3/o,n);return{x:c+l,z:a,medio:2.15+u*1.5-H(1-.24/o,1,n)*.85+Math.sin(n*17*o+e.estacion*2.1)*.16}}function Ye(e){let t=[-1,-.8,-.4,0,.4,.8,1],n=[],r=[],i=[],a=[];for(let o=0;o<e.length-1;o++){let s=n.length/3,c=46*Math.max(1,e[o+1].estacion-e[o].estacion),l=0,u=Je(e[o],e[o+1],0);for(let a=0;a<=c;a++){let s=a/c,d=Je(e[o],e[o+1],s);l+=Math.hypot(d.x-u.x,d.z-u.z),u=d;let f=E.clamp((Ke(d.x,d.z-.5)-Ke(d.x,d.z+.9))*1.1-.12,0,1);for(let e of t){let t=d.x+e*d.medio,a=Ke(t,d.z)+.13-Math.abs(e)**4*.22;n.push(t,a,d.z),r.push(e*d.medio,l),i.push(o,s,f,Math.abs(e))}}let d=t.length;for(let e=0;e<c;e++)for(let t=0;t<d-1;t++){let n=s+e*d+t;a.push(n,n+d,n+1,n+1,n+d,n+d+1)}}let o=new l;return o.setAttribute(`position`,new T(n,3)),o.setAttribute(`aMet`,new T(r,2)),o.setAttribute(`aDatos`,new T(i,4)),o.setIndex(a),o}function Xe(){let e=[],t=[],n=[],r=[],i=ge(3119);for(let a=0;a<5;a++){let o=e.length/3,s=a/5*Math.PI*2+(i()-.5)*.4,c=Math.cos(s),l=Math.sin(s),u=-l,d=c,f=.05+i()*.06,p=.44+i()*.18,m=.062+i()*.018,h=.14+i()*.1,g=(r,i,a,o)=>{e.push(c*(f+a)+u*r,i,l*(f+a)+d*r),t.push(0,1,0),n.push(o)};g(-m,0,0,0),g(m,0,0,0),g(-m*.55,p*.55,h*.4,.55),g(m*.55,p*.55,h*.4,.55),g(0,p,h,1),r.push(o,o+1,o+2,o+1,o+3,o+2,o+2,o+3,o+4)}let a=new l;return a.setAttribute(`position`,new T(e,3)),a.setAttribute(`normal`,new T(t,3)),a.setAttribute(`aT`,new T(n,1)),a.setIndex(r),a}function Ze(){let e=[],t=[],n=[],r=[],i=(r,i,a,o,s,c,l)=>{let u=e.length/3;return e.push(r,i,a),t.push(o,s,c),n.push(l),u},a=i(-.02,0,0,0,0,1,0),o=i(.02,0,0,0,0,1,0),s=i(.015,.34,0,0,0,1,0),c=i(-.015,.34,0,0,0,1,0);r.push(a,o,s,a,s,c);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=Math.cos(t),a=Math.sin(t),o=-a,s=n,c=i(n*.03,.35,a*.03,0,1,0,1),l=i(n*.13+o*.065,.385,a*.13+s*.065,0,1,0,1),u=i(n*.21,.37,a*.21,0,1,0,1),d=i(n*.13-o*.065,.385,a*.13-s*.065,0,1,0,1);r.push(c,l,u,c,u,d)}let u=i(0,.40499999999999997,0,0,1,0,2);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=(e+1)/5*Math.PI*2,a=i(Math.cos(t)*.055,.38,Math.sin(t)*.055,0,1,0,2),o=i(Math.cos(n)*.055,.38,Math.sin(n)*.055,0,1,0,2);r.push(u,a,o)}let d=new l;return d.setAttribute(`position`,new T(e,3)),d.setAttribute(`normal`,new T(t,3)),d.setAttribute(`aParte`,new T(n,1)),d.setIndex(r),d}var Qe=`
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
`;function $e(e,t,n,i){let a=new r({vertexColors:!0,roughness:n?.8:.72,metalness:.02,side:n?2:0});return a.customProgramCacheKey=()=>`agua-ladera-pieza-${i}`,a.onBeforeCompile=r=>{r.uniforms.uRiego=e,r.uniforms.uTiempo=t,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vMundoL;
varying float vRiegoP;
uniform float uTiempo;
${Qe}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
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
#include <opaque_fragment>`)},a}function et(){let e=new o(.18,.28,1.3,7);e.translate(0,.65,0);let t=e.attributes.position.count,n=new Float32Array(t*3),r=new v(`#6b5a42`),i=new v(`#8ea882`),s=new v;for(let a=0;a<t;a++){let t=e.attributes.position.getY(a);s.copy(r).lerp(i,H(.45,1.15,t)).toArray(n,a*3)}return e.setAttribute(`color`,new a(n,3)),e}function tt(e){let{paisaje:n}=e,r=e.calmado??!1,i=new ie,a=[],o=e=>(a.push(e),e),s=e.calidad,c=!0,l=Array.from({length:9},()=>new re(0,0,0,0)),d={value:l},h={value:Array(8).fill(0)},y=e.agua.uniforms.uTiempo,ee=new P,b=e=>{let t=()=>{},n=new Promise(e=>{t=e}),r=ee.load(k(e),()=>t(),void 0,()=>t());return r.colorSpace=S,r.wrapS=r.wrapT=O,r.generateMipmaps=!0,r.minFilter=g,r.magFilter=se,r.anisotropy=s===`alta`?8:s===`media`?4:1,o(r),{tex:r,promesa:n}},x=b(`/texturas/aventura/pasto.webp`),te=b(`/texturas/aventura/tierra.webp`),T=b(`/texturas/aventura/roca.webp`),D=o(qe()),A=o(new u({color:`#ffffff`}));A.customProgramCacheKey=()=>`agua-terreno-${n.id}`,A.onBeforeCompile=e=>{e.uniforms.uRiego=d,e.uniforms.uTiempo=y,e.uniforms.uTexPasto={value:x.tex},e.uniforms.uTexTierra={value:te.tex},e.uniforms.uTexRoca={value:T.tex},e.uniforms.uPastoVivo={value:new v(n.colores.pasto)},e.uniforms.uPastoPunta={value:new v(n.colores.pastoPunta)},e.uniforms.uTierraViva={value:new v(n.colores.tierra)},e.uniforms.uRoca={value:new v(n.colores.roca)},e.uniforms.uPastoSeco={value:new v(n.seco.pasto)},e.uniforms.uTierraSeca={value:new v(n.seco.tierra)},e.uniforms.uRocaSeca={value:new v(n.seco.roca)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
${Qe}`).replace(`#include <map_fragment>`,`vec2 xz = vPosM.xz;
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
diffuseColor.rgb *= albedo;`)};let M=new p(D,A);M.receiveShadow=!0,M.frustumCulled=!1,i.add(M);let F=new f,ce=new t,I=new oe,le=new t(1,1,1),ue=o(new _(9.4,40));ue.rotateX(-Math.PI*.5);let de=o(new j({uniforms:{...e.agua.uniforms},vertexShader:`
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
        ${Ee}
        void main() {
          vec2 q = (vUv - 0.5) * 2.0;
          float r = length(q) + 0.05 * sin(atan(q.y, q.x) * 5.0 + 0.8) + 0.03 * sin(atan(q.y, q.x) * 11.0);
          if (r > 1.0) discard;
          vec4 c = aguaViva(vMundo.xz * 0.6, vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vec3(0.0, 1.4, 0.0), 0.22, 0.0, smoothstep(0.35, 1.0, r), smoothstep(0.88, 1.0, r) * 0.4, vMundo);
          gl_FragColor = vec4(c.rgb, c.a * (1.0 - smoothstep(0.93, 1.0, r)));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1})),L=new p(ue,de);L.position.set(.2,Ue(.2,-15.5)+1.05,-15.5),L.renderOrder=2,i.add(L);let R=o(new j({uniforms:{...e.agua.uniforms,uQuebrada:h,uNiebla:{value:new v(n.colores.niebla)}},vertexShader:`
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
        ${Ee}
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
      `,transparent:!0,depthWrite:!1,side:2})),fe=Array(9).fill(-1),z=ge(7331+n.id.length*41),pe=o(Xe()),me=o(Ze()),he=(e,t,n,r,i,a)=>{let s=t*9,c=o(new ne);e.index&&c.setIndex(e.index);for(let t of Object.keys(e.attributes))c.setAttribute(t,e.attributes[t]);let l=new Float32Array(s*4),u=new Float32Array(s*2),d=0;for(let e=0;e<9;e++){let o=Be[e];for(let e=0;e<t;e++){let e=z()*Math.PI*2,t=n+Math.sqrt(z())*(r-n),s=o.x+Math.cos(e)*t,c=o.z+Math.sin(e)*t,f=Math.abs(s-o.x)<5&&c>o.z-6.2&&c<o.z+7.2?o.x+(s>=o.x?1:-1)*(5.6+z()*7.5):s,p=c,m=Ue(f,p)-.04;l[d*4]=f,l[d*4+1]=m,l[d*4+2]=p,l[d*4+3]=i+z()*(a-i),u[d*2]=z()*Math.PI*2,u[d*2+1]=z(),d++}}return c.setAttribute(`aPosE`,new C(l,4)),c.setAttribute(`aExtra`,new C(u,2)),c.instanceCount=s,{geo:c,total:s}},B=he(pe,430,5.2,22,.8,1.35),_e={value:13},ye={value:62},U=o(new u({color:`#ffffff`,side:2}));U.customProgramCacheKey=()=>`agua-pasto-${n.id}-z`,U.onBeforeCompile=e=>{e.uniforms.uRiego=d,e.uniforms.uTiempo=y,e.uniforms.uZCam=_e,e.uniforms.uAlcancePasto=ye,e.uniforms.uPastoVivo={value:new v(n.colores.pasto)},e.uniforms.uPastoPunta={value:new v(n.colores.pastoPunta)},e.uniforms.uPastoSeco={value:new v(n.seco.pasto)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aT;
attribute vec4 aPosE;
attribute vec2 aExtra;
uniform float uTiempo;
uniform float uZCam;
uniform float uAlcancePasto;
varying float vT;
varying float vRiego;
${Qe}`).replace(`#include <begin_vertex>`,`vec2 rP = medirRiego(aPosE.xz);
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
diffuseColor.rgb *= mix(colSeco, colVivo, vRiego);`)};let be=new p(B.geo,U);be.receiveShadow=!0,be.frustumCulled=!1,i.add(be);let xe=he(me,96,5.2,19,.85,1.45),Se=o(new u({color:`#ffffff`,side:2}));Se.customProgramCacheKey=()=>`agua-flores-${n.id}-z`,Se.onBeforeCompile=e=>{e.uniforms.uRiego=d,e.uniforms.uTiempo=y,e.uniforms.uZCam=_e,e.uniforms.uAlcancePasto=ye,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aParte;
attribute vec4 aPosE;
attribute vec2 aExtra;
uniform float uTiempo;
uniform float uZCam;
uniform float uAlcancePasto;
varying float vParte;
varying float vTono;
${Qe}`).replace(`#include <begin_vertex>`,`vec2 rF = medirRiego(aPosE.xz);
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
diffuseColor.rgb *= cFlor;`)};let Ce=new p(xe.geo,Se);Ce.frustumCulled=!1,i.add(Ce);let we=o(new m(1,1)),Te=o(new ne);Te.index=we.index,Te.setAttribute(`position`,we.attributes.position),Te.setAttribute(`uv`,we.attributes.uv);let W=new Float32Array(112),Ae=new Float32Array(84);for(let e=0;e<28;e++){let t=-18+e/28*168+(z()-.5)*10,r=e%2==0?-1:1,i=He(t)+r*(9+z()*20),a=Ue(i,t)+2.4+z()*3.8,o=1-H(55,165,t);W[e*4]=i,W[e*4+1]=a,W[e*4+2]=t,W[e*4+3]=22+z()*18,Ae[e*3]=7+z()*5,Ae[e*3+1]=(.28+.52*o)*n.neblina.densidad,Ae[e*3+2]=z()*Math.PI*2}Te.setAttribute(`aNebPos`,new C(W,4)),Te.setAttribute(`aNebMeta`,new C(Ae,3)),Te.instanceCount=28;let je=o(new j({uniforms:{uTiempo:y,uColor:{value:new v(n.neblina.color)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,side:2})),Me=new p(Te,je);Me.frustumCulled=!1,Me.renderOrder=8,i.add(Me);let G=o($e(d,y,!0,`veg`)),Ne=o($e(d,y,!1,`solido`)),Pe=[],Fe=o(et()),Ie=o(De(`/texturas/aventura/roca.webp`,s===`alta`?8:2)),Le=o(Oe($e(d,y,!1,`piedra`),Ie,.34,.95)),Re=null,ze=(e,t,n,r,a)=>{if(n.length===0)return;let o=new ae(e,t,n.length);o.instanceMatrix.setUsage(w),o.frustumCulled=!1,o.receiveShadow=!0,o.castShadow=a&&s!==`baja`,i.add(o),Pe.push({malla:o,items:n,detalle:r,sombra:a})},K=(e,t,n,r,i,a,o,s=!1)=>{let c=[];for(let l=e;l<=t;l++){let e=Be[l];for(let t=0;t<n;t++){let n=(t%2==0?-1:1)>0?(z()-.5)*1.9:Math.PI+(z()-.5)*1.9,l=r+z()*(i-r),u=e.x+Math.cos(n)*l,d=e.z+Math.sin(n)*l*1.15;if(Math.hypot(u-e.x,d-e.z)<8.8)continue;let f=Ue(u,d)-.12,p=a+z()*(o-a),m=s?Math.atan2(e.x-u,e.z-d):z()*Math.PI*2;c.push({x:u,y:f,z:d,escala:p,giro:m})}}return c},We=V(ke).catch(()=>new Map),Ge=ve().catch(()=>new Map),tt=Promise.all([x.promesa,te.promesa,T.promesa,We,Ge,e.agua.listo]).then(([,,,e,t])=>{if(!c)return;let n=e.get(`frailejon_a`)??t.get(`frailejon`)??Fe,r=e.get(`frailejon_b`)??t.get(`frailejon`),i=e.get(`frailejon_c`),a=K(0,2,8,10.2,27,.95,1.4);for(let e=0;e<9;e++){let t=Math.PI*.9+e/8*Math.PI*1.2,n=.2+Math.cos(t)*(10.5+z()*4.5),r=-15.5+Math.sin(t)*(9.5+z()*3.5);a.push({x:n,y:Ue(n,r)-.1,z:r,escala:1.05+z()*.45,giro:z()*Math.PI*2})}ze(i||n,G,a,!1,!0),r&&ze(r,G,K(0,2,11,9.4,25,.85,1.25),!1,!0),ze(n,G,K(0,2,10,9,22,.85,1.25),!0,!1);let o=e.get(`paja`)??t.get(`pasto_seco`);o&&ze(o,G,K(0,2,14,8.8,22,.9,1.5),!0,!1);let s=e.get(`cojin_musgo`);s&&ze(s,G,K(0,2,10,8.8,19,.9,1.4),!0,!1);let l=e.get(`piedra_laguna`)??t.get(`roca`);if(Re=e.get(`piedra_rio`)??l??null,l){let e=K(0,4,5,9.2,22,.8,1.45);for(let t=0;t<12;t++){let n=t/12*Math.PI*2+z()*.25,r=.2+Math.cos(n)*(8.6+z()*1.6),i=-15.5+Math.sin(n)*(8.4+z()*1.6);e.push({x:r,y:Ue(r,i)-.15,z:i,escala:.85+z()*.65,giro:z()*Math.PI*2})}ze(l,Le,e,!1,!0)}if(l){let e=[];for(let t=0;t<8;t++)for(let n of[-1,1])for(let r=0;r<7;r++){let i=n*(.56+r*.125+z()*.05),a=8.35+z()*.3,o=Be[t].x+Math.sin(i)*a,s=Be[t].z+Math.cos(i)*a,c=.42+z()*.34;e.push({x:o,y:Ke(o,s)-c*.3,z:s,escala:c,giro:z()*6.28})}ze(l,Le,e,!0,!0)}let u=t.get(`roble`)??t.get(`arbol`);u&&ze(u,G,K(3,4,10,10.5,28,1.15,1.8),!1,!0);let d=t.get(`yarumo`);d&&ze(d,G,K(3,4,6,11,26,1.1,1.55),!1,!0);let f=e.get(`helecho`)??t.get(`helecho`);f&&ze(f,G,K(3,4,14,8.8,20,1,1.6),!0,!1);let p=t.get(`tronco`);p&&ze(p,Ne,K(3,4,4,9.5,18,.9,1.25),!0,!1);let m=t.get(`valla`);if(m){let e=[];for(let t=5;t<=6;t++){let n=Be[t];for(let t of[-1,1])for(let r=-2;r<=2;r++){let i=n.x+t*11.2,a=n.z+r*4.4;e.push({x:i,y:Ue(i,a)-.08,z:a,escala:1.15,giro:Math.PI*.5})}}ze(m,Ne,e,!0,!1)}let h=t.get(`guayacan`);h&&ze(h,G,K(5,6,6,12,28,1.1,1.65),!1,!0);let g=t.get(`cafeto`);g&&ze(g,G,K(5,6,12,9.4,21,.95,1.3),!0,!1);let _=t.get(`finca`);_&&ze(_,Ne,K(5,6,2,16,24,1.35,1.5,!0),!1,!0);let v=t.get(`casa_blanca`);v&&ze(v,Ne,K(7,8,4,12.5,24,1.35,1.65,!0),!1,!0);let y=t.get(`casa_azul`);y&&ze(y,Ne,K(7,8,3,13,25,1.35,1.6,!0),!1,!0);let ee=t.get(`casa_amarilla`);ee&&ze(ee,Ne,K(7,8,3,13,25,1.35,1.6,!0),!1,!0);let b=t.get(`iglesia`);if(b){let e=Be[8],t=e.x-14.5,n=e.z-8.5;ze(b,Ne,[{x:t,y:Ue(t,n)-.15,z:n,escala:1.7,giro:Math.atan2(e.x-t,e.z-n)}],!1,!0)}J(_e.value,!0)}),nt=-1/0,q=new N,J=(e,t=!1)=>{if(!t&&Math.abs(e-nt)<3)return;nt=e;let n=s===`alta`?62:s===`media`?48:34,r=s===`alta`?80:s===`media`?62:44,i=s===`alta`?2:s===`media`?3:4,a=F.elements;for(let t=0;t<Pe.length;t++){let o=Pe[t],c=o.malla.instanceMatrix.array,l=0,u=!1;for(let t=0;t<o.items.length;t++){let d=o.items[t],f=e-d.z;if(f<-3)continue;let p=1;if(o.detalle){if(s===`baja`&&t%2==1||f>=n)continue;p=1-H(n-10,n,f)}else if(t%i!==0){if(f>=r)continue;p=1-H(r-10,r,f)}ce.set(d.x,d.y,d.z),I.setFromEuler(q.set(0,d.giro,0)),le.setScalar(d.escala*p),F.compose(ce,I,le);let m=l*16,h=!0;for(let e=0;e<16;e++)if(c[m+e]!==Math.fround(a[e])){h=!1;break}h||(o.malla.setMatrixAt(l,F),u=!0),l++}o.malla.count=l,o.malla.visible=l>0,u&&l>0&&(o.malla.instanceMatrix.needsUpdate=!0)}},rt=e=>{s=e;let t=e===`alta`?8:e===`media`?4:1;x.tex.anisotropy=t,te.tex.anisotropy=t,T.tex.anisotropy=t;let n=e===`alta`?1:e===`media`?.65:.35;B.geo.instanceCount=Math.round(B.total*n),xe.geo.instanceCount=Math.round(xe.total*n),ye.value=e===`alta`?62:e===`media`?46:30,Te.instanceCount=e===`alta`?28:e===`media`?18:8;for(let t=0;t<Pe.length;t++)Pe[t].malla.castShadow=Pe[t].sombra&&e!==`baja`;J(_e.value,!0)};return rt(s),{grupo:i,listo:tt,altura:Ue,regar:(e,t,n,r)=>{if(e<0||e>=9)return;let i=E.clamp(r,0,1),a=Ve*(1-(1-i)*(1-i)),o=H(0,.14,i);l[e].set(t,n,a,o)},trazar:e=>{let t=e[0],n=t&&t.estacion>0?[{estacion:0,x:.2,z:0,sale:-7.4},...e]:e,r=o(Ye(n)),a=new p(r,R);a.frustumCulled=!1,a.renderOrder=3,i.add(a),fe.fill(-1);for(let e=0;e<n.length-1;e++)fe[n[e].estacion]=e;n!==e&&(h.value[0]=1);let s=e=>{for(let t=0;t<n.length-1;t++){let r=n[t].sale??Be[n[t].estacion].z+7.6;if(e>=r-.6&&e<=n[t+1].z+.4)return Je(n[t],n[t+1],E.clamp((e-r)/(n[t+1].z-r),0,1))}return null};for(let{geo:e}of[B,xe]){let t=e.getAttribute(`aPosE`);for(let e=0;e<t.count;e++){let n=s(t.getZ(e));n&&Math.abs(t.getX(e)-n.x)<n.medio+.1&&t.setW(e,0)}t.needsUpdate=!0}for(let e of Pe)for(let t of e.items){let n=s(t.z),r=n?n.medio+(e.detalle?.7:2.4):0;!n||Math.abs(t.x-n.x)>r||(t.x=n.x+(t.x<n.x?-1:1)*(r+z()*1.6),t.y=Ue(t.x,t.z)-.12)}if(!Re){J(_e.value,!0);return}let c=[];for(let e=0;e<n.length-1;e++){let t=30*Math.max(1,n[e+1].estacion-n[e].estacion);for(let r=0;r<t;r++){let i=.03+(r+z()*.7)/t*.95,a=Je(n[e],n[e+1],i),o=r%2==0?-1:1,s=a.x+o*(a.medio-.1+z()*.5),l=.24+z()**2*.5;c.push({x:s,y:Ke(s,a.z)-l*.2,z:a.z,escala:l,giro:z()*6.28})}}ze(Re,Le,c,!0,!1),J(_e.value,!0)},quebrada:(e,t)=>{let n=fe[e]??-1;n>=0&&(h.value[n]=E.clamp(t,0,1))},actualizar:(e,t,n)=>{y.value=t,_e.value=n.position.z,J(n.position.z)},cambiarCalidad:rt,disponer:()=>{c=!1;for(let e of Pe)e.malla.dispose();for(let e of a)e.dispose()}}}var nt=26,q=22,J=6,rt=.85,it=.15,at=.22;function ot(e,t){let n=new v(t),r=new Float32Array(e.attributes.position.count*3);for(let t=0;t<e.attributes.position.count;t++)n.toArray(r,t*3);return e.setAttribute(`color`,new a(r,3)),e}function st(){let e=new i(1.7,.24,2.5);return e.translate(0,.12,0),ot(e,`#9a8c4a`)}function ct(){let e=new F(.35,10,8);return e.scale(.85,1.15,.85),e.computeBoundingBox(),ot(e,`#4cc3ee`)}function lt(e){let{camino:n,calidad:r,calmado:i,nivel:a}=e,o=new ie,s=[],c=e=>(s.push(e),e),l=new ie;o.add(l);let u=c(B(n,{roughness:.6,metalness:.03})),d=c(B(n,{roughness:.24,metalness:.08})),m=c(st()),h=c(ct()),g=null,_=null,v=1,y=0,ee=!0,b=V(ke).catch(()=>new Map),x=ve().catch(()=>new Map),S=Promise.all([b,x]).then(([e,t])=>{if(!ee)return;let i=e.get(`balsa`)??m;g=new p(i,u),g.frustumCulled=!1,g.receiveShadow=!0,g.castShadow=r!==`baja`,g.castShadow&&(g.customDepthMaterial=n.sombra),l.add(g);let a=t.get(`gota`)??h;a.boundingBox||a.computeBoundingBox();let s=a.boundingBox;s&&(v=.8/Math.max(.05,s.max.y-s.min.y),y=(s.min.y+s.max.y)*.5),_=new ae(a,d,nt),_.instanceMatrix.setUsage(w),_.frustumCulled=!1,_.castShadow=!1,_.receiveShadow=!1,_.count=0,_.visible=!1,o.add(_)}),C=new t,te={estacion:0,x:0,z:-4},ne={estacion:1,x:0,z:22},T=7.6,re=10.2,D=20.6,O=!1,k=0,A=0,j=10.2,M=0,P=0,se=0,F=0,ce=0,I=0,le=!1,ue=0,de=0,L=0,R=0,fe=0,z={x:0,y:0,z:10.2,suelo:0,vel:0,lado:0,giro:0,enAire:!1},pe={alRecoger:()=>{},alCaer:()=>{},alSalpicar:()=>{}},me=Array.from({length:nt},()=>({activa:!1,recogida:!1,tRecogida:0,x:0,y:0,z:0,fase:0})),he=new f,ge=new t,_e=new oe,ye=new N(0,0,0,`YXZ`),U=new t,be=e=>{let t=Math.max(.01,ne.z-T),n=E.clamp((e-T)/t,0,1);return Je(te,ne,n)},xe=(e,t)=>{l.position.set(k,A,j),l.rotation.set(de,L+t,R,`YXZ`),g&&(g.position.y=-.05*e),z.x=k,z.y=A,z.z=j,z.suelo=P,z.vel=se,z.lado=F,z.giro=L+t,z.enAire=le},Se=(e,t,n)=>{te=e,ne=t,G(e.estacion,C),T=e.sale??C.z+7.6,re=C.z+10.2,D=Math.max(re+1,t.z-n),O=!1,le=!1,se=0,M=0,I=0,ue=0,fe=0,j=re;let r=be(j),i=Math.max(.5,r.medio-1);F=ce=E.clamp(.9/i,-1,1),k=r.x+.9,P=Ke(k,j),A=P;let a=be(j-1),o=be(j+1),s=Ke(a.x,j-1),c=Ke(o.x,j+1);de=Math.atan2(s-c,2),L=Math.atan2(o.x-a.x,2),R=0,xe(0,0);for(let e=0;e<nt;e++)me[e].activa=!1,me[e].recogida=!1,me[e].tRecogida=0;let l=C.z+13.5,u=D-4,d=0;for(let t=0;d<nt;t++){let n=l+t*2.3;if(n>u)break;if(t%6==5)continue;let r=be(n),i=Math.sin(d*.55+e.estacion)*.85,a=r.x+i*Math.max(.5,r.medio-1),o=Ke(a,n)+.13+.75,s=me[d];s.activa=!0,s.recogida=!1,s.tRecogida=0,s.x=a,s.y=o,s.z=n,s.fase=d*.72,d++}},Ce=(e,t)=>{let n=a===0?1.6:1.15,r=0;for(let a=0;a<nt;a++){let o=me[a];if(!o.activa)continue;!o.recogida&&O&&Math.abs(j-o.z)<1&&Math.abs(k-o.x)<n&&(o.recogida=!0,o.tRecogida=0,pe.alRecoger(o.x,o.y,o.z));let s=1;if(o.recogida&&(o.tRecogida+=e,s=Math.max(0,1-o.tRecogida/it),s<=.001))o.activa=!1;else if(_){let e=Math.sin(t*3.1+o.fase)*(i?.05:.12),n=v*s;ge.set(o.x,o.y+e-y*n,o.z),_e.setFromEuler(ye.set(0,t*2.1+o.fase,0,`YXZ`)),U.setScalar(n),he.compose(ge,_e,U),_.setMatrixAt(r++,he)}}_&&(_.count=r,_.visible=r>0,r>0&&(_.instanceMatrix.needsUpdate=!0))};return{grupo:o,listo:S,momento:z,esperar:Se,arrancar:()=>{O=!0,le=!1,ue=0},arrastrar:e=>{O&&(ce=E.clamp(ce+e,-1,1))},timon:e=>{I=E.clamp(e,-1,1)},brincar:()=>!O||le?!1:(M=J,le=!0,ue=i?0:rt,!0),actualizar:(e,t,n)=>{let r=Math.max(0,e),o=Math.max(.01,ne.z-T),s=E.clamp((j-T)/o,0,1),c=H(s-.03,s+.02,n),l=!1;if(!O){se=0,M=0,le=!1,P=Ke(k,j)+c*.13;let e=c*Math.sin(t*2.5)*(i?.012:.03);A=P+e;let n=r>0?1-Math.exp(-6*r):1;return R+=(c*Math.sin(t*1.9)*.035-R)*n,xe(c,0),Ce(r,t),!1}se+=((i?5:a===0?6:7.4)-se)*(1-Math.exp(-1.6*r));let u=Math.max(0,D-j);se=Math.min(se,Math.sqrt(Math.max(0,12*u))),j+=se*r,(j>=D-.05||u<.06)&&(j=D,se=0,O=!1,l=!0),ce=E.clamp(ce+I*2.2*r,-1,1);let d=F;F+=(ce-F)*(1-Math.exp(-7*r));let f=r>1e-5?(F-d)/r:0,p=be(j);k=p.x+F*Math.max(.5,p.medio-1);let m=Ke(k,j)+.13;P=m;let h=A;M-=q*r,A+=M*r,A<=m?(le&&-M>2.5&&(pe.alCaer(E.clamp((-M-2.5)/8,.25,1)),pe.alSalpicar(k,m,j)),A=m,M=r>1e-4?Math.min(2.2,(m-h)/r):0,le=!1):A>m+.05&&(le=!0),fe-=r,!le&&se>2.4&&fe<=0&&(fe=i?.34:.2,pe.alSalpicar(k,m+.04,j+1.05)),ue>0&&(ue=Math.max(0,ue-r));let g=ue>0?H(0,1,1-ue/rt)*Math.PI*2:0,_=be(j-1),v=be(j+1),y=Ke(k,j-1),ee=Ke(k,j+1),b=le?E.clamp(-M*.045,-.35,.42):Math.atan2(y-ee,2),x=Math.atan2(v.x-_.x,2)+I*.22+E.clamp(f*.08,-.18,.18),S=E.clamp(-f*.09,-.22,.22),C=r>0?1-Math.exp(-7*r):1;return de+=(b-de)*C,L+=(x-L)*C,R+=(S-R)*C,xe(1,g),Ce(r,t),l},asiento:e=>e.set(0,at,0).applyQuaternion(l.quaternion).add(l.position),avisos:pe,xAdelante:e=>be(j+e).x,avance:()=>E.clamp((j-re)/Math.max(.1,D-re),0,1),disponer:()=>{ee=!1,_?.dispose(),_=null,g=null,o.clear();for(let e of s)e.dispose()}}}var ut=()=>({p:new t,m:new t,fov:46}),dt=Array.from({length:32},()=>new t),ft=0,Y=(e,t,n)=>{dt[ft++].set(e,t,n)},X=new t,pt=new t,Z=new t,Q=new t,mt=new t,ht=new t(0,1,0);function gt(e,t,n,r,i){pt.crossVectors(X,ht).normalize(),Z.crossVectors(pt,X);let a=Math.tan(E.degToRad(e/2)),o=a*t*(1-2*n.der),s=a*t*(1-2*n.izq),c=a*(1-2*n.arriba),l=a*(1-2*n.abajo),u=-1/0,d=1/0,f=-1/0,p=1/0;for(let e=0;e<ft;e++){let t=dt[e],n=t.dot(pt),r=t.dot(Z),i=t.dot(X);u=Math.max(u,n-o*i),d=Math.min(d,n+s*i),f=Math.max(f,r-c*i),p=Math.min(p,r+l*i)}let m=Math.min((d-u)/(s+o),(p-f)/(c+l)),h=(u+o*m+d-s*m)/2,g=E.lerp(f+c*m,p-l*m,r);i.p.set(0,0,0).addScaledVector(pt,h).addScaledVector(Z,g).addScaledVector(X,m),i.m.copy(i.p).addScaledVector(X,24),i.fov=e}var $=(e,t=0)=>{let n=E.degToRad(e),r=E.degToRad(t);X.set(Math.sin(r)*Math.cos(n),-Math.sin(n),-Math.cos(r)*Math.cos(n))};function _t(e,t,n,r,i){G(t,i);let a=Fe(i.z);return e===`salida`?i.z+=9.8:e===`tablero`?(i.x-=r?2.5:5.75,i.z=a+(r?2.7:1.5)):e===`pregunta`?(i.x-=r?2.3:6.25,i.z=a+(r?4.9:1.5)):e===`riego`?(i.x+=n*5.5,i.z=a+1.4):(i.x+=r?1.5:2.4,i.z+=3.6),i}var vt=(e,t=2.1)=>{for(let n of[-.8,.8])Y(e.x+n,e.y-.05,e.z),Y(e.x+n,e.y+t,e.z)};function yt(e,t,n,r,i){let a=n<1;_t(e,t.estacion,t.lado,a,mt),G(t.estacion,Q);let o=Fe(Q.z);if(ft=0,e===`tablero`){for(let e of[0,t.filas-1]){let n=Ne(Q.y,e,t.filas),r=Pe(Q.z,e,t.filas)+(e===0?-1.3:1);for(let i of[-1,1])Y(Q.x+i*(t.columnas+.25),n+(e===0?1.5:.4),r)}for(let e of[-1,1])Y(Q.x+e*(a?3.2:4.4),Q.y+.5,o+(a?1.2:1.5));a?Y(mt.x,mt.y,mt.z):vt(mt),$(a?41:33),gt(a?50:46,n,{arriba:Math.max(.1,r),abajo:a?.17:.05,izq:a?.025:.02,der:a?.025:.16},.72,i)}else if(e===`pregunta`){let e=t.letreros,s=e.y+e.alto/2;for(let t of[0,2]){let n=e.x[t]+(t===0?-1:1)*(e.ancho/2+.06);Y(n,s+(a?.7:.35),e.z),Y(n,e.y-e.alto/2,e.z)}for(let e of[-3.4,3.4])Y(Q.x+e,Q.y-(a?.5:.15),o+2.5);a?Y(mt.x,mt.y,mt.z):vt(mt),$(a?13:11),gt(a?50:44,n,{arriba:Math.max(.12,r+.012),abajo:a?.16:.03,izq:.015,der:.015},a?.78:1,i)}else if(e===`riego`){let e=Q.x+t.lado*6.85;for(let t of[-1,1])Y(e+t*2.5,Q.y,Q.z+1.4),Y(e+t*2.5,Q.y+2.6,Q.z-2);vt(mt),a||Y(Q.x+t.lado*.4,Q.y,o+2.4),$(a?20:16,t.lado*7),gt(a?52:46,n,{arriba:Math.max(a?.2:.1,r+.02),abajo:a?.18:.05,izq:.03,der:.03},.6,i)}else if(e===`salida`){for(let e of[-1,1])Y(mt.x+e*(a?1.25:2.6),mt.y-.15,mt.z),Y(mt.x+e*(a?1.25:2.6),mt.y+(a?2.6:3.1),mt.z);$(6,0),gt(48,n,{arriba:a?.34:.2,abajo:a?.14:.05,izq:.02,der:.02},1,i)}else{for(let e of[-1,1])Y(Q.x+e*(a?2.7:5.2),Q.y-.1,Q.z+2.2),Y(Q.x+e*(a?1.6:4.6),Q.y+5.6,Q.z);vt(mt),$(2.5,0),gt(a?54:46,n,{arriba:a?.2:.08,abajo:.06,izq:.02,der:.02},1,i)}}function bt(e,t,n,r,i,a){let o=i<1,s=o?13.2:10.6;a.p.set(E.lerp(e,r,.62),t+(o?8.6:5.9),n+s),a.m.set(E.lerp(e,r,.3),t+(o?-.9:.1),n+(o?3:1.4)),a.fov=o?56:50}var xt=8;function St(e){let n=0,r=0;for(let{geo:t}of e)n+=t.attributes.position.count,r+=t.index?t.index.count:t.attributes.position.count;let i=new Float32Array(n*3),o=new Float32Array(n*3),s=new Float32Array(n*3),c=new Uint32Array(r),u=new t,f=new d,p=0,m=0;for(let{geo:t,m:n,color:r}of e){let e=t.attributes.position,a=t.attributes.normal,l=t.attributes.color;f.getNormalMatrix(n);for(let t=0;t<e.count;t++)u.fromBufferAttribute(e,t).applyMatrix4(n).toArray(i,(p+t)*3),u.fromBufferAttribute(a,t).applyMatrix3(f).normalize().toArray(o,(p+t)*3),u.set(1,1,1),l&&u.fromBufferAttribute(l,t),r&&u.set(u.x*r.r,u.y*r.g,u.z*r.b),u.toArray(s,(p+t)*3);if(t.index)for(let e=0;e<t.index.count;e++)c[m++]=t.index.getX(e)+p;else for(let t=0;t<e.count;t++)c[m++]=p+t;p+=e.count}let h=new l;return h.setAttribute(`position`,new a(i,3)),h.setAttribute(`normal`,new a(o,3)),h.setAttribute(`color`,new a(s,3)),h.setIndex(new a(c,1)),h.computeBoundingSphere(),h}function Ct(e,t){return!e||!e.visible?[]:Array.from({length:e.count},(n,r)=>{let i=new f;e.getMatrixAt(r,i),t&&i.premultiply(t);let a;return e.instanceColor&&e.getColorAt(r,a=new v),{geo:e.geometry,m:i,color:a}})}function wt(e,t){let n=new v(t),r=new Float32Array(e.attributes.position.count*3);for(let t=0;t<e.attributes.position.count;t++)n.toArray(r,t*3);return e.setAttribute(`color`,new a(r,3)),e}function Tt(){let e=new i(8.4,1.3,1.8);return e.translate(0,.65,0),wt(e,`#8a5d38`)}function Et(){let e=new i(1.7,1.5,.24);return e.translate(0,.75,0),wt(e,`#6f482a`)}function Dt(){let e=new i(1.3,1.15,.14);return e.translate(0,.58,0),wt(e,`#b07b46`)}function Ot(){return wt(new h(.42,.075,8,16),`#5d3b22`)}function kt(){let e=new i(2.3,2.2,.14);return e.translate(0,1.1,0),wt(e,`#7b5230`)}function At(){let e=new i(1.22,.26,2.5);return e.translate(0,-.14,1.25),wt(e,`#7c766d`)}function jt(){let e=[],t=[],n=[];for(let n=0;n<=12;n++){let r=n/12,i=r*2.55,a=.26*(1-r)-r*r*.55,o=.44*(.9+.18*r);e.push(-o,a,i,o,a,i),t.push(0,r,1,r)}for(let e=0;e<12;e++){let t=e*2;n.push(t,t+2,t+1,t+1,t+2,t+3)}let r=new l;return r.setAttribute(`position`,new T(e,3)),r.setAttribute(`uv`,new T(t,2)),r.setIndex(n),r}function Mt(e){let{camino:n}=e,r=e.calmado??!1,i=new ie,a=[],o=e=>(a.push(e),e),s=e.agua.uniforms.uTiempo,c=o(De(`/texturas/golf/madera.webp`,e.aniso)),l=o(Oe(B(n,{roughness:.68,metalness:.04}),c,.42,.7)),u=new ie;i.add(u);let d=o(Tt()),h=o(Et()),g=o(Dt()),_=o(Ot()),y=o(kt()),ee=o(At()),b=o(jt()),x=null,S=null,C=null,te=null,ne=null,T=new ae(ee,l,3);T.frustumCulled=!1,T.receiveShadow=!0,T.castShadow=e.calidad!==`baja`,T.castShadow&&(T.customDepthMaterial=n.sombra),u.add(T);let re=o(new m(7.96,1.46,1,1).rotateX(-Math.PI*.5)),O={value:new D(0,0)},k=o(new j({uniforms:{...e.agua.uniforms,uCae:O},vertexShader:`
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
        ${Ee}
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
      `,transparent:!0,depthWrite:!1})),A=new p(re,k);A.renderOrder=4,A.visible=!1,u.add(A);let M=t=>o(new j({uniforms:{...e.agua.uniforms,uFlujo:t},vertexShader:`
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
          ${Ee}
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
        `,transparent:!0,depthWrite:!1,side:2})),P=[0,1,2].map(e=>{let t={value:0},n=new p(b,M(t));return n.visible=!1,n.renderOrder=6,n.position.set(Me[e],-.46,.94),n.rotation.y=(e-1)*.16,u.add(n),{malla:n,uFlujo:t}}),se=(t,r)=>{let i=new ae(t,l,3);return i.instanceMatrix.setUsage(w),i.frustumCulled=!1,i.receiveShadow=!0,i.castShadow=r&&e.calidad!==`baja`,i.castShadow&&(i.customDepthMaterial=n.sombra),u.add(i),i},F=!0,ce=V(ke).catch(()=>new Map).then(t=>{F&&(x=new p(t.get(`tanque`)??d,l),x.position.set(0,-.88,0),x.frustumCulled=!1,x.receiveShadow=!0,x.castShadow=e.calidad!==`baja`,x.castShadow&&(x.customDepthMaterial=n.sombra),u.add(x),S=se(t.get(`compuerta`)??h,!0),C=se(t.get(`compuerta_hoja`)??g,!0),te=se(t.get(`compuerta_rueda`)??_,!0),ne=se(t.get(`poste_letrero`)??y,!1))}),I=ye(e.aniso),le=o(new m(1,1)),ue=I.materiales.map((e,t)=>{let n=new ie,r=new p(le,e);r.renderOrder=t===1?13:12;let a=new p(le,I.equis);return a.renderOrder=14,a.visible=!1,n.add(r,a),n.visible=!1,i.add(n),{raiz:n,hoja:r,equis:a}}),L=[0,1,2].map(()=>({estado:`oculto`,t:0,abre:0,abreMeta:0,ruedaAng:0,escalaLet:0,opacLet:1})),R=G(0),fe=!1,z=.69,pe=null,me=[],he=0,ge=0,H=0,_e=!1,ve=new v(`#ffffff`),U=new v(`#9ea5ab`),be=de.map(e=>new v(e).lerp(ve,.58)),xe=()=>fe?2.74:3.52,Se=()=>1.32+xe()*z/2,Ce=1.16,we=e=>(e-1)*(fe?2.8:3.65),Te=new f,W=new t,Ae=new oe,je=new N,Ne=new t,Pe=new t,Le=new t,Re=new f().makeScale(0,0,0),ze=e=>{G(e,R);let t=Fe(R.z);u.position.set(R.x,R.y,t),Ie(n,R.z);for(let e=0;e<3;e++)W.set(Me[e],-.62,.92),Ae.setFromEuler(je.set(.18,(e-1)*.16,0,`YXZ`)),Ne.set(1,1,1),Te.compose(W,Ae,Ne),T.setMatrixAt(e,Te);T.instanceMatrix.needsUpdate=!0};return ze(0),{grupo:i,listo:ce,poner:(e,t,n)=>{me=t,z=I.poner(e,t,n)},entrar:e=>{fe=e,_e=!0,pe=null;for(let e=0;e<3;e++){let t=L[e];t.estado=`entra`,t.t=-e*.08,t.escalaLet=.01,t.opacLet=0,t.abreMeta=0,t.abre=0}},marcar:e=>{pe=e},abrir:(e,t)=>{e<0||e>2||(L[e].abreMeta=E.clamp(t,0,1))},acierto:e=>{if(!(e<0||e>2)){pe=null;for(let t=0;t<3;t++)L[t].t=0,t===e?(L[t].estado=`acierto`,L[t].abreMeta=1):L[t].estado!==`oculto`&&(L[t].estado=`sale`)}},error:e=>{e<0||e>2||(me.includes(e)||(me=[...me,e]),L[e].estado=`no`,L[e].t=0,L[e].abreMeta=0,pe=null)},salir:()=>{_e=!1,pe=null;for(let e=0;e<3;e++)L[e].estado=`oculto`,L[e].opacLet=0,ue[e].raiz.visible=!1},llenar:(e,t)=>{he=E.clamp(e,0,1),t!==void 0&&(O.value.x=t-R.x,H=1)},medidas:()=>{let e=xe();return{ancho:e,alto:e*z,x:[0,1,2].map(e=>R.x+we(e)),y:R.y+Se(),z:Fe(R.z)+Ce}},estacion:e=>{ze(e)},centro:(e,t)=>{let n=Math.max(0,Math.min(2,e));return t.set(R.x+Me[n],R.y+.15,Fe(R.z)+.92)},tope:()=>{let e=xe()*z;return R.y+Se()+e*.5+.45},enPantalla:(e,t,n,r)=>{let i=xe(),a=i*z,o=Fe(R.z);for(let s=0;s<3;s++){let c=L[s];if(!_e||c.estado===`oculto`||c.estado===`sale`){r(s,0,0,0,0);continue}let l=R.x+we(s),u=R.y+Se(),d=i*.5;if(Pe.set(l-d,u+a*.5,o+Ce).project(e),Le.set(l+d,R.y-.9,o+.96).project(e),Pe.z>1||Le.z>1){r(s,0,0,0,0);continue}let f=(Pe.x+1)*.5*t,p=(Le.x+1)*.5*t,m=(1-Pe.y)*.5*n,h=(1-Le.y)*.5*n;r(s,Math.min(f,p),Math.min(m,h),Math.abs(p-f),Math.abs(h-m))}},congelar:()=>{let e=new ie;u.updateMatrixWorld(!0);let t=u.matrixWorld,n=[...Ct(T,t),...Ct(S,t),...Ct(C,t),...Ct(te,t)];x&&n.push({geo:x.geometry,m:x.matrixWorld.clone()});let r=new p(St(n),l);if(r.receiveShadow=!0,e.add(r),A.visible){let t=new p(re,k);t.position.setFromMatrixPosition(A.matrixWorld),t.renderOrder=4,e.add(t)}for(let t of P){if(!t.malla.visible)continue;let n=new p(b,M({value:t.uFlujo.value}));n.applyMatrix4(t.malla.matrixWorld),n.renderOrder=6,e.add(n)}return{grupo:e,disponer:()=>{e.removeFromParent(),r.geometry.dispose()}}},ocultar:()=>{_e=!1,he=0,ge=0,H=0,O.value.y=0;for(let e=0;e<3;e++)L[e].estado=`oculto`,L[e].abre=0,L[e].abreMeta=0,P[e].malla.visible=!1,ue[e].raiz.visible=!1},actualizar:(e,t,i)=>{let a=Math.max(0,e);s.value=i,Ie(n,R.z,i),ge+=(he-ge)*(a>0?1-Math.exp(-5.5*a):1),O.value.y+=(H-O.value.y)*(1-Math.exp(-4*a)),A.visible=ge>.01,A.visible&&A.position.set(0,-.74+ge*1.02,0);let o=xe(),c=o*z,l=Fe(R.z),u=r?.45:1;for(let e=0;e<3;e++){let n=L[e],r=Me[e],i=me.includes(e);n.t+=a;let s=0,d=0;if(n.estado===`entra`){let e=Math.min(1,Math.max(0,n.t/.42));n.escalaLet=1-(1-e)**3+Math.sin(e*Math.PI)*.08,n.opacLet=Math.min(1,e*1.6),e>=1&&(n.estado=`quieto`)}else if(n.estado===`no`){let e=Math.max(0,1-n.t/.85);s=Math.sin(n.t*36)*.08*e*u,d=Math.sin(n.t*10)*.55*e,n.abreMeta=0,n.escalaLet+=((i?.92:1)-n.escalaLet)*(1-Math.exp(-10*a)),n.t>.9&&(n.estado=`quieto`)}else if(n.estado===`acierto`){n.abreMeta=1;let e=Math.min(1,n.t/.55);n.escalaLet=1+Math.sin(e*Math.PI)*.14,n.opacLet=Math.max(0,1-Math.max(0,(n.t-.55)/.5))}else n.estado===`sale`?(n.escalaLet+=(.72-n.escalaLet)*(1-Math.exp(-8*a)),n.opacLet=Math.max(0,1-n.t/.45),n.opacLet<=.01&&(n.estado=`oculto`)):n.estado===`quieto`&&(n.escalaLet+=((i?.9:pe===e?1.08:1)-n.escalaLet)*(a>0?1-Math.exp(-10*a):1),n.opacLet=1);n.abre+=(n.abreMeta-n.abre)*(a>0?1-Math.exp(-6.5*a):1);let f=-n.abre*Math.PI*2.6+d;n.ruedaAng+=(f-n.ruedaAng)*(a>0?1-Math.exp(-10*a):1),S&&(W.set(r,-.94,.92),Ae.identity(),Ne.set(1,1,1),Te.compose(W,Ae,Ne),S.setMatrixAt(e,Te),S.setColorAt(e,i?U:be[e])),C&&(W.set(r+s,-.92+n.abre*.94,.95),Ae.identity(),Ne.set(1,1,1),Te.compose(W,Ae,Ne),C.setMatrixAt(e,Te)),te&&(W.set(r,.58,1.12),Ae.setFromEuler(je.set(0,0,n.ruedaAng)),Ne.set(1,1,1),Te.compose(W,Ae,Ne),te.setMatrixAt(e,Te));let p=P[e];p.uFlujo.value=n.abre,p.malla.visible=n.abre>.03;let m=we(e),h=_e&&n.estado!==`oculto`&&n.opacLet>.02;ne&&(h?(W.set(m,-.25,.36),Ae.identity(),Ne.set(o/2.25*n.escalaLet,(Se()+c/2+.52)/2*n.escalaLet,1),Te.compose(W,Ae,Ne),ne.setMatrixAt(e,Te)):ne.setMatrixAt(e,Re));let g=ue[e];if(g.raiz.visible=h,h){let r=R.y+Se()+(pe===e?.14:0);g.raiz.position.set(R.x+m,r,l+Ce),g.raiz.quaternion.copy(t.quaternion),n.estado===`no`?g.raiz.rotateZ(s*1.4):i&&g.raiz.rotateZ(-.05),g.raiz.scale.setScalar(n.escalaLet),g.hoja.scale.set(o,c,1),g.equis.scale.setScalar(o*.28),g.equis.position.set(o*.42,c*.38,.04),I.materiales[e].opacity=n.opacLet,g.equis.visible=i&&n.opacLet>.4}}S&&(S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0)),C&&(C.instanceMatrix.needsUpdate=!0),te&&(te.instanceMatrix.needsUpdate=!0),ne&&(ne.instanceMatrix.needsUpdate=!0)},disponer:()=>{F=!1,T.dispose(),S?.dispose(),C?.dispose(),te?.dispose(),ne?.dispose(),I.disponer();for(let e of a)e.dispose()}}}function Nt(e,t){let n=new v(t),r=new Float32Array(e.attributes.position.count*3);for(let t=0;t<e.attributes.position.count;t++)n.toArray(r,t*3);return e.setAttribute(`color`,new a(r,3)),e}function Pt(t){return{surcos:t(Nt(new i(4,.22,3).translate(0,.11,0),`#826142`)),mataFresa:t(Nt(new e(.32,0).translate(0,.28,0),`#489e3c`)),mataPapa:t(Nt(new e(.42,0).translate(0,.38,0),`#58a842`)),mataCebolla:t(Nt(new s(.24,.85,6).translate(0,.42,0),`#56b248`)),bebedero:t(Nt(new i(2.2,.65,.9).translate(0,.32,0),`#7a5233`)),fuente:t(Nt(new o(.45,1.35,3,10).translate(0,1.5,0),`#a8a092`)),molino:t(Nt(new i(2.6,2.5,2.4).translate(0,1.25,0),`#b69c7e`)),rueda:t(Nt(new h(1.4,.16,8,16).rotateY(Math.PI*.5),`#6e492a`)),colibri:t(Nt(new s(.09,.38,6).rotateX(Math.PI*.5),`#25a882`)),ala:t(Nt(new m(.26,.12).translate(.13,0,0),`#4bdcb0`)),trucha:t(Nt(new s(.12,.68,6).rotateX(-Math.PI*.5),`#72a8b8`)),rana:t(Nt(new F(.16,8,6).translate(0,.14,0),`#4eb842`)),piedra:t(Nt(new e(.46,0).scale(1.2,.6,1).translate(0,.2,0),`#7c807c`)),flor:t(Nt(new F(.26,7,5).translate(0,.45,0),`#f26b8a`))}}function Ft(){let e=[],t=[],n=[],r=[];for(let i=0;i<10;i++){let a=i/10*Math.PI*2,o=Math.cos(a),s=Math.sin(a),c=e.length/3;for(let r=0;r<=9;r++){let i=r/9,a=.06+i*1.2,c=1.35*i-3.45*i*i,l=.035+i*.075;for(let r of[-1,1])e.push(o*a-s*l*r,c,s*a+o*l*r),t.push(o*.6,.8,s*.6),n.push((r+1)/2,1-i)}for(let e=0;e<9;e++){let t=c+e*2;r.push(t,t+2,t+1,t+1,t+2,t+3)}}let i=new l;return i.setAttribute(`position`,new T(e,3)),i.setAttribute(`normal`,new T(t,3)),i.setAttribute(`uv`,new T(n,2)),i.setIndex(r),i}function It(e){let t=E.clamp(e,0,1);if(t<=0)return 0;let n=t-1;return Math.max(0,1+2.70158*n*n*n+1.70158*n*n)}function Lt(e){let{camino:t,calidad:n}=e,r=e.calmado??!1,i=new ie,a=[],s=e=>(a.push(e),e),l=s(B(t,{roughness:.72,metalness:.03})),u=s(B(t,{roughness:.68,metalness:.02,side:2})),d=s(B(t,{roughness:.35,metalness:.2,side:2})),h=t=>s(new j({uniforms:{...e.agua.uniforms},vertexShader:`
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
          ${Ee}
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
        `,transparent:!0,depthWrite:!1,side:2})),g=h(!1),v=h(!0),y=s(new m(1.75,.56).rotateX(-Math.PI*.5)),ee=s(new _(1,20).rotateX(-Math.PI*.5)),b=s(new o(.1,.24,1.6,8,1,!0)),x=s(Ft()),S=Pt(s),C=new Map,te=!0,ne=!1,T=[],re=new Map,D=new Map,O=[],k=(e,t)=>C.get(e)??t,A=(e,r,i=!0)=>{let a=new p(e,r);return a.frustumCulled=!1,a.receiveShadow=!0,a.castShadow=i&&n!==`baja`,a.castShadow&&(a.customDepthMaterial=t.sombra),a},oe=[],M=(e,r,i,a)=>{let o=new ae(e,r,i);return o.instanceMatrix.setUsage(w),o.frustumCulled=!1,o.receiveShadow=!0,o.castShadow=a&&n!==`baja`,o.castShadow&&(o.customDepthMaterial=t.sombra),oe.push(o),o},N=new c,P=new c,se=new f,F=(e,t,n,r)=>{if(Math.abs(t-e.puesto)<1e-4&&(r===0||t<.02))return;e.puesto=t;let i=e.sitios.length;if(e.malla.visible=t>.004,e.malla.visible){for(let a=0;a<i;a++){let o=e.sitios[a],s=Math.max(.001,It((t-a/i*e.reparto)/e.dura));N.position.set(o.x,o.y,o.z),N.rotation.set(0,o.giro,r?Math.sin(n*2.4+a*.9)*.05*r:0),N.scale.setScalar(s),N.updateMatrix(),e.malla.setMatrixAt(a,N.matrix)}e.malla.instanceMatrix.needsUpdate=!0}},ce=(e,a)=>{let o=D.get(e),s=re.get(e)??(o?o.u:0);o&&(o.raiz.removeFromParent(),o.vaca&&o.vaca.grupo.removeFromParent(),D.delete(e));let c=G(e),f=e%2==0?1:-1,m=new ie,h=e===8;m.position.set(c.x+(h?0:f*6.85),c.y,c.z-.55),m.rotation.y=h?0:-f*.32,i.add(m);let _={estacion:e,tipo:a,u:s,uSuave:s,raiz:m,lado:f,matas:null,rana:null,aguaDisco:null,vaca:null,vacaPosX:0,colibries:null,rueda:null,chorroMolino:null,truchas:null,platosAgua:[],chorroFuente:null};if(a===`fresas`||a===`papas`||a===`cebolla`){let e=A(k(`surcos`,S.surcos),l,!1);m.add(e);let t=a===`fresas`?k(`mata_fresa`,S.mataFresa):a===`papas`?k(`mata_papa`,S.mataPapa):k(`mata_cebolla`,S.mataCebolla),r=n===`baja`?3:4,i=[];for(let e=0;e<5;e++)for(let t=0;t<r;t++)i.push({x:-1.4+t*2.8/(r-1)+(e%2==0?.12:-.12),y:.16,z:-1.1+e*.55,giro:(e*1.3+t*2.1)%(Math.PI*2)});_.matas={malla:M(t,u,i.length,n===`alta`),sitios:i,reparto:.68,dura:.32,puesto:-1},m.add(_.matas.malla);let o=A(k(`rana`,S.rana),u,!1);o.position.set(-f*1.75,.04,1.25),o.scale.setScalar(.001),m.add(o),_.rana=o}else if(a===`bebedero`){let e=A(k(`bebedero`,S.bebedero),l,!0);m.add(e);let i=new p(y,g);i.position.set(0,.18,0),i.visible=!1,i.renderOrder=4,m.add(i),_.aguaDisco=i;let a=U(`vaca`,{camino:t,calidad:n,calmado:r});O.push(a),a.grupo.position.set(f*2.9,0,.45),a.grupo.rotation.y=f>0?Math.PI*.55:-Math.PI*.55,m.add(a.grupo),_.vaca=a,_.vacaPosX=f*2.9}else if(a===`flores`){let e=A(k(`surcos`,S.surcos),l,!1);e.scale.set(.88,.75,.92),m.add(e);let t=k(`mata_mora`,S.flor),n=[];for(let e=0;e<14;e++){let t=e*2.4,r=.35+Math.sqrt(e/14)*1.35;n.push({x:Math.cos(t)*r,y:.12,z:Math.sin(t)*r*.78,giro:t})}_.matas={malla:M(t,u,n.length,!1),sitios:n,reparto:.55,dura:.35,puesto:-1},m.add(_.matas.malla),_.colibries={cuerpos:M(k(`colibri`,S.colibri),d,3,!1),alas:M(k(`colibri_ala`,S.ala),d,6,!1)},_.colibries.cuerpos.visible=_.colibries.alas.visible=!1,m.add(_.colibries.cuerpos,_.colibries.alas)}else if(a===`molino`){let e=A(k(`molino_agua`,S.molino),l,!0);m.add(e);let t=A(k(`molino_rueda`,S.rueda),l,!0);t.position.set(-f*1.48,1.38,.15),m.add(t),_.rueda=t;let n=new p(b,v);n.position.set(-f*1.48,2.35,-.35),n.scale.set(.85,.95,.85),n.visible=!1,n.renderOrder=5,m.add(n),_.chorroMolino=n}else if(a===`truchas`){let e=k(`piedra_laguna`,S.piedra),t=M(e,l,9,!1);for(let e=0;e<9;e++){let n=e/9*Math.PI*2;N.position.set(Math.cos(n)*2.05,-.12,Math.sin(n)*1.75),N.rotation.set(0,n+.5,0),N.scale.setScalar(.5+e%3*.12),N.updateMatrix(),t.setMatrixAt(e,N.matrix)}m.add(t);let n=new p(ee,g);n.scale.set(1.85,1,1.55),n.position.set(0,.04,0),n.visible=!1,n.renderOrder=4,m.add(n),_.aguaDisco=n,_.truchas=M(k(`trucha`,S.trucha),d,3,!1),_.truchas.visible=!1,m.add(_.truchas);let r=A(k(`rana`,S.rana),u,!1);r.position.set(-1.55,.34,1.1),r.scale.setScalar(.001),m.add(r),_.rana=r}else{let e=A(k(`fuente`,S.fuente),l,!0);m.add(e);let t=[{y:2.52,r:.48},{y:1.62,r:.86},{y:.68,r:1.32}];for(let e=0;e<t.length;e++){let n=new p(ee,g);n.position.set(0,t[e].y,0),n.scale.set(t[e].r,1,t[e].r),n.visible=!1,n.renderOrder=4,m.add(n),_.platosAgua.push(n)}let n=new p(x,v);n.position.set(0,2.95,0),n.visible=!1,n.renderOrder=5,m.add(n),_.chorroFuente=n}D.set(e,_)};return{grupo:i,listo:V(ke).catch(()=>new Map).then(e=>{if(te){C=e,ne=!0;for(let e=0;e<T.length;e++)ce(T[e].estacion,T[e].tipo);T.length=0}}),poner:(e,t)=>{if(!(e<0||e>=9)){if(ne)ce(e,t);else{let n=T.findIndex(t=>t.estacion===e);n>=0?T[n].tipo=t:T.push({estacion:e,tipo:t})}}},crecer:(e,t)=>{let n=E.clamp(t,0,1);re.set(e,n);let r=D.get(e);r&&(r.u=n)},actualizar:(e,t,n)=>{let i=Math.max(0,e),a=r?.5:1;D.forEach(e=>{let o=Math.abs(e.estacion-n)<1.6;e.uSuave+=(e.u-e.uSuave)*(i>0?1-Math.exp(-5*i):1);let s=e.uSuave;if(e.tipo===`fresas`||e.tipo===`papas`||e.tipo===`cebolla`){if(e.matas&&F(e.matas,s,t,o?a:0),e.rana){let n=It((s-.58)/.3),r=n>.5?Math.max(0,Math.sin(t*3.1+e.estacion))**4*.42*a:0;e.rana.scale.setScalar(Math.max(.001,n)),e.rana.position.y=.04+r}}else if(e.tipo===`bebedero`){if(e.aguaDisco&&(e.aguaDisco.visible=s>.03,e.aguaDisco.position.y=.2+s*.34),e.vaca){let t=e.lado*E.lerp(2.9,1.38,H(.12,.65,s))-e.vacaPosX,n=i>0?Math.sign(t)*Math.min(Math.abs(t),1.45*i):t;e.vacaPosX+=n,e.vaca.grupo.position.x=e.vacaPosX;let r=i>0?Math.abs(n)/i:0,a=H(.62,.88,s)*+(r<.2);o&&e.vaca.actualizar(i,{vel:r,pasta:a})}}else if(e.tipo===`flores`){e.matas&&F(e.matas,s,t,o?a:0);let n=s>.28&&o,i=e.colibries;if(i&&(i.cuerpos.visible=i.alas.visible=n,n)){let e=H(.28,.58,s)*1.5;for(let n=0;n<3;n++){let o=n*2.15,s=.75+n*.38,c=t*.45+o,l=(Math.floor(c)+H(.6,1,c%1))*1.57+o,u=Math.cos(l)*s+Math.sin(t*1.4+o)*.14,d=Math.sin(l)*s*.8+Math.cos(t*1.2+o)*.14,f=1.25+n*.28+Math.sin(t*4.2+o)*.09*a;N.position.set(u,f,d),N.rotation.set(0,Math.atan2(-u,-d),0),N.scale.setScalar(e),N.updateMatrix(),i.cuerpos.setMatrixAt(n,N.matrix);let p=Math.sin(t*(r?18:42)+o)*.95;for(let e of[1,-1])P.position.set(.04*e,.04,0),P.rotation.set(0,0,p*e),P.scale.set(e,1,1),P.updateMatrix(),i.alas.setMatrixAt(n*2+(e>0?0:1),se.multiplyMatrices(N.matrix,P.matrix))}i.cuerpos.instanceMatrix.needsUpdate=!0,i.alas.instanceMatrix.needsUpdate=!0}}else if(e.tipo===`molino`){if(e.chorroMolino&&(e.chorroMolino.visible=s>.08,e.chorroMolino.scale.set(.85*H(.08,.35,s),.95,.85*H(.08,.35,s))),e.rueda){let t=H(.12,.85,s)*(r?1.15:2.1);e.rueda.rotation.x+=t*i}}else if(e.tipo===`truchas`){if(e.aguaDisco){e.aguaDisco.visible=s>.04;let t=H(.04,.55,s);e.aguaDisco.scale.set(1.85*t,1,1.55*t),e.aguaDisco.position.y=.04+t*.14}if(e.truchas&&(e.truchas.visible=s>.38&&o,e.truchas.visible)){for(let n=0;n<3;n++){let r=(t*.55+n*.33)%1,i=t*.9+n*2.1,o=.65+n*.25,s=-.12,c=0;if(r<.42){let e=r/.42;s=.08+Math.sin(e*Math.PI)*1.25*a,c=(.5-e)*1.45}N.position.set(Math.cos(i)*o,s,Math.sin(i)*o*.85),N.rotation.set(c,-i,0,`YXZ`),N.scale.setScalar(1.25),N.updateMatrix(),N.rotation.order=`XYZ`,e.truchas.setMatrixAt(n,N.matrix)}e.truchas.instanceMatrix.needsUpdate=!0}if(e.rana){let n=It((s-.45)/.3),r=n>.5?Math.max(0,Math.sin(t*2.8+1.2))**5*.36*a:0;e.rana.scale.setScalar(Math.max(.001,n)),e.rana.position.y=.34+r}}else{let t=[[.05,.38],[.32,.68],[.6,.98]],n=[.48,.86,1.32];for(let r=0;r<e.platosAgua.length;r++){let i=H(t[r][0],t[r][1],s),a=e.platosAgua[r];a.visible=i>.02,a.scale.set(n[r]*i,1,n[r]*i)}if(e.chorroFuente){let t=H(.05,.45,s);e.chorroFuente.visible=t>.02,e.chorroFuente.scale.set(.3+.7*t,t,.3+.7*t)}}})},disponer:()=>{te=!1;for(let e=0;e<O.length;e++)O[e].disponer();O.length=0,D.clear(),i.clear(),oe.forEach(e=>e.dispose());for(let e of a)e.dispose()}}}var Rt={recta:[0,2],curva:[2,1],te:[1,2,3],cruz:[0,1,2,3],roca:[]},zt=[0,1,0,-1],Bt=[-1,0,1,0];function Vt(e){return(e+2)%4}function Ht(e,t){return(e+t)%4}function Ut(e,t){let n=Rt[e],r=(t%4+4)%4,i=[];for(let e=0;e<n.length;e++)i.push(Ht(n[e],r));return i}function Wt(e,t){let n=Ut(e,t),r=0;for(let e=0;e<n.length;e++)r|=1<<n[e];return r}function Gt(e){return e===`recta`?1:e===`curva`||e===`te`?3:0}function Kt(e){let t=[`recta`,`curva`,`te`,`cruz`];for(let n=0;n<t.length;n++){let r=t[n];for(let t=0;t<4;t++){let n=t;if(Wt(r,n)===e)return{pieza:r,giro:n}}}return{pieza:`roca`,giro:0}}function qt(e,t,n){if(n<=t)return t;let r=Math.min(.9999999,Math.max(0,e()));return t+Math.floor(r*(n-t+1))}function Jt(e,t){for(let n=e.length-1;n>0;n--){let r=qt(t,0,n),i=e[n];e[n]=e[r],e[r]=i}return e}function Yt(e,t,n,r){return r<t?0:n>e?1:r>t?2:3}function Xt(e,t){let n=Math.max(0,Math.min(5,Math.floor(e))),r=Math.max(0,Math.min(7,Math.floor(t)));return n===0?{columnas:2,filas:r<4?2:3,minGiros:r===0||r<4?1:2,maxGiros:r===0?1:3,dosSalidas:!1,permitirRoca:!1,permitirTe:!1,permitirCruz:!1,soloUnaLosa:r===0}:n===1||n===2?{columnas:3,filas:3,minGiros:r===0?2:3,maxGiros:r===0?3:6,dosSalidas:!1,permitirRoca:!0,permitirTe:!1,permitirCruz:!1,soloUnaLosa:!1}:n===3?{columnas:4,filas:r<4?3:4,minGiros:r===0?3:5,maxGiros:r===0?5:10,dosSalidas:!1,permitirRoca:!0,permitirTe:!1,permitirCruz:!0,soloUnaLosa:!1}:{columnas:4,filas:r<4?4:5,minGiros:r===0?4:5,maxGiros:r===0?6:10,dosSalidas:n===5&&r%2==1,permitirRoca:!0,permitirTe:!0,permitirCruz:!0,soloUnaLosa:!1}}function Zt(e){let t=0;for(let n=0;n<e.length;n++){if(e[n]===0)continue;let{pieza:r}=Kt(e[n]);t+=Gt(r)}return t}function Qt(e){let t=0;for(let n=0;n<e.length;n++)e[n]!==0&&t++;return t}function $t(e,t,n,r,i,a){let o=e*t,s=(t,n)=>n*e+t,c=t=>{let n=Array(o).fill(0);for(let r=0;r<t.length;r++){let i=t[r],a=i%e,o=(i-a)/e,s=r===0?0:Yt(a,o,t[r-1]%e,Math.floor(t[r-1]/e)),c=r===t.length-1?2:Yt(a,o,t[r+1]%e,Math.floor(t[r+1]/e));n[i]=1<<s|1<<c}return n};for(let l=0;l<60;l++){let l=qt(a,0,e-1),u=s(l,0),d=new Uint8Array(o);d[u]=1;let f=[u],p=0,m=null,h=l=>{if(p++,p>220)return!1;let u=l%e,g=(l-u)/e;if(g===t-1){let e=Zt(c(f)),s=o-f.length;if(e>=n&&s>=r&&f.length<=i&&(f.length>=t+1||a()<.45||n<=2))return m=f.slice(),!0}if(f.length>=i)return!1;let _=Jt([0,1,2,3],a);_.sort((e,t)=>(e===0)-+(t===0));for(let n=0;n<_.length;n++){let r=_[n],i=u+zt[r],a=g+Bt[r];if(i<0||i>=e||a<0||a>=t)continue;let o=s(i,a);if(!d[o]&&!(a===0&&g>0&&e===2)){if(d[o]=1,f.push(o),h(o))return!0;f.pop(),d[o]=0}}return!1};if(h(u)&&m!==null){let t=m;return{entrada:l,salidas:[t[t.length-1]%e],mascaras:c(t)}}}let l=[];if(e===2&&t===2)n<=1?l.push(s(0,0),s(0,1)):l.push(s(0,0),s(1,0),s(1,1));else if(e===2&&t===3)l.push(s(0,0),s(1,0),s(1,1),s(0,1),s(0,2));else if(e===3&&t===3)l.push(s(0,0),s(1,0),s(1,1),s(2,1),s(2,2));else{l.push(s(0,0),s(1,0),s(1,1),s(2,1),s(3,1),s(3,2));for(let e=3;e<t;e++)l.push(s(3,e))}let u=l[l.length-1];return{entrada:l[0]%e,salidas:[u%e],mascaras:c(l)}}function en(e,t,n,r,i,a,o){let s=e*t,c=(t,n)=>n*e+t,l=new Uint8Array(s);l[n]=1;let u=[n],d=0,f=r%e,p=(r-f)/e,m=n=>{if(d++,d>160)return!1;if(n===r)return!0;if(u.length>=a)return!1;let s=n%e,h=(n-s)/e,g=[];for(let n=0;n<4;n++){let r=s+zt[n],a=h+Bt[n];if(r<0||r>=e||a<0||a>=t)continue;let u=c(r,a);if(i[u]||l[u])continue;let d=Math.abs(r-f)+Math.abs(a-p);g.push({sig:u,dist:d,ruido:o()})}g.sort((e,t)=>e.dist-t.dist+(e.ruido-t.ruido)*2.2);for(let e=0;e<g.length;e++){let t=g[e].sig;if(l[t]=1,u.push(t),m(t))return!0;u.pop(),l[t]=0}return!1};return m(n)?u:null}function tn(e,t,n,r){let i=e*t,a=(t,n)=>n*e+t,o=(t,n,r)=>{let a=Array(i).fill(0),o=t[t.length-1],s=o%e,c=(o-s)/e;for(let n=0;n<t.length;n++){let r=t[n],i=r%e,o=(r-i)/e,s=n===0?0:Yt(i,o,t[n-1]%e,Math.floor(t[n-1]/e));if(a[r]|=1<<s,n<t.length-1){let s=t[n+1],c=Yt(i,o,s%e,Math.floor(s/e));a[r]|=1<<c}}let l=n[0],u=r[0];a[o]|=1<<Yt(s,c,l%e,Math.floor(l/e)),a[o]|=1<<Yt(s,c,u%e,Math.floor(u/e));let d=t=>{for(let n=0;n<t.length;n++){let r=t[n],i=r%e,s=(r-i)/e,c=n===0?o:t[n-1],l=Yt(i,s,c%e,Math.floor(c/e)),u=n===t.length-1?2:Yt(i,s,t[n+1]%e,Math.floor(t[n+1]/e));a[r]=1<<l|1<<u}};d(n),d(r);let f=n[n.length-1]%e,p=r[r.length-1]%e,m=f<p?[f,p]:[p,f];return{entrada:t[0]%e,salidas:m,mascaras:a}};for(let s=0;s<90;s++){let s=qt(r,0,e-1),c=qt(r,0,e-1),l=qt(r,1,t-2),u=a(c,l),d=a(s,0),f=new Uint8Array(i);for(let n=0;n<e;n++)f[a(n,t-1)]=1;let p=en(e,t,d,u,f,5,r);if(!p)continue;let m=Jt([0,1,2,3].slice(0,e),r),h=Math.min(m[0],m[1]),g=Math.max(m[0],m[1]),_=a(h,t-1),v=a(g,t-1),y=new Uint8Array(i);for(let e=0;e<p.length;e++)y[p[e]]=1;let ee=[];for(let n=0;n<4;n++){let r=c+zt[n],i=l+Bt[n];if(r<0||r>=e||i<0||i>=t)continue;let o=a(r,i);y[o]||ee.push(o)}if(ee.length<2)continue;Jt(ee,r);let b=ee[0],x=ee[1];if(b%e>x%e){let e=b;b=x,x=e}let S=y.slice();x!==_&&(S[x]=1),S[v]=1;let C=en(e,t,b,_,S,6,r);if(!C)continue;let te=y.slice();for(let e=0;e<C.length;e++)te[C[e]]=1;if(te[x]||te[v])continue;let w=en(e,t,x,v,te,6,r);if(!w)continue;let ne=o(p,C,w),T=Qt(ne.mascaras);if(Zt(ne.mascaras)>=n&&i-T>=2)return ne}let s=[a(1,0),a(1,1)],c=[];for(let e=1;e<t;e++)c.push(a(0,e));let l=[a(2,1)];for(let e=1;e<t;e++)l.push(a(3,e));return o(s,c,l)}function nn(e,t,n,r){let i=[];for(let n=0;n<e.length;n++)t[n]===-1&&i.push(n);if(i.length===0)return;Jt(i,r);let a=!1;for(let n=0;n<e.length;n++)if(t[n]!==-1&&e[n].pieza===`te`){a=!0;break}let o=0;if(n.permitirTe&&!a&&o<i.length){let t=i[o++];e[t].pieza=`te`,e[t].giro=qt(r,0,3),e[t].fija=!1}if(n.permitirRoca&&o<i.length){let t=Math.min(i.length-o,n.columnas<=3?2:3),a=qt(r,1,Math.max(1,t));for(let t=0;t<a&&o<i.length;t++){let t=i[o++];e[t].pieza=`roca`,e[t].giro=0,e[t].fija=!0}}let s=[`recta`,`curva`,`curva`];for(n.permitirTe&&s.push(`te`),n.permitirCruz&&s.push(`cruz`);o<i.length;){let t=i[o++],n=s[qt(r,0,s.length-1)];e[t].pieza=n,e[t].giro=qt(r,0,3),e[t].fija=!1}}function rn(e,t,n){let{losas:r,solucion:i,entrada:a}=e,o=[],s=0;for(let e=0;e<r.length;e++){if(i[e]===-1)continue;r[e].fija=!1,r[e].giro=i[e];let t=Gt(r[e].pieza);t>0&&(o.push(e),s+=t)}let c=Math.min(t.minGiros,s),l=Math.min(t.maxGiros,s),u=e=>{for(let t=0;t<o.length;t++){let n=o[t],a=i[n],s=e.get(n)??0;r[n].giro=(a-s+4)%4,r[n].fija=!1}};for(let a=0;a<24;a++){let a=qt(n,c,l),s=new Map,d=a,f=Jt(o.slice(),n);for(let e=0;e<f.length&&d>0;e++){let t=f[e];s.set(t,1),d--}let p=0;for(;d>0&&p<64;){p++;let e=f[qt(n,0,f.length-1)],t=s.get(e)??0;t<Gt(r[e].pieza)&&(s.set(e,t+1),d--)}if(u(s),!on(e).completo){if(t.soloUnaLosa)for(let e=0;e<o.length;e++){let t=o[e];(s.get(t)??0)===0&&(r[t].fija=!0)}return}for(let e=0;e<r.length;e++)i[e]===-1&&!r[e].fija&&(r[e].giro=(r[e].giro+1)%4)}let d=Math.max(1,c),f=new Map,p=d;if(i[a]!==-1){let e=r[a].pieza,t=i[a],n=Math.min(p,Gt(e)),o=0;for(let r=1;r<=n;r++)if(!(Wt(e,(t-r+4)%4)&1)){o=r;break}o===0&&n>0&&(o=1),o>0&&(f.set(a,o),p-=o)}for(let e=0;e<o.length&&p>0;e++){let t=o[e],n=f.get(t)??0,i=Gt(r[t].pieza),a=Math.min(p,i-n);a>0&&(f.set(t,n+a),p-=a)}u(f)}function an(e,t,n){let r=Xt(e,t),{columnas:i,filas:a}=r,o=i*a,s=r.permitirRoca||r.permitirTe?2:+!r.soloUnaLosa,c=r.soloUnaLosa?Math.min(3,o):Math.max(a+1,o-s),l=r.dosSalidas?tn(i,a,r.maxGiros,n):$t(i,a,r.maxGiros,s,c,n),u=Array(o),d=Array(o).fill(-1);for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*i+t,r=l.mascaras[n];if(r!==0){let{pieza:i,giro:a}=Kt(r);u[n]={col:t,fila:e,pieza:i,giro:a,fija:!1},d[n]=a}else u[n]={col:t,fila:e,pieza:`recta`,giro:0,fija:!1},d[n]=-1}nn(u,d,r,n);let f={columnas:i,filas:a,losas:u,entrada:l.entrada,salidas:l.salidas,solucion:d};return rn(f,r,n),f}function on(e){let{columnas:t,filas:n,losas:r,entrada:i,salidas:a}=e,o=[],s=a.map(()=>!1),c=[];if(i<0||i>=t||r.length===0)return{mojadas:o,llega:s,completo:!1,fugas:c};let l=i,u=r[l];if(!(Wt(u.pieza,u.giro)&1))return{mojadas:o,llega:s,completo:!1,fugas:c};let d=new Uint8Array(r.length);d[l]=1;let f=[{losa:l,entra:0,paso:1}],p=0;for(;p<f.length;){let e=f[p++],i=r[e.losa],l=Ut(i.pieza,i.giro),u=[];for(let o=0;o<l.length;o++){let p=l[o];if(p===e.entra)continue;if(u.push(p),i.fila===n-1&&p===2){let e=a.indexOf(i.col);if(e!==-1){s[e]=!0;continue}}let m=i.col+zt[p],h=i.fila+Bt[p];if(m<0||m>=t||h<0||h>=n){c.push({losa:e.losa,lado:p});continue}let g=h*t+m,_=Vt(p);Wt(r[g].pieza,r[g].giro)&1<<_?d[g]||(d[g]=1,f.push({losa:g,entra:_,paso:e.paso+1})):c.push({losa:e.losa,lado:p})}o.push({losa:e.losa,entra:e.entra,sale:u,paso:e.paso})}return{mojadas:o,llega:s,completo:s.length>0&&s.every(Boolean)&&c.length===0,fugas:c}}function sn(e){if(on(e).completo)return-1;let{columnas:t,filas:n,losas:r,entrada:i,solucion:a}=e,o=i;if(o>=0&&o<r.length&&a[o]!==-1){let e=new Uint8Array(r.length);e[o]=1;let i=[o],s=0;for(;s<i.length;){let o=i[s++],c=r[o],l=a[o];if(!c.fija&&Wt(c.pieza,c.giro)!==Wt(c.pieza,l))return o;let u=Ut(c.pieza,l);for(let o=0;o<u.length;o++){let s=u[o],l=c.col+zt[s],d=c.fila+Bt[s];if(l<0||l>=t||d<0||d>=n)continue;let f=d*t+l;e[f]||a[f]===-1||Wt(r[f].pieza,a[f])&1<<Vt(s)&&(e[f]=1,i.push(f))}}}for(let e=0;e<r.length;e++){let t=a[e];if(!(t===-1||r[e].fija)&&Wt(r[e].pieza,r[e].giro)!==Wt(r[e].pieza,t))return e}return-1}var cn=20,ln=28,un=16,dn=180,fn=.22,pn=.35,mn=4,hn=[0,1,0,-1],gn=[-1,0,1,0];function _n(){let e=new i(1.94,je,1.94);e.translate(0,je*.5,0);let t=new v(`#9c9487`),n=new Float32Array(e.attributes.position.count*3);for(let r=0;r<e.attributes.position.count;r++)t.toArray(n,r*3);return e.setAttribute(`color`,new a(n,3)),e}function vn(t){let n=t===`roca`?new e(.68,0):new o(.32,.32,1.96,8,1,!0,0,Math.PI);t===`roca`?(n.scale(1.15,.72,1.05),n.translate(0,.42,0)):(n.rotateZ(Math.PI),n.rotateX(Math.PI*.5),n.translate(0,.32,0));let r=new v(t===`roca`?`#7a7e77`:`#8da34f`),i=new Float32Array(n.attributes.position.count*3);for(let e=0;e<n.attributes.position.count;e++)r.toArray(i,e*3);return n.setAttribute(`color`,new a(i,3)),n}function yn(){let e=new i(2.3,1.1,.9);e.translate(0,.55,0);let t=new v(`#7f7a72`),n=new Float32Array(e.attributes.position.count*3);for(let r=0;r<e.attributes.position.count;r++)t.toArray(n,r*3);return e.setAttribute(`color`,new a(n,3)),e}function bn(){let e=[],t=[],n=[];for(let n=0;n<=10;n++){let r=n/10,i=r,a=-r*r,o=.24*(1-r*.18);e.push(-o,a,i,o,a,i),t.push(0,r,1,r)}for(let e=0;e<10;e++){let t=e*2;n.push(t,t+2,t+1,t+1,t+2,t+3)}let r=new l;return r.setAttribute(`position`,new T(e,3)),r.setAttribute(`uv`,new T(t,2)),r.setIndex(n),r}function xn(e){let{camino:n,paisaje:r}=e,o=e.calmado??!1,s=new ie,c=[],u=e=>(c.push(e),e),d=e.agua.uniforms.uTiempo,h=u(De(`/texturas/aventura/roca.webp`,e.calidad===`alta`?8:2)),g=u(Oe(B(n,{roughness:.78,metalness:.02}),h,.4,.8));g.color.setRGB(2.1,2,1.86);let y=u(B(n,{roughness:.56,metalness:.04,side:2})),ee=u(new i(1.94,1,1.94));ee.translate(0,-.5,0);{let e=ee.attributes.position.count,t=new Float32Array(e*3),n=new v(`#8e8679`),r=new v(`#666057`),i=new v;for(let a=0;a<e;a++){let e=ee.attributes.position.getY(a);i.copy(r).lerp(n,e+1).toArray(t,a*3)}ee.setAttribute(`color`,new a(t,3))}let x=new ae(ee,g,21);x.instanceMatrix.setUsage(w),x.frustumCulled=!1,x.receiveShadow=!0,x.castShadow=e.calidad!==`baja`,x.castShadow&&(x.customDepthMaterial=n.sombra),x.count=0,s.add(x);let S=u(_n()),T=u(yn()),re={recta:u(vn(`recta`)),curva:u(vn(`curva`)),te:u(vn(`te`)),cruz:u(vn(`cruz`)),roca:u(vn(`roca`))},O=null,k={recta:null,curva:null,te:null,cruz:null,roca:null},A=null,P=(t,r,i,a)=>{let o=new ae(t,r,i);return o.instanceMatrix.setUsage(w),o.frustumCulled=!1,o.receiveShadow=!0,o.castShadow=a&&e.calidad!==`baja`,o.castShadow&&(o.customDepthMaterial=n.sombra),o.count=0,s.add(o),o},se=!0,F=V(ke).catch(()=>new Map).then(t=>{se&&(O=P(t.get(`losa`)??S,g,cn,!0),k.recta=P(t.get(`guadua_recta`)??re.recta,y,cn,!0),k.curva=P(t.get(`guadua_curva`)??re.curva,y,cn,!0),k.te=P(t.get(`guadua_te`)??re.te,y,cn,!0),k.cruz=P(t.get(`guadua_cruz`)??re.cruz,y,cn,!0),k.roca=P(t.get(`roca_losa`)??re.roca,g,cn,!0),A=new p(t.get(`bocatoma`)??T,g),A.frustumCulled=!1,A.receiveShadow=!0,A.castShadow=e.calidad!==`baja`,A.castShadow&&(A.customDepthMaterial=n.sombra),A.visible=!1,s.add(A))}),ce=u(new m(2,2,1,1).rotateX(-Math.PI*.5)),I=u(new ne);I.index=ce.index,I.setAttribute(`position`,ce.attributes.position),I.setAttribute(`uv`,ce.attributes.uv);let le=new Float32Array(60),ue=new Float32Array(cn),de=new Float32Array(80),L=new Float32Array(cn),R=new Float32Array(cn),fe=new C(le,3),z=new C(ue,1),pe=new C(de,4),me=new C(L,1),he=new C(R,1);for(let e of[fe,z,pe,me,he])e.setUsage(w);I.setAttribute(`aCentro`,fe),I.setAttribute(`aEntra`,z),I.setAttribute(`aSale`,pe),I.setAttribute(`aPaso`,me),I.setAttribute(`aNivel`,he),I.instanceCount=0;let ge=u(new j({uniforms:{...e.agua.uniforms},vertexShader:`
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
        ${Ee}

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
      `,transparent:!0,depthWrite:!1,side:2})),_e=new p(I,ge);_e.frustumCulled=!1,_e.renderOrder=4,s.add(_e);let ve=u(bn()),ye=u(new j({uniforms:{...e.agua.uniforms},vertexShader:`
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
        ${Ee}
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
      `,transparent:!0,depthWrite:!1,side:2})),U=new ae(ve,ye,ln);U.instanceMatrix.setUsage(w),U.frustumCulled=!1,U.renderOrder=5,U.count=0,s.add(U);let be=u(new _(.68,16).rotateX(-Math.PI*.5)),xe=u(new j({uniforms:{uTiempo:d,uClara:{value:new v(r.agua.clara)},uProfunda:{value:new v(r.agua.profunda)},uEspuma:{value:new v(r.agua.espuma)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1})),Se=new ae(be,xe,un);Se.instanceMatrix.setUsage(w),Se.frustumCulled=!1,Se.renderOrder=3,Se.count=0,s.add(Se);let Ce=u(new m(2.36,2.36).rotateX(-Math.PI*.5)),we=u(new j({uniforms:{uTiempo:d},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:2})),Te=new p(Ce,we);Te.visible=!1,Te.renderOrder=6,s.add(Te);let W=new Float32Array(540),Me=new Float32Array(540),Le=new Float32Array(dn),Re=new Float32Array(dn),ze=new Float32Array(dn),Be=new Float32Array(dn),Ve=new Float32Array(dn),He=new Float32Array(dn),Ue=new Float32Array(dn),K=new Float32Array(dn),We=0,Ge=0,Ke=u(new l),qe=new a(W,3),Je=new a(Me,3),Ye=new a(Le,1),Xe=new a(Re,1);for(let e of[qe,Je,Ye,Xe])e.setUsage(w);Ke.setAttribute(`position`,qe),Ke.setAttribute(`aColor`,Je),Ke.setAttribute(`aTam`,Ye),Ke.setAttribute(`aOp`,Xe);let Ze=u(new j({vertexShader:`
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
      `,transparent:!0,depthWrite:!1})),Qe=new te(Ke,Ze);Qe.frustumCulled=!1,Qe.renderOrder=7,Qe.visible=!1,s.add(Qe);let $e=new v,et=(e,t,n,r,i,a,o,s,c,l)=>{let u=We;We=(We+1)%dn,He[u]<=0&&Ge++,W[u*3]=e,W[u*3+1]=t,W[u*3+2]=n,ze[u]=r,Be[u]=i,Ve[u]=a,He[u]=o,Ue[u]=o,Le[u]=s,Re[u]=.84,K[u]=c,$e.set(l),Me[u*3]=$e.r,Me[u*3+1]=$e.g,Me[u*3+2]=$e.b,Qe.visible=!0},tt=(t,n,r)=>{let i=e.calidad===`baja`?5:10;for(let e=0;e<i;e++){let a=e/i*Math.PI*2+Math.random()*.4,o=.8+Math.random()*.9;et(t+Math.cos(a)*.72,n+.08,r+Math.sin(a)*.72,Math.cos(a)*o,.55+Math.random()*.55,Math.sin(a)*o,.48+Math.random()*.22,.34+Math.random()*.2,1.2,`#d9ccb2`)}},nt=(t,n,i)=>{e.calidad===`baja`&&Math.random()>.4||et(t+(Math.random()-.5)*.28,n+.05,i+(Math.random()-.5)*.28,(Math.random()-.5)*1.4,1.1+Math.random()*1.4,(Math.random()-.5)*1.4,.34+Math.random()*.2,.16+Math.random()*.1,9.6,Math.random()>.45?r.agua.espuma:r.agua.clara)},q=null,J=new t,rt={mojadas:[],llega:[],completo:!1,fugas:[]},it=0,at=0,ot=!1,st=!1,ct=null,lt=-1,ut=0,dt=Array.from({length:cn},()=>({tx:0,ty:0,tz:0,angActual:0,angIni:0,angFin:0,tGiro:0,girando:!1,polvoHecho:!0,entra:-1,sale0:0,sale1:0,sale2:0,sale3:0,paso:0,nivel:0,mojadaAviso:!1,conectada:!1})),ft=Array.from({length:un},()=>({activo:!1,regando:!1,x:0,y:0,z:0,nivel:0})),Y={alMojar:()=>{},alCompletar:()=>{}},X=e=>{if(!q)return;rt=on(q);let t=Math.min(cn,q.losas.length);for(let e=0;e<t;e++)dt[e].conectada=!1;at=0;for(let e=0;e<rt.mojadas.length;e++){let n=rt.mojadas[e];if(n.losa<0||n.losa>=t)continue;let r=dt[n.losa];r.conectada=!0,r.entra=n.entra,r.sale0=+!!n.sale.includes(0),r.sale1=+!!n.sale.includes(1),r.sale2=+!!n.sale.includes(2),r.sale3=+!!n.sale.includes(3),r.paso=n.paso,n.paso>at&&(at=n.paso)}if(e!==void 0){it=Math.min(it,e);for(let n=0;n<t;n++)dt[n].conectada&&dt[n].paso>=e&&(dt[n].mojadaAviso=!1)}rt.completo||(ot=!1,st=!1)},pt=(e,t)=>{q=e,G(t,J),Ie(n,J.z),it=0,ot=!1,st=!1,ct=null,lt=-1,Te.visible=!1;let r=Math.min(cn,e.losas.length);for(let t=0;t<r;t++){let n=e.losas[t],r=dt[t];r.tx=J.x+(n.col-(e.columnas-1)*.5)*2,r.ty=Ne(J.y,n.fila,e.filas),r.tz=Pe(J.z,n.fila,e.filas);let i=-n.giro*(Math.PI*.5);r.angActual=i,r.angIni=i,r.angFin=i,r.tGiro=0,r.girando=!1,r.polvoHecho=!0,r.entra=-1,r.sale0=0,r.sale1=0,r.sale2=0,r.sale3=0,r.paso=0,r.nivel=0,r.mojadaAviso=!1,r.conectada=!1}for(let e=0;e<un;e++)ft[e].activo=!1,ft[e].regando=!1,ft[e].nivel=0;X(0)},Z=e=>{if(!q||e<0||e>=q.losas.length)return!1;let t=q.losas[e];if(t.fija||t.pieza===`roca`)return!1;let n=dt[e],r=n.conectada?n.paso:at+1;return t.giro=(t.giro+1)%4,n.angIni=n.angActual,n.angFin-=Math.PI*.5,n.tGiro=0,n.girando=!0,n.polvoHecho=!1,lt===e&&(lt=-1),X(r),!0},Q=new M,mt=new D,ht=new b(new t(0,1,0),0),gt=new t,$=new f,_t=new t,vt=new oe,yt=new N,bt=new t,xt=new v(`#c8d1c2`),wt=new v(`#ffffff`),Tt=new v(`#fff1c7`),Et=(e,t,n)=>{if(!q)return-1;mt.set(e,t),Q.setFromCamera(mt,n);let r=Math.min(cn,q.losas.length),i=-1,a=1/0,o=-1,s=1.38;for(let e=0;e<r;e++){let t=dt[e];if(ht.constant=-(t.ty+je),!Q.ray.intersectPlane(ht,gt))continue;let n=Math.abs(gt.x-t.tx),r=Math.abs(gt.z-t.tz),c=Math.hypot(n,r);n<=1.04&&r<=1.04?c<a&&(a=c,i=e):c<s&&(s=c,o=e)}return i>=0?i:o},Dt=(e,t,n)=>{for(let t=0;t<un;t++){let r=ft[t];if(r.activo&&Math.hypot(r.x-e,r.z-n)<.7){r.regando=!0;return}}for(let r=0;r<un;r++){let i=ft[r];if(!i.activo){i.activo=!0,i.regando=!0,i.x=e,i.y=t,i.z=n,i.nivel=.15;return}}};return{grupo:s,listo:F,congelar:()=>{let e=new ie,t=[],n=(n,r)=>{if(n.length===0)return;let i=new p(St(n),r);t.push(i.geometry),i.receiveShadow=!0,e.add(i)},r=[...Ct(x),...Ct(O),...Ct(k.roca)];if(A?.visible&&(A.updateMatrixWorld(),r.push({geo:A.geometry,m:A.matrixWorld.clone()})),n(r,g),n([...Ct(k.recta),...Ct(k.curva),...Ct(k.te),...Ct(k.cruz)],y),I.instanceCount>0){let t=new ne;t.setIndex(I.index);for(let e of Object.keys(I.attributes)){let n=I.attributes[e];t.setAttribute(e,n instanceof C?n.clone():n)}t.instanceCount=I.instanceCount;let n=new p(t,ge);n.frustumCulled=!1,n.renderOrder=_e.renderOrder,e.add(n)}if(U.count>0){let n=new ae(U.geometry,U.material,U.count),r=new f;for(let e=0;e<U.count;e++)U.getMatrixAt(e,r),n.setMatrixAt(e,r);n.renderOrder=U.renderOrder,t.push(n),e.add(n)}return{grupo:e,disponer:()=>{e.removeFromParent(),t.forEach(e=>e.dispose())}}},sitio:(e,t)=>t.set(dt[e]?.tx??0,(dt[e]?.ty??0)+je,dt[e]?.tz??0),poner:pt,bajo:Et,girar:Z,marcar:e=>{ct=e},sugerir:e=>{lt=e},actualizar:(t,r)=>{let i=Math.max(0,t);if(d.value=r,!q)return;Ie(n,J.z,r);let a=Math.min(cn,q.losas.length),s=at+1.15;it<s&&(it=Math.min(s,it+mn*i));let c=0,l=0,u=0,f=0,p=0,m=0,h=0,g=0,_=J.x+(q.entrada-(q.columnas-1)*.5)*2,v=Ne(J.y,0,q.filas),y=Pe(J.z,0,q.filas);A&&(A.visible=!0,A.position.set(_,v,y-1.48)),v-J.y>.05&&(_t.set(_,v+.05,y-1.34),vt.identity(),bt.set(1.2,v-J.y+.3,.36),$.compose(_t,vt,bt),x.setMatrixAt(c++,$)),g<ln&&(_t.set(_,v+je+.36,y-1.18),vt.identity(),bt.set(1.05,.22,.36),$.compose(_t,vt,bt),U.setMatrixAt(g++,$)),ut-=i;let ee=ut<=0;ee&&(ut=e.calidad===`baja`?.14:.065);for(let e=0;e<a;e++){let t=q.losas[e],n=dt[e],a=0,s=0,d=0;if(n.girando){if(n.tGiro+=i/fn,n.tGiro>=1)n.tGiro=1,n.girando=!1,n.angActual=n.angFin,n.polvoHecho||(n.polvoHecho=!0,tt(n.tx,n.ty,n.tz));else{let e=n.tGiro,t=1-(1-e)**3,r=Math.sin(e*Math.PI)*.18+(e>.78?Math.sin((e-.78)/.22*Math.PI)*.025:0);n.angActual=n.angIni+(n.angFin-n.angIni)*t,a=r,!n.polvoHecho&&e>=.86&&(n.polvoHecho=!0,tt(n.tx,n.ty,n.tz))}}else if(lt===e&&!t.fija){let e=o?.03:.075;d=Math.sin(r*5.2)*e,s=Math.cos(r*4.4)*e*.5,a=(Math.sin(r*5.2)*.5+.5)*(o?.02:.05)}if(n.conectada&&!n.girando){let e=E.clamp(it-n.paso,0,1);e>n.nivel?n.nivel=Math.min(e,n.nivel+mn*i):e<n.nivel&&(n.nivel=Math.max(e,n.nivel-i/pn)),!n.mojadaAviso&&n.nivel>=.25&&(n.mojadaAviso=!0,Y.alMojar(n.paso))}else n.nivel=Math.max(0,n.nivel-i/pn),n.nivel<=.001&&(n.entra=-1);let _=n.ty-J.y;if(_>.05&&(_t.set(n.tx,n.ty+.02,n.tz),vt.identity(),bt.set(1,_+.18,1),$.compose(_t,vt,bt),x.setMatrixAt(c++,$)),_t.set(n.tx,n.ty+a,n.tz),vt.setFromEuler(yt.set(s,n.angActual,d,`YXZ`)),bt.setScalar(1),$.compose(_t,vt,bt),O&&(O.setMatrixAt(e,$),O.setColorAt(e,t.fija?xt:lt===e?Tt:wt)),_t.set(n.tx,n.ty+a+je,n.tz),$.compose(_t,vt,bt),t.pieza===`recta`&&k.recta?k.recta.setMatrixAt(l++,$):t.pieza===`curva`&&k.curva?k.curva.setMatrixAt(u++,$):t.pieza===`te`&&k.te?k.te.setMatrixAt(f++,$):t.pieza===`cruz`&&k.cruz?k.cruz.setMatrixAt(p++,$):t.pieza===`roca`&&k.roca&&k.roca.setMatrixAt(m++,$),n.nivel>.004&&n.entra>=0&&!n.girando&&(le[h*3]=n.tx,le[h*3+1]=n.ty+je+.19,le[h*3+2]=n.tz,ue[h]=n.entra,de[h*4]=n.sale0,de[h*4+1]=n.sale1,de[h*4+2]=n.sale2,de[h*4+3]=n.sale3,L[h]=n.paso,R[h]=n.nivel,h++,n.sale2>.5&&n.nivel>=.92&&g<ln)){let e=t.fila===q.filas-1,r=e?Math.max(.55,Fe(J.z)-.72-(n.tz+.96)):.34,i=e?.56:Ae;_t.set(n.tx,n.ty+je+.19,n.tz+.95),vt.identity(),bt.set(1,i,r),$.compose(_t,vt,bt),U.setMatrixAt(g++,$),ee&&nt(n.tx,n.ty+je+.19-i,n.tz+.95+r)}}for(let e=0;e<un;e++)ft[e].regando=!1;for(let e=0;e<rt.fugas.length;e++){let t=rt.fugas[e];if(t.losa<0||t.losa>=a)continue;let n=dt[t.losa];if(n.girando||n.nivel<.88)continue;let r=hn[t.lado],i=gn[t.lado],o=n.tx+r*.98,s=n.ty+je+.18,c=n.tz+i*.98,l=Math.max(.45,s-J.y);if(g<ln){let e=Math.atan2(r,i);_t.set(o,s,c),vt.setFromEuler(yt.set(0,e,0)),bt.set(.88,l,.55),$.compose(_t,vt,bt),U.setMatrixAt(g++,$)}let u=o+r*.55,d=c+i*.55;Dt(u,J.y+.04,d),ee&&nt(u,J.y+.08,d)}let b=0;for(let e=0;e<un;e++){let t=ft[e];if(t.activo){if(t.regando)t.nivel=Math.min(1,t.nivel+i*1.4);else if(t.nivel=Math.max(0,t.nivel-i*.78),t.nivel<=.01){t.activo=!1;continue}_t.set(t.x,t.y,t.z),vt.identity(),bt.setScalar(H(0,1,t.nivel)),$.compose(_t,vt,bt),Se.setMatrixAt(b++,$)}}if(rt.completo&&!ot){let e=q.salidas.length>0;for(let t=0;t<q.salidas.length;t++){let n=q.salidas[t],r=(q.filas-1)*q.columnas+n;if(r<0||r>=a||dt[r].nivel<.98){e=!1;break}}e&&(ot=!0,st||(st=!0,Y.alCompletar()))}if(ct!==null&&ct>=0&&ct<a){let e=dt[ct];Te.visible=!0,Te.position.set(e.tx,e.ty+je+.05,e.tz)}else Te.visible=!1;let S=(e,t,n=!1)=>{e&&(e.count=t,e.visible=t>0,t>0&&(e.instanceMatrix.needsUpdate=!0,n&&e.instanceColor&&(e.instanceColor.needsUpdate=!0)))};if(S(x,c),S(O,a,!0),S(k.recta,l),S(k.curva,u),S(k.te,f),S(k.cruz,p),S(k.roca,m),S(U,g),S(Se,b),I.instanceCount=h,_e.visible=h>0,h>0&&(fe.needsUpdate=!0,z.needsUpdate=!0,pe.needsUpdate=!0,me.needsUpdate=!0,he.needsUpdate=!0),Ge>0){let e=0;for(let t=0;t<dn;t++){if(He[t]<=0)continue;if(He[t]-=i,He[t]<=0){He[t]=0,Re[t]=0;continue}e++;let n=1-He[t]/Ue[t];Be[t]-=K[t]*i,W[t*3]+=ze[t]*i,W[t*3+1]+=Be[t]*i,W[t*3+2]+=Ve[t]*i,Re[t]=.84*(1-n*n)}Ge=e,Qe.visible=Ge>0,qe.needsUpdate=!0,Je.needsUpdate=!0,Ye.needsUpdate=!0,Xe.needsUpdate=!0}},get corrio(){return ot},avisos:Y,salir:()=>{q=null,ct=null,lt=-1,ot=!1,Te.visible=!1,A&&(A.visible=!1),x.count=0,x.visible=!1,O&&(O.count=0,O.visible=!1);for(let e of[`recta`,`curva`,`te`,`cruz`,`roca`]){let t=k[e];t&&(t.count=0,t.visible=!1)}U.count=0,U.visible=!1,Se.count=0,Se.visible=!1,I.instanceCount=0,_e.visible=!1},disponer:()=>{se=!1,x.dispose(),O?.dispose();for(let e of[`recta`,`curva`,`te`,`cruz`,`roca`])k[e]?.dispose();U.dispose(),Se.dispose();for(let e of c)e.dispose()}}}var Sn=[[6],[2,5],[0,3,6],[0,2,4,6],[0,1,3,5,7],[0,1,3,4,6,7],[0,1,2,3,5,6,7],[0,1,2,3,4,5,6,7]],Cn=[`truchas`,`flores`,`papas`,`fresas`,`cebolla`,`bebedero`,`flores`,`molino`,`fuente`],wn=[`goma`,`cuadrito`,`renglon`,`postal`],Tn=[[-2.3,2.5],[-3.9,1.1],[4.3,1.4]],En=[`quebrada`,`pajaros`,`madera`,`borde`,`arpa`,`no`,`chapuzon-1`,`chapuzon-2`,`aplausos`,`celebran-1`,`vaca-1`,`gallo`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Dn=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],On=[`#ffd23f`,...de,`#7ddc6f`,`#ff9ec4`],kn=new t(0,1,0),An=e=>e%2==0?1:-1;function jn(e,t,n){let r=((t-e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return r>Math.PI&&(r-=Math.PI*2),e+r*Math.min(1,n)}function Mn(e,t){let n=0,r=Je(e,t,0);for(let i=1;i<=16;i++){let a=Je(e,t,i/16);n+=Math.hypot(a.x-r.x,a.z-r.z),r=a}return Math.max(8,n)}function Nn(e,n){let{datos:r,avisos:i,calmado:a}=n,o=le(r.grado),s=ze(n.paisaje.id),c=me(e,{paisaje:s,calidad:n.calidad,alPerderse:i.alPerderse}),{escena:l,camara:u,sol:d,renderer:f}=c,p=l.fog;p.near=60,p.far=240,Object.assign(d.shadow.camera,{left:-34,right:34,top:28,bottom:-28,near:10,far:148}),d.shadow.camera.updateProjectionMatrix();let m=pe.clone(),h=new t().crossVectors(kn,m).normalize(),g=new t().crossVectors(m,h).normalize(),_=_e(),v=Te(s,n.calidad,{value:0}),y=z(_,s,n.calidad),b=tt({paisaje:s,agua:v,calidad:n.calidad,calmado:a}),x=xn({camino:_,paisaje:s,agua:v,calidad:n.calidad,calmado:a}),S=n.calidad===`baja`?1:f.capabilities.getMaxAnisotropy(),C=Mt({camino:_,agua:v,calidad:n.calidad,aniso:S,calmado:a}),te=Lt({camino:_,agua:v,calidad:n.calidad,calmado:a}),w=lt({camino:_,calidad:n.calidad,calmado:a,nivel:o}),ne=he(_,n.calidad),T=fe({camino:_,calidad:n.calidad,calmado:a}),re=T.poner(n.piloto);l.add(y.grupo,b.grupo,x.grupo,C.grupo,te.grupo,w.grupo,T.grupo,ne.puntos);let D=R(),O=null,k=null,A=e=>{O?.detener(),k?.detener(),O=e?D.bucle(`quebrada`,.05):null,k=e?D.bucle(`pajaros`,.1):null},ie=!0,j=Promise.all([v.listo,y.listo,b.listo,x.listo,C.listo,te.listo,w.listo,re,D.cargar(En).catch(()=>void 0)]).then(()=>void 0),ae=!1,oe=!1,M=`salida`,N=0,P=0,se=!1,F=[],ce=[],I=0,B=0,V=an(o,0,ge(r.id.length*97+1)),H=null,ve=0,ye=0,U=0,be=!1,Ce=0,we=0,Ee=null,W=[],De=null,Oe=null,ke=!1,Ae=0,je=!1,Ne=!1,Pe=!1,Le=0,Re=!1,Be=!1,Ve=0,He=0,Ue=0,K=0,We=9,Ge=0,qe=0,Je=0,Ye=0,Xe=0,Ze=0,Qe=[],$e=[],et=[],nt=[],q=[],J=[],rt=!1,it=!1,at=0,ot=0,st=0,ct=4,dt=Math.PI,ft=new t,Y=new t,X=new t,pt=new t,Z=new t,Q=G(0),mt=G(0),ht=new t,gt=new t,$=()=>u.aspect<1,vt=()=>{let t=e.clientWidth||390,n=e.clientHeight||700;return(t<n?t*.31:Math.min(t*.24,n*.44))*c.nitidez()},St=(e,t,n)=>ne.confeti(e.x,e.y,-e.z,t,n),Ct=(e,t,n,r=Math.PI,i=0)=>{ot=e,st=t,ct=n,dt=r,at=i,it=!0,i<=0&&T.soltar()},wt=e=>{M=e,P=0},Tt=`salida`,Et=0,Dt=V,Ot=ut(),kt=ut(),At=ut(),jt=new t,Nt=new t,Pt=new t,Ft=new t,It=0,Rt=0,zt={estacion:0,columnas:3,filas:3,letreros:C.medidas(),lado:1},Bt=()=>M===`lee`||M===`pregunta`||M===`cruce`||M===`vuelve`||M===`riego`,Vt=(e,t,n,r,i)=>{if(e===`balsa`){let e=w.momento.x,t=w.momento.z+r;bt(e,(Ke(e,t-4)+Ke(e,t)+Ke(e,t+4))/3+.13,t,w.xAdelante(8),u.aspect,i)}else zt.estacion=t,zt.columnas=n.columnas,zt.filas=n.filas,zt.letreros=C.medidas(),zt.lado=An(t),yt(e,zt,u.aspect,Bt()?Xe:0,i)},Ht=(e,t=B,n=V)=>{if(e===Tt&&t===Et&&n===Dt)return;let r=1/60;Vt(Tt,Et,Dt,0,kt),Vt(Tt,Et,Dt,Tt===`balsa`?w.momento.vel*r:0,At),jt.add(kt.p),Nt.add(kt.m),It+=kt.fov,Pt.addScaledVector(At.p,1/r).addScaledVector(kt.p,-1/r),Ft.addScaledVector(At.m,1/r).addScaledVector(kt.m,-1/r),Tt=e,Et=t,Dt=n,Vt(Tt,Et,Dt,0,kt),Vt(Tt,Et,Dt,Tt===`balsa`?w.momento.vel*r:0,At),jt.sub(kt.p),Nt.sub(kt.m),It-=kt.fov,Pt.addScaledVector(At.p,-1/r).addScaledVector(kt.p,1/r),Ft.addScaledVector(At.m,-1/r).addScaledVector(kt.m,1/r)},Ut=e=>{Vt(Tt,Et,Dt,0,kt),e(),Vt(Tt,Et,Dt,0,At),jt.add(kt.p).sub(At.p),Nt.add(kt.m).sub(At.m),It+=kt.fov-At.fov},Wt=(e,t,n)=>{Tt=e,Et=t,Dt=n,jt.set(0,0,0),Nt.set(0,0,0),Pt.set(0,0,0),Ft.set(0,0,0),It=0,Rt=0},Gt=(e,t,n,r)=>{let i=Math.exp(-n*r);for(let a of[`x`,`y`,`z`]){let o=t[a]+n*e[a];t[a]=(t[a]-n*o*r)*i,e[a]=(e[a]+o*r)*i}},Kt=(e,t=!1)=>{M===`balsa`?mt.set(w.momento.x,w.momento.suelo,w.momento.z):G(B,mt),t?Q.copy(mt):Q.lerp(mt,1-Math.exp(-3*e)),ht.set(Q.x,Q.y,Q.z-6);let n=Math.round(ht.dot(h)/.05)*.05,r=Math.round(ht.dot(g)/.05)*.05,i=ht.dot(m);d.target.position.set(0,0,0).addScaledVector(h,n).addScaledVector(g,r).addScaledVector(m,i),d.position.copy(d.target.position).addScaledVector(pe,72),d.target.updateMatrixWorld(),y.grupo.position.copy(Q),Ie(_,Q.z,N)},qt=e=>{let t=Tt===`fin`?1.5:Tt===`riego`?2.2:Tt===`pregunta`?3:2.6;Gt(jt,Pt,t,e),Gt(Nt,Ft,t*1.15,e);let n=Rt+t*It,r=Math.exp(-t*e);Rt=(Rt-t*n*e)*r,It=(It+n*e)*r,Vt(Tt,Et,Dt,0,Ot),u.position.copy(Ot.p).add(jt),X.copy(Ot.m).add(Nt);let i=E.clamp(Ot.fov+It,28,86);Math.abs(u.fov-i)>.02&&(u.fov=i,u.updateProjectionMatrix()),u.lookAt(X),u.updateMatrixWorld()},Jt=()=>{let e=c.calidad(),t=e===`alta`?1/0:e===`media`?3:1;for(;q.length>t;){let e=q.shift();e&&(e.tab.disponer(),e.comp.disponer())}},Yt=c.alCambiarCalidad(e=>{b.cambiarCalidad(e),y.cambiarCalidad(e),ne.cambiarCalidad(e),Jt()}),Xt=e=>{H=e,x.marcar(e)},Zt=()=>{let e=sn(V);if(e>=0)return e;for(let e=0;e<V.losas.length;e++){let t=V.losas[e];if(!t.fija&&t.pieza!==`roca`)return e}return-1},Qt=e=>{M!==`tablero`||e<0||e>=V.losas.length||(ve=0,x.girar(e)?D.sonar(`madera`,{volumen:.5,tono:.9+Math.random()*.25})||L.sonarCambioCarril():(x.sugerir(e),D.sonar(`borde`,{volumen:.25})||L.sonarReboteBum()))},$t=(e,t)=>{if(M!==`tablero`)return;if(ve=0,H===null){let e=Zt();e>=0&&(Xt(e),L.sonarCambioCarril());return}let{columnas:n,filas:r,losas:i}=V,a=H%n,o=Math.floor(H/n);for(;a+=e,o+=t,!(a<0||a>=n||o<0||o>=r);){let e=o*n+a,t=i[e];if(!t.fija&&t.pieza!==`roca`){Xt(e),L.sonarCambioCarril();return}}},en=e=>{e!==De&&(De=e,C.marcar(e),i.alCarril(e))},tn=e=>{if(M!==`pregunta`||Oe!==null)return;let t=De===null?e>0?-1:3:De;De===null&&!W.includes(1)&&(t=1-e);for(let n=0;n<3&&(t=(t+e+3)%3,W.includes(t));n++);W.includes(t)||(en(t),L.sonarCambioCarril())},nn=e=>{if(M!==`pregunta`||Oe!==null||W.includes(e))return;Oe=e,en(e),i.alElegir(e),G(B,Z);let t=Z.x+Me[e],n=Fe(Z.z)+2.15,r=Math.hypot(t-T.grupo.position.x,n-T.grupo.position.z);Ct(t,n,Math.max(4.5,r/.7),0,0),ke=!1,Ae=0,je=!1,wt(`cruce`)},rn=()=>{Xt(null),G(B,Z);let e=V.salidas[0]??0;Ce=Z.x+(e-(V.columnas-1)/2)*2,D.sonar(`chapuzon-1`,{volumen:.35})||L.sonarCruceRioRally(),wt(`llena`)},on=()=>{Ne=!1,Pe=!1;let e=F[I+1];e&&$e.push({estacion:B,t:0,largo:Mn(F[I],e),u:0}),wt(`riego`)},cn=()=>{let e=x.congelar(),t=C.congelar();if(l.add(e.grupo,t.grupo),q.push({tab:e,comp:t}),Jt(),C.ocultar(),I+1<ce.length){let e=F[I+1].estacion;x.poner(ce[I+1],e),C.estacion(e),C.grupo.visible=!0}else{x.salir(),C.grupo.visible=!1,rt=!0;for(let e=0;e<J.length;e++)J[e].grupo.visible=!0}et.length=0;let n=F[I+1]?.estacion??xt;for(let e=B+1;e<n;e++)G(e,Z),et.push({estacion:e,x:Z.x,z:Z.z,iniciada:!1});it=!1,at=0,T.soltar(),ft.copy(T.grupo.position),Ht(`balsa`),wt(`monta`)};x.avisos.alMojar=e=>{M===`tablero`&&(D.sonar(Dn[e%5],{volumen:.35})||L.sonarColeccionableParamo(!0))},x.avisos.alCompletar=()=>{M===`tablero`&&rn()},w.avisos.alRecoger=(e,t,n)=>{Ue++,He=Math.min(100,He+4),K=We<1.2?Math.min(Dn.length-1,K+1):0,We=0,D.sonar(Dn[K],{volumen:.42})||L.sonarColeccionableParamo(!0),K===Dn.length-1&&(K=0),ne.salpicar(e,t,-n,5,[`#ffffff`,`#9be2ff`])},w.avisos.alCaer=e=>{D.sonar(`chapuzon-1`,{volumen:.24+e*.24})||L.sonarAterrizajeRally(e)},w.avisos.alSalpicar=(e,t,n)=>{ne.salpicar(e,t,-n,6,`#ffffff`)};let ln=()=>{for(let e=0;e<J.length;e++)J[e].grupo.removeFromParent(),J[e].disponer();J.length=0,rt=!1},un=e=>{ae=!0;let t=Sn[E.clamp(Math.round(e),1,8)-1],i=ge(r.id.length*97+Math.floor(Math.random()*9973)+1);ce=[],F=[];for(let e=0;e<t.length;e++){let n=t[e],r=an(o,e,i);ce.push(r),G(n,Z),F.push({estacion:n,x:Z.x+(r.entrada-(r.columnas-1)/2)*2,z:Z.z-r.filas-1.2})}G(xt,Z),F.push({estacion:xt,x:Z.x,z:Z.z-5.2}),b.listo.then(()=>{ie&&!oe&&(oe=!0,b.trazar(F))});for(let e=0;e<9;e++)te.poner(e,Cn[e]);let s=t[0];for(let e=0;e<s;e++)G(e,Z),b.regar(e,Z.x,Z.z,1),te.crecer(e,1);I=0,B=s,V=ce[0],x.poner(V,B),C.estacion(B),C.grupo.visible=!0,_t(`salida`,B,An(B),$(),X),T.grupo.position.set(X.x,b.altura(X.x,X.z),X.z),T.grupo.rotation.set(0,Math.PI,0),it=!1,at=0,dt=Math.PI,w.esperar(F[0],F[1],F[1].estacion===xt?.6:1.4),ln();let u=wn.filter(e=>e!==n.piloto),d=c.calidad()===`baja`?1:u.length;G(xt,Z);for(let e=0;e<d;e++){let t=fe({camino:_,calidad:n.calidad,calmado:a}),[r,i]=Tn[e],o=Z.x+r,s=Z.z+i;t.grupo.position.set(o,b.altura(o,s),s),t.grupo.rotation.set(0,Math.PI,0),t.grupo.visible=!1,t.poner(u[e]),l.add(t.grupo),J.push(t)}Wt(`salida`,B,V),Kt(0,!0),qt(0)};{for(let e=0;e<9;e++)te.poner(e,Cn[e]);B=0,x.poner(V,0),C.estacion(0),G(0,Z);let e={estacion:0,x:Z.x+(V.entrada-(V.columnas-1)/2)*2,z:Z.z-V.filas-1.2};G(1,pt);let t={estacion:1,x:pt.x,z:pt.z-4.2};w.esperar(e,t,1.4),_t(`salida`,0,An(0),$(),X),T.grupo.position.set(X.x,b.altura(X.x,X.z),X.z),T.grupo.rotation.set(0,Math.PI,0),Wt(`salida`,0,V),Kt(0,!0)}let dn=t=>{if(M!==`tablero`||se||!t.isPrimary||ue(t,`button, a, input, select, [data-pregunta]`))return;let n=e.getBoundingClientRect();if(n.width<=0||n.height<=0)return;let r=(t.clientX-n.left)/n.width*2-1,i=-((t.clientY-n.top)/n.height)*2+1,a=x.bajo(r,i,u);a>=0&&(Xt(a),Qt(a))};window.addEventListener(`pointerdown`,dn);let fn=e=>{if(M!==`tablero`||se)return;let t=e.key===`ArrowUp`||e.code===`KeyW`,n=e.key===`ArrowDown`||e.code===`KeyS`;(t||n)&&(e.preventDefault(),e.stopPropagation(),e.repeat||$t(0,t?-1:1))};window.addEventListener(`keydown`,fn,!0);let pn=e=>{let t=0;for(let n=$e.length-1;n>=0;n--){let r=$e[n];r.t+=e,r.u=E.clamp(9*Math.max(0,r.t-.35)/r.largo,0,1),b.quebrada(r.estacion,r.u),r.estacion===B&&(t=r.u),r.u>=1&&r.estacion!==B&&$e.splice(n,1)}return t},mn=e=>{for(let t=nt.length-1;t>=0;t--){let n=nt[t];n.t+=e;let r=E.clamp(n.t/1.8,0,1);b.regar(n.estacion,n.x,n.z,r),te.crecer(n.estacion,r),r>=1&&nt.splice(t,1)}},hn=e=>{if(at>0)at-=e,at<=0&&T.soltar(),T.actualizar(e,{vel:0,giro:0,enAire:!1});else if(it){let t=ot-T.grupo.position.x,n=st-T.grupo.position.z,r=Math.hypot(t,n);if(r<=.08)T.grupo.position.x=ot,T.grupo.position.z=st,T.grupo.position.y=b.altura(ot,st),it=!1,T.actualizar(e,{vel:0,giro:0,enAire:!1});else{let i=Math.min(r,ct*e);T.grupo.position.x+=t/r*i,T.grupo.position.z+=n/r*i,T.grupo.position.y=b.altura(T.grupo.position.x,T.grupo.position.z),T.grupo.rotation.y=jn(T.grupo.rotation.y,Math.atan2(-t,-n),12*e);let a=e>1e-5?i/e:0;T.actualizar(e,{vel:a,giro:0,enAire:!1})}}else T.grupo.position.y=b.altura(T.grupo.position.x,T.grupo.position.z),T.grupo.rotation.y=jn(T.grupo.rotation.y,dt,8*e),T.actualizar(e,{vel:0,giro:0,enAire:!1})},gn=t=>{let r=Math.max(0,t);N+=r,P+=r,We+=r;let a=pn(r);if(mn(r),M===`tablero`){ve+=r,ye+=r,U+=r,He=Math.min(100,He+100/18*r);let e=ye>=40?8:I===0&&o<=1?6:12;if(ve>=e&&U>=e){let e=sn(V);e>=0&&(x.sugerir(e),U=0,be||(be=!0,n.alAnunciar?.(Se.sugerencia)))}}else if(M===`llena`)C.llenar(E.clamp(P/1.1,0,1),Ce),P>=1.1&&(C.llenar(1,Ce),Ee=i.pedirPregunta(),Ee?(we=0,Ht(`pregunta`),_t(`pregunta`,B,An(B),$(),X),Ct(X.x,X.z,2.4,Math.PI,0),wt(`lee`)):(C.abrir(1,1),on()));else if(M===`lee`){if(we+=r,Ee&&we>=Ee.segundos&&(we>Ee.segundos+6||!L.estaHablando())){let e=Ee;Ee=null,W=e.probadas,Oe=null,De=null,Ut(()=>{C.poner(e.opciones,e.probadas,vt()),C.entrar($())}),i.alPuente(),wt(`pregunta`)}}else if(M===`cruce`)!ke&&(!it||P>=.9)&&(ke=!0,it=!1,Ae=0,T.grupo.position.set(ot,b.altura(ot,st),st),T.grupo.rotation.y=0,dt=0,T.animar()),ke&&(Ae+=r,Ae>=.3&&!je&&Oe!==null&&(je=!0,i.alCruzar(Oe)));else if(M===`vuelve`)P>=.95&&(Oe=null,je=!1,wt(`pregunta`),i.alPuente());else if(M===`riego`)G(B,Z),P>=1&&!Pe&&(Pe=!0,Ht(`riego`),_t(`riego`,B,An(B),$(),X),Ct(X.x,X.z,4.2,Math.PI,0)),b.regar(B,Z.x,Z.z,(P-.5)/2.6),te.crecer(B,(P-1)/2.2),B===5&&!Ne&&P>=2.2&&(Ne=!0,D.sonar(`vaca-1`,{volumen:.55})),P>3.6&&(!L.estaHablando()||P>8.5)&&(b.regar(B,Z.x,Z.z,1),te.crecer(B,1),cn());else if(M===`monta`)P>=.65&&(w.arrancar(),Re=!1,wt(`balsa`));else if(M===`balsa`){if(!Re&&P>=.9){Re=!0;let e=Le===0?Se.primeraBajada:xe[(Le-1)%xe.length];n.alAnunciar?.(e)}for(let e=0;e<et.length;e++){let t=et[e];!t.iniciada&&w.momento.z>=t.z-6&&(t.iniciada=!0,nt.push({estacion:t.estacion,x:t.x,z:t.z,t:0}))}}else if(M===`brinca`){if(P>=1.15){if(T.grupo.position.copy(Y),T.grupo.rotation.y=Math.PI,dt=Math.PI,ne.polvo(Y.x,Y.y,-Y.z,10,`#d9ccb2`),L.sonarAterrizajeRally(.5),B<xt){let e=F[I+1];e&&w.esperar(F[I],e,e.estacion===xt?.6:1.4),ve=0,ye=0,U=0,Xt(null),wt(`tablero`)}else{Be=!1,Ve=0,D.sonar(`aplausos`,{volumen:.6}),D.sonar(`celebran-1`,{volumen:.65}),n.alAnunciar?.(Se.llegada),T.celebrar();for(let e=0;e<J.length;e++)J[e].celebrar();wt(`final`)}}}else if(M===`final`){let e=E.clamp(P/3.4,0,1);G(xt,Z),b.regar(xt,Z.x,Z.z,e),te.crecer(xt,e),p.near=E.lerp(60,110,e),p.far=E.lerp(240,430,e),Ve-=r,Ve<=0&&(Ve=.35,St(X.set(Z.x+(Math.random()-.5)*7,Z.y+4.8,Z.z+(Math.random()-.5)*5),14,On)),!Be&&P>=2&&(Be=!0,D.sonar(`gallo`,{volumen:.4})),P>=3.4&&(i.alMeta(),wt(`fin`))}else if(M===`fin`){if(G(xt,Z),Math.random()<r*.65){T.celebrar();for(let e=0;e<J.length;e++)J[e].celebrar()}Math.random()<r*1.2&&St(X.set(Z.x+(Math.random()-.5)*8,Z.y+5.2,Z.z+(Math.random()-.5)*6),14,On)}let s=w.actualizar(r,N,M===`balsa`?1:a);if(M===`monta`){let e=E.clamp(P/.65,0,1);w.asiento(X),T.grupo.position.lerpVectors(ft,X,e),T.grupo.position.y+=Math.sin(e*Math.PI)*1.3,T.grupo.rotation.y=jn(T.grupo.rotation.y,Math.PI+w.momento.giro,10*r),T.actualizar(r,{vel:0,giro:0,enAire:e>.05&&e<.95})}else if(M===`balsa`)w.asiento(T.grupo.position),T.grupo.rotation.y=Math.PI+w.momento.giro,T.actualizar(r,{vel:0,giro:Ge,enAire:w.momento.enAire}),s&&(Le++,ft.copy(T.grupo.position),I++,B=F[I]?.estacion??xt,B<xt?(V=ce[I],_t(`tablero`,B,An(B),$(),Y),Y.y=b.altura(Y.x,Y.z),Ht(`tablero`,B,V)):(_t(`fin`,xt,An(xt),$(),Y),Y.y=b.altura(Y.x,Y.z),Ht(`fin`,xt,V)),wt(`brinca`));else if(M===`brinca`){let e=E.clamp(P/1.15,0,1);T.grupo.position.lerpVectors(ft,Y,e),T.grupo.position.y+=Math.sin(e*Math.PI)*4.2;let t=Y.x-ft.x,n=Y.z-ft.z,i=e<.7?Math.atan2(-t,-n):Math.PI;T.grupo.rotation.y=jn(T.grupo.rotation.y,i,8*r),T.actualizar(r,{vel:0,giro:0,enAire:!0})}else hn(r);if(rt)for(let e=0;e<J.length;e++)J[e].actualizar(r,{vel:0,giro:0,enAire:!1});let c=M===`balsa`?E.clamp(w.momento.z/26,0,xt):B;b.actualizar(r,N,u),x.actualizar(r,N),C.actualizar(r,u,N),te.actualizar(r,N,c),y.actualizar(r,0,N),ne.actualizar(r,0);let l=Bt()?Ye:0;if(Xe+=(l-Xe)*(1-Math.exp(-4*r)),qt(r),Kt(r),M!==`pregunta`||Oe!==null)for(let e=0;e<Qe.length;e++){let t=Qe[e];t&&t.style.display!==`none`&&(t.style.display=`none`)}else C.enPantalla(u,e.clientWidth,e.clientHeight,(e,t,n,r,i)=>{let a=Qe[e];a&&(a.style.display=r>=40&&!W.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)});let d=M===`balsa`?.26:M===`salida`||M===`tablero`?.05:.16;if(O?.volumen(d),D.actualizar(),L.actualizarMusicaAmbiente(L.estaHablando(),M===`balsa`||M===`final`?.6:0,!1),Ze+=r,Ze>.12){Ze=0,Ye=i.tapado()/Math.max(1,e.clientHeight||700);let t=M===`salida`?0:M===`tablero`?.1:M===`llena`?.3:M===`lee`||M===`pregunta`||M===`cruce`||M===`vuelve`?.5:M===`riego`||M===`monta`?.7:M===`balsa`||M===`brinca`?.75+w.avance()*.25:1;i.alMarcador({turbo:Math.round(He),enTurbo:!1,gotas:Ue,tramo:t,iman:!1,burbuja:!1})}};gn(1/60),c.iniciar(gn);let _n=e=>{A(e),e?L.iniciarMusicaAmbiente(`alegre`):L.detenerMusicaAmbiente()},vn=()=>{document.hidden?_n(!1):ie&&M!==`fin`&&!se&&_n(!0)};document.addEventListener(`visibilitychange`,vn);let yn=()=>{if(M!==`tablero`)return!1;if(H===null){let e=Zt();e>=0&&Xt(e)}return H!==null&&(Qt(H),!0)};return{lista:j,escena:l,preparar:un,correr:()=>{M===`salida`&&(ae||un(5),T.animar(),_t(`tablero`,B,An(B),$(),X),Ct(X.x,X.z,4.2,Math.PI,.35),ve=0,ye=0,U=0,Ht(`tablero`),wt(`tablero`))},arrastrar:t=>{M===`pregunta`&&Oe===null?(Je+=t,Math.abs(Je)>74&&(tn(Je>0?1:-1),Je=0)):M===`balsa`&&w.arrastrar(t*2/(.3*Math.min(e.clientWidth||390,560)))},girar:e=>{if(Ge=E.clamp(e,-1,1),w.timon(Ge),Math.abs(e)>.5&&Math.abs(qe)<=.5){let t=e>0?1:-1;M===`tablero`?$t(t,0):M===`pregunta`&&tn(t)}qe=e},saltar:()=>{M===`tablero`?yn():M===`balsa`&&w.brincar()&&(L.sonarSaltoRampaRally(),ne.salpicar(w.momento.x,w.momento.suelo,-w.momento.z,8,`#ffffff`))},turbo:()=>{if(M!==`tablero`||He<100)return;let e=sn(V);e>=0&&x.sugerir(e),D.sonar(`arpa`,{volumen:.35})||L.sonarCampanitaAro(),He=0,U=0},elegir:nn,ponerBotones:e=>{Qe=e},confirmar:()=>M===`tablero`?yn():M===`pregunta`&&Oe===null&&De!==null&&!W.includes(De)&&(nn(De),!0),acierto:()=>{let e=Oe??1;C.acierto(e),C.centro(e,X),X.y=C.medidas().y,St(X,28,[de[e],`#ffd23f`,`#ffffff`,`#7ddc6f`]),D.sonar(`arpa`,{volumen:.6})||L.sonarAciertoGota(),D.sonar(`chapuzon-2`,{volumen:.5}),T.celebrar(),He=Math.min(100,He+25),en(null),on()},error:e=>{let t=Oe??0;W=e.probadas,Ut(()=>{C.poner(e.opciones,e.probadas,vt())}),C.error(t),D.sonar(`no`,{volumen:.4})||L.sonarReboteBum(),en(null),_t(`pregunta`,B,An(B),$(),X),Ct(X.x,X.z,4.2,Math.PI,0),wt(`vuelve`)},pausar:e=>{se=e,c.pausar(e),A(!e)},sonar:_n,gotas:()=>Ue,fotos:()=>{T.celebrar();for(let e=0;e<J.length;e++)J[e].celebrar();for(let e=0;e<26;e++)gn(1/60);let t=new ee(36,u.aspect,.1,420),n=u.aspect<1?1.35/u.aspect:1;G(xt,Z),t.position.set(Z.x+1.2,Z.y+2.3+.3*n,Z.z+9.2*n),t.lookAt(Z.x+.6,Z.y+1.45,Z.z+1.1);let r=c.copiar(560,270,t),i=e.clientWidth||390,a=e.clientHeight||700;return{carroYAmigo:r,vidrio:c.copiar(48,Math.max(24,Math.round(48*a/i)))}},adelantar:e=>{for(let t=0;t<e*60;t++)gn(1/60)},estado:()=>{let t=null;if(B<xt){let n=sn(V);if(n>=0){x.sitio(n,gt),gt.project(u);let r=e.clientWidth||390,i=e.clientHeight||700;t={i:n,x:Math.round((gt.x+1)*.5*r),y:Math.round((1-gt.y)*.5*i)}}}return{fase:M,plano:Tt,parada:I,estacion:B,columnas:V.columnas,filas:V.filas,completo:x.corrio,siguiente:t,gotas:Ue,carga:He,marcada:M===`pregunta`?De:H,balsa:{z:+w.momento.z.toFixed(2),lado:+w.momento.lado.toFixed(2),vel:+w.momento.vel.toFixed(2)},calidad:c.calidad(),dibujos:f.info.render.calls,triangulos:f.info.render.triangles,camara:u.position.toArray().map(e=>+e.toFixed(1))}},disponer:()=>{ie=!1,window.removeEventListener(`pointerdown`,dn),window.removeEventListener(`keydown`,fn,!0),document.removeEventListener(`visibilitychange`,vn),Yt();for(let e=0;e<q.length;e++)q[e].tab.disponer(),q[e].comp.disponer();q.length=0,_n(!1),D.disponer(),w.disponer(),T.disponer(),ln(),x.disponer(),C.disponer(),te.disponer(),b.disponer(),y.disponer(),ne.disponer(),v.disponer(),_.sombra.dispose(),c.disponer()}}}var Pn=A(),Fn=({className:e=`h-6 w-6`})=>(0,Pn.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,Pn.jsx)(`path`,{d:`M14 3.2 C14 3.2 5.6 12.6 5.6 18.2 A8.4 8.4 0 0 0 22.4 18.2 C22.4 12.6 14 3.2 14 3.2 Z`,fill:`#4cc3ee`,stroke:`#0b5f8a`,strokeWidth:`2.1`,strokeLinejoin:`round`}),(0,Pn.jsx)(`path`,{d:`M11 14.5 C9.4 16.4 9.2 19.2 10.7 21`,fill:`none`,stroke:`#ffffff`,strokeWidth:`2.2`,strokeLinecap:`round`})]}),In=I({motor:`agua_paramo`,marca:`agua`,llave:`cuaderno_goma_agua_v1`,paisajes:[...Re],paisajeInicial:e=>e===`bosque_montana`?`tama`:e===`valle_rio`?`almorzadero`:`santurban`,crear:Nn,preguntas:e=>e,tope:5,acciones:{confirmar:{texto:`Abrir`,Icono:be,color:`#1f7a44`},saltar:{texto:`Girar`,Icono:n,color:`#8a4fd3`},turbo:{texto:`Pista`,Icono:ce,color:`#c74a06`}},Icono:Fn,textos:{titulo:`El agua del páramo`,lugar:`Escoge la montaña`,empezar:`¡Que corra el agua!`,preparando:`Preparando la montaña…`,dedo:`Toca una guadua para girarla`,teclado:`Muévete con las flechas y gira con Espacio`,toca:`Abre la compuerta con tu respuesta.`,otroPaisaje:`Otra montaña`,llegada:`¡El agua llegó al pueblo!`,foto:`Tu amigo celebra junto a la fuente`,premio:[`estación`,`estaciones`],recurso:[`gota`,`gotas`],reunio:e=>e===1?`Regaste 1 estación`:`Regaste ${e} estaciones`}});export{In as MotorAgua};