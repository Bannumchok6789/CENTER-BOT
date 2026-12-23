 'use strict';
const $=id=>document.getElementById(id),set=(id,v)=>$(id).textContent=v;
const desktopView=location.hostname==='127.0.0.1'&&new URLSearchParams(location.search).get('desktop')==='1';
if(desktopView){document.body.dataset.desktop='1';$('installArea').hidden=true;set('viewChannel','CENTERBOT · WINDOWS');set('viewPrivacy','หน้าสถานะเครื่อง · อ่านอย่างเดียว');document.title='CENTERBOT WINDOWS';document.querySelector('h1').textContent='CENTERBOT';document.querySelector('header div small:last-child').textContent='UNIFIED V3.1 · WINDOWS';}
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

(function theme(){const b=$('themeSwitch');let value='light';try{if(localStorage.getItem('bn-monitor-theme-v31')==='dark')value='dark';}catch(e){}function paint(){document.documentElement.dataset.theme=value;b.textContent=value==='dark'?'☀ ธีมสว่าง':'☾ ธีมมืด';b.setAttribute('aria-pressed',String(value==='light'));document.querySelector('meta[name="theme-color"]').content=getComputedStyle(document.documentElement).getPropertyValue('--bn-ui-bg').trim();}b.onclick=()=>{value=value==='dark'?'light':'dark';try{localStorage.setItem('bn-monitor-theme-v31',value);}catch(e){}paint();};paint();})();

(function initStatus(){
  // Public Monitor uses only the aggregate endpoint. Local Windows retains its private status.
  if(!desktopView && typeof window.BnUnifiedMarkup==='function'){
    $('sharedStatus').classList.add('bn-unified-host');
    $('sharedStatus').innerHTML=window.BnUnifiedMarkup('monitor');
    if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
    return;
  }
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
function error(s=''){set('error',s);$('error').hidden=!s;}
function clearStatus(title='ไม่ทราบสถานะ',detail='รออัปเดตอัตโนมัติ',tone='warn'){next=0;lastSuccess=0;window.BnStatus.clear(document,'monitor',title,detail,tone);}
function tick(){if(lastSuccess&&Date.now()-lastSuccess>45000){clearStatus('ข้อมูลสถานะหมดอายุ');return;}window.BnStatus.tick(document,'monitor',next);}
async function refresh(){if(busy||document.hidden)return;busy=true;const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);try{const r=await fetch(endpoint,{method:'GET',credentials:'omit',cache:'no-store',signal:c.signal});const d=await r.json();const v=d.result;if(!r.ok||d.ok!==true||!window.BnStatus.central(v)||!Array.isArray(v.devices)||!v.config||!Array.isArray(v.logs))throw Error('สถานะไม่พร้อม');next=window.BnStatus.draw(document,'monitor',v);lastSuccess=Date.now();tick();error();}catch(e){clearStatus('เชื่อมต่อสถานะขัดข้อง','รออัปเดตอัตโนมัติ','bad');error('อ่านสถานะไม่สำเร็จ · ตรวจสอบ Worker');}finally{clearTimeout(timer);busy=false;}}
setInterval(refresh,15000);setInterval(tick,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();refresh();}});window.addEventListener('online',refresh);window.addEventListener('offline',()=>{clearStatus('อุปกรณ์ออฟไลน์','รอการเชื่อมต่อ','offline');error('ไม่ได้เชื่อมต่ออินเทอร์เน็ต');});if(!desktopView&&'serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});refresh();

})();
