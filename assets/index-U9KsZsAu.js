(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const G={leggings:"Легинсы",outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья"};function h(t,e,...a){return{name:t,hex:e,photos:a}}const x=[{id:"kurtka-so-stoykoy",name:"Куртка с воротником-стойкой",category:"outerwear",price:null,sizes:[],colors:[h("Бежевый","#b6b09b","brief-jacket-flat","brief-jacket-fit")]},{id:"chernyy-trikotazhnyy-komplekt",name:"Чёрный трикотажный комплект",category:"knit",price:null,sizes:[],colors:[h("Чёрный","#222222","brief-set-flat","brief-set-fit")],modelMeasurements:{height:167,bust:88,waist:68,hips:96}},{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[h("Молочный","#e3d8c6","outerwear-1","outerwear-2"),h("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[h("Шоколадный","#5a3d32","bags-1","bags-2"),h("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[h("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[h("Серый","#91908d","knit-1","knit-2"),h("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[h("Мокко","#57433b","dresses-1","dresses-2"),h("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[h("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[h("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[h("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[h("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],g=new Map(x.map(t=>[t.id,t])),p=document.querySelector("#app"),c=document.querySelector("#dialog"),f=document.querySelector("#notice"),T=document.querySelector("#notice-status"),gt=document.querySelector('[name="theme-color"]'),m={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},Y=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],mt={grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>'};function l(t){return`<svg class="icon icon--${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${mt[t]}</svg>`}function b(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const ft=new Intl.NumberFormat("ru-RU"),$=t=>t===null?"Цена уточняется":`${ft.format(t)} ₽`;function O(t,e){try{return JSON.parse(localStorage.getItem(`store:${t}`))??e}catch{return e}}function M(t,e){try{localStorage.setItem(`store:${t}`,JSON.stringify(e))}catch{}}const F=O("favorites",[]),y=new Set(Array.isArray(F)?F.filter(t=>g.has(t)):[]),U=O("cart",[]);let d=Array.isArray(U)?U.filter(bt):[];const P=new Map,W=new Map,A=new Map,Z=O("theme","light");let k=Z==="black"||Z==="dark"?"black":"light",q={page:"catalog",hash:m.catalog},n=J(),H,E,S;X();history.scrollRestoration="manual";j("page");function bt(t){const e=t&&g.get(t.id);return!!(e&&e.price!==null&&e.colors[t.color]&&(e.sizes.length?e.sizes.includes(t.size):t.size===null)&&Number.isInteger(t.quantity)&&t.quantity>0)}function J(){const t=!location.hash||location.hash==="#/"?m.catalog:location.hash,[e,a]=t.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(e),r=o?"product":Object.keys(m).find(v=>m[v].slice(1)===e)||"missing",i=s.get("sort"),u=s.get("category");return{hash:t,page:r,product:o&&g.get(o[1]),sort:["asc","desc"].includes(i)?i:"",category:Object.hasOwn(G,u)?u:""}}function K({sort:t="",category:e=""}={}){const a=new URLSearchParams;return t&&a.set("sort",t),e&&a.set("category",e),m.catalog+(a.size?`?${a}`:"")}function z(t){return`#/product/${t.id}`}function X(){document.documentElement.dataset.theme=k,gt.content=k==="black"?"#000000":"#ffffff",p.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",Q())}function Q(){return k==="black"?"Включить белую тему":"Включить чёрную тему"}function _(){return d.reduce((t,e)=>t+e.quantity,0)}function tt(t){const e=n.page==="product"?q.page:n.page;return`<nav class="nav nav--${t}" aria-label="Разделы магазина">
    ${Y.map(([a,s,o])=>{const r=a==="cart"?_():0,i=a===e;return`<a href="${m[a]}" ${i?'aria-current="page"':""}>
        <span class="nav-icon">${l(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function yt(){return`<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${m.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${tt("desktop")}
      ${vt()}
    </div>
  </header>`}function $t(){return`<div class="mobile-dock">${tt("mobile")}</div>`}function vt(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${Q()}">
    ${l("theme-star")}${l("theme-moon")}
  </button>`}function I(t){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${t}</h1></div>`}function kt(){const t=x.filter(a=>!n.category||a.category===n.category),e=n.sort==="asc"?1:-1;return n.sort?t.sort((a,s)=>a.price===null||s.price===null?+(a.price===null)-+(s.price===null):e*(a.price-s.price)):t}function wt(){const t=kt(),e=g.get("chernyy-trikotazhnyy-komplekt"),a=[["","Все вещи"],...Object.entries(G).filter(([s])=>x.some(o=>o.category===s))];return`<div class="shell content-shell catalog-shell">
    <h1 class="sr-only" id="page-title" tabindex="-1">Каталог</h1>
    ${!n.category&&e?`<a class="catalog-feature" href="${z(e)}">
      <img src="/adilial/images/catalog-graphite-look.webp"
        alt="Тёмно-графитовый комплект на модели" width="853" height="1280" decoding="async">
    </a>`:""}
    <nav class="catalog-categories" aria-label="Категории товаров">
      ${a.map(([s,o])=>`<a href="${K({...n,category:s})}"${s===n.category?' aria-current="page"':""}>${o}</a>`).join("")}
    </nav>
    <div class="catalog-tools">
      <span class="catalog-count">${qt(t.length)}</span>
      <label class="sort"><span class="sr-only">Сортировка</span>
        <select id="sort-order">
          ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([s,o])=>`<option value="${s}" ${s===n.sort?"selected":""}>${o}</option>`).join("")}
        </select>${l("down")}
      </label>
    </div>
    ${t.length?et(t):L("grid","В этой категории пока нет товаров","","Все вещи",m.catalog)}
  </div>`}function qt(t){const e=new Intl.PluralRules("ru").select(t);return`${t} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[e]}`}function L(t,e,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${l(t)}</span>
    <h2>${e}</h2>${a?`<p>${a}</p>`:""}
    ${s?`<a class="button button--primary" href="${o}">${s}</a>`:""}
  </section>`}function et(t){return`<div class="product-grid">${t.map(St).join("")}</div>`}function C(t,e,a=!0,s=!1){return`<img ${t.endsWith("-flat")?'class="photo--contained" ':""}src="/adilial/images/${t}.webp" alt="${b(e)}" width="${s?750:540}" height="${s?900:660}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function at(t,e,a=0){const s=e==="card",o=t.colors[a].photos,r=`${t.name}, ${t.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${e}" data-gallery="${e}:${t.id}:${a}">
    <div class="gallery-track" ${o.length>1?'tabindex="0"':""} aria-label="${b(`Фото: ${t.name}`)}">
      ${o.map((i,u)=>{const v=C(i,`${r}, фото ${u+1}`,s||u>0,!s);return s?`<a class="gallery-shot" href="${z(t)}" tabindex="-1">${v}</a>`:`<div class="gallery-shot">${v}</div>`}).join("")}
    </div>
    ${!s&&o.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${o.map((i,u)=>`<button type="button" data-slide="${u}" aria-label="Фото ${u+1}" aria-pressed="${u===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!s&&o.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${l("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${l("next")}</button>`:""}
  </div>`}function B(t,e=""){const a=y.has(t.id);return`<button class="icon-button favorite-button ${e}" data-favorite="${t.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${t.name}">${l("heart")}</button>`}function st(t){return`<span class="product-size">${b(t)}</span>`}function St(t){return`<article class="product-card">
    <div class="card-media">
      ${at(t,"card")}
      ${B(t,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${t.id}" aria-label="Выбрать вариант: ${t.name}">${l("bag")}</button>
    </div>
    <a class="card-content" href="${z(t)}" aria-label="${b(t.name)}">
      <h2>${t.name}</h2>
      <p class="card-price">${$(t.price)}</p>
    </a>
  </article>`}function zt(){const t=x.filter(e=>y.has(e.id));return`<div class="shell content-shell">
    ${I("Избранное")}
    ${t.length?et(t):L("heart","В избранном пока ничего нет")}
  </div>`}function At(t){return{size:t.sizes.length===1?t.sizes[0]:null,color:0}}function R(t){return P.has(t.id)||P.set(t.id,At(t)),P.get(t.id)}function xt(t,e){return t.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${t.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===e.size?"checked":""}>${st(a)}</label>`).join("")}</div>
  </fieldset>`:""}function Mt(){return`${l("bag")} В корзину`}function Lt(t){const e=t.category==="leggings";return`<details class="specs size-guide">
    <summary>Размерная сетка${l("down")}</summary>
    ${e?`<div class="size-guide-content">
      <p>Пример таблицы замеров джинсов</p>
      <div class="measurement-diagram" aria-hidden="true">
        <span class="jeans-shape"></span><span class="measure-waist">A</span><span class="measure-hip">B</span><span class="measure-length">C</span>
      </div>
      <table>
        <caption class="sr-only">Пример размерной сетки джинсов, значения в сантиметрах</caption>
        <thead><tr><th scope="col">Размер</th>${t.sizes.map(a=>`<th scope="col">${b(a)}</th>`).join("")}</tr></thead>
        <tbody>${["A — пояс","B — бёдра","C — длина"].map(a=>`<tr><th scope="row">${a}</th>${t.sizes.map(()=>"<td>—</td>").join("")}</tr>`).join("")}</tbody>
      </table>
    </div>`:""}
    <p class="purchase-note">Точные замеры уточняются.</p>
  </details>`}function Ct(t){const e=R(t),a=t.price!==null&&t.sizes.length>0,s=Y.find(([i])=>i===q.page)[1],o=t.modelMeasurements,r=[["Артикул",t.article],["Рост модели",o&&`${o.height} см`],["Грудь, талия, бёдра",o&&`${o.bust}–${o.waist}–${o.hips} см`],["Материал",t.material],["Крой",t.fit],["Габариты",t.dimensions]].filter(([,i])=>i);return`<div class="shell detail">
    <div class="detail-tools">
      <a class="back-link" href="${b(q.hash)}">${l("back")} ${s}</a>
    </div>
    <div class="detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${at(t,"detail")}</div>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${l("share")}</button>
          ${B(t)}
        </div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${t.name}</h1>
        <p class="detail-price">${$(t.price)}</p>
        ${a?`<form class="purchase" data-purchase="${t.id}">
          ${xt(t,e)}
          <button type="submit" class="button button--primary detail-buy">${Mt()}</button>
        </form>`:`<p class="purchase-note">${ot(t)}</p>`}
        <details class="specs">
          <summary>Характеристики${l("down")}</summary>
          ${r.length?`<dl>${r.map(([i,u])=>`<div><dt>${i}</dt><dd>${u}</dd></div>`).join("")}</dl>`:'<p class="purchase-note">Характеристики уточняются.</p>'}
        </details>
        ${Lt(t)}
      </section>
    </div>
  </div>`}function jt(){const t=d.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${d.map((e,a)=>{const s=g.get(e.id),o=s.colors[e.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${z(s)}">${C(o.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}${e.size?`, размер ${e.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${z(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${V(s,e.size).map(r=>`<li>${r}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${$(s.price*e.quantity)}</strong>
            ${e.quantity>1?`<span>${$(s.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${e.quantity===1?"disabled":""}>${l("minus")}</button>
              <span>${e.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${l("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${B(s)}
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
  </div>`:L("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",m.catalog);return`<div class="shell content-shell">
    ${I("Корзина")}
    ${t}
  </div>`}function Pt(){return`<div class="shell content-shell">${I("Страница не найдена")}${L("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",m.catalog)}</div>`}function j(t=""){const e={catalog:wt,favorites:zt,cart:jt},a=n.page==="product"&&n.product?Ct(n.product):(e[n.page]||Pt)(),s=document.activeElement,o=!t&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;if(document.body.dataset.page=n.page,p.innerHTML=`${yt()}<main id="main-content" data-entrance="${t}">${a}</main>${$t()}`,S=document.querySelector("#page-title"),document.title=`${S.textContent.trim()} — Adilial`,Et(p),ht(),o){const r=[...p.querySelectorAll(`[data-quantity="${o[0]}"]:not(:disabled)`)];(r.find(i=>i.dataset.delta===o[1])||r[0])?.focus({preventScroll:!0})}}function Et(t){t.querySelectorAll("[data-gallery]").forEach(e=>{const a=e.querySelector(".gallery-track"),s=e.dataset.gallery,o=[...e.querySelectorAll("[data-slide]")],r=A.get(s)||0;a.scrollLeft=a.clientWidth*r,i(r),a.addEventListener("scroll",()=>{const u=Math.round(a.scrollLeft/(a.clientWidth||1));A.set(s,u),i(u)},{passive:!0});function i(u){o.forEach((v,pt)=>v.setAttribute("aria-pressed",String(pt===u))),e.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",u<=0),e.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",u>=o.length-1)}})}function N(t,e){const a=t.querySelector(".gallery-track"),s=Math.max(0,Math.min(e,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Nt(t){if(y.has(t)?y.delete(t):y.add(t),M("favorites",[...y]),n.page==="favorites"){const a=[...p.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===t);j();const s=p.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||S).focus({preventScroll:!0})}else p.querySelectorAll(`[data-favorite="${t}"]`).forEach(e=>{const a=y.has(t);e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${g.get(t).name}`)});y.has(t)?rt(g.get(t),"favorites"):D("Убрано из избранного")}function ot(t){return t.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function Tt(t){const e=t.sizes.length&&t.price!==null;c.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
    </div>
    ${e?`<div class="size-list" aria-label="Выберите размер">
      ${t.sizes.map(a=>`<button class="product-size quick-size" type="button" data-quick-size="${b(a)}" data-product="${t.id}" aria-label="Добавить размер ${b(a)} в корзину">${b(a)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${ot(t)}</p>`}
  </div>`,c.showModal()}function D(t){nt(`${l("check")}<span>${t}</span>`,t)}function V(t,e){return[e&&`Размер: ${st(e)}`,t.article&&`Артикул: ${t.article}`].filter(Boolean)}function rt(t,e,a){const s=e==="cart",o=s?"Товар добавлен в корзину":"Товар добавлен в избранное",r=t.colors[a?.color??0],i=V(t,a?.size);nt(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${l("close")}</button>
    </div>
    <div class="notice-item">
      ${C(r.photos[0],"",!1)}
      <div>
        <p>${t.name}</p>
        <ul>${i.map(u=>`<li>${u}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${m[e]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${t.name}`,!0)}function nt(t,e,a=!1){w(),E=document.activeElement,f.classList.toggle("notice--product",a),f.innerHTML=t,f.hidden=!1,f.classList.add("is-visible"),T.textContent=e,H=setTimeout(a?it:w,a?3e3:2300)}function it(){f.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&f.matches(":hover")?H=setTimeout(it,1e3):w()}function w(){clearTimeout(H),f.contains(document.activeElement)&&E?.isConnected&&E.focus({preventScroll:!0}),f.hidden=!0,f.classList.remove("is-visible"),f.textContent="",T.textContent=""}function lt(){M("cart",d);const t=_();document.querySelectorAll(".nav-count").forEach(e=>{e.textContent=t,e.hidden=t===0}),document.querySelectorAll(".cart-count-text").forEach(e=>{e.textContent=t?`, товаров: ${t}`:""})}function Ot(t){const e=g.get(t.dataset.purchase),a=R(e);if(!a.size){const s=t.querySelector('[data-option-group="size"]');s.querySelector(".option-error")?.remove();const o=document.createElement("p");o.className="option-error",o.setAttribute("role","alert"),o.textContent="Выберите размер",s.append(o),s.querySelector("input").focus({preventScroll:!0}),s.scrollIntoView({block:"center"});return}ct(e,a)}function ct(t,e){if(t.price===null||!t.sizes.includes(e.size))return;const a=d.find(s=>s.id===t.id&&s.color===e.color&&s.size===e.size);a?a.quantity+=1:d.push({id:t.id,...e,quantity:1}),lt(),c.open&&c.close(),rt(t,"cart",e)}function Ht(t){const e=t.closest("[data-purchase]");R(g.get(e.dataset.purchase)).size=t.value,t.closest("fieldset").querySelector(".option-error")?.remove()}async function It(){const t={title:n.product.name,url:location.href};try{navigator.share?await navigator.share(t):(await navigator.clipboard.writeText(t.url),D("Ссылка скопирована"))}catch(e){if(e.name==="AbortError")return;c.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${b(t.url)}" readonly autofocus></label>`,c.showModal(),c.querySelector("input").select()}}function Bt(t){const e=Number(t.dataset.remove??t.dataset.quantity);d[e]&&(t.hasAttribute("data-remove")?(d.splice(e,1),D("Товар убран из корзины")):d[e].quantity=Math.max(1,d[e].quantity+Number(t.dataset.delta)),lt(),j(),t.hasAttribute("data-remove")?(p.querySelectorAll("[data-remove]")[e]||p.querySelector("[data-remove]")||S).focus({preventScroll:!0}):T.textContent=`Количество: ${d[e].quantity}`)}function ut(){return d.filter(t=>t.selected!==!1)}function dt(t){return t.reduce((e,a)=>e+g.get(a.id).price*a.quantity,0)}function ht(){const t=p.querySelector("[data-cart-select-all]");if(!t)return;const e=ut();t.checked=e.length===d.length,t.indeterminate=e.length>0&&!t.checked,p.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=d[Number(a.dataset.cartSelect)].selected!==!1}),p.querySelector("[data-selected-total]").textContent=$(dt(e)),p.querySelector("[data-open-checkout]").disabled=e.length===0}function Rt(){const t=ut();t.length&&(w(),c.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
  </div>
  <ul class="checkout-items">${t.map(e=>{const a=g.get(e.id),s=a.colors[e.color];return`<li>
      ${C(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${V(a,e.size).join(" · ")}</p>
        <p>${e.quantity} шт. · ${$(a.price*e.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${$(dt(t))}</strong></div>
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
  </div>`,c.showModal())}function Dt(t){location.hash!==t&&(location.hash=t)}document.addEventListener("click",t=>{const e=t.target.closest('a[href^="#/"]');if(e){c.open&&c.contains(e)&&c.close(),e.getAttribute("href")===n.hash&&(t.preventDefault(),window.scrollTo(0,0));return}const a=t.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))k=k==="black"?"light":"black",M("theme",k),X();else if(a.hasAttribute("data-favorite"))Nt(a.dataset.favorite);else if(a.hasAttribute("data-quick"))Tt(g.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size"))ct(g.get(a.dataset.product),{color:0,size:a.dataset.quickSize});else if(a.hasAttribute("data-close-notice"))w();else if(a.hasAttribute("data-open-checkout"))Rt();else if(a.hasAttribute("data-checkout-example"))c.querySelector("[data-checkout-status]").textContent="Здесь откроется чат магазина с составом заказа. Ссылка пока не согласована.";else if(a.hasAttribute("data-close-dialog"))c.close();else if(a.hasAttribute("data-share"))It();else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))Bt(a);else if(a.hasAttribute("data-slide"))N(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");N(s,(A.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",t=>{const e=t.target;if(e.hasAttribute("data-checkout-contact")){const a=e.form.querySelector("input"),s=e.value==="email";a.type=e.value,a.placeholder=s?"name@example.com":"+7 900 000-00-00",a.value="",e.form.querySelector("[data-contact-label]").textContent=s?"Электронная почта":"Телефон"}else e.id==="sort-order"?Dt(K({...n,sort:e.value})):e.hasAttribute("data-cart-select-all")||e.hasAttribute("data-cart-select")?(e.hasAttribute("data-cart-select-all")?d.forEach(a=>{a.selected=e.checked}):d[Number(e.dataset.cartSelect)].selected=e.checked,M("cart",d),ht()):e.matches('[data-purchase] input[type="radio"]')&&Ht(e)});document.addEventListener("keydown",t=>{if(!t.target.classList.contains("gallery-track"))return;const e=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:0;if(!e)return;t.preventDefault();const a=t.target.closest("[data-gallery]");N(a,(A.get(a.dataset.gallery)||0)+e)});document.addEventListener("submit",t=>{const e=t.target;e.hasAttribute("data-purchase")?(t.preventDefault(),Ot(e)):e.hasAttribute("data-checkout-preview")&&(t.preventDefault(),c.querySelector("[data-checkout-status]").textContent="На следующем шаге покупатель переходит к оплате, затем получает уведомление о статусе.")});c.addEventListener("click",t=>{if(t.target!==c)return;const{top:e,right:a,bottom:s,left:o}=c.getBoundingClientRect();(t.clientY<e||t.clientY>s||t.clientX<o||t.clientX>a)&&c.close()});window.addEventListener("hashchange",()=>{const t=n,e=document.activeElement;w(),W.set(t.hash,window.scrollY),c.open&&c.close(),n=J(),n.page==="product"&&Object.hasOwn(m,t.page)&&(q=t),j(t.page==="catalog"&&n.page==="catalog"?"catalog":"page");const a=t.page==="product"&&n.hash===q.hash&&W.get(n.hash)||0;let s=S;t.page==="catalog"&&n.page==="catalog"&&e.id==="sort-order"&&(s=p.querySelector("#sort-order"));const o=p.querySelector(".catalog-categories [aria-current]");e.closest(".catalog-categories")&&o&&(s=o),o?.scrollIntoView({block:"nearest",inline:"nearest"}),s.focus({preventScroll:!0}),window.scrollTo(0,a)});
