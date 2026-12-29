(function(root){
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
    pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    brick:'<rect x="2" y="4" width="20" height="16" rx="1"/><path d="M2 9.3h20M2 14.7h20M8 4v5.3m8-5.3v5.3M6 9.3v5.4m8-5.4v5.4m-5 0V20m8-5.3V20"/>',
    pointing:'<path d="M2 5h20v14H2zM2 10h20M2 15h20M8 5v5m8-5v5M6 10v5m10-5v5m-6 0v4"/><path d="m14 22 7-7 2 2-7 7"/>',
    concrete:'<path d="M2 20h20M3 17h6v-4h6V9h6V5h-5v4h-4v4H7v4H3z"/><path d="M4 5h5m-5 4h4"/>',
    basement:'<path d="M2 9 12 3l10 6M4 8v13h16V8M4 14h16M8 17h4"/>',
    wall:'<path d="M2 5h20v15H2zM2 10h20M2 15h20M9 5v5m8-5v5m-12 0v5m8-5v5m-5 0v5m9-5v5"/>',
    roof:'<path d="m2 12 10-8 10 8M5 11v9h14v-9M9 20v-6h6v6"/><path d="M16 5V3h3v5"/>',
    paint:'<rect x="3" y="3" width="15" height="7" rx="1.5"/><path d="M18 6h3v7h-9v3m-2 0h4v6h-4z"/>',
    menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',
    mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
    play:'<path d="m8 4 12 8-12 8z"/>'
  };
  function icon(name,cls=''){return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.brick}</svg>`;}
  function mark(){return '<svg class="brand-mark" viewBox="0 0 44 44" aria-hidden="true"><path fill="currentColor" d="M2 4h25l-5 7H2zM30 4h12v7H25zM2 17h13l-5 7H2zM18 17h24v7H13zM2 30h25l-5 7H2zM30 30h12v7H25z"/></svg>';}
  function brand(data){return `<span class="brand">${mark()}<span class="brand-text"><strong>${esc(data.business.replace(/\s+Construction$/i,''))}</strong><span>CONSTRUCTION</span></span></span>`;}
  function quote(data,subject='Quote request'){return `mailto:${encodeURIComponent(data.email).replace('%40','@')}?subject=${encodeURIComponent(subject+' — '+data.business)}&amp;body=${encodeURIComponent('Hello,\n\nI would like a quote for the following work.\n\nProject location:\nWork needed:\nTimeline:\n\nThank you.')}`;}
  function safeUrl(value){const s=String(value||'').trim();return /^(https?:\/\/|mailto:|#|assets\/|uploads\/|\.\/)/i.test(s)?s:'';}
  function media(item,resolve,cls=''){
    const src=esc(resolve(safeUrl(item.image||item.src||'')));
    if(item.mediaType==='video'){
      const track=item.captions? `<track kind="captions" src="${esc(resolve(safeUrl(item.captions)))}" srclang="en" label="English" default>`:'';
      return `<video class="${cls}" controls playsinline preload="none" tabindex="0" aria-label="${esc(item.alt)}" ${item.poster? `poster="${esc(resolve(safeUrl(item.poster)))}"`:''}><source src="${src}">${track}Your browser does not support video.</video>`;
    }
    return `<img class="${cls}" src="${src}" alt="${esc(item.alt)}" loading="lazy" decoding="async">`;
  }
  function label(s){return `<div class="section-kicker"><span></span>${esc(s.eyebrow||'')}</div>`;}
  function renderSection(s,data,resolve){
    const id=esc(s.id), title=esc(s.title), body=esc(s.text);
    if(s.type==='hero'){
      const image=esc(resolve(safeUrl(s.image)));
      return `<section id="${id}" class="hero" data-section="${id}" tabindex="-1">
        <div class="hero-photo"><img src="${image}" alt="${esc(s.alt)}" fetchpriority="high"><div class="hero-photo-shade"></div>
        ${s.caption? `<div class="photo-label"><span>${esc(s.caption)}</span></div>`:''}</div>
        <div class="hero-inner"><div class="hero-copy">
          <div class="hero-kicker"><span></span>${esc(s.eyebrow)}</div>
          <h1>${title}</h1><p>${body}</p>
          <div class="hero-actions"><a class="button button-red" href="${quote(data)}">${esc(s.button||'Request a quote')}${icon('arrow')}</a>${data.sections.some(x=>x.type==='projects')? `<a class="button button-outline" href="#${esc(data.sections.find(x=>x.type==='projects').id)}">View our work</a>`:''}</div>
          <div class="hero-location">${icon('pin')}<span>Based in ${esc(data.location)}</span></div>
        </div></div></section>`;
    }
    if(s.type==='services'){
      return `<section id="${id}" class="section services" data-section="${id}" tabindex="-1"><div class="container">
        <div class="section-heading"><div>${label(s)}<h2>${title}</h2></div><p>${body}</p></div>
        <div class="service-grid">${(s.items||[]).map((v,i)=>`<article class="service-card"><div class="service-card-top"><span class="service-icon">${icon(v.icon)}</span><span class="card-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span></div><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></article>`).join('')}</div>
      </div></section>`;
    }
    if(s.type==='projects'){
      return `<section id="${id}" class="section projects" data-section="${id}" tabindex="-1"><div class="container">
        <div class="section-heading"><div>${label(s)}<h2>${title}</h2></div><p>${body}</p></div>
        <div class="project-grid">${(s.items||[]).map((v,i)=>`<article class="project-card"><div class="project-media">${media(v,resolve)}</div><div class="project-caption"><span class="project-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></div></div></article>`).join('')}</div>
      </div></section>`;
    }
    if(s.type==='area'){
      return `<section id="${id}" class="section area" data-section="${id}" tabindex="-1"><div class="container area-inner"><div>${label(s)}<h2>${title}</h2><p>${body}</p></div>
        <ul class="place-list">${(s.places||[]).map(p=>`<li>${icon('pin')}${esc(p)}</li>`).join('')}</ul></div></section>`;
    }
    if(s.type==='contact'){
      return `<section id="${id}" class="section contact" data-section="${id}" tabindex="-1"><div class="container contact-inner"><div>${label(s)}<h2>${title}</h2><p>${body}</p></div>
        <a class="button button-red" href="mailto:${esc(data.email)}">${esc(s.button||'Email for a quote')}${icon('arrow')}</a></div></section>`;
    }
    if(s.type==='media'){
      return `<section id="${id}" class="section extra-media" data-section="${id}" tabindex="-1"><div class="container">${label(s)}<h2>${title}</h2><p>${body}</p><div class="extra-media-frame">${media(s,resolve)}</div></div></section>`;
    }
    return `<section id="${id}" class="section text-section" data-section="${id}" tabindex="-1"><div class="container">${label(s)}<h2>${title}</h2><p>${body}</p></div></section>`;
  }
  function render(data,options={}){
    const resolve=options.resolveAsset||((s)=>s);
    const nav=[['services','Services'],['projects','Our work'],['area','Service area']].map(([type,label])=>{
      const s=data.sections.find(x=>x.type===type);return s?`<a href="#${esc(s.id)}">${label}</a>`:'';
    }).join('');
    const home=data.sections.find(x=>x.type==='hero')?.id||data.sections[0]?.id||'home';
    const contact=data.sections.find(x=>x.type==='contact');
    const contactLink=contact? `<a class="header-quote" href="#${esc(contact.id)}">Contact ${icon('arrow')}</a>`:'';
    const mobileContact=contact? `<a href="#${esc(contact.id)}">Contact</a>`:'';
    return `<a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header"><div class="header-inner"><a class="brand-link" href="#${esc(home)}" aria-label="${esc(data.business)} home">${brand(data)}</a>
        <nav class="desktop-nav" aria-label="Main navigation">${nav}</nav>
        ${contactLink}
        <details class="mobile-nav"><summary>${icon('menu')}<span>Menu</span></summary><nav aria-label="Mobile navigation">${nav}${mobileContact}</nav></details>
      </div></header>
      <main id="main" tabindex="-1">${data.sections.map(s=>renderSection(s,data,resolve)).join('')}</main>
      <footer class="site-footer"><div class="container footer-inner"><div>${brand(data)}<p>${esc(data.location)} · NY / CT / NJ</p></div>
        <div class="footer-links"><a href="privacy.html">Privacy</a><a href="accessibility.html">Accessibility</a><a href="editor.html">Site editor</a></div>
        <p class="footer-copy">© ${new Date().getFullYear()} ${esc(data.business)}</p></div></footer>`;
  }
  function theme(data){return `--red:${/^#[0-9a-f]{6}$/i.test(data.colors?.red)?data.colors.red:'#c52b25'};--green:${/^#[0-9a-f]{6}$/i.test(data.colors?.green)?data.colors.green:'#24714b'}`;}
  root.KamelRender={render,renderSection,theme,esc,icon,brand,quote,media};
})(typeof window!=='undefined'?window:globalThis);
