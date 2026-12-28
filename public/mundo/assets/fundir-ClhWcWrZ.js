import{An as e,I as t,L as n,Mt as r,Nt as i,W as a,ar as o,ln as s,lr as c,wn as l}from"./index-BVFPKKSq.js";var u=o(`door-open`,[[`path`,{d:`M11 20H2`,key:`nlcfvz`}],[`path`,{d:`M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z`,key:`au4z13`}],[`path`,{d:`M11 4H8a2 2 0 0 0-2 2v14`,key:`74r1mk`}],[`path`,{d:`M14 12h.01`,key:`1jfl7z`}],[`path`,{d:`M22 20h-3`,key:`vhrsz`}]]),d=new l;function f(e,t){let n=d.load(c(e));return n.wrapS=n.wrapT=s,n.anisotropy=t,n}function p(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey();return e.customProgramCacheKey=()=>`${a}-grano-${n}-${r}`,e.onBeforeCompile=(a,o)=>{i.call(e,a,o),a.uniforms.tGrano={value:t},a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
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
#include <roughnessmap_fragment>`)},e}function m(i){let a=0,o=0;for(let{geo:e}of i)a+=e.attributes.position.count,o+=e.index?e.index.count:e.attributes.position.count;let s=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array(a*3),u=new Uint32Array(o),d=new e,f=new r,p=0,m=0;for(let{geo:e,m:t,color:n}of i){let r=e.attributes.position,i=e.attributes.normal,a=e.attributes.color;f.getNormalMatrix(t);for(let e=0;e<r.count;e++)d.fromBufferAttribute(r,e).applyMatrix4(t).toArray(s,(p+e)*3),d.fromBufferAttribute(i,e).applyMatrix3(f).normalize().toArray(c,(p+e)*3),d.set(1,1,1),a&&d.fromBufferAttribute(a,e),n&&d.set(d.x*n.r,d.y*n.g,d.z*n.b),d.toArray(l,(p+e)*3);if(e.index)for(let t=0;t<e.index.count;t++)u[m++]=e.index.getX(t)+p;else for(let e=0;e<r.count;e++)u[m++]=p+e;p+=r.count}let h=new n;return h.setAttribute(`position`,new t(s,3)),h.setAttribute(`normal`,new t(c,3)),h.setAttribute(`color`,new t(l,3)),h.setIndex(new t(u,1)),h.computeBoundingSphere(),h}function h(e,t){return!e||!e.visible?[]:Array.from({length:e.count},(n,r)=>{let o=new i;e.getMatrixAt(r,o),t&&o.premultiply(t);let s;return e.instanceColor&&e.getColorAt(r,s=new a),{geo:e.geometry,m:o,color:s}})}export{u as a,p as i,h as n,f as r,m as t};