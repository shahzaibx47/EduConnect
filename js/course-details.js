document.addEventListener('DOMContentLoaded',()=>{
 const host=document.querySelector('#courseDetail');if(!host)return;
 const id=new URLSearchParams(location.search).get('id')||'html01';const c=EC_COURSES.find(x=>x.id===id)||EC_COURSES[0];
 const lessons=Array.from({length:parseInt(c.lessons)},(_,i)=>({id:'L'+(i+1),title:['Introduction and setup','Core concepts','Working with examples','Practical exercise','Review and next steps'][i%5]}));
 const enrolled=()=>EC.store.get('enrollments',[]);const done=()=>EC.store.get('progress',{})[c.id]||[];
 function render(){const is= enrolled().includes(c.id);host.innerHTML=`<div class="split"><div><span class="pill">${c.category}</span><h1 style="margin:14px 0">${c.title}</h1><p>${c.description}</p><p class="muted" style="margin:15px 0">Instructor: ${c.instructor} · ${c.level} · ${c.duration}</p><button class="btn btn-primary" id="enrollCourse">${is?'Enrolled':'Enroll in course'}</button></div><div class="course-art ${c.theme}" style="height:230px;border-radius:20px">${c.short}</div></div><section style="margin-top:35px"><h2>Course curriculum</h2><p class="muted">Mark lessons complete to track your learning progress.</p><div class="progress" style="margin:15px 0"><span style="width:${done().length/lessons.length*100}%"></span></div><div>${lessons.map((l,i)=>`<div class="lesson"><div><strong>${i+1}. ${l.title}</strong><div class="muted-small">Sample lesson · 15 min</div></div><label><input type="checkbox" data-lesson="${l.id}" ${done().includes(l.id)?'checked':''} ${!is?'disabled':''}> Completed</label></div>`).join('')}</div></section>`;
 host.querySelector('#enrollCourse').addEventListener('click',()=>{if(!EC.requireAuth())return;let a=enrolled();if(!a.includes(c.id)){a.push(c.id);EC.store.set('enrollments',a);EC.toast('Successfully enrolled.')}render()});
 host.querySelectorAll('[data-lesson]').forEach(x=>x.addEventListener('change',()=>{const p=EC.store.get('progress',{});let a=p[c.id]||[];a=x.checked?[...a,x.dataset.lesson]:a.filter(v=>v!==x.dataset.lesson);p[c.id]=a;EC.store.set('progress',p);render()}));
 }
 render();
});
