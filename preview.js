window.drawPreview=function(data,selected,assets){
  document.body.setAttribute('style',KamelRender.theme(data));
  document.getElementById('preview-root').innerHTML=KamelRender.render(data,{resolveAsset:p=>assets[p]||p});
  document.querySelectorAll('[data-section]').forEach(el=>{
    el.dataset.label=el.dataset.section===selected?'Selected section':'';
    el.classList.toggle('selected',el.dataset.section===selected);
  });
  document.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
  document.querySelectorAll('[data-section]').forEach(el=>el.addEventListener('click',e=>{
    if(e.target.closest('video'))return;
    parent.selectPreviewSection?.(el.dataset.section);
  }));
};
new ResizeObserver(()=>parent.resizePreview?.()).observe(document.documentElement);
