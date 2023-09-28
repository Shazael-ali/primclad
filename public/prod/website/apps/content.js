var f=(r,e,t)=>{if(!e.has(r))throw TypeError("Cannot "+t)};var m=(r,e,t)=>(f(r,e,"read from private field"),t?t.call(r):e.get(r)),_=(r,e,t)=>{if(e.has(r))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(r):e.set(r,t)},h=(r,e,t,a)=>(f(r,e,"write to private field"),a?a.call(r,t):e.set(r,t),t);import{c as O}from"../chunk/app.js";import{u as x}from"../chunk/m78c574d5c3843a3d.js";import{a as S,i as w,n as g}from"../chunk/strings.js";import{m as T,a as M}from"../chunk/m6cd080c8112b9076.js";import{d as y,t as z,o as P,e as V,f as B,i as j,p as E}from"../chunk/mc55b2a42316522d6.js";import{r as q,u as $}from"../chunk/m6bdda40d8bd2cf5a.js";import"../chunk/m21bbc25c9f3922b4.js";import"../chunk/m64d389f71fee61f4.js";import"../chunk/ma6cfd38af5d4c661.js";var d;class n{constructor(e){_(this,d,void 0);this.block=e,h(this,d,S("block"))}get id(){return`${m(this,d)}-${this.block.id}`}get classes(){return[]}}d=new WeakMap;class C extends n{render(){const{text:e,level:t,alignment:a}=this.block.data;return`
            <h${t} style="text-align: ${a};">${e}</h${t}>
        `}}const L=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));class A extends n{render(){const{text:e,alignment:t}=this.block.data;return`
            <p style="text-align: ${t};">${e}</p>
        `}}const H=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));class I extends n{render(){const{file:e,caption:t}=this.block.data;return`
            <figure class="figure" data-size="${e.size}" data-width="${e.width}" data-height="${e.height}" data-mime="${e.mime}" data-bit="${e.bit}">
                <img src="${e.url}" alt="${t||e.url}" style="max-width: 100%;" >
                ${t&&`<figcaption>${t}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:e,stretched:t,withBackground:a}=this.block.data,l=[];return e==="true"&&l.push("image-border"),t==="true"&&l.push("image-stretched"),a==="true"&&l.push("image-bg"),l}}const N=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));class D extends n{render(){const{html:e}=this.block.data;return`
            ${e}
        `}}const F=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"}));class G extends n{render(){var l,o,s;const{withHeadings:e,content:t}=this.block.data;let a="";return e==="true"&&(a=`
                <thead>
                    <tr>
                        ${((o=(l=t==null?void 0:t[0])==null?void 0:l.map(i=>`<th>${i}</th>`))==null?void 0:o.join(""))??""}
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
        `}}const J=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"}));class K extends n{render(){const{service:e,source:t,embed:a,width:l=700,height:o=400,caption:s}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${o}px; flex-direction: column; overflow: hidden;">
                <iframe src="${a}" width="${l}" height="${o}" style="--width:${l}px;--height:${o}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${t}"></iframe>
                ${s?`<div class="caption">${s}</div>`:""}
            </div>
        `}get classes(){const{service:e}=this.block.data;return[e]}}const Q=Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"}));class R extends n{render(){return""}}const U=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));class W extends n{render(){const{text:e,caption:t,alignment:a}=this.block.data;return`
            <div class="text" style="text-align:${a}">${e}</div>
            <div class="caption">${t}</div>
        `}}const X=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));class Y extends n{render(){const{items:e,style:t}=this.block.data;return k(t==="ordered"?"ol":"ul",e)}}function k(r,e){return`
            <${r}>
                ${e.map(({content:t,items:a=[]})=>`<li><div>${t}</div>${k(r,a)}</li>`).join("")}
            </${r}>
        `}const Z=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"}));class ee extends n{render(){const{items:e,style:t}=this.block.data,a=t==="ordered"?"ol":"ul";return`
            <${a}>
                ${e.map(({text:l,checked:o})=>`<li class="${o?"checked":""}">${w({path:o?T:M})}&nbsp;${l}</li>`).join("")}
            </${a}>
        `}}const te=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"}));class re extends n{render(){const{type:e,message:t}=this.block.data;return`
            <div class="alert alert-${e}">${t}</div>
        `}}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"}));class le extends n{render(){const{title:e,message:t}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${e}</h3>
                <p>${t}</p>
            </div>
        `}}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"}));class se extends n{render(){const{link:e,meta:{image:{url:t},title:a,description:l,keywords:o,site_name:s}}=this.block.data;return`
            <a href="${e}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${t});"></div>
                <div class="info">
                    <h4 class="title">${a}</h4>
                    <p class="description">${l}</p>
                    <div class="keywords">${o}</div>
                    <div class="site">${s}</div>
                </div>
            </a>
        `}}const ne=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"}));class ie extends n{render(){const{name:e,bio:t,image:a}=this.block.data;return`
            <div class="card">
                <img src="${a.url}" class="card-img-top" >
                <div class="card-body">
                    <h5 class="card-title">${g(e)}</h5>
                    <p class="card-text">${g(t)}</p>
                </div>
            </div>
        `}}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})),v=Object.freeze(Object.defineProperty({__proto__:null,Author:ce,alert:ae,checklist:te,delimiter:U,embed:Q,header:L,image:N,linkTool:ne,list:Z,paragraph:H,quote:X,raw:F,table:J,warning:oe},Symbol.toStringTag,{value:"Module"})),u={"call-out":r=>`<div class="tunes tunes-call-out">${r}</div>`,citation:r=>`<div class="tunes tunes-citation">${r}</div>`,details:r=>`<div class="tunes tunes-details">${r}</div>`},de=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),ue=Object.freeze(Object.defineProperty({__proto__:null,textVariant:de},Symbol.toStringTag,{value:"Module"}));function be(r,e){var t;if(Object.hasOwn(e.tunes,"textVariant")&&Object.hasOwn(ue,"textVariant")){const a=(u==null?void 0:u[(t=e.tunes)==null?void 0:t.textVariant])??null;if(a)return a(r)}return r}function pe(r){var t,a;const e=[];return(a=(t=r==null?void 0:r.blocks)==null?void 0:t.forEach)==null||a.call(t,l=>{if(Object.hasOwn(v,l.type)){const o=v[l.type].default,s=new o(l);e.push(`
                <div id="${s.id}" class="block block-${l.type} ${s.classes.join(" ")}">
                    ${be(s.render(),l)}
                </div>
            `)}}),e.join("")??""}const fe={class:"editor-view-wrapper"},me=["innerHTML"],_e=y({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(r){x(s=>({"127b79cf":$(t),"0f1ab155":$(a)}));const e=q(null),t=r.rtl?"rtl":"ltr",a=r.rtl?"right !important":"left",l=z(()=>pe(r.content)),o=()=>{var i,c;(((c=(i=e.value)==null?void 0:i.querySelectorAll)==null?void 0:c.call(i,".block-embed"))??[]).forEach(b=>{const p=b.querySelector("iframe");p&&p.addEventListener("load",$e=>{})})};return P(()=>{o()}),(s,i)=>(j(),V("div",fe,[B("div",{ref_key:"container",ref:e,innerHTML:l.value,class:"editor-view"},null,8,me)]))}});const he=y({__name:"Content",props:{content:{}},setup(r){return(e,t)=>{var a;return j(),E(_e,{content:(a=e.content.local)==null?void 0:a.blocks},null,8,["content"])}}}),ge=O("content",he);ge.mount();
