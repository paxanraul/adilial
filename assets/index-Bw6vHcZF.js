(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const ze={outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья",leggings:"Легинсы"};function m(e,t,...a){return{name:e,hex:t,photos:a}}const D=[{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[m("Молочный","#e3d8c6","outerwear-1","outerwear-2"),m("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[m("Шоколадный","#5a3d32","bags-1","bags-2"),m("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[m("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[m("Серый","#91908d","knit-1","knit-2"),m("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[m("Мокко","#57433b","dresses-1","dresses-2"),m("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[m("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[m("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[m("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[m("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],g=new Map(D.map(e=>[e.id,e])),Ae=["molochnaya-shuba","zamshevaya-sumka","bordovyy-dzhemper","trikotazhnoe-plate"].map(e=>g.get(e)).filter(Boolean),d=document.querySelector("#app"),l=document.querySelector("#dialog"),f=document.querySelector("#notice"),V=document.querySelector("#notice-status"),Le=document.querySelector('[name="theme-color"]'),p={storefront:"#/",catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},se=[["storefront","Витрина","storefront"],["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],Me=["Легинсы","Шубы","Сумки","Кофты","Платья"],oe=6,xe={storefront:'<path d="M3 9.5h18l-2-5H5l-2 5v1a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0v-1M5 13v6.5h14V13m-9 6.5v-4h4v4"/>',grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',search:'<circle cx="10.9" cy="10.9" r="6.4"/><path d="m15.6 15.6 4.5 4.5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="m3 11 18-7-3 16-6-5-3 3v-6l8-5-10 6z"/>'};function c(e){return`<svg class="icon icon--${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${xe[e]}</svg>`}function y(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const Ce=new Intl.NumberFormat("ru-RU"),v=e=>`${Ce.format(e)} ₽`;function P(e,t){try{return JSON.parse(localStorage.getItem(`store:${e}`))??t}catch{return t}}function A(e,t){try{localStorage.setItem(`store:${e}`,JSON.stringify(t))}catch{}}const K=P("favorites",[]),b=new Set(Array.isArray(K)?K.filter(e=>g.has(e)):[]),X=P("search-history",[]),$=Array.isArray(X)?X.filter(e=>typeof e=="string"&&e.trim()&&e.length<=100).slice(0,oe):[],_=P("cart",[]);let h=Array.isArray(_)?_.filter(Ee):[];const N=new Map,ee=new Map,C=new Map,te=P("theme","light");let k=te==="black"||te==="dark"?"black":"light",S={page:"catalog",hash:p.catalog},i=re(),q,F,I,O,z;ne();history.scrollRestoration="manual";H("page");function Ee(e){const t=e&&g.get(e.id);return!!(t&&t.colors[e.color]&&(t.sizes.length?t.sizes.includes(e.size):e.size===null)&&Number.isInteger(e.quantity)&&e.quantity>0)}function re(){const e=location.hash||p.storefront,[t,a]=e.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(t),r=o?"product":Object.keys(p).find(u=>p[u].slice(1)===t)||"missing",n=s.get("sort");return{hash:e,page:r,product:o&&g.get(o[1]),colorsBeside:s.get("colors")==="beside",sort:["asc","desc"].includes(n)?n:"",search:(s.get("q")||"").trim().slice(0,100)}}function T({sort:e="",search:t=""}={}){const a=new URLSearchParams;return e&&a.set("sort",e),t&&a.set("q",t),p.catalog+(a.size?`?${a}`:"")}function E(e){return`#/product/${e.id}`}function ne(){document.documentElement.dataset.theme=k,Le.content=k==="black"?"#171717":"#ffffff",d.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",ie())}function ie(){return k==="black"?"Включить белую тему":"Включить чёрную тему"}function ce(){return h.reduce((e,t)=>e+t.quantity,0)}function le(e){const t=i.page==="product"?S.page:i.page;return`<nav class="nav nav--${e}" aria-label="Разделы магазина">
    ${se.map(([a,s,o])=>{const r=a==="cart"?ce():0,n=a===t;return`<a href="${p[a]}" ${n?'aria-current="page"':""}>
        <span class="nav-icon">${c(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function Pe(){return`<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${p.storefront}" aria-label="Adilial — витрина">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${le("desktop")}
      <button class="header-search" type="button" data-open-search aria-haspopup="dialog"><span>Поиск</span>${c("search")}</button>
    </div>
  </header>`}function Te(){return`<div class="mobile-dock">${le("mobile")}</div>`}function de(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${ie()}">
    ${c("theme-star")}${c("theme-moon")}
  </button>`}function L(e,t=""){return`<div class="page-heading"><div><h1 id="page-title" tabindex="-1">${e}</h1>${t}</div>${de()}</div>`}function je(){return`<div class="shell content-shell storefront-shell">
    ${L("Зимняя подборка")}
    ${U(Ae)}
    <div class="storefront-footer"><a class="button button--secondary" href="${p.catalog}">Смотреть все товары</a></div>
  </div>`}function He(){const t=i.search.toLocaleLowerCase("ru").replaceAll("ё","е").split(/\s+/).filter(Boolean),a=D.filter(o=>{const r=`${o.name} ${ze[o.category]} ${o.category==="knit"?"Кофты":""}`.toLocaleLowerCase("ru").replaceAll("ё","е");return t.every(n=>r.includes(n))}),s=i.sort==="asc"?1:-1;return i.sort?a.sort((o,r)=>s*(o.price-r.price)):a}function Ne(){const e=He(),t=i.search&&`<p class="search-summary">Поиск: «${y(i.search)}» <a href="${T({...i,search:""})}" class="icon-button" aria-label="Очистить поиск">${c("close")}</a></p>`;return`<div class="shell content-shell catalog-shell">
    ${L("Каталог",t||"")}
    <div class="catalog-tools">
      <span class="catalog-count">${Oe(e.length)}</span>
      <label class="sort"><span class="sr-only">Сортировка</span>
        <select id="sort-order">
          ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===i.sort?"selected":""}>${s}</option>`).join("")}
        </select>${c("down")}
      </label>
    </div>
    ${e.length?U(e):j("search","Ничего не нашли","Попробуйте изменить запрос или сбросить поиск.","Сбросить поиск",p.catalog)}
  </div>`}function Oe(e){const t=new Intl.PluralRules("ru").select(e);return`${e} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[t]}`}function j(e,t,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${c(e)}</span>
    <h2>${t}</h2>${a?`<p>${a}</p>`:""}
    <a class="button button--primary" href="${o}">${s}</a>
  </section>`}function U(e){return`<div class="product-grid">${e.map(Ie).join("")}</div>`}function M(e,t,a=!0,s=!1){return`<img src="/adilial/images/${e}.webp" alt="${y(t)}" width="${s?750:540}" height="${s?900:660}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function Q(e,t,a=0){const s=e.colors[a].photos,o=t==="card",r=`${e.name}, ${e.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${t}" data-gallery="${t}:${e.id}:${a}">
    <div class="gallery-track" ${s.length>1?'tabindex="0"':""} aria-label="${y(`Фото: ${e.name}`)}">
      ${s.map((n,u)=>{const x=M(n,`${r}, фото ${u+1}`,o||u>0,!o);return o?`<a class="gallery-shot" href="${E(e)}" tabindex="-1">${x}</a>`:`<div class="gallery-shot">${x}</div>`}).join("")}
    </div>
    ${!o&&s.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${s.map((n,u)=>`<button type="button" data-slide="${u}" aria-label="Фото ${u+1}" aria-pressed="${u===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!o&&s.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${c("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${c("next")}</button>`:""}
  </div>`}function Z(e,t=""){const a=b.has(e.id);return`<button class="icon-button favorite-button ${t}" data-favorite="${e.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${e.name}">${c("heart")}</button>`}function Ie(e){return`<article class="product-card">
    <div class="card-media">
      ${Q(e,"card")}
      ${Z(e,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${e.id}" aria-label="Выбрать вариант: ${e.name}">${c("bag")}</button>
    </div>
    <div class="card-content">
      <h2><a href="${E(e)}">${e.name}</a></h2>
      <p class="card-price">${v(e.price)}</p>
      ${e.sizes.length?`<p class="card-sizes" aria-label="Размеры">${e.sizes.map(t=>`<span>${t}</span>`).join("")}</p>`:""}
      <p class="card-colors"><span>Цвет</span>${e.colors.map(t=>`<span title="${t.name}" class="swatch swatch--static" style="--swatch:${t.hex}"><span class="sr-only">${t.name}</span></span>`).join("")}</p>
    </div>
  </article>`}function Be(){const e=D.filter(t=>b.has(t.id));return`<div class="shell content-shell">
    ${L("Избранное")}
    ${e.length?U(e):j("heart","В избранном пока ничего нет","","Перейти к товарам",p.catalog)}
  </div>`}function ue(e){return{size:e.sizes.length===1?e.sizes[0]:null,color:e.colors.length===1?0:null}}function W(e){return N.has(e.id)||N.set(e.id,ue(e)),N.get(e.id)}function he(e,t){return e.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${e.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===t.size?"checked":""}><span>${a}</span></label>`).join("")}</div>
  </fieldset>`:""}function pe(e,t){return`<fieldset class="options color-options" data-option-group="color">
    <legend>Цвет${t.color!==null?`<span class="selected-color"> · ${e.colors[t.color].name}</span>`:'<span class="selected-color"></span>'}</legend>
    <div class="color-list">${e.colors.map((a,s)=>`<label class="color-option" title="${a.name}"><input class="sr-only" type="radio" name="color" value="${s}" aria-label="${a.name}" ${s===t.color?"checked":""}><span class="swatch" style="--swatch:${a.hex}"></span></label>`).join("")}</div>
  </fieldset>`}function B(){return`${c("bag")} В корзину`}function Re(e){const t=W(e),a=se.find(([r])=>r===S.page)[1],s=e.model,o=[["Артикул",e.article],["Рост модели",s?.height&&`${s.height} см`],["Грудь, талия, бёдра",s?.measurements&&`${s.measurements} см`],["Размер на модели",s?.size],["Материал",e.material],["Крой",e.fit],["Габариты",e.dimensions]].filter(([,r])=>r);return`<div class="shell detail">
    <div class="detail-tools">
      <a class="back-link" href="${y(S.hash)}">${c("back")} ${a}</a>
      ${de()}
    </div>
    <div class="detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${Q(e,"detail",t.color??0)}</div>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${c("share")}</button>
          ${Z(e)}
        </div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${e.name}</h1>
        <p class="detail-price">${v(e.price)}</p>
        <form class="purchase" data-purchase="${e.id}">
          ${he(e,t)}
          <div class="purchase-options${i.colorsBeside?" purchase-options--beside":""}">
            <button type="submit" class="button button--primary detail-buy">${B()}</button>
            ${pe(e,t)}
          </div>
        </form>
        <p class="detail-description">${e.description}</p>
        <details class="specs" open>
          <summary>Характеристики${c("down")}</summary>
          <dl>${o.map(([r,n])=>`<div><dt>${r}</dt><dd>${n}</dd></div>`).join("")}</dl>
        </details>
      </section>
    </div>
    <div class="sticky-purchase" hidden><div class="shell"><button type="button" class="button button--primary" data-sticky-buy>${B()}</button></div></div>
  </div>`}function De(){const e=h.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${h.map((t,a)=>{const s=g.get(t.id),o=s.colors[t.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${E(s)}">${M(o.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}, ${o.name}${t.size?`, размер ${t.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${E(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${J(s,o,t.size).map(r=>`<li>${r}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${v(s.price*t.quantity)}</strong>
            ${t.quantity>1?`<span>${v(s.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${t.quantity===1?"disabled":""}>${c("minus")}</button>
              <span>${t.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${c("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${Z(s)}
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
  </div>`:j("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",p.catalog);return`<div class="shell content-shell">
    ${L("Корзина")}
    ${e}
    <aside class="cart-telegram" aria-label="Telegram">
      ${c("telegram")}
      <div><p>Магазин в Telegram</p><p class="cart-telegram-note">Ссылка появится позже</p></div>
    </aside>
  </div>`}function Ve(){return`<div class="shell content-shell">${L("Страница не найдена")}${j("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",p.catalog)}</div>`}function H(e=""){const t={storefront:je,catalog:Ne,favorites:Be,cart:De},a=i.page==="product"&&i.product?Re(i.product):(t[i.page]||Ve)(),s=document.activeElement,o=!e&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;if(document.body.dataset.page=i.page,d.innerHTML=`${Pe()}<main id="main-content" data-entrance="${e}">${a}</main>${Te()}`,z=document.querySelector("#page-title"),document.title=`${z.textContent.trim()} — Adilial`,me(d),Y(),we(),o){const r=[...d.querySelectorAll(`[data-quantity="${o[0]}"]:not(:disabled)`)];(r.find(n=>n.dataset.delta===o[1])||r[0])?.focus({preventScroll:!0})}}function me(e){e.querySelectorAll("[data-gallery]").forEach(t=>{const a=t.querySelector(".gallery-track"),s=t.dataset.gallery,o=[...t.querySelectorAll("[data-slide]")],r=C.get(s)||0;a.scrollLeft=a.clientWidth*r,n(r),a.addEventListener("scroll",()=>{const u=Math.round(a.scrollLeft/(a.clientWidth||1));C.set(s,u),n(u)},{passive:!0});function n(u){o.forEach((x,Se)=>x.setAttribute("aria-pressed",String(Se===u))),t.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",u<=0),t.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",u>=o.length-1)}})}function R(e,t){const a=e.querySelector(".gallery-track"),s=Math.max(0,Math.min(t,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Y(){O?.disconnect();const e=d.querySelector(".detail-buy"),t=d.querySelector(".sticky-purchase");if(!e||!t)return;if(matchMedia("(max-width: 800px)").matches){t.hidden=!1;return}const a=d.querySelector(".mobile-dock"),s=Math.round(a.getBoundingClientRect().height);O=new IntersectionObserver(([o])=>{const r=o.isIntersecting&&o.intersectionRatio>=.96;t.hidden=r},{rootMargin:`0px 0px -${s+8}px 0px`,threshold:[0,.96,1]}),O.observe(e)}function Fe(e){if(b.has(e)?b.delete(e):b.add(e),A("favorites",[...b]),i.page==="favorites"){const a=[...d.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===e);H();const s=d.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||z).focus({preventScroll:!0})}else d.querySelectorAll(`[data-favorite="${e}"]`).forEach(t=>{const a=b.has(e);t.setAttribute("aria-pressed",String(a)),t.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${g.get(e).name}`)});b.has(e)?fe(g.get(e),"favorites"):G("Убрано из избранного")}function ae(e,t){return`<section class="search-suggestions">
    <h3>${e}</h3>
    <ul>${t.map(a=>`<li><a href="${T({search:a})}" data-search-query="${y(a)}">${y(a)}</a></li>`).join("")}</ul>
  </section>`}function Ue(e){const t=!matchMedia("(pointer: coarse)").matches;l.innerHTML=`<div class="search-panel">
    <h2 class="sr-only" id="dialog-title" tabindex="-1" ${t?"":"autofocus"}>Поиск</h2>
    <div class="search-bar">
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть поиск">${c("arrow-left")}</button>
      <form class="search-form" id="search-form" role="search">
        <label class="sr-only" for="search-term">Название товара или категории</label>
        <input id="search-term" name="q" inputmode="search" enterkeyhint="search" autocomplete="off" value="${y(i.search)}" placeholder="Например, шуба" maxlength="100" required ${t?"autofocus":""}>
        <button class="icon-button" type="submit" aria-label="Найти">${c("search")}</button>
      </form>
    </div>
    ${$.length?ae("История поиска",$):""}
    ${ae("Категории",Me)}
  </div>`,e.focus({preventScroll:!0}),l.showModal()}function ge(e){const t=$.findIndex(a=>a.toLocaleLowerCase("ru")===e.toLocaleLowerCase("ru"));t!==-1&&$.splice(t,1),$.unshift(e),$.length=Math.min($.length,oe),A("search-history",$)}function Qe(e){q=ue(e),l.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Детали покупки</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
    <div class="quick-summary">${M(e.colors[0].photos[0],e.name)}<div><p>${e.name}</p><strong>${v(e.price)}</strong></div></div>
    <form class="purchase quick-purchase" data-purchase="${e.id}">
      ${he(e,q)}${pe(e,q)}
      <button type="submit" class="button button--primary">${B()}</button>
    </form>`,l.showModal()}function G(e){be(`${c("check")}<span>${e}</span>`,e)}function J(e,t,a){return[a&&`Размер: ${a}`,`Цвет: ${t.name}`,`Артикул: ${e.article}`].filter(Boolean)}function fe(e,t,a){const s=t==="cart",o=s?"Товар добавлен в корзину":"Товар добавлен в избранное",r=e.colors[a?.color??0],n=J(e,r,a?.size);be(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${c("close")}</button>
    </div>
    <div class="notice-item">
      ${M(r.photos[0],"",!1)}
      <div>
        <p>${e.name}</p>
        <ul>${n.map(u=>`<li>${u}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${p[t]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${e.name}`,!0)}function be(e,t,a=!1){w(),I=document.activeElement,f.classList.toggle("notice--product",a),f.innerHTML=e,f.hidden=!1,f.classList.add("is-visible"),V.textContent=t,F=setTimeout(a?$e:w,a?7e3:2300)}function $e(){f.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&f.matches(":hover")?F=setTimeout($e,1e3):w()}function w(){clearTimeout(F),f.contains(document.activeElement)&&I?.isConnected&&I.focus({preventScroll:!0}),f.hidden=!0,f.classList.remove("is-visible"),f.textContent="",V.textContent=""}function ye(){A("cart",h);const e=ce();document.querySelectorAll(".nav-count").forEach(t=>{t.textContent=e,t.hidden=e===0}),document.querySelectorAll(".cart-count-text").forEach(t=>{t.textContent=e?`, товаров: ${e}`:""})}function Ze(e){const t=g.get(e.dataset.purchase),a=l.contains(e)?q:W(t),s=t.sizes.length&&!a.size?"size":a.color===null?"color":null;if(s){const r=e.querySelector(`[data-option-group="${s}"]`);r.querySelector(".option-error")?.remove();const n=document.createElement("p");n.className="option-error",n.setAttribute("role","alert"),n.textContent=s==="size"?"Выберите размер":"Выберите цвет",r.append(n),r.querySelector("input").focus({preventScroll:!0}),r.scrollIntoView({block:"center"});return}const o=h.find(r=>r.id===t.id&&r.color===a.color&&r.size===a.size);o?o.quantity+=1:h.push({id:t.id,...a,quantity:1}),ye(),l.open&&l.close(),fe(t,"cart",a)}function We(e){const t=e.closest("[data-purchase]"),a=l.contains(t),s=g.get(t.dataset.purchase),o=a?q:W(s);if(o[e.name]=e.name==="color"?Number(e.value):e.value,e.closest("fieldset").querySelector(".option-error")?.remove(),e.name!=="color")return;const r=s.colors[o.color];if(t.querySelector(".selected-color").textContent=` · ${r.name}`,a){l.querySelector(".quick-summary img").src=`/adilial/images/${r.photos[0]}.webp`;return}const n=document.querySelector("#detail-media");n.innerHTML=Q(s,"detail",o.color),n.firstElementChild.classList.add("gallery--changed"),me(n),Y()}async function Ye(){const e={title:i.product.name,url:location.href};try{navigator.share?await navigator.share(e):(await navigator.clipboard.writeText(e.url),G("Ссылка скопирована"))}catch(t){if(t.name==="AbortError")return;l.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${y(e.url)}" readonly autofocus></label>`,l.showModal(),l.querySelector("input").select()}}function Ge(e){const t=Number(e.dataset.remove??e.dataset.quantity);h[t]&&(e.hasAttribute("data-remove")?(h.splice(t,1),G("Товар убран из корзины")):h[t].quantity=Math.max(1,h[t].quantity+Number(e.dataset.delta)),ye(),H(),e.hasAttribute("data-remove")?(d.querySelectorAll("[data-remove]")[t]||d.querySelector("[data-remove]")||z).focus({preventScroll:!0}):V.textContent=`Количество: ${h[t].quantity}`)}function ve(){return h.filter(e=>e.selected!==!1)}function ke(e){return e.reduce((t,a)=>t+g.get(a.id).price*a.quantity,0)}function we(){const e=d.querySelector("[data-cart-select-all]");if(!e)return;const t=ve();e.checked=t.length===h.length,e.indeterminate=t.length>0&&!e.checked,d.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=h[Number(a.dataset.cartSelect)].selected!==!1}),d.querySelector("[data-selected-total]").textContent=v(ke(t)),d.querySelector("[data-open-checkout]").disabled=t.length===0}function Je(){const e=ve();e.length&&(w(),l.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button>
  </div>
  <ul class="checkout-items">${e.map(t=>{const a=g.get(t.id),s=a.colors[t.color];return`<li>
      ${M(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${J(a,s,t.size).join(" · ")}</p>
        <p>${t.quantity} шт. · ${v(a.price*t.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${v(ke(e))}</strong></div>
  <p class="checkout-note">Приём заказов пока не подключён.</p>`,l.showModal())}function qe(e){location.hash!==e&&(location.hash=e)}document.addEventListener("click",e=>{const t=e.target.closest('a[href^="#/"]');if(t){t.dataset.searchQuery&&ge(t.dataset.searchQuery),l.open&&l.contains(t)&&l.close(),t.getAttribute("href")===i.hash&&(e.preventDefault(),window.scrollTo(0,0));return}const a=e.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))k=k==="black"?"light":"black",A("theme",k),ne();else if(a.hasAttribute("data-favorite"))Fe(a.dataset.favorite);else if(a.hasAttribute("data-quick"))Qe(g.get(a.dataset.quick));else if(a.hasAttribute("data-open-search"))Ue(a);else if(a.hasAttribute("data-close-notice"))w();else if(a.hasAttribute("data-open-checkout"))Je();else if(a.hasAttribute("data-close-dialog"))l.close();else if(a.hasAttribute("data-share"))Ye();else if(a.hasAttribute("data-sticky-buy"))d.querySelector(".purchase").requestSubmit();else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))Ge(a);else if(a.hasAttribute("data-slide"))R(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");R(s,(C.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",e=>{const t=e.target;t.id==="sort-order"?qe(T({...i,sort:t.value})):t.hasAttribute("data-cart-select-all")||t.hasAttribute("data-cart-select")?(t.hasAttribute("data-cart-select-all")?h.forEach(a=>{a.selected=t.checked}):h[Number(t.dataset.cartSelect)].selected=t.checked,A("cart",h),we()):t.matches('[data-purchase] input[type="radio"]')&&We(t)});document.addEventListener("keydown",e=>{if(!e.target.classList.contains("gallery-track"))return;const t=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!t)return;e.preventDefault();const a=e.target.closest("[data-gallery]");R(a,(C.get(a.dataset.gallery)||0)+t)});document.addEventListener("submit",e=>{const t=e.target;if(t.id==="search-form"){e.preventDefault();const a=t.elements.q,s=a.value.trim();if(!s){a.value="",a.reportValidity();return}ge(s),l.close(),qe(T({search:s}))}else t.hasAttribute("data-purchase")&&(e.preventDefault(),Ze(t))});l.addEventListener("click",e=>{if(e.target!==l)return;const{top:t,right:a,bottom:s,left:o}=l.getBoundingClientRect();(e.clientY<t||e.clientY>s||e.clientX<o||e.clientX>a)&&l.close()});window.addEventListener("hashchange",()=>{const e=i,t=document.activeElement;w(),ee.set(e.hash,window.scrollY),l.open&&l.close(),i=re(),i.page==="product"&&Object.hasOwn(p,e.page)&&(S=e),H(e.page==="catalog"&&i.page==="catalog"?"catalog":"page");const a=e.page==="product"&&i.hash===S.hash&&ee.get(i.hash)||0;let s=z;e.page==="catalog"&&i.page==="catalog"&&t.id==="sort-order"&&(s=d.querySelector("#sort-order")),s.focus({preventScroll:!0}),window.scrollTo(0,a)});window.addEventListener("resize",Y);
