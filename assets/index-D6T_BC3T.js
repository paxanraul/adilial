(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const G={leggings:"Легинсы",outerwear:"Шубы и пальто",bags:"Сумки",knit:"Трикотаж",dresses:"Платья"};function g(t,e,...a){return{name:t,hex:e,photos:a}}const M=[{id:"kurtka-so-stoykoy",name:"Куртка с воротником-стойкой",category:"outerwear",price:null,sizes:[],colors:[g("Бежевый","#b6b09b","brief-jacket-flat","brief-jacket-fit")]},{id:"chernyy-trikotazhnyy-komplekt",name:"Чёрный трикотажный комплект",category:"knit",price:null,sizes:[],colors:[g("Чёрный","#222222","brief-set-flat","brief-set-fit")],modelMeasurements:{height:167,bust:88,waist:68,hips:96}},{id:"molochnaya-shuba",article:"2101",name:"Шуба с объёмными рукавами",category:"outerwear",price:7890,sizes:["42","44","46","48"],colors:[g("Молочный","#e3d8c6","outerwear-1","outerwear-2"),g("Графитовый","#4b4949","colors-1")],description:"Короткая шуба из мягкого искусственного меха. Свободный крой оставляет место для джемпера, а скрытые застёжки сохраняют чистую линию борта.",material:"Искусственный мех",fit:"Свободный",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"zamshevaya-sumka",article:"2102",name:"Замшевая сумка-багет",category:"bags",price:3490,sizes:[],colors:[g("Шоколадный","#5a3d32","bags-1","bags-2"),g("Тауп","#a88d75","colors-2")],description:"Компактная сумка с короткой ручкой и скрытой застёжкой. Внутри помещаются телефон, ключи и небольшой кошелёк.",material:"Искусственная замша",dimensions:"27 × 15 × 7 см"},{id:"palto-s-poyasom",article:"2103",name:"Шерстяное пальто с поясом",category:"outerwear",price:9290,sizes:["42","44","46","48"],colors:[g("Какао","#523b31","outerwear-3","outerwear-4")],description:"Длинное пальто с широкими лацканами. Съёмный пояс позволяет свободно носить пальто или подчеркнуть талию.",material:"Шерстяная смесовая ткань",fit:"Прямой",model:{height:173,measurements:"87–65–93",size:"44"}},{id:"kardigan-v-rubchik",article:"2104",name:"Кардиган в рубчик",category:"knit",price:2890,sizes:["42","44","46"],colors:[g("Серый","#91908d","knit-1","knit-2"),g("Тёмно-синий","#2b394b","colors-3")],description:"Кардиган с круглым вырезом и мелкими пуговицами. Тонкий трикотаж удобно носить как самостоятельный верх или поверх футболки.",material:"Смесовый трикотаж",fit:"Прилегающий",model:{height:170,measurements:"86–64–92",size:"44"}},{id:"trikotazhnoe-plate",article:"2105",name:"Трикотажное платье миди",category:"dresses",price:4390,sizes:["42","44","46","48"],colors:[g("Мокко","#57433b","dresses-1","dresses-2"),g("Сланцевый","#65686e","colors-4")],description:"Миди из эластичного трикотажа с длинными рукавами и вырезом лодочкой. Вертикальный рубчик подчёркивает силуэт.",material:"Вискозный трикотаж",fit:"Прилегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"sumka-cherez-plecho",article:"2106",name:"Сумка через плечо",category:"bags",price:3190,sizes:[],colors:[g("Чёрный","#272525","bags-3","bags-4")],description:"Овальная сумка с тонким регулируемым ремнём. Гладкая поверхность и лаконичная форма подходят для повседневных образов.",material:"Искусственная кожа",dimensions:"23 × 16 × 6 см"},{id:"bordovyy-dzhemper",article:"2107",name:"Джемпер свободного кроя",category:"knit",price:3290,sizes:["42","44","46","48"],colors:[g("Бордовый","#623342","knit-3","knit-4")],description:"Объёмный джемпер с круглым вырезом и спущенной линией плеча. Ворот, манжеты и низ связаны плотной резинкой.",material:"Шерстяной смесовый трикотаж",fit:"Свободный",model:{height:172,measurements:"87–65–93",size:"44"}},{id:"plate-s-zapahom",article:"2108",name:"Платье миди с запахом",category:"dresses",price:4790,sizes:["42","44","46","48","50"],colors:[g("Чёрный","#252526","dresses-3","dresses-4")],description:"Платье с мягким запахом и длинными рукавами. Тонкий пояс регулирует посадку, а подвижная ткань красиво ложится в складки.",material:"Вискозная смесовая ткань",fit:"Полуприлегающий",model:{height:174,measurements:"88–66–94",size:"44"}},{id:"chernye-leginsy-klesh",article:"2109",name:"Легинсы клёш с высокой посадкой",category:"leggings",price:2390,sizes:["42","44","46","48"],colors:[g("Чёрный","#252525","leggings-1","leggings-2")],description:"Чёрные легинсы с широким поясом. Эластичная ткань облегает бёдра, а штанины расширяются от колена.",material:"Эластичный трикотаж",fit:"Облегающий, клёш от колена"}],m=new Map(M.map(t=>[t.id,t])),p=document.querySelector("#app"),u=document.querySelector("#dialog"),y=document.querySelector("#notice"),D=document.querySelector("#notice-status"),yt=document.querySelector('[name="theme-color"]'),f={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},J=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],vt=[["catalog-graphite-cutout","chernyy-trikotazhnyy-komplekt","Тёмно-графитовый комплект на модели"],["catalog-jacket-cutout","kurtka-so-stoykoy","Куртка с воротником-стойкой на модели"],["catalog-coat-cutout","molochnaya-shuba","Молочная шуба на модели"]],$t=5500,kt={grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="M21.5 3.8 2.9 11c-.8.3-.8.8-.2 1l4.8 1.5 11-7c.5-.3.9-.1.5.2l-8.9 8-.4 4.5c.6 0 .8-.3 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.9l3.2-14.4c.3-1.3-.5-1.5-1.4-.9Z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="17.5" cy="6.8" r="1.2"/>',tiktok:'<path d="M14 2h3.2a5.1 5.1 0 0 0 4.8 4.9v3.2a8.5 8.5 0 0 1-4.8-1.5v7a6.4 6.4 0 1 1-6.4-6.4l1 .1v3.3a3.1 3.1 0 1 0 2.2 3V2Z"/>'};function n(t){return`<svg class="icon icon--${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${kt[t]}</svg>`}function b(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const wt=new Intl.NumberFormat("ru-RU"),k=t=>t===null?"Цена уточняется":`${wt.format(t)} ₽`;function I(t,e){try{return JSON.parse(localStorage.getItem(`store:${t}`))??e}catch{return e}}function T(t,e){try{localStorage.setItem(`store:${t}`,JSON.stringify(e))}catch{}}const X=I("favorites",[]),$=new Set(Array.isArray(X)?X.filter(t=>m.has(t)):[]),Z=I("cart",[]);let h=Array.isArray(Z)?Z.filter(qt):[];const E=new Map,U=new Map,C=new Map,Y=I("theme","light");let w=Y==="black"||Y==="dark"?"black":"light",z={page:"catalog",hash:f.catalog},l=K(),F,N,O,x;Q();history.scrollRestoration="manual";j("page");function qt(t){const e=t&&m.get(t.id);return!!(e&&e.price!==null&&e.colors[t.color]&&(e.sizes.length?e.sizes.includes(t.size):t.size===null)&&Number.isInteger(t.quantity)&&t.quantity>0)}function K(){const t=!location.hash||location.hash==="#/"?f.catalog:location.hash,[e,a]=t.slice(1).split("?"),s=new URLSearchParams(a),o=/^\/product\/([a-z0-9-]+)$/.exec(e),r=o?"product":Object.keys(f).find(d=>f[d].slice(1)===e)||"missing",i=s.get("sort"),c=s.get("category");return{hash:t,page:r,product:o&&m.get(o[1]),sort:["asc","desc"].includes(i)?i:"",category:Object.hasOwn(G,c)?c:""}}function B({sort:t="",category:e=""}={}){const a=new URLSearchParams;return t&&a.set("sort",t),e&&a.set("category",e),f.catalog+(a.size?`?${a}`:"")}function q(t){return`#/product/${t.id}`}function Q(){document.documentElement.dataset.theme=w,yt.content=w==="black"?"#000000":"#ffffff",p.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",tt())}function tt(){return w==="black"?"Включить белую тему":"Включить чёрную тему"}function et(){return h.reduce((t,e)=>t+e.quantity,0)}function at(t){const e=l.page==="product"?z.page:l.page;return`<nav class="nav nav--${t}" aria-label="Разделы магазина">
    ${J.map(([a,s,o])=>{const r=a==="cart"?et():0,i=a===e;return`<a href="${f[a]}" ${i?'aria-current="page"':""}>
        <span class="nav-icon">${n(o)}${a==="cart"?`<span class="nav-count" ${r?"":"hidden"} aria-hidden="true">${r}</span>`:""}</span>
        <span>${s}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${r?`, товаров: ${r}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function St(){return`<header class="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${f.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${at("desktop")}
      ${xt()}
    </div>
  </header>`}function zt(){return`<div class="mobile-dock">${at("mobile")}</div>`}function xt(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${tt()}">
    ${n("theme-star")}${n("theme-moon")}
  </button>`}function H(t){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${t}</h1></div>`}function At(){const t=M.filter(a=>!l.category||a.category===l.category),e=l.sort==="asc"?1:-1;return l.sort?t.sort((a,s)=>a.price===null||s.price===null?+(a.price===null)-+(s.price===null):e*(a.price-s.price)):t}function Mt(){const t=At(),e=[["","Все вещи"],...Object.entries(G).filter(([a])=>M.some(s=>s.category===a))];return`<div class="shell content-shell catalog-shell">
    <h1 class="sr-only" id="page-title" tabindex="-1">Каталог</h1>
    ${l.category?"":Ct()}
    <nav class="catalog-categories" aria-label="Категории товаров">
      ${e.map(([a,s])=>`<a href="${B({...l,category:a})}"${a===l.category?' aria-current="page"':""}>${s}</a>`).join("")}
    </nav>
    <div class="catalog-tools">
      <span class="catalog-count">${Tt(t.length)}</span>
      <label class="sort"><span class="sr-only">Сортировка</span>
        <select id="sort-order">
          ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,s])=>`<option value="${a}" ${a===l.sort?"selected":""}>${s}</option>`).join("")}
        </select>${n("down")}
      </label>
    </div>
    ${t.length?st(t):P("grid","В этой категории пока нет товаров","","Все вещи",f.catalog)}
  </div>
  ${Lt(e)}`}function Lt(t){return`<footer class="catalog-footer">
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
              <span role="img" aria-label="Telegram">${n("telegram")}</span>
            </div>
          </section>
          <section>
            <h3>Соцсети</h3>
            <div class="catalog-footer-icons">
              <a href="https://t.me/Adilial_shop" target="_blank" rel="noopener noreferrer" aria-label="Telegram">${n("telegram")}</a>
              <a href="https://www.tiktok.com/@adilial_shop?_r=1&amp;_t=ZP-9C5SvniDajn" target="_blank" rel="noopener noreferrer" aria-label="TikTok">${n("tiktok")}</a>
              <a href="https://www.instagram.com/adilial_shop?cnvx=MXB5NmVyYnlheXJmcA%3D%3D&amp;utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${n("instagram")}</a>
            </div>
          </section>
        </div>
      </div>
    </div>
  </footer>`}function Ct(){return`<section class="catalog-feature" aria-label="Подборка образов" data-gallery="catalog-feature">
    <div class="gallery-track" tabindex="0" aria-label="Фото подборки">
      ${vt.map(([t,e,a])=>`<a class="gallery-shot" draggable="false" href="${q(m.get(e))}">
        <img src="/adilial/images/${t}.webp" alt="${b(a)}" decoding="async" draggable="false">
      </a>`).join("")}
    </div>
  </section>`}function Tt(t){const e=new Intl.PluralRules("ru").select(t);return`${t} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[e]}`}function P(t,e,a,s,o){return`<section class="empty">
    <span class="empty-symbol">${n(t)}</span>
    <h2>${e}</h2>${a?`<p>${a}</p>`:""}
    ${s?`<a class="button button--primary" href="${o}">${s}</a>`:""}
  </section>`}function st(t){return`<div class="product-grid">${t.map(e=>it(e)).join("")}</div>`}function L(t,e,a=!0,s=!1){return`<img ${t.endsWith("-flat")?'class="photo--contained" ':""}src="/adilial/images/${t}.webp" alt="${b(e)}" width="${s?750:540}" height="${s?900:660}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function ot(t,e,a=0){const s=e==="card",o=t.colors[a].photos,r=`${t.name}, ${t.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${e}" data-gallery="${e}:${t.id}:${a}">
    <div class="gallery-track" ${o.length>1?'tabindex="0"':""} aria-label="${b(`Фото: ${t.name}`)}">
      ${o.map((i,c)=>{const d=L(i,`${r}, фото ${c+1}`,s||c>0,!s);return s?`<a class="gallery-shot" href="${q(t)}" tabindex="-1">${d}</a>`:`<div class="gallery-shot">${d}</div>`}).join("")}
    </div>
    ${!s&&o.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${o.map((i,c)=>`<button type="button" data-slide="${c}" aria-label="Фото ${c+1}" aria-pressed="${c===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!s&&o.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${n("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${n("next")}</button>`:""}
  </div>`}function R(t,e=""){const a=$.has(t.id);return`<button class="icon-button favorite-button ${e}" data-favorite="${t.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${t.name}">${n("heart")}</button>`}function rt(t){return`<span class="product-size">${b(t)}</span>`}function it(t,{swipePhotos:e=!0}={}){return`<article class="product-card">
    <div class="card-media">
      ${e?ot(t,"card"):`<div class="gallery-track related-product-cover">
        <a class="gallery-shot" href="${q(t)}" tabindex="-1">${L(t.colors[0].photos[0],t.name)}</a>
      </div>`}
      ${R(t,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${t.id}" aria-label="Выбрать вариант: ${t.name}">${n("bag")}</button>
    </div>
    <a class="card-content" href="${q(t)}" aria-label="${b(t.name)}">
      <h2>${t.name}</h2>
      <p class="card-price">${k(t.price)}</p>
    </a>
  </article>`}function Pt(){const t=M.filter(e=>$.has(e.id));return`<div class="shell content-shell">
    ${H("Избранное")}
    ${t.length?st(t):P("heart","В избранном пока ничего нет")}
  </div>`}function jt(t){return{size:t.sizes.length===1?t.sizes[0]:null,color:0}}function _(t){return E.has(t.id)||E.set(t.id,jt(t)),E.get(t.id)}function Et(t,e){return t.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${t.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===e.size?"checked":""}>${rt(a)}</label>`).join("")}</div>
  </fieldset>`:""}function Nt(t){const e=t.category==="leggings";return`<details class="specs size-guide">
    <summary>Размерная сетка${n("down")}</summary>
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
  </details>`}function Ot(t){const e=_(t),a=t.price!==null&&t.sizes.length>0,s=J.find(([i])=>i===z.page)[1],o=t.modelMeasurements,r=[["Артикул",t.article],["Рост модели",o&&`${o.height} см`],["Грудь, талия, бёдра",o&&`${o.bust}–${o.waist}–${o.hips} см`],["Материал",t.material],["Крой",t.fit],["Габариты",t.dimensions]].filter(([,i])=>i);return`<div class="shell detail">
    <div class="detail-tools">
      <a class="back-link" href="${b(z.hash)}">${n("back")} ${s}</a>
      <div class="detail-actions">
        <button type="button" class="icon-button" data-share aria-label="Поделиться">${n("share")}</button>
        ${R(t)}
      </div>
    </div>
    <div class="detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${ot(t,"detail")}</div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${t.name}</h1>
        <p class="detail-price">${k(t.price)}</p>
        ${a?`<form class="purchase" data-purchase="${t.id}">
          ${Et(t,e)}
          <button type="submit" class="button button--primary detail-buy">${n("bag")} Добавить в корзину</button>
        </form>`:`<p class="purchase-note">${nt(t)}</p>`}
        <details class="specs">
          <summary>Характеристики${n("down")}</summary>
          ${r.length?`<dl>${r.map(([i,c])=>`<div><dt>${i}</dt><dd>${c}</dd></div>`).join("")}</dl>`:'<p class="purchase-note">Характеристики уточняются.</p>'}
        </details>
        ${Nt(t)}
      </section>
    </div>
    ${Dt(t)}
  </div>`}function Dt(t){const e=M.filter(r=>r.id!==t.id),a=e.filter(r=>r.category===t.category),s=e.filter(r=>r.category!==t.category&&r.category!=="bags"&&r.price!==null),o=[...a,...s].slice(0,4);return o.length?`<section class="related-products" aria-labelledby="related-products-title">
    <h2 id="related-products-title">Похожие товары</h2>
    <div class="product-grid related-products-track" tabindex="0" role="group" aria-labelledby="related-products-title">
      ${o.map(r=>it(r,{swipePhotos:!1})).join("")}
    </div>
  </section>`:""}function It(){const t=h.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${h.map((e,a)=>{const s=m.get(e.id),o=s.colors[e.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${q(s)}">${L(o.photos[0],s.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${s.name}${e.size?`, размер ${e.size}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${q(s)}">${s.name}</a></h2>
          <ul class="cart-variant">${W(s,e.size).map(r=>`<li>${r}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${k(s.price*e.quantity)}</strong>
            ${e.quantity>1?`<span>${k(s.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${e.quantity===1?"disabled":""}>${n("minus")}</button>
              <span>${e.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${n("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${R(s)}
              <button class="icon-button" type="button" data-remove="${a}" aria-label="Убрать из корзины: ${s.name}">${n("trash")}</button>
            </div>
          </div>
        </div>
      </li>`}).join("")}</ul>
    </div>
    <aside class="cart-total" aria-label="Итого по выбранным товарам">
      <div><strong>Итого</strong><strong data-selected-total aria-live="polite"></strong></div>
      <button class="button button--primary" type="button" data-open-checkout>Оформить заказ</button>
    </aside>
  </div>`:P("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",f.catalog);return`<div class="shell content-shell">
    ${H("Корзина")}
    ${t}
  </div>`}function Ft(){return`<div class="shell content-shell">${H("Страница не найдена")}${P("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",f.catalog)}</div>`}function j(t=""){const e={catalog:Mt,favorites:Pt,cart:It},a=l.page==="product"&&l.product?Ot(l.product):(e[l.page]||Ft)(),s=document.activeElement,o=!t&&s?.dataset.quantity!==void 0?[s.dataset.quantity,s.dataset.delta]:null;if(document.body.dataset.page=l.page,p.innerHTML=`${St()}<main id="main-content" data-entrance="${t}">${a}</main>${zt()}`,x=document.querySelector("#page-title"),document.title=`${x.textContent.trim()} — Adilial`,Bt(p),Ht(),mt(),o){const r=[...p.querySelectorAll(`[data-quantity="${o[0]}"]:not(:disabled)`)];(r.find(i=>i.dataset.delta===o[1])||r[0])?.focus({preventScroll:!0})}}function Bt(t){t.querySelectorAll("[data-gallery]").forEach(e=>{const a=e.querySelector(".gallery-track"),s=e.dataset.gallery,o=[...e.querySelectorAll("[data-slide]")],r=C.get(s)||0;a.scrollLeft=a.clientWidth*r,i(r),a.addEventListener("scroll",()=>{const c=Math.round(a.scrollLeft/(a.clientWidth||1));C.set(s,c),i(c)},{passive:!0});function i(c){o.forEach((d,v)=>d.setAttribute("aria-pressed",String(v===c))),e.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",c<=0),e.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",c>=o.length-1)}})}function A(t,e){const a=t.querySelector(".gallery-track"),s=Math.max(0,Math.min(e,a.children.length-1));a.scrollTo({left:a.clientWidth*s,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Ht(){clearTimeout(N);const t=p.querySelector(".catalog-feature");if(!t)return;const e=t.querySelector(".gallery-track"),a=matchMedia("(prefers-reduced-motion: reduce)");let s=null,o=!1,r;function i(){clearTimeout(N),!a.matches&&(N=setTimeout(()=>{if(t.getBoundingClientRect().bottom>0&&!document.hidden&&!u.open&&!s&&!t.querySelector(":focus-visible")&&!e.matches(":active")){const v=Math.round(e.scrollLeft/e.clientWidth);A(t,(v+1)%e.children.length)}i()},$t))}e.addEventListener("scroll",i,{passive:!0}),e.addEventListener("pointerdown",d=>{d.pointerType!=="mouse"||d.button!==0||(s={x:d.clientX,left:e.scrollLeft},o=!1)}),e.addEventListener("pointermove",d=>{if(!s)return;const v=s.x-d.clientX;!o&&Math.abs(v)<6||(o||(o=!0,e.setPointerCapture(d.pointerId),clearTimeout(r),e.classList.remove("is-settling"),e.classList.add("is-dragging")),e.scrollLeft=s.left+v)});function c(d){if(s){if(o){const v=s.x-d.clientX,ft=Math.round(s.left/e.clientWidth),bt=Math.abs(v)>=Math.min(64,e.clientWidth*.25)?Math.sign(v):0;e.classList.replace("is-dragging","is-settling"),A(t,ft+bt),r=setTimeout(()=>e.classList.remove("is-settling"),550)}s=null,i()}}e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c),e.addEventListener("pointerleave",d=>{o||c(d)}),e.addEventListener("click",d=>{o&&d.detail>0&&d.preventDefault(),o=!1}),i()}function Rt(t){if($.has(t)?$.delete(t):$.add(t),T("favorites",[...$]),l.page==="favorites"){const a=[...p.querySelectorAll("[data-favorite]")].findIndex(o=>o.dataset.favorite===t);j();const s=p.querySelectorAll("[data-favorite]");(s[a]||s[a-1]||x).focus({preventScroll:!0})}else p.querySelectorAll(`[data-favorite="${t}"]`).forEach(e=>{const a=$.has(t);e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${m.get(t).name}`)});$.has(t)?lt(m.get(t),"favorites"):V("Убрано из избранного")}function nt(t){return t.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function _t(t){const e=t.sizes.length&&t.price!==null;u.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${n("close")}</button>
    </div>
    ${e?`<div class="size-list" aria-label="Выберите размер">
      ${t.sizes.map(a=>`<button class="product-size quick-size" type="button" data-quick-size="${b(a)}" data-product="${t.id}" aria-label="Добавить размер ${b(a)} в корзину">${b(a)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${nt(t)}</p>`}
  </div>`,u.showModal()}function V(t){ct(`${n("check")}<span>${t}</span>`,t)}function W(t,e){return[e&&`Размер: ${rt(e)}`,t.article&&`Артикул: ${t.article}`].filter(Boolean)}function lt(t,e,a){const s=e==="cart",o=s?`Товар добавлен в корзину (${a.quantity})`:"Товар добавлен в избранное",r=t.colors[a?.color??0],i=W(t,a?.size);ct(`
    <div class="notice-heading">
      <strong>${o}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${n("close")}</button>
    </div>
    <div class="notice-item">
      ${L(r.photos[0],"",!1)}
      <div>
        <p>${t.name}</p>
        <ul>${i.map(c=>`<li>${c}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${f[e]}">Перейти ${s?"в корзину":"в избранное"}</a>
  `,`${o}: ${t.name}`,!0)}function ct(t,e,a=!1){S(),O=document.activeElement,y.classList.toggle("notice--product",a),y.innerHTML=t,y.hidden=!1,y.classList.add("is-visible"),D.textContent=e,F=setTimeout(a?ut:S,a?3e3:2300)}function ut(){y.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&y.matches(":hover")?F=setTimeout(ut,1e3):S()}function S(){clearTimeout(F),y.contains(document.activeElement)&&O?.isConnected&&O.focus({preventScroll:!0}),y.hidden=!0,y.classList.remove("is-visible"),y.textContent="",D.textContent=""}function dt(){T("cart",h);const t=et();document.querySelectorAll(".nav-count").forEach(e=>{e.textContent=t,e.hidden=t===0}),document.querySelectorAll(".cart-count-text").forEach(e=>{e.textContent=t?`, товаров: ${t}`:""})}function Vt(t){const e=m.get(t.dataset.purchase),a=_(e);if(!a.size){const s=t.querySelector('[data-option-group="size"]');s.querySelector(".option-error")?.remove();const o=document.createElement("p");o.className="option-error",o.setAttribute("role","alert"),o.textContent="Выберите размер",s.append(o),s.querySelector("input").focus({preventScroll:!0}),s.scrollIntoView({block:"center"});return}ht(e,a)}function ht(t,e){if(t.price===null||!t.sizes.includes(e.size))return;const a=h.find(o=>o.id===t.id&&o.color===e.color&&o.size===e.size),s=(a?.quantity??0)+1;a?a.quantity=s:h.push({id:t.id,...e,quantity:s}),dt(),u.open&&u.close(),lt(t,"cart",{...e,quantity:s})}function Wt(t){const e=t.closest("[data-purchase]");_(m.get(e.dataset.purchase)).size=t.value,t.closest("fieldset").querySelector(".option-error")?.remove()}async function Xt(){const t={title:l.product.name,url:location.href};try{navigator.share?await navigator.share(t):(await navigator.clipboard.writeText(t.url),V("Ссылка скопирована"))}catch(e){if(e.name==="AbortError")return;u.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${n("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${b(t.url)}" readonly autofocus></label>`,u.showModal(),u.querySelector("input").select()}}function Zt(t){const e=Number(t.dataset.remove??t.dataset.quantity);h[e]&&(t.hasAttribute("data-remove")?(h.splice(e,1),V("Товар убран из корзины")):h[e].quantity=Math.max(1,h[e].quantity+Number(t.dataset.delta)),dt(),j(),t.hasAttribute("data-remove")?(p.querySelectorAll("[data-remove]")[e]||p.querySelector("[data-remove]")||x).focus({preventScroll:!0}):D.textContent=`Количество: ${h[e].quantity}`)}function pt(){return h.filter(t=>t.selected!==!1)}function gt(t){return t.reduce((e,a)=>e+m.get(a.id).price*a.quantity,0)}function mt(){const t=p.querySelector("[data-cart-select-all]");if(!t)return;const e=pt();t.checked=e.length===h.length,t.indeterminate=e.length>0&&!t.checked,p.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=h[Number(a.dataset.cartSelect)].selected!==!1}),p.querySelector("[data-selected-total]").textContent=k(gt(e)),p.querySelector("[data-open-checkout]").disabled=e.length===0}function Ut(){const t=pt();t.length&&(S(),u.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Проверьте заказ</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${n("close")}</button>
  </div>
  <ul class="checkout-items">${t.map(e=>{const a=m.get(e.id),s=a.colors[e.color];return`<li>
      ${L(s.photos[0],"",!1)}
      <div><strong>${a.name}</strong>
        <p>${W(a,e.size).join(" · ")}</p>
        <p>${e.quantity} шт. · ${k(a.price*e.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Итого</strong><strong>${k(gt(t))}</strong></div>
  <div class="checkout-methods">
    <p class="checkout-note">Пример оформления. Заказ, данные и оплата не отправляются.</p>
    <details class="specs">
      <summary>Через Telegram${n("down")}</summary>
      <p class="purchase-note">Состав заказа открывается в чате магазина. Доставку и оплату подтверждает менеджер.</p>
      <button class="button button--secondary" type="button" data-checkout-example="telegram">Перейти в Telegram</button>
    </details>
    <details class="specs">
      <summary>На сайте${n("down")}</summary>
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
  </div>`,u.showModal())}function Yt(t){location.hash!==t&&(location.hash=t)}document.addEventListener("click",t=>{const e=t.target.closest('a[href^="#/"]');if(e){u.open&&u.contains(e)&&u.close(),e.getAttribute("href")===l.hash&&(t.preventDefault(),window.scrollTo(0,0));return}const a=t.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))w=w==="black"?"light":"black",T("theme",w),Q();else if(a.hasAttribute("data-favorite"))Rt(a.dataset.favorite);else if(a.hasAttribute("data-quick"))_t(m.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size"))ht(m.get(a.dataset.product),{color:0,size:a.dataset.quickSize});else if(a.hasAttribute("data-close-notice"))S();else if(a.hasAttribute("data-open-checkout"))Ut();else if(a.hasAttribute("data-checkout-example"))u.querySelector("[data-checkout-status]").textContent="Здесь откроется чат магазина с составом заказа. Ссылка пока не согласована.";else if(a.hasAttribute("data-close-dialog"))u.close();else if(a.hasAttribute("data-share"))Xt();else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))Zt(a);else if(a.hasAttribute("data-slide"))A(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const s=a.closest("[data-gallery]");A(s,(C.get(s.dataset.gallery)||0)+Number(a.dataset.galleryStep))}}});document.addEventListener("change",t=>{const e=t.target;if(e.hasAttribute("data-checkout-contact")){const a=e.form.querySelector("input"),s=e.value==="email";a.type=e.value,a.placeholder=s?"name@example.com":"+7 900 000-00-00",a.value="",e.form.querySelector("[data-contact-label]").textContent=s?"Электронная почта":"Телефон"}else e.id==="sort-order"?Yt(B({...l,sort:e.value})):e.hasAttribute("data-cart-select-all")||e.hasAttribute("data-cart-select")?(e.hasAttribute("data-cart-select-all")?h.forEach(a=>{a.selected=e.checked}):h[Number(e.dataset.cartSelect)].selected=e.checked,T("cart",h),mt()):e.matches('[data-purchase] input[type="radio"]')&&Wt(e)});document.addEventListener("keydown",t=>{if(!t.target.classList.contains("gallery-track"))return;const e=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:0;if(!e)return;t.preventDefault();const a=t.target.closest("[data-gallery]");A(a,(C.get(a.dataset.gallery)||0)+e)});document.addEventListener("submit",t=>{const e=t.target;e.hasAttribute("data-purchase")?(t.preventDefault(),Vt(e)):e.hasAttribute("data-checkout-preview")&&(t.preventDefault(),u.querySelector("[data-checkout-status]").textContent="На следующем шаге покупатель переходит к оплате, затем получает уведомление о статусе.")});u.addEventListener("click",t=>{if(t.target!==u)return;const{top:e,right:a,bottom:s,left:o}=u.getBoundingClientRect();(t.clientY<e||t.clientY>s||t.clientX<o||t.clientX>a)&&u.close()});window.addEventListener("hashchange",()=>{const t=l,e=document.activeElement;S(),U.set(t.hash,window.scrollY),u.open&&u.close(),l=K(),l.page==="product"&&Object.hasOwn(f,t.page)&&(z=t),j(t.page==="catalog"&&l.page==="catalog"?"catalog":"page");const a=t.page==="product"&&l.hash===z.hash&&U.get(l.hash)||0;let s=x;t.page==="catalog"&&l.page==="catalog"&&e.id==="sort-order"&&(s=p.querySelector("#sort-order"));const o=p.querySelector(".catalog-categories [aria-current]");e.closest(".catalog-categories")&&o&&(s=o),o?.scrollIntoView({block:"nearest",inline:"nearest"}),s.focus({preventScroll:!0}),window.scrollTo(0,a)});
