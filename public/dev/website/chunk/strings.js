const t=(e,r)=>(e=Math.ceil(e),r=Math.floor(r),Math.floor(Math.random()*(r-e+1)+e)),c=(e="id")=>`${e}-${t(1e3,9999)}-${t(1e5,999999)}-${t(1e3,9999)}-${t(1e6,9999999)}-${t(1e3,9999)}-${t(1e7,99999999)}`;function i(e,r=!1){if(typeof e>"u"||e===null)return"";var o=r||typeof r>"u"?"<br />":"<br>";return(e+"").replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g,"$1"+o+"$2")}function d(e){const{path:r,size:o,viewBox:l,attrs:n,color:a}={size:24,viewBox:"0 0 24 24",attrs:{},...e??{}},$=Object.keys(n).map(s=>`${s}="${n[s]}"`).join(" ");return Object.hasOwn(n,"style")&&n.style.includes("--r")&&(n.style+="transform: rotate(var(--r, 0deg)) scale(var(--sx, 1), var(--sy, 1));"),`
	<svg
		width="${o}"
		height="${o}"
		viewBox="${l}"
		class="${`${a?"text":"default"}-${a??"color"}`}"
		${$}
	>
		<path d="${r}" style="fill: currentColor" />
	</svg>
	`}export{c as a,d as i,i as n};
//# sourceMappingURL=strings.js.map
