import{t as e}from"./decoradoRally-PD3HnaWk.js";import{Bt as t,Cn as n,Ct as r,It as i,Nt as a,U as o,fn as s,q as c,sr as l,un as u}from"./index-BunAl7Y5.js";var d=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,f=`uniform sampler2D mapa; uniform float listo; uniform vec3 niebla; uniform vec3 cielo; uniform vec3 tinte; varying vec2 vUv;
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
  }`;function p(e,i,p,m=`#ffffff`){let h=Math.PI*2*i/4/(970/413),g={mapa:{value:null},listo:{value:0},niebla:{value:new o(e.colores.niebla)},cielo:{value:new o(e.colores.cielo)},tinte:{value:new o(m)}},_=new c(i,i,h,48,1,!0),v=new s({uniforms:g,vertexShader:d,fragmentShader:f,side:1,depthWrite:!1}),y=new a(_,v);y.position.y=p+h*.2,y.rotation.y=Math.PI/4,y.renderOrder=-10,y.frustumCulled=!1;let b=!0;return new n().load(l(`/texturas/rally/${e.id}.webp`),e=>{if(!b)return e.dispose();e.colorSpace=u,e.wrapS=t,e.generateMipmaps=!1,e.minFilter=r,g.mapa.value=e,g.listo.value=1}),{malla:y,disponer:()=>{b=!1,g.mapa.value?.dispose(),_.dispose(),v.dispose()}}}function m(t,n){let r=!0,o=new i({vertexColors:!0,side:2});return e().then(e=>{if(r)for(let[r,i,s,c,l]of n){let n=e.get(r);if(!n)continue;let u=new a(n,o);u.position.set(i,0,s),u.rotation.y=l??i*1.7+s,u.scale.setScalar(c),t.add(u)}},()=>{}),()=>{r=!1,o.dispose()}}export{m as n,p as t};