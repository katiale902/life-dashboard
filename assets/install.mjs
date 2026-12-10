const status=document.getElementById('installStatus');
const button=document.getElementById('installApp');
const connection=document.getElementById('appConnection');
let prompt=null,offlineReady=false;
function updateConnection(){
  connection.textContent=navigator.onLine?'':offlineReady?'Offline · cached dashboard available. Changes stay in this browser.':'Offline · app cache not confirmed.';
}
window.addEventListener('online',updateConnection);
window.addEventListener('offline',updateConnection);
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();prompt=event;button.hidden=false;});
button.addEventListener('click',async()=>{if(!prompt)return;const current=prompt;prompt=null;button.hidden=true;try{await current.prompt();await current.userChoice;}catch{status.textContent='Installation unavailable. Try your browser menu.';}});
window.addEventListener('appinstalled',()=>{prompt=null;button.hidden=true;status.textContent='Life was installed.';});
if(matchMedia('(display-mode: standalone)').matches)status.textContent='Life is open as an installed app.';
if('serviceWorker' in navigator&&window.isSecureContext){
  navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready).then(()=>{offlineReady=!!navigator.serviceWorker.controller;updateConnection();}).catch(()=>{status.textContent+=' Offline setup failed; the online dashboard still works.';});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{offlineReady=!!navigator.serviceWorker.controller;updateConnection();});
}else{status.textContent+=' Offline installation requires HTTPS or localhost and a supported browser.';}
updateConnection();
