'use strict';
const $=id=>document.getElementById(id), set=(id,v)=>$(id).textContent=v;
const endpoint='https://bannumchok6789-line.potae-crazy.workers.dev/admin';
let token='',grant='',epoch=0,busy=false,next=0,lastSuccess=0,loginAt=0;
const thaiTime=t=>new Date(t).toLocaleTimeString('th-TH',{timeZone:'Asia/Bangkok',hour12:false});
function page(name){for(const id of ['login','pin','monitor'])$(id).hidden=id!==name;}
function error(s=''){set('error',s);$('error').hidden=!s;}
async function request(action,extra={},t=token,g=grant){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
 try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{}),...(g?{'X-Manage-Token':g}:{})},body:JSON.stringify({action,...extra}),credentials:'omit',cache:'no-store',signal:controller.signal});const d=await r.json();if(!r.ok||d.ok!==true)throw Object.assign(Error(d.error||'เชื่อมต่อไม่สำเร็จ'),{status:r.status});return d.result;}finally{clearTimeout(timer);}
}
function clearStatus(){resetNextPanel();next=0;lastSuccess=0;for(const id of ['device','detail','nextTime','nextDate','nextNames','countdown','general','smart','engine','command','api','group','report'])set(id,'—');set('state','ไม่ทราบสถานะ');$('state').dataset.tone='warn';set('updated','ยังไม่ได้อัปเดต');$('logs').replaceChildren();}
function lock(msg='',full=true){epoch++;busy=false;grant='';if(full){token='';loginAt=0;}clearStatus();page(full?'login':'pin');error(msg);}
async function logout(){const t=token,g=grant;lock();if(g)await request('pin_lock',{},t,g).catch(()=>{});if(t)await request('logout',{},t,'').catch(()=>{});}
function authForm(id,action,extra,success){$(id).addEventListener('submit',async e=>{e.preventDefault();const b=e.target.querySelector('button');if(b.disabled)return;b.disabled=true;error();const n=epoch;try{const d=await request(action,extra());if(n===epoch)await success(d);}catch(e){if(n===epoch){if(action==='pin_unlock'&&e.status===401)lock(e.message);else error(e.message||'เชื่อมต่อไม่สำเร็จ');}}finally{b.disabled=false;}});}
authForm('loginForm','login',()=>({username:$('username').value,password:$('password').value,remember:false}),d=>{if(!/^s1\.[a-f0-9]{64}$/.test(d?.token))throw Error('สิทธิ์เข้าสู่ระบบไม่ถูกต้อง');token=d.token;loginAt=Date.now();$('password').value='';page('pin');});
authForm('pinForm','pin_unlock',()=>({pin:$('pinValue').value}),async d=>{if(!/^p1\.[a-f0-9]{64}$/.test(d?.token))throw Error('สิทธิ์รหัสจัดการไม่ถูกต้อง');grant=d.token;$('pinValue').value='';page('monitor');await refresh();});
// V1.6: read-only schedule projection, Thai time, Monday=0 (same as RC26).
function tick(){if(loginAt&&Date.now()-loginAt>=1800000){logout();return;}if(lastSuccess&&Date.now()-lastSuccess>45000){clearStatus();set('state','ข้อมูลสถานะหมดอายุ');set('detail','รอรีเฟรช');return;}if(next){const sec=Math.max(0,Math.ceil((next-Date.now())/1000));set('countdown',[Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(x=>String(x).padStart(2,'0')).join(':'));}}
function itemName(d,key){const name=d?.catalog?.[key];return typeof name==='string'&&name.trim()?name:key==='hanoi-opening'?'ใบเปิดฮานอย':'ยังไม่มีชื่อหวยในระบบ';}
function logName(data,d,l){if(l.kind==='general')return 'ข้อความทั่วไป';return itemName(data.devices.find(x=>x.id===l.device)||d,l.item);}
function resetNextPanel(){
 $('nextPanel').dataset.mode='next';set('nextLabel','รอบส่งถัดไป');set('countLabel','เหลือเวลาอีก');$('nextNames').hidden=false;
}
function drawNext(data){resetNextPanel();next=0;const x=data.display,p=x?.panel;if(x?.schema!==1||x.rev!==data.rev||!p||!['next','active','state'].includes(p.mode)||!Number.isFinite(x.generatedAt)||Date.now()-x.generatedAt>45000){$('nextPanel').dataset.mode='state';set('nextTime','รอข้อมูลสถานะกลาง');set('nextDate','รอข้อมูลสถานะกลาง');set('nextNames','');$('nextNames').hidden=true;set('countLabel','สถานะระบบ');set('countdown','รอตรวจสอบ');return;}$('nextPanel').dataset.mode=p.mode;set('nextLabel',p.label);set('nextTime',p.title);set('nextDate',p.detail);set('nextNames',p.preview||'');$('nextNames').hidden=!p.preview;set('countLabel',p.countLabel);set('countdown',p.countText||'');next=p.mode==='next'&&Number.isFinite(p.nextAt)?p.nextAt:0;}
function draw(data){if(!Array.isArray(data?.devices)||!data.config||!Array.isArray(data.config.general)||!Array.isArray(data.config.smart)||!Array.isArray(data.logs))throw Error('รูปแบบสถานะไม่ถูกต้อง');const d=data.devices.find(x=>x.id===data.active),online=!!(d?.online&&d.seen&&Date.now()-d.seen*1000<=45000);const central=data.display?.schema===1&&data.display.rev===data.rev&&Number.isFinite(data.display.generatedAt)&&Date.now()-data.display.generatedAt<=45000?data.display:null;const {state,tone}=central||{state:'รอข้อมูลสถานะกลาง',tone:'warn'};set('device',(d?.name||'ไม่มีเครื่องหลัก')+' · '+(online?'ออนไลน์':'ไม่ออนไลน์'));set('state',state);$('state').dataset.tone=tone;set('detail',online?(tone==='good'?'รอส่งตามเวลาที่กำหนด · ':'')+'เครื่องรายงาน '+thaiTime(d.seen*1000):'ไม่ยืนยันการทำงานล่าสุด');set('engine',online?'ออนไลน์':'ไม่ออนไลน์');set('command',data.running?'เปิด':'ปิด');set('api','อ่านข้อมูลสำเร็จ');set('group',data.config.group||'ยังไม่ได้ตั้งกลุ่ม');set('report',d?.status||'—');for(const kind of ['general','smart']){const a=central?.counts?.[kind];set(kind,a?`${a.enabled} / ${a.total}`:'—');}drawNext(data);$('logs').replaceChildren();for(const l of data.logs.filter(x=>x.target===data.config.group).slice(0,12)){const el=document.createElement('div');el.className='log';const status={entered:'กดส่งแล้ว (ไม่ยืนยันการรับ)',reserved:'จองคิว',uncertain:'ไม่ยืนยันผล'}[l.status]||'ไม่ทราบสถานะ';el.textContent=thaiTime(l.created*1000)+' · '+logName(data,d,l)+' · '+status;$('logs').append(el);}if(!$('logs').children.length)set('logs','ไม่มีประวัติที่แสดงได้');lastSuccess=Date.now();set('updated','รีเฟรชล่าสุด '+thaiTime(lastSuccess));tick();}
async function refresh(){if(busy||!token||!grant||document.hidden)return;busy=true;$('refresh').disabled=true;const n=epoch;try{const d=await request('v10_state');if(n!==epoch)return;draw(d);error();}catch(e){if(n!==epoch)return;if(e.status===401)lock(e.message);else if(e.status===403)lock(e.message,false);else{clearStatus();set('state','เชื่อมต่อสถานะขัดข้อง');$('state').dataset.tone='bad';set('api','อ่านข้อมูลไม่สำเร็จ');error('อ่านสถานะไม่สำเร็จ · ระบบจะลองใหม่');}}finally{if(n===epoch)busy=false;$('refresh').disabled=false;}}
$('refresh').onclick=refresh;document.querySelectorAll('.logout').forEach(b=>b.onclick=logout);setInterval(refresh,15000);setInterval(tick,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();refresh();}});window.addEventListener('online',refresh);window.addEventListener('offline',()=>{if(grant){clearStatus();set('state','โทรศัพท์ออฟไลน์');$('state').dataset.tone='offline';error('โทรศัพท์ไม่ได้เชื่อมต่ออินเทอร์เน็ต');}});if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});

