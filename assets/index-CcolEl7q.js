(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const G={leggings:"Легинсы",outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья"};function p(t,e,...a){return{name:t,hex:e,photos:a}}const x=[{id:"kurtka-so-stoykoy",name:"Куртка с воротником-стойкой",category:"outerwear",price:null,sizes:[],colors:[p("Бежевый","#b6b09b","brief-jacket-flat","brief-jacket-fit")]},{id:"chernyy-trikotazhnyy-komplekt",name:"Чёрный трикотажный комплект",category:"knit",price:null,sizes:[],colors:[p("Чёрный","#222222","brief-set-flat","brief-set-fit")],modelMeasurements:{height:167,bust:88,waist:68,hips:96}},{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[p("Молочный","#e3d8c6","outerwear-1","outerwear-2"),p("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[p("Шоколадный","#5a3d32","bags-1","bags-2"),p("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[p("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[p("Серый","#91908d","knit-1","knit-2"),p("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[p("Мокко","#57433b","dresses-1","dresses-2"),p("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[p("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[p("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[p("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[p("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],g=new Map(x.map(t=>[t.id,t])),h=document.querySelector("#app"),d=document.querySelector("#dialog"),y=document.querySelector("#notice"),O=document.querySelector("#notice-status"),vt=document.querySelector('[name="theme-color"]'),m={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},J=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],$t=[["catalog-graphite-cutout","chernyy-trikotazhnyy-komplekt","Тёмно-графитовый комплект на модели"],["catalog-jacket-cutout","kurtka-so-stoykoy","Куртка с воротником-стойкой на модели"],["catalog-coat-cutout","molochnaya-shuba","Молочная шуба на модели"]],kt=5500,wt={grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="M21.5 3.8 2.9 11c-.8.3-.8.8-.2 1l4.8 1.5 11-7c.5-.3.9-.1.5.2l-8.9 8-.4 4.5c.6 0 .8-.3 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.9l3.2-14.4c.3-1.3-.5-1.5-1.4-.9Z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="17.5" cy="6.8" r="1.2"/>',tiktok:'<path d="M14 2h3.2a5.1 5.1 0 0 0 4.8 4.9v3.2a8.5 8.5 0 0 1-4.8-1.5v7a6.4 6.4 0 1 1-6.4-6.4l1 .1v3.3a3.1 3.1 0 1 0 2.2 3V2Z"/>'};function l(t){return`<svg class="icon icon--${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${wt[t]}</svg>`}function b(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const qt=new Intl.NumberFormat("ru-RU"),$=t=>t===null?"Цена уточняется":`${qt.format(t)} ₽`;function D(t,e){try{return JSON.parse(localStorage.getItem(`store:${t}`))??e}catch{return e}}function T(t,e){try{localStorage.setItem(`store:${t}`,JSON.stringify(e))}catch{}}const X=D("favorites",[]),v=new Set(Array.isArray(X)?X.filter(t=>g.has(t)):[]),Z=D("cart",[]);let u=Array.isArray(Z)?Z.filter(St):[];const j=new Map,U=new Map,L=new Map,Y=D("theme","light");let k=Y==="black"||Y==="dark"?"black":"light",S={page:"catalog",hash:m.catalog},c=K(),F,N,I,z;Q();history.scrollRestoration="manual";P("page");function St(t){const e=t&&g.get(t.id);return!!(e&&e.price!==null&&e.colors[t.color]&&(e.sizes.length?e.sizes.includes(t.size):t.size===null)&&Number.isInteger(t.quantity)&&t.quantity>0)}function K(){const t=!location.hash||location.hash==="#/"?m.catalog:location.hash,[e,a]=t.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(e),r=o?"product":Object.keys(m).find(f=>m[f].slice(1)===e)||"missing",i=s.get("sort"),n=s.get("category");return{hash:t,page:r,product:o&&g.get(o[1]),sort:["asc","desc"].includes(i)?i:"",category:Object.hasOwn(G,n)?n:""}}function B({sort:t="",category:e=""}={}){const a=new URLSearchParams;return t&&a.set("sort",t),e&&a.set("category",e),m.catalog+(a.size?`?${a}`:"")}function w(t){return`#/product/${t.id}`}function Q(){document.documentElement.dataset.theme=k,vt.content=k==="black"?"#000000":"#ffffff",h.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",tt())}function tt(){return k==="black"?"Включить белую тему":"Включить чёрную тему"}function et(){return u.reduce((t,e)=>t+e.quantity,0)}function at(t){const e=c.page==="product"?S.page:c.page;return`<nav class="nav nav--${t}" aria-label="Разделы магазина">
    ${J.map(([a,s,o])=>{const r=a==="cart"?et():0,i=a===e;return`<a href="${m[a]}" ${i?'aria-current="page"':""}>
        <span class="nav-icon">${l(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function zt(){return`<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${m.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${at("desktop")}
      ${At()}
    </div>
  </header>`}function xt(){return`<div class="mobile-dock">${at("mobile")}</div>`}function At(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${tt()}">
    ${l("theme-star")}${l("theme-moon")}
  </button>`}function H(t){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${t}</h1></div>`}function Mt(){const t=x.filter(a=>!c.category||a.category===c.category),e=c.sort==="asc"?1:-1;return c.sort?t.sort((a,s)=>a.price===null||s.price===null?+(a.price===null)-+(s.price===null):e*(a.price-s.price)):t}function Lt(){const t=Mt(),e=[["","Все вещи"],...Object.entries(G).filter(([a])=>x.some(s=>s.category===a))];return`<div class="content-shell catalog-shell">
    <h1 class="sr-only" id="page-title" tabindex="-1">Каталог</h1>
    ${c.category?"":Tt()}
    <div class="shell">
      <nav class="catalog-categories" aria-label="Категории товаров">
        ${e.map(([a,s])=>`<a href="${B({...c,category:a})}"${a===c.category?' aria-current="page"':""}>${s}</a>`).join("")}
      </nav>
      <div class="catalog-tools">
        <span class="catalog-count">${Et(t.length)}</span>
        <label class="sort"><span class="sr-only">Сортировка</span>
          <select id="sort-order">
            ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===c.sort?"selected":""}>${s}</option>`).join("")}
          </select>${l("down")}
        </label>
      </div>
      ${t.length?st(t):E("grid","В этой категории пока нет товаров","","Все вещи",m.catalog)}
    </div>
  </div>
  ${Ct(e)}`}function Ct(t){return`<footer class="catalog-footer">
    <div class="shell">
      <h2>Женский магазин одежды</h2>
      <div class="catalog-footer-columns">
        <nav aria-label="Каталог в подвале">
          <h3>Каталог</h3>
          <ul>${t.map(([e,a])=>`<li><a href="${B({category:e})}">${a}</a></li>`).join("")}</ul>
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
  </footer>`}function Tt(){return`<section class="catalog-feature" aria-label="Подборка образов" data-gallery="catalog-feature">
    <div class="gallery-track" tabindex="0" aria-label="Фото подборки">
      ${$t.map(([t,e,a])=>`<a class="gallery-shot" draggable="false" href="${w(g.get(e))}">
        <img src="/adilial/images/${t}.webp" alt="${b(a)}" decoding="async" draggable="false">
      </a>`).join("")}
    </div>
  </section>`}function Et(t){const e=new Intl.PluralRules("ru").select(t);return`${t} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[e]}`}function E(t,e,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${l(t)}</span>
    <h2>${e}</h2>${a?`<p>${a}</p>`:""}
    ${s?`<a class="button button--primary" href="${o}">${s}</a>`:""}
  </section>`}function st(t){return`<div class="product-grid">${t.map(e=>it(e)).join("")}</div>`}function A(t,e,a=!0,s=!1){return`<img ${t.endsWith("-flat")?'class="photo--contained" ':""}src="/adilial/images/${t}.webp" alt="${b(e)}" width="${s?750:540}" height="${s?900:660}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function ot(t,e,a=0){const s=e==="card",o=t.colors[a].photos,r=`${t.name}, ${t.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${e}" data-gallery="${e}:${t.id}:${a}">
    <div class="gallery-track" ${o.length>1?'tabindex="0"':""} aria-label="${b(`Фото: ${t.name}`)}">
      ${o.map((i,n)=>{const f=A(i,`${r}, фото ${n+1}`,s||n>0,!s);return s?`<a class="gallery-shot" href="${w(t)}" tabindex="-1">${f}</a>`:`<div class="gallery-shot">${f}</div>`}).join("")}
    </div>
    ${!s&&o.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${o.map((i,n)=>`<button type="button" data-slide="${n}" aria-label="Фото ${n+1}" aria-pressed="${n===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!s&&o.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${l("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${l("next")}</button>`:""}
  </div>`}function R(t,e=""){const a=v.has(t.id);return`<button class="icon-button favorite-button ${e}" data-favorite="${t.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${t.name}">${l("heart")}</button>`}function rt(t){return`<span class="product-size">${b(t)}</span>`}function it(t,{swipePhotos:e=!0}={}){return`<article class="product-card">
    <div class="card-media">
      ${e?ot(t,"card"):`<div class="gallery-track related-product-cover">
        <a class="gallery-shot" href="${w(t)}" tabindex="-1">${A(t.colors[0].photos[0],t.name)}</a>
      </div>`}
      ${R(t,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${t.id}" aria-label="Выбрать вариант: ${t.name}">${l("bag")}</button>
    </div>
    <a class="card-content" href="${w(t)}" aria-label="${b(t.name)}">
      <h2>${t.name}</h2>
      <p class="card-price">${$(t.price)}</p>
    </a>
  </article>`}function Pt(){const t=x.filter(e=>v.has(e.id));return`<div class="shell content-shell">
    ${H("Избранное")}
    ${t.length?st(t):E("heart","В избранном пока ничего нет")}
  </div>`}function jt(t){return{size:t.sizes.length===1?t.sizes[0]:null,color:0}}function _(t){return j.has(t.id)||j.set(t.id,jt(t)),j.get(t.id)}function Nt(t,e){return t.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${t.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===e.size?"checked":""}>${rt(a)}</label>`).join("")}</div>
  </fieldset>`:""}function It(t){const e=t.category==="leggings";return`<details class="specs size-guide">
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
  </details>`}function Ot(t){const e=_(t),a=t.price!==null&&t.sizes.length>0,s=J.find(([i])=>i===S.page)[1],o=t.modelMeasurements,r=[["Артикул",t.article],["Рост модели",o&&`${o.height} см`],["Грудь, талия, бёдра",o&&`${o.bust}–${o.waist}–${o.hips} см`],["Материал",t.material],["Крой",t.fit],["Габариты",t.dimensions]].filter(([,i])=>i);return`<div class="shell detail">
    <div class="detail-tools">
      <a class="back-link" href="${b(S.hash)}">${l("back")} ${s}</a>
      <div class="detail-actions">
        <button type="button" class="icon-button" data-share aria-label="Поделиться">${l("share")}</button>
        ${R(t)}
      </div>
    </div>
    <div class="detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${ot(t,"detail")}</div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${t.name}</h1>
        <p class="detail-price">${$(t.price)}</p>
        ${a?`<form class="purchase" data-purchase="${t.id}">
          ${Nt(t,e)}
          <button type="submit" class="button button--primary detail-buy">${l("bag")} Добавить в корзину</button>
        </form>`:`<p class="purchase-note">${lt(t)}</p>`}
        <details class="specs">
          <summary>Характеристики${l("down")}</summary>
          ${r.length?`<dl>${r.map(([i,n])=>`<div><dt>${i}</dt><dd>${n}</dd></div>`).join("")}</dl>`:'<p class="purchase-note">Характеристики уточняются.</p>'}
        </details>
        ${It(t)}
      </section>
    </div>
    ${Dt(t)}
  </div>`}function Dt(t){const e=x.filter(r=>r.id!==t.id),a=e.filter(r=>r.category===t.category),s=e.filter(r=>r.category!==t.category&&r.category!=="bags"&&r.price!==null),o=[...a,...s].slice(0,4);return o.length?`<section class="related-products" aria-labelledby="related-products-title">
    <h2 id="related-products-title">Похожие товары</h2>
    <div class="product-grid related-products-track" tabindex="0" role="group" aria-labelledby="related-products-title">
      ${o.map(r=>it(r,{swipePhotos:!1})).join("")}
    </div>
  </section>`:""}function Ft(){const t=u.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${u.map((e,a)=>{const s=g.get(e.id),o=s.colors[e.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${w(s)}">${A(o.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}${e.size?`, размер ${e.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${w(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${W(s,e.size).map(r=>`<li>${r}</li>`).join("")}</ul>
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
              ${R(s)}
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
  </div>`:E("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",m.catalog);return`<div class="shell content-shell">
    ${H("Корзина")}
    ${t}
  </div>`}function Bt(){return`<div class="shell content-shell">${H("Страница не найдена")}${E("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",m.catalog)}</div>`}function P(t=""){const e={catalog:Lt,favorites:Pt,cart:Ft},a=c.page==="product"&&c.product?Ot(c.product):(e[c.page]||Bt)(),s=document.activeElement,o=!t&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;document.body.dataset.page=c.page,h.innerHTML=`${zt()}<main id="main-content" data-entrance="${t}">${a}</main>${xt()}`,z=document.querySelector("#page-title"),document.title=`${z.textContent.trim()} — Adilial`,Ht(h),Rt();const r=h.querySelector(".related-products-track");if(r&&nt(r),ft(),o){const i=[...h.querySelectorAll(`[data-quantity="${o[0]}"]:not(:disabled)`)];(i.find(n=>n.dataset.delta===o[1])||i[0])?.focus({preventScroll:!0})}}function Ht(t){t.querySelectorAll("[data-gallery]").forEach(e=>{const a=e.querySelector(".gallery-track"),s=e.dataset.gallery,o=[...e.querySelectorAll("[data-slide]")],r=L.get(s)||0;a.scrollLeft=a.clientWidth*r,i(r),a.addEventListener("scroll",()=>{const n=Math.round(a.scrollLeft/(a.clientWidth||1));L.set(s,n),i(n)},{passive:!0});function i(n){o.forEach((f,M)=>f.setAttribute("aria-pressed",String(M===n))),e.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",n<=0),e.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",n>=o.length-1)}})}function C(t,e){const a=t.querySelector(".gallery-track"),s=Math.max(0,Math.min(e,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Rt(){clearTimeout(N);const t=h.querySelector(".catalog-feature");if(!t)return;const e=t.querySelector(".gallery-track"),a=matchMedia("(prefers-reduced-motion: reduce)");function s(){clearTimeout(N),!a.matches&&(N=setTimeout(()=>{if(t.getBoundingClientRect().bottom>0&&!document.hidden&&!d.open&&!t.querySelector(":focus-visible")&&!e.matches(":active, .is-dragging")){const r=Math.round(e.scrollLeft/e.clientWidth);C(t,(r+1)%e.children.length)}s()},kt))}e.addEventListener("scroll",s,{passive:!0}),nt(e),s()}function nt(t){let e=null,a=!1,s;t.addEventListener("dragstart",r=>r.preventDefault()),t.addEventListener("pointerdown",r=>{r.pointerType!=="mouse"||r.button!==0||r.target.closest("button")||(e={id:r.pointerId,x:r.clientX,left:t.scrollLeft},a=!1)}),t.addEventListener("pointermove",r=>{if(e?.id!==r.pointerId)return;const i=e.x-r.clientX;!a&&Math.abs(i)<6||(a||(a=!0,t.setPointerCapture(r.pointerId),clearTimeout(s),t.classList.remove("is-settling"),t.classList.add("is-dragging")),t.scrollLeft=e.left+i)});function o(r){if(e?.id===r.pointerId){if(a){const i=e.x-r.clientX,n=_t(t,e.left,i);t.classList.replace("is-dragging","is-settling"),t.scrollTo({left:n,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),s=setTimeout(()=>t.classList.remove("is-settling"),550)}e=null}}t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("pointerleave",r=>{a||o(r)}),t.addEventListener("click",r=>{a&&r.detail>0&&r.preventDefault(),a=!1})}function _t(t,e,a){const s=t.firstElementChild,o=t.scrollWidth-t.clientWidth,r=[...new Set([...t.children].map(f=>Math.min(o,f.offsetLeft-s.offsetLeft)))],i=f=>r.reduce((M,bt,yt)=>Math.abs(bt-f)<Math.abs(r[M]-f)?yt:M,0),n=i(t.scrollLeft);return n!==i(e)||Math.abs(a)<Math.min(64,s.clientWidth*.25)?r[n]:r[n+Math.sign(a)]??r[n]}function Vt(t){if(v.has(t)?v.delete(t):v.add(t),T("favorites",[...v]),c.page==="favorites"){const a=[...h.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===t);P();const s=h.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||z).focus({preventScroll:!0})}else h.querySelectorAll(`[data-favorite="${t}"]`).forEach(e=>{const a=v.has(t);e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${g.get(t).name}`)});v.has(t)?ct(g.get(t),"favorites"):V("Убрано из избранного")}function lt(t){return t.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function Wt(t){const e=t.sizes.length&&t.price!==null;d.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
    </div>
    ${e?`<div class="size-list" aria-label="Выберите размер">
      ${t.sizes.map(a=>`<button class="product-size quick-size" type="button" data-quick-size="${b(a)}" data-product="${t.id}" aria-label="Добавить размер ${b(a)} в корзину">${b(a)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${lt(t)}</p>`}
  </div>`,d.showModal()}function V(t){dt(`${l("check")}<span>${t}</span>`,t)}function W(t,e){return[e&&`Размер: ${rt(e)}`,t.article&&`Артикул: ${t.article}`].filter(Boolean)}function ct(t,e,a){const s=e==="cart",o=s?`Товар добавлен в корзину (${a.quantity})`:"Товар добавлен в избранное",r=t.colors[a?.color??0],i=W(t,a?.size);dt(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${l("close")}</button>
    </div>
    <div class="notice-item">
      ${A(r.photos[0],"",!1)}
      <div>
        <p>${t.name}</p>
        <ul>${i.map(n=>`<li>${n}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${m[e]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${t.name}`,!0)}function dt(t,e,a=!1){q(),I=document.activeElement,y.classList.toggle("notice--product",a),y.innerHTML=t,y.hidden=!1,y.classList.add("is-visible"),O.textContent=e,F=setTimeout(a?ut:q,a?3e3:2300)}function ut(){y.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&y.matches(":hover")?F=setTimeout(ut,1e3):q()}function q(){clearTimeout(F),y.contains(document.activeElement)&&I?.isConnected&&I.focus({preventScroll:!0}),y.hidden=!0,y.classList.remove("is-visible"),y.textContent="",O.textContent=""}function ht(){T("cart",u);const t=et();document.querySelectorAll(".nav-count").forEach(e=>{e.textContent=t,e.hidden=t===0}),document.querySelectorAll(".cart-count-text").forEach(e=>{e.textContent=t?`, товаров: ${t}`:""})}function Xt(t){const e=g.get(t.dataset.purchase),a=_(e);if(!a.size){const s=t.querySelector('[data-option-group="size"]');s.querySelector(".option-error")?.remove();const o=document.createElement("p");o.className="option-error",o.setAttribute("role","alert"),o.textContent="Выберите размер",s.append(o),s.querySelector("input").focus({preventScroll:!0}),s.scrollIntoView({block:"center"});return}pt(e,a)}function pt(t,e){if(t.price===null||!t.sizes.includes(e.size))return;const a=u.find(o=>o.id===t.id&&o.color===e.color&&o.size===e.size),s=(a?.quantity??0)+1;a?a.quantity=s:u.push({id:t.id,...e,quantity:s}),ht(),d.open&&d.close(),ct(t,"cart",{...e,quantity:s})}function Zt(t){const e=t.closest("[data-purchase]");_(g.get(e.dataset.purchase)).size=t.value,t.closest("fieldset").querySelector(".option-error")?.remove()}async function Ut(){const t={title:c.product.name,url:location.href};try{navigator.share?await navigator.share(t):(await navigator.clipboard.writeText(t.url),V("Ссылка скопирована"))}catch(e){if(e.name==="AbortError")return;d.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${b(t.url)}" readonly autofocus></label>`,d.showModal(),d.querySelector("input").select()}}function Yt(t){const e=Number(t.dataset.remove??t.dataset.quantity);u[e]&&(t.hasAttribute("data-remove")?(u.splice(e,1),V("Товар убран из корзины")):u[e].quantity=Math.max(1,u[e].quantity+Number(t.dataset.delta)),ht(),P(),t.hasAttribute("data-remove")?(h.querySelectorAll("[data-remove]")[e]||h.querySelector("[data-remove]")||z).focus({preventScroll:!0}):O.textContent=`Количество: ${u[e].quantity}`)}function gt(){return u.filter(t=>t.selected!==!1)}function mt(t){return t.reduce((e,a)=>e+g.get(a.id).price*a.quantity,0)}function ft(){const t=h.querySelector("[data-cart-select-all]");if(!t)return;const e=gt();t.checked=e.length===u.length,t.indeterminate=e.length>0&&!t.checked,h.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=u[Number(a.dataset.cartSelect)].selected!==!1}),h.querySelector("[data-selected-total]").textContent=$(mt(e)),h.querySelector("[data-open-checkout]").disabled=e.length===0}function Gt(){const t=gt();t.length&&(q(),d.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${l("close")}</button>
  </div>
  <ul class="checkout-items">${t.map(e=>{const a=g.get(e.id),s=a.colors[e.color];return`<li>
      ${A(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${W(a,e.size).join(" · ")}</p>
        <p>${e.quantity} шт. · ${$(a.price*e.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${$(mt(t))}</strong></div>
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
  </div>`,d.showModal())}function Jt(t){location.hash!==t&&(location.hash=t)}document.addEventListener("click",t=>{const e=t.target.closest('a[href^="#/"]');if(e){d.open&&d.contains(e)&&d.close(),e.getAttribute("href")===c.hash&&(t.preventDefault(),window.scrollTo(0,0));return}const a=t.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))k=k==="black"?"light":"black",T("theme",k),Q();else if(a.hasAttribute("data-favorite"))Vt(a.dataset.favorite);else if(a.hasAttribute("data-quick"))Wt(g.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size"))pt(g.get(a.dataset.product),{color:0,size:a.dataset.quickSize});else if(a.hasAttribute("data-close-notice"))q();else if(a.hasAttribute("data-open-checkout"))Gt();else if(a.hasAttribute("data-checkout-example"))d.querySelector("[data-checkout-status]").textContent="Здесь откроется чат магазина с составом заказа. Ссылка пока не согласована.";else if(a.hasAttribute("data-close-dialog"))d.close();else if(a.hasAttribute("data-share"))Ut();else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))Yt(a);else if(a.hasAttribute("data-slide"))C(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");C(s,(L.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",t=>{const e=t.target;if(e.hasAttribute("data-checkout-contact")){const a=e.form.querySelector("input"),s=e.value==="email";a.type=e.value,a.placeholder=s?"name@example.com":"+7 900 000-00-00",a.value="",e.form.querySelector("[data-contact-label]").textContent=s?"Электронная почта":"Телефон"}else e.id==="sort-order"?Jt(B({...c,sort:e.value})):e.hasAttribute("data-cart-select-all")||e.hasAttribute("data-cart-select")?(e.hasAttribute("data-cart-select-all")?u.forEach(a=>{a.selected=e.checked}):u[Number(e.dataset.cartSelect)].selected=e.checked,T("cart",u),ft()):e.matches('[data-purchase] input[type="radio"]')&&Zt(e)});document.addEventListener("keydown",t=>{if(!t.target.classList.contains("gallery-track"))return;const e=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:0;if(!e)return;t.preventDefault();const a=t.target.closest("[data-gallery]");C(a,(L.get(a.dataset.gallery)||0)+e)});document.addEventListener("submit",t=>{const e=t.target;e.hasAttribute("data-purchase")?(t.preventDefault(),Xt(e)):e.hasAttribute("data-checkout-preview")&&(t.preventDefault(),d.querySelector("[data-checkout-status]").textContent="На следующем шаге покупатель переходит к оплате, затем получает уведомление о статусе.")});d.addEventListener("click",t=>{if(t.target!==d)return;const{top:e,right:a,bottom:s,left:o}=d.getBoundingClientRect();(t.clientY<e||t.clientY>s||t.clientX<o||t.clientX>a)&&d.close()});window.addEventListener("hashchange",()=>{const t=c,e=document.activeElement;q(),U.set(t.hash,window.scrollY),d.open&&d.close(),c=K(),c.page==="product"&&Object.hasOwn(m,t.page)&&(S=t),P(t.page==="catalog"&&c.page==="catalog"?"catalog":"page");const a=t.page==="product"&&c.hash===S.hash&&U.get(c.hash)||0;let s=z;t.page==="catalog"&&c.page==="catalog"&&e.id==="sort-order"&&(s=h.querySelector("#sort-order"));const o=h.querySelector(".catalog-categories [aria-current]");e.closest(".catalog-categories")&&o&&(s=o),o?.scrollIntoView({block:"nearest",inline:"nearest"}),s.focus({preventScroll:!0}),window.scrollTo(0,a)});
