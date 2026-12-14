const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const props=new Map([['AUTO_ADMIN_CONFIG_V1','unchanged'],['TG_BRIDGE_SECRET','a'.repeat(64)],['TELEGRAM_BOT_TOKEN','mock'],['TELEGRAM_CHAT_ID','mock']]);
const p={getProperties:()=>Object.fromEntries(props),getProperty:k=>props.get(k),setProperty:(k,v)=>props.set(k,v),deleteProperty:k=>props.delete(k)};
let sent=0;
const ctx={
  ScriptApp:{getProjectTriggers:()=>[]},PropertiesService:{getScriptProperties:()=>p},
  LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
  Utilities:{formatDate:()=> '2026-12-14 20:31'},Logger:console,
  UrlFetchApp:{fetch:()=>({getResponseCode:()=>200,getContentText:()=>JSON.stringify({success:true,data:[{
    lottery:'lao-lottery',drawDate:'2026-12-14',prizes:['four','three','two'].map((word,i)=>({slug:'last-'+word+'-digit',numbers:[['0040','040','40'][i]]}))}]})})},
  telegramSend_(text,key,check){assert(check());assert(text.includes('0040'));sent++;props.set(key,'sent');}
};
vm.runInNewContext(fs.readFileSync(__dirname+'/LotteryResults.gs','utf8'),ctx);
const run=q=>ctx.lrAdmin_(q);
const state=run({action:'resultsState'});
assert.equal(state.rows.length,56);
assert.equal(new Set(state.rows.map(r=>r.key)).size,56);
assert.equal(ctx.lrTarget_({time:'00:30',offset:-1},{day:'2027-01-01',time:'00:31'}),'2026-12-31');
assert.equal(ctx.lrTarget_({time:'23:50',offset:0},{day:'2027-01-01',time:'00:31'}),'2026-12-31');
const key='lao-lottery';
state.rows.find(r=>r.key===key).enabled=true;
const save={...state,action:'resultsSave'};
assert.equal(run(save).revision,1);
assert(run(save).error);
ctx.lotteryMinute_();
assert(run({action:'resultsPreview',key}).canSend);
assert(run({action:'resultsSend',key,expected:'different'}).error);
assert.equal(sent,0);
run({...save,revision:1,master:true});
ctx.lotteryMinute_();ctx.lotteryMinute_();
assert.equal(sent,1);
assert.equal(run({action:'resultsState'}).history.length,1);
assert.equal(props.get('AUTO_ADMIN_CONFIG_V1'),'unchanged');
console.log('RESULT AUTO tests passed');
