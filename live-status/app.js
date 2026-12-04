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
function todaySlots(config,now){
 const day=Math.floor((now+25200000)/86400000)*86400000-25200000;
 const weekday=(new Date(day+25200000).getUTCDay()+6)%7;
 const rows=[];
 for(const kind of ['general','smart']){
  if(config[kind+'On']!==true)continue;
  for(const r of config[kind]){
   if(r.enabled!==true||! /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(r.time))continue;
   if(kind==='general'&&!r.days?.includes(weekday))continue;
   const [h,m]=r.time.split(':').map(Number);rows.push({kind,row:r,at:day+(h*60+m)*60000});
  }
 }
 return rows.sort((a,b)=>a.at-b.at);
}
function nextSlot(data,d,now){
 const slots=todaySlots(data.config,now), future=slots.filter(r=>r.at>now);
 const m=String(d.status||'').match(/รอบถัดไป\s+([01]\d|2[0-3]):([0-5]\d)/);
 const reported=m?slots.find(r=>r.row.time===m[1]+':'+m[2]&&r.at>=now-45000):null;
 const at=reported&&(!future.length||reported.at<=future[0].at)?reported.at:future[0]?.at||0;
 return {at,rows:slots.filter(r=>r.at===at),reported:!!reported&&reported.at===at};
}
function previewText(value){const text=String(value||'').replace(/\s+/g,' ').trim();const chars=Array.from(text);return chars.length>70?chars.slice(0,70).join('')+'…':text;}
function describeSlot(rows){
 const g=rows.filter(r=>r.kind==='general'),a=rows.filter(r=>r.kind==='smart');
 const type=g.length&&a.length?'ข้อความทั่วไป + หวยอัตโนมัติ':g.length?'ข้อความทั่วไป':'หวยอัตโนมัติ';
 return type+(g.length?' · '+previewText(g[0].row.text)+(g.length>1?' (+อีก '+(g.length-1)+' ข้อความ)':''):'');
}
function tick(){if(loginAt&&Date.now()-loginAt>=1800000){logout();return;}if(lastSuccess&&Date.now()-lastSuccess>45000){clearStatus();set('state','ข้อมูลสถานะหมดอายุ');set('detail','รอรีเฟรช');return;}if(next){const sec=Math.max(0,Math.ceil((next-Date.now())/1000));set('countdown',[Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(x=>String(x).padStart(2,'0')).join(':'));}}
function itemName(d,key){const name=d?.catalog?.[key];return typeof name==='string'&&name.trim()?name:key==='hanoi-opening'?'ใบเปิดฮานอย':'ยังไม่มีชื่อหวยในระบบ';}
function logName(data,d,l){if(l.kind==='general')return 'ข้อความทั่วไป';return itemName(data.devices.find(x=>x.id===l.device)||d,l.item);}
function health(data,d,online){
 const status=String(d?.status||'').trim();
 const result=(state,tone)=>({state,tone});
 if(!d)return result('ยังไม่ได้เลือกเครื่อง','warn');
 if(!online)return result('เครื่องออฟไลน์','offline');
 if(!data.running)return d.armed?result('รอเครื่องหยุดระบบ','paused'):result('หยุดระบบ','paused');
 if(/SMART AUTO หยุด:|ระบบผิดพลาด|ค่าบนเครื่องไม่ตรง|ยังไม่มีรายการ.*พร้อมส่ง|กรุณาโหลดตาราง|เพิ่มรายการในตาราง|เปิด AUTO ทั่วไป|เว็บไซต์ปฏิเสธ|รายการไม่ยืนยัน|ข้ามคิวหมดอายุ/.test(status))return result('ระบบขัดข้อง','bad');
 if(/รอ API|รอ LINE|รอลองใหม่|รอกู้คืน|รอตรวจสอบ LINE|หยุดรอ:|กู้คืนระบบ:|ไม่สามารถนำหน้าต่าง|ขาดการเชื่อมต่อ/.test(status))return result('กำลังกู้คืนระบบ','warn');
 if(!d.armed)return result('รอเครื่องเริ่มระบบ','warn');
 if(/^(พักระหว่างรอบ — รอบถัดไป |พัก — ไม่มีรายการที่เหลือวันนี้|รอเวลาส่งตามกำหนด)/.test(status))return result('ระบบพร้อมทำงาน','good');
 if(/^SMART AUTO: กำลังโหลด|^RC2[3456]: เริ่มรอบส่ง|^SMART AUTO .+กดส่งแล้ว|^AUTO [0-9]{2}:[0-9]{2}: กดส่งแล้ว/.test(status))return result('กำลังดำเนินการส่ง','active');
 return result('เปิดระบบแล้ว · รอตรวจสถานะ','warn');
}
function resetNextPanel(){
 $('nextPanel').dataset.mode='next';set('nextLabel','รอบส่งถัดไป');set('countLabel','เหลือเวลาอีก');$('nextNames').hidden=false;
}
function activeItem(status){
 const text=String(status||'').trim();
 let m=text.match(/^SMART AUTO:\s*กำลังโหลด\s+(.+?)\s*\|\s*รอในคิว\s+(\d+)\s*$/);
 if(m)return {label:'รายการที่กำลังดำเนินการ',name:m[1].trim(),detail:'กำลังโหลดข้อมูล',queue:m[2]};
 m=text.match(/^SMART AUTO\s+(.+?)\s+(?:[01]\d|2[0-3]):[0-5]\d:\s*กดส่งแล้ว\s*—\s*เหลือคิว\s+(\d+)(?:\s*—.*)?$/);
 if(m)return {label:'รายการที่กดส่งล่าสุด',name:m[1].trim(),detail:'กดส่งแล้ว · ยังไม่ยืนยันการรับ',queue:m[2]};
 return null;
}
function drawNext(data,d,online,tone){
 resetNextPanel();next=0;
 const status=String(d?.status||'');
 function state(label,detail,count='—'){
  $('nextPanel').dataset.mode='state';set('nextTime',label);set('nextDate',detail);set('nextNames','');$('nextNames').hidden=true;set('countLabel','สถานะระบบ');set('countdown',count);
 }
 if(!online){state('ขาดการเชื่อมต่อ','รอรายงานจากเครื่อง');return;}
 if(!data.running){state('หยุดระบบ','ยังไม่เปิดคำสั่งส่งอัตโนมัติ');return;}
 if(!d.armed){state('รอเครื่องเริ่มระบบ','รอการยืนยันจากเครื่อง');return;}
 if(tone==='active'){
  const item=activeItem(status);$('nextPanel').dataset.mode='active';$('nextNames').hidden=true;set('nextNames','');
  if(item){set('nextLabel',item.label);set('nextTime',item.name);set('nextDate',item.detail);set('countLabel','จำนวนคิวตามรายงานเครื่อง');set('countdown',item.queue+' รายการ');return;}
  const general=status.match(/^AUTO ((?:[01]\d|2[0-3]):[0-5]\d): กดส่งแล้ว/);
  if(general){
   set('nextLabel','รายการที่กดส่งล่าสุด');set('nextTime','ข้อความทั่วไป');set('nextDate','กดส่งแล้ว · ยังไม่ยืนยันการรับ');
   const matches=todaySlots(data.config,Date.now()).filter(r=>r.kind==='general'&&r.row.time===general[1]);
   if(matches.length===1){$('nextNames').hidden=false;set('nextNames',previewText(matches[0].row.text));}
   set('countLabel','สถานะการส่ง');set('countdown','กดส่งแล้ว');return;
  }
  state('กำลังเตรียมส่ง','รอเครื่องรายงานชื่อรายการ','กำลังดำเนินการ');return;
 }
 if(tone!=='good'){state(tone==='bad'?'ระบบขัดข้อง':'รอตรวจสอบสถานะ','รอเครื่องรายงานรอบถัดไป');return;}
 const slot=nextSlot(data,d,Date.now());next=slot.at;
 if(!next){
  if(/^พัก — ไม่มีรายการที่เหลือวันนี้/.test(status))state('ครบรอบส่งวันนี้','ไม่มีรอบส่งเพิ่มเติม','ระบบพร้อมทำงาน');
  else state('รอรายงานรอบส่ง','ไม่พบเวลาถัดไปในตาราง');
  return;
 }
 set('nextTime',thaiTime(next).slice(0,5)+' น.');set('nextDate',new Date(next).toLocaleDateString('th-TH',{timeZone:'Asia/Bangkok',day:'numeric',month:'long',year:'numeric'})+(slot.reported?'':' · ตามตารางเว็บ'));
 set('nextNames',describeSlot(slot.rows));$('nextNames').hidden=false;set('countdown','00:00:00');
}
function draw(data){if(!Array.isArray(data?.devices)||!data.config||!Array.isArray(data.config.general)||!Array.isArray(data.config.smart)||!Array.isArray(data.logs))throw Error('รูปแบบสถานะไม่ถูกต้อง');const d=data.devices.find(x=>x.id===data.active),online=!!(d?.online&&d.seen&&Date.now()-d.seen*1000<=45000);const {state,tone}=health(data,d,online);set('device',(d?.name||'ไม่มีเครื่องหลัก')+' · '+(online?'ออนไลน์':'ไม่ออนไลน์'));set('state',state);$('state').dataset.tone=tone;set('detail',online?(tone==='good'?'รอส่งตามเวลาที่กำหนด · ':'')+'เครื่องรายงาน '+thaiTime(d.seen*1000):'ไม่ยืนยันการทำงานล่าสุด');set('engine',online?'ออนไลน์':'ไม่ออนไลน์');set('command',data.running?'เปิด':'ปิด');set('api','อ่านข้อมูลสำเร็จ');set('group',data.config.group||'ยังไม่ได้ตั้งกลุ่ม');set('report',d?.status||'—');for(const kind of ['general','smart']){const a=data.config[kind];set(kind,`${data.config[kind+'On']?a.filter(x=>x.enabled===true).length:0} / ${a.length}`);}drawNext(data,d,online,tone);$('logs').replaceChildren();for(const l of data.logs.filter(x=>x.target===data.config.group).slice(0,12)){const el=document.createElement('div');el.className='log';const status={entered:'กดส่งแล้ว (ไม่ยืนยันการรับ)',reserved:'จองคิว',uncertain:'ไม่ยืนยันผล'}[l.status]||'ไม่ทราบสถานะ';el.textContent=thaiTime(l.created*1000)+' · '+logName(data,d,l)+' · '+status;$('logs').append(el);}if(!$('logs').children.length)set('logs','ไม่มีประวัติที่แสดงได้');lastSuccess=Date.now();set('updated','รีเฟรชล่าสุด '+thaiTime(lastSuccess));tick();}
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
