(function(root){
  'use strict';
  const R=root.KamelRender, e=R.esc;
  function baseUrl(d){try{const u=new URL(d.siteUrl);if(!/^https?:$/.test(u.protocol))return '';u.hash='';u.search='';return u.href.replace(/\/?$/,'/');}catch{return '';}}
  function absolute(d,p){const b=baseUrl(d);if(!b)return p;try{return new URL(p,b).href;}catch{return p;}}
  function head(d,title,description,path=''){
    const url=baseUrl(d), image=absolute(d,d.socialImage||'assets/social-preview.png');
    return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(description)}">
<meta name="theme-color" content="#171717">
<meta property="og:type" content="website"><meta property="og:locale" content="en_US">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}">
<meta property="og:image" content="${e(image)}"><meta property="og:image:alt" content="Kamel Construction general contracting, with masonry and concrete specialties">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(title)}">
<meta name="twitter:description" content="${e(description)}"><meta name="twitter:image" content="${e(image)}">
${url? `<link rel="canonical" href="${e(absolute(d,path))}"><meta property="og:url" content="${e(absolute(d,path))}">`:''}
<link rel="icon" href="assets/mark.svg" type="image/svg+xml"><link rel="stylesheet" href="styles.css">
</head>`;
  }
  function schema(d){
    const item={'@context':'https://schema.org','@type':'GeneralContractor',name:d.business,email:d.email,
      description:d.description,areaServed:[{'@type':'City',name:'Yonkers'},{'@type':'AdministrativeArea',name:'Westchester County'},{'@type':'State',name:'New York'},{'@type':'State',name:'Connecticut'},{'@type':'State',name:'New Jersey'}],
      address:{'@type':'PostalAddress',addressLocality:'Yonkers',addressRegion:'NY',addressCountry:'US'}};
    if(baseUrl(d)){item.url=baseUrl(d);item.image=absolute(d,d.socialImage||'assets/social-preview.png');}
    return JSON.stringify(item).replace(/</g,'\\u003c');
  }
  function home(d){return head(d,d.seoTitle,d.description)+`<body style="${R.theme(d)}">
<script type="application/ld+json">${schema(d)}</script>
${R.render(d)}
<script src="site.js" defer></script>
</body></html>`;}
  function legal(d,kind){
    const privacy=kind==='privacy', name=privacy?'Privacy policy':'Accessibility';
    const email=`<a href="mailto:${e(d.email)}">${e(d.email)}</a>`;
    const content=privacy?`<p>This page explains how the ${e(d.business)} website handles information.</p>
<h2>Information you choose to share</h2><p>Quote links open your email application. If you send an email, your message and contact details are shared with ${e(d.business)} so we can respond to your request.</p>
<h2>Cookies and storage</h2><p>The public website does not set advertising or analytics cookies. The optional site editor uses browser storage on the device to keep drafts and preferences. You can remove that data through your browser settings.</p>
<h2>Website hosting</h2><p>This site is hosted on GitHub Pages. The hosting provider may process technical information, such as an IP address, to operate its service. See <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a> for its practices.</p>
<h2>Questions</h2><p>For privacy questions or requests about information you sent us, email ${email}.</p>`:
    `<p>${e(d.business)} aims to make this website usable by everyone, including people who use assistive technology.</p>
<h2>Accessibility features</h2><p>The site supports keyboard navigation, visible focus indicators, responsive layouts and text descriptions for project images. Videos can include captions and an accessible description.</p>
<h2>Need assistance?</h2><p>If you encounter a barrier or need information in another format, email ${email}. Please include the page and a description of the issue if you can.</p>
<h2>Ongoing improvements</h2><p>We review accessibility as the website changes. New images and videos should be checked for accurate descriptions and captions.</p>`;
    return head(d,`${name} | ${d.business}`,`${name} information for ${d.business}.`,kind+'.html')+
      `<body style="${R.theme(d)}"><a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="header-inner"><a class="brand-link" href="index.html" aria-label="${e(d.business)} home">${R.brand(d)}</a><a class="header-quote" href="index.html">Back to website</a></div></header>
<main id="main" tabindex="-1" class="legal-main"><h1>${name}</h1>${content}</main><footer class="site-footer"><div class="container footer-links"><a href="index.html">Home</a>${privacy?'<a href="accessibility.html">Accessibility</a>':'<a href="privacy.html">Privacy</a>'}</div></footer></body></html>`;
  }
  function dataFile(d){return 'window.KAMEL_SITE = '+JSON.stringify(d,null,2)+';\n';}
  function generated(d){
    const files={'index.html':home(d),'privacy.html':legal(d,'privacy'),'accessibility.html':legal(d,'accessibility'),'site-data.js':dataFile(d)};
    const url=baseUrl(d);
    files['robots.txt']='User-agent: *\nAllow: /\n'+(url?'Sitemap: '+absolute(d,'sitemap.xml')+'\n':'');
    if(url)files['sitemap.xml']=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`+
      ['','privacy.html','accessibility.html'].map(p=>`<url><loc>${e(absolute(d,p))}</loc></url>`).join('')+'</urlset>\n';
    return files;
  }
  root.KamelPages={baseUrl,absolute,home,legal,generated,dataFile};
})(typeof window!=='undefined'?window:globalThis);
