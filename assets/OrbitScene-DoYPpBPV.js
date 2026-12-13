import{i as e,n as t,r as n,s as r,t as i,u as a}from"./index-CiMQj-Vb.js";import{_ as o,a as s,c,d as l,f as u,g as d,h as f,i as p,l as m,m as h,n as g,o as _,p as v,r as y,s as b,t as x,u as S,v as C}from"./Ingredients-CJOmx1vj.js";function w(){return w=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},w.apply(null,arguments)}var T={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},E={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},D=a(r()),O=e=>e===Object(e)&&!Array.isArray(e)&&typeof e!=`function`;function k(e,t){let n=s(e=>e.gl),r=p(d,O(e)?Object.values(e):e);return(0,D.useLayoutEffect)(()=>{t?.(r)},[t]),(0,D.useEffect)(()=>{if(`initTexture`in n){let e=[];Array.isArray(r)?e=r:r instanceof f?e=[r]:O(r)&&(e=Object.values(r)),e.forEach(e=>{e instanceof f&&n.initTexture(e)})}},[n,r]),(0,D.useMemo)(()=>{if(O(e)){let t={},n=0;for(let i in e)t[i]=r[n++];return t}return r},[e,r])}k.preload=e=>p.preload(d,e),k.clear=e=>p.clear(d,e);var A=D.forwardRef(({scale:e=10,frames:t=1/0,opacity:n=1,width:r=1,height:i=1,blur:a=1,near:o=0,far:c=10,resolution:l=512,smooth:d=!0,color:f=`#000000`,depthWrite:p=!1,renderOrder:g,...v},b)=>{let x=D.useRef(null),O=s(e=>e.scene),k=s(e=>e.gl),A=D.useRef(null);r*=Array.isArray(e)?e[0]:e||1,i*=Array.isArray(e)?e[1]:e||1;let[j,M,N,P,F,I,L]=D.useMemo(()=>{let e=new C(l,l),t=new C(l,l);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let n=new u(r,i).rotateX(Math.PI/2),a=new m(n),o=new S;o.depthTest=o.depthWrite=!1,o.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new _(f)}},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace(`vec4( vec3( 1.0 - fragCoordZ ), opacity );`,`vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );`)};let s=new h(T),c=new h(E);return c.depthTest=s.depthTest=!1,[e,n,o,a,s,c,t]},[l,r,i,e,f]),R=e=>{P.visible=!0,P.material=F,F.uniforms.tDiffuse.value=j.texture,F.uniforms.h.value=e/256,k.setRenderTarget(L),k.render(P,A.current),P.material=I,I.uniforms.tDiffuse.value=L.texture,I.uniforms.v.value=e/256,k.setRenderTarget(j),k.render(P,A.current),P.visible=!1},z=0,B,V;return y(()=>{A.current&&(t===1/0||z<t)&&(z++,B=O.background,V=O.overrideMaterial,x.current.visible=!1,O.background=null,O.overrideMaterial=N,k.setRenderTarget(j),k.render(O,A.current),R(a),d&&R(a*.4),k.setRenderTarget(null),x.current.visible=!0,O.overrideMaterial=V,O.background=B)}),D.useImperativeHandle(b,()=>x.current,[]),D.createElement(`group`,w({"rotation-x":Math.PI/2},v,{ref:x}),D.createElement(`mesh`,{renderOrder:g,geometry:M,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},D.createElement(`meshBasicMaterial`,{transparent:!0,map:j.texture,opacity:n,depthWrite:p})),D.createElement(`orthographicCamera`,{ref:A,args:[-r/2,r/2,i/2,-i/2,o,c]}))}),j=e(),M=n.length,N=3.5,P=Math.PI*2/M;function F(){return(0,D.useMemo)(()=>{let e=[[0,0],[.86,0],[.9,.012],[.98,.05],[1.08,.11],[1.16,.135],[1.19,.13],[1.18,.11],[1.06,.075],[.92,.02],[.8,-.04],[.7,-.06],[0,-.06]].map(([e,t])=>new o(e,t)),t=new b(e,72);return t.computeVertexNormals(),t},[])}function I({index:e,texture:t,geometry:n,ceramic:r,progress:i,onSelect:a}){let o=(0,D.useRef)(null),[s,l]=(0,D.useState)(!1),u=e*P;return y((t,n)=>{let r=o.current;if(!r)return;let a=Math.round(i.current*(M-1))===e,l=a?1.08:s?.92:.8,u=1-.002**n;r.scale.setScalar(c.lerp(r.scale.x,l,u)),r.position.y=c.lerp(r.position.y,a?.15:0,u),r.rotation.z+=n*(a?.12:.04)}),(0,j.jsx)(`group`,{position:[Math.sin(u)*N,0,Math.cos(u)*N],rotation:[0,u,0],children:(0,j.jsx)(`group`,{rotation:[-.32,0,0],children:(0,j.jsx)(`group`,{ref:o,onClick:t=>{t.stopPropagation(),a(e)},onPointerOver:e=>{e.stopPropagation(),l(!0),document.body.style.cursor=`pointer`},onPointerOut:()=>{l(!1),document.body.style.cursor=``},children:(0,j.jsxs)(`group`,{rotation:[Math.PI/2,0,0],children:[(0,j.jsx)(`mesh`,{geometry:n,material:r,castShadow:!0}),(0,j.jsxs)(`mesh`,{position:[0,.004,0],rotation:[-Math.PI/2,0,0],children:[(0,j.jsx)(`circleGeometry`,{args:[.87,64]}),(0,j.jsx)(`meshStandardMaterial`,{map:t,roughness:.55})]})]})})})})}function L({progress:e,onSelect:r}){let i=(0,D.useRef)(null),a=(0,D.useRef)(null),o=k((0,D.useMemo)(()=>n.map(e=>t(e.photo,512,512,70)),[]));o.forEach(e=>{e.colorSpace=v,e.anisotropy=4});let u=F(),d=(0,D.useMemo)(()=>new l({color:`#fbf8f3`,roughness:.3,clearcoat:.8,clearcoatRoughness:.2}),[]),{camera:f}=s();return y((t,n)=>{let r=e.current,o=1-.01**n;if(i.current){let e=-r*(M-1)*P;i.current.rotation.y=c.lerp(i.current.rotation.y,e,o)}a.current&&(a.current.rotation.x=c.lerp(a.current.rotation.x,.12+t.pointer.y*.1,o),a.current.rotation.z=c.lerp(a.current.rotation.z,-t.pointer.x*.06,o)),f.position.z=c.lerp(f.position.z,11.6-r,o),f.position.y=c.lerp(f.position.y,2.1-r*.5,o),f.position.x=c.lerp(f.position.x,t.pointer.x*.6,o),f.lookAt(0,.35,0)}),(0,j.jsx)(`group`,{ref:a,position:[0,-.35,0],children:(0,j.jsx)(`group`,{ref:i,children:n.map((t,n)=>(0,j.jsx)(I,{index:n,texture:o[n],geometry:u,ceramic:d,progress:e,onSelect:r},t.id))})})}function R({progress:e,onSelect:t,mobile:n}){let{ref:r,inView:a}=i({threshold:0});return(0,j.jsx)(`div`,{ref:r,className:`absolute inset-0`,children:(0,j.jsxs)(g,{frameloop:a?`always`:`never`,dpr:n?[1,1.25]:[1,1.75],gl:{antialias:!0,alpha:!0,powerPreference:`high-performance`},camera:{position:[0,2.1,11.6],fov:n?50:36},shadows:!n,children:[(0,j.jsx)(`fog`,{attach:`fog`,args:[`#0d0b09`,10,17]}),(0,j.jsx)(`ambientLight`,{intensity:.45}),(0,j.jsx)(`spotLight`,{position:[2,7,7],angle:.5,penumbra:.8,intensity:60,color:`#fff6ec`,castShadow:!n}),(0,j.jsx)(`directionalLight`,{position:[-6,2,-3],intensity:1.2,color:`#ff6a2a`}),(0,j.jsx)(`pointLight`,{position:[0,-1,6],intensity:3,distance:9,color:`#ff8a4a`}),(0,j.jsx)(L,{progress:e,onSelect:t}),(0,j.jsx)(x,{density:n?{seeds:22,pepper:8,chilli:8,leaves:3,tomatoes:2}:{seeds:60,pepper:20,chilli:20,leaves:7,tomatoes:4},spread:[14,6,10],center:[0,.5,0]}),!n&&(0,j.jsx)(A,{position:[0,-1.85,0],opacity:.55,scale:14,blur:2.6,far:4,resolution:256,color:`#000000`})]})})}export{R as default};