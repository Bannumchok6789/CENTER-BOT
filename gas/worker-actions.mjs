// Call only after the existing Telegram session and management PIN checks.
// Return null for unrelated actions so the existing dispatcher handles them.
export function resultAction(q) {
  switch(q.action){
    case 'resultsState': return {action:q.action};
    case 'resultsSave':
      if(!Array.isArray(q.rows)||q.rows.length!==56)throw Error('Invalid schedule');
      return {action:q.action,revision:q.revision,master:q.master,
        rows:q.rows.map(({key,time,enabled,offset})=>({key,time,enabled,offset}))};
    case 'resultsPreview': return {action:q.action,key:q.key};
    case 'resultsSend': return {action:q.action,key:q.key,expected:q.expected};
    default: return null;
  }
}
