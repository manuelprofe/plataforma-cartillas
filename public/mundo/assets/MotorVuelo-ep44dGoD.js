import{Ct as e,En as t,Ft as n,H as r,Hn as i,Ht as a,I as o,It as s,J as c,K as l,L as u,Lt as d,Mn as f,Nt as p,On as m,Qt as h,R as g,Tt as _,U as v,Wi as y,X as b,an as x,ct as S,dn as C,en as w,fn as T,hn as E,ht as D,jn as O,lr as k,mt as A,nn as j,nt as ee,or as M,ot as N,pt as P,rt as F,xn as te}from"./index-B_5fLIrw.js";import{D as I,t as ne}from"./puertasPista-JupIeXQO.js";import{t as L}from"./wind-3Uk0R0j-.js";import{t as re}from"./MotorAventura-BneOYIJa.js";import{i as R,n as ie,s as z,u as B}from"./particulas-CfQrm3Jw.js";import{i as ae}from"./preguntasCarrera-JOwSHlTY.js";import{t as V}from"./audioJuego-7RZgzuLI.js";import{t as H}from"./sonidosReales-DqvEXqd2.js";import{t as oe}from"./escenario-DFJ1bdTH.js";import{a as U,i as W,n as G,o as K,r as se,s as q}from"./piezas-DYsFpoZo.js";import{t as ce}from"./esqueleto-D8R8BSCI.js";import{t as le}from"./jinete-MZ-I2lyN.js";import{t as J}from"./carteles-BmfU4E0p.js";import{t as ue}from"./BufferGeometryUtils-Cv_Ki6SS.js";y();var de=.85,fe=1.75,pe=4,Y=14,X=26,Z=e=>e*e*(3-2*e);function me(e){let{camino:t}=e,n=e.calmado??!1,r=[],i=e=>(r.push(e),e),o=new S,c=new S,m=new S;o.add(c),c.add(m);let h=i(K(t,{roughness:.46,metalness:.05})),_=new S;_.position.set(0,.1,-2.6);let y=new S;y.position.set(0,.74,2.28);let b=new S;b.position.set(0,.32,2.17),m.add(_,y,b);let x=new s(i(new v(.9,28)),i(t.doblar(new d({color:`#fff3d8`,transparent:!0,opacity:0,depthWrite:!1,side:2}))));x.position.set(0,.1,-2.66),x.frustumCulled=!1,x.renderOrder=3,m.add(x);let C=!0,w=se(G).then(n=>{if(!C)return;let r=(r,i)=>{let a=n.get(r);a&&i.add(U(a,h,t,e.calidad!==`baja`))};r(`avioneta`,m),r(`avioneta_helice`,_),r(`avioneta_timon`,y),r(`avioneta_elevador`,b)}),T=le({camino:t,calidad:e.calidad,calmado:n,gorro:`aviador`});T.grupo.position.set(0,.56,.26),T.grupo.scale.setScalar(1.22),m.add(T.grupo);let E=i(new g),D=new Float32Array(90),O=new Float32Array(90),k=[],A=new l(`#d9362b`),j=new l(`#fff0cf`);for(let e=0;e<=Y;e++){let t=e%4==3?j:A;for(let n=0;n<2;n++)t.toArray(O,(e*2+n)*3);if(e<Y){let t=e*2;k.push(t,t+2,t+1,t+1,t+2,t+3)}}let M=new u(D,3);M.setUsage(ee),E.setAttribute(`position`,M),E.setAttribute(`normal`,new u(new Float32Array(90).fill(0).map((e,t)=>+(t%3==1)),3)),E.setAttribute(`color`,new u(O,3)),E.setIndex(k);let N=i(ce(new a({vertexColors:!0,roughness:.82,side:2}),t)),P=U(E,N,t,e.calidad===`alta`);P.position.set(0,.98,.44),m.add(P);let F=new Float32Array(312),te=new Float32Array(416).fill(1),I=[];for(let e=0;e<2;e++)for(let t=0;t<25;t++){let n=(e*X+t)*2;I.push(n,n+1,n+2,n+1,n+3,n+2)}let ne=i(new g),L=new u(F,3),re=new u(te,4);L.setUsage(ee),re.setUsage(ee),ne.setAttribute(`position`,L),ne.setAttribute(`color`,re),ne.setIndex(I);let R=new s(ne,i(t.doblar(new d({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,fog:!1}))));R.frustumCulled=!1,R.renderOrder=4;let ie=[0,1].map(()=>Array.from({length:X},()=>({x:0,y:0,z:0,a:0}))),z=0,B=0,ae=0,V=0,H=0,oe=0,W=0,q=1,J=0,ue=0,me=0,Q=new f,he=(e,t)=>(m.updateWorldMatrix(!0,!1),t.set(e*3.12,1.62,-1.05).applyMatrix4(m.matrixWorld));return(()=>{for(let e=0;e<2;e++)he(e===0?-1:1,Q),ie[e].forEach((e,t)=>{e.x=Q.x,e.y=Q.y,e.z=Q.z+t*.01,e.a=0})})(),{grupo:o,listo:w,estelas:R,poner:T.poner,actualizar:(e,t)=>{oe+=e;let r=n?.5:1,i=p.clamp(-(t.vx*.085+t.giro*.75),-.84,.84)*r+Math.sin(oe*1.3)*.022*r,a=p.clamp(t.vy*.062,-.28,.28)*r+Math.sin(oe*1.9+1)*.012*r,s=e>.024?2:1,l=e/s;for(let e=0;e<s;e++)B+=((i-z)*46-B*9)*l,z+=B*l,V+=((a-ae)*42-V*9.5)*l,ae+=V*l;H+=(p.clamp(-t.vx*.024,-.24,.24)*r-H)*(1-Math.exp(-6*e)),m.rotation.set(ae,H,z,`YXZ`),m.position.y=Math.sin(oe*1.7)*.07*r;let u=0;if(c.position.set(0,0,0),c.rotation.set(0,0,0),W>0){W=Math.max(0,W-e);let t=1-W/de;u=n?Math.sin(t*Math.PI*2)*.3:-q*Math.PI*2*Z(t),c.position.y=Math.sin(t*Math.PI)*(n?.15:.55)}if(J>0){J=Math.max(0,J-e);let t=1-J/fe,n=Math.PI*2*Z(t);c.position.y+=pe*(1-Math.cos(n)),c.position.z=-4*Math.sin(n),c.rotation.x=n}c.rotation.z=u,ue+=(6+t.vel*2.4+(t.turbo?14:0))*e,_.rotation.z=ue;let d=p.clamp((t.vel-4)/8,0,1);x.material.opacity=.05+d*.16,x.visible=t.vel>2,y.rotation.y=p.clamp(t.vx*.05,-.4,.4),b.rotation.x=p.clamp(-t.vy*.07,-.4,.4),T.actualizar(e,{vel:Math.min(6,t.vel*.3),giro:p.clamp(-z*1.3,-1,1),enAire:W>0||J>0,lazo:`guardado`,cabeceo:ae*.3}),me+=(p.clamp(t.vx*.09,-.9,.9)-me)*(1-Math.exp(-3.2*e));let f=.25+Math.min(1,t.vel/15)*.75;for(let e=0;e<=Y;e++){let t=e/Y,n=Math.sin(oe*9.5-e*.62)*.15*t*r,i=.12*t+n*.8-me*t*t*.9,a=(f-1)*1.1*t+Math.sin(oe*7.2-e*.5+1.2)*.12*t*r+t*.24,o=.1+e*.145*f,s=.15*(1-.18*t),c=Math.sin(oe*5.5-e*.45)*.5*t+.35,l=Math.cos(c)*s,u=Math.sin(c)*s,d=e*6;D[d]=i-l,D[d+1]=a-u,D[d+2]=o,D[d+3]=i+l,D[d+4]=a+u,D[d+5]=o}M.needsUpdate=!0,o.updateWorldMatrix(!0,!1);let h=J>0||W>0||t.turbo?1:p.clamp((Math.abs(z)-.3)*3,0,1);for(let e=0;e<2;e++){let n=ie[e];for(let e of n)e.z+=t.avance;if(n[1].z-n[0].z>.75){let e=n.pop();n.unshift(e)}he(e===0?-1:1,Q),n[0].x=Q.x,n[0].y=Q.y,n[0].z=Q.z,n[0].a=h;for(let t=0;t<X;t++){let r=n[t],i=t/25,a=.045+i*.09,o=(e*X+t)*2;F[o*3]=r.x-a,F[o*3+1]=r.y-a,F[o*3+2]=r.z,F[o*3+3]=r.x+a,F[o*3+4]=r.y+a,F[o*3+5]=r.z;let s=r.a*(1-i)*(1-i)*.75;te[o*4+3]=s,te[o*4+7]=s}}L.needsUpdate=!0,re.needsUpdate=!0},voltereta:e=>{W>0||J>0||(q=e,W=de)},rizo:()=>{n?W=de:J=fe},celebrar:T.celebrar,animar:T.animar,get enVoltereta(){return W>0},get enRizo(){return J>0},get ladeo(){return z},puntaAla:he,disponer:()=>{C=!1,T.disponer();for(let e of r)e.dispose()}}}var Q=6,he=9,ge=new l(`#fff3d6`),_e=new l(`#8d9aa3`),ve=new f(0,0,1);function ye(e){let{camino:t,calmado:r}=e,i=new S,a=[],o=e=>(a.push(e),e),c=o(K(t)),u=o(K(t,{roughness:.6,side:2})),d=u.onBeforeCompile,m=u.customProgramCacheKey;u.customProgramCacheKey=()=>`${m.call(u)}|gajos`,u.onBeforeCompile=(e,t)=>{d.call(u,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        diffuseColor.rgb *= 0.92 + 0.22 * smoothstep(3.0, 7.5, vLocalG.y);`)};let h=null,g=null,_=null,v=new P(new Float32Array(27).fill(1),3),y=(e,n,r,a)=>{let o=new D(e,n,r);return o.instanceMatrix.setUsage(ee),o.frustumCulled=!1,o.castShadow=a,a&&(o.customDepthMaterial=t.sombra),i.add(o),o},b=!0,C=se(G).then(e=>{if(!b)return;let t=e.get(`globo_tela`),n=e.get(`globo_canasta`),r=e.get(`aro_flores`);if(t){let e=o(t.clone());e.setAttribute(`aTono`,v),h=y(e,u,he,!1)}n&&(g=y(n,c,he,!1)),r&&(_=y(r,c,3,!1))}),T=J(e.aniso),E=o(new w(1,1)),O=T.materiales.map(e=>{let t=new S,n=new s(E,e);n.renderOrder=12;let r=new s(E,T.equis);return r.renderOrder=13,r.visible=!1,t.add(n,r),t.visible=!1,i.add(t),{raiz:t,hoja:n,equis:r,escala:1,sopla:0}}),k=Array.from({length:he},()=>({x:0,y:0,ad:0,esc:1,aro:1,estado:`oculto`,t:0,mece:0})),A=!1,j=.69,M=24,N=null,F=null,te=0,I=[],L=0,re=null,R=e=>A?{x:(e-1)*6.3,y:e===1?10.2:8.4,e:.68}:{x:(e-1)*10,y:e===1?9.6:8.7,e:1},ie=()=>A?5.9:7.1,z=()=>{for(let e=0;e<3;e++){let t=new l(ne[e]);I.includes(e)&&t.lerp(_e,.78),t.lerp(ge,.08).toArray(v.array,e*3)}v.needsUpdate=!0};z();let B=new n,ae=new f,V=new x,H=new f,oe=new n().makeScale(0,0,0),U=new f,W=new f;return{grupo:i,listo:C,poner:(e,t,n)=>{I=t,j=T.poner(e,t,n),z()},entrar:e=>{A=e,F=null,te=0,N=null;for(let e=0;e<3;e++){let t=k[e];t.estado=`entra`,t.t=-e*.16,t.esc=R(e).e,t.aro=0,t.ad=100,O[e].sopla=0,O[e].escala=.7}},marcar:e=>{N=e},abrir:(e,t)=>{k[e].aro=t},acierto:e=>{O[e].sopla=1;let t=3+L%Q;L++;let n=k[e],r=k[t];r.estado=`desfila`,r.t=0,r.x=n.x,r.y=n.y+4,r.ad=Math.max(12,n.ad),r.esc=n.esc,new l(ne[e]).lerp(ge,.08).toArray(v.array,t*3),v.needsUpdate=!0;for(let t=0;t<3;t++)t!==e&&k[t].estado!==`oculto`&&(k[t].estado=`sale`,k[t].t=0);N=null},error:e=>{k[e].estado=`no`,k[e].t=0,F=null,te=0,k[e].aro=0,N=null},salir:()=>{for(let e=0;e<3;e++)k[e].estado!==`oculto`&&(k[e].estado=`oculto`);F=null,te=0},acompanar:(e,t,n)=>{M=e,F=t,te=n},centro:(e,t)=>t.set(k[e].x,k[e].y,k[e].ad),tope:()=>{let e=ie()*j*.5;return R(1).y+Math.max(e,A?2.6:3.4)+.4},enPantalla:(e,n,r,i)=>{for(let a=0;a<3;a++){let o=k[a];if(o.estado===`oculto`||o.estado===`sale`){i(a,0,0,0,0);continue}let s=4.3*o.esc;if(t.aMundo(o.x-s,o.y+s,o.ad,U).project(e),t.aMundo(o.x+s,o.y-s,o.ad,W).project(e),U.z>1||W.z>1){i(a,0,0,0,0);continue}let c=(U.x+1)*.5*n,l=(W.x+1)*.5*n,u=(1-U.y)*.5*r,d=(1-W.y)*.5*r;i(a,Math.min(c,l),Math.min(u,d),Math.abs(l-c),Math.abs(d-u))}},reunir:e=>{re=e},ocultar:()=>{for(let e of k)e.estado=`oculto`;L=0,re=null},actualizar:(e,n,i)=>{for(let a=0;a<he;a++){let o=k[a];if(o.estado===`oculto`){h?.setMatrixAt(a,oe),g?.setMatrixAt(a,oe),a<3&&(_?.setMatrixAt(a,oe),O[a].raiz.visible=!1);continue}o.t+=e;let s=a*1.7,c=r?.4:1,l=Math.sin(i*.9+s)*.035*c;if(a<3){let t=R(a);if(o.estado===`entra`){let e=Math.min(1,o.t/1.5),n=1-(1-e)**3;o.x=t.x*(1.7-.7*n),o.y=t.y+(1-n)*15,o.ad=M+(1-n)*74,e>=1&&(o.estado=`quieto`)}else if(o.estado===`sale`)o.y+=(6+o.t*14)*e,o.x+=Math.sign(t.x||(a===1?.4:1))*5*e,o.ad+=9*e,o.t>2.4&&(o.estado=`oculto`);else{let n=M-(F===a?te:0);o.x+=(t.x-o.x)*(1-Math.exp(-6*e)),o.y+=(t.y-o.y)*(1-Math.exp(-6*e)),o.ad=n,o.estado===`no`&&(l+=Math.sin(o.t*11)*.13*Math.max(0,1-o.t/1.1)*c,o.t>1.2&&(o.estado=`quieto`))}o.esc+=(t.e-o.esc)*(1-Math.exp(-7*e))}else{let t=a-3,n=t%2?1:-1,r=Math.floor(t/2),i=re===null?n*(15+r*5):(t-(Math.min(L,Q)-1)/2)*6.4,s=re===null?17+r*3.5:11+Math.abs(i)*.18,c=re===null?74+r*17:re+Math.abs(i)*.3,l=1-Math.exp(-(re===null?.9:1.5)*e);o.x+=(i-o.x)*l,o.y+=(s-o.y)*l,o.ad+=(c-o.ad)*l,o.esc+=(.95-o.esc)*l}let u=o.y+Math.sin(i*1.1+s)*.22*c,d=o.x+Math.sin(i*.7+s)*.12*c,f=a<3&&F===a?p.lerp(o.esc,1.02,o.aro):o.esc;V.setFromAxisAngle(ve,l);let m=4.15*f;if(ae.set(d-Math.sin(l)*m,u+Math.cos(l)*m,-o.ad),H.setScalar(o.esc),B.compose(ae,V,H),h?.setMatrixAt(a,B),g?.setMatrixAt(a,B),a<3){let r=N===a?1.05:1;ae.set(d,u,-o.ad),V.setFromAxisAngle(ve,l*1.4),H.setScalar(f*r),B.compose(ae,V,H),_?.setMatrixAt(a,B);let i=O[a];i.sopla>0&&(i.sopla+=e/.38,i.sopla>=2&&(i.sopla=0));let s=i.sopla>0?i.sopla-1:0,c=I.includes(a),p=(c?.9:N===a?1.1:1)*(o.estado===`sale`?.8:1);i.escala+=(p-i.escala)*(1-Math.exp(-10*e));let m=ie(),h=m*j;if(i.raiz.visible=o.ad>1.5&&s<1,i.raiz.visible){t.aMundo(d,u,o.ad-.7,U),i.raiz.position.copy(U),i.raiz.quaternion.copy(n.quaternion),i.raiz.rotateZ(c?l*2-.07:l),i.raiz.scale.setScalar(i.escala*(1+s*.9)),i.hoja.scale.set(m,h,1),i.equis.visible=c,i.equis.scale.setScalar(m*.26),i.equis.position.set(m*.46,h*.42,.03);let e=o.estado===`sale`?Math.max(0,1-o.t*1.4):1-s;T.materiales[a].opacity=e,i.equis.visible=c&&e>.5}}}h&&(h.instanceMatrix.needsUpdate=!0),g&&(g.instanceMatrix.needsUpdate=!0),_&&(_.instanceMatrix.needsUpdate=!0)},disponer:()=>{b=!1,h?.dispose(),g?.dispose(),_?.dispose(),T.disponer();for(let e of a)e.dispose()}}}function be(t){let{camino:i,relieve:a,paisaje:d,calidad:h}=t,v=new S,y=[],C=e=>(y.push(e),e),O=C(K(i)),k=h!==`baja`,M=new Map,I={};for(let e of[`arco`,`cascada`,`puente`,`cometas`,`condor`,`garzas`,`nube`,`molinetas`]){let t=new S;t.visible=!1,I[e]=t,v.add(t)}let ne=(e,t,n)=>{let r=e.onBeforeCompile,i=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${i.call(e)}|${t}`,e.onBeforeCompile=(t,i)=>{r.call(e,t,i),n(t)},e},L=(e,t,n,r)=>{let i=new o(e,t,n,Math.round(e/1.2),Math.round(t/1.2),Math.round(n/1.6)),a=i.attributes.position,s=new l(d.colores.roca),c=s.clone().lerp(new l(`#efe3cc`),.38),f=new l(d.colores.pasto).lerp(new l(d.colores.pastoPunta),.35),p=new Float32Array(a.count*3),m=new l;for(let i=0;i<a.count;i++){let o=a.getX(i),l=a.getY(i),u=a.getZ(i),d=Math.sin(o*.9+l*.35+r)*.5+Math.sin(u*1.1-l*.6+r*1.7)*.4+Math.sin(l*1.9+o*1.7+r*.6)*.28,h=1-.14*Math.abs(o/e*2)**3*Math.abs(u/n*2)**3,g=1+.1*(.5-l/t);a.setXYZ(i,o*h*g+d*.42,l+(l>t*.49?d*.5:0),u*h*g+d*.55);let _=.5+.5*Math.sin(l*2.4+d*1.3);m.copy(s).lerp(c,.2+.6*_).multiplyScalar(.72+.34*(l/t+.5)),l>t*.46&&m.lerp(f,.85),m.toArray(p,i*3)}i.setAttribute(`color`,new u(p,3)),i.deleteAttribute(`uv`);let h=i.toNonIndexed();return i.dispose(),h.computeVertexNormals(),h},re=()=>{let e=I.cascada,t=[L(15,10,9,2.1).translate(0,19,-5.4),L(19,9,11,4.4).translate(0,10.6,-4.3),L(25,8,13,7.2).translate(0,3,-2.6),L(9,13,8,9.9).translate(-11,6,-5),L(8,10,8,1.3).translate(11.5,4.4,-4)],n=C(ue(t,!1));for(let e of t)e.dispose();e.add(U(n,O,i,k));let r=[[24.3,-2.2,4.2],[24,-.2,4.4],[20,.75,4.8],[15.4,1,5.2],[15,2.1,5.8],[11,2.75,6.2],[7.4,3,6.6],[7,4.3,7.4],[3.4,5.1,8],[.1,5.5,9]],a=[],o=[],c=[],f=0;r.forEach(([e,t,n],i)=>{i&&(f+=Math.hypot(e-r[i-1][0],t-r[i-1][1]));for(let r=0;r<=8;r++){let i=r/8;a.push((i-.5)*n,e,t+.5-.7*(2*i-1)**2),o.push(i,f)}if(i)for(let e=0;e<8;e++){let t=(i-1)*9+e,n=i*9+e;c.push(t,n,t+1,n,n+1,t+1)}});let p=C(new g);p.setAttribute(`position`,new N(a,3)),p.setAttribute(`uv`,new N(o,2)),p.setIndex(c);let m=C(new E({uniforms:{...i.uniforms,uNiebla:{value:new l(d.colores.niebla)}},vertexShader:`
          ${R}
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
        `,transparent:!0,side:2})),_=new s(p,m);_.frustumCulled=!1,_.renderOrder=1,e.add(_);let v=h===`baja`?10:22,y=W(77),b=new Float32Array(v*3),x=new Float32Array(v*2);for(let e=0;e<v;e++){let t=e%4==0?[15,2]:e%4==1?[7,4.4]:[.6,6.6];b[e*3]=(y()-.5)*9,b[e*3+1]=t[0],b[e*3+2]=t[1]+y()*2.4,x[e*2]=y(),x[e*2+1]=4.5+y()*4}let S=C(new g);S.setAttribute(`position`,new u(b,3)),S.setAttribute(`aDatos`,new u(x,2));let w=C(new E({uniforms:{...i.uniforms},vertexShader:`
          ${R}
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
        `,transparent:!0,depthWrite:!1})),D=new j(S,w);D.frustumCulled=!1,D.renderOrder=8,e.add(D);let A=C(new T(10.4,14.6,56,1,0,Math.PI)),ee=C(new E({uniforms:{...i.uniforms},vertexShader:`
          ${R}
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
        `,transparent:!0,depthWrite:!1,side:2})),M=new s(A,ee);M.name=`arcoiris`,M.frustumCulled=!1,M.renderOrder=9,e.add(M)},ie=h===`baja`?7:14,z=null,B=Array.from({length:ie},(e,t)=>{let n=W(300+t*17);return{x:9.6+n()*4.4,z:-8+t/ie*26+n()*2,demora:n()*.9,vx:.4+n()*1.2,vy:1.6+n()*1.6,vz:8+n()*6,fase:n()*6}}),ae=()=>{let e=new l(`#fffdf6`),t=new l(`#f0a13a`),n=[],a=(e,t)=>{let r=e.index?e.toNonIndexed():e,i=r.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)t.toArray(a,e*3);r.setAttribute(`color`,new u(a,3)),r.deleteAttribute(`uv`),n.push(r)};a(new te(.2,10,8).scale(.8,.8,2.1),e),a(new m(new r([new f(0,.05,-.36),new f(0,.26,-.52),new f(0,.3,-.68),new f(0,.24,-.84)]),8,.055,6),e),a(new c(.035,.26,6).rotateX(-Math.PI/2).translate(0,.22,-1),t),a(new b(.016,.016,.6,5).rotateX(Math.PI/2-.12).translate(.05,-.06,.66),t),a(new b(.016,.016,.6,5).rotateX(Math.PI/2-.12).translate(-.05,-.06,.66),t);for(let t of[-1,1]){let n=new w(1.05,.46,6,1).rotateX(-Math.PI/2).translate(t*.6,.06,0),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=Math.abs(r.getX(e))/1.12;r.setZ(e,r.getZ(e)*(1-.55*t*t)+t*t*.22)}a(n,e)}let o=C(ue(n,!1));for(let e of n)e.dispose();o.computeVertexNormals();let s=new Float32Array(ie);B.forEach((e,t)=>s[t]=e.fase),o.setAttribute(`aFase`,new P(s,1));let d=C(ne(K(i,{side:2,roughness:.9}),`garza`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aFase;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
            float alaG = max(0.0, abs(position.x) - 0.1);
            float bate = sin(uTiempo * 9.0 + aFase);
            transformed.y += alaG * (bate * 0.95 + 0.12) - alaG * alaG * bate * 0.25;
            transformed.x *= 1.0 - 0.16 * abs(bate) * step(0.1, abs(position.x));`)}));z=new D(o,d,ie),z.frustumCulled=!1,z.instanceMatrix.setUsage(ee),I.garzas.add(z)},V=()=>{let e=h===`baja`?16:34,t=W(512),n=new w(1,1),r=C(new A);r.setIndex(n.index),r.setAttribute(`position`,n.attributes.position),r.setAttribute(`uv`,n.attributes.uv);let a=new Float32Array(e*4),o=new Float32Array(e*2);for(let n=0;n<e;n++){let r=t()*Math.PI*2,i=n%5==0?4+t()*3:9+t()*7;a[n*4]=Math.cos(r)*i,a[n*4+1]=9.5+Math.sin(r)*i*.72,a[n*4+2]=-(n/e)*46,a[n*4+3]=10+t()*9,o[n*2]=t()*6.28,o[n*2+1]=t()}r.setAttribute(`aNube`,new P(a,4)),r.setAttribute(`aExtra`,new P(o,2)),r.instanceCount=e;let c=C(new E({uniforms:{...i.uniforms,uSombra:{value:new l(d.colores.niebla).lerp(new l(`#ffffff`),.35)},uLuz:{value:new l(`#fff6e6`)}},vertexShader:`
          ${R}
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
        `,transparent:!0,depthWrite:!1})),u=new s(r,c);u.frustumCulled=!1,u.renderOrder=10,I.nube.add(u)},H=null,oe={value:0},ce=null,le=[],J=null,de=new Float32Array(288),fe=[{x:6.5,y:15.5,z:3,t:2.4},{x:11.5,y:18.5,z:-7,t:2.7},{x:3.5,y:18.8,z:-13,t:2.3},{x:15,y:14.2,z:-17,t:2.6},{x:8,y:21,z:-24,t:2.8},{x:12.5,y:16.5,z:-31,t:2.4}],pe=[{x:17.5,z:0,e:1.25},{x:21.5,z:-9,e:1.5},{x:16.5,z:-19,e:1.15}],Y=new n,X=new x,Z=new f,me=new f,Q=new F,he=!0,ge=se(G).then(t=>{if(!he)return;let n=t.get(`arco_piedra`);n&&I.arco.add(U(n,O,i,k));let r=t.get(`puente_hamaca`);if(r){let e=U(r,O,i,k);e.position.y=7.4;let t=[L(6.5,8.4,6,3.3).translate(-14,3.4,0),L(6.5,8.4,6,8.1).translate(14,3.4,0)],n=C(ue(t,!1));for(let e of t)e.dispose();I.puente.add(e,U(n,O,i,k))}let a=t.get(`condor`);if(a){let e=C(ne(K(i),`condor`,e=>{e.uniforms.uAla=oe,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uAla;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
              float alaC = max(0.0, abs(position.x) - 0.25);
              transformed.y += alaC * alaC * uAla * 0.55 + alaC * uAla * 0.18;
              transformed.x *= 1.0 - 0.07 * abs(uAla) * step(0.25, abs(position.x));`)}));H=U(a,e,i,k),H.scale.setScalar(1.75),I.condor.add(H)}[`cometa_rombo`,`cometa_caja`,`cometa_pez`].forEach((e,n)=>{let r=t.get(e);if(r)for(let e of[n,n+3]){let t=U(r,O,i,!1);t.scale.setScalar(fe[e].t),le[e]=t,I.cometas.add(t)}});let o=C(new g),s=new u(de,3);s.setUsage(ee),o.setAttribute(`position`,s),J=new _(o,C(i.doblar(new e({color:`#fff8e6`,transparent:!0,opacity:.8})))),J.frustumCulled=!1,I.cometas.add(J);let c=t.get(`molino_viento`),l=t.get(`molineta_aspas`);if(c){let e=new D(c,O,pe.length);e.frustumCulled=!1,e.castShadow=k,e.customDepthMaterial=i.sombra,e.name=`torres`,I.molinetas.add(e)}l&&(ce=new D(l,O,pe.length),ce.frustumCulled=!1,ce.instanceMatrix.setUsage(ee),I.molinetas.add(ce)),M.has(`molinetas`)&&ve(M.get(`molinetas`))});re(),ae(),V();let _e=[0,0,0];function ve(e){let t=I.molinetas.getObjectByName(`torres`);pe.forEach((n,r)=>{_e[r]=a.altura(e.lado*n.x,e.s-n.z)-.3,Y.compose(Z.set(e.lado*n.x,_e[r],n.z),X.setFromEuler(Q.set(0,e.lado*(Math.PI*.78),0)),me.setScalar(n.e)),t?.setMatrixAt(r,Y)}),t&&(t.instanceMatrix.needsUpdate=!0)}let ye=0;return{grupo:v,listo:ge,poner:(e,t,n)=>{let r={s:t,lado:n,avisado:!1,t:0,grupo:I[e]};M.set(e,r);let i=r.grupo;if(i.position.set(0,0,0),i.rotation.set(0,0,0),e===`cascada`){let e=i.getObjectByName(`arcoiris`);return i.rotation.y=-n*.98,i.position.x=n*20.5,e&&(e.rotation.y=n*.98,e.position.set(n>0?-5.6:5.6,-.4,9.6)),{s:t,x:n*5.2,y:7.6}}if(e===`arco`)return i.position.y=-.4,{s:t,x:0,y:5.6};if(e===`puente`)return{s:t,x:0,y:3.6};if(e===`nube`)return{s:t+20,x:0,y:9.5};if(e===`garzas`)return{s:t,x:n*2.4,y:4.4};if(e===`cometas`)return{s:t+14,x:-n*1.5,y:9.6};if(e===`molinetas`)return ve(r),{s:t+8,x:n*4.4,y:7.8}},libre:e=>{let t=9,n=M.get(`arco`);n&&(t=Math.min(t,4.2+4.8*q(5,30,Math.abs(n.s-e))));let r=M.get(`puente`);return r&&(t=Math.min(t,6.4+2.6*q(5,26,Math.abs(r.s-e)))),t},actualizar:(e,t,n,r,i)=>{let o=0;for(let[s,c]of M){let l=c.s-t,u=s===`nube`?-58:s===`cometas`||s===`molinetas`?-52:-40;if(c.grupo.visible=l<188&&l>u,!c.grupo.visible){l<=u&&M.delete(s);continue}c.grupo.position.z=-l;let d=s===`condor`?40:s===`garzas`?34:s===`cascada`?46:12;if(!c.avisado&&l<d&&(c.avisado=!0,i(s)),c.avisado&&(c.t+=e),s===`condor`&&H){c.grupo.position.z=0;let t=q(0,2.2,c.t),i=q(7.6,11,c.t),a=c.lado,o=r.x+a*5.6,l=p.lerp(a*30,o,t)+i*a*34,u=p.lerp(25,r.y+1.1+Math.sin(n*.9)*.5,t)+i*12,d=p.lerp(-72,-3.2,t)-i*30,f=(l-H.position.x)/Math.max(e,.001);H.position.set(l,u,d),H.rotation.set(0,p.clamp(-f*.03,-.8,.8)+a*.12*(1-i),p.clamp(-f*.045,-.75,.75),`YXZ`),oe.value=Math.sin(n*2.1)*.45*(.35+.65*Math.max(0,Math.sin(n*.55)))+.3,H.visible=c.avisado,c.t>11.4&&M.delete(s),c.grupo.visible=c.t<=11.4}else if(s===`garzas`&&z){for(let e=0;e<ie;e++){let t=B[e],n=Math.max(0,c.t-t.demora),r=a.altura(c.lado*t.x,c.s-t.z)+.35,i=n*t.vy+Math.min(n,1.5)*.7;Z.set(c.lado*(t.x-n*t.vx*2.2),r+i,t.z-n*t.vz);let o=c.lado*Math.min(1,n*.5)*.35;Y.compose(Z,X.setFromEuler(Q.set(n>0?.18:0,o,o*.6)),me.setScalar(1.35)),z.setMatrixAt(e,Y)}z.instanceMatrix.needsUpdate=!0}else if(s===`nube`){let e=-l;o=q(-4,12,e)*(1-q(34,48,e))}else if(s===`cometas`){for(let e=0;e<fe.length;e++){let t=le[e],r=fe[e],i=n*(.9+e*.11)+e*2.1,o=c.lado*r.x+Math.sin(i)*1.3,s=r.y+Math.cos(i*1.3)*.9;t&&(t.position.set(o,s,r.z),t.rotation.set(Math.sin(i*1.7)*.12,Math.PI+c.lado*.4+Math.sin(i*.8)*.25,Math.cos(i)*.32));let l=c.lado*(24+e%3*2.5),u=a.altura(l,c.s-(r.z+6))+1.2;for(let t=0;t<8;t++)for(let n=0;n<2;n++){let i=(t+n)/8,a=(e*8+t)*6+n*3;de[a]=o+(l-o)*i,de[a+1]=s+(u-s)*i-Math.sin(i*Math.PI)*1.8,de[a+2]=r.z+6*i}}J&&(J.geometry.attributes.position.needsUpdate=!0)}else s===`molinetas`&&ce&&(pe.forEach((e,t)=>{let r=c.lado*(Math.PI*.78);X.setFromEuler(Q.set(0,r,0)),Z.set(0,5.76,-.64).multiplyScalar(e.e).applyQuaternion(X).add(me.set(c.lado*e.x,_e[t],e.z)),X.setFromEuler(Q.set(0,r,n*(2.6+t*.5),`YXZ`)),Y.compose(Z,X,me.setScalar(e.e*1.35)),ce.setMatrixAt(t,Y)}),ce.instanceMatrix.needsUpdate=!0)}ye=o},get nube(){return ye},disponer:()=>{he=!1,z?.dispose(),ce?.dispose();for(let e of y)e.dispose()}}}var xe=9.4,Se=.78;function Ce(e,t){let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)t.toArray(r,e*3);return e.setAttribute(`color`,new u(r,3)),e.deleteAttribute(`uv`),e}function we(e,t,n=66){let i=new S;i.visible=!1;let a=W(91),s=[],c=[new l(`#c08a52`),new l(`#ad7843`),new l(`#d09c62`),new l(`#b98350`)],u=new l(`#7a5230`),d=new l(`#fff6e2`),p=(e,t,n,r,i,a=0)=>{a&&e.rotateY(a),e.translate(n,r,i);let o=e.index?e.toNonIndexed():e;s.push(Ce(o,t))},h=.92,_=Math.floor(n/h);for(let e=0;e<_;e++){let t=c[Math.floor(a()*c.length)].clone().multiplyScalar(.92+a()*.16);p(new o(xe+a()*.3,.14,.8500000000000001),t,(a()-.5)*.12,.71+(a()-.5)*.02,-e*h)}for(let e=2;e<_-2;e+=5)p(new o(.34,.03,2.2),d,0,.795,-e*h);for(let e of[-1,1]){p(new o(.22,.24,n),u,e*(xe/2-.5),.52,-n/2),p(new o(.16,.12,n),u,e*4.72,.8300000000000001,-n/2);for(let t=0;t<=n;t+=5.5)p(new b(.15,.18,2.6,8),u,e*4.82,.08000000000000007,-t),p(new te(.19,8,6),d,e*4.82,1.42,-t)}let v=[`#e8473b`,`#ffc93c`,`#2f9be0`,`#43b36a`,`#f08bb4`,`#8a5fd0`].map(e=>new l(e)),y=(e,t,n,r,i)=>{let a=new g;a.setAttribute(`position`,new N([-.24,0,0,.24,0,0,0,-.6,0],3)),a.setAttribute(`normal`,new N([0,.4,1,0,.4,1,0,.4,1],3)),a.rotateY(r),a.translate(e,t,n),s.push(Ce(a,i))},x=(e,t,n,i)=>{let a=Math.atan2(t.x-e.x,t.z-e.z)+Math.PI/2,o=[];for(let r=0;r<=i;r++){let c=r/i,l=e.clone().lerp(t,c);l.y-=n*4*c*(1-c),o.push(l),r>0&&r<i&&y(l.x,l.y,l.z,a,v[(r+s.length)%v.length])}let c=new m(new r(o),i*2,.028,4).toNonIndexed();s.push(Ce(c,d))},C=(e,t)=>p(new b(.09,.12,5.4,8),u,e,2.6799999999999997,-t),w=5.25,T=5.28,E=t===`baja`?[4,34,62]:[4,18.5,33,47.5,62];for(let e of E)for(let t of[-1,1])C(t*w,e);for(let e=0;e<E.length-1;e++)for(let n of[-1,1])x(new f(n*w,T,-E[e]),new f(n*w,T,-E[e+1]),.9,t===`baja`?8:14);let D=ue(s,!1);for(let e of s)e.dispose();let O=K(e,{roughness:.82,side:2}),k=U(D,O,e,t!==`baja`);i.add(k);let A=null;return{grupo:i,alto:Se,largo:n,poner:e=>{A=e},actualizar:e=>{let t=A===null?999:A-e;i.visible=t>-n-22&&t<184,i.position.z=-t},disponer:()=>{D.dispose(),O.dispose()}}}var Te=.3;function Ee(e,n,r,i){let a=r.vuelo??{agua:`#2c7f92`,aguaClara:`#8fd8cf`},o=new w(27,222,14,90);o.rotateX(-Math.PI/2),o.translate(0,0,-89);let c=!0,u=()=>{},d=new Promise(e=>u=e),p=new t().load(k(`/texturas/aventura/agua.webp`),()=>c&&u(),void 0,()=>u());p.wrapS=p.wrapT=C,p.anisotropy=i===`baja`?1:4;let m={value:new f(0,9,0)},h=new E({uniforms:{...e.uniforms,uAvion:m,uTexAgua:{value:p},uAgua:{value:new l(a.agua)},uClara:{value:new l(a.aguaClara)},uCieloR:{value:new l(r.colores.cielo)},uNiebla:{value:new l(r.colores.niebla)},uSolC:{value:new l(r.colores.sol)},uSolD:{value:ie.clone()}},vertexShader:`
      ${R}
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
    `,transparent:!0}),g=new s(o,h);return g.frustumCulled=!1,g.renderOrder=-2,{malla:g,listo:d,nivel:Te,avion:(e,t,n)=>{m.value.set(e,t,n)},disponer:()=>{c=!1,o.dispose(),h.dispose(),p.dispose()}}}var De=48;function Oe(e){let t=new Float32Array(144).fill(0),n=new Float32Array(96),r=Array(De).fill(!1),i=new Float32Array(De).fill(-1),a=0;for(let e=0;e<De;e++)n[e*2]=2,n[e*2+1]=e*1.37;let o=new g,s=new u(t,3),c=new u(n,2);c.setUsage(ee),o.setAttribute(`position`,s),o.setAttribute(`aEstado`,c);let l={value:new O},d={value:700},f=new E({uniforms:{...e.uniforms,uAvion:l,uAlto:d},vertexShader:`
      ${R}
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
    `,transparent:!0,depthWrite:!1}),p=new j(o,f);return p.frustumCulled=!1,p.renderOrder=7,{puntos:p,poner:e=>{for(let o of e){let e=a;a=(a+1)%De,t[e*3]=o.x,t[e*3+1]=o.y,t[e*3+2]=o.s,n[e*2]=0,r[e]=!0,i[e]=-1}s.needsUpdate=!0,c.needsUpdate=!0},recoger:(e,n,a,o,s)=>{for(let c=0;c<De;c++)!r[c]||Math.abs(t[c*3+2]-a)>2.2||Math.hypot(t[c*3]-e,t[c*3+1]-n)>o||(r[c]=!1,i[c]=0,s(t[c*3],t[c*3+1]))},actualizar:(e,t,r,a)=>{l.value.set(t,r+.4),d.value=a;let o=!1;for(let t=0;t<De;t++)i[t]<0||(i[t]+=e/.42,n[t*2]=i[t]>=1?2:i[t],i[t]>=1&&(i[t]=-1),o=!0);o&&(c.needsUpdate=!0)},disponer:()=>{o.dispose(),f.dispose()}}}var ke=7,Ae=88,$=1.75,je=40;function Me(e,t,n,r,i,a){let o=W(r*977+13),s=o()>.5?1:-1,c=i===0?1.1+o()*.4:1.5+o()*.7,l=i===0?4.6:6.4,u=Math.PI*2*c/t,d=o()*Math.PI*2,f=u*(1.15+o()*.5),m=8+o()*1.2;return{s0:e,largo:t,x:t=>{let r=t-e,i=q(0,26,r),o=n.x*(1-i)+s*l*Math.sin(u*r)*i;return a&&(o+=(a.x-o)*Math.exp(-(((t-a.s)/17)**2))),o},y:t=>{let r=t-e,i=q(0,30,r),o=n.y*(1-i)+(m+3.3*Math.sin(f*r+d))*i;return a&&(o+=(a.y-o)*Math.exp(-(((t-a.s)/19)**2))),p.clamp(o,3.3,13)}}}function Ne(e,t){let n=new S;n.visible=!1;let r=1246,i=new Float32Array(r*3),a=new Float32Array(r),o=new Float32Array(r*3),c=[];for(let e=0;e<ke;e++)for(let t=0;t<=Ae;t++){let n=(e*89+t)*2;for(let r=0;r<2;r++)o[(n+r)*3]=r*2-1,o[(n+r)*3+1]=e,o[(n+r)*3+2]=t/Ae;t<Ae&&c.push(n,n+1,n+2,n+1,n+3,n+2)}let d=new g,f=new u(i,3),p=new u(a,1);d.setAttribute(`position`,f),d.setAttribute(`aAngulo`,p),d.setAttribute(`aDatos`,new u(o,3)),d.setIndex(c);let m={value:0},h={value:0},_=new E({uniforms:{...e.uniforms,uDentro:m,uVer:h},vertexShader:`
      ${R}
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
    `,transparent:!0,depthWrite:!1,side:2}),v=new s(d,_);v.frustumCulled=!1,v.renderOrder=5,n.add(v);let y=t===`baja`?14:t===`media`?26:je,b=new Float32Array(y*3),x=new Float32Array(y*2),C=new Float32Array(y*3),w=W(4711),T=[`#8fce52`,`#ffd45e`,`#ff9d6b`,`#f7a8c4`,`#c9ec7a`].map(e=>new l(e)),D=Array.from({length:y},(e,t)=>(T[t%T.length].toArray(C,t*3),x[t*2]=w()*6.28,x[t*2+1]=.7+w()*.6,{u:w(),r:.4+w()*1.5,a:w()*6.28,v:7+w()*6})),O=new g,k=new u(b,3);k.setUsage(ee),O.setAttribute(`position`,k),O.setAttribute(`aDatos`,new u(x,2)),O.setAttribute(`aColor`,new u(C,3));let A=new E({uniforms:{...e.uniforms,uVer:h},vertexShader:`
      ${R}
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
    `,transparent:!0,depthWrite:!1}),M=new j(O,A);M.frustumCulled=!1,M.renderOrder=6,n.add(M);let N=null,P=0;return{grupo:n,poner:e=>{if(N=e,e){for(let t=0;t<=Ae;t++){let n=e.s0+t/Ae*e.largo,r=e.x(n),o=e.y(n);for(let s=0;s<ke;s++){let c=(s*89+t)*2,l=s/ke*Math.PI*2+(n-e.s0)*(.062+s%3*.012);for(let e=0;e<2;e++)i[(c+e)*3]=r,i[(c+e)*3+1]=o,i[(c+e)*3+2]=n,a[c+e]=l}}f.needsUpdate=!0,p.needsUpdate=!0}},en:e=>N&&e>=N.s0&&e<=N.s0+N.largo?{x:N.x(e),y:N.y(e)}:null,actualizar:(e,t,r,i,a)=>{if(P+=((N?a:0)-P)*(1-Math.exp(-2.6*e)),n.visible=P>.02,h.value=P,m.value+=(i-m.value)*(1-Math.exp(-5*e)),n.visible&&N){for(let e=0;e<y;e++){let n=D[e],i=((n.u*98+r*n.v)%98+98)%98-8,a=t+i,o=a>N.s0+4&&a<N.s0+N.largo-6,s=n.a+r*1.7+a*.09;b[e*3]=o?N.x(a)+Math.cos(s)*n.r:0,b[e*3+1]=o?N.y(a)+Math.sin(s)*n.r:-40,b[e*3+2]=-i}k.needsUpdate=!0}},disponer:()=>{d.dispose(),_.dispose(),O.dispose(),A.dispose()}}}var Pe=9,Fe=17,Ie=25,Le=10,Re=3,ze=112,Be=4.5,Ve=1.61,He=[`avioneta`,`viento`,`pajaros`,`quebrada`,`aguila`,`globo-inflar`,`arpa`,`aplausos`,`celebran-1`,`celebran-2`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`,`chapuzon-1`,`chapuzon-2`],Ue=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],We={valle:[`arco`,`garzas`,`cascada`,`cometas`,`puente`,`nube`,`condor`],cafetal:[`molinetas`,`cascada`,`cometas`,`puente`,`garzas`,`nube`,`arco`],paramo:[`condor`,`cascada`,`arco`,`nube`,`garzas`,`cometas`,`molinetas`]};function Ge(e,t){let{paisaje:n,datos:r,avisos:i,calmado:a}=t,o=ae(r.grado),c=oe(e,{paisaje:n,calidad:t.calidad,alPerderse:i.alPerderse}),{lienzo:u,camino:m,relieve:g,particulas:_}=c,{camara:v,escena:y}=u,b=y.fog,x=b.color.clone(),S=new l(`#f7f3ea`),C=t.calidad===`baja`?1:u.renderer.capabilities.getMaxAnisotropy(),T=Ee(m,g,n,t.calidad),E=Ne(m,t.calidad),D=Oe(m),O=be({camino:m,relieve:g,paisaje:n,calidad:t.calidad,calmado:a}),k=ye({camino:m,calidad:t.calidad,aniso:C,calmado:a}),A=we(m,t.calidad),j=me({camino:m,calidad:t.calidad,calmado:a});y.add(T.malla,E.grupo,D.puntos,O.grupo,k.grupo,A.grupo,j.grupo,j.estelas);let ee=new w(4,4),M=new d({color:`#fffaf0`,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1}),N=new s(ee,M);N.position.z=-.5,N.renderOrder=30,N.visible=!1,v.add(N),y.add(v);let P=H(),F=[],te=null,I=null,L=null,re=e=>{for(let e of F)e.detener();F=[],te=I=L=null,e&&(te=P.bucle(`avioneta`,.05),I=P.bucle(`viento`,.05),L=P.bucle(`quebrada`,.02),F=[te,I,L],n.id!==`paramo`&&F.push(P.bucle(`pajaros`,.12)))},R=!0,ie=Promise.all([c.listo,T.listo,j.listo,j.poner(t.piloto),O.listo,k.listo,P.cargar(He).catch(()=>void 0)]).then(()=>void 0),z=A.alto+Ve,B=`salida`,U=0,G=0,K=0,se=0,ce=0,le=ze,J=5,ue=null,de=[],fe=0,pe=0,Y=0,X=0,Z=z,Q=0,he=0,ge=9,_e=0,ve=0,xe=0,Se=0,Ce=0,Te=9,De=0,ke=1,Ae=null,$=null,je=null,Ge=0,Ke=24,qe=0,Je=null,Ye=0,Xe=!1,Ze=0,Qe=0,$e=0,et=!1,tt=0,nt=[],rt=0,it=0,at=0,ot=z,st=50,ct=0,lt=0,ut=0,dt=0,ft=!1,pt=new f,mt=new f,ht=new f,gt=new f,_t=new f,vt=new f,yt=new f,bt=new f;A.poner(-9);let xt=1+(r.id.length*7+n.id.length*13)%50,St=W(xt*131+Math.floor(Math.random()*997)),Ct=()=>v.aspect<1,wt=()=>{let t=e.clientWidth||390,n=e.clientHeight||700;return(t<n?t*.31:Math.min(t*.22,n*.42))*u.nitidez()},Tt=()=>{ce=K,le=ze,B=`libre`,G=0,$=Ae=je=null,i.alCarril(null);let e=We[n.id]??We.valle,t=e[fe%e.length],r=St()>.5?1:-1,a=O.poner(t,K+(fe===0?96:84),r);fe++;let s=Me(K+6,214,{x:X,y:Math.max(4,Z)},Math.floor(St()*900)+1,o,a);E.poner(s);let c=o===0?14:18,l=[];for(let e=0;e<c;e++){let t=K+30+118/c*e+Math.floor(e/4)*2.4,n=e%5==4?2.3:.35,r=St()*Math.PI*2;l.push({x:p.clamp(s.x(t)+Math.cos(r)*n,-8.6,8.6),y:Math.max(3,s.y(t)+Math.sin(r)*n*.8),s:t})}D.poner(l)},Et=e=>{B=`globos`,G=0,$=Ae=je=null,de=e.probadas,Ge=0,Ke=Ct()?20:24,k.poner(e.opciones,e.probadas,wt()),k.acompanar(Ke,null,0),k.entrar(Ct()),P.sonar(`globo-inflar`,{volumen:.6})||V.sonarCampanitaAro(),i.alPuente()},Dt=e=>{je=null,$=e,Ae=e,B=`cruce`,G=0,k.marcar(e),i.alCarril(e),i.alElegir(e),P.sonar(`silbido-largo`,{volumen:.25})||V.sonarCambioCarril()},Ot=e=>{B!==`globos`||$!==null||de.includes(e)||(G<1.75?je=e:Dt(e))},kt=()=>{B!==`salida`&&B!==`despegue`&&B!==`fin`&&B!==`aterriza`&&B!==`cruce`&&B!==`pasa`&&(De>0||(De=1.1,Math.abs(Q)>.6&&(ke=Q>0?1:-1),j.voltereta(ke),V.sonarSaltoRampaRally()))},At=()=>{B!==`libre`&&B!==`anuncio`||xe<100||Se>.2||(xe=0,Se=Re,V.sonarImpulsoNitro())},jt=(e,t)=>{ve++,xe=Math.min(100,xe+9),Ce=Te<1.2?Math.min(Ue.length-1,Ce+1):0,Te=0,P.sonar(Ue[Ce],{volumen:.42,lado:p.clamp(e/Pe,-.6,.6)})||V.sonarColeccionableParamo(!0),Ce===Ue.length-1&&(Ce=0),_.confeti(e,t,.5,5,[`#fff6d8`,`#ffd45e`,`#ffffff`])},Mt=e=>{e===`condor`?P.sonar(`aguila`,{volumen:.5}):e===`arco`&&_.confeti(X,Z+1,14,18,[`#ffe9a8`,`#ffffff`,`#ffd45e`])},Nt=t=>{U+=t,G+=t,Te+=t,ge+=t,De=Math.max(0,De-t),Se=Math.max(0,Se-t);let n=Fe;n=B===`salida`||B===`fin`?0:B===`globos`||B===`vuelve`?Le:B===`cruce`?13:B===`aterriza`?et?Math.min(12,Math.sqrt(Math.max(0,5.4*(Qe+45-K)))):13.5:Se>0?Ie:Fe*(1+.22*_e),se+=(n-se)*(1-Math.exp(-(B===`despegue`?1.15:B===`aterriza`&&et?7:1.9)*t)),B===`salida`&&(se=0);let r=se*t;K+=r;let a=B===`libre`||B===`anuncio`?E.en(K):null,o=a?Math.hypot(X-a.x,Z-a.y):99,s=a?1-q(1.4,3.4,o):0;_e+=(s-_e)*(1-Math.exp(-4*t));let l=7.6+Math.sin(K*.035)*1.4;if(B===`salida`)Y=0,l=z;else if(B===`despegue`)Y+=(0-Y)*(1-Math.exp(-3*t)),l=z+q(22,66,K)*6.4;else if(B===`libre`||B===`anuncio`){if(Y+=pe*15*t,a){l=a.y;let e=q(.35,1.5,ge)*2.1+_e*.7;Y+=(a.x-Y)*(1-Math.exp(-e*t))}}else if(B===`globos`)Y+=pe*17*t,ge>1.2&&G<1.2&&(Y+=(0-Y)*(1-Math.exp(-1.6*t))),l=4.1+Math.sin(U*.8)*.25;else if(B===`cruce`||B===`pasa`){let e=$??1;k.centro(e,_t);let n=B===`pasa`?1:q(0,.85,G/1.2);Y+=(_t.x-Y)*(1-Math.exp(-(4+6*n)*t)),l=p.lerp(4.1,_t.y,n)}else if(B===`vuelve`)Y+=(X*.55-Y)*(1-Math.exp(-2*t)),l=4.1;else if(B===`aterriza`){Y+=(0-Y)*(1-Math.exp(-2.4*t));let e=Qe+9-K;if(l=z+p.clamp(e*.1,0,7.5)*(e<14?e/14:1),!et&&e<=.4){et=!0;for(let e=0;e<2;e++)_.polvo(X+(e?1:-1),A.alto+.1,0,7,`#efe2c8`);V.sonarAterrizajeRally(.5)}}else Y+=(0-Y)*(1-Math.exp(-3*t)),l=z;let d=B===`libre`||B===`anuncio`?O.libre(K+6):10.5,f=Math.min(Pe+(B===`cruce`||B===`pasa`?1.5:0),d);Math.abs(Y)>f&&(Y+=(Math.sign(Y)*f-Y)*(1-Math.exp(-9*t)));let h=X,g=Z;X+=(Y-X)*(1-Math.exp(-(B===`cruce`||B===`pasa`?7:4.6)*t));let y=B===`salida`||B===`aterriza`&&K>Qe-8||B===`fin`?9:B===`cruce`||B===`pasa`?5.5:2.2;Z+=(l-Z)*(1-Math.exp(-y*t)),t>1e-5&&(Q+=((X-h)/t-Q)*(1-Math.exp(-9*t)),he+=((Z-g)/t-he)*(1-Math.exp(-7*t))),c.actualizar(t,K,X),A.actualizar(K);let C=B===`salida`||B===`despegue`&&Z<z+.15||B===`aterriza`&&et||B===`fin`;if(j.grupo.position.set(X,Z+(C&&se>1?Math.sin(K*3.1)*.02:0),0),j.actualizar(t,{vx:C?Q*.2:Q,vy:C?0:he,vel:B===`salida`?7:B===`fin`?Math.max(0,7-$e*3):se,turbo:Se>0,giro:C?0:m.giroEn(14),avance:r}),B===`despegue`&&K>58)Tt();else if(B===`libre`&&K-ce>=le){let e=i.pedirPregunta();e?(B=`anuncio`,G=0,J=e.segundos,ue=e):(B=`aterriza`,G=0,et=!1,Qe=K+118,A.poner(Qe),E.poner(null),k.salir(),k.reunir(Qe+72-K))}else if(B===`anuncio`){if(G>=J&&ue&&(G>J+6||!V.estaHablando())){let e=ue;ue=null,Et(e)}}else if(B===`globos`){if(je!==null&&G>=1.75)Dt(je);else{let e=null,t=Ct()?3.2:5;for(let n=0;n<3;n++){if(de.includes(n))continue;k.centro(n,_t);let r=Math.abs(X-_t.x);r<t&&(t=r,e=n)}e!==Ae&&(Ae=e,k.marcar(e),i.alCarril(e))}}else if(B===`cruce`&&$!==null){let e=Math.min(1,G/1.2);Ge=(Ke-Be)*q(.12,1,e),k.abrir($,q(.2,.95,e)),k.acompanar(Ke,$,Ge),e>=1&&i.alCruzar($)}else if(B===`pasa`&&$!==null){if(Ge+=(15+G*16)*t,k.acompanar(Ke,$,Ge),!Xe&&Ge>Ke+1.5){Xe=!0,j.rizo(),Ye=1.7,k.centro($,_t);for(let e=0;e<4;e++){let t=e/4*Math.PI*2;_.confeti(_t.x+Math.cos(t)*3.4,_t.y+Math.sin(t)*3.4,1.5,9,[`#ff9ec4`,`#fff2b0`,`#ffffff`,ne[$]])}}Ge>Ke+17&&(k.salir(),Tt())}else if(B===`vuelve`){let e=q(0,.95,G);Ge=(Ke-Be)*(1-e),k.acompanar(Ke,$,Ge),G>=1&&(B=`globos`,G=2,$=Ae=null,Ge=0,k.acompanar(Ke,null,0),i.alPuente())}else if(B===`aterriza`){if(k.reunir(Qe+74-K),et&&se<.9){B=`fin`,G=0,$e=0,j.celebrar();for(let e=0;e<6;e++)_.confeti((e-2.5)*3,Z+5,5+e%3*3,16,[`#ffd23f`,...ne,`#7ddc6f`,`#ff9ec4`]);P.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.7}),P.sonar(`aplausos`,{volumen:.6})||V.sonarMisionCompleta(),i.alMeta()}}else B===`fin`&&($e+=t,Math.random()<t*.6&&j.celebrar(),Math.random()<t*1.2&&_.confeti((Math.random()-.5)*14,Z+6,6+Math.random()*8,14,[`#ffd23f`,...ne,`#7ddc6f`]));if(Ye>0||j.enVoltereta){Ye=Math.max(0,Ye-t);for(let e of[-1,1])j.puntaAla(e,vt),_.polvo(vt.x,vt.y,-vt.z,1,Ye>0&&Je?Je:`#ffffff`)}else Je=null;B!==`salida`&&B!==`fin`&&D.recoger(X,Z+.3,K,j.enVoltereta?3.9:2.5,jt),D.actualizar(t,X,Z,u.renderer.domElement.height),E.actualizar(t,K,U,_e,B===`libre`?1:B===`anuncio`?.7:0),O.actualizar(t,K,U,{x:X,y:Z},Mt);let w=C?0:1-q(2.9,5,Z),ee=A.grupo.visible&&A.grupo.position.z<14&&A.grupo.position.z>-4&&Z<6;T.avion(X,Z,ee?0:w),dt-=t,w>.45&&!ee&&se>8&&(Math.random()<t*16&&_.salpicar(X+(Math.random()-.5)*1.6,T.nivel,-1.6,2,[`#ffffff`,`#d5f4fb`]),dt<=0&&(dt=4+Math.random()*3,P.sonar(`chapuzon-1`,{volumen:.16,tono:1.25})));let F=O.nube;if(N.visible=F>.01,M.opacity=F*.62,b.near=p.lerp(60,6,F),b.far=p.lerp(240,64,F),b.color.copy(x).lerp(S,F),Pt(t),k.actualizar(t,v,U),B===`globos`&&$===null&&nt.length>0)k.enPantalla(v,e.clientWidth,e.clientHeight,(e,t,n,r,i)=>{let a=nt[e];a&&(a.style.display=r>=48&&!de.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)});else for(let e of nt)e&&(e.style.display=`none`);te?.volumen(B===`fin`?Math.max(0,.05-$e*.03):.05+Math.min(1,se/20)*.05),te?.tono(.82+Math.min(1.4,se/20)*.26+p.clamp(he*.02,-.06,.08)),I?.volumen(.04+_e*.2+(Se>0?.12:0)),L?.volumen(.015+w*.16),P.actualizar(),V.actualizarMusicaAmbiente(V.estaHablando(),+(B===`aterriza`),Se>0),ut+=t,ut>.12&&(ut=0,(B===`globos`||B===`cruce`)&&(rt=i.tapado()),i.alMarcador({turbo:Math.round(xe),enTurbo:Se>0,gotas:ve,tramo:B===`libre`?Math.min(1,(K-ce)/Math.max(1,le))*.5:B===`anuncio`?.5+Math.min(.4,G/Math.max(1,J)*.4):B===`despegue`||B===`salida`?0:.95,iman:!1,burbuja:!1}))},Pt=t=>{let n=Ct(),r=v.aspect>1.95,i=B===`globos`||B===`cruce`||B===`vuelve`;it+=(+!!i-it)*(1-Math.exp(-(i?2.6:2)*t));let o=it*it*(3-2*it),s=B===`salida`||B===`fin`||B===`aterriza`&&et,c=Xe&&j.enRizo&&!a?1:0;Ze+=(c-Ze)*(1-Math.exp(-(c?4.2:2.4)*t));let l=n?63:55,u=p.lerp(l+(Se>0&&!a?9:0),n?61:r?31:36,o);st+=(u-st)*(1-Math.exp(-3.2*t)),Math.abs(v.fov-st)>.03&&(v.fov=st,v.updateProjectionMatrix());let d=p.lerp(n?.86:.72,$===null?n?.3:.2:.6,o),f=X*d+(a?0:m.giroEn(24)*2.4*(1-o));at+=(f-at)*(1-Math.exp(-5.5*t)),ot+=(Z-ot)*(1-Math.exp(-(i?4:3.4)*t));let h=p.lerp(s?n?15:10.5:n?16.5:11,n||r?17:14,o),g=p.lerp(s?2.6:n?3.6:2.7,n?3.6:2.6,o),_=Math.max(2.2,ot+g);if(m.aMundo(at,_,-h,pt),Ze>.01&&(m.aMundo(X+(X>0?-1:1)*(n?13:11),Z+3.4,n?-11:-6.5,ht),pt.lerp(ht,Ze)),tt=B===`fin`||B===`aterriza`&&et&&se<6?Math.min(1,tt+t/(a?.01:2.7)):0,tt>0){let e=p.lerp(Math.PI,.44,q(0,1,tt)),t=n?11.5:7.8;m.aMundo(X+Math.sin(e)*3.9,p.lerp(_,Z+1.5,q(0,1,tt)),Math.cos(e)*p.lerp(h,t,q(0,.6,tt)),pt)}if(v.position.copy(pt),i){let r=e.clientHeight||700,i=Math.max(rt+(n?26:12),r*(n?.3:.2)),a=Math.atan((1-2*i/r)*Math.tan(p.degToRad(v.fov*.5))),o=Math.atan((k.tope()-_)/(h+Ke));ct+=(p.clamp(Math.tan(o-a),-.3,.22)-ct)*(1-Math.exp(-5*t))}let y=p.lerp(16,Ke,o),b=p.lerp(ot+(n?.4:.9)+he*.1,_+ct*(h+y),o);if(m.aMundo(at*(1-o*.75),b,y,mt),Ze>.01&&(m.aMundo(X,Z+3.6,0,ht),mt.lerp(ht,Ze)),tt>0&&mt.lerp(m.aMundo(X,Z+.75,0,ht),q(0,.3,tt)),v.lookAt(mt),lt+=((a||s?0:j.ladeo*.32*(1-o))-lt)*(1-Math.exp(-5*t)),v.rotateZ(lt),v.updateMatrixWorld(),tt===0&&Ze<.3){m.aMundo(X,Z,0,ht).project(v);let e=n?.42:.66,t=Math.abs(ht.x)-e;if(t>0){gt.setFromMatrixColumn(v.matrixWorld,0);let e=Math.tan(p.degToRad(v.fov*.5))*v.aspect*h;v.position.addScaledVector(gt,Math.sign(ht.x)*t*e),v.updateMatrixWorld()}}};Nt(1/60),u.iniciar(Nt);let Ft=e=>{re(e),e?V.iniciarMusicaAmbiente(`alegre`):V.detenerMusicaAmbiente()},It=()=>{document.hidden?Ft(!1):R&&B!==`fin`&&!ft&&Ft(!0)};return document.addEventListener(`visibilitychange`,It),{lista:ie,escena:y,correr:()=>{B===`salida`&&(B=`despegue`,G=0,V.sonarSalidaRally(!0))},arrastrar:t=>{if(B!==`libre`&&B!==`anuncio`&&B!==`globos`)return;ge=0;let n=O.libre(K+6);Y=p.clamp(Y+t*Pe*2/(.56*Math.min(e.clientWidth||390,560)),-n,n)},girar:e=>{pe=p.clamp(e,-1,1),Math.abs(pe)>.05&&(ge=0)},saltar:kt,turbo:At,elegir:Ot,ponerBotones:e=>{nt=e},confirmar:()=>B!==`globos`||$!==null||Ae===null?!1:(Ot(Ae),!0),acierto:()=>{let e=$??1;qe++,xe=Math.min(100,xe+20),B=`pasa`,G=0,Xe=!1,Je=ne[e],k.acierto(e),j.celebrar(),P.sonar(`arpa`,{volumen:.6})||V.sonarAciertoGota(),P.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.4}),i.alCarril(null)},error:e=>{let t=$??0;de=e.probadas,B=`vuelve`,G=0,k.error(t),k.poner(e.opciones,e.probadas,wt()),j.animar(),i.alCarril(null),P.sonar(`globo-inflar`,{volumen:.35,tono:.7})||V.sonarReboteSuaveRally()},pausar:e=>{ft=e,u.pausar(e),re(!e)},sonar:Ft,gotas:()=>ve,fotos:()=>{j.celebrar();for(let e=0;e<24;e++)Nt(1/60);let t=new h(38,v.aspect,.1,420),n=v.aspect<1?1.5/v.aspect:1;m.aMundo(X+4.4*n,Z+1.9+.5*n,6.6*n,yt),m.aMundo(X,Z+.75,0,bt),t.position.copy(yt),t.lookAt(bt);let r=u.copiar(560,270,t),i=e.clientWidth||390,a=e.clientHeight||700;return{carroYAmigo:r,vidrio:u.copiar(48,Math.max(24,Math.round(48*a/i)))}},adelantar:e=>{for(let t=0;t<e*60;t++)Nt(1/60)},estado:()=>({fase:B,x:X,y:Z,distancia:K,vel:se,dentro:_e,carga:xe,turbo:Se>0,semillas:ve,reunidos:qe,marcada:Ae,tramos:fe,calidad:u.calidad(),dibujos:u.renderer.info.render.calls,triangulos:u.renderer.info.render.triangles}),disponer:()=>{R=!1,document.removeEventListener(`visibilitychange`,It),Ft(!1),P.disponer(),T.disponer(),E.disponer(),D.disponer(),O.disponer(),k.disponer(),A.disponer(),j.disponer(),ee.dispose(),M.dispose(),c.disponer()}}}var Ke=/^\d+ ?[+−×÷-] ?\d+ = \?$/;function qe(e,t){if(t)return;let n=e.consigna.texto.trim();return Ke.test(e.textoCorto)&&/^¿Cuánto es /.test(n)?`¿Cuánto es ${e.textoCorto.replace(` - `,` − `).replace(` = ?`,``)}?`:/[.?!]$/.test(n)?n:`${n}.`}function Je(e,t){let n=!t&&!Ke.test(e.textoCorto),r=e.opciones.map(e=>({id:e.id,etiqueta:e.etiqueta,esCorrecta:e.esCorrecta,soloVisual:e.soloVisual,cantidadPuntos:e.cantidadPuntos,dibujo:e.dibujo,formaGeometrica:e.figura,colorHex:e.colorHex,enIngles:t||void 0,vozOpcion:e.vozOpcion,apoyo:e.gruposVisuales?{grupos:e.gruposVisuales.grupos,porGrupo:e.gruposVisuales.porGrupo}:n&&!e.soloVisual&&e.cantidadPuntos?{grupos:1,porGrupo:e.cantidadPuntos}:void 0}));return{id:e.id,consigna:e.consigna,pistaReintento:e.pistaReintento,pista2:e.pista2,textoPregunta:qe(e,t),textoCorto:e.textoCorto.replace(` - `,` − `),textoCortoIngles:t||void 0,pistaVisual:e.pistaVisual,ilustracionApoyo:e.ilustracionApoyo===`avion_papel`?void 0:e.ilustracionApoyo,opciones:r}}function Ye(e){let t=e.area===`ingles`;return{id:e.id,grado:e.grado,area:e.area,periodo:e.periodo,preguntas:e.preguntas.map(e=>Je(e,t))}}var Xe=M(),Ze=re({motor:`vuelo_aros`,marca:`vuelo`,llave:`cuaderno_goma_vuelo_v2`,paisajes:z.map(e=>B(e.id)),paisajeInicial:e=>e===`paramo_santurban`?`paramo`:e===`valle_rio`?`cafetal`:`valle`,crear:Ge,preguntas:Ye,acciones:{confirmar:{texto:`Cruzar`,Icono:I,color:`#d97706`},saltar:{texto:`Pirueta`,Icono:i,color:`#8a4fd3`},turbo:{texto:`Turbo`,Icono:L,color:`#c74a06`}},Icono:({className:e=`h-6 w-6`})=>(0,Xe.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,Xe.jsx)(`g`,{stroke:`#a9682f`,strokeWidth:`1.7`,strokeLinecap:`round`,children:(0,Xe.jsx)(`path`,{d:`M14 15 L4.5 9.5 M14 15 L8 4.6 M14 15 L14 2.8 M14 15 L20 4.6 M14 15 L23.5 9.5`})}),(0,Xe.jsxs)(`g`,{fill:`#ffc93c`,stroke:`#a9682f`,strokeWidth:`1`,children:[(0,Xe.jsx)(`circle`,{cx:`4.2`,cy:`9.2`,r:`1.9`}),(0,Xe.jsx)(`circle`,{cx:`7.8`,cy:`4.2`,r:`1.9`}),(0,Xe.jsx)(`circle`,{cx:`14`,cy:`2.8`,r:`1.9`}),(0,Xe.jsx)(`circle`,{cx:`20.2`,cy:`4.2`,r:`1.9`}),(0,Xe.jsx)(`circle`,{cx:`23.8`,cy:`9.2`,r:`1.9`})]}),(0,Xe.jsx)(`path`,{d:`M14 14 V22`,stroke:`#a9682f`,strokeWidth:`2.2`,strokeLinecap:`round`}),(0,Xe.jsx)(`path`,{d:`M14 20 C16.4 21.6 16.2 25 14 26.4 C11.8 25 11.6 21.6 14 20 Z`,fill:`#8a5122`})]}),textos:{titulo:`La avioneta`,lugar:`Escoge el paisaje`,empezar:`¡A volar!`,preparando:`Preparando el vuelo…`,dedo:`Desliza el dedo para mover la avioneta y toca Pirueta`,teclado:`Muévete con las flechas y haz piruetas con la barra de espacio`,toca:`Toca el globo con tu respuesta.`,otroPaisaje:`Otro paisaje`,llegada:`¡Aterrizaste!`,foto:`Tu amigo celebra junto a la avioneta`,premio:[`globo`,`globos`],recurso:[`semilla`,`semillas`]}});export{Ze as MotorVuelo};