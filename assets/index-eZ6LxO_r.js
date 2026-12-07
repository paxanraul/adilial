(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const w={outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья",leggings:"Легинсы"};function g(e,t,...a){return{name:e,hex:t,photos:a}}const U=[{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[g("Молочный","#e3d8c6","outerwear-1","outerwear-2"),g("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[g("Шоколадный","#5a3d32","bags-1","bags-2"),g("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[g("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[g("Серый","#91908d","knit-1","knit-2"),g("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[g("Мокко","#57433b","dresses-1","dresses-2"),g("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[g("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[g("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[g("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[g("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],m=new Map(U.map(e=>[e.id,e])),Le=["molochnaya-shuba","zamshevaya-sumka","bordovyy-dzhemper","trikotazhnoe-plate"].map(e=>m.get(e)).filter(Boolean),d=document.querySelector("#app"),c=document.querySelector("#dialog"),b=document.querySelector("#notice"),Z=document.querySelector("#notice-status"),Me=document.querySelector('[name="theme-color"]'),p={storefront:"#/",catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},re=[["storefront","Витрина","storefront"],["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],xe=["Легинсы","Шубы","Сумки","Кофты","Платья"],ne=6,Ce=null,Ee={storefront:'<path d="M3 9.5h18l-2-5H5l-2 5v1a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0v-1M5 13v6.5h14V13m-9 6.5v-4h4v4"/>',grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',search:'<circle cx="10.9" cy="10.9" r="6.4"/><path d="m15.6 15.6 4.5 4.5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="m3 11 18-7-3 16-6-5-3 3v-6l8-5-10 6z"/>'};function l(e){return`<svg class="icon icon--${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ee[e]}</svg>`}function f(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const Pe=new Intl.NumberFormat("ru-RU"),v=e=>`${Pe.format(e)} ₽`;function T(e,t){try{return JSON.parse(localStorage.getItem(`store:${e}`))??t}catch{return t}}function C(e,t){try{localStorage.setItem(`store:${e}`,JSON.stringify(t))}catch{}}const _=T("favorites",[]),$=new Set(Array.isArray(_)?_.filter(e=>m.has(e)):[]),ee=T("search-history",[]),y=Array.isArray(ee)?ee.filter(e=>typeof e=="string"&&e.trim()&&e.length<=100).slice(0,ne):[],te=T("cart",[]);let h=Array.isArray(te)?te.filter(je):[];const B=new Map,ae=new Map,P=new Map,se=T("theme","light");let q=se==="black"||se==="dark"?"black":"light",M={page:"catalog",hash:p.catalog},i=ie(),L,Q,V,R,x;le();history.scrollRestoration="manual";I("page");function je(e){const t=e&&m.get(e.id);return!!(t&&t.colors[e.color]&&(t.sizes.length?t.sizes.includes(e.size):e.size===null)&&Number.isInteger(e.quantity)&&e.quantity>0)}function ie(){const e=location.hash||p.storefront,[t,a]=e.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(t),r=o?"product":Object.keys(p).find(k=>p[k].slice(1)===t)||"missing",n=s.get("sort"),u=s.get("category");return{hash:e,page:r,product:o&&m.get(o[1]),colorsBeside:s.get("colors")==="beside",sort:["asc","desc"].includes(n)?n:"",category:Object.hasOwn(w,u)?u:"",search:(s.get("q")||"").trim().slice(0,100)}}function N({sort:e="",search:t="",category:a=""}={}){const s=new URLSearchParams;return e&&s.set("sort",e),a&&s.set("category",a),t&&s.set("q",t),p.catalog+(s.size?`?${s}`:"")}function j(e){return`#/product/${e.id}`}function le(){document.documentElement.dataset.theme=q,Me.content=q==="black"?"#171717":"#ffffff",d.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",ce())}function ce(){return q==="black"?"Включить белую тему":"Включить чёрную тему"}function de(){return h.reduce((e,t)=>e+t.quantity,0)}function ue(e){const t=i.page==="product"?M.page:i.page;return`<nav class="nav nav--${e}" aria-label="Разделы магазина">
    ${re.map(([a,s,o])=>{const r=a==="cart"?de():0,n=a===t;return`<a href="${p[a]}" ${n?'aria-current="page"':""}>
        <span class="nav-icon">${l(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function Te(){return`<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${p.storefront}" aria-label="Adilial — витрина">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${ue("desktop")}
      <button class="header-search" type="button" data-open-search aria-haspopup="dialog"><span>Поиск</span>${l("search")}</button>
    </div>
  </header>`}function Ne(){return`<div class="mobile-dock">${ue("mobile")}</div>`}function he(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${ce()}">
    ${l("theme-star")}${l("theme-moon")}
  </button>`}function S(e,t="",a=null){return`<div class="page-heading${a?" page-heading--with-banner":""}">
    <div class="page-heading-title">
      ${t?`<a href="${t}" class="icon-button" aria-label="Вернуться в каталог">${l("arrow-left")}</a>`:""}
      <h1 id="page-title" tabindex="-1">${e}</h1>
    </div>
    ${he()}
    ${a?`<img class="catalog-banner" src="/adilial/images/${encodeURIComponent(a.file)}.webp" alt="${f(a.alt)}" decoding="async">`:""}
  </div>`}function He(){return`<div class="shell content-shell storefront-shell">
    ${S("Зимняя подборка")}
    ${W(Le)}
    <div class="storefront-footer"><a class="button button--secondary" href="${p.catalog}">Смотреть все товары</a></div>
  </div>`}function Oe(){const t=i.search.toLocaleLowerCase("ru").replaceAll("ё","е").split(/\s+/).filter(Boolean),a=U.filter(o=>{if(i.category&&o.category!==i.category)return!1;const r=`${o.name} ${w[o.category]} ${o.category==="knit"?"Кофты":""}`.toLocaleLowerCase("ru").replaceAll("ё","е");return t.every(n=>r.includes(n))}),s=i.sort==="asc"?1:-1;return i.sort?a.sort((o,r)=>s*(o.price-r.price)):a}function Ie(){const e=Oe(),t=[["","Все вещи"],["leggings",w.leggings],["outerwear",w.outerwear],["bags",w.bags],["knit","Кофты"],["dresses",w.dresses]];return`<div class="shell content-shell catalog-shell">
    ${i.search?S(`Поиск: ${f(i.search)}`,p.catalog):S("Каталог","",Ce)}
    <nav class="catalog-categories" aria-label="Категории товаров">
      ${t.map(([a,s])=>`<a href="${N({...i,category:a})}"${a===i.category?' aria-current="page"':""}>${s}</a>`).join("")}
    </nav>
    <div class="catalog-tools">
      <span class="catalog-count">${Be(e.length)}</span>
      <label class="sort"><span class="sr-only">Сортировка</span>
        <select id="sort-order">
          ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===i.sort?"selected":""}>${s}</option>`).join("")}
        </select>${l("down")}
      </label>
    </div>
    ${e.length?W(e):H("search","Ничего не нашли","Попробуйте изменить запрос или сбросить поиск.","Сбросить поиск",p.catalog)}
  </div>`}function Be(e){const t=new Intl.PluralRules("ru").select(e);return`${e} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[t]}`}function H(e,t,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${l(e)}</span>
    <h2>${t}</h2>${a?`<p>${a}</p>`:""}
    ${s?`<a class="button button--primary" href="${o}">${s}</a>`:""}
  </section>`}function W(e){return`<div class="product-grid">${e.map(Re).join("")}</div>`}function E(e,t,a=!0,s=!1){return`<img src="/adilial/images/${e}.webp" alt="${f(t)}" width="${s?750:540}" height="${s?900:660}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function Y(e,t,a=0){const s=e.colors[a].photos,o=t==="card",r=`${e.name}, ${e.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${t}" data-gallery="${t}:${e.id}:${a}">
    <div class="gallery-track" ${s.length>1?'tabindex="0"':""} aria-label="${f(`Фото: ${e.name}`)}">
      ${s.map((n,u)=>{const k=E(n,`${r}, фото ${u+1}`,o||u>0,!o);return o?`<a class="gallery-shot" href="${j(e)}" tabindex="-1">${k}</a>`:`<div class="gallery-shot">${k}</div>`}).join("")}
    </div>
    ${!o&&s.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${s.map((n,u)=>`<button type="button" data-slide="${u}" aria-label="Фото ${u+1}" aria-pressed="${u===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!o&&s.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${l("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${l("next")}</button>`:""}
  </div>`}function G(e,t=""){const a=$.has(e.id);return`<button class="icon-button favorite-button ${t}" data-favorite="${e.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${e.name}">${l("heart")}</button>`}function O(e){return`<span class="product-size">${f(e)}</span>`}function Re(e){return`<article class="product-card">
    <div class="card-media">
      ${Y(e,"card")}
      ${G(e,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${e.id}" aria-label="Выбрать вариант: ${e.name}">${l("bag")}</button>
    </div>
    <div class="card-content">
      <h2><a href="${j(e)}">${e.name}</a></h2>
      <p class="card-price">${v(e.price)}</p>
      ${e.sizes.length?`<fieldset class="card-sizes">
        <legend class="sr-only">Размеры: ${f(e.name)}</legend>
        ${e.sizes.map(t=>`<label class="card-size-option">
          <input class="sr-only" type="radio" name="card-size-${e.id}" data-card-size="${e.id}" value="${f(t)}" ${t===A(e).size?"checked":""}>
          ${O(t)}
        </label>`).join("")}
      </fieldset>`:""}
      <p class="card-colors"><span>Цвет</span>${e.colors.map(t=>`<span title="${t.name}" class="swatch swatch--static" style="--swatch:${t.hex}"><span class="sr-only">${t.name}</span></span>`).join("")}</p>
    </div>
  </article>`}function Ve(){const e=U.filter(t=>$.has(t.id));return`<div class="shell content-shell">
    ${S("Избранное")}
    ${e.length?W(e):H("heart","В избранном пока ничего нет")}
  </div>`}function pe(e){return{size:e.sizes.length===1?e.sizes[0]:null,color:e.colors.length===1?0:null}}function A(e){return B.has(e.id)||B.set(e.id,pe(e)),B.get(e.id)}function ge(e,t){return e.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${e.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===t.size?"checked":""}>${O(a)}</label>`).join("")}</div>
  </fieldset>`:""}function me(e,t){return`<fieldset class="options color-options" data-option-group="color">
    <legend>Цвет${t.color!==null?`<span class="selected-color"> · ${e.colors[t.color].name}</span>`:'<span class="selected-color"></span>'}</legend>
    <div class="color-list">${e.colors.map((a,s)=>`<label class="color-option" title="${a.name}"><input class="sr-only" type="radio" name="color" value="${s}" aria-label="${a.name}" ${s===t.color?"checked":""}><span class="swatch" style="--swatch:${a.hex}"></span></label>`).join("")}</div>
  </fieldset>`}function D(){return`${l("bag")} В корзину`}function De(e){const t=A(e),a=re.find(([r])=>r===M.page)[1],s=e.model,o=[["Артикул",e.article],["Рост модели",s?.height&&`${s.height} см`],["Грудь, талия, бёдра",s?.measurements&&`${s.measurements} см`],["Размер на модели",s?.size&&O(s.size)],["Материал",e.material],["Крой",e.fit],["Габариты",e.dimensions]].filter(([,r])=>r);return`<div class="shell detail">
    <div class="detail-tools">
      <a class="back-link" href="${f(M.hash)}">${l("back")} ${a}</a>
      ${he()}
    </div>
    <div class="detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${Y(e,"detail",t.color??0)}</div>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${l("share")}</button>
          ${G(e)}
        </div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${e.name}</h1>
        <p class="detail-price">${v(e.price)}</p>
        <form class="purchase" data-purchase="${e.id}">
          ${ge(e,t)}
          <div class="purchase-options${i.colorsBeside?" purchase-options--beside":""}">
            <button type="submit" class="button button--primary detail-buy">${D()}</button>
            ${me(e,t)}
          </div>
        </form>
        <p class="detail-description">${e.description}</p>
        <details class="specs" open>
          <summary>Характеристики${l("down")}</summary>
          <dl>${o.map(([r,n])=>`<div><dt>${r}</dt><dd>${n}</dd></div>`).join("")}</dl>
        </details>
      </section>
    </div>
    <div class="sticky-purchase" hidden><div class="shell"><button type="button" class="button button--primary" data-sticky-buy>${D()}</button></div></div>
  </div>`}function Fe(){const e=h.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${h.map((t,a)=>{const s=m.get(t.id),o=s.colors[t.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${j(s)}">${E(o.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}, ${o.name}${t.size?`, размер ${t.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${j(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${X(s,o,t.size).map(r=>`<li>${r}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${v(s.price*t.quantity)}</strong>
            ${t.quantity>1?`<span>${v(s.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${t.quantity===1?"disabled":""}>${l("minus")}</button>
              <span>${t.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${l("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${G(s)}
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
  </div>`:H("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",p.catalog);return`<div class="shell content-shell">
    ${S("Корзина")}
    ${e}
    <aside class="cart-telegram" aria-label="Telegram">
      ${l("telegram")}
      <div><p>Магазин в Telegram</p><p class="cart-telegram-note">Ссылка появится позже</p></div>
    </aside>
  </div>`}function Ue(){return`<div class="shell content-shell">${S("Страница не найдена")}${H("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",p.catalog)}</div>`}function I(e=""){const t={storefront:He,catalog:Ie,favorites:Ve,cart:Fe},a=i.page==="product"&&i.product?De(i.product):(t[i.page]||Ue)(),s=document.activeElement,o=!e&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;if(document.body.dataset.page=i.page,d.innerHTML=`${Te()}<main id="main-content" data-entrance="${e}">${a}</main>${Ne()}`,x=document.querySelector("#page-title"),document.title=`${x.textContent.trim()} — Adilial`,fe(d),J(),Se(),o){const r=[...d.querySelectorAll(`[data-quantity="${o[0]}"]:not(:disabled)`)];(r.find(n=>n.dataset.delta===o[1])||r[0])?.focus({preventScroll:!0})}}function fe(e){e.querySelectorAll("[data-gallery]").forEach(t=>{const a=t.querySelector(".gallery-track"),s=t.dataset.gallery,o=[...t.querySelectorAll("[data-slide]")],r=P.get(s)||0;a.scrollLeft=a.clientWidth*r,n(r),a.addEventListener("scroll",()=>{const u=Math.round(a.scrollLeft/(a.clientWidth||1));P.set(s,u),n(u)},{passive:!0});function n(u){o.forEach((k,Ae)=>k.setAttribute("aria-pressed",String(Ae===u))),t.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",u<=0),t.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",u>=o.length-1)}})}function F(e,t){const a=e.querySelector(".gallery-track"),s=Math.max(0,Math.min(t,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function J(){R?.disconnect();const e=d.querySelector(".detail-buy"),t=d.querySelector(".sticky-purchase");if(!e||!t)return;if(matchMedia("(max-width: 800px)").matches){t.hidden=!1;return}const a=d.querySelector(".mobile-dock"),s=Math.round(a.getBoundingClientRect().height);R=new IntersectionObserver(([o])=>{const r=o.isIntersecting&&o.intersectionRatio>=.96;t.hidden=r},{rootMargin:`0px 0px -${s+8}px 0px`,threshold:[0,.96,1]}),R.observe(e)}function Ze(e){if($.has(e)?$.delete(e):$.add(e),C("favorites",[...$]),i.page==="favorites"){const a=[...d.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===e);I();const s=d.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||x).focus({preventScroll:!0})}else d.querySelectorAll(`[data-favorite="${e}"]`).forEach(t=>{const a=$.has(e);t.setAttribute("aria-pressed",String(a)),t.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${m.get(e).name}`)});$.has(e)?$e(m.get(e),"favorites"):K("Убрано из избранного")}function oe(e,t){return`<section class="search-suggestions">
    <h3>${e}</h3>
    <ul>${t.map(a=>`<li><a href="${N({search:a})}" data-search-query="${f(a)}">${f(a)}</a></li>`).join("")}</ul>
  </section>`}function Qe(e){const t=!matchMedia("(pointer: coarse)").matches;c.innerHTML=`<div class="search-panel">
    <h2 class="sr-only" id="dialog-title" tabindex="-1" ${t?"":"autofocus"}>Поиск</h2>
    <div class="search-bar">
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть поиск">${l("arrow-left")}</button>
      <form class="search-form" id="search-form" role="search">
        <label class="sr-only" for="search-term">Название товара или категории</label>
        <input id="search-term" name="q" inputmode="search" enterkeyhint="search" autocomplete="off" value="${f(i.search)}" placeholder="Например, шуба" maxlength="100" required ${t?"autofocus":""}>
        <button class="icon-button" type="submit" aria-label="Найти">${l("search")}</button>
      </form>
    </div>
    ${y.length?oe("История поиска",y):""}
    ${oe("Категории",xe)}
  </div>`,e.focus({preventScroll:!0}),c.showModal()}function be(e){const t=y.findIndex(a=>a.toLocaleLowerCase("ru")===e.toLocaleLowerCase("ru"));t!==-1&&y.splice(t,1),y.unshift(e),y.length=Math.min(y.length,ne),C("search-history",y)}function We(e){L={...pe(e),size:A(e).size},c.innerHTML=`<div class="panel-top"><h2 id="dialog-title" tabindex="-1" autofocus>Детали покупки</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button></div>
    <div class="quick-summary">${E(e.colors[0].photos[0],e.name)}<div><p>${e.name}</p><strong>${v(e.price)}</strong></div></div>
    <form class="purchase quick-purchase" data-purchase="${e.id}">
      ${ge(e,L)}${me(e,L)}
      <button type="submit" class="button button--primary">${D()}</button>
    </form>`,c.showModal()}function K(e){ye(`${l("check")}<span>${e}</span>`,e)}function X(e,t,a){return[a&&`Размер: ${O(a)}`,`Цвет: ${t.name}`,`Артикул: ${e.article}`].filter(Boolean)}function $e(e,t,a){const s=t==="cart",o=s?"Товар добавлен в корзину":"Товар добавлен в избранное",r=e.colors[a?.color??0],n=X(e,r,a?.size);ye(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${l("close")}</button>
    </div>
    <div class="notice-item">
      ${E(r.photos[0],"",!1)}
      <div>
        <p>${e.name}</p>
        <ul>${n.map(u=>`<li>${u}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${p[t]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${e.name}`,!0)}function ye(e,t,a=!1){z(),V=document.activeElement,b.classList.toggle("notice--product",a),b.innerHTML=e,b.hidden=!1,b.classList.add("is-visible"),Z.textContent=t,Q=setTimeout(a?ve:z,a?7e3:2300)}function ve(){b.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&b.matches(":hover")?Q=setTimeout(ve,1e3):z()}function z(){clearTimeout(Q),b.contains(document.activeElement)&&V?.isConnected&&V.focus({preventScroll:!0}),b.hidden=!0,b.classList.remove("is-visible"),b.textContent="",Z.textContent=""}function ke(){C("cart",h);const e=de();document.querySelectorAll(".nav-count").forEach(t=>{t.textContent=e,t.hidden=e===0}),document.querySelectorAll(".cart-count-text").forEach(t=>{t.textContent=e?`, товаров: ${e}`:""})}function Ye(e){const t=m.get(e.dataset.purchase),a=c.contains(e)?L:A(t),s=t.sizes.length&&!a.size?"size":a.color===null?"color":null;if(s){const r=e.querySelector(`[data-option-group="${s}"]`);r.querySelector(".option-error")?.remove();const n=document.createElement("p");n.className="option-error",n.setAttribute("role","alert"),n.textContent=s==="size"?"Выберите размер":"Выберите цвет",r.append(n),r.querySelector("input").focus({preventScroll:!0}),r.scrollIntoView({block:"center"});return}const o=h.find(r=>r.id===t.id&&r.color===a.color&&r.size===a.size);o?o.quantity+=1:h.push({id:t.id,...a,quantity:1}),ke(),c.open&&c.close(),$e(t,"cart",a)}function Ge(e){const t=e.closest("[data-purchase]"),a=c.contains(t),s=m.get(t.dataset.purchase),o=a?L:A(s);if(o[e.name]=e.name==="color"?Number(e.value):e.value,e.closest("fieldset").querySelector(".option-error")?.remove(),e.name!=="color")return;const r=s.colors[o.color];if(t.querySelector(".selected-color").textContent=` · ${r.name}`,a){c.querySelector(".quick-summary img").src=`/adilial/images/${r.photos[0]}.webp`;return}const n=document.querySelector("#detail-media");n.innerHTML=Y(s,"detail",o.color),n.firstElementChild.classList.add("gallery--changed"),fe(n),J()}async function Je(){const e={title:i.product.name,url:location.href};try{navigator.share?await navigator.share(e):(await navigator.clipboard.writeText(e.url),K("Ссылка скопирована"))}catch(t){if(t.name==="AbortError")return;c.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${f(e.url)}" readonly autofocus></label>`,c.showModal(),c.querySelector("input").select()}}function Ke(e){const t=Number(e.dataset.remove??e.dataset.quantity);h[t]&&(e.hasAttribute("data-remove")?(h.splice(t,1),K("Товар убран из корзины")):h[t].quantity=Math.max(1,h[t].quantity+Number(e.dataset.delta)),ke(),I(),e.hasAttribute("data-remove")?(d.querySelectorAll("[data-remove]")[t]||d.querySelector("[data-remove]")||x).focus({preventScroll:!0}):Z.textContent=`Количество: ${h[t].quantity}`)}function we(){return h.filter(e=>e.selected!==!1)}function qe(e){return e.reduce((t,a)=>t+m.get(a.id).price*a.quantity,0)}function Se(){const e=d.querySelector("[data-cart-select-all]");if(!e)return;const t=we();e.checked=t.length===h.length,e.indeterminate=t.length>0&&!e.checked,d.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=h[Number(a.dataset.cartSelect)].selected!==!1}),d.querySelector("[data-selected-total]").textContent=v(qe(t)),d.querySelector("[data-open-checkout]").disabled=t.length===0}function Xe(){const e=we();e.length&&(z(),c.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
  </div>
  <ul class="checkout-items">${e.map(t=>{const a=m.get(t.id),s=a.colors[t.color];return`<li>
      ${E(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${X(a,s,t.size).join(" · ")}</p>
        <p>${t.quantity} шт. · ${v(a.price*t.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${v(qe(e))}</strong></div>
  <p class="checkout-note">Приём заказов пока не подключён.</p>`,c.showModal())}function ze(e){location.hash!==e&&(location.hash=e)}document.addEventListener("click",e=>{const t=e.target.closest('a[href^="#/"]');if(t){t.dataset.searchQuery&&be(t.dataset.searchQuery),c.open&&c.contains(t)&&c.close(),t.getAttribute("href")===i.hash&&(e.preventDefault(),window.scrollTo(0,0));return}const a=e.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))q=q==="black"?"light":"black",C("theme",q),le();else if(a.hasAttribute("data-favorite"))Ze(a.dataset.favorite);else if(a.hasAttribute("data-quick"))We(m.get(a.dataset.quick));else if(a.hasAttribute("data-open-search"))Qe(a);else if(a.hasAttribute("data-close-notice"))z();else if(a.hasAttribute("data-open-checkout"))Xe();else if(a.hasAttribute("data-close-dialog"))c.close();else if(a.hasAttribute("data-share"))Je();else if(a.hasAttribute("data-sticky-buy"))d.querySelector(".purchase").requestSubmit();else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))Ke(a);else if(a.hasAttribute("data-slide"))F(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");F(s,(P.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",e=>{const t=e.target;t.id==="sort-order"?ze(N({...i,sort:t.value})):t.hasAttribute("data-cart-select-all")||t.hasAttribute("data-cart-select")?(t.hasAttribute("data-cart-select-all")?h.forEach(a=>{a.selected=t.checked}):h[Number(t.dataset.cartSelect)].selected=t.checked,C("cart",h),Se()):t.hasAttribute("data-card-size")?A(m.get(t.dataset.cardSize)).size=t.value:t.matches('[data-purchase] input[type="radio"]')&&Ge(t)});document.addEventListener("keydown",e=>{if(!e.target.classList.contains("gallery-track"))return;const t=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!t)return;e.preventDefault();const a=e.target.closest("[data-gallery]");F(a,(P.get(a.dataset.gallery)||0)+t)});document.addEventListener("submit",e=>{const t=e.target;if(t.id==="search-form"){e.preventDefault();const a=t.elements.q,s=a.value.trim();if(!s){a.value="",a.reportValidity();return}be(s),c.close(),ze(N({search:s}))}else t.hasAttribute("data-purchase")&&(e.preventDefault(),Ye(t))});c.addEventListener("click",e=>{if(e.target!==c)return;const{top:t,right:a,bottom:s,left:o}=c.getBoundingClientRect();(e.clientY<t||e.clientY>s||e.clientX<o||e.clientX>a)&&c.close()});window.addEventListener("hashchange",()=>{const e=i,t=document.activeElement;z(),ae.set(e.hash,window.scrollY),c.open&&c.close(),i=ie(),i.page==="product"&&Object.hasOwn(p,e.page)&&(M=e),I(e.page==="catalog"&&i.page==="catalog"?"catalog":"page");const a=e.page==="product"&&i.hash===M.hash&&ae.get(i.hash)||0;let s=x;e.page==="catalog"&&i.page==="catalog"&&t.id==="sort-order"&&(s=d.querySelector("#sort-order"));const o=d.querySelector(".catalog-categories [aria-current]");t.closest(".catalog-categories")&&o&&(s=o),o?.scrollIntoView({block:"nearest",inline:"nearest"}),s.focus({preventScroll:!0}),window.scrollTo(0,a)});window.addEventListener("resize",J);
