var f=(r,e,t)=>{if(!e.has(r))throw TypeError("Cannot "+t)};var _=(r,e,t)=>(f(r,e,"read from private field"),t?t.call(r):e.get(r)),m=(r,e,t)=>{if(e.has(r))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(r):e.set(r,t)},h=(r,e,t,a)=>(f(r,e,"write to private field"),a?a.call(r,t):e.set(r,t),t);import{_ as y,c as x}from"../chunk/_plugin-vue_export-helper.js";import{u as S}from"../chunk/m78c574d5c3843a3d.js";import{a as w,i as T,n as g}from"../chunk/strings.js";import{m as M,a as z}from"../chunk/m6cd080c8112b9076.js";import{f as j,c as P,o as V,j as E,k as B,m as k,v as C}from"../chunk/mc55b2a42316522d6.js";import{r as q,u as $}from"../chunk/m6bdda40d8bd2cf5a.js";import"../chunk/m21bbc25c9f3922b4.js";import"../chunk/m64d389f71fee61f4.js";import"../chunk/m14e047058b3edf4a.js";import"../chunk/ma6cfd38af5d4c661.js";var d;class n{constructor(e){m(this,d,void 0);this.block=e,h(this,d,w("block"))}get id(){return`${_(this,d)}-${this.block.id}`}get classes(){return[]}}d=new WeakMap;class A extends n{render(){const{text:e,level:t,alignment:a}=this.block.data;return`
            <h${t} style="text-align: ${a};">${e}</h${t}>
        `}}const L=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));class H extends n{render(){const{text:e,alignment:t}=this.block.data;return`
            <p style="text-align: ${t};">${e}</p>
        `}}const I=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"}));class N extends n{render(){const{file:e,caption:t}=this.block.data;return`
            <figure class="figure" data-size="${e.size}" data-width="${e.width}" data-height="${e.height}" data-mime="${e.mime}" data-bit="${e.bit}">
                <img src="${e.url}" alt="${t||e.url}" style="max-width: 100%;" >
                ${t&&`<figcaption>${t}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:e,stretched:t,withBackground:a}=this.block.data,o=[];return e==="true"&&o.push("image-border"),t==="true"&&o.push("image-stretched"),a==="true"&&o.push("image-bg"),o}}const D=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));class F extends n{render(){const{html:e}=this.block.data;return`
            ${e}
        `}}const G=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"}));class J extends n{render(){var o,l,s;const{withHeadings:e,content:t}=this.block.data;let a="";return e==="true"&&(a=`
                <thead>
                    <tr>
                        ${((l=(o=t==null?void 0:t[0])==null?void 0:o.map(i=>`<th>${i}</th>`))==null?void 0:l.join(""))??""}
                    </tr>
                </thead>
            `,t.splice(0,1)),`
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    ${a}
                    <tbody>
                        ${((s=t==null?void 0:t.map(i=>{var c;return`
                            <tr>${((c=i==null?void 0:i.map(b=>`<td>${b}</td>`))==null?void 0:c.join(""))??""}</tr>
                        `}))==null?void 0:s.join(""))??""}
                    </tbody>
                </table>
            </div>
        `}}const K=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"}));class Q extends n{render(){const{service:e,source:t,embed:a,width:o=700,height:l=400,caption:s}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${l}px; flex-direction: column; overflow: hidden;">
                <iframe src="${a}" width="${o}" height="${l}" style="--width:${o}px;--height:${l}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${t}"></iframe>
                ${s?`<div class="caption">${s}</div>`:""}
            </div>
        `}get classes(){const{service:e}=this.block.data;return[e]}}const R=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"}));class U extends n{render(){return""}}const W=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"}));class X extends n{render(){const{text:e,caption:t,alignment:a}=this.block.data;return`
            <div class="text" style="text-align:${a}">${e}</div>
            <div class="caption">${t}</div>
        `}}const Y=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"}));class Z extends n{render(){const{items:e,style:t}=this.block.data;return O(t==="ordered"?"ol":"ul",e)}}function O(r,e){return`
            <${r}>
                ${e.map(({content:t,items:a=[]})=>`<li><div>${t}</div>${O(r,a)}</li>`).join("")}
            </${r}>
        `}const ee=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"}));class te extends n{render(){const{items:e,style:t}=this.block.data,a=t==="ordered"?"ol":"ul";return`
            <${a}>
                ${e.map(({text:o,checked:l})=>`<li class="${l?"checked":""}">${T({path:l?M:z})}&nbsp;${o}</li>`).join("")}
            </${a}>
        `}}const re=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));class ae extends n{render(){const{type:e,message:t}=this.block.data;return`
            <div class="alert alert-${e}">${t}</div>
        `}}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));class le extends n{render(){const{title:e,message:t}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${e}</h3>
                <p>${t}</p>
            </div>
        `}}const se=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"}));class ne extends n{render(){const{link:e,meta:{image:{url:t},title:a,description:o,keywords:l,site_name:s}}=this.block.data;return`
            <a href="${e}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${t});"></div>
                <div class="info">
                    <h4 class="title">${a}</h4>
                    <p class="description">${o}</p>
                    <div class="keywords">${l}</div>
                    <div class="site">${s}</div>
                </div>
            </a>
        `}}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"}));class ce extends n{render(){const{name:e,bio:t,image:a}=this.block.data;return`
            <div class="card">
                <img src="${a.url}" class="card-img-top" >
                <div class="card-body">
                    <h5 class="card-title">${g(e)}</h5>
                    <p class="card-text">${g(t)}</p>
                </div>
            </div>
        `}}const de=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"})),v=Object.freeze(Object.defineProperty({__proto__:null,Author:de,alert:oe,checklist:re,delimiter:W,embed:R,header:L,image:D,linkTool:ie,list:ee,paragraph:I,quote:Y,raw:G,table:K,warning:se},Symbol.toStringTag,{value:"Module"})),u={"call-out":r=>`<div class="tunes tunes-call-out">${r}</div>`,citation:r=>`<div class="tunes tunes-citation">${r}</div>`,details:r=>`<div class="tunes tunes-details">${r}</div>`},ue=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),be=Object.freeze(Object.defineProperty({__proto__:null,textVariant:ue},Symbol.toStringTag,{value:"Module"}));function pe(r,e){var t;if(Object.hasOwn(e.tunes,"textVariant")&&Object.hasOwn(be,"textVariant")){const a=(u==null?void 0:u[(t=e.tunes)==null?void 0:t.textVariant])??null;if(a)return a(r)}return r}function fe(r){var t,a;const e=[];return(a=(t=r==null?void 0:r.blocks)==null?void 0:t.forEach)==null||a.call(t,o=>{if(Object.hasOwn(v,o.type)){const l=v[o.type].default,s=new l(o);e.push(`
                <div id="${s.id}" class="block block-${o.type} ${s.classes.join(" ")}">
                    ${pe(s.render(),o)}
                </div>
            `)}}),e.join("")??""}const _e={class:"editor-view-wrapper"},me=["innerHTML"],he=j({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(r){S(s=>({"127b79cf":$(t),"0f1ab155":$(a)}));const e=q(null),t=r.rtl?"rtl":"ltr",a=r.rtl?"right !important":"left",o=P(()=>fe(r.content)),l=()=>{var i,c;(((c=(i=e.value)==null?void 0:i.querySelectorAll)==null?void 0:c.call(i,".block-embed"))??[]).forEach(b=>{const p=b.querySelector("iframe");p&&p.addEventListener("load",je=>{})})};return V(()=>{l()}),(s,i)=>(k(),E("div",_e,[B("div",{ref_key:"container",ref:e,innerHTML:o.value,class:"editor-view"},null,8,me)]))}});const ge=y(he,[["__file","EditorView.vue"]]),$e=j({__name:"Content",props:{content:{}},setup(r){return(e,t)=>{var a;return k(),C(ge,{content:(a=e.content.local)==null?void 0:a.blocks},null,8,["content"])}}}),ve=y($e,[["__file","Content.vue"]]),ye=x("content",ve);ye.mount();
//# sourceMappingURL=content.js.map
