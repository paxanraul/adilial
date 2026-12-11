(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const Q={leggings:"Легинсы",outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья"};function g(e,t,...a){return{name:e,hex:t,photos:a}}const C=[{id:"kurtka-so-stoykoy",name:"Куртка с воротником-стойкой",category:"outerwear",price:null,sizes:[],colors:[g("Бежевый","#b6b09b","brief-jacket-flat","brief-jacket-fit")]},{id:"chernyy-trikotazhnyy-komplekt",name:"Чёрный трикотажный комплект",category:"knit",price:null,sizes:[],colors:[g("Чёрный","#222222","brief-set-flat","brief-set-fit")],modelMeasurements:{height:167,bust:88,waist:68,hips:96}},{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[g("Молочный","#e3d8c6","outerwear-1","outerwear-2"),g("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[g("Шоколадный","#5a3d32","bags-1","bags-2"),g("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[g("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[g("Серый","#91908d","knit-1","knit-2"),g("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[g("Мокко","#57433b","dresses-1","dresses-2"),g("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[g("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[g("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[g("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[g("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],m=new Map(C.map(e=>[e.id,e])),ee=["A — пояс","B — бёдра","C — длина"],te=[{name:"Чёрные брюки на шнурке",file:"black-drawstring",waist:[111,55,204],hip:[89,102,227],length:[43,348]},{name:"Серые брюки с пуговицей",file:"gray-tab",waist:[92,55,203],hip:[75,102,224],length:[42,349]},{name:"Чёрные брюки с пуговицей",file:"black-tab",waist:[112,55,208],hip:[88,102,231],length:[44,349]},{name:"Серые брюки на шнурке",file:"gray-drawstring",waist:[100,52,221],hip:[82,102,240],length:[38,352]},{name:"Чёрные джинсы клёш",file:"black-flare",waist:[116,52,217],hip:[105,102,226],length:[39,350]},{name:"Тёмно-синие джинсы клёш",file:"indigo-flare",waist:[122,52,220],hip:[111,102,227],length:[38,348]},{name:"Угольные джинсы клёш",file:"wide-flare",waist:[110,52,208],hip:[100,102,216],length:[37,351]}];function ae(e){const{name:t,file:a,waist:s,hip:o,length:r}=te[e],[i,n]=r,p=[s,o].map(([v,y,S])=>`M${v} ${y}H${S} M${v} ${y-4}v8 M${S} ${y-4}v8`);p.push(`M286 ${i}V${n} M282 ${i}h8 M282 ${n}h8`);const q=[...[s,o].map(([v,y,S])=>[(v+S)/2,y]),[286,(i+n)/2]];return`<img src="/adilial/images/size-guide-${a}.webp" alt="${t}"
    width="640" height="772" decoding="async" loading="lazy">
    <svg class="measurement-lines" viewBox="0 0 320 386" aria-hidden="true">
      <path class="measurement-line-outline" d="${p.join(" ")}"/>
      <path d="${p.join(" ")}"/>
      ${q.map(([v,y],S)=>`
        <circle cx="${v}" cy="${y}" r="10"/>
        <text x="${v}" y="${y}">${ee[S][0]}</text>
      `).join("")}
    </svg>`}const h=document.querySelector("#app"),d=document.querySelector("#dialog"),$=document.querySelector("#notice"),B=document.querySelector("#notice-status"),qe=document.querySelector('[name="theme-color"]'),f={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},se=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],Se=[["catalog-graphite-cutout","chernyy-trikotazhnyy-komplekt","Тёмно-графитовый комплект на модели"],["catalog-jacket-cutout","kurtka-so-stoykoy","Куртка с воротником-стойкой на модели"],["catalog-coat-cutout","molochnaya-shuba","Молочная шуба на модели"]],ze=5500,Me={grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="M21.5 3.8 2.9 11c-.8.3-.8.8-.2 1l4.8 1.5 11-7c.5-.3.9-.1.5.2l-8.9 8-.4 4.5c.6 0 .8-.3 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.9l3.2-14.4c.3-1.3-.5-1.5-1.4-.9Z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="17.5" cy="6.8" r="1.2"/>',tiktok:'<path d="M14 2h3.2a5.1 5.1 0 0 0 4.8 4.9v3.2a8.5 8.5 0 0 1-4.8-1.5v7a6.4 6.4 0 1 1-6.4-6.4l1 .1v3.3a3.1 3.1 0 1 0 2.2 3V2Z"/>'};function l(e){return`<svg class="icon icon--${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Me[e]}</svg>`}function b(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const xe=new Intl.NumberFormat("ru-RU"),w=e=>e===null?"Цена уточняется":`${xe.format(e)} ₽`;function F(e,t){try{return JSON.parse(localStorage.getItem(`store:${e}`))??t}catch{return t}}function E(e,t){try{localStorage.setItem(`store:${e}`,JSON.stringify(t))}catch{}}const Y=F("favorites",[]),k=new Set(Array.isArray(Y)?Y.filter(e=>m.has(e)):[]),G=F("cart",[]);let u=Array.isArray(G)?G.filter(Ae):[];const O=new Map,J=new Map,P=new Map,K=F("theme","light");let z=K==="black"||K==="dark"?"black":"light",A={page:"catalog",hash:f.catalog},c=oe(),R,D,H,L;re();history.scrollRestoration="manual";I("page");function Ae(e){const t=e&&m.get(e.id);return!!(t&&t.price!==null&&t.colors[e.color]&&(t.sizes.length?t.sizes.includes(e.size):e.size===null)&&Number.isInteger(e.quantity)&&e.quantity>0)}function oe(){const e=!location.hash||location.hash==="#/"?f.catalog:location.hash,[t,a]=e.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(t),r=o?"product":Object.keys(f).find(p=>f[p].slice(1)===t)||"missing",i=s.get("sort"),n=s.get("category");return{hash:e,page:r,product:o&&m.get(o[1]),sort:["asc","desc"].includes(i)?i:"",category:Object.hasOwn(Q,n)?n:""}}function V({sort:e="",category:t=""}={}){const a=new URLSearchParams;return e&&a.set("sort",e),t&&a.set("category",t),f.catalog+(a.size?`?${a}`:"")}function M(e){return`#/product/${e.id}`}function re(){document.documentElement.dataset.theme=z,qe.content=z==="black"?"#000000":"#ffffff",h.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",ie())}function ie(){return z==="black"?"Включить белую тему":"Включить чёрную тему"}function ne(){return u.reduce((e,t)=>e+t.quantity,0)}function le(e){const t=c.page==="product"?A.page:c.page;return`<nav class="nav nav--${e}" aria-label="Разделы магазина">
    ${se.map(([a,s,o])=>{const r=a==="cart"?ne():0,i=a===t;return`<a href="${f[a]}" ${i?'aria-current="page"':""}>
        <span class="nav-icon">${l(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function Le(){return`<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${f.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${le("desktop")}
      ${Te()}
    </div>
  </header>`}function Ce(){return`<div class="mobile-dock">${le("mobile")}</div>`}function Te(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${ie()}">
    ${l("theme-star")}${l("theme-moon")}
  </button>`}function _(e){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${e}</h1></div>`}function Pe(){const e=C.filter(a=>!c.category||a.category===c.category),t=c.sort==="asc"?1:-1;return c.sort?e.sort((a,s)=>a.price===null||s.price===null?+(a.price===null)-+(s.price===null):t*(a.price-s.price)):e}function je(){const e=Pe(),t=[["","Все вещи"],...Object.entries(Q).filter(([a])=>C.some(s=>s.category===a))];return`<div class="content-shell catalog-shell">
    <h1 class="sr-only" id="page-title" tabindex="-1">Каталог</h1>
    ${c.category?"":Ne()}
    <div class="shell">
      <nav class="catalog-categories" aria-label="Категории товаров">
        ${t.map(([a,s])=>`<a href="${V({...c,category:a})}"${a===c.category?' aria-current="page"':""}>${s}</a>`).join("")}
      </nav>
      <div class="catalog-tools">
        <span class="catalog-count">${Ie(e.length)}</span>
        <label class="sort"><span class="sr-only">Сортировка</span>
          <select id="sort-order">
            ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===c.sort?"selected":""}>${s}</option>`).join("")}
          </select>${l("down")}
        </label>
      </div>
      ${e.length?ce(e):N("grid","В этой категории пока нет товаров","","Все вещи",f.catalog)}
    </div>
  </div>
  ${Ee(t)}`}function Ee(e){return`<footer class="catalog-footer">
    <div class="shell">
      <h2>Женский магазин одежды</h2>
      <div class="catalog-footer-columns">
        <nav aria-label="Каталог в подвале">
          <h3>Каталог</h3>
          <ul>${e.map(([t,a])=>`<li><a href="${V({category:t})}">${a}</a></li>`).join("")}</ul>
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
  </footer>`}function Ne(){return`<section class="catalog-feature" aria-label="Подборка образов" data-gallery="catalog-feature">
    <div class="gallery-track" tabindex="0" aria-label="Фото подборки">
      ${Se.map(([e,t,a])=>`<a class="gallery-shot" draggable="false" href="${M(m.get(t))}">
        <img src="/adilial/images/${e}.webp" alt="${b(a)}" decoding="async" draggable="false">
      </a>`).join("")}
    </div>
  </section>`}function Ie(e){const t=new Intl.PluralRules("ru").select(e);return`${e} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[t]}`}function N(e,t,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${l(e)}</span>
    <h2>${t}</h2>${a?`<p>${a}</p>`:""}
    ${s?`<a class="button button--primary" href="${o}">${s}</a>`:""}
  </section>`}function ce(e){return`<div class="product-grid">${e.map(t=>he(t)).join("")}</div>`}function T(e,t,a=!0,s=!1){return`<img ${e.endsWith("-flat")?'class="photo--contained" ':""}src="/adilial/images/${e}.webp" alt="${b(t)}" width="${s?750:540}" height="${s?900:660}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function de(e,t,a=0){const s=t==="card",o=e.colors[a].photos,r=`${e.name}, ${e.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${t}" data-gallery="${t}:${e.id}:${a}">
    <div class="gallery-track" ${o.length>1?'tabindex="0"':""} aria-label="${b(`Фото: ${e.name}`)}">
      ${o.map((i,n)=>{const p=T(i,`${r}, фото ${n+1}`,s||n>0,!s);return s?`<a class="gallery-shot" href="${M(e)}" tabindex="-1">${p}</a>`:`<div class="gallery-shot">${p}</div>`}).join("")}
    </div>
    ${!s&&o.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${o.map((i,n)=>`<button type="button" data-slide="${n}" aria-label="Фото ${n+1}" aria-pressed="${n===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!s&&o.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${l("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${l("next")}</button>`:""}
  </div>`}function W(e,t=""){const a=k.has(e.id);return`<button class="icon-button favorite-button ${t}" data-favorite="${e.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${e.name}">${l("heart")}</button>`}function ue(e){return`<span class="product-size">${b(e)}</span>`}function he(e,{swipePhotos:t=!0}={}){return`<article class="product-card">
    <div class="card-media">
      ${t?de(e,"card"):`<div class="gallery-track related-product-cover">
        <a class="gallery-shot" href="${M(e)}" tabindex="-1">${T(e.colors[0].photos[0],e.name)}</a>
      </div>`}
      ${W(e,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${e.id}" aria-label="Выбрать вариант: ${e.name}">${l("bag")}</button>
    </div>
    <a class="card-content" href="${M(e)}" aria-label="${b(e.name)}">
      <h2>${e.name}</h2>
      <p class="card-price">${w(e.price)}</p>
    </a>
  </article>`}function Oe(){const e=C.filter(t=>k.has(t.id));return`<div class="shell content-shell">
    ${_("Избранное")}
    ${e.length?ce(e):N("heart","В избранном пока ничего нет")}
  </div>`}function De(e){return{size:e.sizes.length===1?e.sizes[0]:null,color:0}}function X(e){return O.has(e.id)||O.set(e.id,De(e)),O.get(e.id)}function He(e,t){return e.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${e.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===t.size?"checked":""}>${ue(a)}</label>`).join("")}</div>
  </fieldset>`:""}function Be(e){const t=e.category==="leggings";return`<details class="specs size-guide">
    <summary>Размерная сетка${l("down")}</summary>
    ${t?`<div class="size-guide-content">
      <label class="measurement-model">
        Фото для замеров
        <select data-measurement-photo>${te.map(({name:a},s)=>`<option value="${s}">${a}</option>`).join("")}</select>
      </label>
      <div class="measurement-diagram" data-measurement-diagram>${ae(0)}</div>
      <table>
        <caption class="sr-only">Замеры легинсов, в сантиметрах</caption>
        <thead><tr><th scope="col">Размер</th>${e.sizes.map(a=>`<th scope="col">${b(a)}</th>`).join("")}</tr></thead>
        <tbody>${ee.map(a=>`<tr><th scope="row">${a}</th>${e.sizes.map(()=>"<td>—</td>").join("")}</tr>`).join("")}</tbody>
      </table>
    </div>`:""}
    <p class="purchase-note">Точные замеры уточняются.</p>
  </details>`}function Fe(e){const t=X(e),a=e.price!==null&&e.sizes.length>0,s=se.find(([i])=>i===A.page)[1],o=e.modelMeasurements,r=[["Артикул",e.article],["Рост модели",o&&`${o.height} см`],["Грудь, талия, бёдра",o&&`${o.bust}–${o.waist}–${o.hips} см`],["Материал",e.material],["Крой",e.fit],["Габариты",e.dimensions]].filter(([,i])=>i);return`<div class="shell detail">
    <div class="detail-tools">
      <a class="back-link" href="${b(A.hash)}">${l("back")} ${s}</a>
      <div class="detail-actions">
        <button type="button" class="icon-button" data-share aria-label="Поделиться">${l("share")}</button>
        ${W(e)}
      </div>
    </div>
    <div class="detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${de(e,"detail")}</div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${e.name}</h1>
        <p class="detail-price">${w(e.price)}</p>
        ${a?`<form class="purchase" data-purchase="${e.id}">
          ${He(e,t)}
          <button type="submit" class="button button--primary detail-buy">${l("bag")} Добавить в корзину</button>
        </form>`:`<p class="purchase-note">${ge(e)}</p>`}
        <details class="specs">
          <summary>Характеристики${l("down")}</summary>
          ${r.length?`<dl>${r.map(([i,n])=>`<div><dt>${i}</dt><dd>${n}</dd></div>`).join("")}</dl>`:'<p class="purchase-note">Характеристики уточняются.</p>'}
        </details>
        ${Be(e)}
      </section>
    </div>
    ${Re(e)}
  </div>`}function Re(e){const t=C.filter(r=>r.id!==e.id),a=t.filter(r=>r.category===e.category),s=t.filter(r=>r.category!==e.category&&r.category!=="bags"&&r.price!==null),o=[...a,...s].slice(0,4);return o.length?`<section class="related-products" aria-labelledby="related-products-title">
    <h2 id="related-products-title">Похожие товары</h2>
    <div class="product-grid related-products-track" tabindex="0" role="group" aria-labelledby="related-products-title">
      ${o.map(r=>he(r,{swipePhotos:!1})).join("")}
    </div>
  </section>`:""}function Ve(){const e=u.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${u.map((t,a)=>{const s=m.get(t.id),o=s.colors[t.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${M(s)}">${T(o.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}${t.size?`, размер ${t.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${M(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${U(s,t.size).map(r=>`<li>${r}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${w(s.price*t.quantity)}</strong>
            ${t.quantity>1?`<span>${w(s.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${t.quantity===1?"disabled":""}>${l("minus")}</button>
              <span>${t.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${l("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${W(s)}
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
    ${_("Корзина")}
    ${e}
  </div>`}function _e(){return`<div class="shell content-shell">${_("Страница не найдена")}${N("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",f.catalog)}</div>`}function I(e=""){const t={catalog:je,favorites:Oe,cart:Ve},a=c.page==="product"&&c.product?Fe(c.product):(t[c.page]||_e)(),s=document.activeElement,o=!e&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;document.body.dataset.page=c.page,h.innerHTML=`${Le()}<main id="main-content" data-entrance="${e}">${a}</main>${Ce()}`,L=document.querySelector("#page-title"),document.title=`${L.textContent.trim()} — Adilial`,We(h),Xe();const r=h.querySelector(".related-products-track");if(r&&pe(r),we(),o){const i=[...h.querySelectorAll(`[data-quantity="${o[0]}"]:not(:disabled)`)];(i.find(n=>n.dataset.delta===o[1])||i[0])?.focus({preventScroll:!0})}}function We(e){e.querySelectorAll("[data-gallery]").forEach(t=>{const a=t.querySelector(".gallery-track"),s=t.dataset.gallery,o=[...t.querySelectorAll("[data-slide]")],r=P.get(s)||0;a.scrollLeft=a.clientWidth*r,i(r),a.addEventListener("scroll",()=>{const n=Math.round(a.scrollLeft/(a.clientWidth||1));P.set(s,n),i(n)},{passive:!0});function i(n){o.forEach((p,q)=>p.setAttribute("aria-pressed",String(q===n))),t.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",n<=0),t.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",n>=o.length-1)}})}function j(e,t){const a=e.querySelector(".gallery-track"),s=Math.max(0,Math.min(t,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Xe(){clearTimeout(D);const e=h.querySelector(".catalog-feature");if(!e)return;const t=e.querySelector(".gallery-track"),a=matchMedia("(prefers-reduced-motion: reduce)");function s(){clearTimeout(D),!a.matches&&(D=setTimeout(()=>{if(e.getBoundingClientRect().bottom>0&&!document.hidden&&!d.open&&!e.querySelector(":focus-visible")&&!t.matches(":active, .is-dragging")){const r=Math.round(t.scrollLeft/t.clientWidth);j(e,(r+1)%t.children.length)}s()},ze))}t.addEventListener("scroll",s,{passive:!0}),pe(t),s()}function pe(e){let t=null,a=!1,s;e.addEventListener("dragstart",r=>r.preventDefault()),e.addEventListener("pointerdown",r=>{r.pointerType!=="mouse"||r.button!==0||r.target.closest("button")||(t={id:r.pointerId,x:r.clientX,left:e.scrollLeft},a=!1)}),e.addEventListener("pointermove",r=>{if(t?.id!==r.pointerId)return;const i=t.x-r.clientX;!a&&Math.abs(i)<6||(a||(a=!0,e.setPointerCapture(r.pointerId),clearTimeout(s),e.classList.remove("is-settling"),e.classList.add("is-dragging")),e.scrollLeft=t.left+i)});function o(r){if(t?.id===r.pointerId){if(a){const i=t.x-r.clientX,n=Ze(e,t.left,i);e.classList.replace("is-dragging","is-settling"),e.scrollTo({left:n,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),s=setTimeout(()=>e.classList.remove("is-settling"),550)}t=null}}e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("pointerleave",r=>{a||o(r)}),e.addEventListener("click",r=>{a&&r.detail>0&&r.preventDefault(),a=!1})}function Ze(e,t,a){const s=e.firstElementChild,o=e.scrollWidth-e.clientWidth,r=[...new Set([...e.children].map(p=>Math.min(o,p.offsetLeft-s.offsetLeft)))],i=p=>r.reduce((q,v,y)=>Math.abs(v-p)<Math.abs(r[q]-p)?y:q,0),n=i(e.scrollLeft);return n!==i(t)||Math.abs(a)<Math.min(64,s.clientWidth*.25)?r[n]:r[n+Math.sign(a)]??r[n]}function Ue(e){if(k.has(e)?k.delete(e):k.add(e),E("favorites",[...k]),c.page==="favorites"){const a=[...h.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===e);I();const s=h.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||L).focus({preventScroll:!0})}else h.querySelectorAll(`[data-favorite="${e}"]`).forEach(t=>{const a=k.has(e);t.setAttribute("aria-pressed",String(a)),t.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${m.get(e).name}`)});k.has(e)?me(m.get(e),"favorites"):Z("Убрано из избранного")}function ge(e){return e.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function Ye(e){const t=e.sizes.length&&e.price!==null;d.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
    </div>
    ${t?`<div class="size-list" aria-label="Выберите размер">
      ${e.sizes.map(a=>`<button class="product-size quick-size" type="button" data-quick-size="${b(a)}" data-product="${e.id}" aria-label="Добавить размер ${b(a)} в корзину">${b(a)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${ge(e)}</p>`}
  </div>`,d.showModal()}function Z(e){fe(`${l("check")}<span>${e}</span>`,e)}function U(e,t){return[t&&`Размер: ${ue(t)}`,e.article&&`Артикул: ${e.article}`].filter(Boolean)}function me(e,t,a){const s=t==="cart",o=s?`Товар добавлен в корзину (${a.quantity})`:"Товар добавлен в избранное",r=e.colors[a?.color??0],i=U(e,a?.size);fe(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${l("close")}</button>
    </div>
    <div class="notice-item">
      ${T(r.photos[0],"",!1)}
      <div>
        <p>${e.name}</p>
        <ul>${i.map(n=>`<li>${n}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${f[t]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${e.name}`,!0)}function fe(e,t,a=!1){x(),H=document.activeElement,$.classList.toggle("notice--product",a),$.innerHTML=e,$.hidden=!1,$.classList.add("is-visible"),B.textContent=t,R=setTimeout(a?be:x,a?3e3:2300)}function be(){$.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&$.matches(":hover")?R=setTimeout(be,1e3):x()}function x(){clearTimeout(R),$.contains(document.activeElement)&&H?.isConnected&&H.focus({preventScroll:!0}),$.hidden=!0,$.classList.remove("is-visible"),$.textContent="",B.textContent=""}function ye(){E("cart",u);const e=ne();document.querySelectorAll(".nav-count").forEach(t=>{t.textContent=e,t.hidden=e===0}),document.querySelectorAll(".cart-count-text").forEach(t=>{t.textContent=e?`, товаров: ${e}`:""})}function Ge(e){const t=m.get(e.dataset.purchase),a=X(t);if(!a.size){const s=e.querySelector('[data-option-group="size"]');s.querySelector(".option-error")?.remove();const o=document.createElement("p");o.className="option-error",o.setAttribute("role","alert"),o.textContent="Выберите размер",s.append(o),s.querySelector("input").focus({preventScroll:!0}),s.scrollIntoView({block:"center"});return}$e(t,a)}function $e(e,t){if(e.price===null||!e.sizes.includes(t.size))return;const a=u.find(o=>o.id===e.id&&o.color===t.color&&o.size===t.size),s=(a?.quantity??0)+1;a?a.quantity=s:u.push({id:e.id,...t,quantity:s}),ye(),d.open&&d.close(),me(e,"cart",{...t,quantity:s})}function Je(e){const t=e.closest("[data-purchase]");X(m.get(t.dataset.purchase)).size=e.value,e.closest("fieldset").querySelector(".option-error")?.remove()}async function Ke(){const e={title:c.product.name,url:location.href};try{navigator.share?await navigator.share(e):(await navigator.clipboard.writeText(e.url),Z("Ссылка скопирована"))}catch(t){if(t.name==="AbortError")return;d.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${b(e.url)}" readonly autofocus></label>`,d.showModal(),d.querySelector("input").select()}}function Qe(e){const t=Number(e.dataset.remove??e.dataset.quantity);u[t]&&(e.hasAttribute("data-remove")?(u.splice(t,1),Z("Товар убран из корзины")):u[t].quantity=Math.max(1,u[t].quantity+Number(e.dataset.delta)),ye(),I(),e.hasAttribute("data-remove")?(h.querySelectorAll("[data-remove]")[t]||h.querySelector("[data-remove]")||L).focus({preventScroll:!0}):B.textContent=`Количество: ${u[t].quantity}`)}function ve(){return u.filter(e=>e.selected!==!1)}function ke(e){return e.reduce((t,a)=>t+m.get(a.id).price*a.quantity,0)}function we(){const e=h.querySelector("[data-cart-select-all]");if(!e)return;const t=ve();e.checked=t.length===u.length,e.indeterminate=t.length>0&&!e.checked,h.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=u[Number(a.dataset.cartSelect)].selected!==!1}),h.querySelector("[data-selected-total]").textContent=w(ke(t)),h.querySelector("[data-open-checkout]").disabled=t.length===0}function et(){const e=ve();e.length&&(x(),d.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
  </div>
  <ul class="checkout-items">${e.map(t=>{const a=m.get(t.id),s=a.colors[t.color];return`<li>
      ${T(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${U(a,t.size).join(" · ")}</p>
        <p>${t.quantity} шт. · ${w(a.price*t.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${w(ke(e))}</strong></div>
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
  </div>`,d.showModal())}function tt(e){location.hash!==e&&(location.hash=e)}document.addEventListener("click",e=>{const t=e.target.closest('a[href^="#/"]');if(t){d.open&&d.contains(t)&&d.close(),t.getAttribute("href")===c.hash&&(e.preventDefault(),window.scrollTo(0,0));return}const a=e.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))z=z==="black"?"light":"black",E("theme",z),re();else if(a.hasAttribute("data-favorite"))Ue(a.dataset.favorite);else if(a.hasAttribute("data-quick"))Ye(m.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size"))$e(m.get(a.dataset.product),{color:0,size:a.dataset.quickSize});else if(a.hasAttribute("data-close-notice"))x();else if(a.hasAttribute("data-open-checkout"))et();else if(a.hasAttribute("data-checkout-example"))d.querySelector("[data-checkout-status]").textContent="Здесь откроется чат магазина с составом заказа. Ссылка пока не согласована.";else if(a.hasAttribute("data-close-dialog"))d.close();else if(a.hasAttribute("data-share"))Ke();else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))Qe(a);else if(a.hasAttribute("data-slide"))j(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");j(s,(P.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",e=>{const t=e.target;if(t.hasAttribute("data-measurement-photo"))t.closest(".size-guide").querySelector("[data-measurement-diagram]").innerHTML=ae(Number(t.value));else if(t.hasAttribute("data-checkout-contact")){const a=t.form.querySelector("input"),s=t.value==="email";a.type=t.value,a.placeholder=s?"name@example.com":"+7 900 000-00-00",a.value="",t.form.querySelector("[data-contact-label]").textContent=s?"Электронная почта":"Телефон"}else t.id==="sort-order"?tt(V({...c,sort:t.value})):t.hasAttribute("data-cart-select-all")||t.hasAttribute("data-cart-select")?(t.hasAttribute("data-cart-select-all")?u.forEach(a=>{a.selected=t.checked}):u[Number(t.dataset.cartSelect)].selected=t.checked,E("cart",u),we()):t.matches('[data-purchase] input[type="radio"]')&&Je(t)});document.addEventListener("keydown",e=>{if(!e.target.classList.contains("gallery-track"))return;const t=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!t)return;e.preventDefault();const a=e.target.closest("[data-gallery]");j(a,(P.get(a.dataset.gallery)||0)+t)});document.addEventListener("submit",e=>{const t=e.target;t.hasAttribute("data-purchase")?(e.preventDefault(),Ge(t)):t.hasAttribute("data-checkout-preview")&&(e.preventDefault(),d.querySelector("[data-checkout-status]").textContent="На следующем шаге покупатель переходит к оплате, затем получает уведомление о статусе.")});d.addEventListener("click",e=>{if(e.target!==d)return;const{top:t,right:a,bottom:s,left:o}=d.getBoundingClientRect();(e.clientY<t||e.clientY>s||e.clientX<o||e.clientX>a)&&d.close()});window.addEventListener("hashchange",()=>{const e=c,t=document.activeElement;x(),J.set(e.hash,window.scrollY),d.open&&d.close(),c=oe(),c.page==="product"&&Object.hasOwn(f,e.page)&&(A=e),I(e.page==="catalog"&&c.page==="catalog"?"catalog":"page");const a=e.page==="product"&&c.hash===A.hash&&J.get(c.hash)||0;let s=L;e.page==="catalog"&&c.page==="catalog"&&t.id==="sort-order"&&(s=h.querySelector("#sort-order"));const o=h.querySelector(".catalog-categories [aria-current]");t.closest(".catalog-categories")&&o&&(s=o),o?.scrollIntoView({block:"nearest",inline:"nearest"}),s.focus({preventScroll:!0}),window.scrollTo(0,a)});
