(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const be={outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья"};function p(e,t,...a){return{name:e,hex:t,photos:a}}const H=[{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[p("Молочный","#e3d8c6","outerwear-1","outerwear-2"),p("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[p("Шоколадный","#5a3d32","bags-1","bags-2"),p("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[p("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[p("Серый","#91908d","knit-1","knit-2"),p("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[p("Мокко","#57433b","dresses-1","dresses-2"),p("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[p("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[p("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[p("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}}],g=new Map(H.map(e=>[e.id,e])),$e=["molochnaya-shuba","zamshevaya-sumka","bordovyy-dzhemper","trikotazhnoe-plate"].map(e=>g.get(e)).filter(Boolean),h=document.querySelector("#app"),l=document.querySelector("#dialog"),f=document.querySelector("#notice"),X=document.querySelector("#notice-status"),ye=document.querySelector('[name="theme-color"]'),u={storefront:"#/",catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},_=[["storefront","Витрина","storefront"],["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],ve=["Шубы","Сумки","Кардиган","Платья"],we={storefront:'<path d="M3 9.5h18l-2-5H5l-2 5v1a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0v-1M5 13v6.5h14V13m-9 6.5v-4h4v4"/>',grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/><path class="heart-check" d="m8.6 12 2.3 2.3 4.5-4.5"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',search:'<circle cx="10.9" cy="10.9" r="6.4"/><path d="m15.6 15.6 4.5 4.5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="m3 11 18-7-3 16-6-5-3 3v-6l8-5-10 6z"/>'};function c(e){return`<svg class="icon icon--${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we[e]}</svg>`}function y(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const qe=new Intl.NumberFormat("ru-RU"),w=e=>`${qe.format(e)} ₽`;function I(e,t){try{return JSON.parse(localStorage.getItem(`store:${e}`))??t}catch{return t}}function R(e,t){try{localStorage.setItem(`store:${e}`,JSON.stringify(t))}catch{}}const G=I("favorites",[]),b=new Set(Array.isArray(G)?G.filter(e=>g.has(e)):[]),J=I("cart",[]);let m=Array.isArray(J)?J.filter(ke):[];const T=new Map,K=new Map,L=new Map,Q=I("theme","light");let $=Q==="black"||Q==="dark"?"black":"light",q={page:"catalog",hash:u.catalog},i=ee(),v,V,N,j,k;te();history.scrollRestoration="manual";E("page");function ke(e){const t=e&&g.get(e.id);return!!(t&&t.colors[e.color]&&(t.sizes.length?t.sizes.includes(e.size):e.size===null)&&Number.isInteger(e.quantity)&&e.quantity>0)}function ee(){const e=location.hash||u.storefront,[t,a]=e.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(t),r=o?"product":Object.keys(u).find(d=>u[d].slice(1)===t)||"missing",n=s.get("sort");return{hash:e,page:r,product:o&&g.get(o[1]),colorsBeside:s.get("colors")==="beside",sort:["asc","desc"].includes(n)?n:"",search:(s.get("q")||"").trim().slice(0,100)}}function M({sort:e="",search:t=""}={}){const a=new URLSearchParams;return e&&a.set("sort",e),t&&a.set("q",t),u.catalog+(a.size?`?${a}`:"")}function x(e){return`#/product/${e.id}`}function te(){document.documentElement.dataset.theme=$,ye.content=$==="black"?"#171717":"#ffffff",h.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",ae())}function ae(){return $==="black"?"Включить белую тему":"Включить чёрную тему"}function D(){return m.reduce((e,t)=>e+t.quantity,0)}function se(e){const t=i.page==="product"?q.page:i.page;return`<nav class="nav nav--${e}" aria-label="Разделы магазина">
    ${_.map(([a,s,o])=>{const r=a==="cart"?D():0,n=a===t;return`<a href="${u[a]}" ${n?'aria-current="page"':""}>
        <span class="nav-icon">${c(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function Se(){return`<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${u.storefront}" aria-label="Adilial — витрина">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${se("desktop")}
      <button class="icon-button header-search" type="button" data-open-search aria-label="Поиск">${c("search")}</button>
    </div>
  </header>`}function ze(){return`<div class="mobile-dock">
    ${i.page==="storefront"||i.page==="catalog"?`<div class="mobile-search-row">
      <button class="shell mobile-search-button" type="button" data-open-search>${c("search")} Поиск</button>
    </div>`:""}
    ${se("mobile")}
  </div>`}function oe(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${ae()}">
    ${c("theme-star")}${c("theme-moon")}
  </button>`}function z(e,t=""){return`<div class="page-heading"><div><h1 id="page-title" tabindex="-1">${e}</h1>${t}</div>${oe()}</div>`}function Ae(){return`<div class="shell content-shell storefront-shell">
    ${z("Зимняя подборка")}
    ${F($e)}
    <div class="storefront-footer"><a class="button button--secondary" href="${u.catalog}">Смотреть все товары</a></div>
  </div>`}function Le(){const t=i.search.toLocaleLowerCase("ru").replaceAll("ё","е").split(/\s+/).filter(Boolean),a=H.filter(o=>{const r=`${o.name} ${be[o.category]}`.toLocaleLowerCase("ru").replaceAll("ё","е");return t.every(n=>r.includes(n))}),s=i.sort==="asc"?1:-1;return i.sort?a.sort((o,r)=>s*(o.price-r.price)):a}function xe(){const e=Le(),t=i.search&&`<p class="search-summary">Поиск: «${y(i.search)}» <a href="${M({...i,search:""})}" class="icon-button" aria-label="Очистить поиск">${c("close")}</a></p>`;return`<div class="shell content-shell catalog-shell">
    ${z("Каталог",t||"")}
    <div class="catalog-tools">
      <span class="catalog-count">${re(e.length)}</span>
      <label class="sort"><span class="sr-only">Сортировка</span>
        <select id="sort-order">
          ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===i.sort?"selected":""}>${s}</option>`).join("")}
        </select>${c("down")}
      </label>
    </div>
    ${e.length?F(e):P("search","Ничего не нашли","Попробуйте изменить запрос или сбросить поиск.","Сбросить поиск",u.catalog)}
  </div>`}function re(e){const t=new Intl.PluralRules("ru").select(e);return`${e} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[t]}`}function P(e,t,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${c(e)}</span>
    <h2>${t}</h2><p>${a}</p>
    <a class="button button--primary" href="${o}">${s}</a>
  </section>`}function F(e){return`<div class="product-grid">${e.map(Me).join("")}</div>`}function C(e,t,a=!0,s=!1){return`<img src="/adilial/images/${e}.webp" alt="${y(t)}" width="${s?750:540}" height="${s?900:660}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function U(e,t,a=0){const s=e.colors[a].photos,o=t==="card",r=`${e.name}, ${e.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${t}" data-gallery="${t}:${e.id}:${a}">
    <div class="gallery-track" ${s.length>1?'tabindex="0"':""} aria-label="${y(`Фото: ${e.name}`)}">
      ${s.map((n,d)=>{const A=C(n,`${r}, фото ${d+1}`,o||d>0,!o);return o?`<a class="gallery-shot" href="${x(e)}" tabindex="-1">${A}</a>`:`<div class="gallery-shot">${A}</div>`}).join("")}
    </div>
    ${s.length>1?`<div class="gallery-dots" aria-label="Ракурсы">
      ${s.map((n,d)=>`<button type="button" data-slide="${d}" aria-label="Фото ${d+1}" aria-pressed="${d===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!o&&s.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${c("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${c("next")}</button>`:""}
  </div>`}function ne(e,t=""){const a=b.has(e.id);return`<button class="icon-button favorite-button ${t}" data-favorite="${e.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${e.name}">${c("heart")}</button>`}function Me(e){return`<article class="product-card">
    <div class="card-media">
      ${U(e,"card")}
      ${ne(e,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${e.id}" aria-label="Выбрать вариант: ${e.name}">${c("bag")}</button>
    </div>
    <div class="card-content">
      <h2><a href="${x(e)}">${e.name}</a></h2>
      <p class="card-price">${w(e.price)}</p>
      ${e.sizes.length?`<p class="card-sizes" aria-label="Размеры">${e.sizes.map(t=>`<span>${t}</span>`).join("")}</p>`:""}
      <p class="card-colors"><span>Цвет</span>${e.colors.map(t=>`<span title="${t.name}" class="swatch swatch--static" style="--swatch:${t.hex}"><span class="sr-only">${t.name}</span></span>`).join("")}</p>
    </div>
  </article>`}function Pe(){const e=H.filter(t=>b.has(t.id));return`<div class="shell content-shell">
    ${z("Избранное")}
    ${e.length?F(e):P("heart","В избранном пока пусто","Нажмите на сердечко, чтобы сохранить понравившуюся вещь.","Перейти к товарам",u.catalog)}
  </div>`}function ie(e){return{size:e.sizes.length===1?e.sizes[0]:null,color:e.colors.length===1?0:null}}function Z(e){return T.has(e.id)||T.set(e.id,ie(e)),T.get(e.id)}function ce(e,t){return e.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${e.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===t.size?"checked":""}><span>${a}</span></label>`).join("")}</div>
  </fieldset>`:""}function le(e,t){return`<fieldset class="options color-options" data-option-group="color">
    <legend>Цвет${t.color!==null?`<span class="selected-color"> · ${e.colors[t.color].name}</span>`:'<span class="selected-color"></span>'}</legend>
    <div class="color-list">${e.colors.map((a,s)=>`<label class="color-option" title="${a.name}"><input class="sr-only" type="radio" name="color" value="${s}" aria-label="${a.name}" ${s===t.color?"checked":""}><span class="swatch" style="--swatch:${a.hex}"></span></label>`).join("")}</div>
  </fieldset>`}function O(){return`${c("bag")} В корзину`}function Ce(e){const t=Z(e),a=_.find(([r])=>r===q.page)[1],s=e.model,o=[["Артикул",e.article],["Рост модели",s?.height&&`${s.height} см`],["Грудь, талия, бёдра",s?.measurements&&`${s.measurements} см`],["Размер на модели",s?.size],["Материал",e.material],["Крой",e.fit],["Габариты",e.dimensions]].filter(([,r])=>r);return`<div class="shell detail">
    <div class="detail-tools">
      <a class="back-link" href="${y(q.hash)}">${c("back")} ${a}</a>
      ${oe()}
    </div>
    <div class="detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${U(e,"detail",t.color??0)}</div>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${c("share")}</button>
          ${ne(e)}
        </div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${e.name}</h1>
        <p class="detail-price">${w(e.price)}</p>
        <form class="purchase" data-purchase="${e.id}">
          ${ce(e,t)}
          <div class="purchase-options${i.colorsBeside?" purchase-options--beside":""}">
            <button type="submit" class="button button--primary detail-buy">${O()}</button>
            ${le(e,t)}
          </div>
        </form>
        <p class="detail-description">${e.description}</p>
        <details class="specs" open>
          <summary>Характеристики${c("down")}</summary>
          <dl>${o.map(([r,n])=>`<div><dt>${r}</dt><dd>${n}</dd></div>`).join("")}</dl>
        </details>
      </section>
    </div>
    <div class="sticky-purchase" hidden><div class="shell"><button type="button" class="button button--primary" data-sticky-buy>${O()}</button></div></div>
  </div>`}function Ee(){const e=m.reduce((a,s)=>a+g.get(s.id).price*s.quantity,0),t=m.length?`<div class="cart-layout">
    <ul class="cart-list">${m.map((a,s)=>{const o=g.get(a.id),r=o.colors[a.color];return`<li class="cart-item">
        <a class="cart-photo" href="${x(o)}">${C(r.photos[0],o.name)}</a>
        <div class="cart-item-info">
          <h2><a href="${x(o)}">${o.name}</a></h2>
          <p class="cart-variant">${r.name}${a.size?` · Размер ${a.size}`:""}</p>
          <div class="quantity" aria-label="Количество">
            <button class="icon-button" type="button" data-quantity="${s}" data-delta="-1" aria-label="Уменьшить количество" ${a.quantity===1?"disabled":""}>${c("minus")}</button>
            <span aria-live="polite">${a.quantity}</span>
            <button class="icon-button" type="button" data-quantity="${s}" data-delta="1" aria-label="Увеличить количество">${c("plus")}</button>
          </div>
        </div>
        <div class="cart-item-end">
          <button class="icon-button" type="button" data-remove="${s}" aria-label="Убрать из корзины: ${o.name}">${c("close")}</button>
          <span>${w(o.price*a.quantity)}</span>
        </div>
      </li>`}).join("")}</ul>
    <aside class="cart-total" aria-label="Итого">
      <p>${re(D())}</p>
      <div><strong>Итого</strong><strong>${w(e)}</strong></div>
      <a class="button button--secondary" href="${u.catalog}">Продолжить покупки</a>
    </aside>
  </div>`:P("bag","Корзина пуста","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",u.catalog);return`<div class="shell content-shell">
    ${z("Корзина")}
    ${t}
    <aside class="cart-telegram" aria-label="Telegram">
      ${c("telegram")}
      <div><p>Магазин в Telegram</p><p class="cart-telegram-note">Ссылка появится позже</p></div>
    </aside>
  </div>`}function Te(){return`<div class="shell content-shell">${z("Страница не найдена")}${P("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",u.catalog)}</div>`}function E(e=""){const t={storefront:Ae,catalog:xe,favorites:Pe,cart:Ee},a=i.page==="product"&&i.product?Ce(i.product):(t[i.page]||Te)(),s=document.activeElement,o=!e&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;document.body.dataset.page=i.page,h.innerHTML=`${Se()}<main id="main-content" data-entrance="${e}">${a}</main>${ze()}`,k=document.querySelector("#page-title"),document.title=`${k.textContent.trim()} — Adilial`,de(h),W(),o&&h.querySelector(`[data-quantity="${o[0]}"][data-delta="${o[1]}"]:not(:disabled)`)?.focus({preventScroll:!0})}function de(e){e.querySelectorAll("[data-gallery]").forEach(t=>{const a=t.querySelector(".gallery-track"),s=t.dataset.gallery,o=[...t.querySelectorAll("[data-slide]")],r=L.get(s)||0;a.scrollLeft=a.clientWidth*r,n(r),a.addEventListener("scroll",()=>{const d=Math.round(a.scrollLeft/(a.clientWidth||1));L.set(s,d),n(d)},{passive:!0});function n(d){o.forEach((A,fe)=>A.setAttribute("aria-pressed",String(fe===d))),t.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",d<=0),t.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",d>=o.length-1)}})}function B(e,t){const a=e.querySelector(".gallery-track"),s=Math.max(0,Math.min(t,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function W(){j?.disconnect();const e=h.querySelector(".detail-buy"),t=h.querySelector(".sticky-purchase");if(!e||!t)return;if(matchMedia("(max-width: 800px)").matches){t.hidden=!1;return}const a=h.querySelector(".mobile-dock"),s=Math.round(a.getBoundingClientRect().height);j=new IntersectionObserver(([o])=>{const r=o.isIntersecting&&o.intersectionRatio>=.96;t.hidden=r},{rootMargin:`0px 0px -${s+8}px 0px`,threshold:[0,.96,1]}),j.observe(e)}function je(e){if(b.has(e)?b.delete(e):b.add(e),R("favorites",[...b]),i.page==="favorites"){const a=[...h.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===e);E();const s=h.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||k).focus({preventScroll:!0})}else h.querySelectorAll(`[data-favorite="${e}"]`).forEach(t=>{const a=b.has(e);t.setAttribute("aria-pressed",String(a)),t.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${g.get(e).name}`)});b.has(e)?ue(g.get(e),"favorites"):Y("Убрано из избранного")}function Ne(){const e=!matchMedia("(pointer: coarse)").matches;l.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поиск</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
    <form class="search-form" id="search-form" role="search">
      <label class="sr-only" for="search-term">Название товара или категории</label>
      <input id="search-term" type="search" name="q" value="${y(i.search)}" placeholder="Например, шуба" maxlength="100" required ${e?"autofocus":""}>
      <button class="button button--primary" type="submit">Найти</button>
    </form>
    <div class="search-suggestions">
      <p>Быстрый поиск</p>
      <ul>${ve.map(t=>`<li><a href="${M({search:t})}">${t}</a></li>`).join("")}</ul>
    </div>`,l.showModal()}function Oe(e){v=ie(e),l.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Детали покупки</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
    <div class="quick-summary">${C(e.colors[0].photos[0],e.name)}<div><p>${e.name}</p><strong>${w(e.price)}</strong></div></div>
    <form class="purchase quick-purchase" data-purchase="${e.id}">
      ${ce(e,v)}${le(e,v)}
      <button type="submit" class="button button--primary">${O()}</button>
    </form>`,l.showModal()}function Y(e){he(`${c("check")}<span>${e}</span>`,e)}function ue(e,t,a){const s=t==="cart",o=s?"Товар добавлен в корзину":"Товар добавлен в избранное",r=e.colors[a?.color??0],n=[a?.size&&`Размер: ${a.size}`,`Цвет: ${r.name}`,`Артикул: ${e.article}`].filter(Boolean);he(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${c("close")}</button>
    </div>
    <div class="notice-item">
      ${C(r.photos[0],"",!1)}
      <div>
        <p>${e.name}</p>
        <ul>${n.map(d=>`<li>${d}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${u[t]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${e.name}`,!0)}function he(e,t,a=!1){S(),N=document.activeElement,f.classList.toggle("notice--product",a),f.innerHTML=e,f.hidden=!1,f.classList.add("is-visible"),X.textContent=t,V=setTimeout(a?pe:S,a?7e3:2300)}function pe(){f.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&f.matches(":hover")?V=setTimeout(pe,1e3):S()}function S(){clearTimeout(V),f.contains(document.activeElement)&&N?.isConnected&&N.focus({preventScroll:!0}),f.hidden=!0,f.classList.remove("is-visible"),f.textContent="",X.textContent=""}function me(){R("cart",m);const e=D();document.querySelectorAll(".nav-count").forEach(t=>{t.textContent=e,t.hidden=e===0}),document.querySelectorAll(".cart-count-text").forEach(t=>{t.textContent=e?`, товаров: ${e}`:""})}function Be(e){const t=g.get(e.dataset.purchase),a=l.contains(e)?v:Z(t),s=t.sizes.length&&!a.size?"size":a.color===null?"color":null;if(s){const r=e.querySelector(`[data-option-group="${s}"]`);r.querySelector(".option-error")?.remove();const n=document.createElement("p");n.className="option-error",n.setAttribute("role","alert"),n.textContent=s==="size"?"Выберите размер":"Выберите цвет",r.append(n),r.querySelector("input").focus({preventScroll:!0}),r.scrollIntoView({block:"center"});return}const o=m.find(r=>r.id===t.id&&r.color===a.color&&r.size===a.size);o?o.quantity+=1:m.push({id:t.id,...a,quantity:1}),me(),l.open&&l.close(),ue(t,"cart",a)}function He(e){const t=e.closest("[data-purchase]"),a=l.contains(t),s=g.get(t.dataset.purchase),o=a?v:Z(s);if(o[e.name]=e.name==="color"?Number(e.value):e.value,e.closest("fieldset").querySelector(".option-error")?.remove(),e.name!=="color")return;const r=s.colors[o.color];if(t.querySelector(".selected-color").textContent=` · ${r.name}`,a){l.querySelector(".quick-summary img").src=`/adilial/images/${r.photos[0]}.webp`;return}const n=document.querySelector("#detail-media");n.innerHTML=U(s,"detail",o.color),n.firstElementChild.classList.add("gallery--changed"),de(n),W()}async function Ie(){const e={title:i.product.name,url:location.href};try{navigator.share?await navigator.share(e):(await navigator.clipboard.writeText(e.url),Y("Ссылка скопирована"))}catch(t){if(t.name==="AbortError")return;l.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${y(e.url)}" readonly autofocus></label>`,l.showModal(),l.querySelector("input").select()}}function Re(e){const t=Number(e.dataset.remove??e.dataset.quantity);m[t]&&(e.hasAttribute("data-remove")?(m.splice(t,1),Y("Товар убран из корзины")):m[t].quantity=Math.max(1,m[t].quantity+Number(e.dataset.delta)),me(),E(),e.hasAttribute("data-remove")&&(h.querySelectorAll("[data-remove]")[t]||h.querySelector("[data-remove]")||k).focus({preventScroll:!0}))}function ge(e){location.hash!==e&&(location.hash=e)}document.addEventListener("click",e=>{const t=e.target.closest('a[href^="#/"]');if(t){l.open&&l.contains(t)&&l.close(),t.getAttribute("href")===i.hash&&(e.preventDefault(),window.scrollTo(0,0));return}const a=e.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))$=$==="black"?"light":"black",R("theme",$),te();else if(a.hasAttribute("data-favorite"))je(a.dataset.favorite);else if(a.hasAttribute("data-quick"))Oe(g.get(a.dataset.quick));else if(a.hasAttribute("data-open-search"))Ne();else if(a.hasAttribute("data-close-notice"))S();else if(a.hasAttribute("data-close-dialog"))l.close();else if(a.hasAttribute("data-share"))Ie();else if(a.hasAttribute("data-sticky-buy"))h.querySelector(".purchase").requestSubmit();else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))Re(a);else if(a.hasAttribute("data-slide"))B(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");B(s,(L.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",e=>{const t=e.target;t.id==="sort-order"?ge(M({...i,sort:t.value})):t.matches('[data-purchase] input[type="radio"]')&&He(t)});document.addEventListener("keydown",e=>{if(!e.target.classList.contains("gallery-track"))return;const t=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!t)return;e.preventDefault();const a=e.target.closest("[data-gallery]");B(a,(L.get(a.dataset.gallery)||0)+t)});document.addEventListener("submit",e=>{const t=e.target;if(t.id==="search-form"){e.preventDefault();const a=t.elements.q,s=a.value.trim();if(!s){a.value="",a.reportValidity();return}l.close(),ge(M({search:s}))}else t.hasAttribute("data-purchase")&&(e.preventDefault(),Be(t))});l.addEventListener("click",e=>{if(e.target!==l)return;const{top:t,right:a,bottom:s,left:o}=l.getBoundingClientRect();(e.clientY<t||e.clientY>s||e.clientX<o||e.clientX>a)&&l.close()});window.addEventListener("hashchange",()=>{const e=i,t=document.activeElement;S(),K.set(e.hash,window.scrollY),l.open&&l.close(),i=ee(),i.page==="product"&&Object.hasOwn(u,e.page)&&(q=e),E(e.page==="catalog"&&i.page==="catalog"?"catalog":"page");const a=e.page==="product"&&i.hash===q.hash&&K.get(i.hash)||0;let s=k;e.page==="catalog"&&i.page==="catalog"&&t.id==="sort-order"&&(s=h.querySelector("#sort-order")),s.focus({preventScroll:!0}),window.scrollTo(0,a)});window.addEventListener("resize",W);
