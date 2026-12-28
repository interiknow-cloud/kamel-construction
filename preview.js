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
function clearDropTargets(){document.querySelectorAll('.drop-target').forEach(el=>el.classList.remove('drop-target'));}
document.addEventListener('dragover',e=>{
  const section=e.target.closest('[data-section]');
  if(!section)return;
  e.preventDefault();clearDropTargets();section.classList.add('drop-target');
});
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)clearDropTargets();});
document.addEventListener('drop',e=>{
  const section=e.target.closest('[data-section]');clearDropTargets();
  if(!section)return;
  e.preventDefault();
  const cards=[...section.querySelectorAll('.project-card')],card=e.target.closest('.project-card');
  if(e.dataTransfer.files.length)parent.dropPreviewFile?.(section.dataset.section,cards.indexOf(card),e.dataTransfer.files[0]);
  else parent.dropPreviewSection?.(e.dataTransfer.getData('text/plain'),section.dataset.section);
});
