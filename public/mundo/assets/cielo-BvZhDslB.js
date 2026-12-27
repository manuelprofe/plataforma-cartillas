import{An as e,Ft as t,I as n,Kt as r,L as i,Lt as a,Nt as o,Pt as s,Qt as c,W as l,dt as u,en as d,it as f,ot as p,pn as m,pt as ee,rn as te}from"./index-BFOdeyyd.js";import{r as ne}from"./decoradoRally-Blvv9bPk.js";import{t as re}from"./paisajePintado-BwI8ieUF.js";import{i as ie,n as ae}from"./particulas-DrUTEXWp.js";var oe={alta:60,media:25,baja:0};function se(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function ce(e){let t=[],n=[],r=[],a=[];for(let i=0;i<e.length;i++){let{geo:o,ala:s}=e[i];o.attributes.normal||o.computeVertexNormals();let c=o.attributes.position,l=o.attributes.normal,u=t.length/3;for(let e=0;e<c.count;e++)t.push(c.getX(e),c.getY(e),c.getZ(e)),n.push(l.getX(e),l.getY(e),l.getZ(e)),r.push(s);let d=o.index;if(d)for(let e=0;e<d.count;e++)a.push(u+d.getX(e));else for(let e=0;e<c.count;e++)a.push(u+e);o.dispose()}let o=new i;return o.setAttribute(`position`,new f(t,3)),o.setAttribute(`normal`,new f(n,3)),o.setAttribute(`aAla`,new f(r,1)),o.setIndex(a),o}function h(h,g,_){let v=new p,y=[],b=e=>(y.push(e),e),le=ne.find(e=>e.id===g.fondo)??ne[0],ue={...le,colores:{...le.colores,niebla:g.colores.niebla,cielo:g.colores.cielo}},x=re(ue,230,4,g.tinte),de=x.malla.rotation.y;v.add(x.malla);let fe=!0,pe=new Promise(e=>{let t=x.malla.material,n=performance.now(),r=()=>{!fe||Number(t.uniforms.listo?.value??0)>=1||performance.now()-n>3e3?e():requestAnimationFrame(r)};r()}),S=new p;S.position.copy(ae).multiplyScalar(205),S.lookAt(0,0,0),v.add(S);let C={value:0},me=new l(g.colores.sol),he=b(new m({uniforms:{uColor:{value:me},uTiempo:C},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:2,fog:!1})),w=new s(b(new c(86,86)),he);w.renderOrder=-6,S.add(w);let T=[-.62,-.34,-.06,.24],E=[],D=[],O=[],k=[],A=[[-.5,-1,0,0],[.5,-1,1,0],[.5,0,1,1],[-.5,0,0,1]];for(let e=0;e<T.length;e++){let t=22+e*5,n=130+e%2*35,r=T[e],i=Math.cos(r),a=Math.sin(r),o=e*1.45,s=E.length/3;for(let e=0;e<4;e++){let r=A[e][0]*t,s=A[e][1]*n;E.push(r*i-s*a,r*a+s*i,-1),D.push(A[e][2],A[e][3]),O.push(o)}k.push(s,s+1,s+2,s,s+2,s+3)}let j=b(new i);j.setAttribute(`position`,new f(E,3)),j.setAttribute(`uv`,new f(D,2)),j.setAttribute(`aFase`,new f(O,1)),j.setIndex(k);let ge=b(new m({uniforms:{uColor:{value:me},uTiempo:C},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:2,fog:!1})),M=new s(j,ge);M.renderOrder=-7,S.add(M);let N=new i;N.setAttribute(`position`,new f([0,0,-.75,-.12,.04,.05,.12,.04,.05,0,-.05,.55],3)),N.setIndex([0,1,2,1,3,2]),N.computeVertexNormals();let P=new i;P.setAttribute(`position`,new f([0,0,-.22,-1.15,.06,-.05,-.58,.02,.28,0,0,.24],3)),P.setIndex([0,1,2,0,2,3]),P.computeVertexNormals();let F=new i;F.setAttribute(`position`,new f([0,0,-.22,1.15,.06,-.05,.58,.02,.28,0,0,.24],3)),F.setIndex([0,2,1,0,3,2]),F.computeVertexNormals();let _e=b(ce([{geo:N,ala:0},{geo:P,ala:-1},{geo:F,ala:1}])),I=se(5519),L=[],ve=new Float32Array(7);for(let e=0;e<7;e++){let t=Math.ceil(e/2),n=e%2==0?1:-1,r=e===0?0:n*t*2.4+(I()-.5)*.8,i=(I()-.5)*1.4,a=t*2.2+(I()-.5)*.8,o=I()*Math.PI*2;ve[e]=o,L.push({dx:r,dy:i,dz:a,fase:o,escala:.95+I()*.22})}_e.setAttribute(`aFase`,new u(ve,1));let R=b(new a({color:`#fbf8f0`,side:2}));R.customProgramCacheKey=()=>`aventura-cielo-garza-v1`,R.onBeforeCompile=e=>{e.uniforms.uTiempoGarza=C,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
);`)};let z=new ee(_e,R,L.length);z.frustumCulled=!1,v.add(z);let ye=new c(.18,.22).translate(-.09,0,0),be=new c(.18,.22).translate(.09,0,0),xe=b(ce([{geo:ye,ala:-1},{geo:be,ala:1}])),B=[`#ffd84d`,`#ff9b42`,`#9be2ff`,`#fff3c4`,`#ff9ec4`,`#ffe56b`],V=[],Se=new Float32Array(B.length);for(let e=0;e<B.length;e++){let t=I()*Math.PI*2;Se[e]=t,V.push({lado:e%2==0?1:-1,xBase:g.calzada+.5+I()*2.4,yBase:1+I()*1.2,sBase:e*5.2+I()*3,fase:t,vel:.7+I()*.5})}xe.setAttribute(`aFase`,new u(Se,1));let H=b(new t({color:`#ffffff`,side:2}));H.customProgramCacheKey=()=>`aventura-cielo-mariposa-v1`,H.onBeforeCompile=e=>{e.uniforms.uTiempoMar=C,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
transformed = vec3(pM.x, pM.y * cXM - pM.z * sXM, pM.y * sXM + pM.z * cXM);`)};let U=new ee(xe,H,V.length);U.frustumCulled=!1;let Ce=new l;for(let e=0;e<B.length;e++)U.setColorAt(e,Ce.set(B[e]));U.instanceColor&&(U.instanceColor.needsUpdate=!0),v.add(U);let W=oe.alta,G=new Float32Array(W*3),K=new Float32Array(W*3);for(let e=0;e<W;e++)G[e*3]=(I()-.5)*44,G[e*3+1]=.8+I()*10.5,G[e*3+2]=I()*52,K[e*3]=I()*Math.PI*2,K[e*3+1]=.6+I()*.9,K[e*3+2]=.14+I()*.16;let q=b(new i);q.setAttribute(`position`,new n(G,3)),q.setAttribute(`aFase`,new n(K,3));let we=b(new m({uniforms:{...h.uniforms,uColor:{value:new l(g.colores.sol).lerp(new l(`#ffffff`),.45)}},vertexShader:`
        ${ie}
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
      `,transparent:!0,depthWrite:!1,blending:2})),J=new d(q,we);J.frustumCulled=!1,v.add(J);let Y=_!==`baja`,Te=e=>{Y=e!==`baja`,M.visible=Y,z.visible=Y,U.visible=Y;let t=oe[e];q.setDrawRange(0,t),J.visible=t>0};Te(_);let X=new e,Ee=new te,Z=new e,Q=new o,De=new te().setFromAxisAngle(r.DEFAULT_UP,-Math.PI*.44),$=6;return{grupo:v,listo:pe,actualizar:(e,t,n)=>{if(x.malla.rotation.y=de+h.perfil.rumbo(t),C.value=n,Y){$=($+e)%30;let i=$<18;if(z.visible=i,i){let e=$/18,t=-88+e*176,r=-68-Math.sin(e*Math.PI)*14;for(let e=0;e<L.length;e++){let i=L[e];X.set(t+i.dx,22+Math.sin(n*.45+i.fase)*1.4+i.dy,r+i.dz),Z.setScalar(i.escala),Q.compose(X,De,Z),z.setMatrixAt(e,Q)}z.instanceMatrix.needsUpdate=!0}U.visible=!0,Z.setScalar(1);for(let e=0;e<V.length;e++){let i=V[e],a=((i.sBase-t)%28+28)%28+3,o=n*i.vel+i.fase,s=i.lado*(i.xBase+Math.sin(o*1.7)*.75),c=i.yBase+Math.sin(o*2.9)*.32;h.aMundo(s,c,a,X),Ee.setFromAxisAngle(r.DEFAULT_UP,-h.giroEn(a)+Math.cos(o*1.7)*.6),Q.compose(X,Ee,Z),U.setMatrixAt(e,Q)}U.instanceMatrix.needsUpdate=!0}},cambiarCalidad:Te,disponer:()=>{fe=!1,x.disponer();for(let e of y)e.dispose()}}}export{h as t};