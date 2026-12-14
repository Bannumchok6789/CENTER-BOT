const LR_CATALOG_ = [
  ["lao-patuxay", "ลาวประตูชัย", "05:45", "หวยลาวประตูชัย"],
  ["lao-santipap", "ลาวสันติภาพ", "06:45", "หวยลาวสันติภาพ"],
  ["lao-citizen", "ประชาชนลาว", "07:45", "หวยประชาชนลาว"],
  ["lao-extra", "ลาว Extra", "08:30", "หวยลาว Extra"],
  ["hanoi-morning", "ฮานอยเช้า", "08:30", "หวยฮานอยเช้า"],
  ["stock-nikkei-vip-morning", "นิเคอิ VIP เช้า", "09:05", "หวยหุ้นนิคเคอิ VIP เช้า"],
  ["stock-nikkei-morning", "นิเคอิเช้า", "09:30", "หวยหุ้นนิคเคอิเช้า"],
  ["hanoi-asean", "ฮานอยอาเซียน", "09:30", "หวยฮานอยอาเซียน"],
  ["stock-szse-vip-morning", "จีน VIP เช้า", "10:05", "หวยหุ้นจีน VIP เช้า"],
  ["stock-szse-morning", "จีนเช้า", "10:30", "หวยหุ้นจีนเช้า"],
  ["lao-tv", "ลาว TV", "10:30", "หวยลาวทีวี"],
  ["stock-hsi-morning", "ฮั่งเส็งเช้า", "11:00", "หวยหุ้นฮั่งเส็งเช้า"],
  ["raa-8", "ฮานอย HD", "11:30", "หวยฮานอย HD"],
  ["lao-special", "ลาวพิเศษ", "12:00", "หวยลาวพิเศษ"],
  ["stock-twse-vip", "ไต้หวัน VIP", "11:35", "หวยหุ้นไต้หวัน VIP"],
  ["stock-twse", "ไต้หวัน", "12:35", "หวยหุ้นไต้หวัน"],
  ["hanoi-star", "ฮานอยสตาร์", "12:30", "หวยฮานอยสตาร์"],
  ["stock-ktop30-vip", "เกาหลี VIP", "12:35", "หวยหุ้นเกาหลี VIP"],
  ["stock-ktop30", "เกาหลี", "13:35", "หวยหุ้นเกาหลี"],
  ["stock-nikkei-vip-afternoon", "นิเคอิ VIP บ่าย", "13:25", "หวยหุ้นนิคเคอิ VIP บ่าย"],
  ["stock-nikkei-afternoon", "นิเคอิบ่าย", "13:00", "หวยหุ้นนิคเคอิบ่าย"],
  ["lao-hd", "ลาว HD", "13:45", "หวยลาว HD"],
  ["stock-szse-afternoon", "จีนบ่าย", "14:00", "หวยหุ้นจีนบ่าย"],
  ["stock-szse-vip-afternoon", "จีน VIP บ่าย", "14:25", "หวยหุ้นจีน VIP บ่าย"],
  ["hanoi-tv", "ฮานอย TV", "14:30", "หวยฮานอยทีวี"],
  ["stock-hsi-afternoon", "ฮั่งเส็งบ่าย", "15:00", "หวยหุ้นฮั่งเส็งบ่าย"],
  ["stock-hsi-vip-afternoon", "ฮั่งเส็ง VIP บ่าย", "15:25", "หวยหุ้นฮั่งเส็ง VIP บ่าย"],
  ["lao-star", "ลาวสตาร์", "15:45", "หวยลาวสตาร์"],
  ["stock-sgx", "สิงคโปร์", "16:30", "หวยหุ้นสิงคโปร์"],
  ["stock-sgx-vip", "สิงคโปร์ VIP", "17:05", "หวยหุ้นสิงคโปร์ VIP"],
  ["stock-set", "ไทยเย็น", "16:40", "หวยหุ้นไทยเย็น"],
  ["stock-bsesn", "อินเดีย", "17:30", "หวยหุ้นอินเดีย"],
  ["hanoi-redcross", "ฮานอยกาชาด", "16:30", "หวยฮานอยกาชาด"],
  ["hanoi-adhoc", "ฮานอยเฉพาะกิจ", "16:30", "หวยฮานอยเฉพาะกิจ"],
  ["hanoi-special", "ฮานอยพิเศษ", "17:30", "หวยฮานอยพิเศษ"],
  ["hanoi-union", "ฮานอยสามัคคี", "17:30", "หวยฮานอยสามัคคี"],
  ["hanoi-normal", "ฮานอยปกติ", "18:30", "หวยฮานอยปกติ"],
  ["raa-7", "มาเลเซีย", "18:30", "หวยมาเลย์"],
  ["hanoi-vip", "ฮานอย VIP", "19:30", "หวยฮานอย VIP"],
  ["hanoi-develop", "ฮานอยพัฒนา", "19:30", "หวยฮานอยพัฒนา"],
  ["raa-6", "ลาวสามัคคี", "20:30", "หวยลาวสามัคคี"],
  ["lao-lottery", "ลาวพัฒนา", "20:30", "หวยลาวพัฒนา"],
  ["lao-asean", "ลาวอาเซียน", "21:00", "หวยลาวอาเซียน"],
  ["lao-vip", "ลาว VIP", "21:30", "หวยลาว VIP"],
  ["lao-union-vip", "ลาวสามัคคี VIP", "21:30", "หวยลาวสามัคคี VIP"],
  ["raa-2", "อังกฤษ VIP", "21:50", "หวยหุ้นอังกฤษ VIP"],
  ["lao-star-vip", "ลาวสตาร์ VIP", "22:00", "หวยลาวสตาร์ VIP"],
  ["hanoi-extra", "ฮานอย Extra", "22:30", "หวยฮานอย Extra"],
  ["raa-9", "รัสเซีย", "03:55", "หวยหุ้นรัสเซีย"],
  ["raa-3", "เยอรมัน VIP", "22:50", "หวยหุ้นเยอรมัน VIP"],
  ["lao-redcross", "ลาวกาชาด", "23:30", "หวยลาวกาชาด"],
  ["raa-0", "อังกฤษ", "22:40", "หวยหุ้นอังกฤษ"],
  ["raa-1", "เยอรมัน", "22:35", "หวยหุ้นเยอรมัน"],
  ["raa-4", "รัสเซีย VIP", "23:50", "หวยหุ้นรัสเซีย VIP"],
  ["raa-5", "ดาวโจนส์ VIP", "00:30", "หวยหุ้นดาวโจนส์ VIP"],
  ["stock-dji", "ดาวโจนส์", "03:20", "หวยหุ้นดาวโจนส์"]
];
function installLotteryResults(){
  adminOwner_();
  lotteryReady_(PropertiesService.getScriptProperties());
  if(!ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='lotteryMinute_'))
    ScriptApp.newTrigger('lotteryMinute_').timeBased().everyMinutes(1).create();
}
function stopLotteryResults(){
  adminOwner_();
  ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='lotteryMinute_')
    .forEach(t=>ScriptApp.deleteTrigger(t));
}
function lotteryReady_(p){
  if(!p.getProperty('TELEGRAM_BOT_TOKEN')||!p.getProperty('TELEGRAM_CHAT_ID')||
    !/^[a-f0-9]{64}$/.test(p.getProperty('TG_BRIDGE_SECRET')||''))
    throw Error('ตรวจการตั้งค่า Telegram และ TG_BRIDGE_SECRET');
}
function lrClock_(){
  const stamp=Utilities.formatDate(new Date(),'Asia/Bangkok','yyyy-MM-dd HH:mm');
  return {day:stamp.slice(0,10),time:stamp.slice(11)};
}
function lrSource_(key){
  return key.startsWith('raa-')?'Raakaadee':key.startsWith('stock-')?'ผลหวย.com • หุ้น':'ผลหวย.com • API';
}
function lrConfig_(p){
  const c=JSON.parse(p.getProperty('LR_CONFIG3')||'{"revision":0,"rows":{}}');
  return {master:c.master===true,revision:c.revision,rows:LR_CATALOG_.map(([key,name,time,title])=>{
    const item=c.rows[key]||{};
    const overnight=['stock-dji','raa-5','raa-9'].includes(key);
    return {key,name,title,source:lrSource_(key),time:item.time||time,enabled:item.enabled===true,
      offset:overnight?(item.offset??null):0,overnight};
  })};
}
function lrTarget_(row,now){
  if(row.offset===null)return '';
  const minutes=t=>+t.slice(0,2)*60+Number(t.slice(3));
  const gap=minutes(now.time)-minutes(row.time);
  const carry=gap<0&&gap+1440<60?1:0;
  return new Date(Date.parse(now.day+'T00:00:00Z')+(row.offset-carry)*86400000).toISOString().slice(0,10);
}
function lrDue_(row,now){
  const minutes=t=>+t.slice(0,2)*60+Number(t.slice(3));
  return row.enabled&&row.offset!==null&&(minutes(now.time)-minutes(row.time)+1440)%1440<60;
}
function lrKey_(key,day){
  const legacy={'lao-lottery':'live','lao-asean':'asean','hanoi-develop':'page'};
  return 'LR_'+(legacy[key]||key)+'_'+day;
}
function lrState_(p){
  const state=lrConfig_(p), props=p.getProperties(),now=lrClock_();
  state.day=now.day;
  state.history=JSON.parse(props.LR_HISTORY||'[]');
  state.active=ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='lotteryMinute_');
  state.rows.forEach(r=>{
    const sent=props[lrKey_(r.key,lrTarget_(r,now))];
    const last=JSON.parse(props['LR_LAST_'+r.key]||'{}');
    r.status=sent==='sent'?'TG ส่งแล้ว':sent?'ตรวจสอบ TG ก่อนส่งซ้ำ':
      !r.enabled?'ปิด':!state.master?'พักระบบ':!state.active?'ไม่มีตัวตั้งเวลา':!lrDue_(r,now)?'รอเวลา':last.day===now.day?last.status:'รอผล';
  });
  return state;
}
function lrLock_(fn){
  const lock=LockService.getScriptLock();
  lock.waitLock(10000);
  try{return fn();}finally{lock.releaseLock();}
}
function lrSave_(p,q){
  return lrLock_(()=>{
    const old=lrConfig_(p);
    if(old.revision!==q.revision)return {error:'ข้อมูลเปลี่ยนแล้ว โปรดโหลดใหม่'};
    if(!Array.isArray(q.rows)||q.rows.length!==old.rows.length)throw Error('rows');
    if(typeof q.master!=='boolean')throw Error('master');
    const rows={};
    old.rows.forEach(({key},i)=>{
      const r=q.rows[i];
      if(r.key!==key||typeof r.enabled!=='boolean'||typeof r.time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.time))throw Error('invalid row');
      if(old.rows[i].overnight&&![0,-1].includes(r.offset)&&(r.offset!==null||r.enabled))return;
      rows[key]={time:r.time,enabled:r.enabled,offset:r.offset};
    });
    if(Object.keys(rows).length!==old.rows.length)return {error:'เลือกวันงวดของรายการหลังเที่ยงคืนก่อนเปิด'};
    p.setProperty('LR_CONFIG3',JSON.stringify({master:q.master,revision:old.revision+1,rows}));
    return lrState_(p);
  });
}
function lrParse_(row,body){
  const d=body.success===true&&body.data[0];
  if(!d||d.lottery!==row.key||!/^\d{4}-\d\d-\d\d$/.test(d.drawDate))throw Error('ตรวจสอบงวดไม่ได้');
  const formats={
    'thai-government':[['first-prize',6,1,'รางวัลที่ 1'],['first-three-digit',3,2,'เลขหน้า 3 ตัว'],['last-three-digit',3,2,'เลขท้าย 3 ตัว'],['last-two-digit',2,1,'เลขท้าย 2 ตัว']],
    'gsb-lottery':[['first-prize',7,1,'อันดับที่ 1'],['last-four-digit',4,1,'เลขท้าย 4 ตัว']],
    'lao-lottery':[['last-four-digit',4,1,'เลขท้าย 4 ตัว'],['last-three-digit',3,1,'เลขท้าย 3 ตัว'],['last-two-digit',2,1,'เลขท้าย 2 ตัว']]
  };
  const size=["lao-development-morning", "lao-development-morning-vip", "lao-mungkung", "lao-development-midday", "lao-sabaidee", "lao-kaownah", "lao-jaroen", "lao-munkong", "lao-niyom", "lao-rumruay", "lao-mongkol", "lao-rungreung"].includes(row.key)?6:5;
  const format=formats[row.key]||[['special-prize',size,1,'รางวัลพิเศษ'],['three-digit-top',3,1,'3 ตัวบน'],['two-digit-bottom',2,1,'2 ตัวล่าง']];
  const vals=format.map(([slug,size,count,label])=>{
    const prize=d.prizes.find(x=>x.slug===slug), nums=prize&&prize.numbers;
    if(!Array.isArray(nums)||nums.length!==count||nums.some(n=>typeof n!=='string'||n.length!==size||!/^[0-9]+$/.test(n)))throw Error('ผลไม่ครบ');
    return nums.join('  ');
  });
  if(format.length===3&&(!vals[0].endsWith(vals[1])||(row.key==='lao-lottery'&&!vals[0].endsWith(vals[2]))))throw Error('เลขไม่ตรงกัน');
  const [y,m,day]=d.drawDate.split('-');
  return {day:d.drawDate,text:['🏆 บ้านนำโชค 6789',row.name+' • '+day+'/'+m+'/'+(+y+543),...format.map((r,i)=>r[3]+'  '+vals[i]),'ที่มา https://xn--t3cmiit.com'].join('\n')};
}
function lrHtml_(row,html){
  const s=html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]*>|&nbsp;/g,' ').replace(/\s+/g,' ');
  const ra=row.key.startsWith('raa-');
  let date,top,bottom;
  if(ra){
    const marker='สรุปผลงวดล่าสุด: ผล'+row.title+' งวด ';
    const start=s.indexOf(marker);
    if(start<0)throw Error('ไม่พบสรุปผล');
    const part=s.slice(start+marker.length,start+marker.length+230).split('{')[0];
    date=part.match(/^\S+ (\d{1,2}) (\S+) (\d{2}) /);
    top=(part.match(/3 ตัวบน: (\d{3})\b/)||[])[1];
    bottom=(part.match(/2 ตัวล่าง: (\d{2})\b/)||[])[1];
    if(part.includes('งดออกผล'))throw Error('งดออกผล');
  }else{
    const pos=s.indexOf(row.title+' ออก ');
    if(pos<0)throw Error('ไม่พบชื่อหุ้น');
    date=s.slice(pos,pos+160).match(/ออก \d\d:\d\d น\. มีผลแล้ว งวด (\d{1,2}) (\S+) (\d{4}) 3 ตัวบน (\d{3}) 2 ตัวล่าง (\d{2})\b/);
    if(date){top=date[4];bottom=date[5];}
  }
  if(!date||!top||!bottom)throw Error('ยังไม่พบผลครบ');
  const months=ra?'ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.':'มกราคม กุมภาพันธ์ มีนาคม เมษายน พฤษภาคม มิถุนายน กรกฎาคม สิงหาคม กันยายน ตุลาคม พฤศจิกายน ธันวาคม';
  const m=months.split(' ').indexOf(date[2])+1;
  if(!m)throw Error('เดือนไม่ถูกต้อง');
  const y=Number(date[3])+(ra?2500:0);
  const day=[y-543,String(m).padStart(2,'0'),date[1].padStart(2,'0')].join('-');
  const origin=ra?'https://www.raakaadee.com/':'https://xn--t3cmiit.com/stock-lottery';
  return {day,text:['🏆 บ้านนำโชค 6789',row.name+' • '+date[1]+'/'+m+'/'+y,'3 ตัวบน  '+top,'2 ตัวล่าง  '+bottom,'ที่มา '+origin].join('\n')};
}
function lrRead_(p,row){
  const ra=row.key.startsWith('raa-'),stock=row.key.startsWith('stock-');
  const pause=ra?'LR_RA_PAUSE':'LR_PAUSE';
  if(+p.getProperty(pause)>Date.now())throw Error('พักต้นทาง');
  const url=ra?'https://www.raakaadee.com/'+encodeURIComponent('หวย')+'/'+encodeURIComponent(row.title.replace(/ /g,'-'))+'/':
    'https://xn--t3cmiit.com/'+(stock?'stock-lottery/'+row.key.slice(6):'api/public/results?lottery='+row.key+'&limit=1');
  const res=UrlFetchApp.fetch(url,{muteHttpExceptions:true});
  const code=res.getResponseCode();
  if(code!==200){
    if([403,429].includes(code)){
      const headers=res.getAllHeaders(),retry=headers['Retry-After']||headers['retry-after'];
      const end=Number(retry)>0?Date.now()+Number(retry)*1000:Date.parse(retry);
      p.setProperty(pause,String(Math.max(Date.now()+3600000,end||0)));
    }
    throw Error('HTTP '+code);
  }
  const body=res.getContentText('UTF-8');
  return ra||stock?lrHtml_(row,body):lrParse_(row,JSON.parse(body));
}
function lrProcess_(p,row,mode,expected){
  const result=lrRead_(p,row),target=lrTarget_(row,lrClock_()),key=lrKey_(row.key,target);
  const eligible=result.day===target&&!p.getProperty(key);
  if(mode==='preview')return {...result,canSend:eligible,target};
  if(!eligible)return {error:'ตรวจวันงวดหรือประวัติการส่ง'};
  if(mode==='manual'&&expected!==result.text)return {error:'ผลเปลี่ยนแล้ว โปรดดูตัวอย่างใหม่'};
  return lrLock_(()=>{
    const allowed=()=>{
      const cfg=lrConfig_(p),current=cfg.rows.find(r=>r.key===row.key),now=lrClock_();
      return !p.getProperty(key)&&lrTarget_(current,now)===target&&
        (mode==='manual'||(cfg.master&&lrDue_(current,now)));
    };
    if(!allowed())return {error:'หมดเวลา ปิดรายการ หรือเคยส่งแล้ว'};
    lotteryReady_(p);
    telegramSend_(result.text,key,allowed);
    const history=JSON.parse(p.getProperty('LR_HISTORY')||'[]');
    history.unshift({name:row.name,day:target,at:lrClock_(),mode});
    p.setProperty('LR_HISTORY',JSON.stringify(history.slice(0,30)));
    return {sent:true};
  });
}
function lrAdmin_(q){
  const p=PropertiesService.getScriptProperties();
  if(q.action==='resultsState')return lrState_(p);
  if(q.action==='resultsSave')return lrSave_(p,q);
  const row=lrConfig_(p).rows.find(x=>x.key===q.key);
  if(!row)throw Error('unknown key');
  if(q.action==='resultsPreview')return lrProcess_(p,row,'preview');
  if(q.action==='resultsSend'&&typeof q.expected==='string')return lrProcess_(p,row,'manual',q.expected);
  throw Error('unknown action');
}
function previewLotteryResults(){
  adminOwner_();
  for(const key of ['hanoi-develop','stock-nikkei-morning','raa-8'])Logger.log(lrAdmin_({action:'resultsPreview',key}).text);
}
function lotteryMinute_(){
  const p=PropertiesService.getScriptProperties(),now=lrClock_(),props=p.getProperties();
  if(Object.keys(props).some(k=>k.startsWith('TG_BRIDGE_OUT_')))lrLock_(()=>tgBridgeFlush_());
  if(props.LR_CLEAN!==now.day){
    Object.keys(props).filter(k=>/^LR_[a-z0-9-]+_\d{4}-\d\d-\d\d$/.test(k)&&k.slice(-10)<new Date(Date.parse(now.day)-7*86400000).toISOString().slice(0,10)).forEach(k=>p.deleteProperty(k));
    p.setProperty('LR_CLEAN',now.day);
  }
  if(!lrConfig_(p).master)return;
  const due=lrConfig_(p).rows.filter(r=>lrDue_(r,now)&&!props[lrKey_(r.key,lrTarget_(r,now))]);
  let calls=0;
  for(const row of due){
    const k='LR_LAST_'+row.key;
    if(+JSON.parse(props[k]||'{}').next>Date.now())continue;
    if(++calls>5)break;
    let status;
    try{
      const result=lrProcess_(p,row,'auto');
      status=result.sent?'TG ส่งแล้ว':result.error;
    }catch(e){status=['งดออกผล','ยังไม่พบผลครบ','พักต้นทาง'].includes(e.message)?e.message:'ตรวจผลหรือส่งไม่สำเร็จ';Logger.log(row.key+' '+status);}
    p.setProperty(k,JSON.stringify({day:now.day,status,next:Date.now()+300000}));
  }
}
