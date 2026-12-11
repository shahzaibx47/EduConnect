document.addEventListener('DOMContentLoaded',()=>{
 const list=document.querySelector('#courseGrid');if(!list||!window.EC_COURSES)return;
 const search=document.querySelector('#courseSearch'),category=document.querySelector('#categoryFilter'),level=document.querySelector('#levelFilter'),sort=document.querySelector('#sortFilter');
 const enrolled=()=>EC.store.get('enrollments',[]);
 function render(){
  let data=[...EC_COURSES];const q=(search?.value||'').toLowerCase();
  if(q)data=data.filter(c=>(c.title+' '+c.category+' '+c.instructor).toLowerCase().includes(q));
  if(category?.value)data=data.filter(c=>c.category===category.value);
  if(level?.value)data=data.filter(c=>c.level===level.value);
  if(sort?.value==='az')data.sort((a,b)=>a.title.localeCompare(b.title));
  if(sort?.value==='duration')data.sort((a,b)=>parseInt(a.duration)-parseInt(b.duration));
  list.innerHTML=data.length?data.map(c=>`<article class="card"><div class="course-art ${c.theme}">${c.short}</div><div class="card-body"><span class="pill">${c.category}</span><h3>${c.title}</h3><p>${c.description}</p><div class="course-meta"><span>${c.level}</span><span>${c.duration}</span></div><div class="muted-small">By ${c.instructor} · ${c.lessons}</div></div><div class="card-foot"><a class="btn btn-soft btn-sm" href="course-details.html?id=${c.id}">View course</a><button class="btn btn-primary btn-sm" data-enroll="${c.id}">${enrolled().includes(c.id)?'Enrolled':'Enroll'}</button></div></article>`).join(''):'<div class="empty" style="grid-column:1/-1">No courses match your search. Try another keyword or filter.</div>';
  list.querySelectorAll('[data-enroll]').forEach(b=>b.addEventListener('click',()=>{if(!EC.requireAuth())return;const id=b.dataset.enroll;const a=enrolled();if(!a.includes(id)){a.push(id);EC.store.set('enrollments',a);EC.toast('Course added to your learning list.')}else EC.toast('You are already enrolled.');render()}));
 }
 [search,category,level,sort].forEach(el=>el?.addEventListener('input',render));render();
});
