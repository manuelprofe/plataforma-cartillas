import{An as e,Bn as t,Bt as n,F as r,Ft as i,I as a,It as o,J as s,K as c,L as l,Nt as u,Pt as d,Qt as f,Tt as p,W as m,Wi as h,X as g,Xt as _,an as v,ar as y,dn as b,dt as x,en as S,et as C,ft as w,it as T,jt as E,kn as D,ln as O,lr as k,on as A,or as j,ot as ee,pn as te,pt as ne,rn as re,tt as M,wn as N,wt as ie,yn as ae}from"./index-BFOdeyyd.js";import{t as P}from"./wind-t9BgYxDM.js";import{t as F}from"./MotorAventura-BuMrB8C7.js";import{i as oe}from"./preguntasCarrera-BpQQg4l8.js";import{t as se}from"./puertasPista-CR1U6rqi.js";import{t as I}from"./audioJuego-Db0x4PVP.js";import{t as ce}from"./sonidosReales-Do4Srkbr.js";import{a as le,i as L,n as ue,r as de,t as fe}from"./particulas-DrUTEXWp.js";import{t as pe}from"./cielo-BvZhDslB.js";import{a as me,i as he,o as ge,r as _e,s as R,t as ve}from"./piezas-w1Z1klGT.js";import{t as z}from"./BufferGeometryUtils-CtUC7zDo.js";import{t as ye}from"./carteles-Dml9YwWE.js";import{n as be,t as xe}from"./esqueleto-DADjhGiP.js";import{t as Se}from"./jinete-DY6pZ_kv.js";var B=y(`waves`,[[`path`,{d:`M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1`,key:`knzxuh`}],[`path`,{d:`M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1`,key:`2jd2cc`}],[`path`,{d:`M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1`,key:`rd2r6e`}]]);h();var V=48,H=V/2;function U(t,n=`alta`){let r=new ee,i=[],a=e=>(i.push(e),e),o=Array.from({length:V},(e,t)=>({x:0,y:0,s:-999,activa:!1,toma:-1,fase:t*1.37,esCaracol:t%2==1})),s=0,c=a(ge(t,{roughness:.24,metalness:.14})),l=null,p=null,m=!0,h=_e(ve).then(e=>{if(!m)return;let i=e.get(`concha`);i&&(l=new ne(i,c,H),l.instanceMatrix.setUsage(C),l.frustumCulled=!1,l.castShadow=n===`alta`,l.castShadow&&(l.customDepthMaterial=t.sombra),l.count=0,l.visible=!1,r.add(l));let a=e.get(`caracol`);a&&(p=new ne(a,c,H),p.instanceMatrix.setUsage(C),p.frustumCulled=!1,p.castShadow=n===`alta`,p.castShadow&&(p.customDepthMaterial=t.sombra),p.count=0,p.visible=!1,r.add(p))}),g=a(new f(1.45,1.45).rotateX(-Math.PI*.5)),_=a(new w);_.index=g.index,_.setAttribute(`position`,g.attributes.position),_.setAttribute(`uv`,g.attributes.uv);let v=new Float32Array(192),y=new Float32Array(V);for(let e=0;e<V;e++)y[e]=e*1.37;let b=new x(v,4);b.setUsage(C),_.setAttribute(`aCentro`,b),_.setAttribute(`aFase`,new x(y,1)),_.instanceCount=V;let S=a(new te({uniforms:{...t.uniforms},vertexShader:`
        ${L}
        attribute vec4 aCentro;
        attribute float aFase;
        varying vec2 vUv;
        varying float vAlfa;
        varying float vFase;
        void main() {
          vUv = uv;
          vAlfa = aCentro.w;
          vFase = aFase;
          if (vAlfa <= 0.01) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }
          vec3 p = aCentro.xyz + position;
          gl_Position = projectionMatrix * viewMatrix * vec4(doblar(p), 1.0);
        }
      `,fragmentShader:`
        uniform float uTiempo;
        varying vec2 vUv;
        varying float vAlfa;
        varying float vFase;
        void main() {
          vec2 q = (vUv - 0.5) * 2.0;
          float r = length(q);
          if (r > 1.0 || vAlfa <= 0.01) discard;
          float ang = atan(q.y, q.x) - uTiempo * 2.4 + vFase;
          // 10 gotitas nacaradas girando sobre un aro suave de espuma.
          float sector = fract(ang * 10.0 / 6.2831853) - 0.5;
          vec2 dGota = vec2(sector * 0.48, r - 0.72);
          float gota = smoothstep(0.14, 0.03, length(dGota));
          float dAro = (r - 0.72) / 0.11;
          float aro = exp(-(dAro * dAro)) * 0.45;
          float a = clamp(gota * 0.95 + aro, 0.0, 1.0) * vAlfa;
          if (a < 0.02) discard;
          vec3 col = mix(vec3(0.58, 0.98, 0.96), vec3(1.0, 0.98, 0.92), gota);
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2})),T=new d(_,S);T.frustumCulled=!1,T.renderOrder=3,r.add(T);let D=new u,O=new e,k=new re,A=new M,j=new e,N=0;return{grupo:r,puntos:r,listo:h,poner:e=>{for(let t=0;t<e.length;t++){let n=e[t],r=s;s=(s+1)%V;let i=o[r];i.x=n.x,i.y=n.y,i.s=n.s,i.activa=!0,i.toma=-1}},recoger:(e,t,n,r,i)=>{for(let a=0;a<V;a++){let s=o[a];!s.activa||Math.abs(s.s-n)>2.4||Math.hypot(s.x-e,s.y-t)>r||(s.activa=!1,s.toma=0,i(s.x,s.y))}},actualizar:(e,n,r,i)=>{N+=e;let a=t.s,s=0,c=0;for(let t=0;t<V;t++){let i=o[t];if(!i.activa&&i.toma<0){v[t*4+3]=0;continue}if(i.toma>=0&&(i.toma+=e/.42,i.toma>=1)){i.toma=-1,v[t*4+3]=0;continue}let u=i.s-a;if(!(i.toma>=0||u>-10&&u<126)){v[t*4+3]=0;continue}let d=Math.sin(N*2.6+i.fase)*.16,f=i.x,m=i.y+.36+d,h=-u,g=1.38,_=(1-Math.max(0,Math.min(1,(u-86)/36)))*.92;if(i.toma>=0){let e=i.toma,t=e*e;f=E.lerp(f,n,t),m=E.lerp(m,r+.95,t),h=E.lerp(h,-.4,t);let a=e*9.5+i.fase,o=1.3*Math.sin(e*Math.PI);f+=Math.cos(a)*o,m+=Math.sin(a)*o*.65,g*=1-e*.65,_*=1-e}O.set(f,m,h),k.setFromEuler(A.set(.18*Math.sin(N*1.9+i.fase),N*2.1+i.fase,0,`YXZ`)),j.setScalar(g),D.compose(O,k,j),i.esCaracol?p&&c<H&&p.setMatrixAt(c++,D):l&&s<H&&l.setMatrixAt(s++,D),v[t*4]=f,v[t*4+1]=m-.18,v[t*4+2]=h,v[t*4+3]=_}l&&(l.count=s,l.visible=s>0,s>0&&(l.instanceMatrix.needsUpdate=!0)),p&&(p.count=c,p.visible=c>0,c>0&&(p.instanceMatrix.needsUpdate=!0)),T.visible=s+c>0,T.visible&&(b.needsUpdate=!0)},disponer:()=>{m=!1,l?.dispose(),p?.dispose();for(let e of i)e.dispose()}}}var W=180,G=24,K=400;function Ce(e,t){let n=R(22.5,31.5,-e),r=R(32,62,-e)*(2.6+.95*Math.sin(t*.042+e*.08)+.45*Math.cos(t*.095));return-.78*(1-n)+n*.42+r}var we=`
float alturaPlaya(float x, float sAbs) {
  float tierra = smoothstep(22.5, 31.5, -x);
  float duna = smoothstep(32.0, 62.0, -x) * (2.6 + 0.95 * sin(sAbs * 0.042 + x * 0.08) + 0.45 * cos(sAbs * 0.095));
  float bajo = -0.78 * (1.0 - tierra);
  return bajo + tierra * 0.42 + duna;
}
`;function Te(e,t,n=0){let r=e.index?e.toNonIndexed():e,i=new m(t),o=r.attributes.position.count,s=new Float32Array(o*3),c=new Float32Array(o).fill(n);for(let e=0;e<o;e++)i.toArray(s,e*3);return r.setAttribute(`color`,new a(s,3)),r.setAttribute(`aBrazo`,new a(c,1)),r.deleteAttribute(`uv`),r}function Ee(){let e=[],t=(t,n,r,i,a)=>{t.translate(r,i,a);let o=Te(t,n);t.dispose(),e.push(o)};for(let e of[-1.45,1.45])for(let n of[-1.45,1.45])t(new s(.11,.13,2.75,7),`#8c5a32`,e,1.35,n);t(new r(3.15,.14,.72),`#b87d44`,0,1.15,1.25),t(new r(3,1.02,.48),`#a06a38`,0,.56,1.25),t(new c(2.85,1.65,10),`#d9b568`,0,3.35,0),t(new c(2.35,1.15,10),`#c8a052`,0,3.72,0),t(new s(.16,.24,.35,8),`#7a4d28`,0,4.3,0);let n=z(e,!1);for(let t of e)t.dispose();return n.computeVertexNormals(),n}function De(){let e=[],t=(t,n,r,i,a,o=0,s=0,c=0)=>{o&&t.rotateX(o),s&&t.rotateY(s),c&&t.rotateZ(c),t.translate(r,i,a);let l=Te(t,n);t.dispose(),e.push(l)},n=new s(.76,.48,3.8,10,1,!1);n.scale(1.12,1,.62),t(n,`#ffffff`,0,.46,0,Math.PI*.5),t(new c(.68,1.05,8),`#ffffff`,0,.52,-2.32,-Math.PI*.5),t(new r(1.48,.08,.34),`#d8a668`,0,.72,-.7),t(new r(1.52,.08,.34),`#d8a668`,0,.72,.55),t(new r(1.32,.08,.42),`#d8a668`,0,.72,1.5);let i=z(e,!1);for(let t of e)t.dispose();return i.computeVertexNormals(),i}function Oe(){let e=[],t=(t,n,r,i,a,o=0,s=0)=>{o&&t.rotateZ(o),t.translate(r,i,a);let c=Te(t,n,s);t.dispose(),e.push(c)};t(new s(.08,.075,.64,7),`#c98e62`,-.13,.32,0),t(new s(.08,.075,.64,7),`#c98e62`,.13,.32,0),t(new s(.24,.25,.34,9),`#2f5f9e`,0,.74,0),t(new s(.22,.25,.58,10),`#ffffff`,0,1.18,0),t(new ae(.21,10,8),`#d49a6a`,0,1.66,0),t(new s(.36,.38,.04,12),`#e8cb82`,0,1.82,0),t(new s(.18,.22,.14,10),`#e8cb82`,0,1.89,0),t(new s(.225,.225,.04,10),`#d9483b`,0,1.85,0),t(new s(.06,.055,.48,7),`#d49a6a`,-.32,1.14,0,.28,0),t(new s(.06,.055,.56,7),`#d49a6a`,.34,1.58,0,-.45,1);let n=z(e,!1);for(let t of e)t.dispose();return n.computeVertexNormals(),n}function ke(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${a.call(e)}|costa-${n}-${t}-${r}`,e.onBeforeCompile=(n,a)=>{i.call(e,n,a);let o=r===`vecino`?`attribute vec3 aTono;
attribute float aBrazo;
varying vec3 vTonoC;`:r===`tinte`?`attribute vec3 aTono;
varying vec3 vTonoC;`:``,s=r===`palma`?`float copaP = smoothstep(2.0, 6.8, transformed.y);
           transformed.x += sin(uTiempo * 1.45 + aInst.y * 0.25) * 0.32 * copaP;
           transformed.z += cos(uTiempo * 1.15 + aInst.x * 0.2) * 0.22 * copaP;`:r===`vecino`?`vTonoC = aTono;
             if (aBrazo > 0.5) {
               float saluda = sin(uTiempo * 5.8 + aInst.y * 0.9) * 0.24 * smoothstep(1.32, 1.85, transformed.y);
               transformed.x += saluda;
             }`:r===`tinte`?`vTonoC = aTono;`:``;n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aInst;
${o}
${we}`).replace(`#include <defaultnormal_vertex>`,`float cgN = cos(aInst.w);
float sgN = sin(aInst.w);
objectNormal = vec3(
  objectNormal.x * cgN + objectNormal.z * sgN,
  objectNormal.y,
  -objectNormal.x * sgN + objectNormal.z * cgN
);
#include <defaultnormal_vertex>`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${s}
float adelanteC = mod(aInst.y - uS + ${G}.0, ${t}.0) - ${G}.0;
float sAbsC = uS + adelanteC;
float visibleC = 1.0 - smoothstep(${Math.min(148,t-G-22)}.0, ${Math.min(182,t-G)}.0, adelanteC);
float escC = aInst.z * visibleC * step(-${G}.0, adelanteC);
float cgC = cos(aInst.w);
float sgC = sin(aInst.w);
transformed = vec3(
  transformed.x * cgC + transformed.z * sgC,
  transformed.y,
  -transformed.x * sgC + transformed.z * cgC
) * escC;
float yPlayaC = alturaPlaya(aInst.x, sAbsC) - 0.14;
transformed += vec3(aInst.x, yPlayaC, -adelanteC);`),(r===`vecino`||r===`tinte`)&&(n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTonoC;`).replace(`#include <color_fragment>`,`#include <color_fragment>
          // Tiñe solo las zonas blancas (camiseta del vecino o casco del bote).
          float esBlanco = smoothstep(0.88, 0.98, min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b)));
          diffuseColor.rgb = mix(diffuseColor.rgb, vTonoC, esBlanco);`))},e.needsUpdate=!0,e}function q(e,t,n){let r=new w;e.index&&r.setIndex(new a(e.index.array,1));for(let t of[`position`,`normal`,`uv`,`color`,`aBrazo`]){let n=e.attributes[t];n instanceof a&&r.setAttribute(t,new a(n.array,n.itemSize,n.normalized))}return r.setAttribute(`aInst`,new x(t,4)),n&&r.setAttribute(`aTono`,new x(n,3)),r.instanceCount=t.length/4,r}function J(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=.9+.08*Math.sin(t/64*Math.PI*12+Math.sin(n/64*Math.PI*4)),i=(t*64+n)*4;e[i]=Math.round(240*r),e[i+1]=Math.round(214*r),e[i+2]=Math.round(166*r),e[i+3]=255}let t=new g(e,64,64,A);return t.colorSpace=b,t.wrapS=t.wrapT=O,t.needsUpdate=!0,t}function Ae(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.round((.5+.5*Math.sin(n/64*Math.PI*8)*Math.cos(t/64*Math.PI*8))*255),i=(t*64+n)*4;e[i]=r,e[i+1]=r,e[i+2]=r,e[i+3]=255}let t=new g(e,64,64,A);return t.wrapS=t.wrapT=O,t.needsUpdate=!0,t}function je(e,t,n){let r=new ee,s=[],u=e=>(s.push(e),e),f=n,p=!0,h=u(new l),g=new Float32Array(5355),_=0;for(let e=0;e<=84;e++){let t=G-e/84*210;for(let e=0;e<=20;e++){let n=-76+e/20*55;g[_++]=n,g[_++]=0,g[_++]=t}}let y=new Uint32Array(10080),x=0;for(let e=0;e<84;e++)for(let t=0;t<20;t++){let n=e*21+t,r=n+1,i=n+20+1,a=i+1;y[x++]=n,y[x++]=r,y[x++]=i,y[x++]=r,y[x++]=a,y[x++]=i}h.setAttribute(`position`,new a(g,3)),h.setIndex(new a(y,1));let S=u(J()),C=u(Ae()),w={value:S},T={value:C},E=new N,D=(e,t,n)=>new Promise(r=>{let i=E.load(k(e),e=>{p?(n&&(e.colorSpace=b),e.wrapS=e.wrapT=O,e.anisotropy=f===`baja`?1:4,u(e),t.value=e,r()):(e.dispose(),r())},void 0,()=>{i.dispose(),r()})}),A=u(new te({uniforms:{...e.uniforms,uTexArena:w,uTexEspuma:T,uArenaSeca:{value:new m(t.arena.seca)},uArenaMojada:{value:new m(t.arena.mojada)},uVeg:{value:new m(t.arena.vegetacion)},uEspuma:{value:new m(t.agua.espuma)},uNiebla:{value:new m(t.colores.niebla)}},vertexShader:`
        ${L}
        ${we}
        varying vec3 vP;
        varying vec3 vMundo;
        varying float vAd;
        void main() {
          float corr = mod(uS, 2.5);
          float zLoc = position.z + corr;
          float sAbs = uS - zLoc;
          float y = alturaPlaya(position.x, sAbs);
          vec3 d = doblar(vec3(position.x, y, zLoc));
          vP = vec3(position.x, y, sAbs);
          vMundo = d;
          vAd = -zLoc;
          gl_Position = projectionMatrix * viewMatrix * vec4(d, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uTexArena;
        uniform sampler2D uTexEspuma;
        uniform vec3 uArenaSeca, uArenaMojada, uVeg, uEspuma, uNiebla;
        uniform float uTiempo;
        varying vec3 vP;
        varying vec3 vMundo;
        varying float vAd;
        void main() {
          float fin = 1.0 - smoothstep(148.0, 184.0, vAd);
          if (fin < 0.01) discard;

          float x = vP.x;
          float s = vP.z;
          vec3 tA = texture2D(uTexArena, vec2(x, s) * 0.11).rgb;
          vec3 tB = texture2D(uTexArena, vec2(x, s) * 0.04 + 0.37).rgb;
          float lum = dot(mix(tA, tB, 0.35), vec3(0.299, 0.587, 0.114));

          // Arena mojada cerca de la orilla, arena dorada seca y matorral costero al fondo.
          float seco = smoothstep(25.2, 29.8, -x);
          vec3 col = mix(uArenaMojada, uArenaSeca, seco) * (0.76 + 0.42 * lum);
          float pastoPlaya = smoothstep(46.0, 63.0, -x + sin(s * 0.09) * 3.5);
          col = mix(col, uVeg * (0.78 + 0.36 * lum), pastoPlaya * 0.65);

          // Espuma de orilla que va y viene suavemente con el oleaje.
          float vaiven = sin(uTiempo * 1.15 + s * 0.075) * 1.65 + sin(uTiempo * 0.68 - s * 0.04) * 0.7;
          float orilla = -25.4 + vaiven;
          float fEsp = texture2D(uTexEspuma, vec2(x * 0.18 + uTiempo * 0.04, s * 0.14)).r;
          float dOr = (x - orilla) / 1.45;
          float lengua = exp(-(dOr * dOr)) * (0.48 + 0.72 * fEsp);
          float resaca = smoothstep(orilla - 2.2, orilla + 1.4, x) * (1.0 - smoothstep(orilla + 1.4, orilla + 3.4, x)) * fEsp * 0.45;
          col = mix(col, uEspuma, clamp(lengua + resaca, 0.0, 0.92));

          float niebla = smoothstep(62.0, 230.0, distance(cameraPosition, vMundo));
          col = mix(col, uNiebla, niebla);

          gl_FragColor = vec4(col, fin);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0})),j=new d(h,A);j.frustumCulled=!1,j.renderOrder=-3,r.add(j);let ne=u(ke(ge(e,{roughness:.76}),W,`fijo`,`fijo`)),re=u(ke(ge(e,{roughness:.74,side:2}),W,`palma`,`palma`)),M=u(ke(ge(e,{roughness:.6}),W,`bote`,`tinte`)),ie=u(ke(ge(e,{roughness:.72}),W,`vecino`,`vecino`)),ae=u(ke(ge(e,{roughness:.7}),K,`faro`,`fijo`)),P=(t,n,r)=>u(ke(e.doblar(new o({depthPacking:v})),t,`s-${n}`,r)),F=P(W,`fijo`,`fijo`),oe=P(W,`palma`,`palma`),se=P(K,`faro`,`fijo`),I=[],ce=(e,t)=>t===`alta`?e[0]:t===`media`?e[1]:e[2],le=(e,t,n,i,a,o)=>{let s=u(q(e,t,o)),c=new d(s,n);c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!!i&&f!==`baja`,i&&(c.customDepthMaterial=i);let l=t.length/4;s.instanceCount=Math.min(l,ce(a,f)),I.push({geo:s,malla:c,total:l,cuentas:a,sombra:!!i}),r.add(c)},ue=he(6143+t.id.length*97),de=(e,t,n,r,i,a)=>{let o=new Float32Array(e*4);for(let s=0;s<e;s++){let c=(s+.15+ue()*.7)/e*W,l=-(t+ue()*(n-t)),u=r+ue()*(i-r),d=a?Math.PI*.5+(ue()-.5)*.65:ue()*Math.PI*2;o[s*4]=l,o[s*4+1]=c,o[s*4+2]=u,o[s*4+3]=d}return o};le(u(Ee()),de(5,35,49,1.05,1.25,!0),ne,F,[5,4,2]);let fe=u(De()),pe=[`#e64b3c`,`#1fa6b8`,`#f5b82e`,`#2f72d4`,`#ff7b47`,`#3cb371`],me=new Float32Array(18),R=new m;for(let e=0;e<6;e++)R.set(pe[e%pe.length]).toArray(me,e*3);le(fe,de(6,27.5,33.5,.95,1.15,!0),M,null,[6,4,2],me);let z=u(Oe()),ye=[`#ff6b6b`,`#ffd166`,`#2ec4b6`,`#8a5fd0`,`#ff8c42`,`#4ea8de`,`#f278a8`,`#52b788`],be=new Float32Array(24);for(let e=0;e<8;e++)R.set(ye[e%ye.length]).toArray(be,e*3);le(z,de(8,28,37.5,1.05,1.22,!0),ie,null,[8,5,3],be);let xe=t.id===`atardecer`,Se=-34.5,B=u(new c(4.2,26,16,6,!0));B.translate(0,-13,0);let V=new Float32Array(B.attributes.position.count*3);for(let e=0;e<B.attributes.position.count;e++)V.fill(Math.max(0,1+B.attributes.position.getY(e)/26)**1.6,e*3,e*3+3);B.setAttribute(`color`,new a(V,3)),B.rotateX(Math.PI*.5);let H=u(e.doblar(new i({color:`#ffe08a`,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:2,side:2}))),U=new d(B,H);U.frustumCulled=!1,U.renderOrder=7,r.add(U);let Te=_e(ve).then(e=>{if(!p)return;let t=e.get(`palmera_playa`);t&&le(t,de(16,30,58,1.05,1.55,!1),re,oe,[16,9,4]);let n=e.get(`castillo_arena`);n&&le(n,de(4,27.5,32.5,1.1,1.45,!0),ne,null,[4,2,1]);let r=e.get(`roca_mar`);r&&le(r,de(7,24.5,36.5,.9,1.5,!1),ne,F,[7,4,2]);let i=e.get(`faro`);if(i){let e=new Float32Array([Se,115,1.25,.45]);le(i,e,ae,se,[1,1,1])}});return{grupo:r,listo:Promise.all([D(`/texturas/mar/arena.webp`,w,!0),D(`/texturas/mar/espuma.webp`,T,!1),Te]).then(()=>void 0),actualizar:(e,t,n)=>{let r=((115-t+G)%K+K)%K-G,i=xe&&r>-24&&r<175&&f!==`baja`;if(U.visible=i,i){let e=Ce(Se,t+r)+14;U.position.set(Se,e,-r),U.rotation.y=n*.85}},cambiarCalidad:e=>{f=e;for(let t=0;t<I.length;t++){let n=I[t];n.malla.castShadow=n.sombra&&e!==`baja`,n.geo.instanceCount=Math.min(n.total,ce(n.cuentas,e))}let t=e===`baja`?1:4;w.value.anisotropy=t,T.value.anisotropy=t},disponer:()=>{p=!1;for(let e of s)e.dispose()}}}var Y=12,X=6,Me=6,Z=4,Ne=20,Pe=7,Fe=3,Ie=140;function Le(e,t,n,r,i={}){let a=ge(e,i),o=a.onBeforeCompile,s=a.customProgramCacheKey;return a.customProgramCacheKey=()=>`${s.call(a)}|fauna-${t}`,a.onBeforeCompile=(e,t)=>{o.call(a,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${n}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${r}`)},a}function Re(t){let{camino:n,mar:r,calidad:i}=t,o=t.calmado??!1,s=new ee,c=[],f=e=>(c.push(e),e),p=new u,m=new e,h=new e,g=new re,_=new M,v=f(Le(n,`cetaceo`,`attribute vec3 aOnda;`,`float cola = smoothstep(-0.7, 1.25, position.z);
       float onda = sin(position.z * 2.5 - uTiempo * aOnda.y + aOnda.x) * aOnda.z;
       transformed.y += onda * cola;
       transformed.x += onda * 0.18 * cola;`,{roughness:.42,metalness:.05})),y=f(Le(n,`ballena`,``,`float colaB = smoothstep(-2.5, 5.5, position.z);
       transformed.y += sin(position.z * 0.55 - uTiempo * 2.2) * 0.34 * colaB;`,{roughness:.46,metalness:.04})),b=f(Le(n,`tortuga`,`attribute vec3 aOnda;`,`float aletaT = max(0.0, abs(position.x) - 0.26);
       float rema = sin(uTiempo * aOnda.y + aOnda.x);
       transformed.y += aletaT * rema * 0.48;
       transformed.z += aletaT * cos(uTiempo * aOnda.y + aOnda.x) * 0.16;`,{roughness:.54})),w=f(Le(n,`manta`,`attribute vec3 aOnda;`,`float alaM = max(0.0, abs(position.x) - 0.18);
       transformed.y += alaM * sin(uTiempo * aOnda.y - abs(position.x) * 2.1 + aOnda.x) * 0.34;`,{roughness:.48})),T=f(Le(n,`pez`,`attribute vec3 aOnda;`,`float alaP = max(0.0, abs(position.x) - 0.04);
       transformed.y += alaP * sin(uTiempo * 22.0 + aOnda.x) * 0.22;`,{roughness:.28,metalness:.22})),D=f(Le(n,`pelicano`,`attribute vec3 aOnda;`,`float alaA = max(0.0, abs(position.x) - 0.16);
       float bate = sin(uTiempo * aOnda.y + aOnda.x);
       transformed.y += alaA * (bate * 0.46 + 0.06) - alaA * alaA * bate * 0.12;`,{roughness:.72})),O=f(ge(n,{roughness:.65,side:2})),k=null,A=null,j=null,N=null,ie=null,ae=null,P=null,F=he(9127),oe=(e,t,r,a,o,c,l)=>{let u=f(e.clone());if(a){let e=new Float32Array(r*3);for(let t=0;t<r;t++)e[t*3]=F()*Math.PI*2,e[t*3+1]=c*(.88+F()*.24),e[t*3+2]=l;u.setAttribute(`aOnda`,new x(e,3))}let d=new ne(u,t,r);return d.instanceMatrix.setUsage(C),d.frustumCulled=!1,d.castShadow=o&&i!==`baja`,d.receiveShadow=!1,d.castShadow&&(d.customDepthMaterial=n.sombra),d.count=0,d.visible=!1,s.add(d),d},se=!0,I=_e(ve).then(e=>{if(!se)return;let t=e.get(`delfin`);t&&(k=oe(t,v,Y,!0,!0,7.2,.26));let r=e.get(`ballena`);r&&(A=new d(r,y),A.frustumCulled=!1,A.visible=!1,A.castShadow=i===`alta`,A.castShadow&&(A.customDepthMaterial=n.sombra),s.add(A));let a=e.get(`tortuga`);a&&(j=oe(a,b,Me,!0,!1,2.8,1));let o=e.get(`mantarraya`);o&&(N=oe(o,w,Z,!0,!1,3.2,1));let c=e.get(`pez_volador`);c&&(ie=oe(c,T,Ne,!0,!1,20,1));let l=e.get(`pelicano`);l&&(ae=oe(l,D,Pe,!0,i===`alta`,5.2,1));let u=e.get(`velero`);u&&(P=oe(u,O,Fe,!1,i!==`baja`,0,0))}),ce=new Float32Array(420),le=new Float32Array(Ie),ue=new Float32Array(Ie),de=new Float32Array(Ie),fe=new Float32Array(Ie),pe=new Float32Array(Ie),me=new Float32Array(Ie),z=new Float32Array(Ie),ye=0,be=0,xe=f(new l),Se=new a(ce,3),B=new a(me,1),V=new a(z,1);Se.setUsage(C),B.setUsage(C),V.setUsage(C),xe.setAttribute(`position`,Se),xe.setAttribute(`aTam`,B),xe.setAttribute(`aOpac`,V);let H=f(new te({uniforms:{...n.uniforms},vertexShader:`
        ${L}
        attribute float aTam;
        attribute float aOpac;
        varying float vOpac;
        void main() {
          vOpac = aOpac;
          if (aOpac <= 0.01) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }
          vec4 mv = viewMatrix * vec4(doblar(position), 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aTam * 340.0 / max(1.0, -mv.z), 2.0, 92.0);
        }
      `,fragmentShader:`
        varying float vOpac;
        void main() {
          float a = smoothstep(0.5, 0.08, length(gl_PointCoord - 0.5)) * vOpac;
          if (a < 0.015) discard;
          gl_FragColor = vec4(vec3(0.95, 0.99, 1.0), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1})),U=new S(xe,H);U.frustumCulled=!1,U.renderOrder=6,U.visible=!1,s.add(U);let W=(e,t,n,r,i,a,o,s)=>{let c=ye;ye=(ye+1)%Ie,fe[c]<=0&&be++,ce[c*3]=e,ce[c*3+1]=t,ce[c*3+2]=n,le[c]=r,ue[c]=i,de[c]=a,fe[c]=o,pe[c]=o,me[c]=s,z[c]=.86,U.visible=!0},G=[],K=0,Ce=!1,we=-1,Te=!1,Ee=0,De=0,Oe=!1,ke=Array.from({length:5},(e,t)=>({fase:t*1.15,enSalto:!1,tSalto:0,voltereta:t%2==0,salpicoSalida:!1,salpicoEntrada:!1,xActual:0})),q=Array.from({length:X},(e,t)=>({fase:t*1.4,enSalto:!1,tSalto:0,voltereta:t%2==0,salpicoSalida:!1,salpicoEntrada:!1,xActual:(t%2==0?-1:1)*(5.6+Math.floor(t/2)*1.3)})),J=Array.from({length:Ne},(e,t)=>({dx:-5+t%5*2.6+(F()-.5)*1.2,dz:-4-Math.floor(t/5)*4.2+(F()-.5)*1.8,fase:F()*3.8,vel:10.5+F()*4.2,alto:.45+F()*.95})),Ae=!1,je=0,Re=!1,Q=!1;return{grupo:s,listo:I,poner:e=>{G.length=0;for(let t=0;t<e.length;t++)G.push({tipo:e[t].tipo,s:e[t].s,lado:e[t].lado,avisado:!1,t:0});Ae=!1,Re=!1,Q=!1},angosto:e=>{Ce=e},acompanar:e=>{K=Math.max(0,Math.min(X,Math.floor(e)))},saltoJuntos:()=>{we=0;for(let e=0;e<X;e++)q[e].salpicoSalida=!1,q[e].salpicoEntrada=!1},celebrarBahia:e=>{if(Te=e,Ee=0,e)for(let e=0;e<X;e++)q[e].salpicoSalida=!1,q[e].salpicoEntrada=!1},actualizar:(e,t,n,a,s)=>{let c=Oe?t-De:0;Oe=!0,De=t;let l=0,u=0,d=0,f=0,v=0,y=0,b=!1;we>=0&&(we+=e,we>2.6&&(we=-1));let x=Math.min(i===`baja`?3:X,K);for(let i=0;i<x&&l<X;i++){let s=q[i],c=i%2==0?-1:1,u=Math.floor(i/2),d,f,v,y=0,b=0;if(Te){let t=x>1?i/(x-1)-.5:0,c=a+2.4+t*11.5;s.xActual+=(c-s.xActual)*(1-Math.exp(-3.2*e)),d=-5.5-Math.abs(t)*5.2-i%2*2.2;let l=((n*.55+i*.21)%1+1)%1;if(l<.62){let e=l/.62;!s.salpicoSalida&&e>.05&&(s.salpicoSalida=!0,r.salpicar(s.xActual,d,.8)),!s.salpicoEntrada&&e>.9&&(s.salpicoEntrada=!0,r.salpicar(s.xActual,d,.9)),f=-.25+Math.sin(e*Math.PI)*2.55,v=(.5-e)*1.15,!o&&s.voltereta&&(v-=Math.PI*2*R(.16,.84,e))}else s.salpicoSalida=!1,s.salpicoEntrada=!1,f=-.18+Math.sin(n*3+s.fase)*.25,v=Math.cos(n*3+s.fase)*.2;b=-.5+t*.55}else{let t=a+c*(Ce?2.6+u*.6:5.2+u*1.45);if(t=E.clamp(t,-14,10.5),s.xActual+=(t-s.xActual)*(1-Math.exp(-3.5*e)),d=(Ce?7.6:2.4)+u*3.1+Math.sin(n*1.4+s.fase)*.9,f=Math.sin(n*2.6+s.fase)*.34-.14,v=Math.cos(n*2.6+s.fase)*.22,we>=0){let e=we-i*.08,t=1.45;if(e>0&&e<t){let n=e/t;!s.salpicoSalida&&n>.04&&(s.salpicoSalida=!0,r.salpicar(s.xActual,d,.85)),!s.salpicoEntrada&&n>.92&&(s.salpicoEntrada=!0,r.salpicar(s.xActual,d,.95)),f=-.25+Math.sin(n*Math.PI)*2.6,v=(.5-n)*1.15,o||(s.voltereta?v-=Math.PI*2*R(.15,.85,n):y=c*Math.PI*2*R(.12,.88,n))}}else s.salpicoSalida=!1,s.salpicoEntrada=!1}let S=r.altura(s.xActual,t+d,n);m.set(s.xActual,S+f,-d),g.setFromEuler(_.set(v,b,y,`YXZ`)),h.setScalar(1),p.compose(m,g,h),k?.setMatrixAt(l++,p)}if(Te&&A){b=!0;let i=a+8.6,s=r.altura(i,t+-15.5,n),c=Math.sin(n*2.3)*(o?.1:.24);Ee+=e;let l=R(3.2,5.4,Ee);A.visible=l>0,A.position.set(i,s-1.55-9*(1-l)+Math.sin(n*1.3)*.28,15.5),A.rotation.set(-1.32,-.58,c,`YXZ`)}for(let c=0;c<G.length;c++){let x=G[c],S=x.s-t;if(!(S<168&&S>-36))continue;let C=x.tipo===`ballena`?75:x.tipo===`pelicanos`||x.tipo===`veleros`?48:28;if(!x.avisado&&S<C&&(x.avisado=!0,s(x.tipo)),x.avisado&&(x.t+=e),x.tipo===`delfines`&&k){let e=i===`baja`?3:5;for(let i=0;i<e&&l<X;i++){let e=ke[i],s=i%3==0?-x.lado:x.lado,c=a+s*(5.4+i%3*1.4);Math.abs(c-a)<4.5&&(c=a+s*4.8),c=E.clamp(c,-15,11);let u=S+(i-2)*3.4,d=r.altura(c,t+u,n),f=((n*.42+e.fase*.25)%1+1)%1,v=f<.56,y,b,C=0;if(v){let t=f/.56;e.enSalto||(e.enSalto=!0,e.salpicoSalida=!1,e.salpicoEntrada=!1),!e.salpicoSalida&&t>.05&&u>-4&&u<55&&(e.salpicoSalida=!0,r.salpicar(c,u,.85)),!e.salpicoEntrada&&t>.9&&u>-4&&u<55&&(e.salpicoEntrada=!0,r.salpicar(c,u,.95)),y=-.35+Math.sin(t*Math.PI)*2.6,b=(.5-t)*1.25,o||(e.voltereta?b-=Math.PI*2*R(.15,.86,t):C=s*Math.PI*2*R(.12,.88,t))}else{e.enSalto=!1;let t=(f-.56)/.44;y=-.22+Math.sin(t*Math.PI*2)*.32,b=Math.cos(t*Math.PI*2)*.24}m.set(c,d+y,-u),g.setFromEuler(_.set(b,0,C,`YXZ`)),h.setScalar(1.04),p.compose(m,g,h),k.setMatrixAt(l++,p)}}else if(x.tipo===`ballena`&&A&&!b){b=!0;let a=x.lado>0?28:-16,o=S,s=r.altura(a,t+o,n),c=x.avisado&&x.t>0?x.t%9.2:n%9.2;if(c<1.5){if(Ae=!1,A.visible=!0,A.position.set(a,s-1.05+Math.sin(c*2.1)*.25,-o),A.rotation.set(.08,x.lado>0?.55:-.55,0,`YXZ`),je-=e,je<=0){je=.045;for(let e=0;e<3;e++)W(a+(Math.random()-.5)*.6,s+1.5,-o-2.6+(Math.random()-.5)*.6,(Math.random()-.5)*1.8,8.5+Math.random()*3.5,(Math.random()-.5)*1.8,.85+Math.random()*.35,.85+Math.random()*.65)}}else if(c<5){let e=(c-1.5)/3.5,t=Math.sin(e*Math.PI);A.visible=!0,A.position.set(a,s-2.6+t*11.4,-o+(e-.5)*4.5);let n=E.lerp(.88,-.78,R(.05,.95,e)),l=x.lado*R(.18,.78,e)*1.45;if(A.rotation.set(n,x.lado>0?.65:-.65,l,`YXZ`),!Ae&&e>.9){Ae=!0,r.salpicar(a,o,2.4);let e=i===`baja`?28:54;for(let t=0;t<e;t++){let n=t/e*Math.PI*2+Math.random()*.25,r=3.2+Math.random()*3.8;W(a+Math.cos(n)*r,s+.5,-o+Math.sin(n)*r,Math.cos(n)*(3.5+Math.random()*3.5),7.2+Math.random()*6.5,Math.sin(n)*(3.5+Math.random()*3.5),1.05+Math.random()*.55,1.3+Math.random()*1.1)}}}else if(c<7.8){let e=(c-5)/2.8,t=Math.sin(e*Math.PI);A.visible=!0,A.position.set(a,s-5.8+t*4.5,-o-1.5),A.rotation.set(-1.28,x.lado>0?.55:-.55,0,`YXZ`)}else A.visible=!1}else if(x.tipo===`tortugas`&&j){let e=i===`baja`?3:Me;for(let i=0;i<e&&u<Me;i++){let e=x.lado*(3.8+i%3*3.1)-(x.lado>0?4.8:0)+Math.sin(n*.5+i*2.1)*1.1,a=S+(i-2)*3.8,o=r.altura(e,t+a,n);m.set(e,o-.52+Math.sin(n*1.2+i)*.08,-a),g.setFromEuler(_.set(.06,Math.cos(n*.5+i*2.1)*.35,0,`YXZ`)),h.setScalar(1.05+i%2*.15),p.compose(m,g,h),j.setMatrixAt(u++,p)}}else if(x.tipo===`mantas`&&N){let e=i===`baja`?2:Z;for(let i=0;i<e&&d<Z;i++){let e=(i===0?x.lado*5.2:-8+i*4.2)+Math.sin(n*.65+i*1.9)*1.4,a=S+(i-1)*5.2,o=r.altura(e,t+a,n),s=-.62+Math.sin(n*1.1+i)*.12,c=.05,l=Math.cos(n*.65+i*1.9)*.14;if(i===0){let t=((n*.34+.2)%1+1)%1;if(t<.48){let n=t/.48;!Re&&n>.06&&a>-4&&a<65&&(Re=!0,r.salpicar(e,a,1.1)),!Q&&n>.88&&a>-4&&a<65&&(Q=!0,r.salpicar(e,a,1.25)),s=-.35+Math.sin(n*Math.PI)*2.35,c=(.45-n)*.85,l=Math.sin(n*Math.PI)*x.lado*.38}else Re=!1,Q=!1}m.set(e,o+s,-a),g.setFromEuler(_.set(c,-l*.4,l,`YXZ`)),h.setScalar(1+(i===0?.15:0)),p.compose(m,g,h),N.setMatrixAt(d++,p)}}else if(x.tipo===`peces`&&ie){let e=i===`baja`?12:Ne;for(let i=0;i<e&&f<Ne;i++){let e=J[i],a=((n*.55+e.fase)%1+1)%1,o=(a-.5)*19*-x.lado,s=e.dx+o,c=S+e.dz+Math.sin(a*Math.PI)*2.5,l=r.altura(s,t+c,n),u=Math.sin(a*Math.PI);m.set(s,l-.15+u*e.alto,-c);let d=x.lado>0?Math.PI*.44:-Math.PI*.44;g.setFromEuler(_.set((.45-a)*.45,d,0,`YXZ`)),h.setScalar(1.15),p.compose(m,g,h),ie.setMatrixAt(f++,p)}}else if(x.tipo===`pelicanos`&&ae){let e=i===`baja`?3:Pe,t=x.lado*7.5+Math.sin(n*.35)*3.5;for(let r=0;r<e&&v<Pe;r++){let e=Math.ceil(r/2),i=r%2==0?1:-1,a=t+(r===0?0:i*e*2.8),o=S-e*2.4,s=7.4+e*.35+Math.sin(n*1.1+r*.7)*.45;m.set(a,s,-o),g.setFromEuler(_.set(.04,Math.PI+Math.cos(n*.35)*.18,Math.sin(n*.8+r)*.08,`YXZ`)),h.setScalar(1.12),p.compose(m,g,h),ae.setMatrixAt(v++,p)}}else if(x.tipo===`veleros`&&P){let e=i===`baja`?2:Fe;for(let i=0;i<e&&y<Fe;i++){let e=x.lado>0?22+i*9.5:-15.5-i*3.4,a=S+(i-1)*14,o=r.altura(e,t+a,n),s=Math.sin(n*1.35+i*2.1)*.085,c=Math.cos(n*1.05+i*1.7)*.11;m.set(e,o-.18,-a),g.setFromEuler(_.set(s,x.lado>0?-.35+i*.22:.42-i*.15,c,`YXZ`)),h.setScalar(1.25+i%2*.2),p.compose(m,g,h),P.setMatrixAt(y++,p)}}}A&&!b&&(A.visible=!1);let S=(e,t)=>{e&&(e.count=t,e.visible=t>0,t>0&&(e.instanceMatrix.needsUpdate=!0))};if(S(k,l),S(j,u),S(N,d),S(ie,f),S(ae,v),S(P,y),be>0){let t=0;for(let n=0;n<Ie;n++){if(fe[n]<=0)continue;if(fe[n]-=e,fe[n]<=0){fe[n]=0,z[n]=0;continue}t++;let r=1-fe[n]/pe[n];ue[n]-=11.8*e,ce[n*3]+=le[n]*e,ce[n*3+1]+=ue[n]*e,ce[n*3+2]+=de[n]*e+c,z[n]=.85*(1-r*r)}be=t,U.visible=be>0,Se.needsUpdate=!0,B.needsUpdate=!0,V.needsUpdate=!0}},disponer:()=>{se=!1,k?.dispose(),j?.dispose(),N?.dispose(),ie?.dispose(),ae?.dispose(),P?.dispose();for(let e of c)e.dispose()}}}var Q=6,ze=9,Be=3.6,Ve=3.4,He=.36,Ue=120,We=new m(`#fff3d6`),Ge=new m(`#8d9aa3`),Ke=[`#ff6b81`,`#ffd23f`,`#2ec4b6`,`#ffffff`,`#ff9f1c`,`#7ec8ff`];function qe(){let t=[],n=2.16,r=1.5999999999999996,i=[];for(let t=0;t<=5;t++)i.push(new e(-2.16,t/5*r,0));for(let t=1;t<18;t++){let a=Math.PI-t/18*Math.PI;i.push(new e(Math.cos(a)*n,r+Math.sin(a)*(n-He*.15),0))}for(let t=5;t>=0;t--)i.push(new e(n,t/5*r,0));let o=[],c=[],u=[],d=[],f=[],p=new e,h=new e,g=new e(0,0,1),_=new e,v=new m(`#ffffff`),y=0;for(let e=0;e<i.length;e++){e>0&&(y+=i[e].distanceTo(i[e-1])),e===0?p.subVectors(i[1],i[0]).normalize():e===i.length-1?p.subVectors(i[e],i[e-1]).normalize():p.subVectors(i[e+1],i[e-1]).normalize(),h.set(-p.y,p.x,0).normalize();let t=He*(1+.055*Math.sin(y*Math.PI*1.45));for(let n=0;n<14;n++){let r=n/14*Math.PI*2,a=Math.cos(r),s=Math.sin(r);_.copy(i[e]).addScaledVector(h,a*t).addScaledVector(g,s*t),o.push(_.x,_.y,_.z),c.push(h.x*a,h.y*a,s),u.push(v.r,v.g,v.b),d.push(y)}if(e<i.length-1)for(let t=0;t<14;t++){let n=(t+1)%14,r=e*14+t,i=e*14+n,a=(e+1)*14+n,o=(e+1)*14+t;f.push(r,i,a,r,a,o)}}let b=new l;b.setAttribute(`position`,new T(o,3)),b.setAttribute(`normal`,new T(c,3)),b.setAttribute(`color`,new T(u,3)),b.setAttribute(`aFranja`,new T(d,1)),b.setIndex(f);let x=b.toNonIndexed();b.dispose(),t.push(x);for(let e of[-1,1]){let r=new s(.46,.54,1.5,12);r.rotateX(Math.PI*.5),r.translate(e*n,.14,0);let i=r.toNonIndexed();r.dispose();let o=i.attributes.position.count,c=new Float32Array(o*3).fill(1),l=new Float32Array(o).fill(.2);i.setAttribute(`color`,new a(c,3)),i.setAttribute(`aFranja`,new a(l,1)),i.deleteAttribute(`uv`),t.push(i)}let S=z(t,!1);for(let e of t)e.dispose();return S}function Je(t){let{camino:n,mar:r,calmado:i}=t,o=new ee,s=[],c=e=>(s.push(e),e),p=c(ge(n,{roughness:.36,metalness:.04})),h=p.onBeforeCompile,g=p.customProgramCacheKey;p.customProgramCacheKey=()=>`${g.call(p)}|arco-inflable`,p.onBeforeCompile=(e,t)=>{h.call(p,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aTono;
attribute float aFranja;
varying vec3 vTono;
varying float vFranja;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTono = aTono;
vFranja = aFranja;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTono;
varying float vFranja;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float banda = step(0.46, fract(vFranja * 0.72));
        diffuseColor.rgb *= mix(vTono, vec3(1.0, 0.95, 0.84), banda);`)};let _=c(qe()),v=new x(new Float32Array(27).fill(1),3);_.setAttribute(`aTono`,v);let y=new ne(_,p,ze);y.instanceMatrix.setUsage(C),y.frustumCulled=!1,y.castShadow=t.calidad!==`baja`,y.castShadow&&(y.customDepthMaterial=n.sombra),o.add(y);let b=c(ge(n,{roughness:.45})),w=null,T=!0,D=_e(ve).then(e=>{if(!T)return;let t=e.get(`flotador`);t&&(w=new ne(t,b,Q),w.instanceMatrix.setUsage(C),w.frustumCulled=!1,o.add(w))}),O=c(new f(Be*.96,Ve*.92,1,1));O.translate(0,-1.564,0);let k=[0,1,2].map(e=>{let t={value:0},r=c(new te({uniforms:{...n.uniforms,uBaja:t,uTono:{value:new m(se[e])}},vertexShader:`
          ${L}
          uniform float uBaja;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            vec3 p = position;
            p.y *= uBaja;
            p.z += sin(uv.x * 9.0 + uTiempo * 3.0) * 0.08 * uBaja;
            vec4 w = modelMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * viewMatrix * vec4(doblar(w.xyz), 1.0);
          }
        `,fragmentShader:`
          uniform vec3 uTono;
          varying vec2 vUv;
          void main() {
            // Malla tejida en rombos con hilos de colores vivos y cuerda superior crema.
            vec2 q = vUv * vec2(10.0, 9.0);
            float d1 = abs(fract(q.x + q.y) - 0.5);
            float d2 = abs(fract(q.x - q.y) - 0.5);
            float hilo = max(smoothstep(0.14, 0.04, d1), smoothstep(0.14, 0.04, d2));
            float borde = max(smoothstep(0.92, 0.98, vUv.y), smoothstep(0.08, 0.02, vUv.y));
            float a = clamp(max(hilo * 0.92, borde), 0.0, 0.95);
            if (a < 0.08) discard;
            float banda = floor(vUv.y * 4.0);
            vec3 c1 = mix(uTono, vec3(1.0, 0.85, 0.25), step(0.5, mod(banda, 2.0)));
            vec3 col = mix(c1, vec3(1.0, 0.96, 0.88), borde);
            gl_FragColor = vec4(col, a);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,transparent:!0,depthWrite:!1,side:2})),i=new d(O,r);return i.frustumCulled=!1,i.visible=!1,i.renderOrder=6,o.add(i),{malla:i,uBaja:t}}),A=ye(t.aniso),j=c(new f(1,1)),N=A.materiales.map((e,t)=>{let n=new ee,r=new d(j,e);r.renderOrder=t===1?13:12;let i=new d(j,A.equis);return i.renderOrder=14,i.visible=!1,n.add(r,i),n.visible=!1,o.add(n),{raiz:n,hoja:r,equis:i,escala:1,sopla:0}}),ie=new Float32Array(360),ae=new Float32Array(360),P=new Float32Array(Ue),F=new Float32Array(Ue),oe=new Float32Array(Ue),I=new Float32Array(Ue),ce=new Float32Array(Ue),le=new Float32Array(Ue),ue=new Float32Array(Ue),de=0,fe=0,pe=c(new l),me=new a(ie,3),he=new a(ae,3),R=new a(le,1),z=new a(ue,1);me.setUsage(C),he.setUsage(C),R.setUsage(C),z.setUsage(C),pe.setAttribute(`position`,me),pe.setAttribute(`aColor`,he),pe.setAttribute(`aTam`,R),pe.setAttribute(`aOpac`,z);let be=c(new te({uniforms:{...n.uniforms},vertexShader:`
        ${L}
        attribute vec3 aColor;
        attribute float aTam;
        attribute float aOpac;
        varying vec3 vColor;
        varying float vOpac;
        void main() {
          vColor = aColor;
          vOpac = aOpac;
          if (aOpac <= 0.01) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }
          vec4 mv = viewMatrix * vec4(doblar(position), 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aTam * 290.0 / max(1.0, -mv.z), 2.0, 48.0);
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpac;
        void main() {
          float a = smoothstep(0.5, 0.14, length(gl_PointCoord - 0.5)) * vOpac;
          if (a < 0.02) discard;
          gl_FragColor = vec4(vColor, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1})),xe=new S(pe,be);xe.frustumCulled=!1,xe.renderOrder=15,xe.visible=!1,o.add(xe);let Se=new m,B=(e,n,i,a)=>{r.salpicar(e,i,1.45);let o=t.calidad===`baja`?28:54;for(let t=0;t<o;t++){let r=de;de=(de+1)%Ue,I[r]<=0&&fe++;let o=Math.random()*Math.PI*2,s=1.6+Math.random()*4.2;ie[r*3]=e+(Math.random()-.5)*2.4,ie[r*3+1]=n+1.5+Math.random()*2.2,ie[r*3+2]=-i+(Math.random()-.5)*1.2,P[r]=Math.cos(o)*s,F[r]=3.2+Math.random()*5.2,oe[r]=Math.sin(o)*s;let c=.85+Math.random()*.75;I[r]=c,ce[r]=c,le[r]=.34+Math.random()*.28,ue[r]=.96;let l=t%3==0?`#e6fbff`:t%3==1?a:Ke[t%Ke.length];Se.set(l),ae[r*3]=Se.r,ae[r*3+1]=Se.g,ae[r*3+2]=Se.b}xe.visible=!0,me.needsUpdate=!0,he.needsUpdate=!0,R.needsUpdate=!0,z.needsUpdate=!0},V=Array.from({length:ze},()=>({x:0,y:0,ad:0,esc:1,abre:0,estado:`oculto`,t:0,red:0})),H=!1,U=.69,W=22,G=null,K=null,Ce=0,we=[],Te=0,Ee=null,De=0,Oe=!1,ke=e=>H?{x:(e-1)*5.7,adOff:e===1?-.6:.6,yOff:e===1?.45:0,e:.84}:{x:(e-1)*7.5,adOff:e===1?-.6:.4,yOff:0,e:1},q=()=>H?5.4:6.8,J=()=>{for(let e=0;e<3;e++)Se.set(se[e]),we.includes(e)&&Se.lerp(Ge,.76),Se.lerp(We,.06).toArray(v.array,e*3);v.needsUpdate=!0};J();let Ae=new u,je=new e,Y=new re,X=new M,Me=new e,Z=new u().makeScale(0,0,0),Ne=new e,Pe=new e;return{grupo:o,listo:D,poner:(e,t,n)=>{we=t,U=A.poner(e,t,n),J()},entrar:e=>{H=e,K=null,Ce=0,G=null;for(let e=0;e<3;e++){let t=V[e],n=ke(e);t.estado=`entra`,t.t=-e*.14,t.esc=n.e,t.abre=0,t.x=n.x*1.25,t.ad=W+n.adOff+52,t.red=+!!we.includes(e),N[e].sopla=0,N[e].escala=.72}},marcar:e=>{G=e},abrir:(e,t)=>{V[e].abre=t},acierto:e=>{let t=V[e];N[e].sopla=1,B(t.x,t.y,t.ad,se[e]);let n=3+Te%Q;Te++;let r=V[n];r.estado=`desfila`,r.t=0,r.x=t.x,r.y=t.y,r.ad=Math.max(12,t.ad),r.esc=t.esc;for(let t=0;t<3;t++)t!==e&&V[t].estado!==`oculto`&&(V[t].estado=`sale`,V[t].t=0);G=null},error:e=>{V[e].estado=`no`,V[e].t=0,K=null,Ce=0,V[e].abre=0,G=null},salir:()=>{for(let e=0;e<3;e++)V[e].estado!==`oculto`&&(V[e].estado=`oculto`),k[e].malla.visible=!1;K=null,Ce=0},acompanar:(e,t,n)=>{W=e,K=t,Ce=n},centro:(e,t)=>t.set(V[e].x,V[e].y+Ve*.5*V[e].esc,V[e].ad),tope:()=>{let e=q()*U,t=Math.max(V[0].y,V[1].y,V[2].y,.4),n=H?.84:1,r=H?.45:0;return t+3.65*n+e*.95+r+.25},enPantalla:(e,t,r,i)=>{let a=q(),o=a*U;for(let s=0;s<3;s++){let c=V[s];if(c.estado===`oculto`||c.estado===`sale`){i(s,0,0,0,0);continue}let l=Math.max(Be*.55*c.esc,a*.5),u=c.y+3.65*c.esc+o*.95+ke(s).yOff;if(n.aMundo(c.x-l,u,c.ad,Ne).project(e),n.aMundo(c.x+l,c.y,c.ad,Pe).project(e),Ne.z>1||Pe.z>1){i(s,0,0,0,0);continue}let d=(Ne.x+1)*.5*t,f=(Pe.x+1)*.5*t,p=(1-Ne.y)*.5*r,m=(1-Pe.y)*.5*r;i(s,Math.min(d,f),Math.min(p,m),Math.abs(f-d),Math.abs(m-p))}},reunir:e=>{Ee=e},ocultar:()=>{for(let e of V)e.estado=`oculto`;for(let e of k)e.malla.visible=!1;Te=0,Ee=null},actualizar:(e,t,a)=>{let o=n.s,s=Oe?o-De:0;Oe=!0,De=o;let c=0,l=0;for(let s=0;s<ze;s++){let u=V[s];if(u.estado===`oculto`){y.setMatrixAt(s,Z),s<3?(N[s].raiz.visible=!1,k[s].malla.visible=!1):w?.setMatrixAt(s-3,Z);continue}u.t+=e;let d=s*1.8,f=i?.4:1,p=Math.sin(a*1.45+d)*.065*f,m=Math.cos(a*1.1+d)*.045*f;if(s<3){let i=ke(s),l=W+i.adOff-(K===s?Ce:0);if(u.estado===`entra`){let e=Math.min(1,Math.max(0,u.t/1.25)),t=1-(1-e)**3;u.x=i.x*(1.25-.25*t),u.ad=l+(1-t)*52,e>=1&&(u.estado=`quieto`)}else if(u.estado===`sale`)u.ad+=14*e,u.x+=Math.sign(i.x||1)*5*e,u.t>2&&(u.estado=`oculto`);else{let t=1-Math.exp(-6.5*e);u.x+=(i.x-u.x)*t,u.ad=l,u.estado===`no`&&(m+=Math.sin(u.t*12.5)*.16*Math.max(0,1-u.t/1.15)*f,u.t>1.25&&(u.estado=`quieto`))}u.esc+=(i.e-u.esc)*(1-Math.exp(-7*e));let h=o+u.ad,g=r.altura(u.x,h,a),_=r.pendiente(u.x,h,a),v=u.estado===`sale`?Math.min(4.2,u.t*2.6):0;u.y=g+Math.sin(a*2.1+d)*.14*f-v;let b=G===s?1.06:1,x=E.lerp(u.esc,u.esc*1.18,u.abre)*b,S=u.esc*b,C=Math.atan(_)*.55+m;je.set(u.x,u.y-.12,-u.ad),Ye(Y,X.set(p,0,C,`YXZ`)),Me.set(x,S,u.esc),Ae.compose(je,Y,Me),y.setMatrixAt(s,Ae),c=Math.max(c,s+1);let w=we.includes(s),T=w||u.estado===`no`?1:0;u.red+=(T-u.red)*(1-Math.exp(-6.5*e));let D=k[s];D.uBaja.value=u.red,D.malla.visible=u.red>.03&&u.ad>1.5,D.malla.visible&&(D.malla.position.set(u.x,u.y+3.28*S,-u.ad),D.malla.rotation.set(p,0,C,`YXZ`),D.malla.scale.set(x,S,1));let O=N[s];O.sopla>0&&(O.sopla+=e/.36,O.sopla>=2&&(O.sopla=0));let j=O.sopla>0?O.sopla-1:0,ee=(w?.9:G===s?1.1:1)*(u.estado===`sale`?.78:1);O.escala+=(ee-O.escala)*(1-Math.exp(-10*e));let te=q(),ne=te*U;if(O.raiz.visible=u.ad>1.8&&j<1&&u.estado!==`oculto`,O.raiz.visible){let e=u.y+3.65*S+ne*.45+i.yOff;n.aMundo(u.x,e,u.ad-.35,Ne),O.raiz.position.copy(Ne),O.raiz.quaternion.copy(t.quaternion),O.raiz.rotateZ(w?m*1.4-.06:m*.8),O.raiz.scale.setScalar(O.escala*(1+j*.85)),O.hoja.scale.set(te,ne,1),O.equis.scale.setScalar(te*.25),O.equis.position.set(te*.45,ne*.42,.03);let r=u.estado===`sale`?Math.max(0,1-u.t*1.5):1-j;A.materiales[s].opacity=r,O.equis.visible=w&&r>.5}}else{let t=s-3,n=t%2?1:-1,i=Math.floor(t/2),c=Ee===null?n*(13+i*4.5):(t-(Math.min(Te,Q)-1)*.5)*4.6,f=Ee===null?58+i*14:Ee+Math.abs(c)*.25,h=1-Math.exp(-(Ee===null?1.1:1.7)*e);u.x+=(c-u.x)*h,u.ad+=(f-u.ad)*h,u.y=r.altura(u.x,o+u.ad,a)+Math.sin(a*2+d)*.14,u.esc+=(.85-u.esc)*h,y.setMatrixAt(s,Z),w&&(je.set(u.x,u.y-.1,-u.ad),Ye(Y,X.set(p,a*.5+d,m,`YXZ`)),Me.setScalar(u.esc*1.15),Ae.compose(je,Y,Me),w.setMatrixAt(t,Ae),l=Math.max(l,t+1))}}if(y.count=c,y.visible=c>0,c>0&&(y.instanceMatrix.needsUpdate=!0),w&&(w.count=l,w.visible=l>0,l>0&&(w.instanceMatrix.needsUpdate=!0)),fe>0){let t=0;for(let n=0;n<Ue;n++){if(I[n]<=0)continue;if(I[n]-=e,I[n]<=0){I[n]=0,ue[n]=0;continue}t++;let r=1-I[n]/ce[n];F[n]-=9.8*e,ie[n*3]+=P[n]*e,ie[n*3+1]+=F[n]*e,ie[n*3+2]+=oe[n]*e+s,ue[n]=.96*(1-r*r)}fe=t,xe.visible=fe>0,me.needsUpdate=!0,z.needsUpdate=!0}},disponer:()=>{T=!1,y.dispose(),w?.dispose(),A.disponer();for(let e of s)e.dispose()}}}function Ye(e,t){e.setFromEuler(t)}var Xe=8,Ze=44,Qe=2.5,$e=16,et=180,tt=48;function nt(){let e=new Uint8Array(65536),t=new Float32Array(16384);for(let e=0;e<128;e++){let n=e/128*Math.PI*2;for(let r=0;r<128;r++){let i=r/128*Math.PI*2;t[e*128+r]=.44*Math.sin(3*i+2*n+.4*Math.sin(i-2*n))+.3*Math.sin(5*i-3*n+1.2)+.16*Math.sin(8*i+5*n+2.4)+.1*Math.cos(11*i-7*n)}}for(let n=0;n<128;n++){let r=(n-1+128)%128,i=(n+1)%128;for(let a=0;a<128;a++){let o=(a-1+128)%128,s=(a+1)%128,c=(t[n*128+s]-t[n*128+o])*.48,l=(t[i*128+a]-t[r*128+a])*.48,u=Math.hypot(c,l,1),d=(n*128+a)*4;e[d]=Math.round((-c/u*.5+.5)*255),e[d+1]=Math.round((-l/u*.5+.5)*255),e[d+2]=Math.round((1/u*.5+.5)*255),e[d+3]=255}}let n=new g(e,128,128,A);return n.wrapS=n.wrapT=O,n.minFilter=p,n.magFilter=ie,n.generateMipmaps=!0,n.needsUpdate=!0,n}function rt(){let e=new Uint8Array(65536),t=he(211),n=[];for(let e=0;e<42;e++)n.push([t()*128,t()*128]);for(let t=0;t<128;t++)for(let r=0;r<128;r++){let i=1e9,a=1e9,o=r+Math.sin(t/128*Math.PI*4)*3.5,s=t+Math.cos(r/128*Math.PI*4)*3.5;for(let e=0;e<n.length;e++){let t=Math.abs(o-n[e][0])%128,r=Math.abs(s-n[e][1])%128;t>64&&(t=128-t),r>64&&(r=128-r);let c=Math.hypot(t,r);c<i?(a=i,i=c):c<a&&(a=c)}let c=Math.exp(-(((a-i)/3.4)**1.6)),l=Math.exp(-((Math.abs(i-7.5)/1.4)**2))*.45,u=Math.round(Math.min(1,c+l)*255),d=(t*128+r)*4;e[d]=u,e[d+1]=u,e[d+2]=u,e[d+3]=255}let r=new g(e,128,128,A);return r.wrapS=r.wrapT=O,r.minFilter=p,r.magFilter=ie,r.generateMipmaps=!0,r.needsUpdate=!0,r}function it(){let e=new Uint8Array(65536);for(let t=0;t<128;t++){let n=t/128*Math.PI*2;for(let r=0;r<128;r++){let i=r/128*Math.PI*2,a=Math.sin(n*9+Math.sin(i*2)*1.4)*.5+.5,o=Math.sin(i*17+n*13)*Math.cos(i*23-n*19)*.5+.5,s=.86+a*.08+o*.06,c=(t*128+r)*4;e[c]=Math.min(255,Math.round(244*s)),e[c+1]=Math.min(255,Math.round(218*s)),e[c+2]=Math.min(255,Math.round(168*s)),e[c+3]=255}}let t=new g(e,128,128,A);return t.colorSpace=b,t.wrapS=t.wrapT=O,t.minFilter=p,t.magFilter=ie,t.generateMipmaps=!0,t.needsUpdate=!0,t}function at(e){let t=e===`alta`?1:e===`media`?.78:.56,n=(e,n,r)=>{let i=Math.max(1,Math.round((n-e)/r*t)),a=[];for(let t=0;t<i;t++)a.push(e+(n-e)*t/i);return a},r=[...n(-60,-28,4),...n(-28,-10,1.8),...n(-10,.5,.72),...n(.5,9.2,.34),...n(9.2,24,1.2),...n(24,52,3.2),...n(52,90,5.5),90],i=[...n(24,10,2.2),...n(10,-24,.82),...n(-24,-68,1.35),...n(-68,-124,2.3),...n(-124,-186,3.8),-186],o=r.length,s=i.length,c=new Float32Array(o*s*3),u=0;for(let e=0;e<s;e++){let t=i[e];for(let e=0;e<o;e++)c[u++]=r[e],c[u++]=0,c[u++]=t}let d=new Uint32Array((o-1)*(s-1)*6),f=0;for(let e=0;e<s-1;e++)for(let t=0;t<o-1;t++){let n=e*o+t,r=n+1,i=n+o,a=i+1;d[f++]=n,d[f++]=r,d[f++]=i,d[f++]=r,d[f++]=a,d[f++]=i}let p=new l;return p.setAttribute(`position`,new a(c,3)),p.setIndex(new a(d,1)),p}function ot(e){let t=e===`alta`?24:e===`media`?18:12,n=e===`alta`?110:e===`media`?82:56,r=new Float32Array((t+1)*(n+1)*3),i=new Float32Array((t+1)*(n+1)*2),o=0,s=0;for(let e=0;e<=n;e++){let a=e/n,c=20-a*188;for(let e=0;e<=t;e++){let n=e/t;r[o++]=n,r[o++]=0,r[o++]=c,i[s++]=n,i[s++]=a}}let c=new Uint32Array(t*n*6),u=0;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,i=r+1,a=r+(t+1),o=a+1;c[u++]=r,c[u++]=a,c[u++]=i,c[u++]=i,c[u++]=a,c[u++]=o}let d=new l;return d.setAttribute(`position`,new a(r,3)),d.setAttribute(`uv`,new a(i,2)),d.setIndex(new a(c,1)),d}var st=`
uniform vec2 uTubos[${Xe}];
uniform int uNumTubos;
uniform float uOlasExtra;
uniform float uOlaEscala;

float tuboEn(float sAbs) {
  float m = 0.0;
  for (int i = 0; i < ${Xe}; i++) {
    if (i >= uNumTubos) break;
    float s0 = uTubos[i].x;
    float largo = max(6.0, uTubos[i].y);
    float rampa = min(14.0, largo * 0.25);
    float entra = smoothstep(s0, s0 + rampa, sAbs);
    float sale = 1.0 - smoothstep(s0 + largo - rampa, s0 + largo, sAbs);
    m = max(m, entra * sale);
  }
  return m;
}

float alturaMar(float x, float sAbs, float t) {
  // Cuatro olas de Gerstner suaves (±0,25 m en mar abierto); en baja quedan las dos principales.
  // Mar afuera la malla es más ancha: las olas cortas se apagan para que no se vean rayas.
  float corta = 1.0 - smoothstep(9.0, 19.0, x);
  float w1 = 0.115 * sin(sAbs * 0.23 + x * 0.31 - t * 2.05);
  float w2 = 0.075 * sin(sAbs * 0.41 - x * 0.49 - t * 2.85 + 1.3) * (0.3 + 0.7 * corta);
  float w3 = 0.042 * sin(sAbs * 0.76 + x * 0.82 - t * 3.65 + 2.5) * uOlasExtra * corta;
  float w4 = 0.028 * sin(sAbs * 1.12 - x * 1.24 - t * 4.5 + 0.7) * uOlasExtra * corta;
  float orilla = smoothstep(-26.5, -16.0, x);
  float abiertas = (w1 + w2 + w3 + w4) * orilla;

  // Pared viva de la ola desde x = 0,5 hasta la cresta en x = 8,0 (4,2 m) y lomo hacia mar abierto.
  float respira = 1.0 + 0.055 * sin(sAbs * 0.068 - t * 1.08) + 0.028 * cos(sAbs * 0.145 - t * 1.75);
  float uPared = clamp((x - 0.5) / 7.5, 0.0, 1.0);
  float subida = uPared * pow(max(uPared, 0.0001), 0.82) * 4.2 * respira;
  float lomo = 1.0 - smoothstep(8.2, 26.0, x) * 0.86;
  float pared = subida * lomo * uOlaEscala;

  // Mar abierto detrás de la ola mantiene un leve oleaje de fondo.
  float fondoMar = 0.35 * smoothstep(14.0, 32.0, x) * mix(0.35, 1.0, uOlaEscala);
  return abiertas * (1.0 - 0.45 * smoothstep(2.0, 8.0, x) * uOlaEscala) + pared + fondoMar;
}
`;function ct(e,t,n){let r=new ee,i=[],o=e=>(i.push(e),e),s=n,c=!0,u=0,h=0,g=e=>e===`alta`?8:e===`media`?4:1,_=o(nt()),v=o(rt()),y=o(it()),T={value:_},A={value:v},j={value:y},ne=new N,re=(e,t,n)=>new Promise(r=>{let i=ne.load(k(e),e=>{c?(n&&(e.colorSpace=b),e.wrapS=e.wrapT=O,e.generateMipmaps=!0,e.minFilter=p,e.magFilter=ie,e.anisotropy=g(s),o(e),t.value=e,r()):(e.dispose(),r())},void 0,()=>{i.dispose(),r()})}),M=Promise.all([re(`/texturas/mar/agua_normal.webp`,T,!1),re(`/texturas/mar/espuma.webp`,A,!1),re(`/texturas/mar/arena.webp`,j,!0)]).then(()=>void 0),ae=[],P=Array.from({length:Xe},()=>new D(0,0)),F={value:P},oe={value:0},se={value:n===`baja`?0:1},I={value:1},ce=1,le=e=>{let t=0;for(let n=0;n<ae.length;n++){let{s:r,largo:i}=ae[n],a=Math.max(6,i),o=Math.min(14,a*.25),s=R(r,r+o,e)*(1-R(r+a-o,r+a,e));s>t&&(t=s)}return t},de=(e,t,n)=>{let r=s===`baja`?0:1,i=1-E.smoothstep(e,9,19),a=.115*Math.sin(t*.23+e*.31-n*2.05),o=.075*Math.sin(t*.41-e*.49-n*2.85+1.3)*(.3+.7*i),c=.042*Math.sin(t*.76+e*.82-n*3.65+2.5)*r*i,l=.028*Math.sin(t*1.12-e*1.24-n*4.5+.7)*r*i,u=R(-26.5,-16,e),d=(a+o+c+l)*u,f=1+.055*Math.sin(t*.068-n*1.08)+.028*Math.cos(t*.145-n*1.75),p=Math.max(0,Math.min(1,(e-.5)/7.5))**1.82*4.2*f*(1-R(8.2,26,e)*.86)*ce,m=.35*R(14,32,e)*(.35+.65*ce);return d*(1-.45*R(2,8,e)*ce)+p+m},fe=(e,t,n)=>{let r=.12;return(de(e+r,t,n)-de(e-r,t,n))/(2*r)},pe={...e.uniforms,uTubos:F,uNumTubos:oe,uOlasExtra:se,uOlaEscala:I,uTexNormal:T,uTexEspuma:A,uTexArena:j,uAguaClara:{value:new m(t.agua.clara)},uAguaMedia:{value:new m(t.agua.media)},uAguaProfunda:{value:new m(t.agua.profunda)},uCresta:{value:new m(t.agua.cresta)},uEspumaCol:{value:new m(t.agua.espuma)},uArenaCol:{value:new m(t.arena.seca)},uCielo:{value:new m(t.colores.cielo)},uNiebla:{value:new m(t.colores.niebla)},uSolC:{value:new m(t.colores.sol)},uSolD:{value:ue.clone()},uClaridad:{value:t.agua.claridad},uCorales:{value:+!!t.corales}},me=o(new te({uniforms:pe,vertexShader:`
        ${L}
        ${st}
        varying vec3 vMar;
        varying vec3 vNormal;
        varying vec3 vMundo;
        varying float vAd;
        varying float vTubo;
        void main() {
          float x0 = position.x;
          float z0 = position.z;
          float sAbs = uS - z0;
          float t = uTiempo;
          float y = alturaMar(x0, sAbs, t);

          // Empuje horizontal suave tipo Gerstner y leve cierre en el labio superior.
          float gX = -0.18 * cos(sAbs * 0.23 + x0 * 0.31 - t * 2.05) * smoothstep(-22.0, -8.0, x0) * (1.0 - smoothstep(2.0, 9.0, x0));
          float tb = tuboEn(sAbs);
          float labio = smoothstep(5.8, 8.1, x0) * (1.0 - smoothstep(8.1, 11.2, x0));
          float x = x0 + gX - labio * (0.45 + 0.55 * tb) * uOlaEscala;

          float eps = 0.24;
          float hx = alturaMar(x0 + eps, sAbs, t);
          float hs = alturaMar(x0, sAbs + eps, t);
          vec3 n = normalize(vec3(-(hx - y) / eps, 1.0, (hs - y) / eps));

          vec3 d = doblar(vec3(x, y, z0));
          vMar = vec3(x0, y, sAbs);
          vNormal = n;
          vMundo = d;
          vAd = -z0;
          vTubo = tb;
          gl_Position = projectionMatrix * viewMatrix * vec4(d, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uTexNormal;
        uniform sampler2D uTexEspuma;
        uniform sampler2D uTexArena;
        uniform vec3 uAguaClara, uAguaMedia, uAguaProfunda, uCresta, uEspumaCol, uArenaCol, uCielo, uNiebla, uSolC, uSolD;
        uniform float uTiempo, uClaridad, uCorales, uOlaEscala;
        varying vec3 vMar;
        varying vec3 vNormal;
        varying vec3 vMundo;
        varying float vAd;
        varying float vTubo;

        float hash2(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float ruido2(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
            mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        vec3 normalMapa(vec2 uv) {
          vec3 n = texture2D(uTexNormal, uv).xyz * 2.0 - 1.0;
          return vec3(n.x, n.z, n.y);
        }

        void main() {
          float x = vMar.x;
          float y = vMar.y;
          float s = vMar.z;
          float fin = 1.0 - smoothstep(148.0, 184.0, vAd);
          if (fin < 0.01) discard;

          // Tres escalas de olitas: una sube por la cara de la ola y dos viajan cruzadas.
          float enPared = smoothstep(0.3, 4.5, x) * (1.0 - smoothstep(8.2, 14.0, x));
          vec2 uvA = vec2(x * 0.075 - uTiempo * 0.095 * (0.4 + 0.9 * enPared), s * 0.068 - uTiempo * 0.045);
          vec2 uvB = vec2(x * 0.19 + uTiempo * 0.045, s * 0.165 - uTiempo * 0.11);
          vec2 uvC = vec2(x * 0.42 - uTiempo * 0.08, s * 0.36 + uTiempo * 0.06);

          vec3 nA = normalMapa(uvA);
          vec3 nB = normalMapa(uvB);
          vec3 nC = normalMapa(uvC);
          float detalleLejos = 1.0 - smoothstep(32.0, 118.0, vAd);
          // A lo lejos las olitas se funden: si no, se ven como rayas.
          float afuera = smoothstep(8.5, 18.0, x);
          float medioLejos = (1.0 - 0.8 * smoothstep(26.0, 120.0, vAd)) * (1.0 - 0.8 * afuera);
          detalleLejos *= 1.0 - afuera;
          vec3 N = normalize(vNormal + vec3(
            ((nA.x * 0.42 + nB.x * 0.34) * medioLejos + nC.x * 0.22 * detalleLejos),
            0.0,
            ((nA.z * 0.42 + nB.z * 0.34) * medioLejos + nC.z * 0.22 * detalleLejos)
          ));

          vec3 V = normalize(cameraPosition - vMundo);
          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float fresnel = 0.04 + 0.96 * pow(max(1.0 - ndv, 0.0001), 3.8);

          // Profundidad simulada: bajito hacia la playa, turquesa en la base de la ola y azul hondo afuera.
          float bajio = 1.0 - smoothstep(-25.0, -3.5, x);
          vec3 colAgua = mix(uAguaClara, uAguaMedia, smoothstep(-10.0, 2.5, x));
          colAgua = mix(colAgua, uAguaProfunda, smoothstep(1.5, 16.0, x) * (1.0 - smoothstep(4.5, 8.2, x) * 0.48));
          // La cara de la ola cobra un turquesa limpio que sube hacia la cresta.
          colAgua = mix(colAgua, mix(uAguaClara, uAguaMedia, 0.36), enPared * 0.52);

          // Fondo de arena que se adivina cerca de la playa y en el arrecife, con red de luz (cáusticas).
          float verFondo = clamp((bajio * 0.85 + uCorales * 0.45 * (1.0 - smoothstep(3.5, 11.0, x))) * uClaridad, 0.0, 0.88);
          if (verFondo > 0.02) {
            vec2 uvFondo = vec2(x, s) * 0.095 + N.xz * 0.35;
            vec3 arena = texture2D(uTexArena, uvFondo).rgb * uArenaCol * 1.12;
            float caustA = texture2D(uTexEspuma, vec2(x, s) * 0.085 + vec2(uTiempo * 0.05, -uTiempo * 0.04)).r;
            float caustB = texture2D(uTexEspuma, vec2(x, s) * 0.13 + vec2(-uTiempo * 0.04, uTiempo * 0.06)).r;
            float caustica = pow(max(clamp(caustA * caustB * 2.6, 0.0, 1.0), 0.0001), 1.4);
            arena += uSolC * caustica * 0.36;

            float velo = 0.28;
            // Jardines de corales bajo el agua clara: cabezas redondas con lóbulos, cada una de su color.
            if (uCorales > 0.5 && vAd < 120.0) {
              float zonaCoral = smoothstep(-23.0, -16.0, x) * (1.0 - smoothstep(3.0, 7.5, x)) * (1.0 - smoothstep(55.0, 120.0, vAd));
              float jardin = smoothstep(0.42, 0.56, ruido2(vec2(x * 0.085, s * 0.07) + 2.7)) * zonaCoral;
              if (jardin > 0.01) {
                vec2 pc = vec2(x, s) * 0.86 + N.xz * 0.3;
                vec2 ic = floor(pc);
                vec2 fc = fract(pc);
                float dCoral = 9.0;
                float azar = 0.0;
                vec2 haciaCoral = vec2(0.0, 1.0);
                for (int j = -1; j <= 1; j++) {
                  for (int i = -1; i <= 1; i++) {
                    vec2 g = vec2(float(i), float(j));
                    float h = hash2(ic + g);
                    vec2 v = g + 0.18 + 0.64 * vec2(h, hash2(ic + g + 19.7)) - fc;
                    float r = length(v) / (0.3 + 0.34 * fract(h * 7.3));
                    if (r < dCoral) {
                      dCoral = r;
                      azar = fract(h * 13.7);
                      haciaCoral = v;
                    }
                  }
                }
                dCoral *= 1.0 + 0.1 * sin(atan(haciaCoral.y, haciaCoral.x + 0.0001) * (5.0 + floor(azar * 5.0)) + azar * 20.0);
                float poros = ruido2(pc * 9.0 + azar * 30.0);
                float ladoLuz = 0.5 + 0.5 * dot(normalize(haciaCoral + 0.0001), vec2(0.7, -0.71)) * min(dCoral, 1.0);
                vec3 cCoral = azar < 0.24 ? vec3(0.98, 0.30, 0.52) : azar < 0.46 ? vec3(1.0, 0.50, 0.16) : azar < 0.64 ? vec3(1.0, 0.80, 0.20) : azar < 0.84 ? vec3(0.62, 0.36, 0.90) : vec3(0.35, 0.78, 0.36);
                cCoral *= (0.42 + 0.72 * ladoLuz) * (0.74 + 0.46 * poros) + caustica * 0.22;
                cCoral = mix(cCoral, vec3(1.0, 0.96, 0.88), smoothstep(0.72, 0.95, poros) * 0.35 * ladoLuz);
                vec3 entreCorales = vec3(0.04, 0.27, 0.36) * (0.7 + caustica * 0.6 + 0.35 * smoothstep(1.0, 1.7, dCoral));
                arena = mix(arena, mix(entreCorales, cCoral, 1.0 - smoothstep(0.86, 1.0, dCoral)), jardin);
                verFondo = max(verFondo, jardin * 0.9);
                fresnel *= 1.0 - 0.72 * jardin;
                velo = mix(0.28, 0.06, jardin);
              }
            }
            colAgua = mix(colAgua, mix(arena, uAguaClara, velo), verFondo * (1.0 - fresnel * 0.65));
          }

          // Luz del sol atravesando la cresta: aguamarina radiante a contraluz.
          float finaCresta = smoothstep(1.4, 4.05, y) * (1.0 - smoothstep(8.3, 12.2, x));
          float contraLuz = pow(max(dot(V, -uSolD), 0.0001), 2.2) * 0.75 + 0.45;
          float luzCresta = finaCresta * contraLuz * (0.78 + 0.22 * sin(s * 0.22 + uTiempo * 1.4));
          colAgua += uCresta * luzCresta * 0.68;

          // Sombra fresca dentro del tubo con reflejo aguamarina en la base.
          float sombraTubo = vTubo * smoothstep(-5.5, -1.0, x) * (1.0 - smoothstep(5.5, 9.0, x));
          colAgua = mix(colAgua, colAgua * vec3(0.68, 0.92, 0.98) + uCresta * 0.16, sombraTubo * 0.52);

          // Reflejo del cielo y calidez del horizonte según el ángulo.
          vec3 R = reflect(-V, N);
          vec3 cieloRef = mix(mix(uNiebla, uSolC, 0.28), uCielo, clamp(R.y * 1.4 + 0.15, 0.0, 1.0));
          colAgua = mix(colAgua, cieloRef, clamp(fresnel * 0.74, 0.0, 0.78));

          // Destellos del sol sobre las olitas (brillo amplio + chispas nítidas).
          vec3 H = normalize(V + uSolD);
          float specN = max(dot(N, H), 0.0001);
          float brillo = pow(specN, 170.0) * 1.85 + pow(specN, 26.0) * 0.24;
          float chispa = smoothstep(0.62, 0.86, nB.x * 0.5 + 0.5) * pow(specN, 50.0) * 0.85;
          colAgua += uSolC * (brillo + chispa) * (1.0 - sombraTubo * 0.55);

          // Espuma en la cresta que cae por la pared en hilos estirados y espuma suelta en el mar.
          float fCresta = texture2D(uTexEspuma, vec2(x * 0.16 - uTiempo * 0.14, s * 0.095 - uTiempo * 0.03)).r;
          float fHilos = texture2D(uTexEspuma, vec2(x * 0.24 - uTiempo * 0.22, s * 0.055 + fCresta * 0.18)).r;
          float fSuelta = texture2D(uTexEspuma, vec2(x * 0.09 + uTiempo * 0.03, s * 0.085 - uTiempo * 0.05)).r;

          float zonaCresta = smoothstep(6.7, 7.95, x) * (1.0 - smoothstep(8.7, 10.6, x));
          float espumaCresta = clamp(zonaCresta * (0.65 + 0.95 * fCresta) * smoothstep(0.12, 0.55, uOlaEscala), 0.0, 1.0);

          float caePared = smoothstep(2.6, 7.4, x) * (1.0 - smoothstep(7.9, 9.2, x));
          float hilos = smoothstep(0.36, 0.78, fHilos * 0.78 + fCresta * 0.38) * caePared * 0.76 * medioLejos * smoothstep(0.18, 0.6, uOlaEscala);

          float espumaSuelta = smoothstep(0.56, 0.86, fSuelta * (0.7 + 0.35 * sin(s * 0.15 + x * 0.22))) * (1.0 - enPared * 0.6) * 0.34 * (0.45 + 0.55 * medioLejos);
          // Espuma blanca donde el labio del tubo cae a la izquierda.
          float dImp = (x + 5.1) / 1.45;
          float impactoTubo = vTubo * exp(-(dImp * dImp)) * (0.55 + 0.65 * fCresta);
          // Orilla espumosa junto a la playa.
          float orillaEsp = smoothstep(-21.0, -25.2, x + sin(s * 0.12 + uTiempo * 1.1) * 1.1) * (0.5 + 0.6 * fSuelta);

          float espumaTotal = clamp(espumaCresta + hilos + espumaSuelta + impactoTubo + orillaEsp, 0.0, 0.96);
          vec3 colEspuma = mix(uEspumaCol * 0.88, uEspumaCol, 0.55 + 0.45 * clamp(dot(N, uSolD) * 0.5 + 0.5, 0.0, 1.0));
          colAgua = mix(colAgua, colEspuma, espumaTotal);

          // Bruma del horizonte.
          float distCam = distance(cameraPosition, vMundo);
          float niebla = smoothstep(62.0, 230.0, distCam);
          colAgua = mix(colAgua, uNiebla, niebla);

          // Ligera transparencia en aguas claras para adivinar tortugas y mantas bajo la superficie.
          float alfaOrilla = smoothstep(-26.8, -24.8, x);
          float alfaClaro = clamp(mix(0.76, 0.98, smoothstep(1.5, 9.5, x)) + espumaTotal * 0.35 + fresnel * 0.16, 0.74, 0.99);
          gl_FragColor = vec4(colAgua, fin * alfaOrilla * alfaClaro);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!0})),ge=at(n),_e=new d(ge,me);_e.frustumCulled=!1,_e.renderOrder=-2,r.add(_e);let ve=o(new te({uniforms:pe,vertexShader:`
        ${L}
        ${st}
        varying vec2 vUv;
        varying float vTubo;
        varying float vAd;
        varying vec3 vMundo;
        varying vec3 vNormal;
        void main() {
          float u = position.x;
          float z = position.z;
          float sAbs = uS - z;
          float t = uTiempo;
          float tb = tuboEn(sAbs);
          vUv = uv;
          vTubo = tb;
          vAd = -z;

          float hCresta = alturaMar(8.0, sAbs, t);
          // Sin tubo queda un labio cortito de espuma; con tubo el arco cae en cortina a la izquierda.
          float alcance = mix(1.05, 13.2, tb);
          float techo = mix(0.26, 2.05, tb);
          float ang = u * 3.14159265;
          float xArco = 7.95 - alcance * (0.5 - 0.5 * cos(ang * 0.88)) - u * u * 0.65 * tb;
          float yArco = hCresta + techo * sin(ang * 0.72) - u * u * pow(max(u, 0.0001), 0.15) * mix(0.75, hCresta + 1.95, tb);
          // Leve ondulación viva en el borde que cae.
          float onda = sin(sAbs * 0.34 - t * 3.8 + u * 5.0) * 0.12 * u;
          xArco += onda * 0.7;
          yArco += onda * 0.45;

          // Normal aproximada del arco para Fresnel y luz solar.
          float dx = -alcance * 0.44 * 3.14159 * sin(ang * 0.88) - 1.3 * u * tb;
          float dy = techo * 0.72 * 3.14159 * cos(ang * 0.72) - 2.15 * pow(max(0.001, u), 1.15) * mix(0.75, hCresta + 1.95, tb);
          vec3 n = normalize(vec3(-dy, dx, 0.0));

          vec3 d = doblar(vec3(xArco, yArco, z));
          vMundo = d;
          vNormal = n;
          gl_Position = projectionMatrix * viewMatrix * vec4(d, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uTexEspuma;
        uniform sampler2D uTexNormal;
        uniform vec3 uAguaClara, uAguaMedia, uCresta, uEspumaCol, uCielo, uNiebla, uSolC, uSolD;
        uniform float uTiempo, uOlaEscala;
        varying vec2 vUv;
        varying float vTubo;
        varying float vAd;
        varying vec3 vMundo;
        varying vec3 vNormal;

        void main() {
          float fin = 1.0 - smoothstep(140.0, 166.0, vAd);
          if (fin < 0.01) discard;

          float u = vUv.x;
          float s = vUv.y * 188.0;
          // Hilos de agua que caen a gran velocidad por la bóveda del tubo.
          float rib = texture2D(uTexEspuma, vec2(u * 1.4 - uTiempo * 0.68, s * 0.065)).r;
          float ribFino = texture2D(uTexEspuma, vec2(u * 2.8 - uTiempo * 1.15, s * 0.11 + 0.3)).r;
          vec3 nMap = texture2D(uTexNormal, vec2(u * 2.0 - uTiempo * 0.45, s * 0.08)).xyz * 2.0 - 1.0;

          vec3 N = normalize(vNormal + vec3(nMap.x * 0.25, nMap.y * 0.2, nMap.z * 0.15));
          if (!gl_FrontFacing) N = -N;
          vec3 V = normalize(cameraPosition - vMundo);
          float fres = pow(max(1.0 - clamp(dot(N, V), 0.0, 1.0), 0.0001), 2.8);

          // Luz del sol que atraviesa la bóveda y salida brillante al fondo del túnel.
          float luzPasa = (0.45 + 0.55 * sin(u * 3.14159)) * (0.55 + 0.45 * pow(max(dot(V, -uSolD), 0.0001), 1.6));
          vec3 col = mix(uAguaMedia, uAguaClara, 0.45 + 0.45 * u);
          col += uCresta * luzPasa * (0.55 + 0.35 * vTubo);

          // Resplandor luminoso en la salida del tubo al mirar hacia adelante.
          float salida = smoothstep(0.18, 0.02, abs(vTubo - 0.28)) * smoothstep(8.0, 42.0, vAd) * 0.55;
          col += mix(uCresta, uSolC, 0.55) * salida;

          // Reflejo y chispas en el borde.
          col = mix(col, mix(uCielo, uSolC, 0.3), fres * 0.45);
          float espuma = clamp(
            smoothstep(0.62, 0.98, u) * (0.65 + 0.65 * rib) +
            smoothstep(0.32, 0.78, rib * 0.65 + ribFino * 0.45) * (0.35 + 0.4 * u),
            0.0,
            0.96
          );
          col = mix(col, uEspumaCol, espuma);

          float niebla = smoothstep(62.0, 220.0, distance(cameraPosition, vMundo));
          col = mix(col, uNiebla, niebla);

          float alfaBase = mix(0.52, 0.88, vTubo) * smoothstep(0.18, 0.55, uOlaEscala);
          float bordeSuave = smoothstep(0.0, 0.09, u) * (1.0 - smoothstep(0.92, 1.0, u) * (1.0 - espuma * 0.6));
          float alfa = clamp((alfaBase * (0.62 + 0.38 * espuma + 0.25 * fres)) * bordeSuave * fin, 0.0, 0.96);
          if (alfa < 0.02) discard;
          gl_FragColor = vec4(col, alfa);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2})),z=ot(n),ye=new d(z,ve);ye.frustumCulled=!1,ye.renderOrder=2,r.add(ye);let be=new Float32Array(144),xe=new Float32Array(96),Se=he(404);for(let e=0;e<tt;e++)be[e*3]=0,be[e*3+1]=0,be[e*3+2]=6-e/tt*68,xe[e*2]=Se(),xe[e*2+1]=.55+Se()*.85;let B=o(new l);B.setAttribute(`position`,new a(be,3)),B.setAttribute(`aFase`,new a(xe,2));let V=o(new te({uniforms:{...e.uniforms,uTubos:F,uNumTubos:oe,uOlasExtra:se,uOlaEscala:I,uCol:{value:new m(t.agua.espuma)}},vertexShader:`
        ${L}
        ${st}
        attribute vec2 aFase;
        varying float vA;
        void main() {
          float z = position.z;
          float sAbs = uS - z;
          float tb = tuboEn(sAbs);
          if (tb < 0.08) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            vA = 0.0;
            return;
          }
          float u = fract(aFase.x + uTiempo * (1.25 + aFase.y * 0.45));
          float hC = alturaMar(8.0, sAbs, uTiempo);
          float x = mix(-4.8, -5.8, u) + sin(sAbs * 0.4 + aFase.x * 9.0) * 0.45;
          float y = (hC * 0.72) * (1.0 - u * u) + 0.25;
          vec4 mv = viewMatrix * vec4(doblar(vec3(x, y, z)), 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aFase.y * 190.0 / max(1.0, -mv.z), 2.0, 22.0);
          vA = tb * sin(u * 3.14159) * 0.82 * (1.0 - smoothstep(46.0, 68.0, -z));
        }
      `,fragmentShader:`
        uniform vec3 uCol;
        varying float vA;
        void main() {
          float a = smoothstep(0.5, 0.08, length(gl_PointCoord - 0.5)) * vA;
          if (a < 0.02) discard;
          gl_FragColor = vec4(uCol, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1})),H=new S(B,V);H.frustumCulled=!1,H.renderOrder=4,r.add(H);let U=Array.from({length:Ze},()=>({x:0,s:0,fuerza:0,edad:3.5})),W=new Float32Array(264),G=new Float32Array(176),K=new Float32Array(88),Ce=[];for(let e=0;e<43;e++){let t=e*2;Ce.push(t,t+2,t+1,t+1,t+2,t+3)}let we=o(new l),Te=new a(W,3),Ee=new a(G,2),De=new a(K,1);Te.setUsage(C),Ee.setUsage(C),De.setUsage(C),we.setAttribute(`position`,Te),we.setAttribute(`uv`,Ee),we.setAttribute(`aAlfa`,De),we.setIndex(Ce);let Oe=o(new te({uniforms:{...e.uniforms,uTexEspuma:A,uCol:{value:new m(t.agua.espuma)}},vertexShader:`
        ${L}
        attribute float aAlfa;
        varying vec2 vUv;
        varying float vAlfa;
        void main() {
          vUv = uv;
          vAlfa = aAlfa;
          gl_Position = projectionMatrix * viewMatrix * vec4(doblar(position), 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uTexEspuma;
        uniform vec3 uCol;
        uniform float uTiempo;
        varying vec2 vUv;
        varying float vAlfa;
        void main() {
          if (vAlfa < 0.01) discard;
          // Dos brazos en V más densos a los costados, con encaje espumoso al centro.
          float lado = abs(vUv.x - 0.5) * 2.0;
          float vBrazos = smoothstep(0.12, 0.72, lado) * smoothstep(1.0, 0.78, lado);
          float centro = (1.0 - lado) * 0.42;
          float encaje = texture2D(uTexEspuma, vec2(vUv.x * 1.4, vUv.y * 0.35 - uTiempo * 0.25)).r;
          float a = clamp((vBrazos * (0.65 + 0.55 * encaje) + centro * encaje) * vAlfa, 0.0, 0.92);
          if (a < 0.02) discard;
          gl_FragColor = vec4(uCol, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2})),ke=new d(we,Oe);ke.frustumCulled=!1,ke.renderOrder=1,r.add(ke);let q=0,J=0,Ae=0,je=Array.from({length:$e},()=>({x:0,s:0,edad:9,vida:1,escala:1})),Y=0,X=o(new f(2,2).rotateX(-Math.PI*.5)),Me=new w;o(Me),Me.index=X.index,Me.setAttribute(`position`,X.attributes.position),Me.setAttribute(`uv`,X.attributes.uv);let Z=new Float32Array(64),Ne=new Float32Array($e),Pe=new x(Z,4),Fe=new x(Ne,1);Pe.setUsage(C),Fe.setUsage(C),Me.setAttribute(`aOnda`,Pe),Me.setAttribute(`aEsc`,Fe),Me.instanceCount=$e;let Ie=o(new te({uniforms:{...e.uniforms,uTexEspuma:A,uCol:{value:new m(t.agua.espuma)}},vertexShader:`
        ${L}
        attribute vec4 aOnda;
        attribute float aEsc;
        varying vec2 vUv;
        varying float vProg;
        void main() {
          vUv = uv;
          vProg = aOnda.w;
          if (vProg >= 1.0) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }
          float radio = aEsc * (0.45 + vProg * 2.4);
          vec3 p = aOnda.xyz + position * radio;
          gl_Position = projectionMatrix * viewMatrix * vec4(doblar(p), 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uTexEspuma;
        uniform vec3 uCol;
        varying vec2 vUv;
        varying float vProg;
        void main() {
          float r = length((vUv - 0.5) * 2.0);
          if (r > 1.0 || vProg >= 1.0) discard;
          float dA = (r - 0.76) / 0.16;
          float dB = (r - 0.44) / 0.14;
          float anilloA = exp(-(dA * dA));
          float anilloB = exp(-(dB * dB)) * 0.55;
          float encaje = texture2D(uTexEspuma, vUv * 2.0).r;
          float a = (anilloA + anilloB) * (0.45 + 0.65 * encaje) * (1.0 - vProg) * smoothstep(0.0, 0.08, vProg) * 0.9;
          if (a < 0.02) discard;
          gl_FragColor = vec4(uCol, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2})),Le=new d(Me,Ie);Le.frustumCulled=!1,Le.renderOrder=2,r.add(Le);let Re=new Float32Array(540),Q=new Float32Array(et),ze=new Float32Array(et),Be=new Float32Array(et),Ve=new Float32Array(et),He=new Float32Array(et),Ue=new Float32Array(et),We=new Float32Array(et),Ge=0,Ke=0,qe=o(new l),Je=new a(Re,3),Ye=new a(Ue,1),ct=new a(We,1);Je.setUsage(C),Ye.setUsage(C),ct.setUsage(C),qe.setAttribute(`position`,Je),qe.setAttribute(`aTam`,Ye),qe.setAttribute(`aOpac`,ct);let lt=o(new te({uniforms:{...e.uniforms,uCol:{value:new m(t.agua.espuma)}},vertexShader:`
        ${L}
        attribute float aTam;
        attribute float aOpac;
        varying float vOpac;
        void main() {
          vOpac = aOpac;
          if (aOpac <= 0.01) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }
          vec4 mv = viewMatrix * vec4(doblar(position), 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aTam * 280.0 / max(1.0, -mv.z), 2.0, 64.0);
        }
      `,fragmentShader:`
        uniform vec3 uCol;
        varying float vOpac;
        void main() {
          float a = smoothstep(0.5, 0.1, length(gl_PointCoord - 0.5)) * vOpac;
          if (a < 0.015) discard;
          gl_FragColor = vec4(uCol, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1})),ut=new S(qe,lt);ut.frustumCulled=!1,ut.renderOrder=5,ut.visible=!1,r.add(ut);let dt=(e,t,n)=>{let r=E.clamp(n,.15,2.5),i=je[Y];Y=(Y+1)%$e,i.x=e,i.s=u+t,i.edad=0,i.vida=.95+r*.45,i.escala=.85+r*1.15;let a=Math.min(36,Math.max(4,Math.round((s===`baja`?7:s===`media`?12:18)*r))),o=de(e,u+t,h);for(let n=0;n<a;n++){let i=Ge;Ge=(Ge+1)%et,Ve[i]<=0&&Ke++;let s=n/a*Math.PI*2+Math.random()*.45,c=(1.1+Math.random()*2.6)*Math.sqrt(r);Re[i*3]=e+(Math.random()-.5)*.5*r,Re[i*3+1]=o+.12,Re[i*3+2]=-t+(Math.random()-.5)*.5*r,Q[i]=Math.cos(s)*c,ze[i]=(2.8+Math.random()*3.8)*Math.sqrt(r),Be[i]=Math.sin(s)*c;let l=.45+Math.random()*.42;Ve[i]=l,He[i]=l,Ue[i]=(.34+Math.random()*.34)*(.7+.35*r),We[i]=.88}ut.visible=!0,Je.needsUpdate=!0,Ye.needsUpdate=!0,ct.needsUpdate=!0},ft=0,pt=!1;return H.visible=n!==`baja`,{grupo:r,listo:M,altura:de,pendiente:fe,tubo:le,ponerTubos:e=>{ae.length=0;let t=Math.min(Xe,e.length);for(let n=0;n<t;n++)ae.push({s:e[n].s,largo:e[n].largo}),P[n].set(e[n].s,e[n].largo);oe.value=t},calma:e=>{ce=E.clamp(1-e,.04,1),I.value=ce},estela:(e,t)=>{q=e,J=E.clamp(t,0,1)},salpicar:dt,actualizar:(e,t,n)=>{let r=pt?t-ft:0;pt=!0,ft=t,u=t,h=n;for(let t=0;t<Ze;t++)U[t].edad+=e;if(Ae+=e,Ae>=.055||Math.abs(t-U[0].s)>.72){Ae=0;let e=U.pop();e.x=q,e.s=t-.85,e.fuerza=J,e.edad=0,U.unshift(e)}else U[0].x=q,U[0].s=t-.85,U[0].fuerza=Math.max(U[0].fuerza,J),U[0].edad=0;for(let e=0;e<Ze;e++){let r=U[e],i=Math.min(1,r.edad/Qe),a=r.s-t,o=.24+i*2.15*(.55+.45*r.fuerza),s=r.x-o,c=r.x+o,l=de(s,r.s,n)+.06,u=de(c,r.s,n)+.06,d=e*2;W[d*3]=s,W[d*3+1]=l,W[d*3+2]=-a,W[(d+1)*3]=c,W[(d+1)*3+1]=u,W[(d+1)*3+2]=-a,G[d*2]=0,G[d*2+1]=r.s*.22,G[(d+1)*2]=1,G[(d+1)*2+1]=r.s*.22;let f=r.fuerza*(1-i)*(1-i)*(1-R(18,36,-a));K[d]=f,K[d+1]=f}Te.needsUpdate=!0,Ee.needsUpdate=!0,De.needsUpdate=!0;let i=!1;for(let r=0;r<$e;r++){let a=je[r];if(a.edad<a.vida){a.edad+=e;let o=Math.min(1,a.edad/a.vida),s=a.s-t;Z[r*4]=a.x,Z[r*4+1]=de(a.x,a.s,n)+.07,Z[r*4+2]=-s,Z[r*4+3]=o,Ne[r]=a.escala,i=!0}else Z[r*4+3]<1&&(Z[r*4+3]=1,i=!0)}if(i&&(Pe.needsUpdate=!0,Fe.needsUpdate=!0),Ke>0){let t=0;for(let n=0;n<et;n++){if(Ve[n]<=0)continue;if(Ve[n]-=e,Ve[n]<=0){Ve[n]=0,We[n]=0;continue}t++;let i=1-Ve[n]/He[n];ze[n]-=13.5*e,Re[n*3]+=Q[n]*e,Re[n*3+1]+=ze[n]*e,Re[n*3+2]+=Be[n]*e+r,We[n]=.88*(1-i*i)}Ke=t,ut.visible=Ke>0,Je.needsUpdate=!0,ct.needsUpdate=!0}},cambiarCalidad:e=>{if(s===e)return;s=e,se.value=e===`baja`?0:1;let t=at(e);_e.geometry=t,ge.dispose(),ge=t;let n=ot(e);ye.geometry=n,z.dispose(),z=n,H.visible=e!==`baja`;let r=g(e);T.value.anisotropy=r,A.value.anisotropy=r,j.value.anisotropy=r},disponer:()=>{c=!1,ge.dispose(),z.dispose();for(let e of i)e.dispose()}}}var lt=e=>({rumbo:t=>.22*Math.sin(.011*t+e)+.08*Math.sin(.026*t+e*1.9),alto:()=>0}),ut=[{id:`playa`,nombre:`La playa`,frase:`Surfeamos junto a la playa.`,portada:`/texturas/mar/portada-playa`,fondo:`playa`,colores:{niebla:`#cde9ee`,cielo:`#6ec4e8`,sol:`#ffedc0`,luzCielo:`#fff9ea`,luzSuelo:`#4ca6b2`,pasto:`#4fa84a`,pastoPunta:`#94d464`,tierra:`#efd298`,roca:`#7c8288`},luz:{sol:2.35,ambiente:1.2},calzada:8,perfil:lt(.35),loma:0,risco:0,siembra:[],agua:{clara:`#28dacb`,media:`#0d78ad`,profunda:`#074578`,cresta:`#64fae3`,espuma:`#f7fdff`,claridad:.72},arena:{seca:`#f2d79c`,mojada:`#b9935a`,vegetacion:`#58a84b`},corales:!1},{id:`atardecer`,nombre:`El atardecer`,frase:`Surfeamos al atardecer.`,portada:`/texturas/mar/portada-atardecer`,tinte:`#ffb08a`,fondo:`playa`,colores:{niebla:`#f0ab7e`,cielo:`#8b72b5`,sol:`#ffbd66`,luzCielo:`#ffd6a8`,luzSuelo:`#5e5a7c`,pasto:`#4a8544`,pastoPunta:`#b6a856`,tierra:`#e0ae82`,roca:`#6a626c`},luz:{sol:2.55,ambiente:1.08},calzada:8,perfil:lt(1.95),loma:0,risco:0,siembra:[],agua:{clara:`#31a8a6`,media:`#1c5385`,profunda:`#1a2c61`,cresta:`#7decd0`,espuma:`#fff2e2`,claridad:.56},arena:{seca:`#e2b285`,mojada:`#996a4d`,vegetacion:`#4c7e42`},corales:!1},{id:`arrecife`,nombre:`El arrecife`,frase:`Surfeamos sobre los corales.`,portada:`/texturas/mar/portada-arrecife`,tinte:`#d4efff`,fondo:`playa`,colores:{niebla:`#c9eef4`,cielo:`#60c2ea`,sol:`#fff3c8`,luzCielo:`#f7fdff`,luzSuelo:`#48b8b6`,pasto:`#48ac54`,pastoPunta:`#8ee06c`,tierra:`#f6e4bc`,roca:`#838b90`},luz:{sol:2.45,ambiente:1.26},calzada:8,perfil:lt(3.4),loma:0,risco:0,siembra:[],agua:{clara:`#17d3c4`,media:`#0a86b4`,profunda:`#064b80`,cresta:`#78fff0`,espuma:`#f9ffff`,claridad:.66},arena:{seca:`#f6e4bc`,mojada:`#c4a678`,vegetacion:`#52b254`},corales:!0}],dt=e=>ut.find(t=>t.id===e)??ut[0],ft=.95,pt=1.75,mt=1.18,ht=.225,gt={goma:1,cuadrito:.45,renglon:1,postal:.45},$=new e,_t=new e,vt=new e,yt=new re,bt=new re,xt=e=>{let t=E.clamp(e,0,1);return t*t*(3-2*t)};function St(e){e.updateMatrixWorld(!0);let t=1/0,n=-1/0;e.traverse(e=>{let r=e;if(!r.isSkinnedMesh)return;let i=r.geometry.attributes.position;for(let e=0;e<i.count;e++)r.getVertexPosition(e,$).applyMatrix4(r.matrixWorld),$.y<t&&(t=$.y),$.y>n&&(n=$.y)});let r=Number.isFinite(t)?t:0,i=Math.max(.8,(Number.isFinite(n)?n:1.7)-r),a=r+i*.28,o=r+i*.62,s=1/0,c=-1/0,l=1/0,u=-1/0,d=!1;return e.traverse(e=>{let t=e;if(!t.isSkinnedMesh)return;let n=t.geometry.attributes.position;for(let e=0;e<n.count;e++)t.getVertexPosition(e,$).applyMatrix4(t.matrixWorld),$.y<a||$.y>o||(d=!0,$.x<s&&(s=$.x),$.x>c&&(c=$.x),$.z<l&&(l=$.z),$.z>u&&(u=$.z))}),d?{ancho:Math.max(.32,Math.min(.75,(c-s)*.92)),fondo:Math.max(.2,Math.min(.56,(u-l)*.96)),alto:Math.max(.3,Math.min(.55,(o-a)*.88)),cx:(s+c)*.5,cy:(a+o)*.5,cz:(l+u)*.5,suelo:r}:{ancho:.48,fondo:.32,alto:.46,cx:0,cy:r+i*.45,cz:0,suelo:r}}function Ct(e,t){let i=[],o=(e,t)=>{let n=e.index?e.toNonIndexed():e,r=new m(t),o=n.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)r.toArray(s,e*3);n.setAttribute(`color`,new a(s,3)),n.deleteAttribute(`uv`),i.push(n)},s=t.ancho*.5+.055,c=t.fondo*.5+.055,l=t.alto,u=.068,d=Math.max(.12,s*.86);for(let e of[-1,1]){let t=new r(d,l*.92,u);t.translate(e*(d*.5+.018),0,-c),o(t,`#ff6b1a`);let n=new r(u*.85,l*.82,c*1.92);n.translate(e*s,-l*.02,0),o(n,`#f25810`);let i=new r(d*.62,.052,c*1.96);i.translate(d*.56*e,l*.47,0),o(i,`#ff7d2a`)}let f=new r(s*1.96,l*.94,u*1.05);f.translate(0,.01,c),o(f,`#ff6614`);let p=new r(s*1.45,.085,u*1.15);p.translate(0,l*.52,c*.82),o(p,`#ff8636`);for(let e of[-.22,.14]){let t=new r(s*2.08,.042,c*2.18);t.translate(0,l*e,0),o(t,`#26323d`);let n=new r(.095,.064,.032);n.translate(0,l*e,-c-u*.55),o(n,`#e2e8f0`)}let h=z(i,!1);for(let e of i)e.dispose();h.computeVertexNormals();let g=xe(new n({vertexColors:!0,roughness:.55,metalness:.04}),e);return{malla:me(h,g,e,!0),limpiar:()=>{h.dispose(),g.dispose()}}}function wt(e){let{camino:t}=e,n=e.calmado??!1,r=[],i=e=>(r.push(e),e),a=new ee,o=new ee,s=new ee,c=new ee;c.position.set(0,ht,.08),c.scale.setScalar(mt),a.add(o),o.add(s),s.add(c);let l=i(ge(t,{roughness:.32,metalness:.06})),u=!0,d=_e(ve).then(n=>{if(!u)return;let r=n.get(`tabla_surf`);if(r){let n=me(r,l,t,e.calidad!==`baja`);s.add(n)}}),f=Se({camino:t,calidad:e.calidad,calmado:n,gorro:`ninguno`});c.add(f.grupo);let p=`goma`,m=null,h=null,g=0,_=0,v=.08,y=0,b=0,x=0,S=0,C=0,w=0,T=0,D=0,O=0,k=async e=>{if(p=e,await Promise.all([d,f.poner(e)]),!u)return;h?.limpiar(),h?.malla.removeFromParent(),h=null,f.grupo.position.set(0,0,0),f.grupo.rotation.set(0,0,0),c.updateMatrixWorld(!0);let n=f.grupo.children[0]??f.grupo,r=St(n).suelo-c.getWorldPosition($).y;f.grupo.position.y=-r/mt,c.updateMatrixWorld(!0),m=be(n);let i=m.hueso(`torso`);if(i){let e=St(n);i.getWorldPosition(vt),i.getWorldQuaternion(yt),i.getWorldScale(_t),bt.copy(yt).invert();let r=Math.max(.05,Math.abs(_t.x)),a=Math.max(.05,Math.abs(_t.y)),o=Math.max(.05,Math.abs(_t.z)),s={ancho:e.ancho/r,fondo:e.fondo/o,alto:e.alto/a,cx:e.cx,cy:e.cy,cz:e.cz,suelo:e.suelo},c=Ct(t,s);$.set(e.cx,e.cy,e.cz).sub(vt).applyQuaternion(bt),$.set($.x/r,$.y/a,$.z/o),c.malla.position.copy($),c.malla.quaternion.copy(bt),i.add(c.malla),h=c}A(0,{vx:0,pendiente:.2,enAire:!1,turbo:!1})},A=(e,t)=>{let r=Math.max(0,e);g+=r;let i=n?.55:1,a=r>0?1-Math.exp(-8.5*r):1;b+=(E.clamp(t.vx,-14,14)-b)*a,x+=(E.clamp(t.pendiente,-.4,1.35)-x)*a,S+=(+!!t.enAire-S)*a,C+=(+!!t.turbo-C)*a,w+=(E.clamp(t.remando??0,0,1)-w)*a,T+=(E.clamp(t.deFrente??0,0,1)-T)*a,D>0&&(D=Math.max(0,D-r)),O>0&&(O=Math.max(0,O-r));let l=D>0?1-D/ft:0,u=D>0,d=u?Math.sin(l*Math.PI):0,h=O>0?Math.sin((1-O/pt)*Math.PI):0,k=Math.atan(x)*.82-b*.045*i+Math.sin(g*2.1)*.025*i,A=.09+C*.14+S*.18+Math.sin(g*3.1)*.024*i,j=E.clamp(-b*.032,-.34,.34)*i;_+=(k-_)*a,v+=(A-v)*a,y+=(j-y)*a,s.rotation.set(v,y,_,`YXZ`),s.position.y=Math.sin(g*3.4)*.02*(1-S),u&&!n?(o.rotation.y=Math.PI*2*xt(l),o.rotation.z=Math.sin(l*Math.PI)*.24,o.position.y=d*(t.enAire?.35:.88)):(o.rotation.set(0,0,0),o.position.y=u&&n?d*.18:0);let ee=gt[p],te=.68*(.65+.35*ee),ne=E.lerp(te,.62,T);if(c.rotation.x=-Math.PI*.43*w,c.rotation.y=ne*(1-w),c.rotation.z=(-_*.28+x*.14-b*.018)*(1-w)*(1-T*.7),c.position.set(0,ht+.2*w,E.lerp(.08,.82,w)),f.actualizar(r,{vel:t.turbo?12:7,giro:E.clamp(b/8,-1,1),enAire:t.enAire||u,lazo:`guardado`,cabeceo:v*.25}),!m)return;let re=Math.sin(g*3.6)*.1*i,M=E.clamp(b*.055+x*.26,-.45,.55)*i*(1-T*.8),N=u&&!n?d:0,ie=u&&n?d:0,ae=Math.max(h,S*.55,T*.85),P=1-w,F=(.26+C*.14+N*.34)*(1-T*.35),oe=Math.sin(g*7.5)*.14*w*i;m.dobla(`raiz`,(.08+F*.25)*P,-.12*ee*P*(1-T),-M*.28*P),m.dobla(`piernaD`,(-.22-F*.55)*P+oe,-.18*P,(.34+F*.25)*P),m.dobla(`pieD`,(.26+F*.35)*P-.18*w,.1*P,-.18*P),m.dobla(`piernaI`,(.34+F*.45)*P-oe,.18*P,(-.34-F*.25)*P),m.dobla(`pieI`,(-.22-F*.25)*P-.18*w,-.1*P,.18*P),m.dobla(`torso`,(-.14-C*.12-N*.38+h*.14)*P+.24*w,(-.18-M*.25)*ee*P*(1-T),(-M*.42+re*.3)*P),m.dobla(`cabeza`,(.06+N*.16+h*.1)*P+.58*w,(-.34-b*.03)*ee*P*(1-T),(M*.24-re*.2)*P+Math.sin(g*5)*.08*T*i);let se=Math.sin(g*5.2),I=Math.sin(g*5.2+Math.PI),ce=E.lerp(.28-M*.35,.92,N),le=E.lerp(1.22+re+ae*1.05+ie*1.1,-.18,N),L=E.lerp(.28+C*.22,.52,N),ue=.24+M*.35-N*.18,de=-1.24+re-ae*1.05-N*.65,fe=.28+C*.22,pe=E.lerp(ce,.45+se*.95*i,w),me=E.lerp(le,.62+Math.max(0,se)*.45*i,w),he=E.lerp(L,.38+Math.max(0,-se)*.35,w),ge=E.lerp(ue,.45+I*.95*i,w),_e=E.lerp(de,-.62-Math.max(0,I)*.45*i,w),R=E.lerp(fe,.38+Math.max(0,-I)*.35,w),ve=h+ie+T*.85;m.dobla(`brazoD`,pe,(-.15+N*.35)*P,me),m.dobla(`codoD`,he,.12*P,(.18+h*.25)*P),m.dobla(`manoD`,0,0,Math.sin(g*9)*.25*ve*P),m.dobla(`brazoI`,ge,.15*P,_e),m.dobla(`codoI`,R,-.12*P,(-.18-h*.25)*P),m.dobla(`manoI`,0,0,-Math.sin(g*9)*.25*ve*P)};return{grupo:a,listo:d,poner:k,actualizar:A,pirueta:()=>{D>0||(D=ft)},celebrar:()=>{O=pt,f.celebrar()},animar:()=>{f.animar()},get enPirueta(){return D>0},disponer:()=>{u=!1,h?.limpiar(),h=null,f.disponer();for(let e of r)e.dispose()}}}var Tt=-7.5,Et=7.4,Dt=8.2,Ot=14.5,kt=21.5,At=9,jt=3.2,Mt=2,Nt=1.1,Pt=45,Ft=16,It=Math.sqrt(38.4),Lt=Math.sqrt(96),Rt=2.2,zt=[`olas`,`ola`,`chapuzon-1`,`chapuzon-2`,`delfines`,`ballena`,`gaviotas`,`silbido-1`,`arpa`,`aplausos`,`celebran-1`,`celebran-2`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Bt=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Vt=[`#fff8e2`,`#ffd45e`,`#7cf2ec`],Ht=[`#ffffff`,`#d8f8ff`,`#fff5d0`],Ut=[`#fff6d2`,`#ffffff`,`#9df7ff`],Wt=[`#ffd23f`,...se,`#7ddc6f`,`#64fae3`],Gt=se.map(e=>[`#ffffff`,`#d8f8ff`,`#fff2b0`,e]);function Kt(t,n){let{datos:r,avisos:a,calmado:o}=n,s=dt(n.paisaje.id),c=oe(r.grado),l=le(s.perfil),u=de(t,{paisaje:s,calidad:n.calidad,alPerderse:a.alPerderse}),{camara:p,escena:h}=u,g=h.fog,v=g.color.clone(),y=new m(s.agua.cresta).lerp(v,.45),b=u.sol.color.clone(),x=new m(`#7cf6ea`),S=pe(l,s,n.calidad),C=ct(l,s,n.calidad),w=je(l,s,n.calidad),T=wt({camino:l,calidad:n.calidad,calmado:o}),D=Re({camino:l,mar:C,calidad:n.calidad,calmado:o}),O=n.calidad===`baja`?1:u.renderer.capabilities.getMaxAnisotropy(),k=Je({camino:l,mar:C,calidad:n.calidad,aniso:O,calmado:o}),A=U(l,n.calidad),j=fe(l,n.calidad);h.add(S.grupo,C.grupo,w.grupo,T.grupo,D.grupo,k.grupo,A.grupo,j.puntos);let ee=new f(4,4),te=new i({color:`#fff8dc`,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1,blending:2}),ne=new d(ee,te);ne.position.z=-.5,ne.renderOrder=30,ne.visible=!1,p.add(ne),h.add(p);let re=u.alCambiarCalidad(e=>{S.cambiarCalidad(e),C.cambiarCalidad(e),w.cambiarCalidad(e),j.cambiarCalidad(e)}),M=ce(),N=null,ie=e=>{N?.detener(),N=null,e&&(N=M.bucle(`olas`,.16))},ae=!0,P=Promise.all([S.listo,C.listo,w.listo,T.listo,T.poner(n.piloto),D.listo,k.listo,A.listo,M.cargar(zt).catch(()=>void 0)]).then(()=>void 0),F=1+(r.id.length*11+s.id.length*17)%59,se=he(F*137+Math.floor(Math.random()*997)),L=o?[`delfines`,`ballena`,`tortugas`,`mantas`,`peces`,`pelicanos_veleros`]:[`tubo`,`delfines`,`ballena`,`tortugas`,`mantas`,`peces`,`pelicanos_veleros`],ue=L.length,me=null,ge=()=>{if(ue>=L.length){for(let e=L.length-1;e>0;e--){let t=Math.floor(se()*(e+1)),n=L[e];L[e]=L[t],L[t]=n}if(L[0]===me&&L.length>1){let e=L[0];L[0]=L[L.length-1],L[L.length-1]=e}ue=0}let e=L[ue++];return me=e,e},_e=[{s:0,largo:Pt}],ve=[],z=[{tipo:`delfines`,s:0,lado:1}],ye=[{tipo:`pelicanos`,s:0,lado:-1},{tipo:`veleros`,s:0,lado:1}],be=[],xe=c===0?14:18,Se=Array.from({length:xe},()=>({x:0,y:0,s:0})),B={vx:0,pendiente:0,enAire:!1,turbo:!1,remando:1,deFrente:0},V=`salida`,H=0,W=0,G=0,K=0,Ce=0,we=96,Te=5,Ee=null,De=[],Oe=0,ke=0,q=0,J=0,Ae=0,Y=0,X=0,Me=0,Z=!1,Ne=!1,Pe=9,Fe=0,Ie=!1,Le=.25,Q=0,ze=0,Be=0,Ve=!1,He=0,Ue=0,We=0,Ge=0,Ke=9,qe=0,Ye=null,Xe=null,Ze=null,Qe=!1,$e=0,et=0,tt=19,nt=0,rt=0,it=0,at=[],ot=0,st=0,lt=0,ut=0,ft=58,pt=0,mt=0,ht=0,gt=-1,$=!1,_t=-1,vt=-1,yt=0,bt=0,xt=1,St=!1,Ct=new e,Kt=new e,qt=new e,Jt=new e,Yt=new e,Xt=new e,Zt=new e,Qt=new _(40,1,.15,420),$t=()=>p.aspect<1,en=()=>{let e=t.clientWidth||390,n=t.clientHeight||700;return(e<n?e*.31:Math.min(e*.24,n*.44))*u.nitidez()},tn=()=>{Ce=G,we=90+se()*20,V=`libre`,W=0,Xe=Ye=Ze=null,Qe=!1,a.alCarril(null);let e=ge();Oe++;let t=se()>.5?1:-1,n=-999;if(e===`tubo`&&!o)n=G+22,_e[0].s=n,_e[0].largo=Pt,C.ponerTubos(_e),D.poner(be);else if(C.ponerTubos(ve),e===`pelicanos_veleros`)ye[0].s=G+34,ye[0].lado=-1,ye[1].s=G+48,ye[1].lado=1,D.poner(ye);else{let n=e===`tubo`?`delfines`:e;z[0].tipo=n,z[0].s=G+(n===`ballena`?54:38),z[0].lado=n===`ballena`?1:n===`tortugas`||n===`mantas`?-1:t,D.poner(z)}let r=(we-26)/xe,i=se()*Math.PI*2;for(let e=0;e<xe;e++){let t=G+14+e*r,a=n>0&&t>n-4&&t<n+Pt+4?1.2+Math.sin(e*.45+i)*2.4:1.8+Math.sin(e*.52+i)*4.3;Se[e].x=E.clamp(a,-3.5,6.4),Se[e].s=t,Se[e].y=C.altura(Se[e].x,t,H)}A.poner(Se)},nn=e=>{V=`arcos`,W=0,Xe=Ye=Ze=null,Qe=!1,De=e.probadas,$e=0,ot=a.tapado(),tt=$t()?16:19,k.poner(e.opciones,e.probadas,en()),k.acompanar(tt,null,0),k.entrar($t()),M.sonar(`chapuzon-1`,{volumen:.42,tono:1.15})||I.sonarCampanitaAro(),a.alPuente()},rn=e=>{Xe=e,Ye=e,V=`cruce`,W=0,Qe=!1,k.marcar(e),a.alCarril(e),a.alElegir(e),M.sonar(`silbido-1`,{volumen:.28})||I.sonarCambioCarril()},an=e=>{V!==`arcos`||Xe!==null||De.includes(e)||(W<1.35?Ze=e:rn(e))},on=()=>{V!==`salida`&&V!==`rema`&&V!==`cruce`&&V!==`pasa`&&V!==`vuelve`&&V!==`bahia`&&V!==`fin`&&(Z||qe>0||(Z=!0,qe=.25,Ne=J>5&&V!==`arcos`,Me=Ne?Lt:It,X=.04,Ne?(T.pirueta(),C.salpicar(J,0,1.35),j.salpicar(J,Y+.3,0,14,Ht),M.sonar(`silbido-1`,{volumen:.48})||I.sonarSaltoRampaRally(),M.sonar(`chapuzon-1`,{volumen:.42,tono:1.1})):(C.salpicar(J,0,.85),M.sonar(`chapuzon-1`,{volumen:.4,tono:1.2})||I.sonarSaltoRampaRally())))},sn=()=>{V!==`libre`&&V!==`anuncio`||Ue<100||We>.2||(Ue=0,We=jt,C.salpicar(J,-.5,1.25),M.sonar(`ola`,{volumen:.55,tono:1.15}),I.sonarImpulsoNitro())},cn=(e,t)=>{He++,Ue=Math.min(100,Ue+10),Ge=Ke<1.4?Math.min(Bt.length-1,Ge+1):0,Ke=0,M.sonar(Bt[Ge],{volumen:.45,lado:E.clamp(e/8,-.6,.6)})||I.sonarColeccionableParamo(!0),Ge===Bt.length-1&&(Ge=0),j.confeti(e,t+.55,.4,5,Vt)},ln=e=>{e===`delfines`?(M.sonar(`delfines`,{volumen:.58}),nt>=6&&D.saltoJuntos()):e===`ballena`?M.sonar(`ballena`,{volumen:.65}):e===`pelicanos`?M.sonar(`gaviotas`,{volumen:.48}):(e===`mantas`||e===`peces`)&&M.sonar(`chapuzon-1`,{volumen:.34,tono:1.18})},un=(e,t,n,r,i)=>{let a=at[e];a&&(a.style.display=r>=48&&!De.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)},dn=e=>{let n=$t(),r=V===`arcos`||V===`cruce`||V===`vuelve`;st+=(+!!r-st)*(1-Math.exp(-(r?3.2:2.2)*e));let i=st*st*(3-2*st),a=Math.max(.35,p.aspect),s=(n?74:58)+(We>0&&!o?7:0)+(o?0:Q*5),c=n?E.clamp(E.radToDeg(2*Math.atan(.324/a)),52,74):E.clamp(E.radToDeg(2*Math.atan(.5/a)),24,46),u=E.lerp(s,c,i);ft+=(u-ft)*(1-Math.exp(-3.8*e)),Math.abs(p.fov-ft)>.03&&(p.fov=ft,p.updateProjectionMatrix());let d=E.lerp(.7,Xe===null?n?.16:.18:.48,i),f=J*d+(o?0:l.giroEn(18)*1.5*(1-i));lt+=(f-lt)*(1-Math.exp(-5.4*e));let m=Y+X*.42;ut+=(m-ut)*(1-Math.exp(-(r?4.5:4.2)*e));let h=(n?8.2:7.6)-(o?0:Q*1.85),g=n?11.2:9.5,_=E.lerp(h,g,i),v=2.7-(o?0:Q*.55),y=n?2.5:1.95,b=Math.max(1.5,ut+E.lerp(v,y,i));if(l.aMundo(lt,b,-_,Ct),it=V===`fin`||V===`bahia`&&K<3.5?Math.min(1,it+e/(o?.01:1.7)):0,it>0){let e=R(0,1,it),t=E.lerp(Math.PI,-.64,e),r=E.lerp(_,n?8.2:6.1,e),i=E.lerp(b,Y+(n?2.15:1.85),e);l.aMundo(J+Math.sin(t)*r,i,Math.cos(t)*r,Ct)}if(p.position.copy(Ct),r){let r=t.clientHeight||700,i=Math.max(ot+(n?22:10),r*(n?.28:.2)),a=Math.atan((1-2*i/r)*Math.tan(E.degToRad(p.fov*.5))),o=Math.atan((k.tope()-b)/(_+tt));pt+=(E.clamp(Math.tan(o-a),-.22,.28)-pt)*(1-Math.exp(-5.5*e))}let x=E.lerp(12,tt,i),S=ut+1.35-(o?0:Q*.25),C=E.lerp(S,b+pt*(_+x),i),w=E.lerp(J*.55,lt*.35,i);l.aMundo(w,C,x,Kt),it>0&&(l.aMundo(J+.55,Y+1.15,-1.2,qt),Kt.lerp(qt,R(0,.35,it))),p.lookAt(Kt);let T=o||V===`salida`||V===`rema`||it>0?0:E.clamp(-Ae*.008,-.09,.09)*(1-i);if(mt+=(T-mt)*(1-Math.exp(-5.5*e)),p.rotateZ(mt),p.updateMatrixWorld(),it===0){l.aMundo(J,Y+X+.9,0,qt).project(p);let e=n?.52:.72,t=Math.abs(qt.x)-e;if(t>0){Jt.setFromMatrixColumn(p.matrixWorld,0);let e=Math.tan(E.degToRad(p.fov*.5))*p.aspect*_;p.position.addScaledVector(Jt,Math.sign(qt.x)*t*e),p.updateMatrixWorld()}}},fn=e=>{H+=e,W+=e,Ke+=e,Pe+=e,yt-=e,qe=Math.max(0,qe-e),We=Math.max(0,We-e),Le+=((V===`bahia`||V===`fin`?.96:V===`arcos`||V===`cruce`||V===`pasa`||V===`vuelve`?.86:V===`anuncio`?.45:V===`salida`||V===`rema`?.35:0)-Le)*(1-Math.exp(-2.6*e)),C.calma(Le);let n=Ot;n=V===`salida`||V===`fin`?0:V===`rema`?4.5+R(0,Mt,W)*8.5:V===`arcos`||V===`vuelve`?At:V===`cruce`?11.5:V===`bahia`?Math.max(0,Ot*(1-R(.2,2.7,W))):We>0?kt:Ot*(1+.3*Fe);let r=V===`rema`?2.4:V===`bahia`?2.8:2.6;K+=(n-K)*(1-Math.exp(-r*e)),V===`salida`&&(K=0);let i=K*e;G+=i;let c=C.pendiente(J,G,H);if(V===`salida`||V===`rema`)q+=(0-q)*(1-Math.exp(-3*e));else if(V===`libre`||V===`anuncio`){if(q+=ke*13.5*e,!Z&&Math.abs(ke)<.05&&Pe>.16&&q>.6&&c>.04){let t=R(.16,.52,Pe);q-=(1.6+c*5.4)*t*e}if(V===`anuncio`&&Math.abs(ke)<.05&&Pe>.4&&(q+=(0-q)*(1-Math.exp(-1.8*e))),Q>.25&&Math.abs(ke)<.05&&Pe>.35){let t=E.clamp(q,-1.8,3.8);q+=(t-q)*(1-Math.exp(-2.8*e))}if(Z){let t=E.clamp(q,-5.5,6);q+=(t-q)*(1-Math.exp(-2.4*e))}q=E.clamp(q,Tt,Et)}else if(V===`arcos`)q+=ke*15*e,Pe>.45&&W<1.35&&(q+=(0-q)*(1-Math.exp(-2.4*e))),q=E.clamp(q,-8.2,Dt);else if(V===`cruce`||V===`pasa`){let t=Xe??1;k.centro(t,Yt);let n=V===`pasa`?1:R(0,.85,W/Nt);q+=(Yt.x-q)*(1-Math.exp(-(4.5+6*n)*e))}else q+=V===`vuelve`?(J*.45-q)*(1-Math.exp(-2.2*e)):(0-q)*(1-Math.exp(-2.6*e));let d=J,f=V===`cruce`||V===`pasa`?7.2:Z?3.5:5.6;J+=(q-J)*(1-Math.exp(-f*e)),e>1e-5&&(Ae+=((J-d)/e-Ae)*(1-Math.exp(-9*e))),J>4.2&&(V===`libre`||V===`anuncio`)&&(Ie=!0),(V===`libre`||V===`anuncio`)&&!Z&&Ae<-1.4&&(Ie||J>2.6)?(Fe=Math.min(1,Fe+e*2.8),J<1.2&&(Ie=!1),yt<=0&&(yt=2.4,M.sonar(`ola`,{volumen:.32,tono:.96}))):(Fe=Math.max(0,Fe-e*.65),(V===`libre`||V===`anuncio`)&&!Z&&Ae>2.4&&J>3.5&&yt<=0&&(yt=2.6,M.sonar(`ola`,{volumen:.26,tono:1.12}))),Z&&(Me-=Ft*e,X+=Me*e,X<=0&&(X=0,Me=0,Z=!1,C.salpicar(J,0,Ne?1.45:.85),j.salpicar(J,Y+.15,0,Ne?12:6,Ht),M.sonar(`chapuzon-2`,{volumen:Ne?.52:.36})||I.sonarAterrizajeRally(Ne?.75:.45),Ne&&(Fe=Math.max(Fe,.9),Ue=Math.min(100,Ue+6)),Ne=!1));let m=V===`vuelve`?Math.sin(R(0,1,W/.95)*Math.PI)*.42:0;l.mover(G,H),S.actualizar(e,G,H),Y=C.altura(J,G,H);let h=V===`salida`||V===`fin`?.08:Z?0:V===`rema`?.42:We>0?1:.78+Fe*.22;if(C.estela(J,h),C.actualizar(e,G,H),w.actualizar(e,G,H),j.actualizar(e,i),ze=Q,Q=o?0:C.tubo(G),Q>.35&&!Ve?(Ve=!0,M.sonar(`ola`,{volumen:.45,tono:.68})):ze>.35&&Q<=.35&&(Ve=!1,Be=.68,Fe=Math.max(Fe,1),j.salpicar(J,Y+1.1,1.4,16,Ut),M.sonar(`silbido-1`,{volumen:.35,tono:1.15})),u.sol.intensity=E.lerp(s.luz.sol,s.luz.sol*.56,Q),u.sol.color.copy(b).lerp(x,Q*.58),g.near=E.lerp(60,26,Q),g.far=E.lerp(240,118,Q),g.color.copy(v).lerp(y,Q*.65),Be>0){Be=Math.max(0,Be-e);let t=Be/.68;ne.visible=!0,te.opacity=t*t*.2}else ne.visible&&(ne.visible=!1,te.opacity=0);let _=V===`salida`?1:V===`rema`?1-R(1.48,Mt,W):0,O=V===`fin`?R(0,.9,rt):0;if(V===`rema`&&W<1.55&&(bt-=e,bt<=0&&(bt=.36,xt=-xt,C.salpicar(J+xt*.72,.1,.4))),T.grupo.position.set(J,Y+X+m,0),B.vx=Ae,B.pendiente=Z?.12:c,B.enAire=Z,B.turbo=We>0,B.remando=_,B.deFrente=O,T.actualizar(e,B),V===`rema`&&W>=Mt)C.salpicar(J,0,.95),M.sonar(`chapuzon-1`,{volumen:.42}),tn();else if(V===`libre`&&G-Ce>=we){let e=a.pedirPregunta();C.ponerTubos(ve),e?(V=`anuncio`,W=0,Te=e.segundos,Ee=e):(V=`bahia`,W=0,k.salir(),k.reunir(28),D.poner(be),D.acompanar(Math.max(1,nt)),D.celebrarBahia(!0),M.sonar(`ballena`,{volumen:.58}))}else if(V===`anuncio`){if(W>=Te&&Ee&&(W>Te+6||!I.estaHablando())){let e=Ee;Ee=null,nn(e)}}else if(V===`arcos`){if(Ze!==null&&W>=1.35)rn(Ze);else{let e=null,t=$t()?3:4.2;for(let n=0;n<3;n++){if(De.includes(n))continue;k.centro(n,Yt);let r=Math.abs(J-Yt.x);r<t&&(t=r,e=n)}e!==Ye&&(Ye=e,k.marcar(e),a.alCarril(e))}}else if(V===`cruce`&&Xe!==null){let e=Math.min(1,W/Nt);$e=(tt-Rt)*R(.08,1,e),k.abrir(Xe,R(.2,.95,e)),k.acompanar(tt,Xe,$e),!Qe&&e>=1&&(Qe=!0,a.alCruzar(Xe))}else if(V===`pasa`&&Xe!==null)$e+=(14+W*14)*e,k.acompanar(tt,Xe,$e),$e>tt+10&&W>1.35&&!Z&&(k.salir(),tn());else if(V===`vuelve`){let e=R(0,1,W/.95);$e=et*(1-e),k.acompanar(tt,Xe,$e),W>=.95&&(V=`arcos`,W=2,Xe=Ye=Ze=null,$e=0,k.acompanar(tt,null,0),a.alPuente())}else if(V===`bahia`){if(K<.75||W>=2.8){V=`fin`,W=0,rt=0,T.celebrar(),D.saltoJuntos();for(let e=0;e<5;e++)j.confeti((e-2)*2.4,Y+3.6,-2-e%2*2,12,Wt);M.sonar(`delfines`,{volumen:.6}),M.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.62}),M.sonar(`aplausos`,{volumen:.6})||I.sonarMisionCompleta(),a.alMeta()}}else V===`fin`&&(rt+=e,Math.random()<e*.55&&T.celebrar(),Math.random()<e*1.1&&j.confeti((Math.random()-.5)*10,Y+4.2,-2-Math.random()*6,10,Wt));if(V!==`salida`&&V!==`fin`&&A.recoger(J,Y+X*.35,G,Z?3.4:2.6,cn),A.actualizar(e,J,Y+X,u.renderer.domElement.height),D.angosto($t()),D.actualizar(e,G,H,J,ln),(V===`libre`||V===`anuncio`)&&!Z&&(We>0||Math.abs(Ae)>5.5)&&Math.random()<e*(We>0?18:10)&&j.salpicar(J-Math.sign(Ae||1)*.4,Y+.15,-.6,2,Ht),dn(e),k.actualizar(e,p,H),V===`arcos`&&Xe===null&&at.length>0)k.enPantalla(p,t.clientWidth,t.clientHeight,un);else for(let e=0;e<at.length;e++){let t=at[e];t&&(t.style.display=`none`)}if(N){let e=V===`fin`?.12:.15+Math.min(1,K/20)*.08+Q*.14,t=E.lerp(.95+Math.min(.2,K/80),.62,Q);N.volumen(e),N.tono(t)}if(M.actualizar(),I.actualizarMusicaAmbiente(I.estaHablando(),+(V===`bahia`),We>0),ht+=e,ht>.12){ht=0,(V===`anuncio`||V===`arcos`||V===`cruce`||V===`vuelve`)&&(ot=a.tapado());let e=Math.round(Ue),t=We>0,n=V===`libre`?Math.min(1,(G-Ce)/Math.max(1,we))*.5:V===`anuncio`?.5+Math.min(.4,W/Math.max(1,Te)*.4):V===`salida`||V===`rema`?0:.95,r=Math.round(n*100);(e!==gt||t!==$||He!==_t||r!==vt)&&(gt=e,$=t,_t=He,vt=r,a.alMarcador({turbo:e,enTurbo:t,gotas:He,tramo:n,iman:!1,burbuja:!1}))}};fn(1/60),u.iniciar(fn);let pn=e=>{ie(e),e?I.iniciarMusicaAmbiente(`alegre`):I.detenerMusicaAmbiente()},mn=()=>{document.hidden?pn(!1):ae&&V!==`fin`&&!St&&pn(!0)};return document.addEventListener(`visibilitychange`,mn),{lista:P,escena:h,correr:()=>{V===`salida`&&(V=`rema`,W=0,bt=0,I.sonarSalidaRally(!0),M.sonar(`ola`,{volumen:.32}))},arrastrar:e=>{if(V!==`libre`&&V!==`anuncio`&&V!==`arcos`)return;Pe=0;let n=V===`arcos`?-8.2:Tt,r=V===`arcos`?Dt:Et,i=r-n;q=E.clamp(q+e*i/(.58*Math.min(t.clientWidth||390,560)),n,r)},girar:e=>{ke=E.clamp(e,-1,1),Math.abs(ke)>.05&&(Pe=0)},saltar:on,turbo:sn,elegir:an,ponerBotones:e=>{at=e},confirmar:()=>V!==`arcos`||Xe!==null||Ye===null?!1:(an(Ye),!0),acierto:()=>{let e=Xe??1;nt++,D.acompanar(nt),D.saltoJuntos(),Ue=Math.min(100,Ue+20),V=`pasa`,W=0,Z=!0,Ne=!0,X=.05,Me=9.4,T.pirueta(),T.celebrar(),k.acierto(e),C.salpicar(J,0,1.45),j.salpicar(J,Y+.5,.4,18,Ht),j.confeti(J,Y+1.8,1,22,Gt[e]??Wt),M.sonar(`arpa`,{volumen:.62})||I.sonarAciertoGota(),M.sonar(`delfines`,{volumen:.52}),M.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.42}),a.alCarril(null)},error:e=>{let t=Xe??0;De=e.probadas,V=`vuelve`,W=0,et=$e,k.error(t),k.poner(e.opciones,e.probadas,en()),T.animar(),C.salpicar(J,.8,.75),a.alCarril(null),M.sonar(`chapuzon-1`,{volumen:.36,tono:.84})||I.sonarReboteSuaveRally()},pausar:e=>{St=e,u.pausar(e),ie(!e)},sonar:pn,gotas:()=>He,fotos:()=>{T.celebrar();for(let e=0;e<20;e++)fn(1/60);let e=t.clientWidth||390,n=t.clientHeight||700;Qt.aspect=p.aspect,Qt.updateProjectionMatrix();let r=p.aspect<1?1.42/Math.max(.42,p.aspect):1;return l.aMundo(J-3.6*r,Y+1.85+.35*r,4.9*r,Xt),l.aMundo(J+.7,Y+1.15,-1.5,Zt),Qt.position.copy(Xt),Qt.lookAt(Zt),{carroYAmigo:u.copiar(560,270,Qt),vidrio:u.copiar(48,Math.max(24,Math.round(48*n/e)))}},adelantar:e=>{let t=Math.max(1,Math.round(e*60));for(let e=0;e<t;e++)fn(1/60)},estado:()=>({fase:V,x:J,y:Y+X,ySalto:X,enAire:Z,distancia:G,vel:K,tubo:Q,bajada:Fe,carga:Ue,turbo:We>0,conchas:He,delfines:nt,marcada:Ye,tramos:Oe,calidad:u.calidad(),dibujos:u.renderer.info.render.calls,triangulos:u.renderer.info.render.triangles}),disponer:()=>{ae=!1,document.removeEventListener(`visibilitychange`,mn),re(),pn(!1),M.disponer(),S.disponer(),C.disponer(),w.disponer(),T.disponer(),D.disponer(),k.disponer(),A.disponer(),j.disponer(),ee.dispose(),te.dispose(),l.sombra.dispose(),u.disponer()}}}var qt=j(),Jt=F({motor:`surf_cuaderno`,marca:`surf`,llave:`cuaderno_goma_surf_v1`,paisajes:ut,paisajeInicial:e=>e===`atardecer_dorado`?`atardecer`:e===`bahia_coral`?`arrecife`:`playa`,crear:Kt,preguntas:e=>e,acciones:{confirmar:{texto:`Cruzar`,Icono:B,color:`#0284c7`},saltar:{texto:`Pirueta`,Icono:t,color:`#8a4fd3`},turbo:{texto:`Turbo`,Icono:P,color:`#c74a06`}},Icono:({className:e=`h-6 w-6`})=>(0,qt.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,qt.jsx)(`path`,{d:`M14 23 C10.5 23 8.5 20.6 7.5 18.2 L3.4 12.6 C2.8 9.2 6.8 5.2 14 5.2 C21.2 5.2 25.2 9.2 24.6 12.6 L20.5 18.2 C19.5 20.6 17.5 23 14 23 Z`,fill:`#ffd59e`,stroke:`#b4632a`,strokeWidth:`1.7`,strokeLinejoin:`round`}),(0,qt.jsxs)(`g`,{stroke:`#b4632a`,strokeWidth:`1.35`,strokeLinecap:`round`,children:[(0,qt.jsx)(`path`,{d:`M14 22.2 V6.2`}),(0,qt.jsx)(`path`,{d:`M14 22.2 L9.4 7.2`}),(0,qt.jsx)(`path`,{d:`M14 22.2 L18.6 7.2`}),(0,qt.jsx)(`path`,{d:`M14 22.2 L5.8 10.6`}),(0,qt.jsx)(`path`,{d:`M14 22.2 L22.2 10.6`})]}),(0,qt.jsx)(`path`,{d:`M11 22.6 C12 24.4 16 24.4 17 22.6`,fill:`#f4b678`,stroke:`#b4632a`,strokeWidth:`1.5`,strokeLinecap:`round`})]}),textos:{titulo:`El surf`,lugar:`Escoge la playa`,empezar:`¡A surfear!`,preparando:`Preparando la ola…`,dedo:`Desliza el dedo para subir la ola y toca Pirueta`,teclado:`Muévete con las flechas y haz piruetas con Espacio`,toca:`Toca el arco con tu respuesta.`,otroPaisaje:`Otra playa`,llegada:`¡Llegaste a la bahía!`,foto:`Tu amigo celebra con los delfines`,premio:[`delfín`,`delfines`],recurso:[`concha`,`conchas`],reunio:e=>e===1?`1 delfín nadó contigo`:`${e} delfines nadaron contigo`}});export{Jt as MotorSurf};