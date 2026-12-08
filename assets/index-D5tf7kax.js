(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const J={leggings:"Легинсы",outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья"};function p(t,e,...a){return{name:t,hex:e,photos:a}}const x=[{id:"kurtka-so-stoykoy",name:"Куртка с воротником-стойкой",category:"outerwear",price:null,sizes:[],colors:[p("Бежевый","#b6b09b","brief-jacket-flat","brief-jacket-fit")]},{id:"chernyy-trikotazhnyy-komplekt",name:"Чёрный трикотажный комплект",category:"knit",price:null,sizes:[],colors:[p("Чёрный","#222222","brief-set-flat","brief-set-fit")]},{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[p("Молочный","#e3d8c6","outerwear-1","outerwear-2"),p("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[p("Шоколадный","#5a3d32","bags-1","bags-2"),p("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[p("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[p("Серый","#91908d","knit-1","knit-2"),p("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[p("Мокко","#57433b","dresses-1","dresses-2"),p("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[p("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[p("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[p("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[p("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],m=new Map(x.map(t=>[t.id,t])),u=document.querySelector("#app"),c=document.querySelector("#dialog"),b=document.querySelector("#notice"),O=document.querySelector("#notice-status"),ft=document.querySelector('[name="theme-color"]'),g={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},K=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],yt={grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>'};function i(t){return`<svg class="icon icon--${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${yt[t]}</svg>`}function f(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const $t=new Intl.NumberFormat("ru-RU"),$=t=>t===null?"Цена уточняется":`${$t.format(t)} ₽`;function I(t,e){try{return JSON.parse(localStorage.getItem(`store:${t}`))??e}catch{return e}}function M(t,e){try{localStorage.setItem(`store:${t}`,JSON.stringify(e))}catch{}}const U=I("favorites",[]),y=new Set(Array.isArray(U)?U.filter(t=>m.has(t)):[]),Z=I("cart",[]);let h=Array.isArray(Z)?Z.filter(vt):[];const P=new Map,G=new Map,z=new Map,W=I("theme","light");let k=W==="black"||W==="dark"?"black":"light",w={page:"catalog",hash:g.catalog},n=X(),H,N,E,S;_();history.scrollRestoration="manual";j("page");function vt(t){const e=t&&m.get(t.id);return!!(e&&e.price!==null&&e.colors[t.color]&&(e.sizes.length?e.sizes.includes(t.size):t.size===null)&&Number.isInteger(t.quantity)&&t.quantity>0)}function X(){const t=!location.hash||location.hash==="#/"?g.catalog:location.hash,[e,a]=t.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(e),r=o?"product":Object.keys(g).find(v=>g[v].slice(1)===e)||"missing",l=s.get("sort"),d=s.get("category");return{hash:t,page:r,product:o&&m.get(o[1]),sort:["asc","desc"].includes(l)?l:"",category:Object.hasOwn(J,d)?d:""}}function Q({sort:t="",category:e=""}={}){const a=new URLSearchParams;return t&&a.set("sort",t),e&&a.set("category",e),g.catalog+(a.size?`?${a}`:"")}function A(t){return`#/product/${t.id}`}function _(){document.documentElement.dataset.theme=k,ft.content=k==="black"?"#000000":"#ffffff",u.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",tt())}function tt(){return k==="black"?"Включить белую тему":"Включить чёрную тему"}function et(){return h.reduce((t,e)=>t+e.quantity,0)}function at(t){const e=n.page==="product"?w.page:n.page;return`<nav class="nav nav--${t}" aria-label="Разделы магазина">
    ${K.map(([a,s,o])=>{const r=a==="cart"?et():0,l=a===e;return`<a href="${g[a]}" ${l?'aria-current="page"':""}>
        <span class="nav-icon">${i(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function kt(){return`<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${g.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${at("desktop")}
      ${wt()}
    </div>
  </header>`}function qt(){return`<div class="mobile-dock">${at("mobile")}</div>`}function wt(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${tt()}">
    ${i("theme-star")}${i("theme-moon")}
  </button>`}function B(t){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${t}</h1></div>`}function St(){const t=x.filter(a=>!n.category||a.category===n.category),e=n.sort==="asc"?1:-1;return n.sort?t.sort((a,s)=>a.price===null||s.price===null?+(a.price===null)-+(s.price===null):e*(a.price-s.price)):t}function zt(){const t=St();return`<div class="shell content-shell catalog-shell">
    <h1 class="sr-only" id="page-title" tabindex="-1">Каталог</h1>
    <nav class="catalog-categories" aria-label="Категории товаров">
      ${[["","Все вещи"],...Object.entries(J).filter(([a])=>x.some(s=>s.category===a))].map(([a,s])=>`<a href="${Q({...n,category:a})}"${a===n.category?' aria-current="page"':""}>${s}</a>`).join("")}
    </nav>
    <div class="catalog-tools">
      <span class="catalog-count">${At(t.length)}</span>
      <label class="sort"><span class="sr-only">Сортировка</span>
        <select id="sort-order">
          ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===n.sort?"selected":""}>${s}</option>`).join("")}
        </select>${i("down")}
      </label>
    </div>
    ${t.length?st(t):L("grid","В этой категории пока нет товаров","","Все вещи",g.catalog)}
  </div>`}function At(t){const e=new Intl.PluralRules("ru").select(t);return`${t} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[e]}`}function L(t,e,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${i(t)}</span>
    <h2>${e}</h2>${a?`<p>${a}</p>`:""}
    ${s?`<a class="button button--primary" href="${o}">${s}</a>`:""}
  </section>`}function st(t){return`<div class="product-grid">${t.map(xt).join("")}</div>`}function C(t,e,a=!0,s=!1){return`<img ${t==="brief-jacket-flat"||t==="brief-set-flat"?'class="photo--flat" ':""}src="/adilial/images/${t}.webp" alt="${f(e)}" width="${s?750:540}" height="${s?900:660}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function ot(t,e,a=0){const s=t.colors[a].photos,o=e==="card",r=`${t.name}, ${t.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${e}" data-gallery="${e}:${t.id}:${a}">
    <div class="gallery-track" ${s.length>1?'tabindex="0"':""} aria-label="${f(`Фото: ${t.name}`)}">
      ${s.map((l,d)=>{const v=C(l,`${r}, фото ${d+1}`,o||d>0,!o);return o?`<a class="gallery-shot" href="${A(t)}" tabindex="-1">${v}</a>`:`<div class="gallery-shot">${v}</div>`}).join("")}
    </div>
    ${!o&&s.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${s.map((l,d)=>`<button type="button" data-slide="${d}" aria-label="Фото ${d+1}" aria-pressed="${d===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!o&&s.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${i("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${i("next")}</button>`:""}
  </div>`}function R(t,e=""){const a=y.has(t.id);return`<button class="icon-button favorite-button ${e}" data-favorite="${t.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${t.name}">${i("heart")}</button>`}function rt(t){return`<span class="product-size">${f(t)}</span>`}function xt(t){return`<article class="product-card">
    <div class="card-media">
      ${ot(t,"card")}
      ${R(t,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${t.id}" aria-label="Выбрать вариант: ${t.name}">${i("bag")}</button>
    </div>
    <a class="card-content" href="${A(t)}" aria-label="${f(t.name)}">
      <h2>${t.name}</h2>
      <p class="card-price">${$(t.price)}</p>
    </a>
  </article>`}function Mt(){const t=x.filter(e=>y.has(e.id));return`<div class="shell content-shell">
    ${B("Избранное")}
    ${t.length?st(t):L("heart","В избранном пока ничего нет")}
  </div>`}function Lt(t){return{size:t.sizes.length===1?t.sizes[0]:null,color:0}}function D(t){return P.has(t.id)||P.set(t.id,Lt(t)),P.get(t.id)}function Ct(t,e){return t.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${t.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===e.size?"checked":""}>${rt(a)}</label>`).join("")}</div>
  </fieldset>`:""}function Y(){return`${i("bag")} В корзину`}function jt(t){const e=t.category==="leggings";return`<details class="specs size-guide">
    <summary>Размерная сетка${i("down")}</summary>
    ${e?`<div class="size-guide-content">
      <p>Пример таблицы замеров джинсов</p>
      <div class="measurement-diagram" aria-hidden="true">
        <span class="jeans-shape"></span><span class="measure-waist">A</span><span class="measure-hip">B</span><span class="measure-length">C</span>
      </div>
      <table>
        <caption class="sr-only">Пример размерной сетки джинсов, значения в сантиметрах</caption>
        <thead><tr><th scope="col">Размер</th>${t.sizes.map(a=>`<th scope="col">${f(a)}</th>`).join("")}</tr></thead>
        <tbody>${["A — пояс","B — бёдра","C — длина"].map(a=>`<tr><th scope="row">${a}</th>${t.sizes.map(()=>"<td>—</td>").join("")}</tr>`).join("")}</tbody>
      </table>
    </div>`:""}
    <p class="purchase-note">Точные замеры уточняются.</p>
  </details>`}function Pt(t){const e=D(t),a=t.price!==null&&t.sizes.length>0,s=K.find(([r])=>r===w.page)[1],o=[["Артикул",t.article],["Материал",t.material],["Крой",t.fit],["Габариты",t.dimensions]].filter(([,r])=>r);return`<div class="shell detail">
    <div class="detail-tools">
      <a class="back-link" href="${f(w.hash)}">${i("back")} ${s}</a>
    </div>
    <div class="detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${ot(t,"detail")}</div>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${i("share")}</button>
          ${R(t)}
        </div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${t.name}</h1>
        <p class="detail-price">${$(t.price)}</p>
        ${a?`<form class="purchase" data-purchase="${t.id}">
          ${Ct(t,e)}
          <button type="submit" class="button button--primary detail-buy">${Y()}</button>
        </form>`:`<p class="purchase-note">${it(t)}</p>`}
        <details class="specs">
          <summary>Характеристики${i("down")}</summary>
          ${o.length?`<dl>${o.map(([r,l])=>`<div><dt>${r}</dt><dd>${l}</dd></div>`).join("")}</dl>`:'<p class="purchase-note">Характеристики уточняются.</p>'}
        </details>
        ${jt(t)}
      </section>
    </div>
    ${a?`<div class="sticky-purchase" hidden><div class="shell"><button type="button" class="button button--primary" data-sticky-buy>${Y()}</button></div></div>`:""}
  </div>`}function Et(){const t=h.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${h.map((e,a)=>{const s=m.get(e.id),o=s.colors[e.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${A(s)}">${C(o.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}${e.size?`, размер ${e.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${A(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${F(s,e.size).map(r=>`<li>${r}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${$(s.price*e.quantity)}</strong>
            ${e.quantity>1?`<span>${$(s.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${e.quantity===1?"disabled":""}>${i("minus")}</button>
              <span>${e.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${i("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${R(s)}
              <button class="icon-button" type="button" data-remove="${a}" aria-label="Убрать из корзины: ${s.name}">${i("trash")}</button>
            </div>
          </div>
        </div>
      </li>`}).join("")}</ul>
    </div>
    <aside class="cart-total" aria-label="Итого по выбранным товарам">
      <div><strong>Итого</strong><strong data-selected-total aria-live="polite"></strong></div>
      <button class="button button--primary" type="button" data-open-checkout>Оформить заказ</button>
    </aside>
  </div>`:L("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",g.catalog);return`<div class="shell content-shell">
    ${B("Корзина")}
    ${t}
  </div>`}function Nt(){return`<div class="shell content-shell">${B("Страница не найдена")}${L("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",g.catalog)}</div>`}function j(t=""){const e={catalog:zt,favorites:Mt,cart:Et},a=n.page==="product"&&n.product?Pt(n.product):(e[n.page]||Nt)(),s=document.activeElement,o=!t&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;if(document.body.dataset.page=n.page,u.innerHTML=`${kt()}<main id="main-content" data-entrance="${t}">${a}</main>${qt()}`,S=document.querySelector("#page-title"),document.title=`${S.textContent.trim()} — Adilial`,Tt(u),nt(),mt(),o){const r=[...u.querySelectorAll(`[data-quantity="${o[0]}"]:not(:disabled)`)];(r.find(l=>l.dataset.delta===o[1])||r[0])?.focus({preventScroll:!0})}}function Tt(t){t.querySelectorAll("[data-gallery]").forEach(e=>{const a=e.querySelector(".gallery-track"),s=e.dataset.gallery,o=[...e.querySelectorAll("[data-slide]")],r=z.get(s)||0;a.scrollLeft=a.clientWidth*r,l(r),a.addEventListener("scroll",()=>{const d=Math.round(a.scrollLeft/(a.clientWidth||1));z.set(s,d),l(d)},{passive:!0});function l(d){o.forEach((v,bt)=>v.setAttribute("aria-pressed",String(bt===d))),e.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",d<=0),e.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",d>=o.length-1)}})}function T(t,e){const a=t.querySelector(".gallery-track"),s=Math.max(0,Math.min(e,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function nt(){E?.disconnect();const t=u.querySelector(".detail-buy"),e=u.querySelector(".sticky-purchase");if(!t||!e)return;if(matchMedia("(max-width: 800px)").matches){e.hidden=!1;return}const a=u.querySelector(".mobile-dock"),s=Math.round(a.getBoundingClientRect().height);E=new IntersectionObserver(([o])=>{const r=o.isIntersecting&&o.intersectionRatio>=.96;e.hidden=r},{rootMargin:`0px 0px -${s+8}px 0px`,threshold:[0,.96,1]}),E.observe(t)}function Ot(t){if(y.has(t)?y.delete(t):y.add(t),M("favorites",[...y]),n.page==="favorites"){const a=[...u.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===t);j();const s=u.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||S).focus({preventScroll:!0})}else u.querySelectorAll(`[data-favorite="${t}"]`).forEach(e=>{const a=y.has(t);e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${m.get(t).name}`)});y.has(t)?ct(m.get(t),"favorites"):V("Убрано из избранного")}function it(t){return t.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function It(t){const e=t.sizes.length&&t.price!==null;c.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${i("close")}</button>
    </div>
    ${e?`<div class="size-list" aria-label="Выберите размер">
      ${t.sizes.map(a=>`<button class="product-size quick-size" type="button" data-quick-size="${f(a)}" data-product="${t.id}" aria-label="Добавить размер ${f(a)} в корзину">${f(a)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${it(t)}</p>`}
  </div>`,c.showModal()}function V(t){lt(`${i("check")}<span>${t}</span>`,t)}function F(t,e){return[e&&`Размер: ${rt(e)}`,t.article&&`Артикул: ${t.article}`].filter(Boolean)}function ct(t,e,a){const s=e==="cart",o=s?"Товар добавлен в корзину":"Товар добавлен в избранное",r=t.colors[a?.color??0],l=F(t,a?.size);lt(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${i("close")}</button>
    </div>
    <div class="notice-item">
      ${C(r.photos[0],"",!1)}
      <div>
        <p>${t.name}</p>
        <ul>${l.map(d=>`<li>${d}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${g[e]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${t.name}`,!0)}function lt(t,e,a=!1){q(),N=document.activeElement,b.classList.toggle("notice--product",a),b.innerHTML=t,b.hidden=!1,b.classList.add("is-visible"),O.textContent=e,H=setTimeout(a?ut:q,a?3e3:2300)}function ut(){b.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&b.matches(":hover")?H=setTimeout(ut,1e3):q()}function q(){clearTimeout(H),b.contains(document.activeElement)&&N?.isConnected&&N.focus({preventScroll:!0}),b.hidden=!0,b.classList.remove("is-visible"),b.textContent="",O.textContent=""}function dt(){M("cart",h);const t=et();document.querySelectorAll(".nav-count").forEach(e=>{e.textContent=t,e.hidden=t===0}),document.querySelectorAll(".cart-count-text").forEach(e=>{e.textContent=t?`, товаров: ${t}`:""})}function Ht(t){const e=m.get(t.dataset.purchase),a=D(e);if(!a.size){const s=t.querySelector('[data-option-group="size"]');s.querySelector(".option-error")?.remove();const o=document.createElement("p");o.className="option-error",o.setAttribute("role","alert"),o.textContent="Выберите размер",s.append(o),s.querySelector("input").focus({preventScroll:!0}),s.scrollIntoView({block:"center"});return}ht(e,a)}function ht(t,e){if(t.price===null||!t.sizes.includes(e.size))return;const a=h.find(s=>s.id===t.id&&s.color===e.color&&s.size===e.size);a?a.quantity+=1:h.push({id:t.id,...e,quantity:1}),dt(),c.open&&c.close(),ct(t,"cart",e)}function Bt(t){const e=t.closest("[data-purchase]");D(m.get(e.dataset.purchase)).size=t.value,t.closest("fieldset").querySelector(".option-error")?.remove()}async function Rt(){const t={title:n.product.name,url:location.href};try{navigator.share?await navigator.share(t):(await navigator.clipboard.writeText(t.url),V("Ссылка скопирована"))}catch(e){if(e.name==="AbortError")return;c.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${i("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${f(t.url)}" readonly autofocus></label>`,c.showModal(),c.querySelector("input").select()}}function Dt(t){const e=Number(t.dataset.remove??t.dataset.quantity);h[e]&&(t.hasAttribute("data-remove")?(h.splice(e,1),V("Товар убран из корзины")):h[e].quantity=Math.max(1,h[e].quantity+Number(t.dataset.delta)),dt(),j(),t.hasAttribute("data-remove")?(u.querySelectorAll("[data-remove]")[e]||u.querySelector("[data-remove]")||S).focus({preventScroll:!0}):O.textContent=`Количество: ${h[e].quantity}`)}function pt(){return h.filter(t=>t.selected!==!1)}function gt(t){return t.reduce((e,a)=>e+m.get(a.id).price*a.quantity,0)}function mt(){const t=u.querySelector("[data-cart-select-all]");if(!t)return;const e=pt();t.checked=e.length===h.length,t.indeterminate=e.length>0&&!t.checked,u.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=h[Number(a.dataset.cartSelect)].selected!==!1}),u.querySelector("[data-selected-total]").textContent=$(gt(e)),u.querySelector("[data-open-checkout]").disabled=e.length===0}function Vt(){const t=pt();t.length&&(q(),c.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${i("close")}</button>
  </div>
  <ul class="checkout-items">${t.map(e=>{const a=m.get(e.id),s=a.colors[e.color];return`<li>
      ${C(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${F(a,e.size).join(" · ")}</p>
        <p>${e.quantity} шт. · ${$(a.price*e.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${$(gt(t))}</strong></div>
  <div class="checkout-methods">
    <p class="checkout-note">Пример оформления. Заказ, данные и оплата не отправляются.</p>
    <details class="specs">
      <summary>Через Telegram${i("down")}</summary>
      <p class="purchase-note">Состав заказа открывается в чате магазина. Доставку и оплату подтверждает менеджер.</p>
      <button class="button button--secondary" type="button" data-checkout-example="telegram">Перейти в Telegram</button>
    </details>
    <details class="specs">
      <summary>На сайте${i("down")}</summary>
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
  </div>`,c.showModal())}function Ft(t){location.hash!==t&&(location.hash=t)}document.addEventListener("click",t=>{const e=t.target.closest('a[href^="#/"]');if(e){c.open&&c.contains(e)&&c.close(),e.getAttribute("href")===n.hash&&(t.preventDefault(),window.scrollTo(0,0));return}const a=t.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))k=k==="black"?"light":"black",M("theme",k),_();else if(a.hasAttribute("data-favorite"))Ot(a.dataset.favorite);else if(a.hasAttribute("data-quick"))It(m.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size"))ht(m.get(a.dataset.product),{color:0,size:a.dataset.quickSize});else if(a.hasAttribute("data-close-notice"))q();else if(a.hasAttribute("data-open-checkout"))Vt();else if(a.hasAttribute("data-checkout-example"))c.querySelector("[data-checkout-status]").textContent="Здесь откроется чат магазина с составом заказа. Ссылка пока не согласована.";else if(a.hasAttribute("data-close-dialog"))c.close();else if(a.hasAttribute("data-share"))Rt();else if(a.hasAttribute("data-sticky-buy"))u.querySelector(".purchase").requestSubmit();else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))Dt(a);else if(a.hasAttribute("data-slide"))T(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");T(s,(z.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",t=>{const e=t.target;if(e.hasAttribute("data-checkout-contact")){const a=e.form.querySelector("input"),s=e.value==="email";a.type=e.value,a.placeholder=s?"name@example.com":"+7 900 000-00-00",a.value="",e.form.querySelector("[data-contact-label]").textContent=s?"Электронная почта":"Телефон"}else e.id==="sort-order"?Ft(Q({...n,sort:e.value})):e.hasAttribute("data-cart-select-all")||e.hasAttribute("data-cart-select")?(e.hasAttribute("data-cart-select-all")?h.forEach(a=>{a.selected=e.checked}):h[Number(e.dataset.cartSelect)].selected=e.checked,M("cart",h),mt()):e.matches('[data-purchase] input[type="radio"]')&&Bt(e)});document.addEventListener("keydown",t=>{if(!t.target.classList.contains("gallery-track"))return;const e=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:0;if(!e)return;t.preventDefault();const a=t.target.closest("[data-gallery]");T(a,(z.get(a.dataset.gallery)||0)+e)});document.addEventListener("submit",t=>{const e=t.target;e.hasAttribute("data-purchase")?(t.preventDefault(),Ht(e)):e.hasAttribute("data-checkout-preview")&&(t.preventDefault(),c.querySelector("[data-checkout-status]").textContent="На следующем шаге покупатель переходит к оплате, затем получает уведомление о статусе.")});c.addEventListener("click",t=>{if(t.target!==c)return;const{top:e,right:a,bottom:s,left:o}=c.getBoundingClientRect();(t.clientY<e||t.clientY>s||t.clientX<o||t.clientX>a)&&c.close()});window.addEventListener("hashchange",()=>{const t=n,e=document.activeElement;q(),G.set(t.hash,window.scrollY),c.open&&c.close(),n=X(),n.page==="product"&&Object.hasOwn(g,t.page)&&(w=t),j(t.page==="catalog"&&n.page==="catalog"?"catalog":"page");const a=t.page==="product"&&n.hash===w.hash&&G.get(n.hash)||0;let s=S;t.page==="catalog"&&n.page==="catalog"&&e.id==="sort-order"&&(s=u.querySelector("#sort-order"));const o=u.querySelector(".catalog-categories [aria-current]");e.closest(".catalog-categories")&&o&&(s=o),o?.scrollIntoView({block:"nearest",inline:"nearest"}),s.focus({preventScroll:!0}),window.scrollTo(0,a)});window.addEventListener("resize",nt);
