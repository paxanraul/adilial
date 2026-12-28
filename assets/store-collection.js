import{p as w,b as g,c as gt,e as C,d as Ht}from"./order-types-DtjKRcgF.js";const Z=[["A","Полуобхват талии"],["B","Полуобхват бёдер"],["C","Длина изделия"],["D","Ширина низа"]];function Nt(t){return t?.hem?Z:Z.slice(0,3)}function _([t,e,a]){return`M${t} ${e}H${a} M${t} ${e-4}v8 M${a} ${e-4}v8`}function U([t,e,a]){return[(t+a)/2,e]}function Dt({waist:t,hip:e,length:a,hem:o}){const[r,s]=a,n=[_(t),_(e),`M286 ${r}V${s} M282 ${r}h8 M282 ${s}h8`],c=[U(t),U(e),[286,(r+s)/2]];return o&&(n.push(_(o)),c.push(U(o))),`<svg class="measurement-lines" viewBox="0 0 320 400" aria-hidden="true">
      <path class="measurement-line-outline" d="${n.join(" ")}"/>
      <path d="${n.join(" ")}"/>
      ${c.map(([l,p],E)=>`
        <circle cx="${l}" cy="${p}" r="10"/>
        <text x="${l}" y="${p}">${Z[E][0]}</text>
      `).join("")}
    </svg>`}const Ot={"ghost-1213":[47,949,864,506],"ghost-1211":[97,929,864,506],"ghost-brown-flare":[74,938,864,506],"size-guide-wide-flare":[105,896,864,506],"ghost-1191":[144,869,785,500],"ghost-1191-fit":[111,892,785,500],"ghost-1190":[110,886,785,500],"ghost-1190-fit":[110,870,785,500],"ghost-1192":[110,895,785,500],"ghost-1193":[114,905,750,455],"ghost-1193-fit":[115,905,750,455],"ghost-1194":[82,917,750,455],"ghost-1194-fit":[80,890,750,455],"ghost-1183":[135,879,730,455],"ghost-1183-fit":[134,880,703,455],"ghost-1180-matched":[134,880,703,455],"ghost-1180":[83,885,762,455],"ghost-1187":[141,878,720,455],"ghost-1188":[110,893,720,455],"ghost-1196":[148,891,730,455],"ghost-1178":[111,899,730,455],"ghost-contrast":[158,855,720,455]},Wt=new Map(w.filter(t=>t.measurementGuide?.photo).map(t=>[t.id,t.measurementGuide.photo])),f=document.querySelector("#app"),i=document.querySelector("#dialog"),$=document.querySelector("#notice"),K=document.querySelector("#notice-status"),Bt=document.querySelector('[name="theme-color"]'),b={catalog:"#/catalog",favorites:"#/favorites",cart:"#/cart"},ft=[["catalog","Каталог","grid"],["favorites","Избранное","heart"],["cart","Корзина","bag"]],Rt=[["catalog-graphite-cutout","Тёмно-графитовый комплект на модели"],["catalog-coat-cutout","Молочная шуба на модели"]],Ft=5500,mt=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;document.documentElement.toggleAttribute("data-native-link-preview",mt);const _t={grid:'<rect x="3.5" y="3.5" width="6" height="6" rx=".7"/><rect x="14.5" y="3.5" width="6" height="6" rx=".7"/><rect x="3.5" y="14.5" width="6" height="6" rx=".7"/><rect x="14.5" y="14.5" width="6" height="6" rx=".7"/>',heart:'<path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7 7.1-7 1.7-1.7a5 5 0 0 0 0-7.1Z"/>',bag:'<path d="M4.6 8.5h14.8l1.2 12H3.4l1.2-12Z"/><path d="M8.2 10V6.6a3.8 3.8 0 0 1 7.6 0V10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14.5 6-6 6 6 6"/>',"arrow-left":'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="m9.5 6 6 6-6 6"/>',down:'<path d="m6 9.5 6 6 6-6"/>',"theme-star":'<path d="M12 3c.9 5.7 3.3 8.1 9 9-5.7.9-8.1 3.3-9 9-.9-5.7-3.3-8.1-9-9 5.7-.9 8.1-3.3 9-9Z"/>',"theme-moon":'<path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>',"new-tab":'<path d="M13 5h6v6m0-6-8 8m5 1v5H5V8h5"/>',link:'<path d="M10 13.5l4-4m-6 7.5-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m5-3 1-1a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M6 12h12m-6-6v12"/>',trash:'<path d="M4 6.5h16M9 6.5v-2h6v2m3 0-1 13H7l-1-13m4 4v5.5m4-5.5v5.5"/>',check:'<path d="m5 12 4 4L19 6"/>',telegram:'<path d="M21.5 3.8 2.9 11c-.8.3-.8.8-.2 1l4.8 1.5 11-7c.5-.3.9-.1.5.2l-8.9 8-.4 4.5c.6 0 .8-.3 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.9l3.2-14.4c.3-1.3-.5-1.5-1.4-.9Z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="17.5" cy="6.8" r="1.2"/>',tiktok:'<path d="M14 2h3.2a5.1 5.1 0 0 0 4.8 4.9v3.2a8.5 8.5 0 0 1-4.8-1.5v7a6.4 6.4 0 1 1-6.4-6.4l1 .1v3.3a3.1 3.1 0 1 0 2.2 3V2Z"/>'};function d(t){return`<svg class="icon icon--${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${_t[t]}</svg>`}function u(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const bt=new Intl.NumberFormat("ru-RU"),S=t=>t===null?"Цена уточняется":`${bt.format(t)} ₽`;function Q(t,e){try{return JSON.parse(localStorage.getItem(`store:${t}`))??e}catch{return e}}function O(t,e){try{localStorage.setItem(`store:${t}`,JSON.stringify(e))}catch{}}const T=await fetch("/adilial/catalog-collection.json?v=product-only",{signal:AbortSignal.timeout(3500)}).then(t=>t.ok?t.json():null).catch(()=>null);if(Array.isArray(T?.products)){w.splice(0,w.length,...T.products),g.clear();for(const t of w)g.set(t.id,t)}else{w.splice(0);g.clear()}const ct=Q("favorites",[]),y=new Set(Array.isArray(ct)?ct.filter(t=>g.has(t)):[]),dt=Q("cart",[]);let m=Array.isArray(dt)?dt.flatMap(t=>{const e=t&&g.get(t.id);if(!e)return[];const a=t.colorId===void 0?t.color:e.colors.findIndex((r,s)=>(r.id??String(s))===t.colorId),o={...t,color:a};return Ut(o)?[o]:[]}):[];const V=new Map,ut=new Map,Y=new Map,ht=Q("theme","light");let M=ht==="black"||ht==="dark"?"black":"light",j={page:"catalog",hash:b.catalog},h=$t(),tt,G,J,I;vt();history.scrollRestoration="manual";const X=new ResizeObserver(()=>{const t=f.querySelector(".catalog-categories"),e=t?.querySelector("[aria-current]");if(!e||t.scrollWidth<=t.clientWidth)return;const a=e.getBoundingClientRect(),o=t.getBoundingClientRect();t.scrollLeft+=a.left-o.left-(o.width-a.width)/2});H("page");function Ut(t){const e=t&&g.get(t.id);return!!(e&&e.price!==null&&e.colors[t.color]&&(e.sizes.length?e.sizes.includes(t.size):t.size===null)&&Number.isInteger(t.quantity)&&t.quantity>0)}function $t(){const t=!location.hash||location.hash==="#/"?b.catalog:location.hash,[e,a]=t.slice(1).split("?"),o=new URLSearchParams(a),r=/^\/product\/([a-z0-9-]+)$/.exec(e),s=r?"product":Object.keys(b).find(l=>b[l].slice(1)===e)||"missing",n=o.get("sort"),c=o.get("category");return{hash:t,page:s,product:r&&g.get(r[1]),sort:["asc","desc"].includes(n)?n:"",category:Object.hasOwn(gt,c)?c:""}}function et({sort:t="",category:e=""}={}){const a=new URLSearchParams;return t&&a.set("sort",t),e&&a.set("category",e),b.catalog+(a.size?`?${a}`:"")}function L(t){return`#/product/${t.id}`}function vt(){document.documentElement.dataset.theme=M,Bt.content=M==="black"?"#000000":"#ffffff",f.querySelector("[data-toggle-theme]")?.setAttribute("aria-label",yt())}function yt(){return M==="black"?"Включить белую тему":"Включить чёрную тему"}function wt(){return m.reduce((t,e)=>t+e.quantity,0)}function St(t){const e=h.page==="product"?j.page:h.page;return`<nav class="nav nav--${t}" aria-label="Разделы магазина">
    ${ft.map(([a,o,r])=>{const s=a==="cart"?wt():0,n=a===e;return`<a href="${b[a]}" ${n?'aria-current="page"':""}>
        <span class="nav-icon">${d(r)}${a==="cart"?`<span class="nav-count" ${s?"":"hidden"} aria-hidden="true">${s}</span>`:""}</span>
        <span>${o}</span>
        ${a==="cart"?`<span class="sr-only cart-count-text">${s?`, товаров: ${s}`:""}</span>`:""}
      </a>`}).join("")}
  </nav>`}function Vt(){return`<header class="site-header${h.product?" site-header--product":""}">
    <div class="shell header-inner">
      <a class="wordmark" href="${b.catalog}" aria-label="Adilial — каталог">
        <span class="wordmark-image" aria-hidden="true"></span>
      </a>
      ${St("desktop")}
      ${Zt()}
    </div>
  </header>`}function Gt(t){return`<div class="detail-toolbar">
      <div class="shell detail-tools">
        <a class="back-link" href="${u(j.hash)}">${d("back")} ${ft.find(([e])=>e===j.page)[1]}</a>
        <div class="detail-actions">
          <button type="button" class="icon-button" data-share aria-label="Поделиться">${d("share")}</button>
          ${R(t)}
        </div>
      </div>
    </div>`}function Xt(){return`<div class="mobile-dock">${St("mobile")}</div>`}function Zt(){return`<button type="button" class="icon-button theme-switch" data-toggle-theme aria-label="${yt()}">
    ${d("theme-star")}${d("theme-moon")}
  </button>`}function at(t){return`<div class="page-heading"><h1 id="page-title" tabindex="-1">${t}</h1></div>`}function Yt(){const t=w.filter(a=>!h.category||a.category===h.category),e=h.sort==="asc"?1:-1;return h.sort?t.sort((a,o)=>a.price===null||o.price===null?+(a.price===null)-+(o.price===null):e*(a.price-o.price)):t}function Jt(){const t=Yt(),e=[["","Все вещи"],...Object.entries(gt).filter(([a])=>w.some(o=>o.category===a))];return`<div class="content-shell catalog-shell">
    <h1 class="sr-only" id="page-title" tabindex="-1">Каталог</h1>
    ${Qt()}
    <div class="shell">
      <nav class="catalog-categories" aria-label="Категории товаров">
        ${e.map(([a,o])=>`<a href="${et({...h,category:a})}"${a===h.category?' aria-current="page"':""}>${o}</a>`).join("")}
      </nav>
      <div class="catalog-tools">
        <span class="catalog-count">${te(t.length)}</span>
        <label class="sort"><span class="sr-only">Сортировка</span>
          <select id="sort-order">
            ${[["","По умолчанию"],["desc","По убыванию цены"],["asc","По возрастанию цены"]].map(([a,o])=>`<option value="${a}" ${a===h.sort?"selected":""}>${o}</option>`).join("")}
          </select>${d("down")}
        </label>
      </div>
      ${t.length?qt(t):W("grid","В этой категории пока нет товаров","","Все вещи",b.catalog)}
    </div>
  </div>
  ${Kt(e)}`}function Kt(t){return`<footer class="catalog-footer">
    <div class="shell">
      <div class="catalog-footer-main">
        <div class="catalog-footer-shop">
          <h2>Женский магазин одежды</h2>
          <a class="catalog-footer-catalog" href="#/catalog">Каталог</a>
        </div>
        <section aria-labelledby="footer-support">
          <h3 id="footer-support">Поддержка</h3>
          <div class="catalog-footer-icons">
            <a href="https://t.me/Adilial_shop" target="_blank" rel="noopener noreferrer" aria-label="Поддержка в Telegram">${d("telegram")}</a>
          </div>
        </section>
        <section aria-labelledby="footer-social">
          <h3 id="footer-social">Соцсети</h3>
          <div class="catalog-footer-icons">
            <a href="https://t.me/Adilial_shop" target="_blank" rel="noopener noreferrer" aria-label="Telegram">${d("telegram")}</a>
            <a href="https://www.tiktok.com/@adilial_shop?_r=1&amp;_t=ZP-9C5SvniDajn" target="_blank" rel="noopener noreferrer" aria-label="TikTok">${d("tiktok")}</a>
            <a href="https://www.instagram.com/adilial_shop?cnvx=MXB5NmVyYnlheXJmcA%3D%3D&amp;utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${d("instagram")}</a>
          </div>
        </section>
      </div>
      <nav class="catalog-footer-legal" aria-label="Документы и условия покупки">
        <ul>
          <li><a href="/adilial/offer.html">Публичная оферта</a></li>
          <li><a href="/adilial/privacy.html">Политика обработки данных</a></li>
          <li><a href="/adilial/delivery.html">Доставка и возврат</a></li>
        </ul>
      </nav>
    </div>
  </footer>`}function Qt(){return `<section class="shell catalog-feature" aria-label="Подборка образов" data-gallery="catalog-feature">
    <div class="gallery-track" tabindex="0" aria-label="Фото подборки">
      ${Rt.map(([e,o])=>`<div class="gallery-shot">
        <img src="/adilial/images/${e}${e==="test-photo-v2"?".jpg":".webp"}" alt="${u(o)}" decoding="async" draggable="false">
      </div>`).join("")}
    </div>
  </section>`}function te(t){const e=new Intl.PluralRules("ru").select(t);return`${t} ${{one:"товар",few:"товара",many:"товаров",other:"товара"}[e]}`}function W(t,e,a,o,r){return`<section class="empty">
    <span class="empty-symbol">${d(t)}</span>
    <h2>${e}</h2>${a?`<p>${a}</p>`:""}
    ${o?`<a class="button button--primary" href="${r}">${o}</a>`:""}
  </section>`}function qt(t){return`<div class="product-grid">${t.map(e=>Lt(e)).join("")}</div>`}function k(t,e,a=!0,o=!1){const r=t.startsWith("upload:")?`/media/${t.slice(7)}.webp`:`/adilial/images/${t}${t==="test-photo-v2"?".jpg":".webp"}`,s=t.startsWith("size-guide-"),n=t.startsWith("studio-")||t.startsWith("ghost-"),c=n?"photo--studio":t.endsWith("-flat")?"photo--contained":"",[l,p]=s?[640,772]:n?[800,1e3]:o?[750,900]:[540,660];return`<img${c?` class="${c}"`:""} src="${r}" alt="${u(e)}" width="${l}" height="${p}" ${a?'loading="lazy"':""} decoding="async" draggable="false">`}function kt(t,e){const a=Ot[t];if(!a)return`<div class="gallery-shot${t.startsWith("model-")?" gallery-shot--model":""}">${e}</div>`;const[o,r,s,n]=a,c=s/(r-o),l=n-500-((o+r)/2-500)*c;return`<div class="gallery-shot gallery-shot--framed" style="--scale:${c}; --shift:${l/10}%">${e}</div>`}function B(t,e,a=0){const o=e==="card",r=e==="viewer",s=t.colors[a].photos,n=`${t.name}, ${t.colors[a].name.toLocaleLowerCase("ru")}`;return`<div class="gallery gallery--${e}" data-gallery="${e}:${t.id}:${a}">
    <div class="gallery-track" ${!o&&s.length>1?'tabindex="0"':""} aria-label="${u(`Фото: ${t.name}`)}">
      ${s.map((c,l)=>{const p=k(c,o?"":`${n}, фото ${l+1}`,o||l>0,!o);return r?`<div class="gallery-shot">${p}</div>`:kt(c,o?p:`<button class="gallery-open" type="button" data-open-photo="${l}" aria-haspopup="dialog" aria-label="Открыть фото ${l+1} на весь экран">${p}</button>`)}).join("")}
    </div>
    ${!o&&!r&&s.length>1?`<div class="gallery-steps" aria-label="Ракурсы">
      ${s.map((c,l)=>`<button type="button" data-slide="${l}" aria-label="Фото ${l+1}" aria-pressed="${l===0}"><span></span></button>`).join("")}
    </div>`:""}
    ${!o&&s.length>1?`<button class="icon-button gallery-arrow gallery-arrow--prev" type="button" data-gallery-step="-1" aria-label="Предыдущее фото">${d("back")}</button><button class="icon-button gallery-arrow gallery-arrow--next" type="button" data-gallery-step="1" aria-label="Следующее фото">${d("next")}</button>`:""}
  </div>`}function R(t,e=""){const a=y.has(t.id);return`<button class="icon-button favorite-button ${e}" data-favorite="${t.id}" type="button" aria-pressed="${a}" aria-label="${a?"Убрать из избранного":"В избранное"}: ${u(t.name)}">${d("heart")}</button>`}function Mt(t){return`<span class="product-size">${u(t)}</span>`}function xt(t,e,a=!1){return t.colors.length<2?"":`<fieldset class="options color-options">
    <legend${a?"":' class="sr-only"'}>Цвет${a?` <span data-color-name aria-live="polite">${u(t.colors[e.color].name)}</span>`:""}</legend>
    <div class="color-list">${t.colors.map(({name:o,hex:r},s)=>`
      <button class="color-swatch" type="button" data-color-product="${t.id}" data-color-index="${s}" aria-label="${u(o)}" title="${u(o)}" aria-pressed="${s===e.color}">
        <span style="--swatch-color: ${r}"></span>
      </button>`).join("")}</div>
  </fieldset>`}function Lt(t,{swipePhotos:e=!0}={}){const a=v(t),o=t.colors[a.color].photos[0];return`<article class="product-card">
    <a class="card-link" href="${L(t)}" data-preview-product="${t.id}">
      ${e?B(t,"card",a.color):`<div class="gallery-track related-product-cover">
        ${kt(o,k(o,""))}
      </div>`}
      <div class="card-content">
        <h2>${u(t.name)}</h2>
        <p class="card-price">${S(t.price)}</p>
      </div>
    </a>
    ${e?xt(t,a):""}
    <div class="card-actions">
      ${R(t,"photo-action")}
      <button class="icon-button photo-action quick-button" type="button" data-quick="${t.id}" aria-label="Выбрать вариант: ${u(t.name)}">${d("bag")}</button>
    </div>
  </article>`}function ee(){const t=w.filter(e=>y.has(e.id));return`<div class="shell content-shell">
    ${at("Избранное")}
    ${t.length?qt(t):W("heart","В избранном пока ничего нет")}
  </div>`}function ae(t){return{size:t.sizes.length===1?t.sizes[0]:null,color:0}}function v(t){return V.has(t.id)||V.set(t.id,ae(t)),V.get(t.id)}function N(t,e){return(t.sizes.length?t.sizes:[null]).every(a=>C(t,e,a)===0)}function At(t,e){return t.sizes.length?`<fieldset class="options size-options" data-option-group="size">
    <legend>Размер</legend>
    <div class="size-list">${t.sizes.map(a=>`<label class="size-option"><input class="sr-only" type="radio" name="size" value="${a}" ${a===e.size?"checked":""}${C(t,e.color,a)===0?" disabled":""}>${Mt(a)}</label>`).join("")}</div>
  </fieldset>`:""}function oe(t){const e=Nt(t.measurementGuide),a=t.measurementGuide?.photo??Wt.get(t.id)??t.colors[0].photos[0];return`<details class="specs size-guide" open>
    <summary>Размерная сетка${d("down")}</summary>
    ${t.measurementGuide?`<figure class="measurement-figure">
      <div class="measurement-diagram">
        ${k(a,t.name)}
        ${Dt(t.measurementGuide)}
      </div>
      <figcaption class="measurement-caption">
        ${e.map(([o,r])=>`<span><strong>${o}</strong> — ${r}</span>`).join("")}
      </figcaption>
    </figure>`:""}
    ${t.measurements?`<table class="measurement-table">
      <caption>Замеры изделия, см</caption>
      <thead><tr><th scope="col"><span class="sr-only">Замер</span></th>${t.measurements.map(([o])=>`<th scope="col">${u(o)}</th>`).join("")}</tr></thead>
      <tbody>${e.map(([o,r],s)=>`<tr>
        <th scope="row" aria-label="${o} — ${r}">${o}</th>${t.measurements.map(([,...n])=>`<td>${bt.format(n[s])}</td>`).join("")}
      </tr>`).join("")}</tbody>
    </table>`:'<p class="purchase-note">Точные замеры уточняются.</p>'}
  </details>`}function se(t){const e=v(t),a=t.price!==null,o=N(t,e.color),r=t.modelMeasurements,s=[["Артикул",t.article||pendingCharacteristic(t)],["Цвет",t.colors[e.color].name],[t.sizes.length===1?"Размер":"Размерный ряд",t.sizes.join(", ")||pendingCharacteristic(t, true)],["Рост модели",r?.height?`${r.height} см`:pendingCharacteristic(t, true)],["Грудь, талия, бёдра",r&&`${r.bust}–${r.waist}–${r.hips} см`],["Размер на модели",r?.size],["Состав",t.material||pendingCharacteristic(t)],["Крой",t.fit],["Габариты",t.dimensions]].filter(([,n])=>n);return`<div class="detail">
    <div class="shell detail-grid">
      <div class="detail-media-frame">
        <div id="detail-media">${B(t,"detail",e.color)}</div>
      </div>
      <section class="detail-info">
        <h1 id="page-title" tabindex="-1">${u(t.name)}</h1>
        <p class="detail-price">${S(t.price)}</p>
        ${xt(t,e,!0)}
        ${t.description?`<p class="product-description">${u(t.description)}</p>`:""}
        ${a?`<form class="purchase" data-purchase="${t.id}">
          ${At(t,e)}
          <button type="submit" class="button button--primary detail-buy"${o?" disabled":""}>${o?"Нет в наличии":`${d("bag")} Добавить в корзину`}</button>
        </form>`:t.measurements?"":`<p class="purchase-note">${Ct(t)}</p>`}
        <details class="specs" open>
          <summary>Характеристики${d("down")}</summary>
          <dl>${s.map(([n,c])=>`<div><dt>${n}</dt><dd${n==="Цвет"?" data-color-name":""}>${u(c)}</dd></div>`).join("")}</dl>
        </details>
        ${oe(t)}
      </section>
    </div>
    ${re(t)}
  </div>`}function re(t){const e=w.filter(s=>s.id!==t.id),a=e.filter(s=>s.category===t.category),o=e.filter(s=>s.category!==t.category&&s.category!=="bags"&&s.price!==null),r=[...a,...o].slice(0,4);return r.length?`<section class="shell related-products" aria-labelledby="related-products-title">
    <h2 id="related-products-title">Похожие товары</h2>
    <div class="product-grid related-products-track" tabindex="0" role="group" aria-labelledby="related-products-title">
      ${r.map(s=>Lt(s,{swipePhotos:!1})).join("")}
    </div>
  </section>`:""}function ne(){const t=m.length?`<div class="cart-layout">
    <div>
      <label class="cart-select-all"><input type="checkbox" data-cart-select-all> Выбрать всё</label>
      <ul class="cart-list">${m.map((e,a)=>{const o=g.get(e.id),r=o.colors[e.color];return`<li class="cart-item">
        <div class="cart-image">
          <a class="cart-photo" href="${L(o)}">${k(r.photos[0],o.name)}</a>
          <label class="cart-item-select">
            <input type="checkbox" data-cart-select="${a}" aria-label="Выбрать ${u(o.name)}${e.size?`, размер ${u(e.size)}`:""}">
          </label>
        </div>
        <div class="cart-item-info">
          <h2><a href="${L(o)}">${u(o.name)}</a></h2>
          <ul class="cart-variant">${rt(o,e.size).map(s=>`<li>${s}</li>`).join("")}</ul>
          <p class="cart-price">
            <strong>${S(o.price*e.quantity)}</strong>
            ${e.quantity>1?`<span>${S(o.price)} за шт.</span>`:""}
          </p>
          <div class="cart-item-controls">
            <div class="quantity" role="group" aria-label="Количество">
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="-1" aria-label="Уменьшить количество" ${e.quantity===1?"disabled":""}>${d("minus")}</button>
              <span>${e.quantity}</span>
              <button class="icon-button" type="button" data-quantity="${a}" data-delta="1" aria-label="Увеличить количество">${d("plus")}</button>
            </div>
            <div class="cart-item-actions">
              ${R(o)}
              <button class="icon-button" type="button" data-remove="${a}" aria-label="Убрать из корзины: ${u(o.name)}">${d("trash")}</button>
            </div>
          </div>
        </div>
      </li>`}).join("")}</ul>
    </div>
    <aside class="cart-total" aria-label="Итого по выбранным товарам">
      <div><strong>Итого</strong><strong data-selected-total aria-live="polite"></strong></div>
      <button class="button button--primary" type="button" data-open-checkout>Оформить заказ</button>
    </aside>
  </div>`:W("bag","Корзина пустая","Перейдите в каталог, чтобы выбрать товары.","Перейти к товарам",b.catalog);return`<div class="shell content-shell">
    ${at("Корзина")}
    ${t}
  </div>`}function le(){return`<div class="shell content-shell">${at("Страница не найдена")}${W("grid","Загляните в каталог","Здесь собраны все товары магазина.","Перейти к товарам",b.catalog)}</div>`}function H(t=""){const e={catalog:Jt,favorites:ee,cart:ne},a=h.page==="product"&&h.product?se(h.product):(e[h.page]||le)(),o=document.activeElement,r=!t&&o?.dataset.quantity!==void 0?[o.dataset.quantity,o.dataset.delta]:null;document.body.dataset.page=h.page;const s=h.product?Gt(h.product):"";f.innerHTML=`${Vt()}<main id="main-content" data-entrance="${t}">${s}${a}</main>${Xt()}`,I=document.querySelector("#page-title"),document.title=`${I.textContent.trim()} — Adilial`,ot(f),ce(),X.disconnect();const n=f.querySelector(".catalog-categories");n&&(X.observe(n),X.observe(n.querySelector("[aria-current]")));const c=f.querySelector(".related-products-track");if(c&&zt(c),It(),r){const l=[...f.querySelectorAll(`[data-quantity="${r[0]}"]:not(:disabled)`)];(l.find(p=>p.dataset.delta===r[1])||l[0])?.focus({preventScroll:!0})}}function ot(t){t.querySelectorAll("[data-gallery]").forEach(e=>{const a=e.querySelector(".gallery-track"),o=e.dataset.gallery,r=[...e.querySelectorAll("[data-slide]")],s=Y.get(o)||0;a.scrollLeft=a.clientWidth*s,n(s),a.addEventListener("scroll",()=>{const c=st(a);Y.set(o,c),n(c)},{passive:!0});function n(c){r.forEach((l,p)=>l.setAttribute("aria-pressed",String(p===c))),e.querySelector(".gallery-arrow--prev")?.toggleAttribute("disabled",c<=0),e.querySelector(".gallery-arrow--next")?.toggleAttribute("disabled",c>=a.childElementCount-1)}})}function st(t){return Math.round(t.scrollLeft/(t.clientWidth||1))}function ie(t, keyboardActivation){const e=t.closest("[data-gallery]"),[,a,o]=e.dataset.gallery.split(":"),r=g.get(a),s=Number(t.dataset.openPhoto);i.innerHTML=`<div class="photo-viewer">
    <h2 class="sr-only" id="dialog-title">Фотографии товара</h2>
    ${B(r,"viewer",Number(o))}
    <button class="icon-button photo-viewer-close" type="button" data-close-dialog autofocus aria-label="Закрыть фото">${d("close")}</button>
  </div>`;const n=i.querySelector("[data-gallery]");Y.set(n.dataset.gallery,s),preparePhotoViewerFocus(t, i, keyboardActivation),t.focus({preventScroll:!0}),i.showModal(),ot(i)}function D(t,e){const a=t.querySelector(".gallery-track"),o=Math.max(0,Math.min(e,a.children.length-1));a.scrollTo({left:a.clientWidth*o,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function ce(){clearTimeout(G);const t=f.querySelector(".catalog-feature");if(!t)return;const e=t.querySelector(".gallery-track"),a=matchMedia("(prefers-reduced-motion: reduce)");function o(){clearTimeout(G),!a.matches&&(G=setTimeout(()=>{if(t.getBoundingClientRect().bottom>0&&!document.hidden&&!i.open&&!t.querySelector(":focus-visible")&&!e.matches(":active, .is-dragging")){const s=Math.round(e.scrollLeft/e.clientWidth);D(t,(s+1)%e.children.length)}o()},Ft))}e.addEventListener("scroll",o,{passive:!0}),zt(e),o()}function zt(t){let e=null,a=!1,o;t.addEventListener("dragstart",s=>s.preventDefault()),t.addEventListener("pointerdown",s=>{s.pointerType!=="mouse"||s.button!==0||s.target.closest("button")||(e={id:s.pointerId,x:s.clientX,left:t.scrollLeft},a=!1)}),t.addEventListener("pointermove",s=>{if(e?.id!==s.pointerId)return;const n=e.x-s.clientX;!a&&Math.abs(n)<6||(a||(a=!0,t.setPointerCapture(s.pointerId),clearTimeout(o),t.classList.remove("is-settling"),t.classList.add("is-dragging")),t.scrollLeft=e.left+n)});function r(s){if(e?.id===s.pointerId){if(a){const n=e.x-s.clientX,c=de(t,e.left,n);t.classList.replace("is-dragging","is-settling"),t.scrollTo({left:c,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),o=setTimeout(()=>t.classList.remove("is-settling"),550)}e=null}}t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("pointerleave",s=>{a||r(s)}),t.addEventListener("click",s=>{a&&s.detail>0&&s.preventDefault(),a=!1})}function de(t,e,a){const o=t.firstElementChild,r=t.scrollWidth-t.clientWidth,s=[...new Set([...t.children].map(l=>Math.min(r,l.offsetLeft-o.offsetLeft)))],n=l=>s.reduce((p,E,F)=>Math.abs(E-l)<Math.abs(s[p]-l)?F:p,0),c=n(t.scrollLeft);return c!==n(e)||Math.abs(a)<Math.min(64,o.clientWidth*.25)?s[c]:s[c+Math.sign(a)]??s[c]}function ue(t){if(y.has(t)?y.delete(t):y.add(t),O("favorites",[...y]),h.page==="favorites"){const a=[...f.querySelectorAll("[data-favorite]")].findIndex(r=>r.dataset.favorite===t);H();const o=f.querySelectorAll("[data-favorite]");i.open||(o[a]||o[a-1]||I).focus({preventScroll:!0})}document.querySelectorAll(`[data-favorite="${t}"]`).forEach(e=>{const a=y.has(t);e.setAttribute("aria-pressed",String(a)),e.setAttribute("aria-label",`${a?"Убрать из избранного":"В избранное"}: ${g.get(t).name}`)}),y.has(t)?Et(g.get(t),"favorites"):A("Убрано из избранного")}function Ct(t){return t.price===null&&t.sizes.length?"Цена уточняется.":t.price===null?"Цена и размеры уточняются.":"Покупка без выбора размера пока недоступна."}function he(t){const e=v(t),a=t.price!==null&&!N(t,e.color);if(a&&!t.sizes.length)return lt(t,e);i.innerHTML=`<div class="quick-purchase">
    <div class="panel-top">
      <h2 id="dialog-title" tabindex="-1" autofocus>Размер</h2>
      <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${d("close")}</button>
    </div>
    ${a?`<div class="size-list" aria-label="Выберите размер">
      ${t.sizes.map(o=>`<button class="product-size quick-size" type="button" data-quick-size="${u(o)}" data-product="${t.id}" aria-label="Добавить размер ${u(o)} в корзину"${C(t,e.color,o)===0?" disabled":""}>${u(o)}</button>`).join("")}
    </div>`:`<p class="purchase-note">${N(t,e.color)?"Нет в наличии.":Ct(t)}</p>`}
  </div>`,i.open?i.querySelector("#dialog-title").focus():i.showModal()}function A(t){Tt(`${d("check")}<span>${t}</span>`,t)}function rt(t,e){return[e&&`Размер: ${Mt(e)}`,t.article&&`Артикул: ${u(t.article)}`].filter(Boolean)}function Et(t,e,a){const o=e==="cart",r=o?`Товар добавлен в корзину (${a.quantity})`:"Товар добавлен в избранное",s=t.colors[(a??v(t)).color],n=rt(t,a?.size);Tt(`
    <div class="notice-heading">
      <strong>${r}</strong>
      <button class="icon-button" type="button" data-close-notice aria-label="Закрыть уведомление">${d("close")}</button>
    </div>
    <div class="notice-item">
      ${k(s.photos[0],"",!1)}
      <div>
        <p>${u(t.name)}</p>
        <ul>${n.map(c=>`<li>${c}</li>`).join("")}</ul>
      </div>
    </div>
    <a class="button button--primary" href="${b[e]}">Перейти ${o?"в корзину":"в избранное"}</a>
  `,`${r}: ${t.name}`,!0)}function Tt(t,e,a=!1){z(),J=document.activeElement,$.classList.toggle("notice--product",a),$.innerHTML=t,$.hidden=!1,$.classList.add("is-visible"),K.textContent=e,tt=setTimeout(a?Pt:z,a?3e3:2300)}function Pt(){$.contains(document.activeElement)||matchMedia("(hover: hover)").matches&&$.matches(":hover")?tt=setTimeout(Pt,1e3):z()}function z(){clearTimeout(tt),$.contains(document.activeElement)&&J?.isConnected&&J.focus({preventScroll:!0}),$.hidden=!0,$.classList.remove("is-visible"),$.textContent="",K.textContent=""}function nt(){O("cart",m);const t=wt();document.querySelectorAll(".nav-count").forEach(e=>{e.textContent=t,e.hidden=t===0}),document.querySelectorAll(".cart-count-text").forEach(e=>{e.textContent=t?`, товаров: ${t}`:""})}function pe(t){const e=g.get(t.dataset.purchase),a=v(e);if(e.sizes.length&&!a.size){const o=t.querySelector('[data-option-group="size"]');o.querySelector(".option-error")?.remove();const r=document.createElement("p");r.className="option-error",r.setAttribute("role","alert"),r.textContent="Выберите размер",o.append(r),o.querySelector("input").focus({preventScroll:!0}),o.scrollIntoView({block:"center"});return}lt(e,a)}function lt(t,e){if(t.price===null||(t.sizes.length?!t.sizes.includes(e.size):e.size!==null))return;const a=m.find(n=>n.id===t.id&&n.color===e.color&&n.size===e.size),o=(a?.quantity??0)+1,r=C(t,e.color,e.size);if(o>Math.min(r??30,30))return A("Больше единиц этого варианта сейчас недоступно.");const s=t.colors[e.color].id??String(e.color);a?Object.assign(a,{quantity:o,colorId:s}):m.push({id:t.id,...e,colorId:s,quantity:o}),nt(),i.open&&i.close(),Et(t,"cart",{...e,quantity:o})}function ge(t){const e=t.closest("[data-purchase]");v(g.get(e.dataset.purchase)).size=t.value,t.closest("fieldset").querySelector(".option-error")?.remove()}function fe(t){const e=g.get(t.dataset.colorProduct),a=Number(t.dataset.colorIndex),o=v(e);if(o.color===a)return;o.color=a;const r=t.closest(".product-card"),s=r?.querySelector(".card-link")??f.querySelector("#detail-media");s.querySelector(".gallery").outerHTML=B(e,r?"card":"detail",a),ot(s),t.closest(".color-options").querySelectorAll("[data-color-index]").forEach(l=>{l.setAttribute("aria-pressed",String(l===t))});const n=t.closest(".detail-info");n?.querySelectorAll("[data-color-name]").forEach(l=>{l.textContent=e.colors[a].name});const c=n?.querySelector("[data-purchase]");if(c){C(e,a,o.size)===0&&(o.size=null);const l=c.querySelector('[data-option-group="size"]');l&&(l.outerHTML=At(e,o));const p=c.querySelector(".detail-buy");p.disabled=N(e,a),p.innerHTML=p.disabled?"Нет в наличии":`${d("bag")} Добавить в корзину`}}async function pt(t,e=!1){const a={title:t.name,url:new URL(L(t),location.href).href};try{navigator.share&&!e?(await navigator.share(a),i.open&&i.close()):(await navigator.clipboard.writeText(a.url),i.open&&i.close(),A("Ссылка скопирована"))}catch(o){if(o.name==="AbortError")return;i.innerHTML=`<div class="panel-top"><h2 id="dialog-title">Поделиться</h2><button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${d("close")}</button></div>
      <label class="share-link">Ссылка на товар<input value="${u(a.url)}" readonly autofocus></label>`,i.open||i.showModal(),i.querySelector("input").select()}}function me(t){const e=g.get(t.dataset.previewProduct),a=t.querySelector(".gallery-track"),o=Math.round(a.scrollLeft/(a.clientWidth||1)),r=e.colors[v(e).color].photos,s=r[o]??r[0],n=L(e);i.innerHTML=`<div class="card-preview">
    <div class="card-preview-product">
      <a class="card-preview-link" href="${n}">
        <div class="card-preview-photo">${k(s,"",!1)}</div>
        <h2 id="dialog-title" tabindex="-1" autofocus>${u(e.name)}</h2>
        <p class="card-price">${S(e.price)}</p>
      </a>
      <button class="icon-button card-preview-close" type="button" data-close-dialog aria-label="Закрыть предпросмотр">${d("close")}</button>
      <div class="card-preview-controls">
        ${R(e)}
        <button class="icon-button" type="button" data-quick="${e.id}" aria-label="Выбрать вариант: ${u(e.name)}">${d("bag")}</button>
      </div>
    </div>
    <div class="card-preview-actions">
      <a href="${n}">${d("next")} Открыть товар</a>
      <a href="${n}" target="_blank" rel="noopener">${d("new-tab")} Открыть в новой вкладке</a>
      <button type="button" data-copy-product="${e.id}">${d("link")} Скопировать ссылку</button>
      <button type="button" data-share="${e.id}">${d("share")} Поделиться</button>
    </div>
  </div>`,t.focus({preventScroll:!0}),i.showModal()}function be(t){const e=Number(t.dataset.remove??t.dataset.quantity);if(m[e]){if(t.hasAttribute("data-remove"))m.splice(e,1),A("Товар убран из корзины");else{const a=m[e],o=C(g.get(a.id),a.color,a.size),r=Math.max(1,a.quantity+Number(t.dataset.delta));if(r>a.quantity&&r>Math.min(o??30,30))return A("Больше единиц этого варианта сейчас недоступно.");a.quantity=r}nt(),H(),t.hasAttribute("data-remove")?(f.querySelectorAll("[data-remove]")[e]||f.querySelector("[data-remove]")||I).focus({preventScroll:!0}):K.textContent=`Количество: ${m[e].quantity}`}}function it(){return m.filter(t=>t.selected!==!1)}function jt(t){return t.reduce((e,a)=>e+g.get(a.id).price*a.quantity,0)}function It(){const t=f.querySelector("[data-cart-select-all]");if(!t)return;const e=it();t.checked=e.length===m.length,t.indeterminate=e.length>0&&!t.checked,f.querySelectorAll("[data-cart-select]").forEach(a=>{a.checked=m[Number(a.dataset.cartSelect)].selected!==!1}),f.querySelector("[data-selected-total]").textContent=S(jt(e)),f.querySelector("[data-open-checkout]").disabled=e.length===0}function $e(){const t=it();if(t.length){if(!T?.acceptingOrders){A("Оформление временно недоступно. Обновите страницу и попробуйте ещё раз.");return}z(),i.innerHTML=`<div class="panel-top">
    <h2 id="dialog-title">Оформление заказа</h2>
    <button class="icon-button" type="button" data-close-dialog aria-label="Закрыть">${d("close")}</button>
  </div>
  <ul class="checkout-items">${t.map(e=>{const a=g.get(e.id),o=a.colors[e.color],r=[u(o.name),...rt(a,e.size)];return`<li>
      ${k(o.photos[0],"",!1)}
      <div><strong>${u(a.name)}</strong>
        <p>${r.join(" · ")}</p>
        <p>${e.quantity} шт. · ${S(a.price*e.quantity)}</p>
      </div>
    </li>`}).join("")}</ul>
  <div class="checkout-total"><strong>Товары</strong><strong>${S(jt(t))}</strong></div>
  <p class="checkout-note">Менеджер свяжется с вами для подтверждения заказа и стоимости доставки.</p>
  <form class="checkout-form" data-checkout>
    <label>Имя и фамилия<input name="name" autocomplete="name" maxlength="100" required></label>
    <label>Телефон<input name="phone" type="tel" autocomplete="tel" maxlength="32" required></label>
    <label>Город<input name="city" autocomplete="address-level2" maxlength="100" required></label>
    <label>Доставка<select name="delivery">${Object.entries(Ht).map(([e,a])=>`<option value="${e}">${a}</option>`).join("")}</select></label>
    <label><span data-delivery-label>Адрес или код пункта выдачи</span><input name="address" maxlength="240" required></label>
    <label>Комментарий <span class="checkout-optional">необязательно</span><textarea name="comment" rows="2" maxlength="500"></textarea></label>
    <label class="checkout-consent"><input name="accepted" type="checkbox" required>
      <span>Согласен на обработку данных для оформления заказа.${T.privacyUrl?` <a href="${u(T.privacyUrl)}" target="_blank" rel="noopener">Политика обработки данных</a>`:""}</span>
    </label>
    <p class="checkout-error" role="alert" data-checkout-status hidden></p>
    <button class="button button--primary" type="submit">Отправить заказ</button>
  </form>`,i.querySelector("form").dataset.requestId=crypto.randomUUID(),i.showModal()}}async function ve(t){if(i.dataset.sending)return;const e=it(),a=Object.fromEntries(new FormData(t)),o=e.map(l=>{const p=g.get(l.id);return{id:l.id,colorId:p.colors[l.color].id,size:l.size,quantity:l.quantity,price:Math.round(p.price*100)}}),r=t.querySelector('button[type="submit"]'),s=i.querySelector("[data-close-dialog]"),n=[...t.elements],c=t.querySelector("[data-checkout-status]");c.hidden=!0,i.dataset.sending="true",n.forEach(l=>{l.disabled=!0}),s.disabled=!0,r.textContent="Отправляем заказ…";try{const l=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({requestId:t.dataset.requestId,customer:a,lines:o,accepted:a.accepted==="on"}),signal:AbortSignal.timeout(15e3)}),p=await l.json();if(!l.ok||!p.number)throw new Error(p.error||"Не удалось отправить заказ.");const E=new Set(e);m=m.filter(F=>!E.has(F)),nt(),H(),i.innerHTML=`<div class="panel-top"><h2 id="dialog-title" tabindex="-1">Заказ принят</h2></div>
      <p class="order-number">${u(p.number)}</p>
      <p class="checkout-note">Менеджер свяжется с вами по указанному телефону. Сохраните номер заказа.</p>
      <button class="button button--primary checkout-done" type="button" data-close-dialog>Готово</button>`,i.querySelector("h2").focus()}catch(l){c.textContent=l.name==="TimeoutError"||l instanceof TypeError?"Не удалось получить ответ. Проверьте соединение и нажмите «Отправить заказ» ещё раз.":l.message,c.hidden=!1}finally{delete i.dataset.sending,n.forEach(l=>{l.disabled=!1}),s.disabled=!1,r.textContent="Отправить заказ"}}function ye(t){location.hash!==t&&(location.hash=t)}let q,P=!1;function x(){clearTimeout(q?.timer),q=void 0}function we(t){x(),P=!1;const e=t.target.closest("[data-preview-product]");!e||i.open||t.pointerType!=="touch"||!t.isPrimary||(q={id:t.pointerId,x:t.clientX,y:t.clientY,timer:setTimeout(()=>{x(),!(!e.isConnected||i.open)&&(P=!0,me(e))},480)})}function Se(t){q?.id===t.pointerId&&Math.hypot(t.clientX-q.x,t.clientY-q.y)>10&&x()}mt||(document.addEventListener("pointerdown",we),document.addEventListener("pointermove",Se,{passive:!0}),document.addEventListener("pointerup",x),document.addEventListener("pointercancel",x),document.addEventListener("scroll",x,{capture:!0,passive:!0}),document.addEventListener("contextmenu",t=>{(t.pointerType==="touch"||q||P)&&t.target.closest("[data-preview-product]")&&t.preventDefault()}),document.addEventListener("click",t=>{!P||t.detail===0||(P=!1,t.preventDefault(),t.stopImmediatePropagation())},!0));document.addEventListener("click",t=>{const e=t.target.closest('a[href^="#/"]');if(e){i.open&&i.contains(e)&&i.close(),e.getAttribute("href")===h.hash&&(t.preventDefault(),window.scrollTo(0,0));return}const a=t.target.closest("button");if(a){if(a.hasAttribute("data-toggle-theme"))M=M==="black"?"light":"black",O("theme",M),vt();else if(a.hasAttribute("data-color-index"))fe(a);else if(a.hasAttribute("data-favorite"))ue(a.dataset.favorite);else if(a.hasAttribute("data-quick"))he(g.get(a.dataset.quick));else if(a.hasAttribute("data-quick-size")){const o=g.get(a.dataset.product);lt(o,{color:v(o).color,size:a.dataset.quickSize})}else if(a.hasAttribute("data-close-notice"))z();else if(a.hasAttribute("data-open-checkout"))$e();else if(a.hasAttribute("data-close-dialog"))i.close();else if(a.hasAttribute("data-open-photo"))ie(a, t.detail === 0);else if(a.hasAttribute("data-share"))pt(g.get(a.dataset.share)??h.product);else if(a.hasAttribute("data-copy-product"))pt(g.get(a.dataset.copyProduct),!0);else if(a.hasAttribute("data-quantity")||a.hasAttribute("data-remove"))be(a);else if(a.hasAttribute("data-slide"))D(a.closest("[data-gallery]"),Number(a.dataset.slide));else if(a.hasAttribute("data-gallery-step")){const o=a.closest("[data-gallery]");D(o,st(o.querySelector(".gallery-track"))+Number(a.dataset.galleryStep))}}});document.addEventListener("change",t=>{const e=t.target;e.matches('[data-checkout] [name="delivery"]')?(i.querySelector("[data-delivery-label]").textContent=e.value==="cdek"?"Адрес или код пункта выдачи":"Улица, дом и квартира",e.form.elements.address.value=""):e.id==="sort-order"?ye(et({...h,sort:e.value})):e.hasAttribute("data-cart-select-all")||e.hasAttribute("data-cart-select")?(e.hasAttribute("data-cart-select-all")?m.forEach(a=>{a.selected=e.checked}):m[Number(e.dataset.cartSelect)].selected=e.checked,O("cart",m),It()):e.matches('[data-purchase] input[type="radio"]')&&ge(e)});document.addEventListener("keydown",t=>{const e=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:0;if(!e)return;const a=i.open&&i.querySelector(".gallery--viewer")||t.target.closest(".gallery-track")?.closest("[data-gallery]")||t.target.closest(".card-link")?.querySelector("[data-gallery]");!a||a.querySelector(".gallery-track").childElementCount<2||(t.preventDefault(),D(a,st(a.querySelector(".gallery-track"))+e))});document.addEventListener("submit",t=>{const e=t.target;e.hasAttribute("data-purchase")?(t.preventDefault(),pe(e)):e.hasAttribute("data-checkout")&&(t.preventDefault(),ve(e))});i.addEventListener("cancel",t=>{i.dataset.sending&&t.preventDefault()});i.addEventListener("click",t=>{if(t.target!==i||i.dataset.sending)return;const{top:e,right:a,bottom:o,left:r}=i.getBoundingClientRect();(t.clientY<e||t.clientY>o||t.clientX<r||t.clientX>a)&&i.close()});window.addEventListener("hashchange",()=>{const t=h,e=document.activeElement;z(),ut.set(t.hash,window.scrollY),i.open&&i.close(),h=$t(),h.page==="product"&&Object.hasOwn(b,t.page)&&(j=t),H(t.page==="catalog"&&h.page==="catalog"?"catalog":"page");const a=t.page==="product"&&h.hash===j.hash&&ut.get(h.hash)||0;let o=I;t.page==="catalog"&&h.page==="catalog"&&e.id==="sort-order"&&(o=f.querySelector("#sort-order"));const r=f.querySelector(".catalog-categories [aria-current]");e.closest(".catalog-categories")&&r&&(o=r),o.focus({preventScroll:!0}),window.scrollTo(0,a)});

// Preserve native focus restoration without drawing a ring after a tap.
function preparePhotoViewerFocus(button, dialog, keyboardActivation) {
  if (keyboardActivation) {
    button.removeAttribute('data-photo-pointer-focus');
    return;
  }

  button.setAttribute('data-photo-pointer-focus', '');
  dialog.addEventListener('close', () => {
    const listeners = new AbortController();
    const clearPointerFocus = () => {
      button.removeAttribute('data-photo-pointer-focus');
      listeners.abort();
    };

    if (document.activeElement !== button) {
      clearPointerFocus();
      return;
    }

    button.addEventListener('blur', clearPointerFocus, { signal: listeners.signal });
    document.addEventListener('keydown', clearPointerFocus, { signal: listeners.signal, capture: true });
  }, { once: true });
}

function pendingCharacteristic(product, clothingOnly = false) {
  if (product.id === "test-photo" || (clothingOnly && product.category === "bags")) return "";
  return "Уточняется";
}
