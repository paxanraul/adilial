(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const re={leggings:"Легинсы",outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья",trousers:"Брюки",jeans:"Джинсы"};function p(e,t,...a){return{name:e,hex:t,photos:a}}const w={height:167,bust:88,waist:68,hips:96},Ce=[{id:"chernye-bryuki-na-shnurke",name:"Чёрные брюки на шнурке",article:"269573",category:"trousers",modelMeasurements:{...w,size:"S"},colors:[p("Чёрный","#20242b","studio-black-drawstring")],measurementGuide:{waist:[104,55,215],hip:[84,110,235],length:[45,355]},measurements:[["S",32,58,101],["M",33,60,102],["L",34,62,103]]},{id:"serye-bryuki-s-pugovicey",name:"Серые брюки с пуговицей",article:"269530",category:"trousers",modelMeasurements:{...w,size:"S"},colors:[p("Серый","#545e66","studio-gray-tab")],measurementGuide:{waist:[95,52,218],hip:[77,107,237],length:[42,361]},measurements:[["S",32,57,101],["M",33,59,103],["L",35,61,105]]},{id:"chernye-bryuki-s-pugovicey",name:"Чёрные брюки с пуговицей",article:"269530",category:"trousers",modelMeasurements:{...w,size:"S"},colors:[p("Чёрный","#20242b","studio-black-tab")],measurementGuide:{waist:[107,55,212],hip:[83,110,235],length:[45,360]},measurements:[["S",32,57,101],["M",33,59,103],["L",35,61,105]]},{id:"serye-bryuki-na-shnurke",name:"Серые брюки на шнурке",article:"263552",category:"trousers",modelMeasurements:{...w,size:"S"},colors:[p("Серый","#545e66","studio-gray-drawstring")],measurementGuide:{waist:[93,50,224],hip:[77,105,241],length:[40,363]},measurements:[["S",34,56,100],["M",36,59,102],["L",37,62,103]]},{id:"chernye-dzhinsy-klesh",name:"Чёрные джинсы клёш",article:"73857",category:"jeans",colors:[p("Чёрный","#20242b","studio-black-flare")],modelMeasurements:{...w,size:"26"},measurementGuide:{waist:[108,51,211],hip:[97,106,221],length:[41,362]},measurements:[["26",31,42,106],["27",32,44,107],["28",34,45,107],["29",34.5,47,108],["30",36,48,109],["31",37.5,49,110]]},{id:"temno-sinie-dzhinsy-klesh",name:"Тёмно-синие джинсы клёш",article:"73857",category:"jeans",colors:[p("Тёмно-синий","#23314d","studio-indigo-flare")],modelMeasurements:{...w,size:"27"},measurementGuide:{waist:[110,48,208],hip:[99,103,219],length:[38,359]},measurements:[["26",30,42,107],["27",32,44,107],["28",34,46,108],["29",35,46,109],["30",36.5,47,110],["31",37,48,110]]},{id:"ugolnye-dzhinsy-klesh",name:"Тёмно-коричневые джинсы клёш",article:"962",category:"jeans",colors:[p("Тёмно-коричневый","#2c292b","studio-wide-flare")],modelMeasurements:{...w,size:"25"},measurementGuide:{waist:[107,49,211],hip:[98,104,219],length:[39,362]},measurements:[["25",31,43,110],["26",32,44,111],["27",33,45,111],["28",34,46,112],["29",34.5,46,112],["30",36.5,47,113],["31",37,48,113]]}],P=[...Ce.map(e=>({...e,price:null,sizes:e.measurements.map(([t])=>t)})),{id:"kurtka-so-stoykoy",name:"Куртка с воротником-стойкой",category:"outerwear",price:null,sizes:[],colors:[p("Бежевый","#b6b09b","brief-jacket-flat","brief-jacket-fit")]},{id:"chernyy-trikotazhnyy-komplekt",name:"Чёрный трикотажный комплект",category:"knit",price:null,sizes:[],colors:[p("Чёрный","#222222","brief-set-flat","brief-set-fit")],modelMeasurements:{height:167,bust:88,waist:68,hips:96}},{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[p("Молочный","#e3d8c6","outerwear-1","outerwear-2"),p("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[p("Шоколадный","#5a3d32","bags-1","bags-2"),p("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[p("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[p("Серый","#91908d","knit-1","knit-2"),p("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[p("Мокко","#57433b","dresses-1","dresses-2"),p("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[p("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[p("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[p("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[p("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],g=new Map(P.map(e=>[e.id,e])),G=[["A","Полуобхват талии"],["B","Полуобхват бёдер"],["C","Длина изделия"]];function Ee({waist:e,hip:t,length:a}){const[s,o]=a,r=[e,t].map(([n,u,f])=>`M${n} ${u}H${f} M${n} ${u-4}v8 M${f} ${u-4}v8`);r.push(`M286 ${s}V${o} M282 ${s}h8 M282 ${o}h8`);const i=[...[e,t].map(([n,u,f])=>[(n+f)/2,u]),[286,(s+o)/2]];return`<svg class="measurement-lines" viewBox="0 0 320 400" aria-hidden="true">
      <path class="measurement-line-outline" d="${r.join(" ")}"/>
      <path d="${r.join(" ")}"/>
      ${i.map(([n,u],f)=>`
        <circle cx="${n}" cy="${u}" r="10"/>
        <text x="${n}" y="${u}">${G[f][0]}</text>
      `).join("")}
    </svg>`}const h=document.querySelector("#app"),c=document.querySelector("#dialog"),v=document.querySelector("#notice"),V=document.querySelector("#notice-status"),Te=document.querySelector('[name="theme-color"]'),b={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},ie=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],J=[{file:"hero",product:"molochnaya-shuba",title:"Мягкая",emphasis:"зима",action:"Смотреть шубу"},{file:"campaign-jacket",product:"kurtka-so-stoykoy",title:"Лёгкий",emphasis:"слой",action:"Смотреть куртку"},{file:"campaign-set",product:"chernyy-trikotazhnyy-komplekt",title:"Мягкий",emphasis:"графит",action:"Смотреть комплект"}],Pe=8e3,K=["palto-s-poyasom","zamshevaya-sumka","kardigan-v-rubchik","trikotazhnoe-plate"],F=[["","Все вещи"],...Object.entries(re).filter(([e])=>P.some(t=>t.category===e))],ne=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;document.documentElement.toggleAttribute("data-native-link-preview",ne);const je={menu:'<path d="M2 8h20M2 16h20"/>',diagonal:'<path d="M5 19 19 5M6 5h13v13"/>',forward:'<path d="M4 12h16m-7-7 7 7-7 7"/>',pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="M7 5v14l11-7z"/>',grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',"new-tab":'<path d="M13 5h6v6m0-6-8 8m5 1v5H5V8h5"/>',link:'<path d="M10 13.5l4-4m-6 7.5-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m5-3 1-1a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="M21.5 3.8 2.9 11c-.8.3-.8.8-.2 1l4.8 1.5 11-7c.5-.3.9-.1.5.2l-8.9 8-.4 4.5c.6 0 .8-.3 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.9l3.2-14.4c.3-1.3-.5-1.5-1.4-.9Z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="17.5" cy="6.8" r="1.2"/>',tiktok:'<path d="M14 2h3.2a5.1 5.1 0 0 0 4.8 4.9v3.2a8.5 8.5 0 0 1-4.8-1.5v7a6.4 6.4 0 1 1-6.4-6.4l1 .1v3.3a3.1 3.1 0 1 0 2.2 3V2Z"/>'};function l(e){return`<svg class="icon icon--${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${je[e]}</svg>`}function y(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const le=new Intl.NumberFormat("ru-RU"),k=e=>e===null?"Цена уточняется":`${le.format(e)} ₽`;function _(e,t){try{return JSON.parse(localStorage.getItem(`store:${e}`))??t}catch{return t}}function N(e,t){try{localStorage.setItem(`store:${e}`,JSON.stringify(t))}catch{}}const ee=_("favorites",[]),$=new Set(Array.isArray(ee)?ee.filter(e=>g.has(e)):[]),te=_("cart",[]);let m=Array.isArray(te)?te.filter(Ne):[];const B=new Map,ae=new Map,j=new Map,se=_("theme","light");let x=se==="black"||se==="dark"?"black":"light",C={page:"catalog",hash:b.catalog},d=ce(),X,W,R,E;de();history.scrollRestoration="manual";O("page");function Ne(e){const t=e&&g.get(e.id);return!!(t&&t.price!==null&&t.colors[e.color]&&(t.sizes.length?t.sizes.includes(e.size):e.size===null)&&Number.isInteger(e.quantity)&&e.quantity>0)}function ce(){const e=!location.hash||location.hash==="#/"?b.catalog:location.hash,[t,a]=e.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(t),r=o?"product":Object.keys(b).find(u=>b[u].slice(1)===t)||"missing",i=s.get("sort"),n=s.get("category");return{hash:e,page:r,product:o&&g.get(o[1]),sort:["asc","desc"].includes(i)?i:"",category:Object.hasOwn(re,n)?n:""}}function H({sort:e="",category:t=""}={}){const a=new URLSearchParams;return e&&a.set("sort",e),t&&a.set("category",t),b.catalog+(a.size?`?${a}`:"")}function z(e){return`#/product/${e.id}`}function de(){document.documentElement.dataset.theme=x,Te.content=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim(),h.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",ue())}function ue(){return x==="black"?"Включить белую тему":"Включить чёрную тему"}function pe(){return m.reduce((e,t)=>e+t.quantity,0)}function he(e){const t=d.page==="product"?C.page:d.page;return`<nav class="nav nav--${e}" aria-label="Разделы магазина">
    ${ie.filter(([a])=>e==="mobile"||a!=="catalog").map(([a,s,o])=>{const r=a==="cart"?pe():0,i=a===t;return`<a href="${b[a]}" ${i?'aria-current="page"':""}>
        <span class="nav-icon">${l(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function He(){return`<header class="site-header${d.product?" site-header--product":""}">
    <div class="shell header-inner">
      <button class="catalog-menu-trigger" type="button" popovertarget="category-menu" aria-label="Каталог" aria-haspopup="true">
        ${l("menu")}<span>Каталог</span>
      </button>
      <nav class="category-menu" id="category-menu" popover aria-label="Категории">
        <div class="panel-top">
          <h2>Каталог</h2>
          <button class="icon-button" type="button" popovertarget="category-menu" popovertargetaction="hide" aria-label="Закрыть меню">${l("close")}</button>
        </div>
        ${F.map(([t,a])=>`<a href="${H({category:t})}">${a}${l("diagonal")}</a>`).join("")}
      </nav>
      <a class="wordmark" href="${b.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      <div class="header-actions">
        ${he("desktop")}
        ${Oe()}
      </div>
    </div>
  </header>`}function Ie(e){return`<div class="detail-toolbar">
      <div class="shell detail-tools">
        <a class="back-link" href="${y(C.hash)}">${l("back")} ${ie.find(([t])=>t===C.page)[1]}</a>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${l("share")}</button>
          ${D(e)}
        </div>
      </div>
    </div>`}function De(){return`<div class="mobile-dock">${he("mobile")}</div>`}function Oe(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${ue()}">
    ${l("theme-star")}${l("theme-moon")}
  </button>`}function Z(e){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${e}</h1></div>`}function Be(){const e=P.filter(a=>!d.category||a.category===d.category);if(!d.category&&!d.sort)return[...K.map(a=>g.get(a)).filter(Boolean),...e.filter(a=>!K.includes(a.id))];const t=d.sort==="asc"?1:-1;return d.sort?e.sort((a,s)=>a.price===null||s.price===null?+(a.price===null)-+(s.price===null):t*(a.price-s.price)):e}function We(){const e=Be();return`<div class="content-shell catalog-shell">
    ${d.category?"":Fe()}
    <div class="shell">
      <div class="catalog-tools">
        <h1 id="page-title" tabindex="-1">Каталог<sup class="catalog-count" aria-label="${Re(e.length)}">${e.length}</sup></h1>
        <label class="sort"><span class="sr-only">Сортировка</span>
          <select id="sort-order">
            ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([t,a])=>`<option value="${t}" ${t===d.sort?"selected":""}>${a}</option>`).join("")}
          </select>${l("down")}
        </label>
      </div>
      <nav class="catalog-categories" aria-label="Категории товаров">
        ${F.map(([t,a])=>`<a href="${H({...d,category:t})}"${t===d.category?' aria-current="page"':""}>${a}</a>`).join("")}
      </nav>
      ${e.length?me(e):I("grid","В этой категории пока нет товаров","","Все вещи",b.catalog)}
    </div>
  </div>
  ${Ge(F)}`}function Ge(e){return`<footer class="catalog-footer">
    <div class="shell">
      <a class="wordmark" href="${b.catalog}" aria-label="Adilial — каталог"><span class="wordmark-image" aria-hidden="true"></span></a>
      <div class="catalog-footer-columns">
        <nav aria-label="Каталог в подвале">
          <h3>Каталог</h3>
          <ul>${e.map(([t,a])=>`<li><a href="${H({category:t})}">${a}</a></li>`).join("")}</ul>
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
  </footer>`}function Fe(){return`<section class="shell catalog-feature" aria-label="Подборка образов" data-gallery="catalog-feature">
    <div class="gallery-track" tabindex="0" aria-label="Фото подборки">
      ${J.map(({file:e,product:t,title:a,emphasis:s,action:o},r)=>`<a class="gallery-shot campaign" draggable="false" href="${z(g.get(t))}">
        <img src="/adilial/images/${e}.webp" alt="" fetchpriority="${r?"low":"high"}" draggable="false">
        <div class="campaign-copy">
          <span class="campaign-title">${a}
            <span class="campaign-emphasis">${s}
              <svg class="campaign-orbit" viewBox="0 0 310 114" preserveAspectRatio="none" aria-hidden="true">
                <path d="M274 53C197 103 12 135 6 91S211-2 272 10Q315 16 283 47" fill="none" stroke="currentColor" vector-effect="non-scaling-stroke"/>
                <path d="M280 30Q281 48 298 48Q281 49 280 66Q279 49 262 48Q279 47 280 30Z" fill="currentColor"/>
              </svg>
            </span>
          </span>
          <span class="campaign-link">${o} ${l("diagonal")}</span>
        </div>
      </a>`).join("")}
    </div>
    <div class="campaign-controls">
      <button type="button" class="icon-button" data-campaign-step="-1" aria-label="Предыдущий образ">${l("arrow-left")}</button>
      <div class="campaign-progress">
        ${J.map((e,t)=>`<button type="button" data-slide="${t}" aria-label="${e.title} ${e.emphasis}"><span></span></button>`).join("")}
      </div>
      <button type="button" class="icon-button" data-campaign-step="1" aria-label="Следующий образ">${l("forward")}</button>
      <button type="button" class="icon-button campaign-playback" aria-label="Остановить показ">${l("pause")}</button>
    </div>
  </section>`}function Re(e){const t=new Intl.PluralRules("ru").select(e);return`${e} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[t]}`}function I(e,t,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${l(e)}</span>
    <h2>${t}</h2>${a?`<p>${a}</p>`:""}
    ${s?`<a class="button button--primary" href="${o}">${s}</a>`:""}
  </section>`}function me(e){return`<div class="product-grid">${e.map(t=>be(t)).join("")}</div>`}function M(e,t,a=!0,s=!1){const o=e.startsWith("size-guide-"),r=e.startsWith("studio-"),i=r?"photo--studio":e.endsWith("-flat")?"photo--contained":"",[n,u]=o?[640,772]:r?[800,1e3]:s?[750,900]:[540,660];return`<img${i?` class="${i}"`:""} src="/adilial/images/${e}.webp" alt="${y(t)}" width="${n}" height="${u}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function ge(e,t,a=0){const s=t==="card",o=e.colors[a].photos,r=`${e.name}, ${e.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${t}" data-gallery="${t}:${e.id}:${a}">
    <div class="gallery-track" ${!s&&o.length>1?'tabindex="0"':""} aria-label="${y(`Фото: ${e.name}`)}">
      ${o.map((i,n)=>`<div class="gallery-shot">${M(i,s?"":`${r}, фото ${n+1}`,s||n>0,!s)}</div>`).join("")}
    </div>
    ${!s&&o.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${o.map((i,n)=>`<button type="button" data-slide="${n}" aria-label="Фото ${n+1}" aria-pressed="${n===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!s&&o.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${l("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${l("next")}</button>`:""}
  </div>`}function D(e,t=""){const a=$.has(e.id);return`<button class="icon-button favorite-button ${t}" data-favorite="${e.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${e.name}">${l("heart")}</button>`}function fe(e){return`<span class="product-size">${y(e)}</span>`}function be(e,{swipePhotos:t=!0}={}){return`<article class="product-card">
    <a class="card-link" href="${z(e)}" data-preview-product="${e.id}">
      ${t?ge(e,"card"):`<div class="gallery-track related-product-cover">
        <div class="gallery-shot">${M(e.colors[0].photos[0],"")}</div>
      </div>`}
      <div class="card-content">
        <h2>${e.name}</h2>
        <p class="card-price">${k(e.price)}</p>
      </div>
    </a>
    <div class="card-actions">
      ${D(e,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${e.id}" aria-label="Выбрать вариант: ${e.name}">${l("bag")}</button>
    </div>
  </article>`}function Ve(){const e=P.filter(t=>$.has(t.id));return`<div class="shell content-shell">
    ${Z("Избранное")}
    ${e.length?me(e):I("heart","В избранном пока ничего нет")}
  </div>`}function _e(e){return{size:e.sizes.length===1?e.sizes[0]:null,color:0}}function Q(e){return B.has(e.id)||B.set(e.id,_e(e)),B.get(e.id)}function Xe(e,t){return e.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${e.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===t.size?"checked":""}>${fe(a)}</label>`).join("")}</div>
  </fieldset>`:""}function Ze(e){return`<details class="specs size-guide">
    <summary>Размерная сетка${l("down")}</summary>
    ${e.measurementGuide?`<figure class="measurement-figure">
      <div class="measurement-diagram">
        ${M(e.colors[0].photos[0],e.name)}
        ${Ee(e.measurementGuide)}
      </div>
      <figcaption class="measurement-caption">
        ${G.map(([t,a])=>`<span><strong>${t}</strong> — ${a}</span>`).join("")}
      </figcaption>
    </figure>`:""}
    ${e.measurements?`<table class="measurement-table">
      <caption>Замеры изделия, см</caption>
      <thead><tr><th scope="col"><span class="sr-only">Замер</span></th>${e.measurements.map(([t])=>`<th scope="col">${y(t)}</th>`).join("")}</tr></thead>
      <tbody>${G.map(([t,a],s)=>`<tr>
        <th scope="row" aria-label="${t} — ${a}">${t}</th>${e.measurements.map(([,...o])=>`<td>${le.format(o[s])}</td>`).join("")}
      </tr>`).join("")}</tbody>
    </table>`:'<p class="purchase-note">Точные замеры уточняются.</p>'}
  </details>`}function Qe(e){const t=Q(e),a=e.price!==null&&e.sizes.length>0,s=e.modelMeasurements,o=[["Артикул",e.article],["Цвет",e.measurementGuide&&e.colors[0].name],["Размерный ряд",e.measurements&&e.sizes.join(", ")],["Рост модели",s&&`${s.height} см`],["Грудь, талия, бёдра",s&&`${s.bust}–${s.waist}–${s.hips} см`],["Размер на модели",s?.size],["Материал",e.material],["Крой",e.fit],["Габариты",e.dimensions]].filter(([,r])=>r);return`<div class="detail">
    <div class="shell detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${ge(e,"detail")}</div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${e.name}</h1>
        <p class="detail-price">${k(e.price)}</p>
        ${a?`<form class="purchase" data-purchase="${e.id}">
          ${Xe(e,t)}
          <button type="submit" class="button button--primary detail-buy">${l("bag")} Добавить в корзину</button>
        </form>`:e.measurements?"":`<p class="purchase-note">${ve(e)}</p>`}
        <details class="specs">
          <summary>Характеристики${l("down")}</summary>
          ${o.length?`<dl>${o.map(([r,i])=>`<div><dt>${r}</dt><dd>${i}</dd></div>`).join("")}</dl>`:'<p class="purchase-note">Характеристики уточняются.</p>'}
        </details>
        ${Ze(e)}
      </section>
    </div>
    ${Ue(e)}
  </div>`}function Ue(e){const t=P.filter(r=>r.id!==e.id),a=t.filter(r=>r.category===e.category),s=t.filter(r=>r.category!==e.category&&r.category!=="bags"&&r.price!==null),o=[...a,...s].slice(0,4);return o.length?`<section class="shell related-products" aria-labelledby="related-products-title">
    <h2 id="related-products-title">Похожие товары</h2>
    <div class="product-grid related-products-track" tabindex="0" role="group" aria-labelledby="related-products-title">
      ${o.map(r=>be(r,{swipePhotos:!1})).join("")}
    </div>
  </section>`:""}function Ye(){const e=m.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${m.map((t,a)=>{const s=g.get(t.id),o=s.colors[t.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${z(s)}">${M(o.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}${t.size?`, размер ${t.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${z(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${Y(s,t.size).map(r=>`<li>${r}</li>`).join("")}</ul>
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
              ${D(s)}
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
  </div>`:I("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",b.catalog);return`<div class="shell content-shell">
    ${Z("Корзина")}
    ${e}
  </div>`}function Je(){return`<div class="shell content-shell">${Z("Страница не найдена")}${I("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",b.catalog)}</div>`}function O(e=""){const t={catalog:We,favorites:Ve,cart:Ye},a=d.page==="product"&&d.product?Qe(d.product):(t[d.page]||Je)(),s=document.activeElement,o=!e&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;document.body.dataset.page=d.page;const r=d.product?Ie(d.product):"";h.innerHTML=`${He()}<main id="main-content" data-entrance="${e}">${r}${a}</main>${De()}`,E=document.querySelector("#page-title"),document.title=`${d.page==="catalog"?"Каталог":E.textContent.trim()} — Adilial`;const i=h.querySelector(".catalog-categories [aria-current]");if(i){const u=i.parentElement;u.scrollLeft=i.offsetLeft-u.offsetLeft-(u.clientWidth-i.offsetWidth)/2}Ke(h),et();const n=h.querySelector(".related-products-track");if(n&&ye(n),Le(),o){const u=[...h.querySelectorAll(`[data-quantity="${o[0]}"]:not(:disabled)`)];(u.find(f=>f.dataset.delta===o[1])||u[0])?.focus({preventScroll:!0})}}function Ke(e){e.querySelectorAll("[data-gallery]").forEach(t=>{const a=t.querySelector(".gallery-track"),s=t.dataset.gallery,o=[...t.querySelectorAll("[data-slide]")],r=j.get(s)||0;a.scrollLeft=a.clientWidth*r,i(r),a.addEventListener("scroll",()=>{const n=Math.round(a.scrollLeft/(a.clientWidth||1));j.set(s,n),i(n)},{passive:!0});function i(n){o.forEach((u,f)=>u.setAttribute("aria-pressed",String(f===n))),t.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",n<=0),t.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",n>=o.length-1)}})}function T(e,t){const a=e.querySelector(".gallery-track"),s=Math.max(0,Math.min(t,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function et(){clearTimeout(W);const e=h.querySelector(".catalog-feature");if(!e)return;const t=e.querySelector(".gallery-track"),a=e.querySelector(".campaign-playback");let s=matchMedia("(prefers-reduced-motion: reduce)").matches;function o(){a.setAttribute("aria-label",s?"Продолжить показ":"Остановить показ"),a.innerHTML=l(s?"play":"pause"),r()}a.addEventListener("click",()=>{s=!s,o()}),e.querySelectorAll("[data-campaign-step]").forEach(i=>{i.addEventListener("click",()=>{const n=Math.round(t.scrollLeft/t.clientWidth),u=t.children.length;T(e,(n+Number(i.dataset.campaignStep)+u)%u)})});function r(){clearTimeout(W),!s&&(W=setTimeout(()=>{if(e.getBoundingClientRect().bottom>0&&!document.hidden&&!c.open&&!e.querySelector(":focus-visible")&&!t.matches(":active, .is-dragging")){const n=Math.round(t.scrollLeft/t.clientWidth);T(e,(n+1)%t.children.length)}r()},Pe))}t.addEventListener("scroll",r,{passive:!0}),ye(t),o()}function ye(e){let t=null,a=!1,s;e.addEventListener("dragstart",r=>r.preventDefault()),e.addEventListener("pointerdown",r=>{r.pointerType!=="mouse"||r.button!==0||r.target.closest("button")||(t={id:r.pointerId,x:r.clientX,left:e.scrollLeft},a=!1)}),e.addEventListener("pointermove",r=>{if(t?.id!==r.pointerId)return;const i=t.x-r.clientX;!a&&Math.abs(i)<6||(a||(a=!0,e.setPointerCapture(r.pointerId),clearTimeout(s),e.classList.remove("is-settling"),e.classList.add("is-dragging")),e.scrollLeft=t.left+i)});function o(r){if(t?.id===r.pointerId){if(a){const i=t.x-r.clientX,n=tt(e,t.left,i);e.classList.replace("is-dragging","is-settling"),e.scrollTo({left:n,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),s=setTimeout(()=>e.classList.remove("is-settling"),550)}t=null}}e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("pointerleave",r=>{a||o(r)}),e.addEventListener("click",r=>{a&&r.detail>0&&r.preventDefault(),a=!1})}function tt(e,t,a){const s=e.firstElementChild,o=e.scrollWidth-e.clientWidth,r=[...new Set([...e.children].map(u=>Math.min(o,u.offsetLeft-s.offsetLeft)))],i=u=>r.reduce((f,xe,Ae)=>Math.abs(xe-u)<Math.abs(r[f]-u)?Ae:f,0),n=i(e.scrollLeft);return n!==i(t)||Math.abs(a)<Math.min(64,s.clientWidth*.25)?r[n]:r[n+Math.sign(a)]??r[n]}function at(e){if($.has(e)?$.delete(e):$.add(e),N("favorites",[...$]),d.page==="favorites"){const a=[...h.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===e);O();const s=h.querySelectorAll("[data-favorite]");c.open||(s[a]||s[a-1]||E).focus({preventScroll:!0})}document.querySelectorAll(`[data-favorite="${e}"]`).forEach(t=>{const a=$.has(e);t.setAttribute("aria-pressed",String(a)),t.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${g.get(e).name}`)}),$.has(e)?$e(g.get(e),"favorites"):U("Убрано из избранного")}function ve(e){return e.price===null&&e.sizes.length?"Цена уточняется.":e.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function st(e){const t=e.sizes.length&&e.price!==null;c.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
    </div>
    ${t?`<div class="size-list" aria-label="Выберите размер">
      ${e.sizes.map(a=>`<button class="product-size quick-size" type="button" data-quick-size="${y(a)}" data-product="${e.id}" aria-label="Добавить размер ${y(a)} в корзину">${y(a)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${ve(e)}</p>`}
  </div>`,c.open?c.querySelector("#dialog-title").focus():c.showModal()}function U(e){ke(`${l("check")}<span>${e}</span>`,e)}function Y(e,t){return[t&&`Размер: ${fe(t)}`,e.article&&`Артикул: ${e.article}`].filter(Boolean)}function $e(e,t,a){const s=t==="cart",o=s?`Товар добавлен в корзину (${a.quantity})`:"Товар добавлен в избранное",r=e.colors[a?.color??0],i=Y(e,a?.size);ke(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${l("close")}</button>
    </div>
    <div class="notice-item">
      ${M(r.photos[0],"",!1)}
      <div>
        <p>${e.name}</p>
        <ul>${i.map(n=>`<li>${n}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${b[t]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${e.name}`,!0)}function ke(e,t,a=!1){L(),R=document.activeElement,v.classList.toggle("notice--product",a),v.innerHTML=e,v.hidden=!1,v.classList.add("is-visible"),V.textContent=t,X=setTimeout(a?we:L,a?3e3:2300)}function we(){v.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&v.matches(":hover")?X=setTimeout(we,1e3):L()}function L(){clearTimeout(X),v.contains(document.activeElement)&&R?.isConnected&&R.focus({preventScroll:!0}),v.hidden=!0,v.classList.remove("is-visible"),v.textContent="",V.textContent=""}function Se(){N("cart",m);const e=pe();document.querySelectorAll(".nav-count").forEach(t=>{t.textContent=e,t.hidden=e===0}),document.querySelectorAll(".cart-count-text").forEach(t=>{t.textContent=e?`, товаров: ${e}`:""})}function ot(e){const t=g.get(e.dataset.purchase),a=Q(t);if(!a.size){const s=e.querySelector('[data-option-group="size"]');s.querySelector(".option-error")?.remove();const o=document.createElement("p");o.className="option-error",o.setAttribute("role","alert"),o.textContent="Выберите размер",s.append(o),s.querySelector("input").focus({preventScroll:!0}),s.scrollIntoView({block:"center"});return}Me(t,a)}function Me(e,t){if(e.price===null||!e.sizes.includes(t.size))return;const a=m.find(o=>o.id===e.id&&o.color===t.color&&o.size===t.size),s=(a?.quantity??0)+1;a?a.quantity=s:m.push({id:e.id,...t,quantity:s}),Se(),c.open&&c.close(),$e(e,"cart",{...t,quantity:s})}function rt(e){const t=e.closest("[data-purchase]");Q(g.get(t.dataset.purchase)).size=e.value,e.closest("fieldset").querySelector(".option-error")?.remove()}async function oe(e,t=!1){const a={title:e.name,url:new URL(z(e),location.href).href};try{navigator.share&&!t?(await navigator.share(a),c.open&&c.close()):(await navigator.clipboard.writeText(a.url),c.open&&c.close(),U("Ссылка скопирована"))}catch(s){if(s.name==="AbortError")return;c.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${y(a.url)}" readonly autofocus></label>`,c.open||c.showModal(),c.querySelector("input").select()}}function it(e){const t=g.get(e.dataset.previewProduct),a=e.querySelector(".gallery-track"),s=Math.round(a.scrollLeft/(a.clientWidth||1)),o=t.colors[0].photos,r=o[s]??o[0],i=z(t);c.innerHTML=`<div class="card-preview">
    <div class="card-preview-product">
      <a class="card-preview-link" href="${i}">
        <div class="card-preview-photo">${M(r,"",!1)}</div>
        <h2 id="dialog-title" tabindex="-1" autofocus>${y(t.name)}</h2>
        <p class="card-price">${k(t.price)}</p>
      </a>
      <button class="icon-button card-preview-close" type="button" data-close-dialog aria-label="Закрыть предпросмотр">${l("close")}</button>
      <div class="card-preview-controls">
        ${D(t)}
        <button class="icon-button" type="button" data-quick="${t.id}" aria-label="Выбрать вариант: ${y(t.name)}">${l("bag")}</button>
      </div>
    </div>
    <div class="card-preview-actions">
      <a href="${i}">${l("next")} Открыть товар</a>
      <a href="${i}" target="_blank" rel="noopener">${l("new-tab")} Открыть в новой вкладке</a>
      <button type="button" data-copy-product="${t.id}">${l("link")} Скопировать ссылку</button>
      <button type="button" data-share="${t.id}">${l("share")} Поделиться</button>
    </div>
  </div>`,e.focus({preventScroll:!0}),c.showModal()}function nt(e){const t=Number(e.dataset.remove??e.dataset.quantity);m[t]&&(e.hasAttribute("data-remove")?(m.splice(t,1),U("Товар убран из корзины")):m[t].quantity=Math.max(1,m[t].quantity+Number(e.dataset.delta)),Se(),O(),e.hasAttribute("data-remove")?(h.querySelectorAll("[data-remove]")[t]||h.querySelector("[data-remove]")||E).focus({preventScroll:!0}):V.textContent=`Количество: ${m[t].quantity}`)}function qe(){return m.filter(e=>e.selected!==!1)}function ze(e){return e.reduce((t,a)=>t+g.get(a.id).price*a.quantity,0)}function Le(){const e=h.querySelector("[data-cart-select-all]");if(!e)return;const t=qe();e.checked=t.length===m.length,e.indeterminate=t.length>0&&!e.checked,h.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=m[Number(a.dataset.cartSelect)].selected!==!1}),h.querySelector("[data-selected-total]").textContent=k(ze(t)),h.querySelector("[data-open-checkout]").disabled=t.length===0}function lt(){const e=qe();e.length&&(L(),c.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
  </div>
  <ul class="checkout-items">${e.map(t=>{const a=g.get(t.id),s=a.colors[t.color];return`<li>
      ${M(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${Y(a,t.size).join(" · ")}</p>
        <p>${t.quantity} шт. · ${k(a.price*t.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${k(ze(e))}</strong></div>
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
  </div>`,c.showModal())}function ct(e){location.hash!==e&&(location.hash=e)}let S,A=!1;function q(){clearTimeout(S?.timer),S=void 0}function dt(e){q(),A=!1;const t=e.target.closest("[data-preview-product]");!t||c.open||e.pointerType!=="touch"||!e.isPrimary||(S={id:e.pointerId,x:e.clientX,y:e.clientY,timer:setTimeout(()=>{q(),!(!t.isConnected||c.open)&&(A=!0,it(t))},480)})}function ut(e){S?.id===e.pointerId&&Math.hypot(e.clientX-S.x,e.clientY-S.y)>10&&q()}ne||(document.addEventListener("pointerdown",dt),document.addEventListener("pointermove",ut,{passive:!0}),document.addEventListener("pointerup",q),document.addEventListener("pointercancel",q),document.addEventListener("scroll",q,{capture:!0,passive:!0}),document.addEventListener("contextmenu",e=>{(e.pointerType==="touch"||S||A)&&e.target.closest("[data-preview-product]")&&e.preventDefault()}),document.addEventListener("click",e=>{!A||e.detail===0||(A=!1,e.preventDefault(),e.stopImmediatePropagation())},!0));document.addEventListener("click",e=>{const t=e.target.closest('a[href^="#/"]');if(t){c.open&&c.contains(t)&&c.close(),t.closest(".category-menu")?.hidePopover?.(),t.getAttribute("href")===d.hash&&(e.preventDefault(),window.scrollTo(0,0));return}const a=e.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))x=x==="black"?"light":"black",N("theme",x),de();else if(a.hasAttribute("data-favorite"))at(a.dataset.favorite);else if(a.hasAttribute("data-quick"))st(g.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size"))Me(g.get(a.dataset.product),{color:0,size:a.dataset.quickSize});else if(a.hasAttribute("data-close-notice"))L();else if(a.hasAttribute("data-open-checkout"))lt();else if(a.hasAttribute("data-checkout-example"))c.querySelector("[data-checkout-status]").textContent="Здесь откроется чат магазина с составом заказа. Ссылка пока не согласована.";else if(a.hasAttribute("data-close-dialog"))c.close();else if(a.hasAttribute("data-share"))oe(g.get(a.dataset.share)??d.product);else if(a.hasAttribute("data-copy-product"))oe(g.get(a.dataset.copyProduct),!0);else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))nt(a);else if(a.hasAttribute("data-slide"))T(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");T(s,(j.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",e=>{const t=e.target;if(t.hasAttribute("data-checkout-contact")){const a=t.form.querySelector("input"),s=t.value==="email";a.type=t.value,a.placeholder=s?"name@example.com":"+7 900 000-00-00",a.value="",t.form.querySelector("[data-contact-label]").textContent=s?"Электронная почта":"Телефон"}else t.id==="sort-order"?ct(H({...d,sort:t.value})):t.hasAttribute("data-cart-select-all")||t.hasAttribute("data-cart-select")?(t.hasAttribute("data-cart-select-all")?m.forEach(a=>{a.selected=t.checked}):m[Number(t.dataset.cartSelect)].selected=t.checked,N("cart",m),Le()):t.matches('[data-purchase] input[type="radio"]')&&rt(t)});document.addEventListener("keydown",e=>{const t=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!t)return;const a=e.target.matches(".gallery-track")?e.target.closest("[data-gallery]"):e.target.matches(".card-link")&&e.target.querySelector("[data-gallery]");!a||a.querySelector(".gallery-track").childElementCount<2||(e.preventDefault(),T(a,(j.get(a.dataset.gallery)||0)+t))});document.addEventListener("submit",e=>{const t=e.target;t.hasAttribute("data-purchase")?(e.preventDefault(),ot(t)):t.hasAttribute("data-checkout-preview")&&(e.preventDefault(),c.querySelector("[data-checkout-status]").textContent="На следующем шаге покупатель переходит к оплате, затем получает уведомление о статусе.")});c.addEventListener("click",e=>{if(e.target!==c)return;const{top:t,right:a,bottom:s,left:o}=c.getBoundingClientRect();(e.clientY<t||e.clientY>s||e.clientX<o||e.clientX>a)&&c.close()});window.addEventListener("hashchange",()=>{const e=d,t=document.activeElement;L(),ae.set(e.hash,window.scrollY),c.open&&c.close(),d=ce(),d.page==="product"&&Object.hasOwn(b,e.page)&&(C=e),O(e.page==="catalog"&&d.page==="catalog"?"catalog":"page");const a=e.page==="product"&&d.hash===C.hash&&ae.get(d.hash)||0;let s=E;e.page==="catalog"&&d.page==="catalog"&&t.id==="sort-order"&&(s=h.querySelector("#sort-order"));const o=h.querySelector(".catalog-categories [aria-current]");t.closest(".catalog-categories")&&o&&(s=o),s.focus({preventScroll:!0}),window.scrollTo(0,a)});
