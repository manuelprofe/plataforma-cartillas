import{$t as e,An as t,Bn as n,Dn as r,Ft as i,G as a,H as o,Hi as s,I as c,It as l,L as u,Mt as d,Pt as f,R as p,St as m,Tn as h,V as g,Vt as _,Y as v,Zt as y,at as b,bn as ee,dn as te,ft as x,in as S,ir as C,jn as w,mn as T,mt as E,nt as D,pt as O,q as k,sr as A,st as j,tn as M,tt as N,un as P,wt as ne}from"./index-DhILfrIp.js";import{E as F,t as re}from"./puertasPista-BNNmAR2j.js";import{t as I}from"./wind-ZkbElhux.js";import{t as ie}from"./MotorAventura-CVQZukNq.js";import{i as L,n as ae,s as R,u as z}from"./particulas-aK-WatEE.js";import{i as oe}from"./preguntasCarrera-Cqv3-uz-.js";import{t as B}from"./audioJuego-Dg6oM2JQ.js";import{t as V}from"./sonidosReales-Duc8fF1u.js";import{t as se}from"./escenario-C1ssQPd0.js";import{a as H,i as U,n as W,o as G,r as K,s as q}from"./piezas-BJDocc4c.js";import{t as ce}from"./esqueleto-nKl3BSDO.js";import{t as le}from"./jinete-CQW2XMgk.js";import{t as J}from"./carteles-CsVnaWkp.js";import{t as ue}from"./BufferGeometryUtils-CWiG8tMG.js";s();var de=.85,fe=1.75,pe=4,Y=14,X=26,Z=e=>e*e*(3-2*e);function me(e){let{camino:t}=e,n=e.calmado??!1,r=[],s=e=>(r.push(e),e),c=new j,f=new j,m=new j;c.add(f),f.add(m);let h=s(G(t,{roughness:.46,metalness:.05})),g=new j;g.position.set(0,.1,-2.6);let v=new j;v.position.set(0,.74,2.28);let y=new j;y.position.set(0,.32,2.17),m.add(g,v,y);let b=new i(s(new o(.9,28)),s(t.doblar(new l({color:`#fff3d8`,transparent:!0,opacity:0,depthWrite:!1,side:2}))));b.position.set(0,.1,-2.66),b.frustumCulled=!1,b.renderOrder=3,m.add(b);let ee=!0,te=K(W).then(n=>{if(!ee)return;let r=(r,i)=>{let a=n.get(r);a&&i.add(H(a,h,t,e.calidad!==`baja`))};r(`avioneta`,m),r(`avioneta_helice`,g),r(`avioneta_timon`,v),r(`avioneta_elevador`,y)}),x=le({camino:t,calidad:e.calidad,calmado:n,gorro:`aviador`});x.grupo.position.set(0,.56,.26),x.grupo.scale.setScalar(1.22),m.add(x.grupo);let S=s(new p),C=new Float32Array(90),T=new Float32Array(90),E=[],D=new a(`#d9362b`),O=new a(`#fff0cf`);for(let e=0;e<=Y;e++){let t=e%4==3?O:D;for(let n=0;n<2;n++)t.toArray(T,(e*2+n)*3);if(e<Y){let t=e*2;E.push(t,t+2,t+1,t+1,t+2,t+3)}}let k=new u(C,3);k.setUsage(N),S.setAttribute(`position`,k),S.setAttribute(`normal`,new u(new Float32Array(90).fill(0).map((e,t)=>+(t%3==1)),3)),S.setAttribute(`color`,new u(T,3)),S.setIndex(E);let A=s(ce(new _({vertexColors:!0,roughness:.82,side:2}),t)),M=H(S,A,t,e.calidad===`alta`);M.position.set(0,.98,.44),m.add(M);let P=new Float32Array(312),ne=new Float32Array(416).fill(1),F=[];for(let e=0;e<2;e++)for(let t=0;t<25;t++){let n=(e*X+t)*2;F.push(n,n+1,n+2,n+1,n+3,n+2)}let re=s(new p),I=new u(P,3),ie=new u(ne,4);I.setUsage(N),ie.setUsage(N),re.setAttribute(`position`,I),re.setAttribute(`color`,ie),re.setIndex(F);let L=new i(re,s(t.doblar(new l({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,fog:!1}))));L.frustumCulled=!1,L.renderOrder=4;let ae=[0,1].map(()=>Array.from({length:X},()=>({x:0,y:0,z:0,a:0}))),R=0,z=0,oe=0,B=0,V=0,se=0,U=0,q=1,J=0,ue=0,me=0,Q=new w,he=(e,t)=>(m.updateWorldMatrix(!0,!1),t.set(e*3.12,1.62,-1.05).applyMatrix4(m.matrixWorld));return(()=>{for(let e=0;e<2;e++)he(e===0?-1:1,Q),ae[e].forEach((e,t)=>{e.x=Q.x,e.y=Q.y,e.z=Q.z+t*.01,e.a=0})})(),{grupo:c,listo:te,estelas:L,poner:x.poner,actualizar:(e,t)=>{se+=e;let r=n?.5:1,i=d.clamp(-(t.vx*.085+t.giro*.75),-.84,.84)*r+Math.sin(se*1.3)*.022*r,a=d.clamp(t.vy*.062,-.28,.28)*r+Math.sin(se*1.9+1)*.012*r,o=e>.024?2:1,s=e/o;for(let e=0;e<o;e++)z+=((i-R)*46-z*9)*s,R+=z*s,B+=((a-oe)*42-B*9.5)*s,oe+=B*s;V+=(d.clamp(-t.vx*.024,-.24,.24)*r-V)*(1-Math.exp(-6*e)),m.rotation.set(oe,V,R,`YXZ`),m.position.y=Math.sin(se*1.7)*.07*r;let l=0;if(f.position.set(0,0,0),f.rotation.set(0,0,0),U>0){U=Math.max(0,U-e);let t=1-U/de;l=n?Math.sin(t*Math.PI*2)*.3:-q*Math.PI*2*Z(t),f.position.y=Math.sin(t*Math.PI)*(n?.15:.55)}if(J>0){J=Math.max(0,J-e);let t=1-J/fe,n=Math.PI*2*Z(t);f.position.y+=pe*(1-Math.cos(n)),f.position.z=-4*Math.sin(n),f.rotation.x=n}f.rotation.z=l,ue+=(6+t.vel*2.4+(t.turbo?14:0))*e,g.rotation.z=ue;let u=d.clamp((t.vel-4)/8,0,1);b.material.opacity=.05+u*.16,b.visible=t.vel>2,v.rotation.y=d.clamp(t.vx*.05,-.4,.4),y.rotation.x=d.clamp(-t.vy*.07,-.4,.4),x.actualizar(e,{vel:Math.min(6,t.vel*.3),giro:d.clamp(-R*1.3,-1,1),enAire:U>0||J>0,lazo:`guardado`,cabeceo:oe*.3}),me+=(d.clamp(t.vx*.09,-.9,.9)-me)*(1-Math.exp(-3.2*e));let p=.25+Math.min(1,t.vel/15)*.75;for(let e=0;e<=Y;e++){let t=e/Y,n=Math.sin(se*9.5-e*.62)*.15*t*r,i=.12*t+n*.8-me*t*t*.9,a=(p-1)*1.1*t+Math.sin(se*7.2-e*.5+1.2)*.12*t*r+t*.24,o=.1+e*.145*p,s=.15*(1-.18*t),c=Math.sin(se*5.5-e*.45)*.5*t+.35,l=Math.cos(c)*s,u=Math.sin(c)*s,d=e*6;C[d]=i-l,C[d+1]=a-u,C[d+2]=o,C[d+3]=i+l,C[d+4]=a+u,C[d+5]=o}k.needsUpdate=!0,c.updateWorldMatrix(!0,!1);let h=J>0||U>0||t.turbo?1:d.clamp((Math.abs(R)-.3)*3,0,1);for(let e=0;e<2;e++){let n=ae[e];for(let e of n)e.z+=t.avance;if(n[1].z-n[0].z>.75){let e=n.pop();n.unshift(e)}he(e===0?-1:1,Q),n[0].x=Q.x,n[0].y=Q.y,n[0].z=Q.z,n[0].a=h;for(let t=0;t<X;t++){let r=n[t],i=t/25,a=.045+i*.09,o=(e*X+t)*2;P[o*3]=r.x-a,P[o*3+1]=r.y-a,P[o*3+2]=r.z,P[o*3+3]=r.x+a,P[o*3+4]=r.y+a,P[o*3+5]=r.z;let s=r.a*(1-i)*(1-i)*.75;ne[o*4+3]=s,ne[o*4+7]=s}}I.needsUpdate=!0,ie.needsUpdate=!0},voltereta:e=>{U>0||J>0||(q=e,U=de)},rizo:()=>{n?U=de:J=fe},celebrar:x.celebrar,animar:x.animar,get enVoltereta(){return U>0},get enRizo(){return J>0},get ladeo(){return R},puntaAla:he,disponer:()=>{ee=!1,x.disponer();for(let e of r)e.dispose()}}}var Q=6,he=9,ge=new a(`#fff3d6`),_e=new a(`#8d9aa3`),ve=new w(0,0,1);function ye(t){let{camino:n,calmado:r}=t,o=new j,s=[],c=e=>(s.push(e),e),l=c(G(n)),u=c(G(n,{roughness:.6,side:2})),p=u.onBeforeCompile,m=u.customProgramCacheKey;u.customProgramCacheKey=()=>`${m.call(u)}|gajos`,u.onBeforeCompile=(e,t)=>{p.call(u,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        diffuseColor.rgb *= 0.92 + 0.22 * smoothstep(3.0, 7.5, vLocalG.y);`)};let h=null,g=null,_=null,v=new x(new Float32Array(27).fill(1),3),y=(e,t,r,i)=>{let a=new E(e,t,r);return a.instanceMatrix.setUsage(N),a.frustumCulled=!1,a.castShadow=i,i&&(a.customDepthMaterial=n.sombra),o.add(a),a},b=!0,ee=K(W).then(e=>{if(!b)return;let t=e.get(`globo_tela`),n=e.get(`globo_canasta`),r=e.get(`aro_flores`);if(t){let e=c(t.clone());e.setAttribute(`aTono`,v),h=y(e,u,he,!1)}n&&(g=y(n,l,he,!1)),r&&(_=y(r,l,3,!1))}),te=J(t.aniso),C=c(new e(1,1)),T=te.materiales.map(e=>{let t=new j,n=new i(C,e);n.renderOrder=12;let r=new i(C,te.equis);return r.renderOrder=13,r.visible=!1,t.add(n,r),t.visible=!1,o.add(t),{raiz:t,hoja:n,equis:r,escala:1,sopla:0}}),D=Array.from({length:he},()=>({x:0,y:0,ad:0,esc:1,aro:1,estado:`oculto`,t:0,mece:0})),O=!1,k=.69,A=24,M=null,P=null,ne=0,F=[],I=0,ie=null,L=e=>O?{x:(e-1)*6.3,y:e===1?10.2:8.4,e:.68}:{x:(e-1)*10,y:e===1?9.6:8.7,e:1},ae=()=>O?5.9:7.1,R=()=>{for(let e=0;e<3;e++){let t=new a(re[e]);F.includes(e)&&t.lerp(_e,.78),t.lerp(ge,.08).toArray(v.array,e*3)}v.needsUpdate=!0};R();let z=new f,oe=new w,B=new S,V=new w,se=new f().makeScale(0,0,0),H=new w,U=new w;return{grupo:o,listo:ee,poner:(e,t,n)=>{F=t,k=te.poner(e,t,n),R()},entrar:e=>{O=e,P=null,ne=0,M=null;for(let e=0;e<3;e++){let t=D[e];t.estado=`entra`,t.t=-e*.16,t.esc=L(e).e,t.aro=0,t.ad=100,T[e].sopla=0,T[e].escala=.7}},marcar:e=>{M=e},abrir:(e,t)=>{D[e].aro=t},acierto:e=>{T[e].sopla=1;let t=3+I%Q;I++;let n=D[e],r=D[t];r.estado=`desfila`,r.t=0,r.x=n.x,r.y=n.y+4,r.ad=Math.max(12,n.ad),r.esc=n.esc,new a(re[e]).lerp(ge,.08).toArray(v.array,t*3),v.needsUpdate=!0;for(let t=0;t<3;t++)t!==e&&D[t].estado!==`oculto`&&(D[t].estado=`sale`,D[t].t=0);M=null},error:e=>{D[e].estado=`no`,D[e].t=0,P=null,ne=0,D[e].aro=0,M=null},salir:()=>{for(let e=0;e<3;e++)D[e].estado!==`oculto`&&(D[e].estado=`oculto`);P=null,ne=0},acompanar:(e,t,n)=>{A=e,P=t,ne=n},centro:(e,t)=>t.set(D[e].x,D[e].y,D[e].ad),tope:()=>{let e=ae()*k*.5;return L(1).y+Math.max(e,O?2.6:3.4)+.4},enPantalla:(e,t,r,i)=>{for(let a=0;a<3;a++){let o=D[a];if(o.estado===`oculto`||o.estado===`sale`){i(a,0,0,0,0);continue}let s=4.3*o.esc;if(n.aMundo(o.x-s,o.y+s,o.ad,H).project(e),n.aMundo(o.x+s,o.y-s,o.ad,U).project(e),H.z>1||U.z>1){i(a,0,0,0,0);continue}let c=(H.x+1)*.5*t,l=(U.x+1)*.5*t,u=(1-H.y)*.5*r,d=(1-U.y)*.5*r;i(a,Math.min(c,l),Math.min(u,d),Math.abs(l-c),Math.abs(d-u))}},reunir:e=>{ie=e},ocultar:()=>{for(let e of D)e.estado=`oculto`;I=0,ie=null},actualizar:(e,t,i)=>{for(let a=0;a<he;a++){let o=D[a];if(o.estado===`oculto`){h?.setMatrixAt(a,se),g?.setMatrixAt(a,se),a<3&&(_?.setMatrixAt(a,se),T[a].raiz.visible=!1);continue}o.t+=e;let s=a*1.7,c=r?.4:1,l=Math.sin(i*.9+s)*.035*c;if(a<3){let t=L(a);if(o.estado===`entra`){let e=Math.min(1,o.t/1.5),n=1-(1-e)**3;o.x=t.x*(1.7-.7*n),o.y=t.y+(1-n)*15,o.ad=A+(1-n)*74,e>=1&&(o.estado=`quieto`)}else if(o.estado===`sale`)o.y+=(6+o.t*14)*e,o.x+=Math.sign(t.x||(a===1?.4:1))*5*e,o.ad+=9*e,o.t>2.4&&(o.estado=`oculto`);else{let n=A-(P===a?ne:0);o.x+=(t.x-o.x)*(1-Math.exp(-6*e)),o.y+=(t.y-o.y)*(1-Math.exp(-6*e)),o.ad=n,o.estado===`no`&&(l+=Math.sin(o.t*11)*.13*Math.max(0,1-o.t/1.1)*c,o.t>1.2&&(o.estado=`quieto`))}o.esc+=(t.e-o.esc)*(1-Math.exp(-7*e))}else{let t=a-3,n=t%2?1:-1,r=Math.floor(t/2),i=ie===null?n*(15+r*5):(t-(Math.min(I,Q)-1)/2)*6.4,s=ie===null?17+r*3.5:11+Math.abs(i)*.18,c=ie===null?74+r*17:ie+Math.abs(i)*.3,l=1-Math.exp(-(ie===null?.9:1.5)*e);o.x+=(i-o.x)*l,o.y+=(s-o.y)*l,o.ad+=(c-o.ad)*l,o.esc+=(.95-o.esc)*l}let u=o.y+Math.sin(i*1.1+s)*.22*c,f=o.x+Math.sin(i*.7+s)*.12*c,p=a<3&&P===a?d.lerp(o.esc,1.02,o.aro):o.esc;B.setFromAxisAngle(ve,l);let m=4.15*p;if(oe.set(f-Math.sin(l)*m,u+Math.cos(l)*m,-o.ad),V.setScalar(o.esc),z.compose(oe,B,V),h?.setMatrixAt(a,z),g?.setMatrixAt(a,z),a<3){let r=M===a?1.05:1;oe.set(f,u,-o.ad),B.setFromAxisAngle(ve,l*1.4),V.setScalar(p*r),z.compose(oe,B,V),_?.setMatrixAt(a,z);let i=T[a];i.sopla>0&&(i.sopla+=e/.38,i.sopla>=2&&(i.sopla=0));let s=i.sopla>0?i.sopla-1:0,c=F.includes(a),d=(c?.9:M===a?1.1:1)*(o.estado===`sale`?.8:1);i.escala+=(d-i.escala)*(1-Math.exp(-10*e));let m=ae(),h=m*k;if(i.raiz.visible=o.ad>1.5&&s<1,i.raiz.visible){n.aMundo(f,u,o.ad-.7,H),i.raiz.position.copy(H),i.raiz.quaternion.copy(t.quaternion),i.raiz.rotateZ(c?l*2-.07:l),i.raiz.scale.setScalar(i.escala*(1+s*.9)),i.hoja.scale.set(m,h,1),i.equis.visible=c,i.equis.scale.setScalar(m*.26),i.equis.position.set(m*.46,h*.42,.03);let e=o.estado===`sale`?Math.max(0,1-o.t*1.4):1-s;te.materiales[a].opacity=e,i.equis.visible=c&&e>.5}}}h&&(h.instanceMatrix.needsUpdate=!0),g&&(g.instanceMatrix.needsUpdate=!0),_&&(_.instanceMatrix.needsUpdate=!0)},disponer:()=>{b=!1,h?.dispose(),g?.dispose(),_?.dispose(),te.disponer();for(let e of s)e.dispose()}}}function be(t){let{camino:n,relieve:o,paisaje:s,calidad:l}=t,h=new j,_=[],y=e=>(_.push(e),e),C=y(G(n)),A=l!==`baja`,P=new Map,F={};for(let e of[`arco`,`cascada`,`puente`,`cometas`,`condor`,`garzas`,`nube`,`molinetas`]){let t=new j;t.visible=!1,F[e]=t,h.add(t)}let re=(e,t,n)=>{let r=e.onBeforeCompile,i=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${i.call(e)}|${t}`,e.onBeforeCompile=(t,i)=>{r.call(e,t,i),n(t)},e},I=(e,t,n,r)=>{let i=new c(e,t,n,Math.round(e/1.2),Math.round(t/1.2),Math.round(n/1.6)),o=i.attributes.position,l=new a(s.colores.roca),d=l.clone().lerp(new a(`#efe3cc`),.38),f=new a(s.colores.pasto).lerp(new a(s.colores.pastoPunta),.35),p=new Float32Array(o.count*3),m=new a;for(let i=0;i<o.count;i++){let a=o.getX(i),s=o.getY(i),c=o.getZ(i),u=Math.sin(a*.9+s*.35+r)*.5+Math.sin(c*1.1-s*.6+r*1.7)*.4+Math.sin(s*1.9+a*1.7+r*.6)*.28,h=1-.14*Math.abs(a/e*2)**3*Math.abs(c/n*2)**3,g=1+.1*(.5-s/t);o.setXYZ(i,a*h*g+u*.42,s+(s>t*.49?u*.5:0),c*h*g+u*.55);let _=.5+.5*Math.sin(s*2.4+u*1.3);m.copy(l).lerp(d,.2+.6*_).multiplyScalar(.72+.34*(s/t+.5)),s>t*.46&&m.lerp(f,.85),m.toArray(p,i*3)}i.setAttribute(`color`,new u(p,3)),i.deleteAttribute(`uv`);let h=i.toNonIndexed();return i.dispose(),h.computeVertexNormals(),h},ie=()=>{let e=F.cascada,t=[I(15,10,9,2.1).translate(0,19,-5.4),I(19,9,11,4.4).translate(0,10.6,-4.3),I(25,8,13,7.2).translate(0,3,-2.6),I(9,13,8,9.9).translate(-11,6,-5),I(8,10,8,1.3).translate(11.5,4.4,-4)],r=y(ue(t,!1));for(let e of t)e.dispose();e.add(H(r,C,n,A));let o=[[24.3,-2.2,4.2],[24,-.2,4.4],[20,.75,4.8],[15.4,1,5.2],[15,2.1,5.8],[11,2.75,6.2],[7.4,3,6.6],[7,4.3,7.4],[3.4,5.1,8],[.1,5.5,9]],c=[],d=[],f=[],m=0;o.forEach(([e,t,n],r)=>{r&&(m+=Math.hypot(e-o[r-1][0],t-o[r-1][1]));for(let r=0;r<=8;r++){let i=r/8;c.push((i-.5)*n,e,t+.5-.7*(2*i-1)**2),d.push(i,m)}if(r)for(let e=0;e<8;e++){let t=(r-1)*9+e,n=r*9+e;f.push(t,n,t+1,n,n+1,t+1)}});let h=y(new p);h.setAttribute(`position`,new b(c,3)),h.setAttribute(`uv`,new b(d,2)),h.setIndex(f);let g=y(new T({uniforms:{...n.uniforms,uNiebla:{value:new a(s.colores.niebla)}},vertexShader:`
          ${L}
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
        `,transparent:!0,side:2})),_=new i(h,g);_.frustumCulled=!1,_.renderOrder=1,e.add(_);let v=l===`baja`?10:22,ee=U(77),x=new Float32Array(v*3),S=new Float32Array(v*2);for(let e=0;e<v;e++){let t=e%4==0?[15,2]:e%4==1?[7,4.4]:[.6,6.6];x[e*3]=(ee()-.5)*9,x[e*3+1]=t[0],x[e*3+2]=t[1]+ee()*2.4,S[e*2]=ee(),S[e*2+1]=4.5+ee()*4}let w=y(new p);w.setAttribute(`position`,new u(x,3)),w.setAttribute(`aDatos`,new u(S,2));let E=y(new T({uniforms:{...n.uniforms},vertexShader:`
          ${L}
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
        `,transparent:!0,depthWrite:!1})),D=new M(w,E);D.frustumCulled=!1,D.renderOrder=8,e.add(D);let O=y(new te(10.4,14.6,56,1,0,Math.PI)),k=y(new T({uniforms:{...n.uniforms},vertexShader:`
          ${L}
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
        `,transparent:!0,depthWrite:!1,side:2})),j=new i(O,k);j.name=`arcoiris`,j.frustumCulled=!1,j.renderOrder=9,e.add(j)},ae=l===`baja`?7:14,R=null,z=Array.from({length:ae},(e,t)=>{let n=U(300+t*17);return{x:9.6+n()*4.4,z:-8+t/ae*26+n()*2,demora:n()*.9,vx:.4+n()*1.2,vy:1.6+n()*1.6,vz:8+n()*6,fase:n()*6}}),oe=()=>{let t=new a(`#fffdf6`),i=new a(`#f0a13a`),o=[],s=(e,t)=>{let n=e.index?e.toNonIndexed():e,r=n.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)t.toArray(i,e*3);n.setAttribute(`color`,new u(i,3)),n.deleteAttribute(`uv`),o.push(n)};s(new ee(.2,10,8).scale(.8,.8,2.1),t),s(new r(new g([new w(0,.05,-.36),new w(0,.26,-.52),new w(0,.3,-.68),new w(0,.24,-.84)]),8,.055,6),t),s(new k(.035,.26,6).rotateX(-Math.PI/2).translate(0,.22,-1),i),s(new v(.016,.016,.6,5).rotateX(Math.PI/2-.12).translate(.05,-.06,.66),i),s(new v(.016,.016,.6,5).rotateX(Math.PI/2-.12).translate(-.05,-.06,.66),i);for(let n of[-1,1]){let r=new e(1.05,.46,6,1).rotateX(-Math.PI/2).translate(n*.6,.06,0),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=Math.abs(i.getX(e))/1.12;i.setZ(e,i.getZ(e)*(1-.55*t*t)+t*t*.22)}s(r,t)}let c=y(ue(o,!1));for(let e of o)e.dispose();c.computeVertexNormals();let l=new Float32Array(ae);z.forEach((e,t)=>l[t]=e.fase),c.setAttribute(`aFase`,new x(l,1));let d=y(re(G(n,{side:2,roughness:.9}),`garza`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aFase;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
            float alaG = max(0.0, abs(position.x) - 0.1);
            float bate = sin(uTiempo * 9.0 + aFase);
            transformed.y += alaG * (bate * 0.95 + 0.12) - alaG * alaG * bate * 0.25;
            transformed.x *= 1.0 - 0.16 * abs(bate) * step(0.1, abs(position.x));`)}));R=new E(c,d,ae),R.frustumCulled=!1,R.instanceMatrix.setUsage(N),F.garzas.add(R)},B=()=>{let t=l===`baja`?16:34,r=U(512),o=new e(1,1),c=y(new O);c.setIndex(o.index),c.setAttribute(`position`,o.attributes.position),c.setAttribute(`uv`,o.attributes.uv);let u=new Float32Array(t*4),d=new Float32Array(t*2);for(let e=0;e<t;e++){let n=r()*Math.PI*2,i=e%5==0?4+r()*3:9+r()*7;u[e*4]=Math.cos(n)*i,u[e*4+1]=9.5+Math.sin(n)*i*.72,u[e*4+2]=-(e/t)*46,u[e*4+3]=10+r()*9,d[e*2]=r()*6.28,d[e*2+1]=r()}c.setAttribute(`aNube`,new x(u,4)),c.setAttribute(`aExtra`,new x(d,2)),c.instanceCount=t;let f=y(new T({uniforms:{...n.uniforms,uSombra:{value:new a(s.colores.niebla).lerp(new a(`#ffffff`),.35)},uLuz:{value:new a(`#fff6e6`)}},vertexShader:`
          ${L}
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
        `,transparent:!0,depthWrite:!1})),p=new i(c,f);p.frustumCulled=!1,p.renderOrder=10,F.nube.add(p)},V=null,se={value:0},ce=null,le=[],J=null,de=new Float32Array(288),fe=[{x:6.5,y:15.5,z:3,t:2.4},{x:11.5,y:18.5,z:-7,t:2.7},{x:3.5,y:18.8,z:-13,t:2.3},{x:15,y:14.2,z:-17,t:2.6},{x:8,y:21,z:-24,t:2.8},{x:12.5,y:16.5,z:-31,t:2.4}],pe=[{x:17.5,z:0,e:1.25},{x:21.5,z:-9,e:1.5},{x:16.5,z:-19,e:1.15}],Y=new f,X=new S,Z=new w,me=new w,Q=new D,he=!0,ge=K(W).then(e=>{if(!he)return;let t=e.get(`arco_piedra`);t&&F.arco.add(H(t,C,n,A));let r=e.get(`puente_hamaca`);if(r){let e=H(r,C,n,A);e.position.y=7.4;let t=[I(6.5,8.4,6,3.3).translate(-14,3.4,0),I(6.5,8.4,6,8.1).translate(14,3.4,0)],i=y(ue(t,!1));for(let e of t)e.dispose();F.puente.add(e,H(i,C,n,A))}let i=e.get(`condor`);if(i){let e=y(re(G(n),`condor`,e=>{e.uniforms.uAla=se,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uAla;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
              float alaC = max(0.0, abs(position.x) - 0.25);
              transformed.y += alaC * alaC * uAla * 0.55 + alaC * uAla * 0.18;
              transformed.x *= 1.0 - 0.07 * abs(uAla) * step(0.25, abs(position.x));`)}));V=H(i,e,n,A),V.scale.setScalar(1.75),F.condor.add(V)}[`cometa_rombo`,`cometa_caja`,`cometa_pez`].forEach((t,r)=>{let i=e.get(t);if(i)for(let e of[r,r+3]){let t=H(i,C,n,!1);t.scale.setScalar(fe[e].t),le[e]=t,F.cometas.add(t)}});let a=y(new p),o=new u(de,3);o.setUsage(N),a.setAttribute(`position`,o),J=new ne(a,y(n.doblar(new m({color:`#fff8e6`,transparent:!0,opacity:.8})))),J.frustumCulled=!1,F.cometas.add(J);let s=e.get(`molino_viento`),c=e.get(`molineta_aspas`);if(s){let e=new E(s,C,pe.length);e.frustumCulled=!1,e.castShadow=A,e.customDepthMaterial=n.sombra,e.name=`torres`,F.molinetas.add(e)}c&&(ce=new E(c,C,pe.length),ce.frustumCulled=!1,ce.instanceMatrix.setUsage(N),F.molinetas.add(ce)),P.has(`molinetas`)&&ve(P.get(`molinetas`))});ie(),oe(),B();let _e=[0,0,0];function ve(e){let t=F.molinetas.getObjectByName(`torres`);pe.forEach((n,r)=>{_e[r]=o.altura(e.lado*n.x,e.s-n.z)-.3,Y.compose(Z.set(e.lado*n.x,_e[r],n.z),X.setFromEuler(Q.set(0,e.lado*(Math.PI*.78),0)),me.setScalar(n.e)),t?.setMatrixAt(r,Y)}),t&&(t.instanceMatrix.needsUpdate=!0)}let ye=0;return{grupo:h,listo:ge,poner:(e,t,n)=>{let r={s:t,lado:n,avisado:!1,t:0,grupo:F[e]};P.set(e,r);let i=r.grupo;if(i.position.set(0,0,0),i.rotation.set(0,0,0),e===`cascada`){let e=i.getObjectByName(`arcoiris`);return i.rotation.y=-n*.98,i.position.x=n*20.5,e&&(e.rotation.y=n*.98,e.position.set(n>0?-5.6:5.6,-.4,9.6)),{s:t,x:n*5.2,y:7.6}}if(e===`arco`)return i.position.y=-.4,{s:t,x:0,y:5.6};if(e===`puente`)return{s:t,x:0,y:3.6};if(e===`nube`)return{s:t+20,x:0,y:9.5};if(e===`garzas`)return{s:t,x:n*2.4,y:4.4};if(e===`cometas`)return{s:t+14,x:-n*1.5,y:9.6};if(e===`molinetas`)return ve(r),{s:t+8,x:n*4.4,y:7.8}},libre:e=>{let t=9,n=P.get(`arco`);n&&(t=Math.min(t,4.2+4.8*q(5,30,Math.abs(n.s-e))));let r=P.get(`puente`);return r&&(t=Math.min(t,6.4+2.6*q(5,26,Math.abs(r.s-e)))),t},actualizar:(e,t,n,r,i)=>{let a=0;for(let[s,c]of P){let l=c.s-t,u=s===`nube`?-58:s===`cometas`||s===`molinetas`?-52:-40;if(c.grupo.visible=l<188&&l>u,!c.grupo.visible){l<=u&&P.delete(s);continue}c.grupo.position.z=-l;let f=s===`condor`?40:s===`garzas`?34:s===`cascada`?46:12;if(!c.avisado&&l<f&&(c.avisado=!0,i(s)),c.avisado&&(c.t+=e),s===`condor`&&V){c.grupo.position.z=0;let t=q(0,2.2,c.t),i=q(7.6,11,c.t),a=c.lado,o=r.x+a*5.6,l=d.lerp(a*30,o,t)+i*a*34,u=d.lerp(25,r.y+1.1+Math.sin(n*.9)*.5,t)+i*12,f=d.lerp(-72,-3.2,t)-i*30,p=(l-V.position.x)/Math.max(e,.001);V.position.set(l,u,f),V.rotation.set(0,d.clamp(-p*.03,-.8,.8)+a*.12*(1-i),d.clamp(-p*.045,-.75,.75),`YXZ`),se.value=Math.sin(n*2.1)*.45*(.35+.65*Math.max(0,Math.sin(n*.55)))+.3,V.visible=c.avisado,c.t>11.4&&P.delete(s),c.grupo.visible=c.t<=11.4}else if(s===`garzas`&&R){for(let e=0;e<ae;e++){let t=z[e],n=Math.max(0,c.t-t.demora),r=o.altura(c.lado*t.x,c.s-t.z)+.35,i=n*t.vy+Math.min(n,1.5)*.7;Z.set(c.lado*(t.x-n*t.vx*2.2),r+i,t.z-n*t.vz);let a=c.lado*Math.min(1,n*.5)*.35;Y.compose(Z,X.setFromEuler(Q.set(n>0?.18:0,a,a*.6)),me.setScalar(1.35)),R.setMatrixAt(e,Y)}R.instanceMatrix.needsUpdate=!0}else if(s===`nube`){let e=-l;a=q(-4,12,e)*(1-q(34,48,e))}else if(s===`cometas`){for(let e=0;e<fe.length;e++){let t=le[e],r=fe[e],i=n*(.9+e*.11)+e*2.1,a=c.lado*r.x+Math.sin(i)*1.3,s=r.y+Math.cos(i*1.3)*.9;t&&(t.position.set(a,s,r.z),t.rotation.set(Math.sin(i*1.7)*.12,Math.PI+c.lado*.4+Math.sin(i*.8)*.25,Math.cos(i)*.32));let l=c.lado*(24+e%3*2.5),u=o.altura(l,c.s-(r.z+6))+1.2;for(let t=0;t<8;t++)for(let n=0;n<2;n++){let i=(t+n)/8,o=(e*8+t)*6+n*3;de[o]=a+(l-a)*i,de[o+1]=s+(u-s)*i-Math.sin(i*Math.PI)*1.8,de[o+2]=r.z+6*i}}J&&(J.geometry.attributes.position.needsUpdate=!0)}else s===`molinetas`&&ce&&(pe.forEach((e,t)=>{let r=c.lado*(Math.PI*.78);X.setFromEuler(Q.set(0,r,0)),Z.set(0,5.76,-.64).multiplyScalar(e.e).applyQuaternion(X).add(me.set(c.lado*e.x,_e[t],e.z)),X.setFromEuler(Q.set(0,r,n*(2.6+t*.5),`YXZ`)),Y.compose(Z,X,me.setScalar(e.e*1.35)),ce.setMatrixAt(t,Y)}),ce.instanceMatrix.needsUpdate=!0)}ye=a},get nube(){return ye},disponer:()=>{he=!1,R?.dispose(),ce?.dispose();for(let e of _)e.dispose()}}}var xe=9.4,Se=.78;function Ce(e,t){let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)t.toArray(r,e*3);return e.setAttribute(`color`,new u(r,3)),e.deleteAttribute(`uv`),e}function we(e,t,n=66){let i=new j;i.visible=!1;let o=U(91),s=[],l=[new a(`#c08a52`),new a(`#ad7843`),new a(`#d09c62`),new a(`#b98350`)],u=new a(`#7a5230`),d=new a(`#fff6e2`),f=(e,t,n,r,i,a=0)=>{a&&e.rotateY(a),e.translate(n,r,i);let o=e.index?e.toNonIndexed():e;s.push(Ce(o,t))},m=.92,h=Math.floor(n/m);for(let e=0;e<h;e++){let t=l[Math.floor(o()*l.length)].clone().multiplyScalar(.92+o()*.16);f(new c(xe+o()*.3,.14,.8500000000000001),t,(o()-.5)*.12,.71+(o()-.5)*.02,-e*m)}for(let e=2;e<h-2;e+=5)f(new c(.34,.03,2.2),d,0,.795,-e*m);for(let e of[-1,1]){f(new c(.22,.24,n),u,e*(xe/2-.5),.52,-n/2),f(new c(.16,.12,n),u,e*4.72,.8300000000000001,-n/2);for(let t=0;t<=n;t+=5.5)f(new v(.15,.18,2.6,8),u,e*4.82,.08000000000000007,-t),f(new ee(.19,8,6),d,e*4.82,1.42,-t)}let _=[`#e8473b`,`#ffc93c`,`#2f9be0`,`#43b36a`,`#f08bb4`,`#8a5fd0`].map(e=>new a(e)),y=(e,t,n,r,i)=>{let a=new p;a.setAttribute(`position`,new b([-.24,0,0,.24,0,0,0,-.6,0],3)),a.setAttribute(`normal`,new b([0,.4,1,0,.4,1,0,.4,1],3)),a.rotateY(r),a.translate(e,t,n),s.push(Ce(a,i))},te=(e,t,n,i)=>{let a=Math.atan2(t.x-e.x,t.z-e.z)+Math.PI/2,o=[];for(let r=0;r<=i;r++){let c=r/i,l=e.clone().lerp(t,c);l.y-=n*4*c*(1-c),o.push(l),r>0&&r<i&&y(l.x,l.y,l.z,a,_[(r+s.length)%_.length])}let c=new r(new g(o),i*2,.028,4).toNonIndexed();s.push(Ce(c,d))},x=(e,t)=>f(new v(.09,.12,5.4,8),u,e,2.6799999999999997,-t),S=5.25,C=5.28,T=t===`baja`?[4,34,62]:[4,18.5,33,47.5,62];for(let e of T)for(let t of[-1,1])x(t*S,e);for(let e=0;e<T.length-1;e++)for(let n of[-1,1])te(new w(n*S,C,-T[e]),new w(n*S,C,-T[e+1]),.9,t===`baja`?8:14);let E=ue(s,!1);for(let e of s)e.dispose();let D=G(e,{roughness:.82,side:2}),O=H(E,D,e,t!==`baja`);i.add(O);let k=null;return{grupo:i,alto:Se,largo:n,poner:e=>{k=e},actualizar:e=>{let t=k===null?999:k-e;i.visible=t>-n-22&&t<184,i.position.z=-t},disponer:()=>{E.dispose(),D.dispose()}}}var Te=.3;function Ee(t,n,r,o){let s=r.vuelo??{agua:`#2c7f92`,aguaClara:`#8fd8cf`},c=new e(27,222,14,90);c.rotateX(-Math.PI/2),c.translate(0,0,-89);let l=!0,u=()=>{},d=new Promise(e=>u=e),f=new h().load(A(`/texturas/aventura/agua.webp`),()=>l&&u(),void 0,()=>u());f.wrapS=f.wrapT=P,f.anisotropy=o===`baja`?1:4;let p={value:new w(0,9,0)},m=new T({uniforms:{...t.uniforms,uAvion:p,uTexAgua:{value:f},uAgua:{value:new a(s.agua)},uClara:{value:new a(s.aguaClara)},uCieloR:{value:new a(r.colores.cielo)},uNiebla:{value:new a(r.colores.niebla)},uSolC:{value:new a(r.colores.sol)},uSolD:{value:ae.clone()}},vertexShader:`
      ${L}
      varying vec2 vT;
      varying float vAd;
      varying vec3 vMundo;
      void main() {
        vAd = -position.z;
        vT = vec2(position.x, uS + vAd);
        vec3 w = doblar(vec3(position.x, ${Te} + 0.03 * sin(vT.y * 0.6 + uTiempo * 1.7 + position.x), position.z));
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
      ${n.glsl}
      float ola(vec2 p) { return dot(texture2D(uTexAgua, p).rgb, vec3(0.3333)); }
      void main() {
        float hondo = ${Te} - altura(vT.x, vT.y);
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
    `,transparent:!0}),g=new i(c,m);return g.frustumCulled=!1,g.renderOrder=-2,{malla:g,listo:d,nivel:Te,avion:(e,t,n)=>{p.value.set(e,t,n)},disponer:()=>{l=!1,c.dispose(),m.dispose(),f.dispose()}}}var De=48;function Oe(e){let n=new Float32Array(144).fill(0),r=new Float32Array(96),i=Array(De).fill(!1),a=new Float32Array(De).fill(-1),o=0;for(let e=0;e<De;e++)r[e*2]=2,r[e*2+1]=e*1.37;let s=new p,c=new u(n,3),l=new u(r,2);l.setUsage(N),s.setAttribute(`position`,c),s.setAttribute(`aEstado`,l);let d={value:new t},f={value:700},m=new T({uniforms:{...e.uniforms,uAvion:d,uAlto:f},vertexShader:`
      ${L}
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
    `,transparent:!0,depthWrite:!1}),h=new M(s,m);return h.frustumCulled=!1,h.renderOrder=7,{puntos:h,poner:e=>{for(let t of e){let e=o;o=(o+1)%De,n[e*3]=t.x,n[e*3+1]=t.y,n[e*3+2]=t.s,r[e*2]=0,i[e]=!0,a[e]=-1}c.needsUpdate=!0,l.needsUpdate=!0},recoger:(e,t,r,o,s)=>{for(let c=0;c<De;c++)!i[c]||Math.abs(n[c*3+2]-r)>2.2||Math.hypot(n[c*3]-e,n[c*3+1]-t)>o||(i[c]=!1,a[c]=0,s(n[c*3],n[c*3+1]))},actualizar:(e,t,n,i)=>{d.value.set(t,n+.4),f.value=i;let o=!1;for(let t=0;t<De;t++)a[t]<0||(a[t]+=e/.42,r[t*2]=a[t]>=1?2:a[t],a[t]>=1&&(a[t]=-1),o=!0);o&&(l.needsUpdate=!0)},disponer:()=>{s.dispose(),m.dispose()}}}var ke=7,Ae=88,$=1.75,je=40;function Me(e,t,n,r,i,a){let o=U(r*977+13),s=o()>.5?1:-1,c=i===0?1.1+o()*.4:1.5+o()*.7,l=i===0?4.6:6.4,u=Math.PI*2*c/t,f=o()*Math.PI*2,p=u*(1.15+o()*.5),m=8+o()*1.2;return{s0:e,largo:t,x:t=>{let r=t-e,i=q(0,26,r),o=n.x*(1-i)+s*l*Math.sin(u*r)*i;return a&&(o+=(a.x-o)*Math.exp(-(((t-a.s)/17)**2))),o},y:t=>{let r=t-e,i=q(0,30,r),o=n.y*(1-i)+(m+3.3*Math.sin(p*r+f))*i;return a&&(o+=(a.y-o)*Math.exp(-(((t-a.s)/19)**2))),d.clamp(o,3.3,13)}}}function Ne(e,t){let n=new j;n.visible=!1;let r=1246,o=new Float32Array(r*3),s=new Float32Array(r),c=new Float32Array(r*3),l=[];for(let e=0;e<ke;e++)for(let t=0;t<=Ae;t++){let n=(e*89+t)*2;for(let r=0;r<2;r++)c[(n+r)*3]=r*2-1,c[(n+r)*3+1]=e,c[(n+r)*3+2]=t/Ae;t<Ae&&l.push(n,n+1,n+2,n+1,n+3,n+2)}let d=new p,f=new u(o,3),m=new u(s,1);d.setAttribute(`position`,f),d.setAttribute(`aAngulo`,m),d.setAttribute(`aDatos`,new u(c,3)),d.setIndex(l);let h={value:0},g={value:0},_=new T({uniforms:{...e.uniforms,uDentro:h,uVer:g},vertexShader:`
      ${L}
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
        float r = ${$} * (1.0 + 0.24 * sin(position.z * 0.11 + aDatos.y * 2.1 + uTiempo * 0.9));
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
    `,transparent:!0,depthWrite:!1,side:2}),v=new i(d,_);v.frustumCulled=!1,v.renderOrder=5,n.add(v);let y=t===`baja`?14:t===`media`?26:je,b=new Float32Array(y*3),ee=new Float32Array(y*2),te=new Float32Array(y*3),x=U(4711),S=[`#8fce52`,`#ffd45e`,`#ff9d6b`,`#f7a8c4`,`#c9ec7a`].map(e=>new a(e)),C=Array.from({length:y},(e,t)=>(S[t%S.length].toArray(te,t*3),ee[t*2]=x()*6.28,ee[t*2+1]=.7+x()*.6,{u:x(),r:.4+x()*1.5,a:x()*6.28,v:7+x()*6})),w=new p,E=new u(b,3);E.setUsage(N),w.setAttribute(`position`,E),w.setAttribute(`aDatos`,new u(ee,2)),w.setAttribute(`aColor`,new u(te,3));let D=new T({uniforms:{...e.uniforms,uVer:g},vertexShader:`
      ${L}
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
    `,transparent:!0,depthWrite:!1}),O=new M(w,D);O.frustumCulled=!1,O.renderOrder=6,n.add(O);let k=null,A=0;return{grupo:n,poner:e=>{if(k=e,e){for(let t=0;t<=Ae;t++){let n=e.s0+t/Ae*e.largo,r=e.x(n),i=e.y(n);for(let a=0;a<ke;a++){let c=(a*89+t)*2,l=a/ke*Math.PI*2+(n-e.s0)*(.062+a%3*.012);for(let e=0;e<2;e++)o[(c+e)*3]=r,o[(c+e)*3+1]=i,o[(c+e)*3+2]=n,s[c+e]=l}}f.needsUpdate=!0,m.needsUpdate=!0}},en:e=>k&&e>=k.s0&&e<=k.s0+k.largo?{x:k.x(e),y:k.y(e)}:null,actualizar:(e,t,r,i,a)=>{if(A+=((k?a:0)-A)*(1-Math.exp(-2.6*e)),n.visible=A>.02,g.value=A,h.value+=(i-h.value)*(1-Math.exp(-5*e)),n.visible&&k){for(let e=0;e<y;e++){let n=C[e],i=((n.u*98+r*n.v)%98+98)%98-8,a=t+i,o=a>k.s0+4&&a<k.s0+k.largo-6,s=n.a+r*1.7+a*.09;b[e*3]=o?k.x(a)+Math.cos(s)*n.r:0,b[e*3+1]=o?k.y(a)+Math.sin(s)*n.r:-40,b[e*3+2]=-i}E.needsUpdate=!0}},disponer:()=>{d.dispose(),_.dispose(),w.dispose(),D.dispose()}}}var Pe=9,Fe=17,Ie=25,Le=10,Re=3,ze=112,Be=4.5,Ve=1.61,He=[`avioneta`,`viento`,`pajaros`,`quebrada`,`aguila`,`globo-inflar`,`arpa`,`aplausos`,`celebran-1`,`celebran-2`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`,`chapuzon-1`,`chapuzon-2`],Ue=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],We={valle:[`arco`,`garzas`,`cascada`,`cometas`,`puente`,`nube`,`condor`],cafetal:[`molinetas`,`cascada`,`cometas`,`puente`,`garzas`,`nube`,`arco`],paramo:[`condor`,`cascada`,`arco`,`nube`,`garzas`,`cometas`,`molinetas`]};function Ge(t,n){let{paisaje:r,datos:o,avisos:s,calmado:c}=n,u=oe(o.grado),f=se(t,{paisaje:r,calidad:n.calidad,alPerderse:s.alPerderse}),{lienzo:p,camino:m,relieve:h,particulas:g}=f,{camara:_,escena:v}=p,b=v.fog,ee=b.color.clone(),te=new a(`#f7f3ea`),x=n.calidad===`baja`?1:p.renderer.capabilities.getMaxAnisotropy(),S=Ee(m,h,r,n.calidad),C=Ne(m,n.calidad),T=Oe(m),E=be({camino:m,relieve:h,paisaje:r,calidad:n.calidad,calmado:c}),D=ye({camino:m,calidad:n.calidad,aniso:x,calmado:c}),O=we(m,n.calidad),k=me({camino:m,calidad:n.calidad,calmado:c});v.add(S.malla,C.grupo,T.puntos,E.grupo,D.grupo,O.grupo,k.grupo,k.estelas);let A=new e(4,4),j=new l({color:`#fffaf0`,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1}),M=new i(A,j);M.position.z=-.5,M.renderOrder=30,M.visible=!1,_.add(M),v.add(_);let N=V(),P=[],ne=null,F=null,I=null,ie=e=>{for(let e of P)e.detener();P=[],ne=F=I=null,e&&(ne=N.bucle(`avioneta`,.05),F=N.bucle(`viento`,.05),I=N.bucle(`quebrada`,.02),P=[ne,F,I],r.id!==`paramo`&&P.push(N.bucle(`pajaros`,.12)))},L=!0,ae=Promise.all([f.listo,S.listo,k.listo,k.poner(n.piloto),E.listo,D.listo,N.cargar(He).catch(()=>void 0)]).then(()=>void 0),R=O.alto+Ve,z=`salida`,H=0,W=0,G=0,K=0,ce=0,le=ze,J=5,ue=null,de=[],fe=0,pe=0,Y=0,X=0,Z=R,Q=0,he=0,ge=9,_e=0,ve=0,xe=0,Se=0,Ce=0,Te=9,De=0,ke=1,Ae=null,$=null,je=null,Ge=0,Ke=24,qe=0,Je=null,Ye=0,Xe=!1,Ze=0,Qe=0,$e=0,et=!1,tt=0,nt=[],rt=0,it=0,at=0,ot=R,st=50,ct=0,lt=0,ut=0,dt=0,ft=!1,pt=new w,mt=new w,ht=new w,gt=new w,_t=new w,vt=new w,yt=new w,bt=new w;O.poner(-9);let xt=1+(o.id.length*7+r.id.length*13)%50,St=U(xt*131+Math.floor(Math.random()*997)),Ct=()=>_.aspect<1,wt=()=>{let e=t.clientWidth||390,n=t.clientHeight||700;return(e<n?e*.31:Math.min(e*.22,n*.42))*p.nitidez()},Tt=()=>{ce=G,le=ze,z=`libre`,W=0,$=Ae=je=null,s.alCarril(null);let e=We[r.id]??We.valle,t=e[fe%e.length],n=St()>.5?1:-1,i=E.poner(t,G+(fe===0?96:84),n);fe++;let a=Me(G+6,214,{x:X,y:Math.max(4,Z)},Math.floor(St()*900)+1,u,i);C.poner(a);let o=u===0?14:18,c=[];for(let e=0;e<o;e++){let t=G+30+118/o*e+Math.floor(e/4)*2.4,n=e%5==4?2.3:.35,r=St()*Math.PI*2;c.push({x:d.clamp(a.x(t)+Math.cos(r)*n,-8.6,8.6),y:Math.max(3,a.y(t)+Math.sin(r)*n*.8),s:t})}T.poner(c)},Et=e=>{z=`globos`,W=0,$=Ae=je=null,de=e.probadas,Ge=0,Ke=Ct()?20:24,D.poner(e.opciones,e.probadas,wt()),D.acompanar(Ke,null,0),D.entrar(Ct()),N.sonar(`globo-inflar`,{volumen:.6})||B.sonarCampanitaAro(),s.alPuente()},Dt=e=>{$=e,Ae=e,z=`cruce`,W=0,D.marcar(e),s.alCarril(e),s.alElegir(e),N.sonar(`silbido-largo`,{volumen:.25})||B.sonarCambioCarril()},Ot=e=>{z!==`globos`||$!==null||de.includes(e)||(W<1.75?je=e:Dt(e))},kt=()=>{z!==`salida`&&z!==`despegue`&&z!==`fin`&&z!==`aterriza`&&z!==`cruce`&&z!==`pasa`&&(De>0||(De=1.1,Math.abs(Q)>.6&&(ke=Q>0?1:-1),k.voltereta(ke),B.sonarSaltoRampaRally()))},At=()=>{z!==`libre`&&z!==`anuncio`||xe<100||Se>.2||(xe=0,Se=Re,B.sonarImpulsoNitro())},jt=(e,t)=>{ve++,xe=Math.min(100,xe+9),Ce=Te<1.2?Math.min(Ue.length-1,Ce+1):0,Te=0,N.sonar(Ue[Ce],{volumen:.42,lado:d.clamp(e/Pe,-.6,.6)})||B.sonarColeccionableParamo(!0),Ce===Ue.length-1&&(Ce=0),g.confeti(e,t,.5,5,[`#fff6d8`,`#ffd45e`,`#ffffff`])},Mt=e=>{e===`condor`?N.sonar(`aguila`,{volumen:.5}):e===`arco`&&g.confeti(X,Z+1,14,18,[`#ffe9a8`,`#ffffff`,`#ffd45e`])},Nt=e=>{H+=e,W+=e,Te+=e,ge+=e,De=Math.max(0,De-e),Se=Math.max(0,Se-e);let n=Fe;n=z===`salida`||z===`fin`?0:z===`globos`||z===`vuelve`?Le:z===`cruce`?13:z===`aterriza`?et?Math.min(12,Math.sqrt(Math.max(0,5.4*(Qe+45-G)))):13.5:Se>0?Ie:Fe*(1+.22*_e),K+=(n-K)*(1-Math.exp(-(z===`despegue`?1.15:z===`aterriza`&&et?7:1.9)*e)),z===`salida`&&(K=0);let r=K*e;G+=r;let i=z===`libre`||z===`anuncio`?C.en(G):null,a=i?Math.hypot(X-i.x,Z-i.y):99,o=i?1-q(1.4,3.4,a):0;_e+=(o-_e)*(1-Math.exp(-4*e));let c=7.6+Math.sin(G*.035)*1.4;if(z===`salida`)Y=0,c=R;else if(z===`despegue`)Y+=(0-Y)*(1-Math.exp(-3*e)),c=R+q(22,66,G)*6.4;else if(z===`libre`||z===`anuncio`){if(Y+=pe*15*e,i){c=i.y;let t=q(.35,1.5,ge)*2.1+_e*.7;Y+=(i.x-Y)*(1-Math.exp(-t*e))}}else if(z===`globos`)Y+=pe*17*e,ge>1.2&&W<1.2&&(Y+=(0-Y)*(1-Math.exp(-1.6*e))),c=4.1+Math.sin(H*.8)*.25;else if(z===`cruce`||z===`pasa`){let t=$??1;D.centro(t,_t);let n=z===`pasa`?1:q(0,.85,W/1.2);Y+=(_t.x-Y)*(1-Math.exp(-(4+6*n)*e)),c=d.lerp(4.1,_t.y,n)}else if(z===`vuelve`)Y+=(X*.55-Y)*(1-Math.exp(-2*e)),c=4.1;else if(z===`aterriza`){Y+=(0-Y)*(1-Math.exp(-2.4*e));let t=Qe+9-G;if(c=R+d.clamp(t*.1,0,7.5)*(t<14?t/14:1),!et&&t<=.4){et=!0;for(let e=0;e<2;e++)g.polvo(X+(e?1:-1),O.alto+.1,0,7,`#efe2c8`);B.sonarAterrizajeRally(.5)}}else Y+=(0-Y)*(1-Math.exp(-3*e)),c=R;let l=z===`libre`||z===`anuncio`?E.libre(G+6):10.5,u=Math.min(Pe+(z===`cruce`||z===`pasa`?1.5:0),l);Math.abs(Y)>u&&(Y+=(Math.sign(Y)*u-Y)*(1-Math.exp(-9*e)));let h=X,v=Z;X+=(Y-X)*(1-Math.exp(-(z===`cruce`||z===`pasa`?7:4.6)*e));let y=z===`salida`||z===`aterriza`&&G>Qe-8||z===`fin`?9:z===`cruce`||z===`pasa`?5.5:2.2;Z+=(c-Z)*(1-Math.exp(-y*e)),e>1e-5&&(Q+=((X-h)/e-Q)*(1-Math.exp(-9*e)),he+=((Z-v)/e-he)*(1-Math.exp(-7*e))),f.actualizar(e,G,X),O.actualizar(G);let x=z===`salida`||z===`despegue`&&Z<R+.15||z===`aterriza`&&et||z===`fin`;if(k.grupo.position.set(X,Z+(x&&K>1?Math.sin(G*3.1)*.02:0),0),k.actualizar(e,{vx:x?Q*.2:Q,vy:x?0:he,vel:z===`salida`?7:z===`fin`?Math.max(0,7-$e*3):K,turbo:Se>0,giro:x?0:m.giroEn(14),avance:r}),z===`despegue`&&G>58)Tt();else if(z===`libre`&&G-ce>=le){let e=s.pedirPregunta();e?(z=`anuncio`,W=0,J=e.segundos,ue=e):(z=`aterriza`,W=0,et=!1,Qe=G+118,O.poner(Qe),C.poner(null),D.salir(),D.reunir(Qe+72-G))}else if(z===`anuncio`){if(W>=J&&ue&&(W>J+6||!B.estaHablando())){let e=ue;ue=null,Et(e)}}else if(z===`globos`){if(je!==null&&W>=1.75)Dt(je);else{let e=null,t=Ct()?3.2:5;for(let n=0;n<3;n++){if(de.includes(n))continue;D.centro(n,_t);let r=Math.abs(X-_t.x);r<t&&(t=r,e=n)}e!==Ae&&(Ae=e,D.marcar(e),s.alCarril(e))}}else if(z===`cruce`&&$!==null){let e=Math.min(1,W/1.2);Ge=(Ke-Be)*q(.12,1,e),D.abrir($,q(.2,.95,e)),D.acompanar(Ke,$,Ge),e>=1&&s.alCruzar($)}else if(z===`pasa`&&$!==null){if(Ge+=(15+W*16)*e,D.acompanar(Ke,$,Ge),!Xe&&Ge>Ke+1.5){Xe=!0,k.rizo(),Ye=1.7,D.centro($,_t);for(let e=0;e<4;e++){let t=e/4*Math.PI*2;g.confeti(_t.x+Math.cos(t)*3.4,_t.y+Math.sin(t)*3.4,1.5,9,[`#ff9ec4`,`#fff2b0`,`#ffffff`,re[$]])}}Ge>Ke+17&&(D.salir(),Tt())}else if(z===`vuelve`){let e=q(0,.95,W);Ge=(Ke-Be)*(1-e),D.acompanar(Ke,$,Ge),W>=1&&(z=`globos`,W=2,$=Ae=null,Ge=0,D.acompanar(Ke,null,0),s.alPuente())}else if(z===`aterriza`){if(D.reunir(Qe+74-G),et&&K<.9){z=`fin`,W=0,$e=0,k.celebrar();for(let e=0;e<6;e++)g.confeti((e-2.5)*3,Z+5,5+e%3*3,16,[`#ffd23f`,...re,`#7ddc6f`,`#ff9ec4`]);N.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.7}),N.sonar(`aplausos`,{volumen:.6})||B.sonarMisionCompleta(),s.alMeta()}}else z===`fin`&&($e+=e,Math.random()<e*.6&&k.celebrar(),Math.random()<e*1.2&&g.confeti((Math.random()-.5)*14,Z+6,6+Math.random()*8,14,[`#ffd23f`,...re,`#7ddc6f`]));if(Ye>0||k.enVoltereta){Ye=Math.max(0,Ye-e);for(let e of[-1,1])k.puntaAla(e,vt),g.polvo(vt.x,vt.y,-vt.z,1,Ye>0&&Je?Je:`#ffffff`)}else Je=null;z!==`salida`&&z!==`fin`&&T.recoger(X,Z+.3,G,k.enVoltereta?3.9:2.5,jt),T.actualizar(e,X,Z,p.renderer.domElement.height),C.actualizar(e,G,H,_e,z===`libre`?1:z===`anuncio`?.7:0),E.actualizar(e,G,H,{x:X,y:Z},Mt);let w=x?0:1-q(2.9,5,Z),A=O.grupo.visible&&O.grupo.position.z<14&&O.grupo.position.z>-4&&Z<6;S.avion(X,Z,A?0:w),dt-=e,w>.45&&!A&&K>8&&(Math.random()<e*16&&g.salpicar(X+(Math.random()-.5)*1.6,S.nivel,-1.6,2,[`#ffffff`,`#d5f4fb`]),dt<=0&&(dt=4+Math.random()*3,N.sonar(`chapuzon-1`,{volumen:.16,tono:1.25})));let P=E.nube;if(M.visible=P>.01,j.opacity=P*.62,b.near=d.lerp(60,6,P),b.far=d.lerp(240,64,P),b.color.copy(ee).lerp(te,P),Pt(e),D.actualizar(e,_,H),z===`globos`&&$===null&&nt.length>0)D.enPantalla(_,t.clientWidth,t.clientHeight,(e,t,n,r,i)=>{let a=nt[e];a&&(a.style.display=r>=48&&!de.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)});else for(let e of nt)e&&(e.style.display=`none`);ne?.volumen(z===`fin`?Math.max(0,.05-$e*.03):.05+Math.min(1,K/20)*.05),ne?.tono(.82+Math.min(1.4,K/20)*.26+d.clamp(he*.02,-.06,.08)),F?.volumen(.04+_e*.2+(Se>0?.12:0)),I?.volumen(.015+w*.16),N.actualizar(),B.actualizarMusicaAmbiente(B.estaHablando(),+(z===`aterriza`),Se>0),ut+=e,ut>.12&&(ut=0,(z===`globos`||z===`cruce`)&&(rt=s.tapado()),s.alMarcador({turbo:Math.round(xe),enTurbo:Se>0,gotas:ve,tramo:z===`libre`?Math.min(1,(G-ce)/Math.max(1,le))*.5:z===`anuncio`?.5+Math.min(.4,W/Math.max(1,J)*.4):z===`despegue`||z===`salida`?0:.95,iman:!1,burbuja:!1}))},Pt=e=>{let n=Ct(),r=_.aspect>1.95,i=z===`globos`||z===`cruce`||z===`vuelve`;it+=(+!!i-it)*(1-Math.exp(-(i?2.6:2)*e));let a=it*it*(3-2*it),o=z===`salida`||z===`fin`||z===`aterriza`&&et,s=Xe&&k.enRizo&&!c?1:0;Ze+=(s-Ze)*(1-Math.exp(-(s?4.2:2.4)*e));let l=n?63:55,u=d.lerp(l+(Se>0&&!c?9:0),n?61:r?31:36,a);st+=(u-st)*(1-Math.exp(-3.2*e)),Math.abs(_.fov-st)>.03&&(_.fov=st,_.updateProjectionMatrix());let f=d.lerp(n?.86:.72,$===null?n?.3:.2:.6,a),p=X*f+(c?0:m.giroEn(24)*2.4*(1-a));at+=(p-at)*(1-Math.exp(-5.5*e)),ot+=(Z-ot)*(1-Math.exp(-(i?4:3.4)*e));let h=d.lerp(o?n?15:10.5:n?16.5:11,n||r?17:14,a),g=d.lerp(o?2.6:n?3.6:2.7,n?3.6:2.6,a),v=Math.max(2.2,ot+g);if(m.aMundo(at,v,-h,pt),Ze>.01&&(m.aMundo(X+(X>0?-1:1)*(n?13:11),Z+3.4,n?-11:-6.5,ht),pt.lerp(ht,Ze)),tt=z===`fin`||z===`aterriza`&&et&&K<6?Math.min(1,tt+e/(c?.01:2.7)):0,tt>0){let e=d.lerp(Math.PI,.44,q(0,1,tt)),t=n?11.5:7.8;m.aMundo(X+Math.sin(e)*3.9,d.lerp(v,Z+1.5,q(0,1,tt)),Math.cos(e)*d.lerp(h,t,q(0,.6,tt)),pt)}if(_.position.copy(pt),i){let r=t.clientHeight||700,i=Math.max(rt+(n?26:12),r*(n?.3:.2)),a=Math.atan((1-2*i/r)*Math.tan(d.degToRad(_.fov*.5))),o=Math.atan((D.tope()-v)/(h+Ke));ct+=(d.clamp(Math.tan(o-a),-.3,.22)-ct)*(1-Math.exp(-5*e))}let y=d.lerp(16,Ke,a),b=d.lerp(ot+(n?.4:.9)+he*.1,v+ct*(h+y),a);if(m.aMundo(at*(1-a*.75),b,y,mt),Ze>.01&&(m.aMundo(X,Z+3.6,0,ht),mt.lerp(ht,Ze)),tt>0&&mt.lerp(m.aMundo(X,Z+.75,0,ht),q(0,.3,tt)),_.lookAt(mt),lt+=((c||o?0:k.ladeo*.32*(1-a))-lt)*(1-Math.exp(-5*e)),_.rotateZ(lt),_.updateMatrixWorld(),tt===0&&Ze<.3){m.aMundo(X,Z,0,ht).project(_);let e=n?.42:.66,t=Math.abs(ht.x)-e;if(t>0){gt.setFromMatrixColumn(_.matrixWorld,0);let e=Math.tan(d.degToRad(_.fov*.5))*_.aspect*h;_.position.addScaledVector(gt,Math.sign(ht.x)*t*e),_.updateMatrixWorld()}}};Nt(1/60),p.iniciar(Nt);let Ft=e=>{ie(e),e?B.iniciarMusicaAmbiente(`alegre`):B.detenerMusicaAmbiente()},It=()=>{document.hidden?Ft(!1):L&&z!==`fin`&&!ft&&Ft(!0)};return document.addEventListener(`visibilitychange`,It),{lista:ae,escena:v,correr:()=>{z===`salida`&&(z=`despegue`,W=0,B.sonarSalidaRally(!0))},arrastrar:e=>{if(z!==`libre`&&z!==`anuncio`&&z!==`globos`)return;ge=0;let n=E.libre(G+6);Y=d.clamp(Y+e*Pe*2/(.56*Math.min(t.clientWidth||390,560)),-n,n)},girar:e=>{pe=d.clamp(e,-1,1),Math.abs(pe)>.05&&(ge=0)},saltar:kt,turbo:At,elegir:Ot,ponerBotones:e=>{nt=e},confirmar:()=>z!==`globos`||$!==null||Ae===null?!1:(Ot(Ae),!0),acierto:()=>{let e=$??1;qe++,xe=Math.min(100,xe+20),z=`pasa`,W=0,Xe=!1,Je=re[e],D.acierto(e),k.celebrar(),N.sonar(`arpa`,{volumen:.6})||B.sonarAciertoGota(),N.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.4}),s.alCarril(null)},error:e=>{let t=$??0;de=e.probadas,z=`vuelve`,W=0,D.error(t),D.poner(e.opciones,e.probadas,wt()),k.animar(),s.alCarril(null),N.sonar(`globo-inflar`,{volumen:.35,tono:.7})||B.sonarReboteSuaveRally()},pausar:e=>{ft=e,p.pausar(e),ie(!e)},sonar:Ft,gotas:()=>ve,fotos:()=>{k.celebrar();for(let e=0;e<24;e++)Nt(1/60);let e=new y(38,_.aspect,.1,420),n=_.aspect<1?1.5/_.aspect:1;m.aMundo(X+4.4*n,Z+1.9+.5*n,6.6*n,yt),m.aMundo(X,Z+.75,0,bt),e.position.copy(yt),e.lookAt(bt);let r=p.copiar(560,270,e),i=t.clientWidth||390,a=t.clientHeight||700;return{carroYAmigo:r,vidrio:p.copiar(48,Math.max(24,Math.round(48*a/i)))}},adelantar:e=>{for(let t=0;t<e*60;t++)Nt(1/60)},estado:()=>({fase:z,x:X,y:Z,distancia:G,vel:K,dentro:_e,carga:xe,turbo:Se>0,semillas:ve,reunidos:qe,marcada:Ae,tramos:fe,calidad:p.calidad(),dibujos:p.renderer.info.render.calls,triangulos:p.renderer.info.render.triangles}),disponer:()=>{L=!1,document.removeEventListener(`visibilitychange`,It),Ft(!1),N.disponer(),S.disponer(),C.disponer(),T.disponer(),E.disponer(),D.disponer(),O.disponer(),k.disponer(),A.dispose(),j.dispose(),f.disponer()}}}var Ke=/^\d+ ?[+−×÷-] ?\d+ = \?$/;function qe(e,t){if(t)return;let n=e.consigna.texto.trim();return Ke.test(e.textoCorto)&&/^¿Cuánto es /.test(n)?`¿Cuánto es ${e.textoCorto.replace(` - `,` − `).replace(` = ?`,``)}?`:/[.?!]$/.test(n)?n:`${n}.`}function Je(e,t){let n=!t&&!Ke.test(e.textoCorto),r=e.opciones.map(e=>({id:e.id,etiqueta:e.etiqueta,esCorrecta:e.esCorrecta,soloVisual:e.soloVisual,cantidadPuntos:e.cantidadPuntos,dibujo:e.dibujo,formaGeometrica:e.figura,colorHex:e.colorHex,enIngles:t||void 0,vozOpcion:e.vozOpcion,apoyo:e.gruposVisuales?{grupos:e.gruposVisuales.grupos,porGrupo:e.gruposVisuales.porGrupo}:n&&!e.soloVisual&&e.cantidadPuntos?{grupos:1,porGrupo:e.cantidadPuntos}:void 0}));return{id:e.id,consigna:e.consigna,pistaReintento:e.pistaReintento,pista2:e.pista2,textoPregunta:qe(e,t),textoCorto:e.textoCorto.replace(` - `,` − `),textoCortoIngles:t||void 0,pistaVisual:e.pistaVisual,ilustracionApoyo:e.ilustracionApoyo===`avion_papel`?void 0:e.ilustracionApoyo,opciones:r}}function Ye(e){let t=e.area===`ingles`;return{id:e.id,grado:e.grado,area:e.area,periodo:e.periodo,preguntas:e.preguntas.map(e=>Je(e,t))}}var Xe=C(),Ze=ie({motor:`vuelo_aros`,marca:`vuelo`,llave:`cuaderno_goma_vuelo_v2`,paisajes:R.map(e=>z(e.id)),paisajeInicial:e=>e===`paramo_santurban`?`paramo`:e===`valle_rio`?`cafetal`:`valle`,crear:Ge,preguntas:Ye,acciones:{confirmar:{texto:`Cruzar`,Icono:F,color:`#d97706`},saltar:{texto:`Pirueta`,Icono:n,color:`#8a4fd3`},turbo:{texto:`Turbo`,Icono:I,color:`#c74a06`}},Icono:({className:e=`h-6 w-6`})=>(0,Xe.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,Xe.jsx)(`g`,{stroke:`#a9682f`,strokeWidth:`1.7`,strokeLinecap:`round`,children:(0,Xe.jsx)(`path`,{d:`M14 15 L4.5 9.5 M14 15 L8 4.6 M14 15 L14 2.8 M14 15 L20 4.6 M14 15 L23.5 9.5`})}),(0,Xe.jsxs)(`g`,{fill:`#ffc93c`,stroke:`#a9682f`,strokeWidth:`1`,children:[(0,Xe.jsx)(`circle`,{cx:`4.2`,cy:`9.2`,r:`1.9`}),(0,Xe.jsx)(`circle`,{cx:`7.8`,cy:`4.2`,r:`1.9`}),(0,Xe.jsx)(`circle`,{cx:`14`,cy:`2.8`,r:`1.9`}),(0,Xe.jsx)(`circle`,{cx:`20.2`,cy:`4.2`,r:`1.9`}),(0,Xe.jsx)(`circle`,{cx:`23.8`,cy:`9.2`,r:`1.9`})]}),(0,Xe.jsx)(`path`,{d:`M14 14 V22`,stroke:`#a9682f`,strokeWidth:`2.2`,strokeLinecap:`round`}),(0,Xe.jsx)(`path`,{d:`M14 20 C16.4 21.6 16.2 25 14 26.4 C11.8 25 11.6 21.6 14 20 Z`,fill:`#8a5122`})]}),textos:{titulo:`La avioneta`,lugar:`Escoge el paisaje`,empezar:`¡A volar!`,preparando:`Preparando el vuelo…`,dedo:`Desliza el dedo para mover la avioneta y toca Pirueta`,teclado:`Muévete con las flechas y haz piruetas con Espacio`,toca:`Toca el globo con tu respuesta.`,otroPaisaje:`Otro paisaje`,llegada:`¡Aterrizaste!`,foto:`Tu amigo celebra junto a la avioneta`,premio:[`globo`,`globos`],recurso:[`semilla`,`semillas`]}});export{Ze as MotorVuelo};