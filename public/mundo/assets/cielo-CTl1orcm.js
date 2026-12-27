import{$t as e,F as t,Gt as n,I as r,It as i,Mt as a,Nt as o,Pt as s,U as c,Zt as l,at as u,fn as d,ft as ee,kn as f,nn as p,rt as m,ut as h}from"./index-BunAl7Y5.js";import{r as te}from"./decoradoRally-PD3HnaWk.js";import{t as ne}from"./paisajePintado-BstOgVGp.js";import{i as re,n as ie}from"./particulas-DXGcPb0f.js";var g={alta:60,media:25,baja:0};function ae(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function oe(e){let t=[],n=[],i=[],a=[];for(let r=0;r<e.length;r++){let{geo:o,ala:s}=e[r];o.attributes.normal||o.computeVertexNormals();let c=o.attributes.position,l=o.attributes.normal,u=t.length/3;for(let e=0;e<c.count;e++)t.push(c.getX(e),c.getY(e),c.getZ(e)),n.push(l.getX(e),l.getY(e),l.getZ(e)),i.push(s);let d=o.index;if(d)for(let e=0;e<d.count;e++)a.push(u+d.getX(e));else for(let e=0;e<c.count;e++)a.push(u+e);o.dispose()}let o=new r;return o.setAttribute(`position`,new m(t,3)),o.setAttribute(`normal`,new m(n,3)),o.setAttribute(`aAla`,new m(i,1)),o.setIndex(a),o}function _(_,v,se){let y=new u,ce=[],b=e=>(ce.push(e),e),x=te.find(e=>e.id===v.fondo)??te[0],le={...x,colores:{...x.colores,niebla:v.colores.niebla,cielo:v.colores.cielo}},S=ne(le,230,4,v.tinte),ue=S.malla.rotation.y;y.add(S.malla);let C=!0,de=new Promise(e=>{let t=S.malla.material,n=performance.now(),r=()=>{!C||Number(t.uniforms.listo?.value??0)>=1||performance.now()-n>3e3?e():requestAnimationFrame(r)};r()}),w=new u;w.position.copy(ie).multiplyScalar(205),w.lookAt(0,0,0),y.add(w);let T={value:0},fe=new c(v.colores.sol),pe=b(new d({uniforms:{uColor:{value:fe},uTiempo:T},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uTiempo;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float pulso = 0.94 + 0.06 * sin(uTiempo * 0.8);
          float nucleo = exp(-d * d * 18.0) * 0.82;
          float halo = exp(-d * d * 3.2) * 0.34 * pulso;
          float borde = 1.0 - smoothstep(0.65, 1.0, d);
          float a = (nucleo + halo) * borde;
          vec3 col = mix(uColor, vec3(1.0, 0.99, 0.94), smoothstep(0.35, 0.0, d));
          gl_FragColor = vec4(col * a, a);
        }
      `,transparent:!0,depthWrite:!1,blending:2,fog:!1})),me=new o(b(new l(86,86)),pe);me.renderOrder=-6,w.add(me);let he=[-.62,-.34,-.06,.24],E=[],ge=[],_e=[],ve=[],D=[[-.5,-1,0,0],[.5,-1,1,0],[.5,0,1,1],[-.5,0,0,1]];for(let e=0;e<he.length;e++){let t=22+e*5,n=130+e%2*35,r=he[e],i=Math.cos(r),a=Math.sin(r),o=e*1.45,s=E.length/3;for(let e=0;e<4;e++){let r=D[e][0]*t,s=D[e][1]*n;E.push(r*i-s*a,r*a+s*i,-1),ge.push(D[e][2],D[e][3]),_e.push(o)}ve.push(s,s+1,s+2,s,s+2,s+3)}let O=b(new r);O.setAttribute(`position`,new m(E,3)),O.setAttribute(`uv`,new m(ge,2)),O.setAttribute(`aFase`,new m(_e,1)),O.setIndex(ve);let ye=b(new d({uniforms:{uColor:{value:fe},uTiempo:T},vertexShader:`
        attribute float aFase;
        varying vec2 vUv;
        varying float vFase;
        void main() {
          vUv = uv;
          vFase = aFase;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uTiempo;
        varying vec2 vUv;
        varying float vFase;
        void main() {
          float lado = 1.0 - abs(vUv.x - 0.5) * 2.0;
          float suaveLado = lado * lado;
          // Nace suave cerca del sol (vUv.y = 1) y se disuelve hacia abajo (vUv.y = 0).
          float largo = smoothstep(0.0, 0.78, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
          float respira = 0.65 + 0.35 * sin(uTiempo * 0.55 + vFase);
          float a = suaveLado * largo * respira * 0.065;
          gl_FragColor = vec4(uColor * a, a);
        }
      `,transparent:!0,depthWrite:!1,blending:2,fog:!1})),k=new o(O,ye);k.renderOrder=-7,w.add(k);let A=new r;A.setAttribute(`position`,new m([0,0,-.75,-.12,.04,.05,.12,.04,.05,0,-.05,.55],3)),A.setIndex([0,1,2,1,3,2]),A.computeVertexNormals();let j=new r;j.setAttribute(`position`,new m([0,0,-.22,-1.15,.06,-.05,-.58,.02,.28,0,0,.24],3)),j.setIndex([0,1,2,0,2,3]),j.computeVertexNormals();let M=new r;M.setAttribute(`position`,new m([0,0,-.22,1.15,.06,-.05,.58,.02,.28,0,0,.24],3)),M.setIndex([0,2,1,0,3,2]),M.computeVertexNormals();let N=b(oe([{geo:A,ala:0},{geo:j,ala:-1},{geo:M,ala:1}])),P=ae(5519),F=[],I=new Float32Array(7);for(let e=0;e<7;e++){let t=Math.ceil(e/2),n=e%2==0?1:-1,r=e===0?0:n*t*2.4+(P()-.5)*.8,i=(P()-.5)*1.4,a=t*2.2+(P()-.5)*.8,o=P()*Math.PI*2;I[e]=o,F.push({dx:r,dy:i,dz:a,fase:o,escala:.95+P()*.22})}N.setAttribute(`aFase`,new h(I,1));let L=b(new i({color:`#fbf8f0`,side:2}));L.customProgramCacheKey=()=>`aventura-cielo-garza-v1`,L.onBeforeCompile=e=>{e.uniforms.uTiempoGarza=T,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aAla;
attribute float aFase;
uniform float uTiempoGarza;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
float angAlaG = -aAla * sin(uTiempoGarza * 5.2 + aFase) * 0.56;
float cAG = cos(angAlaG);
float sAG = sin(angAlaG);
objectNormal = vec3(
  objectNormal.x * cAG - objectNormal.y * sAG,
  objectNormal.x * sAG + objectNormal.y * cAG,
  objectNormal.z
);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = vec3(
  transformed.x * cAG - transformed.y * sAG,
  transformed.x * sAG + transformed.y * cAG,
  transformed.z
);`)};let R=new ee(N,L,F.length);R.frustumCulled=!1,y.add(R);let be=new l(.18,.22).translate(-.09,0,0),xe=new l(.18,.22).translate(.09,0,0),z=b(oe([{geo:be,ala:-1},{geo:xe,ala:1}])),B=[`#ffd84d`,`#ff9b42`,`#9be2ff`,`#fff3c4`,`#ff9ec4`,`#ffe56b`],V=[],Se=new Float32Array(B.length);for(let e=0;e<B.length;e++){let t=P()*Math.PI*2;Se[e]=t,V.push({lado:e%2==0?1:-1,xBase:v.calzada+.5+P()*2.4,yBase:1+P()*1.2,sBase:e*5.2+P()*3,fase:t,vel:.7+P()*.5})}z.setAttribute(`aFase`,new h(Se,1));let H=b(new s({color:`#ffffff`,side:2}));H.customProgramCacheKey=()=>`aventura-cielo-mariposa-v1`,H.onBeforeCompile=e=>{e.uniforms.uTiempoMar=T,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aAla;
attribute float aFase;
uniform float uTiempoMar;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
float angAlaM = -aAla * sin(uTiempoMar * 15.5 + aFase) * 0.95;
float cAM = cos(angAlaM);
float sAM = sin(angAlaM);
vec3 pM = vec3(
  transformed.x * cAM + transformed.z * sAM,
  transformed.y,
  -transformed.x * sAM + transformed.z * cAM
);
// Inclinación fija de 0,35*PI en X igual a la orientación original de las alas.
float cXM = 0.4539905;
float sXM = 0.8910065;
transformed = vec3(pM.x, pM.y * cXM - pM.z * sXM, pM.y * sXM + pM.z * cXM);`)};let U=new ee(z,H,V.length);U.frustumCulled=!1;let Ce=new c;for(let e=0;e<B.length;e++)U.setColorAt(e,Ce.set(B[e]));U.instanceColor&&(U.instanceColor.needsUpdate=!0),y.add(U);let W=g.alta,G=new Float32Array(W*3),K=new Float32Array(W*3);for(let e=0;e<W;e++)G[e*3]=(P()-.5)*44,G[e*3+1]=.8+P()*10.5,G[e*3+2]=P()*52,K[e*3]=P()*Math.PI*2,K[e*3+1]=.6+P()*.9,K[e*3+2]=.14+P()*.16;let q=b(new r);q.setAttribute(`position`,new t(G,3)),q.setAttribute(`aFase`,new t(K,3));let we=b(new d({uniforms:{..._.uniforms,uColor:{value:new c(v.colores.sol).lerp(new c(`#ffffff`),.45)}},vertexShader:`
        ${re}
        attribute vec3 aFase;
        varying float vAlfa;
        void main() {
          float adelante = mod(position.z - uS + 4.0, 52.0) - 4.0;
          float t = uTiempo * aFase.y + aFase.x;
          float x = position.x + sin(t * 0.75) * 1.6 + uTiempo * 0.35;
          x = mod(x + 22.0, 44.0) - 22.0;
          float y = position.y + sin(t * 1.15) * 0.7;
          vec3 p = doblar(vec3(x, y, -adelante));
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float dist = max(1.0, -mv.z);
          gl_PointSize = clamp(aFase.z * 260.0 / dist, 2.0, 14.0);
          float cerca = smoothstep(0.0, 6.0, adelante);
          float lejos = 1.0 - smoothstep(34.0, 48.0, adelante);
          float destello = 0.55 + 0.45 * sin(t * 2.4);
          vAlfa = cerca * lejos * destello * 0.72;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        varying float vAlfa;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float d = length(vec2(p.x * 1.35, p.y));
          float a = smoothstep(0.5, 0.08, d) * vAlfa;
          if (a < 0.01) discard;
          gl_FragColor = vec4(uColor, a);
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,blending:2})),J=new e(q,we);J.frustumCulled=!1,y.add(J);let Y=se!==`baja`,Te=e=>{Y=e!==`baja`,k.visible=Y,R.visible=Y,U.visible=Y;let t=g[e];q.setDrawRange(0,t),J.visible=t>0};Te(se);let X=new f,Ee=new p,Z=new f,Q=new a,De=new p().setFromAxisAngle(n.DEFAULT_UP,-Math.PI*.44),$=6;return{grupo:y,listo:de,actualizar:(e,t,r)=>{if(S.malla.rotation.y=ue+_.perfil.rumbo(t),T.value=r,Y){$=($+e)%30;let i=$<18;if(R.visible=i,i){let e=$/18,t=-88+e*176,n=-68-Math.sin(e*Math.PI)*14;for(let e=0;e<F.length;e++){let i=F[e];X.set(t+i.dx,22+Math.sin(r*.45+i.fase)*1.4+i.dy,n+i.dz),Z.setScalar(i.escala),Q.compose(X,De,Z),R.setMatrixAt(e,Q)}R.instanceMatrix.needsUpdate=!0}U.visible=!0,Z.setScalar(1);for(let e=0;e<V.length;e++){let i=V[e],a=((i.sBase-t)%28+28)%28+3,o=r*i.vel+i.fase,s=i.lado*(i.xBase+Math.sin(o*1.7)*.75),c=i.yBase+Math.sin(o*2.9)*.32;_.aMundo(s,c,a,X),Ee.setFromAxisAngle(n.DEFAULT_UP,-_.giroEn(a)+Math.cos(o*1.7)*.6),Q.compose(X,Ee,Z),U.setMatrixAt(e,Q)}U.instanceMatrix.needsUpdate=!0}},cambiarCalidad:Te,disponer:()=>{C=!1,S.disponer();for(let e of ce)e.dispose()}}}export{_ as t};