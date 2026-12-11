(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function a(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(r){if(r.ep)return;r.ep=!0;const o=a(r);fetch(r.href,o)}})();const ee={leggings:"Легинсы",outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья",trousers:"Брюки",jeans:"Джинсы"};function d(e,t,...a){return{name:e,hex:t,photos:a}}const ze=[{id:"chernye-bryuki-na-shnurke",name:"Чёрные брюки на шнурке",article:"269573",category:"trousers",colors:[d("Чёрный","#20242b","size-guide-black-drawstring")],measurementGuide:{waist:[111,55,204],hip:[89,102,227],length:[43,348]},measurements:[["S",32,58,101],["M",33,60,102],["L",34,62,103]]},{id:"serye-bryuki-s-pugovicey",name:"Серые брюки с пуговицей",article:"269530",category:"trousers",colors:[d("Серый","#545e66","size-guide-gray-tab")],measurementGuide:{waist:[92,55,203],hip:[75,102,224],length:[42,349]},measurements:[["S",32,57,101],["M",33,59,103],["L",35,61,105]]},{id:"chernye-bryuki-s-pugovicey",name:"Чёрные брюки с пуговицей",article:"269530",category:"trousers",colors:[d("Чёрный","#20242b","size-guide-black-tab")],measurementGuide:{waist:[112,55,208],hip:[88,102,231],length:[44,349]},measurements:[["S",32,57,101],["M",33,59,103],["L",35,61,105]]},{id:"serye-bryuki-na-shnurke",name:"Серые брюки на шнурке",article:"263552",category:"trousers",colors:[d("Серый","#545e66","size-guide-gray-drawstring")],measurementGuide:{waist:[100,52,221],hip:[82,102,240],length:[38,352]},measurements:[["S",34,56,100],["M",36,59,102],["L",37,62,103]]},{id:"chernye-dzhinsy-klesh",name:"Чёрные джинсы клёш",article:"73857",category:"jeans",colors:[d("Чёрный","#20242b","size-guide-black-flare")],measurementGuide:{waist:[116,52,217],hip:[105,102,226],length:[39,350]},measurements:[["26",31,42,106],["27",32,44,107],["28",34,45,107],["29",34.5,47,108],["30",36,48,109],["31",37.5,49,110]]},{id:"temno-sinie-dzhinsy-klesh",name:"Тёмно-синие джинсы клёш",article:"73857",category:"jeans",colors:[d("Тёмно-синий","#23314d","size-guide-indigo-flare")],measurementGuide:{waist:[122,52,220],hip:[111,102,227],length:[38,348]},measurements:[["26",30,42,107],["27",32,44,107],["28",34,46,108],["29",35,46,109],["30",36.5,47,110],["31",37,48,110]]},{id:"ugolnye-dzhinsy-klesh",name:"Тёмно-коричневые джинсы клёш",article:"962",category:"jeans",colors:[d("Тёмно-коричневый","#2c292b","size-guide-wide-flare")],measurementGuide:{waist:[110,52,208],hip:[100,102,216],length:[37,351]},measurements:[["25",31,43,110],["26",32,44,111],["27",33,45,111],["28",34,46,112],["29",34.5,46,112],["30",36.5,47,113],["31",37,48,113]]}],T=[...ze.map(e=>{const[t]=e.colors,[a]=t.photos;return{...e,price:null,sizes:e.measurements.map(([s])=>s),colors:[{...t,photos:[a.replace("size-guide-","studio-")]}],measurementGuide:{...e.measurementGuide,photo:a}}}),{id:"kurtka-so-stoykoy",name:"Куртка с воротником-стойкой",category:"outerwear",price:null,sizes:[],colors:[d("Бежевый","#b6b09b","brief-jacket-flat","brief-jacket-fit")]},{id:"chernyy-trikotazhnyy-komplekt",name:"Чёрный трикотажный комплект",category:"knit",price:null,sizes:[],colors:[d("Чёрный","#222222","brief-set-flat","brief-set-fit")],modelMeasurements:{height:167,bust:88,waist:68,hips:96}},{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[d("Молочный","#e3d8c6","outerwear-1","outerwear-2"),d("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[d("Шоколадный","#5a3d32","bags-1","bags-2"),d("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[d("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[d("Серый","#91908d","knit-1","knit-2"),d("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[d("Мокко","#57433b","dresses-1","dresses-2"),d("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[d("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[d("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[d("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[d("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],g=new Map(T.map(e=>[e.id,e])),te=["A — полупояс","B — полубёдра","C — длина"];function Me({waist:e,hip:t,length:a}){const[s,r]=a,o=[e,t].map(([i,h,b])=>`M${i} ${h}H${b} M${i} ${h-4}v8 M${b} ${h-4}v8`);o.push(`M286 ${s}V${r} M282 ${s}h8 M282 ${r}h8`);const n=[...[e,t].map(([i,h,b])=>[(i+b)/2,h]),[286,(s+r)/2]];return`<svg class="measurement-lines" viewBox="0 0 320 386" aria-hidden="true">
      <path class="measurement-line-outline" d="${o.join(" ")}"/>
      <path d="${o.join(" ")}"/>
      ${n.map(([i,h],b)=>`
        <circle cx="${i}" cy="${h}" r="10"/>
        <text x="${i}" y="${h}">${te[b][0]}</text>
      `).join("")}
    </svg>`}const m=document.querySelector("#app"),l=document.querySelector("#dialog"),v=document.querySelector("#notice"),O=document.querySelector("#notice-status"),Le=document.querySelector('[name="theme-color"]'),f={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},ae=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],xe=[["catalog-graphite-cutout","chernyy-trikotazhnyy-komplekt","Тёмно-графитовый комплект на модели"],["catalog-jacket-cutout","kurtka-so-stoykoy","Куртка с воротником-стойкой на модели"],["catalog-coat-cutout","molochnaya-shuba","Молочная шуба на модели"]],Ae=5500,Ce={grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="M21.5 3.8 2.9 11c-.8.3-.8.8-.2 1l4.8 1.5 11-7c.5-.3.9-.1.5.2l-8.9 8-.4 4.5c.6 0 .8-.3 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.9l3.2-14.4c.3-1.3-.5-1.5-1.4-.9Z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="17.5" cy="6.8" r="1.2"/>',tiktok:'<path d="M14 2h3.2a5.1 5.1 0 0 0 4.8 4.9v3.2a8.5 8.5 0 0 1-4.8-1.5v7a6.4 6.4 0 1 1-6.4-6.4l1 .1v3.3a3.1 3.1 0 1 0 2.2 3V2Z"/>'};function c(e){return`<svg class="icon icon--${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ce[e]}</svg>`}function y(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const se=new Intl.NumberFormat("ru-RU"),w=e=>e===null?"Цена уточняется":`${se.format(e)} ₽`;function B(e,t){try{return JSON.parse(localStorage.getItem(`store:${e}`))??t}catch{return t}}function P(e,t){try{localStorage.setItem(`store:${e}`,JSON.stringify(t))}catch{}}const U=B("favorites",[]),$=new Set(Array.isArray(U)?U.filter(e=>g.has(e)):[]),Y=B("cart",[]);let p=Array.isArray(Y)?Y.filter(Te):[];const D=new Map,J=new Map,E=new Map,K=B("theme","light");let z=K==="black"||K==="dark"?"black":"light",x={page:"catalog",hash:f.catalog},u=oe(),F,G,H,A;re();history.scrollRestoration="manual";N("page");function Te(e){const t=e&&g.get(e.id);return!!(t&&t.price!==null&&t.colors[e.color]&&(t.sizes.length?t.sizes.includes(e.size):e.size===null)&&Number.isInteger(e.quantity)&&e.quantity>0)}function oe(){const e=!location.hash||location.hash==="#/"?f.catalog:location.hash,[t,a]=e.slice(1).split("?"),s=new URLSearchParams(a),r=/^\/product\/([a-z0-9-]+)$/.exec(t),o=r?"product":Object.keys(f).find(h=>f[h].slice(1)===t)||"missing",n=s.get("sort"),i=s.get("category");return{hash:e,page:o,product:r&&g.get(r[1]),sort:["asc","desc"].includes(n)?n:"",category:Object.hasOwn(ee,i)?i:""}}function R({sort:e="",category:t=""}={}){const a=new URLSearchParams;return e&&a.set("sort",e),t&&a.set("category",t),f.catalog+(a.size?`?${a}`:"")}function k(e){return`#/product/${e.id}`}function re(){document.documentElement.dataset.theme=z,Le.content=z==="black"?"#000000":"#ffffff",m.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",ie())}function ie(){return z==="black"?"Включить белую тему":"Включить чёрную тему"}function ne(){return p.reduce((e,t)=>e+t.quantity,0)}function le(e){const t=u.page==="product"?x.page:u.page;return`<nav class="nav nav--${e}" aria-label="Разделы магазина">
    ${ae.map(([a,s,r])=>{const o=a==="cart"?ne():0,n=a===t;return`<a href="${f[a]}" ${n?'aria-current="page"':""}>
        <span class="nav-icon">${c(r)}${a==="cart"?`<span class="nav-count" ${o?"":"hidden"} aria-hidden="true">${o}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${o?`, товаров: ${o}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function Ee(){const e=u.product;return`<header class="site-header${e?" site-header--product":""}">
    <div class="shell header-inner">
      <a class="wordmark" href="${f.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${le("desktop")}
      ${Pe()}
    </div>
    ${e?`<div class="detail-toolbar">
      <div class="shell detail-tools">
        <a class="back-link" href="${y(x.hash)}">${c("back")} ${ae.find(([t])=>t===x.page)[1]}</a>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${c("share")}</button>
          ${_(e)}
        </div>
      </div>
    </div>`:""}
  </header>`}function je(){return`<div class="mobile-dock">${le("mobile")}</div>`}function Pe(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${ie()}">
    ${c("theme-star")}${c("theme-moon")}
  </button>`}function W(e){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${e}</h1></div>`}function Ie(){const e=T.filter(a=>!u.category||a.category===u.category),t=u.sort==="asc"?1:-1;return u.sort?e.sort((a,s)=>a.price===null||s.price===null?+(a.price===null)-+(s.price===null):t*(a.price-s.price)):e}function Ne(){const e=Ie(),t=[["","Все вещи"],...Object.entries(ee).filter(([a])=>T.some(s=>s.category===a))];return`<div class="content-shell catalog-shell">
    <h1 class="sr-only" id="page-title" tabindex="-1">Каталог</h1>
    ${u.category?"":Ge()}
    <div class="shell">
      <nav class="catalog-categories" aria-label="Категории товаров">
        ${t.map(([a,s])=>`<a href="${R({...u,category:a})}"${a===u.category?' aria-current="page"':""}>${s}</a>`).join("")}
      </nav>
      <div class="catalog-tools">
        <span class="catalog-count">${He(e.length)}</span>
        <label class="sort"><span class="sr-only">Сортировка</span>
          <select id="sort-order">
            ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===u.sort?"selected":""}>${s}</option>`).join("")}
          </select>${c("down")}
        </label>
      </div>
      ${e.length?ce(e):I("grid","В этой категории пока нет товаров","","Все вещи",f.catalog)}
    </div>
  </div>
  ${De(t)}`}function De(e){return`<footer class="catalog-footer">
    <div class="shell">
      <h2>Женский магазин одежды</h2>
      <div class="catalog-footer-columns">
        <nav aria-label="Каталог в подвале">
          <h3>Каталог</h3>
          <ul>${e.map(([t,a])=>`<li><a href="${R({category:t})}">${a}</a></li>`).join("")}</ul>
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
  </footer>`}function Ge(){return`<section class="catalog-feature" aria-label="Подборка образов" data-gallery="catalog-feature">
    <div class="gallery-track" tabindex="0" aria-label="Фото подборки">
      ${xe.map(([e,t,a])=>`<a class="gallery-shot" draggable="false" href="${k(g.get(t))}">
        <img src="/adilial/images/${e}.webp" alt="${y(a)}" decoding="async" draggable="false">
      </a>`).join("")}
    </div>
  </section>`}function He(e){const t=new Intl.PluralRules("ru").select(e);return`${e} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[t]}`}function I(e,t,a,s,r){return`<section class="empty">
    <span class="empty-symbol">${c(e)}</span>
    <h2>${t}</h2>${a?`<p>${a}</p>`:""}
    ${s?`<a class="button button--primary" href="${r}">${s}</a>`:""}
  </section>`}function ce(e){return`<div class="product-grid">${e.map(t=>he(t)).join("")}</div>`}function q(e,t,a=!0,s=!1){const r=e.startsWith("size-guide-"),o=e.startsWith("studio-"),n=o?"photo--studio":e.endsWith("-flat")?"photo--contained":"",[i,h]=r?[640,772]:o?[800,1e3]:s?[750,900]:[540,660];return`<img${n?` class="${n}"`:""} src="/adilial/images/${e}.webp" alt="${y(t)}" width="${i}" height="${h}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function ue(e,t,a=0){const s=t==="card",r=e.colors[a].photos,o=`${e.name}, ${e.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${t}" data-gallery="${t}:${e.id}:${a}">
    <div class="gallery-track" ${!s&&r.length>1?'tabindex="0"':""} aria-label="${y(`Фото: ${e.name}`)}">
      ${r.map((n,i)=>`<div class="gallery-shot">${q(n,s?"":`${o}, фото ${i+1}`,s||i>0,!s)}</div>`).join("")}
    </div>
    ${!s&&r.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${r.map((n,i)=>`<button type="button" data-slide="${i}" aria-label="Фото ${i+1}" aria-pressed="${i===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!s&&r.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${c("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${c("next")}</button>`:""}
  </div>`}function _(e,t=""){const a=$.has(e.id);return`<button class="icon-button favorite-button ${t}" data-favorite="${e.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${e.name}">${c("heart")}</button>`}function de(e){return`<span class="product-size">${y(e)}</span>`}function he(e,{swipePhotos:t=!0}={}){return`<article class="product-card">
    <a class="card-link" href="${k(e)}" data-preview-product="${e.id}">
      ${t?ue(e,"card"):`<div class="gallery-track related-product-cover">
        <div class="gallery-shot">${q(e.colors[0].photos[0],"")}</div>
      </div>`}
      <div class="card-content">
        <h2>${e.name}</h2>
        <p class="card-price">${w(e.price)}</p>
      </div>
    </a>
    <div class="card-actions">
      ${_(e,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${e.id}" aria-label="Выбрать вариант: ${e.name}">${c("bag")}</button>
    </div>
  </article>`}function Oe(){const e=T.filter(t=>$.has(t.id));return`<div class="shell content-shell">
    ${W("Избранное")}
    ${e.length?ce(e):I("heart","В избранном пока ничего нет")}
  </div>`}function Be(e){return{size:e.sizes.length===1?e.sizes[0]:null,color:0}}function V(e){return D.has(e.id)||D.set(e.id,Be(e)),D.get(e.id)}function Fe(e,t){return e.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${e.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===t.size?"checked":""}>${de(a)}</label>`).join("")}</div>
  </fieldset>`:""}function Re(e){return`<details class="specs size-guide">
    <summary>Размерная сетка${c("down")}</summary>
    ${e.measurementGuide?`<figure class="measurement-figure">
      <div class="measurement-diagram">
        ${q(e.measurementGuide.photo,e.name)}
        ${Me(e.measurementGuide)}
      </div>
      <figcaption class="measurement-caption">
        ${te.map(t=>`<span>${t}</span>`).join("")}
      </figcaption>
    </figure>`:""}
    ${e.measurements?`<table class="measurement-table">
      <caption>Замеры изделия, см</caption>
      <thead><tr><th scope="col">Размер</th><th scope="col">Полупояс</th><th scope="col">Полубёдра</th><th scope="col">Длина</th></tr></thead>
      <tbody>${e.measurements.map(([t,...a])=>`<tr>
        <th scope="row">${y(t)}</th>${a.map(s=>`<td>${se.format(s)}</td>`).join("")}
      </tr>`).join("")}</tbody>
    </table>`:'<p class="purchase-note">Точные замеры уточняются.</p>'}
  </details>`}function We(e){const t=V(e),a=e.price!==null&&e.sizes.length>0,s=e.modelMeasurements,r=[["Артикул",e.article],["Цвет",e.measurementGuide&&e.colors[0].name],["Размерный ряд",e.measurements&&e.sizes.join(", ")],["Рост модели",s&&`${s.height} см`],["Грудь, талия, бёдра",s&&`${s.bust}–${s.waist}–${s.hips} см`],["Материал",e.material],["Крой",e.fit],["Габариты",e.dimensions]].filter(([,o])=>o);return`<div class="detail">
    <div class="shell detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${ue(e,"detail")}</div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${e.name}</h1>
        <p class="detail-price">${w(e.price)}</p>
        ${a?`<form class="purchase" data-purchase="${e.id}">
          ${Fe(e,t)}
          <button type="submit" class="button button--primary detail-buy">${c("bag")} Добавить в корзину</button>
        </form>`:e.measurements?"":`<p class="purchase-note">${me(e)}</p>`}
        <details class="specs">
          <summary>Характеристики${c("down")}</summary>
          ${r.length?`<dl>${r.map(([o,n])=>`<div><dt>${o}</dt><dd>${n}</dd></div>`).join("")}</dl>`:'<p class="purchase-note">Характеристики уточняются.</p>'}
        </details>
        ${Re(e)}
      </section>
    </div>
    ${_e(e)}
  </div>`}function _e(e){const t=T.filter(o=>o.id!==e.id),a=t.filter(o=>o.category===e.category),s=t.filter(o=>o.category!==e.category&&o.category!=="bags"&&o.price!==null),r=[...a,...s].slice(0,4);return r.length?`<section class="shell related-products" aria-labelledby="related-products-title">
    <h2 id="related-products-title">Похожие товары</h2>
    <div class="product-grid related-products-track" tabindex="0" role="group" aria-labelledby="related-products-title">
      ${r.map(o=>he(o,{swipePhotos:!1})).join("")}
    </div>
  </section>`:""}function Ve(){const e=p.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${p.map((t,a)=>{const s=g.get(t.id),r=s.colors[t.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${k(s)}">${q(r.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}${t.size?`, размер ${t.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${k(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${Z(s,t.size).map(o=>`<li>${o}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${w(s.price*t.quantity)}</strong>
            ${t.quantity>1?`<span>${w(s.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${t.quantity===1?"disabled":""}>${c("minus")}</button>
              <span>${t.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${c("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${_(s)}
              <button class="icon-button" type="button" data-remove="${a}" aria-label="Убрать из корзины: ${s.name}">${c("trash")}</button>
            </div>
          </div>
        </div>
      </li>`}).join("")}</ul>
    </div>
    <aside class="cart-total" aria-label="Итого по выбранным товарам">
      <div><strong>Итого</strong><strong data-selected-total aria-live="polite"></strong></div>
      <button class="button button--primary" type="button" data-open-checkout>Оформить заказ</button>
    </aside>
  </div>`:I("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",f.catalog);return`<div class="shell content-shell">
    ${W("Корзина")}
    ${e}
  </div>`}function Xe(){return`<div class="shell content-shell">${W("Страница не найдена")}${I("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",f.catalog)}</div>`}function N(e=""){const t={catalog:Ne,favorites:Oe,cart:Ve},a=u.page==="product"&&u.product?We(u.product):(t[u.page]||Xe)(),s=document.activeElement,r=!e&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;document.body.dataset.page=u.page,m.innerHTML=`${Ee()}<main id="main-content" data-entrance="${e}">${a}</main>${je()}`,A=document.querySelector("#page-title"),document.title=`${A.textContent.trim()} — Adilial`,Ze(m),Ue();const o=m.querySelector(".related-products-track");if(o&&pe(o),we(),r){const n=[...m.querySelectorAll(`[data-quantity="${r[0]}"]:not(:disabled)`)];(n.find(i=>i.dataset.delta===r[1])||n[0])?.focus({preventScroll:!0})}}function Ze(e){e.querySelectorAll("[data-gallery]").forEach(t=>{const a=t.querySelector(".gallery-track"),s=t.dataset.gallery,r=[...t.querySelectorAll("[data-slide]")],o=E.get(s)||0;a.scrollLeft=a.clientWidth*o,n(o),a.addEventListener("scroll",()=>{const i=Math.round(a.scrollLeft/(a.clientWidth||1));E.set(s,i),n(i)},{passive:!0});function n(i){r.forEach((h,b)=>h.setAttribute("aria-pressed",String(b===i))),t.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",i<=0),t.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",i>=r.length-1)}})}function j(e,t){const a=e.querySelector(".gallery-track"),s=Math.max(0,Math.min(t,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Ue(){clearTimeout(G);const e=m.querySelector(".catalog-feature");if(!e)return;const t=e.querySelector(".gallery-track"),a=matchMedia("(prefers-reduced-motion: reduce)");function s(){clearTimeout(G),!a.matches&&(G=setTimeout(()=>{if(e.getBoundingClientRect().bottom>0&&!document.hidden&&!l.open&&!e.querySelector(":focus-visible")&&!t.matches(":active, .is-dragging")){const o=Math.round(t.scrollLeft/t.clientWidth);j(e,(o+1)%t.children.length)}s()},Ae))}t.addEventListener("scroll",s,{passive:!0}),pe(t),s()}function pe(e){let t=null,a=!1,s;e.addEventListener("dragstart",o=>o.preventDefault()),e.addEventListener("pointerdown",o=>{o.pointerType!=="mouse"||o.button!==0||o.target.closest("button")||(t={id:o.pointerId,x:o.clientX,left:e.scrollLeft},a=!1)}),e.addEventListener("pointermove",o=>{if(t?.id!==o.pointerId)return;const n=t.x-o.clientX;!a&&Math.abs(n)<6||(a||(a=!0,e.setPointerCapture(o.pointerId),clearTimeout(s),e.classList.remove("is-settling"),e.classList.add("is-dragging")),e.scrollLeft=t.left+n)});function r(o){if(t?.id===o.pointerId){if(a){const n=t.x-o.clientX,i=Ye(e,t.left,n);e.classList.replace("is-dragging","is-settling"),e.scrollTo({left:i,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),s=setTimeout(()=>e.classList.remove("is-settling"),550)}t=null}}e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",o=>{a||r(o)}),e.addEventListener("click",o=>{a&&o.detail>0&&o.preventDefault(),a=!1})}function Ye(e,t,a){const s=e.firstElementChild,r=e.scrollWidth-e.clientWidth,o=[...new Set([...e.children].map(h=>Math.min(r,h.offsetLeft-s.offsetLeft)))],n=h=>o.reduce((b,Se,qe)=>Math.abs(Se-h)<Math.abs(o[b]-h)?qe:b,0),i=n(e.scrollLeft);return i!==n(t)||Math.abs(a)<Math.min(64,s.clientWidth*.25)?o[i]:o[i+Math.sign(a)]??o[i]}function Je(e){if($.has(e)?$.delete(e):$.add(e),P("favorites",[...$]),u.page==="favorites"){const a=[...m.querySelectorAll("[data-favorite]")].findIndex(r=>r.dataset.favorite===e);N();const s=m.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||A).focus({preventScroll:!0})}else m.querySelectorAll(`[data-favorite="${e}"]`).forEach(t=>{const a=$.has(e);t.setAttribute("aria-pressed",String(a)),t.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${g.get(e).name}`)});$.has(e)?ge(g.get(e),"favorites"):X("Убрано из избранного")}function me(e){return e.price===null&&e.sizes.length?"Цена уточняется.":e.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function Ke(e){const t=e.sizes.length&&e.price!==null;l.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button>
    </div>
    ${t?`<div class="size-list" aria-label="Выберите размер">
      ${e.sizes.map(a=>`<button class="product-size quick-size" type="button" data-quick-size="${y(a)}" data-product="${e.id}" aria-label="Добавить размер ${y(a)} в корзину">${y(a)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${me(e)}</p>`}
  </div>`,l.showModal()}function X(e){fe(`${c("check")}<span>${e}</span>`,e)}function Z(e,t){return[t&&`Размер: ${de(t)}`,e.article&&`Артикул: ${e.article}`].filter(Boolean)}function ge(e,t,a){const s=t==="cart",r=s?`Товар добавлен в корзину (${a.quantity})`:"Товар добавлен в избранное",o=e.colors[a?.color??0],n=Z(e,a?.size);fe(`
    <div class="notice-heading">
      <strong>${r}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${c("close")}</button>
    </div>
    <div class="notice-item">
      ${q(o.photos[0],"",!1)}
      <div>
        <p>${e.name}</p>
        <ul>${n.map(i=>`<li>${i}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${f[t]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${r}: ${e.name}`,!0)}function fe(e,t,a=!1){M(),H=document.activeElement,v.classList.toggle("notice--product",a),v.innerHTML=e,v.hidden=!1,v.classList.add("is-visible"),O.textContent=t,F=setTimeout(a?be:M,a?3e3:2300)}function be(){v.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&v.matches(":hover")?F=setTimeout(be,1e3):M()}function M(){clearTimeout(F),v.contains(document.activeElement)&&H?.isConnected&&H.focus({preventScroll:!0}),v.hidden=!0,v.classList.remove("is-visible"),v.textContent="",O.textContent=""}function ye(){P("cart",p);const e=ne();document.querySelectorAll(".nav-count").forEach(t=>{t.textContent=e,t.hidden=e===0}),document.querySelectorAll(".cart-count-text").forEach(t=>{t.textContent=e?`, товаров: ${e}`:""})}function Qe(e){const t=g.get(e.dataset.purchase),a=V(t);if(!a.size){const s=e.querySelector('[data-option-group="size"]');s.querySelector(".option-error")?.remove();const r=document.createElement("p");r.className="option-error",r.setAttribute("role","alert"),r.textContent="Выберите размер",s.append(r),s.querySelector("input").focus({preventScroll:!0}),s.scrollIntoView({block:"center"});return}ve(t,a)}function ve(e,t){if(e.price===null||!e.sizes.includes(t.size))return;const a=p.find(r=>r.id===e.id&&r.color===t.color&&r.size===t.size),s=(a?.quantity??0)+1;a?a.quantity=s:p.push({id:e.id,...t,quantity:s}),ye(),l.open&&l.close(),ge(e,"cart",{...t,quantity:s})}function et(e){const t=e.closest("[data-purchase]");V(g.get(t.dataset.purchase)).size=e.value,e.closest("fieldset").querySelector(".option-error")?.remove()}async function Q(e,t=!1){const a={title:e.name,url:new URL(k(e),location.href).href};try{navigator.share&&!t?(await navigator.share(a),l.open&&l.close()):(await navigator.clipboard.writeText(a.url),l.open&&l.close(),X("Ссылка скопирована"))}catch(s){if(s.name==="AbortError")return;l.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${y(a.url)}" readonly autofocus></label>`,l.open||l.showModal(),l.querySelector("input").select()}}function tt(e){const t=g.get(e.dataset.previewProduct),a=e.querySelector(".gallery-track"),s=Math.round(a.scrollLeft/(a.clientWidth||1)),r=t.colors[0].photos,o=r[s]??r[0];l.innerHTML=`<div class="card-preview">
    <button class="icon-button card-preview-close" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button>
    <a class="card-preview-product" href="${k(t)}">
      <div class="card-preview-photo">${q(o,"",!1)}</div>
      <h2 id="dialog-title">${y(t.name)}</h2>
      <p class="card-price">${w(t.price)}</p>
    </a>
    <div class="card-preview-actions">
      <a class="button button--primary" href="${k(t)}">Открыть товар</a>
      <a class="button" href="${k(t)}" target="_blank" rel="noopener">В новой вкладке</a>
      <button class="button" type="button" data-copy-product="${t.id}">Копировать ссылку</button>
      <button class="button" type="button" data-share="${t.id}">Поделиться</button>
    </div>
  </div>`,l.showModal()}function at(e){const t=Number(e.dataset.remove??e.dataset.quantity);p[t]&&(e.hasAttribute("data-remove")?(p.splice(t,1),X("Товар убран из корзины")):p[t].quantity=Math.max(1,p[t].quantity+Number(e.dataset.delta)),ye(),N(),e.hasAttribute("data-remove")?(m.querySelectorAll("[data-remove]")[t]||m.querySelector("[data-remove]")||A).focus({preventScroll:!0}):O.textContent=`Количество: ${p[t].quantity}`)}function $e(){return p.filter(e=>e.selected!==!1)}function ke(e){return e.reduce((t,a)=>t+g.get(a.id).price*a.quantity,0)}function we(){const e=m.querySelector("[data-cart-select-all]");if(!e)return;const t=$e();e.checked=t.length===p.length,e.indeterminate=t.length>0&&!e.checked,m.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=p[Number(a.dataset.cartSelect)].selected!==!1}),m.querySelector("[data-selected-total]").textContent=w(ke(t)),m.querySelector("[data-open-checkout]").disabled=t.length===0}function st(){const e=$e();e.length&&(M(),l.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button>
  </div>
  <ul class="checkout-items">${e.map(t=>{const a=g.get(t.id),s=a.colors[t.color];return`<li>
      ${q(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${Z(a,t.size).join(" · ")}</p>
        <p>${t.quantity} шт. · ${w(a.price*t.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${w(ke(e))}</strong></div>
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
  </div>`,l.showModal())}function ot(e){location.hash!==e&&(location.hash=e)}let S,C=!1;function L(){clearTimeout(S?.timer),S=void 0}document.addEventListener("pointerdown",e=>{L(),C=!1;const t=e.target.closest("[data-preview-product]");!t||l.open||e.pointerType!=="touch"||!e.isPrimary||(S={id:e.pointerId,x:e.clientX,y:e.clientY,timer:setTimeout(()=>{L(),!(!t.isConnected||l.open)&&(C=!0,tt(t))},480)})});document.addEventListener("pointermove",e=>{S?.id===e.pointerId&&Math.hypot(e.clientX-S.x,e.clientY-S.y)>10&&L()},{passive:!0});document.addEventListener("pointerup",L);document.addEventListener("pointercancel",L);document.addEventListener("scroll",L,{capture:!0,passive:!0});document.addEventListener("contextmenu",e=>{(e.pointerType==="touch"||S||C)&&e.target.closest("[data-preview-product]")&&e.preventDefault()});document.addEventListener("click",e=>{!C||e.detail===0||(C=!1,e.preventDefault(),e.stopImmediatePropagation())},!0);document.addEventListener("click",e=>{const t=e.target.closest('a[href^="#/"]');if(t){l.open&&l.contains(t)&&l.close(),t.getAttribute("href")===u.hash&&(e.preventDefault(),window.scrollTo(0,0));return}const a=e.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))z=z==="black"?"light":"black",P("theme",z),re();else if(a.hasAttribute("data-favorite"))Je(a.dataset.favorite);else if(a.hasAttribute("data-quick"))Ke(g.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size"))ve(g.get(a.dataset.product),{color:0,size:a.dataset.quickSize});else if(a.hasAttribute("data-close-notice"))M();else if(a.hasAttribute("data-open-checkout"))st();else if(a.hasAttribute("data-checkout-example"))l.querySelector("[data-checkout-status]").textContent="Здесь откроется чат магазина с составом заказа. Ссылка пока не согласована.";else if(a.hasAttribute("data-close-dialog"))l.close();else if(a.hasAttribute("data-share"))Q(g.get(a.dataset.share)??u.product);else if(a.hasAttribute("data-copy-product"))Q(g.get(a.dataset.copyProduct),!0);else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))at(a);else if(a.hasAttribute("data-slide"))j(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");j(s,(E.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",e=>{const t=e.target;if(t.hasAttribute("data-checkout-contact")){const a=t.form.querySelector("input"),s=t.value==="email";a.type=t.value,a.placeholder=s?"name@example.com":"+7 900 000-00-00",a.value="",t.form.querySelector("[data-contact-label]").textContent=s?"Электронная почта":"Телефон"}else t.id==="sort-order"?ot(R({...u,sort:t.value})):t.hasAttribute("data-cart-select-all")||t.hasAttribute("data-cart-select")?(t.hasAttribute("data-cart-select-all")?p.forEach(a=>{a.selected=t.checked}):p[Number(t.dataset.cartSelect)].selected=t.checked,P("cart",p),we()):t.matches('[data-purchase] input[type="radio"]')&&et(t)});document.addEventListener("keydown",e=>{const t=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!t)return;const a=e.target.matches(".gallery-track")?e.target.closest("[data-gallery]"):e.target.matches(".card-link")&&e.target.querySelector("[data-gallery]");!a||a.querySelector(".gallery-track").childElementCount<2||(e.preventDefault(),j(a,(E.get(a.dataset.gallery)||0)+t))});document.addEventListener("submit",e=>{const t=e.target;t.hasAttribute("data-purchase")?(e.preventDefault(),Qe(t)):t.hasAttribute("data-checkout-preview")&&(e.preventDefault(),l.querySelector("[data-checkout-status]").textContent="На следующем шаге покупатель переходит к оплате, затем получает уведомление о статусе.")});l.addEventListener("click",e=>{if(e.target!==l)return;const{top:t,right:a,bottom:s,left:r}=l.getBoundingClientRect();(e.clientY<t||e.clientY>s||e.clientX<r||e.clientX>a)&&l.close()});window.addEventListener("hashchange",()=>{const e=u,t=document.activeElement;M(),J.set(e.hash,window.scrollY),l.open&&l.close(),u=oe(),u.page==="product"&&Object.hasOwn(f,e.page)&&(x=e),N(e.page==="catalog"&&u.page==="catalog"?"catalog":"page");const a=e.page==="product"&&u.hash===x.hash&&J.get(u.hash)||0;let s=A;e.page==="catalog"&&u.page==="catalog"&&t.id==="sort-order"&&(s=m.querySelector("#sort-order"));const r=m.querySelector(".catalog-categories [aria-current]");t.closest(".catalog-categories")&&r&&(s=r),r?.scrollIntoView({block:"nearest",inline:"nearest"}),s.focus({preventScroll:!0}),window.scrollTo(0,a)});
