import{G as e,L as t,Nt as n,Pt as r,R as i,Tn as a,jn as o,rr as s,sr as c,un as l}from"./index-DhILfrIp.js";var u=s(`door-open`,[[`path`,{d:`M11 20H2`,key:`nlcfvz`}],[`path`,{d:`M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z`,key:`au4z13`}],[`path`,{d:`M11 4H8a2 2 0 0 0-2 2v14`,key:`74r1mk`}],[`path`,{d:`M14 12h.01`,key:`1jfl7z`}],[`path`,{d:`M22 20h-3`,key:`vhrsz`}]]),d=new a;function f(e,t){let n=d.load(c(e));return n.wrapS=n.wrapT=l,n.anisotropy=t,n}function p(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey();return e.customProgramCacheKey=()=>`${a}-grano-${n}-${r}`,e.onBeforeCompile=(a,o)=>{i.call(e,a,o),a.uniforms.tGrano={value:t},a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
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
#include <roughnessmap_fragment>`)},e}function m(e){let r=0,a=0;for(let{geo:t}of e)r+=t.attributes.position.count,a+=t.index?t.index.count:t.attributes.position.count;let s=new Float32Array(r*3),c=new Float32Array(r*3),l=new Float32Array(r*3),u=new Uint32Array(a),d=new o,f=new n,p=0,m=0;for(let{geo:t,m:n,color:r}of e){let e=t.attributes.position,i=t.attributes.normal,a=t.attributes.color;f.getNormalMatrix(n);for(let t=0;t<e.count;t++)d.fromBufferAttribute(e,t).applyMatrix4(n).toArray(s,(p+t)*3),d.fromBufferAttribute(i,t).applyMatrix3(f).normalize().toArray(c,(p+t)*3),d.set(1,1,1),a&&d.fromBufferAttribute(a,t),r&&d.set(d.x*r.r,d.y*r.g,d.z*r.b),d.toArray(l,(p+t)*3);if(t.index)for(let e=0;e<t.index.count;e++)u[m++]=t.index.getX(e)+p;else for(let t=0;t<e.count;t++)u[m++]=p+t;p+=e.count}let h=new i;return h.setAttribute(`position`,new t(s,3)),h.setAttribute(`normal`,new t(c,3)),h.setAttribute(`color`,new t(l,3)),h.setIndex(new t(u,1)),h.computeBoundingSphere(),h}function h(t,n){return!t||!t.visible?[]:Array.from({length:t.count},(i,a)=>{let o=new r;t.getMatrixAt(a,o),n&&o.premultiply(n);let s;return t.instanceColor&&t.getColorAt(a,s=new e),{geo:t.geometry,m:o,color:s}})}export{u as a,p as i,h as n,f as r,m as t};