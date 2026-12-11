document.addEventListener('DOMContentLoaded',()=>{
 if(!document.querySelector('#dashboardPage'))return;if(!EC.requireAuth())return;
 const profile=EC.store.get('profile',EC.user()||{name:'Demo Student',email:'student@educonnect.com'});
 const enroll=EC.store.get('enrollments',[]),progress=EC.store.get('progress',{}),results=EC.store.get('quiz_results',[]);
 const completed=Object.values(progress).reduce((n,a)=>n+(Array.isArray(a)?a.length:0),0);
 const name=document.querySelector('#welcomeName');if(name)name.textContent=profile.name||'Student';
 const set=(id,v)=>{const e=document.querySelector('#'+id);if(e)e.textContent=v};
 set('metricCourses',enroll.length);set('metricLessons',completed);set('metricQuizzes',results.length);set('metricProgress',enroll.length?Math.round(enroll.reduce((s,id)=>s+((progress[id]||[]).length/(parseInt(EC_COURSES.find(c=>c.id===id)?.lessons)||1)),0)/enroll.length*100)+'%':'0%');
 const grid=document.querySelector('#myCourses');if(grid){const courses=enroll.map(id=>EC_COURSES.find(c=>c.id===id)).filter(Boolean);grid.innerHTML=courses.length?courses.map(c=>{const done=(progress[c.id]||[]).length,total=parseInt(c.lessons);return `<article class="card"><div class="course-art ${c.theme}">${c.short}</div><div class="card-body"><h3>${c.title}</h3><p>${done} of ${total} lessons completed</p><div class="progress" style="margin:13px 0"><span style="width:${Math.min(100,done/total*100)}%"></span></div><a class="btn btn-primary btn-sm" href="course-details.html?id=${c.id}">Continue</a></div></article>`}).join(''):'<div class="empty" style="grid-column:1/-1">You have not enrolled in a course yet. <a href="courses.html" style="color:#4f46e5;font-weight:700">Explore courses</a>.</div>'}
 const recent=document.querySelector('#recentResults');if(recent)recent.innerHTML=results.length?results.slice(-5).reverse().map(r=>`<div class="lesson"><span>${r.category}</span><strong>${r.score}/${r.total}</strong></div>`).join(''):'<p class="muted">Your quiz results will appear here.</p>';
});
