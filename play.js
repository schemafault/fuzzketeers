/* Copyright 2026 Fuzzketeers. All rights reserved. Includes three.js, under the MIT licence in three-licence.txt. */
(()=>{var Wt=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Hd=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function zr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Nn(i,e,t){return Math.max(e,Math.min(t,i))}function I0(i,e){return(i%e+e)%e}function La(i,e,t){return(1-t)*i+t*e}function wr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function L0(){let i=No("canvas");return i.style.display="block",i}function Po(i){i in bu||(bu[i]=!0,console.warn(i))}function D0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function U0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function k0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Zs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Fa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Ja(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function K0(i,e,t,n,s,r,a,o){let l;if(e.side===zn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Qn,o),l===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vo);return c<t.near||c>t.far?null:{distance:c,point:vo.clone(),object:i}}function yo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,po),i.getVertexPosition(l,mo),i.getVertexPosition(c,go);let h=K0(i,e,t,n,po,mo,go,ku);if(h){let u=new $;fs.getBarycoord(ku,po,mo,go,u),s&&(h.uv=fs.getInterpolatedAttribute(s,o,l,c,u,new Rt)),r&&(h.uv1=fs.getInterpolatedAttribute(r,o,l,c,u,new Rt)),a&&(h.normal=fs.getInterpolatedAttribute(a,o,l,c,u,new $),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new $,materialIndex:0};fs.getNormal(po,mo,go,f.normal),h.face=f,h.barycoord=u}return h}function ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=ir(i[t]);for(let s in n)e[s]=n[s]}return e}function Z0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}function Ah(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function tp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let v=u[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function Ng(i,e,t,n,s,r,a){let o=new At(0),l=r===!0?0:1,c,h,u=null,f=0,m=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?t:e).get(_)),_}function v(w){let _=!1,A=g(w);A===null?p(o,l):A&&A.isColor&&(p(A,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(w,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===jo)?(h===void 0&&(h=new Ot(new Ur(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ir(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ls.copy(_.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(ls)),h.material.toneMapped=kt.getTransfer(A.colorSpace)!==qt,(u!==A||f!==A.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,m=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ot(new Wo(2,2),new nn({name:"BackgroundMaterial",uniforms:ir(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=kt.getTransfer(A.colorSpace)!==qt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,m=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,_){w.getRGB(bo,wh(i)),n.buffers.color.setClear(bo.r,bo.g,bo.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(w,_=1){o.set(w),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:v,addToRenderList:d}}function Fg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,M,W,K,z){let Q=!1,F=u(K,W,M);r!==F&&(r=F,c(r.object)),Q=m(y,K,W,z),Q&&g(y,K,W,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,A(y,M,W,K),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,M,W){let K=W.wireframe===!0,z=n[y.id];z===void 0&&(z={},n[y.id]=z);let Q=z[M.id];Q===void 0&&(Q={},z[M.id]=Q);let F=Q[K];return F===void 0&&(F=f(l()),Q[K]=F),F}function f(y){let M=[],W=[],K=[];for(let z=0;z<t;z++)M[z]=0,W[z]=0,K[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:W,attributeDivisors:K,object:y,attributes:{},index:null}}function m(y,M,W,K){let z=r.attributes,Q=M.attributes,F=0,J=W.getAttributes();for(let L in J)if(J[L].location>=0){let q=z[L],se=Q[L];if(se===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),q===void 0||q.attribute!==se||se&&q.data!==se.data)return!0;F++}return r.attributesNum!==F||r.index!==K}function g(y,M,W,K){let z={},Q=M.attributes,F=0,J=W.getAttributes();for(let L in J)if(J[L].location>=0){let q=Q[L];q===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));let se={};se.attribute=q,q&&q.data&&(se.data=q.data),z[L]=se,F++}r.attributes=z,r.attributesNum=F,r.index=K}function v(){let y=r.newAttributes;for(let M=0,W=y.length;M<W;M++)y[M]=0}function d(y){p(y,0)}function p(y,M){let W=r.newAttributes,K=r.enabledAttributes,z=r.attributeDivisors;W[y]=1,K[y]===0&&(i.enableVertexAttribArray(y),K[y]=1),z[y]!==M&&(i.vertexAttribDivisor(y,M),z[y]=M)}function w(){let y=r.newAttributes,M=r.enabledAttributes;for(let W=0,K=M.length;W<K;W++)M[W]!==y[W]&&(i.disableVertexAttribArray(W),M[W]=0)}function _(y,M,W,K,z,Q,F){F===!0?i.vertexAttribIPointer(y,M,W,z,Q):i.vertexAttribPointer(y,M,W,K,z,Q)}function A(y,M,W,K){v();let z=K.attributes,Q=W.getAttributes(),F=M.defaultAttributeValues;for(let J in Q){let L=Q[J];if(L.location>=0){let P=z[J];if(P===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(P=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(P=y.instanceColor)),P!==void 0){let q=P.normalized,se=P.itemSize,Ce=e.get(P);if(Ce===void 0)continue;let De=Ce.buffer,U=Ce.type,H=Ce.bytesPerElement,j=U===i.INT||U===i.UNSIGNED_INT||P.gpuType===Sc;if(P.isInterleavedBufferAttribute){let te=P.data,xe=te.stride,_e=P.offset;if(te.isInstancedInterleavedBuffer){for(let he=0;he<L.locationSize;he++)p(L.location+he,te.meshPerAttribute);y.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<L.locationSize;he++)d(L.location+he);i.bindBuffer(i.ARRAY_BUFFER,De);for(let he=0;he<L.locationSize;he++)_(L.location+he,se/L.locationSize,U,q,xe*H,(_e+se/L.locationSize*he)*H,j)}else{if(P.isInstancedBufferAttribute){for(let te=0;te<L.locationSize;te++)p(L.location+te,P.meshPerAttribute);y.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let te=0;te<L.locationSize;te++)d(L.location+te);i.bindBuffer(i.ARRAY_BUFFER,De);for(let te=0;te<L.locationSize;te++)_(L.location+te,se/L.locationSize,U,q,se*H,se/L.locationSize*te*H,j)}}else if(F!==void 0){let q=F[J];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(L.location,q);break;case 3:i.vertexAttrib3fv(L.location,q);break;case 4:i.vertexAttrib4fv(L.location,q);break;default:i.vertexAttrib1fv(L.location,q)}}}}w()}function E(){C();for(let y in n){let M=n[y];for(let W in M){let K=M[W];for(let z in K)h(K[z].object),delete K[z];delete M[W]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let M=n[y.id];for(let W in M){let K=M[W];for(let z in K)h(K[z].object),delete K[z];delete M[W]}delete n[y.id]}function T(y){for(let M in n){let W=n[M];if(W[y.id]===void 0)continue;let K=W[y.id];for(let z in K)h(K[z].object),delete K[z];delete W[y.id]}}function C(){k(),a=!0,r!==s&&(r=s,c(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:k,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:d,disableUnusedAttributes:w}}function zg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function l(c,h,u,f){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];for(let v=0;v<f.length;v++)t.update(g,n,f[v])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==ui&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==hi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ii&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let T=e.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:A,vertexTextures:E,maxSamples:b}}function Og(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pi,o=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let w=r?0:n,_=w*4,A=p.clippingState||null;l.value=A,A=h(g,f,_,m);for(let E=0;E!==_;++E)A[E]=t[E];p.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,g){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=l.value,g!==!0||d===null){let p=m+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(d===null||d.length<p)&&(d=new Float32Array(p));for(let _=0,A=m;_!==v;++_,A+=4)a.copy(u[_]).applyMatrix4(w,o),a.normal.toArray(d,A),d[A+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function Vg(i){let e=new WeakMap;function t(a,o){return o===gl?a.mapping=js:o===xl&&(a.mapping=Qs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===gl||o===xl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ql(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Hg(i){let e=[],t=[],n=[],s=i,r=i-qs+1+zu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-qs?l=zu[a-i+qs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,d=2,p=1,w=new Float32Array(v*g*m),_=new Float32Array(d*g*m),A=new Float32Array(p*g*m);for(let b=0;b<m;b++){let T=b%3*2/3-1,C=b>2?0:-1,k=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];w.set(k,v*g*b),_.set(f,d*g*b);let y=[b,b,b,b,b,b];A.set(y,p*g*b)}let E=new tn;E.setAttribute("position",new yt(w,v)),E.setAttribute("uv",new yt(_,d)),E.setAttribute("faceIndex",new yt(A,p)),e.push(E),s>qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vu(i,e,t){let n=new Cn(i,e,t);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Gg(i,e,t){let n=new Float32Array(ds),s=new $(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Hu(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Gu(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===gl||l===xl,h=l===js||l===Qs;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Xo(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Xo(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Xg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qg(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let d=0,p=v.length;d<p;d++)e.remove(v[d])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let v=m[g];for(let d=0,p=v.length;d<p;d++)e.update(v[d],i.ARRAY_BUFFER)}}function c(u){let f=[],m=u.index,g=u.attributes.position,v=0;if(m!==null){let w=m.array;v=m.version;for(let _=0,A=w.length;_<A;_+=3){let E=w[_+0],b=w[_+1],T=w[_+2];f.push(E,b,b,T,T,E)}}else if(g!==void 0){let w=g.array;v=g.version;for(let _=0,A=w.length/3-1;_<A;_+=3){let E=_+0,b=_+1,T=_+2;f.push(E,b,b,T,T,E)}}else return;let d=new(Mh(f)?Ho:Vo)(f,1);d.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,d)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Yg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),t.update(m,n,g))}function h(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let d=0;for(let p=0;p<g;p++)d+=m[p];t.update(d,n,1)}function u(f,m,g,v){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f.length;p++)c(f[p]/a,m[p],v[p]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=m[w];for(let w=0;w<v.length;w++)t.update(p,n,v[w])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zg(i,e,t){let n=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let k=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let A=o.attributes.position.count*_,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let b=new Float32Array(A*E*4*u),T=new zo(b,A,E,u);T.type=Ii,T.needsUpdate=!0;let C=_*4;for(let y=0;y<u;y++){let M=d[y],W=p[y],K=w[y],z=A*E*4*y;for(let Q=0;Q<M.count;Q++){let F=Q*C;m===!0&&(s.fromBufferAttribute(M,Q),b[z+F+0]=s.x,b[z+F+1]=s.y,b[z+F+2]=s.z,b[z+F+3]=0),g===!0&&(s.fromBufferAttribute(W,Q),b[z+F+4]=s.x,b[z+F+5]=s.y,b[z+F+6]=s.z,b[z+F+7]=0),v===!0&&(s.fromBufferAttribute(K,Q),b[z+F+8]=s.x,b[z+F+9]=s.y,b[z+F+10]=s.z,b[z+F+11]=K.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Rt(A,E)},n.set(o,f),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}function ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ta(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function t1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),an(t,n)}}function n1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Ku.set(n),i.uniformMatrix3fv(this.addr,!1,Ku),an(t,n)}}function i1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),an(t,n)}}function s1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function l1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function f1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wu.compareFunction=ea,r=Wu):r=Th,t.setTexture2D(e||r,s)}function d1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ch,s)}function p1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rh,s)}function m1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Eh,s)}function g1(i){switch(i){case 5126:return $g;case 35664:return jg;case 35665:return Qg;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return l1;case 36294:return c1;case 36295:return u1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}function x1(i,e){i.uniform1fv(this.addr,e)}function v1(i,e){let t=ar(e,this.size,2);i.uniform2fv(this.addr,t)}function y1(i,e){let t=ar(e,this.size,3);i.uniform3fv(this.addr,t)}function _1(i,e){let t=ar(e,this.size,4);i.uniform4fv(this.addr,t)}function b1(i,e){let t=ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M1(i,e){let t=ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S1(i,e){let t=ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w1(i,e){i.uniform1iv(this.addr,e)}function A1(i,e){i.uniform2iv(this.addr,e)}function T1(i,e){i.uniform3iv(this.addr,e)}function E1(i,e){i.uniform4iv(this.addr,e)}function C1(i,e){i.uniform1uiv(this.addr,e)}function R1(i,e){i.uniform2uiv(this.addr,e)}function P1(i,e){i.uniform3uiv(this.addr,e)}function I1(i,e){i.uniform4uiv(this.addr,e)}function L1(i,e,t){let n=this.cache,s=e.length,r=ta(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Th,r[a])}function D1(i,e,t){let n=this.cache,s=e.length,r=ta(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ch,r[a])}function U1(i,e,t){let n=this.cache,s=e.length,r=ta(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rh,r[a])}function k1(i,e,t){let n=this.cache,s=e.length,r=ta(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Eh,r[a])}function N1(i){switch(i){case 5126:return x1;case 35664:return v1;case 35665:return y1;case 35666:return _1;case 35674:return b1;case 35675:return M1;case 35676:return S1;case 5124:case 35670:return w1;case 35667:case 35671:return A1;case 35668:case 35672:return T1;case 35669:case 35673:return E1;case 5125:return C1;case 36294:return R1;case 36295:return P1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return k1}}function Ju(i,e){i.seq.push(e),i.map[e.id]=e}function F1(i,e,t){let n=i.name,s=n.length;for(rl.lastIndex=0;;){let r=rl.exec(n),a=rl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ju(t,c===void 0?new ec(o,i,e):new tc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new nc(o),Ju(t,u)),t=u}}}function $u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function O1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function V1(i){let e=kt.getPrimaries(kt.workingColorSpace),t=kt.getPrimaries(i),n;switch(e===t?n="":e===Uo&&t===Do?n="LinearDisplayP3ToLinearSRGB":e===Do&&t===Uo&&(n="LinearSRGBToLinearDisplayP3"),i){case Gn:case Qo:return[n,"LinearTransferOETF"];case Mn:case Rc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+O1(i.getShaderSource(e),a)}else return s}function H1(i,e){let t=V1(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function G1(i,e){let t;switch(e){case f0:t="Linear";break;case d0:t="Reinhard";break;case p0:t="Cineon";break;case m0:t="ACESFilmic";break;case x0:t="AgX";break;case v0:t="Neutral";break;case g0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function W1(){kt.getLuminanceCoefficients(So);let i=So.x.toFixed(4),e=So.y.toFixed(4),t=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function q1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function Qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ic(i){return i.replace(K1,J1)}function J1(i,e){let t=bt[e];if(t===void 0){let n=Z1.get(e);if(n!==void 0)t=bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ic(t)}function th(i){return i.replace($1,j1)}function j1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Q1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case Qs:e="ENVMAP_TYPE_CUBE";break;case jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qs&&(e="ENVMAP_MODE_REFRACTION"),e}function nx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uh:e="ENVMAP_BLENDING_MULTIPLY";break;case u0:e="ENVMAP_BLENDING_MIX";break;case h0:e="ENVMAP_BLENDING_ADD";break}return e}function ix(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Q1(t),c=ex(t),h=tx(t),u=nx(t),f=ix(t),m=X1(t),g=q1(r),v=s.createProgram(),d,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(d=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?bt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?G1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,H1("linearToOutputTexel",t.outputColorSpace),W1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=ic(a),a=Qu(a,t),a=eh(a,t),o=ic(o),o=Qu(o,t),o=eh(o,t),a=th(a),o=th(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=w+d+a,A=w+p+o,E=$u(s,s.VERTEX_SHADER,_),b=$u(s,s.FRAGMENT_SHADER,A);s.attachShader(v,E),s.attachShader(v,b),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(M){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(v).trim(),K=s.getShaderInfoLog(E).trim(),z=s.getShaderInfoLog(b).trim(),Q=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,b);else{let J=ju(s,E,"vertex"),L=ju(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+W+`
`+J+`
`+L)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(K===""||z==="")&&(F=!1);F&&(M.diagnostics={runnable:Q,programLog:W,vertexShader:{log:K,prefix:d},fragmentShader:{log:z,prefix:p}})}s.deleteShader(E),s.deleteShader(b),C=new Js(s,v),k=Y1(s,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let k;this.getAttributes=function(){return k===void 0&&T(this),k};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,z1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=b,this}function ox(i,e,t,n,s,r,a){let o=new Bo,l=new sc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,m=s.vertexTextures,g=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,W,K,z){let Q=K.fog,F=z.geometry,J=y.isMeshStandardMaterial?K.environment:null,L=(y.isMeshStandardMaterial?t:e).get(y.envMap||J),P=L&&L.mapping===jo?L.image.height:null,q=v[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));let se=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ce=se!==void 0?se.length:0,De=0;F.morphAttributes.position!==void 0&&(De=1),F.morphAttributes.normal!==void 0&&(De=2),F.morphAttributes.color!==void 0&&(De=3);let U,H,j,te;if(q){let je=bi[q];U=je.vertexShader,H=je.fragmentShader}else U=y.vertexShader,H=y.fragmentShader,l.update(y),j=l.getVertexShaderID(y),te=l.getFragmentShaderID(y);let xe=i.getRenderTarget(),_e=z.isInstancedMesh===!0,he=z.isBatchedMesh===!0,oe=!!y.map,ce=!!y.matcap,I=!!L,be=!!y.aoMap,le=!!y.lightMap,de=!!y.bumpMap,N=!!y.normalMap,ee=!!y.displacementMap,Z=!!y.emissiveMap,S=!!y.metalnessMap,x=!!y.roughnessMap,D=y.anisotropy>0,B=y.clearcoat>0,X=y.dispersion>0,Y=y.iridescence>0,pe=y.sheen>0,me=y.transmission>0,Se=D&&!!y.anisotropyMap,ke=B&&!!y.clearcoatMap,we=B&&!!y.clearcoatNormalMap,Ie=B&&!!y.clearcoatRoughnessMap,Ae=Y&&!!y.iridescenceMap,fe=Y&&!!y.iridescenceThicknessMap,ue=pe&&!!y.sheenColorMap,ye=pe&&!!y.sheenRoughnessMap,Me=!!y.specularMap,Le=!!y.specularColorMap,V=!!y.specularIntensityMap,ve=me&&!!y.transmissionMap,re=me&&!!y.thicknessMap,ge=!!y.gradientMap,Ee=!!y.alphaMap,Ue=y.alphaTest>0,Be=!!y.alphaHash,qe=!!y.extensions,et=Zi;y.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(et=i.toneMapping);let Fe={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:U,fragmentShader:H,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:he,batchingColor:he&&z._colorsTexture!==null,instancing:_e,instancingColor:_e&&z.instanceColor!==null,instancingMorph:_e&&z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Gn,alphaToCoverage:!!y.alphaToCoverage,map:oe,matcap:ce,envMap:I,envMapMode:I&&L.mapping,envMapCubeUVHeight:P,aoMap:be,lightMap:le,bumpMap:de,normalMap:N,displacementMap:m&&ee,emissiveMap:Z,normalMapObjectSpace:N&&y.normalMapType===S0,normalMapTangentSpace:N&&y.normalMapType===M0,metalnessMap:S,roughnessMap:x,anisotropy:D,anisotropyMap:Se,clearcoat:B,clearcoatMap:ke,clearcoatNormalMap:we,clearcoatRoughnessMap:Ie,dispersion:X,iridescence:Y,iridescenceMap:Ae,iridescenceThicknessMap:fe,sheen:pe,sheenColorMap:ue,sheenRoughnessMap:ye,specularMap:Me,specularColorMap:Le,specularIntensityMap:V,transmission:me,transmissionMap:ve,thicknessMap:re,gradientMap:ge,opaque:y.transparent===!1&&y.blending===Ys&&y.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ue,alphaHash:Be,combine:y.combine,mapUv:oe&&d(y.map.channel),aoMapUv:be&&d(y.aoMap.channel),lightMapUv:le&&d(y.lightMap.channel),bumpMapUv:de&&d(y.bumpMap.channel),normalMapUv:N&&d(y.normalMap.channel),displacementMapUv:ee&&d(y.displacementMap.channel),emissiveMapUv:Z&&d(y.emissiveMap.channel),metalnessMapUv:S&&d(y.metalnessMap.channel),roughnessMapUv:x&&d(y.roughnessMap.channel),anisotropyMapUv:Se&&d(y.anisotropyMap.channel),clearcoatMapUv:ke&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:we&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&d(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ye&&d(y.sheenRoughnessMap.channel),specularMapUv:Me&&d(y.specularMap.channel),specularColorMapUv:Le&&d(y.specularColorMap.channel),specularIntensityMapUv:V&&d(y.specularIntensityMap.channel),transmissionMapUv:ve&&d(y.transmissionMap.channel),thicknessMapUv:re&&d(y.thicknessMap.channel),alphaMapUv:Ee&&d(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(N||D),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!F.attributes.uv&&(oe||Ee),fog:!!Q,useFog:y.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:z.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:De,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:oe&&y.map.isVideoTexture===!0&&kt.getTransfer(y.map.colorSpace)===qt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Hn,flipSided:y.side===zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&y.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function w(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let W in y.defines)M.push(W),M.push(y.defines[W]);return y.isRawShaderMaterial===!1&&(_(M,y),A(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function A(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),y.push(o.mask)}function E(y){let M=v[y.type],W;if(M){let K=bi[M];W=J0.clone(K.uniforms)}else W=y.uniforms;return W}function b(y,M){let W;for(let K=0,z=h.length;K<z;K++){let Q=h[K];if(Q.cacheKey===M){W=Q,++W.usedTimes;break}}return W===void 0&&(W=new sx(i,M,y,r),h.push(W)),W}function T(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function C(y){l.remove(y)}function k(){l.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:E,acquireProgram:b,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:k}}function ax(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ih(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,m,g,v,d){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:d},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=d),e++,p}function o(u,f,m,g,v,d){let p=a(u,f,m,g,v,d);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function l(u,f,m,g,v,d){let p=a(u,f,m,g,v,d);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||lx),n.length>1&&n.sort(f||ih),s.length>1&&s.sort(f||ih)}function h(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function cx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sh,i.set(n,[a])):s>=r.length?(a=new sh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new At};break;case"SpotLight":t={position:new $,direction:new $,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new At,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new At,groundColor:new At};break;case"RectAreaLight":t={color:new At,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function dx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function px(i){let e=new ux,t=hx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new $);let s=new $,r=new Pt,a=new Pt;function o(c){let h=0,u=0,f=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let m=0,g=0,v=0,d=0,p=0,w=0,_=0,A=0,E=0,b=0,T=0;c.sort(dx);for(let k=0,y=c.length;k<y;k++){let M=c[k],W=M.color,K=M.intensity,z=M.distance,Q=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=W.r*K,u+=W.g*K,f+=W.b*K;else if(M.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(M.sh.coefficients[F],K);T++}else if(M.isDirectionalLight){let F=e.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let J=M.shadow,L=t.get(M);L.shadowIntensity=J.intensity,L.shadowBias=J.bias,L.shadowNormalBias=J.normalBias,L.shadowRadius=J.radius,L.shadowMapSize=J.mapSize,n.directionalShadow[m]=L,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=M.shadow.matrix,w++}n.directional[m]=F,m++}else if(M.isSpotLight){let F=e.get(M);F.position.setFromMatrixPosition(M.matrixWorld),F.color.copy(W).multiplyScalar(K),F.distance=z,F.coneCos=Math.cos(M.angle),F.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),F.decay=M.decay,n.spot[v]=F;let J=M.shadow;if(M.map&&(n.spotLightMap[E]=M.map,E++,J.updateMatrices(M),M.castShadow&&b++),n.spotLightMatrix[v]=J.matrix,M.castShadow){let L=t.get(M);L.shadowIntensity=J.intensity,L.shadowBias=J.bias,L.shadowNormalBias=J.normalBias,L.shadowRadius=J.radius,L.shadowMapSize=J.mapSize,n.spotShadow[v]=L,n.spotShadowMap[v]=Q,A++}v++}else if(M.isRectAreaLight){let F=e.get(M);F.color.copy(W).multiplyScalar(K),F.halfWidth.set(M.width*.5,0,0),F.halfHeight.set(0,M.height*.5,0),n.rectArea[d]=F,d++}else if(M.isPointLight){let F=e.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),F.distance=M.distance,F.decay=M.decay,M.castShadow){let J=M.shadow,L=t.get(M);L.shadowIntensity=J.intensity,L.shadowBias=J.bias,L.shadowNormalBias=J.normalBias,L.shadowRadius=J.radius,L.shadowMapSize=J.mapSize,L.shadowCameraNear=J.camera.near,L.shadowCameraFar=J.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=M.shadow.matrix,_++}n.point[g]=F,g++}else if(M.isHemisphereLight){let F=e.get(M);F.skyColor.copy(M.color).multiplyScalar(K),F.groundColor.copy(M.groundColor).multiplyScalar(K),n.hemi[p]=F,p++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==d||C.hemiLength!==p||C.numDirectionalShadows!==w||C.numPointShadows!==_||C.numSpotShadows!==A||C.numSpotMaps!==E||C.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=d,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=A+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=d,C.hemiLength=p,C.numDirectionalShadows=w,C.numPointShadows=_,C.numSpotShadows=A,C.numSpotMaps=E,C.numLightProbes=T,n.version=fx++)}function l(c,h){let u=0,f=0,m=0,g=0,v=0,d=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let _=c[p];if(_.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),u++}else if(_.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),m++}else if(_.isRectAreaLight){let A=n.rectArea[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(d),a.identity(),r.copy(_.matrixWorld),r.premultiply(d),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(d),f++}else if(_.isHemisphereLight){let A=n.hemi[v];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(d),v++}}}return{setup:o,setupView:l,state:n}}function rh(i){let e=new px(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function mx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rh(i),e.set(s,[o])):r>=a.length?(o=new rh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function vx(i,e,t){let n=new kr,s=new Rt,r=new Rt,a=new Ct,o=new oc({depthPacking:b0}),l=new ac,c={},h=t.maxTextureSize,u={[Qn]:zn,[zn]:Qn,[Hn]:Hn},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:gx,fragmentShader:xx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ot(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let p=this.type;this.render=function(b,T,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;let k=i.getRenderTarget(),y=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Ki),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let K=p!==Ri&&this.type===Ri,z=p===Ri&&this.type!==Ri;for(let Q=0,F=b.length;Q<F;Q++){let J=b[Q],L=J.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let P=L.getFrameExtents();if(s.multiply(P),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/P.x),s.x=r.x*P.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/P.y),s.y=r.y*P.y,L.mapSize.y=r.y)),L.map===null||K===!0||z===!0){let se=this.type!==Ri?{minFilter:Fn,magFilter:Fn}:{};L.map!==null&&L.map.dispose(),L.map=new Cn(s.x,s.y,se),L.map.texture.name=J.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let q=L.getViewportCount();for(let se=0;se<q;se++){let Ce=L.getViewport(se);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),W.viewport(a),L.updateMatrices(J,se),n=L.getFrustum(),A(T,C,L.camera,J,this.type)}L.isPointLightShadow!==!0&&this.type===Ri&&w(L,C),L.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(k,y,M)};function w(b,T){let C=e.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Cn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,C,f,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,C,m,v,null)}function _(b,T,C,k){let y=null,M=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(M!==void 0)y=M;else if(y=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let W=y.uuid,K=T.uuid,z=c[W];z===void 0&&(z={},c[W]=z);let Q=z[K];Q===void 0&&(Q=y.clone(),z[K]=Q,T.addEventListener("dispose",E)),y=Q}if(y.visible=T.visible,y.wireframe=T.wireframe,k===Ri?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let W=i.properties.get(y);W.light=C}return y}function A(b,T,C,k,y){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Ri)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let K=e.update(b),z=b.material;if(Array.isArray(z)){let Q=K.groups;for(let F=0,J=Q.length;F<J;F++){let L=Q[F],P=z[L.materialIndex];if(P&&P.visible){let q=_(b,P,k,y);b.onBeforeShadow(i,b,T,C,K,q,L),i.renderBufferDirect(C,null,K,q,b,L),b.onAfterShadow(i,b,T,C,K,q,L)}}}else if(z.visible){let Q=_(b,z,k,y);b.onBeforeShadow(i,b,T,C,K,Q,null),i.renderBufferDirect(C,null,K,Q,b,null),b.onAfterShadow(i,b,T,C,K,Q,null)}}let W=b.children;for(let K=0,z=W.length;K<z;K++)A(W[K],T,C,k,y)}function E(b){b.target.removeEventListener("dispose",E);for(let C in c){let k=c[C],y=b.target.uuid;y in k&&(k[y].dispose(),delete k[y])}}}function _x(i){function e(){let V=!1,ve=new Ct,re=null,ge=new Ct(0,0,0,0);return{setMask:function(Ee){re!==Ee&&!V&&(i.colorMask(Ee,Ee,Ee,Ee),re=Ee)},setLocked:function(Ee){V=Ee},setClear:function(Ee,Ue,Be,qe,et){et===!0&&(Ee*=qe,Ue*=qe,Be*=qe),ve.set(Ee,Ue,Be,qe),ge.equals(ve)===!1&&(i.clearColor(Ee,Ue,Be,qe),ge.copy(ve))},reset:function(){V=!1,re=null,ge.set(-1,0,0,0)}}}function t(){let V=!1,ve=!1,re=null,ge=null,Ee=null;return{setReversed:function(Ue){ve=Ue},setTest:function(Ue){Ue?j(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Ue){re!==Ue&&!V&&(i.depthMask(Ue),re=Ue)},setFunc:function(Ue){if(ve&&(Ue=yx[Ue]),ge!==Ue){switch(Ue){case cl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ue}},setLocked:function(Ue){V=Ue},setClear:function(Ue){Ee!==Ue&&(i.clearDepth(Ue),Ee=Ue)},reset:function(){V=!1,re=null,ge=null,Ee=null}}}function n(){let V=!1,ve=null,re=null,ge=null,Ee=null,Ue=null,Be=null,qe=null,et=null;return{setTest:function(Fe){V||(Fe?j(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(Fe){ve!==Fe&&!V&&(i.stencilMask(Fe),ve=Fe)},setFunc:function(Fe,je,_t){(re!==Fe||ge!==je||Ee!==_t)&&(i.stencilFunc(Fe,je,_t),re=Fe,ge=je,Ee=_t)},setOp:function(Fe,je,_t){(Ue!==Fe||Be!==je||qe!==_t)&&(i.stencilOp(Fe,je,_t),Ue=Fe,Be=je,qe=_t)},setLocked:function(Fe){V=Fe},setClear:function(Fe){et!==Fe&&(i.clearStencil(Fe),et=Fe)},reset:function(){V=!1,ve=null,re=null,ge=null,Ee=null,Ue=null,Be=null,qe=null,et=null}}}let s=new e,r=new t,a=new n,o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],m=null,g=!1,v=null,d=null,p=null,w=null,_=null,A=null,E=null,b=new At(0,0,0),T=0,C=!1,k=null,y=null,M=null,W=null,K=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,F=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=F>=1):J.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=F>=2);let L=null,P={},q=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),Ce=new Ct().fromArray(q),De=new Ct().fromArray(se);function U(V,ve,re,ge){let Ee=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(V,Ue),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<re;Be++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ve+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ue}let H={};H[i.TEXTURE_2D]=U(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=U(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=U(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=U(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),j(i.DEPTH_TEST),r.setFunc($s),le(!1),de(hu),j(i.CULL_FACE),I(Ki);function j(V){c[V]!==!0&&(i.enable(V),c[V]=!0)}function te(V){c[V]!==!1&&(i.disable(V),c[V]=!1)}function xe(V,ve){return h[V]!==ve?(i.bindFramebuffer(V,ve),h[V]=ve,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ve),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function _e(V,ve){let re=f,ge=!1;if(V){re=u.get(ve),re===void 0&&(re=[],u.set(ve,re));let Ee=V.textures;if(re.length!==Ee.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,Be=Ee.length;Ue<Be;Ue++)re[Ue]=i.COLOR_ATTACHMENT0+Ue;re.length=Ee.length,ge=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ge=!0);ge&&i.drawBuffers(re)}function he(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let oe={[hs]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[Kd]:i.FUNC_REVERSE_SUBTRACT};oe[Zd]=i.MIN,oe[Jd]=i.MAX;let ce={[$d]:i.ZERO,[jd]:i.ONE,[Qd]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[r0]:i.SRC_ALPHA_SATURATE,[i0]:i.DST_COLOR,[t0]:i.DST_ALPHA,[e0]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[s0]:i.ONE_MINUS_DST_COLOR,[n0]:i.ONE_MINUS_DST_ALPHA,[o0]:i.CONSTANT_COLOR,[a0]:i.ONE_MINUS_CONSTANT_COLOR,[l0]:i.CONSTANT_ALPHA,[c0]:i.ONE_MINUS_CONSTANT_ALPHA};function I(V,ve,re,ge,Ee,Ue,Be,qe,et,Fe){if(V===Ki){g===!0&&(te(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),V!==qd){if(V!==v||Fe!==C){if((d!==hs||_!==hs)&&(i.blendEquation(i.FUNC_ADD),d=hs,_=hs),Fe)switch(V){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fu:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}p=null,w=null,A=null,E=null,b.set(0,0,0),T=0,v=V,C=Fe}return}Ee=Ee||ve,Ue=Ue||re,Be=Be||ge,(ve!==d||Ee!==_)&&(i.blendEquationSeparate(oe[ve],oe[Ee]),d=ve,_=Ee),(re!==p||ge!==w||Ue!==A||Be!==E)&&(i.blendFuncSeparate(ce[re],ce[ge],ce[Ue],ce[Be]),p=re,w=ge,A=Ue,E=Be),(qe.equals(b)===!1||et!==T)&&(i.blendColor(qe.r,qe.g,qe.b,et),b.copy(qe),T=et),v=V,C=!1}function be(V,ve){V.side===Hn?te(i.CULL_FACE):j(i.CULL_FACE);let re=V.side===zn;ve&&(re=!re),le(re),V.blending===Ys&&V.transparent===!1?I(Ki):I(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),s.setMask(V.colorWrite);let ge=V.stencilWrite;a.setTest(ge),ge&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ee(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(V){k!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),k=V)}function de(V){V!==Gd?(j(i.CULL_FACE),V!==y&&(V===hu?i.cullFace(i.BACK):V===Wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),y=V}function N(V){V!==M&&(Q&&i.lineWidth(V),M=V)}function ee(V,ve,re){V?(j(i.POLYGON_OFFSET_FILL),(W!==ve||K!==re)&&(i.polygonOffset(ve,re),W=ve,K=re)):te(i.POLYGON_OFFSET_FILL)}function Z(V){V?j(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function S(V){V===void 0&&(V=i.TEXTURE0+z-1),L!==V&&(i.activeTexture(V),L=V)}function x(V,ve,re){re===void 0&&(L===null?re=i.TEXTURE0+z-1:re=L);let ge=P[re];ge===void 0&&(ge={type:void 0,texture:void 0},P[re]=ge),(ge.type!==V||ge.texture!==ve)&&(L!==re&&(i.activeTexture(re),L=re),i.bindTexture(V,ve||H[V]),ge.type=V,ge.texture=ve)}function D(){let V=P[L];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function B(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ke(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(V){Ce.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ce.copy(V))}function ue(V){De.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),De.copy(V))}function ye(V,ve){let re=l.get(ve);re===void 0&&(re=new WeakMap,l.set(ve,re));let ge=re.get(V);ge===void 0&&(ge=i.getUniformBlockIndex(ve,V.name),re.set(V,ge))}function Me(V,ve){let ge=l.get(ve).get(V);o.get(ve)!==ge&&(i.uniformBlockBinding(ve,ge,V.__bindingPointIndex),o.set(ve,ge))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},L=null,P={},h={},u=new WeakMap,f=[],m=null,g=!1,v=null,d=null,p=null,w=null,_=null,A=null,E=null,b=new At(0,0,0),T=0,C=!1,k=null,y=null,M=null,W=null,K=null,Ce.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:j,disable:te,bindFramebuffer:xe,drawBuffers:_e,useProgram:he,setBlending:I,setMaterial:be,setFlipSided:le,setCullFace:de,setLineWidth:N,setPolygonOffset:ee,setScissorTest:Z,activeTexture:S,bindTexture:x,unbindTexture:D,compressedTexImage2D:B,compressedTexImage3D:X,texImage2D:Ie,texImage3D:Ae,updateUBOMapping:ye,uniformBlockBinding:Me,texStorage2D:ke,texStorage3D:we,texSubImage2D:Y,texSubImage3D:pe,compressedTexSubImage2D:me,compressedTexSubImage3D:Se,scissor:fe,viewport:ue,reset:Le}}function oh(i,e,t,n){let s=bx(n);switch(t){case mh:return i*e;case xh:return i*e;case vh:return i*e*2;case yh:return i*e/s.components*s.byteLength;case Tc:return i*e/s.components*s.byteLength;case _h:return i*e*2/s.components*s.byteLength;case Ec:return i*e*2/s.components*s.byteLength;case gh:return i*e*3/s.components*s.byteLength;case ui:return i*e*4/s.components*s.byteLength;case Cc:return i*e*4/s.components*s.byteLength;case Ao:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case _l:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case wl:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ro:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bh:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bx(i){switch(i){case hi:case fh:return{byteLength:1,components:1};case Lr:case dh:case bs:return{byteLength:2,components:1};case wc:case Ac:return{byteLength:2,components:4};case ms:case Sc:case Ii:return{byteLength:4,components:1};case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Mx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return m?new OffscreenCanvas(S,x):No("canvas")}function v(S,x,D){let B=1,X=Z(S);if((X.width>D||X.height>D)&&(B=D/Math.max(X.width,X.height)),B<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Y=Math.floor(B*X.width),pe=Math.floor(B*X.height);u===void 0&&(u=g(Y,pe));let me=x?g(Y,pe):u;return me.width=Y,me.height=pe,me.getContext("2d").drawImage(S,0,0,Y,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+Y+"x"+pe+")."),me}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),S;return S}function d(S){return S.generateMipmaps&&S.minFilter!==Fn&&S.minFilter!==En}function p(S){i.generateMipmap(S)}function w(S,x,D,B,X=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Y=x;if(x===i.RED&&(D===i.FLOAT&&(Y=i.R32F),D===i.HALF_FLOAT&&(Y=i.R16F),D===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.R8UI),D===i.UNSIGNED_SHORT&&(Y=i.R16UI),D===i.UNSIGNED_INT&&(Y=i.R32UI),D===i.BYTE&&(Y=i.R8I),D===i.SHORT&&(Y=i.R16I),D===i.INT&&(Y=i.R32I)),x===i.RG&&(D===i.FLOAT&&(Y=i.RG32F),D===i.HALF_FLOAT&&(Y=i.RG16F),D===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RG8UI),D===i.UNSIGNED_SHORT&&(Y=i.RG16UI),D===i.UNSIGNED_INT&&(Y=i.RG32UI),D===i.BYTE&&(Y=i.RG8I),D===i.SHORT&&(Y=i.RG16I),D===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),D===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),D===i.UNSIGNED_INT&&(Y=i.RGB32UI),D===i.BYTE&&(Y=i.RGB8I),D===i.SHORT&&(Y=i.RGB16I),D===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),D===i.UNSIGNED_INT&&(Y=i.RGBA32UI),D===i.BYTE&&(Y=i.RGBA8I),D===i.SHORT&&(Y=i.RGBA16I),D===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),x===i.RGBA){let pe=X?Lo:kt.getTransfer(B);D===i.FLOAT&&(Y=i.RGBA32F),D===i.HALF_FLOAT&&(Y=i.RGBA16F),D===i.UNSIGNED_BYTE&&(Y=pe===qt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(S,x){let D;return S?x===null||x===ms||x===er?D=i.DEPTH24_STENCIL8:x===Ii?D=i.DEPTH32F_STENCIL8:x===Lr&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ms||x===er?D=i.DEPTH_COMPONENT24:x===Ii?D=i.DEPTH_COMPONENT32F:x===Lr&&(D=i.DEPTH_COMPONENT16),D}function A(S,x){return d(S)===!0||S.isFramebufferTexture&&S.minFilter!==Fn&&S.minFilter!==En?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function E(S){let x=S.target;x.removeEventListener("dispose",E),T(x),x.isVideoTexture&&h.delete(x)}function b(S){let x=S.target;x.removeEventListener("dispose",b),k(x)}function T(S){let x=n.get(S);if(x.__webglInit===void 0)return;let D=S.source,B=f.get(D);if(B){let X=B[x.__cacheKey];X.usedTimes--,X.usedTimes===0&&C(S),Object.keys(B).length===0&&f.delete(D)}n.remove(S)}function C(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let D=S.source,B=f.get(D);delete B[x.__cacheKey],a.memory.textures--}function k(S){let x=n.get(S);if(S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(x.__webglFramebuffer[B]))for(let X=0;X<x.__webglFramebuffer[B].length;X++)i.deleteFramebuffer(x.__webglFramebuffer[B][X]);else i.deleteFramebuffer(x.__webglFramebuffer[B]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[B])}else{if(Array.isArray(x.__webglFramebuffer))for(let B=0;B<x.__webglFramebuffer.length;B++)i.deleteFramebuffer(x.__webglFramebuffer[B]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let B=0;B<x.__webglColorRenderbuffer.length;B++)x.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[B]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let D=S.textures;for(let B=0,X=D.length;B<X;B++){let Y=n.get(D[B]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(D[B])}n.remove(S)}let y=0;function M(){y=0}function W(){let S=y;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),y+=1,S}function K(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function z(S,x){let D=n.get(S);if(S.isVideoTexture&&N(S),S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){let B=S.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{De(D,S,x);return}}t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function Q(S,x){let D=n.get(S);if(S.version>0&&D.__version!==S.version){De(D,S,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function F(S,x){let D=n.get(S);if(S.version>0&&D.__version!==S.version){De(D,S,x);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function J(S,x){let D=n.get(S);if(S.version>0&&D.__version!==S.version){U(D,S,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}let L={[vl]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},P={[Fn]:i.NEAREST,[y0]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},q={[w0]:i.NEVER,[P0]:i.ALWAYS,[A0]:i.LESS,[ea]:i.LEQUAL,[T0]:i.EQUAL,[R0]:i.GEQUAL,[E0]:i.GREATER,[C0]:i.NOTEQUAL};function se(S,x){if(x.type===Ii&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===En||x.magFilter===Ra||x.magFilter===no||x.magFilter===ci||x.minFilter===En||x.minFilter===Ra||x.minFilter===no||x.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,L[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,L[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,L[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,P[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,P[x.minFilter]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,q[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Fn||x.minFilter!==no&&x.minFilter!==ci||x.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ce(S,x){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",E));let B=x.source,X=f.get(B);X===void 0&&(X={},f.set(B,X));let Y=K(x);if(Y!==S.__cacheKey){X[Y]===void 0&&(X[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),X[Y].usedTimes++;let pe=X[S.__cacheKey];pe!==void 0&&(X[S.__cacheKey].usedTimes--,pe.usedTimes===0&&C(x)),S.__cacheKey=Y,S.__webglTexture=X[Y].texture}return D}function De(S,x,D){let B=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(B=i.TEXTURE_3D);let X=Ce(S,x),Y=x.source;t.bindTexture(B,S.__webglTexture,i.TEXTURE0+D);let pe=n.get(Y);if(Y.version!==pe.__version||X===!0){t.activeTexture(i.TEXTURE0+D);let me=kt.getPrimaries(kt.workingColorSpace),Se=x.colorSpace===Yi?null:kt.getPrimaries(x.colorSpace),ke=x.colorSpace===Yi||me===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let we=v(x.image,!1,s.maxTextureSize);we=ee(x,we);let Ie=r.convert(x.format,x.colorSpace),Ae=r.convert(x.type),fe=w(x.internalFormat,Ie,Ae,x.colorSpace,x.isVideoTexture);se(B,x);let ue,ye=x.mipmaps,Me=x.isVideoTexture!==!0,Le=pe.__version===void 0||X===!0,V=Y.dataReady,ve=A(x,we);if(x.isDepthTexture)fe=_(x.format===tr,x.type),Le&&(Me?t.texStorage2D(i.TEXTURE_2D,1,fe,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,fe,we.width,we.height,0,Ie,Ae,null));else if(x.isDataTexture)if(ye.length>0){Me&&Le&&t.texStorage2D(i.TEXTURE_2D,ve,fe,ye[0].width,ye[0].height);for(let re=0,ge=ye.length;re<ge;re++)ue=ye[re],Me?V&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ue.width,ue.height,Ie,Ae,ue.data):t.texImage2D(i.TEXTURE_2D,re,fe,ue.width,ue.height,0,Ie,Ae,ue.data);x.generateMipmaps=!1}else Me?(Le&&t.texStorage2D(i.TEXTURE_2D,ve,fe,we.width,we.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we.width,we.height,Ie,Ae,we.data)):t.texImage2D(i.TEXTURE_2D,0,fe,we.width,we.height,0,Ie,Ae,we.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Me&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,fe,ye[0].width,ye[0].height,we.depth);for(let re=0,ge=ye.length;re<ge;re++)if(ue=ye[re],x.format!==ui)if(Ie!==null)if(Me){if(V)if(x.layerUpdates.size>0){let Ee=oh(ue.width,ue.height,x.format,x.type);for(let Ue of x.layerUpdates){let Be=ue.data.subarray(Ue*Ee/ue.data.BYTES_PER_ELEMENT,(Ue+1)*Ee/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Ue,ue.width,ue.height,1,Ie,Be,0,0)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ue.width,ue.height,we.depth,Ie,ue.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,fe,ue.width,ue.height,we.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ue.width,ue.height,we.depth,Ie,Ae,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,fe,ue.width,ue.height,we.depth,0,Ie,Ae,ue.data)}else{Me&&Le&&t.texStorage2D(i.TEXTURE_2D,ve,fe,ye[0].width,ye[0].height);for(let re=0,ge=ye.length;re<ge;re++)ue=ye[re],x.format!==ui?Ie!==null?Me?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,ue.width,ue.height,Ie,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,re,fe,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?V&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ue.width,ue.height,Ie,Ae,ue.data):t.texImage2D(i.TEXTURE_2D,re,fe,ue.width,ue.height,0,Ie,Ae,ue.data)}else if(x.isDataArrayTexture)if(Me){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,fe,we.width,we.height,we.depth),V)if(x.layerUpdates.size>0){let re=oh(we.width,we.height,x.format,x.type);for(let ge of x.layerUpdates){let Ee=we.data.subarray(ge*re/we.data.BYTES_PER_ELEMENT,(ge+1)*re/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,we.width,we.height,1,Ie,Ae,Ee)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ie,Ae,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,we.width,we.height,we.depth,0,Ie,Ae,we.data);else if(x.isData3DTexture)Me?(Le&&t.texStorage3D(i.TEXTURE_3D,ve,fe,we.width,we.height,we.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ie,Ae,we.data)):t.texImage3D(i.TEXTURE_3D,0,fe,we.width,we.height,we.depth,0,Ie,Ae,we.data);else if(x.isFramebufferTexture){if(Le)if(Me)t.texStorage2D(i.TEXTURE_2D,ve,fe,we.width,we.height);else{let re=we.width,ge=we.height;for(let Ee=0;Ee<ve;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,fe,re,ge,0,Ie,Ae,null),re>>=1,ge>>=1}}else if(ye.length>0){if(Me&&Le){let re=Z(ye[0]);t.texStorage2D(i.TEXTURE_2D,ve,fe,re.width,re.height)}for(let re=0,ge=ye.length;re<ge;re++)ue=ye[re],Me?V&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ie,Ae,ue):t.texImage2D(i.TEXTURE_2D,re,fe,Ie,Ae,ue);x.generateMipmaps=!1}else if(Me){if(Le){let re=Z(we);t.texStorage2D(i.TEXTURE_2D,ve,fe,re.width,re.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ae,we)}else t.texImage2D(i.TEXTURE_2D,0,fe,Ie,Ae,we);d(x)&&p(B),pe.__version=Y.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function U(S,x,D){if(x.image.length!==6)return;let B=Ce(S,x),X=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+D);let Y=n.get(X);if(X.version!==Y.__version||B===!0){t.activeTexture(i.TEXTURE0+D);let pe=kt.getPrimaries(kt.workingColorSpace),me=x.colorSpace===Yi?null:kt.getPrimaries(x.colorSpace),Se=x.colorSpace===Yi||pe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ke=x.isCompressedTexture||x.image[0].isCompressedTexture,we=x.image[0]&&x.image[0].isDataTexture,Ie=[];for(let ge=0;ge<6;ge++)!ke&&!we?Ie[ge]=v(x.image[ge],!0,s.maxCubemapSize):Ie[ge]=we?x.image[ge].image:x.image[ge],Ie[ge]=ee(x,Ie[ge]);let Ae=Ie[0],fe=r.convert(x.format,x.colorSpace),ue=r.convert(x.type),ye=w(x.internalFormat,fe,ue,x.colorSpace),Me=x.isVideoTexture!==!0,Le=Y.__version===void 0||B===!0,V=X.dataReady,ve=A(x,Ae);se(i.TEXTURE_CUBE_MAP,x);let re;if(ke){Me&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,ye,Ae.width,Ae.height);for(let ge=0;ge<6;ge++){re=Ie[ge].mipmaps;for(let Ee=0;Ee<re.length;Ee++){let Ue=re[Ee];x.format!==ui?fe!==null?Me?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,0,0,Ue.width,Ue.height,fe,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,ye,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,0,0,Ue.width,Ue.height,fe,ue,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee,ye,Ue.width,Ue.height,0,fe,ue,Ue.data)}}}else{if(re=x.mipmaps,Me&&Le){re.length>0&&ve++;let ge=Z(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,ye,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(we){Me?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ie[ge].width,Ie[ge].height,fe,ue,Ie[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ye,Ie[ge].width,Ie[ge].height,0,fe,ue,Ie[ge].data);for(let Ee=0;Ee<re.length;Ee++){let Be=re[Ee].image[ge].image;Me?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,0,0,Be.width,Be.height,fe,ue,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,ye,Be.width,Be.height,0,fe,ue,Be.data)}}else{Me?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,fe,ue,Ie[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ye,fe,ue,Ie[ge]);for(let Ee=0;Ee<re.length;Ee++){let Ue=re[Ee];Me?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,0,0,fe,ue,Ue.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee+1,ye,fe,ue,Ue.image[ge])}}}d(x)&&p(i.TEXTURE_CUBE_MAP),Y.__version=X.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function H(S,x,D,B,X,Y){let pe=r.convert(D.format,D.colorSpace),me=r.convert(D.type),Se=w(D.internalFormat,pe,me,D.colorSpace);if(!n.get(x).__hasExternalTextures){let we=Math.max(1,x.width>>Y),Ie=Math.max(1,x.height>>Y);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,Y,Se,we,Ie,x.depth,0,pe,me,null):t.texImage2D(X,Y,Se,we,Ie,0,pe,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),de(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,X,n.get(D).__webglTexture,0,le(x)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,X,n.get(D).__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(S,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let B=x.depthTexture,X=B&&B.isDepthTexture?B.type:null,Y=_(x.stencilBuffer,X),pe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=le(x);de(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Y,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,S)}else{let B=x.textures;for(let X=0;X<B.length;X++){let Y=B[X],pe=r.convert(Y.format,Y.colorSpace),me=r.convert(Y.type),Se=w(Y.internalFormat,pe,me,Y.colorSpace),ke=le(x);D&&de(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Se,x.width,x.height):de(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,Se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Se,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);let B=n.get(x.depthTexture).__webglTexture,X=le(x);if(x.depthTexture.format===Ks)de(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0);else if(x.depthTexture.format===tr)de(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function xe(S){let x=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let B=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),B){let X=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,B.removeEventListener("dispose",X)};B.addEventListener("dispose",X),x.__depthDisposeCallback=X}x.__boundDepthTexture=B}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");te(x.__webglFramebuffer,S)}else if(D){x.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[B]),x.__webglDepthbuffer[B]===void 0)x.__webglDepthbuffer[B]=i.createRenderbuffer(),j(x.__webglDepthbuffer[B],S,!1);else{let X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),j(x.__webglDepthbuffer,S,!1);else{let B=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,X)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(S,x,D){let B=n.get(S);x!==void 0&&H(B.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&xe(S)}function he(S){let x=S.texture,D=n.get(S),B=n.get(x);S.addEventListener("dispose",b);let X=S.textures,Y=S.isWebGLCubeRenderTarget===!0,pe=X.length>1;if(pe||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=x.version,a.memory.textures++),Y){D.__webglFramebuffer=[];for(let me=0;me<6;me++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[me]=[];for(let Se=0;Se<x.mipmaps.length;Se++)D.__webglFramebuffer[me][Se]=i.createFramebuffer()}else D.__webglFramebuffer[me]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let me=0;me<x.mipmaps.length;me++)D.__webglFramebuffer[me]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(pe)for(let me=0,Se=X.length;me<Se;me++){let ke=n.get(X[me]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&de(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let me=0;me<X.length;me++){let Se=X[me];D.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[me]);let ke=r.convert(Se.format,Se.colorSpace),we=r.convert(Se.type),Ie=w(Se.internalFormat,ke,we,Se.colorSpace,S.isXRRenderTarget===!0),Ae=le(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Ie,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,D.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),j(D.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),se(i.TEXTURE_CUBE_MAP,x);for(let me=0;me<6;me++)if(x.mipmaps&&x.mipmaps.length>0)for(let Se=0;Se<x.mipmaps.length;Se++)H(D.__webglFramebuffer[me][Se],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Se);else H(D.__webglFramebuffer[me],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);d(x)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let me=0,Se=X.length;me<Se;me++){let ke=X[me],we=n.get(ke);t.bindTexture(i.TEXTURE_2D,we.__webglTexture),se(i.TEXTURE_2D,ke),H(D.__webglFramebuffer,S,ke,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),d(ke)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(me=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,B.__webglTexture),se(me,x),x.mipmaps&&x.mipmaps.length>0)for(let Se=0;Se<x.mipmaps.length;Se++)H(D.__webglFramebuffer[Se],S,x,i.COLOR_ATTACHMENT0,me,Se);else H(D.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,me,0);d(x)&&p(me),t.unbindTexture()}S.depthBuffer&&xe(S)}function oe(S){let x=S.textures;for(let D=0,B=x.length;D<B;D++){let X=x[D];if(d(X)){let Y=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,pe=n.get(X).__webglTexture;t.bindTexture(Y,pe),p(Y),t.unbindTexture()}}}let ce=[],I=[];function be(S){if(S.samples>0){if(de(S)===!1){let x=S.textures,D=S.width,B=S.height,X=i.COLOR_BUFFER_BIT,Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(S),me=x.length>1;if(me)for(let Se=0;Se<x.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Se=0;Se<x.length;Se++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Se]);let ke=n.get(x[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,D,B,0,0,D,B,X,i.NEAREST),l===!0&&(ce.length=0,I.length=0,ce.push(i.COLOR_ATTACHMENT0+Se),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ce.push(Y),I.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Se=0;Se<x.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Se]);let ke=n.get(x[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function le(S){return Math.min(s.maxSamples,S.samples)}function de(S){let x=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function N(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function ee(S,x){let D=S.colorSpace,B=S.format,X=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==Gn&&D!==Yi&&(kt.getTransfer(D)===qt?(B!==ui||X!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),x}function Z(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=M,this.setTexture2D=z,this.setTexture2DArray=Q,this.setTexture3D=F,this.setTextureCube=J,this.rebindTextures=_e,this.setupRenderTarget=he,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=H,this.useMultisampledRTT=de}function Sx(i,e){function t(n,s=Yi){let r,a=kt.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.BYTE;if(n===dh)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===Ii)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===ui)return i.RGBA;if(n===xh)return i.LUMINANCE;if(n===vh)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===yh)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===_h)return i.RG;if(n===Ec)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===Ao||n===To||n===Eo||n===Co)if(a===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===bl||n===Ml||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Al||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Al)return a===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===El||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===kl||n===Nl||n===Fl||n===zl||n===Bl||n===Ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Vl||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bh||n===Gl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Cx(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,wh(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,w,_,A){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(d,p):p.isMeshToonMaterial?(r(d,p),u(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,A)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),v(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,w,_):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===zn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===zn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let w=e.get(p),_=w.envMap,A=w.envMapRotation;_&&(d.envMap.value=_,cs.copy(A),cs.x*=-1,cs.y*=-1,cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),d.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(cs)),d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,w,_){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*w,d.scale.value=_*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,w){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function v(d,p){let w=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,_){let A=_.program;n.uniformBlockBinding(w,A)}function c(w,_){let A=s[w.id];A===void 0&&(g(w),A=h(w),s[w.id]=A,w.addEventListener("dispose",d));let E=_.program;n.updateUBOMapping(w,E);let b=e.render.frame;r[w.id]!==b&&(f(w),r[w.id]=b)}function h(w){let _=u();w.__bindingPointIndex=_;let A=i.createBuffer(),E=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,A),A}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let _=s[w.id],A=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,T=A.length;b<T;b++){let C=Array.isArray(A[b])?A[b]:[A[b]];for(let k=0,y=C.length;k<y;k++){let M=C[k];if(m(M,b,k,E)===!0){let W=M.__offset,K=Array.isArray(M.value)?M.value:[M.value],z=0;for(let Q=0;Q<K.length;Q++){let F=K[Q],J=v(F);typeof F=="number"||typeof F=="boolean"?(M.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,W+z,M.__data)):F.isMatrix3?(M.__data[0]=F.elements[0],M.__data[1]=F.elements[1],M.__data[2]=F.elements[2],M.__data[3]=0,M.__data[4]=F.elements[3],M.__data[5]=F.elements[4],M.__data[6]=F.elements[5],M.__data[7]=0,M.__data[8]=F.elements[6],M.__data[9]=F.elements[7],M.__data[10]=F.elements[8],M.__data[11]=0):(F.toArray(M.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,_,A,E){let b=w.value,T=_+"_"+A;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:E[T]=b.clone(),!0;{let C=E[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(w){let _=w.uniforms,A=0,E=16;for(let T=0,C=_.length;T<C;T++){let k=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,M=k.length;y<M;y++){let W=k[y],K=Array.isArray(W.value)?W.value:[W.value];for(let z=0,Q=K.length;z<Q;z++){let F=K[z],J=v(F),L=A%E,P=L%J.boundary,q=L+P;A+=P,q!==0&&E-q<J.storage&&(A+=E-q),W.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=A,A+=J.storage}}}let b=A%E;return b>0&&(A+=E-b),w.__size=A,w.__cache={},this}function v(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function d(w){let _=w.target;_.removeEventListener("dispose",d);let A=a.indexOf(_.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}function wo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Px(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gd,hu,Wd,ch,Xd,Ri,Qn,zn,Hn,Ki,Ys,fu,du,pu,qd,hs,Yd,Kd,Zd,Jd,$d,jd,Qd,e0,al,ll,t0,n0,i0,s0,r0,o0,a0,l0,c0,cl,ul,hl,$s,fl,dl,pl,ml,uh,u0,h0,Zi,f0,d0,p0,m0,g0,x0,v0,hh,js,Qs,gl,xl,jo,vl,ps,yl,Fn,y0,no,En,Ra,ci,hi,fh,dh,Lr,Sc,ms,Ii,bs,wc,Ac,er,ph,mh,gh,ui,xh,vh,Ks,tr,yh,Tc,_h,Ec,Cc,Ao,To,Eo,Co,_l,bl,Ml,Sl,wl,Al,Tl,El,Cl,Rl,Pl,Il,Ll,Dl,Ul,kl,Nl,Fl,zl,Bl,Ol,Ro,Vl,Hl,bh,Gl,Wl,Xl,Io,ql,Pa,mu,gu,xu,_0,b0,M0,S0,Yi,Mn,Gn,Rc,Qo,Lo,qt,Do,Uo,Ls,vu,w0,A0,T0,ea,E0,C0,R0,P0,yu,_u,Li,ko,Ji,_n,Ia,Yl,Rt,dt,Da,bu,Mu,Su,Ar,N0,kt,Ds,Kl,F0,Fo,z0,ei,Ct,Zl,Cn,zo,Jl,Vt,$,Na,wu,gs,wi,oi,io,Us,ks,Ns,Vi,Hi,ss,Tr,so,ro,rs,B0,Er,za,Dr,Ai,Ba,oo,Gi,Oa,ao,Va,$l,Pt,Fs,ai,O0,V0,Wi,lo,On,Au,Tu,Rn,Bo,H0,Eu,zs,Ti,co,Cr,G0,W0,Cu,Ru,Pu,Iu,X0,Bs,Ha,Pn,li,Ei,Ga,Ci,Os,Vs,Lu,Wa,Xa,qa,Ya,Ka,Za,fs,Sh,Xi,uo,At,bn,q0,nr,Oo,en,ho,yt,Vo,Ho,pn,Y0,jn,$a,Hs,Vn,Rr,un,tn,Du,os,fo,Uu,po,mo,go,ja,xo,ku,vo,Ot,Ur,J0,$0,j0,nn,sr,qi,Nu,Fu,Tn,Gs,Ws,jl,Go,Ql,Qa,Q0,ep,Pi,as,_o,kr,Wo,np,ip,sp,rp,op,ap,lp,cp,up,hp,fp,dp,pp,mp,gp,xp,vp,yp,_p,bp,Mp,Sp,wp,Ap,Tp,Ep,Cp,Rp,Pp,Ip,Lp,Dp,Up,kp,Np,Fp,zp,Bp,Op,Vp,Hp,Gp,Wp,Xp,qp,Yp,Kp,Zp,Jp,$p,jp,Qp,em,tm,nm,im,sm,rm,om,am,lm,cm,um,hm,fm,dm,pm,mm,gm,xm,vm,ym,_m,bm,Mm,Sm,wm,Am,Tm,Em,Cm,Rm,Pm,Im,Lm,Dm,Um,km,Nm,Fm,zm,Bm,Om,Vm,Hm,Gm,Wm,Xm,qm,Ym,Km,Zm,Jm,$m,jm,Qm,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,ug,hg,fg,dg,pg,mg,gg,xg,vg,yg,_g,bg,Mg,Sg,wg,Ag,Tg,Eg,Cg,Rg,Pg,Ig,Lg,Dg,Ug,bt,$e,bi,bo,ls,kg,xs,qs,zu,ds,el,Bu,tl,nl,il,sl,us,Xs,Ou,Xo,vs,Th,Wu,Eh,Ch,Rh,Xu,qu,Yu,Ku,Zu,ec,tc,nc,rl,Js,z1,B1,So,K1,Z1,$1,rx,sc,rc,fx,oc,ac,gx,xx,yx,lc,Mi,wx,Ir,Ax,Tx,cc,uc,cs,Ex,qo,Nr,In,Yo,Ko,rr,hc,fc,dc,fi,ys,pc,mc,gc,Zo,_s,xc,vc,Ix,yc,Jo,$o,ol,ah,lh,_c,bc,Fr,or,Ic,Lx,Lc,Dx,Ux,kx,Nx,Fx,zx,Bx,Mc,Jt,Vv,Wn=Wt(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Gd=0,hu=1,Wd=2,ch=1,Xd=2,Ri=3,Qn=0,zn=1,Hn=2,Ki=0,Ys=1,fu=2,du=3,pu=4,qd=5,hs=100,Yd=101,Kd=102,Zd=103,Jd=104,$d=200,jd=201,Qd=202,e0=203,al=204,ll=205,t0=206,n0=207,i0=208,s0=209,r0=210,o0=211,a0=212,l0=213,c0=214,cl=0,ul=1,hl=2,$s=3,fl=4,dl=5,pl=6,ml=7,uh=0,u0=1,h0=2,Zi=0,f0=1,d0=2,p0=3,m0=4,g0=5,x0=6,v0=7,hh=300,js=301,Qs=302,gl=303,xl=304,jo=306,vl=1e3,ps=1001,yl=1002,Fn=1003,y0=1004,no=1005,En=1006,Ra=1007,ci=1008,hi=1009,fh=1010,dh=1011,Lr=1012,Sc=1013,ms=1014,Ii=1015,bs=1016,wc=1017,Ac=1018,er=1020,ph=35902,mh=1021,gh=1022,ui=1023,xh=1024,vh=1025,Ks=1026,tr=1027,yh=1028,Tc=1029,_h=1030,Ec=1031,Cc=1033,Ao=33776,To=33777,Eo=33778,Co=33779,_l=35840,bl=35841,Ml=35842,Sl=35843,wl=36196,Al=37492,Tl=37496,El=37808,Cl=37809,Rl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Ul=37815,kl=37816,Nl=37817,Fl=37818,zl=37819,Bl=37820,Ol=37821,Ro=36492,Vl=36494,Hl=36495,bh=36283,Gl=36284,Wl=36285,Xl=36286,Io=2300,ql=2301,Pa=2302,mu=2400,gu=2401,xu=2402,_0=3200,b0=3201,M0=0,S0=1,Yi="",Mn="srgb",Gn="srgb-linear",Rc="display-p3",Qo="display-p3-linear",Lo="linear",qt="srgb",Do="rec709",Uo="p3",Ls=7680,vu=519,w0=512,A0=513,T0=514,ea=515,E0=516,C0=517,R0=518,P0=519,yu=35044,_u="300 es",Li=2e3,ko=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ia=Math.PI/180,Yl=180/Math.PI;Rt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],v=s[0],d=s[3],p=s[6],w=s[1],_=s[4],A=s[7],E=s[2],b=s[5],T=s[8];return r[0]=a*v+o*w+l*E,r[3]=a*d+o*_+l*b,r[6]=a*p+o*A+l*T,r[1]=c*v+h*w+u*E,r[4]=c*d+h*_+u*b,r[7]=c*p+h*A+u*T,r[2]=f*v+m*w+g*E,r[5]=f*d+m*_+g*b,r[8]=f*p+m*A+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=t*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Da.makeScale(e,t)),this}rotate(e){return this.premultiply(Da.makeRotation(-e)),this}translate(e,t){return this.premultiply(Da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Da=new dt;bu={};Mu=new dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Su=new dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ar={[Gn]:{transfer:Lo,primaries:Do,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Mn]:{transfer:qt,primaries:Do,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Qo]:{transfer:Lo,primaries:Uo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Su),fromReference:i=>i.applyMatrix3(Mu)},[Rc]:{transfer:qt,primaries:Uo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Su),fromReference:i=>i.applyMatrix3(Mu).convertLinearToSRGB()}},N0=new Set([Gn,Qo]),kt={enabled:!0,_workingColorSpace:Gn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!N0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ar[e].toReference,s=Ar[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ar[i].primaries},getTransfer:function(i){return i===Yi?Lo:Ar[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Ar[e].luminanceCoefficients)}};Kl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ds===void 0&&(Ds=No("canvas")),Ds.width=e.width,Ds.height=e.height;let n=Ds.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=No("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zs(t[n]/255)*255):t[n]=Zs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},F0=0,Fo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=zr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ka(s[a].image)):r.push(ka(s[a]))}else r=ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};z0=0,ei=class i extends Ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ps,s=ps,r=En,a=ci,o=ui,l=hi,c=i.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=zr(),this.name="",this.source=new Fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vl:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vl:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=hh;ei.DEFAULT_ANISOTROPY=1;Ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],v=l[2],d=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,A=(m+1)/2,E=(p+1)/2,b=(h+f)/4,T=(u+v)/4,C=(g+d)/4;return _>A&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=T/n):A>E?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=b/s,r=C/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=C/r),this.set(n,s,r,t),this}let w=Math.sqrt((d-g)*(d-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(d-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends Ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ei(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Fo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zo=class extends ei{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Jl=class extends ei{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==m||h!==g){let d=1-o,p=l*f+c*m+h*g+u*v,w=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),b=Math.atan2(E,p*w);d=Math.sin(d*b)/E,o=Math.sin(o*b)/E}let A=o*w;if(l=l*d+f*A,c=c*d+m*A,h=h*d+g*A,u=u*d+v*A,d===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*m-c*f,e[t+1]=l*g+h*f+c*u-o*m,e[t+2]=c*g+h*m+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Na.copy(this).projectOnVector(e),this.sub(Na)}reflect(e){return this.sub(Na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Na=new $,wu=new Vt,gs=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),so.subVectors(this.max,Tr),Us.subVectors(e.a,Tr),ks.subVectors(e.b,Tr),Ns.subVectors(e.c,Tr),Vi.subVectors(ks,Us),Hi.subVectors(Ns,ks),ss.subVectors(Us,Ns);let t=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-ss.z,ss.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,ss.z,0,-ss.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-ss.y,ss.x,0];return!Fa(t,Us,ks,Ns,so)||(t=[1,0,0,0,1,0,0,0,1],!Fa(t,Us,ks,Ns,so))?!1:(ro.crossVectors(Vi,Hi),t=[ro.x,ro.y,ro.z],Fa(t,Us,ks,Ns,so))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new $,new $,new $,new $,new $,new $,new $,new $],oi=new $,io=new gs,Us=new $,ks=new $,Ns=new $,Vi=new $,Hi=new $,ss=new $,Tr=new $,so=new $,ro=new $,rs=new $;B0=new gs,Er=new $,za=new $,Dr=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):B0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(za)),this.expandByPoint(Er.copy(e.center).sub(za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new $,Ba=new $,oo=new $,Gi=new $,Oa=new $,ao=new $,Va=new $,$l=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ba.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(Ba);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=Gi.dot(this.direction),l=-Gi.dot(oo),c=Gi.lengthSq(),h=Math.abs(1-a*a),u,f,m,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ba).addScaledVector(oo,f),m}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){Oa.subVectors(t,e),ao.subVectors(n,e),Va.crossVectors(Oa,ao);let a=this.direction.dot(Va),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,e);let l=o*this.direction.dot(ao.crossVectors(Gi,ao));if(l<0)return null;let c=o*this.direction.dot(Oa.cross(Gi));if(c<0||l+c>a)return null;let h=-o*Gi.dot(Va);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,m,g,v,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,m,g,v,d)}set(e,t,n,s,r,a,o,l,c,h,u,f,m,g,v,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=g,p[11]=v,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,V0)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Wi.crossVectors(n,On),Wi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Wi.crossVectors(n,On)),Wi.normalize(),lo.crossVectors(On,Wi),s[0]=Wi.x,s[4]=lo.x,s[8]=On.x,s[1]=Wi.y,s[5]=lo.y,s[9]=On.y,s[2]=Wi.z,s[6]=lo.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],v=n[6],d=n[10],p=n[14],w=n[3],_=n[7],A=n[11],E=n[15],b=s[0],T=s[4],C=s[8],k=s[12],y=s[1],M=s[5],W=s[9],K=s[13],z=s[2],Q=s[6],F=s[10],J=s[14],L=s[3],P=s[7],q=s[11],se=s[15];return r[0]=a*b+o*y+l*z+c*L,r[4]=a*T+o*M+l*Q+c*P,r[8]=a*C+o*W+l*F+c*q,r[12]=a*k+o*K+l*J+c*se,r[1]=h*b+u*y+f*z+m*L,r[5]=h*T+u*M+f*Q+m*P,r[9]=h*C+u*W+f*F+m*q,r[13]=h*k+u*K+f*J+m*se,r[2]=g*b+v*y+d*z+p*L,r[6]=g*T+v*M+d*Q+p*P,r[10]=g*C+v*W+d*F+p*q,r[14]=g*k+v*K+d*J+p*se,r[3]=w*b+_*y+A*z+E*L,r[7]=w*T+_*M+A*Q+E*P,r[11]=w*C+_*W+A*F+E*q,r[15]=w*k+_*K+A*J+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],m=e[14],g=e[3],v=e[7],d=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*m-n*l*m)+v*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+d*(+t*c*u-t*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],m=e[11],g=e[12],v=e[13],d=e[14],p=e[15],w=u*d*c-v*f*c+v*l*m-o*d*m-u*l*p+o*f*p,_=g*f*c-h*d*c-g*l*m+a*d*m+h*l*p-a*f*p,A=h*v*c-g*u*c+g*o*m-a*v*m-h*o*p+a*u*p,E=g*u*l-h*v*l-g*o*f+a*v*f+h*o*d-a*u*d,b=t*w+n*_+s*A+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=w*T,e[1]=(v*f*r-u*d*r-v*s*m+n*d*m+u*s*p-n*f*p)*T,e[2]=(o*d*r-v*l*r+v*s*c-n*d*c-o*s*p+n*l*p)*T,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*m-n*l*m)*T,e[4]=_*T,e[5]=(h*d*r-g*f*r+g*s*m-t*d*m-h*s*p+t*f*p)*T,e[6]=(g*l*r-a*d*r-g*s*c+t*d*c+a*s*p-t*l*p)*T,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*m+t*l*m)*T,e[8]=A*T,e[9]=(g*u*r-h*v*r-g*n*m+t*v*m+h*n*p-t*u*p)*T,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*m-t*o*m)*T,e[12]=E*T,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*d+t*u*d)*T,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*d-t*o*d)*T,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,m=r*h,g=r*u,v=a*h,d=a*u,p=o*u,w=l*c,_=l*h,A=l*u,E=n.x,b=n.y,T=n.z;return s[0]=(1-(v+p))*E,s[1]=(m+A)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(m-A)*b,s[5]=(1-(f+p))*b,s[6]=(d+w)*b,s[7]=0,s[8]=(g+_)*T,s[9]=(d-w)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),a=Fs.set(s[4],s[5],s[6]).length(),o=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ai.copy(this);let c=1/r,h=1/a,u=1/o;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Li){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(o===Li)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ko)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Li){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,m=(n+s)*h,g,v;if(o===Li)g=(a+r)*u,v=-2*u;else if(o===ko)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fs=new $,ai=new Pt,O0=new $(0,0,0),V0=new $(1,1,1),Wi=new $,lo=new $,On=new $,Au=new Pt,Tu=new Vt,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H0=0,Eu=new $,zs=new Vt,Ti=new Pt,co=new $,Cr=new $,G0=new $,W0=new Vt,Cu=new $(1,0,0),Ru=new $(0,1,0),Pu=new $(0,0,1),Iu={type:"added"},X0={type:"removed"},Bs={type:"childadded",child:null},Ha={type:"childremoved",child:null},Pn=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new Rn,n=new Vt,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new dt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Pu,e)}translateOnAxis(e,t){return Eu.copy(e).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Cr,co,this.up):Ti.lookAt(co,Cr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Ti),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,G0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,W0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pn.DEFAULT_UP=new $(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;li=new $,Ei=new $,Ga=new $,Ci=new $,Os=new $,Vs=new $,Lu=new $,Wa=new $,Xa=new $,qa=new $,Ya=new Ct,Ka=new Ct,Za=new Ct,fs=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),Ei.subVectors(n,t),Ga.subVectors(e,t);let a=li.dot(li),o=li.dot(Ei),l=li.dot(Ga),c=Ei.dot(Ei),h=Ei.dot(Ga),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ya.setScalar(0),Ka.setScalar(0),Za.setScalar(0),Ya.fromBufferAttribute(e,t),Ka.fromBufferAttribute(e,n),Za.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ya,r.x),a.addScaledVector(Ka,r.y),a.addScaledVector(Za,r.z),a}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),Ei.subVectors(e,t),li.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),li.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),Vs.subVectors(r,n),Wa.subVectors(e,n);let l=Os.dot(Wa),c=Vs.dot(Wa);if(l<=0&&c<=0)return t.copy(n);Xa.subVectors(e,s);let h=Os.dot(Xa),u=Vs.dot(Xa);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Os,a);qa.subVectors(e,r);let m=Os.dot(qa),g=Vs.dot(qa);if(g>=0&&m<=g)return t.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Vs,o);let d=h*g-m*u;if(d<=0&&u-h>=0&&m-g>=0)return Lu.subVectors(r,s),o=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(Lu,o);let p=1/(d+v+f);return a=v*p,o=f*p,t.copy(n).addScaledVector(Os,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},uo={h:0,s:0,l:0};At=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=kt.workingColorSpace){if(e=I0(e,1),t=Nn(t,0,1),n=Nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ja(a,r,e+1/3),this.g=Ja(a,r,e),this.b=Ja(a,r,e-1/3)}return kt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=Sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return kt.fromWorkingColorSpace(bn.copy(this),e),Math.round(Nn(bn.r*255,0,255))*65536+Math.round(Nn(bn.g*255,0,255))*256+Math.round(Nn(bn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.fromWorkingColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=kt.workingColorSpace){return kt.fromWorkingColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Mn){kt.fromWorkingColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(uo);let n=La(Xi.h,uo.h,t),s=La(Xi.s,uo.s,t),r=La(Xi.l,uo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new At;At.NAMES=Sh;q0=0,nr=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Ys,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ll,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==al&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Oo=class extends nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},en=new $,ho=new Rt,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),n=kn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),n=kn(n,this.array),s=kn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),n=kn(n,this.array),s=kn(s,this.array),r=kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yu&&(e.usage=this.usage),e}},Vo=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ho=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},pn=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Y0=0,jn=new Pt,$a=new Pn,Hs=new $,Vn=new gs,Rr=new gs,un=new $,tn=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?Ho:Vo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return $a.lookAt(e),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new pn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Vn.min,Rr.min),Vn.expandByPoint(un),un.addVectors(Vn.max,Rr.max),Vn.expandByPoint(un)):(Vn.expandByPoint(Rr.min),Vn.expandByPoint(Rr.max))}Vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(e,c),un.add(Hs)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new $,l[C]=new $;let c=new $,h=new $,u=new $,f=new Rt,m=new Rt,g=new Rt,v=new $,d=new $;function p(C,k,y){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,k),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),m.sub(f),g.sub(f);let M=1/(m.x*g.y-g.x*m.y);isFinite(M)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(M),d.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(M),o[C].add(v),o[k].add(v),o[y].add(v),l[C].add(d),l[k].add(d),l[y].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,k=w.length;C<k;++C){let y=w[C],M=y.start,W=y.count;for(let K=M,z=M+W;K<z;K+=3)p(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let _=new $,A=new $,E=new $,b=new $;function T(C){E.fromBufferAttribute(s,C),b.copy(E);let k=o[C];_.copy(k),_.sub(E.multiplyScalar(E.dot(k))).normalize(),A.crossVectors(b,k);let M=A.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,M)}for(let C=0,k=w.length;C<k;++C){let y=w[C],M=y.start,W=y.count;for(let K=M,z=M+W;K<z;K+=3)T(e.getX(K+0)),T(e.getX(K+1)),T(e.getX(K+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new $,r=new $,a=new $,o=new $,l=new $,c=new $,h=new $,u=new $;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),v=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[m++]}return new yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new Pt,os=new $l,fo=new Dr,Uu=new $,po=new $,mo=new $,go=new $,ja=new $,xo=new $,ku=new $,vo=new $,Ot=class extends Pn{constructor(e=new tn,t=new Oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ja.fromBufferAttribute(u,e),a?xo.addScaledVector(ja,h):xo.addScaledVector(ja.sub(t),h))}t.add(xo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(fo.containsPoint(os.origin)===!1&&(os.intersectSphere(fo,Uu)===null||os.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Du.copy(r).invert(),os.copy(e.ray).applyMatrix4(Du),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let d=f[g],p=a[d.materialIndex],w=Math.max(d.start,m.start),_=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let A=w,E=_;A<E;A+=3){let b=o.getX(A),T=o.getX(A+1),C=o.getX(A+2);s=yo(this,p,e,n,c,h,u,b,T,C),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=g,p=v;d<p;d+=3){let w=o.getX(d),_=o.getX(d+1),A=o.getX(d+2);s=yo(this,a,e,n,c,h,u,w,_,A),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let d=f[g],p=a[d.materialIndex],w=Math.max(d.start,m.start),_=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let A=w,E=_;A<E;A+=3){let b=A,T=A+1,C=A+2;s=yo(this,p,e,n,c,h,u,b,T,C),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=g,p=v;d<p;d+=3){let w=d,_=d+1,A=d+2;s=yo(this,a,e,n,c,h,u,w,_,A),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};Ur=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pn(c,3)),this.setAttribute("normal",new pn(h,3)),this.setAttribute("uv",new pn(u,2));function g(v,d,p,w,_,A,E,b,T,C,k){let y=A/T,M=E/C,W=A/2,K=E/2,z=b/2,Q=T+1,F=C+1,J=0,L=0,P=new $;for(let q=0;q<F;q++){let se=q*M-K;for(let Ce=0;Ce<Q;Ce++){let De=Ce*y-W;P[v]=De*w,P[d]=se*_,P[p]=z,c.push(P.x,P.y,P.z),P[v]=0,P[d]=0,P[p]=b>0?1:-1,h.push(P.x,P.y,P.z),u.push(Ce/T),u.push(1-q/C),J+=1}}for(let q=0;q<C;q++)for(let se=0;se<T;se++){let Ce=f+se+Q*q,De=f+se+Q*(q+1),U=f+(se+1)+Q*(q+1),H=f+(se+1)+Q*q;l.push(Ce,De,H),l.push(De,U,H),L+=6}o.addGroup(m,L,k),m+=L,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};J0={clone:ir,merge:An},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=j0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},sr=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new $,Nu=new Rt,Fu=new Rt,Tn=class extends sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yl*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,Fu),t.subVectors(Fu,Nu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=-90,Ws=1,jl=class extends Pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Gs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Gs,Ws,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Gs,Ws,e,t);a.layers=this.layers,this.add(a);let o=new Tn(Gs,Ws,e,t);o.layers=this.layers,this.add(o);let l=new Tn(Gs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Gs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Go=class extends ei{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:js,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ql=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Go(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ur(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Ki});r.uniforms.tEquirect.value=t;let a=new Ot(s,r),o=t.minFilter;return t.minFilter===ci&&(t.minFilter=En),new jl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Qa=new $,Q0=new $,ep=new dt,Pi=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qa.subVectors(n,t).cross(Q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ep.getNormalMatrix(e),s=this.coplanarPoint(Qa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new Dr,_o=new $,kr=class{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Li){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],m=s[8],g=s[9],v=s[10],d=s[11],p=s[12],w=s[13],_=s[14],A=s[15];if(n[0].setComponents(l-r,f-c,d-m,A-p).normalize(),n[1].setComponents(l+r,f+c,d+m,A+p).normalize(),n[2].setComponents(l+a,f+h,d+g,A+w).normalize(),n[3].setComponents(l-a,f-h,d-g,A-w).normalize(),n[4].setComponents(l-o,f-u,d-v,A-_).normalize(),t===Li)n[5].setComponents(l+o,f+u,d+v,A+_).normalize();else if(t===ko)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_o.x=s.normal.x>0?e.max.x:e.min.x,_o.y=s.normal.y>0?e.max.y:e.min.y,_o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Wo=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,m=[],g=[],v=[],d=[];for(let p=0;p<h;p++){let w=p*f-a;for(let _=0;_<c;_++){let A=_*u-r;g.push(A,-w,0),v.push(0,0,1),d.push(_/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let _=w+c*p,A=w+c*(p+1),E=w+1+c*(p+1),b=w+1+c*p;m.push(_,A,b),m.push(A,E,b)}this.setIndex(m),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(v,3)),this.setAttribute("uv",new pn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,mp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,gp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ap=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ep=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Kp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,em=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Om=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ug=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_g=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ag=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ig=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Dg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bt={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:sp,alphamap_pars_fragment:rp,alphatest_fragment:op,alphatest_pars_fragment:ap,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:up,batching_vertex:hp,begin_vertex:fp,beginnormal_vertex:dp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:yp,clipping_planes_vertex:_p,color_fragment:bp,color_pars_fragment:Mp,color_pars_vertex:Sp,color_vertex:wp,common:Ap,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:Cp,displacementmap_vertex:Rp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Ip,colorspace_fragment:Lp,colorspace_pars_fragment:Dp,envmap_fragment:Up,envmap_common_pars_fragment:kp,envmap_pars_fragment:Np,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Kp,envmap_vertex:zp,fog_vertex:Bp,fog_pars_vertex:Op,fog_fragment:Vp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Zp,lights_toon_pars_fragment:Jp,lights_phong_fragment:$p,lights_phong_pars_fragment:jp,lights_physical_fragment:Qp,lights_physical_pars_fragment:em,lights_fragment_begin:tm,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:am,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:um,map_particle_pars_fragment:hm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:xm,morphtarget_vertex:vm,normal_fragment_begin:ym,normal_fragment_maps:_m,normal_pars_fragment:bm,normal_pars_vertex:Mm,normal_vertex:Sm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Cm,opaque_fragment:Rm,packing:Pm,premultiplied_alpha_fragment:Im,project_vertex:Lm,dithering_fragment:Dm,dithering_pars_fragment:Um,roughnessmap_fragment:km,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:zm,shadowmap_vertex:Bm,shadowmask_pars_fragment:Om,skinbase_vertex:Vm,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:Km,transmission_fragment:Zm,transmission_pars_fragment:Jm,uv_pars_fragment:$m,uv_pars_vertex:jm,uv_vertex:Qm,worldpos_vertex:eg,background_vert:tg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:og,depth_vert:ag,depth_frag:lg,distanceRGBA_vert:cg,distanceRGBA_frag:ug,equirect_vert:hg,equirect_frag:fg,linedashed_vert:dg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:xg,meshlambert_frag:vg,meshmatcap_vert:yg,meshmatcap_frag:_g,meshnormal_vert:bg,meshnormal_frag:Mg,meshphong_vert:Sg,meshphong_frag:wg,meshphysical_vert:Ag,meshphysical_frag:Tg,meshtoon_vert:Eg,meshtoon_frag:Cg,points_vert:Rg,points_frag:Pg,shadow_vert:Ig,shadow_frag:Lg,sprite_vert:Dg,sprite_frag:Ug},$e={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},bi={basic:{uniforms:An([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:An([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new At(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:An([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:An([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:An([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new At(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:An([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:An([$e.points,$e.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:An([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:An([$e.common,$e.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:An([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:An([$e.sprite,$e.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:An([$e.common,$e.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:An([$e.lights,$e.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};bi.physical={uniforms:An([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};bo={r:0,b:0,g:0},ls=new Rn,kg=new Pt;xs=class extends sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qs=4,zu=[.125,.215,.35,.446,.526,.582],ds=20,el=new xs,Bu=new At,tl=null,nl=0,il=0,sl=!1,us=(1+Math.sqrt(5))/2,Xs=1/us,Ou=[new $(-us,Xs,0),new $(us,Xs,0),new $(-Xs,0,us),new $(Xs,0,us),new $(0,us,-Xs),new $(0,us,Xs),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Xo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){tl=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tl,nl,il),this._renderer.xr.enabled=sl,e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tl=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:bs,format:ui,colorSpace:Gn,depthBuffer:!1},s=Vu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(r)),this._blurMaterial=Gg(r,e,t)}return s}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,el)}_sceneToCubeUV(e,t,n,s){let o=new Tn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Bu),h.toneMapping=Zi,h.autoClear=!1;let m=new Oo({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),g=new Ot(new Ur,m),v=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,v=!0):(m.color.copy(Bu),v=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Mo(s,w*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===js||e.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Mo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,el)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ou[(s-r-1)%Ou.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ot(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ds-1),v=r/g,d=isFinite(r)?1+Math.floor(h*v):ds;d>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ds}`);let p=[],w=0;for(let T=0;T<ds;++T){let C=T/v,k=Math.exp(-C*C/2);p.push(k),T===0?w+=k:T<d&&(w+=2*k)}for(let T=0;T<p.length;T++)p[T]=p[T]/w;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let A=this._sizeLods[s],E=3*A*(s>_-qs?s-_+qs:0),b=4*(this._cubeSize-A);Mo(t,E,b,3*A,2*A),l.setRenderTarget(t),l.render(u,el)}};vs=class extends ei{constructor(e,t,n,s,r,a,o,l,c,h=Ks){if(h!==Ks&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ks&&(n=ms),n===void 0&&h===tr&&(n=er),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Th=new ei,Wu=new vs(1,1),Eh=new zo,Ch=new Jl,Rh=new Go,Xu=[],qu=[],Yu=new Float32Array(16),Ku=new Float32Array(9),Zu=new Float32Array(4);ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g1(t.type)}},tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N1(t.type)}},nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},rl=/(\w+)(\])?(\[|\.)?/g;Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);F1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};z1=37297,B1=0;So=new $;K1=/^[ \t]*#include +<([\w\d./]+)>/gm;Z1=new Map;$1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;rx=0,sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rc(e),t.set(e,n)),n}},rc=class{constructor(e){this.id=rx++,this.code=e,this.usedTimes=0}};fx=0;oc=class extends nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ac=class extends nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;yx={[cl]:ul,[hl]:pl,[fl]:ml,[$s]:dl,[ul]:cl,[pl]:hl,[ml]:fl,[dl]:$s};lc=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Mi=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wx={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),p=this._getHandJoint(c,v);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new ei,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:Ax,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Wo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends Ji{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null,v=new cc,d=t.getContextAttributes(),p=null,w=null,_=[],A=[],E=new Rt,b=null,T=new Tn;T.layers.enable(1),T.viewport=new Ct;let C=new Tn;C.layers.enable(2),C.viewport=new Ct;let k=[T,C],y=new lc;y.layers.enable(1),y.layers.enable(2);let M=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let H=_[U];return H===void 0&&(H=new Ir,_[U]=H),H.getTargetRaySpace()},this.getControllerGrip=function(U){let H=_[U];return H===void 0&&(H=new Ir,_[U]=H),H.getGripSpace()},this.getHand=function(U){let H=_[U];return H===void 0&&(H=new Ir,_[U]=H),H.getHandSpace()};function K(U){let H=A.indexOf(U.inputSource);if(H===-1)return;let j=_[H];j!==void 0&&(j.update(U.inputSource,U.frame,c||a),j.dispatchEvent({type:U.type,data:U.inputSource}))}function z(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let U=0;U<_.length;U++){let H=A[U];H!==null&&(A[U]=null,_[U].disconnect(H))}M=null,W=null,v.reset(),e.setRenderTarget(p),m=null,f=null,u=null,s=null,w=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),d.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){let H={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Cn(m.framebufferWidth,m.framebufferHeight,{format:ui,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}else{let H=null,j=null,te=null;d.depth&&(te=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=d.stencil?tr:Ks,j=d.stencil?er:ms);let xe={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Cn(f.textureWidth,f.textureHeight,{format:ui,type:hi,depthTexture:new vs(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(U){for(let H=0;H<U.removed.length;H++){let j=U.removed[H],te=A.indexOf(j);te>=0&&(A[te]=null,_[te].disconnect(j))}for(let H=0;H<U.added.length;H++){let j=U.added[H],te=A.indexOf(j);if(te===-1){for(let _e=0;_e<_.length;_e++)if(_e>=A.length){A.push(j),te=_e;break}else if(A[_e]===null){A[_e]=j,te=_e;break}if(te===-1)break}let xe=_[te];xe&&xe.connect(j)}}let F=new $,J=new $;function L(U,H,j){F.setFromMatrixPosition(H.matrixWorld),J.setFromMatrixPosition(j.matrixWorld);let te=F.distanceTo(J),xe=H.projectionMatrix.elements,_e=j.projectionMatrix.elements,he=xe[14]/(xe[10]-1),oe=xe[14]/(xe[10]+1),ce=(xe[9]+1)/xe[5],I=(xe[9]-1)/xe[5],be=(xe[8]-1)/xe[0],le=(_e[8]+1)/_e[0],de=he*be,N=he*le,ee=te/(-be+le),Z=ee*-be;if(H.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Z),U.translateZ(ee),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),xe[10]===-1)U.projectionMatrix.copy(H.projectionMatrix),U.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let S=he+ee,x=oe+ee,D=de-Z,B=N+(te-Z),X=ce*oe/x*S,Y=I*oe/x*S;U.projectionMatrix.makePerspective(D,B,X,Y,S,x),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function P(U,H){H===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(H.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let H=U.near,j=U.far;v.texture!==null&&(v.depthNear>0&&(H=v.depthNear),v.depthFar>0&&(j=v.depthFar)),y.near=C.near=T.near=H,y.far=C.far=T.far=j,(M!==y.near||W!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,W=y.far);let te=U.parent,xe=y.cameras;P(y,te);for(let _e=0;_e<xe.length;_e++)P(xe[_e],te);xe.length===2?L(y,T,C):y.projectionMatrix.copy(T.projectionMatrix),q(U,y,te)};function q(U,H,j){j===null?U.matrix.copy(H.matrixWorld):(U.matrix.copy(j.matrixWorld),U.matrix.invert(),U.matrix.multiply(H.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(H.projectionMatrix),U.projectionMatrixInverse.copy(H.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Yl*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(U){l=U,f!==null&&(f.fixedFoveation=U),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=U)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let se=null;function Ce(U,H){if(h=H.getViewerPose(c||a),g=H,h!==null){let j=h.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let te=!1;j.length!==y.cameras.length&&(y.cameras.length=0,te=!0);for(let _e=0;_e<j.length;_e++){let he=j[_e],oe=null;if(m!==null)oe=m.getViewport(he);else{let I=u.getViewSubImage(f,he);oe=I.viewport,_e===0&&(e.setRenderTargetTextures(w,I.colorTexture,f.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(w))}let ce=k[_e];ce===void 0&&(ce=new Tn,ce.layers.enable(_e),ce.viewport=new Ct,k[_e]=ce),ce.matrix.fromArray(he.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(he.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(oe.x,oe.y,oe.width,oe.height),_e===0&&(y.matrix.copy(ce.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),te===!0&&y.cameras.push(ce)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")){let _e=u.getDepthInformation(j[0]);_e&&_e.isValid&&_e.texture&&v.init(e,_e,s.renderState)}}for(let j=0;j<_.length;j++){let te=A[j],xe=_[j];te!==null&&xe!==void 0&&xe.update(te,H,c||a)}se&&se(U,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let De=new Ah;De.setAnimationLoop(Ce),this.setAnimationLoop=function(U){se=U},this.dispose=function(){}}},cs=new Rn,Ex=new Pt;qo=class{constructor(e={}){let{canvas:t=L0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),g=new Int32Array(4),v=null,d=null,p=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=Zi,this.toneMappingExposure=1;let _=this,A=!1,E=0,b=0,T=null,C=-1,k=null,y=new Ct,M=new Ct,W=null,K=new At(0),z=0,Q=t.width,F=t.height,J=1,L=null,P=null,q=new Ct(0,0,Q,F),se=new Ct(0,0,Q,F),Ce=!1,De=new kr,U=!1,H=!1,j=new Pt,te=new Pt,xe=new $,_e=new Ct,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ce(){return T===null?J:1}let I=n;function be(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),I===null){let G="webgl2";if(I=be(G,R),I===null)throw be(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let le,de,N,ee,Z,S,x,D,B,X,Y,pe,me,Se,ke,we,Ie,Ae,fe,ue,ye,Me,Le,V;function ve(){le=new Xg(I),le.init(),Me=new Sx(I,le),de=new Bg(I,le,e,Me),N=new _x(I),de.reverseDepthBuffer&&N.buffers.depth.setReversed(!0),ee=new Kg(I),Z=new ax,S=new Mx(I,le,N,Z,de,Me,ee),x=new Vg(_),D=new Wg(_),B=new tp(I),Le=new Fg(I,B),X=new qg(I,B,ee,Le),Y=new Jg(I,X,B,ee),fe=new Zg(I,de,S),we=new Og(Z),pe=new ox(_,x,D,le,de,Le,we),me=new Cx(_,Z),Se=new cx,ke=new mx(le),Ae=new Ng(_,x,D,N,Y,f,l),Ie=new vx(_,Y,de),V=new Rx(I,ee,de,N),ue=new zg(I,le,ee),ye=new Yg(I,le,ee),ee.programs=pe.programs,_.capabilities=de,_.extensions=le,_.properties=Z,_.renderLists=Se,_.shadowMap=Ie,_.state=N,_.info=ee}ve();let re=new uc(_,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(Q,F,!1))},this.getSize=function(R){return R.set(Q,F)},this.setSize=function(R,G,ne=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,F=G,t.width=Math.floor(R*J),t.height=Math.floor(G*J),ne===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Q*J,F*J).floor()},this.setDrawingBufferSize=function(R,G,ne){Q=R,F=G,J=ne,t.width=Math.floor(R*ne),t.height=Math.floor(G*ne),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(y)},this.getViewport=function(R){return R.copy(q)},this.setViewport=function(R,G,ne,ae){R.isVector4?q.set(R.x,R.y,R.z,R.w):q.set(R,G,ne,ae),N.viewport(y.copy(q).multiplyScalar(J).round())},this.getScissor=function(R){return R.copy(se)},this.setScissor=function(R,G,ne,ae){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,G,ne,ae),N.scissor(M.copy(se).multiplyScalar(J).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(R){N.setScissorTest(Ce=R)},this.setOpaqueSort=function(R){L=R},this.setTransparentSort=function(R){P=R},this.getClearColor=function(R){return R.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(R=!0,G=!0,ne=!0){let ae=0;if(R){let ie=!1;if(T!==null){let Pe=T.texture.format;ie=Pe===Cc||Pe===Ec||Pe===Tc}if(ie){let Pe=T.texture.type,ze=Pe===hi||Pe===ms||Pe===Lr||Pe===er||Pe===wc||Pe===Ac,Ke=Ae.getClearColor(),Re=Ae.getClearAlpha(),Ve=Ke.r,We=Ke.g,Je=Ke.b;ze?(m[0]=Ve,m[1]=We,m[2]=Je,m[3]=Re,I.clearBufferuiv(I.COLOR,0,m)):(g[0]=Ve,g[1]=We,g[2]=Je,g[3]=Re,I.clearBufferiv(I.COLOR,0,g))}else ae|=I.COLOR_BUFFER_BIT}G&&(ae|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ne&&(ae|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Se.dispose(),ke.dispose(),Z.dispose(),x.dispose(),D.dispose(),Y.dispose(),Le.dispose(),V.dispose(),pe.dispose(),re.dispose(),re.removeEventListener("sessionstart",Ft),re.removeEventListener("sessionend",zt),Ht.stop()};function ge(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=ee.autoReset,G=Ie.enabled,ne=Ie.autoUpdate,ae=Ie.needsUpdate,ie=Ie.type;ve(),ee.autoReset=R,Ie.enabled=G,Ie.autoUpdate=ne,Ie.needsUpdate=ae,Ie.type=ie}function Ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Be(R){let G=R.target;G.removeEventListener("dispose",Be),qe(G)}function qe(R){et(R),Z.remove(R)}function et(R){let G=Z.get(R).programs;G!==void 0&&(G.forEach(function(ne){pe.releaseProgram(ne)}),R.isShaderMaterial&&pe.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ne,ae,ie,Pe){G===null&&(G=he);let ze=ie.isMesh&&ie.matrixWorld.determinant()<0,Ke=vn(R,G,ne,ae,ie);N.setMaterial(ae,ze);let Re=ne.index,Ve=1;if(ae.wireframe===!0){if(Re=X.getWireframeAttribute(ne),Re===void 0)return;Ve=2}let We=ne.drawRange,Je=ne.attributes.position,ut=We.start*Ve,Mt=(We.start+We.count)*Ve;Pe!==null&&(ut=Math.max(ut,Pe.start*Ve),Mt=Math.min(Mt,(Pe.start+Pe.count)*Ve)),Re!==null?(ut=Math.max(ut,0),Mt=Math.min(Mt,Re.count)):Je!=null&&(ut=Math.max(ut,0),Mt=Math.min(Mt,Je.count));let ft=Mt-ut;if(ft<0||ft===1/0)return;Le.setup(ie,ae,Ke,ne,Re);let at,Qe=ue;if(Re!==null&&(at=B.get(Re),Qe=ye,Qe.setIndex(at)),ie.isMesh)ae.wireframe===!0?(N.setLineWidth(ae.wireframeLinewidth*ce()),Qe.setMode(I.LINES)):Qe.setMode(I.TRIANGLES);else if(ie.isLine){let Ze=ae.linewidth;Ze===void 0&&(Ze=1),N.setLineWidth(Ze*ce()),ie.isLineSegments?Qe.setMode(I.LINES):ie.isLineLoop?Qe.setMode(I.LINE_LOOP):Qe.setMode(I.LINE_STRIP)}else ie.isPoints?Qe.setMode(I.POINTS):ie.isSprite&&Qe.setMode(I.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Qe.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Qe.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Ze=ie._multiDrawStarts,ht=ie._multiDrawCounts,mt=ie._multiDrawCount,Dt=Re?B.get(Re).bytesPerElement:1,Ne=Z.get(ae).currentProgram.getUniforms();for(let nt=0;nt<mt;nt++)Ne.setValue(I,"_gl_DrawID",nt),Qe.render(Ze[nt]/Dt,ht[nt])}else if(ie.isInstancedMesh)Qe.renderInstances(ut,ft,ie.count);else if(ne.isInstancedBufferGeometry){let Ze=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ht=Math.min(ne.instanceCount,Ze);Qe.renderInstances(ut,ft,ht)}else Qe.render(ut,ft)};function Fe(R,G,ne){R.transparent===!0&&R.side===Hn&&R.forceSinglePass===!1?(R.side=zn,R.needsUpdate=!0,Bt(R,G,ne),R.side=Qn,R.needsUpdate=!0,Bt(R,G,ne),R.side=Hn):Bt(R,G,ne)}this.compile=function(R,G,ne=null){ne===null&&(ne=R),d=ke.get(ne),d.init(G),w.push(d),ne.traverseVisible(function(ie){ie.isLight&&ie.layers.test(G.layers)&&(d.pushLight(ie),ie.castShadow&&d.pushShadow(ie))}),R!==ne&&R.traverseVisible(function(ie){ie.isLight&&ie.layers.test(G.layers)&&(d.pushLight(ie),ie.castShadow&&d.pushShadow(ie))}),d.setupLights();let ae=new Set;return R.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Pe=ie.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let Ke=Pe[ze];Fe(Ke,ne,ie),ae.add(Ke)}else Fe(Pe,ne,ie),ae.add(Pe)}),w.pop(),d=null,ae},this.compileAsync=function(R,G,ne=null){let ae=this.compile(R,G,ne);return new Promise(ie=>{function Pe(){if(ae.forEach(function(ze){Z.get(ze).currentProgram.isReady()&&ae.delete(ze)}),ae.size===0){ie(R);return}setTimeout(Pe,10)}le.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let je=null;function _t(R){je&&je(R)}function Ft(){Ht.stop()}function zt(){Ht.start()}let Ht=new Ah;Ht.setAnimationLoop(_t),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(R){je=R,re.setAnimationLoop(R),R===null?Ht.stop():Ht.start()},re.addEventListener("sessionstart",Ft),re.addEventListener("sessionend",zt),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(G),G=re.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,G,T),d=ke.get(R,w.length),d.init(G),w.push(d),te.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),De.setFromProjectionMatrix(te),H=this.localClippingEnabled,U=we.init(this.clippingPlanes,H),v=Se.get(R,p.length),v.init(),p.push(v),re.enabled===!0&&re.isPresenting===!0){let Pe=_.xr.getDepthSensingMesh();Pe!==null&&Et(Pe,G,-1/0,_.sortObjects)}Et(R,G,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(L,P),oe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,oe&&Ae.addToRenderList(v,R),this.info.render.frame++,U===!0&&we.beginShadows();let ne=d.state.shadowsArray;Ie.render(ne,R,G),U===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=v.opaque,ie=v.transmissive;if(d.setupLights(),G.isArrayCamera){let Pe=G.cameras;if(ie.length>0)for(let ze=0,Ke=Pe.length;ze<Ke;ze++){let Re=Pe[ze];jt(ae,ie,R,Re)}oe&&Ae.render(R);for(let ze=0,Ke=Pe.length;ze<Ke;ze++){let Re=Pe[ze];Yt(v,R,Re,Re.viewport)}}else ie.length>0&&jt(ae,ie,R,G),oe&&Ae.render(R),Yt(v,R,G);T!==null&&(S.updateMultisampleRenderTarget(T),S.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(_,R,G),Le.resetDefaultState(),C=-1,k=null,w.pop(),w.length>0?(d=w[w.length-1],U===!0&&we.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Et(R,G,ne,ae){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||De.intersectsSprite(R)){ae&&_e.setFromMatrixPosition(R.matrixWorld).applyMatrix4(te);let ze=Y.update(R),Ke=R.material;Ke.visible&&v.push(R,ze,Ke,ne,_e.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||De.intersectsObject(R))){let ze=Y.update(R),Ke=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_e.copy(R.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),_e.copy(ze.boundingSphere.center)),_e.applyMatrix4(R.matrixWorld).applyMatrix4(te)),Array.isArray(Ke)){let Re=ze.groups;for(let Ve=0,We=Re.length;Ve<We;Ve++){let Je=Re[Ve],ut=Ke[Je.materialIndex];ut&&ut.visible&&v.push(R,ze,ut,ne,_e.z,Je)}}else Ke.visible&&v.push(R,ze,Ke,ne,_e.z,null)}}let Pe=R.children;for(let ze=0,Ke=Pe.length;ze<Ke;ze++)Et(Pe[ze],G,ne,ae)}function Yt(R,G,ne,ae){let ie=R.opaque,Pe=R.transmissive,ze=R.transparent;d.setupLightsView(ne),U===!0&&we.setGlobalState(_.clippingPlanes,ne),ae&&N.viewport(y.copy(ae)),ie.length>0&&$t(ie,G,ne),Pe.length>0&&$t(Pe,G,ne),ze.length>0&&$t(ze,G,ne),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function jt(R,G,ne,ae){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ae.id]===void 0&&(d.state.transmissionRenderTarget[ae.id]=new Cn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?bs:hi,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));let Pe=d.state.transmissionRenderTarget[ae.id],ze=ae.viewport||y;Pe.setSize(ze.z,ze.w);let Ke=_.getRenderTarget();_.setRenderTarget(Pe),_.getClearColor(K),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),oe&&Ae.render(ne);let Re=_.toneMapping;_.toneMapping=Zi;let Ve=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),d.setupLightsView(ae),U===!0&&we.setGlobalState(_.clippingPlanes,ae),$t(R,ne,ae),S.updateMultisampleRenderTarget(Pe),S.updateRenderTargetMipmap(Pe),le.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Je=0,ut=G.length;Je<ut;Je++){let Mt=G[Je],ft=Mt.object,at=Mt.geometry,Qe=Mt.material,Ze=Mt.group;if(Qe.side===Hn&&ft.layers.test(ae.layers)){let ht=Qe.side;Qe.side=zn,Qe.needsUpdate=!0,Bn(ft,ne,ae,at,Qe,Ze),Qe.side=ht,Qe.needsUpdate=!0,We=!0}}We===!0&&(S.updateMultisampleRenderTarget(Pe),S.updateRenderTargetMipmap(Pe))}_.setRenderTarget(Ke),_.setClearColor(K,z),Ve!==void 0&&(ae.viewport=Ve),_.toneMapping=Re}function $t(R,G,ne){let ae=G.isScene===!0?G.overrideMaterial:null;for(let ie=0,Pe=R.length;ie<Pe;ie++){let ze=R[ie],Ke=ze.object,Re=ze.geometry,Ve=ae===null?ze.material:ae,We=ze.group;Ke.layers.test(ne.layers)&&Bn(Ke,G,ne,Re,Ve,We)}}function Bn(R,G,ne,ae,ie,Pe){R.onBeforeRender(_,G,ne,ae,ie,Pe),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(_,G,ne,ae,R,Pe),ie.transparent===!0&&ie.side===Hn&&ie.forceSinglePass===!1?(ie.side=zn,ie.needsUpdate=!0,_.renderBufferDirect(ne,G,ae,ie,R,Pe),ie.side=Qn,ie.needsUpdate=!0,_.renderBufferDirect(ne,G,ae,ie,R,Pe),ie.side=Hn):_.renderBufferDirect(ne,G,ae,ie,R,Pe),R.onAfterRender(_,G,ne,ae,ie,Pe)}function Bt(R,G,ne){G.isScene!==!0&&(G=he);let ae=Z.get(R),ie=d.state.lights,Pe=d.state.shadowsArray,ze=ie.state.version,Ke=pe.getParameters(R,ie.state,Pe,G,ne),Re=pe.getProgramCacheKey(Ke),Ve=ae.programs;ae.environment=R.isMeshStandardMaterial?G.environment:null,ae.fog=G.fog,ae.envMap=(R.isMeshStandardMaterial?D:x).get(R.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",Be),Ve=new Map,ae.programs=Ve);let We=Ve.get(Re);if(We!==void 0){if(ae.currentProgram===We&&ae.lightsStateVersion===ze)return xn(R,Ke),We}else Ke.uniforms=pe.getUniforms(R),R.onBeforeCompile(Ke,_),We=pe.acquireProgram(Ke,Re),Ve.set(Re,We),ae.uniforms=Ke.uniforms;let Je=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=we.uniform),xn(R,Ke),ae.needsLights=vt(R),ae.lightsStateVersion=ze,ae.needsLights&&(Je.ambientLightColor.value=ie.state.ambient,Je.lightProbe.value=ie.state.probe,Je.directionalLights.value=ie.state.directional,Je.directionalLightShadows.value=ie.state.directionalShadow,Je.spotLights.value=ie.state.spot,Je.spotLightShadows.value=ie.state.spotShadow,Je.rectAreaLights.value=ie.state.rectArea,Je.ltc_1.value=ie.state.rectAreaLTC1,Je.ltc_2.value=ie.state.rectAreaLTC2,Je.pointLights.value=ie.state.point,Je.pointLightShadows.value=ie.state.pointShadow,Je.hemisphereLights.value=ie.state.hemi,Je.directionalShadowMap.value=ie.state.directionalShadowMap,Je.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Je.spotShadowMap.value=ie.state.spotShadowMap,Je.spotLightMatrix.value=ie.state.spotLightMatrix,Je.spotLightMap.value=ie.state.spotLightMap,Je.pointShadowMap.value=ie.state.pointShadowMap,Je.pointShadowMatrix.value=ie.state.pointShadowMatrix),ae.currentProgram=We,ae.uniformsList=null,We}function Gt(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Js.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function xn(R,G){let ne=Z.get(R);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function vn(R,G,ne,ae,ie){G.isScene!==!0&&(G=he),S.resetTextureUnits();let Pe=G.fog,ze=ae.isMeshStandardMaterial?G.environment:null,Ke=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Gn,Re=(ae.isMeshStandardMaterial?D:x).get(ae.envMap||ze),Ve=ae.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,We=!!ne.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Je=!!ne.morphAttributes.position,ut=!!ne.morphAttributes.normal,Mt=!!ne.morphAttributes.color,ft=Zi;ae.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ft=_.toneMapping);let at=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Qe=at!==void 0?at.length:0,Ze=Z.get(ae),ht=d.state.lights;if(U===!0&&(H===!0||R!==k)){let gt=R===k&&ae.id===C;we.setState(ae,R,gt)}let mt=!1;ae.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==ht.state.version||Ze.outputColorSpace!==Ke||ie.isBatchedMesh&&Ze.batching===!1||!ie.isBatchedMesh&&Ze.batching===!0||ie.isBatchedMesh&&Ze.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Ze.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Ze.instancing===!1||!ie.isInstancedMesh&&Ze.instancing===!0||ie.isSkinnedMesh&&Ze.skinning===!1||!ie.isSkinnedMesh&&Ze.skinning===!0||ie.isInstancedMesh&&Ze.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ze.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ze.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ze.instancingMorph===!1&&ie.morphTexture!==null||Ze.envMap!==Re||ae.fog===!0&&Ze.fog!==Pe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==we.numPlanes||Ze.numIntersection!==we.numIntersection)||Ze.vertexAlphas!==Ve||Ze.vertexTangents!==We||Ze.morphTargets!==Je||Ze.morphNormals!==ut||Ze.morphColors!==Mt||Ze.toneMapping!==ft||Ze.morphTargetsCount!==Qe)&&(mt=!0):(mt=!0,Ze.__version=ae.version);let Dt=Ze.currentProgram;mt===!0&&(Dt=Bt(ae,G,ie));let Ne=!1,nt=!1,tt=!1,it=Dt.getUniforms(),pt=Ze.uniforms;if(N.useProgram(Dt.program)&&(Ne=!0,nt=!0,tt=!0),ae.id!==C&&(C=ae.id,nt=!0),Ne||k!==R){de.reverseDepthBuffer?(j.copy(R.projectionMatrix),U0(j),k0(j),it.setValue(I,"projectionMatrix",j)):it.setValue(I,"projectionMatrix",R.projectionMatrix),it.setValue(I,"viewMatrix",R.matrixWorldInverse);let gt=it.map.cameraPosition;gt!==void 0&&gt.setValue(I,xe.setFromMatrixPosition(R.matrixWorld)),de.logarithmicDepthBuffer&&it.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&it.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,nt=!0,tt=!0)}if(ie.isSkinnedMesh){it.setOptional(I,ie,"bindMatrix"),it.setOptional(I,ie,"bindMatrixInverse");let gt=ie.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),it.setValue(I,"boneTexture",gt.boneTexture,S))}ie.isBatchedMesh&&(it.setOptional(I,ie,"batchingTexture"),it.setValue(I,"batchingTexture",ie._matricesTexture,S),it.setOptional(I,ie,"batchingIdTexture"),it.setValue(I,"batchingIdTexture",ie._indirectTexture,S),it.setOptional(I,ie,"batchingColorTexture"),ie._colorsTexture!==null&&it.setValue(I,"batchingColorTexture",ie._colorsTexture,S));let lt=ne.morphAttributes;if((lt.position!==void 0||lt.normal!==void 0||lt.color!==void 0)&&fe.update(ie,ne,Dt),(nt||Ze.receiveShadow!==ie.receiveShadow)&&(Ze.receiveShadow=ie.receiveShadow,it.setValue(I,"receiveShadow",ie.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(pt.envMap.value=Re,pt.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&G.environment!==null&&(pt.envMapIntensity.value=G.environmentIntensity),nt&&(it.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ze.needsLights&&He(pt,tt),Pe&&ae.fog===!0&&me.refreshFogUniforms(pt,Pe),me.refreshMaterialUniforms(pt,ae,J,F,d.state.transmissionRenderTarget[R.id]),Js.upload(I,Gt(Ze),pt,S)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Js.upload(I,Gt(Ze),pt,S),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&it.setValue(I,"center",ie.center),it.setValue(I,"modelViewMatrix",ie.modelViewMatrix),it.setValue(I,"normalMatrix",ie.normalMatrix),it.setValue(I,"modelMatrix",ie.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let gt=ae.uniformsGroups;for(let St=0,fn=gt.length;St<fn;St++){let Ut=gt[St];V.update(Ut,Dt),V.bind(Ut,Dt)}}return Dt}function He(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function vt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,G,ne){Z.get(R.texture).__webglTexture=G,Z.get(R.depthTexture).__webglTexture=ne;let ae=Z.get(R);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=ne===void 0,ae.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){let ne=Z.get(R);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,ne=0){T=R,E=G,b=ne;let ae=!0,ie=null,Pe=!1,ze=!1;if(R){let Re=Z.get(R);if(Re.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(I.FRAMEBUFFER,null),ae=!1;else if(Re.__webglFramebuffer===void 0)S.setupRenderTarget(R);else if(Re.__hasExternalTextures)S.rebindTextures(R,Z.get(R.texture).__webglTexture,Z.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Je=R.depthTexture;if(Re.__boundDepthTexture!==Je){if(Je!==null&&Z.has(Je)&&(R.width!==Je.image.width||R.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(R)}}let Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ze=!0);let We=Z.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[G])?ie=We[G][ne]:ie=We[G],Pe=!0):R.samples>0&&S.useMultisampledRTT(R)===!1?ie=Z.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?ie=We[ne]:ie=We,y.copy(R.viewport),M.copy(R.scissor),W=R.scissorTest}else y.copy(q).multiplyScalar(J).floor(),M.copy(se).multiplyScalar(J).floor(),W=Ce;if(N.bindFramebuffer(I.FRAMEBUFFER,ie)&&ae&&N.drawBuffers(R,ie),N.viewport(y),N.scissor(M),N.setScissorTest(W),Pe){let Re=Z.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,ne)}else if(ze){let Re=Z.get(R.texture),Ve=G||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.__webglTexture,ne||0,Ve)}C=-1},this.readRenderTargetPixels=function(R,G,ne,ae,ie,Pe,ze){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Ke=Ke[ze]),Ke){N.bindFramebuffer(I.FRAMEBUFFER,Ke);try{let Re=R.texture,Ve=Re.format,We=Re.type;if(!de.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-ae&&ne>=0&&ne<=R.height-ie&&I.readPixels(G,ne,ae,ie,Me.convert(Ve),Me.convert(We),Pe)}finally{let Re=T!==null?Z.get(T).__webglFramebuffer:null;N.bindFramebuffer(I.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(R,G,ne,ae,ie,Pe,ze){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Ke=Ke[ze]),Ke){let Re=R.texture,Ve=Re.format,We=Re.type;if(!de.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-ae&&ne>=0&&ne<=R.height-ie){N.bindFramebuffer(I.FRAMEBUFFER,Ke);let Je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.bufferData(I.PIXEL_PACK_BUFFER,Pe.byteLength,I.STREAM_READ),I.readPixels(G,ne,ae,ie,Me.convert(Ve),Me.convert(We),0);let ut=T!==null?Z.get(T).__webglFramebuffer:null;N.bindFramebuffer(I.FRAMEBUFFER,ut);let Mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await D0(I,Mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Pe),I.deleteBuffer(Je),I.deleteSync(Mt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,ne=0){R.isTexture!==!0&&(Po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);let ae=Math.pow(2,-ne),ie=Math.floor(R.image.width*ae),Pe=Math.floor(R.image.height*ae),ze=G!==null?G.x:0,Ke=G!==null?G.y:0;S.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,ne,0,0,ze,Ke,ie,Pe),N.unbindTexture()},this.copyTextureToTexture=function(R,G,ne=null,ae=null,ie=0){R.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,R=arguments[1],G=arguments[2],ie=arguments[3]||0,ne=null);let Pe,ze,Ke,Re,Ve,We;ne!==null?(Pe=ne.max.x-ne.min.x,ze=ne.max.y-ne.min.y,Ke=ne.min.x,Re=ne.min.y):(Pe=R.image.width,ze=R.image.height,Ke=0,Re=0),ae!==null?(Ve=ae.x,We=ae.y):(Ve=0,We=0);let Je=Me.convert(G.format),ut=Me.convert(G.type);S.setTexture2D(G,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let Mt=I.getParameter(I.UNPACK_ROW_LENGTH),ft=I.getParameter(I.UNPACK_IMAGE_HEIGHT),at=I.getParameter(I.UNPACK_SKIP_PIXELS),Qe=I.getParameter(I.UNPACK_SKIP_ROWS),Ze=I.getParameter(I.UNPACK_SKIP_IMAGES),ht=R.isCompressedTexture?R.mipmaps[ie]:R.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,ht.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ht.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,Re),R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ie,Ve,We,Pe,ze,Je,ut,ht.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ie,Ve,We,ht.width,ht.height,Je,ht.data):I.texSubImage2D(I.TEXTURE_2D,ie,Ve,We,Pe,ze,Je,ut,ht),I.pixelStorei(I.UNPACK_ROW_LENGTH,Mt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ft),I.pixelStorei(I.UNPACK_SKIP_PIXELS,at),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ze),ie===0&&G.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),N.unbindTexture()},this.copyTextureToTexture3D=function(R,G,ne=null,ae=null,ie=0){R.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,ae=arguments[1]||null,R=arguments[2],G=arguments[3],ie=arguments[4]||0);let Pe,ze,Ke,Re,Ve,We,Je,ut,Mt,ft=R.isCompressedTexture?R.mipmaps[ie]:R.image;ne!==null?(Pe=ne.max.x-ne.min.x,ze=ne.max.y-ne.min.y,Ke=ne.max.z-ne.min.z,Re=ne.min.x,Ve=ne.min.y,We=ne.min.z):(Pe=ft.width,ze=ft.height,Ke=ft.depth,Re=0,Ve=0,We=0),ae!==null?(Je=ae.x,ut=ae.y,Mt=ae.z):(Je=0,ut=0,Mt=0);let at=Me.convert(G.format),Qe=Me.convert(G.type),Ze;if(G.isData3DTexture)S.setTexture3D(G,0),Ze=I.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)S.setTexture2DArray(G,0),Ze=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let ht=I.getParameter(I.UNPACK_ROW_LENGTH),mt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Dt=I.getParameter(I.UNPACK_SKIP_PIXELS),Ne=I.getParameter(I.UNPACK_SKIP_ROWS),nt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ft.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Re),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ve),I.pixelStorei(I.UNPACK_SKIP_IMAGES,We),R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Ze,ie,Je,ut,Mt,Pe,ze,Ke,at,Qe,ft.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(Ze,ie,Je,ut,Mt,Pe,ze,Ke,at,ft.data):I.texSubImage3D(Ze,ie,Je,ut,Mt,Pe,ze,Ke,at,Qe,ft),I.pixelStorei(I.UNPACK_ROW_LENGTH,ht),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ne),I.pixelStorei(I.UNPACK_SKIP_IMAGES,nt),ie===0&&G.generateMipmaps&&I.generateMipmap(Ze),N.unbindTexture()},this.initRenderTarget=function(R){Z.get(R).__webglFramebuffer===void 0&&S.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?S.setTextureCube(R,0):R.isData3DTexture?S.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?S.setTexture2DArray(R,0):S.setTexture2D(R,0),N.unbindTexture()},this.resetState=function(){E=0,b=0,T=null,N.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Rc?"display-p3":"srgb",t.unpackColorSpace=kt.workingColorSpace===Qo?"display-p3":"srgb"}},Nr=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yo=class i extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new $,h=new Rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pn(a,3)),this.setAttribute("normal",new pn(o,3)),this.setAttribute("uv",new pn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ko=class i extends tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new $,f=new $,m=[],g=[],v=[],d=[];for(let p=0;p<=n;p++){let w=[],_=p/n,A=0;p===0&&a===0?A=.5/t:p===n&&l===Math.PI&&(A=-.5/t);for(let E=0;E<=t;E++){let b=E/t;u.x=-e*Math.cos(s+b*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(s+b*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),d.push(b+A,1-_),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){let _=h[p][w+1],A=h[p][w],E=h[p+1][w],b=h[p+1][w+1];(p!==0||a>0)&&m.push(_,A,b),(p!==n-1||l<Math.PI)&&m.push(A,E,b)}this.setIndex(m),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(v,3)),this.setAttribute("uv",new pn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};rr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends rr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gu:r=e,o=2*t-n;break;case xu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gu:a=e,l=2*n-t;break;case xu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),v=g*g,d=v*g,p=-f*d+2*f*v-f*g,w=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-m)*d+(1.5+m)*v+.5*g,A=m*d-m*v;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+w*a[c+E]+_*a[l+E]+A*a[u+E];return r}},fc=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},dc=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case ql:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Px(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=ql;ys=class extends fi{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Io;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;pc=class extends fi{};pc.prototype.ValueTypeName="color";mc=class extends fi{};mc.prototype.ValueTypeName="number";gc=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Vt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zo=class extends fi{InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;_s=class extends fi{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Io;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;xc=class extends fi{};xc.prototype.ValueTypeName="vector";vc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Ix=new vc,yc=class{constructor(e){this.manager=e!==void 0?e:Ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};yc.DEFAULT_MATERIAL_NAME="__DEFAULT";Jo=class extends Pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$o=class extends Jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ol=new Pt,ah=new $,lh=new $,_c=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(ah),lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lh),t.updateMatrixWorld(),ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ol),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bc=class extends _c{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new bc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},or=class extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ic="\\[\\]\\.:\\/",Lx=new RegExp("["+Ic+"]","g"),Lc="[^"+Ic+"]",Dx="[^"+Ic.replace("\\.","")+"]",Ux=/((?:WC+[\/:])*)/.source.replace("WC",Lc),kx=/(WCOD+)?/.source.replace("WCOD",Dx),Nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),zx=new RegExp("^"+Ux+kx+Nx+Fx+"$"),Bx=["material","materials","bones","map"],Mc=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lx,"")}static parseTrackName(e){let t=zx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Mc;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Vv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169")});function Lh(i,e){let t=new or,n=new Float32Array(Br*4),s=new Float32Array(Br*3),r=new At;t.setAttribute("position",new pn([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);for(let c=0;c<Br*4;c++)n[c]=((c>>2)*[.618034,.754878,.569841,.414214][c%4]+.37)%1;t.setAttribute("aSeed",new In(n,4)),t.setAttribute("aColour",new In(s,3)),t.instanceCount=Br;let a=new nn({transparent:!0,depthWrite:!1,uniforms:{uTime:e.uTime,uHdr:e.uHdr,uShape:{value:0},uSize:{value:0},uSpeed:{value:0},uGlow:{value:0},uBlink:{value:0}},vertexShader:`
      attribute vec4 aSeed;
      attribute vec3 aColour;
      uniform float uTime,uSize,uSpeed,uBlink,uShape;
      varying vec2 vP;
      varying vec4 vC;
      varying float vBlur;
      void main(){
        float t=uTime,phase=aSeed.w*6.283,
          angle=aSeed.x*6.283+.12*sin(t*.21+phase),radius=1.7+2.6*aSeed.y,
          h=fract(aSeed.z+t*uSpeed*(.6+.8*aSeed.w)/${Ph}.);
        vec3 centre=vec3(cos(angle)*radius+.24*sin(t*.8+phase),h*${Ph}.+.18*sin(t*.6+phase),sin(angle)*radius);
        vec4 p=modelViewMatrix*vec4(centre,1.);
        // Sprites well in front of the fuzzy, or behind, are larger, fainter and out of focus.
        vBlur=clamp(abs(sin(angle)*radius)/4.5,0.,1.);
        // Petals tumble, hearts rock, and the rest stay upright.
        float turn=uShape==1.?t*(.5+aSeed.w)+phase:uShape==3.?.3*sin(t*1.3+phase):0.;
        vec2 c=position.xy;
        vP=c;
        if(uShape==1.)c.x*=.35+.65*abs(cos(t*(.7+aSeed.y)+phase));
        c=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*c;
        p.xy+=c*uSize*(.6+.8*aSeed.y)*(1.+.7*vBlur);
        float ends=smoothstep(0.,.1,h)*smoothstep(1.,.88,h),
          blink=mix(1.,smoothstep(-.3,1.,sin(t*(1.+1.4*aSeed.w)+phase)),uBlink);
        vC=vec4(pow(aColour,vec3(2.2)),ends*blink*(1.-.45*vBlur));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform float uHdr,uShape,uGlow;
      varying vec2 vP;
      varying vec4 vC;
      varying float vBlur;
      void main(){
        float r=length(vP),soft=mix(.08,.55,vBlur),a;
        if(uShape==0.)a=exp(-r*r*7.)*.6+smoothstep(.2,.06,r);
        else if(uShape==1.)a=smoothstep(0.,soft,1.-length(vec2(vP.x*(1.55+.5*vP.y),vP.y)));
        else if(uShape==2.)a=smoothstep(1.,.25-.2*vBlur,r)*.9;
        else if(uShape==3.){
          vec2 q=vec2(abs(vP.x)*1.15,vP.y*1.1+.12);
          q.y-=sqrt(q.x)*.52;
          a=smoothstep(0.,soft,.72-length(q));
        }
        // A four-pointed glint with a round core.
        else a=clamp(.035/(abs(vP.x*vP.y)*9.+.03),0.,1.)*smoothstep(1.,.1,r)+exp(-r*r*40.);
        a=clamp(a*smoothstep(1.,.9,r),0.,1.)*vC.a;
        if(a<.004)discard;
        vec3 c=vC.rgb*(1.+uGlow);
        gl_FragColor=vec4(uHdr>.5?c:pow(min(c,1.),vec3(1./2.2)),a);
      }`}),o=new Ot(t,a);o.layers.set(2),o.frustumCulled=!1,o.visible=!1,i.add(o);function l(c){let h=Ih[c];if(o.visible=!!h,!!h){for(let u of["shape","size","speed","glow","blink"])a.uniforms["u"+u[0].toUpperCase()+u.slice(1)].value=h[u];for(let u=0;u<Br;u++)r.set(h.colours[u%h.colours.length]).getRGB(r,Mn).toArray(s,u*3);t.attributes.aColour.needsUpdate=!0}}return{mesh:o,configure:l}}var Ih,Ox,Br,Ph,Dh=Wt(()=>{Wn();Ih={Fireflies:{shape:0,size:.2,speed:0,glow:1.6,blink:1,colours:["#e6ff8a","#ffe58a","#c4ff9e"]},Petals:{shape:1,size:.11,speed:-.24,glow:0,blink:0,colours:["#ffb8d2","#ffd8e8","#fff1f6","#ff9ec2"]},Snow:{shape:2,size:.085,speed:-.3,glow:0,blink:0,colours:["#ffffff","#eef6ff"]},Hearts:{shape:3,size:.13,speed:.26,glow:.3,blink:0,colours:["#ff7eb3","#ffa6c9","#ff9494","#d9a6ff"]},Sparkles:{shape:4,size:.2,speed:.05,glow:1.4,blink:1,colours:["#ffffff","#fff0b8","#e3d6ff"]}},Ox=["Off",...Object.keys(Ih)],Br=64,Ph=6});var Uh,kh,Nh=Wt(()=>{Wn();Uh={},kh=()=>({root:new Mi,on:!1,configure(){},frame(){}})});function Ye(i,e=0,t=0,n=0){let s=new Mi;return i.add(s),Vh(s,i,e,t,n),s}function Hh(i,e){e.decompose(ia,lr,Gx),lr.normalize();let t=lr.x,n=lr.y,s=lr.z,r=lr.w,a=ia.x,o=ia.y,l=ia.z;st.uBoneQ.value[i].set(t,n,s,r),st.uBoneD.value[i].set(.5*(a*r+o*s-l*n),.5*(-a*s+o*r+l*t),.5*(a*n-o*t+l*r),-.5*(a*t+o*n+l*s))}function Gh(){for(let i=0;i<Di;i++)st.uBoneQ.value[i].set(0,0,0,1),st.uBoneD.value[i].set(0,0,0,0)}function Xh(i){if(!i||i==="Plain"||i==="None")return 0;let e=0;for(let t of String(i).split("+")){let n=Wx[t.trim()];n&&(e|=n)}return e}function Kh(i){i&&(cr.delete(i),i.dispose())}function hr(i,e=!0,t=!1){let n=(e?i:i+":front")+(t?":skin":"");if(sa[n])return sa[n];let s=i==="fibre",r=i==="instancedFibre",a=i==="flat",o=i==="translucent",l=new nn({vertexColors:!r,side:e?Hn:Qn,transparent:o,depthWrite:!o,uniforms:st,defines:{GLOSS:i==="gloss"?1:0,CLOTH:i==="cloth"?1:0,METAL:i==="metallic"?1:0,IRID:i==="iridescent"?1:0,EMIT:i==="emissive"?1:0,TRANS:o?1:0,FLAT:a?1:0,FIBRE:s?1:0,INSTANCED:r?1:0,PELT:i==="pelt"?1:0,SKIN:i==="matte"?1:0,SKINNED:t?1:0,SHADOWS:ur,FAB:i==="cloth"?Uc:0},vertexShader:`
 #if SKINNED
  attribute vec4 aSkinIdx;
  attribute vec4 aSkinW;
  ${Wh}
 #endif
 #if INSTANCED
  attribute vec3 aRoot;
  attribute vec4 aMid;
  attribute vec4 aTip;
  attribute vec4 aNorm;
  attribute vec4 aWidth;
  attribute vec4 aColRoot;
  attribute vec4 aColTip;
  uniform vec3 uSway;uniform float uWind,uTime;
  varying vec3 vN,vDir,vW,vE,vColRoot,vColTip;
  varying float vAlong,vShine,vLit;
  ${Yh}
  ${Ms}
 #elif FIBRE
  varying vec3 vC;
  attribute vec3 aStrand;attribute vec3 aDir;
  uniform vec3 uSway;uniform float uWind,uTime;
  ${Ms}
 #elif FLAT
  varying vec3 vC;
 #else
  varying vec3 vC,vN,vW,vE;
 #endif
 #if CLOTH||PELT
  varying vec3 vO;
 #endif
 #if CLOTH&&FAB
  attribute vec3 aFab;varying vec2 vU;varying vec2 vF;
 #endif
 #if INSTANCED
  vec3 snorm(vec3 v){return v*inversesqrt(max(dot(v,v),1e-8));}
 #endif
 void main(){
  #if INSTANCED
   // Template vertex: position.x = along [0..1], position.y = side [-1, 0, +1].
   float along=position.x,side=position.y;
   vec3 relMid=aMid.xyz*4.,relTip=aTip.xyz*4.;
   float len=aMid.w*4.,spread=aTip.w*.25,embed=aNorm.w*.1;
   vec3 nrm=snorm(aNorm.xyz),wd=snorm(aWidth.xyz);
   float jawW=max(0.,aWidth.w);
   float w1=4.*along*(1.-along),w2=along*(2.*along-1.);
   vec3 local=aRoot+w1*relMid+w2*relTip;
   if(along<.001)local-=nrm*embed;
   local+=wd*(side*spread*(1.-.76*along));
   vec3 tang=snorm((4.-8.*along)*relMid+(4.*along-1.)*relTip);
   vec3 growDir=snorm(relTip);
   vec3 nObj=snorm(nrm+wd*(side*.42+(aColTip.w-.5)*.2)+growDir*(along>0.?.12*along:-.075));
   if(jawW>.001&&(abs(uJaw.x)>1e-4||abs(uJaw.y)>1e-4)){
    local=applyJaw(local,nObj,vec3(jawW,0.,0.));
    float ang=uJaw.x*jawW,ca=cos(ang),sa=sin(ang);
    tang=normalize(vec3(tang.x,tang.y*ca-tang.z*sa,tang.y*sa+tang.z*ca));
   }
   // Only the jaw's own fur has a jaw weight. Strands that end up inside the open mouth shrink to nothing.
   if(jawW>.001&&uMouth.w>.03){
    vec3 nRoot=nrm,at=applyJaw(aRoot,nRoot,vec3(jawW,0.,0.));
    if(inMouth(at.xy,.012)>0.)local=aRoot-nrm*.2;
   }
   #if SKINNED
    applyDQS(local,nObj,tang,aSkinIdx,aSkinW);
   #endif
   vec4 w=modelMatrix*vec4(local,1.);
   float ph=w.x*5.3+w.y*7.1+w.z*3.7;
   w.xyz+=(len*along*along)*(uSway+uWind*vec3(sin(uTime*2.3+ph),.45*cos(uTime*1.7+ph*1.3),.3*sin(uTime*2.9+ph*.7)));
   vec4 mv=viewMatrix*w;
   vec3 n=normalize(normalMatrix*nObj);
   vN=n;vDir=normalize(normalMatrix*tang);vW=w.xyz;vE=mv.xyz;
   vAlong=along;vShine=aColRoot.w*6.;
   vColRoot=aColRoot.rgb;vColTip=aColTip.rgb;
   #if SHADOWS
    vLit=lightAt(w.xyz,n)*smoothstep(-.35,.25,dot(n,uKeyDir));
   #else
    vLit=1.;
   #endif
   gl_Position=projectionMatrix*mv;
  #else
   vec3 pLocal=position;
   vec3 nLocal=normal;
   #if SKINNED
    vec3 tDummy=vec3(1.,0.,0.);
    applyDQS(pLocal,nLocal,tDummy,aSkinIdx,aSkinW);
   #endif
   vec4 w=modelMatrix*vec4(pLocal,1.);
   #if CLOTH||PELT
    vO=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
   #endif
   #if CLOTH&&FAB
    vU=uv;vF=aFab.xy;
   #endif
   #if FIBRE
    float ph=w.x*5.3+w.y*7.1+w.z*3.7;
    w.xyz+=aStrand.x*(uSway+uWind*vec3(sin(uTime*2.3+ph),.45*cos(uTime*1.7+ph*1.3),.3*sin(uTime*2.9+ph*.7)));
   #endif
   vec4 mv=viewMatrix*w;
   #if FLAT
    vC=color;
   #else
    vec3 n=normalize(normalMatrix*nLocal),eye=isOrthographic?vec3(0.,0.,1.):normalize(-mv.xyz);
    #if FIBRE
     float along=aStrand.y,pale=dot(color,vec3(.3,.5,.2)),depth=mix(mix(.56,.86,pale*pale),1.,smoothstep(0.,.75,along));
     vec3 baseLin=toLin(color*depth);
     vec3 c=shade(n,baseLin,w.xyz,eye,1.);
     vec3 strand=normalize(normalMatrix*aDir),hv=normalize(uKeyDir+eye);
     float th=dot(strand,hv),band=sqrt(max(0.,1.-th*th)),tl=dot(strand,uKeyDir);
     float reach=along*(.25+.75*gLit)*clamp(sqrt(max(0.,1.-tl*tl))*1.2-.1,0.,1.)*clamp(.6+dot(n,uKeyDir),0.,1.);
     vec3 glint=vec3(pow(band,60.)*.22)+pow(band,12.)*.3*baseLin+vec3(pow(band,9.)*.05*(1.-pale));
     c+=glint*reach*(uKey*2.2)*aStrand.z;
     c+=(uSky*.25+uRim)*.28*pow(1.-abs(dot(n,eye)),2.5)*along*(.4+.6*baseLin);
     vC=max(c,0.);
    #else
     vC=color;vN=n;vW=w.xyz;vE=mv.xyz;
    #endif
   #endif
   gl_Position=projectionMatrix*mv;
  #endif
 }`,fragmentShader:`
 #if INSTANCED
  uniform float uCoatFx;
  varying vec3 vN,vDir,vW,vE,vColRoot,vColTip;
  varying float vAlong,vShine,vLit;
  ${Ms}
 #elif FIBRE
  varying vec3 vC;
  uniform float uHdr;
  ${ra}
 #elif FLAT
  varying vec3 vC;
  uniform float uHdr;
  ${ra}
 #else
  varying vec3 vC,vN,vW,vE;
  ${Ms}
 #endif
 #if CLOTH||PELT
  varying vec3 vO;
 #endif
 #if CLOTH&&FAB
  varying vec2 vU;varying vec2 vF;
  // Pattern strength for a feature of f cycles per cell: full while a cycle spans about six pixels, gone by about two.
  float lim(float f,float w){return 1.-smoothstep(.16,.42,w*f);}
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  // Value noise in x, its slope in yz.
  vec3 vnoise(vec2 p){
   vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
   float a=hs(i),b=hs(i+vec2(1.,0.)),c=hs(i+vec2(0.,1.)),d=hs(i+1.),k=a-b-c+d;
   return vec3(a+(b-a)*u.x+(c-a)*u.y+k*u.x*u.y,6.*f*(1.-f)*(vec2(b-a,c-a)+k*u.yx));
  }
 #endif
 void main(){
  #if INSTANCED
   vec3 n=normalize(vN);
   if(!gl_FrontFacing)n=-n;
   vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(-vE);
   vec3 sCol=mix(vColRoot,vColTip,vAlong);
   float pale=dot(sCol,vec3(.3,.5,.2));
   float depth=mix(mix(.34,.60,pale),1.06,smoothstep(0.,.82,vAlong));
   vec3 sLin=toLin(sCol);
   vec3 richRoot=mix(pow(max(sLin,1e-4),vec3(1.22)),sLin,smoothstep(0.,.65,vAlong));
   vec3 baseLin=richRoot*depth;
   vec3 c=shade(n,baseLin,vW,eye,vLit);
   // Backlit subsurface fur translucency & soft velvet plush halo on silhouettes.
   float backL=pow(clamp(dot(eye,-uKeyDir+n*.45),0.,1.),2.8)*.5;
   float fuzzRim=pow(1.-abs(dot(n,eye)),2.15)*(.4+.6*clamp(.5+.5*dot(n,uKeyDir),0.,1.));
   vec3 scatterCol=pow(max(sLin,1e-4),vec3(.78));
   c+=scatterCol*(uKey*backL+(uRim*.78+uSky*.35)*fuzzRim)*(.35+.65*vAlong)*(.45+.55*vLit);
   // Per-pixel dual-lobe Kajiya-Kay / Marschner-inspired hair sheen:
   // sharp primary specular glint + shifted colour-tinted secondary lobe.
   vec3 t1=normalize(vDir+n*-.06);
   vec3 t2=normalize(vDir+n*.11);
   vec3 hv=normalize(uKeyDir+eye);
   float th1=dot(t1,hv),th2=dot(t2,hv);
   float b1=sqrt(max(0.,1.-th1*th1)),b2=sqrt(max(0.,1.-th2*th2));
   float tl=dot(vDir,uKeyDir);
   float reach=vAlong*(.25+.75*vLit)*clamp(sqrt(max(0.,1.-tl*tl))*1.2-.1,0.,1.)*clamp(.6+dot(n,uKeyDir),0.,1.);
   vec3 lobe1=vec3(pow(b1,22.)*.15);
   vec3 lobe2=pow(b2,12.)*.32*mix(baseLin,vec3(1.),.18)+vec3(pow(b2,9.)*.04*(1.-pale));
   c+=(lobe1+lobe2)*reach*(uKey*1.35)*vShine;
   if(uCoatFx<.5){
    c=min(c,vec3(1.35))+max(c-vec3(1.35),0.)*.25;
   }else{
    float fEdge=pow(1.-abs(dot(n,eye)),1.85);
    if(uCoatFx<1.5){
     // Full holographic opal/pearl shift across the whole coat based on view angle + normal.
     float ph=(1.-abs(dot(n,eye)))*1.85+n.x*.4+vW.y*.32;
     vec3 irid=.5+.5*cos(6.2832*(ph+vec3(0.,.33,.67)));
     c=mix(c,c*mix(vec3(.75),irid*1.75,.62+.38*fEdge),.75)+irid*(.22+.78*fEdge)*(.35+.65*vAlong)*.72;
     c=min(c,vec3(1.85))+max(c-vec3(1.85),0.)*.25;
    }else if(uCoatFx<2.5){
     // True gleaming chrome/tinsel cyber-plush with studio softbox + rim strip reflection.
     vec3 r=reflect(-eye,n);
     vec3 kx=normalize(cross(vec3(0.,1.,0.),uKeyDir)),ky=cross(uKeyDir,kx);
     vec2 box=vec2(dot(r,kx),dot(r,ky))/max(dot(r,uKeyDir),.001);
     float win=step(0.,dot(r,uKeyDir))*smoothstep(.74,.40,abs(box.x))*smoothstep(.60,.34,abs(box.y));
     float strip=smoothstep(.82,.95,dot(r,normalize(uRimDir+vec3(0.,.3,0.))));
     float hor=smoothstep(-.35,.12,r.y)*smoothstep(.68,.05,r.y);
     vec3 env=uKey*win*1.45+uRim*strip*1.55+(uSky*.42+uGround*.22)*hor;
     vec3 F=mix(pow(max(sLin,1e-4),vec3(.85)),vec3(1.),pow(fEdge,2.2)*.65);
     c=c*.36+F*(env*1.5+uKey*pow(b1,16.)*1.9*(.3+.7*vAlong)+uRim*fEdge*1.1);
     c=min(c,vec3(2.1))+max(c-vec3(2.1),0.)*.25;
    }else{
     // Dramatic bioluminescent plush aura softly capped for firefly-free Karis bloom.
     c=c*.62+pow(max(sLin,1e-4),vec3(.75))*(.28+1.15*smoothstep(.22,1.,vAlong));
     c=min(c,vec3(2.15))+max(c-vec3(2.15),0.)*.25;
    }
   }
   gl_FragColor=uHdr>.5?vec4(max(c,0.),1.):vec4(toSrgb(tonemap(max(c,0.))),1.);
  #elif FIBRE
   gl_FragColor=uHdr>.5?vec4(max(vC,0.),1.):vec4(toSrgb(tonemap(max(vC,0.))),1.);
  #elif FLAT
   vec3 lin=toLin(vC);
   float pk=max(vC.r,max(vC.g,vC.b));
   // Let pure bright catchlights and halos peek gently into HDR bloom.
   if(uHdr>.5&&pk>.92)lin*=1.+.45*smoothstep(.92,1.,pk);
   gl_FragColor=uHdr>.5?vec4(lin,1.):vec4(vC,1.);
  #else
   vec3 n=normalize(vN);
   if(!gl_FrontFacing)n=-n;
   vec3 base=vC;
   #if CLOTH
    #if FAB
     // Fabric detail from surface coordinates (cells, set when the mesh is built). The fabric is picked per vertex
     // rather than per material so one cloth program serves every garment. Each pattern gives a height h and its slope
     // in u and v. The height darkens the valleys, the slope tilts the normal along a frame taken from screen derivatives.
     float fid=vF.x;
     // Derivatives are taken outside the branch, where every pixel of a quad runs them.
     vec3 dp1=dFdx(vE),dp2=dFdy(vE);vec2 d1=dFdx(vU),d2=dFdy(vU),fw2=fwidth(vU);
     if(fid>.5){
      vec3 T=dp1*d2.y-dp2*d1.y,B=dp2*d1.x-dp1*d2.x;
      T-=n*dot(n,T);B-=n*dot(n,B);
      T*=inversesqrt(max(dot(T,T),1e-20));B*=inversesqrt(max(dot(B,B),1e-20));
      vec2 c=vU;float w=max(fw2.x,fw2.y),h=0.,gu=0.,gv=0.,ka=.12,kb=.03;
      const float K=6.2832;
      if(fid<1.5){
       // Knit: rows of V stitches. The ridge runs along a triangle wave, and each stitch is fullest in the middle.
       float fx=fract(c.x),sg=sign(2.*fx-1.),ph=K*(c.y+abs(2.*fx-1.)*.5),e=.5+.5*sin(3.1416*fx),l=lim(1.7,w);
       h=cos(ph)*e*l;gv=-K*sin(ph)*e*l;gu=(-K*sin(ph)*sg*e+cos(ph)*1.5708*cos(3.1416*fx))*l;ka=.17;kb=.04;
      }else if(fid<2.5){
       // Rib: columns of knit, each a rounded ridge with a faint stitch break along it.
       float m=.86+.14*cos(K*c.y),l=lim(1.3,w);
       h=cos(K*c.x)*m*l;gu=-K*sin(K*c.x)*m*l;gv=-cos(K*c.x)*.14*K*sin(K*c.y)*l;ka=.2;kb=.05;
      }else if(fid<3.5||fid>7.5){
       // Fleece and felt: two octaves of value noise with analytic slopes. Felt is the same at a finer, fainter setting.
       float f=fid>7.5?1.7:1.,l1=lim(2.1*f,w),l2=lim(4.7*f,w);
       // Both octaves are turned, by different angles, so neither lattice lines up with the cloth or with the other.
       mat2 Q=mat2(.6,-.8,.8,.6),R=mat2(.8,.6,-.6,.8);
       vec3 n1=vnoise(Q*c*2.1*f+3.1),n2=vnoise(R*c*4.7*f+17.3);
       vec2 g1=vec2(dot(Q[0],n1.yz),dot(Q[1],n1.yz))*2.1,g2=vec2(dot(R[0],n2.yz),dot(R[1],n2.yz))*4.7;
       h=1.3*(n1.x-.5)*l1+(n2.x-.5)*l2;
       gu=(1.3*g1.x*l1+g2.x*l2)*f;gv=(1.3*g1.y*l1+g2.y*l2)*f;
       if(fid>7.5){ka=.09;kb=.01;gSpec=0.;gFuzz=.5;}else{ka=.095;kb=.02;gFuzz=2.2;}
      }else if(fid<4.5){
       // Jersey: a very fine, even lattice.
       float l=lim(1.,w);
       h=.5*(cos(K*c.x)+cos(K*c.y))*l;gu=-.5*K*sin(K*c.x)*l;gv=-.5*K*sin(K*c.y)*l;ka=.12;kb=.02;
      }else if(fid<5.5){
       // Denim: diagonal twill. The lighter weft shows on the diagonal ridges, the warp is a touch darker, and the two average to the colour chosen.
       float d=c.x+c.y,l=lim(1.,w),A=cos(K*d),cw=smoothstep(.25,.8,.5+.5*A);
       h=A*l;gu=gv=-K*sin(K*d)*l;kb=.05;ka=0.;
       vec3 weft=mix(base,vec3(dot(base,vec3(.3,.5,.2))),.25)*1.16;
       base=mix(base,mix(base*.88,weft,cw),vF.y*l*(uBands>0.?.6:1.));
      }else if(fid<6.5){
       // Canvas: plain weave. Warp and weft take turns on top in a checker.
       float sw=smoothstep(-.18,.18,sin(3.1416*c.x)*sin(3.1416*c.y)),l=lim(1.3,w);
       h=.7*(cos(K*c.x)*sw+cos(K*c.y)*(1.-sw))*l;gu=-.7*K*sin(K*c.x)*sw*l;gv=-.7*K*sin(K*c.y)*(1.-sw)*l;ka=.16;kb=.04;
      }else{
       // Satin: threads too fine to show. What reads is a bright lobe stretched across them, and a slow lustre.
       float l=lim(1.,w);
       h=.3*cos(K*c.x)*l;gu=-.3*K*sin(K*c.x)*l;ka=.04;kb=.01;
       gSpec=.34;gFuzz=.4;gAniso=.13*(uBands>0.?0.:1.);gThread=B;
      }
      float tn=uBands>0.?0.:1.;
      n=normalize(n-kb*tn*vF.y*(gu*T+gv*B));
      base*=1.+ka*vF.y*h*(uBands>0.?.5:1.);
     }
    #else
    // A fine jersey knit in the mesh's own space, so it stays put as the body turns.
    // It fades out once the stitches are smaller than a pixel.
    vec3 q=vO*150.;
    float row=q.y*1.15,col=q.x+q.z*.6+.9*sin(row),fade=1.-smoothstep(.5,1.6,fwidth(col)+fwidth(row));
    float knit=sin(col)*abs(sin(row*.5));
    n=normalize(n+fade*.2*vec3(cos(col)*abs(sin(row*.5)),.5*sin(col)*cos(row*.5),0.));
    base*=1.-fade*(.09-.09*knit);
    #endif
    // Broad, soft folds: a slow ripple in the surface normal, with the valleys a little darker.
    vec3 f=vO*vec3(3.1,2.3,2.7);
    float fold=sin(f.x+1.7*sin(f.y*1.3+f.z))*sin(f.y*1.1+1.3*sin(f.z*1.7+f.x*.6));
    vec3 lump=vec3(cos(f.x+1.7*sin(f.y*1.3+f.z)),cos(f.y*1.1+1.3*sin(f.z*1.7+f.x*.6)),.3*cos(f.z*1.9+f.x));
    n=normalize(n+.16*lump*(1.-abs(fold)));
    base*=.95+.07*fold;
   #endif
   #if PELT
    base*=mix(.84,.95,pow(dot(base,vec3(.3,.5,.2)),2.));
    // Skin under a coat is never bare: a fine, streaky undercoat breaks it up so gaps between
    // strands read as more fur. It fades out when the streaks are smaller than a pixel.
    vec3 u=vO*vec3(210.,60.,210.);
    float streak=sin(u.x+2.*sin(u.y*.7+u.z*.3))*sin(u.z+2.*sin(u.y*.9-u.x*.2)),soft=1.-smoothstep(.6,2.,fwidth(u.x)+fwidth(u.z));
    base*=1.+soft*.16*streak;
    n=normalize(n+soft*.25*vec3(cos(u.x+2.*sin(u.y*.7+u.z*.3)),0.,cos(u.z+2.*sin(u.y*.9-u.x*.2))));
   #endif
   #if METAL
    vec3 eyeV=isOrthographic?vec3(0.,0.,1.):normalize(-vE);
    vec3 baseLin=toLin(base);
    float ndl=dot(n,uKeyDir),facing=clamp(dot(n,eyeV),0.,1.),edge=1.-facing;
    vec3 hv=normalize(uKeyDir+eyeV);
    float nh=max(dot(n,hv),0.);
    vec3 r=reflect(-eyeV,n);
    vec3 kx=normalize(cross(vec3(0.,1.,0.),uKeyDir)),ky=cross(uKeyDir,kx);
    vec2 box=vec2(dot(r,kx),dot(r,ky))/max(dot(r,uKeyDir),.001);
    float win=step(0.,dot(r,uKeyDir))*smoothstep(.7,.42,abs(box.x))*smoothstep(.56,.34,abs(box.y));
    float strip=smoothstep(.84,.96,dot(r,normalize(uRimDir+vec3(0.,.3,0.))));
    float hor=smoothstep(-.3,.1,r.y)*smoothstep(.65,.05,r.y);
    vec3 env=uKey*win*1.55+uRim*strip*1.65+(uSky*.45+uGround*.25)*hor;
    vec3 F=mix(baseLin,vec3(1.),pow(edge,5.)*.75);
    vec3 litC=baseLin*(mix(uGround,uSky,.5+.5*n.y)*.28+uKey*max(ndl,0.)*.18)+F*(env+uKey*pow(nh,38.)*1.25+uRim*pow(edge,2.5)*.6);
    litC=min(litC,vec3(2.2));
    gl_FragColor=uHdr>.5?vec4(max(litC,0.),1.):vec4(toSrgb(tonemap(max(litC,0.))),1.);
   #elif IRID
    vec3 eyeV=isOrthographic?vec3(0.,0.,1.):normalize(-vE);
    float edge=pow(1.-clamp(dot(n,eyeV),0.,1.),1.65);
    float ph=(1.-clamp(dot(n,eyeV),0.,1.))*1.75+n.y*.45+vW.y*.5;
    vec3 irid=.5+.5*cos(6.2832*(ph+vec3(0.,.33,.67)));
    vec3 baseLin=mix(toLin(base),irid,clamp(.42+.48*edge,0.,1.));
    vec3 litC=shade(n,baseLin,vW,eyeV,1.)+irid*(.3+.85*edge)*(uKey*.65+uRim*.85);
    gl_FragColor=uHdr>.5?vec4(max(litC,0.),1.):vec4(toSrgb(tonemap(max(litC,0.))),1.);
   #elif EMIT
    vec3 eyeV=isOrthographic?vec3(0.,0.,1.):normalize(-vE);
    vec3 baseLin=toLin(base);
    vec3 litC=shade(n,baseLin,vW,eyeV,1.)*.25+baseLin*1.45;
    gl_FragColor=uHdr>.5?vec4(max(litC,0.),1.):vec4(toSrgb(tonemap(max(litC,0.))),1.);
   #elif TRANS
    vec3 eyeV=isOrthographic?vec3(0.,0.,1.):normalize(-vE);
    float edge=clamp(1.-max(dot(n,eyeV),0.),0.,1.);
    vec3 litC=shade(n,toLin(base),vW,eyeV,1.);
    vec3 r=reflect(-eyeV,n);
    float strip=smoothstep(.86,.97,dot(r,normalize(uRimDir+vec3(0.,.3,0.))));
    litC+=(uSky*.45+uRim*strip*1.35)*(.06+.94*pow(edge,2.2));
    // Dark glass lets less through.
    float alpha=clamp(.24+.56*pow(edge,2.2)+.68*(1.-dot(base,vec3(.3,.5,.2))),.22,.92);
    gl_FragColor=uHdr>.5?vec4(max(litC,0.),alpha):vec4(toSrgb(tonemap(max(litC,0.))),alpha);
   #else
    vec3 litC=shade(n,toLin(base),vW,isOrthographic?vec3(0.,0.,1.):normalize(-vE),1.);
    gl_FragColor=uHdr>.5?vec4(litC,1.):vec4(toSrgb(tonemap(litC)),1.);
   #endif
  #endif
 }`});return l.userData.finish=i,sa[n]=l}function Zh({iris:i,pupilStyle:e=0,side:t=1}){let n=new nn({side:Qn,uniforms:{...st,uIris:{value:new $(...i)},uPupilStyle:{value:e},uPupilScale:{value:1},uLidTop:{value:0},uLidBot:{value:0},uSide:{value:t},uTopEdge:{value:new $(1.18,-.2,0)},uBotEdge:{value:new $(-1.4,.2,0)},uGaze:{value:new dt}},defines:{GLOSS:0,CLOTH:0,FLAT:0,FIBRE:0,INSTANCED:0,PELT:0,SKIN:0,SHADOWS:ur,FAB:0},vertexShader:`
 uniform mat3 uGaze;
 varying vec3 vLocal,vSocket,vN,vW,vE,vEyeLocal;
 void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  vec4 mv=viewMatrix*w;
  vLocal=normalize(position);
  vSocket=uGaze*vLocal;
  vN=normalize(normalMatrix*normal);
  vW=w.xyz;vE=mv.xyz;
  vec3 axX=normalize((viewMatrix*modelMatrix*vec4(1.,0.,0.,0.)).xyz);
  vec3 axY=normalize((viewMatrix*modelMatrix*vec4(0.,1.,0.,0.)).xyz);
  vec3 axZ=normalize((viewMatrix*modelMatrix*vec4(0.,0.,1.,0.)).xyz);
  vec3 eyeV=isOrthographic?vec3(0.,0.,1.):normalize(-mv.xyz);
  vEyeLocal=vec3(dot(eyeV,axX),dot(eyeV,axY),dot(eyeV,axZ));
  gl_Position=projectionMatrix*mv;
 }`,fragmentShader:`
 uniform vec3 uIris;
 uniform vec3 uTopEdge,uBotEdge;
 uniform float uPupilStyle,uPupilScale,uLidTop,uLidBot,uSide;
 varying vec3 vLocal,vSocket,vN,vW,vE,vEyeLocal;
 ${Ms}
 void main(){
  vec3 n=normalize(vN);
  vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(-vE);
  vec3 p=normalize(vLocal);
  vec3 viewL=normalize(vEyeLocal);
  // Parallax refraction pushes the concave iris behind the curved wet cornea dome.
  vec2 uv=p.xy-viewL.xy*.11*clamp(p.z,0.,1.);
  uv.x+=uSide*.018;
  float r=length(uv);
  float aa=max(fwidth(r),.01);
  // Warm cream sclera with soft corner blush and gentle socket vignette.
  vec3 sclera=mix(vec3(1.,.97,.945),vec3(1.,.86,.82),.28*smoothstep(.62,1.,abs(p.x)));
  sclera*=mix(.78,1.,smoothstep(-.05,.52,p.z));
  vec3 base=sclera;
  float R_IRIS=.93;
  float frontMask=smoothstep(-.04,.08,p.z);
  float irisMask=frontMask*(1.-smoothstep(R_IRIS-aa,R_IRIS+aa,r));
  if(irisMask>.001){
   float ang=atan(uv.y,uv.x);
   float nr=clamp(r/R_IRIS,0.,1.);
   // Multi-frequency radial iris fibres and subtle collarette ring.
   float fib=.065*sin(ang*34.+nr*2.)+.04*sin(ang*82.-nr*4.)+.035*sin(ang*13.+1.1);
   float ring=.14*exp(-pow((nr-.5)/.12,2.));
   // Vibrant gradient: slightly deeper under the upper lid, luminous caustic crescent below.
   float pool=clamp(-uv.y*1.45,0.,1.)*clamp(1.25-nr,0.,1.);
   vec3 iCol=mix(uIris,vec3(1.,.99,.96),.42*pool+ring*.35);
   iCol*=clamp(mix(1.3,.34,smoothstep(-.7,.75,uv.y/R_IRIS))+fib,0.2,1.5);
   // Crisp thin outer limbal ring only (outer ~12% of iris).
   vec3 limbal=mix(uIris*.24,vec3(.07,.045,.10),.55);
   iCol=mix(iCol,limbal,smoothstep(.8,.97,nr)*.92);
   // Dynamic pupil (0 Round, 1 Slit, 2 Wide).
   float ps=max(uPupilScale,.5);
   float pDist=uPupilStyle>.5&&uPupilStyle<1.5
    ?length(vec2(uv.x/(.2*ps),uv.y/(.68*ps)))
    :r/((uPupilStyle>1.5?.68:.54)*ps);
   float pAA=max(aa/(.54*ps)*1.5,.02);
   float pupilMask=1.-smoothstep(.96-pAA,1.02+pAA,pDist);
   iCol=mix(iCol,vec3(.05,.035,.09),pupilMask);
   // Subtle inner glow ring around the pupil border for jewel-like depth.
   float innerRim=exp(-pow((pDist-1.1)/.2,2.))*.16*(1.-pupilMask);
   iCol=min(iCol+uIris*innerRim,vec3(1.));
   base=mix(base,iCol,irisMask);
  }
  // Soft dynamic upper and lower eyelid shadows seat the eyeball inside the socket.
  float across=atan(vSocket.x,vSocket.z),height=asin(clamp(vSocket.y,-1.,1.));
  vec3 lidAt=vec3(1.,cos(across),sin(across));
  base*=mix(1.,.5,smoothstep(-.42,.02,height-dot(uTopEdge,lidAt))*(.45+.55*clamp(uLidTop,0.,1.)));
  base*=mix(1.,.8,smoothstep(-.24,.0,dot(uBotEdge,lidAt)-height)*(.3+.7*clamp(uLidBot,0.,1.)));
  vec3 c=shade(n,toLin(base),vW,eye,1.);
  // Internal concave iris skylight bounce keeps eyes luminous even in 3/4 shadow.
  c+=toLin(base)*irisMask*(.11+.08*uSky.b);
  // Clean wet cornea Fresnel rim + light-synced HDR catchlights that glide as the key light or character moves.
  float fres=pow(1.-clamp(dot(n,eye),0.,1.),4.);
  c+=(uSky*.22+uRim*.18)*fres;
  vec2 cUv=p.xy-viewL.xy*.035;
  vec2 keySpot=clamp(uKeyDir.xy*vec2(.52,.50),vec2(-.44),vec2(.44));
  vec2 rimSpot=clamp(uRimDir.xy*vec2(.34,-.32),vec2(-.36),vec2(.36));
  float keyVis=smoothstep(-.45,.15,uKeyDir.z);
  float k1=(1.-smoothstep(.165,.195,length((cUv-keySpot)*vec2(1.,.86))))*(.35+.65*keyVis);
  float k2=1.-smoothstep(.062,.085,length(cUv-rimSpot));
  float cMask=smoothstep(.12,.30,p.z);
  vec3 k1Col=mix(vec3(1.,.99,.97),max(uKey,vec3(.25))/max(max(uKey.r,max(uKey.g,uKey.b)),.25),.32);
  vec3 k2Col=mix(vec3(.96,.97,1.),max(uRim,vec3(.25))/max(max(uRim.r,max(uRim.g,uRim.b)),.25),.45);
  c+=(k1*2.15*k1Col+k2*1.15*k2Col)*cMask;
  gl_FragColor=uHdr>.5?vec4(max(c,0.),1.):vec4(toSrgb(tonemap(max(c,0.))),1.);
 }`});return n.userData={finish:"eye",owned:!0},n.customProgramCacheKey=()=>"fuzzy-eye",cr.add(n),n}function Jh(){let i=new nn({transparent:!0,depthWrite:!1,uniforms:{...st,uA:{value:new Ct},uB:{value:new Ct},uC:{value:new Ct}},defines:{SHADOWS:ur,FAB:0},vertexShader:`
 varying vec2 vP;varying vec3 vW;
 uniform float uLean;
 void main(){
  vP=position.xz;vW=(modelMatrix*vec4(position,1.)).xyz;
  vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.),p=modelViewMatrix*vec4(position,1.);
  p.y-=(p.z-c.z)*uLean;
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:`
 varying vec2 vP;varying vec3 vW;
 uniform vec4 uA,uB,uC;
 uniform float uShadow;
 #if SHADOWS
 uniform mat4 uShadowMat;
 uniform highp sampler2DShadow uShadowMap;
 #endif
 float pool(vec4 f,vec2 size){vec2 d=(vP-f.xy)/size;return f.z*exp(-dot(d,d));}
 void main(){
  float a=pool(uA,vec2(.22,.32))*.65+pool(uB,vec2(.22,.32))*.65+pool(uA,vec2(.4,.56))*.55+pool(uB,vec2(.4,.56))*.55+pool(uC,vec2(1.3,.98));
  #if SHADOWS
   // The cast shadow is sharp at the feet, then softens and fades with distance.
   vec3 q=(uShadowMat*vec4(vW,1.)).xyz*.5+.5;
   float far=length(vP),blur=.003+.0075*far,dark=0.;
   for(int i=0;i<16;i++){
    float f=float(i),r=blur*sqrt((f+.5)/16.),t=f*2.39996;
    dark+=1.-texture(uShadowMap,vec3(q.xy+vec2(cos(t),sin(t))*r,q.z-.002));
   }
   a+=(1.-a)*.9*uShadow*dark/16.*smoothstep(4.6,.6,far);
  #endif
  gl_FragColor=vec4(.05,.025,.14,clamp(a,0.,.72));
 }`});return i.userData={finish:"floor",owned:!0},cr.add(i),i}function Nc({lidCol:i,isLower:e=!1}){let t=new nn({side:Hn,uniforms:{...st,uLidClose:{value:0},uIsLower:{value:e?1:0},uEdge:{value:new $},uLidCol:{value:new $(...i)}},defines:{GLOSS:0,CLOTH:0,FLAT:0,FIBRE:0,INSTANCED:0,PELT:0,SKIN:0,SHADOWS:ur,FAB:0},vertexShader:`
 uniform vec3 uEdge;
 uniform float uIsLower;
 varying float vV;
 varying vec3 vN,vW,vE;
 void main(){
  float u=position.x,v=position.y;
  float th=(u-.5)*3.39;
  float edge=uEdge.x+uEdge.y*cos(th)+uEdge.z*sin(th);
  float phi,r;
  if(uIsLower<.5){
   // The first two rows are the dark lash line, which keeps its width however far the lid has closed.
   float line=.13*(.3+.7*max(cos(th),0.));
   phi=v<.17?edge+line*v*6.:mix(edge+line,1.54,(v-1./6.)*1.2);
   r=v<.17?1.075:1.045;
  }else{
   phi=mix(edge,-1.54,v);
   r=1.036;
  }
  phi=clamp(phi,-1.54,1.54);
  vec3 dir=vec3(sin(th)*cos(phi),sin(phi),cos(th)*cos(phi));
  vec3 local=dir*r;
  vec4 w=modelMatrix*vec4(local,1.);
  vec4 mv=viewMatrix*w;
  vV=v;
  vN=normalize(normalMatrix*dir);
  vW=w.xyz;vE=mv.xyz;
  gl_Position=projectionMatrix*mv;
 }`,fragmentShader:`
 uniform float uIsLower;
 uniform vec3 uLidCol;
 varying float vV;
 varying vec3 vN,vW,vE;
 ${Ms}
 void main(){
  // vN already points out of the eye. The two lids wind opposite ways, so gl_FrontFacing cannot be used to flip it.
  vec3 n=normalize(vN);
  vec3 base=uIsLower<.5
   ?mix(vec3(.11,.065,.10),uLidCol*(.92+.1*vV),smoothstep(.13,.17,vV))
   :uLidCol*mix(.72,1.,smoothstep(0.,.14,vV));
  vec3 litC=shade(n,toLin(base),vW,isOrthographic?vec3(0.,0.,1.):normalize(-vE),1.);
  gl_FragColor=uHdr>.5?vec4(max(litC,0.),1.):vec4(toSrgb(tonemap(max(litC,0.))),1.);
 }`});return t.userData={finish:"lid",owned:!0},t.customProgramCacheKey=()=>"fuzzy-lid",cr.add(t),t}function $h({coat:i,dark:e,cream:t,accent:n,patternId:s=0,patternMask:r,coatFinish:a=0,sideMode:o=0,blush:l=0,ex:c=.512,ey:h=.004,sy:u=0,pelt:f=!0}){let m=r!==void 0?r:s>0?1<<s-1:0,g=new nn({side:Qn,uniforms:{...st,uCoat:{value:new $(...i)},uDark:{value:new $(...e)},uCream:{value:new $(...t)},uAccent:{value:new $(...n)},uMarkParams:{value:new Ct(m,o,l/100,c)},uMarkEye:{value:new Ct(h,u,a,0)}},defines:{GLOSS:0,CLOTH:0,FLAT:0,FIBRE:0,INSTANCED:0,PELT:f?1:0,SKIN:f?0:1,SHADOWS:ur,FAB:0},vertexShader:`
 attribute vec3 aRest;
 attribute vec4 aFace;
 varying vec3 vRest,vN,vW,vE,vO,vPos;
 varying float vAO;
 ${Yh}
 void main(){
  vec3 pObj=position,nObj=normal;
  pObj=applyJaw(pObj,nObj,aFace.xyz);
  vPos=pObj;
  vec4 w=modelMatrix*vec4(pObj,1.);
  vec4 mv=viewMatrix*w;
  vRest=aRest;
  vAO=aFace.w;
  vO=aRest*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
  vN=normalize(normalMatrix*nObj);
  vW=w.xyz;vE=mv.xyz;
  gl_Position=projectionMatrix*mv;
 }`,fragmentShader:`
 uniform vec3 uCoat,uDark,uCream,uAccent;
 uniform vec4 uMarkParams,uMarkEye;
 varying vec3 vRest,vN,vW,vE,vO,vPos;
 varying float vAO;
 ${qh}
 ${Ms}
 float bell2(float x,float y){return exp(-x*x-y*y);}
 float hs3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
 float hasBit(float mask,float bit){return step(.5,mod(floor(mask/bit),2.));}
 void main(){
  // The mouth is a real opening in the head.
  if(vRest.z>.3&&inMouth(vPos.xy,0.)>0.)discard;
  float x=vRest.x,y=vRest.y,z=vRest.z,a=abs(x);
  float mask=uMarkParams.x,sMode=uMarkParams.y,blushAmt=uMarkParams.z,EX=uMarkParams.w;
  float EY=uMarkEye.x,SY=uMarkEye.y,cFin=uMarkEye.z;
  float fw=max(max(fwidth(x),fwidth(y)),.003);
  float edgeAA=max(fw*1.4,.005);
  float f=clamp(z*4.,0.,1.);
  float isM=sMode<.5?1.:(sMode<1.5?(x<0.?1.:0.):(x>0.?1.:0.));
  vec3 c=uCoat;
  float markHit=0.;
  float bnd=-.085-.215*bell2((a-.54)/.36,0.)+.085*bell2(x/.225,0.);
  float bib=smoothstep(-edgeAA,edgeAA,bnd-y)*clamp(z*2.+.3,0.,1.);
  // Stackable marking layers evaluated in painterly order (10-bit bitmask).
  if(hasBit(mask,16.)>.5){
   // Split (bit 16)
   float sideV=sMode>1.5?x:-x;
   float m=smoothstep(-edgeAA,edgeAA,sideV);
   c=mix(c,uDark,m);markHit=max(markHit,m);
  }
  if(hasBit(mask,4.)>.5&&isM>.5){
   // Stripes (bit 4)
   float cheek=smoothstep(.58,.68,a)*smoothstep(.35,.75,sin(y*15.+a*4.));
   float brow=smoothstep(.40,.52,y)*smoothstep(.68,.56,a)*smoothstep(.30,.72,sin(a*17.-y*5.+1.2));
   float m=max(cheek,brow);
   c=mix(c,uDark,m);markHit=max(markHit,m);
  }
  if(hasBit(mask,8.)>.5&&isM>.5){
   // Spots (bit 8, 3D cellular with crisp fwidth AA)
   vec3 g=vRest*2.9+7.,ig=floor(g),fg=g-ig;
   float h1=hs3(ig),h2=hs3(ig+19.19),h3=hs3(ig+38.38),h4=hs3(ig+57.57),h5=hs3(ig+76.76),h6=hs3(ig+95.95);
   float d=length(fg-vec3(.3+.4*h1,.3+.4*h2,.3+.4*h3));
   float r=.3+.14*h5;
   if(h6>.12){float m=smoothstep(r+edgeAA*2.2,r-edgeAA*2.2,d);c=mix(c,h4>.4?uDark:uAccent,m);markHit=max(markHit,m);}
  }
  if(hasBit(mask,1.)>.5&&isM>.5&&f>0.){
   // Blaze (bit 1)
   float d=.072+.23*abs(y-.43)-a;
   float m=smoothstep(-edgeAA,edgeAA,d)*f;
   c=mix(c,uCream,m);markHit=max(markHit,m);
  }
  if(hasBit(mask,2.)>.5&&isM>.5&&f>0.){
   // Aurora (bit 2)
   float d1=.355-length(vec2(a-EX-.007,(y-EY-.017+.17*(a-EX-.008))*1.08));
   float m1=smoothstep(-edgeAA,edgeAA,d1)*f;c=mix(c,uDark,m1);
   float d2=.081-abs(a-.29-.99*(y-.56));
   float m2=smoothstep(-edgeAA,edgeAA,d2)*smoothstep(.48,.56,y)*f;c=mix(c,uAccent,m2);
   float d3=.054-abs(y+.205-.36*(a-.87));
   float m3=smoothstep(-edgeAA,edgeAA,d3)*smoothstep(.78,.84,a)*f;c=mix(c,uAccent,m3);
   float d4=.144-abs(y-.533)*.61-a;
   float m4=smoothstep(-edgeAA,edgeAA,d4)*f;c=mix(c,uCream,m4);
   markHit=max(markHit,max(max(m1,m2),max(m3,m4)));
  }
  if(hasBit(mask,32.)>.5&&f>0.){
   // Tabby forehead marks (bit 32)
   for(int i=-1;i<=1;i++){
    float fi=float(i);
    float mi=sMode<.5?1.:(sMode<1.5?(fi<0.?1.:0.):(fi>0.?1.:0.));
    if(mi<.5)continue;
    float cx=fi*(.19+.17*y);
    float ry=i==0?.292:.19;
    float dd=length(vec2((x-cx)/.077,(y-.68)/ry));
    float m=smoothstep(1.+edgeAA*4.,1.-edgeAA*4.,dd)*f;
    c=mix(c,uDark,m);markHit=max(markHit,m);
   }
  }
  if(hasBit(mask,64.)>.5&&isM>.5&&f>0.){
   // Mask around eyes (bit 64)
   float dy=y+.036;
   float rx=a-(.552-.33*dy);
   float dd=length(vec2(rx/.339,dy/.373));
   float mm=smoothstep(1.+edgeAA*3.,1.-edgeAA*3.,dd)*f;
   vec3 mCol=uDark*(1.-.49*bell2((a-.52)/.23,y/.22));
   mCol=mix(mCol,vec3(.612,.384,.38),.49*bell2((a-.827)/.118,(y+.233)/.073));
   c=mix(c,mCol,mm);markHit=max(markHit,mm);
  }
  if(hasBit(mask,256.)>.5&&isM>.5&&f>0.){
   // Scales on brow (bit 256)
   for(int j=0;j<3;j++)for(int i=0;i<3;i++){
    if(i>=3-j)continue;
    float px=.084+float(i)*.167+float(j)*.083;
    float py=.506+float(j)*.122;
    float dd=length(vec2((a-px)/.07,(y-py)/.089));
    float m=smoothstep(1.+edgeAA*4.,1.-edgeAA*4.,dd)*f;
    c=mix(c,j==1?uCream:uAccent,m);markHit=max(markHit,m);
   }
  }
  if(hasBit(mask,128.)>.5&&f>0.){
   // Freckles (bit 128)
   vec3 fleck=mix(uCoat,uDark,.62);
   float fm=0.;
   if(isM>.5){
    float fd=min(
     min(length(vec2((a-.84)/.032,(y+.14)/.035)),length(vec2((a-.95)/.032,(y+.22)/.035))),
     min(length(vec2((a-.80)/.032,(y+.27)/.035)),length(vec2((a-.91)/.032,(y+.33)/.035)))
    );
    fd=min(fd,min(length(vec2((a-1.01)/.032,(y+.12)/.035)),min(length(vec2((a-.10)/.032,(y-.02)/.035)),length(vec2((a-.20)/.032,(y+.05)/.035)))));
    fm=max(fm,smoothstep(1.15,.8,fd)*f);
   }
   if(sMode<.5)fm=max(fm,smoothstep(1.15,.8,length(vec2(x/.032,(y+.06)/.035)))*f);
   c=mix(c,fleck,fm);markHit=max(markHit,fm);
  }
  if(hasBit(mask,512.)>.5&&isM>.5&&f>0.){
   // Cheek hearts (bit 512)
   vec2 hp=vec2((a-.807)/.115,(y+.249)/.105);
   hp.y-=sqrt(abs(hp.x)+.001)*.52-.2;
   float hd=length(vec2(hp.x*1.12,hp.y));
   float m=smoothstep(1.0+edgeAA*3.,1.0-edgeAA*3.,hd)*f;
   c=mix(c,uDark,m);markHit=max(markHit,m);
  }
  c=mix(c,uCream,bib);
  float blush=bell2((a-.805)/.182,(y+.242)/.092);
  c=mix(c,vec3(1.,.478,.463),f*blush*blushAmt);
  // Blend subtle soft socket/nose/chin darkening with analytical SDF AO.
  float sock=
   .24*bell2((a-.514)/.185,(y+.033)/.23)+
   .18*bell2(x/.18,(y+.27)/.098)+
   .10*bell2((a-.497)/.2,(y-.313)/.071)+
   .11*bell2(x/.35,(y+.483)/.1);
  float ao=clamp(vAO,0.28,1.);
  c*=mix(.62,1.,ao)*clamp(1.-sock*f-.10*bell2(x/.42,(y-.88)/.18)-.14*clamp((-y-.68)*3.,0.,1.),.45,1.);
  vec3 n=normalize(vN);
  #if PELT
   // The front of the muzzle has no strands over it, so it takes the colour of the fur around it.
   float muzzle=smoothstep(.5,.8,z)*smoothstep(-.05,-.2,y);
   c*=mix(mix(.84,.97,pow(dot(c,vec3(.3,.5,.2)),2.)),1.05,muzzle);
   // Gentle undercoat texture that fades on the short-furred front muzzle to avoid sandpaper grit when zoomed in.
   float muzzleFade=1.-.75*smoothstep(.55,.88,z)*smoothstep(.15,-.55,y);
   vec3 u=vO*vec3(210.,60.,210.);
   float streak=sin(u.x+2.*sin(u.y*.7+u.z*.3))*sin(u.z+2.*sin(u.y*.9-u.x*.2)),soft=(1.-smoothstep(.6,2.,fwidth(u.x)+fwidth(u.z)))*muzzleFade;
   c*=1.+soft*.07*streak;
   n=normalize(n+soft*.05*vec3(cos(u.x+2.*sin(u.y*.7+u.z*.3)),0.,cos(u.z+2.*sin(u.y*.9-u.x*.2))));
  #endif
  vec3 eyeV=isOrthographic?vec3(0.,0.,1.):normalize(-vE);
  vec3 baseLin=toLin(max(c,0.));
  vec3 litC=shade(n,baseLin,vW,eyeV,1.);
  if(cFin>.5){
   float edge=pow(1.-clamp(dot(n,eyeV),0.,1.),1.85);
   if(cFin<1.5){
    float ph=(1.-clamp(dot(n,eyeV),0.,1.))*1.85+n.x*.4+vW.y*.32;
    vec3 irid=.5+.5*cos(6.2832*(ph+vec3(0.,.33,.67)));
    litC=mix(litC,litC*mix(vec3(.75),irid*1.75,.6+.4*edge),.7)+irid*(.2+.8*edge)*.65;
   }else if(cFin<2.5){
    vec3 r=reflect(-eyeV,n);
    vec3 kx=normalize(cross(vec3(0.,1.,0.),uKeyDir)),ky=cross(uKeyDir,kx);
    vec2 box=vec2(dot(r,kx),dot(r,ky))/max(dot(r,uKeyDir),.001);
    float win=step(0.,dot(r,uKeyDir))*smoothstep(.74,.40,abs(box.x))*smoothstep(.60,.34,abs(box.y));
    float strip=smoothstep(.82,.95,dot(r,normalize(uRimDir+vec3(0.,.3,0.))));
    float hor=smoothstep(-.35,.12,r.y)*smoothstep(.68,.05,r.y);
    vec3 env=uKey*win*1.45+uRim*strip*1.55+(uSky*.42+uGround*.22)*hor;
    float nh=max(dot(n,normalize(uKeyDir+eyeV)),0.);
    vec3 F=mix(pow(max(baseLin,1e-4),vec3(.85)),vec3(1.),pow(edge,2.2)*.65);
    litC=litC*.36+F*(env*1.5+uKey*pow(nh,28.)*1.75+uRim*edge*1.0);
   }else{
    litC=litC*.65+pow(max(baseLin,1e-4),vec3(.75))*markHit*2.1;
   }
  }
  gl_FragColor=uHdr>.5?vec4(max(litC,0.),1.):vec4(toSrgb(tonemap(max(litC,0.))),1.);
 }`});return g.userData={finish:f?"pelt":"matte",owned:!0},g.customProgramCacheKey=()=>"fuzzy-skull",cr.add(g),g}function ct(i,e,t,n,s,r="matte",a=!1,o=!0){let[l,c]=Array.isArray(r)?r:[r],h=Bh[l];r=h?"cloth":l;let u=!a&&mi.fn&&i===mi.root?mi.fn:null,f=new tn,m=new Float32Array((e+1)*(t+1)*3),g=[],v=new Float32Array(m.length),d=v.slice(),p=new Ot(f,hr(r,o));for(let b=0;b<t;b++)for(let T=0;T<e;T++){let C=b*(e+1)+T,k=C+e+1;g.push(C,C+1,k,k,C+1,k+1)}f.setIndex(g),f.setAttribute("position",new yt(m,3)),f.setAttribute("color",new yt(d,3));let w=h?new Float32Array((e+1)*(t+1)*2):null,_=c?new Float32Array((e+1)*(t+1)):null;h&&(f.setAttribute("uv",new yt(w,2)),f.setAttribute("aFab",new yt(new Float32Array(m.length).fill(0),3)));let A=()=>{let b=e+1,T=p.scale.x,C=p.scale.y,k=p.scale.z,y=new Float32Array(t+1),M=new Float32Array(t+1),W=f.attributes.aFab.array,K=1e-6;for(let L=0;L<=t;L++){let P=0;for(let q=0;q<e;q++){let se=(L*b+q)*3,Ce=se+3;P+=Math.hypot((m[Ce]-m[se])*T,(m[Ce+1]-m[se+1])*C,(m[Ce+2]-m[se+2])*k)}y[L]=P,K=Math.max(K,P)}for(let L=1;L<=t;L++){let P=0;for(let q=0;q<b;q++){let se=((L-1)*b+q)*3,Ce=se+b*3;P+=Math.hypot((m[Ce]-m[se])*T,(m[Ce+1]-m[se+1])*C,(m[Ce+2]-m[se+2])*k)}M[L]=M[L-1]+P/b}let z=(t>>1)*b*3,Q=z+e*3,F=Math.abs(m[z]-m[Q])+Math.abs(m[z+1]-m[Q+1])+Math.abs(m[z+2]-m[Q+2])<1e-5,J=K/h[1];F&&(J=Math.max(1,Math.round(J)));for(let L=0;L<=t;L++){let P=O((y[L]/K-.25)/.45),q=P*P*(3-2*P);for(let se=0;se<b;se++){let Ce=L*b+se;w[Ce*2]=se/e*J,w[Ce*2+1]=M[L]/h[2],W[Ce*3]=_?_[Ce]:h[0],W[Ce*3+1]=q}}f.attributes.uv.needsUpdate=f.attributes.aFab.needsUpdate=!0},E=u?new Float32Array(m.length):null;return p.frustumCulled=!1,p.userData={base:v,finish:r,rest:E},h&&(p.lay=A),p.reshape=(b,T=!1)=>{let C=0;for(let y=0;y<=t;y++)for(let M=0;M<=e;M++){let W=M/e,K=y/t,z=b(W,K);u?(E.set(z,C),m.set(u(z),C)):m.set(z,C),T&&(v.set(typeof s=="function"?s(...z,W,K):s,C),c&&(_[C/3]=Bh[c(...z,W,K)]?.[0]||0)),C+=3}if(f.attributes.position.needsUpdate=!0,r==="flat"&&!T)return;f.computeVertexNormals();let k=f.attributes.normal.array;for(let y=0;y<=t;y++){let M=y*(e+1)*3,W=M+e*3;if(Math.abs(m[M]-m[W])+Math.abs(m[M+1]-m[W+1])+Math.abs(m[M+2]-m[W+2])<1e-5)for(let K=0;K<3;K++)k[M+K]=k[W+K]=(k[M+K]+k[W+K])*.5}h&&T&&A()},p.reshape(n,!0),d.set(v),i.add(p),p}function Xe(i,e,t,n,s,r,a,o,l,c="matte",h=24){let u=ct(i,h,Math.ceil(h*.65),(f,m)=>{let g=f*Math.PI*2,v=(m-.5)*3.1415,d=Math.sin(g)*Math.cos(v),p=Math.sin(v),w=Math.cos(g)*Math.cos(v);return l?l(d,p,w):[d,p,w]},o,c,!0,!1);return u.userData.closed=!0,u.scale.set(s,r,a),u.lay?.(),Vh(u,i,e,t,n),u}function jh(i,e=new Set){let t=new dt,n=new $,s=[];i.traverse(o=>{o.isGroup&&!e.has(o)&&s.push(o)});let r=0,a=0;for(let o of s){let l=new Map;for(let c of o.children){if(!c.isMesh||c.isInstancedMesh||e.has(c)||c.children.length||c.userData.fibres||c.userData.furEntry||c.userData.skinned)continue;let h=c.geometry;if(!h?.index||!h.attributes.position||!h.attributes.normal||!h.attributes.color)continue;let f=Object.keys(h.attributes).sort().map(v=>v+":"+h.attributes[v].itemSize).join(",")+"|L"+c.layers.mask,m=l.get(c.material);m||l.set(c.material,m=new Map);let g=m.get(f);g||m.set(f,g=[]),g.push(c)}for(let[c,h]of l)for(let u of h.values()){if(u.length<2)continue;let f=u[0].geometry,m=Object.keys(f.attributes).sort(),g=0,v=0;for(let b of u)g+=b.geometry.attributes.position.count,v+=b.geometry.index.count;let d=new tn,p={};for(let b of m){let T=f.attributes[b].itemSize,C=new Float32Array(g*T);p[b]=C,d.setAttribute(b,new yt(C,T))}let w=g>65535?new Uint32Array(v):new Uint16Array(v),_=0,A=0;for(let b of u){b.updateMatrix();let T=b.matrix,C=T.determinant()<0;t.getNormalMatrix(T);let k=b.geometry,y=k.attributes.position.array,M=k.attributes.normal.array,W=k.attributes.position.count,K=p.position,z=p.normal;for(let F=0;F<W;F++){let J=F*3,L=(_+F)*3;n.set(y[J],y[J+1],y[J+2]).applyMatrix4(T),K[L]=n.x,K[L+1]=n.y,K[L+2]=n.z,n.set(M[J],M[J+1],M[J+2]).applyMatrix3(t).normalize(),z[L]=n.x,z[L+1]=n.y,z[L+2]=n.z}for(let F of m){if(F==="position"||F==="normal")continue;let J=k.attributes[F];p[F].set(J.array,_*J.itemSize)}let Q=k.index.array;for(let F=0;F<Q.length;F+=3)w[A+F]=Q[F]+_,w[A+F+1]=Q[C?F+2:F+1]+_,w[A+F+2]=Q[C?F+1:F+2]+_;_+=W,A+=Q.length}d.setIndex(new yt(w,1));let E=new Ot(d,c);E.layers.mask=u[0].layers.mask,E.frustumCulled=!1,E.userData={merged:!0,finish:u[0].userData.finish};for(let b of u)o.remove(b),b.geometry.dispose();o.add(E),r++,a+=u.length-1}}return{mergedCount:r,removedCount:a}}function Xx(i){let e=i.geometry,t=e.attributes.color.array,n=e.attributes.normal.array,{base:s,finish:r}=i.userData,a=kc.getNormalMatrix(i.matrixWorld).elements,o=r==="gloss",l=r==="flat",c=r==="cloth";for(let h=0;h<t.length;h+=3){if(l){t.set(s);break}let u=n[h],f=n[h+1],m=n[h+2],g=u*a[0]+f*a[3]+m*a[6],v=u*a[1]+f*a[4]+m*a[7],d=u*a[2]+f*a[5]+m*a[8],p=1/(Math.sqrt(g*g+v*v+d*d)||1);g*=p,v*=p,d*=p;let w=O(.5+.5*(-.54*g+.68*v+.49*d)),_=O(v),A=O(.88-d),E=A*A*O(g+.48*v+.18),b=O(-v*.8-g*.26),T=.65+.41*w+.05*v,C=.058*(w*w*w)*(w*w*w)+.04*_+.22*E;o&&(T=.64+.26*w,C=.22*O(v*.86+d*.5)**13+.055*w+.23*E+.1*A**3),c&&(C*=.76),t[h]=O(s[h]*(T+.04*b)+C+.057*b+.085*E),t[h+1]=O(s[h+1]*T+C+.034*b+.054*E),t[h+2]=O(s[h+2]*(T+.035)+C*(o?1.16:1.03)+.061*b)}e.attributes.color.needsUpdate=!0}function qx(i){let e=i.getContext("2d",{alpha:!0}),t=new $,n=new Pt,s,r,a,o,l,c=new Float32Array(0);function h(m,g){o=i.width=m,l=i.height=g,s=e.createImageData(m,g),r=new Float32Array(m*g),a=new Uint32Array(s.data.buffer)}function u(m,g,v){let d=c;if(d[g+1]<d[m+1]){let U=g;g=m,m=U}if(d[v+1]<d[g+1]){let U=g;g=v,v=U}if(d[g+1]<d[m+1]){let U=g;g=m,m=U}let p=d[m],w=d[m+1],_=d[g]-p,A=d[g+1]-w,E=d[v]-p,b=d[v+1]-w,T=Math.max(0,Math.ceil(w)),C=Math.min(l,Math.ceil(d[v+1])),k=_*b-A*E;if(T>=C||Math.abs(k)<1e-7)return;let y=d[g+2]-d[m+2],M=d[v+2]-d[m+2],W=d[g+3]-d[m+3],K=d[v+3]-d[m+3],z=d[g+4]-d[m+4],Q=d[v+4]-d[m+4],F=d[g+5]-d[m+5],J=d[v+5]-d[m+5],L=b/k,P=-A/k,q=y*L+M*P,se=W*L+K*P,Ce=z*L+Q*P,De=F*L+J*P;for(let U=T;U<C;U++){let H=U-w,j=p+E*H/b,te=H<A?p+_*H/A:d[g]+(E-_)*(H-A)/(b-A),xe=Math.max(0,Math.ceil(Math.min(j,te))),_e=Math.min(o,Math.ceil(Math.max(j,te)));if(xe>=_e)continue;let he=((xe-p)*b-E*H)/k,oe=(_*H-A*(xe-p))/k,ce=d[m+2]+y*he+M*oe,I=d[m+3]+W*he+K*oe,be=d[m+4]+z*he+Q*oe,le=d[m+5]+F*he+J*oe;for(let de=U*o+xe,N=U*o+_e;de<N;de++,ce+=q,I+=se,be+=Ce,le+=De)ce>r[de]&&(r[de]=ce,a[de]=4278190080|(I|0)|(be|0)<<8|(le|0)<<16)}}function f(m,g){a.fill(0),r.fill(-1e10);let v=l/(g.top-g.bottom),d=l/2+g.position.y*v;m.traverseVisible(p=>{if(!p.isMesh||p.userData.soft)return;let w=p.geometry,_=w.attributes.position,A=_.count,E=w.index?.array;c.length<A*6&&(c=new Float32Array(A*6));let b=c,T=w.attributes.color?.array,C=p.userData.base,k=p.material.color||new At(11184810),y=n.copy(p.matrixWorld).elements,M=w.attributes.normal?.array,W=kc.getNormalMatrix(p.matrixWorld).elements,K=p.isSkinnedMesh||p.morphTargetInfluences?.length;for(let z=0;z<A;z++){let Q=z*3,F=z*6;K?p.getVertexPosition(z,t):t.fromBufferAttribute(_,z);let J=t.x,L=t.y,P=t.z;if(b[F]=o/2+v*(y[0]*J+y[4]*L+y[8]*P+y[12]),b[F+1]=d-v*(y[1]*J+y[5]*L+y[9]*P+y[13]),b[F+2]=y[2]*J+y[6]*L+y[10]*P+y[14],C)b[F+3]=T[Q]*255,b[F+4]=T[Q+1]*255,b[F+5]=T[Q+2]*255;else{let q=215;M&&(t.fromBufferAttribute(w.attributes.normal,z).applyMatrix3(kc).normalize(),q=190+56*(-t.x*.5+t.y*.64+t.z*.58)),b[F+3]=Math.sqrt(k.r)*q,b[F+4]=Math.sqrt(k.g)*q,b[F+5]=Math.sqrt(k.b)*q}}if(E){let z=C&&p.userData.closed;for(let Q=0;Q<E.length;Q+=3){let F=E[Q]*6,J=E[Q+1]*6,L=E[Q+2]*6;z&&(b[J]-b[F])*(b[L+1]-b[F+1])>=(b[L]-b[F])*(b[J+1]-b[F+1])||u(F,J,L)}}else for(let z=0;z<A-2;z+=3)u(z*6,z*6+6,z*6+12)}),e.putImageData(s,0,0)}return{resize:h,draw:f}}function Kx(i){let e=new Ot(new tn().setAttribute("position",new yt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)));e.frustumCulled=!1;let t=new Nr,n=new sr;t.add(e);let s=(C,k)=>new nn({uniforms:C,vertexShader:Yx,fragmentShader:k,depthTest:!1,depthWrite:!1}),r={uBgA:{value:pi(.71,.635,.92)},uBgB:{value:pi(.6,.7,.95)},uBgStyle:{value:0},uAspect:{value:1},uClock:{value:0},uFloor:{value:.2},uSpan:{value:8},tDecor:{value:null},uDecor:{value:0},uDecorShade:{value:new Rt},uBlur:{value:0},uDiscs:{value:0}},a=s(r,`varying vec2 vUv;${Dc} void main(){gl_FragColor=vec4(backdrop(vUv),1.);}`),o=s({tMap:{value:null},uTexel:{value:new Rt},uThresh:{value:new Rt(.72,1.02)}},`
  varying vec2 vUv;uniform sampler2D tMap;uniform vec2 uTexel,uThresh;
  // Karis-weighted 5-tap cross downsample suppresses 1-pixel HDR specular fireflies/glitter.
  vec3 safeTap(vec2 uv){return clamp(texture2D(tMap,uv).rgb,vec3(0.),vec3(3.));}
  void main(){
   vec3 s0=safeTap(vUv);
   vec3 s1=safeTap(vUv+uTexel*vec2(-1.,-1.));
   vec3 s2=safeTap(vUv+uTexel*vec2(1.,-1.));
   vec3 s3=safeTap(vUv+uTexel*vec2(-1.,1.));
   vec3 s4=safeTap(vUv+uTexel*vec2(1.,1.));
   float w0=1./(1.+max(s0.r,max(s0.g,s0.b)));
   float w1=1./(1.+max(s1.r,max(s1.g,s1.b)));
   float w2=1./(1.+max(s2.r,max(s2.g,s2.b)));
   float w3=1./(1.+max(s3.r,max(s3.g,s3.b)));
   float w4=1./(1.+max(s4.r,max(s4.g,s4.b)));
   vec3 c=(s0*w0+s1*w1+s2*w2+s3*w3+s4*w4)/max(w0+w1+w2+w3+w4,1e-4);
   float peak=max(c.r,max(c.g,c.b));
   float knee=max(uThresh.y-uThresh.x,.05);
   float soft=clamp(peak-uThresh.x,0.,knee);
   float contrib=(max(peak-uThresh.x,0.)+soft*soft/(4.*knee))/max(peak,1e-4);
   gl_FragColor=vec4(min(c*contrib,vec3(1.4)),1.);
  }`),l=s({tMap:{value:null},uStep:{value:new Rt}},`
  varying vec2 vUv;uniform sampler2D tMap;uniform vec2 uStep;
  void main(){
   vec3 c=texture2D(tMap,vUv).rgb*.227;
   c+=(texture2D(tMap,vUv+uStep*1.3846).rgb+texture2D(tMap,vUv-uStep*1.3846).rgb)*.3162;
   c+=(texture2D(tMap,vUv+uStep*3.2308).rgb+texture2D(tMap,vUv-uStep*3.2308).rgb)*.0703;
   gl_FragColor=vec4(c,1.);
  }`),c=!!i.capabilities.isWebGL2&&!!i.extensions.get("EXT_color_buffer_float"),h={...r,tScene:{value:null},tGlowA:{value:null},tGlowB:{value:null},uBgOn:{value:1},uBloom:{value:.3},uVignette:{value:.2},uGrain:{value:0},uHdr:{value:c?1:0},tSoft:{value:null},tNear:{value:null},uNear:{value:0},uShine:{value:0},uShineSoft:{value:0},uLine:{value:0},tDepth:{value:null},uDepth:{value:new Ct(.1,50,1,.05)},uAO:{value:0},uGrade:{value:new Ct(1,1,1,1)},uCool:{value:1}},u=s(h,`
  varying vec2 vUv;uniform sampler2D tScene,tGlowA,tGlowB;
  uniform float uBgOn,uBloom,uVignette,uGrain,uCool,uAO,uHdr;uniform vec4 uGrade,uDepth;uniform highp sampler2D tDepth;
  uniform sampler2D tSoft,tNear;uniform float uNear,uBlur,uShine,uShineSoft,uLine;
  ${ra}
  ${Dc}
  bool hasFloor(){return uBgStyle>9.5||abs(uBgStyle-7.)<.5;}
  float horizon(){return uBgStyle>9.5?uFloor:.44;}
  // The backdrop in the colour space being worked in. Where it has a floor, that stays in focus round the feet.
  vec3 plate(vec2 uv){
   float away=uBlur<=0.?0.:hasFloor()?smoothstep(-.4,1.4,(uv.y-horizon())*uSpan):1.;
   vec3 c=away<1.?backdrop(uv):vec3(0.);
   if(away>0.)c=mix(c,texture2D(tSoft,uv).rgb+(hash(uv*917.)-.5)/255.,away);
   return uHdr>.5?toLin(c):c;
  }
  // Shapes close to the camera, blurred over a disc, laid on top of everything.
  vec3 nearby(vec3 c,vec2 uv){
   vec4 sum=vec4(0.);
   float lod=max(0.,log2(float(textureSize(tNear,0).y)*.007));
   for(int i=0;i<32;i++){
    float f=float(i),t=f*2.39996;
    sum+=textureLod(tNear,uv+vec2(cos(t)/uAspect,sin(t))*.024*sqrt((f+.5)/32.),lod);
   }
   sum/=32.;
   vec3 shape=min(sum.rgb/max(sum.a,1e-4)*vec3(1.2,1.16,1.12),1.);
   return mix(c,uHdr>.5?toLin(shape):shape,sum.a);
  }
  // The camera looks straight at the figure, so its reflection is the picture above the feet turned upside down.
  vec3 polish(vec3 c,float a,vec2 uv){
   float solid=smoothstep(.76,.98,a),below=(uLine-uv.y)*uSpan;
   float far=horizon();
   if(hasFloor()&&uv.y<far){
    vec3 wall=plate(vec2(uv.x,2.*far-uv.y));
    c=mix(c,wall,uShine*.42*(1.-solid)*smoothstep(0.,.5,(far-uv.y)*uSpan));
   }
   if(below<=0.)return c;
   float radius=(.012+uShineSoft*(.03+.24*below))/uSpan,cover=0.;
   vec3 seen=vec3(0.);
   for(int i=0;i<16;i++){
    float f=float(i),t=f*2.39996;
    vec4 s=texture2D(tScene,vec2(uv.x,2.*uLine-uv.y)+vec2(cos(t)/uAspect,sin(t))*radius*sqrt((f+.5)/16.));
    // Only the figure is mirrored, not the soft shadow round it.
    float k=smoothstep(.76,.98,s.a);
    seen+=s.rgb*k;cover+=k;
   }
   return mix(c,seen/16.+c*(1.-cover/16.),uShine*.8*exp(-below*.5)*(1.-solid));
  }
  // Distance from the camera, from a depth buffer of either projection.
  float reach(vec2 uv){
   float d=texture2D(tDepth,uv).r,span=uDepth.y-uDepth.x;
   return uDepth.z>.5?uDepth.x+d*span:uDepth.x*uDepth.y/(uDepth.y-d*span);
  }
  void main(){
   vec4 s=texture2D(tScene,vUv);
   vec3 c=s.rgb;float a=s.a;
   if(uHdr>.5){
    // Unpremultiply MSAA target before contact shading and tone mapping.
    c=a>1e-4?c/a:vec3(0.);
    if(uAO>0.&&a>.02){
     // Deterministic 6-pair contact AO (no per-pixel hash noise on smooth sclera, snout or inner ears).
     float here=reach(vUv),shade=0.;
     for(int i=0;i<6;i++){
      float f=float(i),ang=.2618+f*.5236,rad=uDepth.w*sqrt((f+.6)/6.);
      vec2 o=vec2(cos(ang)/uAspect,sin(ang))*rad;
      float one=here-reach(vUv+o),two=here-reach(vUv-o),dz=one+two;
      shade+=2.*smoothstep(.055,.26,dz)*smoothstep(.9,.35,max(one,two));
     }
     c*=1.-uAO*.45*shade/12.;
    }
    vec3 pm=c*a;
    if(uBgOn>.5){pm+=plate(vUv)*(1.-a);if(uShine>0.)pm=polish(pm,a,vUv);a=1.;if(uNear>.5)pm=nearby(pm,vUv);}
    if(uBloom>0.){
     vec3 glow=(texture2D(tGlowA,vUv).rgb*.55+texture2D(tGlowB,vUv).rgb*.5)*uBloom;
     pm+=glow;
     if(uBgOn<=.5)a=clamp(a+max(glow.r,max(glow.g,glow.b)),0.,1.);
    }
    c=a>1e-4?pm/a:vec3(0.);
    float l=dot(c,vec3(.2126,.7152,.0722));
    c=mix(vec3(l),c,uGrade.x);c=max(vec3(0.),(c-.18)*uGrade.y+.18);c*=vec3(uGrade.z,uGrade.w,uCool);
    c=toSrgb(tonemap(max(c,vec3(0.))));
    vec2 v=(vUv-.5)*vec2(min(uAspect,1.6),1.);
    c*=1.-uVignette*smoothstep(.36,.98,length(v)*1.25);
   }else{
    if(uAO>0.&&a>.02){
     // Deterministic 6-pair contact AO (no per-pixel hash noise on smooth surfaces).
     float here=reach(vUv),shade=0.;
     for(int i=0;i<6;i++){
      float f=float(i),ang=.2618+f*.5236,rad=uDepth.w*sqrt((f+.6)/6.);
      vec2 o=vec2(cos(ang)/uAspect,sin(ang))*rad;
      float one=here-reach(vUv+o),two=here-reach(vUv-o),dz=one+two;
      shade+=2.*smoothstep(.055,.26,dz)*smoothstep(.9,.35,max(one,two));
     }
     c*=1.-uAO*.45*shade/12.;
    }
    if(uBgOn>.5){c+=plate(vUv)*(1.-a);if(uShine>0.)c=polish(c,a,vUv);a=1.;if(uNear>.5)c=nearby(c,vUv);}
    if(uBloom>0.)c+=(texture2D(tGlowA,vUv).rgb*.6+texture2D(tGlowB,vUv).rgb*.55)*uBloom;
    float l=dot(c,vec3(.299,.587,.114));
    c=mix(vec3(l),c,uGrade.x);c=(c-.5*a)*uGrade.y+.5*a;c*=vec3(uGrade.z,uGrade.w,uCool);
    // Roll highlights off gently so glow on white fur keeps its detail.
    c=mix(c,.78+.22*tanh((c-.78)/.22),step(.78,c));
    vec2 v=(vUv-.5)*vec2(min(uAspect,1.6),1.);
    c*=1.-uVignette*smoothstep(.36,.98,length(v)*1.25);
   }
   if(uGrain>0.){
    // Grain lives on the film, so its size follows the picture and not the pixel grid. It gathers
    // into clumps of mixed size, carries a little colour and is strongest in the midtones.
    vec2 g=vUv*vec2(uAspect,1.)*430.;
    float frame=floor(uClock*24.);
    vec2 o=vec2(hash(vec2(frame,1.3)),hash(vec2(frame,7.1)))*311.;
    vec3 n=vec3(smooth2(g+o),smooth2(g+o+19.7),smooth2(g+o+47.3));
    float clump=smooth2(g*.31+o*1.7);
    n=mix(vec3(dot(n,vec3(1./3.))),n,.36)*.72+clump*.28-.5;
    float tone=clamp(dot(c,vec3(.299,.587,.114)),0.,1.);
    c+=n*uGrain*a*(.12+1.76*sqrt(tone*(1.-tone)))*2.2;
   }
   gl_FragColor=uHdr>.5?vec4(clamp(c,0.,1.)*a,a):vec4(clamp(c,0.,1.),a);
  }`),f=s({...r,uPeak:{value:1}},`varying vec2 vUv;uniform float uDiscs,uPeak;${Dc}
  void main(){
   vec3 c=backdrop(vUv);
   float w=(1.+uDiscs*uPeak*smoothstep(.45,.95,max(c.r,max(c.g,c.b))))/(1.+uPeak);
   gl_FragColor=vec4(c*w,w);
  }`),m=s({...r,tMap:{value:null},uHeight:{value:1}},`
  varying vec2 vUv;uniform sampler2D tMap;uniform float uAspect,uBlur,uHeight;
  void main(){
   float radius=.004+.085*uBlur,lod=max(0.,log2(radius*uHeight*.5));
   vec4 sum=vec4(0.);
   for(int i=0;i<48;i++){
    float f=float(i),t=f*2.39996;
    sum+=textureLod(tMap,vUv+vec2(cos(t)/uAspect,sin(t))*radius*sqrt((f+.5)/48.),lod);
   }
   gl_FragColor=vec4(sum.rgb/max(sum.a,1e-5),1.);
  }`),g=null,v=null,d=c,p=(C=0)=>new Cn(4,4,{samples:C,depthBuffer:C>0,type:d?bs:hi,minFilter:En,magFilter:En,generateMipmaps:!1}),w=null,_=-1,A=null,E=[p(),p(),p(),p()];function b(C,k){e.material=C,i.setRenderTarget(k),i.render(t,n)}function T(){d&&(d=!1,h.uHdr.value=0,w?.dispose(),w=null,_=-1,E.forEach(C=>C.dispose()),E=[p(),p(),p(),p()])}return{B:r,C:h,get hdr(){return d},backdrop(){b(a,null)},depth(C,k){if(C=Math.max(2,C>>1),k=Math.max(2,k>>1),!A){let y=new vs(C,k);y.minFilter=y.magFilter=Fn,A=new Cn(C,k,{depthTexture:y,generateMipmaps:!1}),h.tDepth.value=y}return(A.width!==C||A.height!==k)&&A.setSize(C,k),A},begin(C,k,y){if((_!==y||!w)&&(w?.dispose(),w=p(y),w.depthBuffer=!0,_=y),w.width!==C||w.height!==k){w.setSize(C,k);let M=Math.max(2,C>>2),W=Math.max(2,k>>2),K=Math.max(2,C>>3),z=Math.max(2,k>>3);E[0].setSize(M,W),E[1].setSize(M,W),E[2].setSize(K,z),E[3].setSize(K,z)}if(i.setRenderTarget(w),d){let M=i.getContext();if(M.checkFramebufferStatus(M.FRAMEBUFFER)!==M.FRAMEBUFFER_COMPLETE)return T(),this.begin(C,k,y)}i.setClearColor(0,0),i.clear()},end(C,k,y){if(r.uBlur.value>0&&!y){g||(g=p(),g.texture.generateMipmaps=!0,g.texture.minFilter=ci,v=p(),h.tSoft.value=v.texture);let M=Math.max(2,C>>1),W=Math.max(2,k>>1);(g.width!==M||g.height!==W)&&(g.setSize(M,W),v.setSize(Math.max(2,C>>2),Math.max(2,k>>2))),f.uniforms.uPeak.value=d?40:5,b(f,g),m.uniforms.tMap.value=g.texture,m.uniforms.uHeight.value=W,b(m,v)}if(h.uBloom.value>0){o.uniforms.tMap.value=w.texture,o.uniforms.uTexel.value.set(1/C,1/k),o.uniforms.uThresh.value.set(d?.88:.72,d?1.55:1.02),b(o,E[0]);let M=(W,K,z,Q)=>{l.uniforms.tMap.value=W.texture,l.uniforms.uStep.value.set(z,Q),b(l,K)};M(E[0],E[1],1/E[0].width,0),M(E[1],E[0],0,1/E[0].height),M(E[0],E[3],1/E[2].width,0),M(E[3],E[2],0,1/E[2].height),h.tGlowA.value=E[0].texture,h.tGlowB.value=E[2].texture}h.tScene.value=w.texture,h.uBgOn.value=y?0:1,h.uHdr.value=d?1:0,b(u,null)}}}function Zx([i,e,t]){let n={};new At(i,e,t).getHSL(n,Mn);let s=new At().setHSL((n.h+.11)%1,Math.min(1,n.s*1.1+.08),n.l>.5?n.l-.24:n.l+.3,Mn),r={};return s.getRGB(r,Mn),[r.r,r.g,r.b]}function Qh(i,e){let t=i.getContext("webgl2",{antialias:!0,alpha:!0}),n=t?new qo({canvas:i,context:t,alpha:!0,antialias:!0}):null,s=n?null:qx(i),r=new Nr,a=new xs(-2,2,2,-2,.1,55),o=new Tn(24,1,.5,80),l=Ye(r),c=Lh(l,st),h=n?kh(l,st):null;a.position.z=14;let u=new Fr(16774122,2),f=new $o(16775935,13285067,1.3),m=new Fr(14207231,.8);u.position.set(-2,4,4),m.position.set(3,2,-2),r.add(u,f,m),a.layers.enable(1),o.layers.enable(1),a.layers.enable(2),o.layers.enable(2);let g=n?Kx(n):null,v={shadows:!1,post:!1,msaa:4,fov:0,shadowSize:768,contact:0},d,p=0,w=!1,_=new $(0,-4.9,0),A=new $,E=new xs(-3.5,3.5,3.5,-3.5,.5,20),b=new nn({colorWrite:!1,side:Hn,uniforms:st,vertexShader:`
 attribute vec4 aSkinIdx;
 attribute vec4 aSkinW;
 ${Wh}
 void main(){
  vec3 p=position,n=vec3(0.,1.,0.),t=vec3(1.,0.,0.);
  applyDQS(p,n,t,aSkinIdx,aSkinW);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"});function T(){if(d?.width===v.shadowSize)return;d?.depthTexture.dispose(),d?.dispose();let P=new vs(v.shadowSize,v.shadowSize);P.compareFunction=ea,P.minFilter=P.magFilter=En,d=new Cn(v.shadowSize,v.shadowSize,{depthTexture:P,generateMipmaps:!1}),st.uShadowMap.value=P,st.uShadowTexel.value=1/v.shadowSize}function C(){let P=v.shadows&&n?v.shadowSize>768?2:1:0;ur=P,Uc=v.post?1:0;for(let q of[...Object.values(sa),...cr]){let se=q.userData.finish==="cloth"?Uc:0;(q.defines.SHADOWS!==P||q.defines.FAB!==se)&&(q.defines.SHADOWS=P,q.defines.FAB=se,q.needsUpdate=!0)}}let k=(P,q=1)=>{let se=Math.max(P[0],P[1],P[2],1e-5);return P.map(Ce=>se*(Math.max(0,Ce)/se)**2.2*q)};function y(P){let q=na[P.lighting]||na.Studio,se=Fh[P.style]||Fh.Soft,Ce=q.dir,De=q.rimDir;if(P.lightCustom){let ce=O((P.lightX??-55)/100,-1,1),I=O((P.lightY??66)/100,-1,1),be=Math.min(1,Math.hypot(ce,I)),le=be*Math.PI*.62,de=be>1e-4?Math.sin(le)/be:0;Ce=[ce*de,I*de,Math.cos(le)],De=[-ce*de*.95,O(I*de*.35+.35,-.8,.9),-.25]}let U=O((P.lightKey??100)/100,0,2),H=O((P.lightWarm??0)/100,-1,1),j=[1+H*.24,1+H*.04-Math.abs(H)*.03,1-H*.28],te=q.key.map((ce,I)=>Math.max(0,ce*U*j[I])),xe=O((P.lightRim??100)/100,0,2.2),_e=P.rimTint&&Vx[P.rimTint]||q.rim;if(st.uKeyDir.value.fromArray(Ce).normalize(),st.uKey.value.fromArray(k(te)),st.uSky.value.fromArray(k(q.sky)),st.uGround.value.fromArray(k(q.ground)),st.uRim.value.fromArray(k(_e,.95*xe)),st.uRimDir.value.fromArray(De),st.uBounce.value.fromArray(k(q.bounce,.45)),st.uRimBoth.value=P.lightCustom?0:q.both||0,st.uShadow.value=Math.min(.9,q.shadow*(se.bands?1.5:1)),st.uBands.value=se.bands,st.uInk.value=se.ink,st.uSheen.value=se.sheen,st.uPlush.value=se.plush||0,u.position.fromArray(Ce).multiplyScalar(6),u.color.setRGB(...k(te,2.2),Gn),f.color.setRGB(...k(q.sky,1.4),Gn),f.groundColor.setRGB(...k(q.ground,1.4),Gn),m.position.fromArray(De).multiplyScalar(6),m.color.setRGB(...k(_e,1.6*xe),Gn),v.shadows=!!P.shadows&&q.shadow>0,v.post=!!P.post,v.msaa=P.msaa??4,v.shadowSize=P.shadowSize||768,v.fov=P.lens==="Portrait"?19:P.lens==="Wide"?40:P.lens==="Dramatic"?62:0,c.configure(n?P.particles:"Off"),n&&e?.configure(P),h){let ce=le=>k(le.key).map((de,N)=>.6*de+.4*k(le.sky)[N]),I=ce(na[Uh[P.world]?.lighting]||na.Studio),be=ce({key:te,sky:q.sky});h.configure(P.world,be.map((le,de)=>.15+.85*le/I[de]))}v.shadows&&n&&T(),v.contact=v.shadows?.78:0,E.layers.disable(1),C();let he=Oh(P.backdrop||"#b5a2eb").map(ce=>ce**2.2+.04),oe=.3*he[0]+.5*he[1]+.2*he[2];if(st.uBgTint.value.fromArray(he.map(ce=>Math.min(2,ce/oe))),st.uSpill.value=(P.spill??35)/100,g){let ce=Oh(P.backdrop||"#b5a2eb"),I=Zx(ce),be=zh[P.filter]||zh.None;g.B.uBgA.value.fromArray(ce),g.B.uBgB.value.fromArray(I),g.B.uBgStyle.value=Math.max(0,Hx.indexOf(P.scene)),g.C.uBloom.value=(P.bloom??30)/100*1.05,g.B.uBlur.value=(P.blur??0)/100,g.B.uDiscs.value=(P.discs??50)/100,p=(P.shine??0)/100,g.C.uShineSoft.value=(P.shineSoft??30)/100,g.C.uVignette.value=(P.vignette??20)/100*.75,g.C.uGrain.value=(P.grain??0)/100*.16,g.C.uGrade.value.set(be[0],be[1],be[2],be[3]),g.C.uCool.value=be[4]}}let M=.1,W=!1;function K(P,q){c.mesh.position.y=P;let se=q?4.7:3.5;M=q?-1:.1,W=!!q,E.top!==se&&(E.top=E.right=se,E.bottom=E.left=-se,E.updateProjectionMatrix()),_.set(0,q?P:-4.9,0)}function z(P,q,se){st.uTime.value=P,st.uSway.value.copy(q),st.uWind.value=se,g&&(g.B.uClock.value=P)}let Q=null,F=null;function J(P,q,se){Q||(Q=new Cn(4,4,{samples:4,generateMipmaps:!0,minFilter:ci}),g.B.tDecor.value=Q.texture);let Ce=Math.min(1,2048/Math.max(P,q)),De=Math.round(P*Ce),U=Math.round(q*Ce);(Q.width!==De||Q.height!==U)&&Q.setSize(De,U),e.frame(P/q,l.rotation.y,l.rotation.x,(W?8.2:4.11)/se,st.uTime.value);let{x:H,y:j}=st.uKeyDir.value,te=st.uShadow.value,xe=st.uSpill.value;g.B.uDecorShade.value.set(H*q/P,j).multiplyScalar(.035),st.uShadow.value=0,st.uSpill.value=xe*.4,st.uHdr.value=0,n.setClearColor(0,0);let _e=(he,oe)=>{e.show(oe),n.setRenderTarget(he),n.clear(),n.render(e.scene,e.camera)};_e(Q,!1),v.post&&e.inFront&&(F||(F=new Cn(4,4,{samples:4,generateMipmaps:!0,minFilter:ci}),g.C.tNear.value=F.texture),(F.width!==De>>1||F.height!==U>>1)&&F.setSize(De>>1,U>>1),_e(F,!0)),st.uShadow.value=te,st.uSpill.value=xe}function L(P,q,se,Ce,{plain:De=!1,transparent:U=!1,standard:H=!1,msaa:j=v.msaa}={}){(P!==i.width||q!==i.height||!w)&&(n?n.setSize(P,q,!1):s.resize(P,q),w=!0);let te=a;if(n&&v.fov?(te=o,o.fov=v.fov,o.aspect=P/q,o.position.set(0,Ce,.55+se/2/Math.tan(v.fov*Math.PI/360))):(a.top=se/2,a.bottom=-a.top,a.right=a.top*P/q,a.left=-a.right,a.position.y=Ce),te.updateProjectionMatrix(),te.updateMatrixWorld(),r.updateMatrixWorld(),!n){r.traverseVisible(_e=>{_e.userData.base&&_e.isMesh&&Xx(_e)}),s.draw(r,a);return}let xe=c.mesh.visible;c.mesh.visible=xe&&!De&&!U,h.root.visible=h.on&&!De&&!U,st.uLean.value=h.root.visible?0:.24,h.root.visible&&h.frame(st.uTime.value);try{v.shadows&&!H&&(E.position.copy(st.uKeyDir.value).multiplyScalar(9),E.position.y+=M,E.lookAt(0,M,0),E.updateMatrixWorld(),st.uShadowMat.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),r.overrideMaterial=b,n.setRenderTarget(d),n.clear(),n.render(r,E),r.overrideMaterial=null),g.B.uAspect.value=P/q,A.copy(_).applyMatrix4(l.matrixWorld).project(te),g.B.uFloor.value=.5+.5*A.y+.8/se,g.B.uSpan.value=se,g.B.uDecor.value=e?.on&&!De&&!U?1:0,g.C.uNear.value=g.B.uDecor.value&&e.inFront?1:0,g.B.uDecor.value&&J(P,q,se);let _e=O((Math.abs(l.rotation.x)-.15)/.45);g.C.uLine.value=.5+.5*A.y,g.C.uShine.value=W?p*(1-_e):0,v.post&&!De?(g.C.uAO.value=H?0:v.contact,v.contact&&!H&&(te.layers.disable(1),te.layers.disable(2),r.overrideMaterial=b,n.setRenderTarget(g.depth(P,q)),n.clear(),n.render(r,te),r.overrideMaterial=null,te.layers.enable(1),te.layers.enable(2),g.C.uDepth.value.set(te.near,te.far,te===a?1:0,.24/se)),g.begin(P,q,j),st.uHdr.value=g.hdr?1:0,n.render(r,te),st.uHdr.value=0,g.end(P,q,U)):De||U?(st.uHdr.value=0,n.setRenderTarget(null),n.setClearColor(0,0),n.render(r,te)):(st.uHdr.value=0,g.backdrop(),n.autoClear=!1,n.clearDepth(),n.render(r,te),n.autoClear=!0)}finally{c.mesh.visible=xe}}return y({}),{gpu:n,scene:r,turn:l,world:h,setFloor:K,draw:L,configure:y,motion:z,uniforms:st}}var O,xt,Ge,mi,Vh,pi,na,Vx,Fh,zh,Hx,Di,st,ia,lr,Gx,Wh,Wx,oa,qh,Yh,ra,Ms,sa,cr,ur,Uc,Bh,kc,Dc,Yx,Oh,sn=Wt(()=>{Wn();Dh();Nh();O=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),xt=i=>[(i>>16)/255,(i>>8&255)/255,(i&255)/255],Ge=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),mi={fn:null,root:null},Vh=(i,e,t,n,s)=>{mi.fn&&e===mi.root&&(t||n||s)&&([t,n,s]=mi.fn([t,n,s])),i.position.set(t,n,s)};pi=(i,e,t)=>new $(i,e,t),na={Studio:{dir:[-.55,.66,.51],key:[.86,.81,.74],sky:[.4,.44,.56],ground:[.22,.19,.3],rim:[.76,.7,.84],rimDir:[.92,.52,-.25],bounce:[.09,.06,.13],shadow:.58},"Golden hour":{dir:[.62,.38,.69],key:[.96,.72,.42],sky:[.36,.36,.52],ground:[.24,.18,.3],rim:[.88,.52,.24],rimDir:[-.94,.36,-.2],bounce:[.1,.05,.09],shadow:.62},Moonlight:{dir:[-.4,.8,.45],key:[.56,.7,.96],sky:[.24,.3,.46],ground:[.14,.16,.28],rim:[.45,.68,.95],rimDir:[.94,.48,-.2],bounce:[.04,.05,.12],shadow:.66},Neon:{dir:[-.75,.25,.61],key:[.94,.28,.78],sky:[.24,.22,.42],ground:[.16,.14,.32],rim:[.14,.88,.96],rimDir:[.96,.18,-.2],bounce:[.09,.02,.14],shadow:.62},Noir:{dir:[-.8,.45,.4],key:[1.05,1.04,1.02],sky:[.2,.21,.26],ground:[.11,.11,.15],rim:[.58,.6,.68],rimDir:[.95,.42,-.2],bounce:[0,0,0],shadow:.82},Campfire:{dir:[.15,-.75,.64],key:[.98,.56,.22],sky:[.22,.24,.38],ground:[.36,.22,.14],rim:[.68,.34,.12],rimDir:[0,-.95,-.25],bounce:[.06,.03,.02],shadow:.5},Backlit:{dir:[0,.5,.87],key:[.52,.5,.52],sky:[.38,.4,.5],ground:[.24,.22,.34],rim:[1.05,.95,.85],rimDir:[.95,.32,-.2],bounce:[.06,.04,.08],shadow:.48,both:1},Softbox:{dir:[-.38,.5,.78],key:[.8,.77,.73],sky:[.52,.53,.6],ground:[.36,.3,.34],rim:[.5,.5,.58],rimDir:[.92,.45,-.25],bounce:[.12,.08,.09],shadow:.38},Sunset:{dir:[-.86,.26,.44],key:[1.05,.56,.32],sky:[.42,.32,.54],ground:[.26,.15,.28],rim:[.98,.42,.52],rimDir:[.94,.3,-.22],bounce:[.12,.04,.09],shadow:.66},Stage:{dir:[.1,.9,.42],key:[1.12,1.06,.96],sky:[.2,.19,.36],ground:[.2,.1,.28],rim:[.95,.34,.9],rimDir:[.95,.25,-.22],bounce:[.1,.02,.12],shadow:.8,both:1},Aurora:{dir:[-.5,.72,.48],key:[.46,.92,.82],sky:[.26,.4,.52],ground:[.26,.16,.4],rim:[.74,.42,1],rimDir:[.94,.42,-.2],bounce:[.1,.03,.16],shadow:.6},Candy:{dir:[.58,.55,.6],key:[.98,.72,.84],sky:[.44,.5,.68],ground:[.36,.26,.46],rim:[.46,.9,1],rimDir:[-.94,.4,-.2],bounce:[.14,.06,.13],shadow:.5},Flat:{dir:[0,.3,.95],key:[0,0,0],sky:[.98,.98,.98],ground:[.98,.98,.98],rim:[0,0,0],rimDir:[1,0,0],bounce:[0,0,0],shadow:0}},Vx={Preset:null,White:[.96,.96,1],Gold:[1,.78,.36],Cyan:[.24,.94,1],Pink:[1,.36,.78],Violet:[.74,.56,1],Mint:[.38,.98,.76]},Fh={Soft:{bands:0,ink:0,sheen:0,plush:0},Plush:{bands:0,ink:0,sheen:0,plush:1},Glossy:{bands:0,ink:0,sheen:.48,plush:0},Toon:{bands:3,ink:.55,sheen:0,plush:0},Anime:{bands:2,ink:.85,sheen:.22,plush:0}},zh={None:[1,1,1,1,1],Vivid:[1.28,1.07,1,1,1],Warm:[1.06,1.02,1.06,1,.9],Cool:[1.04,1.02,.92,1,1.08],Mono:[0,1.1,1,1,1],Retro:[.72,.94,1.08,1,.84]},Hx=["Glow","Gradient","Spotlight","Bokeh","Stars","Rays","Dots","Grid","Waves","Flat","Studio","Dunes","Cosy"],Di=24,st={uKeyDir:{value:pi(-.55,.66,.51)},uKey:{value:pi(.86,.81,.74)},uSky:{value:pi(.4,.44,.56)},uGround:{value:pi(.22,.19,.3)},uRim:{value:pi(.76,.7,.84)},uRimDir:{value:pi(.92,.52,-.25)},uBounce:{value:pi(.09,.06,.13)},uShadow:{value:.58},uBands:{value:0},uInk:{value:0},uSheen:{value:0},uPlush:{value:0},uRimBoth:{value:0},uShadowMat:{value:new Pt},uShadowMap:{value:null},uShadowTexel:{value:1/768},uLean:{value:.24},uSway:{value:pi(0,0,0)},uWind:{value:0},uTime:{value:0},uHdr:{value:0},uJaw:{value:new Ct(0,0,0,0)},uMouth:{value:new Ct(0,-.42,.25,0)},uJawPivotY:{value:-.34},uLip:{value:new Ct(-.42,0,-.42,0)},uLipArch:{value:0},uCoatFx:{value:0},uBgTint:{value:pi(1,1,1)},uSpill:{value:0},uBoneQ:{value:Array.from({length:Di},()=>new Ct(0,0,0,1))},uBoneD:{value:Array.from({length:Di},()=>new Ct(0,0,0,0))}},ia=new $,lr=new Vt,Gx=new $;Wh=`
 uniform vec4 uBoneQ[${Di}];
 uniform vec4 uBoneD[${Di}];
 vec3 dqRot(vec4 q, vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
 void applyDQS(inout vec3 p, inout vec3 n, inout vec3 tng, vec4 idx, vec4 w){
  if(w.x<.001)return;
  int i0=int(clamp(idx.x+.5,0.,${Di-1}.));
  vec4 q0=uBoneQ[i0],d0=uBoneD[i0];
  vec4 qr=q0*w.x,qd=d0*w.x;
  if(w.y>.001){
   int i1=int(clamp(idx.y+.5,0.,${Di-1}.));
   vec4 q1=uBoneQ[i1],d1=uBoneD[i1];
   float s1=dot(q0,q1)<0.?-1.:1.;
   qr+=q1*w.y*s1;qd+=d1*w.y*s1;
  }
  if(w.z>.001){
   int i2=int(clamp(idx.z+.5,0.,${Di-1}.));
   vec4 q2=uBoneQ[i2],d2=uBoneD[i2];
   float s2=dot(q0,q2)<0.?-1.:1.;
   qr+=q2*w.z*s2;qd+=d2*w.z*s2;
  }
  if(w.w>.001){
   int i3=int(clamp(idx.w+.5,0.,${Di-1}.));
   vec4 q3=uBoneQ[i3],d3=uBoneD[i3];
   float s3=dot(q0,q3)<0.?-1.:1.;
   qr+=q3*w.w*s3;qd+=d3*w.w*s3;
  }
  float inv=inversesqrt(max(dot(qr,qr),1e-12));
  qr*=inv;qd*=inv;
  qd-=qr*dot(qr,qd);
  vec3 tr=2.*(qr.w*qd.xyz-qd.w*qr.xyz+cross(qr.xyz,qd.xyz));
  p=dqRot(qr,p)+tr;
  n=normalize(dqRot(qr,n));
  tng=normalize(dqRot(qr,tng));
 }`,Wx={Blaze:1,Aurora:2,Stripes:4,Spots:8,Split:16,Tabby:32,Mask:64,Freckles:128,Scales:256,Hearts:512};oa={Natural:0,Iridescent:1,Metallic:2,Glowing:3},qh=`
 uniform vec4 uMouth,uLip;
 uniform float uLipArch;
 float inMouth(vec2 p,float grow){
  float a=(p.x-uMouth.x)/(uMouth.z+grow);
  if(uMouth.w<.055||abs(a)>=1.)return -1.;
  float r=sqrt(1.-a*a);
  vec2 l=a<0.?uLip.xy:uLip.zw;
  float top=l.x+l.y*a*a+uLipArch*r;
  return min(top+grow-p.y,p.y-top+uMouth.w*r+grow);
 }`,Yh=`
 uniform vec4 uJaw;
 uniform float uJawPivotY;
 ${qh}
 vec3 applyJaw(vec3 p, inout vec3 n, vec3 faceW){
  float jawW=faceW.x,smileW=faceW.y,puffW=faceW.z;
  if(jawW>.001&&(abs(uJaw.x)>1e-4||abs(uJaw.y)>1e-4)){
   float ang=uJaw.x*jawW,ca=cos(ang),sa=sin(ang);
   vec3 piv=vec3(0.,uJawPivotY,.22);
   vec3 d=p-piv;
   p=piv+vec3(d.x+uJaw.y*jawW,d.y*ca-d.z*sa,d.y*sa+d.z*ca);
   n=normalize(vec3(n.x,n.y*ca-n.z*sa,n.y*sa+n.z*ca));
  }
  if(smileW>.001)p.y+=.045*uJaw.z*smileW;
  if(puffW>.001)p+=n*.085*uJaw.w*puffW;
  return p;
 }`,ra=`
 vec3 toLin(vec3 c){return pow(max(c,0.),vec3(2.2));}
 vec3 toSrgb(vec3 c){return pow(max(c,0.),vec3(1./2.2));}
 // Khronos PBR Neutral tone mapper: keeps pastel hues true below 0.76 linear and rolls HDR highlights off smoothly.
 vec3 tonemap(vec3 color){
  const float startCompression=0.76;
  const float desaturation=0.15;
  float x=min(color.r,min(color.g,color.b));
  float offset=x<0.08?x-6.25*x*x:0.04;
  color-=offset;
  float peak=max(color.r,max(color.g,color.b));
  if(peak<startCompression)return max(color,0.);
  const float d=1.-startCompression;
  float newPeak=1.-d*d/(peak+d-startCompression);
  color*=newPeak/peak;
  float g=1.-1./(desaturation*(peak-newPeak)+1.);
  return mix(color,newPeak*vec3(1.),g);
 }`,Ms=`
 uniform vec3 uKeyDir,uKey,uSky,uGround,uRim,uRimDir,uBounce;
 uniform vec3 uBgTint;
 uniform float uShadow,uBands,uInk,uSheen,uPlush,uRimBoth,uShadowTexel,uHdr,uSpill;
 ${ra}
 #if SHADOWS
 uniform mat4 uShadowMat;
 uniform highp sampler2DShadow uShadowMap;
 float lightAt(vec3 w,vec3 n){
  #if FIBRE||PELT||INSTANCED
   // Fur and the skin under it look up from above the coat. Otherwise each strand shades its neighbours and the coat speckles.
   vec4 q=uShadowMat*vec4(w+n*.2+uKeyDir*.1,1.);
   vec3 p=q.xyz*.5+.5;p.z-=.004;
  #else
   vec4 q=uShadowMat*vec4(w+n*.04,1.);
   vec3 p=q.xyz*.5+.5;p.z-=.0012;
  #endif
  if(p.x<.01||p.x>.99||p.y<.01||p.y>.99||p.z>1.)return 1.;
  // With fur in the shadow map, a wider filter turns strand-sized dots into a soft edge.
  float s=0.,t=uShadowTexel*(SHADOWS==2?2.6:1.4);
  #if SHADOWS==2
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(uShadowMap,vec3(p.xy+vec2(float(i),float(j))*t,p.z));
   return s/9.;
  #else
   for(int i=0;i<4;i++)s+=texture(uShadowMap,vec3(p.xy+vec2(i<2?-.8:.8,i==0||i==2?-.8:.8)*t,p.z));
   return s*.25;
  #endif
 }
 #endif
 float gLit=1.,gSpec=.3,gFuzz=1.,gAniso=0.;
 vec3 gThread=vec3(0.);
 // Shade in linear space. Highlights are allowed above 1.0 so HDR bloom and tone mapping roll them off cleanly.
 vec3 shade(vec3 n,vec3 baseLin,vec3 w,vec3 eye,float preLit){
  float ndl=dot(n,uKeyDir),key=pow(clamp(.42+.58*ndl,0.,1.),1.35),facing=dot(n,eye),lit=preLit;
  #if SHADOWS && !INSTANCED
   lit=lightAt(w,n)*smoothstep(-.12,.16,ndl);
  #endif
  gLit=lit;
  float kd=key*(1.-uShadow*(1.-lit));
  if(uPlush>0.01){kd=mix(kd,pow(clamp(.52+.48*ndl,0.,1.),1.1)*(1.-uShadow*.65*(1.-lit)),uPlush);}
  if(uBands>0.){float q=kd*uBands;kd=(floor(q)+smoothstep(.4,.6,fract(q)))/uBands;}
  float edge=clamp(1.-max(facing,0.),0.,1.),side=dot(n,uRimDir);
  float rim=pow(edge,2.35)*clamp(mix(side,abs(side),uRimBoth)+.28,0.,1.)*(.45+.55*lit);
  float bounce=clamp(-n.y*.8-n.x*.26,0.,1.);
  // The backdrop colours the soft light, most of all where the surface turns away from the camera towards it.
  vec3 amb=mix(uGround,uSky,.5+.5*n.y)*mix(vec3(1.),uBgTint,uSpill*(.45+.55*edge));
  // Subtle chromatic shadow tint so cast shadows keep cool/warm studio depth instead of flat grey.
  vec3 shadeTint=mix(mix(uGround,uSky,.7)*.14,vec3(0.),lit);
  float shine=.035*pow(key,6.)+.025*max(0.,n.y);
  #if GLOSS||(!FIBRE&&!INSTANCED)
   float nh=max(dot(n,normalize(uKeyDir+eye)),0.);
  #endif
  #if GLOSS
   amb*=.985;kd*=.634;
   shine=.2*pow(clamp(n.y*.86+facing*.5,0.,1.),13.)+.035*key+.09*edge*edge*edge+.85*pow(nh,46.)*(.35+.65*lit);
   // Polished surfaces mirror the studio: a large soft window by the key light, a strip light
   // opposite and a bright horizon. Reflections strengthen at glancing angles.
   vec3 r=reflect(-eye,n);
   float fres=.08+.92*pow(1.-clamp(facing,0.,1.),4.5);
   vec3 kx=normalize(cross(vec3(0.,1.,0.),uKeyDir)),ky=cross(uKeyDir,kx);
   vec2 box=vec2(dot(r,kx),dot(r,ky))/max(dot(r,uKeyDir),.001);
   float window=step(0.,dot(r,uKeyDir))*smoothstep(.62,.5,abs(box.x))*smoothstep(.5,.4,abs(box.y));
   window*=1.-.35*smoothstep(.03,.0,abs(box.x))-.35*smoothstep(.03,.0,abs(box.y));
   float strip=smoothstep(.9,.97,dot(r,normalize(uRimDir+vec3(0.,.3,0.))));
   float horizon=smoothstep(-.25,.05,r.y)*smoothstep(.6,.05,r.y);
   vec3 mirror=uKey*window*(.5+.5*lit)*1.9+uRim*strip*2.4+(uSky*.35+uGround*.2)*horizon;
   shine=min(shine+dot(mirror,vec3(.33))*(.24+.76*fres),1.8);
  #elif !FIBRE&&!INSTANCED
   shine+=uSheen*1.1*pow(nh,26.)*(.3+.7*lit);
  #endif
  #if CLOTH
   // Fabric scatters light instead of mirroring it: a dull highlight, plus a soft fuzz that
   // brightens where the surface turns away. This keeps dark cloth from looking like rubber.
   shine=shine*gSpec+.03*gFuzz*pow(edge,2.5)*(.4+.6*key);
   #if FAB
    // Satin: strands along gThread scatter light into a band across them (Kajiya and Kay), tighter and brighter than the base lobe.
    if(gAniso>0.){float th=dot(gThread,normalize(uKeyDir+eye));shine+=gAniso*1.3*pow(max(0.,1.-th*th),18.)*smoothstep(-.05,.35,ndl)*(.3+.7*lit);}
   #endif
  #endif
  vec3 rimCol=uRim*mix(vec3(1.),uBgTint,uSpill*.4);
  #if CLOTH
   rimCol*=mix(baseLin,vec3(.35),.3)*1.5;
  #endif
  vec3 c=baseLin*(amb+uKey*kd+shadeTint)+shine*vec3(1.,1.,GLOSS==1?1.16:1.03)+uBounce*bounce+rimCol*rim;
  #if CLOTH
   // Velvet / Charlie grazing sheen gives fleece, knit and denim tactile cloth softness.
   float vel=pow(edge,2.6)*(.32+.68*key)*(.45+.55*lit);
   c+=(.1+.09*gFuzz)*vel*mix(baseLin,vec3(1.),.22)*(uKey*.85+uSky*.55);
  #endif
  #if SKIN
   // Bare skin & inner ears: warm terminator bleed + true backlit subsurface transmission.
   c+=baseLin*vec3(.42,.11,.06)*smoothstep(-.62,.14,ndl)*smoothstep(.88,.08,ndl)*dot(uKey,vec3(.55));
   float backSSS=pow(clamp(dot(eye,-uKeyDir+n*.45),0.,1.),2.35);
   c+=mix(baseLin,vec3(1.,.34,.22),.48)*uKey*backSSS*.52;
  #endif
  #if PELT
   // Subtle warm backlit translucency along thin ear/head silhouettes.
   float backP=pow(clamp(dot(eye,-uKeyDir+n*.4),0.,1.),2.8);
   c+=mix(baseLin,vec3(1.,.42,.28),.35)*uKey*backP*.16;
  #endif
  if(uPlush>0.01){
   c+=mix(baseLin,vec3(1.),.42)*pow(edge,2.1)*(uKey*.42+uSky*.38)*uPlush;
  }
  #if !FIBRE&&!INSTANCED
   c*=1.-uInk*smoothstep(.36,.14,facing);
  #endif
  return max(c,0.);
 }`,sa={},cr=new Set,ur=0,Uc=1;Bh={knit:[1,.075,.062],rib:[2,.05,.05],fleece:[3,.06,.06],jersey:[4,.024,.024],denim:[5,.03,.03],canvas:[6,.036,.036],satin:[7,.018,.018],felt:[8,.06,.06]};kc=new dt;Dc=`
 uniform vec3 uBgA,uBgB;uniform float uBgStyle,uAspect,uClock,uFloor,uSpan;
 uniform sampler2D tDecor;uniform float uDecor;uniform vec2 uDecorShade;
 float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float smooth2(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }
 vec3 wall(vec2 uv){
  vec2 p=(uv-.5)*vec2(uAspect,1.);
  vec3 A=uBgA,B=uBgB,c=A;
  int style=int(uBgStyle+.5);
  if(style==0){
   float g=length((uv-vec2(.48,.58))*vec2(uAspect,1.))/(length(vec2(uAspect,1.))*.56);
   c=mix(A,vec3(1.),mix(.34,.04,clamp(g/.68,0.,1.)));
   c=mix(c,mix(A,vec3(.12,.07,.24),.32),smoothstep(.48,1.08,g));
   c=mix(c,c*.88,smoothstep(.24,.0,uv.y)*.55);
  }else if(style==1){
   c=mix(B,A,smoothstep(0.,1.,uv.y+.12*sin(p.x*2.+uClock*.2)));
  }else if(style==2){
   float pool=exp(-dot(p-vec2(0.,.06),p-vec2(0.,.06))*2.6);
   c=A*mix(.2,1.,pool)+vec3(.2)*pool*pool;
   c+=.05*B*smoothstep(.32,.3,uv.y);
  }else if(style==3){
   c=mix(B*.55,A*.8,uv.y);
   for(int i=0;i<16;i++){
    float f=float(i),r=.05+.11*hash(vec2(f,1.7));
    vec2 q=vec2((hash(vec2(f,7.3))-.5)*uAspect*1.3,fract(hash(vec2(f,3.1))+uClock*(.012+.02*hash(vec2(f,9.9))))*1.5-.75);
    float disc=smoothstep(r,r*.72,length(p-q));
    c+=mix(A,B,hash(vec2(f,5.5)))*disc*(.1+.16*hash(vec2(f,2.2)))*(.75+.25*sin(uClock*.9+f));
   }
  }else if(style==4){
   c=mix(A*.1,A*.3+B*.08,uv.y)+A*.22*exp(-dot(p-vec2(.2,.15),p-vec2(.2,.15))*3.);
   for(int k=0;k<2;k++){
    float sc=k==0?26.:54.;
    vec2 g=p*sc,id=floor(g),f=fract(g)-.5;
    float h=hash(id+float(k)*17.);
    vec2 o=vec2(hash(id+3.3),hash(id+8.8))-.5;
    float tw=.6+.4*sin(uClock*(1.+3.*h)+h*40.);
    c+=step(.82,h)*smoothstep(.16,0.,length(f-o*.7))*tw*(k==0?1.:.55);
   }
  }else if(style==5){
   vec2 q=p+vec2(0.,.08);
   float a=atan(q.y,q.x)+uClock*.06,rays=smoothstep(-.15,.15,sin(a*14.));
   c=mix(A,mix(A,B,.55),rays);
   c=mix(c,vec3(1.),.4*exp(-length(q)*2.6));
  }else if(style==6){
   vec2 g=mat2(.7071,-.7071,.7071,.7071)*p*17.;
   float r=mix(.46,.05,smoothstep(-.5,.5,p.y+.15*sin(uClock*.4)));
   c=mix(A,B,smoothstep(r,r-.06,length(fract(g)-.5)));
  }else if(style==7){
   float hz=.44;
   vec3 sky=mix(B*.9,A*.22,smoothstep(hz,1.,uv.y));
   float sun=smoothstep(.27,.26,length(p-vec2(0.,.07)));
   sun*=step(.5,fract(uv.y*30.))*.35+.65;
   sky=mix(sky,mix(vec3(1.,.82,.5),B,clamp((.2-p.y)*2.5,0.,1.)),sun*step(hz,uv.y));
   float z=.6/max(.002,hz-uv.y);
   vec2 g=vec2(p.x*z*1.4,z+uClock*.7);
   float fw=.04*z,ln=max(smoothstep(fw,0.,abs(fract(g.x)-.5)),smoothstep(fw*.6,0.,abs(fract(g.y)-.5)));
   vec3 floorC=A*.12+B*ln*clamp(1.4-z*.12,0.,1.);
   c=uv.y>hz?sky:floorC;
   c+=B*.35*exp(-abs(uv.y-hz)*26.);
  }else if(style==8){
   c=mix(A,vec3(1.),.25);
   for(int i=0;i<4;i++){
    float f=float(i),y=.68-f*.17+.045*sin(p.x*(2.2+f*.7)+uClock*(.35+.12*f)+f*2.1)+.02*sin(p.x*7.+f*5.-uClock*.5);
    c=mix(c,mix(A,B,(f+1.)/4.),smoothstep(y+.004,y-.004,uv.y));
   }
  }else if(style==10){
   // A paper roll that curves from wall to floor. It keeps its size against the character when the view zooms.
   vec2 q=vec2(p.x,uv.y-uFloor)*uSpan;
   vec2 lamp=(q-vec2(-.7,4.6))/vec2(5.2,4.6);
   vec3 wall=A*(.62+.5*exp(-dot(lamp,lamp)))+.16*exp(-dot(lamp,lamp)*1.6);
   vec2 pool=(q-vec2(-.2,-.75))/vec2(3.6,.95);
   vec3 ground=A*(.72+.36*exp(-dot(pool,pool)))+.1*exp(-dot(pool,pool)*1.4);
   c=mix(ground,wall,smoothstep(-.5,.75,q.y));
   c*=1.-.1*exp(-q.y*q.y*4.);
  }else if(style==11){
   // Dunes under a low sun, each ridge paler with distance. The nearest is the ground the character stands on.
   vec2 q=vec2(p.x,uv.y-uFloor)*uSpan;
   vec3 haze=mix(A,vec3(1.,.93,.84),.62);
   c=mix(haze,A*.86,smoothstep(1.5,8.5,q.y));
   float sun=length(q-vec2(2.05,4.5));
   c+=vec3(1.,.8,.55)*.26*exp(-sun*.6);
   c=mix(c,vec3(1.,.97,.88),smoothstep(.72,.68,sun));
   for(int i=0;i<4;i++){
    float f=float(i),ridge=2.5-f*.85+(.42-f*.07)*sin(q.x*(.55+f*.13)+f*2.3)+.1*sin(q.x*1.9+f*4.);
    vec3 sand=mix(haze,A*vec3(.66,.58,.64),.2+f*.2);
    sand+=.1*vec3(1.,.85,.65)*exp(-(ridge-q.y)*3.);
    c=mix(c,sand,smoothstep(-.02,.02,ridge-q.y));
   }
  }else if(style==12){
   // A lamplit corner: striped wallpaper, a skirting board and a timber floor.
   vec2 q=vec2(p.x,uv.y-uFloor)*uSpan;
   vec3 paper=mix(A,vec3(1.,.9,.76),.24);
   float stripe=smoothstep(.47,.5,abs(fract(q.x*.8)-.5)*1.3+.12);
   paper*=mix(.93,1.03,stripe);
   vec2 g=vec2(fract(q.x*.8+.5)-.5,fract(q.y*1.1)-.5);
   paper=mix(paper,vec3(1.,.95,.86),.35*smoothstep(.1,.075,length(g*vec2(1.25,.9))+.02*cos(atan(g.y,g.x)*5.)));
   paper*=.97+.05*smooth2(q*26.);
   vec2 lamp=(q-vec2(-1.6,3.6))/vec2(4.4,3.8);
   float glow=exp(-dot(lamp,lamp));
   vec3 room=paper*mix(vec3(.6,.5,.5),vec3(1.1,1.04,.94),glow);
   float board=smoothstep(.5,.47,q.y);
   room=mix(room,vec3(.97,.9,.8)*(.72+.3*glow)*(1.-.18*smoothstep(.05,.0,abs(q.y-.4))),board);
   float depth=1./max(.12,.5-q.y);
   float plank=q.x*depth*.9;
   float row=floor(plank);
   vec3 timber=mix(vec3(.66,.43,.27),vec3(.78,.55,.36),hash(vec2(row,3.)));
   timber*=.93+.12*smooth2(vec2(plank*9.,q.y*2.5+row*7.));
   timber*=1.-.35*smoothstep(.04,.0,.5-abs(fract(plank)-.5));
   timber=mix(timber,A,.12)*(.78+.4*exp(-dot(q-vec2(-.4,-.8),(q-vec2(-.4,-.8))*vec2(.12,.5))));
   c=mix(timber,room,smoothstep(-.015,.015,q.y));
   c*=1.-.3*exp(-abs(q.y)*7.)*step(q.y,0.);
  }
  return c+(hash(uv*917.+fract(uClock))-.5)/255.;
 }
 // The scene with the 3D shapes over it. Each throws a soft shadow away from the key light.
 vec3 backdrop(vec2 uv){
  vec3 c=wall(uv);
  if(uDecor>.5){
   vec2 at=uv+uDecorShade;
   float shade=.6*textureLod(tDecor,at,3.5).a+.4*textureLod(tDecor,at+uDecorShade*.6,5.).a;
   vec4 d=texture2D(tDecor,uv);
   c=c*mix(vec3(1.),vec3(.6,.52,.62),shade)*(1.-d.a)+min(d.rgb*vec3(1.2,1.16,1.12),vec3(d.a));
  }
  return c;
 }`,Yx="varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";Oh=i=>{let e=parseInt(i.slice(1),16);return[(e>>16)/255,(e>>8&255)/255,(e&255)/255]}});function tf(i){let e=null;if(typeof i=="number"&&i>=0&&i<Or.length)e=Or[i];else if(typeof i=="string"){let t=i.toLowerCase();e=Or.find(n=>n.name.toLowerCase()===t)||null}return e?{...ef,...e}:{...ef}}var ef,Or,Fc=Wt(()=>{ef={name:"Custom",muzzle:.27,wide:1,snoutK:1,build:"Classic",tail:"Dragon",tailTip:"accent",tailStripes:!1,noseSize:[.15,.105],noseZ:.027,noseDefault:"dark",faceRig:"standard",jawRig:!0,whiskersDefault:!1,whiskerPads:!0,whiskerPadX:.749,whiskerPadCol:14514548,eyeLidTone:"coat",eyePatchLash:"ink",eyeDepthPad:.004,lidDepthPad:.024,roundEarStyle:"dark",browTone:"dark",beard:!1,furExclude:null},Or=[{name:"Fox",build:"Slim",muzzle:.34,wide:1.08,tail:"Bushy",tailTip:"cream",whiskerPadCol:12408635},{name:"Panda",build:"Round",muzzle:.1,wide:1.04,tail:"Stub",whiskerPadX:.85,eyeLidTone:"dark",eyePatchLash:"cream",eyeDepthPad:.03,lidDepthPad:.047},{name:"Cat",build:"Slim",muzzle:.14,tail:"Long",noseSize:[.108,.076],noseZ:-.01,noseDefault:"pink",whiskersDefault:!0},{name:"Wolf",build:"Athletic",muzzle:.46,tail:"Bushy"},{name:"Rabbit",build:"Pear",muzzle:.27,tail:"Puff"},{name:"Dragon",muzzle:.27,tail:"Dragon"},{name:"Bear",build:"Sturdy",muzzle:.2,wide:1.1,snoutK:1.3,tail:"Stub"},{name:"Dog",muzzle:.5,snoutK:1.15,tail:"Long"},{name:"Mouse",build:"Petite",muzzle:.4,snoutK:.62,tail:"Thin"},{name:"Deer",build:"Slim",muzzle:.5,snoutK:.72,tail:"Stub"},{name:"Tiger",build:"Athletic",muzzle:.2,wide:1.06,snoutK:1.2,tail:"Long",tailTip:"dark",tailStripes:!0,roundEarStyle:"coat"},{name:"Pig",build:"Round",muzzle:.14,snoutK:1.1,tail:"Curly",faceRig:"snout",whiskerPads:!1,furExclude:{type:"box",minZ:.7,minY:-.5,maxY:.1,maxAbsX:.42}},{name:"Duck",build:"Pear",muzzle:.1,snoutK:.55,tail:"Stub",faceRig:"beak",jawRig:!1,whiskerPads:!1,furExclude:{type:"box",minZ:.5,minY:-.62,maxY:.05,maxAbsX:.52}},{name:"Elephant",build:"Sturdy",muzzle:.1,wide:1.05,snoutK:.7,tail:"Stub",faceRig:"trunk",whiskerPads:!1,furExclude:{type:"box",minZ:.6,minY:-.4,maxY:.1,maxAbsX:.3}},{name:"Red Panda",build:"Pear",muzzle:.22,wide:1.09,snoutK:.92,tail:"Bushy",tailTip:"dark",tailStripes:!0,noseSize:[.125,.088],noseZ:.012,eyeLidTone:"dark",whiskerPadX:.8,whiskerPadCol:12079668,roundEarStyle:"coat"},{name:"Otter",build:"Slim",muzzle:.28,wide:1.07,snoutK:1.18,tail:"Dragon",tailTip:"dark",noseSize:[.165,.105],noseZ:.022,whiskersDefault:!0,roundEarStyle:"coat"},{name:"Axolotl",build:"Petite",muzzle:.11,wide:1.12,snoutK:.88,tail:"Dragon",tailTip:"accent",noseSize:[.06,.04],noseZ:-.02,noseDefault:"pink",whiskerPads:!1},{name:"Hyena",build:"Athletic",muzzle:.44,wide:1.06,snoutK:1.24,tail:"Bushy",tailTip:"dark",noseSize:[.165,.115],noseZ:.028,roundEarStyle:"dark"},{name:"Miniature Schnauzer",muzzle:.46,wide:1.04,snoutK:1.18,tail:"Stub",noseSize:[.155,.11],noseZ:.028,browTone:"cream",beard:!0,whiskerPads:!1}]});var Jv,aa,Jx,la,nf,$i,Xn,sf,rf,zc=Wt(()=>{Fc();Jv=Or.map(i=>i.name),aa=[["Lagoon","#285577","#fff3dd","#41dfcf","#171c3c","#ffae4a","#36ffe5","#334265"],["Clementine","#ff8135","#fff3db","#ffba46","#502333","#57dede","#57dede","#495bea"],["Sakura","#e985ac","#fff4ef","#ffd5d0","#762356","#ffd65a","#96ffeb","#723473"],["Orchid","#564e9f","#f6dbff","#ff78db","#25193e","#81edff","#81edff","#34305d"],["Birch","#dacebb","#fff9ed","#b6745d","#372f44","#8ae1ae","#8ae1ae","#cb6333"],["Frost","#848aae","#fff6f3","#a2f2f9","#4c435f","#6decca","#6decca","#2c9d98"],["Ember","#302733","#ffeab8","#ff6340","#181525","#ffb230","#ffc442","#842e44"],["Grove","#478c71","#ffecb8","#c4e175","#212e37","#facb47","#facb47","#28494b"],["Midnight","#23243f","#e9e4ff","#8d7bff","#11111f","#ffd166","#ffd166","#5b4bc4"],["Tiger","#f39a2e","#fff6e3","#ffd76a","#2a1a14","#7ddc6f","#7ddc6f","#2f5d50"],["Arctic","#eef2f8","#ffffff","#9fd8ff","#5a6b85","#5fb6ff","#5fb6ff","#3d6fb3"],["Cocoa","#7a4a32","#f6dcc0","#e8a860","#3a2218","#8fd4a8","#8fd4a8","#b8433a"],["Bubblegum","#ff9ccf","#fff0fa","#7fe3ff","#7a2e63","#7fe3ff","#b48cff","#8f6bff"],["Toxic","#2b2f33","#d8ffe0","#9dff3c","#141618","#9dff3c","#ff4fd8","#3b4046"],["Sunset","#c9486a","#ffe7c9","#ffb347","#3c1a3f","#ffd45e","#ffd45e","#5d3b8c"],["Slate","#6c7686","#eef1f4","#ff8f5a","#2c323c","#ffc14d","#ffc14d","#31465f"]],Jx=["coat","bib","accent","dark","left","right","hood"],la=i=>Object.fromEntries(Jx.map((e,t)=>[e,aa[i][t+1]])),nf={figure:"Full body",reader:"",tail:"Auto",tailLength:100,tailFluff:100,tailCurl:0,build:"Auto",belly:0,shoulders:0,thigh:100,footSize:100,pawSize:100,hat:"None",neck:"None",outfit:"Hoodie",bottom:"None",back:"None",mane:"",slacks:"",pupil:"Round",lashes:"None",nose:"Auto",whiskers:"Auto",mouth:"Tongue",blush:82,furLength:100,brow:100,furDensity:100,furClump:50,furShine:100,furTips:"Natural",coatFinish:"Natural",vPitch:0,vTone:0,vBody:0,vGrit:0,vRobot:0,vWobble:0,vChorus:0,vRoom:0,bHeadW:0,bHeadH:0,bCrown:0,bCheeks:0,bJaw:0,bChin:0,bForehead:0,bBrow:0,bDepth:0,fSnoutW:0,fSnoutY:0,fEyeGap:0,fEyeY:0,fEyeTilt:0,fMouthW:0,noseSize:100,hornSize:100,hairSize:100,hatSize:100,hornGap:0,hornShift:0,hornTilt:0},$i=[["Pip",0,1,"Fox","Blaze","Sweep","None","None","Plush"],["Bao",1,4,"Round","Mask","Crop","None","Specs","Short"],["Miso",2,5,"Cat","Tabby","Bare","None","Hoops","Plush"],["Rune",3,0,"Wolf","Aurora","Sweep","None","Hoops","Wild"],["Clover",4,2,"Long","Hearts","Fringe","None","Studs","Plush"],["Nyx",5,3,"Fins","Scales","Crest","Spiral","None","Short"]].map(([i,e,t,n,s,r,a,o,l])=>({...nf,name:i,id:e,ears:n,pattern:s,hair:r,horns:a,jewel:o,fur:l,...la(t),eyeSize:100,muzzle:100,earSize:100,fluff:e===1?0:67,side:"Both",voice:["Squeaky","Bear","Pixie","Alien","Giant","Tiny"][e%6]})),Xn=(i,e,t,n,s,r,a,o)=>({...$i[0],name:i,id:e,ears:n,pattern:s,hair:r,horns:"None",jewel:"None",fur:a,...la(t),fluff:40,...o});$i.push({...$i[2],name:"Jack",pattern:"Plain",hair:"Fringe",jewel:"None",fur:"Fluffy",coat:"#f6f2ec",bib:"#ffffff",accent:"#ff9db8",dark:"#3b3442",left:"#4a4350",right:"#4a4350",hood:"#8fc7f2",mane:"#f6f2ec",mouth:"Fangs",nose:"Pink",whiskers:"On",blush:85,eyeSize:112,fluff:100,furLength:140,furDensity:160,tailFluff:170,hairSize:85,fEyeTilt:20,fMouthW:25,outfit:"Hoodie",tail:"Long",voice:"Pixie"});$i.push(Xn("Bramble",6,0,"Round","Plain","Crop","Plush",{coat:"#8a5a3c",bib:"#dcb98f",accent:"#e6a24e",dark:"#33201a",left:"#4a8a52",right:"#4a8a52",hood:"#d8603a",mane:"#6e4630",nose:"Dark",noseSize:125,whiskers:"Off",blush:45,fluff:0,eyeSize:96,bHeadW:22,bCheeks:30,bJaw:20,earSize:95,voice:"Giant"}),Xn("Biscuit",7,0,"Floppy","Plain","Bare","Short",{coat:"#e2b169",bib:"#fff1d6",accent:"#d9482f",dark:"#5a3825",left:"#5a3825",right:"#5a3825",hood:"#3f7fbf",nose:"Dark",noseSize:120,whiskers:"Off",blush:60,fluff:20,muzzle:115,tail:"Long",tailFluff:130,voice:"Bright"}),Xn("Nibs",8,0,"Mouse","Plain","Bare","Sleek",{coat:"#b9b4c4",bib:"#f4eef2",accent:"#ff9db8",dark:"#4a4256",left:"#2c2438",right:"#2c2438",hood:"#8bd3a2",nose:"Pink",noseSize:70,whiskers:"On",blush:70,fluff:0,eyeSize:108,earSize:110,voice:"Squeaky"}),Xn("Fern",9,0,"Leaf","Spots","Bare","Short",{coat:"#a8704a",bib:"#f7e6c8",accent:"#fff3dc",dark:"#5e3a22",left:"#4f3b24",right:"#4f3b24",hood:"#5c9a5a",horns:"Antlers",hornSize:90,nose:"Dark",noseSize:90,whiskers:"Off",blush:55,fluff:0,earSize:90,voice:"Tiny"}),Xn("Tango",10,0,"Round","Stripes","Bare","Plush",{coat:"#f0902a",bib:"#fff4e3",accent:"#fff4e3",dark:"#2a1a14",left:"#8fd45a",right:"#8fd45a",hood:"#2f6f8f",nose:"Pink",whiskers:"On",blush:50,fluff:80,earSize:90,voice:"Deep"}),Xn("Truffle",11,0,"Folded","Plain","Bare","Short",{coat:"#ffb0bf",bib:"#ffc4d0",accent:"#ff8fa6",dark:"#7a3b4d",left:"#3a2a4a",right:"#3a2a4a",hood:"#5fb4e6",whiskers:"Off",blush:75,fluff:0,eyeSize:104,voice:"Pixie"}),Xn("Puddle",12,0,"None","Plain","Bare","Short",{coat:"#ffd23f",bib:"#fff4b0",accent:"#ff8f1f",dark:"#8a5a10",left:"#2e2a30",right:"#2e2a30",hood:"#e9567a",whiskers:"Off",blush:60,fluff:0,eyeSize:104,voice:"Squeaky"}),Xn("Peanut",13,0,"Flap","Plain","Bare","Smooth",{coat:"#9fb0c8",bib:"#d9e2ee",accent:"#ff9db8",dark:"#4a5870",left:"#5a3b2a",right:"#5a3b2a",hood:"#f2b84b",whiskers:"Off",blush:55,fluff:0,voice:"Giant"}),Xn("Koji",14,1,"Fox","Stripes","Crop","Plush",{coat:"#c94f28",bib:"#fff5e8",accent:"#f0b86e",dark:"#2c1b18",left:"#d98b38",right:"#d98b38",hood:"#3e6b54",outfit:"Jumper",neck:"Scarf",tailFluff:135,tailLength:120,fluff:80,voice:"Pixie"}),Xn("Pebble",15,5,"Round","Plain","Bare","Sleek",{coat:"#7a543c",bib:"#f3e3cc",accent:"#e86f51",dark:"#33211a",left:"#5dc9d6",right:"#5dc9d6",hood:"#314c70",earSize:72,whiskers:"On",outfit:"Tee",bottom:"Shorts",neck:"Bandana",fluff:55,voice:"Bright"}),Xn("Mochi",16,2,"Fins","Freckles","Bare","Smooth",{coat:"#ffc6dc",bib:"#fff6fa",accent:"#ff5a92",dark:"#52264a",left:"#48214e",right:"#48214e",hood:"#72d6c9",pupil:"Wide",mouth:"Blep",earSize:125,outfit:"Hoodie",blush:95,fluff:0,voice:"Tiny"}),Xn("Cinder",17,9,"Round","Spots","Mohawk","Wild",{coat:"#c99c62",bib:"#f7ead2",accent:"#e87a4a",dark:"#2e262b",left:"#f5bd42",right:"#f5bd42",hood:"#4d305e",mane:"#2e262b",earSize:112,mouth:"Fangs",jewel:"Hoops",outfit:"Jacket",bottom:"Trousers",fluff:65,voice:"Bear"}),Xn("Fritz",18,15,"Folded","Plain","Crop","Fluffy",{coat:"#6c727c",bib:"#f0f3f7",accent:"#c9404b",dark:"#242830",left:"#4d3422",right:"#4d3422",hood:"#2c4666",mane:"#7c828c",earSize:105,furTips:"Frosted",furLength:118,furDensity:135,brow:95,fluff:55,muzzle:118,bBrow:70,bJaw:45,bChin:75,fSnoutW:30,outfit:"Jumper",neck:"Bow tie",tail:"Stub",voice:"Bear"}));sf=(i,e)=>(i||"").split("+").includes(e),rf=i=>({...nf,...i})});function lf(i){let e=af.get(i);if(e)return e;let t=2*i+1,n=new Float32Array(t*3),s=new Uint16Array((2*i-1)*3),r=0;for(let l=0;l<t;l++){let c=l>>1,h=c/i,u=c===i?0:l%2?-1:1;n[r++]=h,n[r++]=u,n[r++]=0}let a=0;for(let l=0;l<i-1;l++){let c=2*l;s[a++]=c,s[a++]=c+1,s[a++]=c+2,s[a++]=c+1,s[a++]=c+3,s[a++]=c+2}let o=2*i-2;return s[a++]=o,s[a++]=o+1,s[a++]=o+2,e={position:new yt(n,3),index:new yt(s,1)},af.set(i,e),e}function cf(i){let e=i.geometry,t=e.attributes.position.array,n=e.index.array,s=i.userData.area;if(!s){s=i.userData.area=new Float32Array(n.length/3);let r=new $,a=new $,o=new $,l=0;for(let c=0;c<n.length;c+=3)r.fromArray(t,3*n[c]),a.fromArray(t,3*n[c+1]),o.fromArray(t,3*n[c+2]),l+=a.sub(r).cross(o.sub(r)).length(),s[c/3]=l}return s}function uf(i,e){let t=0,n=i.length-1;for(;t<n;){let s=t+n>>1;i[s]<e?t=s+1:n=s}return t}function hf(i,e,t,n="face",s=1,r={}){if(e==="Smooth")return[];let a={...of[e]||of.Plush,clump:1,tips:"Natural",...r};a.shine*=r.shine??1,a.reach=s;let o=a.k*s,l=Math.floor(t*a.n);if(l<=0)return[];if(!(r.instanced!==!1)){let H=Math.max(1,Math.ceil(l/9e3)),j=[];for(let te=0;te<H;te++)j.push(()=>jx(i,l,Math.floor(te*l/H),Math.floor((te+1)*l/H),n,o,a));return j}let h=r.segments||(a.smooth?4:3),u=lf(h),f=new or;f.setAttribute("position",u.position),f.setIndex(u.index);let m=new Float32Array(l*3),g=new Int16Array(l*4),v=new Int16Array(l*4),d=new Int8Array(l*4),p=new Int8Array(l*4),w=new Uint8Array(l*4),_=new Uint8Array(l*4),A=new In(m,3,!1),E=new In(g,4,!0),b=new In(v,4,!0),T=new In(d,4,!0),C=new In(p,4,!0),k=new In(w,4,!0),y=new In(_,4,!0);f.setAttribute("aRoot",A),f.setAttribute("aMid",E),f.setAttribute("aTip",b),f.setAttribute("aNorm",T),f.setAttribute("aWidth",C),f.setAttribute("aColRoot",k),f.setAttribute("aColTip",y);let M=!!(i.geometry.attributes.aSkinIdx&&i.geometry.attributes.aSkinW),W=M?new Uint8Array(l*4):null,K=M?new Uint8Array(l*4):null,z=M?new In(W,4,!1):null,Q=M?new In(K,4,!0):null;M&&(f.setAttribute("aSkinIdx",z),f.setAttribute("aSkinW",Q)),f.instanceCount=0;let F=new Ot(f,hr("instancedFibre",!0,M));F.userData={fibres:!0,instanced:!0,skinned:M},F.frustumCulled=!1,F.layers.set(1),i.add(F);let J={mesh:F,baseAmount:r.baseAmount??t,kindN:a.n,maxCount:l,filledCount:0,targetCount:l,setSegments(H){let j=lf(H);f.setAttribute("position",j.position),f.setIndex(j.index)},setCount(H){J.targetCount=Math.min(J.maxCount,Math.max(0,Math.floor(H))),f.instanceCount=Math.min(J.filledCount,J.targetCount)}};i.userData.furEntry=J,r.onEntry&&r.onEntry(J);let L={rootArr:m,midArr:g,tipArr:v,normArr:d,widthArr:p,colRootArr:w,colTipArr:_,skinIdxArr:W,skinWArr:K},P=[A,E,b,T,C,k,y];M&&P.push(z,Q);let q=cf(i),se=18e3,Ce=Math.max(1,Math.ceil(l/se)),De=[],U=0;for(let H=0;H<Ce;H++){let j=Math.floor(H*l/Ce),te=Math.floor((H+1)*l/Ce);De.push(()=>{U=$x(i,q,l,j,te,n,o,a,L,U),J.filledCount=U,f.instanceCount=Math.min(U,J.targetCount);for(let xe of P)xe.needsUpdate=!0})}return De}function ff(i,e,t,n,s,r,a,o,l,c,h,u,f,m,g,v,d,p=!1,w=null){let _=Math.abs(i),A,E,b=0;if(r==="face"){let q=e-(o.sy||0);if(t>.36&&((_-.52)/.25)**2+(e/.3)**2<1||!o.beard&&t>.42&&e>.16&&e<.5&&_>.28&&_<.71&&u()<.76)return null;let se=O((_-.64)*2)*Math.exp(-((e+.31)**2)*5);if(t>.5&&_<.22&&Math.abs(q+.42)<.042)return null;let Ce=.13*Math.sin(i*16+e*7)+.09*Math.sin(e*21-t*3),De=O((e-.07)*4+.5),U=O(-t*2.5);f.set((1.1*i+Ce)*(1-.75*U),(.8*e+.12)*De+(-.54+se*.36)*(1-De)-.9*U,-.36-.51*t),A=(.058+.1*se+.024*Math.max(0,e))*(.55+u()*.9)*a,_<.8&&t>.48&&(A*=.6);let H=t>.45&&e<.08?.13+.87*O((Math.hypot(_,e+.404)-.34)*4):1;if(!o.beard&&u()>(H-.35)*2.2)return null;if(E=.005+u()*.007,o.beard){let j=O((t-.34)*2.8)*O((-.14-q)*3.8)*O((.68-_)*2.6),te=O((t-.42)*3.5)*O((q-.19)*8)*O((.46-q)*6)*O((_-.24)*6)*O((.7-_)*5);if(j>0){let xe=.82*j;f.x=f.x*(1-xe)+.18*i*xe,f.y=f.y*(1-xe)-1.25*xe,f.z=f.z*(1-xe)+.28*xe}if(te>0){let xe=.78*te;f.x=f.x*(1-xe)+.42*i*xe,f.y=f.y*(1-xe)-.22*xe,f.z=f.z*(1-xe)+.95*xe}A*=H+(1-H)*j,A*=1+1.55*j+1.15*te,E*=1+.32*j+.25*te,b=Math.max(j*.72,te*.85)}else A*=H}else r==="ear"?(s.dot(n)<0&&s.negate(),f.set(.32*i,.83,-.31),A=.07*a*(.6+u()*.9),E=.008+u()*.005):r==="tail"?(f.set(.2*i,-.35,-1),A=.078*a*(.6+u()*.8),E=.006+u()*.007):r==="body"?(!p&&s.dot(n)<0&&s.negate(),f.set(.25*i,-1,.12),A=.095*a*(.6+u()*.8),E=.011+u()*.008):r==="ruff"?(f.fromArray(w),A=.15*a*(.6+u()*.8),E=.008+u()*.007):(w?f.fromArray(w):f.set(.02,1,-.16),A=.235*(.65+u()*.7),E=w?.016+u()*.012:.03+u()*.02);r!=="hair"&&r!=="ruff"&&u()<.035&&(A*=1.9,E*=.5);let T=i+.045*Math.sin(e*23+t*11),C=e+.045*Math.sin(t*19+i*13),k=t+.045*Math.sin(i*17+e*29),y=Math.floor(T/l),M=Math.floor(C/l),W=Math.floor(k/l),K=y*127.1+M*311.7+W*74.7;f.addScaledVector(s,-f.dot(s)).normalize(),m.set(Vr(K)-.5,Vr(K+1.3)-.5,Vr(K+2.7)-.5),m.addScaledVector(s,-m.dot(s)),f.addScaledVector(m,.5*o.clump*o.mess),f.x+=.22*o.mess*(u()-.5),f.y+=.22*o.mess*(u()-.5),f.addScaledVector(s,-f.dot(s)).normalize(),g.crossVectors(s,f).normalize(),m.set((y+.5)*l-T,(M+.5)*l-C,(W+.5)*l-k),m.addScaledVector(s,-m.dot(s));let z=(r==="hair"?.12:.22+.2*u())*o.clump*(1+.25*o.clump)*1.22;E*=1.24*o.wide*O(Math.sqrt(o.reach),.7,1.5);let Q=(.24+.34*u())*(w?.45:r==="hair"?1:o.lift),F=o.wave*A*(Vr(K+6.3)<.5?-1:1)*(.7+.6*u()),J=.05*(u()-.5),L=(.93+.12*u())*(1+(.1+.1*o.clump)*(Vr(K+4.1)-.5)),P=r==="hair"?.034:.003;return v.copy(n).addScaledVector(s,A*Q*.72).addScaledVector(f,A*.5).addScaledVector(m,z*.35),d.copy(n).addScaledVector(s,A*Q*.82).addScaledVector(f,A).addScaledVector(m,z),F&&(v.addScaledVector(g,F),d.addScaledVector(g,-F*.6).addScaledVector(s,Math.abs(F)*.5)),{length:A,spread:E,base:P,hue:J,shade:L,tint:b}}function $x(i,e,t,n,s,r,a,o,l,c){let h=i.geometry,u=h.attributes.position.array,f=i.userData.rest||u,m=h.attributes.normal.array,g=i.userData.base,v=h.index.array,d=e[e.length-1],p=e.length,w=r==="hair"?.3:.085,_=i.userData.bare,A=new $,E=new $,b=new $,T=new $,C=new $,k=new $,y=new $,M=761147+t+n*31,W=()=>(M=Math.imul(M,1664525)+1013904223>>>0,M/4294967296),{rootArr:K,midArr:z,tipArr:Q,normArr:F,widthArr:J,colRootArr:L,colTipArr:P,skinIdxArr:q,skinWArr:se}=l,Ce=h.attributes.aFace?.array,De=h.attributes.aSkinIdx?.array,U=h.attributes.aSkinW?.array,H=new Float32Array(24),j=ca(o.shine,6);for(let te=n;te<s;te++){let xe=uf(e,W()*d),_e=v[xe*3],he=v[xe*3+1],oe=v[xe*3+2],ce=_e*3,I=he*3,be=oe*3,le=Math.sqrt(W()),de=1-le,N=W()*le,ee=le-N,Z=u[ce]*de+u[I]*N+u[be]*ee,S=u[ce+1]*de+u[I+1]*N+u[be+1]*ee,x=u[ce+2]*de+u[I+2]*N+u[be+2]*ee;if(_&&_(Z,S,x)||xe/p>(i.userData.furred??1))continue;A.set(Z,S,x);let D=f[ce]*de+f[I]*N+f[be]*ee,B=f[ce+1]*de+f[I+1]*N+f[be+1]*ee,X=f[ce+2]*de+f[I+2]*N+f[be+2]*ee;E.set(m[ce]*de+m[I]*N+m[be]*ee,m[ce+1]*de+m[I+1]*N+m[be+1]*ee,m[ce+2]*de+m[I+2]*N+m[be+2]*ee).normalize();let Y=!!i.userData.skinned,pe=ff(D,B,X,A,E,r,a,o,w,xe,p,W,b,T,C,k,y,Y,i.userData.flow);if(!pe)continue;let me=Ce?Ce[_e*4]*de+Ce[he*4]*N+Ce[oe*4]*ee:0,Se=c*3,ke=c*4;K[Se]=Z,K[Se+1]=S,K[Se+2]=x,z[ke]=ji(k.x-Z,4),z[ke+1]=ji(k.y-S,4),z[ke+2]=ji(k.z-x,4),z[ke+3]=ji(pe.length,4),Q[ke]=ji(y.x-Z,4),Q[ke+1]=ji(y.y-S,4),Q[ke+2]=ji(y.z-x,4),Q[ke+3]=ji(pe.spread,.25),F[ke]=Qi(E.x),F[ke+1]=Qi(E.y),F[ke+2]=Qi(E.z),F[ke+3]=Qi(pe.base,.1),J[ke]=Qi(C.x),J[ke+1]=Qi(C.y),J[ke+2]=Qi(C.z),J[ke+3]=Qi(me);for(let we=0;we<3;we++){let Ie=g[ce+we]*de+g[I+we]*N+g[be+we]*ee;pe.tint>0&&o.cream&&(Ie+=(o.cream[we]-Ie)*pe.tint);let Ae=pe.shade*(1+pe.hue*(1-we));L[ke+we]=ca(O(Ie*Ae*.94));let fe=Ie*Ae*1.14+.03;o.tips==="Frosted"?fe+=(1-fe)*.5:o.tips==="Dark"?fe*=.45:o.tips==="Accent"&&o.accent&&(fe+=(o.accent[we]-fe)*.75),P[ke+we]=ca(O(fe))}if(L[ke+3]=j,P[ke+3]=ca(W()),q&&De&&U){H.fill(0);let we=[_e,he,oe],Ie=[de,N,ee];for(let Me=0;Me<3;Me++){let Le=we[Me]*4,V=Ie[Me];for(let ve=0;ve<4;ve++){let re=U[Le+ve];re&&(H[De[Le+ve]]+=re*V)}}let Ae=[0,0,0,0],fe=[0,0,0,0];for(let Me=0;Me<24;Me++){let Le=H[Me];if(!(Le<=0)){for(let V=0;V<4;V++)if(Le>fe[V]){for(let ve=3;ve>V;ve--)fe[ve]=fe[ve-1],Ae[ve]=Ae[ve-1];fe[V]=Le,Ae[V]=Me;break}}}let ue=fe[0]+fe[1]+fe[2]+fe[3]||1,ye=0;for(let Me=0;Me<4;Me++){q[ke+Me]=Ae[Me];let Le=Me<3?Math.round(fe[Me]/ue*255):Math.max(0,255-ye);se[ke+Me]=Le,ye+=Le}}c++}return c}function jx(i,e,t,n,s,r,a){let o=i.geometry,l=o.attributes.position.array,c=i.userData.rest||l,h=o.attributes.normal.array,u=i.userData.base,f=o.index.array,m=cf(i),g=new $,v=g.clone(),d=g.clone(),p=g.clone(),w=g.clone(),_=g.clone(),A=g.clone(),E=g.clone(),b=g.clone(),T=g.clone(),C=m[m.length-1],k=n-t,y=761147+e+t*31,M=()=>(y=Math.imul(y,1664525)+1013904223>>>0,y/4294967296),W=a.smooth?4:2,K=new Float32Array(k*(2*W+1)*3),z=K.slice(),Q=K.slice(),F=K.slice(),J=K.slice(),L=new Uint32Array(k*(2*W-1)*3),P=0,q=0,se=uf(m,t*C/e),Ce=s==="hair"?.3:.085;for(let xe=t;xe<n;xe++){let _e=(xe+M())*C/e;for(;se<m.length-1&&m[se]<_e;)se++;let he=f[se*3]*3,oe=f[se*3+1]*3,ce=f[se*3+2]*3,I=Math.sqrt(M()),be=1-I,le=M()*I,de=I-le,N=(D,B)=>D[he+B]*be+D[oe+B]*le+D[ce+B]*de;if(_.set(N(l,0),N(l,1),N(l,2)),i.userData.bare&&i.userData.bare(_.x,_.y,_.z)||se/m.length>(i.userData.furred??1))continue;let ee=N(c,0),Z=N(c,1),S=N(c,2);d.set(N(h,0),N(h,1),N(h,2)).normalize();let x=ff(ee,Z,S,_,d,s,r,a,Ce,se,m.length,M,p,A,w,E,b,!1,i.userData.flow);if(x)for(let D=0;D<2*W+1;D++){let B=D>>1,X=B/W,Y=B===W?0:D%2?-1:1,pe=(1-X)*(1-2*X),me=4*X*(1-X),Se=X*(2*X-1);X===0?g.copy(_).addScaledVector(d,-x.base).addScaledVector(w,Y*x.spread):X===1?g.copy(b):g.set(0,0,0).addScaledVector(_,pe).addScaledVector(E,me).addScaledVector(b,Se).addScaledVector(w,Y*x.spread*(1-.76*X)),g.toArray(K,P),v.copy(d).addScaledVector(w,(M()-.5)*.23).addScaledVector(p,X?.12*X:-.075).normalize().toArray(Q,P),T.set(0,0,0).addScaledVector(_,4*X-3).addScaledVector(E,4-8*X).addScaledVector(b,4*X-1).normalize().toArray(F,P),J[q*3]=x.length*X*X,J[q*3+1]=X,J[q*3+2]=a.shine;for(let ke=0;ke<3;ke++){let we=N(u,ke);x.tint>0&&a.cream&&(we+=(a.cream[ke]-we)*x.tint);let Ie=we*x.shade*(1+x.hue*(1-ke))*(.94+.2*X)+.03*X,Ae=X*X;a.tips==="Frosted"?Ie+=(1-Ie)*.5*Ae:a.tips==="Dark"?Ie*=1-.55*Ae:a.tips==="Accent"&&a.accent&&(Ie+=(a.accent[ke]-Ie)*.75*Ae),z[P+ke]=O(Ie)}P+=3,q++}}let De=2*W+1,U=2*W-1,H=q/De;for(let xe=0,_e=0;xe<H;xe++){let he=xe*De;for(let ce=0;ce<W-1;ce++){let I=he+2*ce;L[_e++]=I,L[_e++]=I+1,L[_e++]=I+2,L[_e++]=I+1,L[_e++]=I+3,L[_e++]=I+2}let oe=he+2*W-2;L[_e++]=oe,L[_e++]=oe+1,L[_e++]=oe+2}let j=new tn;j.setIndex(new yt(L.subarray(0,H*U*3),1)),j.setAttribute("position",new yt(K.subarray(0,P),3)),j.setAttribute("normal",new yt(Q.subarray(0,P),3)),j.setAttribute("color",new yt(z.subarray(0,P),3)),j.setAttribute("aDir",new yt(F.subarray(0,P),3)),j.setAttribute("aStrand",new yt(J.subarray(0,q*3),3));let te=new Ot(j,hr("fibre"));te.userData={base:z.slice(0,P),finish:"matte",fibres:!0},te.frustumCulled=!1,te.layers.set(1),i.add(te)}var of,af,ji,Qi,ca,Vr,df=Wt(()=>{Wn();sn();of={Short:{k:.62,n:1.15,lift:.8,mess:.8,wave:0,wide:1.25,shine:.8},Sleek:{k:.85,n:1,lift:.3,mess:.3,wave:0,wide:.9,shine:1.7},Plush:{k:1,n:1,lift:1,mess:1,wave:0,wide:1,shine:1},Fluffy:{k:1.3,n:1.3,lift:1.7,mess:1.2,wave:0,wide:.75,shine:.6},Wavy:{k:1.2,n:1.1,lift:1.1,mess:.7,wave:.3,wide:.95,shine:1.1},Wild:{k:1.45,n:1,lift:1,mess:1.5,wave:0,wide:1,shine:1}},af=new Map;ji=(i,e)=>{let t=Math.round(i/e*32767);return t<-32767?-32767:t>32767?32767:t},Qi=(i,e=1)=>{let t=Math.round(i/e*127);return t<-127?-127:t>127?127:t},ca=(i,e=1)=>{let t=Math.round(i/e*255);return t<0?0:t>255?255:t};Vr=i=>{let e=Math.sin(i)*43758.5453;return e-Math.floor(e)}});function Sn(i,e,t,n,s=24,r="matte"){let a=(l,c)=>{let h=-1,u,f,m,g;return(v,d)=>{if(d!==h){let w=l(d-.001),_=l(d+.001),A=_[0]-w[0],E=_[1]-w[1];h=d,u=l(d),g=c(d);let b=g/(Math.hypot(A,E)||1);f=-E*b,m=A*b}let p=Si(v*Oe);return[u[0]+f*p,u[1]+m*p,u[2]-gi(v*Oe)*g]}},o=ct(i,10,s,a(t,n),e,r);return o.update=(l,c=n)=>o.reshape(a(l,c)),o}function Hr(i,e,t,n,s,r,a="matte",o=0,l=1){return ct(i,56,10,(c,h)=>{let u=c*Oe,f=h*Oe+fr,m=s*Si(f);return[(t+m)*gi(u),e+s*l*gi(f)-o*Si(u),(n+m)*Si(u)]},r,a)}function mn(i,e,t,n,s,r="matte",{k:a=1,lo:o=-1e9,hi:l=1e9,flare:c=0,nu:h=28,cap:u=5,mid:f=2}={}){let m=pf(t[0]*t[1]),g=pf(n[0]*n[1]),v=[];for(let b=0;b<=u;b++){let T=b/u*fr/2;v.push([-e-g*Si(T),n[0]*gi(T),n[1]*gi(T)])}for(let b=1;b<=f;b++){let T=b/(f+1);v.push([-e*(1-T),n[0]+(t[0]-n[0])*T,n[1]+(t[1]-n[1])*T])}for(let b=0;b<=u;b++){let T=b/u*fr/2;v.push([m*gi(T),t[0]*Si(T),t[1]*Si(T)])}let d=(b,T,C)=>{let k=(C-b[0])/(T[0]-b[0]);return[C,b[1]+(T[1]-b[1])*k,b[2]+(T[2]-b[2])*k]},p=[];v.forEach((b,T)=>{let C=v[T-1];C&&C[0]<o&&b[0]>o&&p.push(d(C,b,o)),C&&C[0]<l&&b[0]>l&&p.push(d(C,b,l)),b[0]>=o&&b[0]<=l&&p.push(b)});let w=p.length-1,_=p[0][0],A=o<-1e8&&l>1e8,E=ct(i,h,w,(b,T)=>{let[C,k,y]=p[Math.round(T*w)],M=b*Oe,W=a*(1+c*(1-O((C-_)/.55))**2);return[k*W*gi(M),C,y*W*Si(M)]},s,r,!0,!A);return E.userData.closed=A,E}function es(i,e,t,n,s,r="rib",a=.05){return ct(i,44,6,(o,l)=>{let c=e+(t-e)*l,[h,u,f=0,m=0]=n(c),g=o*Oe,v=1.01+a*Qx(gi(fr*l),.5);return[m+h*v*gi(g),c,f+u*v*Si(g)]},s,r)}function Tt(i,e,t,n,s=24,r="matte",a=6){return ct(i,a,s,(o,l)=>{let c=t(l),h=t(Math.min(1,l+.002)),u=t(Math.max(0,l-.002)),f=typeof n=="function"?n(l):n,m=h[0]-u[0],g=h[1]-u[1],v=h[2]-u[2],d=Math.hypot(m,g,v)||1;m/=d,g/=d,v/=d;let[p,w]=Bc(g)<.8?[0,1]:[1,0],_=g*0-v*w,A=v*p-m*0,E=m*w-g*p,b=Math.hypot(_,A,E)||1;_/=b,A/=b,E/=b;let T=g*E-v*A,C=v*_-m*E,k=m*A-g*_,y=o*Oe,M=Si(y)*f,W=gi(y)*f;return[c[0]+_*M+T*W,c[1]+A*M+C*W,c[2]+E*M+k*W]},e,r)}function ua(i,e,t,n,s){return Tt(i,e,t,r=>n*(.4+.6*Bc(gi(fr*r*s))),s*5,"metallic",6)}function ln(i,e,t,n,s,r,a){let o=c=>c>.5?1:0,l=c=>1-Bc(2*c-1);return ct(i,e,t*2+1,(c,h)=>{let u=n(c,Math.min(1,l(h)*(1+.5/t)));if(!o(h))return u;let f=s(c,l(h));return[u[0]+f[0],u[1]+f[1],u[2]+f[2]]},(c,h,u,f,m)=>r(f,l(m),o(m)),a)}var fr,gi,Si,Qx,pf,Bc,ev,Oe,Qt,qn,Te,mf,Nt,Yn=Wt(()=>{sn();({PI:fr,sin:gi,cos:Si,pow:Qx,sqrt:pf,abs:Bc,exp:ev}=Math),Oe=fr*2,Qt=xt(2562338),qn=xt(16752280),Te=(i,e)=>i.map(t=>t*e),mf={x:0,y:0},Nt=(i,e)=>ev(-i*i-e*e)});function gf(i){let{id:e,cfg:t,spec:n,wear:s,pelt:r,coat:a,dark:o,cream:l,accent:c,fur:h,marked:u,head:f,bone:m,EX:g,EY:v,SY:d}=i,p=n.muzzle*t.muzzle/100,w=n.wide,_=n.snoutK,A=.1*m.depth,E=_*(1+.4*m.snoutW),b=1+.28*m.jaw,T=1+.22*m.cheek,C=m.chin,{detail:k}=i,y=[e,n.jawRig?0:1,t.muzzle,m.depth,m.fore,m.cheek,m.jaw,m.snoutW,m.snoutY,m.chin,m.brow,m.gap,m.eyeY].join("|"),M=Ss.get(y);if(M)Ss.delete(y),Ss.set(y,M);else{let I=function(Ae,fe,ue){Ae=Kn(Ae);let ye=ce(Ae,fe,ue,he[0]);for(let ve=1;ve<he.length;ve++){let re=ce(Ae,fe,ue,he[ve]),ge=he[ve][6],Ee=Math.max(ge-Kn(ye-re),0)/ge;ye=Math.min(ye,re)-Ee*Ee*ge*.25}let Me=-ce(Ae,fe,ue,oe),Le=.16,V=Math.max(Le-Kn(ye-Me),0)/Le;return Math.max(ye,Me)+V*V*Le*.25},be=function(Ae,fe,ue,ye,Me,Le,V=-1){let ve=0,re=3.2,ge=22,Ee=!1;if(V>0){let Ue=Math.max(0,V-.14),Be=Math.min(3.2,V+.14);I(Ae+ye*Ue,fe+Me*Ue,ue+Le*Ue)<0&&I(Ae+ye*Be,fe+Me*Be,ue+Le*Be)>=0&&(ve=Ue,re=Be,ge=11,Ee=!0)}for(let Ue=0;Ue<ge;Ue++){let Be=(ve+re)*.5;I(Ae+ye*Be,fe+Me*Be,ue+Le*Be)<0?ve=Be:re=Be}if(Ee){let Ue=I(Ae+ye*ve,fe+Me*ve,ue+Le*ve),Be=I(Ae+ye*re,fe+Me*re,ue+Le*re),qe=Be-Ue;if(qe>1e-9){let et=ve-Ue*(re-ve)/qe;if(et>=ve&&et<=re)return et}}return(ve+re)*.5},le=function(Ae){return[be(0,Ae,0,1,0,0),be(0,Ae,0,0,0,1)]},ee=function(Ae){let fe=Math.round(Ae*100);if(!de.has(fe)){let ue=Math.min(Ae,.8),ye=be(0,ue,0,0,0,1),Me=be(0,ue,0,0,0,-1),Le=Ae>.8?N(Ae)/N(.8):1;de.set(fe,[be(0,ue,0,1,0,0)*Le,(ye+Me)/2*Le,(ye-Me)/2])}return de.get(fe)},Z=function(Ae,fe){let ue=.2,ye=1.6;for(let Me=0;Me<20;Me++){let Le=(ue+ye)/2;I(Ae,Le,fe)<0?ue=Le:ye=Le}return ue},pe=function(Ae,fe){let ue=O((Ae-D)/X,0,S-1.001),ye=O((fe-B)/X,0,x-1.001),Me=ue|0,Le=ye|0,V=ue-Me,ve=ye-Le,re=Le*S+Me;return(Y[re]*(1-V)+Y[re+1]*V)*(1-ve)+(Y[re+S]*(1-V)+Y[re+S+1]*V)*ve},he=[[0,.12,-.1,1.06,.9,.86,0],[0,.3,.3+A,.8,.6,.5+.16*m.fore,.15],[(.58+.07*m.cheek)*w,-.28,.2+A+.05*m.cheek,.6*w*T,.5,.58*T,.3],[0,-.5,.05,.78*b,.48*(1+.12*m.jaw),.62,.3],[0,-.28+d,.62+p*.25+A,.42*E,.28,.3+p*.35,.22],[0,-.21+d,.74+p*.72+A,.27*E,.19,.2+p*.3,.2],[0,-.5+d-.04*C,.6+p*.45+A+.05*C,.27*E*(1+.1*m.jaw),.15*(1+.35*C),(.26+p*.4)*(1+.22*C),.14],[0,-.08+d*.5,.62+A,.24,.26,.4,.25],[g-.042,v+.356,.42+A+.13*m.brow,.42,.17*(1+.2*m.brow),.3,.3]];C>0&&he.push([0,-.6+d-.05*C,.74+p*.78+A+.04*C,.17,.13,.14,.12*C+.02]);let oe=[g,v-.004,1.04+A,.27,.31,.2],ce=(Ae,fe,ue,ye)=>{let Me=(Ae-ye[0])/ye[3],Le=(fe-ye[1])/ye[4],V=(ue-ye[2])/ye[5],ve=Gr(Me*Me+Le*Le+V*V),re=Gr((Me/ye[3])**2+(Le/ye[4])**2+(V/ye[5])**2);return re<1e-9?-Math.min(ye[3],ye[4],ye[5]):ve*(ve-1)/re},de=new Map,N=Ae=>Gr(Math.max(0,1-((Ae-.12)/.9)**2)),S=132,x=116,D=-1.5,B=-1.2,X=3/(S-1),Y=new Float32Array(S*x);for(let Ae=0;Ae<x;Ae++){let fe=-1;for(let ue=0;ue<=S>>1;ue++){let ye=D+ue*X,Me=B+Ae*X,Le=0;I(ye,Me,0)<0?(Le=be(ye,Me,0,0,0,1,fe),fe=Le):fe=-1,Y[Ae*S+ue]=Y[Ae*S+S-1-ue]=Le}}let me=new Float32Array((Wr+1)*(Xr+1)*3),Se=new Float32Array((Wr+1)*(Xr+1)*4),ke=0,we=0,Ie=.015;for(let Ae=0;Ae<=Xr;Ae++){let fe=Ae/Xr,ue=(fe-.5)*3.14157,ye=xi(ue),Me=ti(ue),Le=-1;for(let V=0;V<=Wr;V++){let ve=V/Wr,re=Oe*(ve-.5),ge=ye*ti(re),Ee=ye*xi(re),Ue=be(0,-.06,0,ge,Me,Ee,Le);Le=Ue;let Be=ge*Ue,qe=-.06+Me*Ue,et=Ee*Ue;me[ke++]=Be,me[ke++]=qe,me[ke++]=et;let Fe=I(Be+Ie,qe,et)-I(Be-Ie,qe,et),je=I(Be,qe+Ie,et)-I(Be,qe-Ie,et),_t=I(Be,qe,et+Ie)-I(Be,qe,et-Ie),Ft=Gr(Fe*Fe+je*je+_t*_t)||1;Fe/=Ft,je/=Ft,_t/=Ft;let zt=0;zt+=.5*O(1-I(Be+Fe*.05,qe+je*.05,et+_t*.05)/.05),zt+=.3*O(1-I(Be+Fe*.14,qe+je*.14,et+_t*.14)/.14),zt+=.2*O(1-I(Be+Fe*.28,qe+je*.28,et+_t*.28)/.28);let Ht=O(1-zt*.9,.25,1),Et=Kn(Be),Yt=n.jawRig?O((-.4-qe+d)/.12)*O((et-.24)/.32)*O((.58-Et)/.32)*O((qe+.98)/.24):0,jt=O((et-.32)/.35)*Nt((Et-.58)/.28,(qe+.18)/.18),$t=O((et-.35)/.32)*Nt((Et-.54)/.26,(qe+.32-d)/.19);Se[we++]=Yt,Se[we++]=jt,Se[we++]=$t,Se[we++]=Ht}}M={clay:I,edge:be,shape:le,outline:ee,topAt:Z,skin:pe,restVerts:me,faceWeights:Se},Ss.size>=2&&Ss.delete(Ss.keys().next().value),Ss.set(y,M)}let{clay:W,edge:K,shape:z,outline:Q,topAt:F,skin:J,restVerts:L,faceWeights:P}=M,q=t.fur==="Smooth"?1.06:1.05+.09*O(t.furLength/100,0,2),se=(he,oe,ce,I,be)=>{let le=F(0,-.1)+.05;return ct(he,72,16,(de,N)=>{let ee=Oe*(de-.5),Z=oe(ee)+.1,S=Z+(le-Z)*N,[x,D,B]=Q(S);return[x*ce*ti(ee),S,B+D*ce*xi(ee)]},I,be)},Ce=(he,oe,ce,I,be,le="rib")=>ct(he,72,6,(de,N)=>{let ee=Oe*(de-.5),Z=oe(ee)-.03+I*N,[S,x,D]=Q(Z),B=ce+.045*nv(ti(tv*N),.5);return[S*B*ti(ee),Z,D+x*B*xi(ee)]},be,le);function De(he){return-.085-.215*Nt((Kn(he)-.54)/.36,0)+.085*Nt(he/.225,0)}function U(he,oe,ce,I,be){let le=Kn(he),de=O(ce*4),N=a,ee=O(.5+(De(he)-oe)*65)*O(ce*2+.3);if(s("pattern","Split")&&(N=Ge(N,o,O(.5+he*(t.side==="Right"?40:-40)))),s("pattern","Stripes")&&u(he)){let x=O((le-.6)*5)*O(ti(oe*15+le*4)*4-2.1),D=O((oe-.42)*6)*O((.66-le)*6)*O(ti(le*17-oe*5+1.2)*4-1.9);N=Ge(N,o,Math.max(x,D))}if(s("pattern","Spots")&&u(he)){let x=he*2.9+7,D=oe*2.9+7,B=ce*2.9+7,X=Math.floor(x),Y=Math.floor(D),pe=Math.floor(B),me=ke=>{let we=ti(X*127.1+Y*311.7+pe*74.7+ke*19.19)*43758.5453;return we-Math.floor(we)},Se=Math.hypot(x-X-.3-.4*me(1),D-Y-.3-.4*me(2),B-pe-.3-.4*me(3));me(6)>.12&&(N=Ge(N,me(4)>.4?o:c,O((.3+.14*me(5)-Se)*9)))}if(u(he)&&de&&(s("pattern","Blaze")&&(N=Ge(N,l,O((.072+.23*Kn(oe-.43)-le)*54)*de)),s("pattern","Aurora")&&(N=Ge(N,o,O((.355-Math.hypot(le-g-.007,(oe-v-.017+.17*(le-g-.008))*1.08))*34)*de),N=Ge(N,c,O((.081-Kn(le-.29-.99*(oe-.56)))*30)*O((oe-.51)*14)*de),N=Ge(N,c,O((.054-Kn(oe+.205-.36*(le-.87)))*48)*O((le-.8)*24)*de),N=Ge(N,l,O((.144-Kn(oe-.533)*.61-le)*43)*de))),s("pattern","Tabby")&&de)for(let x=-1;x<=1;x++){if(!u(x))continue;let D=x*(.19+.17*oe),B=x?.19:.292;Math.hypot((he-D)/.077,(oe-.68)/B)<1&&(N=o)}if(s("pattern","Mask")&&u(he)&&de){let x=oe+.036,D=le-(.552-.33*x),B=Math.hypot(D/.339,x/.373);if(B<1){let X=Ge(Te(o,1-.49*Nt((le-.52)/.23,oe/.22)),xt(10248801),.49*Nt((le-.827)/.118,(oe+.233)/.073));N=Ge(N,X,O((1-B)*14))}}if(s("pattern","Scales")&&u(he)&&de)for(let x=0;x<3;x++)for(let D=0;D<3-x;D++){let B=.084+D*.167+x*.083,X=.506+x*.122;Math.hypot((le-B)/.07,(oe-X)/.089)<1&&(N=x===1?l:c)}if(s("pattern","Freckles")&&de){let x=Ge(a,o,.62);if(u(he))for(let[D,B]of[[.84,-.14],[.95,-.22],[.8,-.27],[.91,-.33],[1.01,-.12],[.1,.02],[.2,-.05]])Math.hypot((le-D)/.036,(oe-B)/.04)<1&&(N=x);t.side==="Both"&&Math.hypot(he/.036,(oe+.06)/.04)<1&&(N=x)}if(s("pattern","Hearts")&&u(he)&&de){let x=(le-.807)/.115,D=(oe+.249)/.105-Gr(Kn(x)+.001)*.52+.2;Math.hypot(x*1.12,D)<1&&(N=o)}N=Ge(N,l,ee);let Z=Nt((le-.805)/.182,(oe+.242)/.092);N=Ge(N,xt(16743030),de*Z*t.blush/100);let S=.32*Nt((le-.514)/.185,(oe+.033)/.23)+.22*Nt(he/.18,(oe+.27)/.098)+.13*Nt((le-.497)/.2,(oe-.313)/.071)+.13*Nt(he/.35,(oe+.483)/.1);return Te(N,1-S*de-.13*Nt(he/.42,(oe-.88)/.18)-.18*O((-oe-.68)*3))}let H=0,j=ct(f,Wr,Xr,()=>{let he=[L[H],L[H+1],L[H+2]];return H+=3,he},U,r,!1,!1);j.userData.closed=!0;let te=k>.2;te&&(j.geometry.setAttribute("aRest",new yt(L,3)),j.geometry.setAttribute("aFace",new yt(P,4)),j.material=$h({coat:a,dark:o,cream:l,accent:c,patternMask:Xh(t.pattern),coatFinish:oa[t.coatFinish]||0,sideMode:t.side==="Left"?1:t.side==="Right"?2:0,blush:t.blush||0,ex:g,ey:v,sy:d,pelt:r==="pelt"})),h(j,54e3,"face");function xe(he,oe,ce,I,be,le=.014){ct(f,32,6,(de,N)=>{let ee=he+N*ce*xi(Oe*de),Z=oe+N*I*ti(Oe*de);return[ee,Z,J(ee,Z)+le]},be)}if(!te&&(s("pattern","Scales")||s("pattern","Hearts"))){for(let he of[-1,1])if(u(he)){if(s("pattern","Scales"))for(let oe=0;oe<3;oe++)for(let ce=0;ce<3-oe;ce++)xe(he*(.084+ce*.167+oe*.083),.506+oe*.122,.07,.089,oe===1?l:c);s("pattern","Hearts")&&ct(f,56,10,(oe,ce)=>{let I=Oe*oe,be=he*(.807+.108*ce*ti(I)**3),le=-.249+.007*ce*(13*xi(I)-5*xi(2*I)-2*xi(3*I)-xi(4*I));return[be,le,J(be,le)+.022]},o)}}if(!te&&s("pattern","Freckles")){let he=Ge(a,o,.62);for(let oe of[-1,1])if(u(oe))for(let[ce,I]of[[.84,-.14],[.95,-.22],[.8,-.27],[.91,-.33],[1.01,-.12],[.1,.02],[.2,-.05]])xe(oe*ce,I,.03,.034,he,.05);t.side==="Both"&&xe(0,-.06,.03,.034,he,.05)}if(!te&&s("pattern","Tabby"))for(let he=-1;he<=1;he++)u(he)&&ct(f,24,18,(oe,ce)=>{let I=-Oe*oe,be=ti(I)*ce,le=.68+(he?.19:.292)*be,de=he*(.19+.17*le)+.077*xi(I)*ce;return[de,le,J(de,le)+.008]},o);if(!te&&s("pattern","Mask"))for(let he of[-1,1])u(he)&&ct(f,56,18,(oe,ce)=>{let I=-Oe*oe,be=.373*ce*ti(I)-.036,le=he*(.552-.33*be+.339*ce*xi(I));return[le,be,J(le,be)+.009+.012*(1-ce*ce)]},(oe,ce,I,be,le)=>Ge(Te(o,1-.49*Nt((Kn(oe)-.52)/.23,ce/.22)),xt(10248801),.49*Nt((Kn(oe)-.827)/.118,(ce+.233)/.073)));return{sw:E,clay:W,edge:K,shape:z,outline:Q,topAt:F,fit:q,dome:se,brimBand:Ce,skin:J,skull:j,lensAt:()=>{let he=g-.022;return[he,Math.max(J(he,v)+.15,J(he-.3,v)+.04,J(he-.25,v-.25)+.04)]}}}var tv,ti,xi,nv,Gr,Kn,Ss,Wr,Xr,xf=Wt(()=>{Wn();sn();Yn();({PI:tv,sin:ti,cos:xi,pow:nv,sqrt:Gr,abs:Kn}=Math),Ss=new Map,Wr=176,Xr=100});function vf(i,e){let t=new tn,n=new Float32Array((i+1)*(e+1)*3),s=[],r=0;for(let a=0;a<=e;a++)for(let o=0;o<=i;o++)n[r++]=o/i,n[r++]=a/e,n[r++]=0;for(let a=0;a<e;a++)for(let o=0;o<i;o++){let l=a*(i+1)+o,c=l+i+1;s.push(l,l+1,c,c,l+1,c+1)}return t.setIndex(s),t.setAttribute("position",new yt(n,3)),t}function yf(i,e){let{cfg:t,detail:n,spec:s,coat:r,dark:a,cream:o,col:l,head:c,EX:h,EY:u,skin:f}=i,m=l(e<0?"left":"right"),g=t.pupil==="Slit"?1:t.pupil==="Wide"?2:0;if(n<=.2){let M=Sn(c,s.eyePatchLash==="cream"?o:Qt,Q=>[Q,0,0],Q=>.029*Math.pow(Math.max(1e-4,ws(iv*Q)),.34),18),W=Ye(c);Xe(W,0,0,0,.231,.275,.119,Qt,null,"matte",36),Xe(W,0,-.011,.022,.212,.25,.122,(Q,F)=>Ge(Te(xt(16774893),1-.34*O(F*1.1+.25)),xt(16767442),.3*O(sv(Q)*1.6-.9)),null,"gloss",36),Xe(W,-e*.018,.004,.069,.181,.236,.115,(Q,F,J)=>{let L=O((.49-J)*7),P=Math.atan2(F,Q),q=Math.hypot(Q,F),se=.07*ws(37*P)+.05*ws(91*P+3*q)+.04*ws(13*P),Ce=Ge(m,[1,1,1],.28*O(-F*1.4)*O(1.2-q));return Ge(Ge(Qt,Ce,O(.57-.72*F+se)),Qt,Math.max(L,.75*O((q-.78)*6)))},null,"gloss",56);let K=t.pupil==="Slit",z=t.pupil==="Wide";if(Xe(W,-e*.018,.032,.142,K?.05:z?.158:.128,K?.195:z?.198:.164,.059,xt(1577768),null,"gloss",36),t.lashes!=="None")for(let Q=0;Q<(t.lashes==="Full"?3:1);Q++){let F=.3+Q*.42,J=e*.225*Oc(F),L=.265*ws(F),P=F-.25;Sn(W,Qt,q=>[J+e*.15*Oc(P)*q,L+.15*ws(P)*q+.05*q*q,.05-.03*q],q=>.02*(1-.8*q),8)}return Xe(W,-.067,.113,.188,.052,.053,.016,xt(16776437),null,"flat",16),Xe(W,.057,-.039,.197,.022,.022,.009,xt(16448255),null,"flat",12),{eye:W,eyelid:M,side:e}}let v=Ye(c),d=Ye(v);d.scale.set(.24,.28,.155);let p=Ye(d),w=new Ko(1,36,24),_=Zh({iris:m,pupilStyle:g,side:e}),A=new Ot(w,_);A.frustumCulled=!1,A.userData={closed:!0,finish:"eye"},p.add(A);let E=s.eyeLidTone==="dark"?a:r,b=Nc({lidCol:E,isLower:!1}),T=new Ot(vf(28,12),b);T.frustumCulled=!1,T.userData={finish:"lid"},d.add(T);let C=Nc({lidCol:E,isLower:!0}),k=new Ot(vf(24,8),C);k.frustumCulled=!1,k.userData={finish:"lid"},d.add(k);let y=null;if(t.lashes!=="None"){y=Ye(d);let M=t.lashes==="Full"?3:1;for(let W=0;W<M;W++){let K=e*(.54-W*.3),z=1.06*ws(K),Q=1.06*Oc(K),F=e*(.52+.1*(M-W)),J=.14+.12*W;Sn(y,Qt,L=>[z+F*L,J*L+.12*L*L,Q+.12*L-.18*L*L],L=>.08*(1-.78*L),8)}y.rotation.x=-.98}return v.position.set(h*e,u,f(h*e,u)-.01),{eye:v,eyeScale:d,gaze:p,eyeMat:_,upperLid:T,lowerLid:k,upperLidMat:b,lowerLidMat:C,lashes:y,eyelid:null,side:e}}var iv,ws,Oc,sv,_f=Wt(()=>{Wn();sn();Yn();({PI:iv,sin:ws,cos:Oc,abs:sv}=Math)});function bf(i){let{cfg:e,detail:t,wear:n,spec:s,round:r,lop:a,long:o,fin:l,lynx:c,flop:h,mousey:u,leaf:f,fold:m,flap:g,noear:v,locks:d,pelt:p,col:w,coat:_,dark:A,cream:E,accent:b,gold:T,fur:C,head:k,ears:y,eyes:M,B:W,hornK:K,EY:z,edge:Q,skin:F,lensAt:J,outline:L}=i;for(let P of[-1,1]){let q=Ye(k,P*(r?.865:u?.99:h?1:f?.86:g?.98:m?.74:a?.93:o?.56:.77),r?.68:u?.54:h?.72:f?.58:g?.3:m?.76:a?.56:.65,-.12);if(y.push(q),q.rotation.y=P*(u?.55:g?.8:.15),q.scale.setScalar(e.earSize/100*(a?.84:1)),r){let U=s.roundEarStyle==="coat";C(Xe(q,0,.11,0,.397,.413,.246,U?_:A,null,p),3200,"ear"),Xe(q,0,.12,.158,.263,.278,.107,U?E:xt(5850707))}else if(!v)if(g)Xe(q,P*.5,-.08,0,.64,.78,.07,(U,H,j)=>Te(_,.88+.1*H),(U,H,j)=>[U*(1-.18*H),H,j],p,32),Xe(q,P*.46,-.1,.05,.5,.64,.05,(U,H,j)=>Ge(qn,E,.2+.25*H),(U,H,j)=>[U*(1-.18*H),H,j],"matte",28);else if(m){let U=Ye(q);U.rotation.x=.7,Xe(U,0,.17,0,.3,.28,.07,(H,j,te)=>Te(_,.9+.1*j),(H,j,te)=>[H*(1-.62*j),j,te+.3*j*j],p,24),Xe(U,0,.15,.04,.2,.19,.05,(H,j,te)=>Ge(qn,E,.1),(H,j,te)=>[H*(1-.62*j),j,te+.3*j*j])}else if(u)C(Xe(q,0,.2,0,.52,.54,.1,(U,H,j)=>Te(_,.92+.1*H),null,p),4200,"ear",.8),Xe(q,0,.2,.06,.4,.42,.07,(U,H,j)=>Ge(qn,E,.25+.2*H));else if(h){let U=Xe(q,0,-.46,.06,.4,.64,.1,(H,j,te)=>Te(Ge(_,A,.55),.84+.16*j),(H,j,te)=>[H*(.8+.2*j),j,te-.16*(1-j)*(1-j)],p,28);C(U,2200,"body")}else{let U=[[.001,-.31],[.54,-.275],[.86,-.17],[1,0],[.988,.096],[.926,.171],[.835,.215],[.759,.222],[.684,.197],[.603,.124],[.51,.074],[.35,.035],[.001,.018]],H=ct(q,64,U.length-1,(j,te)=>{let[xe,_e]=U[Math.round(te*(U.length-1))],he=Oe*j,oe=rn(he),ce=xe*(o?.285:l?.36:f?.58:.446)*vi(he)*(1-(o?.1:l?.78:f?.3:.56)*oe),I=(o?1.07:e.ears==="Cat"?.594:c?.66:f?.76:.691)*xe*oe;o&&(I+=.41);let be=O((I+.126)/(o?1.48:e.ears==="Cat"?.72:c?.76:f?.95:.79));return[ce,I+.226,(_e<0?_e*(1-.5*be*be):_e*(1-.2*be))+.055*I-.1*be*be]},(j,te,xe,_e,he)=>{let oe=Math.round(he*(U.length-1));if(oe>=9){let ce=Te(l?b:qn,[.78,.82,.94,1][oe-9]),I=Ge(ce,E,.8*O(1.15-(te-.2)*2.2)*(1-.4*O(qr(j)*3-.3)));return oe===9?Ge(Te(_,.95),I,.55):I}return Te(Ge(_,A,O((te-(o?1.32:c?.52:f?1.4:.622))*10)),1-.32*O(.85-te*1.45))});H.userData.furred=.66,C(H,8e3,"ear"),c&&(Xe(q,P*.02,.97,.03,.05,.2,.04,A,(j,te,xe)=>[j*(1-.75*te),te,xe*(1-.75*te)]).rotation.z=-P*.12)}if(!v&&(n("jewel","Hoops")||n("jewel","Studs")))for(let U=0;U<(P===1?2:1);U++){let H=P*(r||u?.32:h?.2:o?.253:.373),j=(o?.72:r||u?.12:h?-.5:.205)+U*.127;if(n("jewel","Hoops")){let xe=H+P*.065,_e=.5;Tt(q,T,he=>{let oe=he*Oe;return[xe+P*.16*rn(oe)*vi(_e),j+.01-.16+.16*vi(oe),.02+.16*rn(oe)*rn(_e)]},.026,32,"metallic",7)}else Xe(q,H,j,.19,.066,.066,.045,T,null,"metallic",16),Xe(q,H,j,.215,.046,.046,.042,b,null,"gloss",14)}if(e.horns&&e.horns!=="None"&&(P===1||e.horns!=="Unicorn")){let U=e.horns==="Unicorn",H=e.horns==="Spiral"||e.horns==="Short",j=U?0:P*(H?.428:.4),te=U?.78:H?.814:.82,xe=U?.58:H?.322:.2,_e=U?0:P*W("hornGap")*.3,he=W("hornShift")*(W("hornShift")<0?.15:.3),oe=j+_e,ce=F(j,te),I=Math.max(.02,ce+he),be=te-.6,le=te+.6;for(let ee=0;ee<14;ee++){let Z=(be+le)/2;F(oe,Z)>I?be=Z:le=Z}let de=W("hornShift")||_e?O((be+le)/2,te-.6,te+.6):te,N=Ye(k,oe,de,xe+he);if(U?N.rotation.x=W("hornTilt")*.5:N.rotation.z=-P*W("hornTilt")*.5,U)ct(N,40,45,(ee,Z)=>{let S=ee*Oe,x=.125*K*(1-Z)**.8*(1+.1*rn(38*Z+S));return[x*rn(S),Z*.92*K,.04*Z*K+x*vi(S)]},(ee,Z,S,x,D)=>Ge(E,b,O(D*1.3-.1)),"iridescent");else if(e.horns==="Antlers"){let ee=Ge(E,A,.3),Z=S=>[P*K*(.42*S+.1*rn(3*S)),.95*S*K,-.12*S*K];Sn(N,ee,Z,S=>.064*K*(1-.62*S));for(let[S,x,D,B]of[[.36,.05,1,.36],[.62,.55,.75,.33],[.8,-.5,.8,.25]]){let X=Z(S);Sn(N,ee,Y=>[X[0]+K*P*x*B*Y,X[1]+K*(D*B*Y+.08*Y*Y),X[2]+.05*Y*K],Y=>.042*K*(1-.75*Y),12)}}else{let ee=e.horns==="Spiral";ct(N,40,45,(Z,S)=>{let x=Z*Oe,D=.159*K*(1-S)**.69*(ee?1+.092*rn(45*S+x):1);return[P*K*(.126*S+.05*rn(5*S))+D*rn(x),K*S*(ee?.724:.49),-.3*S*S*K+D*vi(x)]},(Z,S,x,D,B)=>Ge(A,b,O(B*1.4-.12)),"gloss")}}if(e.fluff>0){let j=.16+e.fluff*.0026,te=(-.08+-.66)/2,xe=oe=>P*Q(0,oe,.05,1,0,0),_e=Ye(k,xe(te),te,.05),he=ct(_e,18,54,(oe,ce)=>{let I=-.08+-.5800000000000001*ce,be=ha(Math.max(0,rn(dr*ce))),le=ce*3%1,de=ce>=1?0:le<.68?(le/.68)**1.5:((1-le)/.32)**.9,N=j*be*(.42+.58*de),ee=P*oe*Oe,Z=.5+.5*vi(ee),S=.17*be*(1-.8*Z)*rn(ee);return[xe(I)-_e.position.x+P*(-.1+(N+.1)*Z*.84+S*.5),I-te-.4*N*Z*Z,-.62*N*Z+S*.86]},(oe,ce,I,be,le)=>{let de=.5+.5*vi(be*Oe);return Ge(Ge(_,E,O((le-.3)*5)),b,.4*de*O(1-qr(le-.3)*5))},p);he.userData.flow=[P*.62,-.5,-.6],C(he,3600,"ruff"),d.push({o:_e,z:0,x:0,k:.3,kind:"tuft",side:P})}let se=Sn(k,s.browTone==="cream"?E:A,U=>[U,0,0],U=>.043*e.brow/100*ha(Math.max(.001,rn(dr*U)))*(1.13-.42*U),16),Ce=yf(i,P),De=(U,H)=>{for(let[j,te,xe]of[[-.13,.3,.032],[-.055,.36,.011]])ct(k,4,12,(_e,he)=>{let oe=(he-.5)*te,ce=j+(2*_e-1)*xe*rn(dr*he)**.4,I=.64*oe+.77*ce,be=.77*oe-.64*ce+.02;return[U+I,z+be,H+.03-P*.22*I]},[1,1,1],"translucent")};if(n("jewel","Specs")||n("jewel","Shades")){let[U,H]=J(),j=n("jewel","Shades"),te=j?Qt:T,xe=j?"gloss":"metallic",_e=j?.034:.022,he=j?.385:.357,oe=(N,ee)=>{let Z=vi(Oe*N),S=rn(Oe*N),x=ee*he*(j?Math.sign(Z)*qr(Z)**.72:Z),D=ee*(j?.33*Math.sign(S)*qr(S)**.72+.045*Z*O(S*2):.354*S);return[P*(U+x),z+D,H-.22*x]};Sn(k,te,N=>oe(N,1),()=>_e,72,xe);let ce=[P*(U+he+.03),z+.07,H-.22*he-.02],[I,be,le]=L(z+.07),de=le-.35*be;Xe(k,...ce,_e*1.9,_e*2.3,_e*1.7,te,(N,ee,Z)=>[N,ee,Z].map(S=>Math.sign(S)*qr(S)**.5),xe,12),Tt(k,te,N=>{let ee=ce[2]+(de-ce[2])*N,Z=I*ha(Math.max(0,1-((ee-le)/be)**2))+.035,S=Math.max(Z,U+he+.03);return[P*(S-.2*O(N*5-4)),ce[1]-.12*O(N*4-3)**2,ee]},_e*.8,30,xe,8),P===1&&Sn(k,te,N=>[(N-.5)*2*(U-he),z+.03+.05*rn(N*dr),Math.max(H+.22*he,F(0,z+.03)+.03)],()=>_e*1.1,24,xe),j&&ct(k,48,6,(N,ee)=>oe(N,ee),(N,ee)=>Ge(xt(1183258),Ge(xt(3878996),b,.4),O(.45-(ee-z)*1.5)*.6),"translucent"),De(P*U,H)}if(n("jewel","Monocle")&&P===1){let[U,H]=J(),j=H+.05,te=(oe,ce)=>[U+ce*vi(Oe*oe),z+ce*rn(Oe*oe),j-.22*ce*vi(Oe*oe)];Sn(k,T,oe=>te(oe,.37),()=>.03,64,"metallic"),De(U,j);let xe=te(.9,.4),[_e,,he]=L(z+.05);Tt(k,T,oe=>te(.9+1e-4*oe,.4).map((ce,I)=>ce+.035*[rn(Oe*oe),vi(Oe*oe),0][I]),.012,20,"metallic"),ua(k,T,oe=>{let ce=xe[0]+(_e+.02-xe[0])*rn(oe*dr/2),I=xe[1]+(z+.05-xe[1])*oe-.5*rn(dr*oe),[be,le,de]=L(I);return[ce,I,Math.max(de,de+le*ha(Math.max(0,1-(ce/be)**2))+.2)*(1-oe)+he*oe]},.022,40)}if(M.push({...Ce,brow:se}),s.jawRig){if(e.whiskers==="On"||s.whiskersDefault&&e.whiskers==="Auto")for(let U=0;U<3;U++)Sn(k,xt(5324882),H=>[P*(.84+.59*H),-.282-U*.077+(.112-.107*U)*H,.717-.32*H],H=>.011*(1-H*H));else if(!n("pattern","Hearts")&&s.whiskerPads)for(let U=0;U<3;U++){let H=P*(s.whiskerPadX+U*.079),j=-.255+(U===1?.041:-.014);Xe(k,H,j,F(H,j)+.006,.019,.021,.018,xt(s.whiskerPadCol),null,"matte",10)}}}}var dr,rn,vi,ha,qr,Mf=Wt(()=>{sn();Yn();_f();({PI:dr,sin:rn,cos:vi,sqrt:ha,abs:qr}=Math)});function wf(i){let{cfg:e,locks:t,capped:n,coat:s,mane:r,maneAlt:a,fur:o,head:l,hairK:c,topAt:h}=i;if(e.hair==="Mohawk"&&!n)for(let u=0;u<6;u++){let f=.55-u*.22,m=1.04*lv(O(1-av(Yr(f)/.98,2.22))),g=Xe(l,0,m-.04,f,.1,.4-.035*Yr(u-2),.16,(v,d,p)=>Ge(r,s,O(.3-d*.6)),(v,d,p)=>[v*(1-.5*d),d,p*(1-.35*d)]);g.rotation.x=f*.85,g.scale.multiplyScalar(c),o(g,1500,"hair"),t.push({o:g,z:0,x:g.rotation.x,k:.5,kind:"hair"})}if(e.hair==="Spikes"&&!n)for(let u=0;u<5;u++){let f=(u-2)*.21,m=Xe(l,f,1-.07*Yr(u-2)**1.6,.2,.13,.36-.03*Yr(u-2),.13,(g,v,d)=>Ge(u%2?a:r,s,O(.3-v*.6)),(g,v,d)=>[g*(1-.6*v),v,d*(1-.6*v)]);m.rotation.z=-(u-2)*.3,m.rotation.x=.3,m.scale.multiplyScalar(c),o(m,1300,"hair"),t.push({o:m,z:m.rotation.z,x:.3,k:.5,kind:"hair"})}if(e.hair==="Crest"&&!n){let u=e.hair==="Crest",f=e.hair==="Crop",m=e.hair==="Fringe";for(let g=0;g<(f?3:5);g++){let v=f?1.003:u?1.059:.943-.045*g,d=u?0:(g-2)*.155,p=Xe(l,d,v,u?.35-g*.19:f?.22:.38+.073*g,.167,f?.219:u?.362:m?.339:.411,.163,(w,_,A)=>Ge(g===3?a:r,s,O(.35-_*.61)),(w,_,A)=>[w*(1-.63*_)+.34*_*_,_,A*(1-.44*_)]);p.rotation.z=u?0:f?-.92:m?2.54+.295*g:-1.018-.345*g,p.rotation.x=u?-.42:.09,p.scale.multiplyScalar(c),o(p,1600,"hair"),t.push({o:p,z:p.rotation.z,x:p.rotation.x,k:.5,kind:"hair"})}}if(["Crop","Sweep","Fringe"].includes(e.hair)&&!n){let u=e.hair,f=[1,.88,1.1,.94,1.05,.84,1.02];(u==="Crop"?[[.2,0,-1],[0,.05,-.9],[.32,.25,-1],[.12,.3,-.9],[.36,.48,-1.1],[.14,.52,-.9]]:u==="Sweep"?[0,1,2,3,4,5].map(g=>[.5-.2*g,.62-.06*g,-1.15-.12*g]):[-.55,-.37,-.18,0,.18,.37,.55].map((g,v)=>[g,.58-.05*Yr(g),(v-3)*.1])).forEach(([g,v,d],p)=>{let w=h(g,v)-(u==="Fringe"?.12:.05),_=[g/1.12,(w-.12)/.81,(v+.1)/.74],A=Math.hypot(..._),E=_.map(se=>se/A),b=Sf(d),T=ov(d),C=b*E[0]+T*E[2],k=b-C*E[0],y=-C*E[1],M=T-C*E[2],W=Math.hypot(k,y,M)||1;k/=W,y/=W,M/=W;let K=u==="Fringe"?.12:.2,z=(u==="Crop"?.46:u==="Sweep"?.62:.38+.08*(p%2))*c,Q=(u==="Crop"?.1:.11)*c,F=u==="Fringe"?.1:.55,J=u==="Fringe"?.6:.45,L=Ye(l,g,w,v),P=Te(r,f[p%7]),q=Tt(L,(se,Ce,De,U,H)=>Ge(Te(P,.82),Ge(P,[1,1,1],.12),O(H*1.3)),se=>[E[0]*K*(1-(1-se)**2)+k*z*se-E[0]*J*z*se*se*.5,E[1]*K*(1-(1-se)**2)+y*z*se-E[1]*J*z*se*se*.5-(u==="Fringe"?.2*z*se*se:0),E[2]*K*(1-(1-se)**2)+M*z*se-E[2]*J*z*se*se*.5],se=>Q*(F+(1-F)*Sf(Math.min(1,se*3.5)*rv/2))*(1-.85*se**2.2)+.004,14,"matte",9);q.userData.flow=[k,y,M],u==="Fringe"&&(q.userData.bare=(se,Ce,De)=>se*k+Ce*y+De*M<.07),o(q,1500,"hair",.7),t.push({o:L,z:0,x:0,k:.5,kind:"hair"})})}}var rv,Sf,ov,av,lv,Yr,Af=Wt(()=>{sn();Yn();({PI:rv,sin:Sf,cos:ov,pow:av,sqrt:lv,abs:Yr}=Math)});function Vc(i){if(!i?.length)return null;let e=[];for(let t of i)if(t){if(typeof t=="function"){e.push(t);continue}switch(t.type){case"cap":{let n=t.yMin??.44,s=t.sideLift??0;e.push((r,a,o)=>a>n+s*r*r/(r*r+o*o+1e-6));break}case"planeY":{let n=t.yMin??.64;e.push((s,r)=>r>n);break}case"box":{let{minX:n,maxX:s,minY:r,maxY:a,minZ:o,maxZ:l,maxAbsX:c}=t;e.push((h,u,f)=>(n===void 0||h>=n)&&(s===void 0||h<=s)&&(r===void 0||u>=r)&&(a===void 0||u<=a)&&(o===void 0||f>=o)&&(l===void 0||f<=l)&&(c===void 0||cv(h)<c));break}case"sphere":{let[n,s,r]=t.center||[0,0,0],a=(t.radius??.5)**2;e.push((o,l,c)=>(o-n)**2+(l-s)**2+(c-r)**2<=a);break}case"ellipsoid":{let[n,s,r]=t.center||[0,0,0],[a,o,l]=t.radii||[.5,.5,.5];e.push((c,h,u)=>((c-n)/a)**2+((h-s)/o)**2+((u-r)/l)**2<=1);break}case"fn":typeof t.test=="function"&&e.push(t.test);break}}return e.length?e.length===1?e[0]:(t,n,s)=>{for(let r=0;r<e.length;r++)if(e[r](t,n,s))return!0;return!1}:null}function yi(i){if(!i?.id||!i?.slot)throw new Error("registerPart requires { id, slot }");let e=fa.get(i.slot);e||fa.set(i.slot,e=new Map);let t={socket:"headCrown",hidesHair:!1,tallFixed:0,tallScale:0,furExclude:[],build:null,glb:null,offset:null,rotation:null,scale:1,...i};return e.set(t.id,t),t}function uv(i,e){return fa.get(i)?.get(e)||null}function Hc(i){let e=fa.get(i);return e?[...e.values()]:[]}function Tf(i,e="hat"){for(let t of Hc(e))if(t.hidesHair&&i(e,t.id))return!0;return!1}function Ef(i,e=1,t="hat"){let n=0,s=0;for(let r of Hc(t))i(t,r.id)&&(r.tallFixed>n&&(n=r.tallFixed),r.tallScale>s&&(s=r.tallScale));return Math.max(n,s*e)}function Cf(i,e){for(let t of Hc(e))i.wear(e,t.id)&&(t.furExclude?.length&&i.furExclusions&&i.furExclusions.push(...t.furExclude),typeof t.build=="function"&&t.build(i,i.sockets?.[t.socket]||i.head))}function Rf(i){let{head:e,ears:t,topAt:n,skin:s,EX:r,EY:a,SY:o}=i,l=n?n(0,0):.95;return{headCrown:Ye(e,0,l,-.06),headTop:Ye(e,0,l,.06),headLeft:Ye(e,-.74,.5,s?s(-.74,.5):.35),headRight:Ye(e,.74,.5,s?s(.74,.5):.35),earLeft:t?.[0]||Ye(e,-.5,.7,0),earRight:t?.[1]||Ye(e,.5,.7,0),faceBridge:Ye(e,0,a??0,s?s(0,a??0):.85),muzzle:Ye(e,0,-.184+(o||0),s?s(0,-.184+(o||0)):.95),neck:null,chest:null,back:null,handLeft:null,handRight:null,tailBase:null}}function Pf(i){let{body:e,joints:t,sockets:n,physique:s}=i;return n&&(n.neck=Ye(e,...s.at([0,-1.16,.06])),n.chest=Ye(e,...s.at([0,-1.68,.62])),n.back=Ye(e,...s.at([0,-1.68,-.76])),n.handLeft=t?.[0]?.hand||Ye(e,-1.1,-2.9,.1),n.handRight=t?.[1]?.hand||Ye(e,1.1,-2.9,.1),n.tailBase=Ye(e,...s.at([0,-2.78,-.5])),n)}function If(i){let e=()=>{i.skull&&i.furExclusions?.length&&(i.skull.userData.bare=Vc(i.furExclusions))};function t(s,r={}){let a=null,o=null;if(typeof s=="string"){if(a=uv(r.slot||"hat",s),!a)throw new Error(`Unknown part "${s}" in slot "${r.slot||"hat"}"`)}else if(s?.isObject3D)o=s;else if(s&&typeof s=="object")a=s;else throw new Error("attach() expects a part id, part definition, or THREE.Object3D");let l=r.socket||a?.socket||"headCrown",c=i.sockets?.[l]||i.head,h=Ye(c),u=r.offset||a?.offset,f=r.rotation||a?.rotation,m=r.scale??a?.scale??1;return u&&h.position.set(u[0],u[1],u[2]),f&&h.rotation.set(f[0],f[1],f[2]),Array.isArray(m)?h.scale.set(m[0],m[1],m[2]):m!==1&&h.scale.setScalar(m),o?h.add(o):typeof a?.build=="function"&&a.build(i,h),a?.furExclude?.length&&i.furExclusions&&(i.furExclusions.push(...a.furExclude),e()),{id:a?.id||r.id||null,socket:l,group:h,object:o}}function n(s,{dispose:r=!1}={}){return s?.group?(s.group.parent?.remove(s.group),r&&s.group.traverse(a=>{if(!a.isMesh)return;a.geometry?.dispose();let o=Array.isArray(a.material)?a.material:[a.material];for(let l of o)l?.userData?.owned&&l.dispose()}),!0):!1}return{attach:t,detach:n}}var cv,fa,da=Wt(()=>{sn();({abs:cv}=Math);fa=new Map});function pa({topAt:i},e,t,n){let s=9;for(let r=0;r<8;r++)s=Math.min(s,i(e+n*rt(r*Oe/8),t+n*It(r*Oe/8)));return s}function pr(i,e,t,n,s,r=(a,o,l)=>[o*rt(a),l,o*It(a)]){let a=t.length-1;return ct(i,e,a,(o,l)=>r(o*Oe,...t[Math.round(l*a)]),n,s)}function Uf(i,e,t){let n=(s,r)=>rt(6*Math.atan2(r,.35+s))*O(1.5-1.3*s)*O(s*4);for(let s of[-1,1])Xe(i,s*.2,.015,0,.22,.18,.1,(r,a)=>Te(e,.84+.12*(1+s*r)-.13*O(-n(.5+.5*s*r,a))),(r,a,o)=>{let l=.5+.5*s*r;return[r-s*.1*a*a*l,a*(.3+.75*l),o*(.55+.5*l)+.16*n(l,a)]},"satin",32),t&&ln(i,10,8,(r,a)=>{let o=2*r-1,l=.27*a-.06*a*(1-Zn(o));return[s*(.03+.75*l+o*(.03+.06*a)),-.02-l,.02+.035*rt(a*7)-.03*a+.012*It(o*5)]},()=>[0,0,-.018],(r,a,o)=>Te(e,(o?.66:.82)+.12*a),"satin");Xe(i,0,.01,.035,.07,.085,.08,(s,r)=>Te(e,.9+.1*It(s*9)),(s,r,a)=>[s*(.8+.25*r*r),r,a*(1+.07*It(s*9))],"satin")}function kf(i){Cf(i,"hat")}var ni,rt,It,As,Zn,Df,Zr,Kr,Lf,Nf=Wt(()=>{sn();Yn();da();({PI:ni,sin:rt,cos:It,pow:As,abs:Zn,hypot:Df}=Math);Zr=({long:i,lop:e})=>i&&!e?.7:1;yi({id:"Bow",slot:"hat",socket:"headLeft",build(i){let{accent:e,head:t,hatK:n,skin:s}=i,r=Ye(t,-.78,.6,s(-.78,.6)+.12);r.rotation.set(-.15,-.6,.4),r.scale.setScalar(n*1.55),Uf(r,e,!0)}});yi({id:"Flower",slot:"hat",socket:"headRight",build(i){let{cream:e,accent:t,gold:n,head:s,hatK:r,skin:a}=i,o=Ye(s,.66,.68,a(.66,.68)+.13);o.rotation.set(-.45,.45,.2),o.scale.setScalar(r*1.35);let l=(c,h,u,f,m,g)=>{for(let v=0;v<c;v++){let d=Ye(o,0,0,f);d.rotation.z=v*Oe/c+m,ln(d,10,8,(p,w)=>{let _=2*p-1,A=u*As(rt(ni*Math.min(.97,.1+.87*w)),.6);return[_*A,h*w*(1-.07*(1-Zn(_))*w),.07*w-.09*w*w+.045*_*_+.012*Zn(_)-.012]},()=>[0,0,-.014],(p,w,_)=>Te(Ge(t,g,O(.1+1.2*w)),(_?.8:1)-.12*O(1-Zn(p-.5)*9)),"matte")}};for(let c of[1.9,-2.3]){let h=Ye(o,0,0,-.03);h.rotation.z=c,ln(h,8,8,(u,f)=>{let m=2*u-1;return[m*.075*rt(ni*f),.3*f,.03*Zn(m)-.08*f*f]},()=>[0,0,-.014],(u,f)=>Te(xt(5216859),1-.25*O(1-Zn(u-.5)*8)),"matte")}l(6,.22,.085,0,0,Ge(t,e,.75)),l(5,.14,.058,.035,.4,e),Xe(o,0,0,.055,.045,.045,.03,Te(n,.92),null,"felt",14);for(let c=0;c<8;c++){let h=c*Oe/8;Xe(o,.042*It(h),.042*rt(h),.072,.012,.012,.012,Ge(n,e,.35),null,"matte",6)}}});yi({id:"Crown",slot:"hat",socket:"headTop",build(i){let{cream:e,accent:t,gold:n,head:s,hatK:r,topAt:a}=i,o=r*1.3*Zr(i),l=Ye(s,0,0,.04),c=Ge(n,e,.12),h=5;l.position.y=Math.max(pa(i,0,.04,Math.min(.5,.34*o)),a(0,.04)-.1)+(i.cfg.hair==="Bare"||i.capped?0:.12),l.rotation.set(-.1,0,.05),l.scale.setScalar(o);let u=(f,m)=>.345+.13*m+.018*rt(m*16);ln(l,80,8,(f,m)=>{let g=f*Oe,v=1-2*Zn((f*h+.5)%1-.5),d=m*(.17+.19*As(v,1.5)),p=u(g,d);return[p*rt(g),d,p*It(g)]},f=>[-.03*rt(f*Oe),0,-.03*It(f*Oe)],(f,m,g)=>Te(c,g?.8:.96+.06*m),"metallic"),Hr(l,.015,.35,.35,.028,c,"metallic"),Hr(l,.115,.368,.368,.012,c,"metallic"),Xe(l,0,.08,0,.33,.15,.33,(f,m,g)=>Te(t,.62+.2*m),null,"felt");for(let f=0;f<h;f++){let m=f*Oe/h,g=u(m,.36),v=Ye(l,u(m,.17)*rt(m),.185,u(m,.17)*It(m)),d=m+ni/h;Xe(l,g*rt(m)-.012*rt(m),.37,g*It(m)-.012*It(m),.036,.036,.036,c,null,"metallic",14),v.rotation.y=m,Xe(v,0,0,0,.05,.062,.018,c,null,"metallic",16),Xe(v,0,0,.01,.036,.047,.03,f%2?xt(4175561):xt(14694236),null,"gloss",14),Xe(l,.375*rt(d),.065,.375*It(d),.022,.022,.022,Ge(e,[1,1,1],.5),null,"gloss",12)}}});yi({id:"Halo",slot:"hat",socket:"headCrown",tallFixed:.22,build(i){let{gold:e,head:t,hatK:n,topAt:s}=i,r=Ye(t,0,s(0,0)+.52,-.05),a=n*Zr(i);r.rotation.x=.16,r.scale.set(a,1,a),Hr(r,0,.5,.47,.042,xt(16774072),"emissive"),Hr(r,0,.552,.522,.013,e,"metallic",0,1.6)}});Kr=i=>.3+.13*rt(i)**2+.21*Math.max(0,It(i))**.8;yi({id:"Beanie",slot:"hat",socket:"headCrown",hidesHair:!0,furExclude:[{type:"fn",test:(i,e,t)=>e>Kr(Math.atan2(i,t))-.03}],build(i){let{cream:e,accent:t,jacket:n,fur:s,head:r,hatK:a,topAt:o,outline:l,edge:c}=i,h=1+.2*Math.max(0,a-1),u=o(0,-.1),f=.16*a,m=Ge(n,e,.16),g=Array.from({length:97},(E,b)=>{let T=Oe*(b/96-.5);return Math.max(...[-.05,.05,.15].map(C=>{let[k,y,M]=l(Kr(T)+C);return Df(rt(T)/k,It(T)/y)*c(0,Kr(T)+C,M,rt(T),0,It(T))}))}),v=(E,b,T,C)=>{let k=O(E/Oe+.5)*96,y=Math.min(95,Math.floor(k)),[M,W,K]=l(b),z=h*(1+(g[y]+(g[y+1]-g[y])*(k-y)-1)*C);return[(M*z+T)*rt(E),K+(W*z+T)*It(E)]},d=E=>Zn(rt(E*ni*26));ct(r,130,18,(E,b)=>{let T=Oe*(E-.5),C=Kr(T)+.08,k=.01+.05*rt(ni*b)**2+.025*d(E)*(1-.6*b)+.03*b,[y,M]=v(T,C+(u-C)*b,k,1-b);return[y,C+(u+f-C)*b,M]},(E,b,T,C,k)=>Te(n,(.76+.24*d(C))*(1-.2*O(1-k*7))),"knit");let p=.27,w=(E,b)=>{let T=Kr(E)-.05+p*(.5+.5*rt(b)),[C,k]=v(E,T,.08*As(.5+.5*It(b),.4),1);return[C,T,k]};ct(r,96,14,(E,b)=>w(Oe*(E-.5),Oe*b-ni),(E,b,T,C)=>Te(m,.93+.07*rt(C*Oe*48)),"rib"),ln(r,10,5,(E,b)=>{let[T,C,k]=w(.36+.2*E,.45-.9*b);return[T*1.008,C,k+.012]},()=>[-.004,0,-.03],(E,b)=>Math.min(E,1-E,b,1-b)<.12?Te(t,.72):t,"canvas");let A=Xe(r,0,u+f+.12*a,l(u)[2],.2*a,.2*a,.2*a,e,(E,b,T)=>{let C=1+.07*rt(8*E+1)*rt(8*b)*rt(8*T+2);return[E*C,b*C,T*C]});s(A,2600,"body",1.6)}});yi({id:"Party hat",slot:"hat",socket:"headTop",build(i){let{cream:e,accent:t,jacket:n,fur:s,head:r,hatK:a}=i,o=a*1.35,l=Zr(i)<1?0:-.3,c=Ye(r,l,pa(i,l,.12,Math.min(.42,.24*o))-.01,.12);c.rotation.set(-.1,0,l?.3:.06),c.scale.setScalar(o*(l?1:.85)),pr(c,64,[[.262,0],[.275,-.004],[.28,.008],...Array.from({length:25},(h,u)=>[.27*(1-u/24.6),.015+.028*u])],(h,u,f,m)=>Ge(t,e,O(.5+4*rt(u*21+m*Oe*2))),"matte"),ln(c,120,4,(h,u)=>{let f=h*Oe,m=.262+.075*u;return[m*rt(f),.03-.02*u+.022*u*rt(f*20),m*It(f)]},()=>[0,-.01,0],(h,u)=>Te(Ge(n,e,.25+.4*u),.92+.08*rt(h*Oe*20)),"matte"),s(Xe(c,0,.7,0,.08,.08,.08,e),1200,"body",1.3)}});Lf=(i,e)=>.6-.16*O(-e/(Math.hypot(i,e)+1e-6));yi({id:"Cap",slot:"hat",socket:"headCrown",hidesHair:!0,furExclude:[{type:"fn",test:(i,e,t)=>e>Lf(i,t)+.05}],build(i){let{cream:e,accent:t,jacket:n,head:s,hatK:r,outline:a,topAt:o,fit:l}=i,c=Math.max(1.07,l+.4*(r-1)),h=o(0,-.1),u=_=>O(1-Zn((_*6+.5)%1-.5)*22),f=(_,A)=>{let E=Oe*(_-.5),b=Lf(rt(E),It(E)),[T,C,k]=a(b+(h-b)*A),y=c*(1+.05*rt(ni*A)-.012*u(_))+.03*A;return[T*y*rt(E),b+(h+.13*r-b)*A,k+C*y*It(E)]};ct(s,96,20,f,(_,A,E,b,T)=>Te(n,1-.3*u(b)-.12*O(1-T*9)),"canvas"),Xe(s,0,h+.13*r,f(.5,1)[2],.075,.04,.075,t,null,"canvas",14);let m=.94,g=.6*r;ln(s,40,12,(_,A)=>{let E=2*_-1,[b,T,C]=f(.5+E*m/Oe,.02),k=A*g*As(1-E*E,.6);return[b*(1+.1*A),T+.02-.12*A*A-.17*E*E*(.35+.65*A),C-.03+k]},()=>[0,-.035,-.012],(_,A,E)=>E?Te(t,.62):Te(t,.94-.2*O(rt(A*34)*6-5)+.08*A),"canvas");let v=f(.5,.3),d=f(.5,.44),p=Ye(s,v[0],v[1],v[2]+.005);p.rotation.x=-Math.atan2(v[2]-d[2],d[1]-v[1]),p.scale.setScalar(r);let w=(_,A,E,b)=>Xe(p,_,A,0,E,b,.025,Te(e,.98),null,"felt",14);w(0,-.02,.085,.07);for(let _ of[-.105,-.037,.037,.105])w(_,.1-6*_*_,.031,.042)}});yi({id:"Top hat",slot:"hat",socket:"headCrown",hidesHair:!0,tallScale:.55,build(i){let{dark:e,accent:t,head:n,hatK:s}=i,r=s*Zr(i),a=Ye(n,0,pa(i,0,-.04,Math.min(.55,.42*r))+.02,-.04),o=Ge(e,Qt,.55);a.rotation.set(-.1,0,.06),a.scale.setScalar(r),i.furExclusions.push({type:"ellipsoid",center:a.position.toArray(),radii:[.4*r,.4,.4*r]}),pr(a,64,[[.3,-.01],[.43,-.01],[.54,-.01],[.62,-.008],[.65,0],[.665,.018],[.66,.038],[.64,.048],[.61,.042],[.54,.03],[.46,.03],[.425,.045],[.412,.08],[.4,.2],[.395,.34],[.4,.48],[.417,.62],[.437,.74],[.442,.775],[.432,.8],[.405,.81],[.3,.8],[.15,.797],[.001,.797]],(u,f,m,g,v)=>Te(o,1.05+.25*O(f)+.35*O(1-Zn(Df(u,m)-.65)*30)),"felt",(u,f,m)=>{let g=O((f-.43)/.22);return[f*(1-.17*g)*rt(u),m+g*g*(.13*rt(u)**2-.06*It(u)**2),f*It(u)]}),pr(a,64,[[.41,.05],[.424,.056],[.422,.12],[.416,.2],[.402,.208]],(u,f,m,g)=>Te(t,.9+.05*rt(g*Oe*9)),"satin");let h=Ye(a,.418*rt(.75),.13,.418*It(.75)+.01);h.rotation.y=.75,h.scale.setScalar(.46),Uf(h,t,!1)}});yi({id:"Wizard hat",slot:"hat",socket:"headCrown",hidesHair:!0,tallScale:.95,build(i){let{accent:e,cream:t,jacket:n,gold:s,head:r,hatK:a}=i,o=a*Zr(i),l=Ye(r,0,pa(i,0,-.02,Math.min(.55,.46*o))+.02,-.02);l.rotation.set(-.08,0,.05),l.scale.setScalar(o),i.furExclusions.push({type:"ellipsoid",center:l.position.toArray(),radii:[.44*o,.4,.44*o]});let c=1.5,h=(v,d)=>{let p=rt(d*26+1.4*rt(v+.6))*O(d*5-.7)*(1-d),w=.47*As(1-d,.82)*(1+.075*p);return[w*rt(v)+.34*d**3,.05+c*d-.24*d**3+.012*p,w*It(v)-.5*d*d]},u=[[.32,-.012],[.46,-.012],[.6,-.012],[.72,-.01],[.765,0],[.775,.016],[.76,.03],[.7,.032],[.6,.03],[.52,.032],[.485,.04],...Array.from({length:31},(v,d)=>[0,.05+d/30*.998])];pr(l,60,u,(v,d,p,w,_)=>{let A=O((_*41-11)/30),E=rt(A*26+1.4*rt(w*Oe+.6))*O(A*5-.7)*(1-A);return Ge(Te(n,.84+.12*E+.1*A),e,.35*A*A)},"felt",(v,d,p)=>{if(!d)return h(v,p-.05);let w=O((d-.46)/.31);return[d*(1-.24*w)*rt(v),p+w*(.1*rt(v)**2-.1*It(v)**2+.03*rt(3*v+1)),d*It(v)]}),pr(l,60,[[.004,.012],[.024,.014],[.03,.04],[.027,.075],[.008,.08]],Te(e,.92),"satin",(v,d,p)=>{let[w,_,A]=h(v,p);return[w+d*rt(v),_,A+d*It(v)]});let f=h(0,.045),m=Ye(l,0,f[1],f[2]+.04),g=v=>Math.sign(v)*As(Zn(v),.45);m.rotation.x=-.3,Tt(m,s,v=>[.09*g(It(v*Oe)),.082*g(rt(v*Oe)),0],.014,40,"metallic"),Tt(m,s,v=>[.085*(v*1.1-.05),0,.012],.01,4,"metallic");for(let v=0;v<11;v++){let d=v*2.4+.5,p=.16+.055*v,[w,_,A]=h(d,p),E=Ye(l,w,_,A);E.rotation.set(-.32,d,.6*rt(v*5),"YXZ"),E.scale.setScalar(.085-.0045*v),ct(E,20,4,(b,T)=>{let C=1-2*Zn((b*5+.5)%1-.5),k=(1-T)*(.48+.6*C);return[-k*rt(b*Oe),k*It(b*Oe),.34*rt(T*ni/2)]},Ge(s,t,.2),"felt")}}});yi({id:"Headphones",slot:"hat",socket:"headCrown",build(i){let{wear:e,beanie:t,dark:n,accent:s,cream:r,gold:a,head:o,hatK:l,clay:c,shape:h,flap:u,mousey:f,flop:m}=i,g=.16,v=u||f?.2:-.08,d=e("hat","Cap")||t?.3:.13,p=h(g)[0]+(m?.12:0),w=Te(Ge(n,Qt,.4),1.15),_=b=>{let T=v-.56*As(rt(b),.6),C=0,k=1.8;for(let y=0;y<16;y++){let M=(C+k)/2;c(M*It(b),g+M*rt(b),T)<0?C=M:k=M}return[C,T]},A=Array.from({length:41},(b,T)=>_(.12+(ni-.24)*T/40)),E=(b,T,C,k,y,M,W)=>ln(o,36,6,(K,z)=>{let Q=b+(T-b)*K,F=.12+(ni-.24)*Q,[J,L]=A[Math.round(Q*40)],P=2*z-1,q=J+d+k-.02*P*P;return[q*It(F),g+q*rt(F),L-P*C*l]},K=>{let z=.12+(ni-.24)*(b+(T-b)*K);return[-y*It(z),-y*rt(z),0]},M,W);E(0,1,.075,.035,.03,()=>w,"gloss"),E(.25,.75,.095,.005,.07,(b,T)=>Te(s,.8+.14*Zn(rt(b*ni*9))**.4),"satin");for(let b of[-1,1]){let T=Ye(o,b*(p+.05),g,v);T.scale.setScalar(l);let C=(M,W,K)=>pr(T,40,M,W,K,(z,Q,F)=>[b*F,1.12*Q*It(z),b*Q*rt(z)]);C([[.1,0],[.2,-.01],[.27,.01],[.3,.05],[.29,.09],[.25,.11]],Te(s,.72),"satin"),C([[.24,.09],[.29,.1],[.305,.13],[.3,.17],[.27,.2],[.2,.215]],w,"gloss"),C([[.205,.205],[.222,.213],[.222,.23],[.205,.238],[.19,.23]],a,"metallic"),C([[.2,.215],[.19,.235],[.14,.25],[.07,.256],[.001,.257]],s,"gloss"),C([[.075,.25],[.07,.262],[.03,.266],[.001,.267]],Ge(r,s,.15),"gloss");let[k]=A[0],y=k+d+.02;Tt(o,a,M=>[b*(p+.05+.16*l+(y*It(.12)-p-.05-.16*l)*M),g+.33*l*(1-M)+y*rt(.12)*M+.12*M,v-.09*M],.022*l,10,"metallic")}}})});function Ff(i){let{cfg:e,detail:t,spec:n,furExclusions:s,coat:r,accent:a,head:o,SY:l,sw:c,skin:h}=i,u=n.faceRig==="snout",f=n.faceRig==="beak",m=n.faceRig==="trunk",g=Xe(o,0,-.184+l,h(0,-.184+l)+n.noseZ,n.noseSize[0],n.noseSize[1],.098,e.nose==="Accent"?a:e.nose==="Pink"||n.noseDefault==="pink"&&e.nose==="Auto"?xt(16746117):xt(3153962),(z,Q,F)=>[z*(1+.42*Q),Q,F*(1+.17*Q)],"gloss",36),v=[],d=(e.noseSize||100)/100,p=null;if(n.faceRig!=="standard"&&(g.visible=!1,n.furExclude&&s&&s.push(n.furExclude)),u){let z=-.17+l,Q=Ye(o,0,z,h(0,z)-.02),F=(L,P,q)=>Te(Ge(r,qn,.55),.9+.12*q),J=(L,P,q)=>{let se=Ce=>Math.sign(Ce)*fv(dv(Ce),.55);return[se(L),se(P),se(q)]};Xe(Q,0,0,.1,.35*d*c,.28*d,.15*d,F,J,"matte",32);for(let L of[-1,1])Xe(Q,L*.12*d*c,-.005,.1+.15*d-.005,.05,.08,.03,Te(Ge(r,Qt,.5),.8),null,"matte",12)}if(f){let z=-.22+l,Q=h(0,z)-.04,F=(J,L,P)=>Te(a,.88+.16*L);Xe(o,0,z+.05,Q+.18,.56*d*c,.19*d,.62*d,F,(J,L,P)=>[J*(1+.1*P),L*(1-.3*P)-.1*P*P,P],"gloss",32);for(let J of[-1,1])Xe(o,J*.11,z+.17,Q+.5,.032,.02,.06,Te(a,.5),null,"matte",8);p=Ye(o,0,z-.1,Q-.08),Xe(p,0,-.07,.32,.5*d*c,.13*d,.56*d,(J,L,P)=>Te(a,.74+.12*L),(J,L,P)=>[J*(1+.1*P),L*(1-.3*P)+.08*P*P,P],"gloss",28)}if(m){let F=P=>.23*d*(1-.5*P/6),L=Ye(o,0,-.06+l,h(0,-.06+l)-.03);for(let P=0;P<6;P++){let q=Ye(L);P&&q.position.set(0,-.22,0),mn(q,.22,[F(P),F(P)*.92],[F(P+1),F(P+1)*.92],(se,Ce,De)=>Te(r,.9+.08*Ce/.22+.06*De),"matte",{nu:24,cap:4,mid:1}),v.push({bone:q,x:[-.5,.1,.17,.17,.05,-.12][P]}),L=q}for(let P of[-1,1])Xe(L,P*.035,-.22-.01,.01,.02,.035,.02,Qt,null,"matte",8)}let w=t>.2&&n.jawRig,_=w?ct(o,44,9,()=>[0,0,0],(z,Q,F,J,L)=>Ge(Ge(xt(9056324),xt(5510442),O(L*5)),xt(1508364),O(L*1.7-.2)),"flat"):ct(o,40,20,()=>[0,0,0],(z,Q,F,J,L)=>{let P=e.mouth==="Plain"?O((.323-L-(2*J-1)**2*.5)*30):0;return Ge(Ge(xt(6563123),Qt,L),xt(16745354),P)},"flat"),A=Sn(o,Qt,z=>[z,0,0],()=>.02,72),E=xt(16775920),b=xt(14839935),T=z=>{let Q=ct(o,z.length*6,8,()=>[0,0,0],(F,J,L,P,q)=>{let se=P*z.length%1,Ce=O(1-Math.min(se,1-se)*9);return Ge(b,Te(E,1-.14*Ce),O((q-.3)*12))},"gloss");return Q.userData.sizes=z,Q.visible=!1,Q},C=["Rabbit","Mouse"].includes(n.name),k=w?T(C?[.35,.4,.5,1.7,1.7,.5,.4,.35]:[.75,1.45,.9,1,1,.9,1.45,.75]):null,y=w&&!C?T([.9,1,1,1,1,.9]):null;n.jawRig||(_.visible=A.visible=!1);let M=e.mouth==="Blep",W=e.mouth!=="Plain"&&n.jawRig&&ct(o,w?20:24,w?16:14,()=>[0,0,0],(z,Q,F,J,L)=>{let P=w?Math.cos(J*2*hv):2*J-1;return Ge(xt(16744332),xt(13124960),O(.6*Nt(P/.14,0)*O(1.1-L)+.6*O(.6-L)))},"gloss"),K=e.mouth==="Fangs"&&n.jawRig?[-1,1].map(z=>Xe(o,0,0,0,.034,.062,.03,xt(16775920),(Q,F,J)=>[Q*(.55+.45*F),F,J*(.55+.45*F)],"gloss",12)):[];return{nose:g,trunk:v,beak:p,mouth:_,lip:A,teeth:k,lowerTeeth:y,blep:M,tongue:W,fangs:K,mouth3d:w}}var hv,Sy,fv,dv,zf=Wt(()=>{sn();Yn();({PI:hv,sin:Sy,pow:fv,abs:dv}=Math)});function pv(i,e){let t=Math.min(.9999,e)*i.length,n=t|0;return{size:i[n],at:2*(t-n)-1}}function Bf(i){let{cfg:e,spec:t,round:n,lop:s,long:r,fin:a,flop:o,mousey:l,leaf:c,fold:h,flap:u,locks:f,body:m,head:g,ears:v,eyes:d,B:p,bone:w,EX:_,EY:A,SY:E,settle:b,skin:T,nose:C,trunk:k,beak:y,mouth:M,lip:W,teeth:K,lowerTeeth:z,blep:Q,tongue:F,fangs:J,mouth3d:L}=i,P=-.416+E-(t.faceRig==="snout"?.09:0),q=d.map(()=>({lid:"",brow:""})),se="",Ce="";function De(U,H,j,te=mf){let xe=i.life;xe?.step(U,H);let _e=xe?.on?xe.breath:H*2.21;for(let[fe,{eye:ue,gaze:ye,eyeMat:Me,upperLidMat:Le,lowerLidMat:V,lashes:ve,eyelid:re,brow:ge,side:Ee}]of d.entries()){let Ue=Ee<0?"Left":"Right",Be=Et=>U[Et+Ue]||0,qe=Be("mouthSmile"),et=Be("browOuterUp")+(xe?.brow||0),Fe=Be("browDown"),je=Be("eyeWide"),_t=U.browInnerUp||0,Ft=O(Be("eyeSquint")+.8*Be("cheekSquint"));if(Me){let Et=_*Ee,Yt=A+.015*qe;ue.position.set(Et,Yt,T(Et,Yt)-.01),b(ue),ue.rotation.set(-.03,Ee*.42,-Ee*.3*p("fEyeTilt")),ue.scale.setScalar(e.eyeSize/100),ue.visible=!0,ye.rotation.y=-Ee*.36+(Be("eyeLookOut")-Be("eyeLookIn"))*Ee*.34,ye.rotation.x=-(Be("eyeLookUp")-Be("eyeLookDown"))*.28,xe?.on&&(ye.rotation.y+=.34*xe.gazeX,ye.rotation.x-=.28*xe.gazeY);let jt=Be("eyeBlink"),$t=O(qe*Ft*1.6),Bn=O(_t-Be("browOuterUp"))*O(1.4*Be("mouthFrown")),Bt=O(1.2*jt+(.3-.2*$t)*Ft+.22*Fe+.2*Bn-.22*je),Gt=O(Math.max(.2*qe+.42*Ft,3*Bt-2)),xn=-.12-.42*$t,vn=-.32+1.14*$t,He=Ee*(.42*Fe-.4*Bn)*(1-Bt),vt=Le.uniforms.uEdge.value.set(1.18+.12*je+(xn-1.18)*Bt,-.2+(vn+.2)*Bt,He),R=V.uniforms.uEdge.value.set(-1.4+(xn+1.4)*Gt,.2+(vn-.2)*Gt,0);Le.uniforms.uLidClose.value=Bt,V.uniforms.uLidClose.value=Gt,Me.uniforms.uTopEdge.value.copy(vt),Me.uniforms.uBotEdge.value.copy(R),ye.updateMatrix(),Me.uniforms.uGaze.value.setFromMatrix4(ye.matrix),ve&&(ve.rotation.x=-(vt.x+.88*vt.y+.48*Ee*vt.z)),Me.uniforms.uLidTop.value=Bt,Me.uniforms.uLidBot.value=Gt,Me.uniforms.uPupilScale.value=1+.12*je-.06*Ft}else{let Et=O(Be("eyeBlink")*1.25+.36*Ft+.1*qe),Yt=_*Ee+.072*Ee*(Be("eyeLookOut")-Be("eyeLookIn")),jt=A+.062*(Be("eyeLookUp")-Be("eyeLookDown"))+.034*qe;if(ue.position.set(Yt,jt,T(Yt,jt)+t.eyeDepthPad),b(ue),ue.rotation.y=Ee*.47,ue.rotation.x=-.042,ue.rotation.z=-Ee*.3*p("fEyeTilt"),ue.scale.set(1+.074*je,Math.max(.023,1-Et+.28*je),.56-.26*Et),ue.scale.multiplyScalar(e.eyeSize/100),ue.visible=Et<.86,re.visible=Et>=.86,re.visible){let $t=Yt.toFixed(4)+","+jt.toFixed(4);$t!==q[fe].lid&&(q[fe].lid=$t,re.update(Bn=>{let Bt=Yt+(Bn-.5)*.365,Gt=jt+.065*wn(Bn*mr)-.048;return[Bt,Gt,T(Bt,Gt)+t.lidDepthPad]}))}}let zt=`${et.toFixed(4)},${_t.toFixed(4)},${Fe.toFixed(4)},${qe.toFixed(4)}`;zt!==q[fe].brow&&(q[fe].brow=zt,ge.update(Et=>{let Yt=Ee*(_-.178+Et*.324),jt=A+.377+.068*wn(Et*mr)-.022*Et+.124*et+.095*_t-.085*Fe+.07*(Et-.5)*(et+Fe*3.4-_t*2.8)-.034*qe;return[Yt,jt,T(Yt,jt)+.02]}));let Ht=-Ee*((n||l?.3:o?-.34:c?1:h?.5:u?.1:s?2.5:r?.21:a?.84:e.ears==="Wolf"?.29:.413)+.36*Be("mouthFrown")+.17*Fe-.104*et+.033*j*wn(2.7*H+fe)+.16*Be("eyeBlink"));i.earBase?.[fe]&&(i.earBase[fe].x=xe?xe.ears[fe].x:0,i.earBase[fe].z=Ht+(xe?xe.ears[fe].z:0)),i.springs?(v[fe].rotation.z=Ht,v[fe].rotation.x=0):(v[fe].rotation.z=Ht+te.x*i.flex,v[fe].rotation.x=te.y*i.flex)}if(!i.springs)for(let{o:fe,z:ue,x:ye,k:Me}of f)fe.rotation.z=ue+te.x*Me,fe.rotation.x=ye+te.y*Me;let he=U.mouthSmileLeft||0,oe=U.mouthSmileRight||0,ce=(he+oe)*.5,I=O((U.mouthPucker||0)+.65*(U.mouthFunnel||0)),be=O(1.24*(U.jawOpen||0)-.5*(U.mouthClose||0)),le=.9*(1+.3*w.mouthW)*(.251+.164*ce-.112*I-.058*be+.042*((U.mouthStretchLeft||0)+(U.mouthStretchRight||0))),de=O(.024+be*.369+ce*.098+I*.054,.025,.387),N=.076*((U.jawRight||0)-(U.jawLeft||0))+.064*((U.mouthRight||0)-(U.mouthLeft||0)),ee=U.mouthFrownLeft||0,Z=U.mouthFrownRight||0,S=U.mouthUpperUpLeft||0,x=U.mouthUpperUpRight||0,D=(fe,ue,ye)=>[P+.042*ce+.033*be+.047*ye,.012+.147*fe-.173*ue-.055*I-.054*be-.047*ye],B=D(he,ee,S),X=D(oe,Z,x);function Y(fe,ue,ye){let Me=fe*2-1,Le=Me*le+N,V=ma(Math.max(0,1-Me*Me)),[ve,re]=Me<0?B:X,ge=ve+re*Me*Me+.078*I*V+(ue-1)*de*V;return[Le,ge,Se(Le,ge)+ye]}let pe=t.jawRig?be*.26:0,me=-.34+E;function Se(fe,ue){let ye=T(fe,ue);if(!pe||!L)return ye;for(let Me=0;Me<4;Me++){let Le=ue+(ye-.22)*pe,V=O((-.4-Le+E)/.12)*O((.58-Math.abs(fe))/.32)*O((Le+.98)/.24);if(!V)break;let ve=Math.cos(pe*V),re=wn(pe*V),ge=me+(ue-me)*ve+(ye-.22)*re;ye=.22+(ge-me)*re+(T(fe,ge)-.22)*ve}return ye}function ke(){let fe=.16+.75*de,ue=Y(.5,.5,0),ye=V=>{let ve=new Map;return re=>ve.get(re)||(ve.set(re,V(re)),ve.get(re))},Me=ye(V=>Y(.5+.5*Math.cos(V*Oe),wn(V*Oe)>0?1:0,-.012));M.reshape((V,ve)=>{let[re,ge,Ee]=Me(V),Ue=ma(1-ve**4),Be=(1+.16*wn(mr*Math.min(1,ve*2)))*Ue,qe=(1-.3*ve)*Ue,et=ve*(2-ve);return[ue[0]+(re-ue[0])*qe,ue[1]+(ge-ue[1])*Be,Ee+(ue[2]-.05-Ee)*et-fe*ve]});let Le=(V,ve,re,ge,Ee,Ue)=>{let Be=ye(qe=>Y(.5+re*(qe-.5),ve,-Ue));V.reshape((qe,et)=>{let Fe=pv(V.userData.sizes,qe),[je,_t,Ft]=Be(qe),zt=O((et-.3)/.7),Ht=Ee*(Fe.size===1.45?.8+.65*(1-Math.abs(Fe.at))**.8:Fe.size*(1-.22*Math.abs(Fe.at)**4)),Et=et<.3?ge*et/.3:ge+Ht*wn(zt*mr/2),Yt=zt?.02*wn(mr*Math.min(.95,.25+zt*.75))*(1-.5*Fe.at**4):.012;return[je,_t+(ve?-Et:Et),Ft+Yt]})};K&&Le(K,1,.72,.004,Math.min(.062,de*.3),.04),z&&de>.24&&Le(z,0,.4,0,.03,.055)}function we(){let fe=O(Math.max(U.tongueOut||0,Q?.6:0));if(!L)return Ie(fe);if(F.visible=t.jawRig&&de>.055,!F.visible)return;let ue=fe>0?wn(H*3.1)*j:0,ye=`${Ae}|${fe.toFixed(4)},${ue.toFixed(3)}`;if(ye===Ce)return;Ce=ye;let[Me,Le,V]=Y(.5,0,0),ve=Math.min(le*.58,.19),re=Math.min(.05,.16*de),ge=[[Le+.25*de,V-.16-.6*de],[Le+.62*de,V-.12-.3*de],[Le+.42*de,V-.1],[Le+.16*de+.01,V-.075]],Ee=[ge[0],ge[1],[Le+.17+re,V+.17],[Le-.27-.04*ue,V+.09]],Ue=ge.map((Be,qe)=>Be.map((et,Fe)=>et+(Ee[qe][Fe]-et)*Math.min(1,fe*1.6)));F.reshape((Be,qe)=>{let et=1-qe,Fe=[et*et*et,3*et*et*qe,3*et*qe*qe,qe*qe*qe],je=[et*et,2*et*qe,qe*qe],_t=Fe.reduce((Gt,xn,vn)=>Gt+xn*Ue[vn][0],0),Ft=Fe.reduce((Gt,xn,vn)=>Gt+xn*Ue[vn][1],0),zt=je.reduce((Gt,xn,vn)=>Gt+xn*(Ue[vn+1][0]-Ue[vn][0]),0),Ht=je.reduce((Gt,xn,vn)=>Gt+xn*(Ue[vn+1][1]-Ue[vn][1]),0),Et=Math.hypot(zt,Ht)||1,Yt=Be*Oe,jt=Math.cos(Yt),$t=wn(Yt),Bn=ma(Math.max(0,1-qe**7)),Bt=re*Bn*($t>0?$t*(1-.3*Nt(jt/.22,0)):.7*$t);return[Me+ve*(.86+.14*wn(mr*qe))*Bn*jt+.05*ue*fe*qe*qe,_t+Bt*Ht/Et,Ft-Bt*zt/Et]})}function Ie(fe){let ue=Y(.5,0,0),ye=Y(.5,1,0)[1]-ue[1];if(F.visible=ye>.045||fe>.05,!F.visible)return;let Me=Math.min(le*(.5+.12*fe),.17),Le=ue[1]+ye*.62,V=ue[1]+.012+.16*ye*(1-fe)-fe*.2;F.reshape((ve,re)=>{let ge=2*ve-1,Ee=ue[0]+ge*Me*ma(Math.max(0,1-re**3))*(1-.12*re),Ue=Y(O(.5+(Ee-ue[0])/(2*le)),0,0)[1],Be=Math.max(Le+(V-Le)*re,Ue+.006-fe*.3);return[Ee,Be,T(Ee,Be)+.018+(.03+.03*fe)*(1-ge*ge)+.03*fe*re]})}let Ae=`${le.toFixed(4)},${de.toFixed(4)},${ce.toFixed(4)},${I.toFixed(4)},${be.toFixed(4)},${N.toFixed(4)},${he.toFixed(4)},${oe.toFixed(4)},${ee.toFixed(4)},${Z.toFixed(4)},${S.toFixed(4)},${x.toFixed(4)}`;if(st.uJawPivotY.value=me,st.uCoatFx.value=i.coatFx||0,st.uJaw.value.set(pe,t.jawRig?N*.65:0,ce,U.cheekPuff||0),st.uMouth.value.set(N,P+.042*ce+.033*be+.066*I,le,t.jawRig?de:0),st.uLip.value.set(...B,...X),st.uLipArch.value=.078*I,Ae!==se){se=Ae,L?ke():M.reshape((ue,ye)=>Y(ue,ye,.012));let fe=L&&de>.055;W.update(ue=>Y(.5+.5*Math.cos(ue*Oe),fe&&wn(ue*Oe)<0?0:1,L?.004+.022*be:.016),ue=>{let ye=wn(ue*Oe);return fe?.016+.005*ye:.022*(.04+.96*Math.abs(ye)**.44)})}L&&(M.visible=t.jawRig&&de>.055),K&&(K.visible=M.visible&&de>.09),z&&(z.visible=M.visible&&de>.24),F&&we();for(let[fe,ue]of J.entries()){let ye=Y(fe?.72:.28,1,-.012);ue.position.set(ye[0],ye[1]-.05,ye[2]),b(ue),ue.visible=de>.07}y&&(y.rotation.x=.5*be+.06*ce);for(let[fe,ue]of k.entries())ue.targetX=ue.x+.05*j*wn(H*1.7-fe*.6),ue.bone.rotation.x=i.springs?ue.targetX:ue.targetX+.3*te.y*(fe+1)/k.length;C.scale.x=t.noseSize[0]*(e.noseSize||100)/100*(1+.085*(U.noseSneerLeft||0)),m.position.y=.016*j*wn(_e),g.position.y=.95*(g.scale.y-1)+.025*j*wn(_e-.4),i.full&&i.stand(H,j,te),i.springs?.step(H,j,te),i.skeleton?.update()}return{face:De}}var mr,wn,ma,Of=Wt(()=>{sn();Yn();({PI:mr,sin:wn,sqrt:ma}=Math)});function Vf(i){let e=[],t=new Pt,n=new Pt,s=new Pt,r=!1;return{get count(){return e.length},get bound(){return r},bones:e,add(a,o){return e.push({slot:a,obj:o,bindInv:new Pt}),a},captureBind(){i.updateMatrixWorld(!0),t.copy(i.matrixWorld).invert();for(let a of e)n.multiplyMatrices(t,a.obj.matrixWorld),a.bindInv.copy(n).invert();r=!0,Gh()},update(){if(r){i.updateMatrixWorld(!0),t.copy(i.matrixWorld).invert();for(let a of e)s.multiplyMatrices(t,a.obj.matrixWorld).multiply(a.bindInv),Hh(a.slot,s)}}}}function mv(i,e,t,n){let s=new Map;for(let[c,h]of i)h>1e-5&&s.set(c,(s.get(c)||0)+h);let r=[...s.entries()].sort((c,h)=>h[1]-c[1]).slice(0,4),a=r.reduce((c,[,h])=>c+h,0)||1,o=n*4,l=0;for(let c=0;c<4;c++)if(c<r.length){e[o+c]=r[c][0];let h=c<r.length-1?Math.round(r[c][1]/a*255):Math.max(0,255-l);t[o+c]=h,l+=h}else e[o+c]=0,t[o+c]=0}function Jr(i,e,t,n,s="matte",{doubleSide:r=!1}={}){let a=e.length-1,o=t+1,l=o*(a+1),c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*3),f=new Uint8Array(l*4),m=new Uint8Array(l*4),g=[],v=0,d=0;for(let De=0;De<=a;De++){let U=e[De],[H,j,te]=U.c,[xe,_e,he]=U.right||[1,0,0],[oe,ce,I]=U.fwd||[0,0,1],be=U.rx,le=U.rz,de=U.v??De/a;for(let N=0;N<=t;N++){let ee=N/t,Z=ee*Oe,S=Math.sin(Z)*be,x=Math.cos(Z)*le,D=H+xe*S+oe*x,B=j+_e*S+ce*x,X=te+he*S+I*x;c[v]=D,c[v+1]=B,c[v+2]=X;let Y=typeof n=="function"?n(D,B,X,ee,de,De):n;h[v]=Y[0],h[v+1]=Y[1],h[v+2]=Y[2],mv(U.weights,f,m,d),v+=3,d++}}u.set(h);let p=a>>1,w=e[p],_=e[Math.min(a,p+1)],[A,E,b]=w.right||[1,0,0],[T,C,k]=w.fwd||[0,0,1],y=_.c[0]-w.c[0],M=_.c[1]-w.c[1],W=_.c[2]-w.c[2],K=E*W-b*M,z=b*y-A*W,Q=A*M-E*y,F=K*T+z*C+Q*k<0;for(let De=0;De<a;De++)for(let U=0;U<t;U++){let H=De*o+U,j=H+o;F?g.push(H,j,H+1,j,j+1,H+1):g.push(H,H+1,j,j,H+1,j+1)}let J=new tn;J.setIndex(g),J.setAttribute("position",new yt(c,3)),J.setAttribute("color",new yt(u,3)),J.setAttribute("aSkinIdx",new yt(f,4,!1)),J.setAttribute("aSkinW",new yt(m,4,!0)),J.computeVertexNormals();let L=J.attributes.normal.array;for(let De=0;De<=a;De++){let U=De*o*3,H=U+t*3;for(let j=0;j<3;j++)L[U+j]=L[H+j]=(L[U+j]+L[H+j])*.5}let q={knit:[1,.075,.062],rib:[2,.05,.05],fleece:[3,.06,.06],jersey:[4,.024,.024],denim:[5,.03,.03],canvas:[6,.036,.036],satin:[7,.018,.018],felt:[8,.06,.06]}[s],se=q?"cloth":s;if(q){let De=new Float32Array(l*2),U=new Float32Array(l*3),H=new Float32Array(a+1),j=new Float32Array(a+1),te=1e-6;for(let _e=0;_e<=a;_e++){let he=0;for(let oe=0;oe<t;oe++){let ce=(_e*o+oe)*3,I=ce+3;he+=Math.hypot(c[I]-c[ce],c[I+1]-c[ce+1],c[I+2]-c[ce+2])}H[_e]=he,te=Math.max(te,he)}for(let _e=1;_e<=a;_e++){let he=0;for(let oe=0;oe<o;oe++){let ce=((_e-1)*o+oe)*3,I=ce+o*3;he+=Math.hypot(c[I]-c[ce],c[I+1]-c[ce+1],c[I+2]-c[ce+2])}j[_e]=j[_e-1]+he/o}let xe=Math.max(1,Math.round(te/q[1]));for(let _e=0;_e<=a;_e++){let he=O((H[_e]/te-.25)/.45),oe=he*he*(3-2*he);for(let ce=0;ce<o;ce++){let I=_e*o+ce;De[I*2]=ce/t*xe,De[I*2+1]=j[_e]/q[2],U[I*3]=q[0],U[I*3+1]=oe}}J.setAttribute("uv",new yt(De,2)),J.setAttribute("aFab",new yt(U,3))}let Ce=new Ot(J,hr(se,r,!0));return Ce.frustumCulled=!1,Ce.userData={base:h,finish:se,skinned:!0,closed:!r},i.add(Ce),Ce}var Ln,ii,ga=Wt(()=>{Wn();sn();Yn();Ln={PELVIS:1,CHEST:2,L_ARM:3,L_FORE:4,L_HAND:5,R_ARM:6,R_FORE:7,R_HAND:8,L_THIGH:9,L_SHIN:10,R_THIGH:11,R_SHIN:12,TAIL:13},ii=(i,e,t)=>{let n=O((t-i)/(e-i));return n*n*(3-2*n)}});function Hf({cfg:i,wear:e,accent:t,cream:n,gold:s,body:r},{strap:a,onTorso:o,psiAt:l,girth:c}){let h=e("back","Cape")?-1.32:i.outfit==="Hoodie"?-1.06:-.9,u=Ye(r,0,-1.74,h),f=Te(t,.85),m=Te(t,.58),g=Te(Ge(t,n,.55),.92),v=.62,d=.64,p=.32,w=(C,k,y=0)=>va(xa(C)**3.2+xa(k)**3.2+xa(y)**3.2,-1/3.2),_=(C,k,y)=>[C,k,y].map(M=>M*w(C,k,y)),A=(C,k,y=1)=>{let M=y*va(1-xa(C)**3.2,.3125)*w(Ui(k),gr(k));return[v*y*C,d*M*Ui(k),p*M*gr(k)]};Xe(u,0,0,0,v,d,p,(C,k,y)=>Te(f,.93+.09*k),_,"canvas",36),Tt(u,g,C=>{let k=Ui(C*Oe),y=gr(C*Oe),M=.95*w(k,y);return[v*M*k,d*M*y,-.8*p]},.022,64,"satin");let E=(C,k)=>{let y=1.94*(C-.5);return A(y,.9+(2.45-.4*y*y)*k,1.07)};ln(u,28,18,E,(C,k)=>E(C,k).map(y=>-.05*y),(C,k,y)=>Te(f,y?.6:1.08-.1*k),"canvas"),Tt(u,g,C=>E(C,1),.02,40,"satin");let b=Ye(u,0,-.27,-p-.02),T=(C,k)=>{let y=2*C-1;return[.36*y,.16-k*(.17-.07*y*y),-.06-.075*gv(O(k*3))*(1-.35*y**4)]};Xe(b,0,0,0,.35,.2,.12,(C,k)=>Te(f,.86+.08*k),_,"canvas",24),ln(b,18,8,T,()=>[0,0,.03],(C,k,y)=>Te(f,y?.6:1.02),"canvas"),Tt(b,g,C=>T(C,1),.015,24,"satin"),Xe(b,0,.03,-.145,.04,.04,.022,s,null,"metallic",12),Tt(u,m,C=>[.17*gr(Gc*C),d*1.02+.15*Ui(Gc*C),.02],.035,24,"canvas",8);for(let C of[-1,1]){Xe(u,C*v*.98,-.32,.02,.11,.2,.2,Te(f,.78),_,"canvas",18);let k=L=>A(C*.3,2.05+1.25*L,1.1);ln(u,6,14,(L,P)=>{let[q,se,Ce]=k(P);return[q+.09*(L-.5),se,Ce]},()=>[0,0,.02],()=>m,"satin");let[y,M,W]=k(.72);Tt(u,s,L=>{let[P,q]=_(gr(L*Oe),Ui(L*Oe),0);return[y+.07*P,M+.055*q,W-.02]},.014,32,"metallic");let K=l(.6,-1.5,1),z=l(.7,-1.82),Q=(L,P,q,se)=>[C*(.55+.13*L*L),K+(z-K)*L,P,q,se];a(L=>Q(L,.095,.035,.05),(L,P,q,se)=>Te(f,.8+.12*Ui(Oe*se)),"canvas",36,16);let F=o(C*.68,z,.09),J=Math.atan2(F[0],F[2]+.07);Tt(r,m,L=>{let P=F[1]-.36*L,[q,se,Ce]=c(P),De=J+(C*2.5-J)*L;return[(q+.03)*Ui(De),P,Ce+(se+.03)*gr(De)]},.028,36,"satin"),Xe(r,F[0],F[1],F[2],.075,.055,.035,s,_,"metallic",14)}}function Gf({wear:i,locks:e,physique:t,accent:n,cream:s,body:r}){let a=i("back","Backpack"),o=a?.5:.28,l=i("back","Cape")?-1.02:a?-.82:-.72,c=Te(s,.97),h=Te(Ge(n,s,.25),.95),u=[[12,.72,1.02,.135,.028,.1],[10,.46,.56,.12,.06,.45],[8,.25,.27,.105,.1,1]];for(let f of[-1,1]){let m=Ye(r,...t.at([f*o,-1.55,l])),g=Ye(m);m.rotation.set(.12,f*.45,0),m.scale.setScalar(.5+.7*t.at([1,-1.55,0])[0]),e.push({o:m,x:.12,y:f*.45,z:0,k:.3,kind:"wing",parent:"body",side:f});let v=d=>[f*(1.2*d-.15*d*d),-.12+1.5*d-.92*d*d,0];u.forEach(([d,p,w,_,A,E])=>{for(let b=0;b<d;b++){let T=b/(d-1),C=p+(w-p)*Ui(T*1.9),k=Ye(g,...v(.06+.92*T));k.position.z=.012*(b%2?1:-1),k.rotation.z=f*(-.12+1.42*va(T,1.25)),Xe(k,0,-C/2,0,_,C/2+.05,A,(y,M)=>{let W=Ge(h,c,O((.75-M)*.9-E));return Te(W,1-.13*Nt(y/.25,0)-.12*O(M))},(y,M,W)=>[y*(.86-.3*M)+f*.35*C*(M*M-1)/2,M,W+.05*M*M/A],"felt",12)}}),Tt(g,h,d=>v(d),d=>.125*va(Ui(Gc*d),.4),26,"felt",12)}}var Gc,Ui,gr,va,gv,xa,Wf=Wt(()=>{sn();Yn();({PI:Gc,sin:Ui,cos:gr,pow:va,sqrt:gv,abs:xa}=Math)});function Xf(i){let{cfg:e,wear:t,locks:n,pelt:s,coat:r,dark:a,cream:o,accent:l,jacket:c,gold:h,slacks:u,fur:f,root:m,body:g,skeleton:v,physique:d}=i,p=[];v&&(v.add(Ln.PELVIS,g),v.add(Ln.CHEST,g));let w=e.outfit,_=w==="Hoodie",A=w==="Fur",E=w==="Jumper",b=w==="Jacket",T=w==="Dungarees",C=A?"matte":_?"fleece":E?"knit":b?"satin":"jersey",k=A?r:c,y=b?l:k,M=b?Te(o,.95):Te(k,.84),W=Xe(g,0,-1.12,-.1,.5,.62,.46,(N,ee,Z)=>Te(Ge(r,o,O(Z*4+.7)*O(2-Xt(N)*2)),.86-.12*ee),null,s,32);f(W,3200,"body");let K=(N,ee)=>{let Z=O(1.1-(N/.56)**2-((ee+2.05)/.98)**2),S=O(Z*1.7);return S*S*(3-2*S)},z=N=>.95-.27*N+.09*Nt((N-.42)/.34,0),Q=_||E||w==="Tee"?1:0,F=(N,ee,Z)=>{let S=Math.atan2(N,Z),x=O((.15-ee)/.75);return 1+Q*(.02*x*ot(9*S+5*ee)+.013*x*ot(17*S-9*ee+1)+.022*Nt((Xt(N)-.72)/.24,(ee-.25)/.4)*ot(26*(ee+.55*Xt(N))))},J=(N,ee,Z)=>Z>.1&&Xt(N)<.19&&ee<.86,P=Xe(g,0,-1.908,-.07,.981,.996,.65,(N,ee,Z)=>{let S=.99-(_?.51:.2)*Nt(N/.7,(ee-.64)/.226)-(_?.156:0)*Nt((Xt(N)-.374)/.062,(ee-.32)/.35),x=Te(k,S);return E&&(x=Te(Ge(k,l,O((.1-Xt(ee-.4))*30)),S*(.93+.07*ot(Math.atan2(N,Z)*28)))),b&&J(N,ee,Z)&&(x=Te(o,.85*S)),T&&ee<-.5&&(x=Te(u,.92+.08*ee)),A?Ge(x,o,K(N*.981,-1.908+.996*ee)*O(Z*3)):x},(N,ee,Z)=>{let S=F(N,ee,Z);return[N*z(ee)*S,ee,Z*S]},b?[C,(N,ee,Z)=>J(N,ee,Z)?"jersey":"satin"]:T?["jersey",(N,ee,Z)=>ee<-.5?"denim":"jersey"]:C,72);A&&f(P,14e3,"body");let q=[.28,.34].map(N=>N*d.limb),se=[.25,.3].map(N=>N*d.limb),Ce=[.22,.27].map(N=>N*d.limb),De=(N,ee,Z,S)=>[ee[0]+(Z[0]-ee[0])*N/S,ee[1]+(Z[1]-ee[1])*N/S];for(let N of[-1,1]){let ee=Ye(g),Z=Ye(ee),[S,x,D]=d.at([N*.84,-1.52,-.06]);ee.position.set(S,x,D),Z.position.set(0,-.8,0);let B=Ye(Z),X;if(v){let ye=v.add(N<0?Ln.L_ARM:Ln.R_ARM,ee),Me=v.add(N<0?Ln.L_FORE:Ln.R_FORE,Z);X=Ye(g,...d.at([.8*N,-1.44,-.08]));let Le=[],V=[[.2,.03,.05],[.18,.11,.16],[.14,.165,.23],[.08,.21,.28],[0,.243,.315],[-.1,.263,.33],[-.22,.27,.33],[-.36,.266,.32],[-.48,.262,.314],[-.56,.26,.312],[-.63,.259,.31],[-.69,.259,.311],[-.75,.262,.314],[-.8,.264,.316],[-.85,.261,.313],[-.91,.256,.307],[-.97,.25,.3],[-1.04,.244,.293],[-1.12,.238,.286],[-1.24,.231,.279],[-1.36,.225,.274],[-1.48,.22,.27],[-1.56,.18,.22]],ve=[];V.forEach((ge,Ee)=>{let Ue=V[Ee-1],Be=Ue?Math.ceil((Ue[0]-ge[0])/.035):1;for(let qe=1;qe<=Be;qe++)ve.push(Ue?Ge(Ue,ge,qe/Be):ge)});for(let ge=ve.length-1;ge>=0;ge--){let[Ee,Ue,Be]=ve[ge],qe=O((Ee- -.44)/(-1.16- -.44)),et=.5-.5*Lt(hn*qe),Fe=ii(-.08,.26,Ee)*.28,je=1-Fe,_t=je*(1-et),Ft=je*et,zt=.34*ii(-.3,.24,Ee),Ht=A?0:.03*Nt((Ee+.82)/.22,0)+.055*Nt((Ee+1.33)/.14,0),Et=1+Ht*ot(Ee*40+2*ot(Ee*9));Le.push({c:[S-N*zt,x+Ee,D],right:[1,A?0:.18*N*Nt((Ee+.82)/.3,0),0],rx:Ue*Et*d.limb,rz:Be*Et*d.limb,v:(Ee+1.56)/1.85,weights:[[Ln.CHEST,Fe],[ye,_t],[Me,Ft]]})}let re=Jr(m,Le,28,(ge,Ee,Ue)=>{let Be=ge-S,qe=Ee-x,et=O((.8+qe)*4)*O(-qe*4);return Te(y,.94+.22*Be*N*et+.04*ii(-.2,.26,qe))},A?s:C);A&&f(re,4600,"body")}else{X=Xe(g,.8*N,-1.44,-.08,.3,.25,.36,(re,ge,Ee)=>Te(y,.9+.1*ge),null,C,28),X.rotation.z=N*.55;let ye=(re,ge,Ee)=>Te(y,.94+.28*re*N*O((.8+ge)*4)),Me=(re,ge,Ee)=>Te(y,.94+.28*re*N*O(-ge*4)),Le=mn(ee,.8,q,se,ye,C),V=mn(Z,.7,se,Ce,Me,C),ve=Xe(Z,0,0,0,se[0]*1.04,xr(se[0]*se[1])*1.04,se[1]*1.04,Te(y,.94),null,C,20);A&&(f(X,1e3,"body"),f(Le,1800,"body"),f(V,1500,"body"),f(ve,500,"body"))}let Y=Ye(B,0,-.68,0);Y.scale.setScalar((.6+.75*d.limb)*(e.pawSize||100)/100);let pe=Xe(Y,0,-.16,.02,.24,.24,.21,(ye,Me,Le)=>Ge(r,o,O(Le*1.6-.2)),null,s,24);Xe(Y,0,-.17,.21,.12,.1,.045,qn,null,"matte",12),A||es(Z,-.72,-.5,ye=>De(-ye,se,Ce,.7),M,_||E||b?"rib":C,b?.1:.07);let me=[[.15,-.29,.13],[0,-.33,.15],[-.15,-.29,.12],[.19,-.12,.12]].map(([ye,Me,Le],V)=>{let ve=Ye(Y,N*ye,Me,V===3?.07:.03),re=Ye(ve,0,-Le,0),ge=(qe,et,Fe)=>Ge(r,o,O(Fe*16-.2)),Ee={nu:14,cap:4,mid:1},Ue=mn(ve,Le,[.092,.092],[.09,.09],ge,s,Ee),Be=mn(re,.1,[.09,.09],[.094,.094],ge,s,Ee);return Xe(re,0,-.1,.077,.055,.062,.035,qn,null,"matte",10),f(Ue,300,"body",.3),f(Be,340,"body",.3),{knuckle:ve,middle:re,bend:.4}});if(f(pe,3200,"body",2.6),p.push({s:N,cap:X,arm:ee,elbow:Z,hand:B,digits:me,spread:0,capY:X.position.y,armY:ee.position.y,capZ:X.rotation.z,collar:null}),!_)continue;let Se=Tt(g,(ye,Me,Le,V,ve)=>Te(c,.98-.22*O(-(Me+1.2)*2.2)-.2*O(.12-ve)*6),ye=>{let Me=-.2+3.45*ye,Le=O(Lt(Me))**2;return[N*.5*ot(Me),-1.2-.17*Le+.03*N*Le,-.09+.56*Lt(Me)]},ye=>.185*(.5+.5*ii(0,.3,ye)),40,"fleece",18);if(p.at(-1).collar=Se,p.at(-1).collarY=Se.position.y,N>0&&!t("back","Cape")){let ye=Xe(g,0,-1.36,-.4,.64,.44,.28,(Me,Le,V)=>Te(c,.8-.2*Le+.06*V-.1*O((.05-Xt(Me))*30)*O(.5-Le)),(Me,Le,V)=>[Me*(1-.4*O(-Le)),Le,V],"fleece",40);ye.rotation.x=.25}let ke=N*.348,we=-1.348,Ie=.663;Xe(g,ke,we,Ie-.016,.084,.087,.034,xt(2699348)),Xe(g,ke,we,Ie,.067,.069,.031,xt(16759387),null,"metallic"),Xe(g,ke,we,Ie+.02,.044,.045,.022,Qt);let Ae=Ye(g,ke,we,Ie),fe=ye=>[.016*N*ot(ye*5),-ye*(N>0?.44:.54),.044-.246*ye+.119*ye*ye];Sn(Ae,o,fe,()=>.031);let ue=fe(1);Xe(Ae,...ue,.041,.069,.042,xt(16759120),null,"metallic"),n.push({o:Ae,z:0,x:0,k:.35,kind:"cord",parent:"body",side:N})}let U=(N,ee,Z=0)=>{let S=xr(1-N*N),x=S*ot(ee),D=S*Lt(ee),B=Math.hypot(N/.981,x/.996,D/.65)||1;return[.981*N*z(x)+Z*N/.981/B,-1.908+.996*x+Z*x/.996/B,-.07+.65*D+Z*D/.65/B]},H=(N,ee,Z=0)=>{let S=xr(1-N*N),x=Math.asin(O((ee+1.908)/.996/S,-1,1));return Z?hn-x:x},j=(N,ee)=>{let Z=O((ee+.07)/.65,-.98,.98),S=0,x=1;for(let Y=0;Y<26;Y++){let pe=(S+x)/2,me=N/(.981*z(pe));me*me+pe*pe+Z*Z<1?S=pe:x=pe}let D=(S+x)/2,B=N/(.981*z(D)),X=Math.hypot(B/.981,D/.996,Z/.65)||1;return[-1.908+.996*D,B/.981/X,D/.996/X,Z/.65/X]},te=(N,ee,Z,S,x="rib",D=0)=>ct(g,64,6,(B,X)=>{let Y=D+(Oe-2*D)*B,pe=N+(ee-N)*X*(1-.45*Lt(Y)**2),me=.5*pe*ot(Y),Se=-.1+.46*pe*Lt(Y),[ke,we,Ie,Ae]=j(me,Se),fe=Z*(.5+.5*Dn(ot(hn*X),.5));return[me+we*fe,ke+Ie*fe,Se+Ae*fe]},S,x),xe=(N,ee,Z,S,x,D,B)=>{let X=Y=>Math.sign(Y)*Dn(Xt(Y),1/x);return ct(g,72,14,(Y,pe)=>{let me=Y*Oe,Se=pe*Oe+hn,ke=Z*X(Lt(Se));return[(.5*N+ke)*ot(me),ee+S*X(ot(Se)),-.1+(.46*N+ke)*Lt(me)]},D,B)},_e=(N,ee,Z,S=20,x=12,D=g)=>ct(D,x,S,(B,X)=>{let[Y,pe,me,Se,ke]=N(X),we=B*Oe;return U(Y+me*Lt(we),pe,ke+Se*ot(we))},ee,Z),he=N=>{let ee=O((N+1.908)/.996,-.98,.98),Z=xr(1-ee*ee);return[.981*Z*z(ee),.65*Z,-.07]},oe=N=>-Math.atan2(ot(N)/.996,Lt(N)/.65),ce=b?Te(o,.95):Te(k,.8);if(!A&&!_&&(w==="Tee"&&te(.98,1.12,.035,Te(l,.92),"jersey"),E&&te(.98,1.36,.065,ce),b&&(te(.98,1.1,.03,Te(o,.9),"jersey"),te(.98,1.32,.085,ce,"rib",.22))),(E||b)&&es(g,-2.66,-2.4,he,ce,"rib",b?.11:.08),_){let N=D=>{let B=he(D);return[Math.max(B[0],.9),Math.max(B[1],.68),-.07]};es(g,-2.74,-2.44,N,Te(k,.86),"rib",.05);let ee=N(-2.46),Z=he(-2.3).map(D=>D*.95);ct(g,48,4,(D,B)=>{let X=Y=>ee[Y]+.03+(Z[Y]-ee[Y]-.03)*B;return[X(0)*ot(D*Oe),-2.46+.16*B,-.07+X(1)*Lt(D*Oe)]},Te(k,.86),C);let S=D=>.27+.2*ii(.1,.62,D),x=(D,B,X)=>{let Y=(2*D-1)*S(B),pe=-1.98-.45*B;return U(Y,H(Y,pe),X)};ct(g,28,14,(D,B)=>x(D,B,.05+.02*ot(hn*D)-.05*Dn(Xt(2*D-1),10)*(B>.65?1:.4)),(D,B,X,Y,pe)=>Te(k,.98-.16*O((.08-pe)*14)-.2*O((Xt(2*Y-1)-.9)*10)),"fleece");for(let D of[-1,1])Tt(g,Te(k,.6),B=>x(.5+D*.485,.04+.6*B,.066),.012,20,"cloth",5);Tt(g,Te(k,.86),D=>x(.03+.94*D,.05,.068),.01,24,"cloth",5)}if(b){let ee=Te(Qt,1.1);for(let S of[-1,1]){ct(g,14,26,(D,B)=>{let X=S*(.085+.47500000000000003*D),Y=-1.26-1.27*B;return U(X,H(X,Y),.034*O((.56-Xt(X))/.16))},(D,B,X,Y,pe)=>Te(k,.8+.2*O(Y*7)),"satin"),ct(g,3,26,(D,B)=>{let X=S*(.07300000000000001+.04*D),Y=-1.26-1.27*B;return U(X,H(X,Y),.04)},ee,"satin"),Tt(g,h,D=>{let B=S*.093,X=-1.27-1.25*D;return U(B,H(B,X),.046)},.011,26,"gloss",5);let x=D=>{let B=S*(.3+.2*D),X=-1.78-.12*D;return U(B,H(B,X),.046)};Tt(g,Te(k,.55),x,.012,8,"satin",5)}let Z=U(-.085-.01,H(.085,-1.33),.06);Xe(g,Z[0],Z[1]-.04,Z[2],.03,.06,.016,h,null,"gloss",10)}if(T){let N=Te(u,1.06),ee=Ge(u,o,.6),Z=-1.42,S=-2.46,x=.36;es(g,-2.6,-2.3,he,N,"denim",.12),ct(g,20,34,(B,X)=>{let Y=Z+(S-Z)*X,pe=O((.1-X)/.1),me=(2*B-1)*(x-.08*(1-xr(Math.max(0,1-pe*pe))));return U(me,H(me,Y),.034)},(B,X,Y,pe,me)=>Te(N,.98-.08*O((Xt(2*pe-1)-.85)*7)-.05*O((.06-me)*30)),"denim");let D=(B,X,Y,pe,me)=>{let Se=[[B,Y],[X,Y],[X,pe],[B,pe],[B,Y]];return ke=>{let we=ke*4,Ie=Math.min(3,we|0),Ae=we-Ie,[fe,ue]=[Se[Ie],Se[Ie+1]],ye=fe[0]+(ue[0]-fe[0])*Ae,Me=fe[1]+(ue[1]-fe[1])*Ae;return U(ye,H(ye,Me),me)}};ct(g,10,8,(B,X)=>{let Y=-.17+.34*B,pe=-1.98+.34*X;return U(Y,H(Y,pe),.044)},Te(N,.93),"denim"),Tt(g,ee,D(-.17,.17,-1.98,-1.64,.052),.008,56,"matte",5),Tt(g,ee,B=>{let X=-.28+.56*B;return U(X,H(X,Z-.07),.04)},.008,16,"matte",5);for(let B of[-1,1]){let X=H(.3,Z-.04),Y=H(.34,-2.38,1);_e(Se=>[B*(.3+.3*ot(hn*Dn(Se,.85))),X+(Y-X)*Se,.062,.014,.047],Te(u,1.18),"denim",30);let pe=U(B*.3,H(.3,Z-.05),.082),me=U(B*.34,H(.34,-2.36,1),.082);for(let Se of[pe,me])Xe(g,Se[0],Se[1],Se[2],.055,.055,.03,h,null,"gloss",12)}}let I=A?.05:0,be=t("neck","Scarf")?.2:0,le=t("neck","Tie")||t("neck","Bow tie")||t("neck","Pendant"),de=H(0,-1.25-be);if(t("neck","Collar")){let N=_?-.98:-1.06,ee=Te(l,.85),Z=(x,D,B)=>[(.555+B)*ot(x),N+D,-.1+(.51+B)*Lt(x)];xe(1.1,N,.035,.085,3,(x,D)=>Te(ee,Xt(D-N)>.07?.72:1),"gloss"),ln(g,20,6,(x,D)=>Z(-.55-.8*x,.066*(1-2*D)*xr(Math.max(0,1-Dn(x,14))),.058),()=>[0,0,-.02],()=>Te(ee,1.12),"gloss");for(let x of[-1.05,-1.17,-1.29])Xe(g,...Z(x,0,.056),.015,.015,.012,Qt,null,"matte",8);let S=(x,D)=>B=>{let X=Lt(B*Oe),Y=ot(B*Oe);return Z(x+D*Math.sign(X)*Dn(Xt(X),.35),.105*Math.sign(Y)*Dn(Xt(Y),.35),.07)};if(Tt(g,h,S(-.6,.15),.018,48,"metallic"),Tt(g,h,S(-.92,.04),.012,40,"metallic"),Tt(g,h,x=>Z(-.46-.3*x,0,.088),.012,8,"metallic"),!le){let x=H(0,-1.36),D=Ye(g,...U(0,x,.07+I));D.rotation.x=oe(x),Tt(g,h,X=>[.042*ot(X*Oe),N-.1+.05*Lt(X*Oe),.475],.011,24,"metallic"),Xe(D,0,0,0,.125,.125,.02,h,(X,Y,pe)=>[X,Y,Math.sign(pe)*Dn(Xt(pe),.3)],"metallic",28),Tt(D,Te(h,.8),X=>[.12*ot(X*Oe),.12*Lt(X*Oe),.012],.014,36,"metallic");let B=(X,Y,pe,me)=>Xe(D,X,Y,.018,pe,me,.012,Te(h,.35),null,"matte",10);B(0,-.03,.042,.034);for(let X of[-.052,-.018,.018,.052])B(X,.034-8*X*X,.014,.02)}}if(t("neck","Bow tie")){_||xe(1.06,-1.12,.03,.05,2,Te(l,.75),"satin");let N=Ye(g,...U(0,de,.09+I));N.rotation.x=oe(de);for(let ee of[-1,1])for(let[Z,S,x,D]of[[.4,.19,0,1],[.45,.16,-.05,.72]])ct(N,36,14,(B,X)=>{let Y=B*Oe,pe=.06+(S-.06)*Dn(X,.7),me=.02+.07*ot(hn*Dn(X,.8)),Se=1+.4*ot(5*hn*ot(Y))*(1-X);return[ee*(.03+Z*X-.05*X*Lt(Y)**2),pe*ot(Y)-.03*X,x+me*Lt(Y)*Se]},(B,X,Y,pe,me)=>Te(l,D*(.68+.32*O(me*2.2))*(1-.16*(1-me)*Lt(5*Oe*ot(pe*Oe)))),"satin");Xe(N,0,0,.035,.085,.105,.085,(ee,Z)=>Te(l,.86-.1*Lt(ee*14+Z*3)),(ee,Z,S)=>[ee*(1-.2*(1-Z*Z)),Z,S],"satin",18)}if(t("neck","Tie")){let N=Te(o,.97);if(!_){xe(1.06,-1.07,.02,.1,2,N,"canvas");for(let x of[-1,1])ln(g,36,8,(D,B)=>{let X=x*(hn-(hn-.08)*D),Y=O(-Lt(X)),pe=1.17-.14*Y+.2*B*(1-.9*Y),me=.5*pe*ot(X),Se=-.1+.46*pe*Lt(X),[ke,we,Ie,Ae]=j(me,Se),fe=[.56*ot(X),-.96,-.1+.52*Lt(X)],ue=[me+.05*we,ke+.05*Ie,Se+.05*Ae],ye=U(x*.3,H(.3,-1.46),.06+I),Me=ii(.62,1,D),Le=.03*ot(hn*B);return fe.map((V,ve)=>V+(ue[ve]+(ye[ve]-ue[ve])*Me-V)*B+Le*[ot(X),.4,Lt(X)][ve])},()=>[0,-.02,-.01],(D,B)=>Te(N,B>.86||D>.97?.88:1),"canvas")}let ee=Ye(g,...U(0,de,.08+I)),Z=-1.3-be,S=x=>Ge(l,Te(o,.92),O(ot(x)*9-6));ee.rotation.x=oe(de),Xe(ee,0,.01,0,.135,.115,.085,(x,D)=>Te(S(D*5+x*3+1),.86),(x,D,B)=>[Math.sign(x)*Dn(Xt(x),.75)*(.8+.25*D),Math.sign(D)*Dn(Xt(D),.8),B],"satin",22),ct(g,24,64,(x,D)=>{let B=.062+.1*ii(0,.75,D),X=D>.86?1-(D-.86)/.14:1,Y=x*Oe,pe=Lt(Y),me=Z-D,Se=.022*O(1-D*5)*(1-Xt(pe));return U(B*X*pe,H(0,me),.05+I+.025*D+.016*ot(Y)+.016*X*(1-pe*pe)-Se)},(x,D,B,X,Y)=>Te(S(Y*40+Lt(X*Oe)*3),.8+.2*O(Y*7)),"satin")}if(t("neck","Pendant")){let ee=H(0,-1.63-.3*be);ua(g,h,x=>{let D=Lt(x*Oe),B=.7*D,X=1-Dn(Xt(D),1.5),Y=x<.5?ee:2.55;return U(B,hn/2+(Y-hn/2)*X,.03+I)},.024,84);let Z=Ye(g,...U(0,ee,.05+I)),S=(x,D,B)=>[x*(1-.45*Math.max(0,D)),D,B];Z.rotation.x=oe(ee),Tt(Z,h,x=>[0,.01+.045*Lt(x*Oe),.035*ot(x*Oe)],.013,20,"metallic"),Xe(Z,0,-.17,0,.115,.145,.035,h,S,"metallic",24),Xe(Z,0,-.17,.022,.088,.115,.05,l,S,"gloss",20);for(let x of[.7,2.44,3.84,5.58])Xe(Z,.092*Lt(x),-.175+.118*ot(x),.03,.018,.018,.022,h,null,"metallic",8)}if(t("neck","Bandana")){let N=S=>.8+.2*ot(S*7+1.5*ot(S*2));xe(1.12,-1.13,.065,.075,1,(S,x,D,B,X)=>Te(l,.86+.14*ot(X*Oe*3+B*40)),"jersey");let ee=(S,x)=>{let D=2*S-1,B=D*.66*(1-x),X=-1.17-.86*x-.05*(1-D*D)*(1-x);return U(B,H(B,X),.06+I+.05*x*(1-x)+.018*ot(D*11)*(1-x)*O(x*5))};ln(g,44,18,ee,()=>[0,0,-.018],(S,x)=>Te(l,N(2*S)*.1+.88+.08*ot((2*S-1)*11+1)*(1-x)),"jersey");let Z=(S,x,D)=>{let B=ee(S,x);return[B[0],B[1]+D*.3,B[2]+D]};Tt(g,o,S=>{let x=.9*(1-Xt(2*S-1)),D=.045/(1-x);return Z(S<.5?D:1-D,x,.004)},.011,60,"cloth",5);for(let[S,x]of[[.27,.12],[.5,.14],[.73,.12],[.36,.33],[.64,.33],[.5,.52]])Xe(g,...Z(S,x,0),.03,.03,.012,o,null,"matte",12);Xe(g,0,-1.13,-.71,.1,.085,.075,Te(l,.82),null,"jersey",14);for(let S of[-1,1])ln(g,8,8,(x,D)=>[S*(.04+.24*D)+(x-.5)*(.05+.16*D),-1.15-.27*D+S*(x-.5)*.12*D,-.74-.05*ot(hn*D)+.02*ot(x*9)],()=>[0,0,.018],(x,D)=>Te(l,.8+.16*D),"jersey")}if(t("neck","Scarf")){let N=B=>Ge(l,o,O(ot(B)*5-2.4));xe(1.24,-1.2,.13,.125,1.15,(B,X,Y,pe)=>N(pe*Oe*9),"knit"),xe(1.12,-1.03,.11,.11,1.15,(B,X,Y,pe)=>N(pe*Oe*9+2),"knit");let Z=U(-.3,H(.3,-1.36),.17);Xe(g,...Z,.17,.16,.13,(B,X)=>N(X*3+B+1),null,"knit",18);let S=Ye(g,...Z),x=Ye(S,-Z[0],-Z[1],-Z[2]);n.push({o:S,z:0,x:0,k:.25,kind:"scarf",parent:"body",side:-1});let D=-1.42;for(let[B,X,Y]of[[.72,.16,.06],[.95,-.1,.11]]){let pe=(me,Se,ke=0)=>{let we=-.3+X*Se+.03*ot(hn*Se)+me*(.09+.05*Se),Ie=D-B*Se;return U(we,H(Xt(we),Ie),Y+.05*Se*Se+ke)};ct(x,20,30,(me,Se)=>{let ke=Lt(me*Oe),we=ot(me*Oe);return pe(Math.sign(ke)*Dn(Xt(ke),.6),Se,.035*Math.sign(we)*Dn(Xt(we),.6))},(me,Se,ke,we,Ie)=>N(Ie*B*26),"knit");for(let me=0;me<8;me++)Tt(x,me%2?o:l,Se=>pe((me/3.5-1)*(.92+.1*Se),.985+.15*Se/B,0),Se=>.02*(1-.35*Se),5,"matte",6)}}if(t("back","Backpack")&&Hf(i,{strap:_e,onTorso:U,psiAt:H,girth:he}),t("back","Wings")&&Gf(i),t("back","Cape")){let ee=Ye(g,0,-1.2,-.1),Z=Ye(ee,0,1.2,.1);n.push({o:ee,z:0,x:0,k:.18,kind:"cape",parent:"body"});let S=pe=>{let me=2.5*pe;return[.66*ot(me),-1.24-.1*O(-Lt(me)),-.1-.56*Lt(me)]},x=(pe,me)=>{let Se=ii(0,.2,me),ke=O((me-.2)/.8),[we,Ie,Ae]=S(pe),fe=ot(pe*14.5)+.35*ot(pe*31+1),ue=ke*(1.2-.2*ke),ye=pe*(1+.72*ue)+.03*ue*ot(pe*14.5+1.5),Me=-1.44-.1*pe*pe+(-3.8+1.44)*ke*(1-.1*pe*pe)+.03*ue*fe,Le=-.82+.26*pe*pe*(1+ue)-.3*ue-.085*(.25+ue)*fe;return[we+(ye-we)*Se,Ie+(Me-Ie)*Se+.1*ot(hn*Se)*Xt(pe),Ae+(Le-Ae)*Se]},D=ln(Z,120,44,(pe,me)=>x(2*pe-1,me),()=>[0,0,.03],(pe,me,Se)=>{let ke=2*pe-1;return Se?Te(Ge(c,a,.35),.8):Ge(Te(l,.9+.1*O(me*3)*ot(ke*14.5)),Te(h,.9),O((.012-Xt(me-.955))*200))},"satin");i.cutCape=(pe,me)=>{let Se=D.geometry,ke=Se.attributes.position.array,we=Ae=>Math.hypot(ke[3*Ae],ke[3*Ae+1]-pe)>me,Ie=[];for(let Ae=0;Ae<Se.index.count;Ae+=3){let fe=[0,1,2].map(ue=>Se.index.array[Ae+ue]);fe.some(we)&&Ie.push(...fe)}Se.setIndex(Ie),Tt(Z,Te(l,.72),Ae=>{let fe=Ae*Oe,ue=me*ot(fe),ye=.2+.8*(pe+me*Lt(fe)+1.44)/(-3.8+1.44),Me=(ye-.2)/.8;return x(ue/(1+.72*Me*(1.2-.2*Me)),ye)},.06,48,"satin",10)},Tt(Z,Te(l,.8),pe=>S(2*pe-1),.055,48,"satin",10);let[B,X,Y]=S(1);Tt(Z,h,pe=>[B*(1-2*pe),X-.07*ot(hn*pe),Y+.06+.07*ot(hn*pe)],.02,20,"metallic",6);for(let pe of[-1,1])Xe(Z,pe*B,X,Y+.04,.085,.085,.05,h,null,"metallic",14)}return{joints:p,bare:A,dungs:T,belly:K}}var hn,ot,Lt,Dn,xr,Xt,zy,qf=Wt(()=>{sn();Yn();ga();Wf();({PI:hn,sin:ot,cos:Lt,pow:Dn,sqrt:xr,abs:Xt,exp:zy}=Math)});function Zf(i){let{cfg:e,wear:t,spec:n,round:s,lop:r,long:a,flop:o,mousey:l,flap:c,pelt:h,coat:u,dark:f,cream:m,accent:g,slacks:v,fur:d,root:p,body:w,head:_,B:A,hatK:E,joints:b,bare:T,dungs:C,belly:k,skeleton:y,physique:M}=i,W=null,K=null,z=e.figure!=="Bust",Q=C?"Trousers":e.bottom,F=Q==="Trousers",J=Q==="Shorts",L=Q==="Skirt",P=F||J||L,q=[],se=[],Ce=-4.9,De=.42*M.hips,U=.92,H=.86,j=.3,te=null,xe=null;if(z){let vt=Xe(w,0,-2.7,-.06,.88,.68,.66,P?(Re,Ve,We)=>Te(v,.94+.06*Ve):(Re,Ve,We)=>T?Ge(u,m,k(Re*.88,-2.7+.68*Ve)*O(We*3)):u,(Re,Ve,We)=>[Re*(1-.1*Ve-.12*O(Ve)),Ve,We*(1-.2*O(Ve))],P?"denim":h,32);if(P||(T||(vt.userData.bare=(Re,Ve)=>Ve>(e.outfit==="Hoodie"?0:.3)),d(vt,9e3,"body")),L){let Re=ft=>M.hips*(1+.3*Kf(ft,1.2)),Ve=ft=>M.hips*(.76+.3*Kf(ft,1.2)),We=K=Ye(w,0,0,-.06),Je=[],ut=(ft,at)=>{let Qe=ft*Oe,Ze=1+.035*at*wt(Qe*14);return[Re(at)*Ze*wt(Qe),-2.45-1.15*at,Ve(at)*Ze*Yf(Qe)]};W=ct(We,56,20,ut,(ft,at,Qe,Ze,ht)=>ht>.93?Te(g,.9):Te(v,.97-.1*ht+.06*wt(Ze*Oe*14)),"denim");let Mt="";W.drape=ft=>{let at=ft.map(([Qe,Ze])=>`${Qe.x.toFixed(3)},${Qe.y.toFixed(3)},${Ze.x.toFixed(3)},${Ze.y.toFixed(3)},${Ze.z.toFixed(3)}`).join("|");at!==Mt&&(Mt=at,W.reshape((Qe,Ze)=>{let ht=ut(Qe,Ze),mt=O(Ze*3.5);if(mt>0)for(let[Dt,Ne]of ft){let nt=ht[0]-Dt.x,tt=ht[1]-Dt.y,it=ht[2]-.06-Dt.z,pt=(Ne.x-Dt.x)*1.25,lt=(Ne.y-Dt.y)*1.25,gt=(Ne.z-Dt.z)*1.25,St=O((nt*pt+tt*lt+it*gt)/(pt*pt+lt*lt+gt*gt)),fn=nt-pt*St,Ut=tt-lt*St,Kt=it-gt*St,Zt=Math.hypot(fn,Ut,Kt),Un=.74;if(Zt<Un&&Zt>1e-4){let ri=(Un-Zt)*mt/Zt;ht[0]+=fn*ri,ht[1]+=Ut*ri*.5,ht[2]+=Kt*ri}}return ht}))},es(We,-2.56,-2.4,ft=>{let at=O((-2.45-ft)/1.15);return[Re(at),Ve(at)]},Te(v,.8),"rib",.07)}for(let Re of[-1,1]){let Ve=Ye(p),We=Ye(p),Je=Ye(p),ut=(.3+.7*M.limb)*(e.thigh||100)/100,Mt=(e.footSize||100)/100;Je.scale.setScalar(Mt);let ft=.6+.4*ut,at=[.44*ut,.48*ut],Qe=[.35*ft,.38*ft],Ze=[.27*ft,.29*ft],ht=(Ut,Kt)=>n.tailStripes&&t("pattern","Stripes")?O(wt((Ut+Kt)*13)*3-1.3):0,mt=(Ut,Kt,Zt)=>Te(Ge(u,f,ht(Kt,0)),.95+.14*Ut*Re),Dt=(Ut,Kt,Zt)=>Te(v,.95+.14*Ut*Re),Ne=(Ut,Kt,Zt)=>Te(v,.97+.1*Ut*Re),nt=(Ut,Kt,Zt)=>Ge(Ge(u,f,ht(Kt,1.1)),m,O(-(Kt+.4)/.56*2.4-1.1)),tt=J?-.43:L?-.7:-1e9,it=-.8,pt=(Ut,Kt,Zt,Un,ri,Rs,Bi,dn,yn,$n,Oi=.07)=>es(Ut,Kt,Zt,_i=>{let Ps=-_i/Rs,Is=Bi*(1+dn*(1-O((_i-yn)/.55))**2);return[(Un[0]+(ri[0]-Un[0])*Ps)*Is,(Un[1]+(ri[1]-Un[1])*Ps)*Is]},$n,"denim",Oi),lt,gt,St=1.09;if(y){Ve.position.set(Re*De,-2.9,-.04),We.position.set(Re*De,-2.9-U,-.04);let Ut=y.add(Re<0?Ln.L_THIGH:Ln.R_THIGH,Ve),Kt=y.add(Re<0?Ln.L_SHIN:Ln.R_SHIN,We),Zt=Re*De,Un=-2.9,ri=-.04,Rs=dn=>{if(dn>=0)return[at[0]*(1-.15*O(dn/.3)),at[1]*(1-.15*O(dn/.3))];if(dn>=-U){let $n=-dn/U;return[at[0]+(Qe[0]-at[0])*$n,at[1]+(Qe[1]-at[1])*$n]}let yn=O((-dn-U)/.8);return[Qe[0]+(Ze[0]-Qe[0])*yn,Qe[1]+(Ze[1]-Qe[1])*yn]},Bi=(dn,yn,$n,Oi,_i,Ps,Is=!1)=>{let ru=[];for(let Ca=0;Ca<=26;Ca++){let ou=Ca/26,Sr=yn+(dn-yn)*ou,[Bd,Od]=Rs(Sr),au=Oi?Oi(Sr):1,Vd=O((Sr- -.6)/(-1.24- -.6)),lu=.5-.5*Yf(Ts*Vd),cu=ii(-.18,.24,Sr)*.28,uu=1-cu;ru.push({c:[Zt,Un+Sr,ri],rx:Bd*$n*au,rz:Od*$n*au,v:ou,weights:[[Ln.PELVIS,cu],[Ut,uu*(1-lu)],[Kt,uu*lu]]})}return Jr(p,ru,26,_i,Ps,{doubleSide:Is})};if(F){let dn=-U+it;Bi(.22,dn,St,yn=>1+.16*(1-O((yn-dn)/.55))**2,(yn,$n)=>Te(v,.95+.12*(yn-Zt)*Re-.04*O(-($n-Un)/1.8)),"denim",!0),pt(We,it,it+.17,Qe,Ze,.8,St,.22,it,Te(v,.86)),gt=mn(We,.8,Qe,Ze,nt,h,{hi:it+.04})}else{(J||L)&&(mn(Ve,U,at,Qe,L?($n,Oi,_i)=>Te(v,.97-.1*O(-(Oi+.4)/.64*2)):Dt,"denim",{k:L?1.02:St,lo:tt,flare:L?.25:.06}),J&&(pt(Ve,tt,tt+.14,at,Qe,U,St,.06,tt,Te(v,.86)),pt(Ve,tt+.045,tt+.075,at,Qe,U,St,.06,tt,Te(g,.9),.04)));let dn=J||L?tt+.04:.22,yn=($n,Oi)=>{let _i=Oi-Un,Ps=ii(-U+.05,-U-.15,_i),Is=Te(Ge(u,f,ht(_i,0)),.95+.12*($n-Zt)*Re),su=Ge(Ge(u,f,ht(_i+U,1.1)),m,O(-(_i+U+.4)/.56*2.4-1.1));return Ge(Is,su,Ps)};lt=Bi(dn,-U-.8,1,null,yn,h),gt=null}}else F||J||L?(mn(Ve,U,at,Qe,L?(Ut,Kt,Zt)=>Te(v,.97-.1*O(-(Kt+.4)/.64*2)):Dt,"denim",{k:L?1.02:St,lo:tt,flare:L?.25:J?.06:0}),J&&(pt(Ve,tt,tt+.14,at,Qe,U,St,.06,tt,Te(v,.86)),pt(Ve,tt+.045,tt+.075,at,Qe,U,St,.06,tt,Te(g,.9),.04)),(J||L)&&(lt=mn(Ve,U,at,Qe,mt,h,{hi:tt+.04}))):lt=mn(Ve,U,at,Qe,mt,h),F?(mn(We,.8,Qe,Ze,Ne,"denim",{k:St,lo:it,flare:.22}),pt(We,it,it+.17,Qe,Ze,.8,St,.22,it,Te(v,.86)),gt=mn(We,.8,Qe,Ze,nt,h,{hi:it+.04})):gt=mn(We,.8,Qe,Ze,nt,h);let fn=Xe(Je,0,-.1,.2,.38,.23,.56,(Ut,Kt,Zt)=>Ge(m,u,O(-Zt*2.5+.2)),(Ut,Kt,Zt)=>[Ut*(1+.25*Zt),Kt*(1-.2*Zt),Zt],h,28);for(let[Ut,Kt]of[[-.25,.66],[0,.74],[.25,.66]])d(Xe(Je,Ut,-.14,Kt,.14,.14,.17,m,null,h,14),420,"body",2.6);y?(lt&&d(lt,J?3e3:L?2200:4800,"body"),gt&&d(gt,500,"body")):(lt&&d(lt,J?1300:L?0:2800,"body"),gt&&d(gt,F?500:2200,"body")),d(fn,2600,"body",1.7),q.push({s:Re,thigh:Ve,shin:We,foot:Je,at:new $(Re*(De+.08),Ce+j,.02),from:new $,to:new $,step:-1,yaw:Re*.22})}let R={Bushy:{n:6,side:.52,len:.35,r:[.24,.34,.42,.42,.34,.2],lift:.2,curl:.18,tip:n.tailTip==="cream"?m:n.tailTip==="dark"?f:g},Long:{n:9,side:.42,len:.24,r:[.13,.125,.12,.12,.115,.11,.11,.1,.09],lift:.15,curl:.2,tip:u},Puff:{n:1,len:.2,r:[.3],lift:.4,curl:0,tip:m},Stub:{n:1,len:.16,r:[.24],lift:.2,curl:0,tip:u},Dragon:{n:8,side:.3,len:.3,r:[.34,.31,.27,.23,.19,.15,.11,.07],lift:-.5,curl:.1,tip:g},None:{n:0,r:[]},Curly:{n:9,len:.15,r:[.11,.1,.09,.085,.08,.075,.07,.065,.055],lift:.1,curl:.5,tip:u},Thin:{n:9,side:.42,len:.27,r:[.1,.09,.085,.08,.075,.07,.065,.06,.05],lift:-.35,curl:.2,tip:qn,skin:Ge(qn,u,.25)}};te=e.tail&&e.tail!=="Auto"?e.tail:n.tail;let G={...R[te]};n.tailTip==="dark"&&(!e.tail||e.tail==="Auto")&&(G.tip=f);let ne=(e.tailFluff||100)/100;G.n>1&&(G.len*=(e.tailLength||100)/100,G.curl+=.16*A("tailCurl"));let ae=G.n>1&&i.cutCape,ie=ae?Math.ceil(.75/G.len):0,Pe=xe=Ye(w,...M.at([0,-2.78,-.5])),ze=G.r.map(Re=>Re*(.7+.3*ne)),Ke=Re=>Re?Re<G.n?(ze[Re-1]+ze[Re])/2:ze[Re-1]*.55:ze[0]*.9;if(ae&&i.cutCape(-2.9,Math.max(...ze)+.06),y&&G.n>1){let Re=[];for(let tt=0;tt<G.n;tt++){let it=Ye(Pe);tt&&it.position.set(0,0,-G.len);let pt=tt?tt<ie?0:G.curl:ae?0:G.lift,lt=tt>=ie&&tt<ie+3&&G.side||0;it.rotation.set(pt,lt,0),Re.push(y.add(Ln.TAIL+tt,it)),se.push({bone:it,x:pt,y:lt}),Pe=it}p.updateMatrixWorld(!0);let Ve=new Pt().copy(p.matrixWorld).invert(),We=[],Je=new $;for(let tt=0;tt<=G.n;tt++){let it=se[Math.min(tt,G.n-1)].bone;Je.set(0,0,tt===G.n?-G.len:0).applyMatrix4(it.matrixWorld).applyMatrix4(Ve),We.push(Je.clone())}let ut=4,Mt=G.n*ut,ft=[],at=G.n,Qe=G.tip!==u,Ze=new $(1,0,0),ht=new $,mt=new $,Dt=new $,Ne=0;for(let tt=0;tt<at;tt++)Ne+=Math.ceil((2600*ze[tt]+500)*(.6+.4*ne)*.8);for(let tt=0;tt<=Mt;tt++){let it=tt/ut,pt=Math.min(at-1,it|0),lt=it-pt,gt=We[pt],St=We[pt+1],fn=gt.x+(St.x-gt.x)*lt,Ut=gt.y+(St.y-gt.y)*lt,Kt=gt.z+(St.z-gt.z)*lt,Zt=Ke(pt),Un=Ke(pt+1),ri=tt===Mt?Math.max(.025,Un*.25):Zt+(Un-Zt)*lt;Dt.subVectors(St,gt).normalize(),mt.crossVectors(Ze,Dt).normalize(),ht.crossVectors(Dt,mt);let Rs=O(it-.5,0,at-1),Bi=Rs|0,dn=Math.min(at-1,Bi+1),yn=Rs-Bi;ft.push({c:[fn,Ut,Kt],right:ht.toArray(),fwd:mt.toArray(),rx:ri,rz:ri,v:it/at,weights:[[Re[Bi],1-yn],[Re[dn],yn]]})}let nt=Jr(p,ft,22,(tt,it,pt,lt,gt)=>{let St=gt*at,fn=u;if(G.skin)fn=G.skin;else if(Qe){let Ut=O((St-(at-2.5))/1.5);fn=Ge(u,G.tip,Ut*Ut*(3-2*Ut))}return n.tailStripes&&t("pattern","Stripes")&&(fn=Ge(fn,f,O(wt(St*G.len*14)*3-1.3))),fn},G.skin?"matte":h);G.skin||d(nt,Math.min(18e3,Ne),"tail",ne)}else for(let Re=0;Re<G.n;Re++){let Ve=Ye(Pe),We=ze[Re];Re&&Ve.position.set(0,0,-G.len);let Je=Math.ceil((2600*We+500)*(.6+.4*ne)),ut=G.n;if(ut===1)d(Xe(Ve,0,0,-G.len/2,We,We,Math.max(We,G.len*1.05),G.tip,null,h,18),Je,"body",ne);else{let Mt=Ye(Ve),ft=Ke(Re),at=Ke(Re+1),Qe=G.tip!==u;Mt.rotation.x=Ts/2;let Ze=n.tailStripes&&t("pattern","Stripes")&&G.n>1?(Ne,nt)=>Ge(Ne,f,O(wt((Re-nt/G.len)*G.len*14)*3-1.3)):null,ht=G.skin||(Qe?(Ne,nt)=>{let tt=O((Re-nt/G.len-(ut-2.5))/1.5);return Ge(u,G.tip,tt*tt*(3-2*tt))}:u),mt=Ze?(Ne,nt)=>Ze(typeof ht=="function"?ht(Ne,nt):ht,nt):ht,Dt=mn(Mt,G.len,[ft,ft],[at,at],mt,G.skin?"matte":h,{nu:20,cap:4,mid:1});G.skin||d(Dt,Math.ceil(Je*.8),"body",ne)}se.push({bone:Ve,x:Re?G.curl:G.lift}),Pe=Ve}}let _e=null;if(z){let He=new Yo(4.6,48);He.rotateX(-Ts/2),_e=new Ot(He,Jh()),_e.position.y=Ce+.012,_e.layers.set(2),_e.userData.soft=!0,_e.frustumCulled=!1,_e.renderOrder=-1,p.add(_e)}let he=new $,oe=new $,ce=new $,I=new $,be=new $,le=new Vt,de=new $(0,-1,0),N=0,ee=4,Z=new $,S=new $,x=new Rn,D=new Pt,B=[new $(-De,-2.9,-.04),new $(De,-2.9,-.04)],X=[[B[0],new $],[B[1],new $]];for(let He of b)He.palm=He.raise=0;let Y={motion:"Idle",tracked:!1,gesture:"Auto",quick:""},pe={},me=new $,Se=new $,ke=new $,we=new $,Ie=new $,Ae=new $,fe=new $,ue=new Vt,ye=new Vt,Me=new $,Le=new Vt,V=new Vt,ve=new $,re=.8,ge=.86;function Ee(He,vt,R,G,ne,ae,ie,Pe){let ze=(He.x-vt)/ne,Ke=(He.y-R)/ae,Re=(He.z-G)/ie;if(ze*ze+Ke*Ke+Re*Re>=1)return!1;He.x*Pe<.28&&He.z<G+ie*.75&&(ze+=Pe*.45,Re+=.55),ya(ze*ze+Ke*Ke+Re*Re)<1e-5&&(ze=Pe,Ke=0,Re=.5);let Je=1/(ya(ze*ze+Ke*Ke+Re*Re)||1);return He.set(vt+ze*Je*ne,R+Ke*Je*ae,G+Re*Je*ie),!0}let Ue=.98*M.width,Be=.68*M.depth;function qe(He,vt,R){let G=Ee(He,0,-1.91,-.07,Ue+R,.96+R*.6,Be+R,vt),ne=M.head,ae=Ee(He,0,.05,.06,1.02*ne+R,.98*ne+R*.6,.96*ne+R,vt);return G||ae}function et(He,vt){Ie.subVectors(vt,He.arm.position);let R=O(Ie.length(),.25,re+ge-.01);Ie.normalize();let G=(re*re+R*R-ge*ge)/(2*R),ne=ya(Math.max(0,re*re-G*G)),ae=O((vt.y+1.5)/1.4);be.set(He.s*(.8+.25*ae),-.5+.25*ae,-.7+.45*ae),be.addScaledVector(Ie,-be.dot(Ie)).normalize(),Se.copy(He.arm.position).addScaledVector(Ie,G).addScaledVector(be,ne),me.copy(He.arm.position).addScaledVector(Ie,R)}let Fe={Relaxed:[.3,.36,.42,.3,.2],Open:[0,0,0,0,1],Fist:[1,1,1,.9,0],Peace:[0,0,1,1,.9],"Thumbs up":[1,1,1,0,0],Point:[0,1,1,.95,0]};function je(He,vt,R,G){let ne=.03*G*wt(R*1.3);return He==="Cheer"?[vt*1.6,.08+.12*wt(R*9),.42]:vt<0?null:He==="Wave"?[1.86+.26*wt(R*7),-.5+.06*wt(R*14),.45]:He==="Thumbs up"?[1,-1.15+ne,1.15]:He==="Peace"||He==="Point"?[1.78,-.68+ne,.6]:null}function _t(He,vt,R,G){let ne=O((ve.set(0,-1,0).applyQuaternion(Gt.multiplyQuaternions(He.arm.quaternion,He.elbow.quaternion)).y+.3)/.8),ae=Fe[vt],ie=Pe=>ae?.[Pe]??Fe.Relaxed[Pe]+(Fe.Open[Pe]-Fe.Relaxed[Pe])*ne;He.spread+=(ie(4)-He.spread)*G,He.digits.forEach((Pe,ze)=>{let Ke=ae?0:.05*wt(R*.9+ze*.7+He.s);Pe.bend+=(ie(ze)+Ke-Pe.bend)*G;let{knuckle:Re,middle:Ve,bend:We}=Pe;ze===3?(Re.rotation.set(-.35-.75*We,0,He.s*(1.45-1.15*We),"ZXY"),Ve.rotation.set(-.15*We,0,-He.s*.95*We)):(Re.rotation.set(-1.5*We,0,He.s*(1-ze)*(.05+.24*He.spread)*(1-We)),Ve.rotation.x=-1.75*We)})}function Ft(He,vt,R=1,G=Y.gesture==="Thumbs up"){let ne=O((ve.set(0,-1,0).applyQuaternion(vt).y+.5)/.8),ae=G?0:ne*ne*(3-2*ne),ie=He.s===i.life?.side?ae*(1-.8*i.life.rub):ae;ve.set(-He.s*(1-ie),0,ie-.25*(1-ie)).normalize();let Pe=Math.atan2(ve.dot(Me.set(1,0,0).applyQuaternion(vt)),ve.dot(Me.set(0,0,1).applyQuaternion(vt)));He.palm+=Math.atan2(wt(Pe-He.palm),Math.cos(Pe-He.palm))*R,He.hand.rotation.y=R===1?Pe:He.palm}function zt(He,vt,R,G,ne,ae=1){let ie=pe[He.s]||(pe[He.s]=new $(vt,R,G));ie.x+=(vt-ie.x)*ne,ie.y+=(R-ie.y)*ne,ie.z+=(G-ie.z)*ne;let Pe=(T?.24:.3)+.3*((e.pawSize||100)/100-1),ze=.2;ke.copy(ie),qe(ke,He.s,Pe),et(He,ke),we.addVectors(Se,me).multiplyScalar(.5),qe(we,He.s,ze)&&(ke.addScaledVector(we.sub(Ie.addVectors(Se,me).multiplyScalar(.5)),1),qe(ke,He.s,Pe),et(He,ke)),Ee(Se,0,-1.91,-.07,Ue+ze,.96+ze*.6,Be+ze,He.s)&&(Ae.subVectors(Se,He.arm.position).normalize(),Se.copy(He.arm.position).addScaledVector(Ae,re)),Ae.subVectors(Se,He.arm.position).normalize(),fe.subVectors(me,Se).normalize(),Bt.setFromUnitVectors(de,Ae),ue.setFromUnitVectors(Ae,fe),Gt.multiplyQuaternions(ue,Bt),He.arm.quaternion.copy(Bt),He.elbow.quaternion.copy(ye.copy(Bt).invert()).multiply(Gt),Ft(He,Gt,ae,(He.raise>.01?He.shown:Y.gesture)==="Thumbs up")}function Ht(He,vt,R){let G=Math.min(.1,Math.max(0,He-N));N=He;let ne=Y.manual,ae=ne?"Still":Y.motion,ie=ae==="Still",Pe=ae==="Dance",ze=ae==="March",Ke=ae==="Cheer",Re=ae==="Wave",Ve=ie?0:vt,{life:We}=i,Je=He*5.2,ut=Ke?Math.max(0,wt(He*6.4)):0,Mt=(Pe?.2*wt(Je/2):.1*Ve*wt(He*.47)+.05*Ve*wt(He*1.13+1)+Ve*We.hip)-.35*_.rotation.z,ft=(w.userData.lean||0)+(Pe?.07*wt(Je/2):.35*Ve*We.hip);w.rotation.z=ft-(ne?ne.spine[0]:0),w.rotation.x=ne?ne.spine[1]:-We.arch,ne?w.rotation.y+=ne.spine[2]:w.rotation.y+=Ve*We.twist,Pe&&(w.rotation.y+=.12*wt(Je/2+1)),ne&&_.quaternion.premultiply(le.setFromEuler(x.set(ne.head[1],ne.head[0],-ne.head[2],"YXZ")));let at=Pe?.11*vr(wt(Je/2)):ze?.03*vr(wt(Je)):Ke?.12*Math.max(0,-wt(He*6.4)):0,Qe=ne?ne.hip[0]:O(Mt,-.24,.24);Z.set(0,-2.75,0).applyQuaternion(w.quaternion),S.set(0,-.9,0).applyQuaternion(w.quaternion),w.position.x=Qe-Z.x,w.position.z=-Z.z,_.position.x=(ne?Qe:Qe*.55)-Z.x+S.x,_.position.z=-Z.z+S.z;let Ze=ne?ne.hip[1]:.3*ut-at-.05*vr(Mt)-.02+We.bounce;w.position.y+=Ze-2.75-Z.y,_.position.y+=Ze*.92-2.75-Z.y+S.y+.9,w.updateMatrix();let ht=ze||Pe||Ke,mt=q.some(Ne=>Ne.step>=0);ee-=G*Ve,W&&D.copy(w.matrix).invert();for(let Ne of q){if(he.set(Ne.s*De,-2.9,-.04).applyMatrix4(w.matrix),Ne.step<0&&!mt&&!ht&&!ne){let lt=he.x+Ne.s*.1,gt=he.z+.06,St=Math.hypot(lt-Ne.at.x,gt-Ne.at.z);(St>.3||ee<0&&Ne.s>0==wt(He*7.3)>0)&&(ee=5+3*vr(wt(He*3.7)),Ne.step=0,Ne.from.copy(Ne.at),Ne.to.set(lt+(St>.3?0:.05*wt(He*5.1)),Ce+j,gt+(St>.3?0:.04*wt(He*9.1))),Ne.yaw=Ne.s*.22+w.rotation.y*.7)}let nt=0;if(Ne.step>=0){Ne.step+=G/.3;let lt=O(Ne.step),gt=lt*lt*(3-2*lt);Ne.at.lerpVectors(Ne.from,Ne.to,gt),nt=wt(Ts*lt),Ne.at.y+=.2*nt,Ne.step>=1&&(Ne.step=-1,Ne.at.copy(Ne.to))}if(ce.copy(Ne.at),ne){let lt=ne.foot[Ne.s<0?0:1];ce.set(Ne.s*(De+.08)+lt[0],Ce+j+lt[1],.02+lt[2]),nt=O(lt[1]/.3),Ne.step=-1,Ne.at.set(ce.x,Ce+j,ce.z)}if(ht){let lt=Ke?ut:Math.max(0,wt(Je+(Ne.s>0?0:Ts)))*(ze?1:.45);nt=lt,ce.y+=(ze?.5:Ke?.3:.16)*lt,ze&&(ce.z+=.3*lt)}Ne.lift=nt,I.subVectors(ce,he);let tt=O(I.length(),vr(U-H)+.02,U+H-.004);I.normalize();let it=(U*U+tt*tt-H*H)/(2*tt),pt=ya(Math.max(0,U*U-it*it));be.set(Ne.s*.22,0,1),be.addScaledVector(I,-be.dot(I)).normalize(),oe.copy(he).addScaledVector(I,it).addScaledVector(be,pt),ce.copy(he).addScaledVector(I,tt),W&&(Ne.kneeB=(Ne.kneeB||new $).copy(oe).applyMatrix4(D)),Ae.subVectors(oe,he).normalize(),fe.subVectors(ce,oe).normalize(),Ne.thigh.position.copy(he),Ne.thigh.quaternion.setFromUnitVectors(de,Ae),Ne.shin.position.copy(oe),ue.setFromUnitVectors(Ae,fe),Ne.shin.quaternion.multiplyQuaternions(ue,Ne.thigh.quaternion),Ne.foot.position.copy(ce),Ne.foot.position.y-=j-.33*Ne.foot.scale.y,Ne.foot.rotation.set(.45*nt,Ne.yaw,0,"YXZ"),_e&&(Ne.s<0?_e.material.uniforms.uA:_e.material.uniforms.uB).value.set(ce.x,ce.z+.2,.5*(1-.7*O(nt+ut)),0)}if(W){for(let Ne=0;Ne<q.length;Ne++)X[Ne][1]=q[Ne].kneeB;W.drape(X)}if(_e&&_e.material.uniforms.uC.value.set(w.position.x,.1,.3*(1-.4*ut),0),ne)for(let Ne of b)zt(Ne,...ne.hand[Ne.s<0?0:1],1);else if(!Y.tracked)for(let Ne of b){let nt=Ne.s,tt=ze?wt(Je+(nt>0?Ts:0)):0,it=nt*(.3+.9*M.width)-.5*R.x,pt=-2.95+.06*Ve*wt(He*1.1+nt),lt=.12+.1*Ve*wt(He*.9+nt)+.5*R.y;ze&&(lt=.15+.6*tt,pt=-2.75+.2*vr(tt)),Pe&&(it=nt*(1.25+.2*wt(Je/2+nt)),pt=-1.3+.45*wt(Je+nt*1.2),lt=.55),Ke&&(it=nt*1.6,pt=.05+.4*ut,lt=.42);let gt=je(Y.quick||(Re?"Wave":ht?"":Y.gesture),nt,He,Ve);if(gt&&([it,pt,lt]=gt),We.stretch){let St=We.stretch;it+=(nt*1.5-it)*St+nt*.5*wt(Ts*St),pt+=(.1-pt)*St,lt+=(.15-lt)*St}if(We.rub&&nt===We.side){let St=We.rub,fn=He*13;it+=(nt*(.1+1.24*M.head)-it)*St,pt+=(-.16-.66*M.head+.05*wt(fn)-pt)*St,lt+=(.62+.05*wt(fn+1.6)-lt)*St}zt(Ne,it,pt,lt,1-Math.exp(-G*(Y.quick?1+12*Ne.raise:1/(ht||Re?.07:.16))),We.on||Ne.raise>.01||Y.quick?1-Math.exp(-G/.09):1)}for(let Ne of b){let nt=Y.quick&&je(Y.quick,Ne.s,He,Ve);if(nt&&(Ne.shown=Y.quick),Ne.raise+=((nt?1:0)-Ne.raise)*(1-Math.exp(-G/.1)),(ne||Y.tracked)&&(nt&&(Ne.sign=nt),Ne.raise>.01)){let it=Ne.hand.rotation.y;Le.copy(Ne.arm.quaternion),V.copy(Ne.elbow.quaternion),zt(Ne,...Ne.sign,1),Ne.arm.quaternion.slerpQuaternions(Le,Bt.copy(Ne.arm.quaternion),Ne.raise),Ne.elbow.quaternion.slerpQuaternions(V,Bt.copy(Ne.elbow.quaternion),Ne.raise);let pt=Ne.hand.rotation.y-it;Ne.hand.rotation.y=it+Math.atan2(wt(pt),Math.cos(pt))*Ne.raise}let tt=Y.gesture;Ne.s<0&&!ne&&!Y.tracked&&!ht&&["Peace","Thumbs up","Point"].includes(tt)&&(tt="Auto"),tt==="Auto"&&ze&&(tt="Fist"),tt==="Auto"&&(Ke||Re&&Ne.s>0)&&(tt="Open"),nt&&(tt=Y.quick==="Wave"||Y.quick==="Cheer"?"Open":Y.quick),_t(Ne,tt,Ve?He:0,ne&&!Ne.raise||!G?1:1-Math.exp(-G/.12))}let Dt=Pe||Ke?2.6:Re?1.8:1;for(let[Ne,nt]of se.entries())nt.targetX=nt.x+.03*Ve*wt(He*1.3-Ne*.6)+(ht?.05*wt(Je-Ne*.5):0),nt.targetY=(nt.y||0)+(.16*Dt*Ve*wt(He*1.7*(Dt>1?2.4:1)-Ne*.7)-(i.springs?0:.5*R.x)-.3*w.rotation.y+We.swish)*(Ne?1:.6),nt.bone.rotation.x=nt.targetX,nt.bone.rotation.y=nt.targetY}Y.where=(He,vt)=>{if(!z)return null;if(!He)return vt.set(0,-2.75,.6).applyMatrix4(w.matrix);if(He<3){let R=pe[He===1?-1:1];return R?vt.copy(R).applyMatrix4(w.matrix):null}return He===5?vt.set(0,-1.7,.75).applyMatrix4(w.matrix):He===6?(_.updateMatrix(),vt.set(0,.95,.9).applyMatrix4(_.matrix)):vt.copy(q[He-3].foot.position)};let Et=a&&!r,Yt=r?1.7:a?1.4:o?1.3:c?.8:s||l?.5:1,jt=Math.max(e.horns==="Antlers"||e.horns==="Unicorn"?.22:0,Ef(t,E,"hat")),$t=new $(0,-1,0),Bn=new $,Bt=new Vt,Gt=new Vt,xn=([He,vt],R)=>Bn.set(He,vt,R+.55*Math.max(0,vt)).normalize();function vn({left:He=0,right:vt=0,lean:R=0,turn:G=0,arms:ne}={}){for(let ae of b){let ie=O(ae.s<0?He:vt,-.5,1),Pe=ne?.[ae.s<0?"l":"r"];ae.cap.position.y=ae.capY+.2*ie,ae.cap.rotation.z=ae.capZ-ae.s*.16*ie,ae.arm.position.y=ae.armY+.15*ie,ae.collar&&(ae.collar.position.y=ae.collarY+.07*ie),Ae.copy(xn(Pe?.upper||[ae.s*.29,-.96],.02)),fe.copy(xn(Pe?.fore||[ae.s*.1,-1],.06+.39*(Pe?.on||0))),Bt.setFromUnitVectors($t,Ae),ue.setFromUnitVectors(Ae,fe),Gt.multiplyQuaternions(ue,Bt),ae.arm.quaternion.copy(Bt),ae.elbow.quaternion.copy(ye.copy(Bt).invert()).multiply(Gt),Ft(ae,Gt)}w.rotation.z=w.userData.lean=O(R,-.22,.22),w.userData.turn=O(G,-.4,.4),y?.update()}return{full:z,GROUND:Ce,out:Y,stand:Ht,upright:Et,flex:Yt,tall:jt,pose:vn,skirtMesh:W,skirtRoot:K,shade:_e,tailBones:se,tailKind:te,tailRoot:xe}}var Ts,wt,Yf,Kf,ya,vr,Jf=Wt(()=>{Wn();sn();Yn();ga();da();({PI:Ts,sin:wt,cos:Yf,pow:Kf,sqrt:ya,abs:vr}=Math)});function _a(i,e){if(e>=yr[0])return[i[0],0];for(let t=1;t<yr.length;t++)if(e>yr[t]){let n=yr[t]-yr[t-1],s=(e-yr[t-1])/n,r=i[t]-i[t-1];return[i[t-1]+r*s*s*(3-2*s),r*6*s*(1-s)/n]}return[i.at(-1),0]}function $f(i,e){let t=Wc[i.build]||Wc[e.build]||Wc.Classic,n=.3*((i.belly||0)/100),s=t.shoulders+.2*((i.shoulders||0)/100),r=t.belly+.7*n,a=t.front+n,o=t.hips+.35*n,l=[1,s,r,o],c=[1,.6+.4*s,a,.4+.6*o],h=[1,.6+.4*s,.6+.4*r,.5+.5*o],u=([m,g,v])=>[m*_a(l,g)[0],g,v*_a(v>0?c:h,g)[0]];function f(m,g){let v=new Pt,d=new Pt,p=new dt,w=new $,_=new $;m.updateWorldMatrix(!0,!0);let A=m.matrixWorld.clone().invert();(function E(b){if(!g.has(b)){if(b.isMesh&&b.geometry.attributes.normal){v.multiplyMatrices(A,b.matrixWorld),d.copy(v).invert(),p.getNormalMatrix(v);let T=b.geometry.attributes.position,C=b.geometry.attributes.normal;for(let k=0;k<T.count;k++){w.fromBufferAttribute(T,k).applyMatrix4(v),_.fromBufferAttribute(C,k).applyMatrix3(p);let[y,M]=_a(l,w.y),[W,K]=_a(w.z>0?c:h,w.y);_.set(_.x/y,_.y-M*w.x*_.x/y-K*w.z*_.z/W,_.z/W),w.set(w.x*y,w.y,w.z*W).applyMatrix4(d),T.setXYZ(k,w.x,w.y,w.z);let z=v.elements,{x:Q,y:F,z:J}=_;_.set(z[0]*Q+z[1]*F+z[2]*J,z[4]*Q+z[5]*F+z[6]*J,z[8]*Q+z[9]*F+z[10]*J).normalize(),C.setXYZ(k,_.x,_.y,_.z)}T.needsUpdate=C.needsUpdate=!0}b.children.forEach(E)}})(m)}return{at:u,apply:f,limb:t.limb,head:t.head,hips:o,width:Math.max(s,r),depth:Math.max(1,a)}}var Wc,yr,jf=Wt(()=>{Wn();Wc={Classic:{shoulders:1,belly:1,front:1,hips:1,limb:1,head:1},Slim:{shoulders:.88,belly:.84,front:.88,hips:.88,limb:.86,head:.99},Athletic:{shoulders:1.16,belly:.95,front:.97,hips:.93,limb:1.1,head:.97},Pear:{shoulders:.86,belly:1.04,front:1.12,hips:1.12,limb:.96,head:1.02},Round:{shoulders:.95,belly:1.28,front:1.46,hips:1.2,limb:1.14,head:.99},Sturdy:{shoulders:1.18,belly:1.2,front:1.24,hips:1.14,limb:1.26,head:.95},Petite:{shoulders:.78,belly:.86,front:.96,hips:.87,limb:.8,head:1.1}},yr=[-1.15,-1.55,-2.3,-2.85]});function td(i){let{out:e,head:t}=i,n={on:!1,gazeX:0,gazeY:0,brow:0,breath:0,hip:0,twist:0,bounce:0,arch:0,swish:0,flutter:0,rub:0,stretch:0,side:1},s={...n,ears:i.ears.map(()=>({x:0,z:0}))},r=new Vt,a=new Rn(0,0,0,"YXZ"),o=1,l=()=>{let be=si(o++*12.9898)*43758.5453;return be-Math.floor(be)},c=(be,le)=>be+(le-be)*l(),h=i.ears.map((be,le)=>({next:1.5+2.3*le,from:-9,size:0})),u=null,f=0,m=0,g=0,v=!1,d=0,p=0,w=0,_=0,A=0,E=0,b=0,T=0,C=0,k=0,y=0,M=1,W=0,K="",z=0,Q=0,F=2,J=0,L=0,P=0,q=!1,se=!1,Ce=4,De=-9,U="",H="",j=0,te=0,xe=5;function _e(be,le,de,N){let ee=be.jawOpen||0,Z=(ee-f)/de;f=ee,m+=(ee-m)*(1-ts(-de/.35)),g+=(Math.min(6,Xc(Z))-g)*(1-ts(-de/(Xc(Z)>g?.12:.7)));let S=v;v=g>(v?.35:.9),(v&&!S||Z>5.5)&&(w=1),w*=ts(-de/.55),v&&ee-m>.16&&le>d&&(d=le+c(.45,1.5),p=1,A+=N?0:c(.9,1.8)),p*=ts(-de/.2),A+=(-_*130-A*13)*de,_+=A*de}function he(be,le){h.forEach((de,N)=>{be>de.next&&(de.next=be+(l()<.25?.42:c(2.5,8)),de.from=be,de.size=c(.16,.34));let ee=be-de.from,Z=ee<.6?de.size*ts(-7*ee)*si(23*ee):0,S=.06*si(be*.43+N*2.1)*si(be*.19+N),x=N?1:-1,D=le*(i.round||i.mousey?.55:1);s.ears[N].x=D*(.16*w+S+.5*Z),s.ears[N].z=D*x*(.13*w-Z)})}function oe(be,le,de){let N=e.quick||(e.motion==="Wave"?"Wave":e.gesture),ee=N==="Wave"||vv.includes(N)?N:"";if(ee!==K&&(K=ee,W=be+.25),de&&ee&&be>W)E=.8,b=-.45,M=be+c(.8,1.3),W=be+c(5,10);else if(be>M){let B=!v&&l()<.25;E=B?c(-.75,.75):c(-.16,.16),b=B?c(-.3,.4):c(-.1,.12),M=be+(B?c(.9,1.8):c(.5,2.6))}let Z=de?E:0,S=de?b:0,x=1-ts(-le/.035),D=1-ts(-le/.3);T+=(Z-T)*x,C+=(S-C)*x,k+=(Z-k)*D,y+=(S-y)*D}function ce(be,le,de,N){le>F&&(z=z?l()<.3?0:-Math.sign(z)*c(.7,1):l()<.5?-.9:.9,F=le+c(3.5,8)),Q+=(z-Q)*(1-ts(-de/.55)),s.hip=.13*N*Q,J+=de*(2+.45*si(le*.21)+.9*O(g)),s.breath=J;let ee=(be.cheekSquintLeft||0)>.6&&(be.mouthSmileLeft||0)>.7&&v,Z=(be.eyeWideLeft||0)>.55;Z&&!q&&(P+=.95),se&&!ee&&(P-=.7),q=Z,se=ee;let S=ee?.5*O(f-m,-.1,.1):0;P+=((S-L)*150-P*8)*de,L+=P*de,s.bounce=N*L,(le>Ce||Z&&le>De+1.2)&&(De=le,Ce=le+c(5,12));let x=O(1-Xc((le-De)/.45-1));s.flutter=N*(.05*si(le*1.9)+.24*x*si((le-De)*21))}function I(be,le,de,N,ee){if(N||(xe=Qf(xe,le+2)),!U){if(le<xe)return;do{let D=l()*xv;U=ed.find(B=>(D-=ba[B][1])<0)||"look",U==="swish"&&!i.tailBones?.length&&(U="wiggle")}while(U===H);H=U,s.side=l()<.5?-1:1,j=le,te=1}te=N?te:Qf(0,te-de/.3);let Z=(le-j)/ba[U][0],S=ee*te*qc(Z);if(Z>=1||!te){U="",xe=le+c(4,11)*(1.6-.8*e.lively);return}let x=s.side;if(U==="look"){let D=x*si(Oe*O((Z-.08)/.84));a.y+=.42*ee*te*D,a.x-=.05*S,E=.8*te*D,b=0,M=le+.3}else if(U==="swish")s.swish=.5*S*si((le-j)*9),s.twist-=.03*S*si((le-j)*9-.6);else if(U==="wiggle"){let D=S*si((le-j)*11);s.hip+=.028*D,s.twist+=.07*D,a.z-=.04*D}else U==="stretch"?(s.stretch=te*qc(Z),s.arch=.07*S,a.x-=.16*S):(s.rub=te*qc(Z),a.z-=.13*x*S+.02*S*si((le-j)*13),a.y+=.06*x*S)}return s.step=(be,le)=>{let de=e.motion==="Still"&&!e.manual?0:1.5*(e.lively||0);if(!de){Object.assign(s,n);for(let ee of s.ears)ee.x=ee.z=0;u=null;return}if(u===null){for(let ee of h)ee.next=le+c(1,5);M=le+.6,F=le+2,Ce=le+3,xe=le+5,d=W=le,f=m=be.jawOpen||0,J=le*2.21,u=le}s.on=!0;let N=Math.min(.05,le-u);if(u=le,N>0){let ee=!!e.live,Z=!e.manual&&!ee;_e(be,le,N,ee),he(le,de),oe(le,N,Z),ce(be,le,N,de);let S=(be.mouthFrownLeft||0)+(be.browDownLeft||0)+(be.eyeWideLeft||0);s.swish=s.arch=s.rub=s.stretch=0,s.twist=-.35*s.hip,a.set(de*(_-.09*y),.2*de*k,-.3*s.hip);let x=Z&&!v&&!se&&S<.6&&e.motion==="Idle"&&e.gesture==="Auto"&&!e.quick;I(be,le,N,x,de),s.gazeX=de*(Z?T-.35*k:0),s.gazeY=de*(Z?C-.25*y:0),s.brow=ee?0:de*(.5*p+.25*w),Z||a.set(0,0,0)}t.quaternion.multiply(r.setFromEuler(a))},s}var Ky,si,ts,Qf,Xc,ba,ed,xv,vv,qc,nd=Wt(()=>{Wn();sn();Yn();({PI:Ky,sin:si,exp:ts,max:Qf,abs:Xc}=Math),ba={look:[2.8,3],swish:[2.2,2],wiggle:[1.7,2],stretch:[3,1],rub:[2.8,2]},ed=Object.keys(ba),xv=ed.reduce((i,e)=>i+ba[e][1],0),vv=["Peace","Point","Thumbs up"],qc=i=>{let e=O(i<.5?i/.3:(1-i)/.32);return e*e*(3-2*e)}});function ad(i,e){let t=i.length();return t>e&&t>1e-8&&i.multiplyScalar(e/t),i}function ld(i){return{obj:i,init:!1,prevPos:new $,prevVel:new $,prevQuat:new Vt,prevAngVel:new $,accLocal:new $,angAcc:new $,gravLocal:new $(0,-1,0)}}function Es(i){i.obj&&(i.prevPos.copy(i.obj.position),i.prevQuat.copy(i.obj.quaternion),i.prevVel.set(0,0,0),i.prevAngVel.set(0,0,0),i.accLocal.set(0,0,0),i.angAcc.set(0,0,0),i.gravLocal.set(0,-1,0),i.init=!0)}function _r(i,e,t,n,s,r,a,o,l){let c=i[e],h=i[t],u=(n-c)*s;return h=(h+u*a)*r,c+=h*a,c<o?(c=o,h<0&&(h*=rd)):c>l&&(c=l,h>0&&(h*=rd)),i[e]=c,i[t]=h,u}function Cv(i){return i.lop?{k:55,d:4.6,grav:.42,gain:.065,hop:.055,lim:.55,hang:1}:i.flop?{k:72,d:5.2,grav:.25,gain:.055,hop:.05,lim:.48,hang:1}:i.long?{k:90,d:5.4,grav:.18,gain:.055,hop:.048,lim:.48,hang:-1}:i.flap?{k:48,d:4.8,grav:.15,gain:.042,hop:.045,lim:.36,hang:-1}:i.round||i.mousey?{k:185,d:10.5,grav:.04,gain:.022,hop:.018,lim:.22,hang:-1}:{k:125,d:7.2,grav:.1,gain:.042,hop:.035,lim:.38,hang:-1}}function Rv(i,e){let t=i.kind||"hair";if(t==="tuft")return{kind:t,parent:i.parent||"head",side:i.side||0,k:165,d:9.5,grav:.05,gain:.025,minX:-.24,maxX:.24,minZ:-.24,maxZ:.24,hang:-1};if(t==="cord"){let s=i.side||1;return{kind:t,parent:"body",side:s,k:s<0?78:92,d:4.6,grav:.45,gain:.068,minX:-.36,maxX:.02,minZ:-.28,maxZ:.28,hang:1}}if(t==="scarf")return{kind:t,parent:"body",side:i.side||-1,k:62,d:4.8,grav:.42,gain:.055,minX:-.32,maxX:.015,minZ:-.24,maxZ:.24,hang:1};if(t==="cape")return{kind:t,parent:"body",side:0,k:42,d:4.4,grav:.35,gain:.045,minX:-.015,maxX:.34,minZ:-.18,maxZ:.18,hang:1};if(t==="wing")return{kind:t,parent:"body",side:i.side||1,k:85,d:5.5,grav:.06,gain:.04,minX:-.28,maxX:.28,minZ:-.28,maxZ:.28,hang:1};let n=(i.k??.5)/.5;return{kind:"hair",parent:i.parent||"head",side:i.side||0,k:115+e*17%28,d:7+e*13%14*.1,grav:.1,gain:.042*n,minX:-.38,maxX:.38,minZ:-.38,maxZ:.38,hang:-1}}function cd(i,e,t,n){let s=i.length;return{parent:e,profile:t,isTail:n,items:i,states:i.map((r,a)=>{let o=s>1?a/(s-1):0;return{x:0,vx:0,y:0,vy:0,k:t.kBase+(t.kTip-t.kBase)*o}})}}function ud(i){let e={head:ld(i.head),body:ld(i.body)},t=Cv(i);i.earBase=i.ears.map(()=>({x:0,z:0}));let n=i.ears.map((_,A)=>({side:A===0?-1:1,x:0,vx:0,z:0,vz:0,cfg:t})),s=i.locks.map((_,A)=>({lock:_,cfg:Rv(_,A),x:0,vx:0,z:0,vz:0})),r=[];if(i.tailBones?.length){let _=od[i.tailKind]||od.Bushy;r.push(cd(i.tailBones,"body",_,!0))}i.trunk?.length&&r.push(cd(i.trunk,"head",Ev,!1));let a=new $,o=new $,l=new $,c=new $,h=new Vt,u=new Vt,f=new $(0,-1,0),m=null;function g(_,A){if(!_.obj)return;if(!_.init){Es(_);return}let E=_.obj.position,b=_.obj.quaternion;a.subVectors(E,_.prevPos).divideScalar(A),o.subVectors(a,_.prevVel).divideScalar(A),ad(o,Mv),h.copy(b).invert(),o.applyQuaternion(h),_.accLocal.lerp(o,sd),u.copy(_.prevQuat).invert().multiply(b),u.w<0&&u.set(-u.x,-u.y,-u.z,-u.w);let T=bv(u.x,u.y,u.z);if(T>1e-6){let k=2*Math.atan2(T,u.w)/(T*A);l.set(u.x*k,u.y*k,u.z*k)}else l.set(0,0,0);c.subVectors(l,_.prevAngVel).divideScalar(A),ad(c,Sv),_.angAcc.lerp(c,sd),_.gravLocal.copy(f).applyQuaternion(h),_.prevPos.copy(E),_.prevVel.copy(a),_.prevQuat.copy(b),_.prevAngVel.copy(l)}function v(_,A){for(let E=0;E<n.length;E++){let b=n[E],T=i.earBase[E];i.ears[E].rotation.x=T.x+b.x,i.ears[E].rotation.z=T.z+b.z}for(let E of s){let{lock:b,cfg:T}=E;T.kind==="wing"?(b.o.rotation.z=(b.z||0)+E.z,b.o.rotation.y=(b.y||0)+E.x):(b.o.rotation.x=(b.x||0)+E.x,b.o.rotation.z=(b.z||0)+E.z)}for(let E of r)for(let b=0;b<E.items.length;b++){let T=E.items[b],C=E.states[b],k=T.targetX!==void 0?T.targetX:T.x||0,y=T.targetY!==void 0?T.targetY:0;T.bone.rotation.x=k+C.x,E.isTail,T.bone.rotation.y=y+C.y}}function d(_){let A=_?.x||0,E=_?.y||0;for(let b=0;b<n.length;b++){let T=n[b];T.x=O(E*i.flex*.45,-T.cfg.lim,T.cfg.lim),T.z=O(A*i.flex*.45,-T.cfg.lim,T.cfg.lim),T.vx=0,T.vz=0}for(let b of s){let{cfg:T,lock:C}=b,k=C.k||.3;T.kind==="wing"?(b.x=O(A*k*.5,T.minX,T.maxX),b.z=O(E*k*.5,T.minZ,T.maxZ)):(b.x=O(E*k*.5,T.minX,T.maxX),b.z=O(A*k*.5,T.minZ,T.maxZ)),b.vx=0,b.vz=0}for(let b of r){let T=b.items.length;for(let C=0;C<T;C++){let k=b.states[C],y=b.profile.lim,M=(C+1)/T;k.x=b.isTail?0:O(.3*E*M,-y,y),k.y=b.isTail?O(-.4*A*(C?1:.6),-y,y):0,k.vx=0,k.vy=0}}}function p(){m=null,Es(e.head),Es(e.body);for(let _ of n)_.x=_.vx=_.z=_.vz=0;for(let _ of s)_.x=_.vx=_.z=_.vz=0;for(let _ of r)for(let A of _.states)A.x=A.vx=A.y=A.vy=0}function w(_,A,E){if(m===null){m=_,Es(e.head),Es(e.body),d(E),v(A,E);return}let b=_-m;if(m=_,b<=1e-5){d(E),v(A,E);return}if(b>wv){Es(e.head),Es(e.body),v(A,E);return}let T=b;g(e.head,T),g(e.body,T);let C=id(1,yv(Tv,Math.ceil(T/Av))),k=T/C,y=e.head.accLocal,M=e.head.angAcc,W=e.head.gravLocal,K=e.body.accLocal,z=e.body.angAcc,Q=e.body.gravLocal,F=n;for(let J=0;J<F.length;J++){let L=F[J],P=L.cfg,q=P.hang;L.tx=O(q*(y.z*P.gain+W.z*P.grav)-M.x*P.gain*.45,-P.lim,P.lim),L.tz=O(-q*(y.x*P.gain+W.x*P.grav)+L.side*y.y*P.hop-M.z*P.gain*.45,-P.lim,P.lim)}for(let J of s){let L=J.cfg,P=L.parent==="body"?e.body:e.head,q=P.accLocal,se=P.angAcc,Ce=P.gravLocal,De=L.hang;L.kind==="wing"?(J.tx=O(-L.side*(q.z*L.gain+se.y*L.gain*.35),L.minX,L.maxX),J.tz=O(L.side*(i.life.flutter-q.y*L.gain*1.15+Ce.y*L.grav),L.minZ,L.maxZ)):(J.tx=O(De*(q.z*L.gain+Ce.z*L.grav)-se.x*L.gain*.4,L.minX,L.maxX),J.tz=O(-De*(q.x*L.gain+Ce.x*L.grav)-se.z*L.gain*.4,L.minZ,L.maxZ))}for(let J=0;J<C;J++){for(let L=0;L<n.length;L++){let P=n[L],q=Yc(-P.cfg.d*k);_r(P,"x","vx",P.tx,P.cfg.k,q,k,-P.cfg.lim,P.cfg.lim),_r(P,"z","vz",P.tz,P.cfg.k,q,k,-P.cfg.lim,P.cfg.lim)}for(let L of s){let P=L.cfg,q=Yc(-P.d*k);_r(L,"x","vx",L.tx,P.k,q,k,P.minX,P.maxX),_r(L,"z","vz",L.tz,P.k,q,k,P.minZ,P.maxZ)}for(let L of r){let P=L.profile,q=L.parent==="body"?K:y,se=L.parent==="body"?z:M,Ce=L.parent==="body"?Q:W,De=L.items.length,U=Yc(-P.d*k),H=0,j=0;for(let te=0;te<De;te++){let xe=L.states[te],_e=.65+.7*te/id(1,De-1),he=L.isTail?(q.y*P.gain+q.z*P.gain*.45+Ce.y*P.grav)*_e-se.x*P.gain*.35-P.couple*H*.015:(q.z*P.gain+Ce.z*P.grav)*_e-se.x*P.gain*.4-P.couple*H*.015,oe=L.isTail?(q.x*P.gain+Ce.x*P.grav)*_e-se.y*P.gain*.55-P.couple*j*.015:(-q.x*P.gain-Ce.x*P.grav)*_e-se.y*P.gain*.4-P.couple*j*.015,ce=O(he,-P.lim,P.lim),I=O(oe,-P.lim,P.lim);H=_r(xe,"x","vx",ce,xe.k,U,k,-P.lim,P.lim),j=_r(xe,"y","vy",I,xe.k,U,k,-P.lim,P.lim)}}}v(A,E)}return{step:w,reset:p,nodes:s,chains:r,earStates:n}}var Yc,id,yv,_v,bv,Mv,Sv,sd,wv,Av,Tv,rd,od,Ev,hd=Wt(()=>{Wn();sn();({exp:Yc,max:id,min:yv,abs:_v,hypot:bv}=Math),Mv=35,Sv=45,sd=.65,wv=.25,Av=1/120,Tv=6,rd=-.15,od={Bushy:{kBase:110,kTip:48,d:5.2,gain:.055,grav:.09,couple:.42,lim:.34},Long:{kBase:95,kTip:34,d:4.5,gain:.068,grav:.14,couple:.48,lim:.4},Thin:{kBase:78,kTip:28,d:4.2,gain:.072,grav:.18,couple:.5,lim:.42},Dragon:{kBase:135,kTip:68,d:6.2,gain:.044,grav:.06,couple:.36,lim:.28},Curly:{kBase:155,kTip:85,d:7.4,gain:.036,grav:.05,couple:.3,lim:.26},Stub:{kBase:195,kTip:145,d:10.5,gain:.025,grav:.04,couple:.2,lim:.2},Puff:{kBase:185,kTip:140,d:9.8,gain:.026,grav:.04,couple:.2,lim:.2}},Ev={kBase:75,kTip:42,d:5.4,gain:.05,grav:.16,couple:.45,lim:.32}});function fd(i,e,t=$i[e],n=1,s=!1){t=rf(t);let r=(Fe,je)=>sf(t[Fe],je),a=tf(e),o=t.ears==="Round",l=t.ears==="Lop",c=t.ears==="Long"||l,h=t.ears==="Fins",u=t.ears==="Lynx",f=t.ears==="Floppy",m=t.ears==="Mouse",g=t.ears==="Leaf",v=t.ears==="Folded",d=t.ears==="Flap",p=t.ears==="None",w=$f(t,a),_=Pv*w.head,A=r("hat","Beanie"),E=[],b=[],T=[],C=Tf(r,"hat"),k=n>.2&&t.fur!=="Smooth"?"pelt":"matte",y=Fe=>xt(parseInt(t[Fe].slice(1),16)),M=y("coat"),W=y("dark"),K=y("bib"),z=y("accent"),Q=y("hood"),F=xt(16759890),J=t.mane?y("mane"):z,L=t.mane?Ge(J,K,.3):K,P=t.slacks?y("slacks"):W,q=n>.2,se=[],Ce=new Set,De=(Fe,je,_t,Ft=1)=>{if(n){Ce.add(Fe);let zt=Math.ceil(je*t.furDensity/100);E.push(...hf(Fe,t.fur,Math.ceil(zt*n),_t,t.furLength/100*Ft,{clump:t.furClump/50,shine:t.furShine/100,tips:t.furTips,accent:z,smooth:n>=1.6,segments:n>=1.6?4:n>=.8?3:2,instanced:q,baseAmount:zt,sy:Z,beard:!!a.beard,cream:K,onEntry:Ht=>se.push(Ht)}))}return Fe},U=Fe=>t.side==="Both"||(t.side==="Left"?Fe<0:Fe>0),H=Ye(i),j=q?Vf(H):null,te=Ye(H),xe=Ye(H),_e=[],he=[],oe=Fe=>(t[Fe]||0)/100,ce=(t.hornSize||100)/100,I=(t.hairSize||100)/100,be=(t.hatSize||100)/100,le={w:oe("bHeadW"),h:oe("bHeadH"),crown:oe("bCrown"),jaw:oe("bJaw"),cheek:oe("bCheeks"),chin:oe("bChin"),brow:oe("bBrow"),fore:oe("bForehead"),depth:oe("bDepth"),snoutW:oe("fSnoutW"),snoutY:oe("fSnoutY"),gap:oe("fEyeGap"),eyeY:oe("fEyeY"),mouthW:oe("fMouthW")},de=le.w||le.h||le.crown?([Fe,je,_t])=>{let Ft=O((je-.2)/.8);return[Fe*(1+.3*le.crown*Ft)*(1+.16*le.w),(je+1)*(1+.12*le.h)-1,_t*(1+.2*le.crown*Ft)]}:null,N=.512+.07*le.gap,ee=.004+.09*le.eyeY,Z=.1*le.snoutY,S=Fe=>{if(de){let je=de([Fe.position.x,Fe.position.y,Fe.position.z]);Fe.position.set(je[0],je[1],je[2])}};mi.root=xe,mi.fn=de;let x={id:e,cfg:t,physique:w,detail:n,wear:r,marked:U,fur:De,spec:a,furExclusions:T,coatFx:oa[t.coatFinish]||0,round:o,lop:l,long:c,fin:h,lynx:u,flop:f,mousey:m,leaf:g,fold:v,flap:d,noear:p,coat:M,dark:W,cream:K,accent:z,jacket:Q,gold:F,mane:J,maneAlt:L,slacks:P,pelt:k,col:y,root:H,body:te,head:xe,ears:_e,eyes:he,locks:b,skeleton:j,B:oe,bone:le,hornK:ce,hairK:I,hatK:be,EX:N,EY:ee,SY:Z,settle:S,beanie:A,capped:C};Object.assign(x,gf(x)),bf(x),x.sockets=Rf(x),wf(x),kf(x),Object.assign(x,Ff(x)),Object.assign(x,Bf(x)),Object.assign(x,Xf(x)),Object.assign(x,Zf(x)),Pf(x);let D=b.filter(Fe=>Fe.kind==="wing").map(Fe=>Fe.o);w.apply(te,new Set([...x.joints.map(Fe=>Fe.arm),...D,x.tailRoot,x.skirtRoot]));let{attach:B,detach:X}=If(x);x.life=td(x),x.springs=ud(x);let{nose:Y,mouth:pe,lip:me,teeth:Se,lowerTeeth:ke,tongue:we,fangs:Ie,face:Ae,full:fe,GROUND:ue,out:ye,upright:Me,tall:Le,pose:V,joints:ve,skirtMesh:re,shade:ge}=x;if(Y.scale.multiplyScalar((t.noseSize||100)/100),fe&&xe.scale.setScalar(_),j?.captureBind(),V(),Ae({},0,0),j?.update(),mi.fn=mi.root=null,x.furExclusions.length&&(x.skull.userData.bare=Vc(x.furExclusions)),!s)for(let Fe of E.splice(0))Fe();if(q){let Fe=new Set(Ce);for(let je of Object.values(x.sockets||{}))je&&Fe.add(je);for(let je of[pe,me,Se,ke,we,Y,re,ge,...Ie])je&&Fe.add(je);for(let{eye:je,eyeScale:_t,gaze:Ft,upperLid:zt,lowerLid:Ht,lashes:Et,eyelid:Yt,brow:jt}of he)for(let $t of[je,_t,Ft,zt,Ht,Et,Yt,jt])$t&&Fe.add($t);for(let je of b)Fe.add(je.o);for(let je of ve)je.cap&&Fe.add(je.cap),je.collar&&Fe.add(je.collar);jh(H,Fe),H.traverse(je=>{je.isMesh&&!Ce.has(je)&&!je.userData.fibres&&je.userData&&(delete je.userData.base,delete je.userData.rest)})}let Ee=n,Ue=Fe=>{if(!q||!se.length||Fe>Ee+1e-4)return!1;let je=Fe>=1.6?4:Fe>=.8?3:2;for(let _t of se)_t.setSegments(je),_t.setCount(Math.ceil(_t.baseAmount*Fe*_t.kindN));return!0},Be=(Me?5.02+(t.earSize-100)*.036:4.11+Math.max(0,t.earSize-100)*.018+Le)+(l?.25:0),qe=fe?(_-1)*2.7:0,et=Me?.16:(o?-.29:-.128)+Le/2;return Object.assign(ye,{root:H,head:xe,body:te,face:Ae,pose:V,cfg:t,jobs:E,furMeshes:se,skeleton:j,springs:x.springs,spec:a,sockets:x.sockets,attach:B,detach:X,setDetail:Ue,span:Be,centre:et,top:fe?et+Be/2+qe:null,ground:ue-.3})}var Pv,dd=Wt(()=>{sn();zc();df();xf();Mf();Af();Nf();zf();Of();qf();Jf();jf();ga();nd();hd();Fc();da();Pv=1.12});function pd(i,e){let{sin:t,cos:n,exp:s}=Math,r=O(1.5*s(-(((e%3.86-2.74)/.078)**2))),a=r,o=r,l=.3+.064*t(e*1.92),c=.09+.022*n(e*2.6),h=0,u=0,f=0,m=-.089+.16*t(e*.87),g=.039*t(e*1.45),v=-.045+.065*t(e*.96),d=.55*t(e*.71)*t(e*.29+1),p={};switch(i){case"Smile":l=.96,c=.32+.058*n(e*3),f=.76,v+=.098;break;case"Surprise":l=0,c=.59+.06*t(e*3),h=.9,u=.83,p.mouthFunnel=.49,g-=.094;break;case"Wink":l=.77,a=1,v+=.232,p.browOuterUpRight=.53,c=.13;break;case"Sceptical":l=0,c=0,p.browDownLeft=.95,p.browOuterUpRight=1,p.mouthFrownLeft=.66,p.mouthSmileRight=.36,v=-.202,m+=.26;break;case"Frown":l=0,c=0,p.mouthFrownLeft=p.mouthFrownRight=.89,u=.68,p.browOuterUpLeft=p.browOuterUpRight=0,g+=.12;break;case"Angry":l=0,c=.04,p.mouthFrownLeft=p.mouthFrownRight=.67,p.browDownLeft=p.browDownRight=.99,f=.48,g+=.135;break;case"Pout":l=0,c=.03,p.mouthPucker=.82,p.mouthFrownLeft=p.mouthFrownRight=.36,u=.36,v+=.12;break;case"Talk":{let w=.52+.24*t(7.5*e)+.19*n(12*e)+.12*t(e*18);c=O(w*O((t(e*2.2)+.76)*4)*.84),l=.21,p.mouthPucker=.46*(1+n(5.4*e)),u=.21+.22*n(e*4.2),g+=.042*n(5*e);break}case"Laugh":l=1,c=.6+.12*t(e*9),f=.9,a=o=.8,g-=.1+.035*t(e*9),v+=.05*t(e*4.5);break;case"Sleepy":a=o=Math.max(r,.64+.1*t(e*.8)),l=.12,c=.02,u=0,p.browDownLeft=p.browDownRight=.25,g+=.16+.04*t(e*.7),v+=.1,m*=.4;break;case"Smug":l=0,p.mouthSmileLeft=.78,p.mouthSmileRight=.12,p.browDownLeft=.5,p.browOuterUpRight=.7,p.browOuterUpLeft=0,f=.45,a=o=Math.max(r,.28),v-=.12,m+=.12,c=.03;break;case"Sad":l=0,c=0,p.mouthFrownLeft=p.mouthFrownRight=.72,u=.95,p.browOuterUpLeft=p.browOuterUpRight=0,a=o=Math.max(r,.3),p.eyeLookDownLeft=p.eyeLookDownRight=.6,d=0,g+=.18,m*=.5;break;case"Kiss":l=0,c=0,p.mouthPucker=.95,a=o=.92,u=.3,g-=.05,v+=.09;break;case"Curious":l=.15,c=.05,p.browOuterUpLeft=.9,p.browDownRight=.4,p.browOuterUpRight=0,h=.45,v+=.26,m-=.15,d=.35;break;case"Blep":l=.55,c=.12,p.tongueOut=1,f=.3,v+=.14;break}Object.assign(p,{eyeBlinkLeft:a,eyeBlinkRight:o,jawOpen:c,browInnerUp:u,eyeLookOutRight:Math.max(d,0),eyeLookInLeft:Math.max(d,0),eyeLookInRight:Math.max(-d,0),eyeLookOutLeft:Math.max(-d,0)});for(let w of["Left","Right"])p["mouthSmile"+w]??=l,p["eyeWide"+w]=h,p["cheekSquint"+w]=f,p["browOuterUp"+w]??=u;return{scores:p,pitch:g,yaw:m,roll:v}}var md=Wt(()=>{sn()});function xd(){let i=1,e=0,t=0,n=180,s=1e9,r=16.7;return{get scale(){return i},display(a){a>6.8&&a<r&&(r=a)},reset(){i=1,e=t=0,n=180,s=1e9},frame(a,o){let l=Math.max(r,o?1e3/o:0)*1.3;return s++,a>l?(e++,t=0):(t++,e>0&&(e-=.5)),e>=20&&i>.5?(s<240&&(n=Math.min(n*2,5760)),i=Math.max(.5,i*.86),e=t=0,!0):t>=n&&i<1?(i=Math.min(1,i*1.09),t=0,s=0,!0):!1}}}function vd(i,e,t,n,s,r,a=1){let o=r?s?n.live:n.mp:94e4,l=Math.min(t*1.3,r?n.density:1.55,Math.sqrt(o/(i*e)))*a;return[Math.max(2,2*Math.round(i*l/2)),Math.max(2,2*Math.round(e*l/2))]}var gd,yd=Wt(()=>{gd={Battery:{mp:1e6,live:8e5,density:1.25,msaa:0,post:!1,shadow:0,fur:.45},Balanced:{mp:22e5,live:15e5,density:2,msaa:4,post:!0,shadow:768,fur:.8},High:{mp:34e5,live:175e4,density:2,msaa:4,post:!0,shadow:1024,fur:1},Ultra:{mp:5e6,live:24e5,density:3,msaa:4,post:!0,shadow:2048,fur:1.6},Cinema:{mp:8e6,live:4e6,density:3,msaa:4,post:!0,shadow:4096,fur:2.6}}});var Bv=Hd(()=>{Wn();sn();dd();zc();md();yd();var Iv=performance.now(),Fi=i=>document.getElementById(i),cn=Fi("toy"),wa=gd.Balanced,Lv=matchMedia("(prefers-reduced-motion: reduce)").matches,Qc={Fox:0,Panda:1,Cat:2,Wolf:3,Rabbit:4,Bear:7,Tiger:11},Td=["Clementine","Lagoon","Sakura","Grove","Cocoa","Arctic","Bubblegum","Toxic","Midnight"],Ed=["Hoodie","Jumper","Jacket","Dungarees","Fur"],Cd=["None","Crown","Beanie","Top hat","Wizard hat","Headphones"],Rd={Wave:["Smile","Wave"],Cheer:["Laugh","Cheer"],Laugh:["Laugh"],Blep:["Blep"],Wink:["Wink"],Surprise:["Surprise"],Angry:["Angry"],Sad:["Sad"]},ki={animal:"Fox",colour:"",outfit:"",hat:"None"},Pd=new URLSearchParams(location.search);cn.getContext("webgl2",{antialias:!1,alpha:!1});var zi=Qh(cn,null),Id=xd(),gn,ns=0,Jc=0,eu=0,Ma=[],Ld=0,_d=0,Dd=!0,to=!1;function tu(){let i={...$i[Qc[ki.animal]],hat:ki.hat};ki.colour&&Object.assign(i,la(aa.findIndex(e=>e[0]===ki.colour)),{mane:""}),ki.outfit&&(i.outfit=ki.outfit),gn&&(gn.root.removeFromParent(),gn.root.traverse(e=>{e.geometry?.dispose(),e.material?.userData?.owned&&Kh(e.material)})),gn=fd(zi.turn,i.id,i,wa.fur,!0),zi.setFloor(gn.ground+.3,!0);for(let e of document.querySelectorAll("[data-pick]"))e.setAttribute("aria-pressed",ki[e.dataset.pick]===e.value)}var bd=new Set;function Aa(i,e){if(!bd.has(i)){bd.add(i);try{window.goatcounter?.count({path:i,title:e,event:!0})}catch{}}}function Ta(i){Ma=Rd[i],Ld=ns+2.6}function Ea(i,e,t=n=>n){for(let n of e){let s=document.createElement("button");if(s.type="button",s.value=n,s.dataset.pick=i,s.textContent=t(n),s.onclick=()=>{ki[i]=n,tu(),Aa("toy-changed","Changed the fuzzy")},i==="colour"){let[,r,a,o]=aa.find(l=>l[0]===n);s.style.background=`linear-gradient(135deg, ${r} 50%, ${o} 50% 75%, ${a} 75%)`}Fi(i).lastElementChild.before(s)}}Ea("animal",Object.keys(Qc));Ea("colour",Td);Ea("outfit",Ed,i=>i==="Fur"?"Just fur":i);Ea("hat",Cd);for(let i in Rd){let e=document.createElement("button");e.type="button",e.textContent=i,e.onclick=()=>Ta(i),Fi("acts").append(e)}Fi("random").onclick=()=>{let i=e=>e[Math.floor(Math.random()*e.length)];Object.assign(ki,{animal:i(Object.keys(Qc)),colour:i(Td),outfit:i(Ed),hat:i(Cd)}),tu(),Ta("Cheer"),Aa("toy-surprise","Used Surprise me")};var is=null,nu=0,Dv=0;cn.onpointerdown=i=>{is=i.clientX,nu=0,cn.setPointerCapture(i.pointerId)};cn.onpointermove=i=>{is!==null&&(eu+=(i.clientX-is)/Math.max(240,cn.clientWidth)*5,nu+=Math.abs(i.clientX-is),is=i.clientX)};cn.onpointerup=()=>{is!==null&&nu<6&&Ta(["Laugh","Blep","Surprise","Wink"][Dv++%4]),is=null};cn.onpointercancel=()=>is=null;cn.onkeydown=i=>{let e=(i.key==="ArrowRight")-(i.key==="ArrowLeft");e&&(i.preventDefault(),eu+=e*.3)};var Md=new Vt,Sd=new Vt,Uv=new Vt,$r=new Rn,kv=new $,jr={},Cs={x:0,y:0,w:0},Kc={x:0,y:0,w:0};function Nv(i){ns+=i,ns>Ld&&(Ma=[]);let e=pd(Ma[0]||"Idle",ns),t=1-Math.exp(-i/.054),{head:n,body:s}=gn;Md.setFromEuler($r.set(e.pitch,e.yaw,e.roll,"YXZ")),Sd.copy(n.quaternion),n.quaternion.slerp(Md,t);for(let o in e.scores)jr[o]??=0;for(let o in jr)jr[o]+=((e.scores[o]||0)-jr[o])*(o.startsWith("eyeBlink")?1-Math.exp(-i/.019):t);$r.setFromQuaternion(Uv.copy(Sd).invert().premultiply(n.quaternion),"YXZ");let r=Math.ceil(i*120),a=i/r;for(let[o,l]of[["x",$r.z],["y",$r.x],["w",$r.y]]){let c=O(-.05*l/i,-.3,.3)*.6;for(let h=0;h<r;h++)Kc[o]+=((c-Cs[o])*130-Kc[o]*9.5)*a,Cs[o]=O(Cs[o]+Kc[o]*a,-.4,.4)}zi.motion(ns,kv.set(-(Cs.x+Cs.w)*3.2,-Cs.y*3.2,0).clampLength(0,1.1),.042),gn.pose(),s.rotation.y=n.rotation.y*.24+(s.userData.turn||0),Object.assign(gn,{motion:"Idle",gesture:"Auto",quick:Ma[1]||"",lively:Lv?0:.5}),gn.face(jr,ns,1,Cs)}function Fv(){let[i,e]=vd(cn.clientWidth,cn.clientHeight,devicePixelRatio,wa,!1,!0,Id.scale),t=gn.top-gn.ground,n=Math.max(t*1.12/(Fi("acts").offsetTop/cn.clientHeight),t*.68*e/i),s=gn.top+t*.1-n/2;zi.turn.rotation.y=Jc,zi.draw(i,e,n,s)}var Jn=zi.gpu?.getContext(),br=[],Ud=Pd.has("check"),kd=[],Mr=(i,e=performance.now())=>kd.push(i+" "+(e/1e3).toFixed(1)),Ni=Pd.has("plain"),Qr=null,$c=!1,wd=0,Ad=[],Zc=0,Sa=0;function Nd(){zi.configure({shadows:!Ni,shadowSize:wa.shadow,post:!Ni,msaa:Ni?0:wa.msaa,backdrop:"#9c80f2"})}function Fd(i){let e=Jn?.getExtension("WEBGL_debug_renderer_info");Fi("details").textContent=[i,kd.join(", "),e&&Jn.getParameter(e.UNMASKED_RENDERER_WEBGL),...new Set(br)].filter(Boolean).join(". ").slice(0,420)}function iu(i){$c=!0,Fi("stage").classList.remove("ready"),Fi("stage").classList.add("failed"),Fd(i),Aa("toy-failed","Fuzzy could not be shown")}var eo=new Uint8Array(4);function jc(i,e){return Jn.readPixels(cn.width*i,cn.height*e,1,1,Jn.RGBA,Jn.UNSIGNED_BYTE,eo),eo[0]+eo[1]+eo[2]}function zv(){let i=jc(.5,.5)>0&&jc(.1,.9)>0,e=Jn.getError();if(!Jn.isContextLost()){if(e&&br.push("Error "+e),!Ni&&(!i||br.length)){Ad=[i?"Full drawing had faults":"Full drawing was empty",...br.splice(0)],Ni=!0,Nd();return}if(br.unshift(...Ad),!i)return iu("Nothing was drawn");Mr("shown"),to=!0,Fi("stage").classList.add("ready"),Ta("Wave"),Aa(Ni?"toy-shown-plain":"toy-shown",Ni?"Fuzzy appeared, plain drawing":"Fuzzy appeared"),Ud&&(Sa=ns+2)}}function zd(i){if($c)return;if(requestAnimationFrame(zd),Qr){if(Jn.clientWaitSync(Qr,0,0)===Jn.TIMEOUT_EXPIRED)return;Jn.deleteSync(Qr),Zc===1&&Mr("first picture"),Qr=null}let e=i-_d;if(!Dd||e<13)return;_d=i;let t=O(e/1e3,.001,.1);if(gn.jobs.length){let n=performance.now()+(to?12:45);do gn.jobs.shift()();while(gn.jobs.length&&performance.now()<n)}else e<400&&Id.frame(e,60);Jc+=(eu-Jc)*(1-Math.exp(-t*12)),Nv(t),Fv(),Zc++,Sa&&ns>Sa&&(Sa=0,jc(.1,.9),Fd(`${Ni?"Plain":"Full"} drawing. ${Zc} frames, ${cn.width} \xD7 ${cn.height}, corner ${eo.join(" ")}`)),!to&&(!gn.jobs.length&&!wd&&Mr("fur grown"),!gn.jobs.length&&wd++&&zv(),!(to||$c)&&(Qr=Jn.fenceSync(Jn.SYNC_GPU_COMMANDS_COMPLETE,0),Jn.flush()))}cn.addEventListener("webglcontextlost",()=>iu("The browser stopped the 3D view"));cn.addEventListener("webglcontextrestored",()=>{to?location.reload():Ni||(location.search=Ud?"?plain&check":"?plain")});new IntersectionObserver(([i])=>Dd=i.isIntersecting).observe(cn);zi.gpu?(zi.gpu.debug.onShaderError=(i,e,t,n)=>br.push((i.getProgramInfoLog(e)+" "+i.getShaderInfoLog(t)+" "+i.getShaderInfoLog(n)).trim().slice(0,160)),Mr("page",performance.getEntriesByType("navigation")[0].responseEnd),Mr("script",Iv),Nd(),tu(),Mr("built"),requestAnimationFrame(zd)):iu("No WebGL 2")});Bv();})();
