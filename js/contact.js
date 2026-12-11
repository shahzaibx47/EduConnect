document.addEventListener('DOMContentLoaded',()=>{
 const form=document.querySelector('#contactForm');if(!form)return;
 form.onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form));if(!data.name.trim()||!data.email.includes('@')||data.message.trim().length<10){EC.toast('Please complete the form with a valid email and message.','error');return}const messages=EC.store.get('contact_messages',[]);messages.push({...data,date:new Date().toISOString()});EC.store.set('contact_messages',messages);form.reset();EC.toast('Demo message saved in this browser. No email was sent.')};
});
