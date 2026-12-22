function check(ok,message='Check the field names, types and values against the example.'){
 if(!ok)throw new Error(message)
}
const valid=(...values)=>values.every(v=>typeof v==='string'&&v.trim())
const num=Number.isFinite
const key=s=>s.trim().toLowerCase()
const pct=(a,b)=>b?(100*a/b).toFixed(1)+'%':'—'

function analyze(rows){
 check(Array.isArray(rows)&&rows.length>0&&rows.length<=500&&rows.every(r=>r&&typeof r==='object'&&!Array.isArray(r)),'Supply 1–500 JSON records.')
 let last
return [...rows].sort((a,b)=>a.week-b.week).map(r=>{
 const {week,planned,completed,minutes}=r
 check([week,planned,completed,minutes].every(n=>Number.isSafeInteger(n)&&n>=0)&&week>0&&week!==last?.week&&completed<=planned)
 const delta=last&&last.week===week-1?minutes-last.minutes:'—'
 last=r
 return [week,pct(completed,planned),planned-completed,minutes,delta]
})
}
if(typeof module!=='undefined')module.exports=analyze
