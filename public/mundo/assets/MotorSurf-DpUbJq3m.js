import{Dt as e,En as t,Et as n,Ft as r,Hn as i,Ht as a,I as o,It as s,J as c,K as l,L as u,Lt as d,Mn as f,Nt as p,Q as m,Qt as h,R as g,Rt as _,Wi as v,X as y,an as b,cn as x,ct as S,dn as C,en as ee,hn as w,ht as T,jn as E,lr as D,mt as O,nn as te,nt as k,or as A,ot as j,pn as M,pt as ne,rt as N,sn as P,xn as re}from"./index-B_5fLIrw.js";import{T as ie,t as F}from"./puertasPista-JupIeXQO.js";import{t as I}from"./wind-3Uk0R0j-.js";import{t as ae}from"./MotorAventura-BneOYIJa.js";import{i as oe}from"./preguntasCarrera-JOwSHlTY.js";import{t as L}from"./audioJuego-7RZgzuLI.js";import{t as se}from"./sonidosReales-DqvEXqd2.js";import{a as ce,i as R,n as le,r as ue,t as de}from"./particulas-CfQrm3Jw.js";import{t as fe}from"./cielo-Dse81T8g.js";import{a as pe,i as me,o as he,r as ge,s as z,t as _e}from"./piezas-DYsFpoZo.js";import{t as B}from"./BufferGeometryUtils-Cv_Ki6SS.js";import{t as ve}from"./carteles-BmfU4E0p.js";import{n as ye,t as be}from"./esqueleto-D8R8BSCI.js";import{t as xe}from"./jinete-MZ-I2lyN.js";v();var V=48,H=V/2;function Se(e,t=`alta`){let n=new S,i=[],a=e=>(i.push(e),e),o=Array.from({length:V},(e,t)=>({x:0,y:0,s:-999,activa:!1,toma:-1,fase:t*1.37,esCaracol:t%2==1})),c=0,l=a(he(e,{roughness:.24,metalness:.14})),u=null,d=null,m=!0,h=ge(_e).then(r=>{if(!m)return;let i=r.get(`concha`);i&&(u=new T(i,l,H),u.instanceMatrix.setUsage(k),u.frustumCulled=!1,u.castShadow=t===`alta`,u.castShadow&&(u.customDepthMaterial=e.sombra),u.count=0,u.visible=!1,n.add(u));let a=r.get(`caracol`);a&&(d=new T(a,l,H),d.instanceMatrix.setUsage(k),d.frustumCulled=!1,d.castShadow=t===`alta`,d.castShadow&&(d.customDepthMaterial=e.sombra),d.count=0,d.visible=!1,n.add(d))}),g=a(new ee(1.45,1.45).rotateX(-Math.PI*.5)),_=a(new O);_.index=g.index,_.setAttribute(`position`,g.attributes.position),_.setAttribute(`uv`,g.attributes.uv);let v=new Float32Array(192),y=new Float32Array(V);for(let e=0;e<V;e++)y[e]=e*1.37;let x=new ne(v,4);x.setUsage(k),_.setAttribute(`aCentro`,x),_.setAttribute(`aFase`,new ne(y,1)),_.instanceCount=V;let C=a(new w({uniforms:{...e.uniforms},vertexShader:`
        ${R}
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
      `,transparent:!0,depthWrite:!1,side:2})),E=new s(_,C);E.frustumCulled=!1,E.renderOrder=3,n.add(E);let D=new r,te=new f,A=new b,j=new N,M=new f,P=0;return{grupo:n,puntos:n,listo:h,poner:e=>{for(let t=0;t<e.length;t++){let n=e[t],r=c;c=(c+1)%V;let i=o[r];i.x=n.x,i.y=n.y,i.s=n.s,i.activa=!0,i.toma=-1}},recoger:(e,t,n,r,i)=>{for(let a=0;a<V;a++){let s=o[a];!s.activa||Math.abs(s.s-n)>2.4||Math.hypot(s.x-e,s.y-t)>r||(s.activa=!1,s.toma=0,i(s.x,s.y))}},actualizar:(t,n,r,i)=>{P+=t;let a=e.s,s=0,c=0;for(let e=0;e<V;e++){let i=o[e];if(!i.activa&&i.toma<0){v[e*4+3]=0;continue}if(i.toma>=0&&(i.toma+=t/.42,i.toma>=1)){i.toma=-1,v[e*4+3]=0;continue}let l=i.s-a;if(!(i.toma>=0||l>-10&&l<126)){v[e*4+3]=0;continue}let f=Math.sin(P*2.6+i.fase)*.16,m=i.x,h=i.y+.36+f,g=-l,_=1.38,y=(1-Math.max(0,Math.min(1,(l-86)/36)))*.92;if(i.toma>=0){let e=i.toma,t=e*e;m=p.lerp(m,n,t),h=p.lerp(h,r+.95,t),g=p.lerp(g,-.4,t);let a=e*9.5+i.fase,o=1.3*Math.sin(e*Math.PI);m+=Math.cos(a)*o,h+=Math.sin(a)*o*.65,_*=1-e*.65,y*=1-e}te.set(m,h,g),A.setFromEuler(j.set(.18*Math.sin(P*1.9+i.fase),P*2.1+i.fase,0,`YXZ`)),M.setScalar(_),D.compose(te,A,M),i.esCaracol?d&&c<H&&d.setMatrixAt(c++,D):u&&s<H&&u.setMatrixAt(s++,D),v[e*4]=m,v[e*4+1]=h-.18,v[e*4+2]=g,v[e*4+3]=y}u&&(u.count=s,u.visible=s>0,s>0&&(u.instanceMatrix.needsUpdate=!0)),d&&(d.count=c,d.visible=c>0,c>0&&(d.instanceMatrix.needsUpdate=!0)),E.visible=s+c>0,E.visible&&(x.needsUpdate=!0)},disponer:()=>{m=!1,u?.dispose(),d?.dispose();for(let e of i)e.dispose()}}}var U=180,W=24,G=400;function Ce(e,t){let n=z(22.5,31.5,-e),r=z(32,62,-e)*(2.6+.95*Math.sin(t*.042+e*.08)+.45*Math.cos(t*.095));return-.78*(1-n)+n*.42+r}var we=`
float alturaPlaya(float x, float sAbs) {
  float tierra = smoothstep(22.5, 31.5, -x);
  float duna = smoothstep(32.0, 62.0, -x) * (2.6 + 0.95 * sin(sAbs * 0.042 + x * 0.08) + 0.45 * cos(sAbs * 0.095));
  float bajo = -0.78 * (1.0 - tierra);
  return bajo + tierra * 0.42 + duna;
}
`;function K(e,t,n=0){let r=e.index?e.toNonIndexed():e,i=new l(t),a=r.attributes.position.count,o=new Float32Array(a*3),s=new Float32Array(a).fill(n);for(let e=0;e<a;e++)i.toArray(o,e*3);return r.setAttribute(`color`,new u(o,3)),r.setAttribute(`aBrazo`,new u(s,1)),r.deleteAttribute(`uv`),r}function Te(){let e=[],t=(t,n,r,i,a)=>{t.translate(r,i,a);let o=K(t,n);t.dispose(),e.push(o)};for(let e of[-1.45,1.45])for(let n of[-1.45,1.45])t(new y(.11,.13,2.75,7),`#8c5a32`,e,1.35,n);t(new o(3.15,.14,.72),`#b87d44`,0,1.15,1.25),t(new o(3,1.02,.48),`#a06a38`,0,.56,1.25),t(new c(2.85,1.65,10),`#d9b568`,0,3.35,0),t(new c(2.35,1.15,10),`#c8a052`,0,3.72,0),t(new y(.16,.24,.35,8),`#7a4d28`,0,4.3,0);let n=B(e,!1);for(let t of e)t.dispose();return n.computeVertexNormals(),n}function Ee(){let e=[],t=(t,n,r,i,a,o=0,s=0,c=0)=>{o&&t.rotateX(o),s&&t.rotateY(s),c&&t.rotateZ(c),t.translate(r,i,a);let l=K(t,n);t.dispose(),e.push(l)},n=new y(.76,.48,3.8,10,1,!1);n.scale(1.12,1,.62),t(n,`#ffffff`,0,.46,0,Math.PI*.5),t(new c(.68,1.05,8),`#ffffff`,0,.52,-2.32,-Math.PI*.5),t(new o(1.48,.08,.34),`#d8a668`,0,.72,-.7),t(new o(1.52,.08,.34),`#d8a668`,0,.72,.55),t(new o(1.32,.08,.42),`#d8a668`,0,.72,1.5);let r=B(e,!1);for(let t of e)t.dispose();return r.computeVertexNormals(),r}function De(){let e=[],t=(t,n,r,i,a,o=0,s=0)=>{o&&t.rotateZ(o),t.translate(r,i,a);let c=K(t,n,s);t.dispose(),e.push(c)};t(new y(.08,.075,.64,7),`#c98e62`,-.13,.32,0),t(new y(.08,.075,.64,7),`#c98e62`,.13,.32,0),t(new y(.24,.25,.34,9),`#2f5f9e`,0,.74,0),t(new y(.22,.25,.58,10),`#ffffff`,0,1.18,0),t(new re(.21,10,8),`#d49a6a`,0,1.66,0),t(new y(.36,.38,.04,12),`#e8cb82`,0,1.82,0),t(new y(.18,.22,.14,10),`#e8cb82`,0,1.89,0),t(new y(.225,.225,.04,10),`#d9483b`,0,1.85,0),t(new y(.06,.055,.48,7),`#d49a6a`,-.32,1.14,0,.28,0),t(new y(.06,.055,.56,7),`#d49a6a`,.34,1.58,0,-.45,1);let n=B(e,!1);for(let t of e)t.dispose();return n.computeVertexNormals(),n}function Oe(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${a.call(e)}|costa-${n}-${t}-${r}`,e.onBeforeCompile=(n,a)=>{i.call(e,n,a);let o=r===`vecino`?`attribute vec3 aTono;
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
float adelanteC = mod(aInst.y - uS + ${W}.0, ${t}.0) - ${W}.0;
float sAbsC = uS + adelanteC;
float visibleC = 1.0 - smoothstep(${Math.min(148,t-W-22)}.0, ${Math.min(182,t-W)}.0, adelanteC);
float escC = aInst.z * visibleC * step(-${W}.0, adelanteC);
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
          diffuseColor.rgb = mix(diffuseColor.rgb, vTonoC, esBlanco);`))},e.needsUpdate=!0,e}function ke(e,t,n){let r=new O;e.index&&r.setIndex(new u(e.index.array,1));for(let t of[`position`,`normal`,`uv`,`color`,`aBrazo`]){let n=e.attributes[t];n instanceof u&&r.setAttribute(t,new u(n.array,n.itemSize,n.normalized))}return r.setAttribute(`aInst`,new ne(t,4)),n&&r.setAttribute(`aTono`,new ne(n,3)),r.instanceCount=t.length/4,r}function q(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=.9+.08*Math.sin(t/64*Math.PI*12+Math.sin(n/64*Math.PI*4)),i=(t*64+n)*4;e[i]=Math.round(240*r),e[i+1]=Math.round(214*r),e[i+2]=Math.round(166*r),e[i+3]=255}let t=new m(e,64,64,x);return t.colorSpace=M,t.wrapS=t.wrapT=C,t.needsUpdate=!0,t}function J(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.round((.5+.5*Math.sin(n/64*Math.PI*8)*Math.cos(t/64*Math.PI*8))*255),i=(t*64+n)*4;e[i]=r,e[i+1]=r,e[i+2]=r,e[i+3]=255}let t=new m(e,64,64,x);return t.wrapS=t.wrapT=C,t.needsUpdate=!0,t}function Ae(e,n,r){let i=new S,a=[],o=e=>(a.push(e),e),f=r,p=!0,m=o(new g),h=new Float32Array(5355),v=0;for(let e=0;e<=84;e++){let t=W-e/84*210;for(let e=0;e<=20;e++){let n=-76+e/20*55;h[v++]=n,h[v++]=0,h[v++]=t}}let y=new Uint32Array(10080),b=0;for(let e=0;e<84;e++)for(let t=0;t<20;t++){let n=e*21+t,r=n+1,i=n+20+1,a=i+1;y[b++]=n,y[b++]=r,y[b++]=i,y[b++]=r,y[b++]=a,y[b++]=i}m.setAttribute(`position`,new u(h,3)),m.setIndex(new u(y,1));let x=o(q()),ee=o(J()),T={value:x},E={value:ee},O=new t,te=(e,t,n)=>new Promise(r=>{let i=O.load(D(e),e=>{p?(n&&(e.colorSpace=M),e.wrapS=e.wrapT=C,e.anisotropy=f===`baja`?1:4,o(e),t.value=e,r()):(e.dispose(),r())},void 0,()=>{i.dispose(),r()})}),k=o(new w({uniforms:{...e.uniforms,uTexArena:T,uTexEspuma:E,uArenaSeca:{value:new l(n.arena.seca)},uArenaMojada:{value:new l(n.arena.mojada)},uVeg:{value:new l(n.arena.vegetacion)},uEspuma:{value:new l(n.agua.espuma)},uNiebla:{value:new l(n.colores.niebla)}},vertexShader:`
        ${R}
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
      `,transparent:!0})),A=new s(m,k);A.frustumCulled=!1,A.renderOrder=-3,i.add(A);let j=o(Oe(he(e,{roughness:.76}),U,`fijo`,`fijo`)),ne=o(Oe(he(e,{roughness:.74,side:2}),U,`palma`,`palma`)),N=o(Oe(he(e,{roughness:.6}),U,`bote`,`tinte`)),re=o(Oe(he(e,{roughness:.72}),U,`vecino`,`vecino`)),ie=o(Oe(he(e,{roughness:.7}),G,`faro`,`fijo`)),F=(t,n,r)=>o(Oe(e.doblar(new _({depthPacking:P})),t,`s-${n}`,r)),I=F(U,`fijo`,`fijo`),ae=F(U,`palma`,`palma`),oe=F(G,`faro`,`fijo`),L=[],se=(e,t)=>t===`alta`?e[0]:t===`media`?e[1]:e[2],ce=(e,t,n,r,a,c)=>{let l=o(ke(e,t,c)),u=new s(l,n);u.frustumCulled=!1,u.receiveShadow=!0,u.castShadow=!!r&&f!==`baja`,r&&(u.customDepthMaterial=r);let d=t.length/4;l.instanceCount=Math.min(d,se(a,f)),L.push({geo:l,malla:u,total:d,cuentas:a,sombra:!!r}),i.add(u)},le=me(6143+n.id.length*97),ue=(e,t,n,r,i,a)=>{let o=new Float32Array(e*4);for(let s=0;s<e;s++){let c=(s+.15+le()*.7)/e*U,l=-(t+le()*(n-t)),u=r+le()*(i-r),d=a?Math.PI*.5+(le()-.5)*.65:le()*Math.PI*2;o[s*4]=l,o[s*4+1]=c,o[s*4+2]=u,o[s*4+3]=d}return o};ce(o(Te()),ue(5,35,49,1.05,1.25,!0),j,I,[5,4,2]);let de=o(Ee()),fe=[`#e64b3c`,`#1fa6b8`,`#f5b82e`,`#2f72d4`,`#ff7b47`,`#3cb371`],pe=new Float32Array(18),z=new l;for(let e=0;e<6;e++)z.set(fe[e%fe.length]).toArray(pe,e*3);ce(de,ue(6,27.5,33.5,.95,1.15,!0),N,null,[6,4,2],pe);let B=o(De()),ve=[`#ff6b6b`,`#ffd166`,`#2ec4b6`,`#8a5fd0`,`#ff8c42`,`#4ea8de`,`#f278a8`,`#52b788`],ye=new Float32Array(24);for(let e=0;e<8;e++)z.set(ve[e%ve.length]).toArray(ye,e*3);ce(B,ue(8,28,37.5,1.05,1.22,!0),re,null,[8,5,3],ye);let be=n.id===`atardecer`,xe=-34.5,V=o(new c(4.2,26,16,6,!0));V.translate(0,-13,0);let H=new Float32Array(V.attributes.position.count*3);for(let e=0;e<V.attributes.position.count;e++)H.fill(Math.max(0,1+V.attributes.position.getY(e)/26)**1.6,e*3,e*3+3);V.setAttribute(`color`,new u(H,3)),V.rotateX(Math.PI*.5);let Se=o(e.doblar(new d({color:`#ffe08a`,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:2,side:2}))),K=new s(V,Se);K.frustumCulled=!1,K.renderOrder=7,i.add(K);let Ae=ge(_e).then(e=>{if(!p)return;let t=e.get(`palmera_playa`);t&&ce(t,ue(16,30,58,1.05,1.55,!1),ne,ae,[16,9,4]);let n=e.get(`castillo_arena`);n&&ce(n,ue(4,27.5,32.5,1.1,1.45,!0),j,null,[4,2,1]);let r=e.get(`roca_mar`);r&&ce(r,ue(7,24.5,36.5,.9,1.5,!1),j,I,[7,4,2]);let i=e.get(`faro`);if(i){let e=new Float32Array([xe,115,1.25,.45]);ce(i,e,ie,oe,[1,1,1])}});return{grupo:i,listo:Promise.all([te(`/texturas/mar/arena.webp`,T,!0),te(`/texturas/mar/espuma.webp`,E,!1),Ae]).then(()=>void 0),actualizar:(e,t,n)=>{let r=((115-t+W)%G+G)%G-W,i=be&&r>-24&&r<175&&f!==`baja`;if(K.visible=i,i){let e=Ce(xe,t+r)+14;K.position.set(xe,e,-r),K.rotation.y=n*.85}},cambiarCalidad:e=>{f=e;for(let t=0;t<L.length;t++){let n=L[t];n.malla.castShadow=n.sombra&&e!==`baja`,n.geo.instanceCount=Math.min(n.total,se(n.cuentas,e))}let t=e===`baja`?1:4;T.value.anisotropy=t,E.value.anisotropy=t},disponer:()=>{p=!1;for(let e of a)e.dispose()}}}var je=12,Y=6,Me=6,Ne=4,X=20,Pe=7,Fe=3,Z=140;function Ie(e,t,n,r,i={}){let a=he(e,i),o=a.onBeforeCompile,s=a.customProgramCacheKey;return a.customProgramCacheKey=()=>`${s.call(a)}|fauna-${t}`,a.onBeforeCompile=(e,t)=>{o.call(a,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${n}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${r}`)},a}function Le(e){let{camino:t,mar:n,calidad:i}=e,a=e.calmado??!1,o=new S,c=[],l=e=>(c.push(e),e),d=new r,m=new f,h=new f,_=new b,v=new N,y=l(Ie(t,`cetaceo`,`attribute vec3 aOnda;`,`float cola = smoothstep(-0.7, 1.25, position.z);
       float onda = sin(position.z * 2.5 - uTiempo * aOnda.y + aOnda.x) * aOnda.z;
       transformed.y += onda * cola;
       transformed.x += onda * 0.18 * cola;`,{roughness:.42,metalness:.05})),x=l(Ie(t,`ballena`,``,`float colaB = smoothstep(-2.5, 5.5, position.z);
       transformed.y += sin(position.z * 0.55 - uTiempo * 2.2) * 0.34 * colaB;`,{roughness:.46,metalness:.04})),C=l(Ie(t,`tortuga`,`attribute vec3 aOnda;`,`float aletaT = max(0.0, abs(position.x) - 0.26);
       float rema = sin(uTiempo * aOnda.y + aOnda.x);
       transformed.y += aletaT * rema * 0.48;
       transformed.z += aletaT * cos(uTiempo * aOnda.y + aOnda.x) * 0.16;`,{roughness:.54})),ee=l(Ie(t,`manta`,`attribute vec3 aOnda;`,`float alaM = max(0.0, abs(position.x) - 0.18);
       transformed.y += alaM * sin(uTiempo * aOnda.y - abs(position.x) * 2.1 + aOnda.x) * 0.34;`,{roughness:.48})),E=l(Ie(t,`pez`,`attribute vec3 aOnda;`,`float alaP = max(0.0, abs(position.x) - 0.04);
       transformed.y += alaP * sin(uTiempo * 22.0 + aOnda.x) * 0.22;`,{roughness:.28,metalness:.22})),D=l(Ie(t,`pelicano`,`attribute vec3 aOnda;`,`float alaA = max(0.0, abs(position.x) - 0.16);
       float bate = sin(uTiempo * aOnda.y + aOnda.x);
       transformed.y += alaA * (bate * 0.46 + 0.06) - alaA * alaA * bate * 0.12;`,{roughness:.72})),O=l(he(t,{roughness:.65,side:2})),A=null,j=null,M=null,P=null,re=null,ie=null,F=null,I=me(9127),ae=(e,n,r,a,s,c,u)=>{let d=l(e.clone());if(a){let e=new Float32Array(r*3);for(let t=0;t<r;t++)e[t*3]=I()*Math.PI*2,e[t*3+1]=c*(.88+I()*.24),e[t*3+2]=u;d.setAttribute(`aOnda`,new ne(e,3))}let f=new T(d,n,r);return f.instanceMatrix.setUsage(k),f.frustumCulled=!1,f.castShadow=s&&i!==`baja`,f.receiveShadow=!1,f.castShadow&&(f.customDepthMaterial=t.sombra),f.count=0,f.visible=!1,o.add(f),f},oe=!0,L=ge(_e).then(e=>{if(!oe)return;let n=e.get(`delfin`);n&&(A=ae(n,y,je,!0,!0,7.2,.26));let r=e.get(`ballena`);r&&(j=new s(r,x),j.frustumCulled=!1,j.visible=!1,j.castShadow=i===`alta`,j.castShadow&&(j.customDepthMaterial=t.sombra),o.add(j));let a=e.get(`tortuga`);a&&(M=ae(a,C,Me,!0,!1,2.8,1));let c=e.get(`mantarraya`);c&&(P=ae(c,ee,Ne,!0,!1,3.2,1));let l=e.get(`pez_volador`);l&&(re=ae(l,E,X,!0,!1,20,1));let u=e.get(`pelicano`);u&&(ie=ae(u,D,Pe,!0,i===`alta`,5.2,1));let d=e.get(`velero`);d&&(F=ae(d,O,Fe,!1,i!==`baja`,0,0))}),se=new Float32Array(420),ce=new Float32Array(Z),le=new Float32Array(Z),ue=new Float32Array(Z),de=new Float32Array(Z),fe=new Float32Array(Z),pe=new Float32Array(Z),B=new Float32Array(Z),ve=0,ye=0,be=l(new g),xe=new u(se,3),V=new u(pe,1),H=new u(B,1);xe.setUsage(k),V.setUsage(k),H.setUsage(k),be.setAttribute(`position`,xe),be.setAttribute(`aTam`,V),be.setAttribute(`aOpac`,H);let Se=l(new w({uniforms:{...t.uniforms},vertexShader:`
        ${R}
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
      `,transparent:!0,depthWrite:!1})),U=new te(be,Se);U.frustumCulled=!1,U.renderOrder=6,U.visible=!1,o.add(U);let W=(e,t,n,r,i,a,o,s)=>{let c=ve;ve=(ve+1)%Z,de[c]<=0&&ye++,se[c*3]=e,se[c*3+1]=t,se[c*3+2]=n,ce[c]=r,le[c]=i,ue[c]=a,de[c]=o,fe[c]=o,pe[c]=s,B[c]=.86,U.visible=!0},G=[],Ce=0,we=!1,K=-1,Te=!1,Ee=0,De=0,Oe=!1,ke=Array.from({length:5},(e,t)=>({fase:t*1.15,enSalto:!1,tSalto:0,voltereta:t%2==0,salpicoSalida:!1,salpicoEntrada:!1,xActual:0})),q=Array.from({length:Y},(e,t)=>({fase:t*1.4,enSalto:!1,tSalto:0,voltereta:t%2==0,salpicoSalida:!1,salpicoEntrada:!1,xActual:(t%2==0?-1:1)*(5.6+Math.floor(t/2)*1.3)})),J=Array.from({length:X},(e,t)=>({dx:-5+t%5*2.6+(I()-.5)*1.2,dz:-4-Math.floor(t/5)*4.2+(I()-.5)*1.8,fase:I()*3.8,vel:10.5+I()*4.2,alto:.45+I()*.95})),Ae=!1,Le=0,Re=!1,Q=!1;return{grupo:o,listo:L,poner:e=>{G.length=0;for(let t=0;t<e.length;t++)G.push({tipo:e[t].tipo,s:e[t].s,lado:e[t].lado,avisado:!1,t:0});Ae=!1,Re=!1,Q=!1},angosto:e=>{we=e},acompanar:e=>{Ce=Math.max(0,Math.min(Y,Math.floor(e)))},saltoJuntos:()=>{K=0;for(let e=0;e<Y;e++)q[e].salpicoSalida=!1,q[e].salpicoEntrada=!1},celebrarBahia:e=>{if(Te=e,Ee=0,e)for(let e=0;e<Y;e++)q[e].salpicoSalida=!1,q[e].salpicoEntrada=!1},actualizar:(e,t,r,o,s)=>{let c=Oe?t-De:0;Oe=!0,De=t;let l=0,u=0,f=0,g=0,y=0,b=0,x=!1;K>=0&&(K+=e,K>2.6&&(K=-1));let S=Math.min(i===`baja`?3:Y,Ce);for(let i=0;i<S&&l<Y;i++){let s=q[i],c=i%2==0?-1:1,u=Math.floor(i/2),f,g,y,b=0,x=0;if(Te){let t=S>1?i/(S-1)-.5:0,c=o+2.4+t*11.5;s.xActual+=(c-s.xActual)*(1-Math.exp(-3.2*e)),f=-5.5-Math.abs(t)*5.2-i%2*2.2;let l=((r*.55+i*.21)%1+1)%1;if(l<.62){let e=l/.62;!s.salpicoSalida&&e>.05&&(s.salpicoSalida=!0,n.salpicar(s.xActual,f,.8)),!s.salpicoEntrada&&e>.9&&(s.salpicoEntrada=!0,n.salpicar(s.xActual,f,.9)),g=-.25+Math.sin(e*Math.PI)*2.55,y=(.5-e)*1.15,!a&&s.voltereta&&(y-=Math.PI*2*z(.16,.84,e))}else s.salpicoSalida=!1,s.salpicoEntrada=!1,g=-.18+Math.sin(r*3+s.fase)*.25,y=Math.cos(r*3+s.fase)*.2;x=-.5+t*.55}else{let t=o+c*(we?2.6+u*.6:5.2+u*1.45);if(t=p.clamp(t,-14,10.5),s.xActual+=(t-s.xActual)*(1-Math.exp(-3.5*e)),f=(we?7.6:2.4)+u*3.1+Math.sin(r*1.4+s.fase)*.9,g=Math.sin(r*2.6+s.fase)*.34-.14,y=Math.cos(r*2.6+s.fase)*.22,K>=0){let e=K-i*.08,t=1.45;if(e>0&&e<t){let r=e/t;!s.salpicoSalida&&r>.04&&(s.salpicoSalida=!0,n.salpicar(s.xActual,f,.85)),!s.salpicoEntrada&&r>.92&&(s.salpicoEntrada=!0,n.salpicar(s.xActual,f,.95)),g=-.25+Math.sin(r*Math.PI)*2.6,y=(.5-r)*1.15,a||(s.voltereta?y-=Math.PI*2*z(.15,.85,r):b=c*Math.PI*2*z(.12,.88,r))}}else s.salpicoSalida=!1,s.salpicoEntrada=!1}let C=n.altura(s.xActual,t+f,r);m.set(s.xActual,C+g,-f),_.setFromEuler(v.set(y,x,b,`YXZ`)),h.setScalar(1),d.compose(m,_,h),A?.setMatrixAt(l++,d)}if(Te&&j){x=!0;let i=o+8.6,s=n.altura(i,t+-15.5,r),c=Math.sin(r*2.3)*(a?.1:.24);Ee+=e;let l=z(3.2,5.4,Ee);j.visible=l>0,j.position.set(i,s-1.55-9*(1-l)+Math.sin(r*1.3)*.28,15.5),j.rotation.set(-1.32,-.58,c,`YXZ`)}for(let c=0;c<G.length;c++){let S=G[c],C=S.s-t;if(!(C<168&&C>-36))continue;let ee=S.tipo===`ballena`?75:S.tipo===`pelicanos`||S.tipo===`veleros`?48:28;if(!S.avisado&&C<ee&&(S.avisado=!0,s(S.tipo)),S.avisado&&(S.t+=e),S.tipo===`delfines`&&A){let e=i===`baja`?3:5;for(let i=0;i<e&&l<Y;i++){let e=ke[i],s=i%3==0?-S.lado:S.lado,c=o+s*(5.4+i%3*1.4);Math.abs(c-o)<4.5&&(c=o+s*4.8),c=p.clamp(c,-15,11);let u=C+(i-2)*3.4,f=n.altura(c,t+u,r),g=((r*.42+e.fase*.25)%1+1)%1,y=g<.56,b,x,ee=0;if(y){let t=g/.56;e.enSalto||(e.enSalto=!0,e.salpicoSalida=!1,e.salpicoEntrada=!1),!e.salpicoSalida&&t>.05&&u>-4&&u<55&&(e.salpicoSalida=!0,n.salpicar(c,u,.85)),!e.salpicoEntrada&&t>.9&&u>-4&&u<55&&(e.salpicoEntrada=!0,n.salpicar(c,u,.95)),b=-.35+Math.sin(t*Math.PI)*2.6,x=(.5-t)*1.25,a||(e.voltereta?x-=Math.PI*2*z(.15,.86,t):ee=s*Math.PI*2*z(.12,.88,t))}else{e.enSalto=!1;let t=(g-.56)/.44;b=-.22+Math.sin(t*Math.PI*2)*.32,x=Math.cos(t*Math.PI*2)*.24}m.set(c,f+b,-u),_.setFromEuler(v.set(x,0,ee,`YXZ`)),h.setScalar(1.04),d.compose(m,_,h),A.setMatrixAt(l++,d)}}else if(S.tipo===`ballena`&&j&&!x){x=!0;let a=S.lado>0?28:-16,o=C,s=n.altura(a,t+o,r),c=S.avisado&&S.t>0?S.t%9.2:r%9.2;if(c<1.5){if(Ae=!1,j.visible=!0,j.position.set(a,s-1.05+Math.sin(c*2.1)*.25,-o),j.rotation.set(.08,S.lado>0?.55:-.55,0,`YXZ`),Le-=e,Le<=0){Le=.045;for(let e=0;e<3;e++)W(a+(Math.random()-.5)*.6,s+1.5,-o-2.6+(Math.random()-.5)*.6,(Math.random()-.5)*1.8,8.5+Math.random()*3.5,(Math.random()-.5)*1.8,.85+Math.random()*.35,.85+Math.random()*.65)}}else if(c<5){let e=(c-1.5)/3.5,t=Math.sin(e*Math.PI);j.visible=!0,j.position.set(a,s-2.6+t*11.4,-o+(e-.5)*4.5);let r=p.lerp(.88,-.78,z(.05,.95,e)),l=S.lado*z(.18,.78,e)*1.45;if(j.rotation.set(r,S.lado>0?.65:-.65,l,`YXZ`),!Ae&&e>.9){Ae=!0,n.salpicar(a,o,2.4);let e=i===`baja`?28:54;for(let t=0;t<e;t++){let n=t/e*Math.PI*2+Math.random()*.25,r=3.2+Math.random()*3.8;W(a+Math.cos(n)*r,s+.5,-o+Math.sin(n)*r,Math.cos(n)*(3.5+Math.random()*3.5),7.2+Math.random()*6.5,Math.sin(n)*(3.5+Math.random()*3.5),1.05+Math.random()*.55,1.3+Math.random()*1.1)}}}else if(c<7.8){let e=(c-5)/2.8,t=Math.sin(e*Math.PI);j.visible=!0,j.position.set(a,s-5.8+t*4.5,-o-1.5),j.rotation.set(-1.28,S.lado>0?.55:-.55,0,`YXZ`)}else j.visible=!1}else if(S.tipo===`tortugas`&&M){let e=i===`baja`?3:Me;for(let i=0;i<e&&u<Me;i++){let e=S.lado*(3.8+i%3*3.1)-(S.lado>0?4.8:0)+Math.sin(r*.5+i*2.1)*1.1,a=C+(i-2)*3.8,o=n.altura(e,t+a,r);m.set(e,o-.52+Math.sin(r*1.2+i)*.08,-a),_.setFromEuler(v.set(.06,Math.cos(r*.5+i*2.1)*.35,0,`YXZ`)),h.setScalar(1.05+i%2*.15),d.compose(m,_,h),M.setMatrixAt(u++,d)}}else if(S.tipo===`mantas`&&P){let e=i===`baja`?2:Ne;for(let i=0;i<e&&f<Ne;i++){let e=(i===0?S.lado*5.2:-8+i*4.2)+Math.sin(r*.65+i*1.9)*1.4,a=C+(i-1)*5.2,o=n.altura(e,t+a,r),s=-.62+Math.sin(r*1.1+i)*.12,c=.05,l=Math.cos(r*.65+i*1.9)*.14;if(i===0){let t=((r*.34+.2)%1+1)%1;if(t<.48){let r=t/.48;!Re&&r>.06&&a>-4&&a<65&&(Re=!0,n.salpicar(e,a,1.1)),!Q&&r>.88&&a>-4&&a<65&&(Q=!0,n.salpicar(e,a,1.25)),s=-.35+Math.sin(r*Math.PI)*2.35,c=(.45-r)*.85,l=Math.sin(r*Math.PI)*S.lado*.38}else Re=!1,Q=!1}m.set(e,o+s,-a),_.setFromEuler(v.set(c,-l*.4,l,`YXZ`)),h.setScalar(1+(i===0?.15:0)),d.compose(m,_,h),P.setMatrixAt(f++,d)}}else if(S.tipo===`peces`&&re){let e=i===`baja`?12:X;for(let i=0;i<e&&g<X;i++){let e=J[i],a=((r*.55+e.fase)%1+1)%1,o=(a-.5)*19*-S.lado,s=e.dx+o,c=C+e.dz+Math.sin(a*Math.PI)*2.5,l=n.altura(s,t+c,r),u=Math.sin(a*Math.PI);m.set(s,l-.15+u*e.alto,-c);let f=S.lado>0?Math.PI*.44:-Math.PI*.44;_.setFromEuler(v.set((.45-a)*.45,f,0,`YXZ`)),h.setScalar(1.15),d.compose(m,_,h),re.setMatrixAt(g++,d)}}else if(S.tipo===`pelicanos`&&ie){let e=i===`baja`?3:Pe,t=S.lado*7.5+Math.sin(r*.35)*3.5;for(let n=0;n<e&&y<Pe;n++){let e=Math.ceil(n/2),i=n%2==0?1:-1,a=t+(n===0?0:i*e*2.8),o=C-e*2.4,s=7.4+e*.35+Math.sin(r*1.1+n*.7)*.45;m.set(a,s,-o),_.setFromEuler(v.set(.04,Math.PI+Math.cos(r*.35)*.18,Math.sin(r*.8+n)*.08,`YXZ`)),h.setScalar(1.12),d.compose(m,_,h),ie.setMatrixAt(y++,d)}}else if(S.tipo===`veleros`&&F){let e=i===`baja`?2:Fe;for(let i=0;i<e&&b<Fe;i++){let e=S.lado>0?22+i*9.5:-15.5-i*3.4,a=C+(i-1)*14,o=n.altura(e,t+a,r),s=Math.sin(r*1.35+i*2.1)*.085,c=Math.cos(r*1.05+i*1.7)*.11;m.set(e,o-.18,-a),_.setFromEuler(v.set(s,S.lado>0?-.35+i*.22:.42-i*.15,c,`YXZ`)),h.setScalar(1.25+i%2*.2),d.compose(m,_,h),F.setMatrixAt(b++,d)}}}j&&!x&&(j.visible=!1);let C=(e,t)=>{e&&(e.count=t,e.visible=t>0,t>0&&(e.instanceMatrix.needsUpdate=!0))};if(C(A,l),C(M,u),C(P,f),C(re,g),C(ie,y),C(F,b),ye>0){let t=0;for(let n=0;n<Z;n++){if(de[n]<=0)continue;if(de[n]-=e,de[n]<=0){de[n]=0,B[n]=0;continue}t++;let r=1-de[n]/fe[n];le[n]-=11.8*e,se[n*3]+=ce[n]*e,se[n*3+1]+=le[n]*e,se[n*3+2]+=ue[n]*e+c,B[n]=.85*(1-r*r)}ye=t,U.visible=ye>0,xe.needsUpdate=!0,V.needsUpdate=!0,H.needsUpdate=!0}},disponer:()=>{oe=!1,A?.dispose(),M?.dispose(),P?.dispose(),re?.dispose(),ie?.dispose(),F?.dispose();for(let e of c)e.dispose()}}}var Re=6,Q=9,ze=3.6,Be=3.4,Ve=.36,He=120,Ue=new l(`#fff3d6`),We=new l(`#8d9aa3`),Ge=[`#ff6b81`,`#ffd23f`,`#2ec4b6`,`#ffffff`,`#ff9f1c`,`#7ec8ff`];function Ke(){let e=[],t=2.16,n=1.5999999999999996,r=[];for(let e=0;e<=5;e++)r.push(new f(-2.16,e/5*n,0));for(let e=1;e<18;e++){let i=Math.PI-e/18*Math.PI;r.push(new f(Math.cos(i)*t,n+Math.sin(i)*(t-Ve*.15),0))}for(let e=5;e>=0;e--)r.push(new f(t,e/5*n,0));let i=[],a=[],o=[],s=[],c=[],d=new f,p=new f,m=new f(0,0,1),h=new f,_=new l(`#ffffff`),v=0;for(let e=0;e<r.length;e++){e>0&&(v+=r[e].distanceTo(r[e-1])),e===0?d.subVectors(r[1],r[0]).normalize():e===r.length-1?d.subVectors(r[e],r[e-1]).normalize():d.subVectors(r[e+1],r[e-1]).normalize(),p.set(-d.y,d.x,0).normalize();let t=Ve*(1+.055*Math.sin(v*Math.PI*1.45));for(let n=0;n<14;n++){let c=n/14*Math.PI*2,l=Math.cos(c),u=Math.sin(c);h.copy(r[e]).addScaledVector(p,l*t).addScaledVector(m,u*t),i.push(h.x,h.y,h.z),a.push(p.x*l,p.y*l,u),o.push(_.r,_.g,_.b),s.push(v)}if(e<r.length-1)for(let t=0;t<14;t++){let n=(t+1)%14,r=e*14+t,i=e*14+n,a=(e+1)*14+n,o=(e+1)*14+t;c.push(r,i,a,r,a,o)}}let b=new g;b.setAttribute(`position`,new j(i,3)),b.setAttribute(`normal`,new j(a,3)),b.setAttribute(`color`,new j(o,3)),b.setAttribute(`aFranja`,new j(s,1)),b.setIndex(c);let x=b.toNonIndexed();b.dispose(),e.push(x);for(let n of[-1,1]){let r=new y(.46,.54,1.5,12);r.rotateX(Math.PI*.5),r.translate(n*t,.14,0);let i=r.toNonIndexed();r.dispose();let a=i.attributes.position.count,o=new Float32Array(a*3).fill(1),s=new Float32Array(a).fill(.2);i.setAttribute(`color`,new u(o,3)),i.setAttribute(`aFranja`,new u(s,1)),i.deleteAttribute(`uv`),e.push(i)}let S=B(e,!1);for(let t of e)t.dispose();return S}function qe(e){let{camino:t,mar:n,calmado:i}=e,a=new S,o=[],c=e=>(o.push(e),e),d=c(he(t,{roughness:.36,metalness:.04})),m=d.onBeforeCompile,h=d.customProgramCacheKey;d.customProgramCacheKey=()=>`${h.call(d)}|arco-inflable`,d.onBeforeCompile=(e,t)=>{m.call(d,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aTono;
attribute float aFranja;
varying vec3 vTono;
varying float vFranja;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTono = aTono;
vFranja = aFranja;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTono;
varying float vFranja;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float banda = step(0.46, fract(vFranja * 0.72));
        diffuseColor.rgb *= mix(vTono, vec3(1.0, 0.95, 0.84), banda);`)};let _=c(Ke()),v=new ne(new Float32Array(27).fill(1),3);_.setAttribute(`aTono`,v);let y=new T(_,d,Q);y.instanceMatrix.setUsage(k),y.frustumCulled=!1,y.castShadow=e.calidad!==`baja`,y.castShadow&&(y.customDepthMaterial=t.sombra),a.add(y);let x=c(he(t,{roughness:.45})),C=null,E=!0,D=ge(_e).then(e=>{if(!E)return;let t=e.get(`flotador`);t&&(C=new T(t,x,Re),C.instanceMatrix.setUsage(k),C.frustumCulled=!1,a.add(C))}),O=c(new ee(ze*.96,Be*.92,1,1));O.translate(0,-1.564,0);let A=[0,1,2].map(e=>{let n={value:0},r=c(new w({uniforms:{...t.uniforms,uBaja:n,uTono:{value:new l(F[e])}},vertexShader:`
          ${R}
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
        `,transparent:!0,depthWrite:!1,side:2})),i=new s(O,r);return i.frustumCulled=!1,i.visible=!1,i.renderOrder=6,a.add(i),{malla:i,uBaja:n}}),j=ve(e.aniso),M=c(new ee(1,1)),P=j.materiales.map((e,t)=>{let n=new S,r=new s(M,e);r.renderOrder=t===1?13:12;let i=new s(M,j.equis);return i.renderOrder=14,i.visible=!1,n.add(r,i),n.visible=!1,a.add(n),{raiz:n,hoja:r,equis:i,escala:1,sopla:0}}),re=new Float32Array(360),ie=new Float32Array(360),I=new Float32Array(He),ae=new Float32Array(He),oe=new Float32Array(He),L=new Float32Array(He),se=new Float32Array(He),ce=new Float32Array(He),le=new Float32Array(He),ue=0,de=0,fe=c(new g),pe=new u(re,3),me=new u(ie,3),z=new u(ce,1),B=new u(le,1);pe.setUsage(k),me.setUsage(k),z.setUsage(k),B.setUsage(k),fe.setAttribute(`position`,pe),fe.setAttribute(`aColor`,me),fe.setAttribute(`aTam`,z),fe.setAttribute(`aOpac`,B);let ye=c(new w({uniforms:{...t.uniforms},vertexShader:`
        ${R}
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
      `,transparent:!0,depthWrite:!1})),be=new te(fe,ye);be.frustumCulled=!1,be.renderOrder=15,be.visible=!1,a.add(be);let xe=new l,V=(t,r,i,a)=>{n.salpicar(t,i,1.45);let o=e.calidad===`baja`?28:54;for(let e=0;e<o;e++){let n=ue;ue=(ue+1)%He,L[n]<=0&&de++;let o=Math.random()*Math.PI*2,s=1.6+Math.random()*4.2;re[n*3]=t+(Math.random()-.5)*2.4,re[n*3+1]=r+1.5+Math.random()*2.2,re[n*3+2]=-i+(Math.random()-.5)*1.2,I[n]=Math.cos(o)*s,ae[n]=3.2+Math.random()*5.2,oe[n]=Math.sin(o)*s;let c=.85+Math.random()*.75;L[n]=c,se[n]=c,ce[n]=.34+Math.random()*.28,le[n]=.96;let l=e%3==0?`#e6fbff`:e%3==1?a:Ge[e%Ge.length];xe.set(l),ie[n*3]=xe.r,ie[n*3+1]=xe.g,ie[n*3+2]=xe.b}be.visible=!0,pe.needsUpdate=!0,me.needsUpdate=!0,z.needsUpdate=!0,B.needsUpdate=!0},H=Array.from({length:Q},()=>({x:0,y:0,ad:0,esc:1,abre:0,estado:`oculto`,t:0,red:0})),Se=!1,U=.69,W=22,G=null,Ce=null,we=0,K=[],Te=0,Ee=null,De=0,Oe=!1,ke=e=>Se?{x:(e-1)*5.7,adOff:e===1?-.6:.6,yOff:e===1?.45:0,e:.84}:{x:(e-1)*7.5,adOff:e===1?-.6:.4,yOff:0,e:1},q=()=>Se?5.4:6.8,J=()=>{for(let e=0;e<3;e++)xe.set(F[e]),K.includes(e)&&xe.lerp(We,.76),xe.lerp(Ue,.06).toArray(v.array,e*3);v.needsUpdate=!0};J();let Ae=new r,je=new f,Y=new b,Me=new N,Ne=new f,X=new r().makeScale(0,0,0),Pe=new f,Fe=new f;return{grupo:a,listo:D,poner:(e,t,n)=>{K=t,U=j.poner(e,t,n),J()},entrar:e=>{Se=e,Ce=null,we=0,G=null;for(let e=0;e<3;e++){let t=H[e],n=ke(e);t.estado=`entra`,t.t=-e*.14,t.esc=n.e,t.abre=0,t.x=n.x*1.25,t.ad=W+n.adOff+52,t.red=+!!K.includes(e),P[e].sopla=0,P[e].escala=.72}},marcar:e=>{G=e},abrir:(e,t)=>{H[e].abre=t},acierto:e=>{let t=H[e];P[e].sopla=1,V(t.x,t.y,t.ad,F[e]);let n=3+Te%Re;Te++;let r=H[n];r.estado=`desfila`,r.t=0,r.x=t.x,r.y=t.y,r.ad=Math.max(12,t.ad),r.esc=t.esc;for(let t=0;t<3;t++)t!==e&&H[t].estado!==`oculto`&&(H[t].estado=`sale`,H[t].t=0);G=null},error:e=>{H[e].estado=`no`,H[e].t=0,Ce=null,we=0,H[e].abre=0,G=null},salir:()=>{for(let e=0;e<3;e++)H[e].estado!==`oculto`&&(H[e].estado=`oculto`),A[e].malla.visible=!1;Ce=null,we=0},acompanar:(e,t,n)=>{W=e,Ce=t,we=n},centro:(e,t)=>t.set(H[e].x,H[e].y+Be*.5*H[e].esc,H[e].ad),tope:()=>{let e=q()*U,t=Math.max(H[0].y,H[1].y,H[2].y,.4),n=Se?.84:1,r=Se?.45:0;return t+3.65*n+e*.95+r+.25},enPantalla:(e,n,r,i)=>{let a=q(),o=a*U;for(let s=0;s<3;s++){let c=H[s];if(c.estado===`oculto`||c.estado===`sale`){i(s,0,0,0,0);continue}let l=Math.max(ze*.55*c.esc,a*.5),u=c.y+3.65*c.esc+o*.95+ke(s).yOff;if(t.aMundo(c.x-l,u,c.ad,Pe).project(e),t.aMundo(c.x+l,c.y,c.ad,Fe).project(e),Pe.z>1||Fe.z>1){i(s,0,0,0,0);continue}let d=(Pe.x+1)*.5*n,f=(Fe.x+1)*.5*n,p=(1-Pe.y)*.5*r,m=(1-Fe.y)*.5*r;i(s,Math.min(d,f),Math.min(p,m),Math.abs(f-d),Math.abs(m-p))}},reunir:e=>{Ee=e},ocultar:()=>{for(let e of H)e.estado=`oculto`;for(let e of A)e.malla.visible=!1;Te=0,Ee=null},actualizar:(e,r,a)=>{let o=t.s,s=Oe?o-De:0;Oe=!0,De=o;let c=0,l=0;for(let s=0;s<Q;s++){let u=H[s];if(u.estado===`oculto`){y.setMatrixAt(s,X),s<3?(P[s].raiz.visible=!1,A[s].malla.visible=!1):C?.setMatrixAt(s-3,X);continue}u.t+=e;let d=s*1.8,f=i?.4:1,m=Math.sin(a*1.45+d)*.065*f,h=Math.cos(a*1.1+d)*.045*f;if(s<3){let i=ke(s),l=W+i.adOff-(Ce===s?we:0);if(u.estado===`entra`){let e=Math.min(1,Math.max(0,u.t/1.25)),t=1-(1-e)**3;u.x=i.x*(1.25-.25*t),u.ad=l+(1-t)*52,e>=1&&(u.estado=`quieto`)}else if(u.estado===`sale`)u.ad+=14*e,u.x+=Math.sign(i.x||1)*5*e,u.t>2&&(u.estado=`oculto`);else{let t=1-Math.exp(-6.5*e);u.x+=(i.x-u.x)*t,u.ad=l,u.estado===`no`&&(h+=Math.sin(u.t*12.5)*.16*Math.max(0,1-u.t/1.15)*f,u.t>1.25&&(u.estado=`quieto`))}u.esc+=(i.e-u.esc)*(1-Math.exp(-7*e));let g=o+u.ad,_=n.altura(u.x,g,a),v=n.pendiente(u.x,g,a),b=u.estado===`sale`?Math.min(4.2,u.t*2.6):0;u.y=_+Math.sin(a*2.1+d)*.14*f-b;let x=G===s?1.06:1,S=p.lerp(u.esc,u.esc*1.18,u.abre)*x,C=u.esc*x,ee=Math.atan(v)*.55+h;je.set(u.x,u.y-.12,-u.ad),Je(Y,Me.set(m,0,ee,`YXZ`)),Ne.set(S,C,u.esc),Ae.compose(je,Y,Ne),y.setMatrixAt(s,Ae),c=Math.max(c,s+1);let w=K.includes(s),T=w||u.estado===`no`?1:0;u.red+=(T-u.red)*(1-Math.exp(-6.5*e));let E=A[s];E.uBaja.value=u.red,E.malla.visible=u.red>.03&&u.ad>1.5,E.malla.visible&&(E.malla.position.set(u.x,u.y+3.28*C,-u.ad),E.malla.rotation.set(m,0,ee,`YXZ`),E.malla.scale.set(S,C,1));let D=P[s];D.sopla>0&&(D.sopla+=e/.36,D.sopla>=2&&(D.sopla=0));let O=D.sopla>0?D.sopla-1:0,te=(w?.9:G===s?1.1:1)*(u.estado===`sale`?.78:1);D.escala+=(te-D.escala)*(1-Math.exp(-10*e));let k=q(),M=k*U;if(D.raiz.visible=u.ad>1.8&&O<1&&u.estado!==`oculto`,D.raiz.visible){let e=u.y+3.65*C+M*.45+i.yOff;t.aMundo(u.x,e,u.ad-.35,Pe),D.raiz.position.copy(Pe),D.raiz.quaternion.copy(r.quaternion),D.raiz.rotateZ(w?h*1.4-.06:h*.8),D.raiz.scale.setScalar(D.escala*(1+O*.85)),D.hoja.scale.set(k,M,1),D.equis.scale.setScalar(k*.25),D.equis.position.set(k*.45,M*.42,.03);let n=u.estado===`sale`?Math.max(0,1-u.t*1.5):1-O;j.materiales[s].opacity=n,D.equis.visible=w&&n>.5}}else{let t=s-3,r=t%2?1:-1,i=Math.floor(t/2),c=Ee===null?r*(13+i*4.5):(t-(Math.min(Te,Re)-1)*.5)*4.6,f=Ee===null?58+i*14:Ee+Math.abs(c)*.25,p=1-Math.exp(-(Ee===null?1.1:1.7)*e);u.x+=(c-u.x)*p,u.ad+=(f-u.ad)*p,u.y=n.altura(u.x,o+u.ad,a)+Math.sin(a*2+d)*.14,u.esc+=(.85-u.esc)*p,y.setMatrixAt(s,X),C&&(je.set(u.x,u.y-.1,-u.ad),Je(Y,Me.set(m,a*.5+d,h,`YXZ`)),Ne.setScalar(u.esc*1.15),Ae.compose(je,Y,Ne),C.setMatrixAt(t,Ae),l=Math.max(l,t+1))}}if(y.count=c,y.visible=c>0,c>0&&(y.instanceMatrix.needsUpdate=!0),C&&(C.count=l,C.visible=l>0,l>0&&(C.instanceMatrix.needsUpdate=!0)),de>0){let t=0;for(let n=0;n<He;n++){if(L[n]<=0)continue;if(L[n]-=e,L[n]<=0){L[n]=0,le[n]=0;continue}t++;let r=1-L[n]/se[n];ae[n]-=9.8*e,re[n*3]+=I[n]*e,re[n*3+1]+=ae[n]*e,re[n*3+2]+=oe[n]*e+s,le[n]=.96*(1-r*r)}de=t,be.visible=de>0,pe.needsUpdate=!0,B.needsUpdate=!0}},disponer:()=>{E=!1,y.dispose(),C?.dispose(),j.disponer();for(let e of o)e.dispose()}}}function Je(e,t){e.setFromEuler(t)}var Ye=8,Xe=44,Ze=2.5,Qe=16,$e=180,et=48;function tt(){let t=new Uint8Array(65536),r=new Float32Array(16384);for(let e=0;e<128;e++){let t=e/128*Math.PI*2;for(let n=0;n<128;n++){let i=n/128*Math.PI*2;r[e*128+n]=.44*Math.sin(3*i+2*t+.4*Math.sin(i-2*t))+.3*Math.sin(5*i-3*t+1.2)+.16*Math.sin(8*i+5*t+2.4)+.1*Math.cos(11*i-7*t)}}for(let e=0;e<128;e++){let n=(e-1+128)%128,i=(e+1)%128;for(let a=0;a<128;a++){let o=(a-1+128)%128,s=(a+1)%128,c=(r[e*128+s]-r[e*128+o])*.48,l=(r[i*128+a]-r[n*128+a])*.48,u=Math.hypot(c,l,1),d=(e*128+a)*4;t[d]=Math.round((-c/u*.5+.5)*255),t[d+1]=Math.round((-l/u*.5+.5)*255),t[d+2]=Math.round((1/u*.5+.5)*255),t[d+3]=255}}let i=new m(t,128,128,x);return i.wrapS=i.wrapT=C,i.minFilter=e,i.magFilter=n,i.generateMipmaps=!0,i.needsUpdate=!0,i}function nt(){let t=new Uint8Array(65536),r=me(211),i=[];for(let e=0;e<42;e++)i.push([r()*128,r()*128]);for(let e=0;e<128;e++)for(let n=0;n<128;n++){let r=1e9,a=1e9,o=n+Math.sin(e/128*Math.PI*4)*3.5,s=e+Math.cos(n/128*Math.PI*4)*3.5;for(let e=0;e<i.length;e++){let t=Math.abs(o-i[e][0])%128,n=Math.abs(s-i[e][1])%128;t>64&&(t=128-t),n>64&&(n=128-n);let c=Math.hypot(t,n);c<r?(a=r,r=c):c<a&&(a=c)}let c=Math.exp(-(((a-r)/3.4)**1.6)),l=Math.exp(-((Math.abs(r-7.5)/1.4)**2))*.45,u=Math.round(Math.min(1,c+l)*255),d=(e*128+n)*4;t[d]=u,t[d+1]=u,t[d+2]=u,t[d+3]=255}let a=new m(t,128,128,x);return a.wrapS=a.wrapT=C,a.minFilter=e,a.magFilter=n,a.generateMipmaps=!0,a.needsUpdate=!0,a}function rt(){let t=new Uint8Array(65536);for(let e=0;e<128;e++){let n=e/128*Math.PI*2;for(let r=0;r<128;r++){let i=r/128*Math.PI*2,a=Math.sin(n*9+Math.sin(i*2)*1.4)*.5+.5,o=Math.sin(i*17+n*13)*Math.cos(i*23-n*19)*.5+.5,s=.86+a*.08+o*.06,c=(e*128+r)*4;t[c]=Math.min(255,Math.round(244*s)),t[c+1]=Math.min(255,Math.round(218*s)),t[c+2]=Math.min(255,Math.round(168*s)),t[c+3]=255}}let r=new m(t,128,128,x);return r.colorSpace=M,r.wrapS=r.wrapT=C,r.minFilter=e,r.magFilter=n,r.generateMipmaps=!0,r.needsUpdate=!0,r}function it(e){let t=e===`alta`?1:e===`media`?.78:.56,n=(e,n,r)=>{let i=Math.max(1,Math.round((n-e)/r*t)),a=[];for(let t=0;t<i;t++)a.push(e+(n-e)*t/i);return a},r=[...n(-60,-28,4),...n(-28,-10,1.8),...n(-10,.5,.72),...n(.5,9.2,.34),...n(9.2,24,1.2),...n(24,52,3.2),...n(52,90,5.5),90],i=[...n(24,10,2.2),...n(10,-24,.82),...n(-24,-68,1.35),...n(-68,-124,2.3),...n(-124,-186,3.8),-186],a=r.length,o=i.length,s=new Float32Array(a*o*3),c=0;for(let e=0;e<o;e++){let t=i[e];for(let e=0;e<a;e++)s[c++]=r[e],s[c++]=0,s[c++]=t}let l=new Uint32Array((a-1)*(o-1)*6),d=0;for(let e=0;e<o-1;e++)for(let t=0;t<a-1;t++){let n=e*a+t,r=n+1,i=n+a,o=i+1;l[d++]=n,l[d++]=r,l[d++]=i,l[d++]=r,l[d++]=o,l[d++]=i}let f=new g;return f.setAttribute(`position`,new u(s,3)),f.setIndex(new u(l,1)),f}function at(e){let t=e===`alta`?24:e===`media`?18:12,n=e===`alta`?110:e===`media`?82:56,r=new Float32Array((t+1)*(n+1)*3),i=new Float32Array((t+1)*(n+1)*2),a=0,o=0;for(let e=0;e<=n;e++){let s=e/n,c=20-s*188;for(let e=0;e<=t;e++){let n=e/t;r[a++]=n,r[a++]=0,r[a++]=c,i[o++]=n,i[o++]=s}}let s=new Uint32Array(t*n*6),c=0;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,i=r+1,a=r+(t+1),o=a+1;s[c++]=r,s[c++]=a,s[c++]=i,s[c++]=i,s[c++]=a,s[c++]=o}let l=new g;return l.setAttribute(`position`,new u(r,3)),l.setAttribute(`uv`,new u(i,2)),l.setIndex(new u(s,1)),l}var ot=`
uniform vec2 uTubos[${Ye}];
uniform int uNumTubos;
uniform float uOlasExtra;
uniform float uOlaEscala;

float tuboEn(float sAbs) {
  float m = 0.0;
  for (int i = 0; i < ${Ye}; i++) {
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
`;function st(r,i,a){let o=new S,c=[],d=e=>(c.push(e),e),f=a,m=!0,h=0,_=0,v=e=>e===`alta`?8:e===`media`?4:1,y=d(tt()),b=d(nt()),x=d(rt()),T={value:y},A={value:b},j={value:x},N=new t,P=(t,r,i)=>new Promise(a=>{let o=N.load(D(t),t=>{m?(i&&(t.colorSpace=M),t.wrapS=t.wrapT=C,t.generateMipmaps=!0,t.minFilter=e,t.magFilter=n,t.anisotropy=v(f),d(t),r.value=t,a()):(t.dispose(),a())},void 0,()=>{o.dispose(),a()})}),re=Promise.all([P(`/texturas/mar/agua_normal.webp`,T,!1),P(`/texturas/mar/espuma.webp`,A,!1),P(`/texturas/mar/arena.webp`,j,!0)]).then(()=>void 0),ie=[],F=Array.from({length:Ye},()=>new E(0,0)),I={value:F},ae={value:0},oe={value:a===`baja`?0:1},L={value:1},se=1,ce=e=>{let t=0;for(let n=0;n<ie.length;n++){let{s:r,largo:i}=ie[n],a=Math.max(6,i),o=Math.min(14,a*.25),s=z(r,r+o,e)*(1-z(r+a-o,r+a,e));s>t&&(t=s)}return t},ue=(e,t,n)=>{let r=f===`baja`?0:1,i=1-p.smoothstep(e,9,19),a=.115*Math.sin(t*.23+e*.31-n*2.05),o=.075*Math.sin(t*.41-e*.49-n*2.85+1.3)*(.3+.7*i),s=.042*Math.sin(t*.76+e*.82-n*3.65+2.5)*r*i,c=.028*Math.sin(t*1.12-e*1.24-n*4.5+.7)*r*i,l=z(-26.5,-16,e),u=(a+o+s+c)*l,d=1+.055*Math.sin(t*.068-n*1.08)+.028*Math.cos(t*.145-n*1.75),m=Math.max(0,Math.min(1,(e-.5)/7.5))**1.82*4.2*d*(1-z(8.2,26,e)*.86)*se,h=.35*z(14,32,e)*(.35+.65*se);return u*(1-.45*z(2,8,e)*se)+m+h},de=(e,t,n)=>{let r=.12;return(ue(e+r,t,n)-ue(e-r,t,n))/(2*r)},fe={...r.uniforms,uTubos:I,uNumTubos:ae,uOlasExtra:oe,uOlaEscala:L,uTexNormal:T,uTexEspuma:A,uTexArena:j,uAguaClara:{value:new l(i.agua.clara)},uAguaMedia:{value:new l(i.agua.media)},uAguaProfunda:{value:new l(i.agua.profunda)},uCresta:{value:new l(i.agua.cresta)},uEspumaCol:{value:new l(i.agua.espuma)},uArenaCol:{value:new l(i.arena.seca)},uCielo:{value:new l(i.colores.cielo)},uNiebla:{value:new l(i.colores.niebla)},uSolC:{value:new l(i.colores.sol)},uSolD:{value:le.clone()},uClaridad:{value:i.agua.claridad},uCorales:{value:+!!i.corales}},pe=d(new w({uniforms:fe,vertexShader:`
        ${R}
        ${ot}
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
      `,transparent:!0,depthWrite:!0})),he=it(a),ge=new s(he,pe);ge.frustumCulled=!1,ge.renderOrder=-2,o.add(ge);let _e=d(new w({uniforms:fe,vertexShader:`
        ${R}
        ${ot}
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
      `,transparent:!0,depthWrite:!1,side:2})),B=at(a),ve=new s(B,_e);ve.frustumCulled=!1,ve.renderOrder=2,o.add(ve);let ye=new Float32Array(144),be=new Float32Array(96),xe=me(404);for(let e=0;e<et;e++)ye[e*3]=0,ye[e*3+1]=0,ye[e*3+2]=6-e/et*68,be[e*2]=xe(),be[e*2+1]=.55+xe()*.85;let V=d(new g);V.setAttribute(`position`,new u(ye,3)),V.setAttribute(`aFase`,new u(be,2));let H=d(new w({uniforms:{...r.uniforms,uTubos:I,uNumTubos:ae,uOlasExtra:oe,uOlaEscala:L,uCol:{value:new l(i.agua.espuma)}},vertexShader:`
        ${R}
        ${ot}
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
      `,transparent:!0,depthWrite:!1})),Se=new te(V,H);Se.frustumCulled=!1,Se.renderOrder=4,o.add(Se);let U=Array.from({length:Xe},()=>({x:0,s:0,fuerza:0,edad:3.5})),W=new Float32Array(264),G=new Float32Array(176),Ce=new Float32Array(88),we=[];for(let e=0;e<43;e++){let t=e*2;we.push(t,t+2,t+1,t+1,t+2,t+3)}let K=d(new g),Te=new u(W,3),Ee=new u(G,2),De=new u(Ce,1);Te.setUsage(k),Ee.setUsage(k),De.setUsage(k),K.setAttribute(`position`,Te),K.setAttribute(`uv`,Ee),K.setAttribute(`aAlfa`,De),K.setIndex(we);let Oe=d(new w({uniforms:{...r.uniforms,uTexEspuma:A,uCol:{value:new l(i.agua.espuma)}},vertexShader:`
        ${R}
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
      `,transparent:!0,depthWrite:!1,side:2})),ke=new s(K,Oe);ke.frustumCulled=!1,ke.renderOrder=1,o.add(ke);let q=0,J=0,Ae=0,je=Array.from({length:Qe},()=>({x:0,s:0,edad:9,vida:1,escala:1})),Y=0,Me=d(new ee(2,2).rotateX(-Math.PI*.5)),Ne=new O;d(Ne),Ne.index=Me.index,Ne.setAttribute(`position`,Me.attributes.position),Ne.setAttribute(`uv`,Me.attributes.uv);let X=new Float32Array(64),Pe=new Float32Array(Qe),Fe=new ne(X,4),Z=new ne(Pe,1);Fe.setUsage(k),Z.setUsage(k),Ne.setAttribute(`aOnda`,Fe),Ne.setAttribute(`aEsc`,Z),Ne.instanceCount=Qe;let Ie=d(new w({uniforms:{...r.uniforms,uTexEspuma:A,uCol:{value:new l(i.agua.espuma)}},vertexShader:`
        ${R}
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
      `,transparent:!0,depthWrite:!1,side:2})),Le=new s(Ne,Ie);Le.frustumCulled=!1,Le.renderOrder=2,o.add(Le);let Re=new Float32Array(540),Q=new Float32Array($e),ze=new Float32Array($e),Be=new Float32Array($e),Ve=new Float32Array($e),He=new Float32Array($e),Ue=new Float32Array($e),We=new Float32Array($e),Ge=0,Ke=0,qe=d(new g),Je=new u(Re,3),st=new u(Ue,1),ct=new u(We,1);Je.setUsage(k),st.setUsage(k),ct.setUsage(k),qe.setAttribute(`position`,Je),qe.setAttribute(`aTam`,st),qe.setAttribute(`aOpac`,ct);let lt=d(new w({uniforms:{...r.uniforms,uCol:{value:new l(i.agua.espuma)}},vertexShader:`
        ${R}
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
      `,transparent:!0,depthWrite:!1})),ut=new te(qe,lt);ut.frustumCulled=!1,ut.renderOrder=5,ut.visible=!1,o.add(ut);let dt=(e,t,n)=>{let r=p.clamp(n,.15,2.5),i=je[Y];Y=(Y+1)%Qe,i.x=e,i.s=h+t,i.edad=0,i.vida=.95+r*.45,i.escala=.85+r*1.15;let a=Math.min(36,Math.max(4,Math.round((f===`baja`?7:f===`media`?12:18)*r))),o=ue(e,h+t,_);for(let n=0;n<a;n++){let i=Ge;Ge=(Ge+1)%$e,Ve[i]<=0&&Ke++;let s=n/a*Math.PI*2+Math.random()*.45,c=(1.1+Math.random()*2.6)*Math.sqrt(r);Re[i*3]=e+(Math.random()-.5)*.5*r,Re[i*3+1]=o+.12,Re[i*3+2]=-t+(Math.random()-.5)*.5*r,Q[i]=Math.cos(s)*c,ze[i]=(2.8+Math.random()*3.8)*Math.sqrt(r),Be[i]=Math.sin(s)*c;let l=.45+Math.random()*.42;Ve[i]=l,He[i]=l,Ue[i]=(.34+Math.random()*.34)*(.7+.35*r),We[i]=.88}ut.visible=!0,Je.needsUpdate=!0,st.needsUpdate=!0,ct.needsUpdate=!0},ft=0,pt=!1;return Se.visible=a!==`baja`,{grupo:o,listo:re,altura:ue,pendiente:de,tubo:ce,ponerTubos:e=>{ie.length=0;let t=Math.min(Ye,e.length);for(let n=0;n<t;n++)ie.push({s:e[n].s,largo:e[n].largo}),F[n].set(e[n].s,e[n].largo);ae.value=t},calma:e=>{se=p.clamp(1-e,.04,1),L.value=se},estela:(e,t)=>{q=e,J=p.clamp(t,0,1)},salpicar:dt,actualizar:(e,t,n)=>{let r=pt?t-ft:0;pt=!0,ft=t,h=t,_=n;for(let t=0;t<Xe;t++)U[t].edad+=e;if(Ae+=e,Ae>=.055||Math.abs(t-U[0].s)>.72){Ae=0;let e=U.pop();e.x=q,e.s=t-.85,e.fuerza=J,e.edad=0,U.unshift(e)}else U[0].x=q,U[0].s=t-.85,U[0].fuerza=Math.max(U[0].fuerza,J),U[0].edad=0;for(let e=0;e<Xe;e++){let r=U[e],i=Math.min(1,r.edad/Ze),a=r.s-t,o=.24+i*2.15*(.55+.45*r.fuerza),s=r.x-o,c=r.x+o,l=ue(s,r.s,n)+.06,u=ue(c,r.s,n)+.06,d=e*2;W[d*3]=s,W[d*3+1]=l,W[d*3+2]=-a,W[(d+1)*3]=c,W[(d+1)*3+1]=u,W[(d+1)*3+2]=-a,G[d*2]=0,G[d*2+1]=r.s*.22,G[(d+1)*2]=1,G[(d+1)*2+1]=r.s*.22;let f=r.fuerza*(1-i)*(1-i)*(1-z(18,36,-a));Ce[d]=f,Ce[d+1]=f}Te.needsUpdate=!0,Ee.needsUpdate=!0,De.needsUpdate=!0;let i=!1;for(let r=0;r<Qe;r++){let a=je[r];if(a.edad<a.vida){a.edad+=e;let o=Math.min(1,a.edad/a.vida),s=a.s-t;X[r*4]=a.x,X[r*4+1]=ue(a.x,a.s,n)+.07,X[r*4+2]=-s,X[r*4+3]=o,Pe[r]=a.escala,i=!0}else X[r*4+3]<1&&(X[r*4+3]=1,i=!0)}if(i&&(Fe.needsUpdate=!0,Z.needsUpdate=!0),Ke>0){let t=0;for(let n=0;n<$e;n++){if(Ve[n]<=0)continue;if(Ve[n]-=e,Ve[n]<=0){Ve[n]=0,We[n]=0;continue}t++;let i=1-Ve[n]/He[n];ze[n]-=13.5*e,Re[n*3]+=Q[n]*e,Re[n*3+1]+=ze[n]*e,Re[n*3+2]+=Be[n]*e+r,We[n]=.88*(1-i*i)}Ke=t,ut.visible=Ke>0,Je.needsUpdate=!0,ct.needsUpdate=!0}},cambiarCalidad:e=>{if(f===e)return;f=e,oe.value=e===`baja`?0:1;let t=it(e);ge.geometry=t,he.dispose(),he=t;let n=at(e);ve.geometry=n,B.dispose(),B=n,Se.visible=e!==`baja`;let r=v(e);T.value.anisotropy=r,A.value.anisotropy=r,j.value.anisotropy=r},disponer:()=>{m=!1,he.dispose(),B.dispose();for(let e of c)e.dispose()}}}var ct=e=>({rumbo:t=>.22*Math.sin(.011*t+e)+.08*Math.sin(.026*t+e*1.9),alto:()=>0}),lt=[{id:`playa`,nombre:`La playa`,frase:`Surfeamos junto a la playa.`,portada:`/texturas/mar/portada-playa`,fondo:`playa`,colores:{niebla:`#cde9ee`,cielo:`#6ec4e8`,sol:`#ffedc0`,luzCielo:`#fff9ea`,luzSuelo:`#4ca6b2`,pasto:`#4fa84a`,pastoPunta:`#94d464`,tierra:`#efd298`,roca:`#7c8288`},luz:{sol:2.35,ambiente:1.2},calzada:8,perfil:ct(.35),loma:0,risco:0,siembra:[],agua:{clara:`#28dacb`,media:`#0d78ad`,profunda:`#074578`,cresta:`#64fae3`,espuma:`#f7fdff`,claridad:.72},arena:{seca:`#f2d79c`,mojada:`#b9935a`,vegetacion:`#58a84b`},corales:!1},{id:`atardecer`,nombre:`El atardecer`,frase:`Surfeamos al atardecer.`,portada:`/texturas/mar/portada-atardecer`,tinte:`#ffb08a`,fondo:`playa`,colores:{niebla:`#f0ab7e`,cielo:`#8b72b5`,sol:`#ffbd66`,luzCielo:`#ffd6a8`,luzSuelo:`#5e5a7c`,pasto:`#4a8544`,pastoPunta:`#b6a856`,tierra:`#e0ae82`,roca:`#6a626c`},luz:{sol:2.55,ambiente:1.08},calzada:8,perfil:ct(1.95),loma:0,risco:0,siembra:[],agua:{clara:`#31a8a6`,media:`#1c5385`,profunda:`#1a2c61`,cresta:`#7decd0`,espuma:`#fff2e2`,claridad:.56},arena:{seca:`#e2b285`,mojada:`#996a4d`,vegetacion:`#4c7e42`},corales:!1},{id:`arrecife`,nombre:`El arrecife`,frase:`Surfeamos sobre los corales.`,portada:`/texturas/mar/portada-arrecife`,tinte:`#d4efff`,fondo:`playa`,colores:{niebla:`#c9eef4`,cielo:`#60c2ea`,sol:`#fff3c8`,luzCielo:`#f7fdff`,luzSuelo:`#48b8b6`,pasto:`#48ac54`,pastoPunta:`#8ee06c`,tierra:`#f6e4bc`,roca:`#838b90`},luz:{sol:2.45,ambiente:1.26},calzada:8,perfil:ct(3.4),loma:0,risco:0,siembra:[],agua:{clara:`#17d3c4`,media:`#0a86b4`,profunda:`#064b80`,cresta:`#78fff0`,espuma:`#f9ffff`,claridad:.66},arena:{seca:`#f6e4bc`,mojada:`#c4a678`,vegetacion:`#52b254`},corales:!0}],ut=e=>lt.find(t=>t.id===e)??lt[0],dt=.95,ft=1.75,pt=1.18,mt=.225,ht={goma:1,cuadrito:.45,renglon:1,postal:.45},$=new f,gt=new f,_t=new f,vt=new b,yt=new b,bt=e=>{let t=p.clamp(e,0,1);return t*t*(3-2*t)};function xt(e){e.updateMatrixWorld(!0);let t=1/0,n=-1/0;e.traverse(e=>{let r=e;if(!r.isSkinnedMesh)return;let i=r.geometry.attributes.position;for(let e=0;e<i.count;e++)r.getVertexPosition(e,$).applyMatrix4(r.matrixWorld),$.y<t&&(t=$.y),$.y>n&&(n=$.y)});let r=Number.isFinite(t)?t:0,i=Math.max(.8,(Number.isFinite(n)?n:1.7)-r),a=r+i*.28,o=r+i*.62,s=1/0,c=-1/0,l=1/0,u=-1/0,d=!1;return e.traverse(e=>{let t=e;if(!t.isSkinnedMesh)return;let n=t.geometry.attributes.position;for(let e=0;e<n.count;e++)t.getVertexPosition(e,$).applyMatrix4(t.matrixWorld),$.y<a||$.y>o||(d=!0,$.x<s&&(s=$.x),$.x>c&&(c=$.x),$.z<l&&(l=$.z),$.z>u&&(u=$.z))}),d?{ancho:Math.max(.32,Math.min(.75,(c-s)*.92)),fondo:Math.max(.2,Math.min(.56,(u-l)*.96)),alto:Math.max(.3,Math.min(.55,(o-a)*.88)),cx:(s+c)*.5,cy:(a+o)*.5,cz:(l+u)*.5,suelo:r}:{ancho:.48,fondo:.32,alto:.46,cx:0,cy:r+i*.45,cz:0,suelo:r}}function St(e,t){let n=[],r=(e,t)=>{let r=e.index?e.toNonIndexed():e,i=new l(t),a=r.attributes.position.count,o=new Float32Array(a*3);for(let e=0;e<a;e++)i.toArray(o,e*3);r.setAttribute(`color`,new u(o,3)),r.deleteAttribute(`uv`),n.push(r)},i=t.ancho*.5+.055,s=t.fondo*.5+.055,c=t.alto,d=.068,f=Math.max(.12,i*.86);for(let e of[-1,1]){let t=new o(f,c*.92,d);t.translate(e*(f*.5+.018),0,-s),r(t,`#ff6b1a`);let n=new o(d*.85,c*.82,s*1.92);n.translate(e*i,-c*.02,0),r(n,`#f25810`);let a=new o(f*.62,.052,s*1.96);a.translate(f*.56*e,c*.47,0),r(a,`#ff7d2a`)}let p=new o(i*1.96,c*.94,d*1.05);p.translate(0,.01,s),r(p,`#ff6614`);let m=new o(i*1.45,.085,d*1.15);m.translate(0,c*.52,s*.82),r(m,`#ff8636`);for(let e of[-.22,.14]){let t=new o(i*2.08,.042,s*2.18);t.translate(0,c*e,0),r(t,`#26323d`);let n=new o(.095,.064,.032);n.translate(0,c*e,-s-d*.55),r(n,`#e2e8f0`)}let h=B(n,!1);for(let e of n)e.dispose();h.computeVertexNormals();let g=be(new a({vertexColors:!0,roughness:.55,metalness:.04}),e);return{malla:pe(h,g,e,!0),limpiar:()=>{h.dispose(),g.dispose()}}}function Ct(e){let{camino:t}=e,n=e.calmado??!1,r=[],i=e=>(r.push(e),e),a=new S,o=new S,s=new S,c=new S;c.position.set(0,mt,.08),c.scale.setScalar(pt),a.add(o),o.add(s),s.add(c);let l=i(he(t,{roughness:.32,metalness:.06})),u=!0,d=ge(_e).then(n=>{if(!u)return;let r=n.get(`tabla_surf`);if(r){let n=pe(r,l,t,e.calidad!==`baja`);s.add(n)}}),f=xe({camino:t,calidad:e.calidad,calmado:n,gorro:`ninguno`});c.add(f.grupo);let m=`goma`,h=null,g=null,_=0,v=0,y=.08,b=0,x=0,C=0,ee=0,w=0,T=0,E=0,D=0,O=0,te=async e=>{if(m=e,await Promise.all([d,f.poner(e)]),!u)return;g?.limpiar(),g?.malla.removeFromParent(),g=null,f.grupo.position.set(0,0,0),f.grupo.rotation.set(0,0,0),c.updateMatrixWorld(!0);let n=f.grupo.children[0]??f.grupo,r=xt(n).suelo-c.getWorldPosition($).y;f.grupo.position.y=-r/pt,c.updateMatrixWorld(!0),h=ye(n);let i=h.hueso(`torso`);if(i){let e=xt(n);i.getWorldPosition(_t),i.getWorldQuaternion(vt),i.getWorldScale(gt),yt.copy(vt).invert();let r=Math.max(.05,Math.abs(gt.x)),a=Math.max(.05,Math.abs(gt.y)),o=Math.max(.05,Math.abs(gt.z)),s={ancho:e.ancho/r,fondo:e.fondo/o,alto:e.alto/a,cx:e.cx,cy:e.cy,cz:e.cz,suelo:e.suelo},c=St(t,s);$.set(e.cx,e.cy,e.cz).sub(_t).applyQuaternion(yt),$.set($.x/r,$.y/a,$.z/o),c.malla.position.copy($),c.malla.quaternion.copy(yt),i.add(c.malla),g=c}k(0,{vx:0,pendiente:.2,enAire:!1,turbo:!1})},k=(e,t)=>{let r=Math.max(0,e);_+=r;let i=n?.55:1,a=r>0?1-Math.exp(-8.5*r):1;x+=(p.clamp(t.vx,-14,14)-x)*a,C+=(p.clamp(t.pendiente,-.4,1.35)-C)*a,ee+=(+!!t.enAire-ee)*a,w+=(+!!t.turbo-w)*a,T+=(p.clamp(t.remando??0,0,1)-T)*a,E+=(p.clamp(t.deFrente??0,0,1)-E)*a,D>0&&(D=Math.max(0,D-r)),O>0&&(O=Math.max(0,O-r));let l=D>0?1-D/dt:0,u=D>0,d=u?Math.sin(l*Math.PI):0,g=O>0?Math.sin((1-O/ft)*Math.PI):0,S=Math.atan(C)*.82-x*.045*i+Math.sin(_*2.1)*.025*i,te=.09+w*.14+ee*.18+Math.sin(_*3.1)*.024*i,k=p.clamp(-x*.032,-.34,.34)*i;v+=(S-v)*a,y+=(te-y)*a,b+=(k-b)*a,s.rotation.set(y,b,v,`YXZ`),s.position.y=Math.sin(_*3.4)*.02*(1-ee),u&&!n?(o.rotation.y=Math.PI*2*bt(l),o.rotation.z=Math.sin(l*Math.PI)*.24,o.position.y=d*(t.enAire?.35:.88)):(o.rotation.set(0,0,0),o.position.y=u&&n?d*.18:0);let A=ht[m],j=.68*(.65+.35*A),M=p.lerp(j,.62,E);if(c.rotation.x=-Math.PI*.43*T,c.rotation.y=M*(1-T),c.rotation.z=(-v*.28+C*.14-x*.018)*(1-T)*(1-E*.7),c.position.set(0,mt+.2*T,p.lerp(.08,.82,T)),f.actualizar(r,{vel:t.turbo?12:7,giro:p.clamp(x/8,-1,1),enAire:t.enAire||u,lazo:`guardado`,cabeceo:y*.25}),!h)return;let ne=Math.sin(_*3.6)*.1*i,N=p.clamp(x*.055+C*.26,-.45,.55)*i*(1-E*.8),P=u&&!n?d:0,re=u&&n?d:0,ie=Math.max(g,ee*.55,E*.85),F=1-T,I=(.26+w*.14+P*.34)*(1-E*.35),ae=Math.sin(_*7.5)*.14*T*i;h.dobla(`raiz`,(.08+I*.25)*F,-.12*A*F*(1-E),-N*.28*F),h.dobla(`piernaD`,(-.22-I*.55)*F+ae,-.18*F,(.34+I*.25)*F),h.dobla(`pieD`,(.26+I*.35)*F-.18*T,.1*F,-.18*F),h.dobla(`piernaI`,(.34+I*.45)*F-ae,.18*F,(-.34-I*.25)*F),h.dobla(`pieI`,(-.22-I*.25)*F-.18*T,-.1*F,.18*F),h.dobla(`torso`,(-.14-w*.12-P*.38+g*.14)*F+.24*T,(-.18-N*.25)*A*F*(1-E),(-N*.42+ne*.3)*F),h.dobla(`cabeza`,(.06+P*.16+g*.1)*F+.58*T,(-.34-x*.03)*A*F*(1-E),(N*.24-ne*.2)*F+Math.sin(_*5)*.08*E*i);let oe=Math.sin(_*5.2),L=Math.sin(_*5.2+Math.PI),se=p.lerp(.28-N*.35,.92,P),ce=p.lerp(1.22+ne+ie*1.05+re*1.1,-.18,P),R=p.lerp(.28+w*.22,.52,P),le=.24+N*.35-P*.18,ue=-1.24+ne-ie*1.05-P*.65,de=.28+w*.22,fe=p.lerp(se,.45+oe*.95*i,T),pe=p.lerp(ce,.62+Math.max(0,oe)*.45*i,T),me=p.lerp(R,.38+Math.max(0,-oe)*.35,T),he=p.lerp(le,.45+L*.95*i,T),ge=p.lerp(ue,-.62-Math.max(0,L)*.45*i,T),z=p.lerp(de,.38+Math.max(0,-L)*.35,T),_e=g+re+E*.85;h.dobla(`brazoD`,fe,(-.15+P*.35)*F,pe),h.dobla(`codoD`,me,.12*F,(.18+g*.25)*F),h.dobla(`manoD`,0,0,Math.sin(_*9)*.25*_e*F),h.dobla(`brazoI`,he,.15*F,ge),h.dobla(`codoI`,z,-.12*F,(-.18-g*.25)*F),h.dobla(`manoI`,0,0,-Math.sin(_*9)*.25*_e*F)};return{grupo:a,listo:d,poner:te,actualizar:k,pirueta:()=>{D>0||(D=dt)},celebrar:()=>{O=ft,f.celebrar()},animar:()=>{f.animar()},get enPirueta(){return D>0},disponer:()=>{u=!1,g?.limpiar(),g=null,f.disponer();for(let e of r)e.dispose()}}}var wt=-7.5,Tt=7.4,Et=8.2,Dt=14.5,Ot=21.5,kt=9,At=3.2,jt=2,Mt=1.1,Nt=45,Pt=16,Ft=Math.sqrt(38.4),It=Math.sqrt(96),Lt=2.2,Rt=[`olas`,`ola`,`chapuzon-1`,`chapuzon-2`,`delfines`,`ballena`,`gaviotas`,`silbido-1`,`arpa`,`aplausos`,`celebran-1`,`celebran-2`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],zt=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Bt=[`#fff8e2`,`#ffd45e`,`#7cf2ec`],Vt=[`#ffffff`,`#d8f8ff`,`#fff5d0`],Ht=[`#fff6d2`,`#ffffff`,`#9df7ff`],Ut=[`#ffd23f`,...F,`#7ddc6f`,`#64fae3`],Wt=F.map(e=>[`#ffffff`,`#d8f8ff`,`#fff2b0`,e]);function Gt(e,t){let{datos:n,avisos:r,calmado:i}=t,a=ut(t.paisaje.id),o=oe(n.grado),c=ce(a.perfil),u=ue(e,{paisaje:a,calidad:t.calidad,alPerderse:r.alPerderse}),{camara:m,escena:g}=u,_=g.fog,v=_.color.clone(),y=new l(a.agua.cresta).lerp(v,.45),b=u.sol.color.clone(),x=new l(`#7cf6ea`),S=fe(c,a,t.calidad),C=st(c,a,t.calidad),w=Ae(c,a,t.calidad),T=Ct({camino:c,calidad:t.calidad,calmado:i}),E=Le({camino:c,mar:C,calidad:t.calidad,calmado:i}),D=t.calidad===`baja`?1:u.renderer.capabilities.getMaxAnisotropy(),O=qe({camino:c,mar:C,calidad:t.calidad,aniso:D,calmado:i}),te=Se(c,t.calidad),k=de(c,t.calidad);g.add(S.grupo,C.grupo,w.grupo,T.grupo,E.grupo,O.grupo,te.grupo,k.puntos);let A=new ee(4,4),j=new d({color:`#fff8dc`,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1,blending:2}),M=new s(A,j);M.position.z=-.5,M.renderOrder=30,M.visible=!1,m.add(M),g.add(m);let ne=u.alCambiarCalidad(e=>{S.cambiarCalidad(e),C.cambiarCalidad(e),w.cambiarCalidad(e),k.cambiarCalidad(e)}),N=se(),P=null,re=e=>{P?.detener(),P=null,e&&(P=N.bucle(`olas`,.16))},ie=!0,F=Promise.all([S.listo,C.listo,w.listo,T.listo,T.poner(t.piloto),E.listo,O.listo,te.listo,N.cargar(Rt).catch(()=>void 0)]).then(()=>void 0),I=1+(n.id.length*11+a.id.length*17)%59,ae=me(I*137+Math.floor(Math.random()*997)),R=i?[`delfines`,`ballena`,`tortugas`,`mantas`,`peces`,`pelicanos_veleros`]:[`tubo`,`delfines`,`ballena`,`tortugas`,`mantas`,`peces`,`pelicanos_veleros`],le=R.length,pe=null,he=()=>{if(le>=R.length){for(let e=R.length-1;e>0;e--){let t=Math.floor(ae()*(e+1)),n=R[e];R[e]=R[t],R[t]=n}if(R[0]===pe&&R.length>1){let e=R[0];R[0]=R[R.length-1],R[R.length-1]=e}le=0}let e=R[le++];return pe=e,e},ge=[{s:0,largo:Nt}],_e=[],B=[{tipo:`delfines`,s:0,lado:1}],ve=[{tipo:`pelicanos`,s:0,lado:-1},{tipo:`veleros`,s:0,lado:1}],ye=[],be=o===0?14:18,xe=Array.from({length:be},()=>({x:0,y:0,s:0})),V={vx:0,pendiente:0,enAire:!1,turbo:!1,remando:1,deFrente:0},H=`salida`,U=0,W=0,G=0,Ce=0,we=0,K=96,Te=5,Ee=null,De=[],Oe=0,ke=0,q=0,J=0,je=0,Y=0,Me=0,Ne=0,X=!1,Pe=!1,Fe=9,Z=0,Ie=!1,Re=.25,Q=0,ze=0,Be=0,Ve=!1,He=0,Ue=0,We=0,Ge=0,Ke=9,Je=0,Ye=null,Xe=null,Ze=null,Qe=!1,$e=0,et=0,tt=19,nt=0,rt=0,it=0,at=[],ot=0,ct=0,lt=0,dt=0,ft=58,pt=0,mt=0,ht=0,$=-1,gt=!1,_t=-1,vt=-1,yt=0,bt=0,xt=1,St=!1,Gt=new f,Kt=new f,qt=new f,Jt=new f,Yt=new f,Xt=new f,Zt=new f,Qt=new h(40,1,.15,420),$t=()=>m.aspect<1,en=()=>{let t=e.clientWidth||390,n=e.clientHeight||700;return(t<n?t*.31:Math.min(t*.24,n*.44))*u.nitidez()},tn=()=>{we=G,K=90+ae()*20,H=`libre`,W=0,Xe=Ye=Ze=null,Qe=!1,r.alCarril(null);let e=he();Oe++;let t=ae()>.5?1:-1,n=-999;if(e===`tubo`&&!i)n=G+22,ge[0].s=n,ge[0].largo=Nt,C.ponerTubos(ge),E.poner(ye);else if(C.ponerTubos(_e),e===`pelicanos_veleros`)ve[0].s=G+34,ve[0].lado=-1,ve[1].s=G+48,ve[1].lado=1,E.poner(ve);else{let n=e===`tubo`?`delfines`:e;B[0].tipo=n,B[0].s=G+(n===`ballena`?54:38),B[0].lado=n===`ballena`?1:n===`tortugas`||n===`mantas`?-1:t,E.poner(B)}let a=(K-26)/be,o=ae()*Math.PI*2;for(let e=0;e<be;e++){let t=G+14+e*a,r=n>0&&t>n-4&&t<n+Nt+4?1.2+Math.sin(e*.45+o)*2.4:1.8+Math.sin(e*.52+o)*4.3;xe[e].x=p.clamp(r,-3.5,6.4),xe[e].s=t,xe[e].y=C.altura(xe[e].x,t,U)}te.poner(xe)},nn=e=>{H=`arcos`,W=0,Xe=Ye=Ze=null,Qe=!1,De=e.probadas,$e=0,ot=r.tapado(),tt=$t()?16:19,O.poner(e.opciones,e.probadas,en()),O.acompanar(tt,null,0),O.entrar($t()),N.sonar(`chapuzon-1`,{volumen:.42,tono:1.15})||L.sonarCampanitaAro(),r.alPuente()},rn=e=>{Ze=null,Xe=e,Ye=e,H=`cruce`,W=0,Qe=!1,O.marcar(e),r.alCarril(e),r.alElegir(e),N.sonar(`silbido-1`,{volumen:.28})||L.sonarCambioCarril()},an=e=>{H!==`arcos`||Xe!==null||De.includes(e)||(W<1.35?Ze=e:rn(e))},on=()=>{H!==`salida`&&H!==`rema`&&H!==`cruce`&&H!==`pasa`&&H!==`vuelve`&&H!==`bahia`&&H!==`fin`&&(X||Je>0||(X=!0,Je=.25,Pe=J>5&&H!==`arcos`,Ne=Pe?It:Ft,Me=.04,Pe?(T.pirueta(),C.salpicar(J,0,1.35),k.salpicar(J,Y+.3,0,14,Vt),N.sonar(`silbido-1`,{volumen:.48})||L.sonarSaltoRampaRally(),N.sonar(`chapuzon-1`,{volumen:.42,tono:1.1})):(C.salpicar(J,0,.85),N.sonar(`chapuzon-1`,{volumen:.4,tono:1.2})||L.sonarSaltoRampaRally())))},sn=()=>{H!==`libre`&&H!==`anuncio`||Ue<100||We>.2||(Ue=0,We=At,C.salpicar(J,-.5,1.25),N.sonar(`ola`,{volumen:.55,tono:1.15}),L.sonarImpulsoNitro())},cn=(e,t)=>{He++,Ue=Math.min(100,Ue+10),Ge=Ke<1.4?Math.min(zt.length-1,Ge+1):0,Ke=0,N.sonar(zt[Ge],{volumen:.45,lado:p.clamp(e/8,-.6,.6)})||L.sonarColeccionableParamo(!0),Ge===zt.length-1&&(Ge=0),k.confeti(e,t+.55,.4,5,Bt)},ln=e=>{e===`delfines`?(N.sonar(`delfines`,{volumen:.58}),nt>=6&&E.saltoJuntos()):e===`ballena`?N.sonar(`ballena`,{volumen:.65}):e===`pelicanos`?N.sonar(`gaviotas`,{volumen:.48}):(e===`mantas`||e===`peces`)&&N.sonar(`chapuzon-1`,{volumen:.34,tono:1.18})},un=(e,t,n,r,i)=>{let a=at[e];a&&(a.style.display=r>=48&&!De.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)},dn=t=>{let n=$t(),r=H===`arcos`||H===`cruce`||H===`vuelve`;ct+=(+!!r-ct)*(1-Math.exp(-(r?3.2:2.2)*t));let a=ct*ct*(3-2*ct),o=Math.max(.35,m.aspect),s=(n?74:58)+(We>0&&!i?7:0)+(i?0:Q*5),l=n?p.clamp(p.radToDeg(2*Math.atan(.324/o)),52,74):p.clamp(p.radToDeg(2*Math.atan(.5/o)),24,46),u=p.lerp(s,l,a);ft+=(u-ft)*(1-Math.exp(-3.8*t)),Math.abs(m.fov-ft)>.03&&(m.fov=ft,m.updateProjectionMatrix());let d=p.lerp(.7,Xe===null?n?.16:.18:.48,a),f=J*d+(i?0:c.giroEn(18)*1.5*(1-a));lt+=(f-lt)*(1-Math.exp(-5.4*t));let h=Y+Me*.42;dt+=(h-dt)*(1-Math.exp(-(r?4.5:4.2)*t));let g=(n?8.2:7.6)-(i?0:Q*1.85),_=n?11.2:9.5,v=p.lerp(g,_,a),y=2.7-(i?0:Q*.55),b=n?2.5:1.95,x=Math.max(1.5,dt+p.lerp(y,b,a));if(c.aMundo(lt,x,-v,Gt),it=H===`fin`||H===`bahia`&&Ce<3.5?Math.min(1,it+t/(i?.01:1.7)):0,it>0){let e=z(0,1,it),t=p.lerp(Math.PI,-.64,e),r=p.lerp(v,n?8.2:6.1,e),i=p.lerp(x,Y+(n?2.15:1.85),e);c.aMundo(J+Math.sin(t)*r,i,Math.cos(t)*r,Gt)}if(m.position.copy(Gt),r){let r=e.clientHeight||700,i=Math.max(ot+(n?22:10),r*(n?.28:.2)),a=Math.atan((1-2*i/r)*Math.tan(p.degToRad(m.fov*.5))),o=Math.atan((O.tope()-x)/(v+tt));pt+=(p.clamp(Math.tan(o-a),-.22,.28)-pt)*(1-Math.exp(-5.5*t))}let S=p.lerp(12,tt,a),C=dt+1.35-(i?0:Q*.25),ee=p.lerp(C,x+pt*(v+S),a),w=p.lerp(J*.55,lt*.35,a);c.aMundo(w,ee,S,Kt),it>0&&(c.aMundo(J+.55,Y+1.15,-1.2,qt),Kt.lerp(qt,z(0,.35,it))),m.lookAt(Kt);let T=i||H===`salida`||H===`rema`||it>0?0:p.clamp(-je*.008,-.09,.09)*(1-a);if(mt+=(T-mt)*(1-Math.exp(-5.5*t)),m.rotateZ(mt),m.updateMatrixWorld(),it===0){c.aMundo(J,Y+Me+.9,0,qt).project(m);let e=n?.52:.72,t=Math.abs(qt.x)-e;if(t>0){Jt.setFromMatrixColumn(m.matrixWorld,0);let e=Math.tan(p.degToRad(m.fov*.5))*m.aspect*v;m.position.addScaledVector(Jt,Math.sign(qt.x)*t*e),m.updateMatrixWorld()}}},fn=t=>{U+=t,W+=t,Ke+=t,Fe+=t,yt-=t,Je=Math.max(0,Je-t),We=Math.max(0,We-t),Re+=((H===`bahia`||H===`fin`?.96:H===`arcos`||H===`cruce`||H===`pasa`||H===`vuelve`?.86:H===`anuncio`?.45:H===`salida`||H===`rema`?.35:0)-Re)*(1-Math.exp(-2.6*t)),C.calma(Re);let n=Dt;n=H===`salida`||H===`fin`?0:H===`rema`?4.5+z(0,jt,W)*8.5:H===`arcos`||H===`vuelve`?kt:H===`cruce`?11.5:H===`bahia`?Math.max(0,Dt*(1-z(.2,2.7,W))):We>0?Ot:Dt*(1+.3*Z);let o=H===`rema`?2.4:H===`bahia`?2.8:2.6;Ce+=(n-Ce)*(1-Math.exp(-o*t)),H===`salida`&&(Ce=0);let s=Ce*t;G+=s;let l=C.pendiente(J,G,U);if(H===`salida`||H===`rema`)q+=(0-q)*(1-Math.exp(-3*t));else if(H===`libre`||H===`anuncio`){if(q+=ke*13.5*t,!X&&Math.abs(ke)<.05&&Fe>.16&&q>.6&&l>.04){let e=z(.16,.52,Fe);q-=(1.6+l*5.4)*e*t}if(H===`anuncio`&&Math.abs(ke)<.05&&Fe>.4&&(q+=(0-q)*(1-Math.exp(-1.8*t))),Q>.25&&Math.abs(ke)<.05&&Fe>.35){let e=p.clamp(q,-1.8,3.8);q+=(e-q)*(1-Math.exp(-2.8*t))}if(X){let e=p.clamp(q,-5.5,6);q+=(e-q)*(1-Math.exp(-2.4*t))}q=p.clamp(q,wt,Tt)}else if(H===`arcos`)q+=ke*15*t,Fe>.45&&W<1.35&&(q+=(0-q)*(1-Math.exp(-2.4*t))),q=p.clamp(q,-8.2,Et);else if(H===`cruce`||H===`pasa`){let e=Xe??1;O.centro(e,Yt);let n=H===`pasa`?1:z(0,.85,W/Mt);q+=(Yt.x-q)*(1-Math.exp(-(4.5+6*n)*t))}else q+=H===`vuelve`?(J*.45-q)*(1-Math.exp(-2.2*t)):(0-q)*(1-Math.exp(-2.6*t));let d=J,f=H===`cruce`||H===`pasa`?7.2:X?3.5:5.6;J+=(q-J)*(1-Math.exp(-f*t)),t>1e-5&&(je+=((J-d)/t-je)*(1-Math.exp(-9*t))),J>4.2&&(H===`libre`||H===`anuncio`)&&(Ie=!0),(H===`libre`||H===`anuncio`)&&!X&&je<-1.4&&(Ie||J>2.6)?(Z=Math.min(1,Z+t*2.8),J<1.2&&(Ie=!1),yt<=0&&(yt=2.4,N.sonar(`ola`,{volumen:.32,tono:.96}))):(Z=Math.max(0,Z-t*.65),(H===`libre`||H===`anuncio`)&&!X&&je>2.4&&J>3.5&&yt<=0&&(yt=2.6,N.sonar(`ola`,{volumen:.26,tono:1.12}))),X&&(Ne-=Pt*t,Me+=Ne*t,Me<=0&&(Me=0,Ne=0,X=!1,C.salpicar(J,0,Pe?1.45:.85),k.salpicar(J,Y+.15,0,Pe?12:6,Vt),N.sonar(`chapuzon-2`,{volumen:Pe?.52:.36})||L.sonarAterrizajeRally(Pe?.75:.45),Pe&&(Z=Math.max(Z,.9),Ue=Math.min(100,Ue+6)),Pe=!1));let h=H===`vuelve`?Math.sin(z(0,1,W/.95)*Math.PI)*.42:0;c.mover(G,U),S.actualizar(t,G,U),Y=C.altura(J,G,U);let g=H===`salida`||H===`fin`?.08:X?0:H===`rema`?.42:We>0?1:.78+Z*.22;if(C.estela(J,g),C.actualizar(t,G,U),w.actualizar(t,G,U),k.actualizar(t,s),ze=Q,Q=i?0:C.tubo(G),Q>.35&&!Ve?(Ve=!0,N.sonar(`ola`,{volumen:.45,tono:.68})):ze>.35&&Q<=.35&&(Ve=!1,Be=.68,Z=Math.max(Z,1),k.salpicar(J,Y+1.1,1.4,16,Ht),N.sonar(`silbido-1`,{volumen:.35,tono:1.15})),u.sol.intensity=p.lerp(a.luz.sol,a.luz.sol*.56,Q),u.sol.color.copy(b).lerp(x,Q*.58),_.near=p.lerp(60,26,Q),_.far=p.lerp(240,118,Q),_.color.copy(v).lerp(y,Q*.65),Be>0){Be=Math.max(0,Be-t);let e=Be/.68;M.visible=!0,j.opacity=e*e*.2}else M.visible&&(M.visible=!1,j.opacity=0);let ee=H===`salida`?1:H===`rema`?1-z(1.48,jt,W):0,D=H===`fin`?z(0,.9,rt):0;if(H===`rema`&&W<1.55&&(bt-=t,bt<=0&&(bt=.36,xt=-xt,C.salpicar(J+xt*.72,.1,.4))),T.grupo.position.set(J,Y+Me+h,0),V.vx=je,V.pendiente=X?.12:l,V.enAire=X,V.turbo=We>0,V.remando=ee,V.deFrente=D,T.actualizar(t,V),H===`rema`&&W>=jt)C.salpicar(J,0,.95),N.sonar(`chapuzon-1`,{volumen:.42}),tn();else if(H===`libre`&&G-we>=K){let e=r.pedirPregunta();C.ponerTubos(_e),e?(H=`anuncio`,W=0,Te=e.segundos,Ee=e):(H=`bahia`,W=0,O.salir(),O.reunir(28),E.poner(ye),E.acompanar(Math.max(1,nt)),E.celebrarBahia(!0),N.sonar(`ballena`,{volumen:.58}))}else if(H===`anuncio`){if(W>=Te&&Ee&&(W>Te+6||!L.estaHablando())){let e=Ee;Ee=null,nn(e)}}else if(H===`arcos`){if(Ze!==null&&W>=1.35)rn(Ze);else{let e=null,t=$t()?3:4.2;for(let n=0;n<3;n++){if(De.includes(n))continue;O.centro(n,Yt);let r=Math.abs(J-Yt.x);r<t&&(t=r,e=n)}e!==Ye&&(Ye=e,O.marcar(e),r.alCarril(e))}}else if(H===`cruce`&&Xe!==null){let e=Math.min(1,W/Mt);$e=(tt-Lt)*z(.08,1,e),O.abrir(Xe,z(.2,.95,e)),O.acompanar(tt,Xe,$e),!Qe&&e>=1&&(Qe=!0,r.alCruzar(Xe))}else if(H===`pasa`&&Xe!==null)$e+=(14+W*14)*t,O.acompanar(tt,Xe,$e),$e>tt+10&&W>1.35&&!X&&(O.salir(),tn());else if(H===`vuelve`){let e=z(0,1,W/.95);$e=et*(1-e),O.acompanar(tt,Xe,$e),W>=.95&&(H=`arcos`,W=2,Xe=Ye=Ze=null,$e=0,O.acompanar(tt,null,0),r.alPuente())}else if(H===`bahia`){if(Ce<.75||W>=2.8){H=`fin`,W=0,rt=0,T.celebrar(),E.saltoJuntos();for(let e=0;e<5;e++)k.confeti((e-2)*2.4,Y+3.6,-2-e%2*2,12,Ut);N.sonar(`delfines`,{volumen:.6}),N.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.62}),N.sonar(`aplausos`,{volumen:.6})||L.sonarMisionCompleta(),r.alMeta()}}else H===`fin`&&(rt+=t,Math.random()<t*.55&&T.celebrar(),Math.random()<t*1.1&&k.confeti((Math.random()-.5)*10,Y+4.2,-2-Math.random()*6,10,Ut));if(H!==`salida`&&H!==`fin`&&te.recoger(J,Y+Me*.35,G,X?3.4:2.6,cn),te.actualizar(t,J,Y+Me,u.renderer.domElement.height),E.angosto($t()),E.actualizar(t,G,U,J,ln),(H===`libre`||H===`anuncio`)&&!X&&(We>0||Math.abs(je)>5.5)&&Math.random()<t*(We>0?18:10)&&k.salpicar(J-Math.sign(je||1)*.4,Y+.15,-.6,2,Vt),dn(t),O.actualizar(t,m,U),H===`arcos`&&Xe===null&&at.length>0)O.enPantalla(m,e.clientWidth,e.clientHeight,un);else for(let e=0;e<at.length;e++){let t=at[e];t&&(t.style.display=`none`)}if(P){let e=H===`fin`?.12:.15+Math.min(1,Ce/20)*.08+Q*.14,t=p.lerp(.95+Math.min(.2,Ce/80),.62,Q);P.volumen(e),P.tono(t)}if(N.actualizar(),L.actualizarMusicaAmbiente(L.estaHablando(),+(H===`bahia`),We>0),ht+=t,ht>.12){ht=0,(H===`anuncio`||H===`arcos`||H===`cruce`||H===`vuelve`)&&(ot=r.tapado());let e=Math.round(Ue),t=We>0,n=H===`libre`?Math.min(1,(G-we)/Math.max(1,K))*.5:H===`anuncio`?.5+Math.min(.4,W/Math.max(1,Te)*.4):H===`salida`||H===`rema`?0:.95,i=Math.round(n*100);(e!==$||t!==gt||He!==_t||i!==vt)&&($=e,gt=t,_t=He,vt=i,r.alMarcador({turbo:e,enTurbo:t,gotas:He,tramo:n,iman:!1,burbuja:!1}))}};fn(1/60),u.iniciar(fn);let pn=e=>{re(e),e?L.iniciarMusicaAmbiente(`alegre`):L.detenerMusicaAmbiente()},mn=()=>{document.hidden?pn(!1):ie&&H!==`fin`&&!St&&pn(!0)};return document.addEventListener(`visibilitychange`,mn),{lista:F,escena:g,correr:()=>{H===`salida`&&(H=`rema`,W=0,bt=0,L.sonarSalidaRally(!0),N.sonar(`ola`,{volumen:.32}))},arrastrar:t=>{if(H!==`libre`&&H!==`anuncio`&&H!==`arcos`)return;Fe=0;let n=H===`arcos`?-8.2:wt,r=H===`arcos`?Et:Tt,i=r-n;q=p.clamp(q+t*i/(.58*Math.min(e.clientWidth||390,560)),n,r)},girar:e=>{ke=p.clamp(e,-1,1),Math.abs(ke)>.05&&(Fe=0)},saltar:on,turbo:sn,elegir:an,ponerBotones:e=>{at=e},confirmar:()=>H!==`arcos`||Xe!==null||Ye===null?!1:(an(Ye),!0),acierto:()=>{let e=Xe??1;nt++,E.acompanar(nt),E.saltoJuntos(),Ue=Math.min(100,Ue+20),H=`pasa`,W=0,X=!0,Pe=!0,Me=.05,Ne=9.4,T.pirueta(),T.celebrar(),O.acierto(e),C.salpicar(J,0,1.45),k.salpicar(J,Y+.5,.4,18,Vt),k.confeti(J,Y+1.8,1,22,Wt[e]??Ut),N.sonar(`arpa`,{volumen:.62})||L.sonarAciertoGota(),N.sonar(`delfines`,{volumen:.52}),N.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.42}),r.alCarril(null)},error:e=>{let t=Xe??0;De=e.probadas,H=`vuelve`,W=0,et=$e,O.error(t),O.poner(e.opciones,e.probadas,en()),T.animar(),C.salpicar(J,.8,.75),r.alCarril(null),N.sonar(`chapuzon-1`,{volumen:.36,tono:.84})||L.sonarReboteSuaveRally()},pausar:e=>{St=e,u.pausar(e),re(!e)},sonar:pn,gotas:()=>He,fotos:()=>{T.celebrar();for(let e=0;e<20;e++)fn(1/60);let t=e.clientWidth||390,n=e.clientHeight||700;Qt.aspect=m.aspect,Qt.updateProjectionMatrix();let r=m.aspect<1?1.42/Math.max(.42,m.aspect):1;return c.aMundo(J-3.6*r,Y+1.85+.35*r,4.9*r,Xt),c.aMundo(J+.7,Y+1.15,-1.5,Zt),Qt.position.copy(Xt),Qt.lookAt(Zt),{carroYAmigo:u.copiar(560,270,Qt),vidrio:u.copiar(48,Math.max(24,Math.round(48*n/t)))}},adelantar:e=>{let t=Math.max(1,Math.round(e*60));for(let e=0;e<t;e++)fn(1/60)},estado:()=>({fase:H,x:J,y:Y+Me,ySalto:Me,enAire:X,distancia:G,vel:Ce,tubo:Q,bajada:Z,carga:Ue,turbo:We>0,conchas:He,delfines:nt,marcada:Ye,tramos:Oe,calidad:u.calidad(),dibujos:u.renderer.info.render.calls,triangulos:u.renderer.info.render.triangles}),disponer:()=>{ie=!1,document.removeEventListener(`visibilitychange`,mn),ne(),pn(!1),N.disponer(),S.disponer(),C.disponer(),w.disponer(),T.disponer(),E.disponer(),O.disponer(),te.disponer(),k.disponer(),A.dispose(),j.dispose(),c.sombra.dispose(),u.disponer()}}}var Kt=A(),qt=ae({motor:`surf_cuaderno`,marca:`surf`,llave:`cuaderno_goma_surf_v1`,paisajes:lt,paisajeInicial:e=>e===`atardecer_dorado`?`atardecer`:e===`bahia_coral`?`arrecife`:`playa`,crear:Gt,preguntas:e=>e,acciones:{confirmar:{texto:`Cruzar`,Icono:ie,color:`#0284c7`},saltar:{texto:`Pirueta`,Icono:i,color:`#8a4fd3`},turbo:{texto:`Turbo`,Icono:I,color:`#c74a06`}},Icono:({className:e=`h-6 w-6`})=>(0,Kt.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,Kt.jsx)(`path`,{d:`M14 23 C10.5 23 8.5 20.6 7.5 18.2 L3.4 12.6 C2.8 9.2 6.8 5.2 14 5.2 C21.2 5.2 25.2 9.2 24.6 12.6 L20.5 18.2 C19.5 20.6 17.5 23 14 23 Z`,fill:`#ffd59e`,stroke:`#b4632a`,strokeWidth:`1.7`,strokeLinejoin:`round`}),(0,Kt.jsxs)(`g`,{stroke:`#b4632a`,strokeWidth:`1.35`,strokeLinecap:`round`,children:[(0,Kt.jsx)(`path`,{d:`M14 22.2 V6.2`}),(0,Kt.jsx)(`path`,{d:`M14 22.2 L9.4 7.2`}),(0,Kt.jsx)(`path`,{d:`M14 22.2 L18.6 7.2`}),(0,Kt.jsx)(`path`,{d:`M14 22.2 L5.8 10.6`}),(0,Kt.jsx)(`path`,{d:`M14 22.2 L22.2 10.6`})]}),(0,Kt.jsx)(`path`,{d:`M11 22.6 C12 24.4 16 24.4 17 22.6`,fill:`#f4b678`,stroke:`#b4632a`,strokeWidth:`1.5`,strokeLinecap:`round`})]}),textos:{titulo:`El surf`,lugar:`Escoge la playa`,empezar:`¡A surfear!`,preparando:`Preparando la ola…`,dedo:`Desliza el dedo para subir la ola y toca Pirueta`,teclado:`Muévete con las flechas y haz piruetas con la barra de espacio`,toca:`Toca el arco con tu respuesta.`,otroPaisaje:`Otra playa`,llegada:`¡Llegaste a la bahía!`,foto:`Tu amigo celebra con los delfines`,premio:[`delfín`,`delfines`],recurso:[`concha`,`conchas`],reunio:e=>e===1?`1 delfín nadó contigo`:`${e} delfines nadaron contigo`}});export{qt as MotorSurf};