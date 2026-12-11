document.addEventListener('DOMContentLoaded',()=>{
 const form=document.querySelector('[data-auth-form]');if(!form)return;
 const mode=form.dataset.authForm;
 const msg=document.querySelector('#formMessage');
 const say=(t,ok=false)=>{msg.textContent=t;msg.className='alert '+(ok?'success':'error');msg.hidden=false};
 const demo={name:'Demo Student',username:'student',email:'student@educonnect.com',password:'Student123'};
 const getUsers=()=>EC.store.get('users',[demo]);
 const saveUsers=u=>EC.store.set('users',u);
 const toggle=document.querySelector('[data-toggle-password]');
 if(toggle)toggle.addEventListener('click',()=>{const p=document.querySelector('#password');p.type=p.type==='password'?'text':'password';toggle.textContent=p.type==='password'?'Show':'Hide'});
 form.addEventListener('submit',e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());
  if(mode==='login'){
   const users=getUsers();const found=users.find(u=>(u.email.toLowerCase()===data.identity.toLowerCase()||u.username.toLowerCase()===data.identity.toLowerCase())&&u.password===data.password);
   if(!found)return say('Invalid login details. Try the sample demo account below.');
   EC.store.set('session',{email:found.email,remember:!!data.remember,at:Date.now()});
   EC.store.set('profile',{name:found.name,username:found.username,email:found.email});
   say('Login successful. Opening your dashboard...',true);
   setTimeout(()=>location.href=new URLSearchParams(location.search).get('next')||'dashboard.html',500);
  }else{
   if(data.password.length<8)return say('Password must contain at least 8 characters.');
   if(data.password!==data.confirmPassword)return say('Passwords do not match.');
   const users=getUsers();if(users.some(u=>u.email.toLowerCase()===data.email.toLowerCase()||u.username.toLowerCase()===data.username.toLowerCase()))return say('That email or username is already registered.');
   const user={name:data.name.trim(),username:data.username.trim(),email:data.email.trim(),password:data.password};
   users.push(user);saveUsers(users);EC.store.set('session',{email:user.email,remember:true,at:Date.now()});EC.store.set('profile',{name:user.name,username:user.username,email:user.email});
   say('Demo account created. Welcome to EduConnect!',true);setTimeout(()=>location.href='dashboard.html',600);
  }
 });
});
