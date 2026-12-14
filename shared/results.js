window.bnLotteryPanel = function(root, api) {
  const box = document.createElement('section');
  box.className = 'section lr';
  box.innerHTML = `
    <style>
      :host{display:block;color:var(--smart-text,#182d47);font-size:15px;line-height:1.5}
      *{box-sizing:border-box}
      .lr{background:var(--smart-card,#fff);border:1px solid var(--smart-border,#dae4ef);border-radius:22px}
      .lr h2{margin:0;font-size:22px}
      .lr .btn,.lr select{background:var(--smart-card,#edf4ff);border:1px solid var(--smart-border,#bacce1);border-radius:12px;color:inherit;font:inherit;padding:7px 12px;cursor:pointer}
      .lr .btn.primary{background:#1564c0;color:white;border-color:transparent}
      .lr .btn:disabled{opacity:.48;cursor:default}
      .lr .subnote,.lr .source{font-size:13px;opacity:.82}
      .lr .source{display:block;font-weight:400}
      .lr .entry small{border-radius:20px;padding:5px 9px;text-align:center;background:#8094bd20}
      .lr .entry small.sent{background:#12af7230}
      .lr .entry label{font-weight:600}
      .lr .history{padding:8px 0}
      .lr .master{display:flex;align-items:center;gap:8px;margin:12px 0}
      .lr summary{padding:10px 0}
      .lr [role=status]{padding:10px;background:#357fd612;border-radius:10px}
      .lr .entry select{max-width:100%;grid-column:1/-1}
      .lr input[type=checkbox]{flex-shrink:0}
      .lr input.clock{width:136px}

      .lr{margin:0 0 14px;padding:14px}
      .lr summary{font-weight:700;cursor:pointer}
      .lr summary span{font-weight:400;font-size:13px;margin-left:8px}
      .lr .tools,.lr .entry{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
      .lr input[type=search],.lr input.clock{background:transparent;color:inherit;border:1px solid #8596ad88;padding:8px;border-radius:10px;font:inherit;min-width:0}
      .lr input[type=search]{flex:1 1 160px}
      .lr .entry{padding:10px 0;border-bottom:1px solid #8596ad44}
      .lr label{flex:1 1 165px;display:flex;align-items:center;gap:8px;cursor:pointer}
      .lr input[type=checkbox]{width:19px;height:19px;accent-color:#167bce}
      .lr small{flex:1 1 110px}
      .lr .list{max-height:none;overflow:visible;margin-top:10px}
      .lr pre{white-space:pre-wrap;font:inherit;line-height:1.7}
      .lr dialog{width:min(380px,86vw);border:1px solid #8194ae66;border-radius:18px;padding:18px;color:CanvasText;background:Canvas}
      .lr dialog::backdrop{background:#14233a77}
      .lr [role=status]{margin-top:10px;font-size:14px}
      .lr .btn{min-height:38px}
      @media(max-width:540px){.lr .entry{display:grid;grid-template-columns:1fr auto}.lr .entry label{min-width:0}.lr input.clock{max-width:130px}}
    </style>
    <h2>RESULT AUTO · แจ้งผลหวย</h2>
    <label class="master"><input type="checkbox" class="power" disabled>เปิดส่งผลอัตโนมัติไปยังกลุ่มเดิม</label>
    <p class="subnote">เวลาไทย 24 ชั่วโมง · ตรวจทุก 5 นาทีตั้งแต่เวลาที่เลือกเป็นเวลา 1 ชั่วโมง · ส่งเข้า Telegram แล้วเรียก Bridge ของ LINE Desk</p>
    <div class="tools">
      <input type="search" placeholder="ค้นหาชื่อหวย" aria-label="ค้นหาชื่อหวย">
      <button type="button" class="btn soft refresh">โหลดใหม่</button>
      <button type="button" class="btn primary commit" disabled>บันทึกการแจ้งผล</button>
    </div>
    <div role="status"></div><details><summary>ประวัติส่งเข้า Telegram ล่าสุด</summary><div class="history"></div></details><div class="list"></div>
    <dialog aria-label="ตัวอย่างผลหวย"><pre></pre><p class="subnote">ส่งจริงเข้า TG และเรียก Bridge เดิมได้แม้ปิดอัตโนมัติ งวดนี้จะไม่ส่งซ้ำ</p>
      <div class="tools"><button type="button" class="btn close">ปิด</button><button type="button" class="btn primary send">ส่งเข้ากลุ่มจริง</button></div>
    </dialog>`;
  root.getElementById('panel').prepend(box);
  const $ = selector => box.querySelector(selector);
  const dialog = $('dialog'), list = $('.list'), search = $('input[type=search]'), note = $('[role=status]');
  let data, dirty = false, busy = false, selected;
  function report(msg='') {
    note.textContent = [msg, data && (data.active?(data.master?'เปิดระบบ':'พักระบบ'):'ยังไม่ติดตั้งตัวตั้งเวลา'),
      data && ('เปิด '+data.rows.filter(r=>r.enabled).length+'/'+data.rows.length+' · '+data.day),
      dirty && 'ยังไม่ได้บันทึก'].filter(Boolean).join(' · ');
    $('.commit').disabled = !dirty || busy;
  }
  async function run(task) {
    if(busy)return;
    busy=true;list.inert=true;$('.power').disabled=true;$('.refresh').disabled=true;$('.send').disabled=true;
    report('กำลังดำเนินการ…');
    try {await task();}
    catch(e){dialog.close();report(e.message || 'ตรวจสอบการเชื่อมต่อ GAS และ Worker');}
    finally {busy=false;list.inert=false;$('.power').disabled=!data;$('.refresh').disabled=false;$('.commit').disabled=!dirty;}
  }
  async function request(action,body) {
    const v=await api(action,body);
    if(!v||v.error)throw Error(v?.error||'โปรดอัปเดตระบบแจ้งผลใน GAS และ Worker');
    return v;
  }
  function draw() {
    const power=$('.power');
    power.disabled=false;power.checked=data.master;
    power.onchange=()=>{data.master=power.checked;dirty=true;report();};
    const history=$('.history');history.replaceChildren();
    for(const h of data.history||[]){
      const line=document.createElement('div');
      line.textContent=h.at.day+' '+h.at.time+' · '+h.name+' · งวด '+h.day+' · '+(h.mode==='manual'?'ส่งเอง':'อัตโนมัติ');
      history.append(line);
    }
    if(!history.childElementCount)history.textContent='ยังไม่มีประวัติ';
    list.replaceChildren();
    for(const r of data.rows){
      if(!r.name.toLowerCase().includes(search.value.trim().toLowerCase()))continue;
      const item=document.createElement('div');
      item.className='entry';
      item.innerHTML='<label><input type="checkbox"><span></span></label><input class="clock" type="text" maxlength="5" placeholder="HH:mm"><small></small><button type="button" class="btn soft">ดูผล</button>';
      const [on,time]=item.querySelectorAll('input');
      item.querySelector('span').textContent=r.name;
      item.querySelector('small').textContent=r.status;
      item.querySelector('small').classList.toggle('sent',r.status==='TG ส่งแล้ว');
      const src=document.createElement('span');src.className='source';src.textContent=r.source;
      item.querySelector('span').append(src);
      if(r.overnight){
        const choice=document.createElement('select');
        choice.setAttribute('aria-label','วันงวด '+r.name);
        for(const [title,value] of [['เลือกวันงวด',''],['วันเดียวกับเวลาเริ่ม','0'],['วันก่อนเวลาเริ่ม','-1']])choice.add(new Option(title,value));
        choice.value=r.offset??'';
        choice.onchange=()=>{r.offset=choice.value===''?null:Number(choice.value);dirty=true;report();};
        item.append(choice);
      }
      on.checked=r.enabled;time.value=r.time;time.setAttribute('aria-label','เวลา '+r.name);
      on.onchange=time.oninput=()=>{r.enabled=on.checked;r.time=time.value;dirty=true;report();};
      item.querySelector('button').onclick=()=>run(async()=>{
        if(dirty)throw Error('กรุณาบันทึกก่อนดูผล');
        const v=await request('resultsPreview',{key:r.key});
        selected={key:r.key,expected:v.text};
        $('pre').textContent=v.text+(v.canSend?'':'\n\nส่งไม่ได้ • ตรวจวันงวดหรือประวัติการส่ง');
        $('.send').disabled=!v.canSend;
        report('โหลดตัวอย่างแล้ว');dialog.showModal();
      });
      list.append(item);
    }
    if(!list.childElementCount)list.textContent='ไม่พบชื่อหวย';
  }
  function load(){
    if(dirty&&!confirm('ทิ้งการแก้ไขแล้วโหลดข้อมูลล่าสุด?'))return;
    run(async()=>{data=await request('resultsState');dirty=false;draw();report();});
  }
  load();
  $('.refresh').onclick=load;
  search.oninput=()=>{if(data)draw();};
  $('.commit').onclick=()=>run(async()=>{
    const rows=data.rows.map(({key,time,enabled,offset})=>({key,time,enabled,offset}));
    if(rows.some(r=>!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(r.time)))throw Error('ระบุเวลาแบบ 24 ชั่วโมง เช่น 20:30 ให้ครบทุกรายการ');
    data=await request('resultsSave',{revision:data.revision,master:data.master,rows});
    dirty=false;draw();report('บันทึกแล้ว');
  });
  $('.close').onclick=()=>dialog.close();
  $('.send').onclick=()=>{
    if(!confirm('ยืนยันส่งผลนี้เข้า Telegram และ Bridge กลุ่มเดิมทันที?'))return;
    dialog.close();
    run(async()=>{
      const v=await request('resultsSend',selected);
      if(!v.sent)throw Error('ตรวจสอบสถานะใน TG');
      data=await request('resultsState');
      draw();report('TG ส่งแล้ว · ตรวจสอบ LINE ที่ Bridge');
    });
  };
};
