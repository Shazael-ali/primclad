var P=Object.defineProperty;var T=(s,e,t)=>e in s?P(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var m=(s,e,t)=>(T(s,typeof e!="symbol"?e+"":e,t),t),$=(s,e,t)=>{if(!e.has(s))throw TypeError("Cannot "+t)};var _=(s,e,t)=>($(s,e,"read from private field"),t?t.call(s):e.get(s)),v=(s,e,t)=>{if(e.has(s))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(s):e.set(s,t)},g=(s,e,t,o)=>($(s,e,"write to private field"),o?o.call(s,t):e.set(s,t),t);import{c as z}from"../chunk/m21bbc25c9f3922b4.js";import{c as E,u as A}from"../chunk/m78c574d5c3843a3d.js";import{m as B,a as V}from"../chunk/m6cd080c8112b9076.js";import{e as k,f as C,o as N,h as q,i as H,j as O,k as L}from"../chunk/mc55b2a42316522d6.js";import{r as I,u as y}from"../chunk/m6bdda40d8bd2cf5a.js";import"../chunk/m62faa42f30679aac.js";import"../chunk/m14e047058b3edf4a.js";import"../chunk/ma6cfd38af5d4c661.js";function x(s){const e=new WeakMap,t=i=>{if(!e.has(i)){let n=typeof s=="function"?s():s;Array.isArray(n)?n=[...n]:typeof n=="object"&&(n={...n}),e.set(i,n)}return e.get(i)};return[t,(i,n)=>{typeof n=="function"?e.set(i,n(t(i))):e.set(i,n)}]}const[R,f]=x(!0),[D,w]=x([]);class F{constructor(e,t){this.name=e,this.sender=t,f(this,!0),w(this,[])}listen(e){w(this,t=>(t.push(e),t))}dispatch(e={}){R(this)&&D(this).forEach(t=>{t(e)})}activate(){f(this,!0)}deactivate(){f(this,!1)}}class W{constructor(e){m(this,"events");this._baseName=e,e||(this._baseName=this.constructor.name),this.events=this.defineEvents(),this.init()}init(){}get className(){return this._baseName}set className(e){this._baseName=e}defineEvents(){return new Proxy({},{get:(e,t,o)=>(e.hasOwnProperty(t)||Reflect.set(e,t,new F(t,this),o),Reflect.get(e,t,o))})}}const G=z();window.codendot=window.codendot??{};window.codendot.vueApps=window.codendot.vueApps??{};class J extends W{constructor(e,t){super("@/lib/Application"),this.name=e,this.component=t}mount(){this.events.init.dispatch({sender:this}),window.codendot.vueApps[this.name]=(e,t)=>new Promise(o=>{this.events.start.dispatch({sender:this});const r=E(this.component,t);r.config.globalProperties.$params=t,r.provide("app",r),r.config.warnHandler=(i,n,a)=>{console.warn(i,n,a)},r.config.errorHandler=(i,n,a)=>{console.error(i,n,a)},r.use(G),this.events.mount.dispatch({vue:r,sender:this}),r.mount(`#${e}`),this.events.mounted.dispatch({vue:r,sender:this}),o(r)})}}const K=(s,e)=>new J(s,e),c=(s,e)=>(s=Math.ceil(s),e=Math.floor(e),Math.floor(Math.random()*(e-s+1)+s)),Q=(s="id")=>`${s}-${c(1e3,9999)}-${c(1e5,999999)}-${c(1e3,9999)}-${c(1e6,9999999)}-${c(1e3,9999)}-${c(1e7,99999999)}`;function U(s){const{path:e,size:t,viewBox:o,attrs:r,color:i}={size:24,viewBox:"0 0 24 24",attrs:{},...s??{}},n=Object.keys(r).map(a=>`${a}="${r[a]}"`).join(" ");return Object.hasOwn(r,"style")&&r.style.includes("--r")&&(r.style+="transform: rotate(var(--r, 0deg)) scale(var(--sx, 1), var(--sy, 1));"),`
	<svg
		width="${t}"
		height="${t}"
		viewBox="${o}"
		class="${`${i?"text":"default"}-${i??"color"}`}"
		${n}
	>
		<path d="${e}" style="fill: currentColor" />
	</svg>
	`}var u;class l{constructor(e){v(this,u,void 0);this.block=e,g(this,u,Q("block"))}get id(){return`${_(this,u)}-${this.block.id}`}get classes(){return[]}}u=new WeakMap;class X extends l{render(){const{text:e,level:t,alignment:o}=this.block.data;return`
            <h${t} style="text-align: ${o};">${e}</h${t}>
        `}}const Y=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"}));class Z extends l{render(){const{text:e,alignment:t}=this.block.data;return`
            <p style="text-align: ${t};">${e}</p>
        `}}const ee=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"}));class te extends l{render(){const{file:e,caption:t}=this.block.data;return`
            <figure class="figure" data-size="${e.size}" data-width="${e.width}" data-height="${e.height}" data-mime="${e.mime}" data-bit="${e.bit}">
                <img src="${e.url}" alt="${t||e.url}" style="max-width: 100%;" >
                ${t&&`<figcaption>${t}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:e,stretched:t,withBackground:o}=this.block.data,r=[];return e&&r.push("image-border"),t&&r.push("image-stretched"),o&&r.push("image-bg"),r}}const se=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));class oe extends l{render(){const{html:e}=this.block.data;return`
            ${e}
        `}}const re=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));class ne extends l{render(){var r,i,n;const{withHeadings:e,content:t}=this.block.data;let o="";return e==="true"&&(o=`
                <thead>
                    <tr>
                        ${((i=(r=t==null?void 0:t[0])==null?void 0:r.map(a=>`<th>${a}</th>`))==null?void 0:i.join(""))??""}
                    </tr>
                </thead>
            `,t.splice(0,1)),`
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    ${o}
                    <tbody>
                        ${((n=t==null?void 0:t.map(a=>{var d;return`
                            <tr>${((d=a==null?void 0:a.map(p=>`<td>${p}</td>`))==null?void 0:d.join(""))??""}</tr>
                        `}))==null?void 0:n.join(""))??""}
                    </tbody>
                </table>
            </div>
        `}}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"}));class ae extends l{render(){const{service:e,source:t,embed:o,width:r=700,height:i=400,caption:n}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${i}px; flex-direction: column; overflow: hidden;">
                <iframe src="${o}" width="${r}" height="${i}" style="--width:${r}px;--height:${i}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${t}"></iframe>
                ${n?`<div class="caption">${n}</div>`:""}
            </div>
        `}get classes(){const{service:e}=this.block.data;return[e]}}const le=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));class ce extends l{render(){return""}}const de=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"}));class ue extends l{render(){const{text:e,caption:t,alignment:o}=this.block.data;return`
            <div class="text" style="text-align:${o}">${e}</div>
            <div class="caption">${t}</div>
        `}}const he=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"}));class pe extends l{render(){const{items:e,style:t}=this.block.data;return S(t==="ordered"?"ol":"ul",e)}}function S(s,e){return`
            <${s}>
                ${e.map(({content:t,items:o=[]})=>`<li><div>${t}</div>${S(s,o)}</li>`).join("")}
            </${s}>
        `}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"}));class be extends l{render(){const{items:e,style:t}=this.block.data,o=t==="ordered"?"ol":"ul";return`
            <${o}>
                ${e.map(({text:r,checked:i})=>`<li class="${i?"checked":""}">${U({path:i?B:V})}&nbsp;${r}</li>`).join("")}
            </${o}>
        `}}const me=Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"}));class $e extends l{render(){const{type:e,message:t}=this.block.data;return`
            <div class="alert alert-${e}">${t}</div>
        `}}const _e=Object.freeze(Object.defineProperty({__proto__:null,default:$e},Symbol.toStringTag,{value:"Module"}));class ve extends l{render(){const{title:e,message:t}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${e}</h3>
                <p>${t}</p>
            </div>
        `}}const ge=Object.freeze(Object.defineProperty({__proto__:null,default:ve},Symbol.toStringTag,{value:"Module"}));class ye extends l{render(){const{link:e,meta:{image:{url:t},title:o,description:r,keywords:i,site_name:n}}=this.block.data;return`
            <a href="${e}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${t});"></div>
                <div class="info">
                    <h4 class="title">${o}</h4>
                    <p class="description">${r}</p>
                    <div class="keywords">${i}</div>
                    <div class="site">${n}</div>
                </div>
            </a>
        `}}const we=Object.freeze(Object.defineProperty({__proto__:null,default:ye},Symbol.toStringTag,{value:"Module"})),j=Object.freeze(Object.defineProperty({__proto__:null,alert:_e,checklist:me,delimiter:de,embed:le,header:Y,image:se,linkTool:we,list:fe,paragraph:ee,quote:he,raw:re,table:ie,warning:ge},Symbol.toStringTag,{value:"Module"})),h={"call-out":s=>`<div class="tunes tunes-call-out">${s}</div>`,citation:s=>`<div class="tunes tunes-citation">${s}</div>`,details:s=>`<div class="tunes tunes-details">${s}</div>`},je=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),ke=Object.freeze(Object.defineProperty({__proto__:null,textVariant:je},Symbol.toStringTag,{value:"Module"}));function Oe(s,e){var t;if(Object.hasOwn(e.tunes,"textVariant")&&Object.hasOwn(ke,"textVariant")){const o=(h==null?void 0:h[(t=e.tunes)==null?void 0:t.textVariant])??null;if(o)return o(s)}return s}function xe(s){var t,o;const e=[];return(o=(t=s==null?void 0:s.blocks)==null?void 0:t.forEach)==null||o.call(t,r=>{if(Object.hasOwn(j,r.type)){const i=j[r.type].default,n=new i(r);e.push(`
                <div id="${n.id}" class="block block-${r.type} ${n.classes.join(" ")}">
                    ${Oe(n.render(),r)}
                </div>
            `)}}),e.join("")??""}const Se={class:"editor-view-wrapper"},Me=["innerHTML"],Pe=k({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(s){A(n=>({"9f73b9e2":y(t),"152bfa95":y(o)}));const e=I(null),t=s.rtl?"rtl":"ltr",o=s.rtl?"right !important":"left",r=C(()=>xe(s.content)),i=()=>{var a,d;(((d=(a=e.value)==null?void 0:a.querySelectorAll)==null?void 0:d.call(a,".block-embed"))??[]).forEach(p=>{const b=p.querySelector("iframe");b&&b.addEventListener("load",Be=>{})})};return N(()=>{i()}),(n,a)=>(O(),q("div",Se,[H("div",{ref_key:"container",ref:e,innerHTML:r.value,class:"editor-view"},null,8,Me)]))}});const M=(s,e)=>{const t=s.__vccOpts||s;for(const[o,r]of e)t[o]=r;return t},Te=M(Pe,[["__file","EditorView.vue"]]),ze=k({__name:"Content",props:{content:{}},setup(s){return(e,t)=>{var o;return O(),L(Te,{content:(o=e.content.local)==null?void 0:o.blocks},null,8,["content"])}}}),Ee=M(ze,[["__file","Content.vue"]]),Ae=K("content",Ee);Ae.mount();
//# sourceMappingURL=content.js.map
