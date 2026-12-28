import{$t as e,An as t,Bn as n,Et as r,Ft as i,G as a,Hi as o,I as s,It as c,L as l,Lt as u,Mt as d,Pt as f,R as p,Tn as m,Tt as h,Vt as g,Y as _,Z as v,Zt as y,at as b,bn as x,fn as S,ft as C,in as w,ir as T,jn as E,mn as D,mt as O,nt as k,on as ee,pt as A,q as j,sn as M,sr as te,st as ne,tn as N,tt as P,un as F}from"./index-DhILfrIp.js";import{T as re,t as I}from"./puertasPista-BNNmAR2j.js";import{t as L}from"./wind-ZkbElhux.js";import{t as ie}from"./MotorAventura-CVQZukNq.js";import{i as ae}from"./preguntasCarrera-Cqv3-uz-.js";import{t as R}from"./audioJuego-Dg6oM2JQ.js";import{t as oe}from"./sonidosReales-Duc8fF1u.js";import{a as se,i as z,n as ce,r as le,t as ue}from"./particulas-aK-WatEE.js";import{t as de}from"./cielo-DHVCLE-n.js";import{a as fe,i as pe,o as me,r as he,s as B,t as ge}from"./piezas-BJDocc4c.js";import{t as _e}from"./BufferGeometryUtils-CWiG8tMG.js";import{t as ve}from"./carteles-CsVnaWkp.js";import{n as ye,t as be}from"./esqueleto-nKl3BSDO.js";import{t as xe}from"./jinete-CQW2XMgk.js";o();var V=48,H=V/2;function Se(t,n=`alta`){let r=new ne,a=[],o=e=>(a.push(e),e),s=Array.from({length:V},(e,t)=>({x:0,y:0,s:-999,activa:!1,toma:-1,fase:t*1.37,esCaracol:t%2==1})),c=0,l=o(me(t,{roughness:.24,metalness:.14})),u=null,p=null,m=!0,h=he(ge).then(e=>{if(!m)return;let i=e.get(`concha`);i&&(u=new O(i,l,H),u.instanceMatrix.setUsage(P),u.frustumCulled=!1,u.castShadow=n===`alta`,u.castShadow&&(u.customDepthMaterial=t.sombra),u.count=0,u.visible=!1,r.add(u));let a=e.get(`caracol`);a&&(p=new O(a,l,H),p.instanceMatrix.setUsage(P),p.frustumCulled=!1,p.castShadow=n===`alta`,p.castShadow&&(p.customDepthMaterial=t.sombra),p.count=0,p.visible=!1,r.add(p))}),g=o(new e(1.45,1.45).rotateX(-Math.PI*.5)),_=o(new A);_.index=g.index,_.setAttribute(`position`,g.attributes.position),_.setAttribute(`uv`,g.attributes.uv);let v=new Float32Array(192),y=new Float32Array(V);for(let e=0;e<V;e++)y[e]=e*1.37;let b=new C(v,4);b.setUsage(P),_.setAttribute(`aCentro`,b),_.setAttribute(`aFase`,new C(y,1)),_.instanceCount=V;let x=o(new D({uniforms:{...t.uniforms},vertexShader:`
        ${z}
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
      `,transparent:!0,depthWrite:!1,side:2})),S=new i(_,x);S.frustumCulled=!1,S.renderOrder=3,r.add(S);let T=new f,ee=new E,j=new w,M=new k,te=new E,N=0;return{grupo:r,puntos:r,listo:h,poner:e=>{for(let t=0;t<e.length;t++){let n=e[t],r=c;c=(c+1)%V;let i=s[r];i.x=n.x,i.y=n.y,i.s=n.s,i.activa=!0,i.toma=-1}},recoger:(e,t,n,r,i)=>{for(let a=0;a<V;a++){let o=s[a];!o.activa||Math.abs(o.s-n)>2.4||Math.hypot(o.x-e,o.y-t)>r||(o.activa=!1,o.toma=0,i(o.x,o.y))}},actualizar:(e,n,r,i)=>{N+=e;let a=t.s,o=0,c=0;for(let t=0;t<V;t++){let i=s[t];if(!i.activa&&i.toma<0){v[t*4+3]=0;continue}if(i.toma>=0&&(i.toma+=e/.42,i.toma>=1)){i.toma=-1,v[t*4+3]=0;continue}let l=i.s-a;if(!(i.toma>=0||l>-10&&l<126)){v[t*4+3]=0;continue}let f=Math.sin(N*2.6+i.fase)*.16,m=i.x,h=i.y+.36+f,g=-l,_=1.38,y=(1-Math.max(0,Math.min(1,(l-86)/36)))*.92;if(i.toma>=0){let e=i.toma,t=e*e;m=d.lerp(m,n,t),h=d.lerp(h,r+.95,t),g=d.lerp(g,-.4,t);let a=e*9.5+i.fase,o=1.3*Math.sin(e*Math.PI);m+=Math.cos(a)*o,h+=Math.sin(a)*o*.65,_*=1-e*.65,y*=1-e}ee.set(m,h,g),j.setFromEuler(M.set(.18*Math.sin(N*1.9+i.fase),N*2.1+i.fase,0,`YXZ`)),te.setScalar(_),T.compose(ee,j,te),i.esCaracol?p&&c<H&&p.setMatrixAt(c++,T):u&&o<H&&u.setMatrixAt(o++,T),v[t*4]=m,v[t*4+1]=h-.18,v[t*4+2]=g,v[t*4+3]=y}u&&(u.count=o,u.visible=o>0,o>0&&(u.instanceMatrix.needsUpdate=!0)),p&&(p.count=c,p.visible=c>0,c>0&&(p.instanceMatrix.needsUpdate=!0)),S.visible=o+c>0,S.visible&&(b.needsUpdate=!0)},disponer:()=>{m=!1,u?.dispose(),p?.dispose();for(let e of a)e.dispose()}}}var U=180,W=24,G=400;function Ce(e,t){let n=B(22.5,31.5,-e),r=B(32,62,-e)*(2.6+.95*Math.sin(t*.042+e*.08)+.45*Math.cos(t*.095));return-.78*(1-n)+n*.42+r}var we=`
float alturaPlaya(float x, float sAbs) {
  float tierra = smoothstep(22.5, 31.5, -x);
  float duna = smoothstep(32.0, 62.0, -x) * (2.6 + 0.95 * sin(sAbs * 0.042 + x * 0.08) + 0.45 * cos(sAbs * 0.095));
  float bajo = -0.78 * (1.0 - tierra);
  return bajo + tierra * 0.42 + duna;
}
`;function K(e,t,n=0){let r=e.index?e.toNonIndexed():e,i=new a(t),o=r.attributes.position.count,s=new Float32Array(o*3),c=new Float32Array(o).fill(n);for(let e=0;e<o;e++)i.toArray(s,e*3);return r.setAttribute(`color`,new l(s,3)),r.setAttribute(`aBrazo`,new l(c,1)),r.deleteAttribute(`uv`),r}function Te(){let e=[],t=(t,n,r,i,a)=>{t.translate(r,i,a);let o=K(t,n);t.dispose(),e.push(o)};for(let e of[-1.45,1.45])for(let n of[-1.45,1.45])t(new _(.11,.13,2.75,7),`#8c5a32`,e,1.35,n);t(new s(3.15,.14,.72),`#b87d44`,0,1.15,1.25),t(new s(3,1.02,.48),`#a06a38`,0,.56,1.25),t(new j(2.85,1.65,10),`#d9b568`,0,3.35,0),t(new j(2.35,1.15,10),`#c8a052`,0,3.72,0),t(new _(.16,.24,.35,8),`#7a4d28`,0,4.3,0);let n=_e(e,!1);for(let t of e)t.dispose();return n.computeVertexNormals(),n}function Ee(){let e=[],t=(t,n,r,i,a,o=0,s=0,c=0)=>{o&&t.rotateX(o),s&&t.rotateY(s),c&&t.rotateZ(c),t.translate(r,i,a);let l=K(t,n);t.dispose(),e.push(l)},n=new _(.76,.48,3.8,10,1,!1);n.scale(1.12,1,.62),t(n,`#ffffff`,0,.46,0,Math.PI*.5),t(new j(.68,1.05,8),`#ffffff`,0,.52,-2.32,-Math.PI*.5),t(new s(1.48,.08,.34),`#d8a668`,0,.72,-.7),t(new s(1.52,.08,.34),`#d8a668`,0,.72,.55),t(new s(1.32,.08,.42),`#d8a668`,0,.72,1.5);let r=_e(e,!1);for(let t of e)t.dispose();return r.computeVertexNormals(),r}function De(){let e=[],t=(t,n,r,i,a,o=0,s=0)=>{o&&t.rotateZ(o),t.translate(r,i,a);let c=K(t,n,s);t.dispose(),e.push(c)};t(new _(.08,.075,.64,7),`#c98e62`,-.13,.32,0),t(new _(.08,.075,.64,7),`#c98e62`,.13,.32,0),t(new _(.24,.25,.34,9),`#2f5f9e`,0,.74,0),t(new _(.22,.25,.58,10),`#ffffff`,0,1.18,0),t(new x(.21,10,8),`#d49a6a`,0,1.66,0),t(new _(.36,.38,.04,12),`#e8cb82`,0,1.82,0),t(new _(.18,.22,.14,10),`#e8cb82`,0,1.89,0),t(new _(.225,.225,.04,10),`#d9483b`,0,1.85,0),t(new _(.06,.055,.48,7),`#d49a6a`,-.32,1.14,0,.28,0),t(new _(.06,.055,.56,7),`#d49a6a`,.34,1.58,0,-.45,1);let n=_e(e,!1);for(let t of e)t.dispose();return n.computeVertexNormals(),n}function Oe(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${a.call(e)}|costa-${n}-${t}-${r}`,e.onBeforeCompile=(n,a)=>{i.call(e,n,a);let o=r===`vecino`?`attribute vec3 aTono;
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
          diffuseColor.rgb = mix(diffuseColor.rgb, vTonoC, esBlanco);`))},e.needsUpdate=!0,e}function ke(e,t,n){let r=new A;e.index&&r.setIndex(new l(e.index.array,1));for(let t of[`position`,`normal`,`uv`,`color`,`aBrazo`]){let n=e.attributes[t];n instanceof l&&r.setAttribute(t,new l(n.array,n.itemSize,n.normalized))}return r.setAttribute(`aInst`,new C(t,4)),n&&r.setAttribute(`aTono`,new C(n,3)),r.instanceCount=t.length/4,r}function q(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=.9+.08*Math.sin(t/64*Math.PI*12+Math.sin(n/64*Math.PI*4)),i=(t*64+n)*4;e[i]=Math.round(240*r),e[i+1]=Math.round(214*r),e[i+2]=Math.round(166*r),e[i+3]=255}let t=new v(e,64,64,M);return t.colorSpace=S,t.wrapS=t.wrapT=F,t.needsUpdate=!0,t}function J(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.round((.5+.5*Math.sin(n/64*Math.PI*8)*Math.cos(t/64*Math.PI*8))*255),i=(t*64+n)*4;e[i]=r,e[i+1]=r,e[i+2]=r,e[i+3]=255}let t=new v(e,64,64,M);return t.wrapS=t.wrapT=F,t.needsUpdate=!0,t}function Ae(e,t,n){let r=new ne,o=[],s=e=>(o.push(e),e),d=n,f=!0,h=s(new p),g=new Float32Array(5355),_=0;for(let e=0;e<=84;e++){let t=W-e/84*210;for(let e=0;e<=20;e++){let n=-76+e/20*55;g[_++]=n,g[_++]=0,g[_++]=t}}let v=new Uint32Array(10080),y=0;for(let e=0;e<84;e++)for(let t=0;t<20;t++){let n=e*21+t,r=n+1,i=n+20+1,a=i+1;v[y++]=n,v[y++]=r,v[y++]=i,v[y++]=r,v[y++]=a,v[y++]=i}h.setAttribute(`position`,new l(g,3)),h.setIndex(new l(v,1));let b=s(q()),x=s(J()),C={value:b},w={value:x},T=new m,E=(e,t,n)=>new Promise(r=>{let i=T.load(te(e),e=>{f?(n&&(e.colorSpace=S),e.wrapS=e.wrapT=F,e.anisotropy=d===`baja`?1:4,s(e),t.value=e,r()):(e.dispose(),r())},void 0,()=>{i.dispose(),r()})}),O=s(new D({uniforms:{...e.uniforms,uTexArena:C,uTexEspuma:w,uArenaSeca:{value:new a(t.arena.seca)},uArenaMojada:{value:new a(t.arena.mojada)},uVeg:{value:new a(t.arena.vegetacion)},uEspuma:{value:new a(t.agua.espuma)},uNiebla:{value:new a(t.colores.niebla)}},vertexShader:`
        ${z}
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
      `,transparent:!0})),k=new i(h,O);k.frustumCulled=!1,k.renderOrder=-3,r.add(k);let A=s(Oe(me(e,{roughness:.76}),U,`fijo`,`fijo`)),M=s(Oe(me(e,{roughness:.74,side:2}),U,`palma`,`palma`)),N=s(Oe(me(e,{roughness:.6}),U,`bote`,`tinte`)),P=s(Oe(me(e,{roughness:.72}),U,`vecino`,`vecino`)),re=s(Oe(me(e,{roughness:.7}),G,`faro`,`fijo`)),I=(t,n,r)=>s(Oe(e.doblar(new u({depthPacking:ee})),t,`s-${n}`,r)),L=I(U,`fijo`,`fijo`),ie=I(U,`palma`,`palma`),ae=I(G,`faro`,`fijo`),R=[],oe=(e,t)=>t===`alta`?e[0]:t===`media`?e[1]:e[2],se=(e,t,n,a,o,c)=>{let l=s(ke(e,t,c)),u=new i(l,n);u.frustumCulled=!1,u.receiveShadow=!0,u.castShadow=!!a&&d!==`baja`,a&&(u.customDepthMaterial=a);let f=t.length/4;l.instanceCount=Math.min(f,oe(o,d)),R.push({geo:l,malla:u,total:f,cuentas:o,sombra:!!a}),r.add(u)},ce=pe(6143+t.id.length*97),le=(e,t,n,r,i,a)=>{let o=new Float32Array(e*4);for(let s=0;s<e;s++){let c=(s+.15+ce()*.7)/e*U,l=-(t+ce()*(n-t)),u=r+ce()*(i-r),d=a?Math.PI*.5+(ce()-.5)*.65:ce()*Math.PI*2;o[s*4]=l,o[s*4+1]=c,o[s*4+2]=u,o[s*4+3]=d}return o};se(s(Te()),le(5,35,49,1.05,1.25,!0),A,L,[5,4,2]);let ue=s(Ee()),de=[`#e64b3c`,`#1fa6b8`,`#f5b82e`,`#2f72d4`,`#ff7b47`,`#3cb371`],fe=new Float32Array(18),B=new a;for(let e=0;e<6;e++)B.set(de[e%de.length]).toArray(fe,e*3);se(ue,le(6,27.5,33.5,.95,1.15,!0),N,null,[6,4,2],fe);let _e=s(De()),ve=[`#ff6b6b`,`#ffd166`,`#2ec4b6`,`#8a5fd0`,`#ff8c42`,`#4ea8de`,`#f278a8`,`#52b788`],ye=new Float32Array(24);for(let e=0;e<8;e++)B.set(ve[e%ve.length]).toArray(ye,e*3);se(_e,le(8,28,37.5,1.05,1.22,!0),P,null,[8,5,3],ye);let be=t.id===`atardecer`,xe=-34.5,V=s(new j(4.2,26,16,6,!0));V.translate(0,-13,0);let H=new Float32Array(V.attributes.position.count*3);for(let e=0;e<V.attributes.position.count;e++)H.fill(Math.max(0,1+V.attributes.position.getY(e)/26)**1.6,e*3,e*3+3);V.setAttribute(`color`,new l(H,3)),V.rotateX(Math.PI*.5);let Se=s(e.doblar(new c({color:`#ffe08a`,vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:2,side:2}))),K=new i(V,Se);K.frustumCulled=!1,K.renderOrder=7,r.add(K);let Ae=he(ge).then(e=>{if(!f)return;let t=e.get(`palmera_playa`);t&&se(t,le(16,30,58,1.05,1.55,!1),M,ie,[16,9,4]);let n=e.get(`castillo_arena`);n&&se(n,le(4,27.5,32.5,1.1,1.45,!0),A,null,[4,2,1]);let r=e.get(`roca_mar`);r&&se(r,le(7,24.5,36.5,.9,1.5,!1),A,L,[7,4,2]);let i=e.get(`faro`);if(i){let e=new Float32Array([xe,115,1.25,.45]);se(i,e,re,ae,[1,1,1])}});return{grupo:r,listo:Promise.all([E(`/texturas/mar/arena.webp`,C,!0),E(`/texturas/mar/espuma.webp`,w,!1),Ae]).then(()=>void 0),actualizar:(e,t,n)=>{let r=((115-t+W)%G+G)%G-W,i=be&&r>-24&&r<175&&d!==`baja`;if(K.visible=i,i){let e=Ce(xe,t+r)+14;K.position.set(xe,e,-r),K.rotation.y=n*.85}},cambiarCalidad:e=>{d=e;for(let t=0;t<R.length;t++){let n=R[t];n.malla.castShadow=n.sombra&&e!==`baja`,n.geo.instanceCount=Math.min(n.total,oe(n.cuentas,e))}let t=e===`baja`?1:4;C.value.anisotropy=t,w.value.anisotropy=t},disponer:()=>{f=!1;for(let e of o)e.dispose()}}}var je=12,Y=6,Me=6,Ne=4,X=20,Pe=7,Fe=3,Z=140;function Ie(e,t,n,r,i={}){let a=me(e,i),o=a.onBeforeCompile,s=a.customProgramCacheKey;return a.customProgramCacheKey=()=>`${s.call(a)}|fauna-${t}`,a.onBeforeCompile=(e,t)=>{o.call(a,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${n}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${r}`)},a}function Le(e){let{camino:t,mar:n,calidad:r}=e,a=e.calmado??!1,o=new ne,s=[],c=e=>(s.push(e),e),u=new f,m=new E,h=new E,g=new w,_=new k,v=c(Ie(t,`cetaceo`,`attribute vec3 aOnda;`,`float cola = smoothstep(-0.7, 1.25, position.z);
       float onda = sin(position.z * 2.5 - uTiempo * aOnda.y + aOnda.x) * aOnda.z;
       transformed.y += onda * cola;
       transformed.x += onda * 0.18 * cola;`,{roughness:.42,metalness:.05})),y=c(Ie(t,`ballena`,``,`float colaB = smoothstep(-2.5, 5.5, position.z);
       transformed.y += sin(position.z * 0.55 - uTiempo * 2.2) * 0.34 * colaB;`,{roughness:.46,metalness:.04})),b=c(Ie(t,`tortuga`,`attribute vec3 aOnda;`,`float aletaT = max(0.0, abs(position.x) - 0.26);
       float rema = sin(uTiempo * aOnda.y + aOnda.x);
       transformed.y += aletaT * rema * 0.48;
       transformed.z += aletaT * cos(uTiempo * aOnda.y + aOnda.x) * 0.16;`,{roughness:.54})),x=c(Ie(t,`manta`,`attribute vec3 aOnda;`,`float alaM = max(0.0, abs(position.x) - 0.18);
       transformed.y += alaM * sin(uTiempo * aOnda.y - abs(position.x) * 2.1 + aOnda.x) * 0.34;`,{roughness:.48})),S=c(Ie(t,`pez`,`attribute vec3 aOnda;`,`float alaP = max(0.0, abs(position.x) - 0.04);
       transformed.y += alaP * sin(uTiempo * 22.0 + aOnda.x) * 0.22;`,{roughness:.28,metalness:.22})),T=c(Ie(t,`pelicano`,`attribute vec3 aOnda;`,`float alaA = max(0.0, abs(position.x) - 0.16);
       float bate = sin(uTiempo * aOnda.y + aOnda.x);
       transformed.y += alaA * (bate * 0.46 + 0.06) - alaA * alaA * bate * 0.12;`,{roughness:.72})),ee=c(me(t,{roughness:.65,side:2})),A=null,j=null,M=null,te=null,F=null,re=null,I=null,L=pe(9127),ie=(e,n,i,a,s,l,u)=>{let d=c(e.clone());if(a){let e=new Float32Array(i*3);for(let t=0;t<i;t++)e[t*3]=L()*Math.PI*2,e[t*3+1]=l*(.88+L()*.24),e[t*3+2]=u;d.setAttribute(`aOnda`,new C(e,3))}let f=new O(d,n,i);return f.instanceMatrix.setUsage(P),f.frustumCulled=!1,f.castShadow=s&&r!==`baja`,f.receiveShadow=!1,f.castShadow&&(f.customDepthMaterial=t.sombra),f.count=0,f.visible=!1,o.add(f),f},ae=!0,R=he(ge).then(e=>{if(!ae)return;let n=e.get(`delfin`);n&&(A=ie(n,v,je,!0,!0,7.2,.26));let a=e.get(`ballena`);a&&(j=new i(a,y),j.frustumCulled=!1,j.visible=!1,j.castShadow=r===`alta`,j.castShadow&&(j.customDepthMaterial=t.sombra),o.add(j));let s=e.get(`tortuga`);s&&(M=ie(s,b,Me,!0,!1,2.8,1));let c=e.get(`mantarraya`);c&&(te=ie(c,x,Ne,!0,!1,3.2,1));let l=e.get(`pez_volador`);l&&(F=ie(l,S,X,!0,!1,20,1));let u=e.get(`pelicano`);u&&(re=ie(u,T,Pe,!0,r===`alta`,5.2,1));let d=e.get(`velero`);d&&(I=ie(d,ee,Fe,!1,r!==`baja`,0,0))}),oe=new Float32Array(420),se=new Float32Array(Z),ce=new Float32Array(Z),le=new Float32Array(Z),ue=new Float32Array(Z),de=new Float32Array(Z),fe=new Float32Array(Z),_e=new Float32Array(Z),ve=0,ye=0,be=c(new p),xe=new l(oe,3),V=new l(fe,1),H=new l(_e,1);xe.setUsage(P),V.setUsage(P),H.setUsage(P),be.setAttribute(`position`,xe),be.setAttribute(`aTam`,V),be.setAttribute(`aOpac`,H);let Se=c(new D({uniforms:{...t.uniforms},vertexShader:`
        ${z}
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
      `,transparent:!0,depthWrite:!1})),U=new N(be,Se);U.frustumCulled=!1,U.renderOrder=6,U.visible=!1,o.add(U);let W=(e,t,n,r,i,a,o,s)=>{let c=ve;ve=(ve+1)%Z,ue[c]<=0&&ye++,oe[c*3]=e,oe[c*3+1]=t,oe[c*3+2]=n,se[c]=r,ce[c]=i,le[c]=a,ue[c]=o,de[c]=o,fe[c]=s,_e[c]=.86,U.visible=!0},G=[],Ce=0,we=!1,K=-1,Te=!1,Ee=0,De=0,Oe=!1,ke=Array.from({length:5},(e,t)=>({fase:t*1.15,enSalto:!1,tSalto:0,voltereta:t%2==0,salpicoSalida:!1,salpicoEntrada:!1,xActual:0})),q=Array.from({length:Y},(e,t)=>({fase:t*1.4,enSalto:!1,tSalto:0,voltereta:t%2==0,salpicoSalida:!1,salpicoEntrada:!1,xActual:(t%2==0?-1:1)*(5.6+Math.floor(t/2)*1.3)})),J=Array.from({length:X},(e,t)=>({dx:-5+t%5*2.6+(L()-.5)*1.2,dz:-4-Math.floor(t/5)*4.2+(L()-.5)*1.8,fase:L()*3.8,vel:10.5+L()*4.2,alto:.45+L()*.95})),Ae=!1,Le=0,Re=!1,Q=!1;return{grupo:o,listo:R,poner:e=>{G.length=0;for(let t=0;t<e.length;t++)G.push({tipo:e[t].tipo,s:e[t].s,lado:e[t].lado,avisado:!1,t:0});Ae=!1,Re=!1,Q=!1},angosto:e=>{we=e},acompanar:e=>{Ce=Math.max(0,Math.min(Y,Math.floor(e)))},saltoJuntos:()=>{K=0;for(let e=0;e<Y;e++)q[e].salpicoSalida=!1,q[e].salpicoEntrada=!1},celebrarBahia:e=>{if(Te=e,Ee=0,e)for(let e=0;e<Y;e++)q[e].salpicoSalida=!1,q[e].salpicoEntrada=!1},actualizar:(e,t,i,o,s)=>{let c=Oe?t-De:0;Oe=!0,De=t;let l=0,f=0,p=0,v=0,y=0,b=0,x=!1;K>=0&&(K+=e,K>2.6&&(K=-1));let S=Math.min(r===`baja`?3:Y,Ce);for(let r=0;r<S&&l<Y;r++){let s=q[r],c=r%2==0?-1:1,f=Math.floor(r/2),p,v,y,b=0,x=0;if(Te){let t=S>1?r/(S-1)-.5:0,c=o+2.4+t*11.5;s.xActual+=(c-s.xActual)*(1-Math.exp(-3.2*e)),p=-5.5-Math.abs(t)*5.2-r%2*2.2;let l=((i*.55+r*.21)%1+1)%1;if(l<.62){let e=l/.62;!s.salpicoSalida&&e>.05&&(s.salpicoSalida=!0,n.salpicar(s.xActual,p,.8)),!s.salpicoEntrada&&e>.9&&(s.salpicoEntrada=!0,n.salpicar(s.xActual,p,.9)),v=-.25+Math.sin(e*Math.PI)*2.55,y=(.5-e)*1.15,!a&&s.voltereta&&(y-=Math.PI*2*B(.16,.84,e))}else s.salpicoSalida=!1,s.salpicoEntrada=!1,v=-.18+Math.sin(i*3+s.fase)*.25,y=Math.cos(i*3+s.fase)*.2;x=-.5+t*.55}else{let t=o+c*(we?2.6+f*.6:5.2+f*1.45);if(t=d.clamp(t,-14,10.5),s.xActual+=(t-s.xActual)*(1-Math.exp(-3.5*e)),p=(we?7.6:2.4)+f*3.1+Math.sin(i*1.4+s.fase)*.9,v=Math.sin(i*2.6+s.fase)*.34-.14,y=Math.cos(i*2.6+s.fase)*.22,K>=0){let e=K-r*.08,t=1.45;if(e>0&&e<t){let r=e/t;!s.salpicoSalida&&r>.04&&(s.salpicoSalida=!0,n.salpicar(s.xActual,p,.85)),!s.salpicoEntrada&&r>.92&&(s.salpicoEntrada=!0,n.salpicar(s.xActual,p,.95)),v=-.25+Math.sin(r*Math.PI)*2.6,y=(.5-r)*1.15,a||(s.voltereta?y-=Math.PI*2*B(.15,.85,r):b=c*Math.PI*2*B(.12,.88,r))}}else s.salpicoSalida=!1,s.salpicoEntrada=!1}let C=n.altura(s.xActual,t+p,i);m.set(s.xActual,C+v,-p),g.setFromEuler(_.set(y,x,b,`YXZ`)),h.setScalar(1),u.compose(m,g,h),A?.setMatrixAt(l++,u)}if(Te&&j){x=!0;let r=o+8.6,s=n.altura(r,t+-15.5,i),c=Math.sin(i*2.3)*(a?.1:.24);Ee+=e;let l=B(3.2,5.4,Ee);j.visible=l>0,j.position.set(r,s-1.55-9*(1-l)+Math.sin(i*1.3)*.28,15.5),j.rotation.set(-1.32,-.58,c,`YXZ`)}for(let c=0;c<G.length;c++){let S=G[c],C=S.s-t;if(!(C<168&&C>-36))continue;let w=S.tipo===`ballena`?75:S.tipo===`pelicanos`||S.tipo===`veleros`?48:28;if(!S.avisado&&C<w&&(S.avisado=!0,s(S.tipo)),S.avisado&&(S.t+=e),S.tipo===`delfines`&&A){let e=r===`baja`?3:5;for(let r=0;r<e&&l<Y;r++){let e=ke[r],s=r%3==0?-S.lado:S.lado,c=o+s*(5.4+r%3*1.4);Math.abs(c-o)<4.5&&(c=o+s*4.8),c=d.clamp(c,-15,11);let f=C+(r-2)*3.4,p=n.altura(c,t+f,i),v=((i*.42+e.fase*.25)%1+1)%1,y=v<.56,b,x,w=0;if(y){let t=v/.56;e.enSalto||(e.enSalto=!0,e.salpicoSalida=!1,e.salpicoEntrada=!1),!e.salpicoSalida&&t>.05&&f>-4&&f<55&&(e.salpicoSalida=!0,n.salpicar(c,f,.85)),!e.salpicoEntrada&&t>.9&&f>-4&&f<55&&(e.salpicoEntrada=!0,n.salpicar(c,f,.95)),b=-.35+Math.sin(t*Math.PI)*2.6,x=(.5-t)*1.25,a||(e.voltereta?x-=Math.PI*2*B(.15,.86,t):w=s*Math.PI*2*B(.12,.88,t))}else{e.enSalto=!1;let t=(v-.56)/.44;b=-.22+Math.sin(t*Math.PI*2)*.32,x=Math.cos(t*Math.PI*2)*.24}m.set(c,p+b,-f),g.setFromEuler(_.set(x,0,w,`YXZ`)),h.setScalar(1.04),u.compose(m,g,h),A.setMatrixAt(l++,u)}}else if(S.tipo===`ballena`&&j&&!x){x=!0;let a=S.lado>0?28:-16,o=C,s=n.altura(a,t+o,i),c=S.avisado&&S.t>0?S.t%9.2:i%9.2;if(c<1.5){if(Ae=!1,j.visible=!0,j.position.set(a,s-1.05+Math.sin(c*2.1)*.25,-o),j.rotation.set(.08,S.lado>0?.55:-.55,0,`YXZ`),Le-=e,Le<=0){Le=.045;for(let e=0;e<3;e++)W(a+(Math.random()-.5)*.6,s+1.5,-o-2.6+(Math.random()-.5)*.6,(Math.random()-.5)*1.8,8.5+Math.random()*3.5,(Math.random()-.5)*1.8,.85+Math.random()*.35,.85+Math.random()*.65)}}else if(c<5){let e=(c-1.5)/3.5,t=Math.sin(e*Math.PI);j.visible=!0,j.position.set(a,s-2.6+t*11.4,-o+(e-.5)*4.5);let i=d.lerp(.88,-.78,B(.05,.95,e)),l=S.lado*B(.18,.78,e)*1.45;if(j.rotation.set(i,S.lado>0?.65:-.65,l,`YXZ`),!Ae&&e>.9){Ae=!0,n.salpicar(a,o,2.4);let e=r===`baja`?28:54;for(let t=0;t<e;t++){let n=t/e*Math.PI*2+Math.random()*.25,r=3.2+Math.random()*3.8;W(a+Math.cos(n)*r,s+.5,-o+Math.sin(n)*r,Math.cos(n)*(3.5+Math.random()*3.5),7.2+Math.random()*6.5,Math.sin(n)*(3.5+Math.random()*3.5),1.05+Math.random()*.55,1.3+Math.random()*1.1)}}}else if(c<7.8){let e=(c-5)/2.8,t=Math.sin(e*Math.PI);j.visible=!0,j.position.set(a,s-5.8+t*4.5,-o-1.5),j.rotation.set(-1.28,S.lado>0?.55:-.55,0,`YXZ`)}else j.visible=!1}else if(S.tipo===`tortugas`&&M){let e=r===`baja`?3:Me;for(let r=0;r<e&&f<Me;r++){let e=S.lado*(3.8+r%3*3.1)-(S.lado>0?4.8:0)+Math.sin(i*.5+r*2.1)*1.1,a=C+(r-2)*3.8,o=n.altura(e,t+a,i);m.set(e,o-.52+Math.sin(i*1.2+r)*.08,-a),g.setFromEuler(_.set(.06,Math.cos(i*.5+r*2.1)*.35,0,`YXZ`)),h.setScalar(1.05+r%2*.15),u.compose(m,g,h),M.setMatrixAt(f++,u)}}else if(S.tipo===`mantas`&&te){let e=r===`baja`?2:Ne;for(let r=0;r<e&&p<Ne;r++){let e=(r===0?S.lado*5.2:-8+r*4.2)+Math.sin(i*.65+r*1.9)*1.4,a=C+(r-1)*5.2,o=n.altura(e,t+a,i),s=-.62+Math.sin(i*1.1+r)*.12,c=.05,l=Math.cos(i*.65+r*1.9)*.14;if(r===0){let t=((i*.34+.2)%1+1)%1;if(t<.48){let r=t/.48;!Re&&r>.06&&a>-4&&a<65&&(Re=!0,n.salpicar(e,a,1.1)),!Q&&r>.88&&a>-4&&a<65&&(Q=!0,n.salpicar(e,a,1.25)),s=-.35+Math.sin(r*Math.PI)*2.35,c=(.45-r)*.85,l=Math.sin(r*Math.PI)*S.lado*.38}else Re=!1,Q=!1}m.set(e,o+s,-a),g.setFromEuler(_.set(c,-l*.4,l,`YXZ`)),h.setScalar(1+(r===0?.15:0)),u.compose(m,g,h),te.setMatrixAt(p++,u)}}else if(S.tipo===`peces`&&F){let e=r===`baja`?12:X;for(let r=0;r<e&&v<X;r++){let e=J[r],a=((i*.55+e.fase)%1+1)%1,o=(a-.5)*19*-S.lado,s=e.dx+o,c=C+e.dz+Math.sin(a*Math.PI)*2.5,l=n.altura(s,t+c,i),d=Math.sin(a*Math.PI);m.set(s,l-.15+d*e.alto,-c);let f=S.lado>0?Math.PI*.44:-Math.PI*.44;g.setFromEuler(_.set((.45-a)*.45,f,0,`YXZ`)),h.setScalar(1.15),u.compose(m,g,h),F.setMatrixAt(v++,u)}}else if(S.tipo===`pelicanos`&&re){let e=r===`baja`?3:Pe,t=S.lado*7.5+Math.sin(i*.35)*3.5;for(let n=0;n<e&&y<Pe;n++){let e=Math.ceil(n/2),r=n%2==0?1:-1,a=t+(n===0?0:r*e*2.8),o=C-e*2.4,s=7.4+e*.35+Math.sin(i*1.1+n*.7)*.45;m.set(a,s,-o),g.setFromEuler(_.set(.04,Math.PI+Math.cos(i*.35)*.18,Math.sin(i*.8+n)*.08,`YXZ`)),h.setScalar(1.12),u.compose(m,g,h),re.setMatrixAt(y++,u)}}else if(S.tipo===`veleros`&&I){let e=r===`baja`?2:Fe;for(let r=0;r<e&&b<Fe;r++){let e=S.lado>0?22+r*9.5:-15.5-r*3.4,a=C+(r-1)*14,o=n.altura(e,t+a,i),s=Math.sin(i*1.35+r*2.1)*.085,c=Math.cos(i*1.05+r*1.7)*.11;m.set(e,o-.18,-a),g.setFromEuler(_.set(s,S.lado>0?-.35+r*.22:.42-r*.15,c,`YXZ`)),h.setScalar(1.25+r%2*.2),u.compose(m,g,h),I.setMatrixAt(b++,u)}}}j&&!x&&(j.visible=!1);let C=(e,t)=>{e&&(e.count=t,e.visible=t>0,t>0&&(e.instanceMatrix.needsUpdate=!0))};if(C(A,l),C(M,f),C(te,p),C(F,v),C(re,y),C(I,b),ye>0){let t=0;for(let n=0;n<Z;n++){if(ue[n]<=0)continue;if(ue[n]-=e,ue[n]<=0){ue[n]=0,_e[n]=0;continue}t++;let r=1-ue[n]/de[n];ce[n]-=11.8*e,oe[n*3]+=se[n]*e,oe[n*3+1]+=ce[n]*e,oe[n*3+2]+=le[n]*e+c,_e[n]=.85*(1-r*r)}ye=t,U.visible=ye>0,xe.needsUpdate=!0,V.needsUpdate=!0,H.needsUpdate=!0}},disponer:()=>{ae=!1,A?.dispose(),M?.dispose(),te?.dispose(),F?.dispose(),re?.dispose(),I?.dispose();for(let e of s)e.dispose()}}}var Re=6,Q=9,ze=3.6,Be=3.4,Ve=.36,He=120,Ue=new a(`#fff3d6`),We=new a(`#8d9aa3`),Ge=[`#ff6b81`,`#ffd23f`,`#2ec4b6`,`#ffffff`,`#ff9f1c`,`#7ec8ff`];function Ke(){let e=[],t=2.16,n=1.5999999999999996,r=[];for(let e=0;e<=5;e++)r.push(new E(-2.16,e/5*n,0));for(let e=1;e<18;e++){let i=Math.PI-e/18*Math.PI;r.push(new E(Math.cos(i)*t,n+Math.sin(i)*(t-Ve*.15),0))}for(let e=5;e>=0;e--)r.push(new E(t,e/5*n,0));let i=[],o=[],s=[],c=[],u=[],d=new E,f=new E,m=new E(0,0,1),h=new E,g=new a(`#ffffff`),v=0;for(let e=0;e<r.length;e++){e>0&&(v+=r[e].distanceTo(r[e-1])),e===0?d.subVectors(r[1],r[0]).normalize():e===r.length-1?d.subVectors(r[e],r[e-1]).normalize():d.subVectors(r[e+1],r[e-1]).normalize(),f.set(-d.y,d.x,0).normalize();let t=Ve*(1+.055*Math.sin(v*Math.PI*1.45));for(let n=0;n<14;n++){let a=n/14*Math.PI*2,l=Math.cos(a),u=Math.sin(a);h.copy(r[e]).addScaledVector(f,l*t).addScaledVector(m,u*t),i.push(h.x,h.y,h.z),o.push(f.x*l,f.y*l,u),s.push(g.r,g.g,g.b),c.push(v)}if(e<r.length-1)for(let t=0;t<14;t++){let n=(t+1)%14,r=e*14+t,i=e*14+n,a=(e+1)*14+n,o=(e+1)*14+t;u.push(r,i,a,r,a,o)}}let y=new p;y.setAttribute(`position`,new b(i,3)),y.setAttribute(`normal`,new b(o,3)),y.setAttribute(`color`,new b(s,3)),y.setAttribute(`aFranja`,new b(c,1)),y.setIndex(u);let x=y.toNonIndexed();y.dispose(),e.push(x);for(let n of[-1,1]){let r=new _(.46,.54,1.5,12);r.rotateX(Math.PI*.5),r.translate(n*t,.14,0);let i=r.toNonIndexed();r.dispose();let a=i.attributes.position.count,o=new Float32Array(a*3).fill(1),s=new Float32Array(a).fill(.2);i.setAttribute(`color`,new l(o,3)),i.setAttribute(`aFranja`,new l(s,1)),i.deleteAttribute(`uv`),e.push(i)}let S=_e(e,!1);for(let t of e)t.dispose();return S}function qe(t){let{camino:n,mar:r,calmado:o}=t,s=new ne,c=[],u=e=>(c.push(e),e),m=u(me(n,{roughness:.36,metalness:.04})),h=m.onBeforeCompile,g=m.customProgramCacheKey;m.customProgramCacheKey=()=>`${g.call(m)}|arco-inflable`,m.onBeforeCompile=(e,t)=>{h.call(m,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aTono;
attribute float aFranja;
varying vec3 vTono;
varying float vFranja;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTono = aTono;
vFranja = aFranja;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTono;
varying float vFranja;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float banda = step(0.46, fract(vFranja * 0.72));
        diffuseColor.rgb *= mix(vTono, vec3(1.0, 0.95, 0.84), banda);`)};let _=u(Ke()),v=new C(new Float32Array(27).fill(1),3);_.setAttribute(`aTono`,v);let y=new O(_,m,Q);y.instanceMatrix.setUsage(P),y.frustumCulled=!1,y.castShadow=t.calidad!==`baja`,y.castShadow&&(y.customDepthMaterial=n.sombra),s.add(y);let b=u(me(n,{roughness:.45})),x=null,S=!0,T=he(ge).then(e=>{if(!S)return;let t=e.get(`flotador`);t&&(x=new O(t,b,Re),x.instanceMatrix.setUsage(P),x.frustumCulled=!1,s.add(x))}),ee=u(new e(ze*.96,Be*.92,1,1));ee.translate(0,-1.564,0);let A=[0,1,2].map(e=>{let t={value:0},r=u(new D({uniforms:{...n.uniforms,uBaja:t,uTono:{value:new a(I[e])}},vertexShader:`
          ${z}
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
        `,transparent:!0,depthWrite:!1,side:2})),o=new i(ee,r);return o.frustumCulled=!1,o.visible=!1,o.renderOrder=6,s.add(o),{malla:o,uBaja:t}}),j=ve(t.aniso),M=u(new e(1,1)),te=j.materiales.map((e,t)=>{let n=new ne,r=new i(M,e);r.renderOrder=t===1?13:12;let a=new i(M,j.equis);return a.renderOrder=14,a.visible=!1,n.add(r,a),n.visible=!1,s.add(n),{raiz:n,hoja:r,equis:a,escala:1,sopla:0}}),F=new Float32Array(360),re=new Float32Array(360),L=new Float32Array(He),ie=new Float32Array(He),ae=new Float32Array(He),R=new Float32Array(He),oe=new Float32Array(He),se=new Float32Array(He),ce=new Float32Array(He),le=0,ue=0,de=u(new p),fe=new l(F,3),pe=new l(re,3),B=new l(se,1),_e=new l(ce,1);fe.setUsage(P),pe.setUsage(P),B.setUsage(P),_e.setUsage(P),de.setAttribute(`position`,fe),de.setAttribute(`aColor`,pe),de.setAttribute(`aTam`,B),de.setAttribute(`aOpac`,_e);let ye=u(new D({uniforms:{...n.uniforms},vertexShader:`
        ${z}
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
      `,transparent:!0,depthWrite:!1})),be=new N(de,ye);be.frustumCulled=!1,be.renderOrder=15,be.visible=!1,s.add(be);let xe=new a,V=(e,n,i,a)=>{r.salpicar(e,i,1.45);let o=t.calidad===`baja`?28:54;for(let t=0;t<o;t++){let r=le;le=(le+1)%He,R[r]<=0&&ue++;let o=Math.random()*Math.PI*2,s=1.6+Math.random()*4.2;F[r*3]=e+(Math.random()-.5)*2.4,F[r*3+1]=n+1.5+Math.random()*2.2,F[r*3+2]=-i+(Math.random()-.5)*1.2,L[r]=Math.cos(o)*s,ie[r]=3.2+Math.random()*5.2,ae[r]=Math.sin(o)*s;let c=.85+Math.random()*.75;R[r]=c,oe[r]=c,se[r]=.34+Math.random()*.28,ce[r]=.96;let l=t%3==0?`#e6fbff`:t%3==1?a:Ge[t%Ge.length];xe.set(l),re[r*3]=xe.r,re[r*3+1]=xe.g,re[r*3+2]=xe.b}be.visible=!0,fe.needsUpdate=!0,pe.needsUpdate=!0,B.needsUpdate=!0,_e.needsUpdate=!0},H=Array.from({length:Q},()=>({x:0,y:0,ad:0,esc:1,abre:0,estado:`oculto`,t:0,red:0})),Se=!1,U=.69,W=22,G=null,Ce=null,we=0,K=[],Te=0,Ee=null,De=0,Oe=!1,ke=e=>Se?{x:(e-1)*5.7,adOff:e===1?-.6:.6,yOff:e===1?.45:0,e:.84}:{x:(e-1)*7.5,adOff:e===1?-.6:.4,yOff:0,e:1},q=()=>Se?5.4:6.8,J=()=>{for(let e=0;e<3;e++)xe.set(I[e]),K.includes(e)&&xe.lerp(We,.76),xe.lerp(Ue,.06).toArray(v.array,e*3);v.needsUpdate=!0};J();let Ae=new f,je=new E,Y=new w,Me=new k,Ne=new E,X=new f().makeScale(0,0,0),Pe=new E,Fe=new E;return{grupo:s,listo:T,poner:(e,t,n)=>{K=t,U=j.poner(e,t,n),J()},entrar:e=>{Se=e,Ce=null,we=0,G=null;for(let e=0;e<3;e++){let t=H[e],n=ke(e);t.estado=`entra`,t.t=-e*.14,t.esc=n.e,t.abre=0,t.x=n.x*1.25,t.ad=W+n.adOff+52,t.red=+!!K.includes(e),te[e].sopla=0,te[e].escala=.72}},marcar:e=>{G=e},abrir:(e,t)=>{H[e].abre=t},acierto:e=>{let t=H[e];te[e].sopla=1,V(t.x,t.y,t.ad,I[e]);let n=3+Te%Re;Te++;let r=H[n];r.estado=`desfila`,r.t=0,r.x=t.x,r.y=t.y,r.ad=Math.max(12,t.ad),r.esc=t.esc;for(let t=0;t<3;t++)t!==e&&H[t].estado!==`oculto`&&(H[t].estado=`sale`,H[t].t=0);G=null},error:e=>{H[e].estado=`no`,H[e].t=0,Ce=null,we=0,H[e].abre=0,G=null},salir:()=>{for(let e=0;e<3;e++)H[e].estado!==`oculto`&&(H[e].estado=`oculto`),A[e].malla.visible=!1;Ce=null,we=0},acompanar:(e,t,n)=>{W=e,Ce=t,we=n},centro:(e,t)=>t.set(H[e].x,H[e].y+Be*.5*H[e].esc,H[e].ad),tope:()=>{let e=q()*U,t=Math.max(H[0].y,H[1].y,H[2].y,.4),n=Se?.84:1,r=Se?.45:0;return t+3.65*n+e*.95+r+.25},enPantalla:(e,t,r,i)=>{let a=q(),o=a*U;for(let s=0;s<3;s++){let c=H[s];if(c.estado===`oculto`||c.estado===`sale`){i(s,0,0,0,0);continue}let l=Math.max(ze*.55*c.esc,a*.5),u=c.y+3.65*c.esc+o*.95+ke(s).yOff;if(n.aMundo(c.x-l,u,c.ad,Pe).project(e),n.aMundo(c.x+l,c.y,c.ad,Fe).project(e),Pe.z>1||Fe.z>1){i(s,0,0,0,0);continue}let d=(Pe.x+1)*.5*t,f=(Fe.x+1)*.5*t,p=(1-Pe.y)*.5*r,m=(1-Fe.y)*.5*r;i(s,Math.min(d,f),Math.min(p,m),Math.abs(f-d),Math.abs(m-p))}},reunir:e=>{Ee=e},ocultar:()=>{for(let e of H)e.estado=`oculto`;for(let e of A)e.malla.visible=!1;Te=0,Ee=null},actualizar:(e,t,i)=>{let a=n.s,s=Oe?a-De:0;Oe=!0,De=a;let c=0,l=0;for(let s=0;s<Q;s++){let u=H[s];if(u.estado===`oculto`){y.setMatrixAt(s,X),s<3?(te[s].raiz.visible=!1,A[s].malla.visible=!1):x?.setMatrixAt(s-3,X);continue}u.t+=e;let f=s*1.8,p=o?.4:1,m=Math.sin(i*1.45+f)*.065*p,h=Math.cos(i*1.1+f)*.045*p;if(s<3){let o=ke(s),l=W+o.adOff-(Ce===s?we:0);if(u.estado===`entra`){let e=Math.min(1,Math.max(0,u.t/1.25)),t=1-(1-e)**3;u.x=o.x*(1.25-.25*t),u.ad=l+(1-t)*52,e>=1&&(u.estado=`quieto`)}else if(u.estado===`sale`)u.ad+=14*e,u.x+=Math.sign(o.x||1)*5*e,u.t>2&&(u.estado=`oculto`);else{let t=1-Math.exp(-6.5*e);u.x+=(o.x-u.x)*t,u.ad=l,u.estado===`no`&&(h+=Math.sin(u.t*12.5)*.16*Math.max(0,1-u.t/1.15)*p,u.t>1.25&&(u.estado=`quieto`))}u.esc+=(o.e-u.esc)*(1-Math.exp(-7*e));let g=a+u.ad,_=r.altura(u.x,g,i),v=r.pendiente(u.x,g,i),b=u.estado===`sale`?Math.min(4.2,u.t*2.6):0;u.y=_+Math.sin(i*2.1+f)*.14*p-b;let x=G===s?1.06:1,S=d.lerp(u.esc,u.esc*1.18,u.abre)*x,C=u.esc*x,w=Math.atan(v)*.55+h;je.set(u.x,u.y-.12,-u.ad),Je(Y,Me.set(m,0,w,`YXZ`)),Ne.set(S,C,u.esc),Ae.compose(je,Y,Ne),y.setMatrixAt(s,Ae),c=Math.max(c,s+1);let T=K.includes(s),E=T||u.estado===`no`?1:0;u.red+=(E-u.red)*(1-Math.exp(-6.5*e));let D=A[s];D.uBaja.value=u.red,D.malla.visible=u.red>.03&&u.ad>1.5,D.malla.visible&&(D.malla.position.set(u.x,u.y+3.28*C,-u.ad),D.malla.rotation.set(m,0,w,`YXZ`),D.malla.scale.set(S,C,1));let O=te[s];O.sopla>0&&(O.sopla+=e/.36,O.sopla>=2&&(O.sopla=0));let k=O.sopla>0?O.sopla-1:0,ee=(T?.9:G===s?1.1:1)*(u.estado===`sale`?.78:1);O.escala+=(ee-O.escala)*(1-Math.exp(-10*e));let M=q(),ne=M*U;if(O.raiz.visible=u.ad>1.8&&k<1&&u.estado!==`oculto`,O.raiz.visible){let e=u.y+3.65*C+ne*.45+o.yOff;n.aMundo(u.x,e,u.ad-.35,Pe),O.raiz.position.copy(Pe),O.raiz.quaternion.copy(t.quaternion),O.raiz.rotateZ(T?h*1.4-.06:h*.8),O.raiz.scale.setScalar(O.escala*(1+k*.85)),O.hoja.scale.set(M,ne,1),O.equis.scale.setScalar(M*.25),O.equis.position.set(M*.45,ne*.42,.03);let r=u.estado===`sale`?Math.max(0,1-u.t*1.5):1-k;j.materiales[s].opacity=r,O.equis.visible=T&&r>.5}}else{let t=s-3,n=t%2?1:-1,o=Math.floor(t/2),c=Ee===null?n*(13+o*4.5):(t-(Math.min(Te,Re)-1)*.5)*4.6,d=Ee===null?58+o*14:Ee+Math.abs(c)*.25,p=1-Math.exp(-(Ee===null?1.1:1.7)*e);u.x+=(c-u.x)*p,u.ad+=(d-u.ad)*p,u.y=r.altura(u.x,a+u.ad,i)+Math.sin(i*2+f)*.14,u.esc+=(.85-u.esc)*p,y.setMatrixAt(s,X),x&&(je.set(u.x,u.y-.1,-u.ad),Je(Y,Me.set(m,i*.5+f,h,`YXZ`)),Ne.setScalar(u.esc*1.15),Ae.compose(je,Y,Ne),x.setMatrixAt(t,Ae),l=Math.max(l,t+1))}}if(y.count=c,y.visible=c>0,c>0&&(y.instanceMatrix.needsUpdate=!0),x&&(x.count=l,x.visible=l>0,l>0&&(x.instanceMatrix.needsUpdate=!0)),ue>0){let t=0;for(let n=0;n<He;n++){if(R[n]<=0)continue;if(R[n]-=e,R[n]<=0){R[n]=0,ce[n]=0;continue}t++;let r=1-R[n]/oe[n];ie[n]-=9.8*e,F[n*3]+=L[n]*e,F[n*3+1]+=ie[n]*e,F[n*3+2]+=ae[n]*e+s,ce[n]=.96*(1-r*r)}ue=t,be.visible=ue>0,fe.needsUpdate=!0,_e.needsUpdate=!0}},disponer:()=>{S=!1,y.dispose(),x?.dispose(),j.disponer();for(let e of c)e.dispose()}}}function Je(e,t){e.setFromEuler(t)}var Ye=8,Xe=44,Ze=2.5,Qe=16,$e=180,et=48;function tt(){let e=new Uint8Array(65536),t=new Float32Array(16384);for(let e=0;e<128;e++){let n=e/128*Math.PI*2;for(let r=0;r<128;r++){let i=r/128*Math.PI*2;t[e*128+r]=.44*Math.sin(3*i+2*n+.4*Math.sin(i-2*n))+.3*Math.sin(5*i-3*n+1.2)+.16*Math.sin(8*i+5*n+2.4)+.1*Math.cos(11*i-7*n)}}for(let n=0;n<128;n++){let r=(n-1+128)%128,i=(n+1)%128;for(let a=0;a<128;a++){let o=(a-1+128)%128,s=(a+1)%128,c=(t[n*128+s]-t[n*128+o])*.48,l=(t[i*128+a]-t[r*128+a])*.48,u=Math.hypot(c,l,1),d=(n*128+a)*4;e[d]=Math.round((-c/u*.5+.5)*255),e[d+1]=Math.round((-l/u*.5+.5)*255),e[d+2]=Math.round((1/u*.5+.5)*255),e[d+3]=255}}let n=new v(e,128,128,M);return n.wrapS=n.wrapT=F,n.minFilter=r,n.magFilter=h,n.generateMipmaps=!0,n.needsUpdate=!0,n}function nt(){let e=new Uint8Array(65536),t=pe(211),n=[];for(let e=0;e<42;e++)n.push([t()*128,t()*128]);for(let t=0;t<128;t++)for(let r=0;r<128;r++){let i=1e9,a=1e9,o=r+Math.sin(t/128*Math.PI*4)*3.5,s=t+Math.cos(r/128*Math.PI*4)*3.5;for(let e=0;e<n.length;e++){let t=Math.abs(o-n[e][0])%128,r=Math.abs(s-n[e][1])%128;t>64&&(t=128-t),r>64&&(r=128-r);let c=Math.hypot(t,r);c<i?(a=i,i=c):c<a&&(a=c)}let c=Math.exp(-(((a-i)/3.4)**1.6)),l=Math.exp(-((Math.abs(i-7.5)/1.4)**2))*.45,u=Math.round(Math.min(1,c+l)*255),d=(t*128+r)*4;e[d]=u,e[d+1]=u,e[d+2]=u,e[d+3]=255}let i=new v(e,128,128,M);return i.wrapS=i.wrapT=F,i.minFilter=r,i.magFilter=h,i.generateMipmaps=!0,i.needsUpdate=!0,i}function rt(){let e=new Uint8Array(65536);for(let t=0;t<128;t++){let n=t/128*Math.PI*2;for(let r=0;r<128;r++){let i=r/128*Math.PI*2,a=Math.sin(n*9+Math.sin(i*2)*1.4)*.5+.5,o=Math.sin(i*17+n*13)*Math.cos(i*23-n*19)*.5+.5,s=.86+a*.08+o*.06,c=(t*128+r)*4;e[c]=Math.min(255,Math.round(244*s)),e[c+1]=Math.min(255,Math.round(218*s)),e[c+2]=Math.min(255,Math.round(168*s)),e[c+3]=255}}let t=new v(e,128,128,M);return t.colorSpace=S,t.wrapS=t.wrapT=F,t.minFilter=r,t.magFilter=h,t.generateMipmaps=!0,t.needsUpdate=!0,t}function it(e){let t=e===`alta`?1:e===`media`?.78:.56,n=(e,n,r)=>{let i=Math.max(1,Math.round((n-e)/r*t)),a=[];for(let t=0;t<i;t++)a.push(e+(n-e)*t/i);return a},r=[...n(-60,-28,4),...n(-28,-10,1.8),...n(-10,.5,.72),...n(.5,9.2,.34),...n(9.2,24,1.2),...n(24,52,3.2),...n(52,90,5.5),90],i=[...n(24,10,2.2),...n(10,-24,.82),...n(-24,-68,1.35),...n(-68,-124,2.3),...n(-124,-186,3.8),-186],a=r.length,o=i.length,s=new Float32Array(a*o*3),c=0;for(let e=0;e<o;e++){let t=i[e];for(let e=0;e<a;e++)s[c++]=r[e],s[c++]=0,s[c++]=t}let u=new Uint32Array((a-1)*(o-1)*6),d=0;for(let e=0;e<o-1;e++)for(let t=0;t<a-1;t++){let n=e*a+t,r=n+1,i=n+a,o=i+1;u[d++]=n,u[d++]=r,u[d++]=i,u[d++]=r,u[d++]=o,u[d++]=i}let f=new p;return f.setAttribute(`position`,new l(s,3)),f.setIndex(new l(u,1)),f}function at(e){let t=e===`alta`?24:e===`media`?18:12,n=e===`alta`?110:e===`media`?82:56,r=new Float32Array((t+1)*(n+1)*3),i=new Float32Array((t+1)*(n+1)*2),a=0,o=0;for(let e=0;e<=n;e++){let s=e/n,c=20-s*188;for(let e=0;e<=t;e++){let n=e/t;r[a++]=n,r[a++]=0,r[a++]=c,i[o++]=n,i[o++]=s}}let s=new Uint32Array(t*n*6),c=0;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,i=r+1,a=r+(t+1),o=a+1;s[c++]=r,s[c++]=a,s[c++]=i,s[c++]=i,s[c++]=a,s[c++]=o}let u=new p;return u.setAttribute(`position`,new l(r,3)),u.setAttribute(`uv`,new l(i,2)),u.setIndex(new l(s,1)),u}var ot=`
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
`;function st(n,o,s){let c=new ne,u=[],f=e=>(u.push(e),e),g=s,_=!0,v=0,y=0,b=e=>e===`alta`?8:e===`media`?4:1,x=f(tt()),w=f(nt()),T=f(rt()),E={value:x},O={value:w},k={value:T},ee=new m,j=(e,t,n)=>new Promise(i=>{let a=ee.load(te(e),e=>{_?(n&&(e.colorSpace=S),e.wrapS=e.wrapT=F,e.generateMipmaps=!0,e.minFilter=r,e.magFilter=h,e.anisotropy=b(g),f(e),t.value=e,i()):(e.dispose(),i())},void 0,()=>{a.dispose(),i()})}),M=Promise.all([j(`/texturas/mar/agua_normal.webp`,E,!1),j(`/texturas/mar/espuma.webp`,O,!1),j(`/texturas/mar/arena.webp`,k,!0)]).then(()=>void 0),re=[],I=Array.from({length:Ye},()=>new t(0,0)),L={value:I},ie={value:0},ae={value:s===`baja`?0:1},R={value:1},oe=1,se=e=>{let t=0;for(let n=0;n<re.length;n++){let{s:r,largo:i}=re[n],a=Math.max(6,i),o=Math.min(14,a*.25),s=B(r,r+o,e)*(1-B(r+a-o,r+a,e));s>t&&(t=s)}return t},le=(e,t,n)=>{let r=g===`baja`?0:1,i=1-d.smoothstep(e,9,19),a=.115*Math.sin(t*.23+e*.31-n*2.05),o=.075*Math.sin(t*.41-e*.49-n*2.85+1.3)*(.3+.7*i),s=.042*Math.sin(t*.76+e*.82-n*3.65+2.5)*r*i,c=.028*Math.sin(t*1.12-e*1.24-n*4.5+.7)*r*i,l=B(-26.5,-16,e),u=(a+o+s+c)*l,f=1+.055*Math.sin(t*.068-n*1.08)+.028*Math.cos(t*.145-n*1.75),p=Math.max(0,Math.min(1,(e-.5)/7.5))**1.82*4.2*f*(1-B(8.2,26,e)*.86)*oe,m=.35*B(14,32,e)*(.35+.65*oe);return u*(1-.45*B(2,8,e)*oe)+p+m},ue=(e,t,n)=>{let r=.12;return(le(e+r,t,n)-le(e-r,t,n))/(2*r)},de={...n.uniforms,uTubos:L,uNumTubos:ie,uOlasExtra:ae,uOlaEscala:R,uTexNormal:E,uTexEspuma:O,uTexArena:k,uAguaClara:{value:new a(o.agua.clara)},uAguaMedia:{value:new a(o.agua.media)},uAguaProfunda:{value:new a(o.agua.profunda)},uCresta:{value:new a(o.agua.cresta)},uEspumaCol:{value:new a(o.agua.espuma)},uArenaCol:{value:new a(o.arena.seca)},uCielo:{value:new a(o.colores.cielo)},uNiebla:{value:new a(o.colores.niebla)},uSolC:{value:new a(o.colores.sol)},uSolD:{value:ce.clone()},uClaridad:{value:o.agua.claridad},uCorales:{value:+!!o.corales}},fe=f(new D({uniforms:de,vertexShader:`
        ${z}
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
      `,transparent:!0,depthWrite:!0})),me=it(s),he=new i(me,fe);he.frustumCulled=!1,he.renderOrder=-2,c.add(he);let ge=f(new D({uniforms:de,vertexShader:`
        ${z}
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
      `,transparent:!0,depthWrite:!1,side:2})),_e=at(s),ve=new i(_e,ge);ve.frustumCulled=!1,ve.renderOrder=2,c.add(ve);let ye=new Float32Array(144),be=new Float32Array(96),xe=pe(404);for(let e=0;e<et;e++)ye[e*3]=0,ye[e*3+1]=0,ye[e*3+2]=6-e/et*68,be[e*2]=xe(),be[e*2+1]=.55+xe()*.85;let V=f(new p);V.setAttribute(`position`,new l(ye,3)),V.setAttribute(`aFase`,new l(be,2));let H=f(new D({uniforms:{...n.uniforms,uTubos:L,uNumTubos:ie,uOlasExtra:ae,uOlaEscala:R,uCol:{value:new a(o.agua.espuma)}},vertexShader:`
        ${z}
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
      `,transparent:!0,depthWrite:!1})),Se=new N(V,H);Se.frustumCulled=!1,Se.renderOrder=4,c.add(Se);let U=Array.from({length:Xe},()=>({x:0,s:0,fuerza:0,edad:3.5})),W=new Float32Array(264),G=new Float32Array(176),Ce=new Float32Array(88),we=[];for(let e=0;e<43;e++){let t=e*2;we.push(t,t+2,t+1,t+1,t+2,t+3)}let K=f(new p),Te=new l(W,3),Ee=new l(G,2),De=new l(Ce,1);Te.setUsage(P),Ee.setUsage(P),De.setUsage(P),K.setAttribute(`position`,Te),K.setAttribute(`uv`,Ee),K.setAttribute(`aAlfa`,De),K.setIndex(we);let Oe=f(new D({uniforms:{...n.uniforms,uTexEspuma:O,uCol:{value:new a(o.agua.espuma)}},vertexShader:`
        ${z}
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
      `,transparent:!0,depthWrite:!1,side:2})),ke=new i(K,Oe);ke.frustumCulled=!1,ke.renderOrder=1,c.add(ke);let q=0,J=0,Ae=0,je=Array.from({length:Qe},()=>({x:0,s:0,edad:9,vida:1,escala:1})),Y=0,Me=f(new e(2,2).rotateX(-Math.PI*.5)),Ne=new A;f(Ne),Ne.index=Me.index,Ne.setAttribute(`position`,Me.attributes.position),Ne.setAttribute(`uv`,Me.attributes.uv);let X=new Float32Array(64),Pe=new Float32Array(Qe),Fe=new C(X,4),Z=new C(Pe,1);Fe.setUsage(P),Z.setUsage(P),Ne.setAttribute(`aOnda`,Fe),Ne.setAttribute(`aEsc`,Z),Ne.instanceCount=Qe;let Ie=f(new D({uniforms:{...n.uniforms,uTexEspuma:O,uCol:{value:new a(o.agua.espuma)}},vertexShader:`
        ${z}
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
      `,transparent:!0,depthWrite:!1,side:2})),Le=new i(Ne,Ie);Le.frustumCulled=!1,Le.renderOrder=2,c.add(Le);let Re=new Float32Array(540),Q=new Float32Array($e),ze=new Float32Array($e),Be=new Float32Array($e),Ve=new Float32Array($e),He=new Float32Array($e),Ue=new Float32Array($e),We=new Float32Array($e),Ge=0,Ke=0,qe=f(new p),Je=new l(Re,3),st=new l(Ue,1),ct=new l(We,1);Je.setUsage(P),st.setUsage(P),ct.setUsage(P),qe.setAttribute(`position`,Je),qe.setAttribute(`aTam`,st),qe.setAttribute(`aOpac`,ct);let lt=f(new D({uniforms:{...n.uniforms,uCol:{value:new a(o.agua.espuma)}},vertexShader:`
        ${z}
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
      `,transparent:!0,depthWrite:!1})),ut=new N(qe,lt);ut.frustumCulled=!1,ut.renderOrder=5,ut.visible=!1,c.add(ut);let dt=(e,t,n)=>{let r=d.clamp(n,.15,2.5),i=je[Y];Y=(Y+1)%Qe,i.x=e,i.s=v+t,i.edad=0,i.vida=.95+r*.45,i.escala=.85+r*1.15;let a=Math.min(36,Math.max(4,Math.round((g===`baja`?7:g===`media`?12:18)*r))),o=le(e,v+t,y);for(let n=0;n<a;n++){let i=Ge;Ge=(Ge+1)%$e,Ve[i]<=0&&Ke++;let s=n/a*Math.PI*2+Math.random()*.45,c=(1.1+Math.random()*2.6)*Math.sqrt(r);Re[i*3]=e+(Math.random()-.5)*.5*r,Re[i*3+1]=o+.12,Re[i*3+2]=-t+(Math.random()-.5)*.5*r,Q[i]=Math.cos(s)*c,ze[i]=(2.8+Math.random()*3.8)*Math.sqrt(r),Be[i]=Math.sin(s)*c;let l=.45+Math.random()*.42;Ve[i]=l,He[i]=l,Ue[i]=(.34+Math.random()*.34)*(.7+.35*r),We[i]=.88}ut.visible=!0,Je.needsUpdate=!0,st.needsUpdate=!0,ct.needsUpdate=!0},ft=0,pt=!1;return Se.visible=s!==`baja`,{grupo:c,listo:M,altura:le,pendiente:ue,tubo:se,ponerTubos:e=>{re.length=0;let t=Math.min(Ye,e.length);for(let n=0;n<t;n++)re.push({s:e[n].s,largo:e[n].largo}),I[n].set(e[n].s,e[n].largo);ie.value=t},calma:e=>{oe=d.clamp(1-e,.04,1),R.value=oe},estela:(e,t)=>{q=e,J=d.clamp(t,0,1)},salpicar:dt,actualizar:(e,t,n)=>{let r=pt?t-ft:0;pt=!0,ft=t,v=t,y=n;for(let t=0;t<Xe;t++)U[t].edad+=e;if(Ae+=e,Ae>=.055||Math.abs(t-U[0].s)>.72){Ae=0;let e=U.pop();e.x=q,e.s=t-.85,e.fuerza=J,e.edad=0,U.unshift(e)}else U[0].x=q,U[0].s=t-.85,U[0].fuerza=Math.max(U[0].fuerza,J),U[0].edad=0;for(let e=0;e<Xe;e++){let r=U[e],i=Math.min(1,r.edad/Ze),a=r.s-t,o=.24+i*2.15*(.55+.45*r.fuerza),s=r.x-o,c=r.x+o,l=le(s,r.s,n)+.06,u=le(c,r.s,n)+.06,d=e*2;W[d*3]=s,W[d*3+1]=l,W[d*3+2]=-a,W[(d+1)*3]=c,W[(d+1)*3+1]=u,W[(d+1)*3+2]=-a,G[d*2]=0,G[d*2+1]=r.s*.22,G[(d+1)*2]=1,G[(d+1)*2+1]=r.s*.22;let f=r.fuerza*(1-i)*(1-i)*(1-B(18,36,-a));Ce[d]=f,Ce[d+1]=f}Te.needsUpdate=!0,Ee.needsUpdate=!0,De.needsUpdate=!0;let i=!1;for(let r=0;r<Qe;r++){let a=je[r];if(a.edad<a.vida){a.edad+=e;let o=Math.min(1,a.edad/a.vida),s=a.s-t;X[r*4]=a.x,X[r*4+1]=le(a.x,a.s,n)+.07,X[r*4+2]=-s,X[r*4+3]=o,Pe[r]=a.escala,i=!0}else X[r*4+3]<1&&(X[r*4+3]=1,i=!0)}if(i&&(Fe.needsUpdate=!0,Z.needsUpdate=!0),Ke>0){let t=0;for(let n=0;n<$e;n++){if(Ve[n]<=0)continue;if(Ve[n]-=e,Ve[n]<=0){Ve[n]=0,We[n]=0;continue}t++;let i=1-Ve[n]/He[n];ze[n]-=13.5*e,Re[n*3]+=Q[n]*e,Re[n*3+1]+=ze[n]*e,Re[n*3+2]+=Be[n]*e+r,We[n]=.88*(1-i*i)}Ke=t,ut.visible=Ke>0,Je.needsUpdate=!0,ct.needsUpdate=!0}},cambiarCalidad:e=>{if(g===e)return;g=e,ae.value=e===`baja`?0:1;let t=it(e);he.geometry=t,me.dispose(),me=t;let n=at(e);ve.geometry=n,_e.dispose(),_e=n,Se.visible=e!==`baja`;let r=b(e);E.value.anisotropy=r,O.value.anisotropy=r,k.value.anisotropy=r},disponer:()=>{_=!1,me.dispose(),_e.dispose();for(let e of u)e.dispose()}}}var ct=e=>({rumbo:t=>.22*Math.sin(.011*t+e)+.08*Math.sin(.026*t+e*1.9),alto:()=>0}),lt=[{id:`playa`,nombre:`La playa`,frase:`Surfeamos junto a la playa.`,portada:`/texturas/mar/portada-playa`,fondo:`playa`,colores:{niebla:`#cde9ee`,cielo:`#6ec4e8`,sol:`#ffedc0`,luzCielo:`#fff9ea`,luzSuelo:`#4ca6b2`,pasto:`#4fa84a`,pastoPunta:`#94d464`,tierra:`#efd298`,roca:`#7c8288`},luz:{sol:2.35,ambiente:1.2},calzada:8,perfil:ct(.35),loma:0,risco:0,siembra:[],agua:{clara:`#28dacb`,media:`#0d78ad`,profunda:`#074578`,cresta:`#64fae3`,espuma:`#f7fdff`,claridad:.72},arena:{seca:`#f2d79c`,mojada:`#b9935a`,vegetacion:`#58a84b`},corales:!1},{id:`atardecer`,nombre:`El atardecer`,frase:`Surfeamos al atardecer.`,portada:`/texturas/mar/portada-atardecer`,tinte:`#ffb08a`,fondo:`playa`,colores:{niebla:`#f0ab7e`,cielo:`#8b72b5`,sol:`#ffbd66`,luzCielo:`#ffd6a8`,luzSuelo:`#5e5a7c`,pasto:`#4a8544`,pastoPunta:`#b6a856`,tierra:`#e0ae82`,roca:`#6a626c`},luz:{sol:2.55,ambiente:1.08},calzada:8,perfil:ct(1.95),loma:0,risco:0,siembra:[],agua:{clara:`#31a8a6`,media:`#1c5385`,profunda:`#1a2c61`,cresta:`#7decd0`,espuma:`#fff2e2`,claridad:.56},arena:{seca:`#e2b285`,mojada:`#996a4d`,vegetacion:`#4c7e42`},corales:!1},{id:`arrecife`,nombre:`El arrecife`,frase:`Surfeamos sobre los corales.`,portada:`/texturas/mar/portada-arrecife`,tinte:`#d4efff`,fondo:`playa`,colores:{niebla:`#c9eef4`,cielo:`#60c2ea`,sol:`#fff3c8`,luzCielo:`#f7fdff`,luzSuelo:`#48b8b6`,pasto:`#48ac54`,pastoPunta:`#8ee06c`,tierra:`#f6e4bc`,roca:`#838b90`},luz:{sol:2.45,ambiente:1.26},calzada:8,perfil:ct(3.4),loma:0,risco:0,siembra:[],agua:{clara:`#17d3c4`,media:`#0a86b4`,profunda:`#064b80`,cresta:`#78fff0`,espuma:`#f9ffff`,claridad:.66},arena:{seca:`#f6e4bc`,mojada:`#c4a678`,vegetacion:`#52b254`},corales:!0}],ut=e=>lt.find(t=>t.id===e)??lt[0],dt=.95,ft=1.75,pt=1.18,mt=.225,ht={goma:1,cuadrito:.45,renglon:1,postal:.45},$=new E,gt=new E,_t=new E,vt=new w,yt=new w,bt=e=>{let t=d.clamp(e,0,1);return t*t*(3-2*t)};function xt(e){e.updateMatrixWorld(!0);let t=1/0,n=-1/0;e.traverse(e=>{let r=e;if(!r.isSkinnedMesh)return;let i=r.geometry.attributes.position;for(let e=0;e<i.count;e++)r.getVertexPosition(e,$).applyMatrix4(r.matrixWorld),$.y<t&&(t=$.y),$.y>n&&(n=$.y)});let r=Number.isFinite(t)?t:0,i=Math.max(.8,(Number.isFinite(n)?n:1.7)-r),a=r+i*.28,o=r+i*.62,s=1/0,c=-1/0,l=1/0,u=-1/0,d=!1;return e.traverse(e=>{let t=e;if(!t.isSkinnedMesh)return;let n=t.geometry.attributes.position;for(let e=0;e<n.count;e++)t.getVertexPosition(e,$).applyMatrix4(t.matrixWorld),$.y<a||$.y>o||(d=!0,$.x<s&&(s=$.x),$.x>c&&(c=$.x),$.z<l&&(l=$.z),$.z>u&&(u=$.z))}),d?{ancho:Math.max(.32,Math.min(.75,(c-s)*.92)),fondo:Math.max(.2,Math.min(.56,(u-l)*.96)),alto:Math.max(.3,Math.min(.55,(o-a)*.88)),cx:(s+c)*.5,cy:(a+o)*.5,cz:(l+u)*.5,suelo:r}:{ancho:.48,fondo:.32,alto:.46,cx:0,cy:r+i*.45,cz:0,suelo:r}}function St(e,t){let n=[],r=(e,t)=>{let r=e.index?e.toNonIndexed():e,i=new a(t),o=r.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)i.toArray(s,e*3);r.setAttribute(`color`,new l(s,3)),r.deleteAttribute(`uv`),n.push(r)},i=t.ancho*.5+.055,o=t.fondo*.5+.055,c=t.alto,u=.068,d=Math.max(.12,i*.86);for(let e of[-1,1]){let t=new s(d,c*.92,u);t.translate(e*(d*.5+.018),0,-o),r(t,`#ff6b1a`);let n=new s(u*.85,c*.82,o*1.92);n.translate(e*i,-c*.02,0),r(n,`#f25810`);let a=new s(d*.62,.052,o*1.96);a.translate(d*.56*e,c*.47,0),r(a,`#ff7d2a`)}let f=new s(i*1.96,c*.94,u*1.05);f.translate(0,.01,o),r(f,`#ff6614`);let p=new s(i*1.45,.085,u*1.15);p.translate(0,c*.52,o*.82),r(p,`#ff8636`);for(let e of[-.22,.14]){let t=new s(i*2.08,.042,o*2.18);t.translate(0,c*e,0),r(t,`#26323d`);let n=new s(.095,.064,.032);n.translate(0,c*e,-o-u*.55),r(n,`#e2e8f0`)}let m=_e(n,!1);for(let e of n)e.dispose();m.computeVertexNormals();let h=be(new g({vertexColors:!0,roughness:.55,metalness:.04}),e);return{malla:fe(m,h,e,!0),limpiar:()=>{m.dispose(),h.dispose()}}}function Ct(e){let{camino:t}=e,n=e.calmado??!1,r=[],i=e=>(r.push(e),e),a=new ne,o=new ne,s=new ne,c=new ne;c.position.set(0,mt,.08),c.scale.setScalar(pt),a.add(o),o.add(s),s.add(c);let l=i(me(t,{roughness:.32,metalness:.06})),u=!0,f=he(ge).then(n=>{if(!u)return;let r=n.get(`tabla_surf`);if(r){let n=fe(r,l,t,e.calidad!==`baja`);s.add(n)}}),p=xe({camino:t,calidad:e.calidad,calmado:n,gorro:`ninguno`});c.add(p.grupo);let m=`goma`,h=null,g=null,_=0,v=0,y=.08,b=0,x=0,S=0,C=0,w=0,T=0,E=0,D=0,O=0,k=async e=>{if(m=e,await Promise.all([f,p.poner(e)]),!u)return;g?.limpiar(),g?.malla.removeFromParent(),g=null,p.grupo.position.set(0,0,0),p.grupo.rotation.set(0,0,0),c.updateMatrixWorld(!0);let n=p.grupo.children[0]??p.grupo,r=xt(n).suelo-c.getWorldPosition($).y;p.grupo.position.y=-r/pt,c.updateMatrixWorld(!0),h=ye(n);let i=h.hueso(`torso`);if(i){let e=xt(n);i.getWorldPosition(_t),i.getWorldQuaternion(vt),i.getWorldScale(gt),yt.copy(vt).invert();let r=Math.max(.05,Math.abs(gt.x)),a=Math.max(.05,Math.abs(gt.y)),o=Math.max(.05,Math.abs(gt.z)),s={ancho:e.ancho/r,fondo:e.fondo/o,alto:e.alto/a,cx:e.cx,cy:e.cy,cz:e.cz,suelo:e.suelo},c=St(t,s);$.set(e.cx,e.cy,e.cz).sub(_t).applyQuaternion(yt),$.set($.x/r,$.y/a,$.z/o),c.malla.position.copy($),c.malla.quaternion.copy(yt),i.add(c.malla),g=c}ee(0,{vx:0,pendiente:.2,enAire:!1,turbo:!1})},ee=(e,t)=>{let r=Math.max(0,e);_+=r;let i=n?.55:1,a=r>0?1-Math.exp(-8.5*r):1;x+=(d.clamp(t.vx,-14,14)-x)*a,S+=(d.clamp(t.pendiente,-.4,1.35)-S)*a,C+=(+!!t.enAire-C)*a,w+=(+!!t.turbo-w)*a,T+=(d.clamp(t.remando??0,0,1)-T)*a,E+=(d.clamp(t.deFrente??0,0,1)-E)*a,D>0&&(D=Math.max(0,D-r)),O>0&&(O=Math.max(0,O-r));let l=D>0?1-D/dt:0,u=D>0,f=u?Math.sin(l*Math.PI):0,g=O>0?Math.sin((1-O/ft)*Math.PI):0,k=Math.atan(S)*.82-x*.045*i+Math.sin(_*2.1)*.025*i,ee=.09+w*.14+C*.18+Math.sin(_*3.1)*.024*i,A=d.clamp(-x*.032,-.34,.34)*i;v+=(k-v)*a,y+=(ee-y)*a,b+=(A-b)*a,s.rotation.set(y,b,v,`YXZ`),s.position.y=Math.sin(_*3.4)*.02*(1-C),u&&!n?(o.rotation.y=Math.PI*2*bt(l),o.rotation.z=Math.sin(l*Math.PI)*.24,o.position.y=f*(t.enAire?.35:.88)):(o.rotation.set(0,0,0),o.position.y=u&&n?f*.18:0);let j=ht[m],M=.68*(.65+.35*j),te=d.lerp(M,.62,E);if(c.rotation.x=-Math.PI*.43*T,c.rotation.y=te*(1-T),c.rotation.z=(-v*.28+S*.14-x*.018)*(1-T)*(1-E*.7),c.position.set(0,mt+.2*T,d.lerp(.08,.82,T)),p.actualizar(r,{vel:t.turbo?12:7,giro:d.clamp(x/8,-1,1),enAire:t.enAire||u,lazo:`guardado`,cabeceo:y*.25}),!h)return;let ne=Math.sin(_*3.6)*.1*i,N=d.clamp(x*.055+S*.26,-.45,.55)*i*(1-E*.8),P=u&&!n?f:0,F=u&&n?f:0,re=Math.max(g,C*.55,E*.85),I=1-T,L=(.26+w*.14+P*.34)*(1-E*.35),ie=Math.sin(_*7.5)*.14*T*i;h.dobla(`raiz`,(.08+L*.25)*I,-.12*j*I*(1-E),-N*.28*I),h.dobla(`piernaD`,(-.22-L*.55)*I+ie,-.18*I,(.34+L*.25)*I),h.dobla(`pieD`,(.26+L*.35)*I-.18*T,.1*I,-.18*I),h.dobla(`piernaI`,(.34+L*.45)*I-ie,.18*I,(-.34-L*.25)*I),h.dobla(`pieI`,(-.22-L*.25)*I-.18*T,-.1*I,.18*I),h.dobla(`torso`,(-.14-w*.12-P*.38+g*.14)*I+.24*T,(-.18-N*.25)*j*I*(1-E),(-N*.42+ne*.3)*I),h.dobla(`cabeza`,(.06+P*.16+g*.1)*I+.58*T,(-.34-x*.03)*j*I*(1-E),(N*.24-ne*.2)*I+Math.sin(_*5)*.08*E*i);let ae=Math.sin(_*5.2),R=Math.sin(_*5.2+Math.PI),oe=d.lerp(.28-N*.35,.92,P),se=d.lerp(1.22+ne+re*1.05+F*1.1,-.18,P),z=d.lerp(.28+w*.22,.52,P),ce=.24+N*.35-P*.18,le=-1.24+ne-re*1.05-P*.65,ue=.28+w*.22,de=d.lerp(oe,.45+ae*.95*i,T),fe=d.lerp(se,.62+Math.max(0,ae)*.45*i,T),pe=d.lerp(z,.38+Math.max(0,-ae)*.35,T),me=d.lerp(ce,.45+R*.95*i,T),he=d.lerp(le,-.62-Math.max(0,R)*.45*i,T),B=d.lerp(ue,.38+Math.max(0,-R)*.35,T),ge=g+F+E*.85;h.dobla(`brazoD`,de,(-.15+P*.35)*I,fe),h.dobla(`codoD`,pe,.12*I,(.18+g*.25)*I),h.dobla(`manoD`,0,0,Math.sin(_*9)*.25*ge*I),h.dobla(`brazoI`,me,.15*I,he),h.dobla(`codoI`,B,-.12*I,(-.18-g*.25)*I),h.dobla(`manoI`,0,0,-Math.sin(_*9)*.25*ge*I)};return{grupo:a,listo:f,poner:k,actualizar:ee,pirueta:()=>{D>0||(D=dt)},celebrar:()=>{O=ft,p.celebrar()},animar:()=>{p.animar()},get enPirueta(){return D>0},disponer:()=>{u=!1,g?.limpiar(),g=null,p.disponer();for(let e of r)e.dispose()}}}var wt=-7.5,Tt=7.4,Et=8.2,Dt=14.5,Ot=21.5,kt=9,At=3.2,jt=2,Mt=1.1,Nt=45,Pt=16,Ft=Math.sqrt(38.4),It=Math.sqrt(96),Lt=2.2,Rt=[`olas`,`ola`,`chapuzon-1`,`chapuzon-2`,`delfines`,`ballena`,`gaviotas`,`silbido-1`,`arpa`,`aplausos`,`celebran-1`,`celebran-2`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],zt=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Bt=[`#fff8e2`,`#ffd45e`,`#7cf2ec`],Vt=[`#ffffff`,`#d8f8ff`,`#fff5d0`],Ht=[`#fff6d2`,`#ffffff`,`#9df7ff`],Ut=[`#ffd23f`,...I,`#7ddc6f`,`#64fae3`],Wt=I.map(e=>[`#ffffff`,`#d8f8ff`,`#fff2b0`,e]);function Gt(t,n){let{datos:r,avisos:o,calmado:s}=n,l=ut(n.paisaje.id),u=ae(r.grado),f=se(l.perfil),p=le(t,{paisaje:l,calidad:n.calidad,alPerderse:o.alPerderse}),{camara:m,escena:h}=p,g=h.fog,_=g.color.clone(),v=new a(l.agua.cresta).lerp(_,.45),b=p.sol.color.clone(),x=new a(`#7cf6ea`),S=de(f,l,n.calidad),C=st(f,l,n.calidad),w=Ae(f,l,n.calidad),T=Ct({camino:f,calidad:n.calidad,calmado:s}),D=Le({camino:f,mar:C,calidad:n.calidad,calmado:s}),O=n.calidad===`baja`?1:p.renderer.capabilities.getMaxAnisotropy(),k=qe({camino:f,mar:C,calidad:n.calidad,aniso:O,calmado:s}),ee=Se(f,n.calidad),A=ue(f,n.calidad);h.add(S.grupo,C.grupo,w.grupo,T.grupo,D.grupo,k.grupo,ee.grupo,A.puntos);let j=new e(4,4),M=new c({color:`#fff8dc`,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1,blending:2}),te=new i(j,M);te.position.z=-.5,te.renderOrder=30,te.visible=!1,m.add(te),h.add(m);let ne=p.alCambiarCalidad(e=>{S.cambiarCalidad(e),C.cambiarCalidad(e),w.cambiarCalidad(e),A.cambiarCalidad(e)}),N=oe(),P=null,F=e=>{P?.detener(),P=null,e&&(P=N.bucle(`olas`,.16))},re=!0,I=Promise.all([S.listo,C.listo,w.listo,T.listo,T.poner(n.piloto),D.listo,k.listo,ee.listo,N.cargar(Rt).catch(()=>void 0)]).then(()=>void 0),L=1+(r.id.length*11+l.id.length*17)%59,ie=pe(L*137+Math.floor(Math.random()*997)),z=s?[`delfines`,`ballena`,`tortugas`,`mantas`,`peces`,`pelicanos_veleros`]:[`tubo`,`delfines`,`ballena`,`tortugas`,`mantas`,`peces`,`pelicanos_veleros`],ce=z.length,fe=null,me=()=>{if(ce>=z.length){for(let e=z.length-1;e>0;e--){let t=Math.floor(ie()*(e+1)),n=z[e];z[e]=z[t],z[t]=n}if(z[0]===fe&&z.length>1){let e=z[0];z[0]=z[z.length-1],z[z.length-1]=e}ce=0}let e=z[ce++];return fe=e,e},he=[{s:0,largo:Nt}],ge=[],_e=[{tipo:`delfines`,s:0,lado:1}],ve=[{tipo:`pelicanos`,s:0,lado:-1},{tipo:`veleros`,s:0,lado:1}],ye=[],be=u===0?14:18,xe=Array.from({length:be},()=>({x:0,y:0,s:0})),V={vx:0,pendiente:0,enAire:!1,turbo:!1,remando:1,deFrente:0},H=`salida`,U=0,W=0,G=0,Ce=0,we=0,K=96,Te=5,Ee=null,De=[],Oe=0,ke=0,q=0,J=0,je=0,Y=0,Me=0,Ne=0,X=!1,Pe=!1,Fe=9,Z=0,Ie=!1,Re=.25,Q=0,ze=0,Be=0,Ve=!1,He=0,Ue=0,We=0,Ge=0,Ke=9,Je=0,Ye=null,Xe=null,Ze=null,Qe=!1,$e=0,et=0,tt=19,nt=0,rt=0,it=0,at=[],ot=0,ct=0,lt=0,dt=0,ft=58,pt=0,mt=0,ht=0,$=-1,gt=!1,_t=-1,vt=-1,yt=0,bt=0,xt=1,St=!1,Gt=new E,Kt=new E,qt=new E,Jt=new E,Yt=new E,Xt=new E,Zt=new E,Qt=new y(40,1,.15,420),$t=()=>m.aspect<1,en=()=>{let e=t.clientWidth||390,n=t.clientHeight||700;return(e<n?e*.31:Math.min(e*.24,n*.44))*p.nitidez()},tn=()=>{we=G,K=90+ie()*20,H=`libre`,W=0,Xe=Ye=Ze=null,Qe=!1,o.alCarril(null);let e=me();Oe++;let t=ie()>.5?1:-1,n=-999;if(e===`tubo`&&!s)n=G+22,he[0].s=n,he[0].largo=Nt,C.ponerTubos(he),D.poner(ye);else if(C.ponerTubos(ge),e===`pelicanos_veleros`)ve[0].s=G+34,ve[0].lado=-1,ve[1].s=G+48,ve[1].lado=1,D.poner(ve);else{let n=e===`tubo`?`delfines`:e;_e[0].tipo=n,_e[0].s=G+(n===`ballena`?54:38),_e[0].lado=n===`ballena`?1:n===`tortugas`||n===`mantas`?-1:t,D.poner(_e)}let r=(K-26)/be,i=ie()*Math.PI*2;for(let e=0;e<be;e++){let t=G+14+e*r,a=n>0&&t>n-4&&t<n+Nt+4?1.2+Math.sin(e*.45+i)*2.4:1.8+Math.sin(e*.52+i)*4.3;xe[e].x=d.clamp(a,-3.5,6.4),xe[e].s=t,xe[e].y=C.altura(xe[e].x,t,U)}ee.poner(xe)},nn=e=>{H=`arcos`,W=0,Xe=Ye=Ze=null,Qe=!1,De=e.probadas,$e=0,ot=o.tapado(),tt=$t()?16:19,k.poner(e.opciones,e.probadas,en()),k.acompanar(tt,null,0),k.entrar($t()),N.sonar(`chapuzon-1`,{volumen:.42,tono:1.15})||R.sonarCampanitaAro(),o.alPuente()},rn=e=>{Xe=e,Ye=e,H=`cruce`,W=0,Qe=!1,k.marcar(e),o.alCarril(e),o.alElegir(e),N.sonar(`silbido-1`,{volumen:.28})||R.sonarCambioCarril()},an=e=>{H!==`arcos`||Xe!==null||De.includes(e)||(W<1.35?Ze=e:rn(e))},on=()=>{H!==`salida`&&H!==`rema`&&H!==`cruce`&&H!==`pasa`&&H!==`vuelve`&&H!==`bahia`&&H!==`fin`&&(X||Je>0||(X=!0,Je=.25,Pe=J>5&&H!==`arcos`,Ne=Pe?It:Ft,Me=.04,Pe?(T.pirueta(),C.salpicar(J,0,1.35),A.salpicar(J,Y+.3,0,14,Vt),N.sonar(`silbido-1`,{volumen:.48})||R.sonarSaltoRampaRally(),N.sonar(`chapuzon-1`,{volumen:.42,tono:1.1})):(C.salpicar(J,0,.85),N.sonar(`chapuzon-1`,{volumen:.4,tono:1.2})||R.sonarSaltoRampaRally())))},sn=()=>{H!==`libre`&&H!==`anuncio`||Ue<100||We>.2||(Ue=0,We=At,C.salpicar(J,-.5,1.25),N.sonar(`ola`,{volumen:.55,tono:1.15}),R.sonarImpulsoNitro())},cn=(e,t)=>{He++,Ue=Math.min(100,Ue+10),Ge=Ke<1.4?Math.min(zt.length-1,Ge+1):0,Ke=0,N.sonar(zt[Ge],{volumen:.45,lado:d.clamp(e/8,-.6,.6)})||R.sonarColeccionableParamo(!0),Ge===zt.length-1&&(Ge=0),A.confeti(e,t+.55,.4,5,Bt)},ln=e=>{e===`delfines`?(N.sonar(`delfines`,{volumen:.58}),nt>=6&&D.saltoJuntos()):e===`ballena`?N.sonar(`ballena`,{volumen:.65}):e===`pelicanos`?N.sonar(`gaviotas`,{volumen:.48}):(e===`mantas`||e===`peces`)&&N.sonar(`chapuzon-1`,{volumen:.34,tono:1.18})},un=(e,t,n,r,i)=>{let a=at[e];a&&(a.style.display=r>=48&&!De.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)},dn=e=>{let n=$t(),r=H===`arcos`||H===`cruce`||H===`vuelve`;ct+=(+!!r-ct)*(1-Math.exp(-(r?3.2:2.2)*e));let i=ct*ct*(3-2*ct),a=Math.max(.35,m.aspect),o=(n?74:58)+(We>0&&!s?7:0)+(s?0:Q*5),c=n?d.clamp(d.radToDeg(2*Math.atan(.324/a)),52,74):d.clamp(d.radToDeg(2*Math.atan(.5/a)),24,46),l=d.lerp(o,c,i);ft+=(l-ft)*(1-Math.exp(-3.8*e)),Math.abs(m.fov-ft)>.03&&(m.fov=ft,m.updateProjectionMatrix());let u=d.lerp(.7,Xe===null?n?.16:.18:.48,i),p=J*u+(s?0:f.giroEn(18)*1.5*(1-i));lt+=(p-lt)*(1-Math.exp(-5.4*e));let h=Y+Me*.42;dt+=(h-dt)*(1-Math.exp(-(r?4.5:4.2)*e));let g=(n?8.2:7.6)-(s?0:Q*1.85),_=n?11.2:9.5,v=d.lerp(g,_,i),y=2.7-(s?0:Q*.55),b=n?2.5:1.95,x=Math.max(1.5,dt+d.lerp(y,b,i));if(f.aMundo(lt,x,-v,Gt),it=H===`fin`||H===`bahia`&&Ce<3.5?Math.min(1,it+e/(s?.01:1.7)):0,it>0){let e=B(0,1,it),t=d.lerp(Math.PI,-.64,e),r=d.lerp(v,n?8.2:6.1,e),i=d.lerp(x,Y+(n?2.15:1.85),e);f.aMundo(J+Math.sin(t)*r,i,Math.cos(t)*r,Gt)}if(m.position.copy(Gt),r){let r=t.clientHeight||700,i=Math.max(ot+(n?22:10),r*(n?.28:.2)),a=Math.atan((1-2*i/r)*Math.tan(d.degToRad(m.fov*.5))),o=Math.atan((k.tope()-x)/(v+tt));pt+=(d.clamp(Math.tan(o-a),-.22,.28)-pt)*(1-Math.exp(-5.5*e))}let S=d.lerp(12,tt,i),C=dt+1.35-(s?0:Q*.25),w=d.lerp(C,x+pt*(v+S),i),T=d.lerp(J*.55,lt*.35,i);f.aMundo(T,w,S,Kt),it>0&&(f.aMundo(J+.55,Y+1.15,-1.2,qt),Kt.lerp(qt,B(0,.35,it))),m.lookAt(Kt);let E=s||H===`salida`||H===`rema`||it>0?0:d.clamp(-je*.008,-.09,.09)*(1-i);if(mt+=(E-mt)*(1-Math.exp(-5.5*e)),m.rotateZ(mt),m.updateMatrixWorld(),it===0){f.aMundo(J,Y+Me+.9,0,qt).project(m);let e=n?.52:.72,t=Math.abs(qt.x)-e;if(t>0){Jt.setFromMatrixColumn(m.matrixWorld,0);let e=Math.tan(d.degToRad(m.fov*.5))*m.aspect*v;m.position.addScaledVector(Jt,Math.sign(qt.x)*t*e),m.updateMatrixWorld()}}},fn=e=>{U+=e,W+=e,Ke+=e,Fe+=e,yt-=e,Je=Math.max(0,Je-e),We=Math.max(0,We-e),Re+=((H===`bahia`||H===`fin`?.96:H===`arcos`||H===`cruce`||H===`pasa`||H===`vuelve`?.86:H===`anuncio`?.45:H===`salida`||H===`rema`?.35:0)-Re)*(1-Math.exp(-2.6*e)),C.calma(Re);let n=Dt;n=H===`salida`||H===`fin`?0:H===`rema`?4.5+B(0,jt,W)*8.5:H===`arcos`||H===`vuelve`?kt:H===`cruce`?11.5:H===`bahia`?Math.max(0,Dt*(1-B(.2,2.7,W))):We>0?Ot:Dt*(1+.3*Z);let r=H===`rema`?2.4:H===`bahia`?2.8:2.6;Ce+=(n-Ce)*(1-Math.exp(-r*e)),H===`salida`&&(Ce=0);let i=Ce*e;G+=i;let a=C.pendiente(J,G,U);if(H===`salida`||H===`rema`)q+=(0-q)*(1-Math.exp(-3*e));else if(H===`libre`||H===`anuncio`){if(q+=ke*13.5*e,!X&&Math.abs(ke)<.05&&Fe>.16&&q>.6&&a>.04){let t=B(.16,.52,Fe);q-=(1.6+a*5.4)*t*e}if(H===`anuncio`&&Math.abs(ke)<.05&&Fe>.4&&(q+=(0-q)*(1-Math.exp(-1.8*e))),Q>.25&&Math.abs(ke)<.05&&Fe>.35){let t=d.clamp(q,-1.8,3.8);q+=(t-q)*(1-Math.exp(-2.8*e))}if(X){let t=d.clamp(q,-5.5,6);q+=(t-q)*(1-Math.exp(-2.4*e))}q=d.clamp(q,wt,Tt)}else if(H===`arcos`)q+=ke*15*e,Fe>.45&&W<1.35&&(q+=(0-q)*(1-Math.exp(-2.4*e))),q=d.clamp(q,-8.2,Et);else if(H===`cruce`||H===`pasa`){let t=Xe??1;k.centro(t,Yt);let n=H===`pasa`?1:B(0,.85,W/Mt);q+=(Yt.x-q)*(1-Math.exp(-(4.5+6*n)*e))}else q+=H===`vuelve`?(J*.45-q)*(1-Math.exp(-2.2*e)):(0-q)*(1-Math.exp(-2.6*e));let c=J,u=H===`cruce`||H===`pasa`?7.2:X?3.5:5.6;J+=(q-J)*(1-Math.exp(-u*e)),e>1e-5&&(je+=((J-c)/e-je)*(1-Math.exp(-9*e))),J>4.2&&(H===`libre`||H===`anuncio`)&&(Ie=!0),(H===`libre`||H===`anuncio`)&&!X&&je<-1.4&&(Ie||J>2.6)?(Z=Math.min(1,Z+e*2.8),J<1.2&&(Ie=!1),yt<=0&&(yt=2.4,N.sonar(`ola`,{volumen:.32,tono:.96}))):(Z=Math.max(0,Z-e*.65),(H===`libre`||H===`anuncio`)&&!X&&je>2.4&&J>3.5&&yt<=0&&(yt=2.6,N.sonar(`ola`,{volumen:.26,tono:1.12}))),X&&(Ne-=Pt*e,Me+=Ne*e,Me<=0&&(Me=0,Ne=0,X=!1,C.salpicar(J,0,Pe?1.45:.85),A.salpicar(J,Y+.15,0,Pe?12:6,Vt),N.sonar(`chapuzon-2`,{volumen:Pe?.52:.36})||R.sonarAterrizajeRally(Pe?.75:.45),Pe&&(Z=Math.max(Z,.9),Ue=Math.min(100,Ue+6)),Pe=!1));let h=H===`vuelve`?Math.sin(B(0,1,W/.95)*Math.PI)*.42:0;f.mover(G,U),S.actualizar(e,G,U),Y=C.altura(J,G,U);let y=H===`salida`||H===`fin`?.08:X?0:H===`rema`?.42:We>0?1:.78+Z*.22;if(C.estela(J,y),C.actualizar(e,G,U),w.actualizar(e,G,U),A.actualizar(e,i),ze=Q,Q=s?0:C.tubo(G),Q>.35&&!Ve?(Ve=!0,N.sonar(`ola`,{volumen:.45,tono:.68})):ze>.35&&Q<=.35&&(Ve=!1,Be=.68,Z=Math.max(Z,1),A.salpicar(J,Y+1.1,1.4,16,Ht),N.sonar(`silbido-1`,{volumen:.35,tono:1.15})),p.sol.intensity=d.lerp(l.luz.sol,l.luz.sol*.56,Q),p.sol.color.copy(b).lerp(x,Q*.58),g.near=d.lerp(60,26,Q),g.far=d.lerp(240,118,Q),g.color.copy(_).lerp(v,Q*.65),Be>0){Be=Math.max(0,Be-e);let t=Be/.68;te.visible=!0,M.opacity=t*t*.2}else te.visible&&(te.visible=!1,M.opacity=0);let E=H===`salida`?1:H===`rema`?1-B(1.48,jt,W):0,O=H===`fin`?B(0,.9,rt):0;if(H===`rema`&&W<1.55&&(bt-=e,bt<=0&&(bt=.36,xt=-xt,C.salpicar(J+xt*.72,.1,.4))),T.grupo.position.set(J,Y+Me+h,0),V.vx=je,V.pendiente=X?.12:a,V.enAire=X,V.turbo=We>0,V.remando=E,V.deFrente=O,T.actualizar(e,V),H===`rema`&&W>=jt)C.salpicar(J,0,.95),N.sonar(`chapuzon-1`,{volumen:.42}),tn();else if(H===`libre`&&G-we>=K){let e=o.pedirPregunta();C.ponerTubos(ge),e?(H=`anuncio`,W=0,Te=e.segundos,Ee=e):(H=`bahia`,W=0,k.salir(),k.reunir(28),D.poner(ye),D.acompanar(Math.max(1,nt)),D.celebrarBahia(!0),N.sonar(`ballena`,{volumen:.58}))}else if(H===`anuncio`){if(W>=Te&&Ee&&(W>Te+6||!R.estaHablando())){let e=Ee;Ee=null,nn(e)}}else if(H===`arcos`){if(Ze!==null&&W>=1.35)rn(Ze);else{let e=null,t=$t()?3:4.2;for(let n=0;n<3;n++){if(De.includes(n))continue;k.centro(n,Yt);let r=Math.abs(J-Yt.x);r<t&&(t=r,e=n)}e!==Ye&&(Ye=e,k.marcar(e),o.alCarril(e))}}else if(H===`cruce`&&Xe!==null){let e=Math.min(1,W/Mt);$e=(tt-Lt)*B(.08,1,e),k.abrir(Xe,B(.2,.95,e)),k.acompanar(tt,Xe,$e),!Qe&&e>=1&&(Qe=!0,o.alCruzar(Xe))}else if(H===`pasa`&&Xe!==null)$e+=(14+W*14)*e,k.acompanar(tt,Xe,$e),$e>tt+10&&W>1.35&&!X&&(k.salir(),tn());else if(H===`vuelve`){let e=B(0,1,W/.95);$e=et*(1-e),k.acompanar(tt,Xe,$e),W>=.95&&(H=`arcos`,W=2,Xe=Ye=Ze=null,$e=0,k.acompanar(tt,null,0),o.alPuente())}else if(H===`bahia`){if(Ce<.75||W>=2.8){H=`fin`,W=0,rt=0,T.celebrar(),D.saltoJuntos();for(let e=0;e<5;e++)A.confeti((e-2)*2.4,Y+3.6,-2-e%2*2,12,Ut);N.sonar(`delfines`,{volumen:.6}),N.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.62}),N.sonar(`aplausos`,{volumen:.6})||R.sonarMisionCompleta(),o.alMeta()}}else H===`fin`&&(rt+=e,Math.random()<e*.55&&T.celebrar(),Math.random()<e*1.1&&A.confeti((Math.random()-.5)*10,Y+4.2,-2-Math.random()*6,10,Ut));if(H!==`salida`&&H!==`fin`&&ee.recoger(J,Y+Me*.35,G,X?3.4:2.6,cn),ee.actualizar(e,J,Y+Me,p.renderer.domElement.height),D.angosto($t()),D.actualizar(e,G,U,J,ln),(H===`libre`||H===`anuncio`)&&!X&&(We>0||Math.abs(je)>5.5)&&Math.random()<e*(We>0?18:10)&&A.salpicar(J-Math.sign(je||1)*.4,Y+.15,-.6,2,Vt),dn(e),k.actualizar(e,m,U),H===`arcos`&&Xe===null&&at.length>0)k.enPantalla(m,t.clientWidth,t.clientHeight,un);else for(let e=0;e<at.length;e++){let t=at[e];t&&(t.style.display=`none`)}if(P){let e=H===`fin`?.12:.15+Math.min(1,Ce/20)*.08+Q*.14,t=d.lerp(.95+Math.min(.2,Ce/80),.62,Q);P.volumen(e),P.tono(t)}if(N.actualizar(),R.actualizarMusicaAmbiente(R.estaHablando(),+(H===`bahia`),We>0),ht+=e,ht>.12){ht=0,(H===`anuncio`||H===`arcos`||H===`cruce`||H===`vuelve`)&&(ot=o.tapado());let e=Math.round(Ue),t=We>0,n=H===`libre`?Math.min(1,(G-we)/Math.max(1,K))*.5:H===`anuncio`?.5+Math.min(.4,W/Math.max(1,Te)*.4):H===`salida`||H===`rema`?0:.95,r=Math.round(n*100);(e!==$||t!==gt||He!==_t||r!==vt)&&($=e,gt=t,_t=He,vt=r,o.alMarcador({turbo:e,enTurbo:t,gotas:He,tramo:n,iman:!1,burbuja:!1}))}};fn(1/60),p.iniciar(fn);let pn=e=>{F(e),e?R.iniciarMusicaAmbiente(`alegre`):R.detenerMusicaAmbiente()},mn=()=>{document.hidden?pn(!1):re&&H!==`fin`&&!St&&pn(!0)};return document.addEventListener(`visibilitychange`,mn),{lista:I,escena:h,correr:()=>{H===`salida`&&(H=`rema`,W=0,bt=0,R.sonarSalidaRally(!0),N.sonar(`ola`,{volumen:.32}))},arrastrar:e=>{if(H!==`libre`&&H!==`anuncio`&&H!==`arcos`)return;Fe=0;let n=H===`arcos`?-8.2:wt,r=H===`arcos`?Et:Tt,i=r-n;q=d.clamp(q+e*i/(.58*Math.min(t.clientWidth||390,560)),n,r)},girar:e=>{ke=d.clamp(e,-1,1),Math.abs(ke)>.05&&(Fe=0)},saltar:on,turbo:sn,elegir:an,ponerBotones:e=>{at=e},confirmar:()=>H!==`arcos`||Xe!==null||Ye===null?!1:(an(Ye),!0),acierto:()=>{let e=Xe??1;nt++,D.acompanar(nt),D.saltoJuntos(),Ue=Math.min(100,Ue+20),H=`pasa`,W=0,X=!0,Pe=!0,Me=.05,Ne=9.4,T.pirueta(),T.celebrar(),k.acierto(e),C.salpicar(J,0,1.45),A.salpicar(J,Y+.5,.4,18,Vt),A.confeti(J,Y+1.8,1,22,Wt[e]??Ut),N.sonar(`arpa`,{volumen:.62})||R.sonarAciertoGota(),N.sonar(`delfines`,{volumen:.52}),N.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.42}),o.alCarril(null)},error:e=>{let t=Xe??0;De=e.probadas,H=`vuelve`,W=0,et=$e,k.error(t),k.poner(e.opciones,e.probadas,en()),T.animar(),C.salpicar(J,.8,.75),o.alCarril(null),N.sonar(`chapuzon-1`,{volumen:.36,tono:.84})||R.sonarReboteSuaveRally()},pausar:e=>{St=e,p.pausar(e),F(!e)},sonar:pn,gotas:()=>He,fotos:()=>{T.celebrar();for(let e=0;e<20;e++)fn(1/60);let e=t.clientWidth||390,n=t.clientHeight||700;Qt.aspect=m.aspect,Qt.updateProjectionMatrix();let r=m.aspect<1?1.42/Math.max(.42,m.aspect):1;return f.aMundo(J-3.6*r,Y+1.85+.35*r,4.9*r,Xt),f.aMundo(J+.7,Y+1.15,-1.5,Zt),Qt.position.copy(Xt),Qt.lookAt(Zt),{carroYAmigo:p.copiar(560,270,Qt),vidrio:p.copiar(48,Math.max(24,Math.round(48*n/e)))}},adelantar:e=>{let t=Math.max(1,Math.round(e*60));for(let e=0;e<t;e++)fn(1/60)},estado:()=>({fase:H,x:J,y:Y+Me,ySalto:Me,enAire:X,distancia:G,vel:Ce,tubo:Q,bajada:Z,carga:Ue,turbo:We>0,conchas:He,delfines:nt,marcada:Ye,tramos:Oe,calidad:p.calidad(),dibujos:p.renderer.info.render.calls,triangulos:p.renderer.info.render.triangles}),disponer:()=>{re=!1,document.removeEventListener(`visibilitychange`,mn),ne(),pn(!1),N.disponer(),S.disponer(),C.disponer(),w.disponer(),T.disponer(),D.disponer(),k.disponer(),ee.disponer(),A.disponer(),j.dispose(),M.dispose(),f.sombra.dispose(),p.disponer()}}}var Kt=T(),qt=ie({motor:`surf_cuaderno`,marca:`surf`,llave:`cuaderno_goma_surf_v1`,paisajes:lt,paisajeInicial:e=>e===`atardecer_dorado`?`atardecer`:e===`bahia_coral`?`arrecife`:`playa`,crear:Gt,preguntas:e=>e,acciones:{confirmar:{texto:`Cruzar`,Icono:re,color:`#0284c7`},saltar:{texto:`Pirueta`,Icono:n,color:`#8a4fd3`},turbo:{texto:`Turbo`,Icono:L,color:`#c74a06`}},Icono:({className:e=`h-6 w-6`})=>(0,Kt.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,Kt.jsx)(`path`,{d:`M14 23 C10.5 23 8.5 20.6 7.5 18.2 L3.4 12.6 C2.8 9.2 6.8 5.2 14 5.2 C21.2 5.2 25.2 9.2 24.6 12.6 L20.5 18.2 C19.5 20.6 17.5 23 14 23 Z`,fill:`#ffd59e`,stroke:`#b4632a`,strokeWidth:`1.7`,strokeLinejoin:`round`}),(0,Kt.jsxs)(`g`,{stroke:`#b4632a`,strokeWidth:`1.35`,strokeLinecap:`round`,children:[(0,Kt.jsx)(`path`,{d:`M14 22.2 V6.2`}),(0,Kt.jsx)(`path`,{d:`M14 22.2 L9.4 7.2`}),(0,Kt.jsx)(`path`,{d:`M14 22.2 L18.6 7.2`}),(0,Kt.jsx)(`path`,{d:`M14 22.2 L5.8 10.6`}),(0,Kt.jsx)(`path`,{d:`M14 22.2 L22.2 10.6`})]}),(0,Kt.jsx)(`path`,{d:`M11 22.6 C12 24.4 16 24.4 17 22.6`,fill:`#f4b678`,stroke:`#b4632a`,strokeWidth:`1.5`,strokeLinecap:`round`})]}),textos:{titulo:`El surf`,lugar:`Escoge la playa`,empezar:`¡A surfear!`,preparando:`Preparando la ola…`,dedo:`Desliza el dedo para subir la ola y toca Pirueta`,teclado:`Muévete con las flechas y haz piruetas con Espacio`,toca:`Toca el arco con tu respuesta.`,otroPaisaje:`Otra playa`,llegada:`¡Llegaste a la bahía!`,foto:`Tu amigo celebra con los delfines`,premio:[`delfín`,`delfines`],recurso:[`concha`,`conchas`],reunio:e=>e===1?`1 delfín nadó contigo`:`${e} delfines nadaron contigo`}});export{qt as MotorSurf};