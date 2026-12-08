(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const Q={leggings:"Легинсы",outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья"};function p(t,e,...a){return{name:t,hex:e,photos:a}}const P=[{id:"kurtka-so-stoykoy",name:"Куртка с воротником-стойкой",category:"outerwear",price:null,sizes:[],colors:[p("Бежевый","#b6b09b","brief-jacket-flat","brief-jacket-fit")]},{id:"chernyy-trikotazhnyy-komplekt",name:"Чёрный трикотажный комплект",category:"knit",price:null,sizes:[],colors:[p("Чёрный","#222222","brief-set-flat","brief-set-fit")],modelMeasurements:{height:167,bust:88,waist:68,hips:96}},{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[p("Молочный","#e3d8c6","outerwear-1","outerwear-2"),p("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[p("Шоколадный","#5a3d32","bags-1","bags-2"),p("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[p("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[p("Серый","#91908d","knit-1","knit-2"),p("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[p("Мокко","#57433b","dresses-1","dresses-2"),p("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[p("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[p("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[p("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[p("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],m=new Map(P.map(t=>[t.id,t])),h=document.querySelector("#app"),u=document.querySelector("#dialog"),y=document.querySelector("#notice"),B=document.querySelector("#notice-status"),vt=document.querySelector('[name="theme-color"]'),f={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},_=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],kt=[["catalog-graphite-look","chernyy-trikotazhnyy-komplekt","Тёмно-графитовый комплект на модели"],["brief-jacket-fit","kurtka-so-stoykoy","Куртка с воротником-стойкой на модели"],["outerwear-1","molochnaya-shuba","Молочная шуба на модели"]],wt=5500,qt={grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',pause:'<path d="M9 5v14m6-14v14"/>',play:'<path d="m9 5 11 7-11 7Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>'};function c(t){return`<svg class="icon icon--${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${qt[t]}</svg>`}function b(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const St=new Intl.NumberFormat("ru-RU"),w=t=>t===null?"Цена уточняется":`${St.format(t)} ₽`;function D(t,e){try{return JSON.parse(localStorage.getItem(`store:${t}`))??e}catch{return e}}function T(t,e){try{localStorage.setItem(`store:${t}`,JSON.stringify(e))}catch{}}const G=D("favorites",[]),v=new Set(Array.isArray(G)?G.filter(t=>m.has(t)):[]),Y=D("cart",[]);let d=Array.isArray(Y)?Y.filter(zt):[];const F=new Map,J=new Map,E=new Map,K=D("theme","light");let q=K==="black"||K==="dark"?"black":"light",L={page:"catalog",hash:f.catalog},l=tt(),R,H,A=matchMedia("(prefers-reduced-motion: reduce)").matches,I,M;at();history.scrollRestoration="manual";O("page");function zt(t){const e=t&&m.get(t.id);return!!(e&&e.price!==null&&e.colors[t.color]&&(e.sizes.length?e.sizes.includes(t.size):t.size===null)&&Number.isInteger(t.quantity)&&t.quantity>0)}function tt(){const t=!location.hash||location.hash==="#/"?f.catalog:location.hash,[e,a]=t.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(e),r=o?"product":Object.keys(f).find($=>f[$].slice(1)===e)||"missing",n=s.get("sort"),i=s.get("category");return{hash:t,page:r,product:o&&m.get(o[1]),sort:["asc","desc"].includes(n)?n:"",category:Object.hasOwn(Q,i)?i:""}}function et({sort:t="",category:e=""}={}){const a=new URLSearchParams;return t&&a.set("sort",t),e&&a.set("category",e),f.catalog+(a.size?`?${a}`:"")}function x(t){return`#/product/${t.id}`}function at(){document.documentElement.dataset.theme=q,vt.content=q==="black"?"#000000":"#ffffff",h.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",st())}function st(){return q==="black"?"Включить белую тему":"Включить чёрную тему"}function ot(){return d.reduce((t,e)=>t+e.quantity,0)}function rt(t){const e=l.page==="product"?L.page:l.page;return`<nav class="nav nav--${t}" aria-label="Разделы магазина">
    ${_.map(([a,s,o])=>{const r=a==="cart"?ot():0,n=a===e;return`<a href="${f[a]}" ${n?'aria-current="page"':""}>
        <span class="nav-icon">${c(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function At(){return`<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${f.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${rt("desktop")}
      ${Mt()}
    </div>
  </header>`}function Lt(){return`<div class="mobile-dock">${rt("mobile")}</div>`}function Mt(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${st()}">
    ${c("theme-star")}${c("theme-moon")}
  </button>`}function V(t){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${t}</h1></div>`}function xt(){const t=P.filter(a=>!l.category||a.category===l.category),e=l.sort==="asc"?1:-1;return l.sort?t.sort((a,s)=>a.price===null||s.price===null?+(a.price===null)-+(s.price===null):e*(a.price-s.price)):t}function Ct(){const t=xt(),e=[["","Все вещи"],...Object.entries(Q).filter(([a])=>P.some(s=>s.category===a))];return`<div class="shell content-shell catalog-shell">
    <h1 class="sr-only" id="page-title" tabindex="-1">Каталог</h1>
    ${l.category?"":Et()}
    <nav class="catalog-categories" aria-label="Категории товаров">
      ${e.map(([a,s])=>`<a href="${et({...l,category:a})}"${a===l.category?' aria-current="page"':""}>${s}</a>`).join("")}
    </nav>
    <div class="catalog-tools">
      <span class="catalog-count">${Pt(t.length)}</span>
      <label class="sort"><span class="sr-only">Сортировка</span>
        <select id="sort-order">
          ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===l.sort?"selected":""}>${s}</option>`).join("")}
        </select>${c("down")}
      </label>
    </div>
    ${t.length?nt(t):j("grid","В этой категории пока нет товаров","","Все вещи",f.catalog)}
  </div>`}function Et(){return`<section class="catalog-feature" aria-label="Подборка образов" data-gallery="catalog-feature">
    <div class="gallery-track" tabindex="0" aria-label="Фото подборки">
      ${kt.map(([t,e,a])=>`<a class="gallery-shot" draggable="false" href="${x(m.get(e))}">
        <img src="/adilial/images/${t}.webp" alt="${b(a)}" decoding="async" draggable="false">
      </a>`).join("")}
    </div>
    <button class="catalog-feature-play" type="button" data-feature-play></button>
  </section>`}function Pt(t){const e=new Intl.PluralRules("ru").select(t);return`${t} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[e]}`}function j(t,e,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${c(t)}</span>
    <h2>${e}</h2>${a?`<p>${a}</p>`:""}
    ${s?`<a class="button button--primary" href="${o}">${s}</a>`:""}
  </section>`}function nt(t){return`<div class="product-grid">${t.map(Tt).join("")}</div>`}function N(t,e,a=!0,s=!1){return`<img ${t.endsWith("-flat")?'class="photo--contained" ':""}src="/adilial/images/${t}.webp" alt="${b(e)}" width="${s?750:540}" height="${s?900:660}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function it(t,e,a=0){const s=e==="card",o=t.colors[a].photos,r=`${t.name}, ${t.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${e}" data-gallery="${e}:${t.id}:${a}">
    <div class="gallery-track" ${o.length>1?'tabindex="0"':""} aria-label="${b(`Фото: ${t.name}`)}">
      ${o.map((n,i)=>{const $=N(n,`${r}, фото ${i+1}`,s||i>0,!s);return s?`<a class="gallery-shot" href="${x(t)}" tabindex="-1">${$}</a>`:`<div class="gallery-shot">${$}</div>`}).join("")}
    </div>
    ${!s&&o.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${o.map((n,i)=>`<button type="button" data-slide="${i}" aria-label="Фото ${i+1}" aria-pressed="${i===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!s&&o.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${c("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${c("next")}</button>`:""}
  </div>`}function W(t,e=""){const a=v.has(t.id);return`<button class="icon-button favorite-button ${e}" data-favorite="${t.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${t.name}">${c("heart")}</button>`}function lt(t){return`<span class="product-size">${b(t)}</span>`}function Tt(t){return`<article class="product-card">
    <div class="card-media">
      ${it(t,"card")}
      ${W(t,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${t.id}" aria-label="Выбрать вариант: ${t.name}">${c("bag")}</button>
    </div>
    <a class="card-content" href="${x(t)}" aria-label="${b(t.name)}">
      <h2>${t.name}</h2>
      <p class="card-price">${w(t.price)}</p>
    </a>
  </article>`}function jt(){const t=P.filter(e=>v.has(e.id));return`<div class="shell content-shell">
    ${V("Избранное")}
    ${t.length?nt(t):j("heart","В избранном пока ничего нет")}
  </div>`}function Nt(t){return{size:t.sizes.length===1?t.sizes[0]:null,color:0}}function U(t){return F.has(t.id)||F.set(t.id,Nt(t)),F.get(t.id)}function Ot(t,e){return t.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${t.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===e.size?"checked":""}>${lt(a)}</label>`).join("")}</div>
  </fieldset>`:""}function Ft(){return`${c("bag")} В корзину`}function Ht(t){const e=t.category==="leggings";return`<details class="specs size-guide">
    <summary>Размерная сетка${c("down")}</summary>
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
  </details>`}function It(t){const e=U(t),a=t.price!==null&&t.sizes.length>0,s=_.find(([n])=>n===L.page)[1],o=t.modelMeasurements,r=[["Артикул",t.article],["Рост модели",o&&`${o.height} см`],["Грудь, талия, бёдра",o&&`${o.bust}–${o.waist}–${o.hips} см`],["Материал",t.material],["Крой",t.fit],["Габариты",t.dimensions]].filter(([,n])=>n);return`<div class="shell detail">
    <div class="detail-tools">
      <a class="back-link" href="${b(L.hash)}">${c("back")} ${s}</a>
    </div>
    <div class="detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${it(t,"detail")}</div>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${c("share")}</button>
          ${W(t)}
        </div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${t.name}</h1>
        <p class="detail-price">${w(t.price)}</p>
        ${a?`<form class="purchase" data-purchase="${t.id}">
          ${Ot(t,e)}
          <button type="submit" class="button button--primary detail-buy">${Ft()}</button>
        </form>`:`<p class="purchase-note">${ct(t)}</p>`}
        <details class="specs">
          <summary>Характеристики${c("down")}</summary>
          ${r.length?`<dl>${r.map(([n,i])=>`<div><dt>${n}</dt><dd>${i}</dd></div>`).join("")}</dl>`:'<p class="purchase-note">Характеристики уточняются.</p>'}
        </details>
        ${Ht(t)}
      </section>
    </div>
  </div>`}function Bt(){const t=d.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${d.map((e,a)=>{const s=m.get(e.id),o=s.colors[e.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${x(s)}">${N(o.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}${e.size?`, размер ${e.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${x(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${Z(s,e.size).map(r=>`<li>${r}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${w(s.price*e.quantity)}</strong>
            ${e.quantity>1?`<span>${w(s.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${e.quantity===1?"disabled":""}>${c("minus")}</button>
              <span>${e.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${c("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${W(s)}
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
  </div>`:j("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",f.catalog);return`<div class="shell content-shell">
    ${V("Корзина")}
    ${t}
  </div>`}function Dt(){return`<div class="shell content-shell">${V("Страница не найдена")}${j("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",f.catalog)}</div>`}function O(t=""){const e={catalog:Ct,favorites:jt,cart:Bt},a=l.page==="product"&&l.product?It(l.product):(e[l.page]||Dt)(),s=document.activeElement,o=!t&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;if(document.body.dataset.page=l.page,h.innerHTML=`${At()}<main id="main-content" data-entrance="${t}">${a}</main>${Lt()}`,M=document.querySelector("#page-title"),document.title=`${M.textContent.trim()} — Adilial`,Rt(h),Vt(),bt(),o){const r=[...h.querySelectorAll(`[data-quantity="${o[0]}"]:not(:disabled)`)];(r.find(n=>n.dataset.delta===o[1])||r[0])?.focus({preventScroll:!0})}}function Rt(t){t.querySelectorAll("[data-gallery]").forEach(e=>{const a=e.querySelector(".gallery-track"),s=e.dataset.gallery,o=[...e.querySelectorAll("[data-slide]")],r=E.get(s)||0;a.scrollLeft=a.clientWidth*r,n(r),a.addEventListener("scroll",()=>{const i=Math.round(a.scrollLeft/(a.clientWidth||1));E.set(s,i),n(i)},{passive:!0});function n(i){o.forEach(($,z)=>$.setAttribute("aria-pressed",String(z===i))),e.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",i<=0),e.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",i>=o.length-1)}})}function C(t,e){const a=t.querySelector(".gallery-track"),s=Math.max(0,Math.min(e,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Vt(){clearTimeout(H);const t=h.querySelector(".catalog-feature");if(!t)return;const e=t.querySelector(".gallery-track"),a=t.querySelector("[data-feature-play]"),s=matchMedia("(hover: hover)");let o=null,r=!1,n;function i(){clearTimeout(H),!A&&(H=setTimeout(()=>{if(t.getBoundingClientRect().bottom>0&&!document.hidden&&!u.open&&!o&&!t.querySelector(":focus-visible")&&!(s.matches&&e.matches(":hover"))){const k=Math.round(e.scrollLeft/e.clientWidth);C(t,(k+1)%e.children.length)}i()},wt))}function $(){a.setAttribute("aria-label",A?"Запустить автолистание":"Приостановить автолистание"),a.innerHTML=c(A?"play":"pause")}a.addEventListener("click",()=>{A=!A,$(),i()}),e.addEventListener("scroll",i,{passive:!0}),e.addEventListener("pointerdown",g=>{g.pointerType!=="mouse"||g.button!==0||(o={x:g.clientX,left:e.scrollLeft},r=!1)}),e.addEventListener("pointermove",g=>{if(!o)return;const k=o.x-g.clientX;!r&&Math.abs(k)<6||(r||(r=!0,e.setPointerCapture(g.pointerId),clearTimeout(n),e.classList.remove("is-settling"),e.classList.add("is-dragging")),e.scrollLeft=o.left+k)});function z(g){if(o){if(r){const k=o.x-g.clientX,yt=Math.round(o.left/e.clientWidth),$t=Math.abs(k)>=Math.min(64,e.clientWidth*.25)?Math.sign(k):0;e.classList.replace("is-dragging","is-settling"),C(t,yt+$t),n=setTimeout(()=>e.classList.remove("is-settling"),550)}o=null,i()}}e.addEventListener("pointerup",z),e.addEventListener("pointercancel",z),e.addEventListener("pointerleave",g=>{r||z(g)}),e.addEventListener("click",g=>{r&&g.detail>0&&g.preventDefault(),r=!1}),$(),i()}function Wt(t){if(v.has(t)?v.delete(t):v.add(t),T("favorites",[...v]),l.page==="favorites"){const a=[...h.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===t);O();const s=h.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||M).focus({preventScroll:!0})}else h.querySelectorAll(`[data-favorite="${t}"]`).forEach(e=>{const a=v.has(t);e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${m.get(t).name}`)});v.has(t)?ut(m.get(t),"favorites"):X("Убрано из избранного")}function ct(t){return t.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function Ut(t){const e=t.sizes.length&&t.price!==null;u.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button>
    </div>
    ${e?`<div class="size-list" aria-label="Выберите размер">
      ${t.sizes.map(a=>`<button class="product-size quick-size" type="button" data-quick-size="${b(a)}" data-product="${t.id}" aria-label="Добавить размер ${b(a)} в корзину">${b(a)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${ct(t)}</p>`}
  </div>`,u.showModal()}function X(t){dt(`${c("check")}<span>${t}</span>`,t)}function Z(t,e){return[e&&`Размер: ${lt(e)}`,t.article&&`Артикул: ${t.article}`].filter(Boolean)}function ut(t,e,a){const s=e==="cart",o=s?"Товар добавлен в корзину":"Товар добавлен в избранное",r=t.colors[a?.color??0],n=Z(t,a?.size);dt(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${c("close")}</button>
    </div>
    <div class="notice-item">
      ${N(r.photos[0],"",!1)}
      <div>
        <p>${t.name}</p>
        <ul>${n.map(i=>`<li>${i}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${f[e]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${t.name}`,!0)}function dt(t,e,a=!1){S(),I=document.activeElement,y.classList.toggle("notice--product",a),y.innerHTML=t,y.hidden=!1,y.classList.add("is-visible"),B.textContent=e,R=setTimeout(a?ht:S,a?3e3:2300)}function ht(){y.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&y.matches(":hover")?R=setTimeout(ht,1e3):S()}function S(){clearTimeout(R),y.contains(document.activeElement)&&I?.isConnected&&I.focus({preventScroll:!0}),y.hidden=!0,y.classList.remove("is-visible"),y.textContent="",B.textContent=""}function pt(){T("cart",d);const t=ot();document.querySelectorAll(".nav-count").forEach(e=>{e.textContent=t,e.hidden=t===0}),document.querySelectorAll(".cart-count-text").forEach(e=>{e.textContent=t?`, товаров: ${t}`:""})}function Xt(t){const e=m.get(t.dataset.purchase),a=U(e);if(!a.size){const s=t.querySelector('[data-option-group="size"]');s.querySelector(".option-error")?.remove();const o=document.createElement("p");o.className="option-error",o.setAttribute("role","alert"),o.textContent="Выберите размер",s.append(o),s.querySelector("input").focus({preventScroll:!0}),s.scrollIntoView({block:"center"});return}gt(e,a)}function gt(t,e){if(t.price===null||!t.sizes.includes(e.size))return;const a=d.find(s=>s.id===t.id&&s.color===e.color&&s.size===e.size);a?a.quantity+=1:d.push({id:t.id,...e,quantity:1}),pt(),u.open&&u.close(),ut(t,"cart",e)}function Zt(t){const e=t.closest("[data-purchase]");U(m.get(e.dataset.purchase)).size=t.value,t.closest("fieldset").querySelector(".option-error")?.remove()}async function Gt(){const t={title:l.product.name,url:location.href};try{navigator.share?await navigator.share(t):(await navigator.clipboard.writeText(t.url),X("Ссылка скопирована"))}catch(e){if(e.name==="AbortError")return;u.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${b(t.url)}" readonly autofocus></label>`,u.showModal(),u.querySelector("input").select()}}function Yt(t){const e=Number(t.dataset.remove??t.dataset.quantity);d[e]&&(t.hasAttribute("data-remove")?(d.splice(e,1),X("Товар убран из корзины")):d[e].quantity=Math.max(1,d[e].quantity+Number(t.dataset.delta)),pt(),O(),t.hasAttribute("data-remove")?(h.querySelectorAll("[data-remove]")[e]||h.querySelector("[data-remove]")||M).focus({preventScroll:!0}):B.textContent=`Количество: ${d[e].quantity}`)}function mt(){return d.filter(t=>t.selected!==!1)}function ft(t){return t.reduce((e,a)=>e+m.get(a.id).price*a.quantity,0)}function bt(){const t=h.querySelector("[data-cart-select-all]");if(!t)return;const e=mt();t.checked=e.length===d.length,t.indeterminate=e.length>0&&!t.checked,h.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=d[Number(a.dataset.cartSelect)].selected!==!1}),h.querySelector("[data-selected-total]").textContent=w(ft(e)),h.querySelector("[data-open-checkout]").disabled=e.length===0}function Jt(){const t=mt();t.length&&(S(),u.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${c("close")}</button>
  </div>
  <ul class="checkout-items">${t.map(e=>{const a=m.get(e.id),s=a.colors[e.color];return`<li>
      ${N(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${Z(a,e.size).join(" · ")}</p>
        <p>${e.quantity} шт. · ${w(a.price*e.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${w(ft(t))}</strong></div>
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
  </div>`,u.showModal())}function Kt(t){location.hash!==t&&(location.hash=t)}document.addEventListener("click",t=>{const e=t.target.closest('a[href^="#/"]');if(e){u.open&&u.contains(e)&&u.close(),e.getAttribute("href")===l.hash&&(t.preventDefault(),window.scrollTo(0,0));return}const a=t.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))q=q==="black"?"light":"black",T("theme",q),at();else if(a.hasAttribute("data-favorite"))Wt(a.dataset.favorite);else if(a.hasAttribute("data-quick"))Ut(m.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size"))gt(m.get(a.dataset.product),{color:0,size:a.dataset.quickSize});else if(a.hasAttribute("data-close-notice"))S();else if(a.hasAttribute("data-open-checkout"))Jt();else if(a.hasAttribute("data-checkout-example"))u.querySelector("[data-checkout-status]").textContent="Здесь откроется чат магазина с составом заказа. Ссылка пока не согласована.";else if(a.hasAttribute("data-close-dialog"))u.close();else if(a.hasAttribute("data-share"))Gt();else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))Yt(a);else if(a.hasAttribute("data-slide"))C(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");C(s,(E.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",t=>{const e=t.target;if(e.hasAttribute("data-checkout-contact")){const a=e.form.querySelector("input"),s=e.value==="email";a.type=e.value,a.placeholder=s?"name@example.com":"+7 900 000-00-00",a.value="",e.form.querySelector("[data-contact-label]").textContent=s?"Электронная почта":"Телефон"}else e.id==="sort-order"?Kt(et({...l,sort:e.value})):e.hasAttribute("data-cart-select-all")||e.hasAttribute("data-cart-select")?(e.hasAttribute("data-cart-select-all")?d.forEach(a=>{a.selected=e.checked}):d[Number(e.dataset.cartSelect)].selected=e.checked,T("cart",d),bt()):e.matches('[data-purchase] input[type="radio"]')&&Zt(e)});document.addEventListener("keydown",t=>{if(!t.target.classList.contains("gallery-track"))return;const e=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:0;if(!e)return;t.preventDefault();const a=t.target.closest("[data-gallery]");C(a,(E.get(a.dataset.gallery)||0)+e)});document.addEventListener("submit",t=>{const e=t.target;e.hasAttribute("data-purchase")?(t.preventDefault(),Xt(e)):e.hasAttribute("data-checkout-preview")&&(t.preventDefault(),u.querySelector("[data-checkout-status]").textContent="На следующем шаге покупатель переходит к оплате, затем получает уведомление о статусе.")});u.addEventListener("click",t=>{if(t.target!==u)return;const{top:e,right:a,bottom:s,left:o}=u.getBoundingClientRect();(t.clientY<e||t.clientY>s||t.clientX<o||t.clientX>a)&&u.close()});window.addEventListener("hashchange",()=>{const t=l,e=document.activeElement;S(),J.set(t.hash,window.scrollY),u.open&&u.close(),l=tt(),l.page==="product"&&Object.hasOwn(f,t.page)&&(L=t),O(t.page==="catalog"&&l.page==="catalog"?"catalog":"page");const a=t.page==="product"&&l.hash===L.hash&&J.get(l.hash)||0;let s=M;t.page==="catalog"&&l.page==="catalog"&&e.id==="sort-order"&&(s=h.querySelector("#sort-order"));const o=h.querySelector(".catalog-categories [aria-current]");e.closest(".catalog-categories")&&o&&(s=o),o?.scrollIntoView({block:"nearest",inline:"nearest"}),s.focus({preventScroll:!0}),window.scrollTo(0,a)});
