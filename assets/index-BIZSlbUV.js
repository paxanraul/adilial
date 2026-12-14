(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(r){if(r.ep)return;r.ep=!0;const o=a(r);fetch(r.href,o)}})();const ie={leggings:"Легинсы",outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья",trousers:"Брюки",jeans:"Джинсы"};function d(e,t,...a){return{name:e,hex:t,photos:a}}const w={height:167,bust:88,waist:68,hips:96},Ce=[{id:"chernye-bryuki-na-shnurke",name:"Чёрные брюки на шнурке",article:"269573",category:"trousers",modelMeasurements:{...w,size:"S (42-44)"},colors:[d("Чёрный","#20242b","studio-black-drawstring")],measurementGuide:{waist:[104,55,215],hip:[84,110,235],length:[45,355]},measurements:[["S",32,58,101],["M",33,60,102],["L",34,62,103]]},{id:"serye-bryuki-s-pugovicey",name:"Серые брюки с пуговицей",article:"269530",category:"trousers",modelMeasurements:{...w,size:"S (42-44)"},colors:[d("Серый","#545e66","studio-gray-tab")],measurementGuide:{waist:[95,52,218],hip:[77,107,237],length:[42,361]},measurements:[["S",32,57,101],["M",33,59,103],["L",35,61,105]]},{id:"chernye-bryuki-s-pugovicey",name:"Чёрные брюки с пуговицей",article:"269530",category:"trousers",modelMeasurements:{...w,size:"S (42-44)"},colors:[d("Чёрный","#20242b","studio-black-tab")],measurementGuide:{waist:[107,55,212],hip:[83,110,235],length:[45,360]},measurements:[["S",32,57,101],["M",33,59,103],["L",35,61,105]]},{id:"serye-bryuki-na-shnurke",name:"Серые брюки на шнурке",article:"263552",category:"trousers",modelMeasurements:{...w,size:"S (42-44)"},colors:[d("Серый","#545e66","studio-gray-drawstring")],measurementGuide:{waist:[93,50,224],hip:[77,105,241],length:[40,363]},measurements:[["S",34,56,100],["M",36,59,102],["L",37,62,103]]},{id:"chernye-dzhinsy-klesh",name:"Чёрные джинсы клёш",article:"73857",category:"jeans",colors:[d("Чёрный","#20242b","studio-black-flare")],modelMeasurements:{...w,size:"26"},measurementGuide:{waist:[108,51,211],hip:[97,106,221],length:[41,362],hem:[56,349,153]},measurements:[["26",31,42,106,29.5],["27",32,44,107,30.5],["28",34,45,107,31],["29",34.5,47,108,31.5],["30",36,48,109,32.5],["31",37.5,49,110,33]]},{id:"temno-sinie-dzhinsy-klesh",name:"Тёмно-синие джинсы клёш",article:"73857",category:"jeans",colors:[d("Тёмно-синий","#23314d","studio-indigo-flare")],modelMeasurements:{...w,size:"27"},measurementGuide:{waist:[110,48,208],hip:[99,103,219],length:[38,359],hem:[65,347,154]},measurements:[["26",30,42,107,29],["27",32,44,107,30],["28",34,46,108,31],["29",35,46,109,31.5],["30",36.5,47,110,32],["31",37,48,110,33]]},{id:"ugolnye-dzhinsy-klesh",name:"Тёмно-коричневые джинсы клёш",article:"962",category:"jeans",colors:[d("Тёмно-коричневый","#2c292b","studio-wide-flare")],modelMeasurements:{...w,size:"25"},measurementGuide:{waist:[107,49,211],hip:[98,104,219],length:[39,362],hem:[67,350,151]},measurements:[["25",31,43,110,27.5],["26",32,44,111,28],["27",33,45,111,29],["28",34,46,112,29],["29",34.5,46,112,29.5],["30",36.5,47,113,30],["31",37,48,113,30.5]]}],E=[...Ce.map(e=>({...e,price:null,sizes:e.measurements.map(([t])=>t)})),{id:"kurtka-so-stoykoy",name:"Куртка с воротником-стойкой",category:"outerwear",price:null,sizes:[],colors:[d("Бежевый","#b6b09b","brief-jacket-flat","brief-jacket-fit")]},{id:"chernyy-trikotazhnyy-komplekt",name:"Чёрный трикотажный комплект",category:"knit",price:null,sizes:[],colors:[d("Чёрный","#222222","brief-set-flat","brief-set-fit")],modelMeasurements:{height:167,bust:88,waist:68,hips:96}},{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[d("Молочный","#e3d8c6","outerwear-1","outerwear-2"),d("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[d("Шоколадный","#5a3d32","bags-1","bags-2"),d("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[d("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[d("Серый","#91908d","knit-1","knit-2"),d("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[d("Мокко","#57433b","dresses-1","dresses-2"),d("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[d("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[d("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[d("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[d("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],g=new Map(E.map(e=>[e.id,e])),_=[["A","Полуобхват талии"],["B","Полуобхват бёдер"],["C","Длина изделия"],["D","Ширина низа"]];function Te(e){return e?.hem?_:_.slice(0,3)}function B([e,t,a]){return`M${e} ${t}H${a} M${e} ${t-4}v8 M${a} ${t-4}v8`}function G([e,t,a]){return[(e+a)/2,t]}function Ee({waist:e,hip:t,length:a,hem:s}){const[r,o]=a,i=[B(e),B(t),`M286 ${r}V${o} M282 ${r}h8 M282 ${o}h8`],c=[G(e),G(t),[286,(r+o)/2]];return s&&(i.push(B(s)),c.push(G(s))),`<svg class="measurement-lines" viewBox="0 0 320 400" aria-hidden="true">
      <path class="measurement-line-outline" d="${i.join(" ")}"/>
      <path d="${i.join(" ")}"/>
      ${c.map(([p,v],O)=>`
        <circle cx="${p}" cy="${v}" r="10"/>
        <text x="${p}" y="${v}">${_[O][0]}</text>
      `).join("")}
    </svg>`}const h=document.querySelector("#app"),n=document.querySelector("#dialog"),y=document.querySelector("#notice"),X=document.querySelector("#notice-status"),Pe=document.querySelector('[name="theme-color"]'),f={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},ne=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],je=[["catalog-graphite-cutout","chernyy-trikotazhnyy-komplekt","Тёмно-графитовый комплект на модели"],["catalog-jacket-cutout","kurtka-so-stoykoy","Куртка с воротником-стойкой на модели"],["catalog-coat-cutout","molochnaya-shuba","Молочная шуба на модели"]],Ie=5500,le=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;document.documentElement.toggleAttribute("data-native-link-preview",le);const Ne={grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',"new-tab":'<path d="M13 5h6v6m0-6-8 8m5 1v5H5V8h5"/>',link:'<path d="M10 13.5l4-4m-6 7.5-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m5-3 1-1a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="M21.5 3.8 2.9 11c-.8.3-.8.8-.2 1l4.8 1.5 11-7c.5-.3.9-.1.5.2l-8.9 8-.4 4.5c.6 0 .8-.3 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.9l3.2-14.4c.3-1.3-.5-1.5-1.4-.9Z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="17.5" cy="6.8" r="1.2"/>',tiktok:'<path d="M14 2h3.2a5.1 5.1 0 0 0 4.8 4.9v3.2a8.5 8.5 0 0 1-4.8-1.5v7a6.4 6.4 0 1 1-6.4-6.4l1 .1v3.3a3.1 3.1 0 1 0 2.2 3V2Z"/>'};function l(e){return`<svg class="icon icon--${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ne[e]}</svg>`}function b(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const ce=new Intl.NumberFormat("ru-RU"),k=e=>e===null?"Цена уточняется":`${ce.format(e)} ₽`;function Z(e,t){try{return JSON.parse(localStorage.getItem(`store:${e}`))??t}catch{return t}}function I(e,t){try{localStorage.setItem(`store:${e}`,JSON.stringify(t))}catch{}}const te=Z("favorites",[]),$=new Set(Array.isArray(te)?te.filter(e=>g.has(e)):[]),ae=Z("cart",[]);let m=Array.isArray(ae)?ae.filter(He):[];const R=new Map,se=new Map,P=new Map,oe=Z("theme","light");let z=oe==="black"||oe==="dark"?"black":"light",C={page:"catalog",hash:f.catalog},u=ue(),U,W,V,T;de();history.scrollRestoration="manual";const F=new ResizeObserver(()=>{const e=h.querySelector(".catalog-categories"),t=e?.querySelector("[aria-current]");if(!t||e.scrollWidth<=e.clientWidth)return;const a=t.getBoundingClientRect(),s=e.getBoundingClientRect();e.scrollLeft+=a.left-s.left-(s.width-a.width)/2});D("page");function He(e){const t=e&&g.get(e.id);return!!(t&&t.price!==null&&t.colors[e.color]&&(t.sizes.length?t.sizes.includes(e.size):e.size===null)&&Number.isInteger(e.quantity)&&e.quantity>0)}function ue(){const e=!location.hash||location.hash==="#/"?f.catalog:location.hash,[t,a]=e.slice(1).split("?"),s=new URLSearchParams(a),r=/^\/product\/([a-z0-9-]+)$/.exec(t),o=r?"product":Object.keys(f).find(p=>f[p].slice(1)===t)||"missing",i=s.get("sort"),c=s.get("category");return{hash:e,page:o,product:r&&g.get(r[1]),sort:["asc","desc"].includes(i)?i:"",category:Object.hasOwn(ie,c)?c:""}}function Y({sort:e="",category:t=""}={}){const a=new URLSearchParams;return e&&a.set("sort",e),t&&a.set("category",t),f.catalog+(a.size?`?${a}`:"")}function L(e){return`#/product/${e.id}`}function de(){document.documentElement.dataset.theme=z,Pe.content=z==="black"?"#000000":"#ffffff",h.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",he())}function he(){return z==="black"?"Включить белую тему":"Включить чёрную тему"}function pe(){return m.reduce((e,t)=>e+t.quantity,0)}function me(e){const t=u.page==="product"?C.page:u.page;return`<nav class="nav nav--${e}" aria-label="Разделы магазина">
    ${ne.map(([a,s,r])=>{const o=a==="cart"?pe():0,i=a===t;return`<a href="${f[a]}" ${i?'aria-current="page"':""}>
        <span class="nav-icon">${l(r)}${a==="cart"?`<span class="nav-count" ${o?"":"hidden"} aria-hidden="true">${o}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${o?`, товаров: ${o}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function De(){return`<header class="site-header${u.product?" site-header--product":""}">
    <div class="shell header-inner">
      <a class="wordmark" href="${f.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${me("desktop")}
      ${Ge()}
    </div>
  </header>`}function Oe(e){return`<div class="detail-toolbar">
      <div class="shell detail-tools">
        <a class="back-link" href="${b(C.hash)}">${l("back")} ${ne.find(([t])=>t===C.page)[1]}</a>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${l("share")}</button>
          ${H(e)}
        </div>
      </div>
    </div>`}function Be(){return`<div class="mobile-dock">${me("mobile")}</div>`}function Ge(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${he()}">
    ${l("theme-star")}${l("theme-moon")}
  </button>`}function J(e){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${e}</h1></div>`}function Re(){const e=E.filter(a=>!u.category||a.category===u.category),t=u.sort==="asc"?1:-1;return u.sort?e.sort((a,s)=>a.price===null||s.price===null?+(a.price===null)-+(s.price===null):t*(a.price-s.price)):e}function We(){const e=Re(),t=[["","Все вещи"],...Object.entries(ie).filter(([a])=>E.some(s=>s.category===a))];return`<div class="content-shell catalog-shell">
    <h1 class="sr-only" id="page-title" tabindex="-1">Каталог</h1>
    ${u.category?"":_e()}
    <div class="shell">
      <nav class="catalog-categories" aria-label="Категории товаров">
        ${t.map(([a,s])=>`<a href="${Y({...u,category:a})}"${a===u.category?' aria-current="page"':""}>${s}</a>`).join("")}
      </nav>
      <div class="catalog-tools">
        <span class="catalog-count">${Ve(e.length)}</span>
        <label class="sort"><span class="sr-only">Сортировка</span>
          <select id="sort-order">
            ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===u.sort?"selected":""}>${s}</option>`).join("")}
          </select>${l("down")}
        </label>
      </div>
      ${e.length?ge(e):N("grid","В этой категории пока нет товаров","","Все вещи",f.catalog)}
    </div>
  </div>
  ${Fe(t)}`}function Fe(e){return`<footer class="catalog-footer">
    <div class="shell">
      <h2>Женский магазин одежды</h2>
      <div class="catalog-footer-columns">
        <nav aria-label="Каталог в подвале">
          <h3>Каталог</h3>
          <ul>${e.map(([t,a])=>`<li><a href="${Y({category:t})}">${a}</a></li>`).join("")}</ul>
        </nav>
        <div class="catalog-footer-contacts">
          <section>
            <h3>Поддержка</h3>
            <div class="catalog-footer-icons">
              <span role="img" aria-label="Telegram">${l("telegram")}</span>
            </div>
          </section>
          <section>
            <h3>Соцсети</h3>
            <div class="catalog-footer-icons">
              <a href="https://t.me/Adilial_shop" target="_blank" rel="noopener noreferrer" aria-label="Telegram">${l("telegram")}</a>
              <a href="https://www.tiktok.com/@adilial_shop?_r=1&amp;_t=ZP-9C5SvniDajn" target="_blank" rel="noopener noreferrer" aria-label="TikTok">${l("tiktok")}</a>
              <a href="https://www.instagram.com/adilial_shop?cnvx=MXB5NmVyYnlheXJmcA%3D%3D&amp;utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${l("instagram")}</a>
            </div>
          </section>
        </div>
      </div>
    </div>
  </footer>`}function _e(){return`<section class="shell catalog-feature" aria-label="Подборка образов" data-gallery="catalog-feature">
    <div class="gallery-track" tabindex="0" aria-label="Фото подборки">
      ${je.map(([e,t,a])=>`<a class="gallery-shot" draggable="false" href="${L(g.get(t))}">
        <img src="/adilial/images/${e}.webp" alt="${b(a)}" decoding="async" draggable="false">
      </a>`).join("")}
    </div>
  </section>`}function Ve(e){const t=new Intl.PluralRules("ru").select(e);return`${e} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[t]}`}function N(e,t,a,s,r){return`<section class="empty">
    <span class="empty-symbol">${l(e)}</span>
    <h2>${t}</h2>${a?`<p>${a}</p>`:""}
    ${s?`<a class="button button--primary" href="${r}">${s}</a>`:""}
  </section>`}function ge(e){return`<div class="product-grid">${e.map(t=>ye(t)).join("")}</div>`}function q(e,t,a=!0,s=!1){const r=e.startsWith("size-guide-"),o=e.startsWith("studio-"),i=o?"photo--studio":e.endsWith("-flat")?"photo--contained":"",[c,p]=r?[640,772]:o?[800,1e3]:s?[750,900]:[540,660];return`<img${i?` class="${i}"`:""} src="/adilial/images/${e}.webp" alt="${b(t)}" width="${c}" height="${p}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function fe(e,t,a=0){const s=t==="card",r=e.colors[a].photos,o=`${e.name}, ${e.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${t}" data-gallery="${t}:${e.id}:${a}">
    <div class="gallery-track" ${!s&&r.length>1?'tabindex="0"':""} aria-label="${b(`Фото: ${e.name}`)}">
      ${r.map((i,c)=>`<div class="gallery-shot">${q(i,s?"":`${o}, фото ${c+1}`,s||c>0,!s)}</div>`).join("")}
    </div>
    ${!s&&r.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${r.map((i,c)=>`<button type="button" data-slide="${c}" aria-label="Фото ${c+1}" aria-pressed="${c===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!s&&r.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${l("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${l("next")}</button>`:""}
  </div>`}function H(e,t=""){const a=$.has(e.id);return`<button class="icon-button favorite-button ${t}" data-favorite="${e.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${e.name}">${l("heart")}</button>`}function be(e){return`<span class="product-size">${b(e)}</span>`}function ye(e,{swipePhotos:t=!0}={}){return`<article class="product-card">
    <a class="card-link" href="${L(e)}" data-preview-product="${e.id}">
      ${t?fe(e,"card"):`<div class="gallery-track related-product-cover">
        <div class="gallery-shot">${q(e.colors[0].photos[0],"")}</div>
      </div>`}
      <div class="card-content">
        <h2>${e.name}</h2>
        <p class="card-price">${k(e.price)}</p>
      </div>
    </a>
    <div class="card-actions">
      ${H(e,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${e.id}" aria-label="Выбрать вариант: ${e.name}">${l("bag")}</button>
    </div>
  </article>`}function Xe(){const e=E.filter(t=>$.has(t.id));return`<div class="shell content-shell">
    ${J("Избранное")}
    ${e.length?ge(e):N("heart","В избранном пока ничего нет")}
  </div>`}function Ze(e){return{size:e.sizes.length===1?e.sizes[0]:null,color:0}}function K(e){return R.has(e.id)||R.set(e.id,Ze(e)),R.get(e.id)}function Ue(e,t){return e.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${e.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===t.size?"checked":""}>${be(a)}</label>`).join("")}</div>
  </fieldset>`:""}function Ye(e){const t=Te(e.measurementGuide);return`<details class="specs size-guide">
    <summary>Размерная сетка${l("down")}</summary>
    ${e.measurementGuide?`<figure class="measurement-figure">
      <div class="measurement-diagram">
        ${q(e.colors[0].photos[0],e.name)}
        ${Ee(e.measurementGuide)}
      </div>
      <figcaption class="measurement-caption">
        ${t.map(([a,s])=>`<span><strong>${a}</strong> — ${s}</span>`).join("")}
      </figcaption>
    </figure>`:""}
    ${e.measurements?`<table class="measurement-table">
      <caption>Замеры изделия, см</caption>
      <thead><tr><th scope="col"><span class="sr-only">Замер</span></th>${e.measurements.map(([a])=>`<th scope="col">${b(a)}</th>`).join("")}</tr></thead>
      <tbody>${t.map(([a,s],r)=>`<tr>
        <th scope="row" aria-label="${a} — ${s}">${a}</th>${e.measurements.map(([,...o])=>`<td>${ce.format(o[r])}</td>`).join("")}
      </tr>`).join("")}</tbody>
    </table>`:'<p class="purchase-note">Точные замеры уточняются.</p>'}
  </details>`}function Je(e){const t=K(e),a=e.price!==null&&e.sizes.length>0,s=e.modelMeasurements,r=[["Артикул",e.article],["Цвет",e.measurementGuide&&e.colors[0].name],["Размерный ряд",e.measurements&&e.sizes.join(", ")],["Рост модели",s&&`${s.height} см`],["Грудь, талия, бёдра",s&&`${s.bust}–${s.waist}–${s.hips} см`],["Размер на модели",s?.size],["Материал",e.material],["Крой",e.fit],["Габариты",e.dimensions]].filter(([,o])=>o);return`<div class="detail">
    <div class="shell detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${fe(e,"detail")}</div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${e.name}</h1>
        <p class="detail-price">${k(e.price)}</p>
        ${a?`<form class="purchase" data-purchase="${e.id}">
          ${Ue(e,t)}
          <button type="submit" class="button button--primary detail-buy">${l("bag")} Добавить в корзину</button>
        </form>`:e.measurements?"":`<p class="purchase-note">${$e(e)}</p>`}
        <details class="specs">
          <summary>Характеристики${l("down")}</summary>
          ${r.length?`<dl>${r.map(([o,i])=>`<div><dt>${o}</dt><dd>${i}</dd></div>`).join("")}</dl>`:'<p class="purchase-note">Характеристики уточняются.</p>'}
        </details>
        ${Ye(e)}
      </section>
    </div>
    ${Ke(e)}
  </div>`}function Ke(e){const t=E.filter(o=>o.id!==e.id),a=t.filter(o=>o.category===e.category),s=t.filter(o=>o.category!==e.category&&o.category!=="bags"&&o.price!==null),r=[...a,...s].slice(0,4);return r.length?`<section class="shell related-products" aria-labelledby="related-products-title">
    <h2 id="related-products-title">Похожие товары</h2>
    <div class="product-grid related-products-track" tabindex="0" role="group" aria-labelledby="related-products-title">
      ${r.map(o=>ye(o,{swipePhotos:!1})).join("")}
    </div>
  </section>`:""}function Qe(){const e=m.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${m.map((t,a)=>{const s=g.get(t.id),r=s.colors[t.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${L(s)}">${q(r.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}${t.size?`, размер ${t.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${L(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${ee(s,t.size).map(o=>`<li>${o}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${k(s.price*t.quantity)}</strong>
            ${t.quantity>1?`<span>${k(s.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${t.quantity===1?"disabled":""}>${l("minus")}</button>
              <span>${t.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${l("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${H(s)}
              <button class="icon-button" type="button" data-remove="${a}" aria-label="Убрать из корзины: ${s.name}">${l("trash")}</button>
            </div>
          </div>
        </div>
      </li>`}).join("")}</ul>
    </div>
    <aside class="cart-total" aria-label="Итого по выбранным товарам">
      <div><strong>Итого</strong><strong data-selected-total aria-live="polite"></strong></div>
      <button class="button button--primary" type="button" data-open-checkout>Оформить заказ</button>
    </aside>
  </div>`:N("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",f.catalog);return`<div class="shell content-shell">
    ${J("Корзина")}
    ${e}
  </div>`}function et(){return`<div class="shell content-shell">${J("Страница не найдена")}${N("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",f.catalog)}</div>`}function D(e=""){const t={catalog:We,favorites:Xe,cart:Qe},a=u.page==="product"&&u.product?Je(u.product):(t[u.page]||et)(),s=document.activeElement,r=!e&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;document.body.dataset.page=u.page;const o=u.product?Oe(u.product):"";h.innerHTML=`${De()}<main id="main-content" data-entrance="${e}">${o}${a}</main>${Be()}`,T=document.querySelector("#page-title"),document.title=`${T.textContent.trim()} — Adilial`,tt(h),at(),F.disconnect();const i=h.querySelector(".catalog-categories");i&&(F.observe(i),F.observe(i.querySelector("[aria-current]")));const c=h.querySelector(".related-products-track");if(c&&ve(c),xe(),r){const p=[...h.querySelectorAll(`[data-quantity="${r[0]}"]:not(:disabled)`)];(p.find(v=>v.dataset.delta===r[1])||p[0])?.focus({preventScroll:!0})}}function tt(e){e.querySelectorAll("[data-gallery]").forEach(t=>{const a=t.querySelector(".gallery-track"),s=t.dataset.gallery,r=[...t.querySelectorAll("[data-slide]")],o=P.get(s)||0;a.scrollLeft=a.clientWidth*o,i(o),a.addEventListener("scroll",()=>{const c=Math.round(a.scrollLeft/(a.clientWidth||1));P.set(s,c),i(c)},{passive:!0});function i(c){r.forEach((p,v)=>p.setAttribute("aria-pressed",String(v===c))),t.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",c<=0),t.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",c>=r.length-1)}})}function j(e,t){const a=e.querySelector(".gallery-track"),s=Math.max(0,Math.min(t,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function at(){clearTimeout(W);const e=h.querySelector(".catalog-feature");if(!e)return;const t=e.querySelector(".gallery-track"),a=matchMedia("(prefers-reduced-motion: reduce)");function s(){clearTimeout(W),!a.matches&&(W=setTimeout(()=>{if(e.getBoundingClientRect().bottom>0&&!document.hidden&&!n.open&&!e.querySelector(":focus-visible")&&!t.matches(":active, .is-dragging")){const o=Math.round(t.scrollLeft/t.clientWidth);j(e,(o+1)%t.children.length)}s()},Ie))}t.addEventListener("scroll",s,{passive:!0}),ve(t),s()}function ve(e){let t=null,a=!1,s;e.addEventListener("dragstart",o=>o.preventDefault()),e.addEventListener("pointerdown",o=>{o.pointerType!=="mouse"||o.button!==0||o.target.closest("button")||(t={id:o.pointerId,x:o.clientX,left:e.scrollLeft},a=!1)}),e.addEventListener("pointermove",o=>{if(t?.id!==o.pointerId)return;const i=t.x-o.clientX;!a&&Math.abs(i)<6||(a||(a=!0,e.setPointerCapture(o.pointerId),clearTimeout(s),e.classList.remove("is-settling"),e.classList.add("is-dragging")),e.scrollLeft=t.left+i)});function r(o){if(t?.id===o.pointerId){if(a){const i=t.x-o.clientX,c=st(e,t.left,i);e.classList.replace("is-dragging","is-settling"),e.scrollTo({left:c,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),s=setTimeout(()=>e.classList.remove("is-settling"),550)}t=null}}e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",o=>{a||r(o)}),e.addEventListener("click",o=>{a&&o.detail>0&&o.preventDefault(),a=!1})}function st(e,t,a){const s=e.firstElementChild,r=e.scrollWidth-e.clientWidth,o=[...new Set([...e.children].map(p=>Math.min(r,p.offsetLeft-s.offsetLeft)))],i=p=>o.reduce((v,O,Ae)=>Math.abs(O-p)<Math.abs(o[v]-p)?Ae:v,0),c=i(e.scrollLeft);return c!==i(t)||Math.abs(a)<Math.min(64,s.clientWidth*.25)?o[c]:o[c+Math.sign(a)]??o[c]}function ot(e){if($.has(e)?$.delete(e):$.add(e),I("favorites",[...$]),u.page==="favorites"){const a=[...h.querySelectorAll("[data-favorite]")].findIndex(r=>r.dataset.favorite===e);D();const s=h.querySelectorAll("[data-favorite]");n.open||(s[a]||s[a-1]||T).focus({preventScroll:!0})}document.querySelectorAll(`[data-favorite="${e}"]`).forEach(t=>{const a=$.has(e);t.setAttribute("aria-pressed",String(a)),t.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${g.get(e).name}`)}),$.has(e)?ke(g.get(e),"favorites"):Q("Убрано из избранного")}function $e(e){return e.price===null&&e.sizes.length?"Цена уточняется.":e.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function rt(e){const t=e.sizes.length&&e.price!==null;n.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
    </div>
    ${t?`<div class="size-list" aria-label="Выберите размер">
      ${e.sizes.map(a=>`<button class="product-size quick-size" type="button" data-quick-size="${b(a)}" data-product="${e.id}" aria-label="Добавить размер ${b(a)} в корзину">${b(a)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${$e(e)}</p>`}
  </div>`,n.open?n.querySelector("#dialog-title").focus():n.showModal()}function Q(e){we(`${l("check")}<span>${e}</span>`,e)}function ee(e,t){return[t&&`Размер: ${be(t)}`,e.article&&`Артикул: ${e.article}`].filter(Boolean)}function ke(e,t,a){const s=t==="cart",r=s?`Товар добавлен в корзину (${a.quantity})`:"Товар добавлен в избранное",o=e.colors[a?.color??0],i=ee(e,a?.size);we(`
    <div class="notice-heading">
      <strong>${r}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${l("close")}</button>
    </div>
    <div class="notice-item">
      ${q(o.photos[0],"",!1)}
      <div>
        <p>${e.name}</p>
        <ul>${i.map(c=>`<li>${c}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${f[t]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${r}: ${e.name}`,!0)}function we(e,t,a=!1){x(),V=document.activeElement,y.classList.toggle("notice--product",a),y.innerHTML=e,y.hidden=!1,y.classList.add("is-visible"),X.textContent=t,U=setTimeout(a?Se:x,a?3e3:2300)}function Se(){y.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&y.matches(":hover")?U=setTimeout(Se,1e3):x()}function x(){clearTimeout(U),y.contains(document.activeElement)&&V?.isConnected&&V.focus({preventScroll:!0}),y.hidden=!0,y.classList.remove("is-visible"),y.textContent="",X.textContent=""}function qe(){I("cart",m);const e=pe();document.querySelectorAll(".nav-count").forEach(t=>{t.textContent=e,t.hidden=e===0}),document.querySelectorAll(".cart-count-text").forEach(t=>{t.textContent=e?`, товаров: ${e}`:""})}function it(e){const t=g.get(e.dataset.purchase),a=K(t);if(!a.size){const s=e.querySelector('[data-option-group="size"]');s.querySelector(".option-error")?.remove();const r=document.createElement("p");r.className="option-error",r.setAttribute("role","alert"),r.textContent="Выберите размер",s.append(r),s.querySelector("input").focus({preventScroll:!0}),s.scrollIntoView({block:"center"});return}ze(t,a)}function ze(e,t){if(e.price===null||!e.sizes.includes(t.size))return;const a=m.find(r=>r.id===e.id&&r.color===t.color&&r.size===t.size),s=(a?.quantity??0)+1;a?a.quantity=s:m.push({id:e.id,...t,quantity:s}),qe(),n.open&&n.close(),ke(e,"cart",{...t,quantity:s})}function nt(e){const t=e.closest("[data-purchase]");K(g.get(t.dataset.purchase)).size=e.value,e.closest("fieldset").querySelector(".option-error")?.remove()}async function re(e,t=!1){const a={title:e.name,url:new URL(L(e),location.href).href};try{navigator.share&&!t?(await navigator.share(a),n.open&&n.close()):(await navigator.clipboard.writeText(a.url),n.open&&n.close(),Q("Ссылка скопирована"))}catch(s){if(s.name==="AbortError")return;n.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${b(a.url)}" readonly autofocus></label>`,n.open||n.showModal(),n.querySelector("input").select()}}function lt(e){const t=g.get(e.dataset.previewProduct),a=e.querySelector(".gallery-track"),s=Math.round(a.scrollLeft/(a.clientWidth||1)),r=t.colors[0].photos,o=r[s]??r[0],i=L(t);n.innerHTML=`<div class="card-preview">
    <div class="card-preview-product">
      <a class="card-preview-link" href="${i}">
        <div class="card-preview-photo">${q(o,"",!1)}</div>
        <h2 id="dialog-title" tabindex="-1" autofocus>${b(t.name)}</h2>
        <p class="card-price">${k(t.price)}</p>
      </a>
      <button class="icon-button card-preview-close" type="button" data-close-dialog aria-label="Закрыть предпросмотр">${l("close")}</button>
      <div class="card-preview-controls">
        ${H(t)}
        <button class="icon-button" type="button" data-quick="${t.id}" aria-label="Выбрать вариант: ${b(t.name)}">${l("bag")}</button>
      </div>
    </div>
    <div class="card-preview-actions">
      <a href="${i}">${l("next")} Открыть товар</a>
      <a href="${i}" target="_blank" rel="noopener">${l("new-tab")} Открыть в новой вкладке</a>
      <button type="button" data-copy-product="${t.id}">${l("link")} Скопировать ссылку</button>
      <button type="button" data-share="${t.id}">${l("share")} Поделиться</button>
    </div>
  </div>`,e.focus({preventScroll:!0}),n.showModal()}function ct(e){const t=Number(e.dataset.remove??e.dataset.quantity);m[t]&&(e.hasAttribute("data-remove")?(m.splice(t,1),Q("Товар убран из корзины")):m[t].quantity=Math.max(1,m[t].quantity+Number(e.dataset.delta)),qe(),D(),e.hasAttribute("data-remove")?(h.querySelectorAll("[data-remove]")[t]||h.querySelector("[data-remove]")||T).focus({preventScroll:!0}):X.textContent=`Количество: ${m[t].quantity}`)}function Me(){return m.filter(e=>e.selected!==!1)}function Le(e){return e.reduce((t,a)=>t+g.get(a.id).price*a.quantity,0)}function xe(){const e=h.querySelector("[data-cart-select-all]");if(!e)return;const t=Me();e.checked=t.length===m.length,e.indeterminate=t.length>0&&!e.checked,h.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=m[Number(a.dataset.cartSelect)].selected!==!1}),h.querySelector("[data-selected-total]").textContent=k(Le(t)),h.querySelector("[data-open-checkout]").disabled=t.length===0}function ut(){const e=Me();e.length&&(x(),n.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
  </div>
  <ul class="checkout-items">${e.map(t=>{const a=g.get(t.id),s=a.colors[t.color];return`<li>
      ${q(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${ee(a,t.size).join(" · ")}</p>
        <p>${t.quantity} шт. · ${k(a.price*t.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${k(Le(e))}</strong></div>
  <div class="checkout-methods">
    <p class="checkout-note">Пример оформления. Заказ, данные и оплата не отправляются.</p>
    <details class="specs">
      <summary>Через Telegram${l("down")}</summary>
      <p class="purchase-note">Состав заказа открывается в чате магазина. Доставку и оплату подтверждает менеджер.</p>
      <button class="button button--secondary" type="button" data-checkout-example="telegram">Перейти в Telegram</button>
    </details>
    <details class="specs">
      <summary>На сайте${l("down")}</summary>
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
  </div>`,n.showModal())}function dt(e){location.hash!==e&&(location.hash=e)}let S,A=!1;function M(){clearTimeout(S?.timer),S=void 0}function ht(e){M(),A=!1;const t=e.target.closest("[data-preview-product]");!t||n.open||e.pointerType!=="touch"||!e.isPrimary||(S={id:e.pointerId,x:e.clientX,y:e.clientY,timer:setTimeout(()=>{M(),!(!t.isConnected||n.open)&&(A=!0,lt(t))},480)})}function pt(e){S?.id===e.pointerId&&Math.hypot(e.clientX-S.x,e.clientY-S.y)>10&&M()}le||(document.addEventListener("pointerdown",ht),document.addEventListener("pointermove",pt,{passive:!0}),document.addEventListener("pointerup",M),document.addEventListener("pointercancel",M),document.addEventListener("scroll",M,{capture:!0,passive:!0}),document.addEventListener("contextmenu",e=>{(e.pointerType==="touch"||S||A)&&e.target.closest("[data-preview-product]")&&e.preventDefault()}),document.addEventListener("click",e=>{!A||e.detail===0||(A=!1,e.preventDefault(),e.stopImmediatePropagation())},!0));document.addEventListener("click",e=>{const t=e.target.closest('a[href^="#/"]');if(t){n.open&&n.contains(t)&&n.close(),t.getAttribute("href")===u.hash&&(e.preventDefault(),window.scrollTo(0,0));return}const a=e.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))z=z==="black"?"light":"black",I("theme",z),de();else if(a.hasAttribute("data-favorite"))ot(a.dataset.favorite);else if(a.hasAttribute("data-quick"))rt(g.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size"))ze(g.get(a.dataset.product),{color:0,size:a.dataset.quickSize});else if(a.hasAttribute("data-close-notice"))x();else if(a.hasAttribute("data-open-checkout"))ut();else if(a.hasAttribute("data-checkout-example"))n.querySelector("[data-checkout-status]").textContent="Здесь откроется чат магазина с составом заказа. Ссылка пока не согласована.";else if(a.hasAttribute("data-close-dialog"))n.close();else if(a.hasAttribute("data-share"))re(g.get(a.dataset.share)??u.product);else if(a.hasAttribute("data-copy-product"))re(g.get(a.dataset.copyProduct),!0);else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))ct(a);else if(a.hasAttribute("data-slide"))j(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");j(s,(P.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",e=>{const t=e.target;if(t.hasAttribute("data-checkout-contact")){const a=t.form.querySelector("input"),s=t.value==="email";a.type=t.value,a.placeholder=s?"name@example.com":"+7 900 000-00-00",a.value="",t.form.querySelector("[data-contact-label]").textContent=s?"Электронная почта":"Телефон"}else t.id==="sort-order"?dt(Y({...u,sort:t.value})):t.hasAttribute("data-cart-select-all")||t.hasAttribute("data-cart-select")?(t.hasAttribute("data-cart-select-all")?m.forEach(a=>{a.selected=t.checked}):m[Number(t.dataset.cartSelect)].selected=t.checked,I("cart",m),xe()):t.matches('[data-purchase] input[type="radio"]')&&nt(t)});document.addEventListener("keydown",e=>{const t=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!t)return;const a=e.target.matches(".gallery-track")?e.target.closest("[data-gallery]"):e.target.matches(".card-link")&&e.target.querySelector("[data-gallery]");!a||a.querySelector(".gallery-track").childElementCount<2||(e.preventDefault(),j(a,(P.get(a.dataset.gallery)||0)+t))});document.addEventListener("submit",e=>{const t=e.target;t.hasAttribute("data-purchase")?(e.preventDefault(),it(t)):t.hasAttribute("data-checkout-preview")&&(e.preventDefault(),n.querySelector("[data-checkout-status]").textContent="На следующем шаге покупатель переходит к оплате, затем получает уведомление о статусе.")});n.addEventListener("click",e=>{if(e.target!==n)return;const{top:t,right:a,bottom:s,left:r}=n.getBoundingClientRect();(e.clientY<t||e.clientY>s||e.clientX<r||e.clientX>a)&&n.close()});window.addEventListener("hashchange",()=>{const e=u,t=document.activeElement;x(),se.set(e.hash,window.scrollY),n.open&&n.close(),u=ue(),u.page==="product"&&Object.hasOwn(f,e.page)&&(C=e),D(e.page==="catalog"&&u.page==="catalog"?"catalog":"page");const a=e.page==="product"&&u.hash===C.hash&&se.get(u.hash)||0;let s=T;e.page==="catalog"&&u.page==="catalog"&&t.id==="sort-order"&&(s=h.querySelector("#sort-order"));const r=h.querySelector(".catalog-categories [aria-current]");t.closest(".catalog-categories")&&r&&(s=r),s.focus({preventScroll:!0}),window.scrollTo(0,a)});
