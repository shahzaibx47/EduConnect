document.addEventListener('DOMContentLoaded',()=>{
 const host=document.querySelector('#notesGrid');if(!host)return;const search=document.querySelector('#noteSearch'),filter=document.querySelector('#noteCategory');
 function render(){const q=(search.value||'').toLowerCase();const items=EC_NOTES.filter(n=>(!filter.value||n.category===filter.value)&&(n.title+' '+n.description+' '+n.content).toLowerCase().includes(q));
 host.innerHTML=items.length?items.map(n=>`<article class="card"><div class="card-body"><span class="pill">${n.category}</span><h3>${n.title}</h3><p>${n.description}</p><div style="display:flex;gap:9px;margin-top:18px"><button class="btn btn-primary btn-sm" data-preview="${n.id}">Preview</button><button class="btn btn-outline btn-sm" data-download="${n.id}">Download</button></div></div></article>`).join(''):'<div class="empty" style="grid-column:1/-1">No notes found.</div>';
 host.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>{const n=EC_NOTES.find(x=>x.id===b.dataset.preview);document.querySelector('#noteModalBody').innerHTML=`<h2>${n.title}</h2><p class="muted">${n.category}</p><p style="margin-top:18px">${n.content}</p>`;document.querySelector('#noteModal').classList.add('open')});
 host.querySelectorAll('[data-download]').forEach(b=>b.onclick=()=>{const n=EC_NOTES.find(x=>x.id===b.dataset.download);const blob=new Blob([n.title+'\\n\\n'+n.content],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=n.title.toLowerCase().replaceAll(' ','-')+'.txt';a.click();URL.revokeObjectURL(a.href)});
 }
 search.addEventListener('input',render);filter.addEventListener('change',render);render();
 const close=document.querySelector('#closeNote');if(close)close.onclick=()=>document.querySelector('#noteModal').classList.remove('open');
});
