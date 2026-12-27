const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/traficoCiudad-BxdJblq5.js","assets/BufferGeometryUtils-BF_RdLJf.js","assets/index-BunAl7Y5.js","assets/index-BtCVawEu.css","assets/vehiculosModernos3D-CQipx294.js","assets/paleta-CtnNz3Np.js"])))=>i.map(i=>d[i]);
import{$ as e,$t as t,An as n,At as r,B as i,Bt as a,Cn as o,Ct as s,Dn as c,En as l,F as u,Ft as d,G as f,I as p,It as m,J as h,L as g,Mt as _,Nt as v,O as y,On as b,P as x,Pt as S,U as C,V as w,X as T,Y as E,Zt as D,_n as O,an as k,at as A,cn as j,ct as M,dt as N,et as P,fn as F,ft as I,hi as L,j as ee,kn as R,nn as z,ot as te,q as B,rt as V,sn as ne,sr as re,un as ie,ut as H,vn as U,vr as ae,wn as oe,wr as se,wt as ce,zt as le}from"./index-BunAl7Y5.js";import"./paleta-CtnNz3Np.js";import{i as ue,s as W}from"./piezas-DrKLkoyo.js";import{n as de,t as fe}from"./meshopt_decoder.module-DETXT0P-.js";function pe(e,t,n,r,i,a,o=!0,s=!0){let c=new v(t,n);return c.position.set(r,i,a),c.castShadow=o,c.receiveShadow=s,e.add(c),c}function me(e,t,n,r,i){let a=se(t);e.save(),e.translate(n,r);let o=i*.5;e.fillStyle=`#fff9ec`,e.beginPath(),e.arc(0,0,o*.92,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`,e.strokeStyle=a.colorAcento,e.lineWidth=4,t===`mercado`?(e.fillRect(-o*.52,-o*.1,o*1.04,o*.62),e.strokeRect(-o*.52,-o*.1,o*1.04,o*.62),e.fillStyle=`#e07b1a`,e.fillRect(-o*.58,-o*.42,o*1.16,o*.34),e.fillStyle=`#fff9ec`,e.fillRect(-o*.28,-o*.42,o*.2,o*.34),e.fillRect(o*.12,-o*.42,o*.2,o*.34),e.fillStyle=`#ef4444`,e.beginPath(),e.arc(-o*.22,o*.24,o*.13,0,Math.PI*2),e.fill(),e.fillStyle=`#22c55e`,e.beginPath(),e.arc(o*.2,o*.24,o*.13,0,Math.PI*2),e.fill()):t===`hospital`?(e.fillRect(-o*.52,-o*.28,o*1.04,o*.8),e.strokeRect(-o*.52,-o*.28,o*1.04,o*.8),e.fillStyle=`#e0483e`,e.fillRect(-o*.1,-o*.18,o*.2,o*.56),e.fillRect(-o*.28,0,o*.56,o*.2)):t===`bomberos`?(e.fillStyle=`#d14338`,e.fillRect(-o*.52,-o*.22,o*1.04,o*.72),e.fillStyle=`#38bdf8`,e.beginPath(),e.moveTo(0,-o*.66),e.quadraticCurveTo(o*.26,-o*.32,0,-o*.26),e.quadraticCurveTo(-o*.26,-o*.32,0,-o*.66),e.fill(),e.fillStyle=`#fef3c7`,e.fillRect(-o*.26,o*.08,o*.52,o*.42)):t===`taller_pintura`?(e.fillStyle=`#d49c5a`,e.beginPath(),e.ellipse(0,o*.04,o*.56,o*.42,-.2,0,Math.PI*2),e.fill(),[[-o*.24,-o*.1,`#ef4444`],[0,-o*.18,`#f59e0b`],[o*.24,-o*.04,`#3b82f6`],[o*.14,o*.2,`#22c55e`]].forEach(([t,n,r])=>{e.fillStyle=r,e.beginPath(),e.arc(t,n,o*.12,0,Math.PI*2),e.fill()})):t===`biblioteca`?(e.fillStyle=`#3e964b`,e.fillRect(-o*.54,-o*.34,o*1.08,o*.72),e.fillStyle=`#fffdf7`,e.fillRect(-o*.44,-o*.24,o*.4,o*.52),e.fillRect(o*.04,-o*.24,o*.4,o*.52)):t===`escuela`?(e.fillStyle=`#c95a38`,e.beginPath(),e.moveTo(-o*.58,-o*.14),e.lineTo(0,-o*.56),e.lineTo(o*.58,-o*.14),e.closePath(),e.fill(),e.fillStyle=`#fff7e6`,e.fillRect(-o*.48,-o*.14,o*.96,o*.64),e.strokeRect(-o*.48,-o*.14,o*.96,o*.64),e.fillStyle=`#f59e0b`,e.beginPath(),e.arc(0,-o*.34,o*.13,0,Math.PI*2),e.fill()):t===`carpinteria`?(e.fillStyle=`#8c5124`,e.beginPath(),e.moveTo(-o*.56,-o*.12),e.lineTo(0,-o*.52),e.lineTo(o*.56,-o*.12),e.closePath(),e.fill(),e.fillStyle=`#d49c5a`,e.fillRect(-o*.46,-o*.12,o*.92,o*.62),e.fillStyle=`#6e4326`,e.fillRect(-o*.36,o*.14,o*.72,o*.12),e.fillRect(-o*.36,o*.32,o*.72,o*.12)):t===`casa_musica`?(e.fillStyle=`#c65b36`,e.beginPath(),e.moveTo(-o*.58,-o*.16),e.lineTo(0,-o*.56),e.lineTo(o*.58,-o*.16),e.closePath(),e.fill(),e.fillStyle=`#fdf3df`,e.fillRect(-o*.48,-o*.16,o*.96,o*.66),e.strokeRect(-o*.48,-o*.16,o*.96,o*.66),e.fillStyle=`#ffffff`,e.fillRect(-o*.38,o*.08,o*.76,o*.32),e.fillStyle=`#1f2937`,e.fillRect(-o*.24,o*.08,o*.11,o*.18),e.fillRect(-o*.04,o*.08,o*.11,o*.18),e.fillRect(o*.16,o*.08,o*.11,o*.18),e.fillStyle=`#ea580c`,e.beginPath(),e.arc(-o*.12,-o*.28,o*.1,0,Math.PI*2),e.arc(o*.14,-o*.34,o*.1,0,Math.PI*2),e.fill()):t===`estadio_pueblo`?(e.fillStyle=`#d9683a`,e.beginPath(),e.ellipse(0,o*.08,o*.62,o*.44,0,0,Math.PI*2),e.fill(),e.strokeStyle=`#ffffff`,e.lineWidth=2.5,e.beginPath(),e.ellipse(0,o*.08,o*.52,o*.34,0,0,Math.PI*2),e.stroke(),e.fillStyle=`#49a85b`,e.beginPath(),e.ellipse(0,o*.08,o*.42,o*.25,0,0,Math.PI*2),e.fill(),e.strokeStyle=`#ffffff`,e.lineWidth=2.5,e.beginPath(),e.moveTo(0,-o*.15),e.lineTo(0,o*.31),e.stroke(),e.fillStyle=`#1e82b5`,e.fillRect(-o*.44,-o*.5,o*.88,o*.16)):t===`muelle_pamplonita`?(e.fillStyle=`#1ea8c6`,e.fillRect(-o*.62,o*.14,o*1.24,o*.42),e.fillStyle=`#9c663b`,e.fillRect(-o*.56,-o*.12,o*1.12,o*.28),e.fillStyle=`#0d9488`,e.fillRect(-o*.42,-o*.44,o*.84,o*.32),e.fillStyle=`#f59e0b`,e.beginPath(),e.arc(o*.24,o*.32,o*.18,0,Math.PI),e.fill()):t===`mercado_ribera`?(e.fillStyle=`#d97706`,e.fillRect(-o*.58,-o*.4,o*1.16,o*.32),e.fillStyle=`#fff5e0`,e.fillRect(-o*.52,-o*.08,o*1.04,o*.56),e.strokeRect(-o*.52,-o*.08,o*1.04,o*.56),e.fillStyle=`#62b84c`,e.beginPath(),e.arc(-o*.2,o*.22,o*.14,0,Math.PI*2),e.fill(),e.fillStyle=`#f28b78`,e.beginPath(),e.arc(o*.2,o*.22,o*.14,0,Math.PI*2),e.fill()):t===`taller_barcas`?(e.fillStyle=`#38bdf8`,e.beginPath(),e.moveTo(0,-o*.56),e.lineTo(o*.42,-o*.02),e.lineTo(0,-o*.02),e.closePath(),e.fill(),e.fillStyle=`#b45309`,e.beginPath(),e.moveTo(-o*.54,o*.06),e.lineTo(o*.54,o*.06),e.lineTo(o*.36,o*.44),e.lineTo(-o*.36,o*.44),e.closePath(),e.fill()):t===`puesto_salud_rio`?(e.fillRect(-o*.52,-o*.26,o*1.04,o*.76),e.strokeRect(-o*.52,-o*.26,o*1.04,o*.76),e.fillStyle=`#e0483e`,e.fillRect(-o*.1,-o*.16,o*.2,o*.54),e.fillRect(-o*.27,.01*o,o*.54,o*.2)):t===`casa_cuentos_rio`?(e.fillStyle=`#3f8f4e`,e.fillRect(-o*.54,-o*.34,o*1.08,o*.72),e.fillStyle=`#fffdf7`,e.fillRect(-o*.44,-o*.24,o*.4,o*.52),e.fillRect(o*.04,-o*.24,o*.4,o*.52)):t===`escuela_ribera`?(e.fillStyle=`#1d85a8`,e.beginPath(),e.moveTo(-o*.58,-o*.14),e.lineTo(0,-o*.56),e.lineTo(o*.58,-o*.14),e.closePath(),e.fill(),e.fillStyle=`#fff9eb`,e.fillRect(-o*.48,-o*.14,o*.96,o*.64),e.strokeRect(-o*.48,-o*.14,o*.96,o*.64),e.fillStyle=`#f2c138`,e.beginPath(),e.arc(0,-o*.34,o*.13,0,Math.PI*2),e.fill()):t===`plazoleta_puente`?(e.fillStyle=`#22a6c7`,e.fillRect(-o*.6,o*.2,o*1.2,o*.34),e.strokeStyle=`#9c663b`,e.lineWidth=7,e.beginPath(),e.arc(0,o*.28,o*.54,Math.PI,0),e.stroke()):t===`taller_acuarela`||t===`taller_hojas`?(e.fillStyle=`#c44d82`,e.beginPath(),e.ellipse(0,o*.04,o*.54,o*.4,-.18,0,Math.PI*2),e.fill(),[[-o*.22,-o*.08,`#38bdf8`],[0,-o*.16,`#f5b82e`],[o*.22,0,`#4ea854`]].forEach(([t,n,r])=>{e.fillStyle=r,e.beginPath(),e.arc(t,n,o*.12,0,Math.PI*2),e.fill()})):t===`mercado_vereda`?(e.fillStyle=`#e07b1a`,e.fillRect(-o*.58,-o*.4,o*1.16,o*.3),e.fillStyle=`#e8c38c`,e.fillRect(-o*.5,-o*.1,+o,o*.58),e.fillStyle=`#5fb44b`,e.beginPath(),e.arc(-o*.2,o*.22,o*.14,0,Math.PI*2),e.fill(),e.fillStyle=`#ef5350`,e.beginPath(),e.arc(o*.2,o*.22,o*.14,0,Math.PI*2),e.fill()):t===`taller_madera`?(e.fillStyle=`#7c431e`,e.beginPath(),e.moveTo(-o*.56,-o*.14),e.lineTo(0,-o*.54),e.lineTo(o*.56,-o*.14),e.closePath(),e.fill(),e.fillStyle=`#d9a86c`,e.fillRect(-o*.46,-o*.14,o*.92,o*.62),e.fillStyle=`#6b3a19`,e.fillRect(-o*.34,o*.14,o*.68,o*.14)):t===`escuela_vereda`?(e.fillStyle=`#2e88c4`,e.beginPath(),e.moveTo(-o*.58,-o*.14),e.lineTo(0,-o*.56),e.lineTo(o*.58,-o*.14),e.closePath(),e.fill(),e.fillStyle=`#f6e3be`,e.fillRect(-o*.48,-o*.14,o*.96,o*.64),e.fillStyle=`#f5c242`,e.beginPath(),e.arc(0,-o*.34,o*.13,0,Math.PI*2),e.fill()):t===`cabana_cuentos`?(e.fillStyle=`#3e8449`,e.fillRect(-o*.54,-o*.34,o*1.08,o*.72),e.fillStyle=`#fffdf7`,e.fillRect(-o*.44,-o*.24,o*.4,o*.52),e.fillRect(o*.04,-o*.24,o*.4,o*.52)):t===`puesto_salud_bosque`?(e.fillRect(-o*.52,-o*.26,o*1.04,o*.76),e.strokeRect(-o*.52,-o*.26,o*1.04,o*.76),e.fillStyle=`#e0483e`,e.fillRect(-o*.1,-o*.16,o*.2,o*.54),e.fillRect(-o*.27,.01*o,o*.54,o*.2)):t===`refugio_guardabosques`?(e.fillStyle=`#8f4b23`,e.beginPath(),e.moveTo(-o*.56,-o*.14),e.lineTo(0,-o*.52),e.lineTo(o*.56,-o*.14),e.closePath(),e.fill(),e.fillStyle=`#d9b07a`,e.fillRect(-o*.46,-o*.14,o*.92,o*.62),e.fillStyle=`#2e7d4f`,e.beginPath(),e.moveTo(0,-o*.02),e.lineTo(-o*.24,o*.36),e.lineTo(o*.24,o*.36),e.closePath(),e.fill()):t===`casa_agua_paramo`?(e.fillStyle=`#0e7490`,e.beginPath(),e.moveTo(-o*.56,-o*.14),e.lineTo(0,-o*.54),e.lineTo(o*.56,-o*.14),e.closePath(),e.fill(),e.fillStyle=`#ded6c8`,e.fillRect(-o*.46,-o*.14,o*.92,o*.62),e.fillStyle=`#38bdf8`,e.beginPath(),e.arc(0,o*.22,o*.22,0,Math.PI*2),e.fill()):t===`mercado_paramo`?(e.fillStyle=`#d97706`,e.fillRect(-o*.58,-o*.4,o*1.16,o*.28),e.fillStyle=`#d9d1c3`,e.fillRect(-o*.5,-o*.12,+o,o*.6),e.fillStyle=`#65a30d`,e.beginPath(),e.arc(-o*.18,o*.22,o*.13,0,Math.PI*2),e.fill(),e.fillStyle=`#ea580c`,e.beginPath(),e.arc(o*.18,o*.22,o*.13,0,Math.PI*2),e.fill()):t===`taller_piedra`?(e.fillStyle=`#7c431e`,e.beginPath(),e.moveTo(-o*.56,-o*.14),e.lineTo(0,-o*.54),e.lineTo(o*.56,-o*.14),e.closePath(),e.fill(),e.fillStyle=`#cbc5ba`,e.fillRect(-o*.46,-o*.14,o*.92,o*.62),e.fillStyle=`#8c8579`,e.fillRect(-o*.34,o*.18,o*.68,o*.16)):t===`escuela_paramo`?(e.fillStyle=`#2563eb`,e.beginPath(),e.moveTo(-o*.58,-o*.14),e.lineTo(0,-o*.56),e.lineTo(o*.58,-o*.14),e.closePath(),e.fill(),e.fillStyle=`#e8e0d2`,e.fillRect(-o*.48,-o*.14,o*.96,o*.64),e.fillStyle=`#f5c242`,e.beginPath(),e.arc(0,-o*.34,o*.13,0,Math.PI*2),e.fill()):t===`cabana_leyendas`?(e.fillStyle=`#6d28d9`,e.fillRect(-o*.54,-o*.34,o*1.08,o*.72),e.fillStyle=`#fffdf7`,e.fillRect(-o*.44,-o*.24,o*.4,o*.52),e.fillRect(o*.04,-o*.24,o*.4,o*.52)):t===`puesto_salud_paramo`?(e.fillRect(-o*.52,-o*.26,o*1.04,o*.76),e.strokeRect(-o*.52,-o*.26,o*1.04,o*.76),e.fillStyle=`#dc2626`,e.fillRect(-o*.1,-o*.16,o*.2,o*.54),e.fillRect(-o*.27,.01*o,o*.54,o*.2)):t===`taller_telar`?(e.fillStyle=`#e5dcd0`,e.fillRect(-o*.5,-o*.32,+o,o*.72),e.fillStyle=`#be185d`,e.fillRect(-o*.4,-o*.2,o*.8,o*.14),e.fillStyle=`#f59e0b`,e.fillRect(-o*.4,-o*.02,o*.8,o*.14),e.fillStyle=`#0284c7`,e.fillRect(-o*.4,o*.16,o*.8,o*.14)):(e.fillStyle=a.colorAcento,e.beginPath(),e.moveTo(-o*.52,-o*.16),e.lineTo(0,-o*.58),e.lineTo(o*.52,-o*.16),e.closePath(),e.fill(),e.fillStyle=`#faf3e3`,e.fillRect(-o*.46,-o*.16,o*.92,o*.66),e.strokeRect(-o*.46,-o*.16,o*.92,o*.66),e.fillStyle=a.colorAcento,e.fillRect(-o*.14,o*.14,o*.28,o*.36)),e.restore()}function he(e=ae){let t=new A;t.position.set(e.x,0,e.z);let n=new le({color:8145446,roughness:.82}),r=new le({color:0xc65b36,roughness:.72}),i=new le({color:0xe3b868,roughness:.65});[-1.55,1.55].forEach(e=>{pe(t,new B(.11,.13,2.55,8),n,e,1.28,0)});let a=pe(t,new x(3.8,.22,.72),r,0,2.66,0);a.rotation.x=.08,pe(t,new x(3.4,1.72,.18),i,0,1.68,0);let o=document.createElement(`canvas`);o.width=512,o.height=256;let s=o.getContext(`2d`),c=new g(o);c.colorSpace=ie;let l=new S({map:c}),u=new v(new D(3.16,1.52),l);u.position.set(0,1.68,.1),t.add(u);let d=new v(new D(3.16,1.52),l);d.position.set(0,1.68,-.1),d.rotation.y=Math.PI,t.add(d);let f=e=>{s.fillStyle=`#fffaf0`,s.fillRect(0,0,512,256),s.strokeStyle=`rgba(130, 165, 200, 0.22)`,s.lineWidth=2;for(let e=36;e<250;e+=34)s.beginPath(),s.moveTo(16,e),s.lineTo(496,e),s.stroke();s.strokeStyle=`#d9a452`,s.lineWidth=8,s.strokeRect(6,6,500,244);let t=e?.encargos??[],n=new Set(e?.completadosHoyIds??[]),r=[104,256,408];for(let e=0;e<3;e++){let i=t[e],a=r[e],o=i?n.has(i.missionId):!1;s.fillStyle=o?`#e6f7ea`:`#fff4db`,s.strokeStyle=o?`#2e9e4f`:`#e0a542`,s.lineWidth=6,s.beginPath(),s.roundRect(a-64,46,128,164,22),s.fill(),s.stroke(),i&&me(s,i.edificioId,a,120,100),s.beginPath(),s.arc(a,186,18,0,Math.PI*2),s.fillStyle=o?`#2e9e4f`:`#f2c14e`,s.fill(),o?(s.strokeStyle=`#ffffff`,s.lineWidth=5,s.lineCap=`round`,s.lineJoin=`round`,s.beginPath(),s.moveTo(a-8,186),s.lineTo(a-2,193),s.lineTo(a+9,179),s.stroke()):(s.fillStyle=`#ffffff`,s.beginPath(),s.arc(a,186,6,0,Math.PI*2),s.fill())}s.fillStyle=`#e8791d`,s.beginPath(),s.arc(478,34,20,0,Math.PI*2),s.fill(),s.fillStyle=`#ffffff`,s.beginPath(),s.moveTo(468,29),s.lineTo(474,29),s.lineTo(481,23),s.lineTo(481,45),s.lineTo(474,39),s.lineTo(468,39),s.closePath(),s.fill(),s.strokeStyle=`#ffffff`,s.lineWidth=2.5,s.beginPath(),s.arc(482,34,6,-.7,.7),s.stroke(),c.needsUpdate=!0};f(null);let p=new v(new x(3.8,2.8,1.2),new S({visible:!1}));return p.position.set(0,1.4,0),p.userData={interactType:`cartel_plaza`},t.add(p),{group:t,hitProxy:p,collisionBoxes:[{minX:e.x-1.75,maxX:e.x+1.75,minZ:e.z-.35,maxZ:e.z+.35}],texture:c,updatePlan:f}}var ge=1.05,_e=.6;function ve(e,t,n,r,i,a){let o=0,s=1,c=[[e,n-e,i.minX-a,i.maxX+a],[t,r-t,i.minZ-a,i.maxZ+a]];for(let[e,t,n,r]of c){if(Math.abs(t)<1e-9){if(e<=n||e>=r)return!1;continue}let i=(n-e)/t,a=(r-e)/t;if(o=Math.max(o,Math.min(i,a)),s=Math.min(s,Math.max(i,a)),o>=s)return!1}return!0}function ye(e,t){let n=e.map(e=>({...e})),r=(e,t,r,i,a)=>!n.some(n=>ve(e,t,r,i,n,a)),i=(e,t,r)=>n.find(n=>e>n.minX-r&&e<n.maxX+r&&t>n.minZ-r&&t<n.maxZ+r),a=[],o=1.07;n.forEach(e=>{for(let n of[e.minX-o,e.maxX+o])for(let r of[e.minZ-o,e.maxZ+o])Math.abs(n)<=t&&Math.abs(r)<=t&&!i(n,r,ge)&&a.push([n,r])});let s=a.map(()=>[]);for(let e=0;e<a.length;e++)for(let t=e+1;t<a.length;t++){let[n,i]=a[e],[o,c]=a[t];if(!r(n,i,o,c,ge))continue;let l=Math.hypot(n-o,i-c);s[e].push([t,l]),s[t].push([e,l])}let c=(e,r)=>{if(!i(e,r,_e))return[e,r];let a=[e,r],o=1/0,s=.7;return n.forEach(n=>{let c=Math.min(Math.max(e,n.minX-s),n.maxX+s),l=Math.min(Math.max(r,n.minZ-s),n.maxZ+s);for(let[u,d]of[[n.minX-s,l],[n.maxX+s,l],[c,n.minZ-s],[c,n.maxZ+s]]){let n=Math.hypot(u-e,d-r);n>=o||Math.abs(u)>t||Math.abs(d)>t||i(u,d,_e)||(o=n,a=[u,d])}}),a},l=``,u=[0,0],d=[],f=[],p=(e,t)=>{let n=`${e.toFixed(2)},${t.toFixed(2)}`;if(n===l)return;l=n,u=c(e,t),d=a.map(([e,t])=>r(e,t,u[0],u[1],_e)?Math.hypot(e-u[0],t-u[1]):1/0),f=a.map(()=>-1);let i=a.map(()=>!1);for(;;){let e=-1;for(let t=0;t<a.length;t++)!i[t]&&d[t]<(e<0?1/0:d[e])&&(e=t);if(e<0)return;i[e]=!0;for(let[t,n]of s[e])d[e]+n<d[t]&&(d[t]=d[e]+n,f[t]=e)}},m=(e,t,n,i)=>{p(n,i);let[o,s]=c(e,t);if(r(o,s,u[0],u[1],_e))return[[e,t],u];let l=-1,m=1/0;if(a.forEach(([e,t],n)=>{let i=Math.hypot(e-o,t-s)+d[n];i<m&&r(o,s,e,t,_e)&&(m=i,l=n)}),l<0)return[[e,t],u];let h=[[e,t]];for(let e=l;e>=0;e=f[e])h.push(a[e]);return h.push(u),h};return{ruta:m,puntoAdelante:(e,t,n,r,i)=>{let a=m(e,t,n,r),o=Math.max(.5,i);for(let e=0;e<a.length-1;e++){let[t,n]=a[e],[r,i]=a[e+1],s=Math.hypot(r-t,i-n);if(o<=s){let e=o/s;return{x:t+(r-t)*e,z:n+(i-n)*e}}o-=s}let[s,c]=a[a.length-1];return{x:s,z:c}},alSueloLibre:c}}function be(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function xe(e,t,n){let r=(e.minX+e.maxX)*.5,i=(e.minZ+e.maxZ)*.5,a=(t-r)/Math.max(1,(e.maxX-e.minX)*.5),o=(n-i)/Math.max(1,(e.maxZ-e.minZ)*.5),s=Math.atan2(o,a),c=(r*.13+i*.27)%6.2831,l=.84+.09*Math.sin(s*3+c)+.05*Math.cos(s*5-c*1.4)+.03*Math.sin(s*7+1.9),u=(a**4+o**4)**.25;return 1-be(l-.14,l+.1,u)}function Se(e,t,n){let r=0;for(let i of e.aguas)if(i.tipo===`rio`){let e=i.ancho*.5,a=e-Math.abs(n-i.centroZ(t));a>0&&(r=Math.max(r,Math.min(1.3,i.ancho*.2)*be(0,Math.min(2.6,e*.75),a)))}else i.tipo===`laguna`&&t>i.minX&&t<i.maxX&&n>i.minZ&&n<i.maxZ&&(r=Math.max(r,1.2*xe(i,t,n)));return r}var Ce=16;function we(e,t){let n=new o().load(re(e));return n.wrapS=j,n.wrapT=j,n.anisotropy=t,n}function Te(e,t,n){let r=-n.orilla-30,i=n.orilla+30-r,a=Math.max(48,Math.min(180,Math.ceil(i/2.2))),o=t.ancho*.58,s=e.pos.length/3,c=0,l=t.centroZ(r);for(let s=0;s<=a;s++){let u=r+s/a*i,d=t.centroZ(u);s>0&&(c+=Math.hypot(i/a,d-l)),l=d;for(let r=0;r<=10;r++){let i=r/10*2-1,a=d+i*o,s=Math.min(0,n.altura(u,a))-Se(n,u,a),l=Math.max(0,t.nivel-s),f=W(.66,1,Math.abs(i)),p=1-W(.06,.52,l),m=Math.max(f,p);e.pos.push(u,t.nivel,a),e.uv.push(i*o,c),e.prof.push(l),e.orilla.push(m),e.flujo.push(t.corriente,0),e.tipo.push(0)}}for(let t=0;t<a;t++)for(let n=0;n<10;n++){let r=s+t*11+n,i=r+1,a=r+11,o=a+1;e.idx.push(r,i,a,i,o,a)}}function Ee(e,t,n){let r=Math.max(2,t.maxX-t.minX),i=Math.max(2,t.maxZ-t.minZ),a=(t.minX+t.maxX)*.5,o=(t.minZ+t.maxZ)*.5,s=r*.5,c=i*.5,l=Math.max(16,Math.min(36,Math.ceil(r/1.4))),u=Math.max(16,Math.min(36,Math.ceil(i/1.4))),d=e.pos.length/3;(a*.13+o*.27)%6.2831;for(let d=0;d<=u;d++){let f=d/u,p=t.minZ+f*i;(p-o)/c;for(let i=0;i<=l;i++){let o=i/l,c=t.minX+o*r;(c-a)/s;let u=xe(t,c,p),d=Math.min(0,n.altura(c,p))-Se(n,c,p),f=Math.max(0,t.nivel-d),m=Math.max(1-u,1-W(.05,.45,f));e.pos.push(c,t.nivel,p),e.uv.push(c,p),e.prof.push(f),e.orilla.push(m),e.flujo.push(.18,0),e.tipo.push(1)}}let f=l+1;for(let t=0;t<u;t++)for(let n=0;n<l;n++){let r=d+t*f+n,i=r+1,a=r+f,o=a+1;e.idx.push(r,a,i,i,a,o)}}function De(e,t,n){let r=(t.minX+t.maxX)*.5,i=(t.minZ+t.maxZ)*.5,a=(t.maxX-t.minX)*.42,o=(t.maxZ-t.minZ)*.42;for(let s=0;s<5;s++){let c=s/5*Math.PI*2+n()*.6,l=s===0?0:.35+n()*.35,u=r+Math.cos(c)*a*l,d=i+Math.sin(c)*o*l,f=t.nivel+.28+s%3*.24,p=a*(.72+n()*.45),m=o*(.72+n()*.45),h=n()*Math.PI*2,g=e.pos.length/3,_=[[-p,-m,0,0],[p,-m,1,0],[p,m,1,1],[-p,m,0,1]];for(let t=0;t<4;t++){let[n,r,i,a]=_[t];e.pos.push(u+n,f,d+r),e.uv.push(i,a),e.centro.push(u,f,d),e.fase.push(h),e.modo.push(0)}e.idx.push(g,g+1,g+2,g,g+2,g+3)}}function Oe(e,t,n,r){let i=Math.cos(n.giro),a=Math.sin(n.giro),o=(e,t,r)=>[n.x+e*i+r*a,n.nivel+t,n.z-e*a+r*i],s=e.pos.length/3;for(let t=0;t<=14;t++){let r=t/14,i=(1-r)*n.alto-.12*r,a=.15+r*r*.95,s=1+r*.14;for(let t=0;t<=12;t++){let c=t/12,[l,u,d]=o((c-.5)*n.ancho*s,i,a);e.pos.push(l,u,d),e.uv.push(c,1-r),e.parte.push(0)}}for(let t=0;t<14;t++)for(let n=0;n<12;n++){let r=s+t*13+n,i=r+1,a=r+13,o=a+1;e.idx.push(r,a,i,i,a,o)}let c=e.pos.length/3,l=n.ancho*.85,u=Math.max(1.8,n.ancho*.55),d=[[-l,1.05-u,0,0],[l,1.05-u,1,0],[l,1.05+u,1,1],[-l,1.05+u,0,1]];for(let t=0;t<4;t++){let[n,r,i,a]=d[t],[s,c,l]=o(n,.06,r);e.pos.push(s,c,l),e.uv.push(i,a),e.parte.push(1)}e.idx.push(c,c+2,c+1,c,c+3,c+2);for(let e=0;e<10;e++){let i=(r()-.5)*n.ancho*1.1,a=1+(r()-.3)*1.6,[s,c,l]=o(i,.35+r()*.4,a),u=1.15+r()*.95,d=e/10,f=t.pos.length/3,p=[[-u,-u,0,0],[u,-u,1,0],[u,u,1,1],[-u,u,0,1]];for(let e=0;e<4;e++)t.pos.push(p[e][0],p[e][1],0),t.uv.push(p[e][2],p[e][3]),t.centro.push(s,c,l),t.fase.push(d),t.modo.push(1);t.idx.push(f,f+1,f+2,f,f+2,f+3)}let f=Math.max(2.6,n.ancho*.72),p=Math.max(.55,n.ancho*.13),m=t.pos.length/3;for(let e=0;e<=16;e++){let r=e/16,i=.14*Math.PI+r*.72*Math.PI,a=Math.cos(i),s=Math.sin(i),c=a*(f-p*.5),l=s*(f-p*.5)*.78+.35,u=a*(f+p*.5),d=s*(f+p*.5)*.78+.35,[m,h,g]=o(c,l,2.25),[_,v,y]=o(u,d,2.25);t.pos.push(m,h,g,_,v,y),t.uv.push(r,0,r,1),t.centro.push(n.x,n.nivel,n.z,n.x,n.nivel,n.z),t.fase.push(0,0),t.modo.push(2,2)}for(let e=0;e<16;e++){let n=m+e*2;t.idx.push(n,n+1,n+2,n+1,n+3,n+2)}}function ke(e,t,r){let i=new A,a=[];if(e.aguas.length===0)return{grupo:i,actualizar:()=>{},ponerLiviano:()=>{},disponer:()=>{}};let o=we(`/texturas/mar/agua_normal.webp`,r.anisotropia),s=we(`/texturas/mar/espuma.webp`,r.anisotropia);a.push(o,s);let c={pos:[],uv:[],prof:[],orilla:[],flujo:[],tipo:[],idx:[]},u={pos:[],uv:[],parte:[],idx:[]},d={pos:[],uv:[],centro:[],fase:[],modo:[],idx:[]},f=[],m=ue(6211+e.id.charCodeAt(0)*53);for(let t=0;t<e.aguas.length;t++){let r=e.aguas[t];if(r.tipo===`rio`){Te(c,r,e);for(let t=0;t<e.puestas.length&&f.length<Ce;t++){let i=e.puestas[t];if(!i.choca)continue;let a=Math.max(i.choca[0],i.choca[1]);a<=.1||a>r.ancho*.65||Math.abs(i.z-r.centroZ(i.x))<=r.ancho*.56&&f.push(new n(i.x,i.z,a,1))}}else r.tipo===`laguna`?(Ee(c,r,e),De(d,r,m)):Oe(u,d,r,m)}for(;f.length<Ce;)f.push(new n(0,0,1,0));let h=new R(...e.cielo.sol.direccion);h.lengthSq()<1e-4&&h.set(.45,.72,.52),h.normalize();let g={value:0},_={value:0},b=new C(e.coloresAgua.claro),x=new C(e.coloresAgua.hondo),S=new C(e.coloresAgua.espuma),w=new C(e.cielo.sol.color),T=new C(e.cielo.horizonte),E=new C(e.cielo.arriba),D=new C(e.cielo.neblina.color),O=null,k=null,j=null;if(c.idx.length>0){let e=new p;e.setAttribute(`position`,new V(c.pos,3)),e.setAttribute(`aUvAgua`,new V(c.uv,2)),e.setAttribute(`aProf`,new V(c.prof,1)),e.setAttribute(`aOrilla`,new V(c.orilla,1)),e.setAttribute(`aFlujo`,new V(c.flujo,2)),e.setAttribute(`aTipo`,new V(c.tipo,1)),e.setIndex(c.idx),a.push(e);let t=`
      #include <fog_pars_vertex>
      attribute vec2 aUvAgua;
      attribute float aProf;
      attribute float aOrilla;
      attribute vec2 aFlujo;
      attribute float aTipo;
      varying vec2 vUvAgua;
      varying float vProf;
      varying float vOrilla;
      varying float vFlujo;
      varying float vTipo;
      varying vec3 vMundo;
      void main() {
        vUvAgua = aUvAgua;
        vProf = aProf;
        vOrilla = aOrilla;
        vFlujo = aFlujo.x;
        vTipo = aTipo;
        vec4 wPos = modelMatrix * vec4(position, 1.0);
        vMundo = wPos.xyz;
        vec4 mvPosition = viewMatrix * wPos;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,n=l.merge([y.fog,{uFase:{value:0},uCalma:{value:0},tOndas:{value:null},tEspumas:{value:null},uSolD:{value:h},uClaro:{value:b},uHondo:{value:x},uEspuma:{value:S},uSolC:{value:w},uHorizonte:{value:T},uArriba:{value:E},uChocan:{value:f}}]);n.uFase=g,n.uCalma=_,n.tOndas.value=o,n.tEspumas.value=s,k=new F({uniforms:n,vertexShader:t,fragmentShader:`
        #include <fog_pars_fragment>
        uniform sampler2D tOndas, tEspumas;
        uniform float uFase, uCalma;
        uniform vec3 uSolD, uClaro, uHondo, uEspuma, uSolC, uHorizonte, uArriba;
        uniform vec4 uChocan[${Ce}];
        varying vec2 vUvAgua;
        varying float vProf, vOrilla, vFlujo, vTipo;
        varying vec3 vMundo;

        void main() {
          float esLaguna = step(0.5, vTipo);
          float t = uFase * max(0.25, vFlujo);

          // Dos capas de ondas: corriente que avanza en río, ondas pequeñas de espejo en laguna.
          vec2 uvA = esLaguna > 0.5
            ? vec2(vUvAgua.x * 0.24 + uFase * 0.03, vUvAgua.y * 0.24 - uFase * 0.025)
            : vec2(vUvAgua.x * 0.16, (vUvAgua.y - t) * 0.07);
          vec2 uvB = esLaguna > 0.5
            ? vec2(vUvAgua.x * 0.52 - uFase * 0.04, vUvAgua.y * 0.52 + uFase * 0.032)
            : vec2(vUvAgua.x * 0.41 + (vUvAgua.y - t) * 0.09 + 0.37, (vUvAgua.y - t * 1.48) * 0.23 + 0.21);

          vec2 a = texture2D(tOndas, uvA).xy * 2.0 - 1.0;
          vec2 b = texture2D(tOndas, uvB).xy * 2.0 - 1.0;
          vec2 o = (a + b * 0.75) * mix(0.36, 0.13, esLaguna);

          vec3 N = normalize(vec3(o.x, 1.0, o.y));
          vec3 V = normalize(cameraPosition - vMundo);
          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float fres = mix(0.06, 0.14, esLaguna) + mix(0.84, 0.86, esLaguna) * pow(1.0 - ndv, 3.6);

          // Reflejo del degradado del cielo sin segunda cámara.
          vec3 R = reflect(-V, N);
          vec3 reflejoCielo = mix(uHorizonte, uArriba, smoothstep(0.0, 0.55, max(0.0, R.y)));

          // Espuma en orillas que va y viene suavemente + remolinos alrededor de obstáculos en el río.
          float vaiven = 0.5 + 0.5 * sin(uFase * 1.85 + vUvAgua.y * 0.48 + o.x * 2.0);
          float e1 = texture2D(tEspumas, vec2(vUvAgua.x * 0.38 + o.x * 0.05, (vUvAgua.y - t * 1.08) * 0.23)).r;
          float e2 = texture2D(tEspumas, vec2(vUvAgua.x * 0.82 + 0.4, (vUvAgua.y - t * 1.55) * 0.46)).r;
          float orillaEsp = vOrilla * mix(0.45 + 0.35 * vaiven, 0.22, esLaguna);

          float remolino = 0.0;
          if (esLaguna < 0.5) {
            for (int i = 0; i < ${Ce}; i++) {
              if (uChocan[i].w > 0.5) {
                vec2 d = vMundo.xz - uChocan[i].xy;
                // Estela alargada corriente abajo alrededor de rocas o pilotes.
                vec2 dEst = vec2(d.x * 0.65, d.y);
                float dist = length(dEst);
                float rad = uChocan[i].z + 0.45;
                float anillo = (1.0 - smoothstep(rad * 0.55, rad + 1.15, dist)) * smoothstep(rad * 0.2, rad * 0.75, dist);
                float giro = 0.6 + 0.4 * sin(atan(d.y, d.x) * 3.0 - uFase * 3.4 + dist * 2.5);
                remolino = max(remolino, anillo * giro * 0.92);
              }
            }
          }

          float corte = 1.0 - clamp(orillaEsp + remolino, 0.0, 0.96);
          float espuma = smoothstep(corte - 0.04, corte + 0.30, e1 * 0.68 + e2 * 0.56) * step(0.03, orillaEsp + remolino);

          float hondoT = smoothstep(0.15, 1.35, vProf);
          vec3 colAgua = mix(uClaro, uHondo, hondoT);
          colAgua = mix(colAgua, reflejoCielo, fres * mix(0.68, 0.84, esLaguna));
          colAgua = mix(colAgua, uEspuma, espuma * 0.9);

          // Brillo suave del sol, sin destellos fuertes.
          vec3 H = normalize(V + uSolD);
          float brilla = (pow(max(dot(N, H), 0.0), 56.0) * 0.45 + pow(max(dot(N, H), 0.0), 16.0) * 0.14)
            * mix(1.0, 0.45, uCalma);
          colAgua += uSolC * brilla * (1.0 - espuma * 0.75);

          // Transparencia en lo bajo para que se vea el fondo junto a la orilla.
          float bordeSuave = smoothstep(0.01, 0.32, vProf);
          float alfaBase = mix(0.46, mix(0.88, 0.82, esLaguna), hondoT);
          float alfa = clamp(max(alfaBase, max(espuma * 0.9, fres * 0.85)) * bordeSuave, 0.0, 0.96);
          if (alfa < 0.01) discard;

          gl_FragColor = vec4(colAgua, alfa);
          #include <fog_fragment>
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,fog:!0});let u=l.merge([y.fog,{uFase:{value:0},uClaro:{value:b},uHondo:{value:x},uEspuma:{value:S},uHorizonte:{value:T}}]);u.uFase=g,j=new F({uniforms:u,vertexShader:t,fragmentShader:`
        #include <fog_pars_fragment>
        uniform float uFase;
        uniform vec3 uClaro, uHondo, uEspuma, uHorizonte;
        varying vec2 vUvAgua;
        varying float vProf, vOrilla, vFlujo, vTipo;
        varying vec3 vMundo;

        void main() {
          float esLaguna = step(0.5, vTipo);
          float onda = sin(vUvAgua.x * 1.1 + (vUvAgua.y - uFase * max(0.3, vFlujo)) * 0.85) * 0.5 + 0.5;
          float hondoT = smoothstep(0.15, 1.3, vProf);
          vec3 col = mix(uClaro, uHondo, hondoT);
          vec3 V = normalize(cameraPosition - vMundo);
          float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 3.0);
          col = mix(col, uHorizonte, fres * 0.58 + onda * 0.06);
          float esp = smoothstep(0.62, 0.92, vOrilla * (0.75 + 0.25 * onda)) * (1.0 - esLaguna * 0.6);
          col = mix(col, uEspuma, esp * 0.78);
          float alfa = clamp(mix(0.52, 0.88, max(hondoT, fres)) * smoothstep(0.01, 0.28, vProf), 0.0, 0.92);
          if (alfa < 0.01) discard;
          gl_FragColor = vec4(col, alfa);
          #include <fog_fragment>
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,fog:!0}),a.push(k,j),O=new v(e,r.liviano?j:k),O.renderOrder=2,i.add(O)}let M=null,N=null,P=null;if(u.idx.length>0){let e=new p;e.setAttribute(`position`,new V(u.pos,3)),e.setAttribute(`uv`,new V(u.uv,2)),e.setAttribute(`aParte`,new V(u.parte,1)),e.setIndex(u.idx),a.push(e);let t=`
      #include <fog_pars_vertex>
      attribute float aParte;
      varying vec2 vUv;
      varying float vParte;
      void main() {
        vUv = uv;
        vParte = aParte;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,n=l.merge([y.fog,{uFase:{value:0},tEspumas:{value:null},uClaro:{value:b},uEspuma:{value:S}}]);n.uFase=g,n.tEspumas.value=s,N=new F({uniforms:n,vertexShader:t,fragmentShader:`
        #include <fog_pars_fragment>
        uniform sampler2D tEspumas;
        uniform float uFase;
        uniform vec3 uClaro, uEspuma;
        varying vec2 vUv;
        varying float vParte;

        void main() {
          if (vParte < 0.5) {
            // Caída vertical con hilos rápidos y bordes suaves.
            float e1 = texture2D(tEspumas, vec2(vUv.x * 2.4, vUv.y * 0.72 + uFase * 1.45)).r;
            float e2 = texture2D(tEspumas, vec2(vUv.x * 4.8 + 0.31, vUv.y * 1.2 + uFase * 2.15)).r;
            float hilos = smoothstep(0.28, 0.85, e1 * 0.65 + e2 * 0.55);
            float bordeX = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
            float pie = smoothstep(0.32, 0.0, vUv.y);
            vec3 col = mix(uClaro, uEspuma, clamp(hilos * 0.85 + pie * 0.45, 0.0, 1.0));
            float alfa = bordeX * mix(0.55, 0.94, max(hilos, pie));
            if (alfa < 0.02) discard;
            gl_FragColor = vec4(col, alfa);
          } else {
            // Espuma circular que se expande al pie de la cascada.
            vec2 p = vUv * 2.0 - 1.0;
            float r = length(p);
            float e = texture2D(tEspumas, p * 1.15 - normalize(p + 0.001) * (uFase * 0.75)).r;
            float anillo = (1.0 - smoothstep(0.35, 1.0, r)) * (0.55 + 0.45 * e);
            float alfa = smoothstep(0.14, 0.78, anillo);
            if (alfa < 0.02) discard;
            gl_FragColor = vec4(uEspuma, alfa * 0.88);
          }
          #include <fog_fragment>
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2,fog:!0});let o=l.merge([y.fog,{uFase:{value:0},uClaro:{value:b},uEspuma:{value:S}}]);o.uFase=g,P=new F({uniforms:o,vertexShader:t,fragmentShader:`
        #include <fog_pars_fragment>
        uniform float uFase;
        uniform vec3 uClaro, uEspuma;
        varying vec2 vUv;
        varying float vParte;

        void main() {
          if (vParte < 0.5) {
            float hilo = 0.5 + 0.5 * sin(vUv.x * 26.0 + sin(vUv.y * 5.0 + uFase * 6.0));
            float bordeX = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
            vec3 col = mix(uClaro, uEspuma, 0.4 + 0.5 * hilo);
            gl_FragColor = vec4(col, bordeX * 0.82);
          } else {
            float r = length(vUv * 2.0 - 1.0);
            float alfa = (1.0 - smoothstep(0.3, 1.0, r)) * 0.72;
            if (alfa < 0.02) discard;
            gl_FragColor = vec4(uEspuma, alfa);
          }
          #include <fog_fragment>
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2,fog:!0}),a.push(N,P),M=new v(e,r.liviano?P:N),M.renderOrder=3,i.add(M)}let I=null;if(d.idx.length>0){let e=new p;e.setAttribute(`position`,new V(d.pos,3)),e.setAttribute(`uv`,new V(d.uv,2)),e.setAttribute(`aCentro`,new V(d.centro,3)),e.setAttribute(`aFase`,new V(d.fase,1)),e.setAttribute(`aModo`,new V(d.modo,1)),e.setIndex(d.idx),a.push(e);let t=l.merge([y.fog,{uFase:{value:0},uCalma:{value:0},uNeblina:{value:D.clone().lerp(new C(`#ffffff`),.35)}}]);t.uFase=g,t.uCalma=_;let n=new F({uniforms:t,vertexShader:`
        #include <fog_pars_vertex>
        attribute vec3 aCentro;
        attribute float aFase;
        attribute float aModo;
        uniform float uFase;
        varying vec2 vUv;
        varying float vModo;
        varying float vVida;

        void main() {
          vUv = uv;
          vModo = aModo;
          vVida = 1.0;

          vec4 mvPosition;
          if (aModo > 0.5 && aModo < 1.5) {
            // Vapor suave que sube y se abre mirando a la cámara.
            float ciclo = fract(uFase * 0.24 + aFase);
            vVida = sin(ciclo * 3.14159265);
            vec3 c = aCentro + vec3(sin(uFase * 0.7 + aFase * 6.28) * 0.55, ciclo * 2.4, cos(uFase * 0.55 + aFase * 6.28) * 0.55);
            float esc = 0.65 + ciclo * 0.95;
            vec4 mvCentro = modelViewMatrix * vec4(c, 1.0);
            mvPosition = mvCentro + vec4(position.x * esc, position.y * esc, 0.0, 0.0);
          } else if (aModo < 0.5) {
            // Neblina baja flotando despacio sobre la laguna.
            vec3 p = position;
            p.x += sin(uFase * 0.22 + aFase) * 1.4;
            p.z += cos(uFase * 0.18 + aFase * 1.3) * 1.4;
            mvPosition = modelViewMatrix * vec4(p, 1.0);
          } else {
            mvPosition = modelViewMatrix * vec4(position, 1.0);
          }

          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,fragmentShader:`
        #include <fog_pars_fragment>
        uniform vec3 uNeblina;
        uniform float uCalma;
        varying vec2 vUv;
        varying float vModo;
        varying float vVida;

        vec3 colorArcoiris(float t) {
          // Espectro pastel muy suave (violeta -> azul -> verde -> amarillo -> naranja -> rojo).
          vec3 c0 = vec3(0.62, 0.48, 0.92);
          vec3 c1 = vec3(0.45, 0.78, 0.96);
          vec3 c2 = vec3(0.55, 0.88, 0.58);
          vec3 c3 = vec3(0.98, 0.90, 0.45);
          vec3 c4 = vec3(0.96, 0.54, 0.48);
          if (t < 0.25) return mix(c0, c1, t / 0.25);
          if (t < 0.50) return mix(c1, c2, (t - 0.25) / 0.25);
          if (t < 0.75) return mix(c2, c3, (t - 0.50) / 0.25);
          return mix(c3, c4, (t - 0.75) / 0.25);
        }

        void main() {
          if (vModo < 0.5) {
            // Banco de neblina baja sobre la laguna.
            float r = length(vUv * 2.0 - 1.0);
            float a = pow(max(0.0, 1.0 - r), 2.1) * 0.24;
            if (a < 0.006) discard;
            gl_FragColor = vec4(uNeblina, a);
          } else if (vModo < 1.5) {
            // Partícula suave de vapor.
            float r = length(vUv * 2.0 - 1.0);
            float a = pow(max(0.0, 1.0 - r), 2.3) * vVida * 0.30;
            if (a < 0.006) discard;
            gl_FragColor = vec4(uNeblina, a);
          } else {
            // Arcoíris muy tenue (apagado en modo calma).
            float banda = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
            float extremos = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
            float a = banda * extremos * 0.16 * (1.0 - uCalma);
            if (a < 0.004) discard;
            gl_FragColor = vec4(colorArcoiris(vUv.y), a);
          }
          #include <fog_fragment>
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2,fog:!0});a.push(n),I=new v(e,n),I.renderOrder=4,I.visible=!r.liviano,i.add(I)}let L=0;return{grupo:i,actualizar:(e,t,n,r,i)=>{L+=e*(i?.5:1),g.value=L,_.value=+!!i},ponerLiviano:e=>{O&&k&&j&&(O.material=e?j:k),M&&N&&P&&(M.material=e?P:N),I&&(I.visible=!e)},disponer:()=>{for(let e=0;e<a.length;e++)a[e].dispose()}}}var Ae=166,je=152,Me=.62;function Ne(e,t){let n=new A,i=[],c=new A;c.scale.setScalar(t.liviano?Me:1),n.add(c);let l=new R(...e.cielo.sol.direccion);l.lengthSq()<1e-4&&l.set(.45,.72,.52),l.normalize();let u={value:0},d={value:0},f={value:+!!t.liviano},m=new C(e.cielo.arriba),h=new C(e.cielo.horizonte),g=new C(e.cielo.sol.color),_=new C(e.cielo.neblina.color),y=new U(Ae,32,20),b=new F({uniforms:{uArriba:{value:m},uHorizonte:{value:h},uSolC:{value:g},uSolD:{value:l},uFase:u,uCalma:d,uLiviano:f},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uArriba, uHorizonte, uSolC, uSolD;
      uniform float uFase, uCalma, uLiviano;
      varying vec3 vDir;

      float hash2(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float ruido(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash2(i);
        float b = hash2(i + vec2(1.0, 0.0));
        float c = hash2(i + vec2(0.0, 1.0));
        float d = hash2(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbmNube(vec2 p) {
        float v = ruido(p) * 0.55;
        v += ruido(p * 2.07 + vec2(13.1, 7.4)) * 0.30;
        if (uLiviano < 0.5) {
          v += ruido(p * 4.19 + vec2(4.2, 19.8)) * 0.15;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 cielo = mix(uHorizonte, uArriba, pow(h, 0.58));

        // Sol suave con halo cálido (más tranquilo en modo calma).
        float cosS = max(0.0, dot(d, uSolD));
        float disco = smoothstep(0.9965, 0.9993, cosS);
        float halo = pow(cosS, 14.0) * mix(0.36, 0.22, uCalma) + pow(cosS, 4.0) * 0.14;
        vec3 colDisco = mix(uSolC, vec3(1.0, 0.99, 0.94), 0.72);
        cielo += uSolC * halo + colDisco * disco * 0.75;

        // Nubes esponjosas proyectadas sobre una bóveda suave que avanza muy despacio.
        if (d.y > 0.02) {
          vec2 uvN = d.xz / (d.y + 0.24) * 1.18;
          uvN += vec2(uFase * 0.011, uFase * 0.005);
          float n = fbmNube(uvN);
          float forma = smoothstep(0.50, 0.78, n);
          float desvaneceHoriz = smoothstep(0.03, 0.24, d.y);
          float masa = forma * desvaneceHoriz;

          // Sombra suave en la panza de la nube y borde iluminado hacia el sol.
          float nSol = fbmNube(uvN + uSolD.xz * 0.16);
          float luzNube = clamp(0.65 + (n - nSol) * 1.3 + pow(cosS, 5.0) * 0.28, 0.0, 1.0);
          vec3 nubeOsc = mix(uHorizonte, uArriba, 0.25) * 0.88;
          vec3 nubeCla = mix(vec3(1.0, 0.99, 0.96), uSolC, 0.22);
          vec3 colNube = mix(nubeOsc, nubeCla, luzNube);
          cielo = mix(cielo, colNube, masa * 0.82);
        }

        gl_FragColor = vec4(cielo, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:1,depthWrite:!1,fog:!1}),x=new v(y,b);x.renderOrder=-12,x.frustumCulled=!1,c.add(x),i.push(y,b);let S=Math.PI*2*je/4/(970/413),w={mapa:{value:null},listo:{value:0},niebla:{value:_},horizonte:{value:h}},T=new B(je,je,S,48,1,!0),E=new F({uniforms:w,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D mapa;
      uniform float listo;
      uniform vec3 niebla;
      uniform vec3 horizonte;
      varying vec2 vUv;
      void main() {
        vec3 bruma = niebla;
        #if defined( TONE_MAPPING )
          bruma = toneMapping(niebla);
        #endif
        vec3 pint = mix(horizonte, texture2D(mapa, vec2(vUv.x * 4.0, vUv.y)).rgb, listo);
        vec3 col = mix(bruma, pint, smoothstep(0.18, 0.34, vUv.y));
        // Se funde en transparente arriba para dejar ver la cúpula, el sol y las nubes detrás.
        float alfaArriba = 1.0 - smoothstep(0.76, 0.96, vUv.y);
        float alfa = mix(1.0 - smoothstep(0.28, 0.52, vUv.y), alfaArriba, listo);
        if (alfa < 0.008) discard;
        gl_FragColor = vec4(col, alfa);
        #include <colorspace_fragment>
      }
    `,side:1,transparent:!0,depthWrite:!1,fog:!1}),D=new v(T,E);D.position.y=S*.18,D.rotation.y=Math.PI/4,D.renderOrder=-10,D.frustumCulled=!1,c.add(D),i.push(T,E);let O=!0;new o().load(re(`/texturas/rally/${e.cielo.fondo}.webp`),e=>{O?(e.colorSpace=ie,e.wrapS=a,e.generateMipmaps=!1,e.minFilter=s,w.mapa.value=e,w.listo.value=1):e.dispose()});let k=null;if(e.cielo.rayos>.01){let a=ue(7411+e.id.charCodeAt(0)*67),o=[],s=[],c=[],f=[],m=[],h=l.clone();h.y<.25&&(h.y=.35,h.normalize());let _=Math.max(16,e.limite*.92);for(let t=0;t<16;t++){let n=t/16*Math.PI*2+(a()-.5)*.35,r=Math.sqrt(.12+a()*.88)*_,i=Math.cos(n)*r,l=Math.sin(n)*r,u=e.altura(i,l)+.5,d=3.2+a()*3.4,p=26+a()*14,h=a()*Math.PI*2,g=o.length/3,v=[[-d*.5,0,0,0],[d*.5,0,1,0],[d*.5,p,1,1],[-d*.5,p,0,1]];for(let e=0;e<4;e++)o.push(i,u,l),s.push(v[e][0],v[e][1]),c.push(v[e][2],v[e][3]),f.push(h);m.push(g,g+1,g+2,g,g+2,g+3)}let y=new p;y.setAttribute(`position`,new V(o,3)),y.setAttribute(`aLocal`,new V(s,2)),y.setAttribute(`uv`,new V(c,2)),y.setAttribute(`aFase`,new V(f,1)),y.setIndex(m);let b=new F({uniforms:{uDirSol:{value:h},uColor:{value:g},uFuerza:{value:r.clamp(e.cielo.rayos,0,1)},uFase:u,uCalma:d},vertexShader:`
        attribute vec2 aLocal;
        attribute float aFase;
        uniform vec3 uDirSol;
        varying vec2 vUv;
        varying float vFase;
        varying float vDistCam;

        void main() {
          vUv = uv;
          vFase = aFase;
          vec3 haciaCam = normalize(cameraPosition - position);
          vec3 lado = cross(uDirSol, haciaCam);
          float lenLado = length(lado);
          lado = lenLado > 0.001 ? lado / lenLado : vec3(1.0, 0.0, 0.0);
          vec3 posMundo = position + uDirSol * aLocal.y + lado * aLocal.x;
          vDistCam = length(cameraPosition - posMundo);
          gl_Position = projectionMatrix * viewMatrix * vec4(posMundo, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uFuerza, uFase, uCalma;
        varying vec2 vUv;
        varying float vFase;
        varying float vDistCam;

        void main() {
          float centro = 1.0 - abs(vUv.x - 0.5) * 2.0;
          float suaveLado = centro * centro;
          float largo = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.32, vUv.y);
          // Se desvanece al acercarse para no tapar nunca al niño.
          float fadeCerca = smoothstep(6.0, 20.0, vDistCam);
          float fadeLejos = 1.0 - smoothstep(75.0, 125.0, vDistCam);
          float respira = 0.72 + 0.28 * sin(uFase * 0.45 + vFase);
          float a = suaveLado * largo * fadeCerca * fadeLejos * respira * uFuerza * mix(0.065, 0.028, uCalma);
          if (a < 0.002) discard;
          gl_FragColor = vec4(uColor * a, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,blending:2,side:2,fog:!1});k=new v(y,b),k.renderOrder=5,k.frustumCulled=!1,k.visible=!t.liviano,n.add(k),i.push(y,b)}let j=null;if(e.cielo.bruma>.01){let a=ue(8831+e.id.charCodeAt(0)*73),o=[],s=[],c=[],l=[],d=e.limite+16;for(let t=0;t<26;t++){let n=t/26*Math.PI*2+a()*.5,r=Math.sqrt(.08+a()*.92)*d,i=Math.cos(n)*r,u=Math.sin(n)*r,f=e.altura(i,u)+.55+a()*1.15,p=10+a()*11,m=8+a()*10,h=a()*Math.PI,g=Math.cos(h),_=Math.sin(h),v=a()*Math.PI*2,y=o.length/3,b=[[-p,-m,0,0],[p,-m,1,0],[p,m,1,1],[-p,m,0,1]];for(let e=0;e<4;e++){let[t,n,r,a]=b[e];o.push(i+t*g-n*_,f,u+t*_+n*g),s.push(r,a),c.push(v)}l.push(y,y+1,y+2,y,y+2,y+3)}let f=new p;f.setAttribute(`position`,new V(o,3)),f.setAttribute(`uv`,new V(s,2)),f.setAttribute(`aFase`,new V(c,1)),f.setIndex(l);let m=_.clone().lerp(h,.25),g=new F({uniforms:{uColor:{value:m},uFuerza:{value:r.clamp(e.cielo.bruma,0,1)},uFase:u},vertexShader:`
        attribute float aFase;
        uniform float uFase;
        varying vec2 vUv;
        varying float vDistCam;

        void main() {
          vUv = uv;
          vec3 p = position;
          p.x += sin(uFase * 0.14 + aFase) * 4.5;
          p.z += cos(uFase * 0.11 + aFase * 1.4) * 3.8;
          vDistCam = length(cameraPosition - p);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uFuerza;
        varying vec2 vUv;
        varying float vDistCam;

        void main() {
          float r = length(vUv * 2.0 - 1.0);
          float nube = pow(max(0.0, 1.0 - r), 2.2);
          float fadeCerca = smoothstep(3.5, 11.0, vDistCam);
          float fadeLejos = 1.0 - smoothstep(70.0, 120.0, vDistCam);
          float a = nube * fadeCerca * fadeLejos * uFuerza * 0.22;
          if (a < 0.004) discard;
          gl_FragColor = vec4(uColor, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:2,fog:!1});j=new v(f,g),j.renderOrder=4,j.frustumCulled=!1,j.visible=!t.liviano,n.add(j),i.push(f,g)}let M=0;return{grupo:n,actualizar:(t,n,r,i,a)=>{M+=t*(a?.5:1),u.value=M,d.value=+!!a,c.position.set(r,e.altura(r,i),i)},ponerLiviano:e=>{f.value=+!!e,c.scale.setScalar(e?Me:1),k&&(k.visible=!e),j&&(j.visible=!e)},disponer:()=>{O=!1,w.mapa.value?.dispose();for(let e=0;e<i.length;e++)i[e].dispose()}}}var Pe=48,Fe=1.15,Ie=1.2,Le=3,Re=new _,ze=new R,Be=new R,Ve=new z,He=new P;function Ue(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128),t.fillStyle=`rgba(214, 122, 18, 0.55)`,t.beginPath(),t.roundRect(28,10,72,108,36),t.fill();let n=t.createLinearGradient(28,14,100,114);n.addColorStop(0,`#ffe36e`),n.addColorStop(.5,`#f7c12a`),n.addColorStop(1,`#efa41c`),t.fillStyle=n,t.beginPath(),t.roundRect(33,15,62,98,31),t.fill(),t.fillStyle=`rgba(255, 250, 224, 0.45)`,t.beginPath(),t.roundRect(45,24,22,74,11),t.fill(),t.fillStyle=`rgba(255, 255, 255, 0.18)`;for(let e=0;e<14;e++){let n=38+e*19%48,r=22+e*29%82;t.fillRect(n,r,5,3)}let r=new g(e);return r.colorSpace=ie,r}function We(e){let t=new S({map:e,color:0xffffff,transparent:!0,opacity:.94,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return t.customProgramCacheKey=()=>`cinta-guia-crayola-v1`,t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aAlfa;
        varying float vAlfa;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vAlfa = aAlfa;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying float vAlfa;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        diffuseColor.a *= vAlfa;`)},t}function Ge(e,t,n,r){let i=1/0,a=0,o=0;for(let r=0;r<n.length-1;r++){let s=n[r][0],c=n[r][1],l=n[r+1][0],u=n[r+1][1],d=l-s,f=u-c,p=d*d+f*f,m=Math.sqrt(p),h=0;p>1e-6&&(h=Math.max(0,Math.min(1,((e-s)*d+(t-c)*f)/p)));let g=s+d*h,_=c+f*h,v=(e-g)*(e-g)+(t-_)*(t-_);v<i&&(i=v,a=o+m*h),o+=m}r[0]=Math.sqrt(i),r[1]=a}function Ke(e,t,n){if(e.length<2)return!1;let r=Math.max(0,t);for(let t=0;t<e.length-1;t++){let i=e[t][0],a=e[t][1],o=e[t+1][0],s=e[t+1][1],c=o-i,l=s-a,u=Math.hypot(c,l);if(r<=u||t===e.length-2){let e=u>1e-4?Math.min(1,r/u):1;return n[0]=i+c*e,n[1]=a+l*e,n[2]=u>1e-4?c/u:0,n[3]=u>1e-4?l/u:1,!0}r-=u}return!1}function qe(e,t){let n=new A;n.visible=!1;let r=new D(.56,.94);r.rotateX(-Math.PI/2);let i=new Float32Array(Pe),a=new H(i,1);r.setAttribute(`aAlfa`,a);let o=Ue(),s=We(o),c=new I(r,s,Pe);c.count=0,c.frustumCulled=!1,c.renderOrder=3,n.add(c);let l=[],u=0,d=NaN,f=NaN,p=-999,m=new Float32Array(2),h=new Float32Array(4),g=e=>{let t=0;for(let n=0;n<e.length-1;n++)t+=Math.hypot(e[n+1][0]-e[n][0],e[n+1][1]-e[n][1]);return t};return{grupo:n,marcas:[c],actualizar:(r,i,o,s,_,v)=>{if(o===null||s===null||Math.hypot(o-r,s-i)<3.2){n.visible=!1,c.count=0;return}let y=!Number.isFinite(d)||Math.hypot(o-d,s-f)>.25,b=1/0,x=0;!y&&l.length>=2&&(Ge(r,i,l,m),b=m[0],x=m[1]);let S=_-p>=Ie||_<p;if((y||l.length<2||b>Le||S)&&(l=t(r,i,o,s),u=g(l),d=o,f=s,p=_,x=0),l.length<2||u<1.2){n.visible=!1,c.count=0;return}let C=v?0:_*1.45%Fe,w=x+1.05+C,T=Math.min(u-.65,x+48);if(T<=w){n.visible=!1,c.count=0;return}let E=0;for(let t=0;t<Pe;t++){let n=w+t*Fe;if(n>T||!Ke(l,n,h))break;let r=h[0],i=h[1],o=h[2],s=h[3],d=(t%2==0?1:-1)*.055,f=r-s*d,p=i+o*d,m=e.altura(f,p)+.08,g=e.altura(f-o*.4,p-s*.4),_=e.altura(f+o*.4,p+s*.4),v=Math.atan2(_-g,.8),y=n-x,b=u-n,S=W(.9,2.3,y),C=1-W(14,46,y),D=W(.5,2.2,b),O=S*C*D;if(O<.02)continue;let k=.88+.16*S;ze.set(f,m,p),He.set(-v,Math.atan2(o,s)+(t%2==0?.04:-.04),0,`YXZ`),Ve.setFromEuler(He),Be.set(k,1,k),Re.compose(ze,Ve,Be),c.setMatrixAt(E,Re),a.setX(E,O),E++}n.visible=E>0,c.count=E,E>0&&(c.instanceMatrix.needsUpdate=!0,a.needsUpdate=!0)},siguiente:(e,n,r,i,a)=>{let o=Math.max(.5,a);if(l.length>=2&&Number.isFinite(d)&&Math.hypot(r-d,i-f)<.35&&(Ge(e,n,l,m),m[0]<1.8)){let e=Math.min(u,m[1]+o);if(Ke(l,e,h))return{x:h[0],z:h[1]}}let s=t(e,n,r,i);if(s.length===0)return null;if(s.length===1)return{x:s[0][0],z:s[0][1]};if(Ke(s,o,h))return{x:h[0],z:h[1]};let c=s[s.length-1];return{x:c[0],z:c[1]}},disponer:()=>{c.dispose(),r.dispose(),s.dispose(),o.dispose()}}}var Je=`{
  vec3 jV = ( viewMatrix * vec4( uJugadorVentana + vec3( 0.0, 1.1, 0.0 ), 1.0 ) ).xyz;
  vec3 pV = -vViewPosition;
  float lJ = max( length( jV ), 0.001 );
  vec3 dJ = jV / lJ;
  float tJ = dot( pV, dJ );
  float abre = ( 1.0 - smoothstep( 1.1, 2.5, length( pV - dJ * tJ ) ) ) * ( 1.0 - smoothstep( lJ - 3.4, lJ - 1.8, tJ ) );
  abre = max( abre, 1.0 - smoothstep( 1.4, 3.4, length( pV ) ) );
  float puntoV = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
  if ( abre * 0.97 > puntoV + 0.02 ) discard;
}`,Ye=32,Xe=8,Ze=120,Qe=3840,$e=24,et=8,tt=26,nt=32,rt=1122.25,it=[0,.5],at=[.5,.5],ot=[0,0],st=new Set([0xf2b705,0xe58fb8,9064368]),ct=Math.PI*(3-Math.sqrt(5));function lt(){let e=.5,t=.22,n=new Float32Array([-.5,-.5,-.22,e,-.5,-.22,e,e,t,-.5,e,t,-.22,-.5,-.5,-.22,-.5,e,t,e,e,t,e,-.5]),r=new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]),i=.006,a=.494,o=new Float32Array([i,i,a,i,a,a,i,a,i,i,a,i,a,a,i,a]),s=new Uint16Array([0,1,2,0,2,3,4,5,6,4,6,7]),c=new p;return c.setAttribute(`position`,new u(n,3)),c.setAttribute(`normal`,new u(r,3)),c.setAttribute(`uv`,new u(o,2)),c.setIndex(new u(s,1)),c}function ut(){let e=new Float32Array([0,0,-.09,.055,.012,0,0,0,.09,-.055,.012,0]),t=new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),n=new Uint16Array([0,1,2,0,2,3]),r=new p;return r.setAttribute(`position`,new u(e,3)),r.setAttribute(`normal`,new u(t,3)),r.setIndex(new u(n,1)),r}function dt(t,n,i){let a=new A,c=i.liviano,l=c?Xe:Ye,u=new o().load(re(`/texturas/aventura/hojas.webp`));u.colorSpace=ie,u.generateMipmaps=!0,u.minFilter=ce,u.magFilter=s,u.anisotropy=i.anisotropia;let d=lt(),f=new Float32Array(Qe*3),p=new Float32Array(Qe*2),h=new Float32Array(Qe),g=new Float32Array(Qe);for(let e=0;e<Ye;e++)for(let t=0;t<Ze;t++)g[e*Ze+t]=e;let v=new H(f,3),y=new H(p,2),b=new H(h,1),x=new H(g,1);v.setUsage(e),y.setUsage(e),b.setUsage(e),d.setAttribute(`aCopa`,v),d.setAttribute(`aUvOffset`,y),d.setAttribute(`aViento`,b),d.setAttribute(`aRanura`,x);let S={value:0},w={value:new R},T=new Float32Array(Ye),E={value:T},D=new m({color:new C(1.26,1.24,1.12),map:u,alphaTest:.45,side:2});D.customProgramCacheKey=()=>`mundo-follaje-ramitos-v1`,D.onBeforeCompile=e=>{e.uniforms.uTiempoF=S,e.uniforms.uJugadorF=w,e.uniforms.uJugadorVentana=w,e.uniforms.uEscalaRanura=E,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aCopa;
attribute vec2 aUvOffset;
attribute float aViento;
attribute float aRanura;
uniform float uTiempoF;
uniform vec3 uJugadorF;
uniform float uEscalaRanura[${Ye}];`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
#ifdef USE_MAP
  vMapUv += aUvOffset;
#endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
float distCopa = length(aCopa.xz - uJugadorF.xz);
float encoge = 1.0 - smoothstep(${tt}.0, ${nt}.0, distCopa);
int idxRan = clamp(int(aRanura + 0.5), 0, 31);
float escF = encoge * uEscalaRanura[idxRan];
transformed *= escF;
float faseH = uTiempoF * 2.15 + aCopa.x * 0.43 + aCopa.z * 0.37 + aViento * 6.2831;
float ampH = 0.13 * escF * (0.45 + 0.55 * aViento);
transformed.x += sin(faseH) * ampH;
transformed.z += cos(faseH * 0.87 + 1.1) * ampH * 0.72;
transformed.y += sin(faseH * 1.32) * ampH * 0.34;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uJugadorVentana;`).replace(`#include <color_fragment>`,`${Je}\n#include <color_fragment>`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
  // La esquina blanca de 24 px del atlas se descarta en hojas sueltas.
  if (vMapUv.x < 0.055 && vMapUv.y > 0.945) discard;
  vec4 sampledDiffuseColor = texture2D( map, vMapUv );
  diffuseColor *= sampledDiffuseColor;
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
  float contraSol = pow(saturate(dot(-geometryViewDir, directionalLights[0].direction)), 2.3);
  reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * (0.34 * contraSol);
#endif`)};let O=new I(d,D,Qe);O.castShadow=!1,O.receiveShadow=!0,O.frustumCulled=!1;let k=new _().makeScale(0,0,0),j=new C(0xffffff);for(let e=0;e<Qe;e++)O.setMatrixAt(e,k),O.setColorAt(e,j);O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0),O.count=l*Ze,a.add(O);let M=ut(),N=new m({color:0xffffff,side:2}),F=new I(M,N,$e);F.castShadow=!1,F.receiveShadow=!1,F.frustumCulled=!1,F.visible=!1;let L=ue(9127),ee=[];for(let e=0;e<$e;e++)F.setMatrixAt(e,k),F.setColorAt(e,j),ee.push({x:0,y:-10,z:0,ySuelo:0,velY:.45+L()*.32,fase:L()*Math.PI*2,amplitud:.55+L()*.65,giroX:L()*Math.PI*2,giroY:L()*Math.PI*2,giroZ:L()*Math.PI*2,escala:.85+L()*.55,activa:!1});F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),a.add(F);let te=new Int32Array(Ye).fill(-1),B=new Int32Array(Ye),V=new Float32Array(Ye),ne=new Uint8Array(t.length),U=new Uint8Array(t.length),ae=new R,oe=new R,se=new z,le=new z,W=new R,de=new _,fe=new P,pe=new C,me=new C,he=new C,ge=new R(0,1,0),_e=(e,n,i)=>{te[e]=n;let a=e*Ze;if(n<0){T[e]=0;for(let e=0;e<Ze;e++)O.setMatrixAt(a+e,k);return}let o=t[n],s=ue((n+1)*4999+Math.round(o.x*13+o.z*29)),c=st.has(o.color);me.setHex(o.color).offsetHSL(0,.04,-.14),he.setHex(o.color).offsetHSL(c?-.01:.02,.02,.13);let l=Math.min(Ze,Math.max(54,Math.round(44+o.radio*16))),u=o.radio*1.04,d=o.radio*.72,m=o.radio*1.04,g=r.clamp(o.radio*.52,.85,2.15);for(let e=0;e<Ze;e++){let t=a+e;if(e>=l){O.setMatrixAt(t,k),f[t*3]=o.x,f[t*3+1]=o.y,f[t*3+2]=o.z;continue}let n=1-(e+.5)/l*1.78,i=Math.sqrt(Math.max(0,1-n*n)),_=e*ct+s()*.65,v=.66+s()*.38,y=Math.cos(_)*i*u*v,b=n*d*v,x=Math.sin(_)*i*m*v;ae.set(o.x+y,o.y+b,o.z+x),oe.set(y/Math.max(.2,u),b/Math.max(.2,d)+.28,x/Math.max(.2,m)),oe.lengthSq()<1e-4?oe.set(0,1,0):oe.normalize(),se.setFromUnitVectors(ge,oe),le.setFromAxisAngle(ge,s()*Math.PI*2),se.multiply(le);let S=g*(.82+s()*.36);W.setScalar(S),de.compose(ae,se,W),O.setMatrixAt(t,de);let C=r.clamp((n+.8)/1.8,0,1),w=r.clamp(.18+.58*C+.24*v,0,1);pe.copy(me).lerp(he,w),pe.offsetHSL((s()-.5)*.03,0,(s()-.5)*.06),O.setColorAt(t,pe),f[t*3]=o.x,f[t*3+1]=o.y,f[t*3+2]=o.z;let T=c?s()<.78?ot:at:s()<.58?it:at;p[t*2]=T[0],p[t*2+1]=T[1],h[t]=.25+.75*v}let _=o.x-w.value.x,v=o.z-w.value.z;T[e]=i||Math.hypot(_,v)>=31.5?1:0},ve=NaN,ye=NaN,be=!0,xe=!0,Se=0,Ce=(e,n)=>{let r=0;for(let i=0;i<t.length;i++){let a=t[i];if(c&&a.soloNormal)continue;let o=a.x-e,s=a.z-n,u=o*o+s*s;if(!(u>rt)){if(r<l){let e=r;for(;e>0&&V[e-1]>u;)V[e]=V[e-1],B[e]=B[e-1],e--;V[e]=u,B[e]=i,r++}else if(u<V[l-1]){let e=l-1;for(;e>0&&V[e-1]>u;)V[e]=V[e-1],B[e]=B[e-1],e--;V[e]=u,B[e]=i}}}ne.fill(0),U.fill(0);for(let e=0;e<r;e++)ne[B[e]]=1;let i=!1;for(let e=0;e<l;e++){let t=te[e];t>=0&&ne[t]===1?U[t]=1:t>=0&&(_e(e,-1,!0),i=!0)}let a=0;for(let e=0;e<l;e++){if(te[e]>=0)continue;for(;a<r&&U[B[a]]===1;)a++;if(a>=r)break;let t=B[a++];U[t]=1,_e(e,t,xe),i=!0}i&&(O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0),v.needsUpdate=!0,y.needsUpdate=!0,b.needsUpdate=!0),xe=!1},we=(e,n,r,i)=>{let a=-1,o=0;for(let e=0;e<l;e++){let n=te[e];if(n<0)continue;let s=t[n],c=s.x-r,l=s.z-i;c*c+l*l>484||(o++,L()*o<1&&(a=n))}if(a<0)return e.activa=!1,!1;let s=t[a],c=L()*Math.PI*2,u=Math.sqrt(L())*s.radio*.9;return e.x=s.x+Math.cos(c)*u,e.y=s.y+(L()-.3)*s.radio*.65,e.z=s.z+Math.sin(c)*u,e.ySuelo=Math.max(-2,s.y-s.radio*2.4),e.velY=.42+L()*.34,e.fase=L()*Math.PI*2,e.activa=!0,pe.setHex(s.color).offsetHSL((L()-.5)*.03,.05,.08+L()*.08),F.setColorAt(n,pe),F.instanceColor&&(F.instanceColor.needsUpdate=!0),!0};return{grupo:a,actualizar:(e,n,i,a,o)=>{if(t.length===0)return;Se+=e*(o?.5:1),S.value=Se,w.value.set(i,0,a),(be||Number.isNaN(ve)||(i-ve)*(i-ve)+(a-ye)*(a-ye)>.36)&&(ve=i,ye=a,be=!1,Ce(i,a));for(let t=0;t<l;t++)te[t]>=0&&T[t]<1&&(T[t]=Math.min(1,T[t]+e*2.4));if(o){F.visible=!1;return}let s=c?et:$e;F.count=s;let u=!1;for(let t=0;t<s;t++){let n=ee[t];if((!n.activa||n.y<=n.ySuelo||(n.x-i)*(n.x-i)+(n.z-a)*(n.z-a)>625)&&!we(n,t,i,a)){F.setMatrixAt(t,k);continue}u=!0,n.y-=n.velY*e;let o=Se*1.45+n.fase,s=n.x+Math.sin(o)*n.amplitud,c=n.z+Math.cos(o*.78+.9)*n.amplitud*.85;n.giroX+=e*1.6,n.giroY+=e*1.1,n.giroZ+=e*.9;let l=r.clamp((n.y-n.ySuelo)*1.1,0,1);ae.set(s,n.y,c),fe.set(n.giroX,n.giroY,n.giroZ),se.setFromEuler(fe),W.setScalar(n.escala*l),de.compose(ae,se,W),F.setMatrixAt(t,de)}F.visible=u,u&&(F.instanceMatrix.needsUpdate=!0)},ponerLiviano:e=>{if(c!==e){c=e,l=c?Xe:Ye,O.count=l*Ze;for(let e=l;e<Ye;e++)te[e]=-1,T[e]=0;be=!0}},disponer:()=>{O.dispose(),F.dispose(),d.dispose(),D.dispose(),M.dispose(),N.dispose(),u.dispose()}}}var ft=11,G=512,pt=new Map,mt=null,ht=new WeakMap;function gt(e){let t=new Float32Array(e.count*3);for(let n=0;n<e.count;n++){let r=n*3;t[r]=e.getX(n),t[r+1]=e.getY(n),t[r+2]=e.getZ(n)}return new V(t,3)}function _t(e,t){let n=new Float32Array(t);if(e)for(let r=0;r<t;r++){let t=Math.round(e.getX(r)*10);n[r]=t<0?0:t>10?10:t}return new V(n,1)}function vt(e){return new de().setMeshoptDecoder(fe).loadAsync(re(e)).then(e=>{let t=new Map;return e.scene.updateMatrixWorld(!0),e.scene.traverse(e=>{if(!(e instanceof v))return;let n=e.geometry,r=n.getAttribute(`position`);if(!r||r.count===0)return;let i=new p;i.setAttribute(`position`,gt(r));let a=n.getAttribute(`normal`);a&&i.setAttribute(`normal`,gt(a));let o=n.getAttribute(`color`);if(o?i.setAttribute(`color`,gt(o)):i.setAttribute(`color`,new V(new Float32Array(r.count*3).fill(1),3)),i.setAttribute(`capa`,_t(n.getAttribute(`uv`),r.count)),n.index)i.setIndex(n.index.clone());else{let e=r.count>65535?new Uint32Array(r.count):new Uint16Array(r.count);for(let t=0;t<r.count;t++)e[t]=t;i.setIndex(new u(e,1))}i.applyMatrix4(e.matrixWorld),a||i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere(),t.set(e.name,i)}),t})}function yt(e){let t=pt.get(e);if(t)return t;let n=vt(`/modelos/mundo/${e}.glb`),r=vt(`/modelos/mundo/${e}-lejos.glb`).catch(()=>new Map),i=Promise.all([n,r]).then(([e,t])=>({normal:e,lejos:t})).catch(t=>{throw pt.delete(e),t});return pt.set(e,i),i}function bt(e){return new Promise((t,n)=>{let r=new Image;r.crossOrigin=`anonymous`,r.decoding=`async`,r.onload=()=>t(r),r.onerror=()=>n(Error(`No se pudo cargar la textura: ${e}`)),r.src=re(e)})}function xt(e){return mt?mt.then(t=>(t.anisotropy=Math.max(1,e),t)):mt=bt(`/texturas/mundo/detalle.webp`).then(t=>{let n=document.createElement(`canvas`);n.width=G,n.height=G;let r=n.getContext(`2d`,{willReadFrequently:!0});if(!r)throw Error(`No se pudo crear el contexto 2D para detalle.webp`);let i=G*G,a=new Uint8Array(i*ft);for(let e=0;e<ft;e++){r.drawImage(t,0,e*G,G,G,0,0,G,G);let n=r.getImageData(0,0,G,G).data,o=e*i;for(let e=0;e<i;e++)a[o+e]=n[e*4]}n.width=0,n.height=0;let o=new h(a,G,G,ft);return o.format=ne,o.type=c,o.colorSpace=``,o.wrapS=j,o.wrapT=j,o.minFilter=ce,o.magFilter=s,o.generateMipmaps=!0,o.anisotropy=Math.max(1,e),o.needsUpdate=!0,o}).catch(e=>{throw mt=null,e})}var St=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
  mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vec4 pMundoM = modelMatrix * mvPosition;
vec3 pMundoBaseM = pMundoM.xyz;
vec2 dVientoM = vec2( 0.0 );
if ( uViento > 0.0001 && capa > 4.5 && capa < 5.5 ) {
  float hM = max( 0.0, transformed.y ) * 0.2;
  float ampM = uViento * hM * hM;
  float f1M = uTiempo * 1.7 + pMundoBaseM.x * 0.42 + pMundoBaseM.z * 0.31;
  float f2M = uTiempo * 2.8 + pMundoBaseM.x * 0.87 - pMundoBaseM.z * 0.73;
  dVientoM.x = ( sin( f1M ) * 0.7 + sin( f2M ) * 0.3 ) * ampM;
  dVientoM.y = ( cos( f1M * 0.83 + 1.2 ) * 0.7 + sin( f2M * 1.13 + 2.4 ) * 0.3 ) * ampM;
  pMundoM.xz += dVientoM;
}
mvPosition = viewMatrix * pMundoM;
gl_Position = projectionMatrix * mvPosition;
`;function Ct(e,t,n,r,i){let a={value:r},o=new le({vertexColors:!0,roughness:1,metalness:0});return o.defines=i?{MODO_LIVIANO:1}:{},o.customProgramCacheKey=()=>`mundo-estandar-${o.defines?.MODO_LIVIANO?`liv`:`nor`}`,o.onBeforeCompile=r=>{r.uniforms.uTiempo=e,r.uniforms.uDetalle=n,r.uniforms.uJugadorVentana=t,r.uniforms.uViento=a,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
attribute float capa;
uniform float uTiempo;
uniform float uViento;
varying vec3 vMundoPos;
varying vec3 vMundoNor;
flat varying float vCapa;`).replace(`#include <project_vertex>`,`${St}
// Posición sin vaivén para que el grano no resbale sobre las hojas al mecerse.
vMundoPos = pMundoBaseM;
vec3 nMundoM = objectNormal;
#ifdef USE_BATCHING
  mat3 bmM = mat3( batchingMatrix );
  nMundoM /= vec3( dot( bmM[ 0 ], bmM[ 0 ] ), dot( bmM[ 1 ], bmM[ 1 ] ), dot( bmM[ 2 ], bmM[ 2 ] ) );
  nMundoM = bmM * nMundoM;
#endif
#ifdef USE_INSTANCING
  mat3 imM = mat3( instanceMatrix );
  nMundoM /= vec3( dot( imM[ 0 ], imM[ 0 ] ), dot( imM[ 1 ], imM[ 1 ] ), dot( imM[ 2 ], imM[ 2 ] ) );
  nMundoM = imM * nMundoM;
#endif
vMundoNor = mat3( modelMatrix ) * nMundoM;
vCapa = capa;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined( USE_SHADOWMAP ) || defined( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
  worldPosition.xz += dVientoM;
#endif`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uJugadorVentana;
uniform sampler2DArray uDetalle;
varying vec3 vMundoPos;
varying vec3 vMundoNor;
flat varying float vCapa;`).replace(`#include <color_fragment>`,`${Je}
#include <color_fragment>
int idxCapa = clamp( int( floor( vCapa + 0.5 ) ), 0, 10 );
float fCapa = float( idxCapa );
const float ESCALAS_CAPA[11] = float[11](
  0.5, 0.55, 2.2, 1.0, 0.8, 0.9, 0.35, 2.5, 0.42, 0.7, 0.6
);
float escM = ESCALAS_CAPA[ idxCapa ];
float distCam = length( vViewPosition );
float pesoDist = 1.0 - smoothstep( 35.0, 70.0, distCam );

// Derivadas fuera de ramas condicionales para muestreo limpio con textureGrad.
vec3 pEscM = vMundoPos * escM;
vec3 dpDxM = dFdx( pEscM );
vec3 dpDyM = dFdy( pEscM );
float detM = 0.5;
if ( pesoDist > 0.001 ) {
  vec3 anM = abs( normalize( vMundoNor ) );
  #ifdef MODO_LIVIANO
    if ( anM.y >= anM.x && anM.y >= anM.z ) {
      detM = textureGrad( uDetalle, vec3( pEscM.xz, fCapa ), dpDxM.xz, dpDyM.xz ).r;
    } else if ( anM.x >= anM.z ) {
      detM = textureGrad( uDetalle, vec3( pEscM.zy, fCapa ), dpDxM.zy, dpDyM.zy ).r;
    } else {
      detM = textureGrad( uDetalle, vec3( pEscM.xy, fCapa ), dpDxM.xy, dpDyM.xy ).r;
    }
  #else
    vec3 wM = pow( anM, vec3( 6.0 ) );
    wM /= max( wM.x + wM.y + wM.z, 1e-5 );
    float dX = wM.x > 0.01 ? textureGrad( uDetalle, vec3( pEscM.zy, fCapa ), dpDxM.zy, dpDyM.zy ).r : 0.5;
    float dY = wM.y > 0.01 ? textureGrad( uDetalle, vec3( pEscM.xz, fCapa ), dpDxM.xz, dpDyM.xz ).r : 0.5;
    float dZ = wM.z > 0.01 ? textureGrad( uDetalle, vec3( pEscM.xy, fCapa ), dpDxM.xy, dpDyM.xy ).r : 0.5;
    detM = dX * wM.x + dY * wM.y + dZ * wM.z;
  #endif
}
diffuseColor.rgb *= 1.0 + ( detM - 0.5 ) * ( 2.0 * 0.85 * pesoDist );`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
const float ASPEREZAS_CAPA[11] = float[11](
  0.35, 0.80, 0.95, 0.90, 0.42, 0.75, 0.92, 0.95, 0.88, 0.95, 0.78
);
roughnessFactor = ASPEREZAS_CAPA[ idxCapa ];`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = idxCapa == 4 ? 0.35 : 0.0;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
#ifndef MODO_LIVIANO
  float relPesoM = 1.0 - smoothstep( 16.0, 25.0, distCam );
  vec2 dDetM = vec2( dFdx( detM ), dFdy( detM ) );
  vec3 sigXM = dFdx( -vViewPosition );
  vec3 sigYM = dFdy( -vViewPosition );
  if ( relPesoM > 0.001 ) {
    float lxM = length( sigXM );
    float lyM = length( sigYM );
    if ( lxM > 1e-6 && lyM > 1e-6 ) {
      vec3 vSXM = sigXM / lxM;
      vec3 vSYM = sigYM / lyM;
      vec3 r1M = cross( vSYM, normal );
      vec3 r2M = cross( normal, vSXM );
      float fDetM = dot( vSXM, r1M ) * faceDirection;
      if ( abs( fDetM ) > 1e-5 ) {
        vec2 dHM = clamp( dDetM * ( 0.35 * relPesoM ), vec2( -0.25 ), vec2( 0.25 ) );
        vec3 vGradM = sign( fDetM ) * ( dHM.x * r1M + dHM.y * r2M );
        normal = normalize( abs( fDetM ) * normal - vGradM );
      }
    }
  }
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
  // Trasluz cálido cuando el sol está detrás del follaje (capa 5).
  if ( idxCapa == 5 ) {
    float contra = pow( clamp( dot( -geometryViewDir, directionalLights[ 0 ].direction ), 0.0, 1.0 ), 2.5 );
    float envuelve = clamp( 0.5 - 0.5 * dot( geometryNormal, directionalLights[ 0 ].direction ), 0.0, 1.0 );
    float trasluz = contra * ( 0.35 + 0.65 * envuelve );
    reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[ 0 ].color * vec3( 1.05, 0.95, 0.55 ) * ( trasluz * 0.28 );
  }
#elif NUM_SUN_LIGHTS > 0
  if ( idxCapa == 5 ) {
    float contra = pow( clamp( dot( -geometryViewDir, sunLights[ 0 ].direction ), 0.0, 1.0 ), 2.5 );
    float envuelve = clamp( 0.5 - 0.5 * dot( geometryNormal, sunLights[ 0 ].direction ), 0.0, 1.0 );
    float trasluz = contra * ( 0.35 + 0.65 * envuelve );
    reflectedLight.directDiffuse += diffuseColor.rgb * sunLights[ 0 ].color * vec3( 1.05, 0.95, 0.55 ) * ( trasluz * 0.28 );
  }
#endif`)},o}function wt(e,t){let n={value:t},r=new d;return r.customProgramCacheKey=()=>`mundo-profundidad-viento`,r.onBeforeCompile=t=>{t.uniforms.uTiempo=e,t.uniforms.uViento=n,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float capa;
uniform float uTiempo;
uniform float uViento;`).replace(`#include <project_vertex>`,St)},r}function Tt(e,t){let n=t>0?t:0,r=ht.get(e);r||(r=new Map,ht.set(e,r));let i=r.get(n);if(i)return i;let a=wt(e.tiempo,n);return r.set(n,a),a}async function Et(e,t){let n=Array.from(new Set(e)),[r,i]=await Promise.all([xt(t.anisotropia),Promise.all(n.map(e=>yt(e)))]),a=new Map,o=new Map;for(let e of i)e.normal.forEach((e,t)=>a.set(t,e)),e.lejos.forEach((e,t)=>o.set(t,e));let s={value:0},c={value:new R},l={value:r},u=new Map,d=new Map,f=t.liviano,p={tiempo:s,jugador:c,pieza(e,t=!1){if(t){let t=o.get(e);if(t)return t}let n=a.get(e);if(!n)throw Error(`Pieza de mundo no encontrada: ${e}`);return n},tiene(e){return a.has(e)},material(e){let t=e>0?e:0,n=u.get(t);if(n)return n;let r=Ct(s,c,l,t,f);return u.set(t,r),r},ponerLiviano(e){e!==f&&(f=e,u.forEach(t=>{t.defines=e?{MODO_LIVIANO:1}:{},t.needsUpdate=!0}))},disponer(){u.forEach(e=>e.dispose()),u.clear(),d.forEach(e=>e.dispose()),d.clear()}};return ht.set(p,d),p}var Dt=28,Ot=16,kt=45,At=28,jt=.9,Mt=1.05,Nt=.95,Pt=new R,Ft=new O,It=new C;function Lt(e,t){Pt.set(e.cxLocal,e.cyLocal,e.czLocal).applyMatrix4(t),e.px=Pt.x,e.pz=Pt.z;let n=t.elements,r=Math.hypot(n[0],n[1],n[2]),i=Math.hypot(n[4],n[5],n[6]),a=Math.hypot(n[8],n[9],n[10]);e.pequena=e.radioLocal*Math.max(r,i,a)<jt}function Rt(e,t,n){let r=new A,i=[],a=n.liviano,o=null,s=!1,c=0,l=!1,u=!1,d=0,f=0;function p(e){let t=e.alcance??Dt;return a?Ot/Dt*t:t}function m(e,t,n){if(!o)return;let r=e.px-t,i=e.pz-n,s=r*r+i*i,c=e.visiblePedido&&!(a&&e.soloNormal);if(c&&e.pequena){let t=a?At:kt,n=e.visibleActual?t*Mt:t*Nt;s>n*n&&(c=!1)}if(c!==e.visibleActual&&(o.setVisibleAt(e.idInstancia,c),e.visibleActual=c),c&&e.geoLejosId!==e.geoNormalId){let t=p(e);if(e.enLejos){let n=t*Nt;s<n*n&&(o.setGeometryIdAt(e.idInstancia,e.geoNormalId),e.enLejos=!1)}else{let n=t*Mt;s>n*n&&(o.setGeometryIdAt(e.idInstancia,e.geoLejosId),e.enLejos=!0)}}}function h(e){if(!o)return;let t=e.visiblePedido&&!(a&&e.soloNormal);if(t&&e.pequena&&u){let n=e.px-d,r=e.pz-f,i=a?At:kt;n*n+r*r>i*i&&(t=!1)}t!==e.visibleActual&&(o.setVisibleAt(e.idInstancia,t),e.visibleActual=t)}return{grupo:r,poner(e,t,n){if(s)throw Error(`No se pueden agregar piezas a un lote ya cerrado.`);let r=i.length;return i.push({pieza:e,matriz:t.clone(),tinte:n?.tinte,soloNormal:n?.soloNormal??!1,alcance:n?.alcance,visiblePedido:!0,visibleActual:!0,idInstancia:r,geoNormalId:-1,geoLejosId:-1,enLejos:!1,pequena:!1,cxLocal:0,cyLocal:0,czLocal:0,radioLocal:0,px:0,pz:0}),r},mover(e,t){let n=i[e];n&&(o?(o.setMatrixAt(n.idInstancia,t),Lt(n,t)):n.matriz&&n.matriz.copy(t))},mostrar(e,t){let n=i[e];n&&(n.visiblePedido=t,o&&(u?m(n,d,f):h(n)))},cerrar(){if(s||(s=!0,i.length===0))return;let n=[],c=new Map,l=e=>{let t=c.get(e);return t===void 0&&(t=n.length,c.set(e,t),n.push(e)),t},u=Array(i.length);for(let t=0;t<i.length;t++){let n=i[t],r=e.pieza(n.pieza,!1),a=e.pieza(n.pieza,!0);l(r),l(a),u[t]={norm:r,lejos:a}}let d=0,f=0;for(let e=0;e<n.length;e++){let t=n[e],r=t.getAttribute(`position`);d+=r.count,f+=t.index?t.index.count:r.count}let p=new ee(i.length,d,f,e.material(t));p.sortObjects=!1,p.perObjectFrustumCulled=!0,p.castShadow=!0,p.receiveShadow=!0,t>0&&(p.customDepthMaterial=Tt(e,t));let m=new Map,h=new Map;for(let e=0;e<n.length;e++){let t=n[e],r=p.addGeometry(t);m.set(t,r);let i=p.getBoundingSphereAt(r,Ft);i?h.set(r,{cx:i.center.x,cy:i.center.y,cz:i.center.z,r:i.radius}):h.set(r,{cx:0,cy:0,cz:0,r:1})}for(let e=0;e<i.length;e++){let t=i[e],n=m.get(u[e].norm),r=m.get(u[e].lejos),o=p.addInstance(n);t.idInstancia=o,t.geoNormalId=n,t.geoLejosId=r;let s=h.get(n);t.cxLocal=s.cx,t.cyLocal=s.cy,t.czLocal=s.cz,t.radioLocal=s.r,t.matriz&&=(p.setMatrixAt(o,t.matriz),Lt(t,t.matriz),null),t.tinte!==void 0&&p.setColorAt(o,It.setHex(t.tinte));let c=t.visiblePedido&&!(a&&t.soloNormal);t.visibleActual=c,c||p.setVisibleAt(o,!1)}p.computeBoundingBox(),p.computeBoundingSphere(),o=p,r.add(p)},actualizar(e,t,n,r){if(d=n,f=r,u=!0,o&&i.length!==0){if(l){for(let e=c;e<i.length;e+=5)m(i[e],n,r);c=(c+1)%5}else{l=!0;for(let e=0;e<i.length;e++)m(i[e],n,r)}}},ponerLiviano(e){if(e!==a&&(a=e,o)){if(u)for(let e=0;e<i.length;e++)m(i[e],d,f);else for(let e=0;e<i.length;e++)h(i[e])}},disponer(){o&&=(r.remove(o),o.dispose(),null),i.length=0}}}var zt=-1.42,Bt=9.2,Vt=.72,Ht=new _,Ut=new _,Wt=new _,Gt=new R,Kt=new R,qt=new z,Jt=new P,Yt=new C;function Xt(e){let t=[],n=0;for(let r=0;r<e.length;r++){let i=e[r].geo.index?e[r].geo.toNonIndexed():e[r].geo.clone();i.attributes.normal||i.computeVertexNormals(),t.push(i),n+=i.attributes.position.count}let r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=0;for(let n=0;n<t.length;n++){let s=t[n],c=s.attributes.position,l=s.attributes.normal;Yt.setHex(e[n].color);for(let e=0;e<c.count;e++){let t=(o+e)*3;r[t]=c.getX(e),r[t+1]=c.getY(e),r[t+2]=c.getZ(e),i[t]=l.getX(e),i[t+1]=l.getY(e),i[t+2]=l.getZ(e),a[t]=Yt.r,a[t+1]=Yt.g,a[t+2]=Yt.b}o+=c.count,s.dispose(),e[n].geo.dispose()}let s=new p;return s.setAttribute(`position`,new u(r,3)),s.setAttribute(`normal`,new u(i,3)),s.setAttribute(`color`,new u(a,3)),s.computeBoundingBox(),s.computeBoundingSphere(),s}function Zt(){let e=[],t=new f(.14,.28,8);t.rotateX(Math.PI),t.translate(0,-1.01,0),e.push({geo:t,color:2830392});let n=new B(.38,.14,.44,8);n.translate(0,-.65,0),e.push({geo:n,color:0xebc088});let r=new B(.38,.38,1.24,8);r.translate(0,.19,0),e.push({geo:r,color:0xf9c932});let i=new B(.39,.39,.2,12);i.translate(0,.91,0),e.push({geo:i,color:0xd9d8d0});let a=new B(.36,.37,.18,12);a.translate(0,1.1,0),e.push({geo:a,color:0xf4869a});let o=new U(.36,12,8,0,Math.PI*2,0,Math.PI*.5);return o.scale(1,.55,1),o.translate(0,1.19,0),e.push({geo:o,color:0xf4869a}),Xt(e)}function Qt(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128);let n=t.createRadialGradient(64,64,6,64,64,62);n.addColorStop(0,`rgba(255, 255, 255, 0.28)`),n.addColorStop(.58,`rgba(255, 255, 255, 0.36)`),n.addColorStop(.74,`rgba(255, 255, 255, 0.95)`),n.addColorStop(.86,`rgba(255, 255, 255, 0.85)`),n.addColorStop(1,`rgba(255, 255, 255, 0.0)`),t.fillStyle=n,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill();let r=new g(e);return r.colorSpace=ie,r}function $t(){return new F({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uColor:{value:new C(0xffdf80)},uOpacidad:{value:.24}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      void main() {
        vUv = uv;
        vec4 pos = vec4(position, 1.0);
        vec3 nrm = normal;
        #ifdef USE_INSTANCING
          pos = instanceMatrix * pos;
          nrm = mat3(instanceMatrix) * nrm;
        #endif
        vNormalView = normalize(normalMatrix * nrm);
        gl_Position = projectionMatrix * modelViewMatrix * pos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacidad;
      varying vec2 vUv;
      varying vec3 vNormalView;
      void main() {
        float vert = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.14, vUv.y);
        float borde = pow(abs(normalize(vNormalView).z), 1.45);
        float alfa = vert * borde * uOpacidad;
        if (alfa < 0.004) discard;
        gl_FragColor = vec4(uColor, alfa);
      }
    `})}function en(e,t,n,r,i,a){Gt.set(e,t,n),Jt.set(0,r,0),qt.setFromEuler(Jt),Kt.set(i,i,i),a.compose(Gt,qt,Kt)}function tn(e,t,n){let r=new A,a=[],o=[],s=[],c=[],l=[],u=new x(9.4,7.6,8.6),d=new S({visible:!1}),f=new x(1,1,1),m=new p,h=[],g=()=>{};for(let i=0;i<e.lugares.length;i++){let p=e.lugares[i],y=e.altura(p.posicion.x,p.posicion.z),b=new _;en(p.posicion.x,y,p.posicion.z,p.rotacionY,1,b);let x=6.2,C=8.4,w=7,T=0,E=0;if(t.tiene(p.id)){n.poner(p.id,b);let e=t.pieza(p.id);if(e.boundingBox||e.computeBoundingBox(),e.boundingBox){let t=e.boundingBox;x=Math.max(3.5,t.max.y),C=Math.max(2,t.max.x-t.min.x),w=Math.max(2,t.max.z-t.min.z),T=(t.min.x+t.max.x)*.5,E=(t.min.z+t.max.z)*.5}}let D=new A;D.position.set(p.posicion.x,y,p.posicion.z),D.rotation.y=p.rotacionY;let O=new v(u,d);O.position.set(0,3.8,.4),O.userData={interactType:`building`,edificioId:p.id},D.add(O);let k=new S({visible:!1,transparent:!0,opacity:.42});h.push(k);let j=new v(m,k),M=e.altura(p.puntoEncuentro.x,p.puntoEncuentro.z);j.position.set(p.puntoEncuentro.x,M+.08,p.puntoEncuentro.z),D.add(j);let N=new A;N.visible=!1,D.add(N),r.add(D);let P=new v(f,d),F=Math.sin(p.rotacionY),I=Math.cos(p.rotacionY),L=p.posicion.x+T*I+E*F,ee=p.posicion.z-T*F+E*I;P.position.set(L,y+x*.5,ee),P.rotation.y=p.rotacionY,P.scale.set(C,x,w),r.add(P),s.push(P);let R=Math.abs(F)>.5,z=R?3.55:4.35,te=R?4.35:3.55,B=p.posicion.x-F*.1,V=p.posicion.z-I*.1,ne={minX:B-z,maxX:B+z,minZ:V-te,maxZ:V+te};o.push(ne);let re=c.length,ie={edificio:p,group:D,hitProxy:O,beaconRing:j,activeSignalGroup:N,doorOpenAngle:zt,doorCurrentAngle:0,colorEntries:[],collisionBoxes:[ne],setColorFactor:g,setActiveProblem:e=>{N.visible=e,c[re].activo=e}};a.push(ie),c.push({edificio:ie,x:p.posicion.x,yBase:y,z:p.posicion.z,techoY:x,encuentroX:p.puntoEncuentro.x,encuentroY:M,encuentroZ:p.puntoEncuentro.z,activo:!1,materialAnilloFalso:k});let H=`${p.id}_puerta`;if(t.tiene(H)){let e=t.pieza(H);e.boundingBox||e.computeBoundingBox();let r=e.boundingBox,i=r?r.min.x:0,a=r?(r.min.z+r.max.z)*.5:0,o=n.poner(H,b);l.push({id:p.id,loteId:o,base:b,bisagraX:i,bisagraZ:a,angulo:0,velocidad:0,enMovimiento:!1,edificio:ie})}}for(let i=0;i<e.puestas.length;i++){let a=e.puestas[i],c=e.altura(a.x,a.z)+(a.y??0),l=a.escala??1,u=a.giro??0;if(t.tiene(a.pieza)){en(a.x,c,a.z,u,l,Ht),n.poner(a.pieza,Ht);let e=t.pieza(a.pieza);e.boundingBox||e.computeBoundingBox();let i=e.boundingBox;if(i){let e=(i.max.x-i.min.x)*l,t=(i.max.y-i.min.y)*l,n=(i.max.z-i.min.z)*l;if(t>2.8&&(e>3.5||n>3.5)){let o=new v(f,d),p=(i.min.x+i.max.x)*.5*l,m=(i.min.z+i.max.z)*.5*l,h=Math.sin(u),g=Math.cos(u);o.position.set(a.x+p*g+m*h,c+(i.min.y+(i.max.y-i.min.y)*.5)*l,a.z-p*h+m*g),o.rotation.y=u,o.scale.set(e,t,n),r.add(o),s.push(o)}}}if(a.choca){let[e,t]=a.choca;o.push({minX:a.x-e,maxX:a.x+e,minZ:a.z-t,maxZ:a.z+t})}}let y=Math.max(1,c.length),b=Zt(),C=new le({vertexColors:!0,roughness:.4,metalness:.08,emissive:4862984,emissiveIntensity:.28}),w=new I(b,C,y);w.count=0,w.frustumCulled=!1,r.add(w);let T=new B(1.15,2.05,1,16,1,!0);T.translate(0,.5,0);let E=$t(),D=new I(T,E,y);D.count=0,D.frustumCulled=!1,D.renderOrder=2,r.add(D);let O=new i(1.5,28);O.rotateX(-Math.PI/2);let k=Qt(),j=new S({map:k,color:0xffffff,transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),M=new I(O,j,y);M.count=c.length,M.frustumCulled=!1,M.renderOrder=1;for(let e=0;e<c.length;e++){let t=c[e];Yt.setHex(t.edificio.edificio.colorHex),M.setColorAt(e,Yt),en(t.encuentroX,t.encuentroY+.08,t.encuentroZ,0,1,Ht),M.setMatrixAt(e,Ht)}M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),r.add(M);let N=e=>{for(let t=0;t<c.length;t++){let n=c[t].edificio.edificio.id,r=!1;for(let t=0;t<e.length;t++)if(e[t]===n){r=!0;break}c[t].activo=r,c[t].edificio.activeSignalGroup.visible=r}},P=(e,t)=>{let n=0;for(let r=0;r<c.length;r++){let i=c[r],a=i.materialAnilloFalso.opacity>.6,o=t?a?1.08:1:(a?1.08:1)+Math.sin(e*(a?3.8:2.3)+r*.7)*(a?.11:.06);if(en(i.encuentroX,i.encuentroY+.08,i.encuentroZ,0,o,Ht),M.setMatrixAt(r,Ht),!i.activo)continue;let s=t?0:Math.sin(e*2.2+r*1.1)*.24,l=t?.4:e*.75+r*.9,u=i.yBase+i.techoY+1.2+1.15+s;Gt.set(i.x,u,i.z),Jt.set(0,l,.22,`YXZ`),qt.setFromEuler(Jt),Kt.set(1,1,1),Ht.compose(Gt,qt,Kt),w.setMatrixAt(n,Ht);let d=i.techoY+4.4,f=t?1:1+Math.sin(e*1.8+r)*.06;Gt.set(i.x,i.yBase+.15,i.z),qt.identity(),Kt.set(f,d,f),Ht.compose(Gt,qt,Kt),D.setMatrixAt(n,Ht),n++}M.instanceMatrix.needsUpdate=!0,w.count=n,D.count=n,n>0&&(w.instanceMatrix.needsUpdate=!0,D.instanceMatrix.needsUpdate=!0),E.uniforms.uOpacidad.value=t?.2:.22+Math.sin(e*2.1)*.04};return P(0,!1),{grupo:r,edificios:a,obstaculos:o,oclusores:s,ponerActivos:N,moverSenales:P,moverPuertas:(e,t)=>{let r=Math.min(t,.05);for(let t=0;t<l.length;t++){let i=l[t],a=e===i.id?zt:0,o=a-i.angulo;if(!i.enMovimiento&&Math.abs(o)<.001&&Math.abs(i.velocidad)<.002)continue;i.enMovimiento=!0;let s=Bt*Bt*o-2*Vt*Bt*i.velocidad;i.velocidad+=s*r,i.angulo+=i.velocidad*r,Math.abs(a-i.angulo)<.001&&Math.abs(i.velocidad)<.002&&(i.angulo=a,i.velocidad=0,i.enMovimiento=!1),i.edificio.doorCurrentAngle=i.angulo,Ut.makeTranslation(i.bisagraX,0,i.bisagraZ),Wt.makeRotationY(i.angulo),Ut.multiply(Wt),Wt.makeTranslation(-i.bisagraX,0,-i.bisagraZ),Ut.multiply(Wt),Ht.multiplyMatrices(i.base,Ut),n.mover(i.loteId,Ht)}},actualizar:(e,t,n,r,i)=>{},ponerLiviano:e=>{},disponer:()=>{w.dispose(),D.dispose(),M.dispose(),b.dispose(),C.dispose(),T.dispose(),E.dispose(),O.dispose(),k.dispose(),j.dispose(),u.dispose(),f.dispose(),m.dispose(),d.dispose();for(let e=0;e<h.length;e++)h[e].dispose()}}}var nn=9e3,rn=2200,an=44,on=26,K=384;function sn(e){let t=new Float32Array(75),n=new Float32Array(75),r=new Float32Array(25),i=new Uint16Array(45),a=ue(4217),o=0,s=0;for(let c=0;c<5;c++){let l=o,u=c/5*Math.PI*2+(a()-.5)*.48,d=Math.cos(u),f=Math.sin(u),p=-f,m=d,h=d*(.04+a()*.08),g=f*(.04+a()*.08),_=e*(.84+a()*.34),v=.052+a()*.02,y=_*(.26+a()*.16),b=(e,i,a,s)=>{t[o*3]=h+p*e+d*a,t[o*3+1]=i,t[o*3+2]=g+m*e+f*a,n[o*3]=0,n[o*3+1]=1,n[o*3+2]=0,r[o]=s,o++};b(-v,0,0,0),b(v,0,0,0),b(-v*.56,_*.54,y*.36,.52),b(v*.56,_*.54,y*.36,.52),b(0,_,y,1),i[s++]=l,i[s++]=l+1,i[s++]=l+2,i[s++]=l+1,i[s++]=l+3,i[s++]=l+2,i[s++]=l+2,i[s++]=l+3,i[s++]=l+4}return{pos:t,norm:n,alturaT:r,idx:i}}function cn(e,t){let n=new Float32Array(K*K),i=new Float32Array(K*K),a=t*2/383;for(let o=0;o<K;o++){let s=-t+o*a,c=o*K;for(let o=0;o<K;o++){let l=-t+o*a,u=e.altura(l,s),d=e.pasto.donde(l,s);n[c+o]=Number.isFinite(u)?r.clamp(u,-500,500):0,i[c+o]=Number.isFinite(d)?r.clamp(d,0,1):0}}let o=new Uint16Array(K*K*4),c=a*2;for(let e=0;e<K;e++){let t=Math.max(0,e-1),r=Math.min(383,e+1);for(let a=0;a<K;a++){let s=Math.max(0,a-1),l=Math.min(383,a+1),u=e*K+a,d=(n[e*K+l]-n[e*K+s])/c,f=(n[r*K+a]-n[t*K+a])/c,p=1/Math.hypot(-d,1,-f);o[u*4]=T.toHalfFloat(n[u]),o[u*4+1]=T.toHalfFloat(i[u]),o[u*4+2]=T.toHalfFloat(-d*p),o[u*4+3]=T.toHalfFloat(-f*p)}}let l=new E(o,K,K,k,te);return l.minFilter=s,l.magFilter=s,l.wrapS=w,l.wrapT=w,l.generateMipmaps=!1,l.needsUpdate=!0,l}function ln(e,t,n){let i=new A,a=e.orilla+28,o=cn(e,a),s=sn(Math.max(.22,e.pasto.alto)),c=new N;c.setAttribute(`position`,new u(s.pos,3)),c.setAttribute(`normal`,new u(s.norm,3)),c.setAttribute(`aT`,new u(s.alturaT,1)),c.setIndex(new u(s.idx,1));let l=new Float32Array(nn*4),d=new Float32Array(nn*3),f=ue(3181+e.id.charCodeAt(0)*97);for(let e=0;e<nn;e++){let t=((e+.5)*.7548776662+(f()-.5)*.014+1)%1,n=((e+.5)*.569840291+(f()-.5)*.014+1)%1,r=f()>.85?.48+f()*.42:f()*.2,i=(.78+f()*.48)*(1+r*.18),a=f()*Math.PI*2;l[e*4]=t,l[e*4+1]=n,l[e*4+2]=i,l[e*4+3]=a,d[e*3]=r,d[e*3+1]=f()*Math.PI*2,d[e*3+2]=f()}c.setAttribute(`aInst`,new H(l,4)),c.setAttribute(`aTono`,new H(d,3));let p={value:new b},h={value:n.liviano?on:an},g={value:0},_={value:0},y=new C(e.pasto.raiz),x=new C(e.pasto.punta),S=x.clone().lerp(new C(`#c8a858`),.62),w={tMapaPasto:{value:o},uExtMapa:{value:a},uJugadorP:p,uLado:h,uFaseViento:g,uCalma:_,uColorRaiz:{value:y},uColorPunta:{value:x},uColorSeco:{value:S}},T=new m({color:`#ffffff`,side:2});T.customProgramCacheKey=()=>`mundo-pasto-${e.id}-v1`,T.onBeforeCompile=e=>{Object.assign(e.uniforms,w),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aT;
attribute vec4 aInst;
attribute vec3 aTono;
uniform sampler2D tMapaPasto;
uniform float uExtMapa;
uniform vec2 uJugadorP;
uniform float uLado;
uniform float uFaseViento;
varying float vT;
varying float vSeco;
varying float vBrillo;
varying vec2 vMundoXZ;`).replace(`#include <beginnormal_vertex>`,`vec2 baseP = aInst.xy * uLado;
vec2 relP = mod(baseP - uJugadorP + uLado * 0.5, uLado) - uLado * 0.5;
vec2 mundoP = uJugadorP + relP;
vec2 uvMapaP = (mundoP + uExtMapa) / (uExtMapa * 2.0);
float dentroMapaP = step(0.0, uvMapaP.x) * step(uvMapaP.x, 1.0) * step(0.0, uvMapaP.y) * step(uvMapaP.y, 1.0);
vec4 datoP = texture2D(tMapaPasto, clamp(uvMapaP, 0.0, 1.0));
float hTerreno = datoP.r;
float dondeP = datoP.g * dentroMapaP;
float nyP = sqrt(max(0.02, 1.0 - datoP.b * datoP.b - datoP.a * datoP.a));
vec3 objectNormal = normalize(vec3(datoP.b, nyP, datoP.a));`).replace(`#include <begin_vertex>`,`float naceP = smoothstep(aTono.z * 0.65, aTono.z * 0.65 + 0.25, dondeP) * step(0.015, dondeP);
float encogeDonde = mix(0.42, 1.0, dondeP) * naceP;
float fadeBorde = 1.0 - smoothstep(uLado * 0.36, uLado * 0.49, length(relP));
float escalaP = aInst.z * encogeDonde * fadeBorde;

float cg = cos(aInst.w);
float sg = sin(aInst.w);
vec3 localP = vec3(
  position.x * cg + position.z * sg,
  position.y,
  -position.x * sg + position.z * cg
) * escalaP;

// Olas de viento que cruzan el terreno y leve vibración por mata.
float olaV = sin(mundoP.x * 0.14 + mundoP.y * 0.11 - uFaseViento * 2.2) * 0.6
  + sin(mundoP.x * 0.27 - mundoP.y * 0.09 - uFaseViento * 3.1) * 0.4;
float rafaga = smoothstep(-0.2, 0.85, olaV);
float temblor = sin(uFaseViento * 4.8 + aTono.y + mundoP.x * 1.5) * 0.04;
float flex = (0.07 + rafaga * 0.28 + temblor) * aT * aT * escalaP;
localP.x += flex * 0.82;
localP.z += flex * 0.55;
localP.y -= abs(flex) * 0.16;

// Las matas se apartan suavemente a menos de 0,9 m del niño.
float distJ = length(relP);
float aparta = (1.0 - smoothstep(0.12, 0.9, distJ)) * aT * step(0.001, escalaP);
vec2 dirJ = distJ > 0.001 ? relP / distJ : vec2(1.0, 0.0);
localP.x += dirJ.x * aparta * 0.52;
localP.z += dirJ.y * aparta * 0.52;
localP.y *= 1.0 - aparta * 0.36;

vec3 transformed = vec3(mundoP.x + localP.x, hTerreno + localP.y - 0.03, mundoP.y + localP.z);
vT = aT;
vSeco = aTono.x;
vBrillo = rafaga * aT;
vMundoXZ = mundoP;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uColorRaiz;
uniform vec3 uColorPunta;
uniform vec3 uColorSeco;
uniform float uCalma;
varying float vT;
varying float vSeco;
varying float vBrillo;
varying vec2 vMundoXZ;`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <map_fragment>`,`float manchaP = sin(vMundoXZ.x * 0.072 + sin(vMundoXZ.y * 0.048) * 1.35)
  * cos(vMundoXZ.y * 0.055 - vMundoXZ.x * 0.038);
vec3 raizCol = mix(uColorRaiz * 0.8, mix(uColorRaiz, uColorPunta * 0.82, 0.28), smoothstep(-0.58, 0.62, manchaP));
vec3 puntaCol = mix(uColorPunta, uColorSeco, vSeco);
vec3 colHoja = mix(raizCol, puntaCol, smoothstep(0.06, 0.96, vT));
colHoja += puntaCol * (vBrillo * mix(0.14, 0.05, uCalma));
diffuseColor.rgb *= colHoja;`)};let E=new v(c,T);E.receiveShadow=!0,E.castShadow=!1,E.frustumCulled=!1,i.add(E);let D=r.clamp(e.pasto.densidad,0,1),O=e=>{c.instanceCount=Math.round((e?rn:nn)*D),h.value=e?on:an,E.visible=c.instanceCount>0};O(n.liviano);let k=0;return{grupo:i,actualizar:(e,t,n,r,i)=>{k+=e*(i?.5:1),g.value=k,p.value.set(n,r),_.value=+!!i},ponerLiviano:O,disponer:()=>{c.dispose(),T.dispose(),o.dispose()}}}var un={arbol_guayacan:{altura:4.2,radio:2.55,color:0xf2b705},arbol_ocobo:{altura:4.2,radio:2.55,color:0xe58fb8},arbol_roble:{altura:4.6,radio:2.7,color:5082170},arbol_sietecueros:{altura:3.15,radio:1.95,color:9064368},arbol_joven:{altura:2.45,radio:1.45,color:6202178},arbol_gigante:{altura:9.1,radio:5.4,color:4160563},sauce_rio:{altura:4.5,radio:2.85,color:6528582}};function dn(e,t){let n=un[t.pieza];if(!n)return null;let r=t.escala??1;return{x:t.x,y:e.altura(t.x,t.z)+(t.y??0)+n.altura*r,z:t.z,radio:n.radio*r,color:n.color}}var fn=new Set([...Object.keys(un),`pino_paramo`,`palma_coco`,`palma_real`,`guadual`]),pn={pueblo:1013,ribera:2029,vereda:3041,paramo:4057},mn=4*Math.PI/180;function hn(e,t){return(e+16384)*32768+(t+16384)}function gn(e){return{celda:Math.max(.4,e),xs:[],zs:[],rs:[],mapa:new Map}}function _n(e,t,n,r){let i=Math.floor(t/e.celda),a=Math.floor(n/e.celda),o=Math.ceil(r/e.celda);for(let s=-o;s<=o;s++)for(let c=-o;c<=o;c++){let o=e.mapa.get(hn(i+c,a+s));if(o)for(let i=0;i<o.length;i++){let a=o[i],s=Math.min(r,e.rs[a]),c=t-e.xs[a],l=n-e.zs[a];if(c*c+l*l<s*s)return!0}}return!1}function vn(e,t,n,r){let i=e.xs.length;e.xs.push(t),e.zs.push(n),e.rs.push(r);let a=hn(Math.floor(t/e.celda),Math.floor(n/e.celda)),o=e.mapa.get(a);o||(o=[],e.mapa.set(a,o)),o.push(i)}function yn(e){let t=.92+(e()*2-1)*.08,n=Math.max(0,Math.min(255,Math.round((t+(e()-.5)*.03)*255))),r=Math.max(0,Math.min(255,Math.round((t+(e()-.5)*.02)*255))),i=Math.max(0,Math.min(255,Math.round((t+(e()-.5)*.03)*255)));return n<<16|r<<8|i}function bn(e,t){let n=[],r=[],i=e.orilla+25,a=e.limite,o=pn[e.id],s=gn(2.6),c=new R,l=new R,u=new P(0,0,0,`YXZ`),d=new z,f=new _,p=new R;for(let m=0;m<e.siembras.length;m++){let h=e.siembras[m];if(h.piezas.length===0||h.cuantas<=0)continue;let g=ue(o+(m+1)*7919),_=h.piezas.some(e=>fn.has(e)),v=Math.max(.35,h.separacion),y=_?Math.max(1.5,v*.58):v,b=gn(y),[x,S]=h.escala,C=h.tronco??0,w=0,T=(i,a,o)=>{let m=h.donde(i,a);if(m<=0)return!1;let T=o&&_?Math.min(1,m*1.35):m;if(g()>T)return!1;let E=o&&_?y:v;if(_n(b,i,a,E)||_&&_n(s,i,a,Math.max(1.4,E*.62)))return!1;let D=h.piezas[Math.floor(g()*h.piezas.length)],O=x+g()*(S-x),k=g()*Math.PI*2,A=g()*mn,j=g()*Math.PI*2,M=e.altura(i,a);c.set(i,M-.05,a),u.set(Math.cos(j)*A,k,Math.sin(j)*A,`YXZ`),d.setFromEuler(u),l.setScalar(O),f.compose(c,d,l);let N=w%3!=0,P=yn(g);if(t.poner(D,f,{tinte:P,soloNormal:N}),vn(b,i,a,E),_&&vn(s,i,a,Math.max(1.4,E*.62)),!o&&C>0){let e=C*O;n.push({minX:i-e,maxX:i+e,minZ:a-e,maxZ:a+e})}let F=un[D];return F&&(p.set(0,F.altura,0).applyMatrix4(f),r.push({x:p.x,y:p.y,z:p.z,radio:F.radio*O,color:F.color,soloNormal:N})),w++,!0},E=Math.max(h.cuantas*14,420);for(let e=0;e<E&&w<h.cuantas;e++){let e=(g()*2-1)*i,t=(g()*2-1)*i;T(e,t,Math.abs(e)>a||Math.abs(t)>a)}if(_&&i>a+2){let e=Math.max(18,Math.round(h.cuantas*.55)),t=w+e,n=e*12;for(let e=0;e<n&&w<t;e++){let e=(g()*2-1)*i,t=(g()*2-1)*i;Math.abs(e)<=a&&Math.abs(t)<=a||T(e,t,!0)}}}return{obstaculos:n,copas:r}}var xn=[`pasto`,`empedrado`,`tierra`,`arena`,`hojarasca`,`baldosa`],q=512,Sn=xn.length,Cn=60,wn=9,Tn=1.4,En=2.5,Dn=[4,10,19,30,44,Cn],On=null;function kn(e){return new Promise((t,n)=>{let r=new Image;r.crossOrigin=`anonymous`,r.decoding=`async`,r.onload=()=>t(r),r.onerror=()=>n(Error(`No se pudo cargar la textura: ${e}`)),r.src=re(e)})}function An(e){return On?On.then(t=>(t.anisotropy=Math.max(1,e),t)):On=kn(`/texturas/mundo/suelo.webp`).then(t=>{let n=document.createElement(`canvas`);n.width=q,n.height=q;let r=n.getContext(`2d`,{willReadFrequently:!0});if(!r)throw Error(`No se pudo crear el contexto 2D para suelo.webp`);let i=q*q*4,a=new Uint8Array(i*Sn);for(let e=0;e<Sn;e++)r.drawImage(t,0,e*q,q,q,0,0,q,q),a.set(r.getImageData(0,0,q,q).data,e*i);n.width=0,n.height=0;let o=new h(a,q,q,Sn);return o.format=k,o.type=c,o.colorSpace=``,o.wrapS=j,o.wrapT=j,o.minFilter=ce,o.magFilter=s,o.generateMipmaps=!0,o.anisotropy=Math.max(1,e),o.needsUpdate=!0,o}).catch(e=>{throw On=null,e})}function jn(e,t,n=!0){let r=e.orilla,i=t?2:1,a=Math.max(2,Math.round(2*r/i)),o=Dn.length,s=a+1+o*2,c=new Float32Array(s);for(let e=0;e<o;e++)c[e]=-r-Dn[o-1-e];for(let e=0;e<=a;e++)c[o+e]=-r+2*r*e/a;for(let e=0;e<o;e++)c[o+a+1+e]=r+Dn[e];let l=s*s,d=new Float32Array(l*3);for(let t=0;t<s;t++){let i=c[t],a=i<-r?-r:i>r?r:i,o=Math.abs(i-a);for(let l=0;l<s;l++){let u=c[l],f=u<-r?-r:u>r?r:u,p=Math.abs(u-f),m=e.altura(f,a),h=n?Se(e,u,i):0;if(h>0&&(m=Math.min(m,0)-h),p>0||o>0){let e=W(0,Cn,Math.hypot(p,o)),t=Math.sin(Math.atan2(i,u)*5+.7)*.5+.5,n=Math.sin(u*.047+i*.039)*.5+.5,r=Math.cos(u*.083-i*.071+1.3)*.5+.5,a=.52+.48*(t*.45+n*.35+r*.2);m+=wn*e*a}let g=(t*s+l)*3;d[g]=u,d[g+1]=m,d[g+2]=i}}let f=(s-1)*(s-1),m=l>65535?new Uint32Array(f*6):new Uint16Array(f*6),h=0;for(let e=0;e<s-1;e++)for(let t=0;t<s-1;t++){let n=e*s+t,r=n+1,i=n+s,a=i+1;m[h++]=n,m[h++]=i,m[h++]=r,m[h++]=r,m[h++]=i,m[h++]=a}let g=new p;return g.setAttribute(`position`,new V(d,3)),g.setIndex(new u(m,1)),g.computeVertexNormals(),g.computeBoundingBox(),g.computeBoundingSphere(),g}function Mn(e,t){let n=new E(e,t,t,k,c);return n.colorSpace=``,n.wrapS=w,n.wrapT=w,n.minFilter=s,n.magFilter=s,n.generateMipmaps=!1,n.needsUpdate=!0,n}function Nn(e,t,n){let r=n?256:512,i=e.orilla,a=2*i,o=r*r,s=new Uint8Array(o*4),c=new Uint8Array(o*4),l=new Float32Array(o),u=new Float32Array(o),d=e=>Math.floor((e+i)/a*r),f=e=>e<0?0:e>=r?r-1:e,p=e=>(e+.5)/r*a-i;for(let e=0;e<t.length;e++){let n=t[e],i=f(d(n.minX-Tn)),a=f(d(n.maxX+Tn)),o=f(d(n.minZ-Tn)),s=f(d(n.maxZ+Tn));for(let e=o;e<=s;e++){let t=p(e),o=t<n.minZ?n.minZ-t:t>n.maxZ?t-n.maxZ:0,s=e*r;for(let e=i;e<=a;e++){let t=p(e),r=t<n.minX?n.minX-t:t>n.maxX?t-n.maxX:0,i=Math.hypot(r,o);if(i<Tn){let t=1-W(0,Tn,i),n=s+e;t>l[n]&&(l[n]=t)}}}}for(let t=0;t<e.aguas.length;t++){let n=e.aguas[t];if(n.tipo===`rio`){let e=n.ancho*.5,t=e+En;for(let i=0;i<r;i++){let a=p(i),o=n.centroZ(a),s=f(d(o-t)),c=f(d(o+t));for(let t=s;t<=c;t++){let n=p(t),a=Math.max(0,Math.abs(n-o)-e);if(a<En){let e=1-W(0,En,a),n=t*r+i;e>u[n]&&(u[n]=e)}}}}else if(n.tipo===`laguna`){let e=f(d(n.minX-En)),t=f(d(n.maxX+En)),i=f(d(n.minZ-En)),a=f(d(n.maxZ+En));for(let o=i;o<=a;o++){let i=p(o),a=i<n.minZ?n.minZ-i:i>n.maxZ?i-n.maxZ:0,s=o*r;for(let r=e;r<=t;r++){let e=p(r),t=e<n.minX?n.minX-e:e>n.maxX?e-n.maxX:0,i=Math.hypot(t,a);if(i<En){let e=1-W(0,En,i),t=s+r;e>u[t]&&(u[t]=e)}}}}}let m=new Float32Array(Sn);for(let t=0;t<r;t++){let n=p(t),i=t*r;for(let t=0;t<r;t++){let r=p(t);m.fill(0),e.suelo(r,n,m);let a=0;for(let e=0;e<Sn;e++){let t=m[e]>0?m[e]:0;m[e]=t,a+=t}if(a>1e-5){let e=1/a;for(let t=0;t<Sn;t++)m[t]*=e}else m[0]=1;let o=i+t,d=o*4;s[d]=Math.round(m[0]*255),s[d+1]=Math.round(m[1]*255),s[d+2]=Math.round(m[2]*255),s[d+3]=Math.round(m[3]*255),c[d]=Math.round(m[4]*255),c[d+1]=Math.round(m[5]*255),c[d+2]=Math.round(l[o]*255),c[d+3]=Math.round(u[o]*255)}}return{texA:Mn(s,r),texB:Mn(c,r)}}function Pn(e,t,n,r,i){let a=xn.map(t=>new C(e.coloresSuelo[t])),o={value:t},s={value:a},c={value:e.orilla},l=new le({roughness:.9,metalness:0});return l.defines=i?{MODO_LIVIANO:1}:{},l.customProgramCacheKey=()=>`mundo-suelo-${l.defines?.MODO_LIVIANO?`liv`:`nor`}`,l.onBeforeCompile=e=>{e.uniforms.uTexSuelo=o,e.uniforms.uPesosA=n,e.uniforms.uPesosB=r,e.uniforms.uColoresSuelo=s,e.uniforms.uOrilla=c,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSueloPos;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vSueloPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2DArray uTexSuelo;
uniform sampler2D uPesosA;
uniform sampler2D uPesosB;
uniform vec3 uColoresSuelo[6];
uniform float uOrilla;
varying vec3 vSueloPos;

float hashSuelo( vec2 p ) {
  p = fract( p * vec2( 123.34, 456.21 ) );
  p += dot( p, p + 45.32 );
  return fract( p.x * p.y );
}

float ruidoSuaveSuelo( vec2 p ) {
  vec2 i = floor( p );
  vec2 f = fract( p );
  vec2 u = f * f * ( 3.0 - 2.0 * f );
  float a = hashSuelo( i );
  float b = hashSuelo( i + vec2( 1.0, 0.0 ) );
  float c = hashSuelo( i + vec2( 0.0, 1.0 ) );
  float d = hashSuelo( i + vec2( 1.0, 1.0 ) );
  return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y );
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec2 uvMapa = clamp( ( vSueloPos.xz + uOrilla ) / ( 2.0 * uOrilla ), 0.0, 1.0 );
vec4 pA = texture2D( uPesosA, uvMapa );
vec4 pB = texture2D( uPesosB, uvMapa );

float wRaw[6];
wRaw[0] = pA.r;
wRaw[1] = pA.g;
wRaw[2] = pA.b;
wRaw[3] = pA.a;
wRaw[4] = pB.r;
wRaw[5] = pB.g;

// Metros por repetición: pasto 3.2, empedrado 2.6, tierra 3, arena 3, hojarasca 2.4, baldosa 2.2.
const float FREC_SUELO[6] = float[6](
  1.0 / 3.2, 1.0 / 2.6, 1.0 / 3.0, 1.0 / 3.0, 1.0 / 2.4, 1.0 / 2.2
);
const float ASP_SUELO[6] = float[6](
  0.92, 0.84, 0.94, 0.90, 0.92, 0.78
);
const mat2 ROT_SUELO = mat2( 0.7986355, -0.6018150, 0.6018150, 0.7986355 );

vec2 dpDx = dFdx( vSueloPos.xz );
vec2 dpDy = dFdy( vSueloPos.xz );
#ifndef MODO_LIVIANO
  vec2 pRot = ROT_SUELO * vSueloPos.xz;
  vec2 dpRotDx = ROT_SUELO * dpDx;
  vec2 dpRotDy = ROT_SUELO * dpDy;
#endif

vec3 colCapas[6];
float lumCapas[6];
float altCapas[6];
float altMax = -10.0;

for ( int k = 0; k < 6; k ++ ) {
  float wk = wRaw[ k ];
  if ( wk < 0.01 ) {
    colCapas[ k ] = vec3( 0.0 );
    lumCapas[ k ] = 0.5;
    altCapas[ k ] = -10.0;
    continue;
  }
  float f = FREC_SUELO[ k ];
  float fk = float( k );
  vec3 t1 = textureGrad( uTexSuelo, vec3( vSueloPos.xz * f, fk ), dpDx * f, dpDy * f ).rgb;
  #ifndef MODO_LIVIANO
    float f2 = f * 0.23;
    vec3 t2 = textureGrad( uTexSuelo, vec3( pRot * f2 + vec2( 0.37, 0.71 ), fk ), dpRotDx * f2, dpRotDy * f2 ).rgb;
    vec3 texK = mix( t1, t2, 0.34 );
  #else
    vec3 texK = t1;
  #endif
  colCapas[ k ] = uColoresSuelo[ k ] * texK * 2.0;
  float lumK = dot( texK, vec3( 0.299, 0.587, 0.114 ) );
  lumCapas[ k ] = lumK;
  // Mezcla por altura: luminosidad de la textura + ruido de borde de 0,5 m.
  float rBorde = ruidoSuaveSuelo( vSueloPos.xz * 2.0 + vec2( fk * 7.31, fk * 3.17 ) );
  float activo = smoothstep( 0.01, 0.14, wk );
  float hK = wk + ( ( lumK - 0.5 ) * 0.30 + ( rBorde - 0.5 ) * 0.18 ) * activo;
  altCapas[ k ] = hK;
  altMax = max( altMax, hK );
}

// Franja estrecha (~25 cm) para bordes irregulares en vez de degradados lisos.
float pisoMezcla = altMax - 0.09;
vec3 colorSuelo = vec3( 0.0 );
float lumSuelo = 0.0;
float aspSuelo = 0.0;
float sumaB = 0.0;

for ( int k = 0; k < 6; k ++ ) {
  if ( wRaw[ k ] < 0.01 ) continue;
  float bk = max( altCapas[ k ] - pisoMezcla, 0.0 );
  colorSuelo += colCapas[ k ] * bk;
  lumSuelo += lumCapas[ k ] * bk;
  aspSuelo += ASP_SUELO[ k ] * bk;
  sumaB += bk;
}

if ( sumaB > 1e-5 ) {
  float invB = 1.0 / sumaB;
  colorSuelo *= invB;
  lumSuelo *= invB;
  aspSuelo *= invB;
} else {
  colorSuelo = uColoresSuelo[ 0 ];
  lumSuelo = 0.5;
  aspSuelo = 0.92;
}

// Variación grande y suave del color (manchas de 8 a 20 m, ±9 %).
float mancha1 = ruidoSuaveSuelo( vSueloPos.xz * 0.095 );
float mancha2 = ruidoSuaveSuelo( vSueloPos.xz * 0.052 + vec2( 17.3, 9.1 ) );
colorSuelo *= 1.0 + ( ( mancha1 * 0.55 + mancha2 * 0.45 ) - 0.5 ) * 0.18;

// Sombra de contacto (hasta 45 % fría) y humedad (hasta 35 % más oscura).
float sombraC = pB.b;
float humedadS = pB.a;
colorSuelo *= mix( vec3( 1.0 ), vec3( 0.51, 0.55, 0.62 ), sombraC );
colorSuelo *= 1.0 - humedadS * 0.35;
diffuseColor.rgb = colorSuelo;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix( aspSuelo, 0.35, humedadS );`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
#ifndef MODO_LIVIANO
  float distSuelo = length( vViewPosition );
  float relSuelo = 1.0 - smoothstep( 16.0, 25.0, distSuelo );
  vec2 dLumS = vec2( dFdx( lumSuelo ), dFdy( lumSuelo ) );
  vec3 sigSX = dFdx( -vViewPosition );
  vec3 sigSY = dFdy( -vViewPosition );
  if ( relSuelo > 0.001 ) {
    float lSX = length( sigSX );
    float lSY = length( sigSY );
    if ( lSX > 1e-6 && lSY > 1e-6 ) {
      vec3 vSX = sigSX / lSX;
      vec3 vSY = sigSY / lSY;
      vec3 r1S = cross( vSY, normal );
      vec3 r2S = cross( normal, vSX );
      float fDetS = dot( vSX, r1S ) * faceDirection;
      if ( abs( fDetS ) > 1e-5 ) {
        vec2 dHS = clamp( dLumS * ( 0.35 * relSuelo ), vec2( -0.25 ), vec2( 0.25 ) );
        vec3 vGradS = sign( fDetS ) * ( dHS.x * r1S + dHS.y * r2S );
        normal = normalize( abs( fDetS ) * normal - vGradS );
      }
    }
  }
#endif`)},l}async function Fn(e,t,n){let r=await An(n.anisotropia),i=n.liviano,a=Nn(e,t,i),o={value:a.texA},s={value:a.texB},c=Pn(e,r,o,s,i),l=jn(e,i),u=new v(l,c);u.receiveShadow=!0,u.castShadow=!1;let d=new v(jn(e,!0,!1),new S({visible:!1})),f=new A;return f.add(u,d),{grupo:f,malla:d,actualizar(){},ponerLiviano(n){if(n===i)return;i=n;let r=jn(e,n);u.geometry.dispose(),u.geometry=r;let l=Nn(e,t,n);a.texA.dispose(),a.texB.dispose(),a=l,o.value=a.texA,s.value=a.texB,c.defines=n?{MODO_LIVIANO:1}:{},c.needsUpdate=!0},disponer(){f.remove(u,d),d.geometry.dispose(),d.material.dispose(),u.geometry.dispose(),c.dispose(),a.texA.dispose(),a.texB.dispose()}}}var J=new _,Y=new R,X=new R,Z=new z,Q=new P,$=new C,In=new Float32Array(3),Ln=[0xf2c5a0,0xe4ae85,0xcf9165,0xad7049,8540468],Rn=[0xc94a38,2845872,3112269,0xd89b24,9124438,1933188,6245259,3886443],zn=[0xebd6a4,0xf7eed8,0xd8573b,0xe7b642,5155017,0xf2f0ea];function Bn(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*n}function Vn(e){let t=[],n=0;for(let r=0;r<e.length;r++){let i=e[r].geo.index?e[r].geo.toNonIndexed():e[r].geo.clone();i.attributes.normal||i.computeVertexNormals(),t.push(i),n+=i.attributes.position.count}let r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*2),s=0;for(let n=0;n<t.length;n++){let c=t[n],l=c.attributes.position,u=c.attributes.normal,d=e[n];for(let e=0;e<l.count;e++){let t=(s+e)*3,n=(s+e)*2;r[t]=l.getX(e),r[t+1]=l.getY(e),r[t+2]=l.getZ(e),i[t]=u.getX(e),i[t+1]=u.getY(e),i[t+2]=u.getZ(e),a[t]=d.r,a[t+1]=d.g,a[t+2]=d.b,o[n]=d.parte,o[n+1]=d.sombra}s+=l.count,c.dispose(),e[n].geo.dispose()}let c=new p;return c.setAttribute(`position`,new u(r,3)),c.setAttribute(`normal`,new u(i,3)),c.setAttribute(`color`,new u(a,3)),c.setAttribute(`aExtra`,new u(o,2)),c.computeBoundingSphere(),c}function Hn(){let e=[],t=new U(.24,10,8);t.translate(0,1.24,0),e.push({geo:t,r:1,g:0,b:0,parte:0,sombra:1});let n=new U(.255,10,7,0,Math.PI*2,0,Math.PI*.56);n.translate(0,1.26,-.02),e.push({geo:n,r:0,g:0,b:0,parte:0,sombra:.95});for(let t of[-.085,.085]){let n=new U(.032,6,5);n.translate(t,1.25,.22),e.push({geo:n,r:0,g:0,b:0,parte:0,sombra:.7})}let r=new B(.08,.1,.12,7);r.translate(0,1,0),e.push({geo:r,r:1,g:0,b:0,parte:0,sombra:.9});let i=new B(.41,.43,.045,12);i.translate(0,1.44,0),e.push({geo:i,r:0,g:0,b:1,parte:1,sombra:1});let a=new B(.225,.23,.07,10);a.translate(0,1.49,0),e.push({geo:a,r:0,g:1,b:0,parte:1,sombra:.85});let o=new B(.17,.22,.16,10);o.translate(0,1.58,0),e.push({geo:o,r:0,g:0,b:1,parte:1,sombra:.96});let s=new f(.38,.64,10);s.translate(0,.74,0),e.push({geo:s,r:0,g:1,b:0,parte:2,sombra:1});let c=new B(.27,.35,.11,10);c.translate(0,.54,0),e.push({geo:c,r:0,g:0,b:1,parte:2,sombra:.95});let l=new B(.19,.21,.34,9);l.translate(0,.84,0),e.push({geo:l,r:0,g:1,b:0,parte:3,sombra:1});let u=new f(.35,.44,10);u.translate(0,.52,0),e.push({geo:u,r:0,g:1,b:0,parte:3,sombra:.88});let d=new x(.32,.36,.12);d.translate(0,.58,.21),e.push({geo:d,r:0,g:0,b:1,parte:3,sombra:1});let p=new U(.11,7,6);p.translate(0,1.38,-.2),e.push({geo:p,r:0,g:0,b:0,parte:3,sombra:.9});let m=new B(.18,.2,.48,9);m.translate(0,.74,0),e.push({geo:m,r:0,g:0,b:1,parte:4,sombra:1});let h=new B(.205,.215,.34,9);h.translate(0,.68,0),e.push({geo:h,r:0,g:1,b:0,parte:4,sombra:.95});let g=new x(.28,.34,.16);return g.translate(0,.74,-.23),e.push({geo:g,r:0,g:0,b:1,parte:4,sombra:.86}),Vn(e)}function Un(){let e=new B(.068,.06,.34,7);e.translate(0,-.17,0);let t=new U(.072,7,6);return t.scale(1,.65,1.35),t.translate(0,-.36,.03),Vn([{geo:e,r:0,g:.42,b:0,parte:0,sombra:.92},{geo:t,r:0,g:0,b:0,parte:0,sombra:.85}])}function Wn(){let e=new B(.056,.052,.28,7);e.translate(0,-.14,0);let t=new U(.064,7,6);return t.translate(0,-.31,0),Vn([{geo:e,r:0,g:1,b:0,parte:0,sombra:.96},{geo:t,r:1,g:0,b:0,parte:0,sombra:1}])}function Gn(e){let t=new le({vertexColors:!0,roughness:.76,metalness:.02}),n=e?`vida-peaton-cuerpo-v1`:`vida-peaton-miembro-v1`;return t.customProgramCacheKey=()=>n,t.onBeforeCompile=t=>{let n=e?`attribute vec2 aEstilo;
`:``;t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec2 aExtra;
        attribute vec3 aPiel;
        attribute vec3 aRopa;
        attribute vec3 aAcento;
        ${n}`).replace(`#include <color_vertex>`,`#include <color_vertex>
        {
          float wOsc = max(0.0, 1.0 - color.r - color.g - color.b);
          vec3 tintado = aPiel * color.r + aRopa * color.g + aAcento * color.b + vec3(0.09, 0.07, 0.06) * wOsc;
          vColor.rgb = tintado * aExtra.y;
        }`),e&&(t.vertexShader=t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          float p = aExtra.x;
          float vis = 1.0;
          if (p > 0.5 && p < 1.5) vis = step(0.5, aEstilo.x);
          else if (p > 1.5 && p < 2.5) vis = step(aEstilo.y, 0.5);
          else if (p > 2.5 && p < 3.5) vis = step(0.5, aEstilo.y) * step(aEstilo.y, 1.5);
          else if (p > 3.5) vis = step(1.5, aEstilo.y);
          transformed *= vis;
        }`))},t}function Kn(){let e=[],t=new U(.24,9,7);t.scale(.82,.65,2.25),e.push({geo:t,color:1974308});let n=new x(.56,.05,.48);n.translate(0,.02,-.66),e.push({geo:n,color:2237738});let r=new oe(.16,.075,6,10);r.translate(0,.02,.44),e.push({geo:r,color:0xf4f1ea});let i=new U(.13,8,6);i.scale(.85,.85,1.2),i.translate(0,.04,.64),e.push({geo:i,color:0xeee8dc});let a=new f(.055,.18,6);a.rotateX(Math.PI*.58),a.translate(0,.01,.82),e.push({geo:a,color:3879467});for(let t of[-1,1]){let n=new x(1.18,.055,.44);n.rotateZ(t*.05),n.translate(t*.64,.06,.04),e.push({geo:n,color:1776930});let r=new x(.86,.025,.16);r.rotateZ(t*.05),r.translate(t*.62,.095,-.02),e.push({geo:r,color:0xdedede});for(let n=0;n<5;n++){let r=-.34+n*.18,i=.42-Math.abs(n-2)*.04,a=new x(i,.032,.062);a.rotateY(-t*r),a.rotateZ(t*(.14+n*.02)),a.translate(t*(1.28+Math.cos(r)*.14),.12,.14-n*.085),e.push({geo:a,color:1711136})}}let o=[],s=0;for(let t=0;t<e.length;t++){let n=e[t].geo.index?e[t].geo.toNonIndexed():e[t].geo.clone();n.attributes.normal||n.computeVertexNormals(),o.push(n),s+=n.attributes.position.count}let c=new Float32Array(s*3),l=new Float32Array(s*3),d=new Float32Array(s*3),m=0;for(let t=0;t<o.length;t++){let n=o[t],r=n.attributes.position,i=n.attributes.normal;$.setHex(e[t].color);for(let e=0;e<r.count;e++){let t=(m+e)*3;c[t]=r.getX(e),c[t+1]=r.getY(e),c[t+2]=r.getZ(e),l[t]=i.getX(e),l[t+1]=i.getY(e),l[t+2]=i.getZ(e),d[t]=$.r,d[t+1]=$.g,d[t+2]=$.b}m+=r.count,n.dispose(),e[t].geo.dispose()}let h=new p;return h.setAttribute(`position`,new u(c,3)),h.setAttribute(`normal`,new u(l,3)),h.setAttribute(`color`,new u(d,3)),h.computeBoundingSphere(),h}function qn(){let e=new D(.42,.28,2,1);e.rotateX(-Math.PI/2);let t=e.attributes.position.count,n=new Float32Array(t*3);$.setHex(0xf7c948);for(let e=0;e<t;e++)n[e*3]=$.r,n[e*3+1]=$.g,n[e*3+2]=$.b;return e.setAttribute(`color`,new u(n,3)),e}function Jn(e,t){let n=new le({vertexColors:!0,roughness:.52,metalness:.04,side:2});return n.customProgramCacheKey=()=>`vida-mariposa-aleteo-v1`,n.onBeforeCompile=n=>{n.uniforms.uTiempo=e,n.uniforms.uCalma=t,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aFase;
        uniform float uTiempo;
        uniform float uCalma;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          float ala = abs(position.x);
          float vel = mix(12.5, 6.2, uCalma);
          float amp = mix(0.86, 0.44, uCalma);
          float ang = sin(uTiempo * vel + aFase) * amp;
          float sx = position.x < 0.0 ? -1.0 : 1.0;
          transformed.x = sx * ala * cos(ang);
          transformed.y += ala * sin(ang);
        }`)},n}function Yn(){let e=new le({color:0xf4efe6,roughness:.96,metalness:0,transparent:!0,opacity:1,depthWrite:!1});return e.customProgramCacheKey=()=>`vida-humo-v1`,e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aAlfa;
        varying float vAlfa;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vAlfa = aAlfa;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying float vAlfa;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        diffuseColor.a *= vAlfa;`)},e}function Xn(e,t,n){for(let r=0;r<e.length;r++){let i=e[r];if(i.tipo===`rio`){if(Math.abs(n-i.centroZ(t))<=i.ancho*.55)return i.nivel}else if(i.tipo===`laguna`&&t>=i.minX&&t<=i.maxX&&n>=i.minZ&&n<=i.maxZ)return i.nivel}return null}function Zn(e,t,n,r){for(let i=0;i<e.length;i++){let a=e[i];if(a.tipo===`rio`){let e=(t()*2-1)*Math.min(44,n*.72),i=t()<.5?-1:1;r[0]=e,r[1]=a.nivel,r[2]=a.centroZ(e)+i*(a.ancho*.36);return}if(a.tipo===`laguna`){r[0]=a.minX+1.5+t()*Math.max(1,a.maxX-a.minX-3),r[1]=a.nivel,r[2]=a.minZ+1.5+t()*Math.max(1,a.maxZ-a.minZ-3);return}}r[0]=(t()*2-1)*20,r[1]=0,r[2]=(t()*2-1)*20}function Qn(e){return e===`pueblo`?1701:e===`ribera`?1702:e===`vereda`?1703:1704}function $n(e,n,r){let i=new A,a=ue(Qn(e.id)),o=[],s=[],c=[],l=r.liviano,d={value:0},f={value:0},m=e.vida.paseos.length>0?Math.max(0,e.vida.peatones):0,h=l&&m>0?Math.max(1,Math.round(m/3)):m,g=[],_=null,v=null,y=null;if(m>0){let t=Hn(),n=Un(),r=Wn();o.push(t,n,r);let l=new Float32Array(m*3),u=new Float32Array(m*3),d=new Float32Array(m*3),f=new Float32Array(m*2),p=new Float32Array(m*2*3),h=new Float32Array(m*2*3),b=new Float32Array(m*2*3);for(let t=0;t<m;t++){let n=t%e.vida.paseos.length,r=e.vida.paseos[n],i=Math.floor(a()*r.length),o=a(),s=r[i],c=r[(i+1)%r.length],m=s[0]+(c[0]-s[0])*o,_=s[1]+(c[1]-s[1])*o,v=t%3,y=v===2?0:+(a()<.62),x=v===2;$.setHex(Ln[Math.floor(a()*Ln.length)]),l[t*3]=$.r,l[t*3+1]=$.g,l[t*3+2]=$.b;let S=x?a()<.5?2508920:2778694:Rn[Math.floor(a()*Rn.length)];$.setHex(S),u[t*3]=$.r,u[t*3+1]=$.g,u[t*3+2]=$.b;let C=x?0xf4f2eb:zn[Math.floor(a()*zn.length)];$.setHex(C),d[t*3]=$.r,d[t*3+1]=$.g,d[t*3+2]=$.b,f[t*2]=y,f[t*2+1]=v;for(let e=0;e<2;e++){let n=(t*2+e)*3;p[n]=l[t*3],p[n+1]=l[t*3+1],p[n+2]=l[t*3+2],h[n]=u[t*3],h[n+1]=u[t*3+1],h[n+2]=u[t*3+2],b[n]=d[t*3],b[n+1]=d[t*3+1],b[n+2]=d[t*3+2]}g.push({paseoIdx:n,segIdx:i,progreso:o,velocidad:1.35+a()*.55,fase:a()*Math.PI*2,x:m,z:_,yaw:Math.atan2(c[0]-s[0],c[1]-s[1]),desvioX:0,desvioZ:0,pausaRestante:0,proxPausa:5+a()*11,giroMirada:0,escala:x?.86+a()*.08:.94+a()*.14})}t.setAttribute(`aPiel`,new H(l,3)),t.setAttribute(`aRopa`,new H(u,3)),t.setAttribute(`aAcento`,new H(d,3)),t.setAttribute(`aEstilo`,new H(f,2)),n.setAttribute(`aPiel`,new H(p,3)),n.setAttribute(`aRopa`,new H(h,3)),n.setAttribute(`aAcento`,new H(b,3)),r.setAttribute(`aPiel`,new H(p.slice(),3)),r.setAttribute(`aRopa`,new H(h.slice(),3)),r.setAttribute(`aAcento`,new H(b.slice(),3));let x=Gn(!0),S=Gn(!1);s.push(x,S),_=new I(t,x,m),v=new I(n,S,m*2),y=new I(r,S,m*2),_.frustumCulled=!1,v.frustumCulled=!1,y.frustumCulled=!1,c.push(_,v,y),i.add(_,v,y)}let b=new Map;for(let t=0;t<e.vida.animales.length;t++){let r=e.vida.animales[t].pieza;n.tiene(r)&&b.set(r,(b.get(r)??0)+1)}let x=Array.from(b.entries()).sort((e,t)=>t[1]-e[1]),S=[],w=new Map,T=n.material(0);for(let e=0;e<x.length&&S.length<5;e++){let[t,r]=x[e],a=new I(n.pieza(t),T,r);a.frustumCulled=!1,a.castShadow=!l,w.set(t,S.length),S.push({pieza:t,malla:a,total:r}),c.push(a),i.add(a)}let E=[],D=Array(S.length).fill(0);for(let t=0;t<e.vida.animales.length;t++){let n=e.vida.animales[t],r=w.get(n.pieza);if(r===void 0)continue;let i=D[r]++,o=a()*Math.PI*2,s=a()*n.radio*.5,c=n.x+Math.cos(o)*s,l=n.z+Math.sin(o)*s;E.push({pieza:n.pieza,grupoIdx:r,instIdx:i,origenX:n.x,origenZ:n.z,radio:Math.max(.5,n.radio),x:c,z:l,yaw:a()*Math.PI*2,metaX:c,metaZ:l,espera:.5+a()*2.5,fase:a()*Math.PI*2,huyendo:0,madreIdx:-1,nivelAgua:n.pieza===`pato`?Xn(e.aguas,n.x,n.z):null})}for(let e=0;e<E.length;e++){if(E[e].pieza!==`pollito`)continue;let t=-1,n=1/0;for(let r=0;r<E.length;r++){if(E[r].pieza!==`gallina`)continue;let i=Math.hypot(E[e].origenX-E[r].origenX,E[e].origenZ-E[r].origenZ);i<n&&(n=i,t=r)}E[e].madreIdx=t}let O=e.vida.aves,k=[],j=null;if(O===`palomas`&&n.tiene(`paloma`)){let t=[[e.cartel.x+2.5,e.cartel.z+2.2],e.vida.paseos.length>0?e.vida.paseos[0][0]:[-8,8]];for(let n=0;n<10;n++){let r=n<5?0:1,[i,o]=t[r],s=n%5*1.25+a()*.4,c=i+Math.cos(s)*(.9+a()*1.1),l=o+Math.sin(s)*(.9+a()*1.1);k.push({origenX:c,origenZ:l,x:c,y:e.altura(c,l),z:l,yaw:a()*Math.PI*2,metaX:c,metaY:0,metaZ:l,fase:a()*Math.PI*2,vuelo:0,duracionVuelo:4.2+a()*1.2,espera:0,grupo:r,radio:6.5+a()*3.5,altura:5+a()*2.4,velocidad:1})}j=new I(n.pieza(`paloma`),T,k.length)}else if(O===`garzas`&&n.tiene(`garza`)){for(let t=0;t<5;t++){Zn(e.aguas,a,e.limite,In);let n=In[0],r=In[1],i=In[2],o=Math.max(r-.05,e.altura(n,i));k.push({origenX:n,origenZ:i,x:n,y:o,z:i,yaw:a()*Math.PI*2,metaX:n,metaY:o,metaZ:i,fase:a()*Math.PI*2,vuelo:0,duracionVuelo:5.4,espera:7+a()*14,grupo:t,radio:10,altura:4.5+a()*2,velocidad:.5})}j=new I(n.pieza(`garza`),T,k.length)}else if(O===`colibries`&&n.tiene(`colibri`)){for(let t=0;t<7;t++){let n=t/7*Math.PI*2+a()*.5,r=7+a()*Math.min(28,e.limite*.55),i=Math.cos(n)*r,o=Math.sin(n)*r,s=e.altura(i,o)+1.5+a()*1.1;k.push({origenX:i,origenZ:o,x:i,y:s,z:o,yaw:a()*Math.PI*2,metaX:i,metaY:s,metaZ:o,fase:a()*Math.PI*2,vuelo:0,duracionVuelo:1.4,espera:1.8+a()*2.2,grupo:t,radio:6+a()*5,altura:1.5+a()*1.1,velocidad:5.5})}j=new I(n.pieza(`colibri`),T,k.length)}else if(O===`condor`){let e=Kn(),t=new le({vertexColors:!0,roughness:.72,metalness:.04});o.push(e),s.push(t);for(let e=0;e<2;e++)k.push({origenX:e===0?-4:6,origenZ:e===0?-6:8,x:0,y:22+e*3.5,z:0,yaw:0,metaX:0,metaY:0,metaZ:0,fase:e*Math.PI+a(),vuelo:1,duracionVuelo:1,espera:0,grupo:e,radio:26+e*7,altura:21+e*4,velocidad:.16+e*.03});j=new I(e,t,k.length)}j&&(j.frustumCulled=!1,c.push(j),i.add(j));let N=[],P=[],L=Math.max(0,e.vida.mariposas);if(L>0){let e=Jn(d,f);s.push(e);let t=[];n.tiene(`mariposa_a`)&&t.push(`mariposa_a`),n.tiene(`mariposa_b`)&&t.push(`mariposa_b`);let r=Math.max(1,t.length),l=Array(r).fill(0);for(let e=0;e<L;e++)l[e%r]++;for(let s=0;s<r;s++){let r=l[s];if(r===0)continue;let u=t[s]?n.pieza(t[s]).clone():qn();o.push(u);let d=new Float32Array(r);for(let e=0;e<r;e++)d[e]=a()*Math.PI*2,P.push({mallaIdx:N.length,instIdx:e,anclaX:(a()*2-1)*7,anclaZ:(a()*2-1)*7,radio:1.6+a()*2.6,altura:1+a()*1.4,fase:d[e],vel:.75+a()*.55});u.setAttribute(`aFase`,new H(d,1));let f=new I(u,e,r);f.frustumCulled=!1,N.push(f),c.push(f),i.add(f)}}let ee=[],R=null,z=null;if(e.vida.humo.length>0){let t=e.vida.humo.length*7,n=new M(.26,1),r=Yn();o.push(n),s.push(r);let l=new Float32Array(t);z=new H(l,1),n.setAttribute(`aAlfa`,z);for(let t=0;t<e.vida.humo.length;t++){let[n,r,i]=e.vida.humo[t];for(let e=0;e<7;e++)ee.push({x:n,y:r,z:i,edad:e/7,vel:.2+a()*.06,fase:a()*Math.PI*2})}R=new I(n,r,t),R.frustumCulled=!1,R.renderOrder=2,c.push(R),i.add(R)}let te=[],B=null,V=null,ne=null;if(e.vida.chispas.cuantas>0){let n=e.vida.chispas.cuantas,r=new Float32Array(n*3),c=new Float32Array(n);for(let t=0;t<n;t++){let n=(a()*2-1)*16,i=(a()*2-1)*16,o=.7+a()*2.6;te.push({x:n,yRel:o,z:i,fase:a()*Math.PI*2,velX:(a()-.5)*.45,velZ:(a()-.5)*.45}),r[t*3]=n,r[t*3+1]=e.altura(n,i)+o,r[t*3+2]=i,c[t]=te[t].fase}let l=new p;V=new u(r,3),l.setAttribute(`position`,V),l.setAttribute(`aFase`,new u(c,1)),o.push(l),ne=new F({transparent:!0,depthWrite:!1,blending:2,uniforms:{uColor:{value:new C(e.vida.chispas.color)},uTiempo:d,uCalma:f},vertexShader:`
        attribute float aFase;
        uniform float uTiempo;
        uniform float uCalma;
        varying float vBrillo;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float dist = max(1.0, -mv.z);
          gl_PointSize = clamp(88.0 / dist, 3.0, 14.0);
          float pulso = 0.65 + 0.35 * sin(uTiempo * 2.2 + aFase);
          vBrillo = mix(pulso, 0.72, uCalma);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        varying float vBrillo;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float halo = smoothstep(0.5, 0.08, d);
          if (halo < 0.01) discard;
          gl_FragColor = vec4(uColor, halo * vBrillo * 0.85);
        }
      `}),s.push(ne),B=new t(l,ne),B.frustumCulled=!1,B.renderOrder=3,i.add(B)}let re=e=>{l=e,h=e&&m>0?Math.max(1,Math.round(m/3)):m,_&&v&&y&&(_.count=h,v.count=h*2,y.count=h*2),j&&(j.visible=!e);for(let t=0;t<N.length;t++)N[t].visible=!e;B&&(B.visible=!e),R&&(R.visible=!0);let t=Math.max(0,5-((m>0?3:0)+ +!!R));for(let n=0;n<S.length;n++)S[n].malla.visible=!e||n<t,S[n].malla.castShadow=!e};re(l);let ie=(t,n,r,i,o)=>{let s=Math.min(t,.08),c=o?.5:1,l=s*c;if(d.value=n,f.value=+!!o,_&&v&&y&&h>0){for(let t=0;t<h;t++){let a=g[t],u=e.vida.paseos[a.paseoIdx];if(u.length<2)continue;let d=u[a.segIdx],f=u[(a.segIdx+1)%u.length],p=f[0]-d[0],m=f[1]-d[1],h=Math.max(.1,Math.hypot(p,m)),b=Math.hypot(a.x-r,a.z-i)<4,x=!0;if(a.pausaRestante>0?(a.pausaRestante-=s,x=!1):(a.proxPausa-=s,a.proxPausa<=0&&!b&&(a.pausaRestante=1.8+t*37%19*.11,a.proxPausa=9+t*53%17*.45,a.giroMirada=(t%2==0?1:-1)*.7,x=!1)),x){let e=b?a.velocidad*.35:a.velocidad;a.progreso+=e*l/h,a.progreso>=1&&(--a.progreso,a.segIdx=(a.segIdx+1)%u.length)}let S=u[a.segIdx],C=u[(a.segIdx+1)%u.length],w=S[0]+(C[0]-S[0])*a.progreso,T=S[1]+(C[1]-S[1])*a.progreso,E=0,D=0,O=w+a.desvioX-r,k=T+a.desvioZ-i,A=Math.hypot(O,k);if(A<2.2){let e=2.2-A;A>.05?(E=O/A*e,D=k/A*e):E=1.8}let j=1-Math.exp(-6.5*s);a.desvioX+=(E-a.desvioX)*j,a.desvioZ+=(D-a.desvioZ)*j,a.x=w+a.desvioX,a.z=T+a.desvioZ;let M=e.altura(a.x,a.z),N=Math.atan2(C[0]-S[0],C[1]-S[1]);b?N=Math.atan2(r-a.x,i-a.z):x||(N+=Math.sin(n*1.1+a.fase)*a.giroMirada),a.yaw=Bn(a.yaw,N,1-Math.exp(-7*s));let P=a.escala,F=n*(o?3.2:6.4)+a.fase,I=x?(b?.2:.48)*c:0,L=Math.sin(F)*I,ee=x?Math.abs(Math.sin(F))*.045*P*c:Math.sin(n*2+a.fase)*.015*c;Y.set(a.x,M+ee,a.z),Q.set(0,a.yaw,0),Z.setFromEuler(Q),X.set(P,P,P),J.compose(Y,Z,X),_.setMatrixAt(t,J);let R=Math.cos(a.yaw),z=Math.sin(a.yaw);for(let e=0;e<2;e++){let n=e===0?-1:1,r=n*.11*P;Y.set(a.x+r*R,M+.42*P+ee,a.z-r*z),Q.set(n*L,a.yaw,0,`YXZ`),Z.setFromEuler(Q),X.set(P,P,P),J.compose(Y,Z,X),v.setMatrixAt(t*2+e,J)}for(let e=0;e<2;e++){let r=e===0?-1:1,i=r*.26*P;if(Y.set(a.x+i*R,M+.94*P+ee,a.z-i*z),e===1&&b){let e=Math.sin(n*(o?4.5:9)+a.fase)*(o?.25:.48);Q.set(.25,a.yaw,2.35+e,`YXZ`)}else Q.set(-r*L*.85,a.yaw,r*.14,`YXZ`);Z.setFromEuler(Q),X.set(P,P,P),J.compose(Y,Z,X),y.setMatrixAt(t*2+e,J)}}_.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0}for(let t=0;t<E.length;t++){let a=E[t],l=S[a.grupoIdx];if(!l.malla.visible)continue;let u=Math.hypot(a.x-r,a.z-i),d=0,f=0,p=0,m=e.altura(a.x,a.z);if(a.pieza===`gato_sentado`){if(u<10.5){let e=Math.atan2(r-a.x,i-a.z);a.yaw=Bn(a.yaw,e,1-Math.exp(-5.5*s))}p=Math.sin(n*2+a.fase)*.01*c}else if(a.pieza===`pato`){let t=n*.35*c+a.fase;a.x=a.origenX+Math.cos(t)*a.radio*.72,a.z=a.origenZ+Math.sin(t)*a.radio*.72,a.yaw=Bn(a.yaw,Math.atan2(-Math.sin(t),Math.cos(t)),1-Math.exp(-4*s)),m=a.nivelAgua===null?e.altura(a.x,a.z):a.nivelAgua-.02,p=Math.sin(n*2.6*c+a.fase)*.045,f=Math.sin(n*2.1*c+a.fase)*.08}else{if((a.pieza===`gallina`||a.pieza===`gallo`||a.pieza===`pollito`||a.pieza===`rana`||a.pieza===`conejo_paramo`)&&u<3.2){a.huyendo=1.4;let e=a.x-r,t=a.z-i,n=Math.max(.05,Math.hypot(e,t)),o=a.radio+1.4,s=a.x+e/n*2.4,c=a.z+t/n*2.4,l=Math.hypot(s-a.origenX,c-a.origenZ);l>o&&(s=a.origenX+(s-a.origenX)/l*o,c=a.origenZ+(c-a.origenZ)/l*o),a.metaX=s,a.metaZ=c,a.espera=0}else if(a.huyendo>0)a.huyendo=Math.max(0,a.huyendo-s),a.huyendo<=0&&(a.metaX=a.origenX,a.metaZ=a.origenZ);else if(a.pieza===`pollito`&&a.madreIdx>=0){let e=E[a.madreIdx],t=a.fase;a.metaX=e.x-Math.sin(e.yaw)*.55+Math.cos(t)*.38,a.metaZ=e.z-Math.cos(e.yaw)*.55+Math.sin(t)*.38}let t=a.metaX-a.x,l=a.metaZ-a.z,f=Math.hypot(t,l);if(f>.18){let e=(a.huyendo>0?3.2:a.pieza===`oso_anteojos`?.85:1.35)*c,r=Math.min(f,e*s);a.x+=t/f*r,a.z+=l/f*r,a.yaw=Bn(a.yaw,Math.atan2(t,l),1-Math.exp(-8*s));let i=a.pieza===`rana`||a.pieza===`conejo_paramo`?8.5:11,o=a.pieza===`rana`||a.pieza===`conejo_paramo`?.24:.05;p=Math.abs(Math.sin(n*i*c+a.fase))*o}else{if(a.espera-=s,(a.pieza===`gallina`||a.pieza===`gallo`)&&!o){let e=(n*2.4+a.fase)%3.2;e<.75&&(d=Math.max(0,Math.sin(e*12.5))*.48)}if(a.espera<=0&&a.pieza!==`pollito`){let e=Math.sin(n*1.7+a.fase*3.1)*Math.PI*2,t=(.3+.65*Math.abs(Math.cos(n+a.fase)))*a.radio;a.metaX=a.origenX+Math.cos(e)*t,a.metaZ=a.origenZ+Math.sin(e)*t,a.espera=1.6+Math.abs(Math.sin(a.fase+n))*2.8}}m=e.altura(a.x,a.z)}Y.set(a.x,m+p,a.z),Q.set(d,a.yaw,f,`YXZ`),Z.setFromEuler(Q),X.set(1,1,1),J.compose(Y,Z,X),l.malla.setMatrixAt(a.instIdx,J)}for(let e=0;e<S.length;e++)S[e].malla.visible&&(S[e].malla.instanceMatrix.needsUpdate=!0);if(j&&j.visible){if(O===`palomas`){for(let e=0;e<2;e++){let t=!1;for(let n=0;n<k.length;n++){let a=k[n];if(!(a.grupo!==e||a.vuelo>0)&&Math.hypot(a.x-r,a.z-i)<4.4){t=!0;break}}if(t)for(let t=0;t<k.length;t++)k[t].grupo===e&&k[t].vuelo<=0&&(k[t].vuelo=.001)}for(let t=0;t<k.length;t++){let r=k[t],i=0,a=0;if(r.vuelo>0){if(r.vuelo+=l/r.duracionVuelo,r.vuelo>=1)r.vuelo=0,r.x=r.origenX,r.z=r.origenZ,r.y=e.altura(r.x,r.z);else{let t=r.vuelo*Math.PI*2+r.fase,o=Math.sin(r.vuelo*Math.PI),s=r.origenX+(Math.cos(t)-Math.cos(r.fase))*r.radio,l=r.origenZ+(Math.sin(t)-Math.sin(r.fase))*r.radio;r.yaw=Math.atan2(s-r.x,l-r.z),r.x=s,r.z=l,r.y=e.altura(s,l)+o*r.altura+Math.sin(n*14+r.fase)*.08*c,a=.32*o,i=-Math.cos(r.vuelo*Math.PI)*.25}}else{r.y=e.altura(r.x,r.z);let t=(n*2.8+r.fase)%2.6;t<.65&&!o&&(i=Math.max(0,Math.sin(t*14))*.42)}Y.set(r.x,r.y,r.z),Q.set(i,r.yaw,a,`YXZ`),Z.setFromEuler(Q),X.set(1,1,1),J.compose(Y,Z,X),j.setMatrixAt(t,J)}}else if(O===`garzas`)for(let t=0;t<k.length;t++){let o=k[t],s=0;if(o.vuelo>0){if(o.vuelo+=l/o.duracionVuelo,o.vuelo>=1)o.vuelo=0,o.origenX=o.metaX,o.origenZ=o.metaZ,o.x=o.metaX,o.z=o.metaZ,o.y=o.metaY,o.espera=11+Math.abs(Math.sin(n+o.fase))*12;else{let e=o.vuelo*o.vuelo*(3-2*o.vuelo);o.x=o.origenX+(o.metaX-o.origenX)*e,o.z=o.origenZ+(o.metaZ-o.origenZ)*e;let t=Math.sin(o.vuelo*Math.PI);o.y=o.metaY+t*o.altura+Math.sin(n*4.5+o.fase)*.12*c,o.yaw=Math.atan2(o.metaX-o.origenX,o.metaZ-o.origenZ),s=Math.sin(n*4.5+o.fase)*.14}}else if(o.espera-=l,o.espera<=0||Math.hypot(o.x-r,o.z-i)<4.8){Zn(e.aguas,a,e.limite,In);let t=In[0],n=In[1],r=In[2];o.metaX=t,o.metaY=Math.max(n-.05,e.altura(t,r)),o.metaZ=r,o.vuelo=.001}Y.set(o.x,o.y,o.z),Q.set(0,o.yaw,s,`YXZ`),Z.setFromEuler(Q),X.set(1,1,1),J.compose(Y,Z,X),j.setMatrixAt(t,J)}else if(O===`colibries`)for(let t=0;t<k.length;t++){let r=k[t],i=r.metaX-r.x,a=r.metaY-r.y,o=r.metaZ-r.z,u=Math.hypot(i,a,o);if(u>.15){let e=Math.min(u,r.velocidad*l);r.x+=i/u*e,r.y+=a/u*e,r.z+=o/u*e,r.yaw=Bn(r.yaw,Math.atan2(i,o),1-Math.exp(-10*s))}else if(r.espera-=s,r.espera<=0){let t=n*1.3+r.fase*5;r.metaX=r.origenX+Math.cos(t)*r.radio,r.metaZ=r.origenZ+Math.sin(t*.8)*r.radio,r.metaY=e.altura(r.metaX,r.metaZ)+1.3+Math.abs(Math.sin(t))*1.4,r.espera=1.8+Math.abs(Math.cos(t))*2.2}let d=Math.sin(n*22*c+r.fase)*.045;Y.set(r.x,r.y+d,r.z),Q.set(.15,r.yaw,0,`YXZ`),Z.setFromEuler(Q),X.set(1,1,1),J.compose(Y,Z,X),j.setMatrixAt(t,J)}else if(O===`condor`)for(let e=0;e<k.length;e++){let t=k[e],r=n*t.velocidad*c+t.fase,i=t.origenX+Math.cos(r)*t.radio,a=t.origenZ+Math.sin(r)*t.radio,o=t.altura+Math.sin(n*.35*c+t.fase)*1.8,s=-Math.sin(r),l=Math.cos(r);t.x=i,t.y=o,t.z=a,t.yaw=Math.atan2(s,l),Y.set(i,o,a),Q.set(0,t.yaw,.24,`YXZ`),Z.setFromEuler(Q),X.set(1.25,1.25,1.25),J.compose(Y,Z,X),j.setMatrixAt(e,J)}j.instanceMatrix.needsUpdate=!0}if(N.length>0&&N[0].visible){for(let t=0;t<P.length;t++){let a=P[t];if(Math.hypot(a.anclaX-r,a.anclaZ-i)>11.5)a.anclaX=r+Math.cos(a.fase)*5.2,a.anclaZ=i+Math.sin(a.fase)*5.2;else{let e=1-Math.exp(-.45*s);a.anclaX+=(r+Math.cos(a.fase)*4.2-a.anclaX)*e,a.anclaZ+=(i+Math.sin(a.fase)*4.2-a.anclaZ)*e}let o=n*a.vel*c+a.fase,l=a.anclaX+Math.cos(o)*a.radio,u=a.anclaZ+Math.sin(o*1.5)*a.radio*.78,d=-Math.sin(o)*a.radio,f=Math.cos(o*1.5)*1.5*a.radio*.78,p=e.altura(l,u)+a.altura+Math.sin(o*2.4)*.34;Y.set(l,p,u),Q.set(.12,Math.atan2(d,f),0,`YXZ`),Z.setFromEuler(Q),X.set(1,1,1),J.compose(Y,Z,X),N[a.mallaIdx].setMatrixAt(a.instIdx,J)}for(let e=0;e<N.length;e++)N[e].instanceMatrix.needsUpdate=!0}if(R&&z){for(let e=0;e<ee.length;e++){let t=ee[e];t.edad+=t.vel*l,t.edad>=1&&--t.edad;let n=t.edad,r=t.x+n*.85+Math.sin(n*5+t.fase)*.16,i=t.y+n*3.8,a=t.z+Math.cos(n*4.2+t.fase)*.14,o=.45+n*1.85,s=n<.16?n/.16:1,c=n>.45?Math.max(0,1-(n-.45)/.55):1;z.setX(e,s*c*.42),Y.set(r,i,a),Q.set(n*1.2,t.fase+n*1.6,0),Z.setFromEuler(Q),X.set(o,o*.82,o),J.compose(Y,Z,X),R.setMatrixAt(e,J)}R.instanceMatrix.needsUpdate=!0,z.needsUpdate=!0}if(B&&B.visible&&V){for(let t=0;t<te.length;t++){let a=te[t];a.x+=a.velX*l,a.z+=a.velZ*l,a.x-r>17?a.x-=34:a.x-r<-17&&(a.x+=34),a.z-i>17?a.z-=34:a.z-i<-17&&(a.z+=34);let o=e.altura(a.x,a.z)+a.yRel+Math.sin(n*1.4*c+a.fase)*.28;V.setXYZ(t,a.x,o,a.z)}V.needsUpdate=!0}};return ie(.016,0,0,0,!1),{grupo:i,actualizar:ie,ponerLiviano:re,activos:()=>h,disponer:()=>{for(let e=0;e<c.length;e++)c[e].dispose();for(let e=0;e<o.length;e++)o[e].dispose();for(let e=0;e<s.length;e++)s[e].dispose()}}}async function er(e,t){let n=new A;n.name=`mundo_${e.id}`;let r=await Et(e.grupos,t),i=Rt(r,0,t),a=Rt(r,.22,t),o=bn(e,a),s=tn(e,r,i);i.cerrar(),a.cerrar();let c=he(e.cartel);c.group.position.y=e.altura(e.cartel.x,e.cartel.z);let l=[...e.obstaculos,...s.obstaculos,...o.obstaculos,...c.collisionBoxes],u=await Fn(e,l,t),d=dt([...e.puestas.map(t=>dn(e,t)).filter(e=>e!==null),...o.copas],r,t),f=ln(e,r,t),p=ke(e,r,t),m=Ne(e,t),h=$n(e,r,t),g=ye(l,e.limite),_=qe(e,g.ruta);n.add(u.grupo,i.grupo,a.grupo,s.grupo,d.grupo,f.grupo,p.grupo,m.grupo,h.grupo,_.grupo,c.group);let y=[i,a,u,s,d,f,p,m,h],b=!1,x=t.liviano,S=!1,C=0,w=0,T=0,E=0,D=null;e.id===`pueblo`&&L(()=>import(`./traficoCiudad-BxdJblq5.js`).then(e=>{b||(D=e.crearTraficoCiudad(x),n.add(D.group))}),__vite__mapDeps([0,1,2,3,4,5])).catch(()=>{});let O=[],k=NaN,j=NaN,M=NaN,N=NaN,P={activa:!1,p0x:0,p0z:0,cx:0,cz:0,p1x:0,p1z:0,puntos:O};return{worldRoot:n,groundMesh:u.malla,buildings:s.edificios,plazaBoard:c,sectors:[],pedestrians:[],rectObstacles:l,cameraOccluders:s.oclusores,guideSparkles:_.grupo,guideSparkleItems:_.marcas,playableLimit:e.limite,groundHeightAt:e.altura,updateActiveSectors:(e,t,n)=>{if(T=e,E=t,x!==n){x=n,r.ponerLiviano(n);for(let e=0;e<y.length;e++)y[e].ponerLiviano(n);D?.setLiteMode(n)}},updatePedestrians:()=>{},updateTraffic:(e,t,n,r,i,a)=>{D&&(i!==null&&a!==null&&Math.hypot(i-t,a-n)>=3.6?((Number.isNaN(k)||Math.hypot(t-k,n-j)>.8||Math.hypot(i-M,a-N)>.4)&&(k=t,j=n,M=i,N=a,O=g.ruta(t,n,i,a)),P.activa=!0,P.p0x=t,P.p0z=n,P.cx=O.length>=2?O[1][0]:i,P.cz=O.length>=2?O[1][1]:n,P.p1x=i,P.p1z=a,P.puntos=O):P.activa=!1,D.update(e,t,n,r,P))},updateTextures:t=>{let n=Math.min(t,.1);C+=n,w+=S?n*.5:n,r.tiempo.value=w,r.jugador.value.set(T,e.altura(T,E),E);for(let e=0;e<y.length;e++)y[e].actualizar(n,C,T,E,S)},setTexturesEnabled:()=>{},updateGuideSparkles:(e,t,n,r,i,a=!1)=>{S=a,T=e,E=t,_.actualizar(e,t,n,r,i,a)},applyBuildingColorFactors:()=>{},applyActiveDailyBuildings:e=>{s.ponerActivos(e)},updateBuildingSignals:(e,t=!1)=>{S=t,s.moverSenales(e,t)},updateDoorAnimations:(e,t)=>{s.moverPuertas(e,t)},updatePlazaBoard:e=>{c.updatePlan(e)},getActiveSectorCount:()=>1,getActivePedestrianCount:()=>h.activos(),getTrafficCounts:()=>D?.getCounts()??{enMovimiento:0,estacionados:0},getTrafficVehicles:()=>D?.getVehiculosEstado()??[],getGuideRouteNextPoint:(e,t,n,r,i)=>_.siguiente(e,t,n,r,i),dispose:()=>{if(b)return;b=!0,D?.dispose(),D=null;for(let e=0;e<y.length;e++)y[e].disponer();_.disponer();let e=new Set,t=new Set;c.group.traverse(n=>{if(!(n instanceof v))return;n.geometry&&!e.has(n.geometry)&&(n.geometry.dispose(),e.add(n.geometry));let r=Array.isArray(n.material)?n.material:[n.material];for(let e=0;e<r.length;e++){let n=r[e];n&&!t.has(n)&&(n.dispose(),t.add(n))}}),c.texture.dispose(),r.disponer()}}}export{er as crearMundo};