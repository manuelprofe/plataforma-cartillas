import{t as e}from"./decoradoRally-B3RgwJw9.js";import{Ft as t,G as n,Ht as r,Rt as i,Tn as a,Tt as o,Y as s,fn as c,mn as l,sr as u}from"./index-DhILfrIp.js";var d=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,f=`uniform sampler2D mapa; uniform float listo; uniform vec3 niebla; uniform vec3 cielo; uniform vec3 tinte; varying vec2 vUv;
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
  }`;function p(e,i,p,m=`#ffffff`){let h=Math.PI*2*i/4/(970/413),g={mapa:{value:null},listo:{value:0},niebla:{value:new n(e.colores.niebla)},cielo:{value:new n(e.colores.cielo)},tinte:{value:new n(m)}},_=new s(i,i,h,48,1,!0),v=new l({uniforms:g,vertexShader:d,fragmentShader:f,side:1,depthWrite:!1}),y=new t(_,v);y.position.y=p+h*.2,y.rotation.y=Math.PI/4,y.renderOrder=-10,y.frustumCulled=!1;let b=!0;return new a().load(u(`/texturas/rally/${e.id}.webp`),e=>{if(!b)return e.dispose();e.colorSpace=c,e.wrapS=r,e.generateMipmaps=!1,e.minFilter=o,g.mapa.value=e,g.listo.value=1}),{malla:y,disponer:()=>{b=!1,g.mapa.value?.dispose(),_.dispose(),v.dispose()}}}function m(n,r){let a=!0,o=new i({vertexColors:!0,side:2});return e().then(e=>{if(a)for(let[i,a,s,c,l]of r){let r=e.get(i);if(!r)continue;let u=new t(r,o);u.position.set(a,0,s),u.rotation.y=l??a*1.7+s,u.scale.setScalar(c),n.add(u)}},()=>{}),()=>{a=!1,o.dispose()}}export{m as n,p as t};