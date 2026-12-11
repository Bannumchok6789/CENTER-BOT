 'use strict';
const $=id=>document.getElementById(id),set=(id,v)=>$(id).textContent=v;
const desktopView=location.hostname==='127.0.0.1'&&new URLSearchParams(location.search).get('desktop')==='1';
if(desktopView){document.body.dataset.desktop='1';$('installArea').hidden=true;set('viewChannel','CENTERBOT · WINDOWS');set('viewPrivacy','หน้าสถานะเครื่อง · อ่านอย่างเดียว');document.title='CENTERBOT WINDOWS';document.querySelector('h1').textContent='CENTERBOT';document.querySelector('header div small:last-child').textContent='MASTER UI · WINDOWS';}
// PWA install UI preserved from V1.5.
(function smartInstall(){
 if(desktopView)return;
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

(function theme(){const b=$('themeSwitch');let value='dark';try{if(localStorage.getItem('bn-monitor-theme')==='light')value='light';}catch(e){}function paint(){document.documentElement.dataset.theme=value;b.textContent=value==='dark'?'☀ ธีมสว่าง':'☾ ธีมมืด';b.setAttribute('aria-pressed',String(value==='light'));document.querySelector('meta[name="theme-color"]').content=getComputedStyle(document.documentElement).getPropertyValue('--bn-ui-bg').trim();}b.onclick=()=>{value=value==='dark'?'light':'dark';try{localStorage.setItem('bn-monitor-theme',value);}catch(e){}paint();};paint();})();

(function initStatus(){
  const shared=window.BnStatus;
  if(!shared||!['markup','draw','clear','tick','central'].every(k=>typeof shared[k]==='function')){
    $('sharedStatus').textContent='โหลดส่วนแสดงสถานะไม่สำเร็จ';
    set('error','ไม่พบไฟล์ shared/status.js กรุณาตรวจสอบการอัปโหลด แล้วเปิดหน้าใหม่');$('error').hidden=false;
    return;
  }
  try{
    $('sharedStatus').innerHTML=shared.markup('monitor');
    $('logs').closest('details').hidden=!desktopView;
  }catch(e){
    $('sharedStatus').textContent='เปิดหน้าสถานะไม่สำเร็จ';set('error','กรุณาเปิดหน้าใหม่เพื่อโหลดไฟล์เวอร์ชันล่าสุด');$('error').hidden=false;return;
  }
const endpoint=desktopView?'./status':'https://bannumchok6789-line.potae-crazy.workers.dev/v10/monitor';
let busy=false,next=0,lastSuccess=0;
// Public monitor only: the local Windows view retains the original shared UI.
let tg=null,tgBusy=false,bridge=null;
if(!desktopView){
 const line=$('nextPanel');
 const card=document.createElement('section');card.className='bn-panel bn-next bn-tg-next';card.dataset.mode='next';
 card.innerHTML='<div class="bn-heading"><span aria-hidden="true">✈</span><span>รอบถัดไป · Telegram</span></div><div class="bn-next-grid"><div class="bn-time-cell"><span class="bn-muted">เวลาตามตาราง TG</span><strong id="tgTime" class="bn-time">—</strong><span id="tgDate" class="bn-muted">รอข้อมูล</span></div><div class="bn-count-cell"><span class="bn-muted">เหลือเวลาอีก</span><strong id="tgCount" class="bn-count">—</strong><span id="tgNote" class="bn-muted">รอตรวจสอบ</span></div></div>';
 line.after(card);
 const tile=$('smart').closest('.bn-tile');tile.querySelector('.bn-heading span').textContent='TG BRIDGE';tile.querySelector('small').id='bridgeNote';tile.classList.add('bn-bridge-tile');
}
function paintBridge(){if(desktopView)return;const states={disabled:['ปิด','ปิดรับข้อความ TG'],conflict:['ขัดข้อง','ตั้งค่า SMART ซ้อน'],paused:['หยุดระบบ','AUTO ยังไม่เริ่ม'],offline:['ออฟไลน์','เครื่อง LINE ไม่ออนไลน์'],waiting:['รอตรวจสอบ','รอเครื่องยืนยัน'],unconfigured:['ไม่พร้อม','ตรวจการตั้งค่า'],error:['ขัดข้อง','ตรวจสถานะเครื่อง'],ready:['เปิดรับ','รอข้อความจาก TG']};const v=states[bridge?.state]||['—','ยังไม่ทราบสถานะ'];set('smart',v[0]);$('smart').classList.toggle('bn-positive-status',bridge?.state==='ready');set('bridgeNote',v[1]);}
function paintTG(){if(desktopView)return;const now=Date.now();let title='—',date='รอข้อมูล',count='—',note='รอตรวจสอบ';
 if(tg&&now-tg.generatedAt<=180000&&now-tg.generatedAt>=-10000){
  if(!tg.configured){date='ตั้งค่า TG ไม่ครบ';note='ไม่พร้อม';}
  else if(!tg.active){date='AUTO TG ปิด';note='หยุดระบบ';}
  else if(!tg.enabled){date='ไม่มีรายการเปิดใช้';note='ไม่มีตาราง';}
  else if(Number.isFinite(tg.nextAt)){const remain=Math.max(0,Math.ceil((tg.nextAt-now)/1000));title=new Date(tg.nextAt).toLocaleTimeString('th-TH',{timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit',hour12:false})+' น.';date=new Date(tg.nextAt).toLocaleDateString('th-TH',{timeZone:'Asia/Bangkok',day:'numeric',month:'short'});count=[Math.floor(remain/3600),Math.floor(remain%3600/60),remain%60].map(x=>String(x).padStart(2,'0')).join(':');note=remain?'ตามตาราง ไม่ยืนยันส่ง':'ถึงเวลา · รออัปเดต';}
 }else if(tg){date='ข้อมูล TG หมดอายุ';}else{date='ยังไม่ทราบตาราง TG';}
 set('tgTime',title);set('tgDate',date);set('tgCount',count);set('tgNote',note);
}
async function refreshTG(){if(desktopView||tgBusy||document.hidden)return;tgBusy=true;const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);try{const r=await fetch('https://bannumchok6789-line.potae-crazy.workers.dev/v10/tg-monitor',{credentials:'omit',cache:'no-store',signal:c.signal});const d=await r.json();const v=d.result;if(!r.ok||d.ok!==true||v?.schema!==1||!Number.isFinite(v.generatedAt)||typeof v.active!=='boolean'||typeof v.configured!=='boolean'||!Number.isInteger(v.enabled)||!Number.isInteger(v.total)||!(v.nextAt===null||Number.isFinite(v.nextAt)))throw Error('TG unavailable');tg=v;}catch(e){tg=null;}finally{clearTimeout(timer);tgBusy=false;paintTG();}}

function error(s=''){set('error',s);$('error').hidden=!s;}
function clearStatus(title='ไม่ทราบสถานะ',detail='รออัปเดตอัตโนมัติ',tone='warn'){next=0;lastSuccess=0;window.BnStatus.clear(document,'monitor',title,detail,tone);bridge=null;paintBridge();if(!desktopView)set('nextLabel','รอบถัดไป · LINE');}
function tick(){paintTG();if(lastSuccess&&Date.now()-lastSuccess>45000){clearStatus('ข้อมูลสถานะหมดอายุ');return;}window.BnStatus.tick(document,'monitor',next);}
async function refresh(){if(busy||document.hidden)return;busy=true;const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);try{const r=await fetch(endpoint,{method:'GET',credentials:'omit',cache:'no-store',signal:c.signal});const d=await r.json();const v=d.result;if(!r.ok||d.ok!==true||!window.BnStatus.central(v)||!Array.isArray(v.devices)||!v.config||!Array.isArray(v.logs))throw Error('สถานะไม่พร้อม');next=window.BnStatus.draw(document,'monitor',v);if(!desktopView){bridge=v.display.bridge;paintBridge();set('nextLabel',v.display.panel.mode==='active'?'การส่งล่าสุด · LINE':'รอบถัดไป · LINE');}lastSuccess=Date.now();tick();error();}catch(e){clearStatus('เชื่อมต่อสถานะขัดข้อง','รออัปเดตอัตโนมัติ','bad');error('อ่านสถานะไม่สำเร็จ · ตรวจสอบ Worker');}finally{clearTimeout(timer);busy=false;}}
setInterval(refresh,15000);setInterval(tick,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();refresh();refreshTG();}});window.addEventListener('online',()=>{refresh();refreshTG();});window.addEventListener('offline',()=>{clearStatus('อุปกรณ์ออฟไลน์','รอการเชื่อมต่อ','offline');tg=null;paintTG();error('ไม่ได้เชื่อมต่ออินเทอร์เน็ต');});if(!desktopView&&'serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});if(!desktopView){paintBridge();paintTG();}refresh();if(!desktopView){refreshTG();setInterval(refreshTG,60000);}

})();
