import{$ as e,$t as t,At as n,Cn as r,Ct as i,F as a,Ft as o,G as s,Hi as c,I as l,Mt as u,Nt as d,On as f,P as p,Pt as m,Rn as h,U as g,Y as _,Yt as v,Zt as y,an as b,at as x,cn as S,dt as C,et as w,fn as T,ft as E,in as D,ir as O,kn as k,nn as ee,q as A,rr as te,rt as j,sr as M,un as ne,ut as N,vn as P,wt as re,zt as ie}from"./index-BunAl7Y5.js";import{t as F}from"./wind-Cw2jjcf3.js";import{n as I,t as ae}from"./jinete-BIZYNwd-.js";import{i as oe}from"./preguntasCarrera-AJaLUuVu.js";import{t as L}from"./puertasPista-Do35k2aI.js";import{t as R}from"./audioJuego-BBmM6TRn.js";import{t as se}from"./sonidosReales-govCDdqE.js";import{a as ce,i as le,n as ue,r as de,t as fe}from"./particulas-DXGcPb0f.js";import{t as pe}from"./cielo-CTl1orcm.js";import{a as me,i as he,o as ge,r as _e,s as z,t as ve}from"./piezas-DrKLkoyo.js";import{t as ye}from"./BufferGeometryUtils-BF_RdLJf.js";import{t as be}from"./carteles-CzTz29ia.js";import{n as xe,t as Se}from"./esqueleto-DwQN8bTt.js";var B=te(`waves`,[[`path`,{d:`M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1`,key:`knzxuh`}],[`path`,{d:`M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1`,key:`2jd2cc`}],[`path`,{d:`M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1`,key:`rd2r6e`}]]);c();var V=48,H=V/2;function U(t,r=`alta`){let i=new x,a=[],o=e=>(a.push(e),e),s=Array.from({length:V},(e,t)=>({x:0,y:0,s:-999,activa:!1,toma:-1,fase:t*1.37,esCaracol:t%2==1})),c=0,l=o(ge(t,{roughness:.24,metalness:.14})),f=null,p=null,m=!0,h=_e(ve).then(n=>{if(!m)return;let a=n.get(`concha`);a&&(f=new E(a,l,H),f.instanceMatrix.setUsage(e),f.frustumCulled=!1,f.castShadow=r===`alta`,f.castShadow&&(f.customDepthMaterial=t.sombra),f.count=0,f.visible=!1,i.add(f));let o=n.get(`caracol`);o&&(p=new E(o,l,H),p.instanceMatrix.setUsage(e),p.frustumCulled=!1,p.castShadow=r===`alta`,p.castShadow&&(p.customDepthMaterial=t.sombra),p.count=0,p.visible=!1,i.add(p))}),g=o(new y(1.45,1.45).rotateX(-Math.PI*.5)),_=o(new C);_.index=g.index,_.setAttribute(`position`,g.attributes.position),_.setAttribute(`uv`,g.attributes.uv);let v=new Float32Array(192),b=new Float32Array(V);for(let e=0;e<V;e++)b[e]=e*1.37;let S=new N(v,4);S.setUsage(e),_.setAttribute(`aCentro`,S),_.setAttribute(`aFase`,new N(b,1)),_.instanceCount=V;let D=o(new T({uniforms:{...t.uniforms},vertexShader:`
        ${le}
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
      `,transparent:!0,depthWrite:!1,side:2})),O=new d(_,D);O.frustumCulled=!1,O.renderOrder=3,i.add(O);let A=new u,te=new k,j=new ee,M=new w,ne=new k,P=0;return{grupo:i,puntos:i,listo:h,poner:e=>{for(let t=0;t<e.length;t++){let n=e[t],r=c;c=(c+1)%V;let i=s[r];i.x=n.x,i.y=n.y,i.s=n.s,i.activa=!0,i.toma=-1}},recoger:(e,t,n,r,i)=>{for(let a=0;a<V;a++){let o=s[a];!o.activa||Math.abs(o.s-n)>2.4||Math.hypot(o.x-e,o.y-t)>r||(o.activa=!1,o.toma=0,i(o.x,o.y))}},actualizar:(e,r,i,a)=>{P+=e;let o=t.s,c=0,l=0;for(let t=0;t<V;t++){let a=s[t];if(!a.activa&&a.toma<0){v[t*4+3]=0;continue}if(a.toma>=0&&(a.toma+=e/.42,a.toma>=1)){a.toma=-1,v[t*4+3]=0;continue}let u=a.s-o;if(!(a.toma>=0||u>-10&&u<126)){v[t*4+3]=0;continue}let d=Math.sin(P*2.6+a.fase)*.16,m=a.x,h=a.y+.36+d,g=-u,_=1.38,y=(1-Math.max(0,Math.min(1,(u-86)/36)))*.92;if(a.toma>=0){let e=a.toma,t=e*e;m=n.lerp(m,r,t),h=n.lerp(h,i+.95,t),g=n.lerp(g,-.4,t);let o=e*9.5+a.fase,s=1.3*Math.sin(e*Math.PI);m+=Math.cos(o)*s,h+=Math.sin(o)*s*.65,_*=1-e*.65,y*=1-e}te.set(m,h,g),j.setFromEuler(M.set(.18*Math.sin(P*1.9+a.fase),P*2.1+a.fase,0,`YXZ`)),ne.setScalar(_),A.compose(te,j,ne),a.esCaracol?p&&l<H&&p.setMatrixAt(l++,A):f&&c<H&&f.setMatrixAt(c++,A),v[t*4]=m,v[t*4+1]=h-.18,v[t*4+2]=g,v[t*4+3]=y}f&&(f.count=c,f.visible=c>0,c>0&&(f.instanceMatrix.needsUpdate=!0)),p&&(p.count=l,p.visible=l>0,l>0&&(p.instanceMatrix.needsUpdate=!0)),O.visible=c+l>0,O.visible&&(S.needsUpdate=!0)},disponer:()=>{m=!1,f?.dispose(),p?.dispose();for(let e of a)e.dispose()}}}var W=180,G=24,K=400;function Ce(e,t){let n=z(22.5,31.5,-e),r=z(32,62,-e)*(2.6+.95*Math.sin(t*.042+e*.08)+.45*Math.cos(t*.095));return-.78*(1-n)+n*.42+r}var we=`
float alturaPlaya(float x, float sAbs) {
  float tierra = smoothstep(22.5, 31.5, -x);
  float duna = smoothstep(32.0, 62.0, -x) * (2.6 + 0.95 * sin(sAbs * 0.042 + x * 0.08) + 0.45 * cos(sAbs * 0.095));
  float bajo = -0.78 * (1.0 - tierra);
  return bajo + tierra * 0.42 + duna;
}
`;function Te(e,t,n=0){let r=e.index?e.toNonIndexed():e,i=new g(t),o=r.attributes.position.count,s=new Float32Array(o*3),c=new Float32Array(o).fill(n);for(let e=0;e<o;e++)i.toArray(s,e*3);return r.setAttribute(`color`,new a(s,3)),r.setAttribute(`aBrazo`,new a(c,1)),r.deleteAttribute(`uv`),r}function Ee(){let e=[],t=(t,n,r,i,a)=>{t.translate(r,i,a);let o=Te(t,n);t.dispose(),e.push(o)};for(let e of[-1.45,1.45])for(let n of[-1.45,1.45])t(new A(.11,.13,2.75,7),`#8c5a32`,e,1.35,n);t(new p(3.15,.14,.72),`#b87d44`,0,1.15,1.25),t(new p(3,1.02,.48),`#a06a38`,0,.56,1.25),t(new s(2.85,1.65,10),`#d9b568`,0,3.35,0),t(new s(2.35,1.15,10),`#c8a052`,0,3.72,0),t(new A(.16,.24,.35,8),`#7a4d28`,0,4.3,0);let n=ye(e,!1);for(let t of e)t.dispose();return n.computeVertexNormals(),n}function De(){let e=[],t=(t,n,r,i,a,o=0,s=0,c=0)=>{o&&t.rotateX(o),s&&t.rotateY(s),c&&t.rotateZ(c),t.translate(r,i,a);let l=Te(t,n);t.dispose(),e.push(l)},n=new A(.76,.48,3.8,10,1,!1);n.scale(1.12,1,.62),t(n,`#ffffff`,0,.46,0,Math.PI*.5),t(new s(.68,1.05,8),`#ffffff`,0,.52,-2.32,-Math.PI*.5),t(new p(1.48,.08,.34),`#d8a668`,0,.72,-.7),t(new p(1.52,.08,.34),`#d8a668`,0,.72,.55),t(new p(1.32,.08,.42),`#d8a668`,0,.72,1.5);let r=ye(e,!1);for(let t of e)t.dispose();return r.computeVertexNormals(),r}function Oe(){let e=[],t=(t,n,r,i,a,o=0,s=0)=>{o&&t.rotateZ(o),t.translate(r,i,a);let c=Te(t,n,s);t.dispose(),e.push(c)};t(new A(.08,.075,.64,7),`#c98e62`,-.13,.32,0),t(new A(.08,.075,.64,7),`#c98e62`,.13,.32,0),t(new A(.24,.25,.34,9),`#2f5f9e`,0,.74,0),t(new A(.22,.25,.58,10),`#ffffff`,0,1.18,0),t(new P(.21,10,8),`#d49a6a`,0,1.66,0),t(new A(.36,.38,.04,12),`#e8cb82`,0,1.82,0),t(new A(.18,.22,.14,10),`#e8cb82`,0,1.89,0),t(new A(.225,.225,.04,10),`#d9483b`,0,1.85,0),t(new A(.06,.055,.48,7),`#d49a6a`,-.32,1.14,0,.28,0),t(new A(.06,.055,.56,7),`#d49a6a`,.34,1.58,0,-.45,1);let n=ye(e,!1);for(let t of e)t.dispose();return n.computeVertexNormals(),n}function ke(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${a.call(e)}|costa-${n}-${t}-${r}`,e.onBeforeCompile=(n,a)=>{i.call(e,n,a);let o=r===`vecino`?`attribute vec3 aTono;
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
          diffuseColor.rgb = mix(diffuseColor.rgb, vTonoC, esBlanco);`))},e.needsUpdate=!0,e}function q(e,t,n){let r=new C;e.index&&r.setIndex(new a(e.index.array,1));for(let t of[`position`,`normal`,`uv`,`color`,`aBrazo`]){let n=e.attributes[t];n instanceof a&&r.setAttribute(t,new a(n.array,n.itemSize,n.normalized))}return r.setAttribute(`aInst`,new N(t,4)),n&&r.setAttribute(`aTono`,new N(n,3)),r.instanceCount=t.length/4,r}function J(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=.9+.08*Math.sin(t/64*Math.PI*12+Math.sin(n/64*Math.PI*4)),i=(t*64+n)*4;e[i]=Math.round(240*r),e[i+1]=Math.round(214*r),e[i+2]=Math.round(166*r),e[i+3]=255}let t=new _(e,64,64,b);return t.colorSpace=ne,t.wrapS=t.wrapT=S,t.needsUpdate=!0,t}function Ae(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.round((.5+.5*Math.sin(n/64*Math.PI*8)*Math.cos(t/64*Math.PI*8))*255),i=(t*64+n)*4;e[i]=r,e[i+1]=r,e[i+2]=r,e[i+3]=255}let t=new _(e,64,64,b);return t.wrapS=t.wrapT=S,t.needsUpdate=!0,t}function je(e,t,n){let i=new x,c=[],u=e=>(c.push(e),e),f=n,p=!0,h=u(new l),_=new Float32Array(5355),v=0;for(let e=0;e<=84;e++){let t=G-e/84*210;for(let e=0;e<=20;e++){let n=-76+e/20*55;_[v++]=n,_[v++]=0,_[v++]=t}}let y=new Uint32Array(10080),b=0;for(let e=0;e<84;e++)for(let t=0;t<20;t++){let n=e*21+t,r=n+1,i=n+20+1,a=i+1;y[b++]=n,y[b++]=r,y[b++]=i,y[b++]=r,y[b++]=a,y[b++]=i}h.setAttribute(`position`,new a(_,3)),h.setIndex(new a(y,1));let C=u(J()),w=u(Ae()),E={value:C},O={value:w},k=new r,ee=(e,t,n)=>new Promise(r=>{let i=k.load(M(e),e=>{p?(n&&(e.colorSpace=ne),e.wrapS=e.wrapT=S,e.anisotropy=f===`baja`?1:4,u(e),t.value=e,r()):(e.dispose(),r())},void 0,()=>{i.dispose(),r()})}),A=u(new T({uniforms:{...e.uniforms,uTexArena:E,uTexEspuma:O,uArenaSeca:{value:new g(t.arena.seca)},uArenaMojada:{value:new g(t.arena.mojada)},uVeg:{value:new g(t.arena.vegetacion)},uEspuma:{value:new g(t.agua.espuma)},uNiebla:{value:new g(t.colores.niebla)}},vertexShader:`
        ${le}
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
      `,transparent:!0})),te=new d(h,A);te.frustumCulled=!1,te.renderOrder=-3,i.add(te);let j=u(ke(ge(e,{roughness:.76}),W,`fijo`,`fijo`)),N=u(ke(ge(e,{roughness:.74,side:2}),W,`palma`,`palma`)),P=u(ke(ge(e,{roughness:.6}),W,`bote`,`tinte`)),re=u(ke(ge(e,{roughness:.72}),W,`vecino`,`vecino`)),ie=u(ke(ge(e,{roughness:.7}),K,`faro`,`fijo`)),F=(t,n,r)=>u(ke(e.doblar(new o({depthPacking:D})),t,`s-${n}`,r)),I=F(W,`fijo`,`fijo`),ae=F(W,`palma`,`palma`),oe=F(K,`faro`,`fijo`),L=[],R=(e,t)=>t===`alta`?e[0]:t===`media`?e[1]:e[2],se=(e,t,n,r,a,o)=>{let s=u(q(e,t,o)),c=new d(s,n);c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!!r&&f!==`baja`,r&&(c.customDepthMaterial=r);let l=t.length/4;s.instanceCount=Math.min(l,R(a,f)),L.push({geo:s,malla:c,total:l,cuentas:a,sombra:!!r}),i.add(c)},ce=he(6143+t.id.length*97),ue=(e,t,n,r,i,a)=>{let o=new Float32Array(e*4);for(let s=0;s<e;s++){let c=(s+.15+ce()*.7)/e*W,l=-(t+ce()*(n-t)),u=r+ce()*(i-r),d=a?Math.PI*.5+(ce()-.5)*.65:ce()*Math.PI*2;o[s*4]=l,o[s*4+1]=c,o[s*4+2]=u,o[s*4+3]=d}return o};se(u(Ee()),ue(5,35,49,1.05,1.25,!0),j,I,[5,4,2]);let de=u(De()),fe=[`#e64b3c`,`#1fa6b8`,`#f5b82e`,`#2f72d4`,`#ff7b47`,`#3cb371`],pe=new Float32Array(18),me=new g;for(let e=0;e<6;e++)me.set(fe[e%fe.length]).toArray(pe,e*3);se(de,ue(6,27.5,33.5,.95,1.15,!0),P,null,[6,4,2],pe);let z=u(Oe()),ye=[`#ff6b6b`,`#ffd166`,`#2ec4b6`,`#8a5fd0`,`#ff8c42`,`#4ea8de`,`#f278a8`,`#52b788`],be=new Float32Array(24);for(let e=0;e<8;e++)me.set(ye[e%ye.length]).toArray(be,e*3);se(z,ue(8,28,37.5,1.05,1.22,!0),re,null,[8,5,3],be);let xe=t.id===`atardecer`,Se=-34.5,B=u(new s(4.2,26,16,6,!0));B.translate(0,-13,0);let V=new Float32Array(B.attributes.position.count*3);for(let e=0;e<B.attributes.position.count;e++)V.fill(Math.max(0,1+B.attributes.position.getY(e)/26)**1.6,e*3,e*3+3);B.setAttribute(`color`,new a(V,3)),B.rotateX(Math.PI*.5);let H=u(e.doblar(new m({color:`#ffe08a`,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:2,side:2}))),U=new d(B,H);U.frustumCulled=!1,U.renderOrder=7,i.add(U);let Te=_e(ve).then(e=>{if(!p)return;let t=e.get(`palmera_playa`);t&&se(t,ue(16,30,58,1.05,1.55,!1),N,ae,[16,9,4]);let n=e.get(`castillo_arena`);n&&se(n,ue(4,27.5,32.5,1.1,1.45,!0),j,null,[4,2,1]);let r=e.get(`roca_mar`);r&&se(r,ue(7,24.5,36.5,.9,1.5,!1),j,I,[7,4,2]);let i=e.get(`faro`);if(i){let e=new Float32Array([Se,115,1.25,.45]);se(i,e,ie,oe,[1,1,1])}});return{grupo:i,listo:Promise.all([ee(`/texturas/mar/arena.webp`,E,!0),ee(`/texturas/mar/espuma.webp`,O,!1),Te]).then(()=>void 0),actualizar:(e,t,n)=>{let r=((115-t+G)%K+K)%K-G,i=xe&&r>-24&&r<175&&f!==`baja`;if(U.visible=i,i){let e=Ce(Se,t+r)+14;U.position.set(Se,e,-r),U.rotation.y=n*.85}},cambiarCalidad:e=>{f=e;for(let t=0;t<L.length;t++){let n=L[t];n.malla.castShadow=n.sombra&&e!==`baja`,n.geo.instanceCount=Math.min(n.total,R(n.cuentas,e))}let t=e===`baja`?1:4;E.value.anisotropy=t,O.value.anisotropy=t},disponer:()=>{p=!1;for(let e of c)e.dispose()}}}var Y=12,X=6,Me=6,Z=4,Ne=20,Pe=7,Fe=3,Ie=140;function Le(e,t,n,r,i={}){let a=ge(e,i),o=a.onBeforeCompile,s=a.customProgramCacheKey;return a.customProgramCacheKey=()=>`${s.call(a)}|fauna-${t}`,a.onBeforeCompile=(e,t)=>{o.call(a,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${n}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${r}`)},a}function Re(r){let{camino:i,mar:o,calidad:s}=r,c=r.calmado??!1,f=new x,p=[],m=e=>(p.push(e),e),h=new u,g=new k,_=new k,v=new ee,y=new w,b=m(Le(i,`cetaceo`,`attribute vec3 aOnda;`,`float cola = smoothstep(-0.7, 1.25, position.z);
       float onda = sin(position.z * 2.5 - uTiempo * aOnda.y + aOnda.x) * aOnda.z;
       transformed.y += onda * cola;
       transformed.x += onda * 0.18 * cola;`,{roughness:.42,metalness:.05})),S=m(Le(i,`ballena`,``,`float colaB = smoothstep(-2.5, 5.5, position.z);
       transformed.y += sin(position.z * 0.55 - uTiempo * 2.2) * 0.34 * colaB;`,{roughness:.46,metalness:.04})),C=m(Le(i,`tortuga`,`attribute vec3 aOnda;`,`float aletaT = max(0.0, abs(position.x) - 0.26);
       float rema = sin(uTiempo * aOnda.y + aOnda.x);
       transformed.y += aletaT * rema * 0.48;
       transformed.z += aletaT * cos(uTiempo * aOnda.y + aOnda.x) * 0.16;`,{roughness:.54})),D=m(Le(i,`manta`,`attribute vec3 aOnda;`,`float alaM = max(0.0, abs(position.x) - 0.18);
       transformed.y += alaM * sin(uTiempo * aOnda.y - abs(position.x) * 2.1 + aOnda.x) * 0.34;`,{roughness:.48})),O=m(Le(i,`pez`,`attribute vec3 aOnda;`,`float alaP = max(0.0, abs(position.x) - 0.04);
       transformed.y += alaP * sin(uTiempo * 22.0 + aOnda.x) * 0.22;`,{roughness:.28,metalness:.22})),A=m(Le(i,`pelicano`,`attribute vec3 aOnda;`,`float alaA = max(0.0, abs(position.x) - 0.16);
       float bate = sin(uTiempo * aOnda.y + aOnda.x);
       transformed.y += alaA * (bate * 0.46 + 0.06) - alaA * alaA * bate * 0.12;`,{roughness:.72})),te=m(ge(i,{roughness:.65,side:2})),j=null,M=null,ne=null,P=null,re=null,ie=null,F=null,I=he(9127),ae=(t,n,r,a,o,c,l)=>{let u=m(t.clone());if(a){let e=new Float32Array(r*3);for(let t=0;t<r;t++)e[t*3]=I()*Math.PI*2,e[t*3+1]=c*(.88+I()*.24),e[t*3+2]=l;u.setAttribute(`aOnda`,new N(e,3))}let d=new E(u,n,r);return d.instanceMatrix.setUsage(e),d.frustumCulled=!1,d.castShadow=o&&s!==`baja`,d.receiveShadow=!1,d.castShadow&&(d.customDepthMaterial=i.sombra),d.count=0,d.visible=!1,f.add(d),d},oe=!0,L=_e(ve).then(e=>{if(!oe)return;let t=e.get(`delfin`);t&&(j=ae(t,b,Y,!0,!0,7.2,.26));let n=e.get(`ballena`);n&&(M=new d(n,S),M.frustumCulled=!1,M.visible=!1,M.castShadow=s===`alta`,M.castShadow&&(M.customDepthMaterial=i.sombra),f.add(M));let r=e.get(`tortuga`);r&&(ne=ae(r,C,Me,!0,!1,2.8,1));let a=e.get(`mantarraya`);a&&(P=ae(a,D,Z,!0,!1,3.2,1));let o=e.get(`pez_volador`);o&&(re=ae(o,O,Ne,!0,!1,20,1));let c=e.get(`pelicano`);c&&(ie=ae(c,A,Pe,!0,s===`alta`,5.2,1));let l=e.get(`velero`);l&&(F=ae(l,te,Fe,!1,s!==`baja`,0,0))}),R=new Float32Array(420),se=new Float32Array(Ie),ce=new Float32Array(Ie),ue=new Float32Array(Ie),de=new Float32Array(Ie),fe=new Float32Array(Ie),pe=new Float32Array(Ie),me=new Float32Array(Ie),ye=0,be=0,xe=m(new l),Se=new a(R,3),B=new a(pe,1),V=new a(me,1);Se.setUsage(e),B.setUsage(e),V.setUsage(e),xe.setAttribute(`position`,Se),xe.setAttribute(`aTam`,B),xe.setAttribute(`aOpac`,V);let H=m(new T({uniforms:{...i.uniforms},vertexShader:`
        ${le}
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
      `,transparent:!0,depthWrite:!1})),U=new t(xe,H);U.frustumCulled=!1,U.renderOrder=6,U.visible=!1,f.add(U);let W=(e,t,n,r,i,a,o,s)=>{let c=ye;ye=(ye+1)%Ie,de[c]<=0&&be++,R[c*3]=e,R[c*3+1]=t,R[c*3+2]=n,se[c]=r,ce[c]=i,ue[c]=a,de[c]=o,fe[c]=o,pe[c]=s,me[c]=.86,U.visible=!0},G=[],K=0,Ce=!1,we=-1,Te=!1,Ee=0,De=0,Oe=!1,ke=Array.from({length:5},(e,t)=>({fase:t*1.15,enSalto:!1,tSalto:0,voltereta:t%2==0,salpicoSalida:!1,salpicoEntrada:!1,xActual:0})),q=Array.from({length:X},(e,t)=>({fase:t*1.4,enSalto:!1,tSalto:0,voltereta:t%2==0,salpicoSalida:!1,salpicoEntrada:!1,xActual:(t%2==0?-1:1)*(5.6+Math.floor(t/2)*1.3)})),J=Array.from({length:Ne},(e,t)=>({dx:-5+t%5*2.6+(I()-.5)*1.2,dz:-4-Math.floor(t/5)*4.2+(I()-.5)*1.8,fase:I()*3.8,vel:10.5+I()*4.2,alto:.45+I()*.95})),Ae=!1,je=0,Re=!1,Q=!1;return{grupo:f,listo:L,poner:e=>{G.length=0;for(let t=0;t<e.length;t++)G.push({tipo:e[t].tipo,s:e[t].s,lado:e[t].lado,avisado:!1,t:0});Ae=!1,Re=!1,Q=!1},angosto:e=>{Ce=e},acompanar:e=>{K=Math.max(0,Math.min(X,Math.floor(e)))},saltoJuntos:()=>{we=0;for(let e=0;e<X;e++)q[e].salpicoSalida=!1,q[e].salpicoEntrada=!1},celebrarBahia:e=>{if(Te=e,Ee=0,e)for(let e=0;e<X;e++)q[e].salpicoSalida=!1,q[e].salpicoEntrada=!1},actualizar:(e,t,r,i,a)=>{let l=Oe?t-De:0;Oe=!0,De=t;let u=0,d=0,f=0,p=0,m=0,b=0,x=!1;we>=0&&(we+=e,we>2.6&&(we=-1));let S=Math.min(s===`baja`?3:X,K);for(let a=0;a<S&&u<X;a++){let s=q[a],l=a%2==0?-1:1,d=Math.floor(a/2),f,p,m,b=0,x=0;if(Te){let t=S>1?a/(S-1)-.5:0,n=i+2.4+t*11.5;s.xActual+=(n-s.xActual)*(1-Math.exp(-3.2*e)),f=-5.5-Math.abs(t)*5.2-a%2*2.2;let l=((r*.55+a*.21)%1+1)%1;if(l<.62){let e=l/.62;!s.salpicoSalida&&e>.05&&(s.salpicoSalida=!0,o.salpicar(s.xActual,f,.8)),!s.salpicoEntrada&&e>.9&&(s.salpicoEntrada=!0,o.salpicar(s.xActual,f,.9)),p=-.25+Math.sin(e*Math.PI)*2.55,m=(.5-e)*1.15,!c&&s.voltereta&&(m-=Math.PI*2*z(.16,.84,e))}else s.salpicoSalida=!1,s.salpicoEntrada=!1,p=-.18+Math.sin(r*3+s.fase)*.25,m=Math.cos(r*3+s.fase)*.2;x=-.5+t*.55}else{let t=i+l*(Ce?2.6+d*.6:5.2+d*1.45);if(t=n.clamp(t,-14,10.5),s.xActual+=(t-s.xActual)*(1-Math.exp(-3.5*e)),f=(Ce?7.6:2.4)+d*3.1+Math.sin(r*1.4+s.fase)*.9,p=Math.sin(r*2.6+s.fase)*.34-.14,m=Math.cos(r*2.6+s.fase)*.22,we>=0){let e=we-a*.08,t=1.45;if(e>0&&e<t){let n=e/t;!s.salpicoSalida&&n>.04&&(s.salpicoSalida=!0,o.salpicar(s.xActual,f,.85)),!s.salpicoEntrada&&n>.92&&(s.salpicoEntrada=!0,o.salpicar(s.xActual,f,.95)),p=-.25+Math.sin(n*Math.PI)*2.6,m=(.5-n)*1.15,c||(s.voltereta?m-=Math.PI*2*z(.15,.85,n):b=l*Math.PI*2*z(.12,.88,n))}}else s.salpicoSalida=!1,s.salpicoEntrada=!1}let C=o.altura(s.xActual,t+f,r);g.set(s.xActual,C+p,-f),v.setFromEuler(y.set(m,x,b,`YXZ`)),_.setScalar(1),h.compose(g,v,_),j?.setMatrixAt(u++,h)}if(Te&&M){x=!0;let n=i+8.6,a=o.altura(n,t+-15.5,r),s=Math.sin(r*2.3)*(c?.1:.24);Ee+=e;let l=z(3.2,5.4,Ee);M.visible=l>0,M.position.set(n,a-1.55-9*(1-l)+Math.sin(r*1.3)*.28,15.5),M.rotation.set(-1.32,-.58,s,`YXZ`)}for(let l=0;l<G.length;l++){let S=G[l],C=S.s-t;if(!(C<168&&C>-36))continue;let w=S.tipo===`ballena`?75:S.tipo===`pelicanos`||S.tipo===`veleros`?48:28;if(!S.avisado&&C<w&&(S.avisado=!0,a(S.tipo)),S.avisado&&(S.t+=e),S.tipo===`delfines`&&j){let e=s===`baja`?3:5;for(let a=0;a<e&&u<X;a++){let e=ke[a],s=a%3==0?-S.lado:S.lado,l=i+s*(5.4+a%3*1.4);Math.abs(l-i)<4.5&&(l=i+s*4.8),l=n.clamp(l,-15,11);let d=C+(a-2)*3.4,f=o.altura(l,t+d,r),p=((r*.42+e.fase*.25)%1+1)%1,m=p<.56,b,x,w=0;if(m){let t=p/.56;e.enSalto||(e.enSalto=!0,e.salpicoSalida=!1,e.salpicoEntrada=!1),!e.salpicoSalida&&t>.05&&d>-4&&d<55&&(e.salpicoSalida=!0,o.salpicar(l,d,.85)),!e.salpicoEntrada&&t>.9&&d>-4&&d<55&&(e.salpicoEntrada=!0,o.salpicar(l,d,.95)),b=-.35+Math.sin(t*Math.PI)*2.6,x=(.5-t)*1.25,c||(e.voltereta?x-=Math.PI*2*z(.15,.86,t):w=s*Math.PI*2*z(.12,.88,t))}else{e.enSalto=!1;let t=(p-.56)/.44;b=-.22+Math.sin(t*Math.PI*2)*.32,x=Math.cos(t*Math.PI*2)*.24}g.set(l,f+b,-d),v.setFromEuler(y.set(x,0,w,`YXZ`)),_.setScalar(1.04),h.compose(g,v,_),j.setMatrixAt(u++,h)}}else if(S.tipo===`ballena`&&M&&!x){x=!0;let i=S.lado>0?28:-16,a=C,c=o.altura(i,t+a,r),l=S.avisado&&S.t>0?S.t%9.2:r%9.2;if(l<1.5){if(Ae=!1,M.visible=!0,M.position.set(i,c-1.05+Math.sin(l*2.1)*.25,-a),M.rotation.set(.08,S.lado>0?.55:-.55,0,`YXZ`),je-=e,je<=0){je=.045;for(let e=0;e<3;e++)W(i+(Math.random()-.5)*.6,c+1.5,-a-2.6+(Math.random()-.5)*.6,(Math.random()-.5)*1.8,8.5+Math.random()*3.5,(Math.random()-.5)*1.8,.85+Math.random()*.35,.85+Math.random()*.65)}}else if(l<5){let e=(l-1.5)/3.5,t=Math.sin(e*Math.PI);M.visible=!0,M.position.set(i,c-2.6+t*11.4,-a+(e-.5)*4.5);let r=n.lerp(.88,-.78,z(.05,.95,e)),u=S.lado*z(.18,.78,e)*1.45;if(M.rotation.set(r,S.lado>0?.65:-.65,u,`YXZ`),!Ae&&e>.9){Ae=!0,o.salpicar(i,a,2.4);let e=s===`baja`?28:54;for(let t=0;t<e;t++){let n=t/e*Math.PI*2+Math.random()*.25,r=3.2+Math.random()*3.8;W(i+Math.cos(n)*r,c+.5,-a+Math.sin(n)*r,Math.cos(n)*(3.5+Math.random()*3.5),7.2+Math.random()*6.5,Math.sin(n)*(3.5+Math.random()*3.5),1.05+Math.random()*.55,1.3+Math.random()*1.1)}}}else if(l<7.8){let e=(l-5)/2.8,t=Math.sin(e*Math.PI);M.visible=!0,M.position.set(i,c-5.8+t*4.5,-a-1.5),M.rotation.set(-1.28,S.lado>0?.55:-.55,0,`YXZ`)}else M.visible=!1}else if(S.tipo===`tortugas`&&ne){let e=s===`baja`?3:Me;for(let n=0;n<e&&d<Me;n++){let e=S.lado*(3.8+n%3*3.1)-(S.lado>0?4.8:0)+Math.sin(r*.5+n*2.1)*1.1,i=C+(n-2)*3.8,a=o.altura(e,t+i,r);g.set(e,a-.52+Math.sin(r*1.2+n)*.08,-i),v.setFromEuler(y.set(.06,Math.cos(r*.5+n*2.1)*.35,0,`YXZ`)),_.setScalar(1.05+n%2*.15),h.compose(g,v,_),ne.setMatrixAt(d++,h)}}else if(S.tipo===`mantas`&&P){let e=s===`baja`?2:Z;for(let n=0;n<e&&f<Z;n++){let e=(n===0?S.lado*5.2:-8+n*4.2)+Math.sin(r*.65+n*1.9)*1.4,i=C+(n-1)*5.2,a=o.altura(e,t+i,r),s=-.62+Math.sin(r*1.1+n)*.12,c=.05,l=Math.cos(r*.65+n*1.9)*.14;if(n===0){let t=((r*.34+.2)%1+1)%1;if(t<.48){let n=t/.48;!Re&&n>.06&&i>-4&&i<65&&(Re=!0,o.salpicar(e,i,1.1)),!Q&&n>.88&&i>-4&&i<65&&(Q=!0,o.salpicar(e,i,1.25)),s=-.35+Math.sin(n*Math.PI)*2.35,c=(.45-n)*.85,l=Math.sin(n*Math.PI)*S.lado*.38}else Re=!1,Q=!1}g.set(e,a+s,-i),v.setFromEuler(y.set(c,-l*.4,l,`YXZ`)),_.setScalar(1+(n===0?.15:0)),h.compose(g,v,_),P.setMatrixAt(f++,h)}}else if(S.tipo===`peces`&&re){let e=s===`baja`?12:Ne;for(let n=0;n<e&&p<Ne;n++){let e=J[n],i=((r*.55+e.fase)%1+1)%1,a=(i-.5)*19*-S.lado,s=e.dx+a,c=C+e.dz+Math.sin(i*Math.PI)*2.5,l=o.altura(s,t+c,r),u=Math.sin(i*Math.PI);g.set(s,l-.15+u*e.alto,-c);let d=S.lado>0?Math.PI*.44:-Math.PI*.44;v.setFromEuler(y.set((.45-i)*.45,d,0,`YXZ`)),_.setScalar(1.15),h.compose(g,v,_),re.setMatrixAt(p++,h)}}else if(S.tipo===`pelicanos`&&ie){let e=s===`baja`?3:Pe,t=S.lado*7.5+Math.sin(r*.35)*3.5;for(let n=0;n<e&&m<Pe;n++){let e=Math.ceil(n/2),i=n%2==0?1:-1,a=t+(n===0?0:i*e*2.8),o=C-e*2.4,s=7.4+e*.35+Math.sin(r*1.1+n*.7)*.45;g.set(a,s,-o),v.setFromEuler(y.set(.04,Math.PI+Math.cos(r*.35)*.18,Math.sin(r*.8+n)*.08,`YXZ`)),_.setScalar(1.12),h.compose(g,v,_),ie.setMatrixAt(m++,h)}}else if(S.tipo===`veleros`&&F){let e=s===`baja`?2:Fe;for(let n=0;n<e&&b<Fe;n++){let e=S.lado>0?22+n*9.5:-15.5-n*3.4,i=C+(n-1)*14,a=o.altura(e,t+i,r),s=Math.sin(r*1.35+n*2.1)*.085,c=Math.cos(r*1.05+n*1.7)*.11;g.set(e,a-.18,-i),v.setFromEuler(y.set(s,S.lado>0?-.35+n*.22:.42-n*.15,c,`YXZ`)),_.setScalar(1.25+n%2*.2),h.compose(g,v,_),F.setMatrixAt(b++,h)}}}M&&!x&&(M.visible=!1);let C=(e,t)=>{e&&(e.count=t,e.visible=t>0,t>0&&(e.instanceMatrix.needsUpdate=!0))};if(C(j,u),C(ne,d),C(P,f),C(re,p),C(ie,m),C(F,b),be>0){let t=0;for(let n=0;n<Ie;n++){if(de[n]<=0)continue;if(de[n]-=e,de[n]<=0){de[n]=0,me[n]=0;continue}t++;let r=1-de[n]/fe[n];ce[n]-=11.8*e,R[n*3]+=se[n]*e,R[n*3+1]+=ce[n]*e,R[n*3+2]+=ue[n]*e+l,me[n]=.85*(1-r*r)}be=t,U.visible=be>0,Se.needsUpdate=!0,B.needsUpdate=!0,V.needsUpdate=!0}},disponer:()=>{oe=!1,j?.dispose(),ne?.dispose(),P?.dispose(),re?.dispose(),ie?.dispose(),F?.dispose();for(let e of p)e.dispose()}}}var Q=6,ze=9,Be=3.6,Ve=3.4,He=.36,Ue=120,We=new g(`#fff3d6`),Ge=new g(`#8d9aa3`),Ke=[`#ff6b81`,`#ffd23f`,`#2ec4b6`,`#ffffff`,`#ff9f1c`,`#7ec8ff`];function qe(){let e=[],t=2.16,n=1.5999999999999996,r=[];for(let e=0;e<=5;e++)r.push(new k(-2.16,e/5*n,0));for(let e=1;e<18;e++){let i=Math.PI-e/18*Math.PI;r.push(new k(Math.cos(i)*t,n+Math.sin(i)*(t-He*.15),0))}for(let e=5;e>=0;e--)r.push(new k(t,e/5*n,0));let i=[],o=[],s=[],c=[],u=[],d=new k,f=new k,p=new k(0,0,1),m=new k,h=new g(`#ffffff`),_=0;for(let e=0;e<r.length;e++){e>0&&(_+=r[e].distanceTo(r[e-1])),e===0?d.subVectors(r[1],r[0]).normalize():e===r.length-1?d.subVectors(r[e],r[e-1]).normalize():d.subVectors(r[e+1],r[e-1]).normalize(),f.set(-d.y,d.x,0).normalize();let t=He*(1+.055*Math.sin(_*Math.PI*1.45));for(let n=0;n<14;n++){let a=n/14*Math.PI*2,l=Math.cos(a),u=Math.sin(a);m.copy(r[e]).addScaledVector(f,l*t).addScaledVector(p,u*t),i.push(m.x,m.y,m.z),o.push(f.x*l,f.y*l,u),s.push(h.r,h.g,h.b),c.push(_)}if(e<r.length-1)for(let t=0;t<14;t++){let n=(t+1)%14,r=e*14+t,i=e*14+n,a=(e+1)*14+n,o=(e+1)*14+t;u.push(r,i,a,r,a,o)}}let v=new l;v.setAttribute(`position`,new j(i,3)),v.setAttribute(`normal`,new j(o,3)),v.setAttribute(`color`,new j(s,3)),v.setAttribute(`aFranja`,new j(c,1)),v.setIndex(u);let y=v.toNonIndexed();v.dispose(),e.push(y);for(let n of[-1,1]){let r=new A(.46,.54,1.5,12);r.rotateX(Math.PI*.5),r.translate(n*t,.14,0);let i=r.toNonIndexed();r.dispose();let o=i.attributes.position.count,s=new Float32Array(o*3).fill(1),c=new Float32Array(o).fill(.2);i.setAttribute(`color`,new a(s,3)),i.setAttribute(`aFranja`,new a(c,1)),i.deleteAttribute(`uv`),e.push(i)}let b=ye(e,!1);for(let t of e)t.dispose();return b}function Je(r){let{camino:i,mar:o,calmado:s}=r,c=new x,f=[],p=e=>(f.push(e),e),m=p(ge(i,{roughness:.36,metalness:.04})),h=m.onBeforeCompile,_=m.customProgramCacheKey;m.customProgramCacheKey=()=>`${_.call(m)}|arco-inflable`,m.onBeforeCompile=(e,t)=>{h.call(m,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aTono;
attribute float aFranja;
varying vec3 vTono;
varying float vFranja;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTono = aTono;
vFranja = aFranja;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTono;
varying float vFranja;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float banda = step(0.46, fract(vFranja * 0.72));
        diffuseColor.rgb *= mix(vTono, vec3(1.0, 0.95, 0.84), banda);`)};let v=p(qe()),b=new N(new Float32Array(27).fill(1),3);v.setAttribute(`aTono`,b);let S=new E(v,m,ze);S.instanceMatrix.setUsage(e),S.frustumCulled=!1,S.castShadow=r.calidad!==`baja`,S.castShadow&&(S.customDepthMaterial=i.sombra),c.add(S);let C=p(ge(i,{roughness:.45})),D=null,O=!0,A=_e(ve).then(t=>{if(!O)return;let n=t.get(`flotador`);n&&(D=new E(n,C,Q),D.instanceMatrix.setUsage(e),D.frustumCulled=!1,c.add(D))}),te=p(new y(Be*.96,Ve*.92,1,1));te.translate(0,-1.564,0);let j=[0,1,2].map(e=>{let t={value:0},n=p(new T({uniforms:{...i.uniforms,uBaja:t,uTono:{value:new g(L[e])}},vertexShader:`
          ${le}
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
        `,transparent:!0,depthWrite:!1,side:2})),r=new d(te,n);return r.frustumCulled=!1,r.visible=!1,r.renderOrder=6,c.add(r),{malla:r,uBaja:t}}),M=be(r.aniso),ne=p(new y(1,1)),P=M.materiales.map((e,t)=>{let n=new x,r=new d(ne,e);r.renderOrder=t===1?13:12;let i=new d(ne,M.equis);return i.renderOrder=14,i.visible=!1,n.add(r,i),n.visible=!1,c.add(n),{raiz:n,hoja:r,equis:i,escala:1,sopla:0}}),re=new Float32Array(360),ie=new Float32Array(360),F=new Float32Array(Ue),I=new Float32Array(Ue),ae=new Float32Array(Ue),oe=new Float32Array(Ue),R=new Float32Array(Ue),se=new Float32Array(Ue),ce=new Float32Array(Ue),ue=0,de=0,fe=p(new l),pe=new a(re,3),me=new a(ie,3),he=new a(se,1),z=new a(ce,1);pe.setUsage(e),me.setUsage(e),he.setUsage(e),z.setUsage(e),fe.setAttribute(`position`,pe),fe.setAttribute(`aColor`,me),fe.setAttribute(`aTam`,he),fe.setAttribute(`aOpac`,z);let ye=p(new T({uniforms:{...i.uniforms},vertexShader:`
        ${le}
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
      `,transparent:!0,depthWrite:!1})),xe=new t(fe,ye);xe.frustumCulled=!1,xe.renderOrder=15,xe.visible=!1,c.add(xe);let Se=new g,B=(e,t,n,i)=>{o.salpicar(e,n,1.45);let a=r.calidad===`baja`?28:54;for(let r=0;r<a;r++){let a=ue;ue=(ue+1)%Ue,oe[a]<=0&&de++;let o=Math.random()*Math.PI*2,s=1.6+Math.random()*4.2;re[a*3]=e+(Math.random()-.5)*2.4,re[a*3+1]=t+1.5+Math.random()*2.2,re[a*3+2]=-n+(Math.random()-.5)*1.2,F[a]=Math.cos(o)*s,I[a]=3.2+Math.random()*5.2,ae[a]=Math.sin(o)*s;let c=.85+Math.random()*.75;oe[a]=c,R[a]=c,se[a]=.34+Math.random()*.28,ce[a]=.96;let l=r%3==0?`#e6fbff`:r%3==1?i:Ke[r%Ke.length];Se.set(l),ie[a*3]=Se.r,ie[a*3+1]=Se.g,ie[a*3+2]=Se.b}xe.visible=!0,pe.needsUpdate=!0,me.needsUpdate=!0,he.needsUpdate=!0,z.needsUpdate=!0},V=Array.from({length:ze},()=>({x:0,y:0,ad:0,esc:1,abre:0,estado:`oculto`,t:0,red:0})),H=!1,U=.69,W=22,G=null,K=null,Ce=0,we=[],Te=0,Ee=null,De=0,Oe=!1,ke=e=>H?{x:(e-1)*5.7,adOff:e===1?-.6:.6,yOff:e===1?.45:0,e:.84}:{x:(e-1)*7.5,adOff:e===1?-.6:.4,yOff:0,e:1},q=()=>H?5.4:6.8,J=()=>{for(let e=0;e<3;e++)Se.set(L[e]),we.includes(e)&&Se.lerp(Ge,.76),Se.lerp(We,.06).toArray(b.array,e*3);b.needsUpdate=!0};J();let Ae=new u,je=new k,Y=new ee,X=new w,Me=new k,Z=new u().makeScale(0,0,0),Ne=new k,Pe=new k;return{grupo:c,listo:A,poner:(e,t,n)=>{we=t,U=M.poner(e,t,n),J()},entrar:e=>{H=e,K=null,Ce=0,G=null;for(let e=0;e<3;e++){let t=V[e],n=ke(e);t.estado=`entra`,t.t=-e*.14,t.esc=n.e,t.abre=0,t.x=n.x*1.25,t.ad=W+n.adOff+52,t.red=+!!we.includes(e),P[e].sopla=0,P[e].escala=.72}},marcar:e=>{G=e},abrir:(e,t)=>{V[e].abre=t},acierto:e=>{let t=V[e];P[e].sopla=1,B(t.x,t.y,t.ad,L[e]);let n=3+Te%Q;Te++;let r=V[n];r.estado=`desfila`,r.t=0,r.x=t.x,r.y=t.y,r.ad=Math.max(12,t.ad),r.esc=t.esc;for(let t=0;t<3;t++)t!==e&&V[t].estado!==`oculto`&&(V[t].estado=`sale`,V[t].t=0);G=null},error:e=>{V[e].estado=`no`,V[e].t=0,K=null,Ce=0,V[e].abre=0,G=null},salir:()=>{for(let e=0;e<3;e++)V[e].estado!==`oculto`&&(V[e].estado=`oculto`),j[e].malla.visible=!1;K=null,Ce=0},acompanar:(e,t,n)=>{W=e,K=t,Ce=n},centro:(e,t)=>t.set(V[e].x,V[e].y+Ve*.5*V[e].esc,V[e].ad),tope:()=>{let e=q()*U,t=Math.max(V[0].y,V[1].y,V[2].y,.4),n=H?.84:1,r=H?.45:0;return t+3.65*n+e*.95+r+.25},enPantalla:(e,t,n,r)=>{let a=q(),o=a*U;for(let s=0;s<3;s++){let c=V[s];if(c.estado===`oculto`||c.estado===`sale`){r(s,0,0,0,0);continue}let l=Math.max(Be*.55*c.esc,a*.5),u=c.y+3.65*c.esc+o*.95+ke(s).yOff;if(i.aMundo(c.x-l,u,c.ad,Ne).project(e),i.aMundo(c.x+l,c.y,c.ad,Pe).project(e),Ne.z>1||Pe.z>1){r(s,0,0,0,0);continue}let d=(Ne.x+1)*.5*t,f=(Pe.x+1)*.5*t,p=(1-Ne.y)*.5*n,m=(1-Pe.y)*.5*n;r(s,Math.min(d,f),Math.min(p,m),Math.abs(f-d),Math.abs(m-p))}},reunir:e=>{Ee=e},ocultar:()=>{for(let e of V)e.estado=`oculto`;for(let e of j)e.malla.visible=!1;Te=0,Ee=null},actualizar:(e,t,r)=>{let a=i.s,c=Oe?a-De:0;Oe=!0,De=a;let l=0,u=0;for(let c=0;c<ze;c++){let d=V[c];if(d.estado===`oculto`){S.setMatrixAt(c,Z),c<3?(P[c].raiz.visible=!1,j[c].malla.visible=!1):D?.setMatrixAt(c-3,Z);continue}d.t+=e;let f=c*1.8,p=s?.4:1,m=Math.sin(r*1.45+f)*.065*p,h=Math.cos(r*1.1+f)*.045*p;if(c<3){let s=ke(c),u=W+s.adOff-(K===c?Ce:0);if(d.estado===`entra`){let e=Math.min(1,Math.max(0,d.t/1.25)),t=1-(1-e)**3;d.x=s.x*(1.25-.25*t),d.ad=u+(1-t)*52,e>=1&&(d.estado=`quieto`)}else if(d.estado===`sale`)d.ad+=14*e,d.x+=Math.sign(s.x||1)*5*e,d.t>2&&(d.estado=`oculto`);else{let t=1-Math.exp(-6.5*e);d.x+=(s.x-d.x)*t,d.ad=u,d.estado===`no`&&(h+=Math.sin(d.t*12.5)*.16*Math.max(0,1-d.t/1.15)*p,d.t>1.25&&(d.estado=`quieto`))}d.esc+=(s.e-d.esc)*(1-Math.exp(-7*e));let g=a+d.ad,_=o.altura(d.x,g,r),v=o.pendiente(d.x,g,r),y=d.estado===`sale`?Math.min(4.2,d.t*2.6):0;d.y=_+Math.sin(r*2.1+f)*.14*p-y;let b=G===c?1.06:1,x=n.lerp(d.esc,d.esc*1.18,d.abre)*b,C=d.esc*b,w=Math.atan(v)*.55+h;je.set(d.x,d.y-.12,-d.ad),Ye(Y,X.set(m,0,w,`YXZ`)),Me.set(x,C,d.esc),Ae.compose(je,Y,Me),S.setMatrixAt(c,Ae),l=Math.max(l,c+1);let T=we.includes(c),E=T||d.estado===`no`?1:0;d.red+=(E-d.red)*(1-Math.exp(-6.5*e));let D=j[c];D.uBaja.value=d.red,D.malla.visible=d.red>.03&&d.ad>1.5,D.malla.visible&&(D.malla.position.set(d.x,d.y+3.28*C,-d.ad),D.malla.rotation.set(m,0,w,`YXZ`),D.malla.scale.set(x,C,1));let O=P[c];O.sopla>0&&(O.sopla+=e/.36,O.sopla>=2&&(O.sopla=0));let k=O.sopla>0?O.sopla-1:0,ee=(T?.9:G===c?1.1:1)*(d.estado===`sale`?.78:1);O.escala+=(ee-O.escala)*(1-Math.exp(-10*e));let A=q(),te=A*U;if(O.raiz.visible=d.ad>1.8&&k<1&&d.estado!==`oculto`,O.raiz.visible){let e=d.y+3.65*C+te*.45+s.yOff;i.aMundo(d.x,e,d.ad-.35,Ne),O.raiz.position.copy(Ne),O.raiz.quaternion.copy(t.quaternion),O.raiz.rotateZ(T?h*1.4-.06:h*.8),O.raiz.scale.setScalar(O.escala*(1+k*.85)),O.hoja.scale.set(A,te,1),O.equis.scale.setScalar(A*.25),O.equis.position.set(A*.45,te*.42,.03);let n=d.estado===`sale`?Math.max(0,1-d.t*1.5):1-k;M.materiales[c].opacity=n,O.equis.visible=T&&n>.5}}else{let t=c-3,n=t%2?1:-1,i=Math.floor(t/2),s=Ee===null?n*(13+i*4.5):(t-(Math.min(Te,Q)-1)*.5)*4.6,l=Ee===null?58+i*14:Ee+Math.abs(s)*.25,p=1-Math.exp(-(Ee===null?1.1:1.7)*e);d.x+=(s-d.x)*p,d.ad+=(l-d.ad)*p,d.y=o.altura(d.x,a+d.ad,r)+Math.sin(r*2+f)*.14,d.esc+=(.85-d.esc)*p,S.setMatrixAt(c,Z),D&&(je.set(d.x,d.y-.1,-d.ad),Ye(Y,X.set(m,r*.5+f,h,`YXZ`)),Me.setScalar(d.esc*1.15),Ae.compose(je,Y,Me),D.setMatrixAt(t,Ae),u=Math.max(u,t+1))}}if(S.count=l,S.visible=l>0,l>0&&(S.instanceMatrix.needsUpdate=!0),D&&(D.count=u,D.visible=u>0,u>0&&(D.instanceMatrix.needsUpdate=!0)),de>0){let t=0;for(let n=0;n<Ue;n++){if(oe[n]<=0)continue;if(oe[n]-=e,oe[n]<=0){oe[n]=0,ce[n]=0;continue}t++;let r=1-oe[n]/R[n];I[n]-=9.8*e,re[n*3]+=F[n]*e,re[n*3+1]+=I[n]*e,re[n*3+2]+=ae[n]*e+c,ce[n]=.96*(1-r*r)}de=t,xe.visible=de>0,pe.needsUpdate=!0,z.needsUpdate=!0}},disponer:()=>{O=!1,S.dispose(),D?.dispose(),M.disponer();for(let e of f)e.dispose()}}}function Ye(e,t){e.setFromEuler(t)}var Xe=8,Ze=44,Qe=2.5,$e=16,et=180,tt=48;function nt(){let e=new Uint8Array(65536),t=new Float32Array(16384);for(let e=0;e<128;e++){let n=e/128*Math.PI*2;for(let r=0;r<128;r++){let i=r/128*Math.PI*2;t[e*128+r]=.44*Math.sin(3*i+2*n+.4*Math.sin(i-2*n))+.3*Math.sin(5*i-3*n+1.2)+.16*Math.sin(8*i+5*n+2.4)+.1*Math.cos(11*i-7*n)}}for(let n=0;n<128;n++){let r=(n-1+128)%128,i=(n+1)%128;for(let a=0;a<128;a++){let o=(a-1+128)%128,s=(a+1)%128,c=(t[n*128+s]-t[n*128+o])*.48,l=(t[i*128+a]-t[r*128+a])*.48,u=Math.hypot(c,l,1),d=(n*128+a)*4;e[d]=Math.round((-c/u*.5+.5)*255),e[d+1]=Math.round((-l/u*.5+.5)*255),e[d+2]=Math.round((1/u*.5+.5)*255),e[d+3]=255}}let n=new _(e,128,128,b);return n.wrapS=n.wrapT=S,n.minFilter=re,n.magFilter=i,n.generateMipmaps=!0,n.needsUpdate=!0,n}function rt(){let e=new Uint8Array(65536),t=he(211),n=[];for(let e=0;e<42;e++)n.push([t()*128,t()*128]);for(let t=0;t<128;t++)for(let r=0;r<128;r++){let i=1e9,a=1e9,o=r+Math.sin(t/128*Math.PI*4)*3.5,s=t+Math.cos(r/128*Math.PI*4)*3.5;for(let e=0;e<n.length;e++){let t=Math.abs(o-n[e][0])%128,r=Math.abs(s-n[e][1])%128;t>64&&(t=128-t),r>64&&(r=128-r);let c=Math.hypot(t,r);c<i?(a=i,i=c):c<a&&(a=c)}let c=Math.exp(-(((a-i)/3.4)**1.6)),l=Math.exp(-((Math.abs(i-7.5)/1.4)**2))*.45,u=Math.round(Math.min(1,c+l)*255),d=(t*128+r)*4;e[d]=u,e[d+1]=u,e[d+2]=u,e[d+3]=255}let r=new _(e,128,128,b);return r.wrapS=r.wrapT=S,r.minFilter=re,r.magFilter=i,r.generateMipmaps=!0,r.needsUpdate=!0,r}function it(){let e=new Uint8Array(65536);for(let t=0;t<128;t++){let n=t/128*Math.PI*2;for(let r=0;r<128;r++){let i=r/128*Math.PI*2,a=Math.sin(n*9+Math.sin(i*2)*1.4)*.5+.5,o=Math.sin(i*17+n*13)*Math.cos(i*23-n*19)*.5+.5,s=.86+a*.08+o*.06,c=(t*128+r)*4;e[c]=Math.min(255,Math.round(244*s)),e[c+1]=Math.min(255,Math.round(218*s)),e[c+2]=Math.min(255,Math.round(168*s)),e[c+3]=255}}let t=new _(e,128,128,b);return t.colorSpace=ne,t.wrapS=t.wrapT=S,t.minFilter=re,t.magFilter=i,t.generateMipmaps=!0,t.needsUpdate=!0,t}function at(e){let t=e===`alta`?1:e===`media`?.78:.56,n=(e,n,r)=>{let i=Math.max(1,Math.round((n-e)/r*t)),a=[];for(let t=0;t<i;t++)a.push(e+(n-e)*t/i);return a},r=[...n(-60,-28,4),...n(-28,-10,1.8),...n(-10,.5,.72),...n(.5,9.2,.34),...n(9.2,24,1.2),...n(24,52,3.2),...n(52,90,5.5),90],i=[...n(24,10,2.2),...n(10,-24,.82),...n(-24,-68,1.35),...n(-68,-124,2.3),...n(-124,-186,3.8),-186],o=r.length,s=i.length,c=new Float32Array(o*s*3),u=0;for(let e=0;e<s;e++){let t=i[e];for(let e=0;e<o;e++)c[u++]=r[e],c[u++]=0,c[u++]=t}let d=new Uint32Array((o-1)*(s-1)*6),f=0;for(let e=0;e<s-1;e++)for(let t=0;t<o-1;t++){let n=e*o+t,r=n+1,i=n+o,a=i+1;d[f++]=n,d[f++]=r,d[f++]=i,d[f++]=r,d[f++]=a,d[f++]=i}let p=new l;return p.setAttribute(`position`,new a(c,3)),p.setIndex(new a(d,1)),p}function ot(e){let t=e===`alta`?24:e===`media`?18:12,n=e===`alta`?110:e===`media`?82:56,r=new Float32Array((t+1)*(n+1)*3),i=new Float32Array((t+1)*(n+1)*2),o=0,s=0;for(let e=0;e<=n;e++){let a=e/n,c=20-a*188;for(let e=0;e<=t;e++){let n=e/t;r[o++]=n,r[o++]=0,r[o++]=c,i[s++]=n,i[s++]=a}}let c=new Uint32Array(t*n*6),u=0;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,i=r+1,a=r+(t+1),o=a+1;c[u++]=r,c[u++]=a,c[u++]=i,c[u++]=i,c[u++]=a,c[u++]=o}let d=new l;return d.setAttribute(`position`,new a(r,3)),d.setAttribute(`uv`,new a(i,2)),d.setIndex(new a(c,1)),d}var st=`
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
`;function ct(o,s,c){let u=new x,p=[],m=e=>(p.push(e),e),h=c,_=!0,v=0,b=0,w=e=>e===`alta`?8:e===`media`?4:1,E=m(nt()),D=m(rt()),O=m(it()),k={value:E},ee={value:D},A={value:O},te=new r,j=(e,t,n)=>new Promise(r=>{let a=te.load(M(e),e=>{_?(n&&(e.colorSpace=ne),e.wrapS=e.wrapT=S,e.generateMipmaps=!0,e.minFilter=re,e.magFilter=i,e.anisotropy=w(h),m(e),t.value=e,r()):(e.dispose(),r())},void 0,()=>{a.dispose(),r()})}),P=Promise.all([j(`/texturas/mar/agua_normal.webp`,k,!1),j(`/texturas/mar/espuma.webp`,ee,!1),j(`/texturas/mar/arena.webp`,A,!0)]).then(()=>void 0),ie=[],F=Array.from({length:Xe},()=>new f(0,0)),I={value:F},ae={value:0},oe={value:c===`baja`?0:1},L={value:1},R=1,se=e=>{let t=0;for(let n=0;n<ie.length;n++){let{s:r,largo:i}=ie[n],a=Math.max(6,i),o=Math.min(14,a*.25),s=z(r,r+o,e)*(1-z(r+a-o,r+a,e));s>t&&(t=s)}return t},ce=(e,t,r)=>{let i=h===`baja`?0:1,a=1-n.smoothstep(e,9,19),o=.115*Math.sin(t*.23+e*.31-r*2.05),s=.075*Math.sin(t*.41-e*.49-r*2.85+1.3)*(.3+.7*a),c=.042*Math.sin(t*.76+e*.82-r*3.65+2.5)*i*a,l=.028*Math.sin(t*1.12-e*1.24-r*4.5+.7)*i*a,u=z(-26.5,-16,e),d=(o+s+c+l)*u,f=1+.055*Math.sin(t*.068-r*1.08)+.028*Math.cos(t*.145-r*1.75),p=Math.max(0,Math.min(1,(e-.5)/7.5))**1.82*4.2*f*(1-z(8.2,26,e)*.86)*R,m=.35*z(14,32,e)*(.35+.65*R);return d*(1-.45*z(2,8,e)*R)+p+m},de=(e,t,n)=>{let r=.12;return(ce(e+r,t,n)-ce(e-r,t,n))/(2*r)},fe={...o.uniforms,uTubos:I,uNumTubos:ae,uOlasExtra:oe,uOlaEscala:L,uTexNormal:k,uTexEspuma:ee,uTexArena:A,uAguaClara:{value:new g(s.agua.clara)},uAguaMedia:{value:new g(s.agua.media)},uAguaProfunda:{value:new g(s.agua.profunda)},uCresta:{value:new g(s.agua.cresta)},uEspumaCol:{value:new g(s.agua.espuma)},uArenaCol:{value:new g(s.arena.seca)},uCielo:{value:new g(s.colores.cielo)},uNiebla:{value:new g(s.colores.niebla)},uSolC:{value:new g(s.colores.sol)},uSolD:{value:ue.clone()},uClaridad:{value:s.agua.claridad},uCorales:{value:+!!s.corales}},pe=m(new T({uniforms:fe,vertexShader:`
        ${le}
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
      `,transparent:!0,depthWrite:!0})),me=at(c),ge=new d(me,pe);ge.frustumCulled=!1,ge.renderOrder=-2,u.add(ge);let _e=m(new T({uniforms:fe,vertexShader:`
        ${le}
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
      `,transparent:!0,depthWrite:!1,side:2})),ve=ot(c),ye=new d(ve,_e);ye.frustumCulled=!1,ye.renderOrder=2,u.add(ye);let be=new Float32Array(144),xe=new Float32Array(96),Se=he(404);for(let e=0;e<tt;e++)be[e*3]=0,be[e*3+1]=0,be[e*3+2]=6-e/tt*68,xe[e*2]=Se(),xe[e*2+1]=.55+Se()*.85;let B=m(new l);B.setAttribute(`position`,new a(be,3)),B.setAttribute(`aFase`,new a(xe,2));let V=m(new T({uniforms:{...o.uniforms,uTubos:I,uNumTubos:ae,uOlasExtra:oe,uOlaEscala:L,uCol:{value:new g(s.agua.espuma)}},vertexShader:`
        ${le}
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
      `,transparent:!0,depthWrite:!1})),H=new t(B,V);H.frustumCulled=!1,H.renderOrder=4,u.add(H);let U=Array.from({length:Ze},()=>({x:0,s:0,fuerza:0,edad:3.5})),W=new Float32Array(264),G=new Float32Array(176),K=new Float32Array(88),Ce=[];for(let e=0;e<43;e++){let t=e*2;Ce.push(t,t+2,t+1,t+1,t+2,t+3)}let we=m(new l),Te=new a(W,3),Ee=new a(G,2),De=new a(K,1);Te.setUsage(e),Ee.setUsage(e),De.setUsage(e),we.setAttribute(`position`,Te),we.setAttribute(`uv`,Ee),we.setAttribute(`aAlfa`,De),we.setIndex(Ce);let Oe=m(new T({uniforms:{...o.uniforms,uTexEspuma:ee,uCol:{value:new g(s.agua.espuma)}},vertexShader:`
        ${le}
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
      `,transparent:!0,depthWrite:!1,side:2})),ke=new d(we,Oe);ke.frustumCulled=!1,ke.renderOrder=1,u.add(ke);let q=0,J=0,Ae=0,je=Array.from({length:$e},()=>({x:0,s:0,edad:9,vida:1,escala:1})),Y=0,X=m(new y(2,2).rotateX(-Math.PI*.5)),Me=new C;m(Me),Me.index=X.index,Me.setAttribute(`position`,X.attributes.position),Me.setAttribute(`uv`,X.attributes.uv);let Z=new Float32Array(64),Ne=new Float32Array($e),Pe=new N(Z,4),Fe=new N(Ne,1);Pe.setUsage(e),Fe.setUsage(e),Me.setAttribute(`aOnda`,Pe),Me.setAttribute(`aEsc`,Fe),Me.instanceCount=$e;let Ie=m(new T({uniforms:{...o.uniforms,uTexEspuma:ee,uCol:{value:new g(s.agua.espuma)}},vertexShader:`
        ${le}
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
      `,transparent:!0,depthWrite:!1,side:2})),Le=new d(Me,Ie);Le.frustumCulled=!1,Le.renderOrder=2,u.add(Le);let Re=new Float32Array(540),Q=new Float32Array(et),ze=new Float32Array(et),Be=new Float32Array(et),Ve=new Float32Array(et),He=new Float32Array(et),Ue=new Float32Array(et),We=new Float32Array(et),Ge=0,Ke=0,qe=m(new l),Je=new a(Re,3),Ye=new a(Ue,1),ct=new a(We,1);Je.setUsage(e),Ye.setUsage(e),ct.setUsage(e),qe.setAttribute(`position`,Je),qe.setAttribute(`aTam`,Ye),qe.setAttribute(`aOpac`,ct);let lt=m(new T({uniforms:{...o.uniforms,uCol:{value:new g(s.agua.espuma)}},vertexShader:`
        ${le}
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
      `,transparent:!0,depthWrite:!1})),ut=new t(qe,lt);ut.frustumCulled=!1,ut.renderOrder=5,ut.visible=!1,u.add(ut);let dt=(e,t,r)=>{let i=n.clamp(r,.15,2.5),a=je[Y];Y=(Y+1)%$e,a.x=e,a.s=v+t,a.edad=0,a.vida=.95+i*.45,a.escala=.85+i*1.15;let o=Math.min(36,Math.max(4,Math.round((h===`baja`?7:h===`media`?12:18)*i))),s=ce(e,v+t,b);for(let n=0;n<o;n++){let r=Ge;Ge=(Ge+1)%et,Ve[r]<=0&&Ke++;let a=n/o*Math.PI*2+Math.random()*.45,c=(1.1+Math.random()*2.6)*Math.sqrt(i);Re[r*3]=e+(Math.random()-.5)*.5*i,Re[r*3+1]=s+.12,Re[r*3+2]=-t+(Math.random()-.5)*.5*i,Q[r]=Math.cos(a)*c,ze[r]=(2.8+Math.random()*3.8)*Math.sqrt(i),Be[r]=Math.sin(a)*c;let l=.45+Math.random()*.42;Ve[r]=l,He[r]=l,Ue[r]=(.34+Math.random()*.34)*(.7+.35*i),We[r]=.88}ut.visible=!0,Je.needsUpdate=!0,Ye.needsUpdate=!0,ct.needsUpdate=!0},ft=0,pt=!1;return H.visible=c!==`baja`,{grupo:u,listo:P,altura:ce,pendiente:de,tubo:se,ponerTubos:e=>{ie.length=0;let t=Math.min(Xe,e.length);for(let n=0;n<t;n++)ie.push({s:e[n].s,largo:e[n].largo}),F[n].set(e[n].s,e[n].largo);ae.value=t},calma:e=>{R=n.clamp(1-e,.04,1),L.value=R},estela:(e,t)=>{q=e,J=n.clamp(t,0,1)},salpicar:dt,actualizar:(e,t,n)=>{let r=pt?t-ft:0;pt=!0,ft=t,v=t,b=n;for(let t=0;t<Ze;t++)U[t].edad+=e;if(Ae+=e,Ae>=.055||Math.abs(t-U[0].s)>.72){Ae=0;let e=U.pop();e.x=q,e.s=t-.85,e.fuerza=J,e.edad=0,U.unshift(e)}else U[0].x=q,U[0].s=t-.85,U[0].fuerza=Math.max(U[0].fuerza,J),U[0].edad=0;for(let e=0;e<Ze;e++){let r=U[e],i=Math.min(1,r.edad/Qe),a=r.s-t,o=.24+i*2.15*(.55+.45*r.fuerza),s=r.x-o,c=r.x+o,l=ce(s,r.s,n)+.06,u=ce(c,r.s,n)+.06,d=e*2;W[d*3]=s,W[d*3+1]=l,W[d*3+2]=-a,W[(d+1)*3]=c,W[(d+1)*3+1]=u,W[(d+1)*3+2]=-a,G[d*2]=0,G[d*2+1]=r.s*.22,G[(d+1)*2]=1,G[(d+1)*2+1]=r.s*.22;let f=r.fuerza*(1-i)*(1-i)*(1-z(18,36,-a));K[d]=f,K[d+1]=f}Te.needsUpdate=!0,Ee.needsUpdate=!0,De.needsUpdate=!0;let i=!1;for(let r=0;r<$e;r++){let a=je[r];if(a.edad<a.vida){a.edad+=e;let o=Math.min(1,a.edad/a.vida),s=a.s-t;Z[r*4]=a.x,Z[r*4+1]=ce(a.x,a.s,n)+.07,Z[r*4+2]=-s,Z[r*4+3]=o,Ne[r]=a.escala,i=!0}else Z[r*4+3]<1&&(Z[r*4+3]=1,i=!0)}if(i&&(Pe.needsUpdate=!0,Fe.needsUpdate=!0),Ke>0){let t=0;for(let n=0;n<et;n++){if(Ve[n]<=0)continue;if(Ve[n]-=e,Ve[n]<=0){Ve[n]=0,We[n]=0;continue}t++;let i=1-Ve[n]/He[n];ze[n]-=13.5*e,Re[n*3]+=Q[n]*e,Re[n*3+1]+=ze[n]*e,Re[n*3+2]+=Be[n]*e+r,We[n]=.88*(1-i*i)}Ke=t,ut.visible=Ke>0,Je.needsUpdate=!0,ct.needsUpdate=!0}},cambiarCalidad:e=>{if(h===e)return;h=e,oe.value=e===`baja`?0:1;let t=at(e);ge.geometry=t,me.dispose(),me=t;let n=ot(e);ye.geometry=n,ve.dispose(),ve=n,H.visible=e!==`baja`;let r=w(e);k.value.anisotropy=r,ee.value.anisotropy=r,A.value.anisotropy=r},disponer:()=>{_=!1,me.dispose(),ve.dispose();for(let e of p)e.dispose()}}}var lt=e=>({rumbo:t=>.22*Math.sin(.011*t+e)+.08*Math.sin(.026*t+e*1.9),alto:()=>0}),ut=[{id:`playa`,nombre:`La playa`,frase:`Surfeamos junto a la playa.`,portada:`/texturas/mar/portada-playa`,fondo:`playa`,colores:{niebla:`#cde9ee`,cielo:`#6ec4e8`,sol:`#ffedc0`,luzCielo:`#fff9ea`,luzSuelo:`#4ca6b2`,pasto:`#4fa84a`,pastoPunta:`#94d464`,tierra:`#efd298`,roca:`#7c8288`},luz:{sol:2.35,ambiente:1.2},calzada:8,perfil:lt(.35),loma:0,risco:0,siembra:[],agua:{clara:`#28dacb`,media:`#0d78ad`,profunda:`#074578`,cresta:`#64fae3`,espuma:`#f7fdff`,claridad:.72},arena:{seca:`#f2d79c`,mojada:`#b9935a`,vegetacion:`#58a84b`},corales:!1},{id:`atardecer`,nombre:`El atardecer`,frase:`Surfeamos al atardecer.`,portada:`/texturas/mar/portada-atardecer`,tinte:`#ffb08a`,fondo:`playa`,colores:{niebla:`#f0ab7e`,cielo:`#8b72b5`,sol:`#ffbd66`,luzCielo:`#ffd6a8`,luzSuelo:`#5e5a7c`,pasto:`#4a8544`,pastoPunta:`#b6a856`,tierra:`#e0ae82`,roca:`#6a626c`},luz:{sol:2.55,ambiente:1.08},calzada:8,perfil:lt(1.95),loma:0,risco:0,siembra:[],agua:{clara:`#31a8a6`,media:`#1c5385`,profunda:`#1a2c61`,cresta:`#7decd0`,espuma:`#fff2e2`,claridad:.56},arena:{seca:`#e2b285`,mojada:`#996a4d`,vegetacion:`#4c7e42`},corales:!1},{id:`arrecife`,nombre:`El arrecife`,frase:`Surfeamos sobre los corales.`,portada:`/texturas/mar/portada-arrecife`,tinte:`#d4efff`,fondo:`playa`,colores:{niebla:`#c9eef4`,cielo:`#60c2ea`,sol:`#fff3c8`,luzCielo:`#f7fdff`,luzSuelo:`#48b8b6`,pasto:`#48ac54`,pastoPunta:`#8ee06c`,tierra:`#f6e4bc`,roca:`#838b90`},luz:{sol:2.45,ambiente:1.26},calzada:8,perfil:lt(3.4),loma:0,risco:0,siembra:[],agua:{clara:`#17d3c4`,media:`#0a86b4`,profunda:`#064b80`,cresta:`#78fff0`,espuma:`#f9ffff`,claridad:.66},arena:{seca:`#f6e4bc`,mojada:`#c4a678`,vegetacion:`#52b254`},corales:!0}],dt=e=>ut.find(t=>t.id===e)??ut[0],ft=.95,pt=1.75,mt=1.18,ht=.225,gt={goma:1,cuadrito:.45,renglon:1,postal:.45},$=new k,_t=new k,vt=new k,yt=new ee,bt=new ee,xt=e=>{let t=n.clamp(e,0,1);return t*t*(3-2*t)};function St(e){e.updateMatrixWorld(!0);let t=1/0,n=-1/0;e.traverse(e=>{let r=e;if(!r.isSkinnedMesh)return;let i=r.geometry.attributes.position;for(let e=0;e<i.count;e++)r.getVertexPosition(e,$).applyMatrix4(r.matrixWorld),$.y<t&&(t=$.y),$.y>n&&(n=$.y)});let r=Number.isFinite(t)?t:0,i=Math.max(.8,(Number.isFinite(n)?n:1.7)-r),a=r+i*.28,o=r+i*.62,s=1/0,c=-1/0,l=1/0,u=-1/0,d=!1;return e.traverse(e=>{let t=e;if(!t.isSkinnedMesh)return;let n=t.geometry.attributes.position;for(let e=0;e<n.count;e++)t.getVertexPosition(e,$).applyMatrix4(t.matrixWorld),$.y<a||$.y>o||(d=!0,$.x<s&&(s=$.x),$.x>c&&(c=$.x),$.z<l&&(l=$.z),$.z>u&&(u=$.z))}),d?{ancho:Math.max(.32,Math.min(.75,(c-s)*.92)),fondo:Math.max(.2,Math.min(.56,(u-l)*.96)),alto:Math.max(.3,Math.min(.55,(o-a)*.88)),cx:(s+c)*.5,cy:(a+o)*.5,cz:(l+u)*.5,suelo:r}:{ancho:.48,fondo:.32,alto:.46,cx:0,cy:r+i*.45,cz:0,suelo:r}}function Ct(e,t){let n=[],r=(e,t)=>{let r=e.index?e.toNonIndexed():e,i=new g(t),o=r.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)i.toArray(s,e*3);r.setAttribute(`color`,new a(s,3)),r.deleteAttribute(`uv`),n.push(r)},i=t.ancho*.5+.055,o=t.fondo*.5+.055,s=t.alto,c=.068,l=Math.max(.12,i*.86);for(let e of[-1,1]){let t=new p(l,s*.92,c);t.translate(e*(l*.5+.018),0,-o),r(t,`#ff6b1a`);let n=new p(c*.85,s*.82,o*1.92);n.translate(e*i,-s*.02,0),r(n,`#f25810`);let a=new p(l*.62,.052,o*1.96);a.translate(l*.56*e,s*.47,0),r(a,`#ff7d2a`)}let u=new p(i*1.96,s*.94,c*1.05);u.translate(0,.01,o),r(u,`#ff6614`);let d=new p(i*1.45,.085,c*1.15);d.translate(0,s*.52,o*.82),r(d,`#ff8636`);for(let e of[-.22,.14]){let t=new p(i*2.08,.042,o*2.18);t.translate(0,s*e,0),r(t,`#26323d`);let n=new p(.095,.064,.032);n.translate(0,s*e,-o-c*.55),r(n,`#e2e8f0`)}let f=ye(n,!1);for(let e of n)e.dispose();f.computeVertexNormals();let m=Se(new ie({vertexColors:!0,roughness:.55,metalness:.04}),e);return{malla:me(f,m,e,!0),limpiar:()=>{f.dispose(),m.dispose()}}}function wt(e){let{camino:t}=e,r=e.calmado??!1,i=[],a=e=>(i.push(e),e),o=new x,s=new x,c=new x,l=new x;l.position.set(0,ht,.08),l.scale.setScalar(mt),o.add(s),s.add(c),c.add(l);let u=a(ge(t,{roughness:.32,metalness:.06})),d=!0,f=_e(ve).then(n=>{if(!d)return;let r=n.get(`tabla_surf`);if(r){let n=me(r,u,t,e.calidad!==`baja`);c.add(n)}}),p=ae({camino:t,calidad:e.calidad,calmado:r,gorro:`ninguno`});l.add(p.grupo);let m=`goma`,h=null,g=null,_=0,v=0,y=.08,b=0,S=0,C=0,w=0,T=0,E=0,D=0,O=0,k=0,ee=async e=>{if(m=e,await Promise.all([f,p.poner(e)]),!d)return;g?.limpiar(),g?.malla.removeFromParent(),g=null,p.grupo.position.set(0,0,0),p.grupo.rotation.set(0,0,0),l.updateMatrixWorld(!0);let n=p.grupo.children[0]??p.grupo,r=St(n).suelo-l.getWorldPosition($).y;p.grupo.position.y=-r/mt,l.updateMatrixWorld(!0),h=xe(n);let i=h.hueso(`torso`);if(i){let e=St(n);i.getWorldPosition(vt),i.getWorldQuaternion(yt),i.getWorldScale(_t),bt.copy(yt).invert();let r=Math.max(.05,Math.abs(_t.x)),a=Math.max(.05,Math.abs(_t.y)),o=Math.max(.05,Math.abs(_t.z)),s={ancho:e.ancho/r,fondo:e.fondo/o,alto:e.alto/a,cx:e.cx,cy:e.cy,cz:e.cz,suelo:e.suelo},c=Ct(t,s);$.set(e.cx,e.cy,e.cz).sub(vt).applyQuaternion(bt),$.set($.x/r,$.y/a,$.z/o),c.malla.position.copy($),c.malla.quaternion.copy(bt),i.add(c.malla),g=c}A(0,{vx:0,pendiente:.2,enAire:!1,turbo:!1})},A=(e,t)=>{let i=Math.max(0,e);_+=i;let a=r?.55:1,o=i>0?1-Math.exp(-8.5*i):1;S+=(n.clamp(t.vx,-14,14)-S)*o,C+=(n.clamp(t.pendiente,-.4,1.35)-C)*o,w+=(+!!t.enAire-w)*o,T+=(+!!t.turbo-T)*o,E+=(n.clamp(t.remando??0,0,1)-E)*o,D+=(n.clamp(t.deFrente??0,0,1)-D)*o,O>0&&(O=Math.max(0,O-i)),k>0&&(k=Math.max(0,k-i));let u=O>0?1-O/ft:0,d=O>0,f=d?Math.sin(u*Math.PI):0,g=k>0?Math.sin((1-k/pt)*Math.PI):0,x=Math.atan(C)*.82-S*.045*a+Math.sin(_*2.1)*.025*a,ee=.09+T*.14+w*.18+Math.sin(_*3.1)*.024*a,A=n.clamp(-S*.032,-.34,.34)*a;v+=(x-v)*o,y+=(ee-y)*o,b+=(A-b)*o,c.rotation.set(y,b,v,`YXZ`),c.position.y=Math.sin(_*3.4)*.02*(1-w),d&&!r?(s.rotation.y=Math.PI*2*xt(u),s.rotation.z=Math.sin(u*Math.PI)*.24,s.position.y=f*(t.enAire?.35:.88)):(s.rotation.set(0,0,0),s.position.y=d&&r?f*.18:0);let te=gt[m],j=.68*(.65+.35*te),M=n.lerp(j,.62,D);if(l.rotation.x=-Math.PI*.43*E,l.rotation.y=M*(1-E),l.rotation.z=(-v*.28+C*.14-S*.018)*(1-E)*(1-D*.7),l.position.set(0,ht+.2*E,n.lerp(.08,.82,E)),p.actualizar(i,{vel:t.turbo?12:7,giro:n.clamp(S/8,-1,1),enAire:t.enAire||d,lazo:`guardado`,cabeceo:y*.25}),!h)return;let ne=Math.sin(_*3.6)*.1*a,N=n.clamp(S*.055+C*.26,-.45,.55)*a*(1-D*.8),P=d&&!r?f:0,re=d&&r?f:0,ie=Math.max(g,w*.55,D*.85),F=1-E,I=(.26+T*.14+P*.34)*(1-D*.35),ae=Math.sin(_*7.5)*.14*E*a;h.dobla(`raiz`,(.08+I*.25)*F,-.12*te*F*(1-D),-N*.28*F),h.dobla(`piernaD`,(-.22-I*.55)*F+ae,-.18*F,(.34+I*.25)*F),h.dobla(`pieD`,(.26+I*.35)*F-.18*E,.1*F,-.18*F),h.dobla(`piernaI`,(.34+I*.45)*F-ae,.18*F,(-.34-I*.25)*F),h.dobla(`pieI`,(-.22-I*.25)*F-.18*E,-.1*F,.18*F),h.dobla(`torso`,(-.14-T*.12-P*.38+g*.14)*F+.24*E,(-.18-N*.25)*te*F*(1-D),(-N*.42+ne*.3)*F),h.dobla(`cabeza`,(.06+P*.16+g*.1)*F+.58*E,(-.34-S*.03)*te*F*(1-D),(N*.24-ne*.2)*F+Math.sin(_*5)*.08*D*a);let oe=Math.sin(_*5.2),L=Math.sin(_*5.2+Math.PI),R=n.lerp(.28-N*.35,.92,P),se=n.lerp(1.22+ne+ie*1.05+re*1.1,-.18,P),ce=n.lerp(.28+T*.22,.52,P),le=.24+N*.35-P*.18,ue=-1.24+ne-ie*1.05-P*.65,de=.28+T*.22,fe=n.lerp(R,.45+oe*.95*a,E),pe=n.lerp(se,.62+Math.max(0,oe)*.45*a,E),me=n.lerp(ce,.38+Math.max(0,-oe)*.35,E),he=n.lerp(le,.45+L*.95*a,E),ge=n.lerp(ue,-.62-Math.max(0,L)*.45*a,E),_e=n.lerp(de,.38+Math.max(0,-L)*.35,E),z=g+re+D*.85;h.dobla(`brazoD`,fe,(-.15+P*.35)*F,pe),h.dobla(`codoD`,me,.12*F,(.18+g*.25)*F),h.dobla(`manoD`,0,0,Math.sin(_*9)*.25*z*F),h.dobla(`brazoI`,he,.15*F,ge),h.dobla(`codoI`,_e,-.12*F,(-.18-g*.25)*F),h.dobla(`manoI`,0,0,-Math.sin(_*9)*.25*z*F)};return{grupo:o,listo:f,poner:ee,actualizar:A,pirueta:()=>{O>0||(O=ft)},celebrar:()=>{k=pt,p.celebrar()},animar:()=>{p.animar()},get enPirueta(){return O>0},disponer:()=>{d=!1,g?.limpiar(),g=null,p.disponer();for(let e of i)e.dispose()}}}var Tt=-7.5,Et=7.4,Dt=8.2,Ot=14.5,kt=21.5,At=9,jt=3.2,Mt=2,Nt=1.1,Pt=45,Ft=16,It=Math.sqrt(38.4),Lt=Math.sqrt(96),Rt=2.2,zt=[`olas`,`ola`,`chapuzon-1`,`chapuzon-2`,`delfines`,`ballena`,`gaviotas`,`silbido-1`,`arpa`,`aplausos`,`celebran-1`,`celebran-2`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Bt=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Vt=[`#fff8e2`,`#ffd45e`,`#7cf2ec`],Ht=[`#ffffff`,`#d8f8ff`,`#fff5d0`],Ut=[`#fff6d2`,`#ffffff`,`#9df7ff`],Wt=[`#ffd23f`,...L,`#7ddc6f`,`#64fae3`],Gt=L.map(e=>[`#ffffff`,`#d8f8ff`,`#fff2b0`,e]);function Kt(e,t){let{datos:r,avisos:i,calmado:a}=t,o=dt(t.paisaje.id),s=oe(r.grado),c=ce(o.perfil),l=de(e,{paisaje:o,calidad:t.calidad,alPerderse:i.alPerderse}),{camara:u,escena:f}=l,p=f.fog,h=p.color.clone(),_=new g(o.agua.cresta).lerp(h,.45),b=l.sol.color.clone(),x=new g(`#7cf6ea`),S=pe(c,o,t.calidad),C=ct(c,o,t.calidad),w=je(c,o,t.calidad),T=wt({camino:c,calidad:t.calidad,calmado:a}),E=Re({camino:c,mar:C,calidad:t.calidad,calmado:a}),D=t.calidad===`baja`?1:l.renderer.capabilities.getMaxAnisotropy(),O=Je({camino:c,mar:C,calidad:t.calidad,aniso:D,calmado:a}),ee=U(c,t.calidad),A=fe(c,t.calidad);f.add(S.grupo,C.grupo,w.grupo,T.grupo,E.grupo,O.grupo,ee.grupo,A.puntos);let te=new y(4,4),j=new m({color:`#fff8dc`,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1,blending:2}),M=new d(te,j);M.position.z=-.5,M.renderOrder=30,M.visible=!1,u.add(M),f.add(u);let ne=l.alCambiarCalidad(e=>{S.cambiarCalidad(e),C.cambiarCalidad(e),w.cambiarCalidad(e),A.cambiarCalidad(e)}),N=se(),P=null,re=e=>{P?.detener(),P=null,e&&(P=N.bucle(`olas`,.16))},ie=!0,F=Promise.all([S.listo,C.listo,w.listo,T.listo,T.poner(t.piloto),E.listo,O.listo,ee.listo,N.cargar(zt).catch(()=>void 0)]).then(()=>void 0),I=1+(r.id.length*11+o.id.length*17)%59,ae=he(I*137+Math.floor(Math.random()*997)),L=a?[`delfines`,`ballena`,`tortugas`,`mantas`,`peces`,`pelicanos_veleros`]:[`tubo`,`delfines`,`ballena`,`tortugas`,`mantas`,`peces`,`pelicanos_veleros`],le=L.length,ue=null,me=()=>{if(le>=L.length){for(let e=L.length-1;e>0;e--){let t=Math.floor(ae()*(e+1)),n=L[e];L[e]=L[t],L[t]=n}if(L[0]===ue&&L.length>1){let e=L[0];L[0]=L[L.length-1],L[L.length-1]=e}le=0}let e=L[le++];return ue=e,e},ge=[{s:0,largo:Pt}],_e=[],ve=[{tipo:`delfines`,s:0,lado:1}],ye=[{tipo:`pelicanos`,s:0,lado:-1},{tipo:`veleros`,s:0,lado:1}],be=[],xe=s===0?14:18,Se=Array.from({length:xe},()=>({x:0,y:0,s:0})),B={vx:0,pendiente:0,enAire:!1,turbo:!1,remando:1,deFrente:0},V=`salida`,H=0,W=0,G=0,K=0,Ce=0,we=96,Te=5,Ee=null,De=[],Oe=0,ke=0,q=0,J=0,Ae=0,Y=0,X=0,Me=0,Z=!1,Ne=!1,Pe=9,Fe=0,Ie=!1,Le=.25,Q=0,ze=0,Be=0,Ve=!1,He=0,Ue=0,We=0,Ge=0,Ke=9,qe=0,Ye=null,Xe=null,Ze=null,Qe=!1,$e=0,et=0,tt=19,nt=0,rt=0,it=0,at=[],ot=0,st=0,lt=0,ut=0,ft=58,pt=0,mt=0,ht=0,gt=-1,$=!1,_t=-1,vt=-1,yt=0,bt=0,xt=1,St=!1,Ct=new k,Kt=new k,qt=new k,Jt=new k,Yt=new k,Xt=new k,Zt=new k,Qt=new v(40,1,.15,420),$t=()=>u.aspect<1,en=()=>{let t=e.clientWidth||390,n=e.clientHeight||700;return(t<n?t*.31:Math.min(t*.24,n*.44))*l.nitidez()},tn=()=>{Ce=G,we=90+ae()*20,V=`libre`,W=0,Xe=Ye=Ze=null,Qe=!1,i.alCarril(null);let e=me();Oe++;let t=ae()>.5?1:-1,r=-999;if(e===`tubo`&&!a)r=G+22,ge[0].s=r,ge[0].largo=Pt,C.ponerTubos(ge),E.poner(be);else if(C.ponerTubos(_e),e===`pelicanos_veleros`)ye[0].s=G+34,ye[0].lado=-1,ye[1].s=G+48,ye[1].lado=1,E.poner(ye);else{let n=e===`tubo`?`delfines`:e;ve[0].tipo=n,ve[0].s=G+(n===`ballena`?54:38),ve[0].lado=n===`ballena`?1:n===`tortugas`||n===`mantas`?-1:t,E.poner(ve)}let o=(we-26)/xe,s=ae()*Math.PI*2;for(let e=0;e<xe;e++){let t=G+14+e*o,i=r>0&&t>r-4&&t<r+Pt+4?1.2+Math.sin(e*.45+s)*2.4:1.8+Math.sin(e*.52+s)*4.3;Se[e].x=n.clamp(i,-3.5,6.4),Se[e].s=t,Se[e].y=C.altura(Se[e].x,t,H)}ee.poner(Se)},nn=e=>{V=`arcos`,W=0,Xe=Ye=Ze=null,Qe=!1,De=e.probadas,$e=0,ot=i.tapado(),tt=$t()?16:19,O.poner(e.opciones,e.probadas,en()),O.acompanar(tt,null,0),O.entrar($t()),N.sonar(`chapuzon-1`,{volumen:.42,tono:1.15})||R.sonarCampanitaAro(),i.alPuente()},rn=e=>{Xe=e,Ye=e,V=`cruce`,W=0,Qe=!1,O.marcar(e),i.alCarril(e),i.alElegir(e),N.sonar(`silbido-1`,{volumen:.28})||R.sonarCambioCarril()},an=e=>{V!==`arcos`||Xe!==null||De.includes(e)||(W<1.35?Ze=e:rn(e))},on=()=>{V!==`salida`&&V!==`rema`&&V!==`cruce`&&V!==`pasa`&&V!==`vuelve`&&V!==`bahia`&&V!==`fin`&&(Z||qe>0||(Z=!0,qe=.25,Ne=J>5&&V!==`arcos`,Me=Ne?Lt:It,X=.04,Ne?(T.pirueta(),C.salpicar(J,0,1.35),A.salpicar(J,Y+.3,0,14,Ht),N.sonar(`silbido-1`,{volumen:.48})||R.sonarSaltoRampaRally(),N.sonar(`chapuzon-1`,{volumen:.42,tono:1.1})):(C.salpicar(J,0,.85),N.sonar(`chapuzon-1`,{volumen:.4,tono:1.2})||R.sonarSaltoRampaRally())))},sn=()=>{V!==`libre`&&V!==`anuncio`||Ue<100||We>.2||(Ue=0,We=jt,C.salpicar(J,-.5,1.25),N.sonar(`ola`,{volumen:.55,tono:1.15}),R.sonarImpulsoNitro())},cn=(e,t)=>{He++,Ue=Math.min(100,Ue+10),Ge=Ke<1.4?Math.min(Bt.length-1,Ge+1):0,Ke=0,N.sonar(Bt[Ge],{volumen:.45,lado:n.clamp(e/8,-.6,.6)})||R.sonarColeccionableParamo(!0),Ge===Bt.length-1&&(Ge=0),A.confeti(e,t+.55,.4,5,Vt)},ln=e=>{e===`delfines`?(N.sonar(`delfines`,{volumen:.58}),nt>=6&&E.saltoJuntos()):e===`ballena`?N.sonar(`ballena`,{volumen:.65}):e===`pelicanos`?N.sonar(`gaviotas`,{volumen:.48}):(e===`mantas`||e===`peces`)&&N.sonar(`chapuzon-1`,{volumen:.34,tono:1.18})},un=(e,t,n,r,i)=>{let a=at[e];a&&(a.style.display=r>=48&&!De.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)},dn=t=>{let r=$t(),i=V===`arcos`||V===`cruce`||V===`vuelve`;st+=(+!!i-st)*(1-Math.exp(-(i?3.2:2.2)*t));let o=st*st*(3-2*st),s=Math.max(.35,u.aspect),l=(r?74:58)+(We>0&&!a?7:0)+(a?0:Q*5),d=r?n.clamp(n.radToDeg(2*Math.atan(.324/s)),52,74):n.clamp(n.radToDeg(2*Math.atan(.5/s)),24,46),f=n.lerp(l,d,o);ft+=(f-ft)*(1-Math.exp(-3.8*t)),Math.abs(u.fov-ft)>.03&&(u.fov=ft,u.updateProjectionMatrix());let p=n.lerp(.7,Xe===null?r?.16:.18:.48,o),m=J*p+(a?0:c.giroEn(18)*1.5*(1-o));lt+=(m-lt)*(1-Math.exp(-5.4*t));let h=Y+X*.42;ut+=(h-ut)*(1-Math.exp(-(i?4.5:4.2)*t));let g=(r?8.2:7.6)-(a?0:Q*1.85),_=r?11.2:9.5,v=n.lerp(g,_,o),y=2.7-(a?0:Q*.55),b=r?2.5:1.95,x=Math.max(1.5,ut+n.lerp(y,b,o));if(c.aMundo(lt,x,-v,Ct),it=V===`fin`||V===`bahia`&&K<3.5?Math.min(1,it+t/(a?.01:1.7)):0,it>0){let e=z(0,1,it),t=n.lerp(Math.PI,-.64,e),i=n.lerp(v,r?8.2:6.1,e),a=n.lerp(x,Y+(r?2.15:1.85),e);c.aMundo(J+Math.sin(t)*i,a,Math.cos(t)*i,Ct)}if(u.position.copy(Ct),i){let i=e.clientHeight||700,a=Math.max(ot+(r?22:10),i*(r?.28:.2)),o=Math.atan((1-2*a/i)*Math.tan(n.degToRad(u.fov*.5))),s=Math.atan((O.tope()-x)/(v+tt));pt+=(n.clamp(Math.tan(s-o),-.22,.28)-pt)*(1-Math.exp(-5.5*t))}let S=n.lerp(12,tt,o),C=ut+1.35-(a?0:Q*.25),w=n.lerp(C,x+pt*(v+S),o),T=n.lerp(J*.55,lt*.35,o);c.aMundo(T,w,S,Kt),it>0&&(c.aMundo(J+.55,Y+1.15,-1.2,qt),Kt.lerp(qt,z(0,.35,it))),u.lookAt(Kt);let E=a||V===`salida`||V===`rema`||it>0?0:n.clamp(-Ae*.008,-.09,.09)*(1-o);if(mt+=(E-mt)*(1-Math.exp(-5.5*t)),u.rotateZ(mt),u.updateMatrixWorld(),it===0){c.aMundo(J,Y+X+.9,0,qt).project(u);let e=r?.52:.72,t=Math.abs(qt.x)-e;if(t>0){Jt.setFromMatrixColumn(u.matrixWorld,0);let e=Math.tan(n.degToRad(u.fov*.5))*u.aspect*v;u.position.addScaledVector(Jt,Math.sign(qt.x)*t*e),u.updateMatrixWorld()}}},fn=t=>{H+=t,W+=t,Ke+=t,Pe+=t,yt-=t,qe=Math.max(0,qe-t),We=Math.max(0,We-t),Le+=((V===`bahia`||V===`fin`?.96:V===`arcos`||V===`cruce`||V===`pasa`||V===`vuelve`?.86:V===`anuncio`?.45:V===`salida`||V===`rema`?.35:0)-Le)*(1-Math.exp(-2.6*t)),C.calma(Le);let r=Ot;r=V===`salida`||V===`fin`?0:V===`rema`?4.5+z(0,Mt,W)*8.5:V===`arcos`||V===`vuelve`?At:V===`cruce`?11.5:V===`bahia`?Math.max(0,Ot*(1-z(.2,2.7,W))):We>0?kt:Ot*(1+.3*Fe);let s=V===`rema`?2.4:V===`bahia`?2.8:2.6;K+=(r-K)*(1-Math.exp(-s*t)),V===`salida`&&(K=0);let d=K*t;G+=d;let f=C.pendiente(J,G,H);if(V===`salida`||V===`rema`)q+=(0-q)*(1-Math.exp(-3*t));else if(V===`libre`||V===`anuncio`){if(q+=ke*13.5*t,!Z&&Math.abs(ke)<.05&&Pe>.16&&q>.6&&f>.04){let e=z(.16,.52,Pe);q-=(1.6+f*5.4)*e*t}if(V===`anuncio`&&Math.abs(ke)<.05&&Pe>.4&&(q+=(0-q)*(1-Math.exp(-1.8*t))),Q>.25&&Math.abs(ke)<.05&&Pe>.35){let e=n.clamp(q,-1.8,3.8);q+=(e-q)*(1-Math.exp(-2.8*t))}if(Z){let e=n.clamp(q,-5.5,6);q+=(e-q)*(1-Math.exp(-2.4*t))}q=n.clamp(q,Tt,Et)}else if(V===`arcos`)q+=ke*15*t,Pe>.45&&W<1.35&&(q+=(0-q)*(1-Math.exp(-2.4*t))),q=n.clamp(q,-8.2,Dt);else if(V===`cruce`||V===`pasa`){let e=Xe??1;O.centro(e,Yt);let n=V===`pasa`?1:z(0,.85,W/Nt);q+=(Yt.x-q)*(1-Math.exp(-(4.5+6*n)*t))}else q+=V===`vuelve`?(J*.45-q)*(1-Math.exp(-2.2*t)):(0-q)*(1-Math.exp(-2.6*t));let m=J,g=V===`cruce`||V===`pasa`?7.2:Z?3.5:5.6;J+=(q-J)*(1-Math.exp(-g*t)),t>1e-5&&(Ae+=((J-m)/t-Ae)*(1-Math.exp(-9*t))),J>4.2&&(V===`libre`||V===`anuncio`)&&(Ie=!0),(V===`libre`||V===`anuncio`)&&!Z&&Ae<-1.4&&(Ie||J>2.6)?(Fe=Math.min(1,Fe+t*2.8),J<1.2&&(Ie=!1),yt<=0&&(yt=2.4,N.sonar(`ola`,{volumen:.32,tono:.96}))):(Fe=Math.max(0,Fe-t*.65),(V===`libre`||V===`anuncio`)&&!Z&&Ae>2.4&&J>3.5&&yt<=0&&(yt=2.6,N.sonar(`ola`,{volumen:.26,tono:1.12}))),Z&&(Me-=Ft*t,X+=Me*t,X<=0&&(X=0,Me=0,Z=!1,C.salpicar(J,0,Ne?1.45:.85),A.salpicar(J,Y+.15,0,Ne?12:6,Ht),N.sonar(`chapuzon-2`,{volumen:Ne?.52:.36})||R.sonarAterrizajeRally(Ne?.75:.45),Ne&&(Fe=Math.max(Fe,.9),Ue=Math.min(100,Ue+6)),Ne=!1));let v=V===`vuelve`?Math.sin(z(0,1,W/.95)*Math.PI)*.42:0;c.mover(G,H),S.actualizar(t,G,H),Y=C.altura(J,G,H);let y=V===`salida`||V===`fin`?.08:Z?0:V===`rema`?.42:We>0?1:.78+Fe*.22;if(C.estela(J,y),C.actualizar(t,G,H),w.actualizar(t,G,H),A.actualizar(t,d),ze=Q,Q=a?0:C.tubo(G),Q>.35&&!Ve?(Ve=!0,N.sonar(`ola`,{volumen:.45,tono:.68})):ze>.35&&Q<=.35&&(Ve=!1,Be=.68,Fe=Math.max(Fe,1),A.salpicar(J,Y+1.1,1.4,16,Ut),N.sonar(`silbido-1`,{volumen:.35,tono:1.15})),l.sol.intensity=n.lerp(o.luz.sol,o.luz.sol*.56,Q),l.sol.color.copy(b).lerp(x,Q*.58),p.near=n.lerp(60,26,Q),p.far=n.lerp(240,118,Q),p.color.copy(h).lerp(_,Q*.65),Be>0){Be=Math.max(0,Be-t);let e=Be/.68;M.visible=!0,j.opacity=e*e*.2}else M.visible&&(M.visible=!1,j.opacity=0);let D=V===`salida`?1:V===`rema`?1-z(1.48,Mt,W):0,k=V===`fin`?z(0,.9,rt):0;if(V===`rema`&&W<1.55&&(bt-=t,bt<=0&&(bt=.36,xt=-xt,C.salpicar(J+xt*.72,.1,.4))),T.grupo.position.set(J,Y+X+v,0),B.vx=Ae,B.pendiente=Z?.12:f,B.enAire=Z,B.turbo=We>0,B.remando=D,B.deFrente=k,T.actualizar(t,B),V===`rema`&&W>=Mt)C.salpicar(J,0,.95),N.sonar(`chapuzon-1`,{volumen:.42}),tn();else if(V===`libre`&&G-Ce>=we){let e=i.pedirPregunta();C.ponerTubos(_e),e?(V=`anuncio`,W=0,Te=e.segundos,Ee=e):(V=`bahia`,W=0,O.salir(),O.reunir(28),E.poner(be),E.acompanar(Math.max(1,nt)),E.celebrarBahia(!0),N.sonar(`ballena`,{volumen:.58}))}else if(V===`anuncio`){if(W>=Te&&Ee&&(W>Te+6||!R.estaHablando())){let e=Ee;Ee=null,nn(e)}}else if(V===`arcos`){if(Ze!==null&&W>=1.35)rn(Ze);else{let e=null,t=$t()?3:4.2;for(let n=0;n<3;n++){if(De.includes(n))continue;O.centro(n,Yt);let r=Math.abs(J-Yt.x);r<t&&(t=r,e=n)}e!==Ye&&(Ye=e,O.marcar(e),i.alCarril(e))}}else if(V===`cruce`&&Xe!==null){let e=Math.min(1,W/Nt);$e=(tt-Rt)*z(.08,1,e),O.abrir(Xe,z(.2,.95,e)),O.acompanar(tt,Xe,$e),!Qe&&e>=1&&(Qe=!0,i.alCruzar(Xe))}else if(V===`pasa`&&Xe!==null)$e+=(14+W*14)*t,O.acompanar(tt,Xe,$e),$e>tt+10&&W>1.35&&!Z&&(O.salir(),tn());else if(V===`vuelve`){let e=z(0,1,W/.95);$e=et*(1-e),O.acompanar(tt,Xe,$e),W>=.95&&(V=`arcos`,W=2,Xe=Ye=Ze=null,$e=0,O.acompanar(tt,null,0),i.alPuente())}else if(V===`bahia`){if(K<.75||W>=2.8){V=`fin`,W=0,rt=0,T.celebrar(),E.saltoJuntos();for(let e=0;e<5;e++)A.confeti((e-2)*2.4,Y+3.6,-2-e%2*2,12,Wt);N.sonar(`delfines`,{volumen:.6}),N.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.62}),N.sonar(`aplausos`,{volumen:.6})||R.sonarMisionCompleta(),i.alMeta()}}else V===`fin`&&(rt+=t,Math.random()<t*.55&&T.celebrar(),Math.random()<t*1.1&&A.confeti((Math.random()-.5)*10,Y+4.2,-2-Math.random()*6,10,Wt));if(V!==`salida`&&V!==`fin`&&ee.recoger(J,Y+X*.35,G,Z?3.4:2.6,cn),ee.actualizar(t,J,Y+X,l.renderer.domElement.height),E.angosto($t()),E.actualizar(t,G,H,J,ln),(V===`libre`||V===`anuncio`)&&!Z&&(We>0||Math.abs(Ae)>5.5)&&Math.random()<t*(We>0?18:10)&&A.salpicar(J-Math.sign(Ae||1)*.4,Y+.15,-.6,2,Ht),dn(t),O.actualizar(t,u,H),V===`arcos`&&Xe===null&&at.length>0)O.enPantalla(u,e.clientWidth,e.clientHeight,un);else for(let e=0;e<at.length;e++){let t=at[e];t&&(t.style.display=`none`)}if(P){let e=V===`fin`?.12:.15+Math.min(1,K/20)*.08+Q*.14,t=n.lerp(.95+Math.min(.2,K/80),.62,Q);P.volumen(e),P.tono(t)}if(N.actualizar(),R.actualizarMusicaAmbiente(R.estaHablando(),+(V===`bahia`),We>0),ht+=t,ht>.12){ht=0,(V===`anuncio`||V===`arcos`||V===`cruce`||V===`vuelve`)&&(ot=i.tapado());let e=Math.round(Ue),t=We>0,n=V===`libre`?Math.min(1,(G-Ce)/Math.max(1,we))*.5:V===`anuncio`?.5+Math.min(.4,W/Math.max(1,Te)*.4):V===`salida`||V===`rema`?0:.95,r=Math.round(n*100);(e!==gt||t!==$||He!==_t||r!==vt)&&(gt=e,$=t,_t=He,vt=r,i.alMarcador({turbo:e,enTurbo:t,gotas:He,tramo:n,iman:!1,burbuja:!1}))}};fn(1/60),l.iniciar(fn);let pn=e=>{re(e),e?R.iniciarMusicaAmbiente(`alegre`):R.detenerMusicaAmbiente()},mn=()=>{document.hidden?pn(!1):ie&&V!==`fin`&&!St&&pn(!0)};return document.addEventListener(`visibilitychange`,mn),{lista:F,escena:f,correr:()=>{V===`salida`&&(V=`rema`,W=0,bt=0,R.sonarSalidaRally(!0),N.sonar(`ola`,{volumen:.32}))},arrastrar:t=>{if(V!==`libre`&&V!==`anuncio`&&V!==`arcos`)return;Pe=0;let r=V===`arcos`?-8.2:Tt,i=V===`arcos`?Dt:Et,a=i-r;q=n.clamp(q+t*a/(.58*Math.min(e.clientWidth||390,560)),r,i)},girar:e=>{ke=n.clamp(e,-1,1),Math.abs(ke)>.05&&(Pe=0)},saltar:on,turbo:sn,elegir:an,ponerBotones:e=>{at=e},confirmar:()=>V!==`arcos`||Xe!==null||Ye===null?!1:(an(Ye),!0),acierto:()=>{let e=Xe??1;nt++,E.acompanar(nt),E.saltoJuntos(),Ue=Math.min(100,Ue+20),V=`pasa`,W=0,Z=!0,Ne=!0,X=.05,Me=9.4,T.pirueta(),T.celebrar(),O.acierto(e),C.salpicar(J,0,1.45),A.salpicar(J,Y+.5,.4,18,Ht),A.confeti(J,Y+1.8,1,22,Gt[e]??Wt),N.sonar(`arpa`,{volumen:.62})||R.sonarAciertoGota(),N.sonar(`delfines`,{volumen:.52}),N.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.42}),i.alCarril(null)},error:e=>{let t=Xe??0;De=e.probadas,V=`vuelve`,W=0,et=$e,O.error(t),O.poner(e.opciones,e.probadas,en()),T.animar(),C.salpicar(J,.8,.75),i.alCarril(null),N.sonar(`chapuzon-1`,{volumen:.36,tono:.84})||R.sonarReboteSuaveRally()},pausar:e=>{St=e,l.pausar(e),re(!e)},sonar:pn,gotas:()=>He,fotos:()=>{T.celebrar();for(let e=0;e<20;e++)fn(1/60);let t=e.clientWidth||390,n=e.clientHeight||700;Qt.aspect=u.aspect,Qt.updateProjectionMatrix();let r=u.aspect<1?1.42/Math.max(.42,u.aspect):1;return c.aMundo(J-3.6*r,Y+1.85+.35*r,4.9*r,Xt),c.aMundo(J+.7,Y+1.15,-1.5,Zt),Qt.position.copy(Xt),Qt.lookAt(Zt),{carroYAmigo:l.copiar(560,270,Qt),vidrio:l.copiar(48,Math.max(24,Math.round(48*n/t)))}},adelantar:e=>{let t=Math.max(1,Math.round(e*60));for(let e=0;e<t;e++)fn(1/60)},estado:()=>({fase:V,x:J,y:Y+X,ySalto:X,enAire:Z,distancia:G,vel:K,tubo:Q,bajada:Fe,carga:Ue,turbo:We>0,conchas:He,delfines:nt,marcada:Ye,tramos:Oe,calidad:l.calidad(),dibujos:l.renderer.info.render.calls,triangulos:l.renderer.info.render.triangles}),disponer:()=>{ie=!1,document.removeEventListener(`visibilitychange`,mn),ne(),pn(!1),N.disponer(),S.disponer(),C.disponer(),w.disponer(),T.disponer(),E.disponer(),O.disponer(),ee.disponer(),A.disponer(),te.dispose(),j.dispose(),c.sombra.dispose(),l.disponer()}}}var qt=O(),Jt=I({motor:`surf_cuaderno`,marca:`surf`,llave:`cuaderno_goma_surf_v1`,paisajes:ut,paisajeInicial:e=>e===`atardecer_dorado`?`atardecer`:e===`bahia_coral`?`arrecife`:`playa`,crear:Kt,preguntas:e=>e,acciones:{confirmar:{texto:`Cruzar`,Icono:B,color:`#0284c7`},saltar:{texto:`Pirueta`,Icono:h,color:`#8a4fd3`},turbo:{texto:`Turbo`,Icono:F,color:`#c74a06`}},Icono:({className:e=`h-6 w-6`})=>(0,qt.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,qt.jsx)(`path`,{d:`M14 23 C10.5 23 8.5 20.6 7.5 18.2 L3.4 12.6 C2.8 9.2 6.8 5.2 14 5.2 C21.2 5.2 25.2 9.2 24.6 12.6 L20.5 18.2 C19.5 20.6 17.5 23 14 23 Z`,fill:`#ffd59e`,stroke:`#b4632a`,strokeWidth:`1.7`,strokeLinejoin:`round`}),(0,qt.jsxs)(`g`,{stroke:`#b4632a`,strokeWidth:`1.35`,strokeLinecap:`round`,children:[(0,qt.jsx)(`path`,{d:`M14 22.2 V6.2`}),(0,qt.jsx)(`path`,{d:`M14 22.2 L9.4 7.2`}),(0,qt.jsx)(`path`,{d:`M14 22.2 L18.6 7.2`}),(0,qt.jsx)(`path`,{d:`M14 22.2 L5.8 10.6`}),(0,qt.jsx)(`path`,{d:`M14 22.2 L22.2 10.6`})]}),(0,qt.jsx)(`path`,{d:`M11 22.6 C12 24.4 16 24.4 17 22.6`,fill:`#f4b678`,stroke:`#b4632a`,strokeWidth:`1.5`,strokeLinecap:`round`})]}),textos:{titulo:`El surf`,lugar:`Escoge la playa`,empezar:`¡A surfear!`,preparando:`Preparando la ola…`,dedo:`Desliza el dedo para subir la ola y toca Pirueta`,teclado:`Muévete con las flechas y haz piruetas con Espacio`,toca:`Toca el arco con tu respuesta.`,otroPaisaje:`Otra playa`,llegada:`¡Llegaste a la bahía!`,foto:`Tu amigo celebra con los delfines`,premio:[`delfín`,`delfines`],recurso:[`concha`,`conchas`],reunio:e=>e===1?`1 delfín nadó contigo`:`${e} delfines nadaron contigo`}});export{Jt as MotorSurf};