// PWA install UI preserved from V1.5.
(function smartInstall(){
 const area=$('installArea'),button=$('installApp'),help=$('installHelp');
 const standalone=window.matchMedia('(display-mode: standalone)');
 const ios=/iPad|iPhone|iPod/i.test(navigator.userAgent)||(/Mac/i.test(navigator.platform||'')&&navigator.maxTouchPoints>1);
 const android=/Android/i.test(navigator.userAgent);
 let pending=null,installed=false;
 const isApp=()=>installed||standalone.matches||navigator.standalone===true;
 function paint(){area.hidden=isApp();if(area.hidden)help.hidden=true;}
 function explain(text){help.textContent=text;help.hidden=false;}
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();pending=event;help.hidden=true;paint();});
 window.addEventListener('appinstalled',()=>{installed=true;pending=null;paint();});
 if(standalone.addEventListener)standalone.addEventListener('change',paint);else if(standalone.addListener)standalone.addListener(paint);
 button.addEventListener('click',async()=>{
  if(isApp())return;
  if(pending){const promptEvent=pending;pending=null;button.disabled=true;try{await promptEvent.prompt();const result=await promptEvent.userChoice;if(result.outcome==='accepted')explain('ยืนยันการติดตั้งแล้ว กรุณาตรวจสอบไอคอนบนหน้าจอหลัก');else explain('ยกเลิกการติดตั้ง สามารถลองใหม่จากเมนูเบราว์เซอร์ได้');}catch(e){explain('เปิดหน้าต่างติดตั้งไม่ได้ กรุณาลองจากเมนูเบราว์เซอร์');}finally{button.disabled=false;paint();}return;}
  explain(ios?'เปิดหน้านี้ใน Safari → แชร์ → เพิ่มไปยังหน้าจอโฮม → เพิ่ม (เปิดเป็นเว็บแอป หากมีตัวเลือก)':android?'เปิดหน้านี้ใน Chrome → เมนู ⋮ → ติดตั้งแอป หรือ เพิ่มลงในหน้าจอหลัก หากไม่มีตัวเลือก ให้ตรวจสอบว่าเปิดผ่าน Chrome โดยตรงและยังไม่ได้ติดตั้ง':'เปิดด้วย Chrome หรือ Edge → เลือกไอคอนติดตั้งในแถบที่อยู่หรือเมนูเบราว์เซอร์ หากไม่มีตัวเลือก เบราว์เซอร์อาจไม่รองรับหรือแอปติดตั้งแล้ว');
 });
 paint();
})();
