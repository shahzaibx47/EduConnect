(() => {
 const $=(s,r=document)=>r.querySelector(s);
 const $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const store={
  get(k,fallback=[]){try{const v=localStorage.getItem('educonnect_'+k);return v===null?fallback:JSON.parse(v)}catch{return fallback}},
  set(k,v){try{localStorage.setItem('educonnect_'+k,JSON.stringify(v));return true}catch{return false}},
  remove(k){localStorage.removeItem('educonnect_'+k)}
 };
 window.EC={ $, $$, store,
  user(){return store.get('user',null)},
  signedIn(){return !!store.get('session',null)},
  requireAuth(){if(!this.signedIn()){location.href='login.html?next='+encodeURIComponent(location.pathname.split('/').pop()||'dashboard.html');return false}return true},
  toast(message,type='success'){let box=$('#toast');if(!box){box=document.createElement('div');box.id='toast';box.style.cssText='position:fixed;right:20px;bottom:20px;z-index:100;background:#0f172a;color:white;padding:13px 18px;border-radius:12px;box-shadow:0 8px 25px #0002';document.body.append(box)}box.textContent=message;box.style.background=type==='error'?'#b91c1c':'#0f172a';box.hidden=false;clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>box.hidden=true,2800)},
  nav(){const toggle=$('#menuToggle'),links=$('#navLinks');if(toggle&&links)toggle.addEventListener('click',()=>links.classList.toggle('open'));const user=this.user();const authLink=$('#authLink');if(authLink&&user){authLink.textContent='Dashboard';authLink.href='dashboard.html'}},
  footerYear(){const y=$('#year');if(y)y.textContent=new Date().getFullYear()}
 };
 document.addEventListener('DOMContentLoaded',()=>{EC.nav();EC.footerYear()});
})();
