import{An as e,B as t,Bn as n,Bt as r,Ct as i,En as a,F as o,Ft as s,I as c,J as l,K as u,L as d,Nt as f,Pt as p,Qt as m,V as h,W as g,Wi as _,Xt as v,ar as y,dt as b,en as ee,et as x,ft as S,it as C,jt as w,kn as T,ln as E,lr as D,or as O,ot as k,pn as A,pt as te,rn as j,tt as M,un as N,wn as P,xt as ne,yn as re}from"./index-BFOdeyyd.js";import{t as F}from"./wind-t9BgYxDM.js";import{t as I}from"./MotorAventura-BuMrB8C7.js";import{i as L,n as ie,s as R,u as z}from"./particulas-DrUTEXWp.js";import{i as ae}from"./preguntasCarrera-BpQQg4l8.js";import{t as oe}from"./puertasPista-CR1U6rqi.js";import{t as B}from"./audioJuego-Db0x4PVP.js";import{t as V}from"./sonidosReales-Do4Srkbr.js";import{t as se}from"./escenario-BqGnxxiW.js";import{a as H,i as U,n as W,o as G,r as K,s as q}from"./piezas-w1Z1klGT.js";import{t as ce}from"./esqueleto-DADjhGiP.js";import{t as le}from"./jinete-DY6pZ_kv.js";import{t as J}from"./carteles-Dml9YwWE.js";import{t as ue}from"./BufferGeometryUtils-CtUC7zDo.js";var de=y(`circle-dot`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}]]);_();var fe=.85,pe=1.75,Y=4,X=14,Z=26,me=e=>e*e*(3-2*e);function he(t){let{camino:n}=t,i=t.calmado??!1,a=[],o=e=>(a.push(e),e),l=new k,u=new k,f=new k;l.add(u),u.add(f);let m=o(G(n,{roughness:.46,metalness:.05})),_=new k;_.position.set(0,.1,-2.6);let v=new k;v.position.set(0,.74,2.28);let y=new k;y.position.set(0,.32,2.17),f.add(_,v,y);let b=new p(o(new h(.9,28)),o(n.doblar(new s({color:`#fff3d8`,transparent:!0,opacity:0,depthWrite:!1,side:2}))));b.position.set(0,.1,-2.66),b.frustumCulled=!1,b.renderOrder=3,f.add(b);let ee=!0,S=K(W).then(e=>{if(!ee)return;let r=(r,i)=>{let a=e.get(r);a&&i.add(H(a,m,n,t.calidad!==`baja`))};r(`avioneta`,f),r(`avioneta_helice`,_),r(`avioneta_timon`,v),r(`avioneta_elevador`,y)}),C=le({camino:n,calidad:t.calidad,calmado:i,gorro:`aviador`});C.grupo.position.set(0,.56,.26),C.grupo.scale.setScalar(1.22),f.add(C.grupo);let T=o(new d),E=new Float32Array(90),D=new Float32Array(90),O=[],A=new g(`#d9362b`),te=new g(`#fff0cf`);for(let e=0;e<=X;e++){let t=e%4==3?te:A;for(let n=0;n<2;n++)t.toArray(D,(e*2+n)*3);if(e<X){let t=e*2;O.push(t,t+2,t+1,t+1,t+2,t+3)}}let j=new c(E,3);j.setUsage(x),T.setAttribute(`position`,j),T.setAttribute(`normal`,new c(new Float32Array(90).fill(0).map((e,t)=>+(t%3==1)),3)),T.setAttribute(`color`,new c(D,3)),T.setIndex(O);let M=o(ce(new r({vertexColors:!0,roughness:.82,side:2}),n)),N=H(T,M,n,t.calidad===`alta`);N.position.set(0,.98,.44),f.add(N);let P=new Float32Array(312),ne=new Float32Array(416).fill(1),re=[];for(let e=0;e<2;e++)for(let t=0;t<25;t++){let n=(e*Z+t)*2;re.push(n,n+1,n+2,n+1,n+3,n+2)}let F=o(new d),I=new c(P,3),L=new c(ne,4);I.setUsage(x),L.setUsage(x),F.setAttribute(`position`,I),F.setAttribute(`color`,L),F.setIndex(re);let ie=new p(F,o(n.doblar(new s({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,fog:!1}))));ie.frustumCulled=!1,ie.renderOrder=4;let R=[0,1].map(()=>Array.from({length:Z},()=>({x:0,y:0,z:0,a:0}))),z=0,ae=0,oe=0,B=0,V=0,se=0,U=0,q=1,J=0,ue=0,de=0,he=new e,ge=(e,t)=>(f.updateWorldMatrix(!0,!1),t.set(e*3.12,1.62,-1.05).applyMatrix4(f.matrixWorld));return(()=>{for(let e=0;e<2;e++)ge(e===0?-1:1,he),R[e].forEach((e,t)=>{e.x=he.x,e.y=he.y,e.z=he.z+t*.01,e.a=0})})(),{grupo:l,listo:S,estelas:ie,poner:C.poner,actualizar:(e,t)=>{se+=e;let n=i?.5:1,r=w.clamp(-(t.vx*.085+t.giro*.75),-.84,.84)*n+Math.sin(se*1.3)*.022*n,a=w.clamp(t.vy*.062,-.28,.28)*n+Math.sin(se*1.9+1)*.012*n,o=e>.024?2:1,s=e/o;for(let e=0;e<o;e++)ae+=((r-z)*46-ae*9)*s,z+=ae*s,B+=((a-oe)*42-B*9.5)*s,oe+=B*s;V+=(w.clamp(-t.vx*.024,-.24,.24)*n-V)*(1-Math.exp(-6*e)),f.rotation.set(oe,V,z,`YXZ`),f.position.y=Math.sin(se*1.7)*.07*n;let c=0;if(u.position.set(0,0,0),u.rotation.set(0,0,0),U>0){U=Math.max(0,U-e);let t=1-U/fe;c=i?Math.sin(t*Math.PI*2)*.3:-q*Math.PI*2*me(t),u.position.y=Math.sin(t*Math.PI)*(i?.15:.55)}if(J>0){J=Math.max(0,J-e);let t=1-J/pe,n=Math.PI*2*me(t);u.position.y+=Y*(1-Math.cos(n)),u.position.z=-4*Math.sin(n),u.rotation.x=n}u.rotation.z=c,ue+=(6+t.vel*2.4+(t.turbo?14:0))*e,_.rotation.z=ue;let d=w.clamp((t.vel-4)/8,0,1);b.material.opacity=.05+d*.16,b.visible=t.vel>2,v.rotation.y=w.clamp(t.vx*.05,-.4,.4),y.rotation.x=w.clamp(-t.vy*.07,-.4,.4),C.actualizar(e,{vel:Math.min(6,t.vel*.3),giro:w.clamp(-z*1.3,-1,1),enAire:U>0||J>0,lazo:`guardado`,cabeceo:oe*.3}),de+=(w.clamp(t.vx*.09,-.9,.9)-de)*(1-Math.exp(-3.2*e));let p=.25+Math.min(1,t.vel/15)*.75;for(let e=0;e<=X;e++){let t=e/X,r=Math.sin(se*9.5-e*.62)*.15*t*n,i=.12*t+r*.8-de*t*t*.9,a=(p-1)*1.1*t+Math.sin(se*7.2-e*.5+1.2)*.12*t*n+t*.24,o=.1+e*.145*p,s=.15*(1-.18*t),c=Math.sin(se*5.5-e*.45)*.5*t+.35,l=Math.cos(c)*s,u=Math.sin(c)*s,d=e*6;E[d]=i-l,E[d+1]=a-u,E[d+2]=o,E[d+3]=i+l,E[d+4]=a+u,E[d+5]=o}j.needsUpdate=!0,l.updateWorldMatrix(!0,!1);let m=J>0||U>0||t.turbo?1:w.clamp((Math.abs(z)-.3)*3,0,1);for(let e=0;e<2;e++){let n=R[e];for(let e of n)e.z+=t.avance;if(n[1].z-n[0].z>.75){let e=n.pop();n.unshift(e)}ge(e===0?-1:1,he),n[0].x=he.x,n[0].y=he.y,n[0].z=he.z,n[0].a=m;for(let t=0;t<Z;t++){let r=n[t],i=t/25,a=.045+i*.09,o=(e*Z+t)*2;P[o*3]=r.x-a,P[o*3+1]=r.y-a,P[o*3+2]=r.z,P[o*3+3]=r.x+a,P[o*3+4]=r.y+a,P[o*3+5]=r.z;let s=r.a*(1-i)*(1-i)*.75;ne[o*4+3]=s,ne[o*4+7]=s}}I.needsUpdate=!0,L.needsUpdate=!0},voltereta:e=>{U>0||J>0||(q=e,U=fe)},rizo:()=>{i?U=fe:J=pe},celebrar:C.celebrar,animar:C.animar,get enVoltereta(){return U>0},get enRizo(){return J>0},get ladeo(){return z},puntaAla:ge,disponer:()=>{ee=!1,C.disponer();for(let e of a)e.dispose()}}}var ge=6,_e=9,ve=new g(`#fff3d6`),ye=new g(`#8d9aa3`),be=new e(0,0,1);function xe(t){let{camino:n,calmado:r}=t,i=new k,a=[],o=e=>(a.push(e),e),s=o(G(n)),c=o(G(n,{roughness:.6,side:2})),l=c.onBeforeCompile,u=c.customProgramCacheKey;c.customProgramCacheKey=()=>`${u.call(c)}|gajos`,c.onBeforeCompile=(e,t)=>{l.call(c,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        diffuseColor.rgb *= 0.92 + 0.22 * smoothstep(3.0, 7.5, vLocalG.y);`)};let d=null,h=null,_=null,v=new b(new Float32Array(27).fill(1),3),y=(e,t,r,a)=>{let o=new te(e,t,r);return o.instanceMatrix.setUsage(x),o.frustumCulled=!1,o.castShadow=a,a&&(o.customDepthMaterial=n.sombra),i.add(o),o},ee=!0,S=K(W).then(e=>{if(!ee)return;let t=e.get(`globo_tela`),n=e.get(`globo_canasta`),r=e.get(`aro_flores`);if(t){let e=o(t.clone());e.setAttribute(`aTono`,v),d=y(e,c,_e,!1)}n&&(h=y(n,s,_e,!1)),r&&(_=y(r,s,3,!1))}),C=J(t.aniso),T=o(new m(1,1)),E=C.materiales.map(e=>{let t=new k,n=new p(T,e);n.renderOrder=12;let r=new p(T,C.equis);return r.renderOrder=13,r.visible=!1,t.add(n,r),t.visible=!1,i.add(t),{raiz:t,hoja:n,equis:r,escala:1,sopla:0}}),D=Array.from({length:_e},()=>({x:0,y:0,ad:0,esc:1,aro:1,estado:`oculto`,t:0,mece:0})),O=!1,A=.69,M=24,N=null,P=null,ne=0,re=[],F=0,I=null,L=e=>O?{x:(e-1)*6.3,y:e===1?10.2:8.4,e:.68}:{x:(e-1)*10,y:e===1?9.6:8.7,e:1},ie=()=>O?5.9:7.1,R=()=>{for(let e=0;e<3;e++){let t=new g(oe[e]);re.includes(e)&&t.lerp(ye,.78),t.lerp(ve,.08).toArray(v.array,e*3)}v.needsUpdate=!0};R();let z=new f,ae=new e,B=new j,V=new e,se=new f().makeScale(0,0,0),H=new e,U=new e;return{grupo:i,listo:S,poner:(e,t,n)=>{re=t,A=C.poner(e,t,n),R()},entrar:e=>{O=e,P=null,ne=0,N=null;for(let e=0;e<3;e++){let t=D[e];t.estado=`entra`,t.t=-e*.16,t.esc=L(e).e,t.aro=0,t.ad=100,E[e].sopla=0,E[e].escala=.7}},marcar:e=>{N=e},abrir:(e,t)=>{D[e].aro=t},acierto:e=>{E[e].sopla=1;let t=3+F%ge;F++;let n=D[e],r=D[t];r.estado=`desfila`,r.t=0,r.x=n.x,r.y=n.y+4,r.ad=Math.max(12,n.ad),r.esc=n.esc,new g(oe[e]).lerp(ve,.08).toArray(v.array,t*3),v.needsUpdate=!0;for(let t=0;t<3;t++)t!==e&&D[t].estado!==`oculto`&&(D[t].estado=`sale`,D[t].t=0);N=null},error:e=>{D[e].estado=`no`,D[e].t=0,P=null,ne=0,D[e].aro=0,N=null},salir:()=>{for(let e=0;e<3;e++)D[e].estado!==`oculto`&&(D[e].estado=`oculto`);P=null,ne=0},acompanar:(e,t,n)=>{M=e,P=t,ne=n},centro:(e,t)=>t.set(D[e].x,D[e].y,D[e].ad),tope:()=>{let e=ie()*A*.5;return L(1).y+Math.max(e,O?2.6:3.4)+.4},enPantalla:(e,t,r,i)=>{for(let a=0;a<3;a++){let o=D[a];if(o.estado===`oculto`||o.estado===`sale`){i(a,0,0,0,0);continue}let s=4.3*o.esc;if(n.aMundo(o.x-s,o.y+s,o.ad,H).project(e),n.aMundo(o.x+s,o.y-s,o.ad,U).project(e),H.z>1||U.z>1){i(a,0,0,0,0);continue}let c=(H.x+1)*.5*t,l=(U.x+1)*.5*t,u=(1-H.y)*.5*r,d=(1-U.y)*.5*r;i(a,Math.min(c,l),Math.min(u,d),Math.abs(l-c),Math.abs(d-u))}},reunir:e=>{I=e},ocultar:()=>{for(let e of D)e.estado=`oculto`;F=0,I=null},actualizar:(e,t,i)=>{for(let a=0;a<_e;a++){let o=D[a];if(o.estado===`oculto`){d?.setMatrixAt(a,se),h?.setMatrixAt(a,se),a<3&&(_?.setMatrixAt(a,se),E[a].raiz.visible=!1);continue}o.t+=e;let s=a*1.7,c=r?.4:1,l=Math.sin(i*.9+s)*.035*c;if(a<3){let t=L(a);if(o.estado===`entra`){let e=Math.min(1,o.t/1.5),n=1-(1-e)**3;o.x=t.x*(1.7-.7*n),o.y=t.y+(1-n)*15,o.ad=M+(1-n)*74,e>=1&&(o.estado=`quieto`)}else if(o.estado===`sale`)o.y+=(6+o.t*14)*e,o.x+=Math.sign(t.x||(a===1?.4:1))*5*e,o.ad+=9*e,o.t>2.4&&(o.estado=`oculto`);else{let n=M-(P===a?ne:0);o.x+=(t.x-o.x)*(1-Math.exp(-6*e)),o.y+=(t.y-o.y)*(1-Math.exp(-6*e)),o.ad=n,o.estado===`no`&&(l+=Math.sin(o.t*11)*.13*Math.max(0,1-o.t/1.1)*c,o.t>1.2&&(o.estado=`quieto`))}o.esc+=(t.e-o.esc)*(1-Math.exp(-7*e))}else{let t=a-3,n=t%2?1:-1,r=Math.floor(t/2),i=I===null?n*(15+r*5):(t-(Math.min(F,ge)-1)/2)*6.4,s=I===null?17+r*3.5:11+Math.abs(i)*.18,c=I===null?74+r*17:I+Math.abs(i)*.3,l=1-Math.exp(-(I===null?.9:1.5)*e);o.x+=(i-o.x)*l,o.y+=(s-o.y)*l,o.ad+=(c-o.ad)*l,o.esc+=(.95-o.esc)*l}let u=o.y+Math.sin(i*1.1+s)*.22*c,f=o.x+Math.sin(i*.7+s)*.12*c,p=a<3&&P===a?w.lerp(o.esc,1.02,o.aro):o.esc;B.setFromAxisAngle(be,l);let m=4.15*p;if(ae.set(f-Math.sin(l)*m,u+Math.cos(l)*m,-o.ad),V.setScalar(o.esc),z.compose(ae,B,V),d?.setMatrixAt(a,z),h?.setMatrixAt(a,z),a<3){let r=N===a?1.05:1;ae.set(f,u,-o.ad),B.setFromAxisAngle(be,l*1.4),V.setScalar(p*r),z.compose(ae,B,V),_?.setMatrixAt(a,z);let i=E[a];i.sopla>0&&(i.sopla+=e/.38,i.sopla>=2&&(i.sopla=0));let s=i.sopla>0?i.sopla-1:0,c=re.includes(a),d=(c?.9:N===a?1.1:1)*(o.estado===`sale`?.8:1);i.escala+=(d-i.escala)*(1-Math.exp(-10*e));let m=ie(),h=m*A;if(i.raiz.visible=o.ad>1.5&&s<1,i.raiz.visible){n.aMundo(f,u,o.ad-.7,H),i.raiz.position.copy(H),i.raiz.quaternion.copy(t.quaternion),i.raiz.rotateZ(c?l*2-.07:l),i.raiz.scale.setScalar(i.escala*(1+s*.9)),i.hoja.scale.set(m,h,1),i.equis.visible=c,i.equis.scale.setScalar(m*.26),i.equis.position.set(m*.46,h*.42,.03);let e=o.estado===`sale`?Math.max(0,1-o.t*1.4):1-s;C.materiales[a].opacity=e,i.equis.visible=c&&e>.5}}}d&&(d.instanceMatrix.needsUpdate=!0),h&&(h.instanceMatrix.needsUpdate=!0),_&&(_.instanceMatrix.needsUpdate=!0)},disponer:()=>{ee=!1,d?.dispose(),h?.dispose(),_?.dispose(),C.disponer();for(let e of a)e.dispose()}}}function Se(n){let{camino:r,relieve:s,paisaje:h,calidad:_}=n,v=new k,y=[],T=e=>(y.push(e),e),E=T(G(r)),D=_!==`baja`,O=new Map,P={};for(let e of[`arco`,`cascada`,`puente`,`cometas`,`condor`,`garzas`,`nube`,`molinetas`]){let t=new k;t.visible=!1,P[e]=t,v.add(t)}let F=(e,t,n)=>{let r=e.onBeforeCompile,i=e.customProgramCacheKey;return e.customProgramCacheKey=()=>`${i.call(e)}|${t}`,e.onBeforeCompile=(t,i)=>{r.call(e,t,i),n(t)},e},I=(e,t,n,r)=>{let i=new o(e,t,n,Math.round(e/1.2),Math.round(t/1.2),Math.round(n/1.6)),a=i.attributes.position,s=new g(h.colores.roca),l=s.clone().lerp(new g(`#efe3cc`),.38),u=new g(h.colores.pasto).lerp(new g(h.colores.pastoPunta),.35),d=new Float32Array(a.count*3),f=new g;for(let i=0;i<a.count;i++){let o=a.getX(i),c=a.getY(i),p=a.getZ(i),m=Math.sin(o*.9+c*.35+r)*.5+Math.sin(p*1.1-c*.6+r*1.7)*.4+Math.sin(c*1.9+o*1.7+r*.6)*.28,h=1-.14*Math.abs(o/e*2)**3*Math.abs(p/n*2)**3,g=1+.1*(.5-c/t);a.setXYZ(i,o*h*g+m*.42,c+(c>t*.49?m*.5:0),p*h*g+m*.55);let _=.5+.5*Math.sin(c*2.4+m*1.3);f.copy(s).lerp(l,.2+.6*_).multiplyScalar(.72+.34*(c/t+.5)),c>t*.46&&f.lerp(u,.85),f.toArray(d,i*3)}i.setAttribute(`color`,new c(d,3)),i.deleteAttribute(`uv`);let p=i.toNonIndexed();return i.dispose(),p.computeVertexNormals(),p},ie=()=>{let e=P.cascada,t=[I(15,10,9,2.1).translate(0,19,-5.4),I(19,9,11,4.4).translate(0,10.6,-4.3),I(25,8,13,7.2).translate(0,3,-2.6),I(9,13,8,9.9).translate(-11,6,-5),I(8,10,8,1.3).translate(11.5,4.4,-4)],n=T(ue(t,!1));for(let e of t)e.dispose();e.add(H(n,E,r,D));let i=[[24.3,-2.2,4.2],[24,-.2,4.4],[20,.75,4.8],[15.4,1,5.2],[15,2.1,5.8],[11,2.75,6.2],[7.4,3,6.6],[7,4.3,7.4],[3.4,5.1,8],[.1,5.5,9]],a=[],o=[],s=[],l=0;i.forEach(([e,t,n],r)=>{r&&(l+=Math.hypot(e-i[r-1][0],t-i[r-1][1]));for(let r=0;r<=8;r++){let i=r/8;a.push((i-.5)*n,e,t+.5-.7*(2*i-1)**2),o.push(i,l)}if(r)for(let e=0;e<8;e++){let t=(r-1)*9+e,n=r*9+e;s.push(t,n,t+1,n,n+1,t+1)}});let u=T(new d);u.setAttribute(`position`,new C(a,3)),u.setAttribute(`uv`,new C(o,2)),u.setIndex(s);let f=T(new A({uniforms:{...r.uniforms,uNiebla:{value:new g(h.colores.niebla)}},vertexShader:`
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
        `,transparent:!0,side:2})),m=new p(u,f);m.frustumCulled=!1,m.renderOrder=1,e.add(m);let v=_===`baja`?10:22,y=U(77),b=new Float32Array(v*3),x=new Float32Array(v*2);for(let e=0;e<v;e++){let t=e%4==0?[15,2]:e%4==1?[7,4.4]:[.6,6.6];b[e*3]=(y()-.5)*9,b[e*3+1]=t[0],b[e*3+2]=t[1]+y()*2.4,x[e*2]=y(),x[e*2+1]=4.5+y()*4}let S=T(new d);S.setAttribute(`position`,new c(b,3)),S.setAttribute(`aDatos`,new c(x,2));let w=T(new A({uniforms:{...r.uniforms},vertexShader:`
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
        `,transparent:!0,depthWrite:!1})),O=new ee(S,w);O.frustumCulled=!1,O.renderOrder=8,e.add(O);let k=T(new N(10.4,14.6,56,1,0,Math.PI)),te=T(new A({uniforms:{...r.uniforms},vertexShader:`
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
        `,transparent:!0,depthWrite:!1,side:2})),j=new p(k,te);j.name=`arcoiris`,j.frustumCulled=!1,j.renderOrder=9,e.add(j)},R=_===`baja`?7:14,z=null,ae=Array.from({length:R},(e,t)=>{let n=U(300+t*17);return{x:9.6+n()*4.4,z:-8+t/R*26+n()*2,demora:n()*.9,vx:.4+n()*1.2,vy:1.6+n()*1.6,vz:8+n()*6,fase:n()*6}}),oe=()=>{let n=new g(`#fffdf6`),i=new g(`#f0a13a`),o=[],s=(e,t)=>{let n=e.index?e.toNonIndexed():e,r=n.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)t.toArray(i,e*3);n.setAttribute(`color`,new c(i,3)),n.deleteAttribute(`uv`),o.push(n)};s(new re(.2,10,8).scale(.8,.8,2.1),n),s(new a(new t([new e(0,.05,-.36),new e(0,.26,-.52),new e(0,.3,-.68),new e(0,.24,-.84)]),8,.055,6),n),s(new u(.035,.26,6).rotateX(-Math.PI/2).translate(0,.22,-1),i),s(new l(.016,.016,.6,5).rotateX(Math.PI/2-.12).translate(.05,-.06,.66),i),s(new l(.016,.016,.6,5).rotateX(Math.PI/2-.12).translate(-.05,-.06,.66),i);for(let e of[-1,1]){let t=new m(1.05,.46,6,1).rotateX(-Math.PI/2).translate(e*.6,.06,0),r=t.attributes.position;for(let e=0;e<r.count;e++){let t=Math.abs(r.getX(e))/1.12;r.setZ(e,r.getZ(e)*(1-.55*t*t)+t*t*.22)}s(t,n)}let d=T(ue(o,!1));for(let e of o)e.dispose();d.computeVertexNormals();let f=new Float32Array(R);ae.forEach((e,t)=>f[t]=e.fase),d.setAttribute(`aFase`,new b(f,1));let p=T(F(G(r,{side:2,roughness:.9}),`garza`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aFase;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
            float alaG = max(0.0, abs(position.x) - 0.1);
            float bate = sin(uTiempo * 9.0 + aFase);
            transformed.y += alaG * (bate * 0.95 + 0.12) - alaG * alaG * bate * 0.25;
            transformed.x *= 1.0 - 0.16 * abs(bate) * step(0.1, abs(position.x));`)}));z=new te(d,p,R),z.frustumCulled=!1,z.instanceMatrix.setUsage(x),P.garzas.add(z)},B=()=>{let e=_===`baja`?16:34,t=U(512),n=new m(1,1),i=T(new S);i.setIndex(n.index),i.setAttribute(`position`,n.attributes.position),i.setAttribute(`uv`,n.attributes.uv);let a=new Float32Array(e*4),o=new Float32Array(e*2);for(let n=0;n<e;n++){let r=t()*Math.PI*2,i=n%5==0?4+t()*3:9+t()*7;a[n*4]=Math.cos(r)*i,a[n*4+1]=9.5+Math.sin(r)*i*.72,a[n*4+2]=-(n/e)*46,a[n*4+3]=10+t()*9,o[n*2]=t()*6.28,o[n*2+1]=t()}i.setAttribute(`aNube`,new b(a,4)),i.setAttribute(`aExtra`,new b(o,2)),i.instanceCount=e;let s=T(new A({uniforms:{...r.uniforms,uSombra:{value:new g(h.colores.niebla).lerp(new g(`#ffffff`),.35)},uLuz:{value:new g(`#fff6e6`)}},vertexShader:`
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
        `,transparent:!0,depthWrite:!1})),c=new p(i,s);c.frustumCulled=!1,c.renderOrder=10,P.nube.add(c)},V=null,se={value:0},ce=null,le=[],J=null,de=new Float32Array(288),fe=[{x:6.5,y:15.5,z:3,t:2.4},{x:11.5,y:18.5,z:-7,t:2.7},{x:3.5,y:18.8,z:-13,t:2.3},{x:15,y:14.2,z:-17,t:2.6},{x:8,y:21,z:-24,t:2.8},{x:12.5,y:16.5,z:-31,t:2.4}],pe=[{x:17.5,z:0,e:1.25},{x:21.5,z:-9,e:1.5},{x:16.5,z:-19,e:1.15}],Y=new f,X=new j,Z=new e,me=new e,he=new M,ge=!0,_e=K(W).then(e=>{if(!ge)return;let t=e.get(`arco_piedra`);t&&P.arco.add(H(t,E,r,D));let n=e.get(`puente_hamaca`);if(n){let e=H(n,E,r,D);e.position.y=7.4;let t=[I(6.5,8.4,6,3.3).translate(-14,3.4,0),I(6.5,8.4,6,8.1).translate(14,3.4,0)],i=T(ue(t,!1));for(let e of t)e.dispose();P.puente.add(e,H(i,E,r,D))}let a=e.get(`condor`);if(a){let e=T(F(G(r),`condor`,e=>{e.uniforms.uAla=se,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uAla;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
              float alaC = max(0.0, abs(position.x) - 0.25);
              transformed.y += alaC * alaC * uAla * 0.55 + alaC * uAla * 0.18;
              transformed.x *= 1.0 - 0.07 * abs(uAla) * step(0.25, abs(position.x));`)}));V=H(a,e,r,D),V.scale.setScalar(1.75),P.condor.add(V)}[`cometa_rombo`,`cometa_caja`,`cometa_pez`].forEach((t,n)=>{let i=e.get(t);if(i)for(let e of[n,n+3]){let t=H(i,E,r,!1);t.scale.setScalar(fe[e].t),le[e]=t,P.cometas.add(t)}});let o=T(new d),s=new c(de,3);s.setUsage(x),o.setAttribute(`position`,s),J=new i(o,T(r.doblar(new ne({color:`#fff8e6`,transparent:!0,opacity:.8})))),J.frustumCulled=!1,P.cometas.add(J);let l=e.get(`molino_viento`),u=e.get(`molineta_aspas`);if(l){let e=new te(l,E,pe.length);e.frustumCulled=!1,e.castShadow=D,e.customDepthMaterial=r.sombra,e.name=`torres`,P.molinetas.add(e)}u&&(ce=new te(u,E,pe.length),ce.frustumCulled=!1,ce.instanceMatrix.setUsage(x),P.molinetas.add(ce)),O.has(`molinetas`)&&ye(O.get(`molinetas`))});ie(),oe(),B();let ve=[0,0,0];function ye(e){let t=P.molinetas.getObjectByName(`torres`);pe.forEach((n,r)=>{ve[r]=s.altura(e.lado*n.x,e.s-n.z)-.3,Y.compose(Z.set(e.lado*n.x,ve[r],n.z),X.setFromEuler(he.set(0,e.lado*(Math.PI*.78),0)),me.setScalar(n.e)),t?.setMatrixAt(r,Y)}),t&&(t.instanceMatrix.needsUpdate=!0)}let be=0;return{grupo:v,listo:_e,poner:(e,t,n)=>{let r={s:t,lado:n,avisado:!1,t:0,grupo:P[e]};O.set(e,r);let i=r.grupo;if(i.position.set(0,0,0),i.rotation.set(0,0,0),e===`cascada`){let e=i.getObjectByName(`arcoiris`);return i.rotation.y=-n*.98,i.position.x=n*20.5,e&&(e.rotation.y=n*.98,e.position.set(n>0?-5.6:5.6,-.4,9.6)),{s:t,x:n*5.2,y:7.6}}if(e===`arco`)return i.position.y=-.4,{s:t,x:0,y:5.6};if(e===`puente`)return{s:t,x:0,y:3.6};if(e===`nube`)return{s:t+20,x:0,y:9.5};if(e===`garzas`)return{s:t,x:n*2.4,y:4.4};if(e===`cometas`)return{s:t+14,x:-n*1.5,y:9.6};if(e===`molinetas`)return ye(r),{s:t+8,x:n*4.4,y:7.8}},libre:e=>{let t=9,n=O.get(`arco`);n&&(t=Math.min(t,4.2+4.8*q(5,30,Math.abs(n.s-e))));let r=O.get(`puente`);return r&&(t=Math.min(t,6.4+2.6*q(5,26,Math.abs(r.s-e)))),t},actualizar:(e,t,n,r,i)=>{let a=0;for(let[o,c]of O){let l=c.s-t,u=o===`nube`?-58:o===`cometas`||o===`molinetas`?-52:-40;if(c.grupo.visible=l<188&&l>u,!c.grupo.visible){l<=u&&O.delete(o);continue}c.grupo.position.z=-l;let d=o===`condor`?40:o===`garzas`?34:o===`cascada`?46:12;if(!c.avisado&&l<d&&(c.avisado=!0,i(o)),c.avisado&&(c.t+=e),o===`condor`&&V){c.grupo.position.z=0;let t=q(0,2.2,c.t),i=q(7.6,11,c.t),a=c.lado,s=r.x+a*5.6,l=w.lerp(a*30,s,t)+i*a*34,u=w.lerp(25,r.y+1.1+Math.sin(n*.9)*.5,t)+i*12,d=w.lerp(-72,-3.2,t)-i*30,f=(l-V.position.x)/Math.max(e,.001);V.position.set(l,u,d),V.rotation.set(0,w.clamp(-f*.03,-.8,.8)+a*.12*(1-i),w.clamp(-f*.045,-.75,.75),`YXZ`),se.value=Math.sin(n*2.1)*.45*(.35+.65*Math.max(0,Math.sin(n*.55)))+.3,V.visible=c.avisado,c.t>11.4&&O.delete(o),c.grupo.visible=c.t<=11.4}else if(o===`garzas`&&z){for(let e=0;e<R;e++){let t=ae[e],n=Math.max(0,c.t-t.demora),r=s.altura(c.lado*t.x,c.s-t.z)+.35,i=n*t.vy+Math.min(n,1.5)*.7;Z.set(c.lado*(t.x-n*t.vx*2.2),r+i,t.z-n*t.vz);let a=c.lado*Math.min(1,n*.5)*.35;Y.compose(Z,X.setFromEuler(he.set(n>0?.18:0,a,a*.6)),me.setScalar(1.35)),z.setMatrixAt(e,Y)}z.instanceMatrix.needsUpdate=!0}else if(o===`nube`){let e=-l;a=q(-4,12,e)*(1-q(34,48,e))}else if(o===`cometas`){for(let e=0;e<fe.length;e++){let t=le[e],r=fe[e],i=n*(.9+e*.11)+e*2.1,a=c.lado*r.x+Math.sin(i)*1.3,o=r.y+Math.cos(i*1.3)*.9;t&&(t.position.set(a,o,r.z),t.rotation.set(Math.sin(i*1.7)*.12,Math.PI+c.lado*.4+Math.sin(i*.8)*.25,Math.cos(i)*.32));let l=c.lado*(24+e%3*2.5),u=s.altura(l,c.s-(r.z+6))+1.2;for(let t=0;t<8;t++)for(let n=0;n<2;n++){let i=(t+n)/8,s=(e*8+t)*6+n*3;de[s]=a+(l-a)*i,de[s+1]=o+(u-o)*i-Math.sin(i*Math.PI)*1.8,de[s+2]=r.z+6*i}}J&&(J.geometry.attributes.position.needsUpdate=!0)}else o===`molinetas`&&ce&&(pe.forEach((e,t)=>{let r=c.lado*(Math.PI*.78);X.setFromEuler(he.set(0,r,0)),Z.set(0,5.76,-.64).multiplyScalar(e.e).applyQuaternion(X).add(me.set(c.lado*e.x,ve[t],e.z)),X.setFromEuler(he.set(0,r,n*(2.6+t*.5),`YXZ`)),Y.compose(Z,X,me.setScalar(e.e*1.35)),ce.setMatrixAt(t,Y)}),ce.instanceMatrix.needsUpdate=!0)}be=a},get nube(){return be},disponer:()=>{ge=!1,z?.dispose(),ce?.dispose();for(let e of y)e.dispose()}}}var Ce=9.4,we=.78;function Te(e,t){let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)t.toArray(r,e*3);return e.setAttribute(`color`,new c(r,3)),e.deleteAttribute(`uv`),e}function Ee(n,r,i=66){let s=new k;s.visible=!1;let c=U(91),u=[],f=[new g(`#c08a52`),new g(`#ad7843`),new g(`#d09c62`),new g(`#b98350`)],p=new g(`#7a5230`),m=new g(`#fff6e2`),h=(e,t,n,r,i,a=0)=>{a&&e.rotateY(a),e.translate(n,r,i);let o=e.index?e.toNonIndexed():e;u.push(Te(o,t))},_=.92,v=Math.floor(i/_);for(let e=0;e<v;e++){let t=f[Math.floor(c()*f.length)].clone().multiplyScalar(.92+c()*.16);h(new o(Ce+c()*.3,.14,.8500000000000001),t,(c()-.5)*.12,.71+(c()-.5)*.02,-e*_)}for(let e=2;e<v-2;e+=5)h(new o(.34,.03,2.2),m,0,.795,-e*_);for(let e of[-1,1]){h(new o(.22,.24,i),p,e*(Ce/2-.5),.52,-i/2),h(new o(.16,.12,i),p,e*4.72,.8300000000000001,-i/2);for(let t=0;t<=i;t+=5.5)h(new l(.15,.18,2.6,8),p,e*4.82,.08000000000000007,-t),h(new re(.19,8,6),m,e*4.82,1.42,-t)}let y=[`#e8473b`,`#ffc93c`,`#2f9be0`,`#43b36a`,`#f08bb4`,`#8a5fd0`].map(e=>new g(e)),b=(e,t,n,r,i)=>{let a=new d;a.setAttribute(`position`,new C([-.24,0,0,.24,0,0,0,-.6,0],3)),a.setAttribute(`normal`,new C([0,.4,1,0,.4,1,0,.4,1],3)),a.rotateY(r),a.translate(e,t,n),u.push(Te(a,i))},ee=(e,n,r,i)=>{let o=Math.atan2(n.x-e.x,n.z-e.z)+Math.PI/2,s=[];for(let t=0;t<=i;t++){let a=t/i,c=e.clone().lerp(n,a);c.y-=r*4*a*(1-a),s.push(c),t>0&&t<i&&b(c.x,c.y,c.z,o,y[(t+u.length)%y.length])}let c=new a(new t(s),i*2,.028,4).toNonIndexed();u.push(Te(c,m))},x=(e,t)=>h(new l(.09,.12,5.4,8),p,e,2.6799999999999997,-t),S=5.25,w=5.28,T=r===`baja`?[4,34,62]:[4,18.5,33,47.5,62];for(let e of T)for(let t of[-1,1])x(t*S,e);for(let t=0;t<T.length-1;t++)for(let n of[-1,1])ee(new e(n*S,w,-T[t]),new e(n*S,w,-T[t+1]),.9,r===`baja`?8:14);let E=ue(u,!1);for(let e of u)e.dispose();let D=G(n,{roughness:.82,side:2}),O=H(E,D,n,r!==`baja`);s.add(O);let A=null;return{grupo:s,alto:we,largo:i,poner:e=>{A=e},actualizar:e=>{let t=A===null?999:A-e;s.visible=t>-i-22&&t<184,s.position.z=-t},disponer:()=>{E.dispose(),D.dispose()}}}var De=.3;function Oe(t,n,r,i){let a=r.vuelo??{agua:`#2c7f92`,aguaClara:`#8fd8cf`},o=new m(27,222,14,90);o.rotateX(-Math.PI/2),o.translate(0,0,-89);let s=!0,c=()=>{},l=new Promise(e=>c=e),u=new P().load(D(`/texturas/aventura/agua.webp`),()=>s&&c(),void 0,()=>c());u.wrapS=u.wrapT=E,u.anisotropy=i===`baja`?1:4;let d={value:new e(0,9,0)},f=new A({uniforms:{...t.uniforms,uAvion:d,uTexAgua:{value:u},uAgua:{value:new g(a.agua)},uClara:{value:new g(a.aguaClara)},uCieloR:{value:new g(r.colores.cielo)},uNiebla:{value:new g(r.colores.niebla)},uSolC:{value:new g(r.colores.sol)},uSolD:{value:ie.clone()}},vertexShader:`
      ${L}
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
      ${n.glsl}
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
    `,transparent:!0}),h=new p(o,f);return h.frustumCulled=!1,h.renderOrder=-2,{malla:h,listo:l,nivel:De,avion:(e,t,n)=>{d.value.set(e,t,n)},disponer:()=>{s=!1,o.dispose(),f.dispose(),u.dispose()}}}var ke=48;function Ae(e){let t=new Float32Array(144).fill(0),n=new Float32Array(96),r=Array(ke).fill(!1),i=new Float32Array(ke).fill(-1),a=0;for(let e=0;e<ke;e++)n[e*2]=2,n[e*2+1]=e*1.37;let o=new d,s=new c(t,3),l=new c(n,2);l.setUsage(x),o.setAttribute(`position`,s),o.setAttribute(`aEstado`,l);let u={value:new T},f={value:700},p=new A({uniforms:{...e.uniforms,uAvion:u,uAlto:f},vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),m=new ee(o,p);return m.frustumCulled=!1,m.renderOrder=7,{puntos:m,poner:e=>{for(let o of e){let e=a;a=(a+1)%ke,t[e*3]=o.x,t[e*3+1]=o.y,t[e*3+2]=o.s,n[e*2]=0,r[e]=!0,i[e]=-1}s.needsUpdate=!0,l.needsUpdate=!0},recoger:(e,n,a,o,s)=>{for(let c=0;c<ke;c++)!r[c]||Math.abs(t[c*3+2]-a)>2.2||Math.hypot(t[c*3]-e,t[c*3+1]-n)>o||(r[c]=!1,i[c]=0,s(t[c*3],t[c*3+1]))},actualizar:(e,t,r,a)=>{u.value.set(t,r+.4),f.value=a;let o=!1;for(let t=0;t<ke;t++)i[t]<0||(i[t]+=e/.42,n[t*2]=i[t]>=1?2:i[t],i[t]>=1&&(i[t]=-1),o=!0);o&&(l.needsUpdate=!0)},disponer:()=>{o.dispose(),p.dispose()}}}var je=7,Q=88,Me=1.75,Ne=40;function Pe(e,t,n,r,i,a){let o=U(r*977+13),s=o()>.5?1:-1,c=i===0?1.1+o()*.4:1.5+o()*.7,l=i===0?4.6:6.4,u=Math.PI*2*c/t,d=o()*Math.PI*2,f=u*(1.15+o()*.5),p=8+o()*1.2;return{s0:e,largo:t,x:t=>{let r=t-e,i=q(0,26,r),o=n.x*(1-i)+s*l*Math.sin(u*r)*i;return a&&(o+=(a.x-o)*Math.exp(-(((t-a.s)/17)**2))),o},y:t=>{let r=t-e,i=q(0,30,r),o=n.y*(1-i)+(p+3.3*Math.sin(f*r+d))*i;return a&&(o+=(a.y-o)*Math.exp(-(((t-a.s)/19)**2))),w.clamp(o,3.3,13)}}}function Fe(e,t){let n=new k;n.visible=!1;let r=1246,i=new Float32Array(r*3),a=new Float32Array(r),o=new Float32Array(r*3),s=[];for(let e=0;e<je;e++)for(let t=0;t<=Q;t++){let n=(e*89+t)*2;for(let r=0;r<2;r++)o[(n+r)*3]=r*2-1,o[(n+r)*3+1]=e,o[(n+r)*3+2]=t/Q;t<Q&&s.push(n,n+1,n+2,n+1,n+3,n+2)}let l=new d,u=new c(i,3),f=new c(a,1);l.setAttribute(`position`,u),l.setAttribute(`aAngulo`,f),l.setAttribute(`aDatos`,new c(o,3)),l.setIndex(s);let m={value:0},h={value:0},_=new A({uniforms:{...e.uniforms,uDentro:m,uVer:h},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:2}),v=new p(l,_);v.frustumCulled=!1,v.renderOrder=5,n.add(v);let y=t===`baja`?14:t===`media`?26:Ne,b=new Float32Array(y*3),S=new Float32Array(y*2),C=new Float32Array(y*3),w=U(4711),T=[`#8fce52`,`#ffd45e`,`#ff9d6b`,`#f7a8c4`,`#c9ec7a`].map(e=>new g(e)),E=Array.from({length:y},(e,t)=>(T[t%T.length].toArray(C,t*3),S[t*2]=w()*6.28,S[t*2+1]=.7+w()*.6,{u:w(),r:.4+w()*1.5,a:w()*6.28,v:7+w()*6})),D=new d,O=new c(b,3);O.setUsage(x),D.setAttribute(`position`,O),D.setAttribute(`aDatos`,new c(S,2)),D.setAttribute(`aColor`,new c(C,3));let te=new A({uniforms:{...e.uniforms,uVer:h},vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),j=new ee(D,te);j.frustumCulled=!1,j.renderOrder=6,n.add(j);let M=null,N=0;return{grupo:n,poner:e=>{if(M=e,e){for(let t=0;t<=Q;t++){let n=e.s0+t/Q*e.largo,r=e.x(n),o=e.y(n);for(let s=0;s<je;s++){let c=(s*89+t)*2,l=s/je*Math.PI*2+(n-e.s0)*(.062+s%3*.012);for(let e=0;e<2;e++)i[(c+e)*3]=r,i[(c+e)*3+1]=o,i[(c+e)*3+2]=n,a[c+e]=l}}u.needsUpdate=!0,f.needsUpdate=!0}},en:e=>M&&e>=M.s0&&e<=M.s0+M.largo?{x:M.x(e),y:M.y(e)}:null,actualizar:(e,t,r,i,a)=>{if(N+=((M?a:0)-N)*(1-Math.exp(-2.6*e)),n.visible=N>.02,h.value=N,m.value+=(i-m.value)*(1-Math.exp(-5*e)),n.visible&&M){for(let e=0;e<y;e++){let n=E[e],i=((n.u*98+r*n.v)%98+98)%98-8,a=t+i,o=a>M.s0+4&&a<M.s0+M.largo-6,s=n.a+r*1.7+a*.09;b[e*3]=o?M.x(a)+Math.cos(s)*n.r:0,b[e*3+1]=o?M.y(a)+Math.sin(s)*n.r:-40,b[e*3+2]=-i}O.needsUpdate=!0}},disponer:()=>{l.dispose(),_.dispose(),D.dispose(),te.dispose()}}}var Ie=9,Le=17,Re=25,ze=10,Be=3,Ve=112,He=4.5,Ue=1.61,We=[`avioneta`,`viento`,`pajaros`,`quebrada`,`aguila`,`globo-inflar`,`arpa`,`aplausos`,`celebran-1`,`celebran-2`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`,`chapuzon-1`,`chapuzon-2`],Ge=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Ke={valle:[`arco`,`garzas`,`cascada`,`cometas`,`puente`,`nube`,`condor`],cafetal:[`molinetas`,`cascada`,`cometas`,`puente`,`garzas`,`nube`,`arco`],paramo:[`condor`,`cascada`,`arco`,`nube`,`garzas`,`cometas`,`molinetas`]};function qe(t,n){let{paisaje:r,datos:i,avisos:a,calmado:o}=n,c=ae(i.grado),l=se(t,{paisaje:r,calidad:n.calidad,alPerderse:a.alPerderse}),{lienzo:u,camino:d,relieve:f,particulas:h}=l,{camara:_,escena:y}=u,b=y.fog,ee=b.color.clone(),x=new g(`#f7f3ea`),S=n.calidad===`baja`?1:u.renderer.capabilities.getMaxAnisotropy(),C=Oe(d,f,r,n.calidad),T=Fe(d,n.calidad),E=Ae(d),D=Se({camino:d,relieve:f,paisaje:r,calidad:n.calidad,calmado:o}),O=xe({camino:d,calidad:n.calidad,aniso:S,calmado:o}),k=Ee(d,n.calidad),A=he({camino:d,calidad:n.calidad,calmado:o});y.add(C.malla,T.grupo,E.puntos,D.grupo,O.grupo,k.grupo,A.grupo,A.estelas);let te=new m(4,4),j=new s({color:`#fffaf0`,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1}),M=new p(te,j);M.position.z=-.5,M.renderOrder=30,M.visible=!1,_.add(M),y.add(_);let N=V(),P=[],ne=null,re=null,F=null,I=e=>{for(let e of P)e.detener();P=[],ne=re=F=null,e&&(ne=N.bucle(`avioneta`,.05),re=N.bucle(`viento`,.05),F=N.bucle(`quebrada`,.02),P=[ne,re,F],r.id!==`paramo`&&P.push(N.bucle(`pajaros`,.12)))},L=!0,ie=Promise.all([l.listo,C.listo,A.listo,A.poner(n.piloto),D.listo,O.listo,N.cargar(We).catch(()=>void 0)]).then(()=>void 0),R=k.alto+Ue,z=`salida`,H=0,W=0,G=0,K=0,ce=0,le=Ve,J=5,ue=null,de=[],fe=0,pe=0,Y=0,X=0,Z=R,me=0,ge=0,_e=9,ve=0,ye=0,be=0,Ce=0,we=0,Te=9,De=0,ke=1,je=null,Q=null,Me=null,Ne=0,qe=24,Je=0,Ye=null,Xe=0,Ze=!1,$=0,Qe=0,$e=0,et=!1,tt=0,nt=[],rt=0,it=0,at=0,ot=R,st=50,ct=0,lt=0,ut=0,dt=0,ft=!1,pt=new e,mt=new e,ht=new e,gt=new e,_t=new e,vt=new e,yt=new e,bt=new e;k.poner(-9);let xt=1+(i.id.length*7+r.id.length*13)%50,St=U(xt*131+Math.floor(Math.random()*997)),Ct=()=>_.aspect<1,wt=()=>{let e=t.clientWidth||390,n=t.clientHeight||700;return(e<n?e*.31:Math.min(e*.22,n*.42))*u.nitidez()},Tt=()=>{ce=G,le=Ve,z=`libre`,W=0,Q=je=Me=null,a.alCarril(null);let e=Ke[r.id]??Ke.valle,t=e[fe%e.length],n=St()>.5?1:-1,i=D.poner(t,G+(fe===0?96:84),n);fe++;let o=Pe(G+6,214,{x:X,y:Math.max(4,Z)},Math.floor(St()*900)+1,c,i);T.poner(o);let s=c===0?14:18,l=[];for(let e=0;e<s;e++){let t=G+30+118/s*e+Math.floor(e/4)*2.4,n=e%5==4?2.3:.35,r=St()*Math.PI*2;l.push({x:w.clamp(o.x(t)+Math.cos(r)*n,-8.6,8.6),y:Math.max(3,o.y(t)+Math.sin(r)*n*.8),s:t})}E.poner(l)},Et=e=>{z=`globos`,W=0,Q=je=Me=null,de=e.probadas,Ne=0,qe=Ct()?20:24,O.poner(e.opciones,e.probadas,wt()),O.acompanar(qe,null,0),O.entrar(Ct()),N.sonar(`globo-inflar`,{volumen:.6})||B.sonarCampanitaAro(),a.alPuente()},Dt=e=>{Q=e,je=e,z=`cruce`,W=0,O.marcar(e),a.alCarril(e),a.alElegir(e),N.sonar(`silbido-largo`,{volumen:.25})||B.sonarCambioCarril()},Ot=e=>{z!==`globos`||Q!==null||de.includes(e)||(W<1.75?Me=e:Dt(e))},kt=()=>{z!==`salida`&&z!==`despegue`&&z!==`fin`&&z!==`aterriza`&&z!==`cruce`&&z!==`pasa`&&(De>0||(De=1.1,Math.abs(me)>.6&&(ke=me>0?1:-1),A.voltereta(ke),B.sonarSaltoRampaRally()))},At=()=>{z!==`libre`&&z!==`anuncio`||be<100||Ce>.2||(be=0,Ce=Be,B.sonarImpulsoNitro())},jt=(e,t)=>{ye++,be=Math.min(100,be+9),we=Te<1.2?Math.min(Ge.length-1,we+1):0,Te=0,N.sonar(Ge[we],{volumen:.42,lado:w.clamp(e/Ie,-.6,.6)})||B.sonarColeccionableParamo(!0),we===Ge.length-1&&(we=0),h.confeti(e,t,.5,5,[`#fff6d8`,`#ffd45e`,`#ffffff`])},Mt=e=>{e===`condor`?N.sonar(`aguila`,{volumen:.5}):e===`arco`&&h.confeti(X,Z+1,14,18,[`#ffe9a8`,`#ffffff`,`#ffd45e`])},Nt=e=>{H+=e,W+=e,Te+=e,_e+=e,De=Math.max(0,De-e),Ce=Math.max(0,Ce-e);let n=Le;n=z===`salida`||z===`fin`?0:z===`globos`||z===`vuelve`?ze:z===`cruce`?13:z===`aterriza`?et?Math.min(12,Math.sqrt(Math.max(0,5.4*(Qe+45-G)))):13.5:Ce>0?Re:Le*(1+.22*ve),K+=(n-K)*(1-Math.exp(-(z===`despegue`?1.15:z===`aterriza`&&et?7:1.9)*e)),z===`salida`&&(K=0);let r=K*e;G+=r;let i=z===`libre`||z===`anuncio`?T.en(G):null,o=i?Math.hypot(X-i.x,Z-i.y):99,s=i?1-q(1.4,3.4,o):0;ve+=(s-ve)*(1-Math.exp(-4*e));let c=7.6+Math.sin(G*.035)*1.4;if(z===`salida`)Y=0,c=R;else if(z===`despegue`)Y+=(0-Y)*(1-Math.exp(-3*e)),c=R+q(22,66,G)*6.4;else if(z===`libre`||z===`anuncio`){if(Y+=pe*15*e,i){c=i.y;let t=q(.35,1.5,_e)*2.1+ve*.7;Y+=(i.x-Y)*(1-Math.exp(-t*e))}}else if(z===`globos`)Y+=pe*17*e,_e>1.2&&W<1.2&&(Y+=(0-Y)*(1-Math.exp(-1.6*e))),c=4.1+Math.sin(H*.8)*.25;else if(z===`cruce`||z===`pasa`){let t=Q??1;O.centro(t,_t);let n=z===`pasa`?1:q(0,.85,W/1.2);Y+=(_t.x-Y)*(1-Math.exp(-(4+6*n)*e)),c=w.lerp(4.1,_t.y,n)}else if(z===`vuelve`)Y+=(X*.55-Y)*(1-Math.exp(-2*e)),c=4.1;else if(z===`aterriza`){Y+=(0-Y)*(1-Math.exp(-2.4*e));let t=Qe+9-G;if(c=R+w.clamp(t*.1,0,7.5)*(t<14?t/14:1),!et&&t<=.4){et=!0;for(let e=0;e<2;e++)h.polvo(X+(e?1:-1),k.alto+.1,0,7,`#efe2c8`);B.sonarAterrizajeRally(.5)}}else Y+=(0-Y)*(1-Math.exp(-3*e)),c=R;let f=z===`libre`||z===`anuncio`?D.libre(G+6):10.5,p=Math.min(Ie+(z===`cruce`||z===`pasa`?1.5:0),f);Math.abs(Y)>p&&(Y+=(Math.sign(Y)*p-Y)*(1-Math.exp(-9*e)));let m=X,g=Z;X+=(Y-X)*(1-Math.exp(-(z===`cruce`||z===`pasa`?7:4.6)*e));let v=z===`salida`||z===`aterriza`&&G>Qe-8||z===`fin`?9:z===`cruce`||z===`pasa`?5.5:2.2;Z+=(c-Z)*(1-Math.exp(-v*e)),e>1e-5&&(me+=((X-m)/e-me)*(1-Math.exp(-9*e)),ge+=((Z-g)/e-ge)*(1-Math.exp(-7*e))),l.actualizar(e,G,X),k.actualizar(G);let y=z===`salida`||z===`despegue`&&Z<R+.15||z===`aterriza`&&et||z===`fin`;if(A.grupo.position.set(X,Z+(y&&K>1?Math.sin(G*3.1)*.02:0),0),A.actualizar(e,{vx:y?me*.2:me,vy:y?0:ge,vel:z===`salida`?7:z===`fin`?Math.max(0,7-$e*3):K,turbo:Ce>0,giro:y?0:d.giroEn(14),avance:r}),z===`despegue`&&G>58)Tt();else if(z===`libre`&&G-ce>=le){let e=a.pedirPregunta();e?(z=`anuncio`,W=0,J=e.segundos,ue=e):(z=`aterriza`,W=0,et=!1,Qe=G+118,k.poner(Qe),T.poner(null),O.salir(),O.reunir(Qe+72-G))}else if(z===`anuncio`){if(W>=J&&ue&&(W>J+6||!B.estaHablando())){let e=ue;ue=null,Et(e)}}else if(z===`globos`){if(Me!==null&&W>=1.75)Dt(Me);else{let e=null,t=Ct()?3.2:5;for(let n=0;n<3;n++){if(de.includes(n))continue;O.centro(n,_t);let r=Math.abs(X-_t.x);r<t&&(t=r,e=n)}e!==je&&(je=e,O.marcar(e),a.alCarril(e))}}else if(z===`cruce`&&Q!==null){let e=Math.min(1,W/1.2);Ne=(qe-He)*q(.12,1,e),O.abrir(Q,q(.2,.95,e)),O.acompanar(qe,Q,Ne),e>=1&&a.alCruzar(Q)}else if(z===`pasa`&&Q!==null){if(Ne+=(15+W*16)*e,O.acompanar(qe,Q,Ne),!Ze&&Ne>qe+1.5){Ze=!0,A.rizo(),Xe=1.7,O.centro(Q,_t);for(let e=0;e<4;e++){let t=e/4*Math.PI*2;h.confeti(_t.x+Math.cos(t)*3.4,_t.y+Math.sin(t)*3.4,1.5,9,[`#ff9ec4`,`#fff2b0`,`#ffffff`,oe[Q]])}}Ne>qe+17&&(O.salir(),Tt())}else if(z===`vuelve`){let e=q(0,.95,W);Ne=(qe-He)*(1-e),O.acompanar(qe,Q,Ne),W>=1&&(z=`globos`,W=2,Q=je=null,Ne=0,O.acompanar(qe,null,0),a.alPuente())}else if(z===`aterriza`){if(O.reunir(Qe+74-G),et&&K<.9){z=`fin`,W=0,$e=0,A.celebrar();for(let e=0;e<6;e++)h.confeti((e-2.5)*3,Z+5,5+e%3*3,16,[`#ffd23f`,...oe,`#7ddc6f`,`#ff9ec4`]);N.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.7}),N.sonar(`aplausos`,{volumen:.6})||B.sonarMisionCompleta(),a.alMeta()}}else z===`fin`&&($e+=e,Math.random()<e*.6&&A.celebrar(),Math.random()<e*1.2&&h.confeti((Math.random()-.5)*14,Z+6,6+Math.random()*8,14,[`#ffd23f`,...oe,`#7ddc6f`]));if(Xe>0||A.enVoltereta){Xe=Math.max(0,Xe-e);for(let e of[-1,1])A.puntaAla(e,vt),h.polvo(vt.x,vt.y,-vt.z,1,Xe>0&&Ye?Ye:`#ffffff`)}else Ye=null;z!==`salida`&&z!==`fin`&&E.recoger(X,Z+.3,G,A.enVoltereta?3.9:2.5,jt),E.actualizar(e,X,Z,u.renderer.domElement.height),T.actualizar(e,G,H,ve,z===`libre`?1:z===`anuncio`?.7:0),D.actualizar(e,G,H,{x:X,y:Z},Mt);let S=y?0:1-q(2.9,5,Z),te=k.grupo.visible&&k.grupo.position.z<14&&k.grupo.position.z>-4&&Z<6;C.avion(X,Z,te?0:S),dt-=e,S>.45&&!te&&K>8&&(Math.random()<e*16&&h.salpicar(X+(Math.random()-.5)*1.6,C.nivel,-1.6,2,[`#ffffff`,`#d5f4fb`]),dt<=0&&(dt=4+Math.random()*3,N.sonar(`chapuzon-1`,{volumen:.16,tono:1.25})));let P=D.nube;if(M.visible=P>.01,j.opacity=P*.62,b.near=w.lerp(60,6,P),b.far=w.lerp(240,64,P),b.color.copy(ee).lerp(x,P),Pt(e),O.actualizar(e,_,H),z===`globos`&&Q===null&&nt.length>0)O.enPantalla(_,t.clientWidth,t.clientHeight,(e,t,n,r,i)=>{let a=nt[e];a&&(a.style.display=r>=48&&!de.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)});else for(let e of nt)e&&(e.style.display=`none`);ne?.volumen(z===`fin`?Math.max(0,.05-$e*.03):.05+Math.min(1,K/20)*.05),ne?.tono(.82+Math.min(1.4,K/20)*.26+w.clamp(ge*.02,-.06,.08)),re?.volumen(.04+ve*.2+(Ce>0?.12:0)),F?.volumen(.015+S*.16),N.actualizar(),B.actualizarMusicaAmbiente(B.estaHablando(),+(z===`aterriza`),Ce>0),ut+=e,ut>.12&&(ut=0,(z===`globos`||z===`cruce`)&&(rt=a.tapado()),a.alMarcador({turbo:Math.round(be),enTurbo:Ce>0,gotas:ye,tramo:z===`libre`?Math.min(1,(G-ce)/Math.max(1,le))*.5:z===`anuncio`?.5+Math.min(.4,W/Math.max(1,J)*.4):z===`despegue`||z===`salida`?0:.95,iman:!1,burbuja:!1}))},Pt=e=>{let n=Ct(),r=_.aspect>1.95,i=z===`globos`||z===`cruce`||z===`vuelve`;it+=(+!!i-it)*(1-Math.exp(-(i?2.6:2)*e));let a=it*it*(3-2*it),s=z===`salida`||z===`fin`||z===`aterriza`&&et,c=Ze&&A.enRizo&&!o?1:0;$+=(c-$)*(1-Math.exp(-(c?4.2:2.4)*e));let l=n?63:55,u=w.lerp(l+(Ce>0&&!o?9:0),n?61:r?31:36,a);st+=(u-st)*(1-Math.exp(-3.2*e)),Math.abs(_.fov-st)>.03&&(_.fov=st,_.updateProjectionMatrix());let f=w.lerp(n?.86:.72,Q===null?n?.3:.2:.6,a),p=X*f+(o?0:d.giroEn(24)*2.4*(1-a));at+=(p-at)*(1-Math.exp(-5.5*e)),ot+=(Z-ot)*(1-Math.exp(-(i?4:3.4)*e));let m=w.lerp(s?n?15:10.5:n?16.5:11,n||r?17:14,a),h=w.lerp(s?2.6:n?3.6:2.7,n?3.6:2.6,a),g=Math.max(2.2,ot+h);if(d.aMundo(at,g,-m,pt),$>.01&&(d.aMundo(X+(X>0?-1:1)*(n?13:11),Z+3.4,n?-11:-6.5,ht),pt.lerp(ht,$)),tt=z===`fin`||z===`aterriza`&&et&&K<6?Math.min(1,tt+e/(o?.01:2.7)):0,tt>0){let e=w.lerp(Math.PI,.44,q(0,1,tt)),t=n?11.5:7.8;d.aMundo(X+Math.sin(e)*3.9,w.lerp(g,Z+1.5,q(0,1,tt)),Math.cos(e)*w.lerp(m,t,q(0,.6,tt)),pt)}if(_.position.copy(pt),i){let r=t.clientHeight||700,i=Math.max(rt+(n?26:12),r*(n?.3:.2)),a=Math.atan((1-2*i/r)*Math.tan(w.degToRad(_.fov*.5))),o=Math.atan((O.tope()-g)/(m+qe));ct+=(w.clamp(Math.tan(o-a),-.3,.22)-ct)*(1-Math.exp(-5*e))}let v=w.lerp(16,qe,a),y=w.lerp(ot+(n?.4:.9)+ge*.1,g+ct*(m+v),a);if(d.aMundo(at*(1-a*.75),y,v,mt),$>.01&&(d.aMundo(X,Z+3.6,0,ht),mt.lerp(ht,$)),tt>0&&mt.lerp(d.aMundo(X,Z+.75,0,ht),q(0,.3,tt)),_.lookAt(mt),lt+=((o||s?0:A.ladeo*.32*(1-a))-lt)*(1-Math.exp(-5*e)),_.rotateZ(lt),_.updateMatrixWorld(),tt===0&&$<.3){d.aMundo(X,Z,0,ht).project(_);let e=n?.42:.66,t=Math.abs(ht.x)-e;if(t>0){gt.setFromMatrixColumn(_.matrixWorld,0);let e=Math.tan(w.degToRad(_.fov*.5))*_.aspect*m;_.position.addScaledVector(gt,Math.sign(ht.x)*t*e),_.updateMatrixWorld()}}};Nt(1/60),u.iniciar(Nt);let Ft=e=>{I(e),e?B.iniciarMusicaAmbiente(`alegre`):B.detenerMusicaAmbiente()},It=()=>{document.hidden?Ft(!1):L&&z!==`fin`&&!ft&&Ft(!0)};return document.addEventListener(`visibilitychange`,It),{lista:ie,escena:y,correr:()=>{z===`salida`&&(z=`despegue`,W=0,B.sonarSalidaRally(!0))},arrastrar:e=>{if(z!==`libre`&&z!==`anuncio`&&z!==`globos`)return;_e=0;let n=D.libre(G+6);Y=w.clamp(Y+e*Ie*2/(.56*Math.min(t.clientWidth||390,560)),-n,n)},girar:e=>{pe=w.clamp(e,-1,1),Math.abs(pe)>.05&&(_e=0)},saltar:kt,turbo:At,elegir:Ot,ponerBotones:e=>{nt=e},confirmar:()=>z!==`globos`||Q!==null||je===null?!1:(Ot(je),!0),acierto:()=>{let e=Q??1;Je++,be=Math.min(100,be+20),z=`pasa`,W=0,Ze=!1,Ye=oe[e],O.acierto(e),A.celebrar(),N.sonar(`arpa`,{volumen:.6})||B.sonarAciertoGota(),N.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.4}),a.alCarril(null)},error:e=>{let t=Q??0;de=e.probadas,z=`vuelve`,W=0,O.error(t),O.poner(e.opciones,e.probadas,wt()),A.animar(),a.alCarril(null),N.sonar(`globo-inflar`,{volumen:.35,tono:.7})||B.sonarReboteSuaveRally()},pausar:e=>{ft=e,u.pausar(e),I(!e)},sonar:Ft,gotas:()=>ye,fotos:()=>{A.celebrar();for(let e=0;e<24;e++)Nt(1/60);let e=new v(38,_.aspect,.1,420),n=_.aspect<1?1.5/_.aspect:1;d.aMundo(X+4.4*n,Z+1.9+.5*n,6.6*n,yt),d.aMundo(X,Z+.75,0,bt),e.position.copy(yt),e.lookAt(bt);let r=u.copiar(560,270,e),i=t.clientWidth||390,a=t.clientHeight||700;return{carroYAmigo:r,vidrio:u.copiar(48,Math.max(24,Math.round(48*a/i)))}},adelantar:e=>{for(let t=0;t<e*60;t++)Nt(1/60)},estado:()=>({fase:z,x:X,y:Z,distancia:G,vel:K,dentro:ve,carga:be,turbo:Ce>0,semillas:ye,reunidos:Je,marcada:je,tramos:fe,calidad:u.calidad(),dibujos:u.renderer.info.render.calls,triangulos:u.renderer.info.render.triangles}),disponer:()=>{L=!1,document.removeEventListener(`visibilitychange`,It),Ft(!1),N.disponer(),C.disponer(),T.disponer(),E.disponer(),D.disponer(),O.disponer(),k.disponer(),A.disponer(),te.dispose(),j.dispose(),l.disponer()}}}var Je=/^\d+ ?[+−×÷-] ?\d+ = \?$/;function Ye(e,t){if(t)return;let n=e.consigna.texto.trim();return Je.test(e.textoCorto)&&/^¿Cuánto es /.test(n)?`¿Cuánto es ${e.textoCorto.replace(` - `,` − `).replace(` = ?`,``)}?`:/[.?!]$/.test(n)?n:`${n}.`}function Xe(e,t){let n=!t&&!Je.test(e.textoCorto),r=e.opciones.map(e=>({id:e.id,etiqueta:e.etiqueta,esCorrecta:e.esCorrecta,soloVisual:e.soloVisual,cantidadPuntos:e.cantidadPuntos,dibujo:e.dibujo,formaGeometrica:e.figura,colorHex:e.colorHex,enIngles:t||void 0,vozOpcion:e.vozOpcion,apoyo:e.gruposVisuales?{grupos:e.gruposVisuales.grupos,porGrupo:e.gruposVisuales.porGrupo}:n&&!e.soloVisual&&e.cantidadPuntos?{grupos:1,porGrupo:e.cantidadPuntos}:void 0}));return{id:e.id,consigna:e.consigna,pistaReintento:e.pistaReintento,pista2:e.pista2,textoPregunta:Ye(e,t),textoCorto:e.textoCorto.replace(` - `,` − `),textoCortoIngles:t||void 0,pistaVisual:e.pistaVisual,ilustracionApoyo:e.ilustracionApoyo===`avion_papel`?void 0:e.ilustracionApoyo,opciones:r}}function Ze(e){let t=e.area===`ingles`;return{id:e.id,grado:e.grado,area:e.area,periodo:e.periodo,preguntas:e.preguntas.map(e=>Xe(e,t))}}var $=O(),Qe=I({motor:`vuelo_aros`,marca:`vuelo`,llave:`cuaderno_goma_vuelo_v2`,paisajes:R.map(e=>z(e.id)),paisajeInicial:e=>e===`paramo_santurban`?`paramo`:e===`valle_rio`?`cafetal`:`valle`,crear:qe,preguntas:Ze,acciones:{confirmar:{texto:`Cruzar`,Icono:de,color:`#d97706`},saltar:{texto:`Pirueta`,Icono:n,color:`#8a4fd3`},turbo:{texto:`Turbo`,Icono:F,color:`#c74a06`}},Icono:({className:e=`h-6 w-6`})=>(0,$.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,$.jsx)(`g`,{stroke:`#a9682f`,strokeWidth:`1.7`,strokeLinecap:`round`,children:(0,$.jsx)(`path`,{d:`M14 15 L4.5 9.5 M14 15 L8 4.6 M14 15 L14 2.8 M14 15 L20 4.6 M14 15 L23.5 9.5`})}),(0,$.jsxs)(`g`,{fill:`#ffc93c`,stroke:`#a9682f`,strokeWidth:`1`,children:[(0,$.jsx)(`circle`,{cx:`4.2`,cy:`9.2`,r:`1.9`}),(0,$.jsx)(`circle`,{cx:`7.8`,cy:`4.2`,r:`1.9`}),(0,$.jsx)(`circle`,{cx:`14`,cy:`2.8`,r:`1.9`}),(0,$.jsx)(`circle`,{cx:`20.2`,cy:`4.2`,r:`1.9`}),(0,$.jsx)(`circle`,{cx:`23.8`,cy:`9.2`,r:`1.9`})]}),(0,$.jsx)(`path`,{d:`M14 14 V22`,stroke:`#a9682f`,strokeWidth:`2.2`,strokeLinecap:`round`}),(0,$.jsx)(`path`,{d:`M14 20 C16.4 21.6 16.2 25 14 26.4 C11.8 25 11.6 21.6 14 20 Z`,fill:`#8a5122`})]}),textos:{titulo:`La avioneta`,lugar:`Escoge el paisaje`,empezar:`¡A volar!`,preparando:`Preparando el vuelo…`,dedo:`Desliza el dedo para mover la avioneta y toca Pirueta`,teclado:`Muévete con las flechas y haz piruetas con Espacio`,toca:`Toca el globo con tu respuesta.`,otroPaisaje:`Otro paisaje`,llegada:`¡Aterrizaste!`,foto:`Tu amigo celebra junto a la avioneta`,premio:[`globo`,`globos`],recurso:[`semilla`,`semillas`]}});export{Qe as MotorVuelo};