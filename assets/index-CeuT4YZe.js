(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const bt={outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья"};function p(t,e,...a){return{name:t,hex:e,photos:a}}const H=[{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[p("Молочный","#e3d8c6","outerwear-1","outerwear-2"),p("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[p("Шоколадный","#5a3d32","bags-1","bags-2"),p("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[p("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[p("Серый","#91908d","knit-1","knit-2"),p("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[p("Мокко","#57433b","dresses-1","dresses-2"),p("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[p("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[p("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[p("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}}],g=new Map(H.map(t=>[t.id,t])),$t=["molochnaya-shuba","zamshevaya-sumka","bordovyy-dzhemper","trikotazhnoe-plate"].map(t=>g.get(t)).filter(Boolean),h=document.querySelector("#app"),l=document.querySelector("#dialog"),f=document.querySelector("#notice"),I=document.querySelector("#notice-status"),yt=document.querySelector('[name="theme-color"]'),u={storefront:"#/",catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},tt=[["storefront","Витрина","storefront"],["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],vt=["Шубы","Сумки","Кардиган","Платья"],wt={storefront:'<path d="M3 9.5h18l-2-5H5l-2 5v1a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0v-1M5 13v6.5h14V13m-9 6.5v-4h4v4"/>',grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/><path class="heart-check" d="m8.6 12 2.3 2.3 4.5-4.5"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',search:'<circle cx="10.9" cy="10.9" r="6.4"/><path d="m15.6 15.6 4.5 4.5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="m3 11 18-7-3 16-6-5-3 3v-6l8-5-10 6z"/>'};function c(t){return`<svg class="icon icon--${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${wt[t]}</svg>`}function v(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const qt=new Intl.NumberFormat("ru-RU"),$=t=>`${qt.format(t)} ₽`;function R(t,e){try{return JSON.parse(localStorage.getItem(`store:${t}`))??e}catch{return e}}function D(t,e){try{localStorage.setItem(`store:${t}`,JSON.stringify(e))}catch{}}const K=R("favorites",[]),b=new Set(Array.isArray(K)?K.filter(t=>g.has(t)):[]),Q=R("cart",[]);let m=Array.isArray(Q)?Q.filter(kt):[];const T=new Map,X=new Map,M=new Map,_=R("theme","light");let y=_==="black"||_==="dark"?"black":"light",q={page:"catalog",hash:u.catalog},i=et(),w,V,N,j,k;at();history.scrollRestoration="manual";E("page");function kt(t){const e=t&&g.get(t.id);return!!(e&&e.colors[t.color]&&(e.sizes.length?e.sizes.includes(t.size):t.size===null)&&Number.isInteger(t.quantity)&&t.quantity>0)}function et(){const t=location.hash||u.storefront,[e,a]=t.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(e),r=o?"product":Object.keys(u).find(d=>u[d].slice(1)===e)||"missing",n=s.get("sort");return{hash:t,page:r,product:o&&g.get(o[1]),colorsBeside:s.get("colors")==="beside",sort:["asc","desc"].includes(n)?n:"",search:(s.get("q")||"").trim().slice(0,100)}}function L({sort:t="",search:e=""}={}){const a=new URLSearchParams;return t&&a.set("sort",t),e&&a.set("q",e),u.catalog+(a.size?`?${a}`:"")}function x(t){return`#/product/${t.id}`}function at(){document.documentElement.dataset.theme=y,yt.content=y==="black"?"#171717":"#ffffff",h.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",st())}function st(){return y==="black"?"Включить белую тему":"Включить чёрную тему"}function F(){return m.reduce((t,e)=>t+e.quantity,0)}function ot(t){const e=i.page==="product"?q.page:i.page;return`<nav class="nav nav--${t}" aria-label="Разделы магазина">
    ${tt.map(([a,s,o])=>{const r=a==="cart"?F():0,n=a===e;return`<a href="${u[a]}" ${n?'aria-current="page"':""}>
        <span class="nav-icon">${c(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function St(){return`<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${u.storefront}" aria-label="Adilial — витрина">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${ot("desktop")}
      <button class="icon-button header-search" type="button" data-open-search aria-label="Поиск">${c("search")}</button>
    </div>
  </header>`}function zt(){return`<div class="mobile-dock">
    ${i.page==="storefront"||i.page==="catalog"?`<div class="mobile-search-row">
      <button class="shell mobile-search-button" type="button" data-open-search>${c("search")} Поиск</button>
    </div>`:""}
    ${ot("mobile")}
  </div>`}function rt(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${st()}">
    ${c("theme-star")}${c("theme-moon")}
  </button>`}function z(t,e=""){return`<div class="page-heading"><div><h1 id="page-title" tabindex="-1">${t}</h1>${e}</div>${rt()}</div>`}function At(){return`<div class="shell content-shell storefront-shell">
    ${z("Зимняя подборка")}
    ${U($t)}
    <div class="storefront-footer"><a class="button button--secondary" href="${u.catalog}">Смотреть все товары</a></div>
  </div>`}function Mt(){const e=i.search.toLocaleLowerCase("ru").replaceAll("ё","е").split(/\s+/).filter(Boolean),a=H.filter(o=>{const r=`${o.name} ${bt[o.category]}`.toLocaleLowerCase("ru").replaceAll("ё","е");return e.every(n=>r.includes(n))}),s=i.sort==="asc"?1:-1;return i.sort?a.sort((o,r)=>s*(o.price-r.price)):a}function xt(){const t=Mt(),e=i.search&&`<p class="search-summary">Поиск: «${v(i.search)}» <a href="${L({...i,search:""})}" class="icon-button" aria-label="Очистить поиск">${c("close")}</a></p>`;return`<div class="shell content-shell catalog-shell">
    ${z("Каталог",e||"")}
    <div class="catalog-tools">
      <span class="catalog-count">${Lt(t.length)}</span>
      <label class="sort"><span class="sr-only">Сортировка</span>
        <select id="sort-order">
          ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===i.sort?"selected":""}>${s}</option>`).join("")}
        </select>${c("down")}
      </label>
    </div>
    ${t.length?U(t):P("search","Ничего не нашли","Попробуйте изменить запрос или сбросить поиск.","Сбросить поиск",u.catalog)}
  </div>`}function Lt(t){const e=new Intl.PluralRules("ru").select(t);return`${t} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[e]}`}function P(t,e,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${c(t)}</span>
    <h2>${e}</h2><p>${a}</p>
    <a class="button button--primary" href="${o}">${s}</a>
  </section>`}function U(t){return`<div class="product-grid">${t.map(Pt).join("")}</div>`}function C(t,e,a=!0,s=!1){return`<img src="/adilial/images/${t}.webp" alt="${v(e)}" width="${s?750:540}" height="${s?900:660}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function Z(t,e,a=0){const s=t.colors[a].photos,o=e==="card",r=`${t.name}, ${t.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${e}" data-gallery="${e}:${t.id}:${a}">
    <div class="gallery-track" ${s.length>1?'tabindex="0"':""} aria-label="${v(`Фото: ${t.name}`)}">
      ${s.map((n,d)=>{const A=C(n,`${r}, фото ${d+1}`,o||d>0,!o);return o?`<a class="gallery-shot" href="${x(t)}" tabindex="-1">${A}</a>`:`<div class="gallery-shot">${A}</div>`}).join("")}
    </div>
    ${s.length>1?`<div class="gallery-dots" aria-label="Ракурсы">
      ${s.map((n,d)=>`<button type="button" data-slide="${d}" aria-label="Фото ${d+1}" aria-pressed="${d===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!o&&s.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${c("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${c("next")}</button>`:""}
  </div>`}function W(t,e=""){const a=b.has(t.id);return`<button class="icon-button favorite-button ${e}" data-favorite="${t.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${t.name}">${c("heart")}</button>`}function Pt(t){return`<article class="product-card">
    <div class="card-media">
      ${Z(t,"card")}
      ${W(t,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${t.id}" aria-label="Выбрать вариант: ${t.name}">${c("bag")}</button>
    </div>
    <div class="card-content">
      <h2><a href="${x(t)}">${t.name}</a></h2>
      <p class="card-price">${$(t.price)}</p>
      ${t.sizes.length?`<p class="card-sizes" aria-label="Размеры">${t.sizes.map(e=>`<span>${e}</span>`).join("")}</p>`:""}
      <p class="card-colors"><span>Цвет</span>${t.colors.map(e=>`<span title="${e.name}" class="swatch swatch--static" style="--swatch:${e.hex}"><span class="sr-only">${e.name}</span></span>`).join("")}</p>
    </div>
  </article>`}function Ct(){const t=H.filter(e=>b.has(e.id));return`<div class="shell content-shell">
    ${z("Избранное")}
    ${t.length?U(t):P("heart","В избранном пока пусто","Нажмите на сердечко, чтобы сохранить понравившуюся вещь.","Перейти к товарам",u.catalog)}
  </div>`}function nt(t){return{size:t.sizes.length===1?t.sizes[0]:null,color:t.colors.length===1?0:null}}function Y(t){return T.has(t.id)||T.set(t.id,nt(t)),T.get(t.id)}function it(t,e){return t.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${t.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===e.size?"checked":""}><span>${a}</span></label>`).join("")}</div>
  </fieldset>`:""}function ct(t,e){return`<fieldset class="options color-options" data-option-group="color">
    <legend>Цвет${e.color!==null?`<span class="selected-color"> · ${t.colors[e.color].name}</span>`:'<span class="selected-color"></span>'}</legend>
    <div class="color-list">${t.colors.map((a,s)=>`<label class="color-option" title="${a.name}"><input class="sr-only" type="radio" name="color" value="${s}" aria-label="${a.name}" ${s===e.color?"checked":""}><span class="swatch" style="--swatch:${a.hex}"></span></label>`).join("")}</div>
  </fieldset>`}function O(){return`${c("bag")} В корзину`}function Et(t){const e=Y(t),a=tt.find(([r])=>r===q.page)[1],s=t.model,o=[["Артикул",t.article],["Рост модели",s?.height&&`${s.height} см`],["Грудь, талия, бёдра",s?.measurements&&`${s.measurements} см`],["Размер на модели",s?.size],["Материал",t.material],["Крой",t.fit],["Габариты",t.dimensions]].filter(([,r])=>r);return`<div class="shell detail">
    <div class="detail-tools">
      <a class="back-link" href="${v(q.hash)}">${c("back")} ${a}</a>
      ${rt()}
    </div>
    <div class="detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${Z(t,"detail",e.color??0)}</div>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${c("share")}</button>
          ${W(t)}
        </div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${t.name}</h1>
        <p class="detail-price">${$(t.price)}</p>
        <form class="purchase" data-purchase="${t.id}">
          ${it(t,e)}
          <div class="purchase-options${i.colorsBeside?" purchase-options--beside":""}">
            <button type="submit" class="button button--primary detail-buy">${O()}</button>
            ${ct(t,e)}
          </div>
        </form>
        <p class="detail-description">${t.description}</p>
        <details class="specs" open>
          <summary>Характеристики${c("down")}</summary>
          <dl>${o.map(([r,n])=>`<div><dt>${r}</dt><dd>${n}</dd></div>`).join("")}</dl>
        </details>
      </section>
    </div>
    <div class="sticky-purchase" hidden><div class="shell"><button type="button" class="button button--primary" data-sticky-buy>${O()}</button></div></div>
  </div>`}function Tt(){const t=m.reduce((s,o)=>s+g.get(o.id).price*o.quantity,0),e=F(),a=m.length?`<div class="cart-layout">
    <ul class="cart-list">${m.map((s,o)=>{const r=g.get(s.id),n=r.colors[s.color];return`<li class="cart-item">
        <a class="cart-photo" href="${x(r)}">${C(n.photos[0],r.name)}</a>
        <div class="cart-item-info">
          <h2><a href="${x(r)}">${r.name}</a></h2>
          <ul class="cart-variant">${dt(r,n,s.size).map(d=>`<li>${d}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${$(r.price*s.quantity)}</strong>
            ${s.quantity>1?`<span>${$(r.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${o}" data-delta="-1" aria-label="Уменьшить количество" ${s.quantity===1?"disabled":""}>${c("minus")}</button>
              <span>${s.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${o}" data-delta="1" aria-label="Увеличить количество">${c("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${W(r)}
              <button class="icon-button" type="button" data-remove="${o}" aria-label="Убрать из корзины: ${r.name}">${c("trash")}</button>
            </div>
          </div>
        </div>
      </li>`}).join("")}</ul>
    <aside class="cart-total" aria-label="Итого">
      <div><strong>Итого</strong><strong>${$(t)}</strong></div>
      <a class="button button--secondary" href="${u.catalog}">Продолжить покупки</a>
    </aside>
  </div>`:P("bag","Корзина пуста","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",u.catalog);return`<div class="shell content-shell">
    ${z(e?`Корзина (${e})`:"Корзина")}
    ${a}
    <aside class="cart-telegram" aria-label="Telegram">
      ${c("telegram")}
      <div><p>Магазин в Telegram</p><p class="cart-telegram-note">Ссылка появится позже</p></div>
    </aside>
  </div>`}function jt(){return`<div class="shell content-shell">${z("Страница не найдена")}${P("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",u.catalog)}</div>`}function E(t=""){const e={storefront:At,catalog:xt,favorites:Ct,cart:Tt},a=i.page==="product"&&i.product?Et(i.product):(e[i.page]||jt)(),s=document.activeElement,o=!t&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;if(document.body.dataset.page=i.page,h.innerHTML=`${St()}<main id="main-content" data-entrance="${t}">${a}</main>${zt()}`,k=document.querySelector("#page-title"),document.title=`${k.textContent.trim()} — Adilial`,lt(h),G(),o){const r=[...h.querySelectorAll(`[data-quantity="${o[0]}"]:not(:disabled)`)];(r.find(n=>n.dataset.delta===o[1])||r[0])?.focus({preventScroll:!0})}}function lt(t){t.querySelectorAll("[data-gallery]").forEach(e=>{const a=e.querySelector(".gallery-track"),s=e.dataset.gallery,o=[...e.querySelectorAll("[data-slide]")],r=M.get(s)||0;a.scrollLeft=a.clientWidth*r,n(r),a.addEventListener("scroll",()=>{const d=Math.round(a.scrollLeft/(a.clientWidth||1));M.set(s,d),n(d)},{passive:!0});function n(d){o.forEach((A,ft)=>A.setAttribute("aria-pressed",String(ft===d))),e.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",d<=0),e.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",d>=o.length-1)}})}function B(t,e){const a=t.querySelector(".gallery-track"),s=Math.max(0,Math.min(e,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function G(){j?.disconnect();const t=h.querySelector(".detail-buy"),e=h.querySelector(".sticky-purchase");if(!t||!e)return;if(matchMedia("(max-width: 800px)").matches){e.hidden=!1;return}const a=h.querySelector(".mobile-dock"),s=Math.round(a.getBoundingClientRect().height);j=new IntersectionObserver(([o])=>{const r=o.isIntersecting&&o.intersectionRatio>=.96;e.hidden=r},{rootMargin:`0px 0px -${s+8}px 0px`,threshold:[0,.96,1]}),j.observe(t)}function Nt(t){if(b.has(t)?b.delete(t):b.add(t),D("favorites",[...b]),i.page==="favorites"){const a=[...h.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===t);E();const s=h.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||k).focus({preventScroll:!0})}else h.querySelectorAll(`[data-favorite="${t}"]`).forEach(e=>{const a=b.has(t);e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${g.get(t).name}`)});b.has(t)?ut(g.get(t),"favorites"):J("Убрано из избранного")}function Ot(){const t=!matchMedia("(pointer: coarse)").matches;l.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поиск</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
    <form class="search-form" id="search-form" role="search">
      <label class="sr-only" for="search-term">Название товара или категории</label>
      <input id="search-term" type="search" name="q" value="${v(i.search)}" placeholder="Например, шуба" maxlength="100" required ${t?"autofocus":""}>
      <button class="button button--primary" type="submit">Найти</button>
    </form>
    <div class="search-suggestions">
      <p>Быстрый поиск</p>
      <ul>${vt.map(e=>`<li><a href="${L({search:e})}">${e}</a></li>`).join("")}</ul>
    </div>`,l.showModal()}function Bt(t){w=nt(t),l.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Детали покупки</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
    <div class="quick-summary">${C(t.colors[0].photos[0],t.name)}<div><p>${t.name}</p><strong>${$(t.price)}</strong></div></div>
    <form class="purchase quick-purchase" data-purchase="${t.id}">
      ${it(t,w)}${ct(t,w)}
      <button type="submit" class="button button--primary">${O()}</button>
    </form>`,l.showModal()}function J(t){ht(`${c("check")}<span>${t}</span>`,t)}function dt(t,e,a){return[a&&`Размер: ${a}`,`Цвет: ${e.name}`,`Артикул: ${t.article}`].filter(Boolean)}function ut(t,e,a){const s=e==="cart",o=s?"Товар добавлен в корзину":"Товар добавлен в избранное",r=t.colors[a?.color??0],n=dt(t,r,a?.size);ht(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${c("close")}</button>
    </div>
    <div class="notice-item">
      ${C(r.photos[0],"",!1)}
      <div>
        <p>${t.name}</p>
        <ul>${n.map(d=>`<li>${d}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${u[e]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${t.name}`,!0)}function ht(t,e,a=!1){S(),N=document.activeElement,f.classList.toggle("notice--product",a),f.innerHTML=t,f.hidden=!1,f.classList.add("is-visible"),I.textContent=e,V=setTimeout(a?pt:S,a?7e3:2300)}function pt(){f.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&f.matches(":hover")?V=setTimeout(pt,1e3):S()}function S(){clearTimeout(V),f.contains(document.activeElement)&&N?.isConnected&&N.focus({preventScroll:!0}),f.hidden=!0,f.classList.remove("is-visible"),f.textContent="",I.textContent=""}function mt(){D("cart",m);const t=F();document.querySelectorAll(".nav-count").forEach(e=>{e.textContent=t,e.hidden=t===0}),document.querySelectorAll(".cart-count-text").forEach(e=>{e.textContent=t?`, товаров: ${t}`:""})}function Ht(t){const e=g.get(t.dataset.purchase),a=l.contains(t)?w:Y(e),s=e.sizes.length&&!a.size?"size":a.color===null?"color":null;if(s){const r=t.querySelector(`[data-option-group="${s}"]`);r.querySelector(".option-error")?.remove();const n=document.createElement("p");n.className="option-error",n.setAttribute("role","alert"),n.textContent=s==="size"?"Выберите размер":"Выберите цвет",r.append(n),r.querySelector("input").focus({preventScroll:!0}),r.scrollIntoView({block:"center"});return}const o=m.find(r=>r.id===e.id&&r.color===a.color&&r.size===a.size);o?o.quantity+=1:m.push({id:e.id,...a,quantity:1}),mt(),l.open&&l.close(),ut(e,"cart",a)}function It(t){const e=t.closest("[data-purchase]"),a=l.contains(e),s=g.get(e.dataset.purchase),o=a?w:Y(s);if(o[t.name]=t.name==="color"?Number(t.value):t.value,t.closest("fieldset").querySelector(".option-error")?.remove(),t.name!=="color")return;const r=s.colors[o.color];if(e.querySelector(".selected-color").textContent=` · ${r.name}`,a){l.querySelector(".quick-summary img").src=`/adilial/images/${r.photos[0]}.webp`;return}const n=document.querySelector("#detail-media");n.innerHTML=Z(s,"detail",o.color),n.firstElementChild.classList.add("gallery--changed"),lt(n),G()}async function Rt(){const t={title:i.product.name,url:location.href};try{navigator.share?await navigator.share(t):(await navigator.clipboard.writeText(t.url),J("Ссылка скопирована"))}catch(e){if(e.name==="AbortError")return;l.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${v(t.url)}" readonly autofocus></label>`,l.showModal(),l.querySelector("input").select()}}function Dt(t){const e=Number(t.dataset.remove??t.dataset.quantity);m[e]&&(t.hasAttribute("data-remove")?(m.splice(e,1),J("Товар убран из корзины")):m[e].quantity=Math.max(1,m[e].quantity+Number(t.dataset.delta)),mt(),E(),t.hasAttribute("data-remove")?(h.querySelectorAll("[data-remove]")[e]||h.querySelector("[data-remove]")||k).focus({preventScroll:!0}):I.textContent=`Количество: ${m[e].quantity}`)}function gt(t){location.hash!==t&&(location.hash=t)}document.addEventListener("click",t=>{const e=t.target.closest('a[href^="#/"]');if(e){l.open&&l.contains(e)&&l.close(),e.getAttribute("href")===i.hash&&(t.preventDefault(),window.scrollTo(0,0));return}const a=t.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))y=y==="black"?"light":"black",D("theme",y),at();else if(a.hasAttribute("data-favorite"))Nt(a.dataset.favorite);else if(a.hasAttribute("data-quick"))Bt(g.get(a.dataset.quick));else if(a.hasAttribute("data-open-search"))Ot();else if(a.hasAttribute("data-close-notice"))S();else if(a.hasAttribute("data-close-dialog"))l.close();else if(a.hasAttribute("data-share"))Rt();else if(a.hasAttribute("data-sticky-buy"))h.querySelector(".purchase").requestSubmit();else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))Dt(a);else if(a.hasAttribute("data-slide"))B(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");B(s,(M.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",t=>{const e=t.target;e.id==="sort-order"?gt(L({...i,sort:e.value})):e.matches('[data-purchase] input[type="radio"]')&&It(e)});document.addEventListener("keydown",t=>{if(!t.target.classList.contains("gallery-track"))return;const e=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:0;if(!e)return;t.preventDefault();const a=t.target.closest("[data-gallery]");B(a,(M.get(a.dataset.gallery)||0)+e)});document.addEventListener("submit",t=>{const e=t.target;if(e.id==="search-form"){t.preventDefault();const a=e.elements.q,s=a.value.trim();if(!s){a.value="",a.reportValidity();return}l.close(),gt(L({search:s}))}else e.hasAttribute("data-purchase")&&(t.preventDefault(),Ht(e))});l.addEventListener("click",t=>{if(t.target!==l)return;const{top:e,right:a,bottom:s,left:o}=l.getBoundingClientRect();(t.clientY<e||t.clientY>s||t.clientX<o||t.clientX>a)&&l.close()});window.addEventListener("hashchange",()=>{const t=i,e=document.activeElement;S(),X.set(t.hash,window.scrollY),l.open&&l.close(),i=et(),i.page==="product"&&Object.hasOwn(u,t.page)&&(q=t),E(t.page==="catalog"&&i.page==="catalog"?"catalog":"page");const a=t.page==="product"&&i.hash===q.hash&&X.get(i.hash)||0;let s=k;t.page==="catalog"&&i.page==="catalog"&&e.id==="sort-order"&&(s=h.querySelector("#sort-order")),s.focus({preventScroll:!0}),window.scrollTo(0,a)});window.addEventListener("resize",G);
