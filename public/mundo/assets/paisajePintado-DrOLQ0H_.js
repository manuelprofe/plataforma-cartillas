import{t as e}from"./decoradoRally-C-AgmbLE.js";import{En as t,Et as n,It as r,K as i,Ut as a,X as o,hn as s,lr as c,pn as l,zt as u}from"./index-DbyjQJwZ.js";var d=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,f=`uniform sampler2D mapa; uniform float listo; uniform vec3 niebla; uniform vec3 cielo; uniform vec3 tinte; varying vec2 vUv;
  void main(){
    vec3 bruma = niebla;
    #if defined( TONE_MAPPING )
      bruma = toneMapping(niebla);
    #endif
    vec3 liso = mix(bruma, cielo, smoothstep(.34,.72,vUv.y));
    vec3 c = mix(liso, texture2D(mapa, vec2(vUv.x*4., vUv.y)).rgb * tinte, listo);
    c = mix(bruma, c, smoothstep(.2,.31,vUv.y));
    c = mix(c, cielo, smoothstep(.86,1.,vUv.y));
    gl_FragColor = vec4(c,1.);
    #include <colorspace_fragment>
  }`;function p(e,u,p,m=`#ffffff`){let h=Math.PI*2*u/4/(970/413),g={mapa:{value:null},listo:{value:0},niebla:{value:new i(e.colores.niebla)},cielo:{value:new i(e.colores.cielo)},tinte:{value:new i(m)}},_=new o(u,u,h,48,1,!0),v=new s({uniforms:g,vertexShader:d,fragmentShader:f,side:1,depthWrite:!1}),y=new r(_,v);y.position.y=p+h*.2,y.rotation.y=Math.PI/4,y.renderOrder=-10,y.frustumCulled=!1;let b=!0;return new t().load(c(`/texturas/rally/${e.id}.webp`),e=>{if(!b)return e.dispose();e.colorSpace=l,e.wrapS=a,e.generateMipmaps=!1,e.minFilter=n,g.mapa.value=e,g.listo.value=1}),{malla:y,disponer:()=>{b=!1,g.mapa.value?.dispose(),_.dispose(),v.dispose()}}}function m(t,n){let i=!0,a=new u({vertexColors:!0,side:2});return e().then(e=>{if(i)for(let[i,o,s,c,l]of n){let n=e.get(i);if(!n)continue;let u=new r(n,a);u.position.set(o,0,s),u.rotation.y=l??o*1.7+s,u.scale.setScalar(c),t.add(u)}},()=>{}),()=>{i=!1,a.dispose()}}export{m as n,p as t};