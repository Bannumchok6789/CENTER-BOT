/* Unified status presentation ONE UI CORE / RC19 / Monitor 2.0.0. No network or control actions. */
(function(g){'use strict';
const web={device:'hero-device',state:'hero-state',detail:'hero-detail',nextPanel:'next-panel',nextLabel:'next-label',nextTime:'next-time',nextDate:'next-date',nextNames:'next-state',countLabel:'count-label',countdown:'countdown',general:'overview-general',smart:'overview-smart',engine:'engine',command:'running',api:'api-status',group:'target-name',report:'engine-note',updated:'sync-detail',logs:'shared-logs'};
const id=(k,mode)=>mode==='web'?'v10-'+web[k]:mode==='home'?'bn-home-'+k:k;
const icon=(name)=>{const paths={monitor:'<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M8 21h8M12 16v5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',message:'<path d="M20 11a8 8 0 0 1-8 8 9 9 0 0 1-4-.9L3 20l1.9-5A8 8 0 1 1 20 11Z"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 4 5"/>',history:'<path d="M3 12a9 9 0 1 1 3 7M3 4v8h8M12 7v5l4 2"/>'};return '<svg class="bn-icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>';};
function markup(mode){const i=k=>id(k,mode),field=(k,t,cl='')=>'<span id="'+i(k)+'" class="'+cl+'">'+t+'</span>';return `<div class="bn-status ${mode==='web'?'bn-web':'bn-monitor'}">
 <section class="bn-panel bn-health"><div class="bn-health-main"><div class="bn-symbol">${icon('monitor')}</div><div class="bn-health-copy">${field('device','กำลังตรวจสอบ','bn-muted')}<h3 id="${i('state')}" data-tone="warn">กำลังเชื่อมต่อ</h3>${field('detail','รอรายงานจากเครื่อง','bn-muted')}</div></div><div class="bn-health-meta"><span>คำสั่ง AUTO</span><b id="${i('command')}">รอตรวจสอบ</b></div></section>
 ${window.BnUnifiedMarkup?window.BnUnifiedMarkup('desktop'):''}
 <section class="bn-panel bn-next" id="${i('nextPanel')}" data-mode="state"><div class="bn-heading">${icon('clock')}${field('nextLabel','รอบส่งถัดไป')}</div><div class="bn-next-grid"><div class="bn-time-cell"><span class="bn-muted bn-time-caption" hidden>เวลาที่กำหนด</span><strong id="${i('nextTime')}" class="bn-time">รอข้อมูล</strong>${field('nextDate','รอข้อมูลสถานะกลาง','bn-muted')}${field('nextNames','','bn-preview')}</div><div class="bn-count-cell">${field('countLabel','สถานะระบบ','bn-muted')}<strong id="${i('countdown')}" class="bn-count">รอตรวจสอบ</strong><span class="bn-wait-note" hidden>รอดำเนินการ</span></div></div></section>
 <div class="bn-tiles"><section class="bn-panel bn-tile"><div class="bn-heading">${icon('message')}<span>ข้อความทั่วไป</span></div><strong id="${i('general')}">—</strong><small>เปิดใช้ / ทั้งหมด</small></section><section class="bn-panel bn-tile"><div class="bn-heading">${icon('bolt')}<span>หวยอัตโนมัติ</span></div><strong id="${i('smart')}">—</strong><small>เปิดใช้ / ทั้งหมด</small></section></div>
 <section class="bn-panel bn-facts"><div class="bn-heading">${icon('users')}<span>กลุ่ม LINE ปลายทาง</span></div><h4 id="${i('group')}">—</h4><div class="bn-fact"><span>เครื่องส่งข้อความ</span><b id="${i('engine')}">—</b></div><div class="bn-fact"><span>การเชื่อมต่อสถานะ</span><b id="${i('api')}">—</b></div><div class="bn-fact"><span>รายงานล่าสุด</span><b id="${i('report')}">—</b></div><small>สถานะอ้างอิงรายงานเครื่อง ไม่ใช่การยืนยันว่า LINE ส่งถึงสมาชิก</small></section>
 <details class="bn-panel bn-history"><summary>${icon('history')}<span>ประวัติการกดส่งล่าสุด</span></summary><small>สูงสุด 12 รายการของกลุ่มนี้ · กดส่งแล้วไม่ใช่หลักฐานการรับ</small><div id="${i('logs')}"></div></details><div class="bn-updated" id="${i('updated')}" role="status">ยังไม่ได้อัปเดต</div></div>`;}
const thaiTime=t=>new Date(t).toLocaleTimeString('th-TH',{timeZone:'Asia/Bangkok',hour12:false});
function central(data,now=Date.now()){const x=data?.display,p=x?.panel;return x?.schema===1&&x.rev===data.rev&&p&&['next','active','state'].includes(p.mode)&&Number.isFinite(x.generatedAt)&&now-x.generatedAt<=45000&&now-x.generatedAt>=-10000?x:null;}
const displayLabel=v=>({'ระบบพร้อมทำงาน':'เชื่อมต่อสำเร็จ','กำลังดำเนินการส่ง':'กำลังส่งข้อความ','หยุดระบบ':'หยุดระบบชั่วคราว','เครื่องออฟไลน์':'ขาดการเชื่อมต่อ','เชื่อมต่อสถานะขัดข้อง':'ขาดการเชื่อมต่อ'}[v]||v);
function lookup(root,mode,k){return root.querySelector('#'+id(k,mode));}
function set(root,mode,k,v){
 const el=lookup(root,mode,k),text=String(displayLabel(v)??'');
 el.textContent=text;
 if(k==='engine'||k==='command'){
  el.classList.toggle('bn-positive-status',text==='ออนไลน์'||text==='เปิดใช้งาน');
  el.classList.toggle('bn-negative-status',text==='ไม่ออนไลน์');
 }
 if(k==='device'){
  const suffix=[' · ไม่ออนไลน์',' · ออนไลน์'].find(x=>text.endsWith(x));
  if(suffix){const value=suffix.slice(3),span=el.ownerDocument.createElement('span');span.className=value==='ออนไลน์'?'bn-positive-status':'bn-negative-status';span.textContent=value;el.replaceChildren(el.ownerDocument.createTextNode(text.slice(0,-value.length)),span);}
 }
}
function panel(root,mode,p){p=p||{mode:'state',label:'รอบส่งถัดไป',title:'รอข้อมูลสถานะกลาง',detail:'รอข้อมูลจากเครื่อง',preview:'',countLabel:'สถานะระบบ',countText:'รอตรวจสอบ'};const el=lookup(root,mode,'nextPanel'),isNext=p.mode==='next';el.dataset.mode=p.mode;for(const [k,v] of Object.entries({nextLabel:p.label,nextTime:p.title,nextDate:p.detail,nextNames:p.preview||'',countLabel:p.countLabel,countdown:p.countText||''}))set(root,mode,k,v);const cap=el.querySelector('.bn-time-caption'),note=el.querySelector('.bn-wait-note');cap.hidden=!isNext;cap.title=isNext?String(p.detail||''):'';note.hidden=!isNext;note.textContent='รอดำเนินการ';lookup(root,mode,'nextDate').hidden=isNext;const names=lookup(root,mode,'nextNames');if(isNext&&!p.preview)names.textContent='รอตรวจสอบประเภท';names.hidden=!isNext&&!p.preview;return isNext&&Number.isFinite(p.nextAt)?p.nextAt:0;}
function tick(root,mode,next,now=Date.now()){if(!next)return;const sec=Math.max(0,Math.ceil((next-now)/1000));set(root,mode,'countdown',[Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(n=>String(n).padStart(2,'0')).join(':'));lookup(root,mode,'nextPanel').querySelector('.bn-wait-note').textContent=sec?'รอดำเนินการ':'ถึงเวลาตามกำหนด';}
function draw(root,mode,data,now=Date.now()){const x=central(data,now),d=data.devices.find(v=>v.id===data.active),online=!!(x?.online&&d?.seen&&now-d.seen*1000<=45000);const fields={device:(d?.name||'ไม่มีเครื่องหลัก')+' · '+(x?(online?'ออนไลน์':'ไม่ออนไลน์'):'รอตรวจสอบ'),state:x?.state||'กำลังเชื่อมต่อ',detail:online?((x.tone==='good'?'รอส่งตามเวลาที่กำหนด · ':'')+'เครื่องรายงาน '+thaiTime(d.seen*1000)):'ไม่ยืนยันการทำงานล่าสุด',engine:x?(online?'ออนไลน์':'ไม่ออนไลน์'):'รอตรวจสอบ',command:data.running?'เปิดใช้งาน':'ปิด',api:'อ่านข้อมูลสำเร็จ',group:data.config.group||'ยังไม่ได้ตั้งกลุ่ม',report:d?.status||'—',updated:'อัปเดตล่าสุด '+thaiTime(now)};for(const k of ['general','smart']){const c=x?.counts?.[k];fields[k]=c?c.enabled+' / '+c.total:'—';}for(const [k,v] of Object.entries(fields))set(root,mode,k,v);lookup(root,mode,'state').dataset.tone=x?.tone||'warn';const logs=lookup(root,mode,'logs');logs.replaceChildren();for(const l of (data.logs||[]).filter(v=>v.target===data.config.group).slice(0,12)){const el=logs.ownerDocument.createElement('div');el.className='bn-log';const name=l.kind==='general'?'ข้อความทั่วไป':(data.devices.find(v=>v.id===l.device)||d)?.catalog?.[l.item]||(l.item==='hanoi-opening'?'ใบเปิดฮานอย':'ยังไม่มีชื่อหวยในระบบ');const status={entered:'กดส่งแล้ว (ไม่ยืนยันการรับ)',reserved:'จองคิว',uncertain:'ไม่ยืนยันผล'}[l.status]||'ไม่ทราบสถานะ';el.textContent=thaiTime(l.created*1000)+' · '+name+' · '+status;logs.append(el);}if(!logs.children.length)logs.textContent='ไม่มีประวัติที่แสดงได้';const n=panel(root,mode,x?.panel);tick(root,mode,n,now);return n;}
function clear(root,mode,title='ไม่ทราบสถานะ',detail='รอรีเฟรช',tone='warn'){for(const k of ['device','general','smart','engine','command','api','group','report'])set(root,mode,k,'—');set(root,mode,'state',title);set(root,mode,'detail',detail);set(root,mode,'updated','ข้อมูลสถานะไม่เป็นปัจจุบัน');lookup(root,mode,'state').dataset.tone=tone;lookup(root,mode,'logs').replaceChildren();panel(root,mode,{mode:'state',label:'รอบส่งถัดไป',title:'รอข้อมูลสถานะกลาง',detail:'ไม่ยืนยันรอบส่งล่าสุด',countLabel:'สถานะระบบ',countText:'รอตรวจสอบ'});return 0;}
g.BnStatus=Object.freeze({markup,draw,clear,panel,tick,central});})(window);

/* V3 read-only shared unified card. Same markup, polling and time semantics on all three hosts. */
(function(){'use strict';
const isDesktop=location.hostname==='127.0.0.1'&&new URLSearchParams(location.search).get('desktop')==='1';
const endpoint=isDesktop?'./unified':'https://bannumchok6789-line.potae-crazy.workers.dev/v10/unified';
const labels={command:'Command',unknown:'ไม่ทราบสถานะ',unconfigured:'ตั้งค่าไม่ครบ',paused:'หยุดระบบ',empty:'ไม่มีรายการพร้อมส่ง',scheduled:'AUTO เปิด',ready:'พร้อมทำงาน',waiting:'รอเครื่องยืนยัน',offline:'ออฟไลน์',unselected:'ยังไม่เลือกเครื่อง',error:'ระบบขัดข้อง',disabled:'ปิดรับ',conflict:'ตั้งค่าซ้อน'};
let packet=null,busy=false,last=0;
const roots=new Set([document]);
function scopes(){for(const r of roots)if(r!==document&&!r.host.isConnected)roots.delete(r);return [...roots];}
window.BnStatusScopes=Object.freeze({register(r){if(r&&r.host)roots.add(r);},all:scopes});
const valid=p=>p?.schema===3&&Number.isFinite(p.generatedAt)&&Date.now()-p.generatedAt<45000&&p.generatedAt<=Date.now()+10000&&Array.isArray(p.sources)&&p.sources.every(x=>['LINE Desktop','TG + Bridge','Telegram','LINE OA'].includes(x))&&(p.nextAt===null||Number.isFinite(p.nextAt));
const clock=t=>new Date(t).toLocaleTimeString('th-TH',{timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit',hour12:false});
const date=t=>new Date(t).toLocaleDateString('th-TH',{timeZone:'Asia/Bangkok',day:'numeric',month:'short'});
function dailyTiles125(){
 return ['general','bridge'].map((key,i)=>`<div class="bn-panel" data-daily="${key}"><div><small>${i?'TG BRIDGE':'ข้อความทั่วไป LINE'}</small>${i?'<small data-u="bridge"></small>':''}</div><strong data-u="${key}-number" aria-live="polite">—</strong><span><span data-fill></span></span><small data-u="${key}-note">รอข้อมูลวันนี้</small></div>`).join('');
}
// No additional polling. Older Workers expose pending only.
function paintBridgeQueue(el,line,now){
 let panel=el.querySelector('[data-bn-queue]');
 if(!panel){
   panel=document.createElement('section');
   panel.className='bn-panel';panel.dataset.bnQueue='1';
   panel.setAttribute('aria-label','คิวค้าง TG Bridge');
   panel.style.cssText='grid-column:1/-1;display:grid;gap:8px;min-width:0;box-sizing:border-box;padding:12px 14px;border-radius:15px;border:1px solid rgba(125,145,170,.28);margin-block:6px;line-height:1.4';
   panel.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap"><b style="font-size:15px">คิวค้าง · TG Bridge</b><b data-total aria-live="polite" style="padding:3px 10px;border-radius:12px;font-size:14px"></b></div>'+
   '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px">'+
   ['รอส่ง','กำลังส่ง','รอตรวจสอบ'].map(t=>'<div style="text-align:center;background:rgba(128,150,185,.1);border-radius:9px;padding:6px 0"><b data-n style="display:block;font-size:20px;font-variant-numeric:tabular-nums"></b><span style="font-size:12px">'+t+'</span></div>').join('')+
   '</div><div data-info style="font-size:12px;opacity:.88;overflow-wrap:anywhere"></div>';
   const metrics=el.querySelector('.uni-metrics');
   if(metrics)metrics.before(panel);else el.prepend(panel);
 }
 const q=line?.queue,number=n=>Number.isSafeInteger(n)&&n>=0;
 const full=q&&[q.pending,q.reserved,q.uncertain].every(number);
 const partial=!full&&number(line?.pending);
 const total=full?q.pending+q.reserved+q.uncertain:null;
 const counts=full?[q.pending,q.reserved,q.uncertain]:[partial?line.pending:null,null,null];
 const minutes=full&&Number.isFinite(q.oldestAt)&&q.oldestAt>0&&q.oldestAt<=now?Math.floor((now-q.oldestAt)/60000):null;
 const tag=panel.querySelector('[data-total]');
 const put=(node,val)=>{if(node.textContent!==String(val))node.textContent=String(val);};
 put(tag,full?(total?total+' คิว':'ไม่มีคิวค้าง'):partial?'รอส่ง '+line.pending:'—');
 const tone=!full?'#475569':q.uncertain?'#b42318':total?'#92400e':'#047857';
 if(tag.dataset.tone!==tone){
   tag.dataset.tone=tone;tag.style.color=tone;
   tag.style.background=!full?'#edf2f7':q.uncertain?'#fee4e2':total?'#fef3c7':'#d1fae5';
 }
 panel.querySelectorAll('[data-n]').forEach((n,i)=>put(n,counts[i]??'—'));
 const notes=[];
 if(!full)notes.push(partial?'มีข้อมูลเฉพาะคิวรอส่ง':'ยังอ่านยอดคิวไม่ได้');
 if(total&&minutes!==null)notes.push('คิวเก่าสุด '+(minutes<1?'ไม่ถึง 1 นาที':(minutes>=60?Math.floor(minutes/60)+' ชม. ':'')+minutes%60+' นาที'));
 if(full&&q.uncertain)notes.push('ตรวจใน LINE ก่อนยืนยันส่ง');
 if(line?.bridge==='disabled')notes.push('ปิดรับ Bridge');
 else if(total&&line?.bridge==='offline')notes.push('เครื่องออฟไลน์');
 else if(total&&line?.bridge==='paused')notes.push('หยุดระบบอยู่');
 const info=panel.querySelector('[data-info]');put(info,notes.join(' · '));info.hidden=!notes.length;
}
function dailyPaint125(el,l,now){
 const day=new Date(now+25200000).toISOString().slice(0,10);
 for(const k of ['general','bridge']){
   const tile=el.querySelector('[data-daily="'+k+'"]');if(!tile)continue;
   if(!tile.dataset.styled){
     const fill=tile.querySelector('[data-fill]');
     for(const [node,css] of [[tile,'min-width:0'],[tile.firstElementChild,'display:flex;justify-content:space-between;gap:2px;flex-wrap:wrap'],[tile.querySelector('[data-u="bridge"]'),'font-weight:650'],[fill.parentNode,'display:block!important;flex:none;margin:4px 0 8px;height:5px;border-radius:6px;background:rgba(120,145,188,.22);overflow:hidden'],[fill,'display:block!important;height:100%;border-radius:6px;width:0']])if(node)node.style.cssText=css;
     tile.dataset.styled='1';
   }
   const x=l?.today?.[k],bridge=k==='bridge';
   const good=x?.day===day&&[x.total,x.done,x.uncertain,x.unknown].every(n=>Number.isInteger(n)&&n>=0)&&x.done+x.uncertain<=x.total;
   const fill=tile.querySelector('[data-fill]');
   let note='รอข้อมูลวันนี้',value='—',pct=0;
   if(good){
     value=x.done+' / '+x.total;
     pct=x.total?100*x.done/x.total:0;
     const left=x.total-x.done;
     note=x.total?'เหลือ '+left+(bridge?' รายการ':' ข้อความ'):(x.unknown?'ยังไม่มีแผนที่ยืนยัน':'ไม่มีรายการวันนี้');
     if(x.unknown)note+=' · รอปฏิทิน/ข้อมูล '+x.unknown;
     if(x.uncertain)note+=' · ไม่ยืนยัน '+x.uncertain;
   }

   tile.title='กดส่งแล้ว / แผนวันนี้ (เวลาไทย) · ยังไม่ยืนยันการรับ'+(bridge?' · รวมเฉพาะรายการที่จับคู่กับ Telegram':'');
   write(el,k+'-number',value);write(el,k+'-note',note);
   fill.style.width=pct+'%';fill.style.background=good&&x.uncertain?'#d97706':pct===100&&!x.unknown?'#0eac79':'#477ff3';
   if(bridge){const status=tile.querySelector('[data-u="bridge"]');if(l?.bridge==="ready")status.textContent="พร้อม";status.style.color=l?.bridge==='ready'?'#059669':'inherit';}
 }
}

function unifiedContent(){return `<section class="bn-panel uni-head"><div class="uni-kicker">🏡 BANNUMCHOK 6789 🍀 · UNIFIED V3.0</div><h3>สถานะรวม 3 ระบบ</h3><div class="uni-systems"><div><span>LINE OA</span><b data-u="oa">—</b><small data-u="oa-note">รอข้อมูล</small></div><div><span>LINE DESKTOP</span><b data-u="desktop">—</b><small data-u="desktop-note">รอข้อมูล</small></div><div><span>TELEGRAM</span><b data-u="tg">—</b><small data-u="tg-note">รอข้อมูล</small></div></div></section><section class="bn-panel uni-next"><div class="bn-heading">◷ รอบส่งถัดไป · TG / LINE Desktop</div><div class="uni-time-grid"><div><small>เวลาตามตาราง</small><strong data-u="time">—</strong><small data-u="source">รอข้อมูล</small></div><div><small>เหลือเวลาอีก</small><strong data-u="count">—</strong><small data-u="date">—</small></div></div><small data-u="coverage">ตามตาราง ไม่ยืนยันการส่ง</small></section><section class="uni-metrics">${dailyTiles125()}<div class="bn-panel"><small>โควตา LINE OA คงเหลือ (ประมาณ)</small><strong data-u="quota">—</strong></div></section><small class="uni-fresh" data-u="fresh">รอข้อมูลจาก API กลาง</small>`;}
function desktopContent(){return `<section class="uni-metrics">${dailyTiles125()}</section>`;}
window.BnUnifiedMarkup=(scope)=>scope==='desktop'?'<section class="bn-unified bn-desktop-only">'+desktopContent()+'</section>':'<section class="bn-unified">'+unifiedContent()+'</section>';
function mount(host){if(host.querySelector('.bn-unified'))return;const el=document.createElement('section');el.className='bn-unified bn-desktop-only';el.innerHTML=desktopContent();host.prepend(el);}
function write(el,key,value,good){const n=el.querySelector('[data-u="'+key+'"]');if(!n)return;n.textContent=String(value);if(good!==undefined)n.dataset.good=String(good);}
function hosts(){return scopes().flatMap(r=>Array.from(r.querySelectorAll('.bn-status,.bn-unified-host'))).filter(h=>h.getClientRects().length&&!h.closest('[hidden]'));}
function paint(){const p=valid(packet)?packet:null,now=Date.now();for(const host of hosts()){mount(host);const el=host.querySelector('.bn-unified');const l=p?.desktop,o=p?.oa,t=p?.telegram,q=p?.quota;
 for(const [key,state] of [['oa',o?.state],['desktop',l?.state],['tg',t?.state],['bridge',l?.bridge]])write(el,key,labels[state]||'ไม่ทราบ', ['ready','scheduled','command'].includes(state));
 write(el,'oa-note',o?.state==='command'?'ตอบเมื่อมีคำสั่งเท่านั้น':o?.enabled==null?'อ่านตารางไม่ได้':o.enabled+' รายการตามตาราง');write(el,'desktop-note',l?l.online?'เครื่องออนไลน์':'เครื่องไม่ออนไลน์':'อ่านสถานะไม่ได้');write(el,'tg-note',t?.enabled==null?'อ่านตารางไม่ได้':t.enabled+' / '+t.total+' เปิดใช้');dailyPaint125(el,l,now);paintBridgeQueue(el,l,now);write(el,'quota',q?(q.limit===null?'ไม่จำกัด / ใช้ '+q.used:q.remaining+' / '+q.limit):'—');
 const at=p?.nextAt,remain=at?Math.max(0,Math.ceil((at-now)/1000)):0;write(el,'time',at?clock(at)+' น.':'—');write(el,'source',at?p.sources.join(' + '):'ยังไม่มีเวลาที่ทราบ');write(el,'date',at?date(at):'—');write(el,'count',at?[Math.floor(remain/3600),Math.floor(remain%3600/60),remain%60].map(x=>String(x).padStart(2,'0')).join(':'):'—');write(el,'coverage',!p?'ไม่ยืนยันสถานะล่าสุด':p.partial?'ข้อมูลบางระบบไม่พร้อม · แสดงเฉพาะเวลาที่ทราบ':at&&!remain?'ถึงเวลาตามตาราง · รอรอบอัปเดต':'เวลาตามตาราง · วันหยุด/ข้อมูล/รอบ Trigger อาจทำให้ไม่ส่ง');write(el,'fresh',p?'อัปเดต '+clock(p.generatedAt)+' · OA/TG มีแคช':'รอเชื่อมต่อ API กลาง');
 }}
async function refresh(){if(busy||document.hidden||!hosts().length)return;busy=true;const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),16000);try{const r=await fetch(endpoint,{credentials:'omit',cache:'no-store',signal:ctrl.signal});const d=await r.json();if(!r.ok||d.ok!==true||!valid(d.result))throw Error('Unavailable');packet=d.result;}catch{packet=null;}finally{clearTimeout(timer);busy=false;last=Date.now();paint();}}
function tick(){paint();if(Date.now()-last>15000)refresh();}
function init(){tick();setInterval(tick,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=0;tick();}});window.addEventListener('online',()=>{last=0;tick();});window.addEventListener('offline',()=>{packet=null;paint();});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

