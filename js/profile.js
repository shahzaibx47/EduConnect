document.addEventListener('DOMContentLoaded',()=>{
 const form=document.querySelector('#profileForm');if(!form)return;if(!EC.requireAuth())return;
 const p=EC.store.get('profile',EC.user()||{name:'Demo Student',username:'student',email:'student@educonnect.com'});
 ['name','username','email'].forEach(k=>{if(form.elements[k])form.elements[k].value=p[k]||''});
 form.onsubmit=e=>{e.preventDefault();const next={name:form.elements.name.value.trim(),username:form.elements.username.value.trim(),email:form.elements.email.value.trim()};EC.store.set('profile',next);EC.toast('Profile updated successfully.')};
});
