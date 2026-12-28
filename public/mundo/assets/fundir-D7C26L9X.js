import{En as e,Ft as t,K as n,L as r,Mn as i,Pt as a,R as o,ar as s,dn as c,lr as l}from"./index-B_5fLIrw.js";var u=s(`door-open`,[[`path`,{d:`M11 20H2`,key:`nlcfvz`}],[`path`,{d:`M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z`,key:`au4z13`}],[`path`,{d:`M11 4H8a2 2 0 0 0-2 2v14`,key:`74r1mk`}],[`path`,{d:`M14 12h.01`,key:`1jfl7z`}],[`path`,{d:`M22 20h-3`,key:`vhrsz`}]]),d=new e;function f(e,t){let n=d.load(l(e));return n.wrapS=n.wrapT=c,n.anisotropy=t,n}function p(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey();return e.customProgramCacheKey=()=>`${a}-grano-${n}-${r}`,e.onBeforeCompile=(a,o)=>{i.call(e,a,o),a.uniforms.tGrano={value:t},a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGranoP;
varying vec3 vGranoN;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 pGrano = vec4(transformed, 1.0);
vec3 nGrano = objectNormal;
#ifdef USE_INSTANCING
  pGrano = instanceMatrix * pGrano;
  nGrano = mat3(instanceMatrix) * nGrano;
#endif
vGranoP = (modelMatrix * pGrano).xyz;
vGranoN = mat3(modelMatrix) * nGrano;`),a.fragmentShader=a.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tGrano;
varying vec3 vGranoP;
varying vec3 vGranoN;`).replace(`#include <roughnessmap_fragment>`,`vec3 wG = pow(abs(normalize(vGranoN)), vec3(4.0));
wG /= wG.x + wG.y + wG.z;
vec3 gG = texture2D(tGrano, vGranoP.zy * ${n.toFixed(3)}).rgb * wG.x + texture2D(tGrano, vGranoP.xz * ${n.toFixed(3)}).rgb * wG.y + texture2D(tGrano, vGranoP.xy * ${n.toFixed(3)}).rgb * wG.z;
float mG = dot(textureLod(tGrano, vec2(0.5), 12.0).rgb, vec3(0.299, 0.587, 0.114));
diffuseColor.rgb *= clamp(1.0 + (dot(gG, vec3(0.299, 0.587, 0.114)) / max(mG, 0.04) - 1.0) * ${r.toFixed(3)}, 0.35, 1.7);
#include <roughnessmap_fragment>`)},e}function m(e){let t=0,n=0;for(let{geo:r}of e)t+=r.attributes.position.count,n+=r.index?r.index.count:r.attributes.position.count;let s=new Float32Array(t*3),c=new Float32Array(t*3),l=new Float32Array(t*3),u=new Uint32Array(n),d=new i,f=new a,p=0,m=0;for(let{geo:t,m:n,color:r}of e){let e=t.attributes.position,i=t.attributes.normal,a=t.attributes.color;f.getNormalMatrix(n);for(let t=0;t<e.count;t++)d.fromBufferAttribute(e,t).applyMatrix4(n).toArray(s,(p+t)*3),d.fromBufferAttribute(i,t).applyMatrix3(f).normalize().toArray(c,(p+t)*3),d.set(1,1,1),a&&d.fromBufferAttribute(a,t),r&&d.set(d.x*r.r,d.y*r.g,d.z*r.b),d.toArray(l,(p+t)*3);if(t.index)for(let e=0;e<t.index.count;e++)u[m++]=t.index.getX(e)+p;else for(let t=0;t<e.count;t++)u[m++]=p+t;p+=e.count}let h=new o;return h.setAttribute(`position`,new r(s,3)),h.setAttribute(`normal`,new r(c,3)),h.setAttribute(`color`,new r(l,3)),h.setIndex(new r(u,1)),h.computeBoundingSphere(),h}function h(e,r){return!e||!e.visible?[]:Array.from({length:e.count},(i,a)=>{let o=new t;e.getMatrixAt(a,o),r&&o.premultiply(r);let s;return e.instanceColor&&e.getColorAt(a,s=new n),{geo:e.geometry,m:o,color:s}})}export{u as a,p as i,h as n,f as r,m as t};