import{B as e,Dn as t,Fn as n,Ft as r,Hn as i,Ht as a,I as o,It as s,K as c,L as l,Lt as u,Mn as d,Nn as f,Nt as p,Qt as m,R as h,U as g,Wi as _,X as ee,Yt as v,an as y,ct as b,dn as x,en as S,fn as C,hn as w,ht as T,jn as te,k as E,lt as D,mn as O,nn as k,nt as A,or as j,ot as M,pn as ne,pt as N,rn as re,rt as ie,xn as ae,xt as oe,z as P}from"./index-DF51oqGQ.js";import{t as se}from"./target-DlBHuQNk.js";import{t as F}from"./zap-widSjvE8.js";import{t as ce}from"./MotorAventura-CmCrkggY.js";import{i as I}from"./preguntasCarrera-Dl-B4rzf.js";import{t as L}from"./audioJuego-B6-fImoJ.js";import{t as le}from"./sonidosReales-DBK04iFS.js";import{a as ue,r as de,t as fe}from"./particulas-DAPRx7qH.js";import{i as pe,r as me,s as he}from"./piezas-uDoukYB5.js";import{t as ge}from"./esqueleto-ClxNgGPg.js";import{t as _e}from"./jinete-U_u24uWD.js";import{t as ve}from"./carteles-BFfSJWaB.js";_();var R=560,ye={ciudad:`
    float h = d.y;
    c = mix(uNiebla * 1.15, uCielo, smoothstep(-.02, .5, h));
    c += vec3(.75, .16, .5) * exp(-max(h, 0.) * 9.) * .3;
    c += vec3(.12, .3, .55) * nube(d * 2.4 + 5.) * smoothstep(.1, .6, h) * .45;
    // Edificios lejanos con ventanas prendidas.
    float az = atan(d.x, -d.z) * 44.;
    float b = floor(az);
    float alto = .035 + .15 * azar(vec3(b, 3., 1.)) * azar(vec3(floor(az / 5.), 9., 2.));
    if (h < alto) {
      c = mix(uNiebla * .42, uNiebla, smoothstep(.05, -.06, h));
      vec2 v = vec2(fract(az) * 5., h * 210.);
      float prende = step(.62, azar(vec3(floor(v), b))) * step(.3, fract(v.x)) * step(.35, fract(v.y)) * step(.0, h);
      c += prende * mix(vec3(.9, .5, .2), vec3(.15, .65, .9), step(.5, azar(vec3(b, 1., 7.)))) * .5;
    }
    c = mix(c, uNiebla, smoothstep(.0, -.12, h));
    float luna = dot(d, normalize(vec3(-.42, .5, -1.)));
    c = mix(c, vec3(1., .88, .82) * (.75 + .25 * nube(d * 14.)), smoothstep(.9925, .9932, luna));
    c += vec3(.9, .5, .7) * pow(max(luna, 0.), 160.) * .35;`,nebulosa:`
    float a = nube(d * 2.1 + 1.7), b = nube(d * 3.1 + 9. + a), e = nube(d * 6.3 + 4. + b);
    c = mix(uCielo, uNiebla, smoothstep(.35, .75, a));
    c += vec3(.95, .16, .72) * smoothstep(.48, .86, b) * .85 * (.4 + e);
    c += vec3(.08, .62, .85) * smoothstep(.5, .88, nube(d * 2.6 + 20.)) * .8 * (.4 + e);
    c += vec3(1., .75, .55) * pow(smoothstep(.6, .95, b * .6 + a * .5), 2.) * .8;
    // Planeta con anillo.
    vec3 eje = normalize(vec3(.5, .34, -1.));
    float k = dot(d, eje);
    vec3 lado = normalize(cross(eje, vec3(.25, 1., 0.))), sube = cross(lado, eje);
    vec2 q = vec2(dot(d, lado), dot(d, sube)) / max(k, .01);
    float r = length(q) / .21;
    vec2 an = vec2(q.x, q.y * 3.6) / .21;
    float ra = length(an);
    float anillo = smoothstep(1.35, 1.4, ra) * smoothstep(2.15, 2.1, ra) * (.55 + .45 * sin(ra * 26.));
    if (k > 0.) {
      if (q.y > 0.) c = mix(c, vec3(1., .8, .95), anillo * .75);
      if (r < 1.02) {
        vec3 n = vec3(q / .21, sqrt(max(0., 1. - r * r)));
        float luz = max(0., dot(n, normalize(vec3(-.6, .6, .55))));
        vec3 franja = mix(vec3(.55, .2, .8), vec3(1., .55, .65), .5 + .5 * sin(n.y * 13. + nube(d * 9.) * 4.));
        c = mix(c, franja * (.12 + 1.05 * luz), smoothstep(1.02, .99, r));
      }
      c += vec3(.8, .4, 1.) * exp(-max(r - 1., 0.) * 5.) * .22;
      if (q.y <= 0.) c = mix(c, vec3(1., .8, .95), anillo * .85);
    }`,orbita:`
    c = uCielo + vec3(.05, .08, .2) * nube(d * 2.5) + vec3(.22, .17, .3) * pow(nube(d * 5. + 3.), 3.) * smoothstep(.5, .0, abs(dot(d, normalize(vec3(.6, 1., .3)))));
    vec3 eje = normalize(vec3(.34, -.42, -1.));
    float k = dot(d, eje);
    vec3 lado = normalize(cross(eje, vec3(0., 1., 0.))), sube = cross(lado, eje);
    vec2 q = vec2(dot(d, lado), dot(d, sube)) / max(k, .01);
    float R = .72, r = length(q) / R;
    if (k > 0.) {
      vec3 sol = normalize(vec3(-.7, .62, .35));
      if (r < 1.004) {
        vec3 n = vec3(q / R, sqrt(max(0., 1. - r * r)));
        float luz = smoothstep(-.12, .8, dot(n, sol));
        float t = nube(n * 2.3 + 6.) + .32 * (nube(n * 8. + 2.) - .5);
        vec3 mar = mix(vec3(.01, .09, .32), vec3(.03, .3, .55), smoothstep(.35, .5, t));
        vec3 tierra = mix(vec3(.13, .36, .1), vec3(.55, .44, .22), smoothstep(.56, .74, t));
        vec3 s = mix(mar, tierra, smoothstep(.5, .52, t));
        float nubes = smoothstep(.52, .74, nube(n * 4.2 + vec3(nube(n * 3.) * 1.6)));
        s = mix(s, vec3(1.), nubes * .85) * (.03 + 1.05 * luz);
        s += vec3(.25, .6, 1.) * pow(1. - n.z, 2.6) * (.15 + luz) * .95;
        c = mix(c, s, smoothstep(1.004, .998, r));
      }
      c += vec3(.22, .55, 1.) * exp(-max(r - 1., 0.) * 17.) * .75 * step(1., r) * smoothstep(-1.1, .7, dot(q / R, sol.xy));
    }
    float so = max(0., dot(d, normalize(vec3(-.7, .5, -.8))));
    c += vec3(1., .93, .8) * (smoothstep(.9988, .9993, so) + pow(so, 420.) * .5 + pow(so, 40.) * .1);`,bloques:`
    float h = d.y;
    c = mix(uNiebla, uCielo, smoothstep(-.02, .55, h));
    c = mix(c, vec3(.93, .98, 1.), exp(-abs(h) * 11.) * .55);
    if (h > .03) {
      vec2 v = floor(d.xz / h * 5.);
      float n = nube(vec3(v * .13, 2.));
      c = mix(c, vec3(1.), smoothstep(.53, .55, n) * smoothstep(.04, .2, h) * .92);
    }
    vec3 eje = normalize(vec3(-.5, .52, -1.));
    float k = dot(d, eje);
    vec3 lado = normalize(cross(eje, vec3(0., 1., 0.))), sube = cross(lado, eje);
    vec2 q = abs(vec2(dot(d, lado), dot(d, sube)) / max(k, .01));
    if (k > 0.) c = mix(c, vec3(1., .95, .62), max(step(max(q.x, q.y), .085), exp(-max(q.x, q.y) * 7.) * .45));`};function be(e,t,r){let i=[],a=e=>(i.push(e),e),o=r===`alta`?2048:1024,u=a(new n(o*2,o,{type:D,depthBuffer:!1,wrapS:x})),f=a(new S(2,2)),p=a(new w({depthTest:!1,uniforms:{uNiebla:{value:new c(t.colores.niebla)},uCielo:{value:new c(t.colores.cielo)}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`
        uniform vec3 uNiebla, uCielo;
        varying vec2 vUv;
        float azar(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float ruido(vec3 x) {
          vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
          return mix(mix(mix(azar(i), azar(i + vec3(1,0,0)), f.x), mix(azar(i + vec3(0,1,0)), azar(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(azar(i + vec3(0,0,1)), azar(i + vec3(1,0,1)), f.x), mix(azar(i + vec3(0,1,1)), azar(i + vec3(1,1,1)), f.x), f.y), f.z);
        }
        float nube(vec3 p) { float s = 0., a = .52; for (int i = 0; i < 5; i++) { s += a * ruido(p); p = p * 2.03 + 11.7; a *= .5; } return s; }
        void main() {
          float gx = (vUv.x - .5) * 6.2831853, el = (vUv.y - .5) * 3.14159265;
          vec3 d = vec3(cos(el) * cos(gx), sin(el), cos(el) * sin(gx));
          vec3 c = uCielo;
          ${ye[t.tipo]}
          gl_FragColor = vec4(max(c, 0.), 1.);
        }`})),m=new s(f,p);m.frustumCulled=!1;let g=new O;g.add(m);let _=e.getRenderTarget();e.setRenderTarget(u),e.render(g,new P),e.setRenderTarget(_);let ee=null;if(r!==`baja`){let t=new E(e);u.texture.mapping=303,ee=a(t.fromEquirectangular(u.texture)).texture,t.dispose()}let v=new b,y=a(new w({side:1,depthWrite:!1,depthTest:!1,uniforms:{uCielo:{value:u.texture}},vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
        uniform sampler2D uCielo;
        varying vec3 vD;
        void main() {
          vec3 d = normalize(vD);
          gl_FragColor = vec4(texture2D(uCielo, vec2(atan(d.z, d.x) * .15915494 + .5, asin(clamp(d.y, -1., 1.)) * .31830989 + .5)).rgb, 1.);
          #include <colorspace_fragment>
        }`})),C=new s(a(new ae(R,32,20)),y);if(C.renderOrder=-20,C.frustumCulled=!1,v.add(C),t.tipo!==`bloques`){let e=pe(77),n=r===`baja`?260:620,i=new Float32Array(n*3),o=new Float32Array(n*3),s=new d,u=new c;for(let r=0;r<n;r++)s.set(e()-.5,t.tipo===`ciudad`?e()*.5+.12:e()-.5,e()-.5).normalize().multiplyScalar(R*.95).toArray(i,r*3),u.set([`#ffffff`,`#cfe6ff`,`#ffe2c4`][r%3]).multiplyScalar(.25+e()**3*1.2).toArray(o,r*3);let f=a(new h);f.setAttribute(`position`,new l(i,3)),f.setAttribute(`color`,new l(o,3));let p=new k(f,a(new re({size:2.1,sizeAttenuation:!1,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,fog:!1,toneMapped:!1})));p.renderOrder=-19,p.frustumCulled=!1,v.add(p)}return{grupo:v,reflejo:ee,seguir:e=>{v.position.copy(e.position)},disponer:()=>{for(let e of i)e.dispose()}}}var z={calzada:10,perfil:{rumbo:()=>0,alto:()=>0},loma:0,risco:0,siembra:[]},B=[{...z,siembra:[],id:`ciudad`,nombre:`Ciudad de luces`,frase:`Volamos entre edificios iluminados.`,fondo:`ciudad`,portada:`/texturas/naves/ciudad`,tipo:`ciudad`,pista:{base:`#141b33`,linea:`#2c4a8c`,izquierda:`#19e3ff`,derecha:`#ff3d8b`,centro:`#ffb02e`,dibujo:0},aros:[`#ff3355`,`#19e3ff`,`#ffb02e`],colores:{niebla:`#2a1c4d`,cielo:`#120f2e`,sol:`#ffd9f0`,luzCielo:`#b9c8ff`,luzSuelo:`#5a3b8c`,pasto:`#1b2140`,pastoPunta:`#2b3566`,tierra:`#141b33`,roca:`#26305c`},luz:{sol:2.3,ambiente:2.2}},{...z,siembra:[],id:`nebulosa`,nombre:`Nubes de colores`,frase:`Volamos entre nubes de colores.`,fondo:`bosque`,portada:`/texturas/naves/nebulosa`,tipo:`nebulosa`,pista:{base:`#1c1140`,linea:`#6a45d8`,izquierda:`#25f0e6`,derecha:`#ff4fd8`,centro:`#b18cff`,dibujo:1},aros:[`#25f0e6`,`#ff4fd8`,`#ffd24a`],colores:{niebla:`#3a1c6e`,cielo:`#170b35`,sol:`#ffe0ff`,luzCielo:`#d6c2ff`,luzSuelo:`#5b2a8f`,pasto:`#25124d`,pastoPunta:`#43217f`,tierra:`#1c1140`,roca:`#43217f`},luz:{sol:2.3,ambiente:2.3}},{...z,siembra:[],id:`orbita`,nombre:`Sobre la Tierra`,frase:`Volamos alrededor del planeta.`,fondo:`playa`,portada:`/texturas/naves/orbita`,tipo:`orbita`,pista:{base:`#23262e`,linea:`#4a4f5c`,izquierda:`#ff9a1f`,derecha:`#2ad4ff`,centro:`#ff6a1f`,dibujo:2},aros:[`#ff9a1f`,`#2ad4ff`,`#f4f7ff`],colores:{niebla:`#0c1c3a`,cielo:`#050914`,sol:`#fff2d6`,luzCielo:`#cfe2ff`,luzSuelo:`#3b6ea8`,pasto:`#12203d`,pastoPunta:`#24406f`,tierra:`#23262e`,roca:`#3d4558`},luz:{sol:3,ambiente:1.9}},{...z,siembra:[],id:`bloques`,nombre:`Islas de bloques`,frase:`Volamos de día entre islas cuadradas.`,fondo:`escuela`,portada:`/texturas/naves/bloques`,tipo:`bloques`,pista:{base:`#4a5560`,linea:`#36404a`,izquierda:`#2ee65c`,derecha:`#25e0ff`,centro:`#2ee65c`,dibujo:3},aros:[`#2ee65c`,`#ffd21f`,`#25e0ff`],colores:{niebla:`#a9dcf2`,cielo:`#58b4ea`,sol:`#fff3d2`,luzCielo:`#ffffff`,luzSuelo:`#8fc7a0`,pasto:`#5cb84a`,pastoPunta:`#86d468`,tierra:`#4a5560`,roca:`#8a6a48`},luz:{sol:2.8,ambiente:1.9}}],xe=e=>B.find(t=>t.id===e)??B[0],V=`/modelos/aventura/naves.glb`,Se={flecha:{nombre:`Flecha`,casco:`#e0261c`,luz:`#25e6ff`,propulsores:[[-1.38,0,2.05,.27],[1.38,0,2.05,.27]],silla:[.34,.36]},colibri:{nombre:`Colibrí`,casco:`#1f5fe0`,luz:`#ff5ad1`,propulsores:[[-.78,-.1,1.83,.2],[.78,-.1,1.83,.2]],silla:[.34,.36]},cohete:{nombre:`Cohete`,casco:`#ff8a1a`,luz:`#ffe14a`,propulsores:[[0,.05,2.1,.42]],silla:[.46,.36]}},Ce=e=>typeof e==`string`&&e in Se,we=.8,Te=22,H=e=>e*e*(3-2*e);function Ee(e){let t=Se[e.id],n=[],r=e=>(n.push(e),e),i=new b,o=new b;i.add(o);let f=r(ge(new a({vertexColors:!0,color:t.casco,roughness:.28,metalness:.25,envMapIntensity:1.1}),e.camino)),m=r(ge(new a({vertexColors:!0,roughness:.42,metalness:.4}),e.camino)),g=r(new u({color:new c(t.luz).lerp(new c(`#ffffff`),.3),toneMapped:!1,fog:!1})),_=!0,v=me(V).then(t=>{if(_)for(let[n,r]of[[`casco`,f],[`metal`,m],[`luz`,g]]){let i=t.get(`${e.id}_${n}`);i&&o.add(new s(i,r))}}),y=e.piloto?_e({camino:e.camino,calidad:e.calidad,calmado:e.calmado,gorro:`aviador`}):null;y&&(y.grupo.position.set(0,t.silla[0],t.silla[1]),y.grupo.scale.setScalar(1.3),o.add(y.grupo));let x=r(new ee(1,.12,1,14,1,!0));x.translate(0,-.5,0),x.rotateX(-Math.PI/2);let S={value:0},C={value:0},T=r(new w({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uFuerza:S,uTiempo:C,uColor:{value:new c(t.luz)}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
        uniform float uFuerza, uTiempo; uniform vec3 uColor; varying vec2 vUv;
        void main() {
          float a = pow(vUv.y, 1.6) * (.75 + .25 * sin(uTiempo * 46. + vUv.y * 9.));
          gl_FragColor = vec4(mix(uColor, vec3(1.), pow(vUv.y, 5.) * .8), a * (.45 + .45 * uFuerza));
          #include <colorspace_fragment>
        }`})),te=t.propulsores.map(([e,t,n,r])=>{let i=new s(x,T);return i.position.set(e,t,n),i.scale.set(r,r,2),i.renderOrder=5,o.add(i),i}),E=t.propulsores.length,D=new Float32Array(E*Te*2*3),O=new Float32Array(E*Te*2*4),k=[],j=new c(t.luz);for(let e=0;e<E;e++)for(let t=0;t<Te;t++){let n=(e*Te+t)*2;for(let e of[n,n+1])j.toArray(O,e*4);t<21&&k.push(n,n+1,n+2,n+1,n+3,n+2)}let M=r(new h),ne=new l(D,3).setUsage(A),N=new l(O,4).setUsage(A);M.setAttribute(`position`,ne),M.setAttribute(`color`,N),M.setIndex(k);let re=new s(M,r(new u({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,blending:e.dia?1:2,fog:!1,toneMapped:!1})));re.frustumCulled=!1,re.renderOrder=4;let ie=t.propulsores.map(()=>Array.from({length:Te},()=>({p:new d,l:new d}))),ae=!1,oe=0,P=0,se=0,F=0,ce=0,I=0,L=1,le=0,ue=new d,de=new d;return{grupo:i,estela:re,listo:v,poner:e=>y?.poner(e)??Promise.resolve(),actualizar:(n,r)=>{oe+=n;let a=e.calmado?.5:1;i.position.copy(r.sitio),i.quaternion.copy(r.giro);let s=p.clamp(-r.vx*.07,-.72,.72)*a+Math.sin(oe*1.4)*.025*a,c=n/2;for(let e=0;e<2;e++)se+=((s-P)*52-se*10)*c,P+=se*c;F+=(p.clamp(r.vy*.05,-.3,.34)*a-F)*(1-Math.exp(-7*n)),ce+=(p.clamp(-r.vx*.022,-.3,.3)*a-ce)*(1-Math.exp(-7*n));let l=0;if(I>0){I=Math.max(0,I-n);let t=1-I/we;l=e.calmado?Math.sin(t*Math.PI*2)*.3:-L*Math.PI*2*H(t)}o.rotation.set(F,ce,P+l,`YXZ`),o.position.y=Math.sin(oe*2.1)*.09*a,le+=((r.turbo?1:p.clamp(r.vel/70,0,.55))-le)*(1-Math.exp(-6*n)),S.value=le,C.value=oe%100;for(let e of te)e.scale.z=.5+le*4.2+Math.sin(oe*51)*.12;y?.actualizar(n,{vel:2,giro:p.clamp(-P*1.3,-1,1),enAire:I>0,lazo:`guardado`,cabeceo:F*.3}),i.updateWorldMatrix(!0,!0),de.set(1,0,0).applyQuaternion(r.giro);for(let e=0;e<E;e++){let n=ie[e],[i,a,s,c]=t.propulsores[e];if(ue.set(i,a,s).applyMatrix4(o.matrixWorld),!ae)for(let e of n)e.p.copy(ue);n[0].p.distanceTo(n[1].p)>1.3&&n.unshift(n.pop()),n[0].p.copy(ue),n[0].l.copy(de);for(let t=0;t<Te;t++){let i=t/21,a=c*(.85-.45*i),o=n[t],s=(e*Te+t)*2;D[s*3]=o.p.x-o.l.x*a,D[s*3+1]=o.p.y-o.l.y*a,D[s*3+2]=o.p.z-o.l.z*a,D[s*3+3]=o.p.x+o.l.x*a,D[s*3+4]=o.p.y+o.l.y*a,D[s*3+5]=o.p.z+o.l.z*a;let l=(1-i)**1.6*(.35+.5*le)*Math.min(1,r.vel/10);O[s*4+3]=l,O[s*4+7]=l}}ae=!0,ne.needsUpdate=!0,N.needsUpdate=!0},pirueta:e=>{I>0||(L=e,I=we)},get enPirueta(){return I>0},get ladeo(){return P},celebrar:()=>y?.celebrar(),animar:()=>y?.animar(),disponer:()=>{_=!1,y?.disponer();for(let e of n)e.dispose()}}}var U=1024,De={rulo:196,tornillo:150,caracol:290,bajada:190},Oe=36,W=27,ke=e=>e*e*e*(e*(e*6-15)+10),Ae=e=>Math.sin(Math.PI*e)**2;function je(e){let t=pe(e),n=new Float64Array(U*3),r=new Float32Array(U*4),i=new Float64Array(U),a=new Float32Array(U),o=0,s=t()*6,c=t()*6,l=t()*6,u=t()*6,f=0,p=1,m=new d,h=new y,g=new ie(0,0,0,`YXZ`),_=new y,ee=new d,v=new d,b=new d(1,0,0),x=e=>.5*Math.sin(.0098*e+s)+.24*Math.sin(.0215*e+c),S=e=>.0049*Math.cos(.0098*e+s)+.00516*Math.cos(.0215*e+c),C=e=>.1*Math.sin(.0155*e+l)+.05*Math.sin(.034*e+u),w=()=>{let e=o%U;m.toArray(n,e*3),h.toArray(r,e*4),i[e]=f,a[e]=p,o++},T=(e,t,n,r,i)=>{f+=2*p,g.set(C(f)+t,x(f)+e,S(f)*p*26+n),h.setFromEuler(g),r&&h.multiply(_.setFromAxisAngle(b,r)),w(),ee.set(0,0,-2).applyQuaternion(h),m.add(ee),i&&(g.set(0,x(f),0),m.add(v.set(i,0,0).applyEuler(g)))},te=()=>{p=Math.min(1,p+2/Oe),T(0,0,0,0,0)},E=e=>{for(;(o-1)*2<e;)te()};E(0);let D=e=>{let t=Math.ceil(e/2);if(t>=o-1)return;let s=t%U;o=t+1,f=i[s],p=a[s],m.fromArray(n,s*3).add(ee.set(0,0,-2).applyQuaternion(h.fromArray(r,s*4)))},O=e=>{for(;p>0;)p=Math.max(0,p-2/Oe),T(0,0,0,0,0);let n=(o-1)*2,r=Math.round(De[e]/2),i=t()>.5?1:-1,a=0;for(let t=1;t<=r;t++){let n=t/r,o=ke(n);if(e===`rulo`){let e=n-Math.sin(2*Math.PI*n)/(2*Math.PI*1.35);T(0,0,0,2*Math.PI*(t===r?1:e),i*W*(o-a))}else e===`tornillo`?T(0,0,i*2*Math.PI*o,0,0):e===`caracol`?T(i*2*Math.PI*o,.3*Ae(n),i*.62*Ae(n),0,0):T(0,n<.62?-.62*Ae(n/.62):.34*Ae((n-.62)/.38),0,0,0);a=o}return{s0:n,s1:(o-1)*2}},k=new y,A=(e,t)=>{let i=Math.max(Math.max(0,o-U+1),Math.min(o-1.001,e/2)),a=Math.floor(i),s=i-a,c=a%U,l=(a+1)%U;return t.p.set(n[c*3]+(n[l*3]-n[c*3])*s,n[c*3+1]+(n[l*3+1]-n[c*3+1])*s,n[c*3+2]+(n[l*3+2]-n[c*3+2])*s),t.q.fromArray(r,c*4).slerp(k.fromArray(r,l*4),s),t},j={p:new d,q:new y};return{extender:E,figura:O,recortar:D,marco:A,punto:(e,t,n,r)=>(A(e,j),r.set(t,n,0).applyQuaternion(j.q).add(j.p))}}var G=40,K=G/2,q=11,Me=9,Ne=`
uniform vec3 uNiebla;
uniform vec2 uLejos;
vec3 conNeblina(vec3 c, float d) { return mix(c, uNiebla, smoothstep(uLejos.x, uLejos.y, d)); }
`,Pe=`
varying float vLejos;
varying vec2 vUv;
varying vec3 vTono;
void main() {
  vUv = uv;
  vTono = vec3(1.);
  vec4 p = vec4(position, 1.);
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vTono = instanceColor;
  #endif
  vec4 mv = modelViewMatrix * p;
  vLejos = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;function Fe(t,n,i){let p=[],m=e=>(p.push(e),e),g=new b,_=pe(n.id.length*977+13),ee=n.tipo===`bloques`,x={uNiebla:{value:new c(n.colores.niebla)},uLejos:{value:new te(130,385)}},C={value:0},E={value:0},D=[0,1,2].map(()=>new f(0,0,0,0)),O=[[-10.7,-.5,1],[-10.62,.72,1],[-10.22,.72,1],[-10,0,1],[-10,0,0],[-5,0,0],[0,0,0],[5,0,0],[10,0,0],[10,0,1],[10.22,.72,1],[10.62,.72,1],[10.7,-.5,1],[10.7,-.5,2],[5,-.9,2],[0,-.9,2],[-5,-.9,2],[-10.7,-.5,2]],k=O.length,j=[];for(let e=0;e<K;e++)for(let t=0;t<k-1;t++){if(O[t][2]!==O[t+1][2])continue;let n=e*k+t;j.push(n,n+1,n+k,n+1,n+k+1,n+k)}let re=n.pista,ae=m(new w({side:2,uniforms:{...x,uTiempo:C,uTurbo:E,uBase:{value:new c(re.base)},uLinea:{value:new c(re.linea)},uIzq:{value:new c(re.izquierda)},uDer:{value:new c(re.derecha)},uCentro:{value:new c(re.centro)},uDia:{value:+!!ee},uNaves:{value:D}},vertexShader:`
        attribute vec3 aSitio;
        varying vec3 vSitio;
        varying float vLejos;
        void main() {
          vSitio = aSitio;
          vec4 mv = modelViewMatrix * vec4(position, 1.);
          vLejos = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        #define DIBUJO ${re.dibujo}
        uniform float uTiempo, uTurbo, uDia;
        uniform vec3 uBase, uLinea, uIzq, uDer, uCentro;
        uniform vec4 uNaves[3];
        varying vec3 vSitio;
        varying float vLejos;
        ${Ne}
        float raya(float d, float ancho) { float w = fwidth(d); return 1. - smoothstep(ancho, ancho + w * 1.5, abs(d)); }
        float azar2(vec2 v) { return fract(sin(dot(v, vec2(12.9898, 78.233))) * 43758.5453); }
        float panal(vec2 v) {
          v = abs(mod(v, vec2(1.732, 3.)) - vec2(.866, 1.5));
          float a = max(v.x, v.x * .5 + v.y * .866);
          vec2 b = abs(v - vec2(.866, 1.5));
          return min(abs(a - .866), abs(max(b.x, b.x * .5 + b.y * .866) - .866));
        }
        void main() {
          float x = vSitio.x, s = vSitio.y, parte = vSitio.z;
          vec3 borde = x < 0. ? uIzq : uDer;
          float lejos = smoothstep(60., 210., vLejos);
          vec3 c;
          if (parte < .5) {
            c = uBase;
            #if DIBUJO == 0
              vec2 l = vec2(x / 5., s / 8.);
              c *= .86 + .3 * azar2(floor(l));
              c = mix(c, uLinea, max(raya(fract(l.x + .5) - .5, .012), raya(fract(l.y + .5) - .5, .01)) * .55 * (1. - lejos));
            #elif DIBUJO == 1
              vec2 l = vec2(x / 2.5, s / 5.);
              float g = max(raya(fract(l.x + .5) - .5, .02), raya(fract(l.y + .5) - .5, .014));
              c += uLinea * g * .62 * (1. - lejos);
              c += uLinea * .16 * smoothstep(.75, 1., sin(s * .157 - uTiempo * 5.) * .5 + .5);
            #elif DIBUJO == 2
              float h = panal(vec2(x, s) * .52);
              c = mix(c, uLinea, (1. - smoothstep(.03, .09, h)) * .7 * (1. - lejos));
            #else
              vec2 l = floor(vec2(x, s) / 1.25);
              c *= .82 + .3 * azar2(l);
              c = mix(c, uIzq * .5, step(.93, azar2(l + 7.)) * .8);
            #endif
            // Bordes a cuadros, como en las pistas de carreras.
            float cerca = MEDIA_PISTA - abs(x);
            float cuadro = step(.5, fract(s / 4.));
            c = mix(c, mix(vec3(.93), borde, cuadro), (1. - smoothstep(.85, .9, cerca)) * .92);
            // La luz de la baranda baña el piso.
            c += borde * exp(-cerca * .62) * mix(.55, .22, uDia);
            // Carriles punteados.
            float punteada = step(fract(s / 8.), .55);
            c = mix(c, vec3(.95), raya(abs(x) - 3.34, .13) * punteada * .9);
            // Rieles de luz del centro, con un pulso que corre hacia adelante.
            float pulso = .55 + .45 * smoothstep(.6, 1., sin(s * .105 - uTiempo * (6. + uTurbo * 8.)));
            c += uCentro * raya(abs(x) - .5, .07) * pulso * 1.25;
            c += uCentro * exp(-pow((abs(x) - .5) * 2.4, 2.)) * .16;
            for (int i = 0; i < 3; i++) {
              vec2 d = vec2(x - uNaves[i].y, mod(s - uNaves[i].x + 240., 480.) - 240.);
              c *= 1. - .62 * uNaves[i].z * exp(-dot(d / vec2(1.7, 2.6), d / vec2(1.7, 2.6)));
              d.y += 4.2;
              c += uCentro * .5 * uNaves[i].z * exp(-dot(d / vec2(2.2, 3.4), d / vec2(2.2, 3.4)));
            }
          } else if (parte < 1.5) {
            c = borde * (1.05 + .25 * sin(s * .105 - uTiempo * 6.)) + vec3(.14);
          } else {
            c = uBase * .45;
            c += borde * exp(-(MEDIA_PISTA + .7 - abs(x)) * .8) * .5;
            c += uLinea * raya(fract(s / 10. + .5) - .5, .03) * .6;
          }
          gl_FragColor = vec4(conNeblina(c, vLejos), 1.);
          #include <colorspace_fragment>
        }`.replaceAll(`MEDIA_PISTA`,10 .toFixed(1))})),P=Array.from({length:q},()=>{let e=m(new h);e.setAttribute(`position`,new l(new Float32Array((K+1)*k*3),3).setUsage(A)),e.setAttribute(`aSitio`,new l(new Float32Array((K+1)*k*3),3).setUsage(A)),e.setIndex(j);let t=new s(e,ae);return g.add(t),{malla:t,g:e,i:-1}}),se=m(new w({uniforms:x,vertexShader:Pe,fragmentShader:`
        varying float vLejos; varying vec3 vTono;
        ${Ne}
        void main() { gl_FragColor = vec4(conNeblina(vTono * 1.1 + vec3(.12), vLejos * .8), 1.);
          #include <colorspace_fragment>
        }`})),F=m(new w({uniforms:x,transparent:!0,depthWrite:!1,side:2,blending:ee?1:2,vertexShader:Pe,fragmentShader:`
        varying float vLejos; varying vec2 vUv; varying vec3 vTono;
        void main() {
          float d = abs(vUv.x - .5) * 2.;
          float a = exp(-d * d * 5.) - .0067;
          gl_FragColor = vec4(vTono, a * ${ee?`.4`:`.62`} * (1. - smoothstep(150., 380., vLejos)));
          #include <colorspace_fragment>
        }`})),ce=(e,t,n,r)=>{let i=r?2:8,a=[],o=[],s=[];for(let c=0;c<=44;c++){let l=-.16+c/44*(Math.PI+.32),u=Math.cos(l),d=Math.sin(l),f=Math.sign(u)*Math.abs(u)**.72,p=Math.sign(d)*Math.abs(d)**.82;for(let l=0;l<=i;l++){let u=l/i*Math.PI*2,d=r?(l/i-.5)*2*n:Math.cos(u)*n;if(a.push(f*(e+d),p*(t+d),r?0:Math.sin(u)*n),o.push(l/i,c/44),c<44&&l<i){let e=c*(i+1)+l;s.push(e,e+i+1,e+1,e+1,e+i+1,e+i+2)}}}let c=m(new h);return c.setAttribute(`position`,new M(a,3)),c.setAttribute(`uv`,new M(o,2)),c.setIndex(s),c},I=(e,t,n,r=0)=>{let i=new T(e,t,n);return i.instanceMatrix.setUsage(A),i.instanceColor=new N(new Float32Array(n*3).fill(1),3),i.frustumCulled=!1,i.renderOrder=r,g.add(i),p.push(i),i},L=I(ce(11.6,13.5,.34,!1),se,q),le=I(ce(11.6,13.5,2.1,!0),F,q,4),ue=n.aros.map(e=>new c(e)),de={ciudad:`
      vec2 w = vec2(abs(vNormalO.x) > .5 ? vMed.z : vMed.x, vMed.y);
      vec2 celda = floor(w / vec2(2.2, 2.6));
      vec2 f = fract(w / vec2(2.2, 2.6));
      float luz = step(.52, azar2(celda + vTono.xy * 91.)) * step(.18, f.x) * step(f.x, .82) * step(.25, f.y) * step(f.y, .78);
      vec3 calido = mix(vec3(1., .72, .32), vTono, step(.45, azar2(celda * 1.7 + 3.)));
      c = vec3(.028, .03, .085) + calido * luz * .85 * (1. - smoothstep(110., 260., vLejos) * .65);
      if (abs(vNormalO.y) > .5) c = vec3(.04, .045, .12);
      c += vTono * filo * 1.15;`,nebulosa:`
      float l = .5 + .5 * dot(normalize(vNormalO), normalize(vec3(-.4, .8, .3)));
      c = mix(vec3(.09, .03, .2), vTono * .75, l * l) + vTono * pow(1. - abs(vMira), 2.5) * .9;`,orbita:`
      vec2 w = vec2(abs(vNormalO.x) > .5 ? vMed.z : vMed.x, abs(vNormalO.y) > .5 ? vMed.z : vMed.y);
      float l = .35 + .65 * max(0., dot(vNormalO, normalize(vec3(-.5, .7, .4))));
      vec2 f = abs(fract(w / 3.) - .5);
      c = vec3(.62, .66, .74) * l * (1. - .35 * step(.46, max(f.x, f.y)));
      c = mix(c, vec3(.05, .13, .42) + .1 * step(.44, max(f.x, f.y)), step(.86, vTono.r));
      c += vec3(.1, .85, 1.) * filo * .5;`,bloques:`
      vec2 w = vec2(abs(vNormalO.x) > .5 ? vMed.z : vMed.x, abs(vNormalO.y) > .5 ? vMed.z : vMed.y);
      float t = .84 + .28 * azar2(floor(w / 1.25) + floor(vTono.xy * 50.));
      float l = vNormalO.y > .5 ? 1.08 : abs(vNormalO.x) > .5 ? .84 : .7;
      vec3 tierra = vec3(.42, .25, .12), pasto = vec3(.2, .55, .13);
      float alto = vAlto - vMed.y;
      c = vTono.r > .9 ? vTono * .8 : mix(tierra, pasto, step(alto, 1.3 + 1.2 * azar2(floor(w.xx / 1.25))));
      c *= t * l;`},fe=m(n.tipo===`nebulosa`?new v(.5,0):new o(1,1,1)),me=m(new w({uniforms:x,vertexShader:`
        varying vec3 vNormalO, vMed, vTono; varying float vLejos, vAlto, vMira;
        varying vec3 vCaja; varying vec3 vTalla;
        void main() {
          vNormalO = normal; vTono = instanceColor;
          vTalla = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vCaja = position; vMed = (position + .5) * vTalla; vAlto = vTalla.y;
          vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.);
          vMira = dot(normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * (normal / (vTalla * vTalla))), normalize(-mv.xyz));
          vLejos = length(mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vNormalO, vMed, vTono; varying float vLejos, vAlto, vMira;
        varying vec3 vCaja; varying vec3 vTalla;
        ${Ne}
        float azar2(vec2 v) { return fract(sin(dot(v, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          // Distancia a la arista más cercana de la caja, en metros.
          vec3 b = (.5 - abs(vCaja)) * vTalla + step(.5, abs(vNormalO)) * 99.;
          float arista = min(b.x, min(b.y, b.z));
          float filo = 1. - smoothstep(.16, .2 + vLejos * .004, arista);
          vec3 c;
          ${de[n.tipo]}
          gl_FragColor = vec4(conNeblina(c, vLejos * .92), 1.);
          #include <colorspace_fragment>
        }`})),he=i===`baja`?4:i===`media`?6:Me,ge=I(fe,me,q*he),_e=m(new oe([[0,-.05],[.42,-.05],[.46,-.12],[.6,-.12],[.65,-.06],[.65,.06],[.6,.12],[.46,.12],[.42,.05],[0,.05]].map(([e,t])=>new te(e,t)),i===`baja`?14:24));_e.rotateX(Math.PI/2);let ve=I(_e,m(new a({color:`#ffc21f`,emissive:`#ff8a00`,emissiveIntensity:.32,roughness:.24,metalness:.45})),44),R=[],ye=m(new S(4.6,9));ye.rotateX(-Math.PI/2);let be=I(ye,m(new w({uniforms:{...x,uTiempo:C},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:Pe,fragmentShader:`
        uniform float uTiempo;
        varying float vLejos; varying vec2 vUv; varying vec3 vTono;
        void main() {
          float v = vUv.y * 3. - abs(vUv.x - .5) * 1.5 - uTiempo * 2.4;
          float f = smoothstep(.42, .5, fract(v)) * (1. - smoothstep(.9, .98, fract(v)));
          float borde = smoothstep(.0, .08, vUv.x) * smoothstep(1., .92, vUv.x) * smoothstep(0., .1, vUv.y) * smoothstep(1., .9, vUv.y);
          gl_FragColor = vec4(vTono * (.6 + f), (.22 + f * .75) * borde * (1. - smoothstep(180., 340., vLejos)));
          #include <colorspace_fragment>
        }`})),6,2),z=[],B=new c(`#ffe14a`),xe=(()=>{let t=document.createElement(`canvas`);t.width=512,t.height=64;let n=t.getContext(`2d`);for(let e=0;e<32;e++)for(let t=0;t<4;t++)n.fillStyle=(e+t)%2?`#ffffff`:`#10131f`,n.fillRect(e*16,t*16,16,16);let r=m(new e(t));return r.colorSpace=ne,r})(),V=m(new u({map:xe,side:2,fog:!1})),Se=m(new S(20,2.5)),Ce=new b,we=new s(Se,V);we.position.y=7.4;let Te=new s(Se,V);Te.rotation.x=-Math.PI/2,Te.position.y=.03,Ce.add(we,Te),Ce.visible=!1,g.add(Ce);let H={p:new d,q:new y},Ee=new d,U=new d,De=new r,Oe=new y,W=new d(1,1,1),ke=new d(1,1,1),Ae=new d(0,1,0),je=new r().makeScale(0,0,0),Fe=new c,Ie=e=>e%2==0,J=(e,n,r,i)=>{let a=1/0;for(let o=-240;o<=200;o+=8)r+o<0||(t.marco(r+o,H),Math.hypot(H.p.x-e,H.p.z-n)<i+17&&(a=Math.min(a,H.p.y-9)));return a},Le=(e,r)=>{let i=r*G+G/2;for(let r=0;r<he;r++){let a=e*he+r,o=r%2?1:-1,s=_(),c=(n.tipo===`ciudad`||n.tipo===`bloques`?33:27)+s*s*120;t.marco(i+(_()-.5)*G,H);let l=H.p.y;Ee.set(o*c,0,0).applyQuaternion(H.q);let u=H.p.x+Ee.x,d=H.p.z+Ee.z,f=ue[Math.floor(_()*3)];Oe.identity();let p=l;if(n.tipo===`ciudad`){let e=9+_()*12,t=l-90,n=Math.min(l-16+_()*(22+c*.42),J(u,d,i,e*.75));W.set(e,Math.max(8,n-t),9+_()*12),p=t+W.y/2,Fe.copy(f)}else if(n.tipo===`nebulosa`){let e=3+_()*_()*22;W.set(e,e*(1.3+_()*1.6),e),p=l+(_()-.55)*90,Oe.setFromEuler(new ie(_()*6,_()*6,_()*6)),Fe.copy(f),J(u,d,i,e)<1/0&&W.setScalar(0)}else if(n.tipo===`orbita`){let e=r%3==0,t=4+_()*9;e?W.set(t*3.2,.5,t*1.1):W.set(t,t*.8,t*1.6),p=l+(_()-.6)*60,Oe.setFromEuler(new ie((_()-.5)*.8,_()*6,(_()-.5)*.8)),Fe.setRGB(e?1:.5,_(),_()),J(u,d,i,W.x*.6)<1/0&&W.setScalar(0)}else{let e=r>=4&&r%2==0,t=Math.round((e?5:12+_()*22)/1.25)*1.25,n=Math.min(l-12+_()*(e?14:20),J(u,d,i,t*.75));W.set(t,e?5:10+_()*18,e?t:Math.round((12+_()*22)/1.25)*1.25),p=n-W.y/2,e?Fe.setRGB(.92,.45+_()*.4,.1).lerp(ue[1],.3):Fe.setRGB(_()*.8,_(),_())}Ee.set(u,p,d),ge.setMatrixAt(a,De.compose(Ee,Oe,W)),ge.setColorAt(a,Fe)}ge.instanceMatrix.needsUpdate=!0,ge.instanceColor.needsUpdate=!0},Re=(e,n)=>{let{g:r}=P[e];P[e].i=n;let i=r.attributes.position,a=r.attributes.aSitio,o=n*G,s=(n%12+12)%12*G;t.extender(o+G+220);for(let e=0;e<=K;e++){t.marco(o+e*2,H);for(let t=0;t<k;t++){let[n,r,o]=O[t];Ee.set(n,r,0).applyQuaternion(H.q).add(H.p),i.setXYZ(e*k+t,Ee.x,Ee.y,Ee.z),a.setXYZ(e*k+t,n,s+e*2,o)}}if(i.needsUpdate=!0,a.needsUpdate=!0,r.computeBoundingSphere(),Ie(n)&&n>0){t.marco(o,H),De.compose(H.p,H.q,ke),L.setMatrixAt(e,De),le.setMatrixAt(e,De);let r=ue[n/2%3];L.setColorAt(e,r),le.setColorAt(e,r)}else L.setMatrixAt(e,je),le.setMatrixAt(e,je);for(let e of[L,le])e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0;Le(e,n)};return{grupo:g,neblina:x,naves:D,actualizar:(e,n,r)=>{C.value=n%1e3,E.value=r;let i=Math.max(0,Math.floor((e-26)/G));for(let e=i;e<i+q;e++){let t=e%q;P[t].i!==e&&Re(t,e)}for(let r=0;r<44;r++){let i=R[r];!i||i.ya||i.s<e-14||i.s>e+260?ve.setMatrixAt(r,je):(t.marco(i.s,H),Ee.set(i.x,i.y,0).applyQuaternion(H.q).add(H.p),Oe.setFromAxisAngle(Ae,n*3.2+r*.35).premultiply(H.q),ve.setMatrixAt(r,De.compose(Ee,Oe,ke)))}ve.instanceMatrix.needsUpdate=!0},rehacer:e=>{for(let t of P)(t.i+1)*G>=e&&(t.i=-1)},ponerFichas:e=>{R=e.slice(0,44).map(e=>({...e,ya:!1}))},recoger:(e,t,n,r,i)=>{for(let a of R)a.ya||Math.abs(a.s-e)>1.8||Math.abs(a.x-t)<r&&Math.abs(a.y-n)<r&&(a.ya=!0,i(a.x,a.y))},ponerImpulsos:e=>{z=e.slice(0,6).map(e=>({...e,ya:!1}));for(let e=0;e<6;e++){let n=z[e];n?(t.extender(n.s+4),t.marco(n.s,H),U.set(n.x,.06,0).applyQuaternion(H.q).add(H.p),be.setMatrixAt(e,De.compose(U,H.q,ke)),be.setColorAt(e,B)):be.setMatrixAt(e,je)}be.instanceMatrix.needsUpdate=!0,be.instanceColor.needsUpdate=!0},pisaImpulso:(e,t)=>{for(let n of z)if(!(n.ya||Math.abs(n.s-e)>4.5)&&Math.abs(n.x-t)<3.1)return n.ya=!0,!0;return!1},cruzaAro:(e,t)=>{let n=Math.floor(t/G);return n!==Math.floor(e/G)&&Ie(n)},ponerMeta:e=>{Ce.visible=e!==null,e!==null&&(t.extender(e+4),t.marco(e,H),Ce.position.copy(H.p),Ce.quaternion.copy(H.q))},disponer:()=>{for(let e of p)e.dispose()}}}var Ie=[`#2aa8ff`,`#ffa21a`,`#b36bff`],J=4.5;function Le(e){let{trazado:n,calmado:r}=e,i=new b,a=[],o=e=>(a.push(e),e),l=o(new t(J,.24,10,56)),f=o(new C(3,6,56,1)),m=o(new g(J,48)),h=ve(e.aniso),_=o(new S(1,1)),ee=Ie.map((t,n)=>{let r=new b,a=new c(t),d=o(new u({color:a.clone().lerp(new c(`#ffffff`),.25),toneMapped:!1,fog:!1,transparent:!0})),p=t=>o(new w({transparent:!0,depthWrite:!1,side:2,blending:e.dia?1:2,uniforms:{uColor:{value:a.clone()},uFuerza:{value:1},uTiempo:{value:0}},vertexShader:`varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
            uniform vec3 uColor; uniform float uFuerza, uTiempo; varying vec2 vP;
            void main() {
              float r = length(vP), a;
              ${t?`float g = atan(vP.y, vP.x);
              a = .1 + .16 * pow(r / ${J.toFixed(1)}, 3.) + .07 * smoothstep(.3, 1., sin(g * 5. + r * 2.2 - uTiempo * 2.6));`:`float d = abs(r - ${J.toFixed(1)}) / 1.5; a = (exp(-d * d * 5.) - .0067) * .75;`}
              gl_FragColor = vec4(uColor, a * uFuerza);
              #include <colorspace_fragment>
            }`})),g=p(!1),ee=p(!0),v=new s(l,d),y=new s(f,g),x=new s(m,ee);y.renderOrder=6,x.renderOrder=5,r.add(v,y,x),r.visible=!1;let S=new b,C=new s(_,h.materiales[n]);C.renderOrder=12;let T=new s(_,h.equis);return T.renderOrder=13,S.add(C,T),S.visible=!1,i.add(r,S),{raiz:r,mAro:d,mHalo:g,mTela:ee,letrero:S,hoja:C,equis:T,tono:a}}),v=[0,1,2].map(()=>({x:0,y:0,ad:0,esc:1,let:1,estado:`oculto`,t:0,sopla:0})),x=!1,T=.69,te=26,E=null,D=null,O=0,k=[],A=e=>x?{x:(e-1)*6.3,y:e===1?7.6:6.4,e:.68}:{x:(e-1)*9.9,y:e===1?6.6:6.1,e:1},j=()=>x?5.9:7.1,M={p:new d,q:new y},ne=new d,N=new d,re=new c(`#6d7690`),ie=0;return{grupo:i,poner:(e,t,n)=>{k=t,T=h.poner(e,t,n)},entrar:e=>{x=e,D=E=null,O=0,v.forEach((e,t)=>{e.estado=`entra`,e.t=-t*.12,e.sopla=0,e.let=1,e.ad=156})},marcar:e=>{E=e},acompanar:(e,t,n)=>{te=e,D=t,O=n},acierto:e=>{v[e].sopla=1,v.forEach((t,n)=>{n!==e&&t.estado!==`oculto`&&(t.estado=`sale`,t.t=0)}),E=null},error:e=>{v[e].estado=`no`,v[e].t=0,D=E=null,O=0},salir:()=>{for(let e of v)e.estado=`oculto`;D=E=null,O=0},centro:(e,t)=>t.set(v[e].x,v[e].y,v[e].ad),tope:()=>A(1).y+Math.max(j()*T*.5,x?3.1:J)+.4,medio:()=>A(2).x+Math.max(j()*.5,J*A(2).e),enPantalla:(e,t,r,i)=>{for(let a=0;a<3;a++){let o=v[a];if(o.estado===`oculto`||o.estado===`sale`){i(a,0,0,0,0);continue}let s=Math.max(J*o.esc,j()/2);if(n.punto(ie+o.ad,o.x-s,o.y+s,ne).project(e),n.punto(ie+o.ad,o.x+s,o.y-s,N).project(e),ne.z>1||N.z>1){i(a,0,0,0,0);continue}let c=(ne.x+1)*.5*t,l=(N.x+1)*.5*t,u=(1-ne.y)*.5*r,d=(1-N.y)*.5*r;i(a,Math.min(c,l),Math.min(u,d),Math.abs(l-c),Math.abs(d-u))}},actualizar:(e,t,i,a)=>{ie=t;for(let o=0;o<3;o++){let s=v[o],c=ee[o];if(c.raiz.visible=c.letrero.visible=s.estado!==`oculto`,s.estado===`oculto`)continue;s.t+=e;let l=A(o),u=r?.4:1,d=0,f=1;if(s.estado===`entra`){let e=p.clamp(s.t/1.1,0,1),t=1-(1-e)**3;s.x=l.x*(.25+.75*t),s.y=l.y,s.ad=te+(1-t)*130,s.esc=l.e*(.35+.65*t),f=Math.min(1,e*3),e>=1&&(s.estado=`quieto`)}else if(s.estado===`sale`)s.x+=Math.sign(l.x||1)*16*e,s.y+=9*e,f=Math.max(0,1-s.t*2.2),f===0&&(s.estado=`oculto`);else{let t=1-Math.exp(-7*e);s.x+=(l.x-s.x)*t,s.y+=(l.y-s.y)*t,s.esc+=((D===o?1:l.e)-s.esc)*t,s.ad=te-(D===o?O:0),s.estado===`no`&&(d=Math.sin(s.t*12)*.16*Math.max(0,1-s.t/1.1)*u,s.t>1.2&&(s.estado=`quieto`))}let m=s.y+Math.sin(a*1.3+o*1.9)*.14*u,g=k.includes(o);n.marco(t+s.ad,M),ne.set(s.x,m,0).applyQuaternion(M.q).add(M.p),c.raiz.position.copy(ne),c.raiz.quaternion.copy(M.q),c.raiz.rotateZ(d),c.raiz.scale.setScalar(s.esc*(E===o?1.05:1));let _=g?.25:E===o?1.5:1;c.mAro.opacity=f*(g?.55:1),c.mHalo.uniforms.uColor.value.copy(c.tono).lerp(re,g?.8:0),c.mTela.uniforms.uColor.value.copy(c.mHalo.uniforms.uColor.value),c.mHalo.uniforms.uFuerza.value=f*_,c.mTela.uniforms.uFuerza.value=f*_,c.mTela.uniforms.uTiempo.value=a%100,s.sopla>0&&(s.sopla=Math.min(2,s.sopla+e/.35));let y=s.sopla>0?s.sopla-1:0;s.let+=((g?.9:E===o?1.08:1)-s.let)*(1-Math.exp(-10*e));let b=j(),x=b*T;c.letrero.visible=s.ad>1.5&&y<1,n.marco(t+s.ad-.7,M),c.letrero.position.set(s.x,m,0).applyQuaternion(M.q).add(M.p),c.letrero.quaternion.copy(i.quaternion),c.letrero.rotateZ(d+(g?-.06:0)),c.letrero.scale.setScalar(s.let*(s.estado===`entra`?s.esc/l.e:1)*(1+y*.9)),c.hoja.scale.set(b,x,1),c.equis.visible=g&&f>.5,c.equis.scale.setScalar(b*.26),c.equis.position.set(b*.46,x*.42,.03);let S=h.materiales[o];S.opacity=f*(1-y),S.depthTest=D!==null}},disponer:()=>{h.disponer();for(let e of a)e.dispose()}}}function Re(e,t,n){let i=new S(1,1);i.rotateX(-Math.PI/2);let a=new u({color:`#ffffff`,transparent:!0,opacity:0,depthWrite:!1,side:2,fog:!1,toneMapped:!1,blending:n?1:2}),o=new T(i,a,t);o.instanceMatrix.setUsage(A),o.frustumCulled=!1,o.renderOrder=7;let s=Array.from({length:t},()=>({x:0,y:0,ad:Math.random()*100-10,largo:4})),c=e=>{let t=-.25+Math.random()*(Math.PI+.5),n=7+Math.random()*11;e.x=Math.cos(t)*n*1.1,e.y=2.5+Math.sin(t)*n*.8,e.largo=3+Math.random()*7};s.forEach(c);let l={p:new d,q:new y},f=new d,p=new d,m=new r;return{malla:o,actualizar:(n,r,i,u)=>{if(a.opacity+=(u*.62-a.opacity)*(1-Math.exp(-5*n)),o.visible=a.opacity>.01,o.visible){for(let n=0;n<t;n++){let t=s[n];t.ad-=i*1.5,t.ad<-12&&(t.ad+=112,c(t)),e.marco(r+t.ad,l),f.set(t.x,t.y,0).applyQuaternion(l.q).add(l.p),o.setMatrixAt(n,m.compose(f,l.q,p.set(.05,1,t.largo*(.6+u))))}o.instanceMatrix.needsUpdate=!0}},disponer:()=>{i.dispose(),a.dispose(),o.dispose()}}}var ze=7.6,Be=36,Ve=56,He=15,Ue=2.6,We=60,Ge=1.5,Ke=5.5,qe=[`motor-kart`,`viento`,`impulso`,`pasa`,`monedas`,`arpa`,`aplausos`,`celebran-1`,`celebran-2`,`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Je=[`canica-1`,`canica-2`,`canica-3`,`canica-4`,`canica-5`],Ye={ciudad:[`rulo`,`bajada`,`tornillo`,`caracol`],nebulosa:[`tornillo`,`rulo`,`caracol`,`bajada`],orbita:[`caracol`,`tornillo`,`rulo`,`bajada`],bloques:[`bajada`,`rulo`,`caracol`,`tornillo`]},Xe={rulo:`¡Vuelta gigante!`,tornillo:`¡Remolino!`,caracol:`¡Espiral!`,bajada:`¡Bajada!`},Ze=[`goma`,`cuadrito`,`renglon`,`postal`];function Y(e,t){let{datos:n,avisos:r,calmado:i}=t,a=xe(t.paisaje.id),o=I(n.grado),l=a.tipo===`bloques`,f=de(e,{paisaje:a,calidad:t.calidad,alPerderse:r.alPerderse}),{escena:h,camara:g,renderer:_,sol:ee}=f;g.far=900,g.updateProjectionMatrix();let v=()=>{_.shadowMap.enabled=!1,ee.castShadow=!1};v();let x=f.alCambiarCalidad(v),C=h.fog;C.near=130,C.far=385,h.background=null;let w=ue({rumbo:()=>0,alto:()=>0}),T={...w,s:0,doblar:e=>e,sombra:w.sombra},te=pe(131+Math.floor(Math.random()*9973)),E=je(Math.floor(te()*1e6)+1),D=be(_,a,t.calidad);D.reflejo&&(h.environment=D.reflejo,h.environmentIntensity=l?.5:.9);let O=Fe(E,a,t.calidad),k=Le({trazado:E,aniso:t.calidad===`baja`?1:_.capabilities.getMaxAnisotropy(),calmado:i,dia:l}),A=Re(E,t.calidad===`baja`?18:36,l),j=fe(w,t.calidad),M=new b;M.add(j.puntos);let ne=Ce(t.vehiculo)?t.vehiculo:`flecha`,N=Ee({id:ne,camino:T,calidad:t.calidad,calmado:i,dia:l,piloto:!0}),re=Object.keys(Se).filter(e=>e!==ne).slice(0,t.calidad===`baja`?1:2),ie=Ze.filter(e=>e!==t.piloto),ae=re.map((e,r)=>({nave:Ee({id:e,camino:T,calidad:t.calidad,calmado:i,dia:l,piloto:!0}),amigo:ie[(r+n.id.length)%ie.length],d:3+r*2,x:r?6.2:-6.2,vx:0,fase:r*2.6,tPirueta:4+r*5}));h.add(D.grupo,O.grupo,k.grupo,A.malla,M,N.grupo,N.estela);for(let e of ae)h.add(e.nave.grupo,e.nave.estela);let oe=new S(6,6),P=new u({transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}),se=new s(oe,P);se.position.z=-.5,se.renderOrder=30,se.visible=!1,g.add(se),h.add(g);let F=le(),ce=null,me=null,ge=e=>{ce?.detener(),me?.detener(),ce=me=null,e&&(ce=F.bucle(`motor-kart`,.04),me=F.bucle(`viento`,.05))},_e=!0,ve=Promise.all([N.listo,N.poner(t.piloto),...ae.flatMap(e=>[e.nave.listo,e.nave.poner(e.amigo)]),F.cargar(qe).catch(()=>void 0)]).then(()=>void 0),R=`salida`,ye=0,z=0,B=We,V=0,we=We,Te=We,H=0,U=null,De=5,Oe=null,W=[],ke=0,Ae=0,G=0,K=0,q=Ge,Me=0,Ne=0,Pe=0,J=0,Y=0,Qe=0,$e=9,et=0,tt=1,nt=null,X=null,rt=null,it=0,Z=26,at=0,ot=!1,st=0,ct=!1,lt=0,ut=0,dt=[],ft=0,pt=0,mt=0,ht=Ge,gt=60,_t=0,vt=0,yt=0,bt=0,xt=0,St=!1,Q={p:new d,q:new y},Ct=new d,wt=new d,$=new d,Tt=new d,Et=new d,Dt=()=>g.aspect<1,Ot=()=>{let t=e.clientWidth||390,n=e.clientHeight||700;return(t<n?t*.31:Math.min(t*.22,n*.42))*f.nitidez()},kt=(e,t,n,r)=>E.punto(B+n,e,t,r),At=()=>{let e=Math.max(B+(ke===0?70:125),H+10);E.recortar(e),E.extender(e),O.rehacer(e);let t=Ye[a.id]??Ye.ciudad,n=i?`bajada`:t[ke%t.length],{s0:r,s1:s}=E.figura(n);U={tipo:n,s0:r,dicha:!1},H=s,Te=s+24,ke++;let c=[],l=te()*6,u=o===0?3.4:5.4;for(let e=B+46,t=0;e<s&&c.length<44;t++){let n=e>r-20,i=n?0:Math.sin(l+t*1.7)*u,a=n?0:Math.sin(l+(t+1)*1.7)*u;for(let t=0;t<5&&c.length<44;t++,e+=5.2)c.push({s:e,x:i+(a-i)*(t/9),y:1.7});e+=20}O.ponerFichas(c),O.ponerImpulsos([{s:r-14,x:0},{s:B+88,x:Math.sin(l+1.9)>0?5:-5},{s:s-26,x:te()>.5?4:-4}])},jt=()=>{we=B,R=`libre`,z=0,X=nt=rt=null,r.alCarril(null)};E.extender(130),At();let Mt=e=>{R=`portales`,z=0,X=nt=rt=null,W=e.probadas,it=0,Z=Dt()?21:26,k.poner(e.opciones,e.probadas,Ot()),k.acompanar(Z,null,0),k.entrar(Dt()),F.sonar(`pasa`,{volumen:.4,tono:1.2})||L.sonarCampanitaAro(),r.alPuente()},Nt=e=>{rt=null,X=nt=e,R=`cruce`,z=0,k.marcar(e),r.alCarril(e),r.alElegir(e),F.sonar(`impulso`,{volumen:.35})||L.sonarCambioCarril()},Pt=()=>Dt()&&(R===`portales`||R===`vuelve`)?3.6:ze,Ft=e=>{R!==`portales`||X!==null||W.includes(e)||(z<1.45?rt=e:Nt(e))},It=()=>{R!==`libre`&&R!==`anuncio`&&R!==`portales`||et>0||(et=1,Math.abs(Me)>.6&&(tt=Me>0?1:-1),N.pirueta(tt),L.sonarSaltoRampaRally())},Lt=()=>{R!==`libre`&&R!==`anuncio`||J<100||Y>.2||(J=0,Y=Ue,F.sonar(`impulso`,{volumen:.6})||L.sonarImpulsoNitro())},Rt=(e,t)=>{Pe++,J=Math.min(100,J+8),Qe=$e<1.2?Math.min(Je.length-1,Qe+1):0,$e=0,F.sonar(Je[Qe],{volumen:.42,lado:p.clamp(e/ze,-.6,.6)})||L.sonarColeccionableParamo(!0),Qe===Je.length-1&&(Qe=0),j.confeti(e,t,1,5,[`#fff6d8`,`#ffd45e`,`#ffffff`])},zt=n=>{ye+=n,z+=n,$e+=n,et=Math.max(0,et-n),Y=Math.max(0,Y-n);let a=Be;R===`salida`||R===`fin`?a=0:R===`portales`||R===`vuelve`?a=He:R===`cruce`?a=24:R===`anuncio`?a=27:R===`llega`?a=B<st?34:Math.sqrt(Math.max(0,22*(st+46-B))):Y>0&&(a=Ve),V+=(a-V)*(1-Math.exp(-(R===`llega`&&ct?7:Y>0?3.2:1.7)*n)),R===`salida`&&(V=0);let o=B,s=V*n;B+=s;let l=Ge;if(R===`libre`||R===`anuncio`||R===`portales`)G+=Ae*17*n;else if(R===`cruce`||R===`pasa`){k.centro(X??1,Tt);let e=R===`pasa`?it>Z+9?0:1:he(0,.85,z/1.05);G+=e>0?(Tt.x-G)*(1-Math.exp(-(4+7*e)*n)):(p.clamp(G,-4,4)-G)*(1-Math.exp(-3*n)),l=p.lerp(Ge,Tt.y-.4,e)}else G+=R===`vuelve`?(K*.5-G)*(1-Math.exp(-2*n)):(0-G)*(1-Math.exp(-2.4*n));R!==`cruce`&&R!==`pasa`&&(G=p.clamp(G,-Pt(),Pt()));let u=K,d=q;if(K+=(G-K)*(1-Math.exp(-7*n)),q+=(l-q)*(1-Math.exp(-(R===`cruce`||R===`pasa`&&it<Z+9?6:3.2)*n)),n>1e-5&&(Me+=((K-u)/n-Me)*(1-Math.exp(-10*n)),Ne+=((q-d)/n-Ne)*(1-Math.exp(-7*n))),O.actualizar(B,ye,+(Y>0)),R!==`salida`&&R!==`fin`&&(O.recoger(B,K,q,N.enPirueta?3.6:2.3,Rt),q<3&&O.pisaImpulso(B,K)&&(Y=Math.max(Y,1.3),F.sonar(`impulso`,{volumen:.5})||L.sonarImpulsoNitro()),O.cruzaAro(o,B)&&R!==`portales`&&F.sonar(`pasa`,{volumen:.16,tono:1.3+Math.random()*.2})),U&&!U.dicha&&B>U.s0-26&&(U.dicha=!0,t.alLetrero?.(Xe[U.tipo])),E.marco(B,Q),$.set(K,q,0).applyQuaternion(Q.q).add(Q.p),M.position.copy(Q.p),M.quaternion.copy(Q.q),N.actualizar(n,{sitio:$,giro:Q.q,vx:Me,vy:Ne,vel:V,turbo:Y>0}),O.naves[0].set(B%480,K,1-he(2,7,q),0),Vt(n),j.actualizar(n,s),A.actualizar(n,B,s,i?0:Y>0||R===`pasa`?1:R===`libre`?he(20,40,V)*.4:0),R===`libre`&&B>=Te){let e=r.pedirPregunta();e?(R=`anuncio`,z=0,De=e.segundos,Oe=e):(R=`llega`,z=0,ct=!1,st=B+210,O.ponerFichas([]),O.ponerImpulsos([]),O.ponerMeta(st))}else if(R===`anuncio`){if(z>=De&&Oe&&(z>De+6||!L.estaHablando())){let e=Oe;Oe=null,Mt(e)}}else if(R===`portales`){if(rt!==null&&z>=1.45)Nt(rt);else{let e=null,t=Dt()?3.2:5;for(let n=0;n<3;n++){if(W.includes(n))continue;k.centro(n,Tt);let r=Math.abs(K-p.clamp(Tt.x,-Pt(),Pt()));r<t&&(t=r,e=n)}e!==nt&&(nt=e,k.marcar(e),r.alCarril(e))}}else if(R===`cruce`&&X!==null){let e=Math.min(1,z/1.05);it=(Z-Ke)*he(.1,1,e),k.acompanar(Z,X,it),e>=1&&r.alCruzar(X)}else if(R===`pasa`&&X!==null){if(it+=(18+z*34)*n,k.acompanar(Z,X,it),!ot&&it>Z-.5){ot=!0,P.color.set(Ie[X]).lerp(new c(`#ffffff`),.45),P.opacity=i?.55:.8,Y=1.5,F.sonar(`impulso`,{volumen:.6}),k.centro(X,Tt);for(let e=0;e<4;e++){let t=e/4*Math.PI*2;j.confeti(Tt.x+Math.cos(t)*3.4,Tt.y+Math.sin(t)*3.4,3,9,[Ie[X],`#ffffff`,`#fff2b0`])}At()}it>Z+16&&(k.salir(),jt())}else if(R===`vuelve`)it=(Z-Ke)*(1-he(0,.95,z)),k.acompanar(Z,X,it),z>=1&&(R=`portales`,z=2,X=nt=null,it=0,k.acompanar(Z,null,0),r.alPuente());else if(R===`llega`){if(!ct&&B>=st){ct=!0;for(let e=0;e<6;e++)j.confeti((e-2.5)*3,6,8+e%3*3,14,[`#ffd23f`,...Ie,`#7ddc6f`]);F.sonar(`aplausos`,{volumen:.5})}if(ct&&V<1.2){R=`fin`,z=lt=0,N.celebrar();for(let e of ae)e.nave.celebrar();F.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.7}),L.sonarMisionCompleta(),r.alMeta()}}else R===`fin`&&(lt+=n,Math.random()<n*.6&&N.celebrar(),Math.random()<n*1.2&&j.confeti((Math.random()-.5)*14,7,6+Math.random()*8,14,[`#ffd23f`,...Ie,`#7ddc6f`]));if(P.opacity=Math.max(0,P.opacity-n*1.9),se.visible=P.opacity>.01,Ht(n),D.seguir(g),k.actualizar(n,B,g,ye),R===`portales`&&X===null&&dt.length>0)k.enPantalla(g,e.clientWidth,e.clientHeight,(e,t,n,r,i)=>{let a=dt[e];a&&(a.style.display=r>=48&&!W.includes(e)?`block`:`none`,a.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px)`,a.style.width=`${r.toFixed(1)}px`,a.style.height=`${i.toFixed(1)}px`)});else for(let e of dt)e&&(e.style.display=`none`);ce?.volumen(R===`fin`?Math.max(0,.05-lt*.03):.03+Math.min(1,V/50)*.05),ce?.tono(.75+Math.min(1.5,V/40)*.5),me?.volumen(.03+he(20,56,V)*.16),F.actualizar(),L.actualizarMusicaAmbiente(L.estaHablando(),+(R===`llega`),Y>0),xt+=n,xt>.12&&(xt=0,(R===`portales`||R===`cruce`)&&(ft=r.tapado()),r.alMarcador({turbo:Math.round(J),enTurbo:Y>0,gotas:Pe,tramo:R===`salida`?0:R===`libre`?Math.min(1,(B-we)/Math.max(1,Te-we))*.6:R===`anuncio`?.6+Math.min(.3,z/Math.max(1,De)*.3):.95,iman:!1,burbuja:!1}))},Bt={sitio:$,giro:Q.q,vx:0,vy:0,vel:0,turbo:!1},Vt=e=>{let t=R===`anuncio`||R===`portales`||R===`vuelve`;for(let n=0;n<ae.length;n++){let r=ae[n],i=n?1:-1,a=0,o=r.x;R===`salida`?(a=3+n*2,o=i*6.2):R===`libre`?(a=11+Math.sin(ye*.42+r.fase)*12,o=Math.sin(ye*.33+r.fase*1.7)*6.4):t?(a=5+n*3,o=i*7.8):R===`cruce`?(a=4+n*2.5,o=i*7.8):R===`pasa`?(a=7+n*3,o=i*7.2):(a=n?-8:-1.5,o=i*6.4),t||R===`cruce`?Math.abs(r.d)<9&&Math.abs(o-K)<4.5&&(o=i*Math.max(7.8,Math.abs(K)+4.5)):(Math.abs(r.d)<9&&Math.abs(o-K)<4.9&&(o=K+(r.x>=K?4.9:-4.9)),Math.abs(o)>8.2&&(o=K-Math.sign(o)*4.9));let s=ae[1-n];s&&Math.abs(r.d-s.d)<8&&Math.abs(o-s.x)<4.6&&(o=p.clamp(s.x+(r.x>=s.x?4.6:-4.6),-8.2,8.2));let c=t||R===`cruce`?-V*.85:-20,l=R===`libre`?.7:t?.95:1.1,u=p.clamp((a-r.d)*l,c,46);r.d+=u*e;let d=r.x;r.x+=p.clamp((o-r.x)*2.2,-9,9)*e,e>1e-5&&(r.vx+=((r.x-d)/e-r.vx)*(1-Math.exp(-8*e))),r.tPirueta-=e,r.tPirueta<0&&(r.tPirueta=7+Math.random()*8,R===`libre`&&r.nave.pirueta(r.vx>0?1:-1)),E.marco(B+r.d,Q),$.set(r.x,Ge+Math.sin(ye*1.7+n)*.1,0).applyQuaternion(Q.q).add(Q.p),Bt.sitio=$,Bt.giro=Q.q,Bt.vx=r.vx,Bt.vy=0,Bt.vel=Math.max(0,V+u),Bt.turbo=!t&&R!==`cruce`&&u>12,r.nave.actualizar(e,Bt),O.naves[n+1].set((B+r.d)%480,r.x,1,0)}},Ht=t=>{let n=Dt(),r=g.aspect>1.95,a=R===`portales`||R===`cruce`||R===`vuelve`;pt+=(+!!a-pt)*(1-Math.exp(-(a?2.6:2.4)*t));let o=pt*pt*(3-2*pt),s=R===`salida`||R===`fin`,c=p.lerp((n?68:60)+(Y>0&&!i?14:0),(n?61:r?33:38)+bt,o);gt+=(c-gt)*(1-Math.exp(-3.4*t)),Math.abs(g.fov-gt)>.03&&(g.fov=gt,g.updateProjectionMatrix());let l=p.lerp(n?.8:.7,X===null?n?.3:.2:.55,o);mt+=(K*l-mt)*(1-Math.exp(-6*t)),ht+=(q-ht)*(1-Math.exp(-4*t));let u=p.lerp(n?14.5:10.5,n?17:r?17.5:15,o),d=p.lerp(n?4.6:3.4,n?3.4:2.7,o),f=ht+d;if(kt(mt,f,-u,Ct),ut=R===`fin`||R===`llega`&&ct&&V<9?Math.min(1,ut+t/(i?.01:2.5)):0,ut>0){let e=p.lerp(Math.PI,.5,he(0,1,ut)),t=n?12.5:8.6;kt(K+Math.sin(e)*(n?8.5:5.8),p.lerp(f,q+2.1,he(0,1,ut)),Math.cos(e)*p.lerp(u,t,he(0,.6,ut)),Ct)}if(g.position.copy(Ct),E.marco(B+(s?0:3),Q),g.up.set(0,1,0).applyQuaternion(Q.q),a){let r=e.clientHeight||700,i=Math.max(ft+(n?26:12),r*(n?.3:.2)),a=Math.atan((1-2*i/r)*Math.tan(p.degToRad(g.fov*.5))),o=Math.atan((k.tope()-f)/(u+Z));_t+=(p.clamp(Math.tan(o-a),-.3,.22)-_t)*(1-Math.exp(-5*t))}let m=p.lerp(20,Z,o),h=p.lerp(ht+(n?1.2:1.5),f+_t*(u+m),o);kt(mt*(1-o*.75),h,m,wt),ut>0&&wt.lerp(kt(K,q+.7,0,$),he(0,.3,ut)),g.lookAt(wt),vt+=((i||s?0:N.ladeo*.22*(1-o))-vt)*(1-Math.exp(-5*t)),g.rotateZ(vt),g.updateMatrixWorld();let _=0;if(a){let e=k.medio(),n=k.tope()-3,r=kt(-e,n,Z,$).project(g).x,i=kt(e,n,Z,$).project(g).x,a=-.8-kt(K,q-.5,0,$).project(g).y,o=Math.tan(p.degToRad(g.fov*.5))*g.aspect;_=-Math.atan((r+i)/2*o),bt=p.clamp(bt+Math.max((i-r)/2-.95,a)*30*t,0,16)}else bt=Math.max(0,bt-8*t);if(yt+=(_-yt)*(1-Math.exp(-7*t)),Math.abs(yt)>5e-4&&(g.rotateY(yt),g.updateMatrixWorld()),ut===0){let e=-.52-kt(K,q,0,$).project(g).y;e>0&&!a&&(g.rotateX(-Math.atan(e*Math.tan(p.degToRad(g.fov*.5)))),g.updateMatrixWorld()),kt(K,q,0,$).project(g);let t=Math.abs($.x)-(n?.42:.66);if(t>0&&!a){Et.setFromMatrixColumn(g.matrixWorld,0);let e=Math.tan(p.degToRad(g.fov*.5))*g.aspect*u;g.position.addScaledVector(Et,Math.sign($.x)*t*e),g.updateMatrixWorld()}}};zt(1/60),f.iniciar(zt);let Ut=e=>{ge(e),e?L.iniciarMusicaAmbiente(`rally`):L.detenerMusicaAmbiente()},Wt=()=>{document.hidden?Ut(!1):_e&&R!==`fin`&&!St&&Ut(!0)};return document.addEventListener(`visibilitychange`,Wt),{lista:ve,escena:h,correr:()=>{R===`salida`&&(jt(),Y=1.1,L.sonarSalidaRally(!0))},arrastrar:t=>{(R===`libre`||R===`anuncio`||R===`portales`)&&(G=p.clamp(G+t*ze*2/(.56*Math.min(e.clientWidth||390,560)),-Pt(),Pt()))},girar:e=>{Ae=p.clamp(e,-1,1)},saltar:It,turbo:Lt,elegir:Ft,ponerBotones:e=>{dt=e},confirmar:()=>R!==`portales`||X!==null||nt===null?!1:(Ft(nt),!0),acierto:()=>{at++,J=Math.min(100,J+25),R=`pasa`,z=0,ot=!1,k.acierto(X??1),N.celebrar(),F.sonar(`arpa`,{volumen:.6})||L.sonarAciertoGota(),F.sonar(Math.random()<.5?`celebran-1`:`celebran-2`,{volumen:.4}),r.alCarril(null)},error:e=>{W=e.probadas,R=`vuelve`,z=0,k.error(X??0),k.poner(e.opciones,e.probadas,Ot()),N.animar(),r.alCarril(null),F.sonar(`pasa`,{volumen:.35,tono:.7})||L.sonarReboteSuaveRally()},pausar:e=>{St=e,f.pausar(e),ge(!e)},sonar:Ut,gotas:()=>Pe,fotos:()=>{N.celebrar();for(let e=0;e<24;e++)zt(1/60);let t=new m(40,g.aspect,.1,900),n=g.aspect<1?1.5/g.aspect:1;kt(K+4.6*n,q+1.9+.5*n,7.4*n,t.position),E.marco(B,Q),t.up.set(0,1,0).applyQuaternion(Q.q),t.lookAt(kt(K,q+.7,0,$));let r=f.copiar(560,270,t),i=e.clientWidth||390,a=e.clientHeight||700;return{carroYAmigo:r,vidrio:f.copiar(48,Math.max(24,Math.round(48*a/i)))}},adelantar:e=>{for(let t=0;t<e*60;t++)zt(1/60)},estado:()=>({fase:R,x:K,y:q,s:B,vel:V,carga:J,turbo:Y>0,fichas:Pe,reunidos:at,marcada:nt,tramos:ke,figura:U?.tipo,s0:U?.s0,calidad:f.calidad(),dibujos:_.info.render.calls,triangulos:_.info.render.triangles}),disponer:()=>{_e=!1,document.removeEventListener(`visibilitychange`,Wt),Ut(!1),F.disponer(),x(),N.disponer();for(let e of ae)e.nave.disponer();k.disponer(),A.disponer(),j.disponer(),O.disponer(),D.disponer(),w.sombra.dispose(),oe.dispose(),P.dispose(),f.disponer()}}}var Qe=j(),$e=ce({motor:`carrera_naves`,marca:`naves`,llave:`cuaderno_goma_naves_v1`,paisajes:B,paisajeInicial:e=>e===`valle_rio`?`orbita`:e===`bosque_montana`?`nebulosa`:e===`escuela`?`bloques`:`ciudad`,crear:Y,preguntas:e=>e,vehiculos:{titulo:`Escoge tu nave`,lista:Object.keys(Se).map(e=>({id:e,nombre:Se[e].nombre,imagen:`/texturas/naves/nave-${e}.webp`}))},acciones:{confirmar:{texto:`Cruzar`,Icono:se,color:`#1c6dd0`},saltar:{texto:`Pirueta`,Icono:i,color:`#8a4fd3`},turbo:{texto:`Turbo`,Icono:F,color:`#c74a06`}},Icono:({className:e=`h-6 w-6`})=>(0,Qe.jsxs)(`svg`,{viewBox:`0 0 28 28`,className:e,"aria-hidden":`true`,children:[(0,Qe.jsx)(`circle`,{cx:`14`,cy:`14`,r:`11`,fill:`#ffc21f`,stroke:`#a65a08`,strokeWidth:`2.1`}),(0,Qe.jsx)(`path`,{d:`M15.6 5.8 L8.6 15.2 H13.2 L12.2 22.2 L19.4 12.6 H14.7 Z`,fill:`#fff8dc`,stroke:`#a65a08`,strokeWidth:`1.5`,strokeLinejoin:`round`})]}),textos:{titulo:`Carrera de naves`,lugar:`Escoge el mundo`,empezar:`¡A volar!`,preparando:`Encendiendo las naves…`,dedo:`Desliza el dedo para mover la nave y toca Pirueta`,teclado:`Muévete con las flechas y haz piruetas con la barra de espacio`,toca:`Toca el portal con tu respuesta.`,otroPaisaje:`Otro mundo`,llegada:`¡Llegaste!`,foto:`Tu amigo celebra en su nave`,premio:[`portal`,`portales`],reunio:e=>e===1?`Cruzaste 1 portal`:`Cruzaste ${e} portales`,recurso:[`luz`,`luces`]}});export{$e as MotorNaves};