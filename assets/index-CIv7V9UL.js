(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=a(r);fetch(r.href,s)}})();const ne={leggings:"Легинсы",outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья",trousers:"Брюки",jeans:"Джинсы"};function n(e,t,...a){return{name:e,hex:t,photos:a}}const S={height:167,bust:88,waist:68,hips:96},Te=[{id:"chernye-bryuki-na-shnurke",name:"Чёрные брюки на шнурке",article:"269573",category:"trousers",modelMeasurements:{...S,size:"S (42-44)"},colors:[n("Чёрный","#20242b","studio-black-drawstring")],measurementGuide:{waist:[104,55,215],hip:[84,110,235],length:[45,355]},measurements:[["S",32,58,101],["M",33,60,102],["L",34,62,103]]},{id:"serye-bryuki-s-pugovicey",name:"Серые брюки с пуговицей",article:"269530",category:"trousers",modelMeasurements:{...S,size:"S (42-44)"},colors:[n("Серый","#545e66","studio-gray-tab")],measurementGuide:{waist:[95,52,218],hip:[77,107,237],length:[42,361]},measurements:[["S",32,57,101],["M",33,59,103],["L",35,61,105]]},{id:"chernye-bryuki-s-pugovicey",name:"Чёрные брюки с пуговицей",article:"269530",category:"trousers",modelMeasurements:{...S,size:"S (42-44)"},colors:[n("Чёрный","#20242b","studio-black-tab")],measurementGuide:{waist:[107,55,212],hip:[83,110,235],length:[45,360]},measurements:[["S",32,57,101],["M",33,59,103],["L",35,61,105]]},{id:"serye-bryuki-na-shnurke",name:"Серые брюки на шнурке",article:"263552",category:"trousers",modelMeasurements:{...S,size:"S (42-44)"},colors:[n("Серый","#545e66","studio-gray-drawstring")],measurementGuide:{waist:[93,50,224],hip:[77,105,241],length:[40,363]},measurements:[["S",34,56,100],["M",36,59,102],["L",37,62,103]]},{id:"chernye-dzhinsy-klesh",name:"Чёрные джинсы клёш",article:"73857",category:"jeans",colors:[n("Чёрный","#20242b","studio-black-flare")],modelMeasurements:{...S,size:"26"},measurementGuide:{waist:[108,51,211],hip:[97,106,221],length:[41,362],hem:[56,349,153]},measurements:[["26",31,42,106,29.5],["27",32,44,107,30.5],["28",34,45,107,31],["29",34.5,47,108,31.5],["30",36,48,109,32.5],["31",37.5,49,110,33]]},{id:"temno-sinie-dzhinsy-klesh",name:"Тёмно-синие джинсы клёш",article:"73857",category:"jeans",colors:[n("Тёмно-синий","#23314d","studio-indigo-flare")],modelMeasurements:{...S,size:"27"},measurementGuide:{waist:[110,48,208],hip:[99,103,219],length:[38,359],hem:[65,347,154]},measurements:[["26",30,42,107,29],["27",32,44,107,30],["28",34,46,108,31],["29",35,46,109,31.5],["30",36.5,47,110,32],["31",37,48,110,33]]},{id:"ugolnye-dzhinsy-klesh",name:"Тёмно-коричневые джинсы клёш",article:"962",category:"jeans",colors:[n("Тёмно-коричневый","#2c292b","studio-wide-flare")],modelMeasurements:{...S,size:"25"},measurementGuide:{waist:[107,49,211],hip:[98,104,219],length:[39,362],hem:[67,350,151]},measurements:[["25",31,43,110,27.5],["26",32,44,111,28],["27",33,45,111,29],["28",34,46,112,29],["29",34.5,46,112,29.5],["30",36.5,47,113,30],["31",37,48,113,30.5]]}],Ee=[{id:"steganaya-kurtka",name:"Белая стёганая куртка на молнии",category:"outerwear",colors:[n("Белый","#efefec","studio-puffer-white-v2")]},{id:"steganaya-kurtka-temno-sinyaya",name:"Тёмно-синяя стёганая куртка на молнии",category:"outerwear",colors:[n("Тёмно-синий","#283750","studio-puffer-navy-v2")]},{id:"kurtka-s-kontrastnym-vorotnikom",name:"Куртка с контрастным воротником",category:"outerwear",colors:[n("Серо-зелёный","#969d8f","studio-jacket-contrast-collar-v2")]},{id:"ukorochennaya-kurtka-s-latskanami",name:"Светло-серая укороченная куртка с лацканами",category:"outerwear",colors:[n("Светло-серый","#c4c9c4","studio-cropped-jacket-light-v2")]},{id:"ukorochennaya-kurtka-s-latskanami-sero-zelenaya",name:"Серо-зелёная укороченная куртка с лацканами",category:"outerwear",colors:[n("Серо-зелёный","#969b91","studio-cropped-jacket-sage-v2")]},{id:"kurtka-kosuha-s-remnem",name:"Чёрная куртка-косуха с ремнём",category:"outerwear",colors:[n("Чёрный","#22252b","studio-biker-jacket-black-v2")]},{id:"kurtka-kosuha-s-remnem-sero-sinyaya",name:"Серо-синяя куртка-косуха с ремнём",category:"outerwear",colors:[n("Серо-синий","#526477","studio-biker-jacket-slate-blue-v2")]},{id:"trikotazhnaya-kofta-na-molnii",name:"Светло-серая трикотажная кофта на молнии",category:"knit",colors:[n("Светло-серый","#c5c6c8","studio-zip-knit-light-grey-v2")]},{id:"trikotazhnaya-kofta-na-molnii-sinyaya",name:"Синяя трикотажная кофта на молнии",category:"knit",colors:[n("Синий меланж","#506881","studio-zip-knit-blue-v2")]},{id:"vyazanoe-polo",name:"Молочное вязаное поло",category:"knit",colors:[n("Молочный","#e7e0cc","studio-knit-polo-ivory-v2")]},{id:"vyazanoe-polo-sero-goluboe",name:"Серо-голубое вязаное поло",category:"knit",colors:[n("Серо-голубой","#c6d0d5","studio-knit-polo-pale-blue-v2")]},{id:"vyazanoe-polo-grafitovoe",name:"Графитовое вязаное поло",category:"knit",colors:[n("Графитовый","#394655","studio-knit-polo-charcoal-v2")]}],E=[...Ee.map(e=>({...e,price:null,sizes:[]})),...Te.map(e=>({...e,price:null,sizes:e.measurements.map(([t])=>t)})),{id:"kurtka-so-stoykoy",name:"Куртка с воротником-стойкой",category:"outerwear",price:null,sizes:[],colors:[n("Бежевый","#b6b09b","brief-jacket-flat","brief-jacket-fit")]},{id:"chernyy-trikotazhnyy-komplekt",name:"Чёрный трикотажный комплект",category:"knit",price:null,sizes:[],colors:[n("Чёрный","#222222","brief-set-flat","brief-set-fit")],modelMeasurements:{height:167,bust:88,waist:68,hips:96}},{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[n("Молочный","#e3d8c6","outerwear-1","outerwear-2"),n("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[n("Шоколадный","#5a3d32","bags-1","bags-2"),n("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[n("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[n("Серый","#91908d","knit-1","knit-2"),n("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[n("Мокко","#57433b","dresses-1","dresses-2"),n("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[n("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[n("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[n("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[n("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],g=new Map(E.map(e=>[e.id,e])),V=[["A","Полуобхват талии"],["B","Полуобхват бёдер"],["C","Длина изделия"],["D","Ширина низа"]];function Pe(e){return e?.hem?V:V.slice(0,3)}function R([e,t,a]){return`M${e} ${t}H${a} M${e} ${t-4}v8 M${a} ${t-4}v8`}function G([e,t,a]){return[(e+a)/2,t]}function Ie({waist:e,hip:t,length:a,hem:o}){const[r,s]=a,i=[R(e),R(t),`M286 ${r}V${s} M282 ${r}h8 M282 ${s}h8`],d=[G(e),G(t),[286,(r+s)/2]];return o&&(i.push(R(o)),d.push(G(o))),`<svg class="measurement-lines" viewBox="0 0 320 400" aria-hidden="true">
      <path class="measurement-line-outline" d="${i.join(" ")}"/>
      <path d="${i.join(" ")}"/>
      ${d.map(([p,v],B)=>`
        <circle cx="${p}" cy="${v}" r="10"/>
        <text x="${p}" y="${v}">${V[B][0]}</text>
      `).join("")}
    </svg>`}const h=document.querySelector("#app"),l=document.querySelector("#dialog"),y=document.querySelector("#notice"),Z=document.querySelector("#notice-status"),Ne=document.querySelector('[name="theme-color"]'),b={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},le=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],He=[["catalog-graphite-cutout","chernyy-trikotazhnyy-komplekt","Тёмно-графитовый комплект на модели"],["catalog-jacket-cutout","kurtka-so-stoykoy","Куртка с воротником-стойкой на модели"],["catalog-coat-cutout","molochnaya-shuba","Молочная шуба на модели"]],Oe=5500,ce=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;document.documentElement.toggleAttribute("data-native-link-preview",ce);const De={grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',"new-tab":'<path d="M13 5h6v6m0-6-8 8m5 1v5H5V8h5"/>',link:'<path d="M10 13.5l4-4m-6 7.5-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m5-3 1-1a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="M21.5 3.8 2.9 11c-.8.3-.8.8-.2 1l4.8 1.5 11-7c.5-.3.9-.1.5.2l-8.9 8-.4 4.5c.6 0 .8-.3 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.9l3.2-14.4c.3-1.3-.5-1.5-1.4-.9Z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="17.5" cy="6.8" r="1.2"/>',tiktok:'<path d="M14 2h3.2a5.1 5.1 0 0 0 4.8 4.9v3.2a8.5 8.5 0 0 1-4.8-1.5v7a6.4 6.4 0 1 1-6.4-6.4l1 .1v3.3a3.1 3.1 0 1 0 2.2 3V2Z"/>'};function c(e){return`<svg class="icon icon--${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${De[e]}</svg>`}function f(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const de=new Intl.NumberFormat("ru-RU"),k=e=>e===null?"Цена уточняется":`${de.format(e)} ₽`;function U(e,t){try{return JSON.parse(localStorage.getItem(`store:${e}`))??t}catch{return t}}function N(e,t){try{localStorage.setItem(`store:${e}`,JSON.stringify(t))}catch{}}const ae=U("favorites",[]),$=new Set(Array.isArray(ae)?ae.filter(e=>g.has(e)):[]),oe=U("cart",[]);let m=Array.isArray(oe)?oe.filter(Be):[];const W=new Map,se=new Map,P=new Map,re=U("theme","light");let M=re==="black"||re==="dark"?"black":"light",j={page:"catalog",hash:b.catalog},u=ue(),Y,F,X,T;he();history.scrollRestoration="manual";const _=new ResizeObserver(()=>{const e=h.querySelector(".catalog-categories"),t=e?.querySelector("[aria-current]");if(!t||e.scrollWidth<=e.clientWidth)return;const a=t.getBoundingClientRect(),o=e.getBoundingClientRect();e.scrollLeft+=a.left-o.left-(o.width-a.width)/2});D("page");function Be(e){const t=e&&g.get(e.id);return!!(t&&t.price!==null&&t.colors[e.color]&&(t.sizes.length?t.sizes.includes(e.size):e.size===null)&&Number.isInteger(e.quantity)&&e.quantity>0)}function ue(){const e=!location.hash||location.hash==="#/"?b.catalog:location.hash,[t,a]=e.slice(1).split("?"),o=new URLSearchParams(a),r=/^\/product\/([a-z0-9-]+)$/.exec(t),s=r?"product":Object.keys(b).find(p=>b[p].slice(1)===t)||"missing",i=o.get("sort"),d=o.get("category");return{hash:e,page:s,product:r&&g.get(r[1]),sort:["asc","desc"].includes(i)?i:"",category:Object.hasOwn(ne,d)?d:""}}function J({sort:e="",category:t=""}={}){const a=new URLSearchParams;return e&&a.set("sort",e),t&&a.set("category",t),b.catalog+(a.size?`?${a}`:"")}function x(e){return`#/product/${e.id}`}function he(){document.documentElement.dataset.theme=M,Ne.content=M==="black"?"#000000":"#ffffff",h.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",pe())}function pe(){return M==="black"?"Включить белую тему":"Включить чёрную тему"}function me(){return m.reduce((e,t)=>e+t.quantity,0)}function ge(e){const t=u.page==="product"?j.page:u.page;return`<nav class="nav nav--${e}" aria-label="Разделы магазина">
    ${le.map(([a,o,r])=>{const s=a==="cart"?me():0,i=a===t;return`<a href="${b[a]}" ${i?'aria-current="page"':""}>
        <span class="nav-icon">${c(r)}${a==="cart"?`<span class="nav-count" ${s?"":"hidden"} aria-hidden="true">${s}</span>`:""}</span>
        <span>${o}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${s?`, товаров: ${s}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function Re(){return`<header class="site-header${u.product?" site-header--product":""}">
    <div class="shell header-inner">
      <a class="wordmark" href="${b.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${ge("desktop")}
      ${Fe()}
    </div>
  </header>`}function Ge(e){return`<div class="detail-toolbar">
      <div class="shell detail-tools">
        <a class="back-link" href="${f(j.hash)}">${c("back")} ${le.find(([t])=>t===j.page)[1]}</a>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${c("share")}</button>
          ${O(e)}
        </div>
      </div>
    </div>`}function We(){return`<div class="mobile-dock">${ge("mobile")}</div>`}function Fe(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${pe()}">
    ${c("theme-star")}${c("theme-moon")}
  </button>`}function K(e){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${e}</h1></div>`}function _e(){const e=E.filter(a=>!u.category||a.category===u.category),t=u.sort==="asc"?1:-1;return u.sort?e.sort((a,o)=>a.price===null||o.price===null?+(a.price===null)-+(o.price===null):t*(a.price-o.price)):e}function Ve(){const e=_e(),t=[["","Все вещи"],...Object.entries(ne).filter(([a])=>E.some(o=>o.category===a))];return`<div class="content-shell catalog-shell">
    <h1 class="sr-only" id="page-title" tabindex="-1">Каталог</h1>
    ${u.category?"":Ze()}
    <div class="shell">
      <nav class="catalog-categories" aria-label="Категории товаров">
        ${t.map(([a,o])=>`<a href="${J({...u,category:a})}"${a===u.category?' aria-current="page"':""}>${o}</a>`).join("")}
      </nav>
      <div class="catalog-tools">
        <span class="catalog-count">${Ue(e.length)}</span>
        <label class="sort"><span class="sr-only">Сортировка</span>
          <select id="sort-order">
            ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,o])=>`<option value="${a}" ${a===u.sort?"selected":""}>${o}</option>`).join("")}
          </select>${c("down")}
        </label>
      </div>
      ${e.length?fe(e):H("grid","В этой категории пока нет товаров","","Все вещи",b.catalog)}
    </div>
  </div>
  ${Xe(t)}`}function Xe(e){return`<footer class="catalog-footer">
    <div class="shell">
      <h2>Женский магазин одежды</h2>
      <div class="catalog-footer-columns">
        <nav aria-label="Каталог в подвале">
          <h3>Каталог</h3>
          <ul>${e.map(([t,a])=>`<li><a href="${J({category:t})}">${a}</a></li>`).join("")}</ul>
        </nav>
        <div class="catalog-footer-contacts">
          <section>
            <h3>Поддержка</h3>
            <div class="catalog-footer-icons">
              <span role="img" aria-label="Telegram">${c("telegram")}</span>
            </div>
          </section>
          <section>
            <h3>Соцсети</h3>
            <div class="catalog-footer-icons">
              <a href="https://t.me/Adilial_shop" target="_blank" rel="noopener noreferrer" aria-label="Telegram">${c("telegram")}</a>
              <a href="https://www.tiktok.com/@adilial_shop?_r=1&amp;_t=ZP-9C5SvniDajn" target="_blank" rel="noopener noreferrer" aria-label="TikTok">${c("tiktok")}</a>
              <a href="https://www.instagram.com/adilial_shop?cnvx=MXB5NmVyYnlheXJmcA%3D%3D&amp;utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${c("instagram")}</a>
            </div>
          </section>
        </div>
      </div>
    </div>
  </footer>`}function Ze(){return`<section class="shell catalog-feature" aria-label="Подборка образов" data-gallery="catalog-feature">
    <div class="gallery-track" tabindex="0" aria-label="Фото подборки">
      ${He.map(([e,t,a])=>`<a class="gallery-shot" draggable="false" href="${x(g.get(t))}">
        <img src="/adilial/images/${e}.webp" alt="${f(a)}" decoding="async" draggable="false">
      </a>`).join("")}
    </div>
  </section>`}function Ue(e){const t=new Intl.PluralRules("ru").select(e);return`${e} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[t]}`}function H(e,t,a,o,r){return`<section class="empty">
    <span class="empty-symbol">${c(e)}</span>
    <h2>${t}</h2>${a?`<p>${a}</p>`:""}
    ${o?`<a class="button button--primary" href="${r}">${o}</a>`:""}
  </section>`}function fe(e){return`<div class="product-grid">${e.map(t=>ve(t)).join("")}</div>`}function z(e,t,a=!0,o=!1){const r=e.startsWith("size-guide-"),s=e.startsWith("studio-"),i=s?"photo--studio":e.endsWith("-flat")?"photo--contained":"",[d,p]=r?[640,772]:s?[800,1e3]:o?[750,900]:[540,660];return`<img${i?` class="${i}"`:""} src="/adilial/images/${e}.webp" alt="${f(t)}" width="${d}" height="${p}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function Q(e,t,a=0){const o=t==="card",r=e.colors[a].photos,s=`${e.name}, ${e.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${t}" data-gallery="${t}:${e.id}:${a}">
    <div class="gallery-track" ${!o&&r.length>1?'tabindex="0"':""} aria-label="${f(`Фото: ${e.name}`)}">
      ${r.map((i,d)=>`<div class="gallery-shot">${z(i,o?"":`${s}, фото ${d+1}`,o||d>0,!o)}</div>`).join("")}
    </div>
    ${!o&&r.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${r.map((i,d)=>`<button type="button" data-slide="${d}" aria-label="Фото ${d+1}" aria-pressed="${d===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!o&&r.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${c("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${c("next")}</button>`:""}
  </div>`}function O(e,t=""){const a=$.has(e.id);return`<button class="icon-button favorite-button ${t}" data-favorite="${e.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${e.name}">${c("heart")}</button>`}function be(e){return`<span class="product-size">${f(e)}</span>`}function ye(e,t,a=!1){return e.colors.length<2?"":`<fieldset class="options color-options">
    <legend${a?"":' class="sr-only"'}>Цвет${a?` <span data-color-name aria-live="polite">${f(e.colors[t.color].name)}</span>`:""}</legend>
    <div class="color-list">${e.colors.map(({name:o,hex:r},s)=>`
      <button class="color-swatch" type="button" data-color-product="${e.id}" data-color-index="${s}" aria-label="${f(o)}" title="${f(o)}" aria-pressed="${s===t.color}">
        <span style="--swatch-color: ${r}"></span>
      </button>`).join("")}</div>
  </fieldset>`}function ve(e,{swipePhotos:t=!0}={}){const a=w(e);return`<article class="product-card">
    <a class="card-link" href="${x(e)}" data-preview-product="${e.id}">
      ${t?Q(e,"card",a.color):`<div class="gallery-track related-product-cover">
        <div class="gallery-shot">${z(e.colors[a.color].photos[0],"")}</div>
      </div>`}
      <div class="card-content">
        <h2>${e.name}</h2>
        <p class="card-price">${k(e.price)}</p>
      </div>
    </a>
    ${t?ye(e,a):""}
    <div class="card-actions">
      ${O(e,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${e.id}" aria-label="Выбрать вариант: ${e.name}">${c("bag")}</button>
    </div>
  </article>`}function Ye(){const e=E.filter(t=>$.has(t.id));return`<div class="shell content-shell">
    ${K("Избранное")}
    ${e.length?fe(e):H("heart","В избранном пока ничего нет")}
  </div>`}function Je(e){return{size:e.sizes.length===1?e.sizes[0]:null,color:0}}function w(e){return W.has(e.id)||W.set(e.id,Je(e)),W.get(e.id)}function Ke(e,t){return e.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${e.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===t.size?"checked":""}>${be(a)}</label>`).join("")}</div>
  </fieldset>`:""}function Qe(e){const t=Pe(e.measurementGuide);return`<details class="specs size-guide">
    <summary>Размерная сетка${c("down")}</summary>
    ${e.measurementGuide?`<figure class="measurement-figure">
      <div class="measurement-diagram">
        ${z(e.colors[0].photos[0],e.name)}
        ${Ie(e.measurementGuide)}
      </div>
      <figcaption class="measurement-caption">
        ${t.map(([a,o])=>`<span><strong>${a}</strong> — ${o}</span>`).join("")}
      </figcaption>
    </figure>`:""}
    ${e.measurements?`<table class="measurement-table">
      <caption>Замеры изделия, см</caption>
      <thead><tr><th scope="col"><span class="sr-only">Замер</span></th>${e.measurements.map(([a])=>`<th scope="col">${f(a)}</th>`).join("")}</tr></thead>
      <tbody>${t.map(([a,o],r)=>`<tr>
        <th scope="row" aria-label="${a} — ${o}">${a}</th>${e.measurements.map(([,...s])=>`<td>${de.format(s[r])}</td>`).join("")}
      </tr>`).join("")}</tbody>
    </table>`:'<p class="purchase-note">Точные замеры уточняются.</p>'}
  </details>`}function et(e){const t=w(e),a=e.price!==null&&e.sizes.length>0,o=e.modelMeasurements,r=[["Артикул",e.article],["Цвет",e.colors[t.color].name],["Размерный ряд",e.measurements&&e.sizes.join(", ")],["Рост модели",o&&`${o.height} см`],["Грудь, талия, бёдра",o&&`${o.bust}–${o.waist}–${o.hips} см`],["Размер на модели",o?.size],["Материал",e.material],["Крой",e.fit],["Габариты",e.dimensions]].filter(([,s])=>s);return`<div class="detail">
    <div class="shell detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${Q(e,"detail",t.color)}</div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${e.name}</h1>
        <p class="detail-price">${k(e.price)}</p>
        ${ye(e,t,!0)}
        ${a?`<form class="purchase" data-purchase="${e.id}">
          ${Ke(e,t)}
          <button type="submit" class="button button--primary detail-buy">${c("bag")} Добавить в корзину</button>
        </form>`:e.measurements?"":`<p class="purchase-note">${we(e)}</p>`}
        <details class="specs">
          <summary>Характеристики${c("down")}</summary>
          <dl>${r.map(([s,i])=>`<div><dt>${s}</dt><dd${s==="Цвет"?" data-color-name":""}>${i}</dd></div>`).join("")}</dl>
        </details>
        ${Qe(e)}
      </section>
    </div>
    ${tt(e)}
  </div>`}function tt(e){const t=E.filter(s=>s.id!==e.id),a=t.filter(s=>s.category===e.category),o=t.filter(s=>s.category!==e.category&&s.category!=="bags"&&s.price!==null),r=[...a,...o].slice(0,4);return r.length?`<section class="shell related-products" aria-labelledby="related-products-title">
    <h2 id="related-products-title">Похожие товары</h2>
    <div class="product-grid related-products-track" tabindex="0" role="group" aria-labelledby="related-products-title">
      ${r.map(s=>ve(s,{swipePhotos:!1})).join("")}
    </div>
  </section>`:""}function at(){const e=m.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${m.map((t,a)=>{const o=g.get(t.id),r=o.colors[t.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${x(o)}">${z(r.photos[0],o.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${o.name}${t.size?`, размер ${t.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${x(o)}">${o.name}</a></h2>
          <ul class="cart-variant">${te(o,t.size).map(s=>`<li>${s}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${k(o.price*t.quantity)}</strong>
            ${t.quantity>1?`<span>${k(o.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${t.quantity===1?"disabled":""}>${c("minus")}</button>
              <span>${t.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${c("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${O(o)}
              <button class="icon-button" type="button" data-remove="${a}" aria-label="Убрать из корзины: ${o.name}">${c("trash")}</button>
            </div>
          </div>
        </div>
      </li>`}).join("")}</ul>
    </div>
    <aside class="cart-total" aria-label="Итого по выбранным товарам">
      <div><strong>Итого</strong><strong data-selected-total aria-live="polite"></strong></div>
      <button class="button button--primary" type="button" data-open-checkout>Оформить заказ</button>
    </aside>
  </div>`:H("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",b.catalog);return`<div class="shell content-shell">
    ${K("Корзина")}
    ${e}
  </div>`}function ot(){return`<div class="shell content-shell">${K("Страница не найдена")}${H("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",b.catalog)}</div>`}function D(e=""){const t={catalog:Ve,favorites:Ye,cart:at},a=u.page==="product"&&u.product?et(u.product):(t[u.page]||ot)(),o=document.activeElement,r=!e&&o?.dataset.quantity!==void 0?[o.dataset.quantity,o.dataset.delta]:null;document.body.dataset.page=u.page;const s=u.product?Ge(u.product):"";h.innerHTML=`${Re()}<main id="main-content" data-entrance="${e}">${s}${a}</main>${We()}`,T=document.querySelector("#page-title"),document.title=`${T.textContent.trim()} — Adilial`,$e(h),st(),_.disconnect();const i=h.querySelector(".catalog-categories");i&&(_.observe(i),_.observe(i.querySelector("[aria-current]")));const d=h.querySelector(".related-products-track");if(d&&ke(d),Ce(),r){const p=[...h.querySelectorAll(`[data-quantity="${r[0]}"]:not(:disabled)`)];(p.find(v=>v.dataset.delta===r[1])||p[0])?.focus({preventScroll:!0})}}function $e(e){e.querySelectorAll("[data-gallery]").forEach(t=>{const a=t.querySelector(".gallery-track"),o=t.dataset.gallery,r=[...t.querySelectorAll("[data-slide]")],s=P.get(o)||0;a.scrollLeft=a.clientWidth*s,i(s),a.addEventListener("scroll",()=>{const d=Math.round(a.scrollLeft/(a.clientWidth||1));P.set(o,d),i(d)},{passive:!0});function i(d){r.forEach((p,v)=>p.setAttribute("aria-pressed",String(v===d))),t.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",d<=0),t.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",d>=r.length-1)}})}function I(e,t){const a=e.querySelector(".gallery-track"),o=Math.max(0,Math.min(t,a.children.length-1));a.scrollTo({left:a.clientWidth*o,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function st(){clearTimeout(F);const e=h.querySelector(".catalog-feature");if(!e)return;const t=e.querySelector(".gallery-track"),a=matchMedia("(prefers-reduced-motion: reduce)");function o(){clearTimeout(F),!a.matches&&(F=setTimeout(()=>{if(e.getBoundingClientRect().bottom>0&&!document.hidden&&!l.open&&!e.querySelector(":focus-visible")&&!t.matches(":active, .is-dragging")){const s=Math.round(t.scrollLeft/t.clientWidth);I(e,(s+1)%t.children.length)}o()},Oe))}t.addEventListener("scroll",o,{passive:!0}),ke(t),o()}function ke(e){let t=null,a=!1,o;e.addEventListener("dragstart",s=>s.preventDefault()),e.addEventListener("pointerdown",s=>{s.pointerType!=="mouse"||s.button!==0||s.target.closest("button")||(t={id:s.pointerId,x:s.clientX,left:e.scrollLeft},a=!1)}),e.addEventListener("pointermove",s=>{if(t?.id!==s.pointerId)return;const i=t.x-s.clientX;!a&&Math.abs(i)<6||(a||(a=!0,e.setPointerCapture(s.pointerId),clearTimeout(o),e.classList.remove("is-settling"),e.classList.add("is-dragging")),e.scrollLeft=t.left+i)});function r(s){if(t?.id===s.pointerId){if(a){const i=t.x-s.clientX,d=rt(e,t.left,i);e.classList.replace("is-dragging","is-settling"),e.scrollTo({left:d,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),o=setTimeout(()=>e.classList.remove("is-settling"),550)}t=null}}e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",s=>{a||r(s)}),e.addEventListener("click",s=>{a&&s.detail>0&&s.preventDefault(),a=!1})}function rt(e,t,a){const o=e.firstElementChild,r=e.scrollWidth-e.clientWidth,s=[...new Set([...e.children].map(p=>Math.min(r,p.offsetLeft-o.offsetLeft)))],i=p=>s.reduce((v,B,je)=>Math.abs(B-p)<Math.abs(s[v]-p)?je:v,0),d=i(e.scrollLeft);return d!==i(t)||Math.abs(a)<Math.min(64,o.clientWidth*.25)?s[d]:s[d+Math.sign(a)]??s[d]}function it(e){if($.has(e)?$.delete(e):$.add(e),N("favorites",[...$]),u.page==="favorites"){const a=[...h.querySelectorAll("[data-favorite]")].findIndex(r=>r.dataset.favorite===e);D();const o=h.querySelectorAll("[data-favorite]");l.open||(o[a]||o[a-1]||T).focus({preventScroll:!0})}document.querySelectorAll(`[data-favorite="${e}"]`).forEach(t=>{const a=$.has(e);t.setAttribute("aria-pressed",String(a)),t.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${g.get(e).name}`)}),$.has(e)?Se(g.get(e),"favorites"):ee("Убрано из избранного")}function we(e){return e.price===null&&e.sizes.length?"Цена уточняется.":e.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function nt(e){const t=e.sizes.length&&e.price!==null;l.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button>
    </div>
    ${t?`<div class="size-list" aria-label="Выберите размер">
      ${e.sizes.map(a=>`<button class="product-size quick-size" type="button" data-quick-size="${f(a)}" data-product="${e.id}" aria-label="Добавить размер ${f(a)} в корзину">${f(a)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${we(e)}</p>`}
  </div>`,l.open?l.querySelector("#dialog-title").focus():l.showModal()}function ee(e){qe(`${c("check")}<span>${e}</span>`,e)}function te(e,t){return[t&&`Размер: ${be(t)}`,e.article&&`Артикул: ${e.article}`].filter(Boolean)}function Se(e,t,a){const o=t==="cart",r=o?`Товар добавлен в корзину (${a.quantity})`:"Товар добавлен в избранное",s=e.colors[(a??w(e)).color],i=te(e,a?.size);qe(`
    <div class="notice-heading">
      <strong>${r}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${c("close")}</button>
    </div>
    <div class="notice-item">
      ${z(s.photos[0],"",!1)}
      <div>
        <p>${e.name}</p>
        <ul>${i.map(d=>`<li>${d}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${b[t]}">Перейти ${o?"в корзину":"в избранное"}</a>
  `,`${r}: ${e.name}`,!0)}function qe(e,t,a=!1){A(),X=document.activeElement,y.classList.toggle("notice--product",a),y.innerHTML=e,y.hidden=!1,y.classList.add("is-visible"),Z.textContent=t,Y=setTimeout(a?ze:A,a?3e3:2300)}function ze(){y.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&y.matches(":hover")?Y=setTimeout(ze,1e3):A()}function A(){clearTimeout(Y),y.contains(document.activeElement)&&X?.isConnected&&X.focus({preventScroll:!0}),y.hidden=!0,y.classList.remove("is-visible"),y.textContent="",Z.textContent=""}function Me(){N("cart",m);const e=me();document.querySelectorAll(".nav-count").forEach(t=>{t.textContent=e,t.hidden=e===0}),document.querySelectorAll(".cart-count-text").forEach(t=>{t.textContent=e?`, товаров: ${e}`:""})}function lt(e){const t=g.get(e.dataset.purchase),a=w(t);if(!a.size){const o=e.querySelector('[data-option-group="size"]');o.querySelector(".option-error")?.remove();const r=document.createElement("p");r.className="option-error",r.setAttribute("role","alert"),r.textContent="Выберите размер",o.append(r),o.querySelector("input").focus({preventScroll:!0}),o.scrollIntoView({block:"center"});return}Le(t,a)}function Le(e,t){if(e.price===null||!e.sizes.includes(t.size))return;const a=m.find(r=>r.id===e.id&&r.color===t.color&&r.size===t.size),o=(a?.quantity??0)+1;a?a.quantity=o:m.push({id:e.id,...t,quantity:o}),Me(),l.open&&l.close(),Se(e,"cart",{...t,quantity:o})}function ct(e){const t=e.closest("[data-purchase]");w(g.get(t.dataset.purchase)).size=e.value,e.closest("fieldset").querySelector(".option-error")?.remove()}function dt(e){const t=g.get(e.dataset.colorProduct),a=Number(e.dataset.colorIndex),o=w(t);if(o.color===a)return;o.color=a;const r=e.closest(".product-card"),s=r?.querySelector(".card-link")??h.querySelector("#detail-media");s.querySelector(".gallery").outerHTML=Q(t,r?"card":"detail",a),$e(s),e.closest(".color-options").querySelectorAll("[data-color-index]").forEach(i=>{i.setAttribute("aria-pressed",String(i===e))}),e.closest(".detail-info")?.querySelectorAll("[data-color-name]").forEach(i=>{i.textContent=t.colors[a].name})}async function ie(e,t=!1){const a={title:e.name,url:new URL(x(e),location.href).href};try{navigator.share&&!t?(await navigator.share(a),l.open&&l.close()):(await navigator.clipboard.writeText(a.url),l.open&&l.close(),ee("Ссылка скопирована"))}catch(o){if(o.name==="AbortError")return;l.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${f(a.url)}" readonly autofocus></label>`,l.open||l.showModal(),l.querySelector("input").select()}}function ut(e){const t=g.get(e.dataset.previewProduct),a=e.querySelector(".gallery-track"),o=Math.round(a.scrollLeft/(a.clientWidth||1)),r=t.colors[w(t).color].photos,s=r[o]??r[0],i=x(t);l.innerHTML=`<div class="card-preview">
    <div class="card-preview-product">
      <a class="card-preview-link" href="${i}">
        <div class="card-preview-photo">${z(s,"",!1)}</div>
        <h2 id="dialog-title" tabindex="-1" autofocus>${f(t.name)}</h2>
        <p class="card-price">${k(t.price)}</p>
      </a>
      <button class="icon-button card-preview-close" type="button" data-close-dialog aria-label="Закрыть предпросмотр">${c("close")}</button>
      <div class="card-preview-controls">
        ${O(t)}
        <button class="icon-button" type="button" data-quick="${t.id}" aria-label="Выбрать вариант: ${f(t.name)}">${c("bag")}</button>
      </div>
    </div>
    <div class="card-preview-actions">
      <a href="${i}">${c("next")} Открыть товар</a>
      <a href="${i}" target="_blank" rel="noopener">${c("new-tab")} Открыть в новой вкладке</a>
      <button type="button" data-copy-product="${t.id}">${c("link")} Скопировать ссылку</button>
      <button type="button" data-share="${t.id}">${c("share")} Поделиться</button>
    </div>
  </div>`,e.focus({preventScroll:!0}),l.showModal()}function ht(e){const t=Number(e.dataset.remove??e.dataset.quantity);m[t]&&(e.hasAttribute("data-remove")?(m.splice(t,1),ee("Товар убран из корзины")):m[t].quantity=Math.max(1,m[t].quantity+Number(e.dataset.delta)),Me(),D(),e.hasAttribute("data-remove")?(h.querySelectorAll("[data-remove]")[t]||h.querySelector("[data-remove]")||T).focus({preventScroll:!0}):Z.textContent=`Количество: ${m[t].quantity}`)}function xe(){return m.filter(e=>e.selected!==!1)}function Ae(e){return e.reduce((t,a)=>t+g.get(a.id).price*a.quantity,0)}function Ce(){const e=h.querySelector("[data-cart-select-all]");if(!e)return;const t=xe();e.checked=t.length===m.length,e.indeterminate=t.length>0&&!e.checked,h.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=m[Number(a.dataset.cartSelect)].selected!==!1}),h.querySelector("[data-selected-total]").textContent=k(Ae(t)),h.querySelector("[data-open-checkout]").disabled=t.length===0}function pt(){const e=xe();e.length&&(A(),l.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button>
  </div>
  <ul class="checkout-items">${e.map(t=>{const a=g.get(t.id),o=a.colors[t.color];return`<li>
      ${z(o.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${te(a,t.size).join(" · ")}</p>
        <p>${t.quantity} шт. · ${k(a.price*t.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${k(Ae(e))}</strong></div>
  <div class="checkout-methods">
    <p class="checkout-note">Пример оформления. Заказ, данные и оплата не отправляются.</p>
    <details class="specs">
      <summary>Через Telegram${c("down")}</summary>
      <p class="purchase-note">Состав заказа открывается в чате магазина. Доставку и оплату подтверждает менеджер.</p>
      <button class="button button--secondary" type="button" data-checkout-example="telegram">Перейти в Telegram</button>
    </details>
    <details class="specs">
      <summary>На сайте${c("down")}</summary>
      <form class="checkout-preview" data-checkout-preview>
        <label>Как сообщить о статусе
          <select data-checkout-contact><option value="email">По почте</option><option value="tel">По телефону</option></select>
        </label>
        <label><span data-contact-label>Электронная почта</span><input type="email" placeholder="name@example.com" required></label>
        <label>Пункт выдачи СДЭК
          <select required><option value="">Выберите пункт выдачи</option><option value="example">Пример пункта выдачи</option></select>
        </label>
        <label>Оплата
          <select><option>Онлайн</option></select>
        </label>
        <button class="button button--primary" type="submit">Посмотреть следующий шаг</button>
      </form>
    </details>
    <p class="checkout-note" role="status" data-checkout-status></p>
  </div>`,l.showModal())}function mt(e){location.hash!==e&&(location.hash=e)}let q,C=!1;function L(){clearTimeout(q?.timer),q=void 0}function gt(e){L(),C=!1;const t=e.target.closest("[data-preview-product]");!t||l.open||e.pointerType!=="touch"||!e.isPrimary||(q={id:e.pointerId,x:e.clientX,y:e.clientY,timer:setTimeout(()=>{L(),!(!t.isConnected||l.open)&&(C=!0,ut(t))},480)})}function ft(e){q?.id===e.pointerId&&Math.hypot(e.clientX-q.x,e.clientY-q.y)>10&&L()}ce||(document.addEventListener("pointerdown",gt),document.addEventListener("pointermove",ft,{passive:!0}),document.addEventListener("pointerup",L),document.addEventListener("pointercancel",L),document.addEventListener("scroll",L,{capture:!0,passive:!0}),document.addEventListener("contextmenu",e=>{(e.pointerType==="touch"||q||C)&&e.target.closest("[data-preview-product]")&&e.preventDefault()}),document.addEventListener("click",e=>{!C||e.detail===0||(C=!1,e.preventDefault(),e.stopImmediatePropagation())},!0));document.addEventListener("click",e=>{const t=e.target.closest('a[href^="#/"]');if(t){l.open&&l.contains(t)&&l.close(),t.getAttribute("href")===u.hash&&(e.preventDefault(),window.scrollTo(0,0));return}const a=e.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))M=M==="black"?"light":"black",N("theme",M),he();else if(a.hasAttribute("data-color-index"))dt(a);else if(a.hasAttribute("data-favorite"))it(a.dataset.favorite);else if(a.hasAttribute("data-quick"))nt(g.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size")){const o=g.get(a.dataset.product);Le(o,{color:w(o).color,size:a.dataset.quickSize})}else if(a.hasAttribute("data-close-notice"))A();else if(a.hasAttribute("data-open-checkout"))pt();else if(a.hasAttribute("data-checkout-example"))l.querySelector("[data-checkout-status]").textContent="Здесь откроется чат магазина с составом заказа. Ссылка пока не согласована.";else if(a.hasAttribute("data-close-dialog"))l.close();else if(a.hasAttribute("data-share"))ie(g.get(a.dataset.share)??u.product);else if(a.hasAttribute("data-copy-product"))ie(g.get(a.dataset.copyProduct),!0);else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))ht(a);else if(a.hasAttribute("data-slide"))I(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const o=a.closest("[data-gallery]");I(o,(P.get(o.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",e=>{const t=e.target;if(t.hasAttribute("data-checkout-contact")){const a=t.form.querySelector("input"),o=t.value==="email";a.type=t.value,a.placeholder=o?"name@example.com":"+7 900 000-00-00",a.value="",t.form.querySelector("[data-contact-label]").textContent=o?"Электронная почта":"Телефон"}else t.id==="sort-order"?mt(J({...u,sort:t.value})):t.hasAttribute("data-cart-select-all")||t.hasAttribute("data-cart-select")?(t.hasAttribute("data-cart-select-all")?m.forEach(a=>{a.selected=t.checked}):m[Number(t.dataset.cartSelect)].selected=t.checked,N("cart",m),Ce()):t.matches('[data-purchase] input[type="radio"]')&&ct(t)});document.addEventListener("keydown",e=>{const t=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!t)return;const a=e.target.matches(".gallery-track")?e.target.closest("[data-gallery]"):e.target.matches(".card-link")&&e.target.querySelector("[data-gallery]");!a||a.querySelector(".gallery-track").childElementCount<2||(e.preventDefault(),I(a,(P.get(a.dataset.gallery)||0)+t))});document.addEventListener("submit",e=>{const t=e.target;t.hasAttribute("data-purchase")?(e.preventDefault(),lt(t)):t.hasAttribute("data-checkout-preview")&&(e.preventDefault(),l.querySelector("[data-checkout-status]").textContent="На следующем шаге покупатель переходит к оплате, затем получает уведомление о статусе.")});l.addEventListener("click",e=>{if(e.target!==l)return;const{top:t,right:a,bottom:o,left:r}=l.getBoundingClientRect();(e.clientY<t||e.clientY>o||e.clientX<r||e.clientX>a)&&l.close()});window.addEventListener("hashchange",()=>{const e=u,t=document.activeElement;A(),se.set(e.hash,window.scrollY),l.open&&l.close(),u=ue(),u.page==="product"&&Object.hasOwn(b,e.page)&&(j=e),D(e.page==="catalog"&&u.page==="catalog"?"catalog":"page");const a=e.page==="product"&&u.hash===j.hash&&se.get(u.hash)||0;let o=T;e.page==="catalog"&&u.page==="catalog"&&t.id==="sort-order"&&(o=h.querySelector("#sort-order"));const r=h.querySelector(".catalog-categories [aria-current]");t.closest(".catalog-categories")&&r&&(o=r),o.focus({preventScroll:!0}),window.scrollTo(0,a)});
