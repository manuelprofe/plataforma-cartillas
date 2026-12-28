import{Ft as e,It as t,Jt as n,K as r,L as i,Lt as a,Mn as o,R as s,an as c,ct as l,en as u,hn as d,ht as ee,nn as te,ot as f,pt as ne,zt as re}from"./index-DbyjQJwZ.js";import{r as p}from"./decoradoRally-C-AgmbLE.js";import{t as ie}from"./paisajePintado-DrOLQ0H_.js";import{i as ae,n as oe}from"./particulas-D1-rojhW.js";var m={alta:60,media:25,baja:0};function se(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function ce(e){let t=[],n=[],r=[],i=[];for(let a=0;a<e.length;a++){let{geo:o,ala:s}=e[a];o.attributes.normal||o.computeVertexNormals();let c=o.attributes.position,l=o.attributes.normal,u=t.length/3;for(let e=0;e<c.count;e++)t.push(c.getX(e),c.getY(e),c.getZ(e)),n.push(l.getX(e),l.getY(e),l.getZ(e)),r.push(s);let d=o.index;if(d)for(let e=0;e<d.count;e++)i.push(u+d.getX(e));else for(let e=0;e<c.count;e++)i.push(u+e);o.dispose()}let a=new s;return a.setAttribute(`position`,new f(t,3)),a.setAttribute(`normal`,new f(n,3)),a.setAttribute(`aAla`,new f(r,1)),a.setIndex(i),a}function h(h,g,_){let v=new l,le=[],y=e=>(le.push(e),e),b=p.find(e=>e.id===g.fondo)??p[0],ue={...b,colores:{...b.colores,niebla:g.colores.niebla,cielo:g.colores.cielo}},x=ie(ue,230,4,g.tinte),de=x.malla.rotation.y;v.add(x.malla);let S=!0,fe=new Promise(e=>{let t=x.malla.material,n=performance.now(),r=()=>{!S||Number(t.uniforms.listo?.value??0)>=1||performance.now()-n>3e3?e():requestAnimationFrame(r)};r()}),C=new l;C.position.copy(oe).multiplyScalar(205),C.lookAt(0,0,0),v.add(C);let w={value:0},pe=new r(g.colores.sol),me=y(new d({uniforms:{uColor:{value:pe},uTiempo:w},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:2,fog:!1})),he=new t(y(new u(86,86)),me);he.renderOrder=-6,C.add(he);let ge=[-.62,-.34,-.06,.24],T=[],_e=[],ve=[],E=[],D=[[-.5,-1,0,0],[.5,-1,1,0],[.5,0,1,1],[-.5,0,0,1]];for(let e=0;e<ge.length;e++){let t=22+e*5,n=130+e%2*35,r=ge[e],i=Math.cos(r),a=Math.sin(r),o=e*1.45,s=T.length/3;for(let e=0;e<4;e++){let r=D[e][0]*t,s=D[e][1]*n;T.push(r*i-s*a,r*a+s*i,-1),_e.push(D[e][2],D[e][3]),ve.push(o)}E.push(s,s+1,s+2,s,s+2,s+3)}let O=y(new s);O.setAttribute(`position`,new f(T,3)),O.setAttribute(`uv`,new f(_e,2)),O.setAttribute(`aFase`,new f(ve,1)),O.setIndex(E);let ye=y(new d({uniforms:{uColor:{value:pe},uTiempo:w},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:2,fog:!1})),k=new t(O,ye);k.renderOrder=-7,C.add(k);let A=new s;A.setAttribute(`position`,new f([0,0,-.75,-.12,.04,.05,.12,.04,.05,0,-.05,.55],3)),A.setIndex([0,1,2,1,3,2]),A.computeVertexNormals();let j=new s;j.setAttribute(`position`,new f([0,0,-.22,-1.15,.06,-.05,-.58,.02,.28,0,0,.24],3)),j.setIndex([0,1,2,0,2,3]),j.computeVertexNormals();let M=new s;M.setAttribute(`position`,new f([0,0,-.22,1.15,.06,-.05,.58,.02,.28,0,0,.24],3)),M.setIndex([0,2,1,0,3,2]),M.computeVertexNormals();let N=y(ce([{geo:A,ala:0},{geo:j,ala:-1},{geo:M,ala:1}])),P=se(5519),F=[],I=new Float32Array(7);for(let e=0;e<7;e++){let t=Math.ceil(e/2),n=e%2==0?1:-1,r=e===0?0:n*t*2.4+(P()-.5)*.8,i=(P()-.5)*1.4,a=t*2.2+(P()-.5)*.8,o=P()*Math.PI*2;I[e]=o,F.push({dx:r,dy:i,dz:a,fase:o,escala:.95+P()*.22})}N.setAttribute(`aFase`,new ne(I,1));let L=y(new re({color:`#fbf8f0`,side:2}));L.customProgramCacheKey=()=>`aventura-cielo-garza-v1`,L.onBeforeCompile=e=>{e.uniforms.uTiempoGarza=w,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
);`)};let R=new ee(N,L,F.length);R.frustumCulled=!1,v.add(R);let be=new u(.18,.22).translate(-.09,0,0),xe=new u(.18,.22).translate(.09,0,0),z=y(ce([{geo:be,ala:-1},{geo:xe,ala:1}])),B=[`#ffd84d`,`#ff9b42`,`#9be2ff`,`#fff3c4`,`#ff9ec4`,`#ffe56b`],V=[],Se=new Float32Array(B.length);for(let e=0;e<B.length;e++){let t=P()*Math.PI*2;Se[e]=t,V.push({lado:e%2==0?1:-1,xBase:g.calzada+.5+P()*2.4,yBase:1+P()*1.2,sBase:e*5.2+P()*3,fase:t,vel:.7+P()*.5})}z.setAttribute(`aFase`,new ne(Se,1));let H=y(new a({color:`#ffffff`,side:2}));H.customProgramCacheKey=()=>`aventura-cielo-mariposa-v1`,H.onBeforeCompile=e=>{e.uniforms.uTiempoMar=w,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
transformed = vec3(pM.x, pM.y * cXM - pM.z * sXM, pM.y * sXM + pM.z * cXM);`)};let U=new ee(z,H,V.length);U.frustumCulled=!1;let Ce=new r;for(let e=0;e<B.length;e++)U.setColorAt(e,Ce.set(B[e]));U.instanceColor&&(U.instanceColor.needsUpdate=!0),v.add(U);let W=m.alta,G=new Float32Array(W*3),K=new Float32Array(W*3);for(let e=0;e<W;e++)G[e*3]=(P()-.5)*44,G[e*3+1]=.8+P()*10.5,G[e*3+2]=P()*52,K[e*3]=P()*Math.PI*2,K[e*3+1]=.6+P()*.9,K[e*3+2]=.14+P()*.16;let q=y(new s);q.setAttribute(`position`,new i(G,3)),q.setAttribute(`aFase`,new i(K,3));let we=y(new d({uniforms:{...h.uniforms,uColor:{value:new r(g.colores.sol).lerp(new r(`#ffffff`),.45)}},vertexShader:`
        ${ae}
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
      `,transparent:!0,depthWrite:!1,blending:2})),J=new te(q,we);J.frustumCulled=!1,v.add(J);let Y=_!==`baja`,Te=e=>{Y=e!==`baja`,k.visible=Y,R.visible=Y,U.visible=Y;let t=m[e];q.setDrawRange(0,t),J.visible=t>0};Te(_);let X=new o,Ee=new c,Z=new o,Q=new e,De=new c().setFromAxisAngle(n.DEFAULT_UP,-Math.PI*.44),$=6;return{grupo:v,listo:fe,actualizar:(e,t,r)=>{if(x.malla.rotation.y=de+h.perfil.rumbo(t),w.value=r,Y){$=($+e)%30;let i=$<18;if(R.visible=i,i){let e=$/18,t=-88+e*176,n=-68-Math.sin(e*Math.PI)*14;for(let e=0;e<F.length;e++){let i=F[e];X.set(t+i.dx,22+Math.sin(r*.45+i.fase)*1.4+i.dy,n+i.dz),Z.setScalar(i.escala),Q.compose(X,De,Z),R.setMatrixAt(e,Q)}R.instanceMatrix.needsUpdate=!0}U.visible=!0,Z.setScalar(1);for(let e=0;e<V.length;e++){let i=V[e],a=((i.sBase-t)%28+28)%28+3,o=r*i.vel+i.fase,s=i.lado*(i.xBase+Math.sin(o*1.7)*.75),c=i.yBase+Math.sin(o*2.9)*.32;h.aMundo(s,c,a,X),Ee.setFromAxisAngle(n.DEFAULT_UP,-h.giroEn(a)+Math.cos(o*1.7)*.6),Q.compose(X,Ee,Z),U.setMatrixAt(e,Q)}U.instanceMatrix.needsUpdate=!0}},cambiarCalidad:Te,disponer:()=>{S=!1,x.disponer();for(let e of le)e.dispose()}}}export{h as t};