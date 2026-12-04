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
function getNext(d,now){if(!d?.seen)return 0;const m=String(d.status||'').match(/รอบถัดไป\s+([01]\d|2[0-3]):([0-5]\d)/);if(!m)return 0;const seen=d.seen*1000,day=Math.floor((seen+25200000)/86400000)*86400000-25200000,n=day+Number(m[1])*3600000+Number(m[2])*60000;return n>=seen-60000&&n>=now-45000?n:0;}
function tick(){if(loginAt&&Date.now()-loginAt>=1800000){logout();return;}if(lastSuccess&&Date.now()-lastSuccess>45000){clearStatus();set('state','ข้อมูลสถานะหมดอายุ');set('detail','รอรีเฟรช');return;}if(next){const sec=Math.max(0,Math.ceil((next-Date.now())/1000));set('countdown',[Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(x=>String(x).padStart(2,'0')).join(':'));}}
function itemName(d,key){const name=d?.catalog?.[key];return typeof name==='string'&&name.trim()?name:key==='hanoi-opening'?'ใบเปิดฮานอย':'ยังไม่มีชื่อหวยในระบบ';}
function nextNames(data,d,next){if(!next)return 'รอเครื่องรายงานรอบถัดไป';const time=thaiTime(next).slice(0,5),day=new Date(next+25200000).getUTCDay(),c=data.config;const names=[];if(c.generalOn)for(const r of c.general)if(r.enabled&&r.time===time&&r.days.includes(day))names.push('ข้อความทั่วไป');if(c.smartOn)for(const r of c.smart)if(r.enabled&&r.time===time)names.push(itemName(d,r.key));return names.length?'ตามตาราง: '+names.join(' · '):'ไม่พบชื่อรายการในตาราง';}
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
 if(/^SMART AUTO: กำลังโหลด|^RC2[345]: เริ่มรอบส่ง|กดส่งแล้ว — เหลือคิว [1-9]/.test(status))return result('กำลังดำเนินการส่ง','active');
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
 resetNextPanel();next=online&&data.running&&d.armed&&tone==='good'?getNext(d,Date.now()):0;
 if(online&&data.running&&d.armed&&tone==='active'&&!next){
  const item=activeItem(d.status);$('nextPanel').dataset.mode='active';$('nextNames').hidden=true;
  set('nextLabel',item?.label||'รายการที่กำลังดำเนินการ');set('nextTime',item?.name||'กำลังเตรียมส่ง');set('nextDate',item?.detail||'รอเครื่องรายงานชื่อรายการ');set('nextNames','');set('countLabel','จำนวนคิวตามรายงานเครื่อง');set('countdown',item?item.queue+' รายการ':'ยังไม่ทราบ');return;
 }
 set('nextTime',next?thaiTime(next).slice(0,5)+' น.':'—');set('nextDate',next?new Date(next).toLocaleDateString('th-TH',{timeZone:'Asia/Bangkok',day:'numeric',month:'long',year:'numeric'}):'รอเครื่องรายงานรอบถัดไป');set('nextNames',next?nextNames(data,d,next):'');$('nextNames').hidden=!next;set('countdown','—');
}
function draw(data){if(!Array.isArray(data?.devices)||!data.config||!Array.isArray(data.config.general)||!Array.isArray(data.config.smart)||!Array.isArray(data.logs))throw Error('รูปแบบสถานะไม่ถูกต้อง');const d=data.devices.find(x=>x.id===data.active),online=!!(d?.online&&d.seen&&Date.now()-d.seen*1000<=45000);const {state,tone}=health(data,d,online);set('device',(d?.name||'ไม่มีเครื่องหลัก')+' · '+(online?'ออนไลน์':'ไม่ออนไลน์'));set('state',state);$('state').dataset.tone=tone;set('detail',online?(tone==='good'?'รอส่งตามเวลาที่กำหนด · ':'')+'เครื่องรายงาน '+thaiTime(d.seen*1000):'ไม่ยืนยันการทำงานล่าสุด');set('engine',online?'ออนไลน์':'ไม่ออนไลน์');set('command',data.running?'เปิด':'ปิด');set('api','อ่านข้อมูลสำเร็จ');set('group',data.config.group||'ยังไม่ได้ตั้งกลุ่ม');set('report',d?.status||'—');for(const kind of ['general','smart']){const a=data.config[kind];set(kind,`${data.config[kind+'On']?a.filter(x=>x.enabled===true).length:0} / ${a.length}`);}drawNext(data,d,online,tone);$('logs').replaceChildren();for(const l of data.logs.filter(x=>x.target===data.config.group).slice(0,12)){const el=document.createElement('div');el.className='log';const status={entered:'กดส่งแล้ว (ไม่ยืนยันการรับ)',reserved:'จองคิว',uncertain:'ไม่ยืนยันผล'}[l.status]||'ไม่ทราบสถานะ';el.textContent=thaiTime(l.created*1000)+' · '+logName(data,d,l)+' · '+status;$('logs').append(el);}if(!$('logs').children.length)set('logs','ไม่มีประวัติที่แสดงได้');lastSuccess=Date.now();set('updated','รีเฟรชล่าสุด '+thaiTime(lastSuccess));tick();}
async function refresh(){if(busy||!token||!grant||document.hidden)return;busy=true;$('refresh').disabled=true;const n=epoch;try{const d=await request('v10_state');if(n!==epoch)return;draw(d);error();}catch(e){if(n!==epoch)return;if(e.status===401)lock(e.message);else if(e.status===403)lock(e.message,false);else{clearStatus();set('state','เชื่อมต่อสถานะขัดข้อง');$('state').dataset.tone='bad';set('api','อ่านข้อมูลไม่สำเร็จ');error('อ่านสถานะไม่สำเร็จ · ระบบจะลองใหม่');}}finally{if(n===epoch)busy=false;$('refresh').disabled=false;}}
$('refresh').onclick=refresh;document.querySelectorAll('.logout').forEach(b=>b.onclick=logout);setInterval(refresh,15000);setInterval(tick,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();refresh();}});window.addEventListener('online',refresh);window.addEventListener('offline',()=>{if(grant){clearStatus();set('state','โทรศัพท์ออฟไลน์');$('state').dataset.tone='offline';error('โทรศัพท์ไม่ได้เชื่อมต่ออินเทอร์เน็ต');}});if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
