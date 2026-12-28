const form=document.getElementById('unlock-form');
const decode64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const error=document.getElementById('gate-error'),button=form.querySelector('button');
  error.textContent='';button.disabled=true;
  try{
    if(!crypto.subtle)throw Error('Open this editor over HTTPS or localhost.');
    const response=await fetch('editor.bundle.json',{cache:'no-store'});
    if(!response.ok)throw Error('The editor could not be loaded.');
    const bundle=await response.json();
    const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(document.getElementById('editor-password').value),'PBKDF2',false,['deriveKey']);
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:decode64(bundle.salt),iterations:bundle.iterations,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['decrypt']);
    let plain;try{plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode64(bundle.iv)},key,decode64(bundle.ciphertext));}
    catch{throw Error('That password did not open the editor. Try again.');}
    const url=URL.createObjectURL(new Blob([plain],{type:'text/javascript'}));
    try{
      for(const src of ['site-data.js','render.js','pages.js'])await new Promise((resolve,reject)=>{
        const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s);
      });
      await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=url;s.onload=resolve;s.onerror=reject;document.head.append(s);});
      document.getElementById('gate').hidden=true;document.getElementById('editor').hidden=false;
      document.getElementById('editor-password').value='';
      await window.startEditor();
    }finally{URL.revokeObjectURL(url);}
  }catch(err){error.textContent=err.message||'The editor could not be opened.';}
  finally{button.disabled=false;}
});
