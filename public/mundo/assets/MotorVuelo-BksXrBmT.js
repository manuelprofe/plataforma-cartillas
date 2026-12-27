import{$ as e,$t as t,At as n,B as r,Cn as i,F as a,G as o,Hi as s,I as c,Mt as l,Nt as u,On as d,P as f,Pt as p,Rn as m,St as h,Tn as g,U as _,Yt as v,Zt as y,at as b,bt as x,cn as S,dt as C,et as w,fn as T,ft as E,ir as D,kn as O,ln as k,nn as A,q as j,rr as M,rt as ee,sr as N,ut as P,vn as F,z as te,zt as I}from"./index-BunAl7Y5.js";import{t as ne}from"./wind-Cw2jjcf3.js";import{n as L,t as re}from"./jinete-BIZYNwd-.js";import{i as ie,n as R,s as z,u as B}from"./particulas-DXGcPb0f.js";import{i as ae}from"./preguntasCarrera-AJaLUuVu.js";import{t as oe}from"./puertasPista-Do35k2aI.js";import{t as V}from"./audioJuego-BBmM6TRn.js";import{t as se}from"./sonidosReales-govCDdqE.js";import{t as H}from"./escenario-CTpZANLM.js";import{a as U,i as W,n as G,o as K,r as ce,s as q}from"./piezas-DrKLkoyo.js";import{t as le}from"./esqueleto-DwQN8bTt.js";import{t as J}from"./carteles-CzTz29ia.js";import{t as ue}from"./BufferGeometryUtils-BF_RdLJf.js";var de=M(`circle-dot`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}]]);s();var fe=.85,pe=1.75,Y=4,X=14,Z=26,me=e=>e*e*(3-2*e);function he(t){let{camino:i}=t,o=t.calmado??!1,s=[],l=e=>(s.push(e),e),d=new b,f=new b,m=new b;d.add(f),f.add(m);let h=l(K(i,{roughness:.46,metalness:.05})),g=new b;g.position.set(0,.1,-2.6);let v=new b;v.position.set(0,.74,2.28);let y=new b;y.position.set(0,.32,2.17),m.add(g,v,y);let x=new u(l(new r(.9,28)),l(i.doblar(new p({color:`#fff3d8`,transparent:!0,opacity:0,depthWrite:!1,side:2}))));x.position.set(0,.1,-2.66),x.frustumCulled=!1,x.renderOrder=3,m.add(x);let S=!0,C=ce(G).then(e=>{if(!S)return;let n=(n,r)=>{let a=e.get(n);a&&r.add(U(a,h,i,t.calidad!==`baja`))};n(`avioneta`,m),n(`avioneta_helice`,g),n(`avioneta_timon`,v),n(`avioneta_elevador`,y)}),w=re({camino:i,calidad:t.calidad,calmado:o,gorro:`aviador`});w.grupo.position.set(0,.56,.26),w.grupo.scale.setScalar(1.22),m.add(w.grupo);let T=l(new c),E=new Float32Array(90),D=new Float32Array(90),k=[],A=new _(`#d9362b`),j=new _(`#fff0cf`);for(let e=0;e<=X;e++){let t=e%4==3?j:A;for(let n=0;n<2;n++)t.toArray(D,(e*2+n)*3);if(e<X){let t=e*2;k.push(t,t+2,t+1,t+1,t+2,t+3)}}let M=new a(E,3);M.setUsage(e),T.setAttribute(`position`,M),T.setAttribute(`normal`,new a(new Float32Array(90).fill(0).map((e,t)=>+(t%3==1)),3)),T.setAttribute(`color`,new a(D,3)),T.setIndex(k);let ee=l(le(new I({vertexColors:!0,roughness:.82,side:2}),i)),N=U(T,ee,i,t.calidad===`alta`);N.position.set(0,.98,.44),m.add(N);let P=new Float32Array(312),F=new Float32Array(416).fill(1),te=[];for(let e=0;e<2;e++)for(let t=0;t<25;t++){let n=(e*Z+t)*2;te.push(n,n+1,n+2,n+1,n+3,n+2)}let ne=l(new c),L=new a(P,3),ie=new a(F,4);L.setUsage(e),ie.setUsage(e),ne.setAttribute(`position`,L),ne.setAttribute(`color`,ie),ne.setIndex(te);let R=new u(ne,l(i.doblar(new p({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,fog:!1}))));R.frustumCulled=!1,R.renderOrder=4;let z=[0,1].map(()=>Array.from({length:Z},()=>({x:0,y:0,z:0,a:0}))),B=0,ae=0,oe=0,V=0,se=0,H=0,W=0,q=1,J=0,ue=0,de=0,he=new O,ge=(e,t)=>(m.updateWorldMatrix(!0,!1),t.set(e*3.12,1.62,-1.05).applyMatrix4(m.matrixWorld));return(()=>{for(let e=0;e<2;e++)ge(e===0?-1:1,he),z[e].forEach((e,t)=>{e.x=he.x,e.y=he.y,e.z=he.z+t*.01,e.a=0})})(),{grupo:d,listo:C,estelas:R,poner:w.poner,actualizar:(e,t)=>{H+=e;let r=o?.5:1,i=n.clamp(-(t.vx*.085+t.giro*.75),-.84,.84)*r+Math.sin(H*1.3)*.022*r,a=n.clamp(t.vy*.062,-.28,.28)*r+Math.sin(H*1.9+1)*.012*r,s=e>.024?2:1,c=e/s;for(let e=0;e<s;e++)ae+=((i-B)*46-ae*9)*c,B+=ae*c,V+=((a-oe)*42-V*9.5)*c,oe+=V*c;se+=(n.clamp(-t.vx*.024,-.24,.24)*r-se)*(1-Math.exp(-6*e)),m.rotation.set(oe,se,B,`YXZ`),m.position.y=Math.sin(H*1.7)*.07*r;let l=0;if(f.position.set(0,0,0),f.rotation.set(0,0,0),W>0){W=Math.max(0,W-e);let t=1-W/fe;l=o?Math.sin(t*Math.PI*2)*.3:-q*Math.PI*2*me(t),f.position.y=Math.sin(t*Math.PI)*(o?.15:.55)}if(J>0){J=Math.max(0,J-e);let t=1-J/pe,n=Math.PI*2*me(t);f.position.y+=Y*(1-Math.cos(n)),f.position.z=-4*Math.sin(n),f.rotation.x=n}f.rotation.z=l,ue+=(6+t.vel*2.4+(t.turbo?14:0))*e,g.rotation.z=ue;let u=n.clamp((t.vel-4)/8,0,1);x.material.opacity=.05+u*.16,x.visible=t.vel>2,v.rotation.y=n.clamp(t.vx*.05,-.4,.4),y.rotation.x=n.clamp(-t.vy*.07,-.4,.4),w.actualizar(e,{vel:Math.min(6,t.vel*.3),giro:n.clamp(-B*1.3,-1,1),enAire:W>0||J>0,lazo:`guardado`,cabeceo:oe*.3}),de+=(n.clamp(t.vx*.09,-.9,.9)-de)*(1-Math.exp(-3.2*e));let p=.25+Math.min(1,t.vel/15)*.75;for(let e=0;e<=X;e++){let t=e/X,n=Math.sin(H*9.5-e*.62)*.15*t*r,i=.12*t+n*.8-de*t*t*.9,a=(p-1)*1.1*t+Math.sin(H*7.2-e*.5+1.2)*.12*t*r+t*.24,o=.1+e*.145*p,s=.15*(1-.18*t),c=Math.sin(H*5.5-e*.45)*.5*t+.35,l=Math.cos(c)*s,u=Math.sin(c)*s,d=e*6;E[d]=i-l,E[d+1]=a-u,E[d+2]=o,E[d+3]=i+l,E[d+4]=a+u,E[d+5]=o}M.needsUpdate=!0,d.updateWorldMatrix(!0,!1);let h=J>0||W>0||t.turbo?1:n.clamp((Math.abs(B)-.3)*3,0,1);for(let e=0;e<2;e++){let n=z[e];for(let e of n)e.z+=t.avance;if(n[1].z-n[0].z>.75){let e=n.pop();n.unshift(e)}ge(e===0?-1:1,he),n[0].x=he.x,n[0].y=he.y,n[0].z=he.z,n[0].a=h;for(let t=0;t<Z;t++){let r=n[t],i=t/25,a=.045+i*.09,o=(e*Z+t)*2;P[o*3]=r.x-a,P[o*3+1]=r.y-a,P[o*3+2]=r.z,P[o*3+3]=r.x+a,P[o*3+4]=r.y+a,P[o*3+5]=r.z;let s=r.a*(1-i)*(1-i)*.75;F[o*4+3]=s,F[o*4+7]=s}}L.needsUpdate=!0,ie.needsUpdate=!0},voltereta:e=>{W>0||J>0||(q=e,W=fe)},rizo:()=>{o?W=fe:J=pe},celebrar:w.celebrar,animar:w.animar,get enVoltereta(){return W>0},get enRizo(){return J>0},get ladeo(){return B},puntaAla:ge,disponer:()=>{S=!1,w.disponer();for(let e of s)e.dispose()}}}var ge=6,_e=9,ve=new _(`#fff3d6`),ye=new _(`#8d9aa3`),be=new O(0,0,1);function xe(t){let{camino:r,calmado:i}=t,a=new b,o=[],s=e=>(o.push(e),e),c=s(K(r)),d=s(K(r,{roughness:.6,side:2})),f=d.onBeforeCompile,p=d.customProgramCacheKey;d.customProgramCacheKey=()=>`${p.call(d)}|gajos`,d.onBeforeCompile=(e,t)=>{f.call(d,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aTono;
varying vec3 vTono;
varying vec3 vLocalG;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTono = aTono;
vLocalG = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTono;
varying vec3 vLocalG;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float gajo = step(0.5, fract(atan(vLocalG.z, vLocalG.x) * 1.2732395));
        float corona = step(8.05, vLocalG.y);
        diffuseColor.rgb *= mix(vTono, vec3(1.0, 0.93, 0.80), max(gajo * (1.0 - corona), 0.0));
        diffuseColor.rgb *= 0.92 + 0.22 * smoothstep(3.0, 7.5, vLocalG.y);`)};let m=null,h=null,g=null,v=new P(new Float32Array(27).fill(1),3),x=(t,n,i,o)=>{let s=new E(t,n,i);return s.instanceMatrix.setUsage(e),s.frustumCulled=!1,s.castShadow=o,o&&(s.customDepthMaterial=r.sombra),a.add(s),s},S=!0,C=ce(G).then(e=>{if(!S)return;let t=e.get(`globo_tela`),n=e.get(`globo_canasta`),r=e.get(`aro_flores`);if(t){let e=s(t.clone());e.setAttribute(`aTono`,v),m=x(e,d,_e,!1)}n&&(h=x(n,c,_e,!1)),r&&(g=x(r,c,3,!1))}),w=J(t.aniso),T=s(new y(1,1)),D=w.materiales.map(e=>{let t=new b,n=new u(T,e);n.renderOrder=12;let r=new u(T,w.equis);return r.renderOrder=13,r.visible=!1,t.add(n,r),t.visible=!1,a.add(t),{raiz:t,hoja:n,equis:r,escala:1,sopla:0}}),k=Array.from({length:_e},()=>({x:0,y:0,ad:0,esc:1,aro:1,estado:`oculto`,t:0,mece:0})),j=!1,M=.69,ee=24,N=null,F=null,te=0,I=[],ne=0,L=null,re=e=>j?{x:(e-1)*6.3,y:e===1?10.2:8.4,e:.68}:{x:(e-1)*10,y:e===1?9.6:8.7,e:1},ie=()=>j?5.9:7.1,R=()=>{for(let e=0;e<3;e++){let t=new _(oe[e]);I.includes(e)&&t.lerp(ye,.78),t.lerp(ve,.08).toArray(v.array,e*3)}v.needsUpdate=!0};R();let z=new l,B=new O,ae=new A,V=new O,se=new l().makeScale(0,0,0),H=new O,U=new O;return{grupo:a,listo:C,poner:(e,t,n)=>{I=t,M=w.poner(e,t,n),R()},entrar:e=>{j=e,F=null,te=0,N=null;for(let e=0;e<3;e++){let t=k[e];t.estado=`entra`,t.t=-e*.16,t.esc=re(e).e,t.aro=0,t.ad=100,D[e].sopla=0,D[e].escala=.7}},marcar:e=>{N=e},abrir:(e,t)=>{k[e].aro=t},acierto:e=>{D[e].sopla=1;let t=3+ne%ge;ne++;let n=k[e],r=k[t];r.estado=`desfila`,r.t=0,r.x=n.x,r.y=n.y+4,r.ad=Math.max(12,n.ad),r.esc=n.esc,new _(oe[e]).lerp(ve,.08).toArray(v.array,t*3),v.needsUpdate=!0;for(let t=0;t<3;t++)t!==e&&k[t].estado!==`oculto`&&(k[t].estado=`sale`,k[t].t=0);N=null},error:e=>{k[e].estado=`no`,k[e].t=0,F=null,te=0,k[e].aro=0,N=null},salir:()=>{for(let e=0;e<3;e++)k[e].estado!==`oculto`&&(k[e].estado=`oculto`);F=null,te=0},acompanar:(e,t,n)=>{ee=e,F=t,te=n},centro:(e,t)=>t.set(k[e].x,k[e].y,k[e].ad),tope:()=>{let e=ie()*M*.5;return re(1).y+Math.max(e,j?2.6:3.4)+.4},enPantalla:(e,t,n,i)=>{for(let a=0;a<3;a++){let o=k[a];if(o.estado===`oculto`||o.estado===`sale`){i(a,0,0,0,0);continue}let s=4.3*o.esc;if(r.aMundo(o.x-s,o.y+s,o.ad,H).project(e),r.aMundo(o.x+s,o.y-s,o.ad,U).project(e),H.z>1||U.z>1){i(a,0,0,0,0);continue}let c=(H.x+1)*.5*t,l=(U.x+1)*.5*t,u=(1-H.y)*.5*n,d=(1-U.y)*.5*n;i(a,Math.min(c,l),Math.min(u,d),Math.abs(l-c),Math.abs(d-u))}},reunir:e=>{L=e},ocultar:()=>{for(let e of k)e.estado=`oculto`;ne=0,L=null},actualizar:(e,t,a)=>{for(let o=0;o<_e;o++){let s=k[o];if(s.estado===`oculto`){m?.setMatrixAt(o,se),h?.setMatrixAt(o,se),o<3&&(g?.setMatrixAt(o,se),D[o].raiz.visible=!1);continue}s.t+=e;let c=o*1.7,l=i?.4:1,u=Math.sin(a*.9+c)*.035*l;if(o<3){let t=re(o);if(s.estado===`entra`){let e=Math.min(1,s.t/1.5),n=1-(1-e)**3;s.x=t.x*(1.7-.7*n),s.y=t.y+(1-n)*15,s.ad=ee+(1-n)*74,e>=1&&(s.estado=`quieto`)}else if(s.estado===`sale`)s.y+=(6+s.t*14)*e,s.x+=Math.sign(t.x||(o===1?.4:1))*5*e,s.ad+=9*e,s.t>2.4&&(s.estado=`oculto`);else{let n=ee-(F===o?te:0);s.x+=(t.x-s.x)*(1-Math.exp(-6*e)),s.y+=(t.y-s.y)*(1-Math.exp(-6*e)),s.ad=n,s.estado===`no`&&(u+=Math.sin(s.t*11)*.13*Math.max(0,1-s.t/1.1)*l,s.t>1.2&&(s.estado=`quieto`))}s.esc+=(t.e-s.esc)*(1-Math.exp(-7*e))}else{let t=o-3,n=t%2?1:-1,r=Math.floor(t/2),i=L===null?n*(15+r*5):(t-(Math.min(ne,ge)-1)/2)*6.4,a=L===null?17+r*3.5:11+Math.abs(i)*.18,c=L===null?74+r*17:L+Math.abs(i)*.3,l=1-Math.exp(-(L===null?.9:1.5)*e);s.x+=(i-s.x)*l,s.y+=(a-s.y)*l,s.ad+=(c-s.ad)*l,s.esc+=(.95-s.esc)*l}let d=s.y+Math.sin(a*1.1+c)*.22*l,f=s.x+Math.sin(a*.7+c)*.12*l,p=o<3&&F===o?n.lerp(s.esc,1.02,s.aro):s.esc;ae.setFromAxisAngle(be,u);let _=4.15*p;if(B.set(f-Math.sin(u)*_,d+Math.cos(u)*_,-s.ad),V.setScalar(s.esc),z.compose(B,ae,V),m?.setMatrixAt(o,z),h?.setMatrixAt(o,z),o<3){let n=N===o?1.05:1;B.set(f,d,-s.ad),ae.setFromAxisAngle(be,u*1.4),V.setScalar(p*n),z.compose(B,ae,V),g?.setMatrixAt(o,z);let i=D[o];i.sopla>0&&(i.sopla+=e/.38,i.sopla>=2&&(i.sopla=0));let a=i.sopla>0?i.sopla-1:0,c=I.includes(o),l=(c?.9:N===o?1.1:1)*(s.estado===`sale`?.8:1);i.escala+=(l-i.escala)*(1-Math.exp(-10*e));let m=ie(),h=m*M;if(i.raiz.visible=s.ad>1.5&&a<1,i.raiz.visible){r.aMundo(f,d,s.ad-.7,H),i.raiz.position.copy(H),i.raiz.quaternion.copy(t.quaternion),i.raiz.rotateZ(c?u*2-.07:u),i.raiz.scale.setScalar(i.escala*(1+a*.9)),i.hoja.scale.set(m,h,1),i.equis.visible=c,i.equis.scale.setScalar(m*.26),i.equis.position.set(m*.46,h*.42,.03);let e=s.estado===`sale`?Math.max(0,1-s.t*1.4):1-a;w.materiales[o].opacity=e,i.equis.visible=c&&e>.5}}}m&&(m.instanceMatrix.needsUpdate=!0),h&&(h.instanceMatrix.needsUpdate=!0),g&&(g.instanceMatrix.needsUpdate=!0)},disponer:()=>{S=!1,m?.dispose(),h?.dispose(),g?.dispose(),w.disponer();for(let e of o)e.dispose()}}}function Se(r){let{camino:i,relieve:s,paisaje:d,calidad:p}=r,m=new b,v=[],S=e=>(v.push(e),e),D=S(K(i)),M=p!==`baja`,N=new Map,I={};for(let e of[`arco`,`cascada`,`puente`,`cometas`,`condor`,`garzas`,`nube`,`molinetas`]){let t=new b;t.visible=!1,I[e]=t,m.add(t)}let ne=(e,t,n)=>{let r=e.onBeforeCompile,i=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${i.call(e)}|${t}`,e.onBeforeCompile=(t,i)=>{r.call(e,t,i),n(t)},e},L=(e,t,n,r)=>{let i=new f(e,t,n,Math.round(e/1.2),Math.round(t/1.2),Math.round(n/1.6)),o=i.attributes.position,s=new _(d.colores.roca),c=s.clone().lerp(new _(`#efe3cc`),.38),l=new _(d.colores.pasto).lerp(new _(d.colores.pastoPunta),.35),u=new Float32Array(o.count*3),p=new _;for(let i=0;i<o.count;i++){let a=o.getX(i),d=o.getY(i),f=o.getZ(i),m=Math.sin(a*.9+d*.35+r)*.5+Math.sin(f*1.1-d*.6+r*1.7)*.4+Math.sin(d*1.9+a*1.7+r*.6)*.28,h=1-.14*Math.abs(a/e*2)**3*Math.abs(f/n*2)**3,g=1+.1*(.5-d/t);o.setXYZ(i,a*h*g+m*.42,d+(d>t*.49?m*.5:0),f*h*g+m*.55);let _=.5+.5*Math.sin(d*2.4+m*1.3);p.copy(s).lerp(c,.2+.6*_).multiplyScalar(.72+.34*(d/t+.5)),d>t*.46&&p.lerp(l,.85),p.toArray(u,i*3)}i.setAttribute(`color`,new a(u,3)),i.deleteAttribute(`uv`);let m=i.toNonIndexed();return i.dispose(),m.computeVertexNormals(),m},re=()=>{let e=I.cascada,n=[L(15,10,9,2.1).translate(0,19,-5.4),L(19,9,11,4.4).translate(0,10.6,-4.3),L(25,8,13,7.2).translate(0,3,-2.6),L(9,13,8,9.9).translate(-11,6,-5),L(8,10,8,1.3).translate(11.5,4.4,-4)],r=S(ue(n,!1));for(let e of n)e.dispose();e.add(U(r,D,i,M));let o=[[24.3,-2.2,4.2],[24,-.2,4.4],[20,.75,4.8],[15.4,1,5.2],[15,2.1,5.8],[11,2.75,6.2],[7.4,3,6.6],[7,4.3,7.4],[3.4,5.1,8],[.1,5.5,9]],s=[],l=[],f=[],m=0;o.forEach(([e,t,n],r)=>{r&&(m+=Math.hypot(e-o[r-1][0],t-o[r-1][1]));for(let r=0;r<=8;r++){let i=r/8;s.push((i-.5)*n,e,t+.5-.7*(2*i-1)**2),l.push(i,m)}if(r)for(let e=0;e<8;e++){let t=(r-1)*9+e,n=r*9+e;f.push(t,n,t+1,n,n+1,t+1)}});let h=S(new c);h.setAttribute(`position`,new ee(s,3)),h.setAttribute(`uv`,new ee(l,2)),h.setIndex(f);let g=S(new T({uniforms:{...i.uniforms,uNiebla:{value:new _(d.colores.niebla)}},vertexShader:`
          ${ie}
          varying vec2 vUv;
          varying float vLejos;
          void main() {
            vUv = uv;
            vec4 w = modelMatrix * vec4(position, 1.0);
            vec3 d = doblar(w.xyz);
            vLejos = distance(d, cameraPosition);
            gl_Position = projectionMatrix * viewMatrix * vec4(d, 1.0);
          }
        `,fragmentShader:`
          uniform float uTiempo;
          uniform vec3 uNiebla;
          varying vec2 vUv;
          varying float vLejos;
          float azarC(float x) { return fract(sin(x * 91.7) * 437.5); }
          float hilo(vec2 p, float n) {
            float c = floor(p.x * n);
            float a = azarC(c), b = azarC(c + 1.0), f = fract(p.x * n);
            float v = mix(a, b, f * f * (3.0 - 2.0 * f));
            return 0.5 + 0.5 * sin((p.y * (0.55 + v * 0.12) - uTiempo * (4.4 + v * 0.6)) * 1.5 + v * 11.0);
          }
          void main() {
            float h = hilo(vUv, 8.0) * 0.6 + hilo(vUv * vec2(1.0, 1.7) + 3.7, 15.0) * 0.4;
            float bordes = smoothstep(0.0, 0.14, vUv.x + (h - 0.5) * 0.10) * smoothstep(1.0, 0.86, vUv.x - (h - 0.5) * 0.10);
            vec3 col = mix(vec3(0.56, 0.80, 0.88), vec3(1.0), smoothstep(0.25, 0.8, h));
            float a = bordes * (0.72 + 0.28 * h) * (1.0 - smoothstep(140.0, 186.0, vLejos));
            if (a < 0.02) discard;
            col = mix(col, uNiebla, smoothstep(60.0, 240.0, vLejos));
            gl_FragColor = vec4(col, a);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,transparent:!0,side:2})),v=new u(h,g);v.frustumCulled=!1,v.renderOrder=1,e.add(v);let y=p===`baja`?10:22,b=W(77),x=new Float32Array(y*3),C=new Float32Array(y*2);for(let e=0;e<y;e++){let t=e%4==0?[15,2]:e%4==1?[7,4.4]:[.6,6.6];x[e*3]=(b()-.5)*9,x[e*3+1]=t[0],x[e*3+2]=t[1]+b()*2.4,C[e*2]=b(),C[e*2+1]=4.5+b()*4}let w=S(new c);w.setAttribute(`position`,new a(x,3)),w.setAttribute(`aDatos`,new a(C,2));let E=S(new T({uniforms:{...i.uniforms},vertexShader:`
          ${ie}
          attribute vec2 aDatos;
          varying float vA;
          void main() {
            float u = fract(aDatos.x + uTiempo * 0.16);
            vec4 w = modelMatrix * vec4(position + vec3(sin(aDatos.x * 40.0) * u * 2.5, u * 4.2, u * 2.2), 1.0);
            vec4 mv = viewMatrix * vec4(doblar(w.xyz), 1.0);
            vA = 0.34 * sin(u * 3.1416) * (1.0 - smoothstep(110.0, 160.0, -mv.z)) * smoothstep(3.0, 9.0, -mv.z);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = clamp(aDatos.y * (0.7 + u) * 620.0 / max(1.0, -mv.z), 2.0, 230.0);
          }
        `,fragmentShader:`
          varying float vA;
          void main() {
            float a = vA * pow(max(0.0, 1.0 - length(gl_PointCoord - 0.5) * 2.0), 1.6);
            if (a < 0.008) discard;
            gl_FragColor = vec4(vec3(1.0), a);
          }
        `,transparent:!0,depthWrite:!1})),O=new t(w,E);O.frustumCulled=!1,O.renderOrder=8,e.add(O);let A=S(new k(10.4,14.6,56,1,0,Math.PI)),j=S(new T({uniforms:{...i.uniforms},vertexShader:`
          ${ie}
          varying vec2 vP;
          varying float vLejos;
          void main() {
            vP = position.xy;
            vec4 w = modelMatrix * vec4(position, 1.0);
            vec4 mv = viewMatrix * vec4(doblar(w.xyz), 1.0);
            vLejos = -mv.z;
            gl_Position = projectionMatrix * mv;
          }
        `,fragmentShader:`
          varying vec2 vP;
          varying float vLejos;
          void main() {
            float r = clamp((length(vP) - 10.4) / 4.2, 0.0, 1.0);
            float t = 1.0 - r;
            vec3 c = clamp(vec3(abs(t * 4.6 - 3.0) - 0.9 + step(t, 0.45) * 1.4, 1.7 - abs(t * 4.6 - 2.1), 1.9 - abs(t * 4.6 - 3.5)), 0.0, 1.0);
            c.r = max(c.r, smoothstep(0.42, 0.0, t));
            float pie = smoothstep(0.0, 5.0, vP.y);
            float a = 0.42 * smoothstep(0.0, 0.22, r) * smoothstep(1.0, 0.78, r) * pie * (1.0 - smoothstep(120.0, 170.0, vLejos)) * smoothstep(6.0, 20.0, vLejos);
            if (a < 0.01) discard;
            gl_FragColor = vec4(c, a);
          }
        `,transparent:!0,depthWrite:!1,side:2})),N=new u(A,j);N.name=`arcoiris`,N.frustumCulled=!1,N.renderOrder=9,e.add(N)},R=p===`baja`?7:14,z=null,B=Array.from({length:R},(e,t)=>{let n=W(300+t*17);return{x:9.6+n()*4.4,z:-8+t/R*26+n()*2,demora:n()*.9,vx:.4+n()*1.2,vy:1.6+n()*1.6,vz:8+n()*6,fase:n()*6}}),ae=()=>{let t=new _(`#fffdf6`),n=new _(`#f0a13a`),r=[],s=(e,t)=>{let n=e.index?e.toNonIndexed():e,i=n.attributes.position.count,o=new Float32Array(i*3);for(let e=0;e<i;e++)t.toArray(o,e*3);n.setAttribute(`color`,new a(o,3)),n.deleteAttribute(`uv`),r.push(n)};s(new F(.2,10,8).scale(.8,.8,2.1),t),s(new g(new te([new O(0,.05,-.36),new O(0,.26,-.52),new O(0,.3,-.68),new O(0,.24,-.84)]),8,.055,6),t),s(new o(.035,.26,6).rotateX(-Math.PI/2).translate(0,.22,-1),n),s(new j(.016,.016,.6,5).rotateX(Math.PI/2-.12).translate(.05,-.06,.66),n),s(new j(.016,.016,.6,5).rotateX(Math.PI/2-.12).translate(-.05,-.06,.66),n);for(let e of[-1,1]){let n=new y(1.05,.46,6,1).rotateX(-Math.PI/2).translate(e*.6,.06,0),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=Math.abs(r.getX(e))/1.12;r.setZ(e,r.getZ(e)*(1-.55*t*t)+t*t*.22)}s(n,t)}let c=S(ue(r,!1));for(let e of r)e.dispose();c.computeVertexNormals();let l=new Float32Array(R);B.forEach((e,t)=>l[t]=e.fase),c.setAttribute(`aFase`,new P(l,1));let u=S(ne(K(i,{side:2,roughness:.9}),`garza`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aFase;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
            float alaG = max(0.0, abs(position.x) - 0.1);
            float bate = sin(uTiempo * 9.0 + aFase);
            transformed.y += alaG * (bate * 0.95 + 0.12) - alaG * alaG * bate * 0.25;
            transformed.x *= 1.0 - 0.16 * abs(bate) * step(0.1, abs(position.x));`)}));z=new E(c,u,R),z.frustumCulled=!1,z.instanceMatrix.setUsage(e),I.garzas.add(z)},oe=()=>{let e=p===`baja`?16:34,t=W(512),n=new y(1,1),r=S(new C);r.setIndex(n.index),r.setAttribute(`position`,n.attributes.position),r.setAttribute(`uv`,n.attributes.uv);let a=new Float32Array(e*4),o=new Float32Array(e*2);for(let n=0;n<e;n++){let r=t()*Math.PI*2,i=n%5==0?4+t()*3:9+t()*7;a[n*4]=Math.cos(r)*i,a[n*4+1]=9.5+Math.sin(r)*i*.72,a[n*4+2]=-(n/e)*46,a[n*4+3]=10+t()*9,o[n*2]=t()*6.28,o[n*2+1]=t()}r.setAttribute(`aNube`,new P(a,4)),r.setAttribute(`aExtra`,new P(o,2)),r.instanceCount=e;let s=S(new T({uniforms:{...i.uniforms,uSombra:{value:new _(d.colores.niebla).lerp(new _(`#ffffff`),.35)},uLuz:{value:new _(`#fff6e6`)}},vertexShader:`
          ${ie}
          attribute vec4 aNube;
          attribute vec2 aExtra;
          varying vec2 vUv;
          varying float vA;
          varying float vSemilla;
          void main() {
            vUv = uv;
            vSemilla = aExtra.y;
            vec4 w = modelMatrix * vec4(aNube.xyz + vec3(sin(uTiempo * 0.2 + aExtra.x) * 0.6, 0.0, 0.0), 1.0);
            vec4 mv = viewMatrix * vec4(doblar(w.xyz), 1.0);
            float c = cos(aExtra.x), s = sin(aExtra.x);
            mv.xy += mat2(c, s, -s, c) * position.xy * vec2(aNube.w, aNube.w * 0.72);
            vA = 0.80 * smoothstep(3.0, 13.0, -mv.z) * (1.0 - smoothstep(120.0, 175.0, -mv.z));
            gl_Position = projectionMatrix * mv;
          }
        `,fragmentShader:`
          uniform vec3 uSombra;
          uniform vec3 uLuz;
          varying vec2 vUv;
          varying float vA;
          varying float vSemilla;
          float az(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float ruido(vec2 p) {
            vec2 i = floor(p), f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(az(i), az(i + vec2(1, 0)), f.x), mix(az(i + vec2(0, 1)), az(i + vec2(1, 1)), f.x), f.y);
          }
          void main() {
            vec2 q = (vUv - 0.5) * 2.0;
            float n = ruido(vUv * 4.0 + vSemilla * 31.0) * 0.62 + ruido(vUv * 9.0 + vSemilla * 57.0) * 0.38;
            float a = smoothstep(0.98, 0.32, length(q) + (n - 0.5) * 0.75) * vA;
            if (a < 0.01) discard;
            vec3 col = mix(uSombra, uLuz, smoothstep(-0.55, 0.55, q.y * 0.6 - q.x * 0.35 + (n - 0.5) * 0.9));
            gl_FragColor = vec4(col, a);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,transparent:!0,depthWrite:!1})),c=new u(r,s);c.frustumCulled=!1,c.renderOrder=10,I.nube.add(c)},V=null,se={value:0},H=null,le=[],J=null,de=new Float32Array(288),fe=[{x:6.5,y:15.5,z:3,t:2.4},{x:11.5,y:18.5,z:-7,t:2.7},{x:3.5,y:18.8,z:-13,t:2.3},{x:15,y:14.2,z:-17,t:2.6},{x:8,y:21,z:-24,t:2.8},{x:12.5,y:16.5,z:-31,t:2.4}],pe=[{x:17.5,z:0,e:1.25},{x:21.5,z:-9,e:1.5},{x:16.5,z:-19,e:1.15}],Y=new l,X=new A,Z=new O,me=new O,he=new w,ge=!0,_e=ce(G).then(t=>{if(!ge)return;let n=t.get(`arco_piedra`);n&&I.arco.add(U(n,D,i,M));let r=t.get(`puente_hamaca`);if(r){let e=U(r,D,i,M);e.position.y=7.4;let t=[L(6.5,8.4,6,3.3).translate(-14,3.4,0),L(6.5,8.4,6,8.1).translate(14,3.4,0)],n=S(ue(t,!1));for(let e of t)e.dispose();I.puente.add(e,U(n,D,i,M))}let o=t.get(`condor`);if(o){let e=S(ne(K(i),`condor`,e=>{e.uniforms.uAla=se,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uAla;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
              float alaC = max(0.0, abs(position.x) - 0.25);
              transformed.y += alaC * alaC * uAla * 0.55 + alaC * uAla * 0.18;
              transformed.x *= 1.0 - 0.07 * abs(uAla) * step(0.25, abs(position.x));`)}));V=U(o,e,i,M),V.scale.setScalar(1.75),I.condor.add(V)}[`cometa_rombo`,`cometa_caja`,`cometa_pez`].forEach((e,n)=>{let r=t.get(e);if(r)for(let e of[n,n+3]){let t=U(r,D,i,!1);t.scale.setScalar(fe[e].t),le[e]=t,I.cometas.add(t)}});let s=S(new c),l=new a(de,3);l.setUsage(e),s.setAttribute(`position`,l),J=new h(s,S(i.doblar(new x({color:`#fff8e6`,transparent:!0,opacity:.8})))),J.frustumCulled=!1,I.cometas.add(J);let u=t.get(`molino_viento`),d=t.get(`molineta_aspas`);if(u){let e=new E(u,D,pe.length);e.frustumCulled=!1,e.castShadow=M,e.customDepthMaterial=i.sombra,e.name=`torres`,I.molinetas.add(e)}d&&(H=new E(d,D,pe.length),H.frustumCulled=!1,H.instanceMatrix.setUsage(e),I.molinetas.add(H)),N.has(`molinetas`)&&ye(N.get(`molinetas`))});re(),ae(),oe();let ve=[0,0,0];function ye(e){let t=I.molinetas.getObjectByName(`torres`);pe.forEach((n,r)=>{ve[r]=s.altura(e.lado*n.x,e.s-n.z)-.3,Y.compose(Z.set(e.lado*n.x,ve[r],n.z),X.setFromEuler(he.set(0,e.lado*(Math.PI*.78),0)),me.setScalar(n.e)),t?.setMatrixAt(r,Y)}),t&&(t.instanceMatrix.needsUpdate=!0)}let be=0;return{grupo:m,listo:_e,poner:(e,t,n)=>{let r={s:t,lado:n,avisado:!1,t:0,grupo:I[e]};N.set(e,r);let i=r.grupo;if(i.position.set(0,0,0),i.rotation.set(0,0,0),e===`cascada`){let e=i.getObjectByName(`arcoiris`);return i.rotation.y=-n*.98,i.position.x=n*20.5,e&&(e.rotation.y=n*.98,e.position.set(n>0?-5.6:5.6,-.4,9.6)),{s:t,x:n*5.2,y:7.6}}if(e===`arco`)return i.position.y=-.4,{s:t,x:0,y:5.6};if(e===`puente`)return{s:t,x:0,y:3.6};if(e===`nube`)return{s:t+20,x:0,y:9.5};if(e===`garzas`)return{s:t,x:n*2.4,y:4.4};if(e===`cometas`)return{s:t+14,x:-n*1.5,y:9.6};if(e===`molinetas`)return ye(r),{s:t+8,x:n*4.4,y:7.8}},libre:e=>{let t=9,n=N.get(`arco`);n&&(t=Math.min(t,4.2+4.8*q(5,30,Math.abs(n.s-e))));let r=N.get(`puente`);return r&&(t=Math.min(t,6.4+2.6*q(5,26,Math.abs(r.s-e)))),t},actualizar:(e,t,r,i,a)=>{let o=0;for(let[c,l]of N){let u=l.s-t,d=c===`nube`?-58:c===`cometas`||c===`molinetas`?-52:-40;if(l.grupo.visible=u<188&&u>d,!l.grupo.visible){u<=d&&N.delete(c);continue}l.grupo.position.z=-u;let f=c===`condor`?40:c===`garzas`?34:c===`cascada`?46:12;if(!l.avisado&&u<f&&(l.avisado=!0,a(c)),l.avisado&&(l.t+=e),c===`condor`&&V){l.grupo.position.z=0;let t=q(0,2.2,l.t),a=q(7.6,11,l.t),o=l.lado,s=i.x+o*5.6,u=n.lerp(o*30,s,t)+a*o*34,d=n.lerp(25,i.y+1.1+Math.sin(r*.9)*.5,t)+a*12,f=n.lerp(-72,-3.2,t)-a*30,p=(u-V.position.x)/Math.max(e,.001);V.position.set(u,d,f),V.rotation.set(0,n.clamp(-p*.03,-.8,.8)+o*.12*(1-a),n.clamp(-p*.045,-.75,.75),`YXZ`),se.value=Math.sin(r*2.1)*.45*(.35+.65*Math.max(0,Math.sin(r*.55)))+.3,V.visible=l.avisado,l.t>11.4&&N.delete(c),l.grupo.visible=l.t<=11.4}else if(c===`garzas`&&z){for(let e=0;e<R;e++){let t=B[e],n=Math.max(0,l.t-t.demora),r=s.altura(l.lado*t.x,l.s-t.z)+.35,i=n*t.vy+Math.min(n,1.5)*.7;Z.set(l.lado*(t.x-n*t.vx*2.2),r+i,t.z-n*t.vz);let a=l.lado*Math.min(1,n*.5)*.35;Y.compose(Z,X.setFromEuler(he.set(n>0?.18:0,a,a*.6)),me.setScalar(1.35)),z.setMatrixAt(e,Y)}z.instanceMatrix.needsUpdate=!0}else if(c===`nube`){let e=-u;o=q(-4,12,e)*(1-q(34,48,e))}else if(c===`cometas`){for(let e=0;e<fe.length;e++){let t=le[e],n=fe[e],i=r*(.9+e*.11)+e*2.1,a=l.lado*n.x+Math.sin(i)*1.3,o=n.y+Math.cos(i*1.3)*.9;t&&(t.position.set(a,o,n.z),t.rotation.set(Math.sin(i*1.7)*.12,Math.PI+l.lado*.4+Math.sin(i*.8)*.25,Math.cos(i)*.32));let c=l.lado*(24+e%3*2.5),u=s.altura(c,l.s-(n.z+6))+1.2;for(let t=0;t<8;t++)for(let r=0;r<2;r++){let i=(t+r)/8,s=(e*8+t)*6+r*3;de[s]=a+(c-a)*i,de[s+1]=o+(u-o)*i-Math.sin(i*Math.PI)*1.8,de[s+2]=n.z+6*i}}J&&(J.geometry.attributes.position.needsUpdate=!0)}else c===`molinetas`&&H&&(pe.forEach((e,t)=>{let n=l.lado*(Math.PI*.78);X.setFromEuler(he.set(0,n,0)),Z.set(0,5.76,-.64).multiplyScalar(e.e).applyQuaternion(X).add(me.set(l.lado*e.x,ve[t],e.z)),X.setFromEuler(he.set(0,n,r*(2.6+t*.5),`YXZ`)),Y.compose(Z,X,me.setScalar(e.e*1.35)),H.setMatrixAt(t,Y)}),H.instanceMatrix.needsUpdate=!0)}be=o},get nube(){return be},disponer:()=>{ge=!1,z?.dispose(),H?.dispose();for(let e of v)e.dispose()}}}var Ce=9.4,we=.78;function Te(e,t){let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)t.toArray(r,e*3);return e.setAttribute(`color`,new a(r,3)),e.deleteAttribute(`uv`),e}function Ee(e,t,n=66){let r=new b;r.visible=!1;let i=W(91),a=[],o=[new _(`#c08a52`),new _(`#ad7843`),new _(`#d09c62`),new _(`#b98350`)],s=new _(`#7a5230`),l=new _(`#fff6e2`),u=(e,t,n,r,i,o=0)=>{o&&e.rotateY(o),e.translate(n,r,i);let s=e.index?e.toNonIndexed():e;a.push(Te(s,t))},d=.92,p=Math.floor(n/d);for(let e=0;e<p;e++){let t=o[Math.floor(i()*o.length)].clone().multiplyScalar(.92+i()*.16);u(new f(Ce+i()*.3,.14,.8500000000000001),t,(i()-.5)*.12,.71+(i()-.5)*.02,-e*d)}for(let e=2;e<p-2;e+=5)u(new f(.34,.03,2.2),l,0,.795,-e*d);for(let e of[-1,1]){u(new f(.22,.24,n),s,e*(Ce/2-.5),.52,-n/2),u(new f(.16,.12,n),s,e*4.72,.8300000000000001,-n/2);for(let t=0;t<=n;t+=5.5)u(new j(.15,.18,2.6,8),s,e*4.82,.08000000000000007,-t),u(new F(.19,8,6),l,e*4.82,1.42,-t)}let m=[`#e8473b`,`#ffc93c`,`#2f9be0`,`#43b36a`,`#f08bb4`,`#8a5fd0`].map(e=>new _(e)),h=(e,t,n,r,i)=>{let o=new c;o.setAttribute(`position`,new ee([-.24,0,0,.24,0,0,0,-.6,0],3)),o.setAttribute(`normal`,new ee([0,.4,1,0,.4,1,0,.4,1],3)),o.rotateY(r),o.translate(e,t,n),a.push(Te(o,i))},v=(e,t,n,r)=>{let i=Math.atan2(t.x-e.x,t.z-e.z)+Math.PI/2,o=[];for(let s=0;s<=r;s++){let c=s/r,l=e.clone().lerp(t,c);l.y-=n*4*c*(1-c),o.push(l),s>0&&s<r&&h(l.x,l.y,l.z,i,m[(s+a.length)%m.length])}let s=new g(new te(o),r*2,.028,4).toNonIndexed();a.push(Te(s,l))},y=(e,t)=>u(new j(.09,.12,5.4,8),s,e,2.6799999999999997,-t),x=5.25,S=5.28,C=t===`baja`?[4,34,62]:[4,18.5,33,47.5,62];for(let e of C)for(let t of[-1,1])y(t*x,e);for(let e=0;e<C.length-1;e++)for(let n of[-1,1])v(new O(n*x,S,-C[e]),new O(n*x,S,-C[e+1]),.9,t===`baja`?8:14);let w=ue(a,!1);for(let e of a)e.dispose();let T=K(e,{roughness:.82,side:2}),E=U(w,T,e,t!==`baja`);r.add(E);let D=null;return{grupo:r,alto:we,largo:n,poner:e=>{D=e},actualizar:e=>{let t=D===null?999:D-e;r.visible=t>-n-22&&t<184,r.position.z=-t},disponer:()=>{w.dispose(),T.dispose()}}}var De=.3;function Oe(e,t,n,r){let a=n.vuelo??{agua:`#2c7f92`,aguaClara:`#8fd8cf`},o=new y(27,222,14,90);o.rotateX(-Math.PI/2),o.translate(0,0,-89);let s=!0,c=()=>{},l=new Promise(e=>c=e),d=new i().load(N(`/texturas/aventura/agua.webp`),()=>s&&c(),void 0,()=>c());d.wrapS=d.wrapT=S,d.anisotropy=r===`baja`?1:4;let f={value:new O(0,9,0)},p=new T({uniforms:{...e.uniforms,uAvion:f,uTexAgua:{value:d},uAgua:{value:new _(a.agua)},uClara:{value:new _(a.aguaClara)},uCieloR:{value:new _(n.colores.cielo)},uNiebla:{value:new _(n.colores.niebla)},uSolC:{value:new _(n.colores.sol)},uSolD:{value:R.clone()}},vertexShader:`
      ${ie}
      varying vec2 vT;
      varying float vAd;
      varying vec3 vMundo;
      void main() {
        vAd = -position.z;
        vT = vec2(position.x, uS + vAd);
        vec3 w = doblar(vec3(position.x, ${De} + 0.03 * sin(vT.y * 0.6 + uTiempo * 1.7 + position.x), position.z));
        vMundo = w;
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uTexAgua;
      uniform vec3 uAgua, uClara, uCieloR, uNiebla, uSolC, uSolD, uAvion;
      uniform float uTiempo;
      varying vec2 vT;
      varying float vAd;
      varying vec3 vMundo;
      ${t.glsl}
      float ola(vec2 p) { return dot(texture2D(uTexAgua, p).rgb, vec3(0.3333)); }
      void main() {
        float hondo = ${De} - altura(vT.x, vT.y);
        float fin = 1.0 - smoothstep(146.0, 196.0, vAd);
        if (hondo < -0.02 || fin < 0.01) discard;
        // Corriente a tres velocidades: el centro corre más que las orillas.
        float centro = 1.0 - smoothstep(1.5, 8.5, abs(vT.x));
        float a = ola(vT / vec2(6.5, 9.0) + vec2(0.0, uTiempo * (0.10 + 0.05 * centro)));
        float b = ola(vT / vec2(2.6, 3.8) + vec2(uTiempo * 0.02, uTiempo * 0.24));
        float c = ola(vT / 17.0 + vec2(0.3, uTiempo * 0.05));
        vec3 N = normalize(vec3((a - b) * 1.1, 1.35, (b - c) * 1.1 + 0.05));
        vec3 V = normalize(cameraPosition - vMundo);
        float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);

        float hondura = smoothstep(8.2, 3.4, abs(vT.x) + 0.7 * sin(vT.y * 0.17));
        vec3 col = mix(uClara, uAgua, hondura) * (0.80 + 0.42 * (a * 0.6 + b * 0.4));
        col = mix(col, mix(uCieloR, vec3(1.0), 0.25), clamp(fres * 0.72, 0.0, 0.7));

        // Destellos del contraluz.
        vec3 H = normalize(V + uSolD);
        float brillo = pow(max(dot(N, H), 0.0), 90.0);
        float chispa = smoothstep(0.60, 0.78, b) * smoothstep(0.42, 0.66, a);
        col += uSolC * (brillo * 1.5 + chispa * 0.30 * (0.25 + brillo * 3.0));

        // Espuma en la orilla y en las crestas.
        float orilla = smoothstep(0.34, 0.04, hondo + 0.26 * (b - 0.5) + 0.05 * sin(uTiempo * 1.1 + vT.y * 0.4));
        float hilos = smoothstep(0.62, 0.74, b * 0.6 + a * 0.5) * (0.25 + 0.75 * smoothstep(3.0, 9.0, abs(vT.x)));
        col = mix(col, vec3(0.97, 0.99, 0.96), clamp(orilla * 0.75 + hilos * 0.34, 0.0, 0.9));

        // Sombra de la avioneta (el sol viene de adelante a la izquierda) y su estela en V.
        vec2 ds = vec2(vT.x - uAvion.x - uAvion.y * 0.80, vAd + uAvion.y * 0.82);
        float ala = exp(-pow(abs(ds.x) / 3.1, 4.0) - pow(abs(ds.y - 0.6) / 0.75, 2.0));
        float cuerpo = exp(-pow(abs(ds.x) / 0.55, 2.0) - pow(abs(ds.y) / 2.4, 4.0));
        col *= 1.0 - 0.42 * max(ala, cuerpo) * (1.0 - smoothstep(4.0, 17.0, uAvion.y) * 0.5);
        float atras = -vAd + 1.5;
        float v = abs(abs(vT.x - uAvion.x) - (0.25 + max(0.0, atras) * 0.26)) + (b - 0.5) * 0.5;
        float estela = smoothstep(0.62, 0.05, v) * step(0.0, atras) * exp(-max(0.0, atras) * 0.13) * uAvion.z;
        col = mix(col, vec3(1.0), clamp(estela, 0.0, 0.92));

        float niebla = smoothstep(60.0, 240.0, distance(cameraPosition, vMundo));
        col = mix(col, uNiebla, niebla);
        gl_FragColor = vec4(col, fin * mix(0.72, 0.97, smoothstep(0.02, 0.22, hondo)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0}),m=new u(o,p);return m.frustumCulled=!1,m.renderOrder=-2,{malla:m,listo:l,nivel:De,avion:(e,t,n)=>{f.value.set(e,t,n)},disponer:()=>{s=!1,o.dispose(),p.dispose(),d.dispose()}}}var ke=48;function Ae(n){let r=new Float32Array(144).fill(0),i=new Float32Array(96),o=Array(ke).fill(!1),s=new Float32Array(ke).fill(-1),l=0;for(let e=0;e<ke;e++)i[e*2]=2,i[e*2+1]=e*1.37;let u=new c,f=new a(r,3),p=new a(i,2);p.setUsage(e),u.setAttribute(`position`,f),u.setAttribute(`aEstado`,p);let m={value:new d},h={value:700},g=new T({uniforms:{...n.uniforms,uAvion:m,uAlto:h},vertexShader:`
      ${ie}
      attribute vec2 aEstado;
      uniform vec2 uAvion;
      uniform float uAlto;
      varying float vAlfa;
      varying float vFase;
      varying float vToma;
      void main() {
        float e = aEstado.x;
        vFase = aEstado.y;
        vToma = e;
        float ad = position.z - uS;
        vec3 p = vec3(position.x + 0.12 * sin(uTiempo * 1.3 + vFase), position.y + 0.18 * sin(uTiempo * 1.9 + vFase), -ad);
        // Al tomarla da una vuelta y llega a la avioneta.
        float u = clamp(e, 0.0, 1.0);
        vec3 meta = vec3(uAvion, 0.6);
        p = mix(p, meta, u * u);
        float a = u * 9.0 + vFase;
        p.xy += vec2(cos(a), sin(a)) * 1.5 * sin(u * 3.1416);
        vAlfa = (1.0 - smoothstep(92.0, 122.0, ad)) * smoothstep(-9.0, -5.0, ad) * (1.0 - smoothstep(0.75, 1.0, e));
        if (e > 1.01 || vAlfa < 0.01) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        vec4 mv = viewMatrix * vec4(doblar(p), 1.0);
        gl_Position = projectionMatrix * mv;
        float diametro = 1.55 * (1.0 - 0.5 * u);
        gl_PointSize = clamp(diametro * projectionMatrix[1][1] * uAlto * 0.5 / max(0.5, -mv.z), 3.0, 190.0);
      }
    `,fragmentShader:`
      uniform float uTiempo;
      varying float vAlfa;
      varying float vFase;
      varying float vToma;
      void main() {
        vec2 q = (gl_PointCoord - 0.5) * 2.0;
        float r = length(q);
        if (r > 1.0) discard;
        float ang = atan(q.y, q.x) + uTiempo * 0.35 + vFase;
        // Hilos finos con un penacho en la punta y un corazón dorado.
        float hilos = pow(abs(cos(ang * 7.0)), 26.0) * smoothstep(0.68, 0.5, r);
        float a2 = ang * 14.0 / 6.28318;
        vec2 punta = vec2(fract(a2) - 0.5, (r - 0.58) * 3.4);
        float penacho = smoothstep(0.42, 0.05, length(punta * vec2(1.0, 1.25)));
        float corazon = smoothstep(0.17, 0.11, r);
        float halo = pow(max(0.0, 1.0 - r), 2.2) * (0.5 + 0.12 * sin(uTiempo * 3.0 + vFase));
        float a = clamp(hilos * 0.75 + penacho * 0.95 + corazon + halo, 0.0, 1.0) * vAlfa;
        if (a < 0.02) discard;
        vec3 col = mix(vec3(1.0, 0.98, 0.9), vec3(1.0, 0.72, 0.16), corazon);
        col = mix(col, vec3(1.0, 0.86, 0.42), halo * 0.75 * (1.0 - penacho));
        col += vec3(0.5, 0.36, 0.1) * smoothstep(0.0, 0.3, vToma);
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1}),_=new t(u,g);return _.frustumCulled=!1,_.renderOrder=7,{puntos:_,poner:e=>{for(let t of e){let e=l;l=(l+1)%ke,r[e*3]=t.x,r[e*3+1]=t.y,r[e*3+2]=t.s,i[e*2]=0,o[e]=!0,s[e]=-1}f.needsUpdate=!0,p.needsUpdate=!0},recoger:(e,t,n,i,a)=>{for(let c=0;c<ke;c++)!o[c]||Math.abs(r[c*3+2]-n)>2.2||Math.hypot(r[c*3]-e,r[c*3+1]-t)>i||(o[c]=!1,s[c]=0,a(r[c*3],r[c*3+1]))},actualizar:(e,t,n,r)=>{m.value.set(t,n+.4),h.value=r;let a=!1;for(let t=0;t<ke;t++)s[t]<0||(s[t]+=e/.42,i[t*2]=s[t]>=1?2:s[t],s[t]>=1&&(s[t]=-1),a=!0);a&&(p.needsUpdate=!0)},disponer:()=>{u.dispose(),g.dispose()}}}var je=7,Q=88,Me=1.75,Ne=40;function Pe(e,t,r,i,a,o){let s=W(i*977+13),c=s()>.5?1:-1,l=a===0?1.1+s()*.4:1.5+s()*.7,u=a===0?4.6:6.4,d=Math.PI*2*l/t,f=s()*Math.PI*2,p=d*(1.15+s()*.5),m=8+s()*1.2;return{s0:e,largo:t,x:t=>{let n=t-e,i=q(0,26,n),a=r.x*(1-i)+c*u*Math.sin(d*n)*i;return o&&(a+=(o.x-a)*Math.exp(-(((t-o.s)/17)**2))),a},y:t=>{let i=t-e,a=q(0,30,i),s=r.y*(1-a)+(m+3.3*Math.sin(p*i+f))*a;return o&&(s+=(o.y-s)*Math.exp(-(((t-o.s)/19)**2))),n.clamp(s,3.3,13)}}}function Fe(n,r){let i=new b;i.visible=!1;let o=1246,s=new Float32Array(o*3),l=new Float32Array(o),d=new Float32Array(o*3),f=[];for(let e=0;e<je;e++)for(let t=0;t<=Q;t++){let n=(e*89+t)*2;for(let r=0;r<2;r++)d[(n+r)*3]=r*2-1,d[(n+r)*3+1]=e,d[(n+r)*3+2]=t/Q;t<Q&&f.push(n,n+1,n+2,n+1,n+3,n+2)}let p=new c,m=new a(s,3),h=new a(l,1);p.setAttribute(`position`,m),p.setAttribute(`aAngulo`,h),p.setAttribute(`aDatos`,new a(d,3)),p.setIndex(f);let g={value:0},v={value:0},y=new T({uniforms:{...n.uniforms,uDentro:g,uVer:v},vertexShader:`
      ${ie}
      attribute float aAngulo;
      attribute vec3 aDatos;
      varying vec3 vDatos;
      varying float vS;
      varying float vAd;
      void main() {
        vDatos = aDatos;
        vS = position.z;
        vAd = position.z - uS;
        float ang = aAngulo + uTiempo * 0.75;
        float r = ${Me} * (1.0 + 0.24 * sin(position.z * 0.11 + aDatos.y * 2.1 + uTiempo * 0.9));
        vec2 dir = vec2(cos(ang), sin(ang));
        vec2 tang = vec2(-dir.y, dir.x);
        float ancho = 0.10 + 0.06 * sin(position.z * 0.21 + aDatos.y * 1.7) + 0.0028 * max(0.0, vAd);
        vec3 p = vec3(position.xy + dir * r + (tang + dir * 0.35) * ancho * aDatos.x, -vAd);
        gl_Position = projectionMatrix * viewMatrix * vec4(doblar(p), 1.0);
      }
    `,fragmentShader:`
      uniform float uDentro;
      uniform float uVer;
      uniform float uTiempo;
      varying vec3 vDatos;
      varying float vS;
      varying float vAd;
      void main() {
        float raya = fract(vS * 0.042 - uTiempo * 0.62 + vDatos.y * 0.37);
        float luz = smoothstep(0.0, 0.55, raya) * smoothstep(1.0, 0.72, raya);
        float filo = 1.0 - abs(vDatos.x);
        float puntas = smoothstep(0.0, 0.1, vDatos.z) * smoothstep(1.0, 0.86, vDatos.z);
        float lejos = 1.0 - smoothstep(64.0, 118.0, vAd);
        float cerca = smoothstep(-7.0, 3.0, vAd);
        float a = (0.10 + 0.8 * luz) * (0.35 + 0.65 * filo) * puntas * lejos * cerca * uVer * (0.80 + 0.20 * uDentro);
        if (a < 0.012) discard;
        vec3 col = mix(vec3(0.62, 0.94, 0.92), vec3(1.0, 1.0, 0.97), filo * 0.6 + luz * 0.4);
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,side:2}),x=new u(p,y);x.frustumCulled=!1,x.renderOrder=5,i.add(x);let S=r===`baja`?14:r===`media`?26:Ne,C=new Float32Array(S*3),w=new Float32Array(S*2),E=new Float32Array(S*3),D=W(4711),O=[`#8fce52`,`#ffd45e`,`#ff9d6b`,`#f7a8c4`,`#c9ec7a`].map(e=>new _(e)),k=Array.from({length:S},(e,t)=>(O[t%O.length].toArray(E,t*3),w[t*2]=D()*6.28,w[t*2+1]=.7+D()*.6,{u:D(),r:.4+D()*1.5,a:D()*6.28,v:7+D()*6})),A=new c,j=new a(C,3);j.setUsage(e),A.setAttribute(`position`,j),A.setAttribute(`aDatos`,new a(w,2)),A.setAttribute(`aColor`,new a(E,3));let M=new T({uniforms:{...n.uniforms,uVer:v},vertexShader:`
      ${ie}
      attribute vec2 aDatos;
      attribute vec3 aColor;
      uniform float uVer;
      varying vec3 vColor;
      varying float vGiro;
      varying float vAlfa;
      void main() {
        vColor = aColor;
        vGiro = aDatos.x + uTiempo * 3.2 * aDatos.y;
        vAlfa = uVer * smoothstep(-8.0, 0.0, -position.z) * (1.0 - smoothstep(60.0, 90.0, -position.z));
        vec4 mv = viewMatrix * vec4(doblar(position), 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aDatos.y * 190.0 / max(1.0, -mv.z), 2.0, 26.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vGiro;
      varying float vAlfa;
      void main() {
        vec2 q = gl_PointCoord - 0.5;
        float c = cos(vGiro), s = sin(vGiro);
        q = vec2(q.x * c - q.y * s, (q.x * s + q.y * c) * (1.5 + 1.2 * abs(sin(vGiro * 0.7))));
        float hoja = 1.0 - smoothstep(0.36, 0.44, length(vec2(q.x, q.y * (1.0 + 1.6 * abs(q.x)))));
        if (hoja * vAlfa < 0.05) discard;
        gl_FragColor = vec4(vColor, hoja * vAlfa);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1}),ee=new t(A,M);ee.frustumCulled=!1,ee.renderOrder=6,i.add(ee);let N=null,P=0;return{grupo:i,poner:e=>{if(N=e,e){for(let t=0;t<=Q;t++){let n=e.s0+t/Q*e.largo,r=e.x(n),i=e.y(n);for(let a=0;a<je;a++){let o=(a*89+t)*2,c=a/je*Math.PI*2+(n-e.s0)*(.062+a%3*.012);for(let e=0;e<2;e++)s[(o+e)*3]=r,s[(o+e)*3+1]=i,s[(o+e)*3+2]=n,l[o+e]=c}}m.needsUpdate=!0,h.needsUpdate=!0}},en:e=>N&&e>=N.s0&&e<=N.s0+N.largo?{x:N.x(e),y:N.y(e)}:null,actualizar:(e,t,n,r,a)=>{if(P+=((N?a:0)-P)*(1-Math.exp(-2.6*e)),i.visible=P>.02,v.value=P,g.value+=(r-g.value)*(1-Math.exp(-5*e)),i.visible&&N){for(let e=0;e<S;e++){let r=k[e],i=((r.u*98+n*r.v)%98+98)%98-8,a=t+i,o=a>N.s0+4&&a<N.s0+N.largo-6,s=r.a+n*1.7+a*.09;C[e*3]=o?N.x(a)+Math.cos(s)*r.r:0,C[e*3+1]=o?N.y(a)+Math.sin(s)*r.r:-40,C[e*3+2]=-i}j.needsUpdate=!0}},disponer:()=>{p.dispose(),y.dispose(),A.dispose(),M.dispose()}}}var Ie=9,Le=17,Re=25,ze=10,Be=3,Ve=112,He=4.5,Ue=1.61,We=[`avioneta`,`viento`,`pajaros`,`quebrada`,`aguila`,`globo-inflar`,`arpa`,`aplausos`,`celebran-1`,`celebran-2`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`,`chapuzon-1`,`chapuzon-2`],Ge=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Ke={valle:[`arco`,`garzas`,`cascada`,`cometas`,`puente`,`nube`,`condor`],cafetal:[`molinetas`,`cascada`,`cometas`,`puente`,`garzas`,`nube`,`arco`],paramo:[`condor`,`cascada`,`arco`,`nube`,`garzas`,`cometas`,`molinetas`]};function qe(e,t){let{paisaje:r,datos:i,avisos:a,calmado:o}=t,s=ae(i.grado),c=H(e,{paisaje:r,calidad:t.calidad,alPerderse:a.alPerderse}),{lienzo:l,camino:d,relieve:f,particulas:m}=c,{camara:h,escena:g}=l,b=g.fog,x=b.color.clone(),S=new _(`#f7f3ea`),C=t.calidad===`baja`?1:l.renderer.capabilities.getMaxAnisotropy(),w=Oe(d,f,r,t.calidad),T=Fe(d,t.calidad),E=Ae(d),D=Se({camino:d,relieve:f,paisaje:r,calidad:t.calidad,calmado:o}),k=xe({camino:d,calidad:t.calidad,aniso:C,calmado:o}),A=Ee(d,t.calidad),j=he({camino:d,calidad:t.calidad,calmado:o});g.add(w.malla,T.grupo,E.puntos,D.grupo,k.grupo,A.grupo,j.grupo,j.estelas);let M=new y(4,4),ee=new p({color:`#fffaf0`,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1}),N=new u(M,ee);N.position.z=-.5,N.renderOrder=30,N.visible=!1,h.add(N),g.add(h);let P=se(),F=[],te=null,I=null,ne=null,L=e=>{for(let e of F)e.detener();F=[],te=I=ne=null,e&&(te=P.bucle(`avioneta`,.05),I=P.bucle(`viento`,.05),ne=P.bucle(`quebrada`,.02),F=[te,I,ne],r.id!==`paramo`&&F.push(P.bucle(`pajaros`,.12)))},re=!0,ie=Promise.all([c.listo,w.listo,j.listo,j.poner(t.piloto),D.listo,k.listo,P.cargar(We).catch(()=>void 0)]).then(()=>void 0),R=A.alto+Ue,z=`salida`,B=0,U=0,G=0,K=0,ce=0,le=Ve,J=5,ue=null,de=[],fe=0,pe=0,Y=0,X=0,Z=R,me=0,ge=0,_e=9,ve=0,ye=0,be=0,Ce=0,we=0,Te=9,De=0,ke=1,je=null,Q=null,Me=null,Ne=0,qe=24,Je=0,Ye=null,Xe=0,Ze=!1,$=0,Qe=0,$e=0,et=!1,tt=0,nt=[],rt=0,it=0,at=0,ot=R,st=50,ct=0,lt=0,ut=0,dt=0,ft=!1,pt=new O,mt=new O,ht=new O,gt=new O,_t=new O,vt=new O,yt=new O,bt=new O;A.poner(-9);let xt=1+(i.id.length*7+r.id.length*13)%50,St=W(xt*131+Math.floor(Math.random()*997)),Ct=()=>h.aspect<1,wt=()=>{let t=e.clientWidth||390,n=e.clientHeight||700;return(t<n?t*.31:Math.min(t*.22,n*.42))*l.nitidez()},Tt=()=>{ce=G,le=Ve,z=`libre`,U=0,Q=je=Me=null,a.alCarril(null);let e=Ke[r.id]??Ke.valle,t=e[fe%e.length],i=St()>.5?1:-1,o=D.poner(t,G+(fe===0?96:84),i);fe++;let c=Pe(G+6,214,{x:X,y:Math.max(4,Z)},Math.floor(St()*900)+1,s,o);T.poner(c);let l=s===0?14:18,u=[];for(let e=0;e<l;e++){let t=G+30+118/l*e+Math.floor(e/4)*2.4,r=e%5==4?2.3:.35,i=St()*Math.PI*2;u.push({x:n.clamp(c.x(t)+Math.cos(i)*r,-8.6,8.6),y:Math.max(3,c.y(t)+Math.sin(i)*r*.8),s:t})}E.poner(u)},Et=e=>{z=`globos`,U=0,Q=je=Me=null,de=e.probadas,Ne=0,qe=Ct()?20:24,k.poner(e.opciones,e.probadas,wt()),k.acompanar(qe,null,0),k.entrar(Ct()),P.sonar(`globo-inflar`,{volumen:.6})||V.sonarCampanitaAro(),a.alPuente()},Dt=e=>{Q=e,je=e,z=`cruce`,U=0,k.marcar(e),a.alCarril(e),a.alElegir(e),P.sonar(`silbido-largo`,{volumen:.25})||V.sonarCambioCarril()},Ot=e=>{z!==`globos`||Q!==null||de.includes(e)||(U<1.75?Me=e:Dt(e))},kt=()=>{z!==`salida`&&z!==`despegue`&&z!==`fin`&&z!==`aterriza`&&z!==`cruce`&&z!==`pasa`&&(De>0||(De=1.1,Math.abs(me)>.6&&(ke=me>0?1:-1),j.voltereta(ke),V.sonarSaltoRampaRally()))},At=()=>{z!==`libre`&&z!==`anuncio`||be<100||Ce>.2||(be=0,Ce=Be,V.sonarImpulsoNitro())},jt=(e,t)=>{ye++,be=Math.min(100,be+9),we=Te<1.2?Math.min(Ge.length-1,we+1):0,Te=0,P.sonar(Ge[we],{volumen:.42,lado:n.clamp(e/Ie,-.6,.6)})||V.sonarColeccionableParamo(!0),we===Ge.length-1&&(we=0),m.confeti(e,t,.5,5,[`#fff6d8`,`#ffd45e`,`#ffffff`])},Mt=e=>{e===`condor`?P.sonar(`aguila`,{volumen:.5}):e===`arco`&&m.confeti(X,Z+1,14,18,[`#ffe9a8`,`#ffffff`,`#ffd45e`])},Nt=t=>{B+=t,U+=t,Te+=t,_e+=t,De=Math.max(0,De-t),Ce=Math.max(0,Ce-t);let r=Le;r=z===`salida`||z===`fin`?0:z===`globos`||z===`vuelve`?ze:z===`cruce`?13:z===`aterriza`?et?Math.min(12,Math.sqrt(Math.max(0,5.4*(Qe+45-G)))):13.5:Ce>0?Re:Le*(1+.22*ve),K+=(r-K)*(1-Math.exp(-(z===`despegue`?1.15:z===`aterriza`&&et?7:1.9)*t)),z===`salida`&&(K=0);let i=K*t;G+=i;let o=z===`libre`||z===`anuncio`?T.en(G):null,s=o?Math.hypot(X-o.x,Z-o.y):99,u=o?1-q(1.4,3.4,s):0;ve+=(u-ve)*(1-Math.exp(-4*t));let f=7.6+Math.sin(G*.035)*1.4;if(z===`salida`)Y=0,f=R;else if(z===`despegue`)Y+=(0-Y)*(1-Math.exp(-3*t)),f=R+q(22,66,G)*6.4;else if(z===`libre`||z===`anuncio`){if(Y+=pe*15*t,o){f=o.y;let e=q(.35,1.5,_e)*2.1+ve*.7;Y+=(o.x-Y)*(1-Math.exp(-e*t))}}else if(z===`globos`)Y+=pe*17*t,_e>1.2&&U<1.2&&(Y+=(0-Y)*(1-Math.exp(-1.6*t))),f=4.1+Math.sin(B*.8)*.25;else if(z===`cruce`||z===`pasa`){let e=Q??1;k.centro(e,_t);let r=z===`pasa`?1:q(0,.85,U/1.2);Y+=(_t.x-Y)*(1-Math.exp(-(4+6*r)*t)),f=n.lerp(4.1,_t.y,r)}else if(z===`vuelve`)Y+=(X*.55-Y)*(1-Math.exp(-2*t)),f=4.1;else if(z===`aterriza`){Y+=(0-Y)*(1-Math.exp(-2.4*t));let e=Qe+9-G;if(f=R+n.clamp(e*.1,0,7.5)*(e<14?e/14:1),!et&&e<=.4){et=!0;for(let e=0;e<2;e++)m.polvo(X+(e?1:-1),A.alto+.1,0,7,`#efe2c8`);V.sonarAterrizajeRally(.5)}}else Y+=(0-Y)*(1-Math.exp(-3*t)),f=R;let p=z===`libre`||z===`anuncio`?D.libre(G+6):10.5,g=Math.min(Ie+(z===`cruce`||z===`pasa`?1.5:0),p);Math.abs(Y)>g&&(Y+=(Math.sign(Y)*g-Y)*(1-Math.exp(-9*t)));let _=X,v=Z;X+=(Y-X)*(1-Math.exp(-(z===`cruce`||z===`pasa`?7:4.6)*t));let y=z===`salida`||z===`aterriza`&&G>Qe-8||z===`fin`?9:z===`cruce`||z===`pasa`?5.5:2.2;Z+=(f-Z)*(1-Math.exp(-y*t)),t>1e-5&&(me+=((X-_)/t-me)*(1-Math.exp(-9*t)),ge+=((Z-v)/t-ge)*(1-Math.exp(-7*t))),c.actualizar(t,G,X),A.actualizar(G);let C=z===`salida`||z===`despegue`&&Z<R+.15||z===`aterriza`&&et||z===`fin`;if(j.grupo.position.set(X,Z+(C&&K>1?Math.sin(G*3.1)*.02:0),0),j.actualizar(t,{vx:C?me*.2:me,vy:C?0:ge,vel:z===`salida`?7:z===`fin`?Math.max(0,7-$e*3):K,turbo:Ce>0,giro:C?0:d.giroEn(14),avance:i}),z===`despegue`&&G>58)Tt();else if(z===`libre`&&G-ce>=le){let e=a.pedirPregunta();e?(z=`anuncio`,U=0,J=e.segundos,ue=e):(z=`aterriza`,U=0,et=!1,Qe=G+118,A.poner(Qe),T.poner(null),k.salir(),k.reunir(Qe+72-G))}else if(z===`anuncio`){if(U>=J&&ue&&(U>J+6||!V.estaHablando())){let e=ue;ue=null,Et(e)}}else if(z===`globos`){if(Me!==null&&U>=1.75)Dt(Me);else{let e=null,t=Ct()?3.2:5;for(let n=0;n<3;n++){if(de.includes(n))continue;k.centro(n,_t);let r=Math.abs(X-_t.x);r<t&&(t=r,e=n)}e!==je&&(je=e,k.marcar(e),a.alCarril(e))}}else if(z===`cruce`&&Q!==null){let e=Math.min(1,U/1.2);Ne=(qe-He)*q(.12,1,e),k.abrir(Q,q(.2,.95,e)),k.acompanar(qe,Q,Ne),e>=1&&a.alCruzar(Q)}else if(z===`pasa`&&Q!==null){if(Ne+=(15+U*16)*t,k.acompanar(qe,Q,Ne),!Ze&&Ne>qe+1.5){Ze=!0,j.rizo(),Xe=1.7,k.centro(Q,_t);for(let e=0;e<4;e++){let t=e/4*Math.PI*2;m.confeti(_t.x+Math.cos(t)*3.4,_t.y+Math.sin(t)*3.4,1.5,9,[`#ff9ec4`,`#fff2b0`,`#ffffff`,oe[Q]])}}Ne>qe+17&&(k.salir(),Tt())}else if(z===`vuelve`){let e=q(0,.95,U);Ne=(qe-He)*(1-e),k.acompanar(qe,Q,Ne),U>=1&&(z=`globos`,U=2,Q=je=null,Ne=0,k.acompanar(qe,null,0),a.alPuente())}else if(z===`aterriza`){if(k.reunir(Qe+74-G),et&&K<.9){z=`fin`,U=0,$e=0,j.celebrar();for(let e=0;e<6;e++)m.confeti((e-2.5)*3,Z+5,5+e%3*3,16,[`#ffd23f`,...oe,`#7ddc6f`,`#ff9ec4`]);P.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.7}),P.sonar(`aplausos`,{volumen:.6})||V.sonarMisionCompleta(),a.alMeta()}}else z===`fin`&&($e+=t,Math.random()<t*.6&&j.celebrar(),Math.random()<t*1.2&&m.confeti((Math.random()-.5)*14,Z+6,6+Math.random()*8,14,[`#ffd23f`,...oe,`#7ddc6f`]));if(Xe>0||j.enVoltereta){Xe=Math.max(0,Xe-t);for(let e of[-1,1])j.puntaAla(e,vt),m.polvo(vt.x,vt.y,-vt.z,1,Xe>0&&Ye?Ye:`#ffffff`)}else Ye=null;z!==`salida`&&z!==`fin`&&E.recoger(X,Z+.3,G,j.enVoltereta?3.9:2.5,jt),E.actualizar(t,X,Z,l.renderer.domElement.height),T.actualizar(t,G,B,ve,z===`libre`?1:z===`anuncio`?.7:0),D.actualizar(t,G,B,{x:X,y:Z},Mt);let O=C?0:1-q(2.9,5,Z),M=A.grupo.visible&&A.grupo.position.z<14&&A.grupo.position.z>-4&&Z<6;w.avion(X,Z,M?0:O),dt-=t,O>.45&&!M&&K>8&&(Math.random()<t*16&&m.salpicar(X+(Math.random()-.5)*1.6,w.nivel,-1.6,2,[`#ffffff`,`#d5f4fb`]),dt<=0&&(dt=4+Math.random()*3,P.sonar(`chapuzon-1`,{volumen:.16,tono:1.25})));let F=D.nube;if(N.visible=F>.01,ee.opacity=F*.62,b.near=n.lerp(60,6,F),b.far=n.lerp(240,64,F),b.color.copy(x).lerp(S,F),Pt(t),k.actualizar(t,h,B),z===`globos`&&Q===null&&nt.length>0)k.enPantalla(h,e.clientWidth,e.clientHeight,(e,t,n,r,i)=>{let a=nt[e];a&&(a.style.display=r>=48&&!de.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)});else for(let e of nt)e&&(e.style.display=`none`);te?.volumen(z===`fin`?Math.max(0,.05-$e*.03):.05+Math.min(1,K/20)*.05),te?.tono(.82+Math.min(1.4,K/20)*.26+n.clamp(ge*.02,-.06,.08)),I?.volumen(.04+ve*.2+(Ce>0?.12:0)),ne?.volumen(.015+O*.16),P.actualizar(),V.actualizarMusicaAmbiente(V.estaHablando(),+(z===`aterriza`),Ce>0),ut+=t,ut>.12&&(ut=0,(z===`globos`||z===`cruce`)&&(rt=a.tapado()),a.alMarcador({turbo:Math.round(be),enTurbo:Ce>0,gotas:ye,tramo:z===`libre`?Math.min(1,(G-ce)/Math.max(1,le))*.5:z===`anuncio`?.5+Math.min(.4,U/Math.max(1,J)*.4):z===`despegue`||z===`salida`?0:.95,iman:!1,burbuja:!1}))},Pt=t=>{let r=Ct(),i=h.aspect>1.95,a=z===`globos`||z===`cruce`||z===`vuelve`;it+=(+!!a-it)*(1-Math.exp(-(a?2.6:2)*t));let s=it*it*(3-2*it),c=z===`salida`||z===`fin`||z===`aterriza`&&et,l=Ze&&j.enRizo&&!o?1:0;$+=(l-$)*(1-Math.exp(-(l?4.2:2.4)*t));let u=r?63:55,f=n.lerp(u+(Ce>0&&!o?9:0),r?61:i?31:36,s);st+=(f-st)*(1-Math.exp(-3.2*t)),Math.abs(h.fov-st)>.03&&(h.fov=st,h.updateProjectionMatrix());let p=n.lerp(r?.86:.72,Q===null?r?.3:.2:.6,s),m=X*p+(o?0:d.giroEn(24)*2.4*(1-s));at+=(m-at)*(1-Math.exp(-5.5*t)),ot+=(Z-ot)*(1-Math.exp(-(a?4:3.4)*t));let g=n.lerp(c?r?15:10.5:r?16.5:11,r||i?17:14,s),_=n.lerp(c?2.6:r?3.6:2.7,r?3.6:2.6,s),v=Math.max(2.2,ot+_);if(d.aMundo(at,v,-g,pt),$>.01&&(d.aMundo(X+(X>0?-1:1)*(r?13:11),Z+3.4,r?-11:-6.5,ht),pt.lerp(ht,$)),tt=z===`fin`||z===`aterriza`&&et&&K<6?Math.min(1,tt+t/(o?.01:2.7)):0,tt>0){let e=n.lerp(Math.PI,.44,q(0,1,tt)),t=r?11.5:7.8;d.aMundo(X+Math.sin(e)*3.9,n.lerp(v,Z+1.5,q(0,1,tt)),Math.cos(e)*n.lerp(g,t,q(0,.6,tt)),pt)}if(h.position.copy(pt),a){let i=e.clientHeight||700,a=Math.max(rt+(r?26:12),i*(r?.3:.2)),o=Math.atan((1-2*a/i)*Math.tan(n.degToRad(h.fov*.5))),s=Math.atan((k.tope()-v)/(g+qe));ct+=(n.clamp(Math.tan(s-o),-.3,.22)-ct)*(1-Math.exp(-5*t))}let y=n.lerp(16,qe,s),b=n.lerp(ot+(r?.4:.9)+ge*.1,v+ct*(g+y),s);if(d.aMundo(at*(1-s*.75),b,y,mt),$>.01&&(d.aMundo(X,Z+3.6,0,ht),mt.lerp(ht,$)),tt>0&&mt.lerp(d.aMundo(X,Z+.75,0,ht),q(0,.3,tt)),h.lookAt(mt),lt+=((o||c?0:j.ladeo*.32*(1-s))-lt)*(1-Math.exp(-5*t)),h.rotateZ(lt),h.updateMatrixWorld(),tt===0&&$<.3){d.aMundo(X,Z,0,ht).project(h);let e=r?.42:.66,t=Math.abs(ht.x)-e;if(t>0){gt.setFromMatrixColumn(h.matrixWorld,0);let e=Math.tan(n.degToRad(h.fov*.5))*h.aspect*g;h.position.addScaledVector(gt,Math.sign(ht.x)*t*e),h.updateMatrixWorld()}}};Nt(1/60),l.iniciar(Nt);let Ft=e=>{L(e),e?V.iniciarMusicaAmbiente(`alegre`):V.detenerMusicaAmbiente()},It=()=>{document.hidden?Ft(!1):re&&z!==`fin`&&!ft&&Ft(!0)};return document.addEventListener(`visibilitychange`,It),{lista:ie,escena:g,correr:()=>{z===`salida`&&(z=`despegue`,U=0,V.sonarSalidaRally(!0))},arrastrar:t=>{if(z!==`libre`&&z!==`anuncio`&&z!==`globos`)return;_e=0;let r=D.libre(G+6);Y=n.clamp(Y+t*Ie*2/(.56*Math.min(e.clientWidth||390,560)),-r,r)},girar:e=>{pe=n.clamp(e,-1,1),Math.abs(pe)>.05&&(_e=0)},saltar:kt,turbo:At,elegir:Ot,ponerBotones:e=>{nt=e},confirmar:()=>z!==`globos`||Q!==null||je===null?!1:(Ot(je),!0),acierto:()=>{let e=Q??1;Je++,be=Math.min(100,be+20),z=`pasa`,U=0,Ze=!1,Ye=oe[e],k.acierto(e),j.celebrar(),P.sonar(`arpa`,{volumen:.6})||V.sonarAciertoGota(),P.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.4}),a.alCarril(null)},error:e=>{let t=Q??0;de=e.probadas,z=`vuelve`,U=0,k.error(t),k.poner(e.opciones,e.probadas,wt()),j.animar(),a.alCarril(null),P.sonar(`globo-inflar`,{volumen:.35,tono:.7})||V.sonarReboteSuaveRally()},pausar:e=>{ft=e,l.pausar(e),L(!e)},sonar:Ft,gotas:()=>ye,fotos:()=>{j.celebrar();for(let e=0;e<24;e++)Nt(1/60);let t=new v(38,h.aspect,.1,420),n=h.aspect<1?1.5/h.aspect:1;d.aMundo(X+4.4*n,Z+1.9+.5*n,6.6*n,yt),d.aMundo(X,Z+.75,0,bt),t.position.copy(yt),t.lookAt(bt);let r=l.copiar(560,270,t),i=e.clientWidth||390,a=e.clientHeight||700;return{carroYAmigo:r,vidrio:l.copiar(48,Math.max(24,Math.round(48*a/i)))}},adelantar:e=>{for(let t=0;t<e*60;t++)Nt(1/60)},estado:()=>({fase:z,x:X,y:Z,distancia:G,vel:K,dentro:ve,carga:be,turbo:Ce>0,semillas:ye,reunidos:Je,marcada:je,tramos:fe,calidad:l.calidad(),dibujos:l.renderer.info.render.calls,triangulos:l.renderer.info.render.triangles}),disponer:()=>{re=!1,document.removeEventListener(`visibilitychange`,It),Ft(!1),P.disponer(),w.disponer(),T.disponer(),E.disponer(),D.disponer(),k.disponer(),A.disponer(),j.disponer(),M.dispose(),ee.dispose(),c.disponer()}}}var Je=/^\d+ ?[+−×÷-] ?\d+ = \?$/;function Ye(e,t){if(t)return;let n=e.consigna.texto.trim();return Je.test(e.textoCorto)&&/^¿Cuánto es /.test(n)?`¿Cuánto es ${e.textoCorto.replace(` - `,` − `).replace(` = ?`,``)}?`:/[.?!]$/.test(n)?n:`${n}.`}function Xe(e,t){let n=!t&&!Je.test(e.textoCorto),r=e.opciones.map(e=>({id:e.id,etiqueta:e.etiqueta,esCorrecta:e.esCorrecta,soloVisual:e.soloVisual,cantidadPuntos:e.cantidadPuntos,dibujo:e.dibujo,formaGeometrica:e.figura,colorHex:e.colorHex,enIngles:t||void 0,vozOpcion:e.vozOpcion,apoyo:e.gruposVisuales?{grupos:e.gruposVisuales.grupos,porGrupo:e.gruposVisuales.porGrupo}:n&&!e.soloVisual&&e.cantidadPuntos?{grupos:1,porGrupo:e.cantidadPuntos}:void 0}));return{id:e.id,consigna:e.consigna,pistaReintento:e.pistaReintento,pista2:e.pista2,textoPregunta:Ye(e,t),textoCorto:e.textoCorto.replace(` - `,` − `),textoCortoIngles:t||void 0,pistaVisual:e.pistaVisual,ilustracionApoyo:e.ilustracionApoyo===`avion_papel`?void 0:e.ilustracionApoyo,opciones:r}}function Ze(e){let t=e.area===`ingles`;return{id:e.id,grado:e.grado,area:e.area,periodo:e.periodo,preguntas:e.preguntas.map(e=>Xe(e,t))}}var $=D(),Qe=L({motor:`vuelo_aros`,marca:`vuelo`,llave:`cuaderno_goma_vuelo_v2`,paisajes:z.map(e=>B(e.id)),paisajeInicial:e=>e===`paramo_santurban`?`paramo`:e===`valle_rio`?`cafetal`:`valle`,crear:qe,preguntas:Ze,acciones:{confirmar:{texto:`Cruzar`,Icono:de,color:`#d97706`},saltar:{texto:`Pirueta`,Icono:m,color:`#8a4fd3`},turbo:{texto:`Turbo`,Icono:ne,color:`#c74a06`}},Icono:({className:e=`h-6 w-6`})=>(0,$.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,$.jsx)(`g`,{stroke:`#a9682f`,strokeWidth:`1.7`,strokeLinecap:`round`,children:(0,$.jsx)(`path`,{d:`M14 15 L4.5 9.5 M14 15 L8 4.6 M14 15 L14 2.8 M14 15 L20 4.6 M14 15 L23.5 9.5`})}),(0,$.jsxs)(`g`,{fill:`#ffc93c`,stroke:`#a9682f`,strokeWidth:`1`,children:[(0,$.jsx)(`circle`,{cx:`4.2`,cy:`9.2`,r:`1.9`}),(0,$.jsx)(`circle`,{cx:`7.8`,cy:`4.2`,r:`1.9`}),(0,$.jsx)(`circle`,{cx:`14`,cy:`2.8`,r:`1.9`}),(0,$.jsx)(`circle`,{cx:`20.2`,cy:`4.2`,r:`1.9`}),(0,$.jsx)(`circle`,{cx:`23.8`,cy:`9.2`,r:`1.9`})]}),(0,$.jsx)(`path`,{d:`M14 14 V22`,stroke:`#a9682f`,strokeWidth:`2.2`,strokeLinecap:`round`}),(0,$.jsx)(`path`,{d:`M14 20 C16.4 21.6 16.2 25 14 26.4 C11.8 25 11.6 21.6 14 20 Z`,fill:`#8a5122`})]}),textos:{titulo:`La avioneta`,lugar:`Escoge el paisaje`,empezar:`¡A volar!`,preparando:`Preparando el vuelo…`,dedo:`Desliza el dedo para mover la avioneta y toca Pirueta`,teclado:`Muévete con las flechas y haz piruetas con Espacio`,toca:`Toca el globo con tu respuesta.`,otroPaisaje:`Otro paisaje`,llegada:`¡Aterrizaste!`,foto:`Tu amigo celebra junto a la avioneta`,premio:[`globo`,`globos`],recurso:[`semilla`,`semillas`]}});export{Qe as MotorVuelo};