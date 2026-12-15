function textId(x){return typeof x==="string"&&x.trim()!==""&&!["pending","unknown","n/a","tbd"].includes(x.trim().toLowerCase())}

function sha(x){return typeof x==="string"&&/^[0-9a-f]{64}$/.test(x)}

function need(c,m){if(!c)throw Error(m)}

function time(x){need(typeof x==="string"&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(x),"invalid UTC time");const n=Date.parse(x);need(Number.isFinite(n)&&new Date(n).toISOString()===x,"invalid UTC time");return n}

function unique(xs){return new Set(xs).size===xs.length}

function object(x){return x!==null&&typeof x==="object"&&!Array.isArray(x)}

function subject(s){need(object(s)&&textId(s.id)&&["claim","scope","payload"].every(k=>sha(s[k]))&&object(s.dependencies)&&Object.keys(s.dependencies).length>0,"invalid subject");need(Object.entries(s.dependencies).every(([k,v])=>textId(k)&&sha(v)),"invalid dependency");return s}

function same(a,b){subject(a);subject(b);const ks=Object.keys(a.dependencies);return ["id","claim","scope","payload"].every(k=>a[k]===b[k])&&ks.length===Object.keys(b.dependencies).length&&ks.every(k=>Object.hasOwn(b.dependencies,k)&&a.dependencies[k]===b.dependencies[k])}

function review(record,observed){
  // Input observations are references, not authenticated by this evaluator.
  // Even a consistent record is never a permit.
  try{
    const s=subject(record.subject),o=observed;
    need(same(s,o.current),"changed subject or dependency");
    need(record.visibility==="withheld"&&o.visibility==="withheld","blindness unestablished");
    need(Array.isArray(record.verdicts)&&record.verdicts.length===2&&Array.isArray(o.receipts)&&o.receipts.length===2,"two receipts required");
    const byRole=(xs,role)=>xs.find(v=>v.role===role);
    const [a,b]=["producer","reviewer"].map(role=>byRole(record.verdicts,role));
    const [x,y]=["producer","reviewer"].map(role=>byRole(o.receipts,role));
    need(a&&b&&x&&y,"missing or repeated role");
    need(textId(x.actor)&&textId(y.actor)&&x.actor!==y.actor,"actors not distinct");
    need(textId(x.channel)&&textId(y.channel)&&x.channel!==y.channel,"independent actor channels unestablished");
    need(textId(x.id)&&textId(y.id)&&x.id!==y.id,"reused receipt");
    for(const [v,h] of [[a,x],[b,y]]){
      need(v.receipt===h.id&&v.actor===h.actor&&sha(v.digest)&&v.digest===h.digest,"receipt mismatch");
      need(same(s,v.subject)&&same(s,h.subject),"different subject");
      need(["survived","refuted"].includes(v.verdict),"inconclusive or corrected proposition requires new adjudication");
      need(["scope","severity","basis","counterevidence","resolution"].every(k=>textId(v[k])),"missing verdict evidence");
      need(["verdict","scope","severity"].every(k=>v[k]===h[k]),"observed verdict mismatch");
    }
    need(["verdict","scope","severity"].every(k=>a[k]===b[k]),"disagreement");
    need(time(x.locked_at)<=time(o.sealed_at)&&time(o.sealed_at)<time(y.locked_at)&&time(y.locked_at)<time(o.revealed_at)&&time(o.revealed_at)<=time(o.compared_at)&&time(o.compared_at)<=time(o.as_of),"invalid lock/reveal order");
    need(sha(o.commitment)&&o.commitment===record.recomputed_commitment,"commitment mismatch");
    return {status:"CONSISTENT_NOT_AUTHORITY",reason:null,authority_verified:false,action_permitted:false};
  }catch(e){return {status:"HOLD",reason:String(e.message),authority_verified:false,action_permitted:false}}
}

function liveness(events,receipts,asOf){
  const now=time(asOf);need(Array.isArray(events)&&Array.isArray(receipts),"invalid inventory");
  need(events.every(e=>object(e)&&textId(e.id))&&unique(events.map(e=>e.id)),"duplicate/missing event");
  const counts=new Map(), index=new Map(), issues=[];
  for(const e of events){
    need(textId(e.actor)&&sha(e.revision),"unbound event");
    const issued=time(e.issued_at), deadline=time(e.deadline);
    need(issued<=deadline&&issued<=now,"invalid event window");
    index.set(e.id,{event:e,issued,deadline,matches:[],invalid:0});
  }
  for(const h of receipts)if(object(h)&&textId(h.id))counts.set(h.id,(counts.get(h.id)||0)+1);
  receipts.forEach((h,i)=>{
    const issue=reason=>issues.push({index:i,reason});
    if(!object(h)){issue("MALFORMED");return}
    const item=index.get(h.event_id);
    const event=item?.event;
    const invalid=reason=>{issue(reason);if(item)item.invalid++};
    if(!item)issue("UNKNOWN_EVENT");
    if(!textId(h.id)||counts.get(h.id)!==1)return invalid("INVALID_OR_DUPLICATE_ID");
    if(!["completed","blocked","abstained"].includes(h.disposition)||!textId(h.evidence))return invalid("INVALID_DISPOSITION_OR_EVIDENCE");
    let at;
    try{at=time(h.recorded_at)}catch{return invalid("INVALID_TIME")}
    if(!item)return;
    if(h.revision!==event.revision||h.actor!==event.actor)return issue("UNMATCHED_SUBJECT");
    if(at<item.issued||at>now)return issue("OUTSIDE_WINDOW");
    item.matches.push(h);
  });
  const states=events.map(e=>{
    const {matches,deadline,invalid}=index.get(e.id);
    if(invalid)return {id:e.id,state:"INVALID_RECEIPT",receipt:null};
    if(matches.length!==1)return {id:e.id,state:matches.length>1?"AMBIGUOUS":now>=deadline?"OVERDUE":"PENDING",receipt:null};
    const h=matches[0];
    return {id:e.id,state:h.disposition==="completed"?"RECEIPTED_COMPLETION_CLAIM":"RECEIPTED_NONCOMPLETION",receipt:h.id,late:time(h.recorded_at)>deadline};
  });
  return {states,issues,inventory_count:events.length,unresolved:states.filter(s=>s.receipt===null).length,completion_verified:false};
}

function calibration(rows){
  need(Array.isArray(rows)&&rows.every(r=>textId(r.id)&&sha(r.subject_digest))&&unique(rows.map(r=>r.id))&&unique(rows.map(r=>r.subject_digest)),"duplicate/malformed cohort");
  let settled=0,pending=0,agreements=0,settledAgreements=0,sharedErrors=0,observations=0,brier=0,correct=0,abstentions=0;
  const receipts=new Set();
  const receipt=id=>{need(textId(id)&&!receipts.has(id),"duplicate/missing receipt");receipts.add(id)};
  for(const r of rows){
    need(Array.isArray(r.predictions)&&r.predictions.length===2,"two predictions required");
    const [a,b]=r.predictions;need(textId(a.actor)&&textId(b.actor)&&a.actor!==b.actor,"actor overlap");
    for(const p of [a,b]){
      need(p.subject_digest===r.subject_digest,"unbound prediction");receipt(p.receipt);time(p.recorded_at);
      need(p.decision===null||typeof p.decision==="boolean","invalid decision");
      need(p.decision===null?p.probability===null:typeof p.probability==="number"&&Number.isFinite(p.probability)&&p.probability>=0&&p.probability<=1,"invalid probability");
      if(p.decision===null)abstentions++;
      else need(p.decision===(p.probability>=0.5),"decision contradicts probability");
    }
    const agree=a.decision!==null&&a.decision===b.decision;if(agree)agreements++;
    if(r.settlement===null){pending++;continue}
    const s=r.settlement;receipt(s.receipt);
    need(s.subject_digest===r.subject_digest&&textId(s.adjudicator)&&s.adjudicator!==a.actor&&s.adjudicator!==b.actor&&typeof s.outcome==="boolean","non-independent/malformed settlement");
    need([a,b].every(p=>time(p.recorded_at)<time(s.recorded_at)),"prediction not prospective");settled++;
    if(agree){settledAgreements++;if(a.decision!==s.outcome)sharedErrors++}
    for(const p of [a,b])if(p.decision!==null){observations++;correct+=Number(p.decision===s.outcome);brier+=(p.probability-Number(s.outcome))**2}
  }
  return {items:rows.length,settled,pending,pending_agreements:agreements-settledAgreements,settled_agreements:settledAgreements,shared_errors:sharedErrors,abstentions,observations,accuracy:observations?correct/observations:null,brier:observations?brier/observations:null,realized_avoided_loss:null,authority_verified:false};
}

function reconcile(opening,events,closing){
  need(Number.isSafeInteger(opening)&&Number.isSafeInteger(closing)&&Array.isArray(events),"invalid balances");
  const totals={earned:0,penalty:0,repricing:0,correction:0,reversal:0,unknown:0},byId=new Map(),reversed=new Set();
  for(const e of events){
    need(textId(e.id)&&!byId.has(e.id)&&Number.isSafeInteger(e.amount)&&textId(e.source),"invalid/duplicate event");
    need(typeof e.kind==="string"&&Object.hasOwn(totals,e.kind),"unclassified kind");
    if(e.kind==="earned")need(e.amount>=0,"negative earned");
    if(e.kind==="penalty")need(e.amount<=0,"positive penalty");
    if(e.kind==="reversal"){const p=byId.get(e.reverses);need(p&&!reversed.has(e.reverses)&&p.kind!=="unknown"&&p.kind!=="reversal"&&e.amount===-p.amount,"unpaired/repeated reversal");reversed.add(e.reverses)}
    totals[e.kind]+=e.amount;need(Number.isSafeInteger(totals[e.kind]),"overflow");byId.set(e.id,e);
  }
  let net=opening;for(const v of Object.values(totals)){net+=v;need(Number.isSafeInteger(net),"overflow")}
  const residual=closing-net;need(Number.isSafeInteger(residual),"overflow");
  return {totals,expected_closing:net,residual,status:residual!==0?"UNRECONCILED":events.some(e=>e.kind==="unknown")?"CLASSIFICATION_UNRESOLVED":"ARITHMETIC_RECONCILED",economic_meaning_verified:false};
}

function allocate(items,premises){
  need(Array.isArray(items)&&object(premises)&&items.every(x=>textId(x.id))&&unique(items.map(x=>x.id)),"invalid work graph");const seen=new Set();
  return items.map(x=>{
    need(textId(x.proposition)&&Array.isArray(x.prerequisites)&&x.prerequisites.every(textId)&&unique(x.prerequisites),"unbound work");
    const states=x.prerequisites.map(p=>Object.hasOwn(premises,p)?premises[p]:"unknown");need(states.every(s=>["proven","refuted","unknown"].includes(s)),"invalid premise");
    if(states.includes("refuted"))return {id:x.id,disposition:"PRUNE_REFUTED_PREMISE"};
    if(states.includes("unknown"))return {id:x.id,disposition:"WAIT_FOR_EVIDENCE"};
    if(x.objective_relevance!==true)return {id:x.id,disposition:"PARK_NO_ESTABLISHED_RELEVANCE"};
    const key=JSON.stringify([x.proposition,[...x.prerequisites].sort()]);if(seen.has(key))return {id:x.id,disposition:"DEDUPLICATE_CANDIDATE"};seen.add(key);
    return {id:x.id,disposition:"CANDIDATE_NOT_AUTHORITY"};
  });
}

export {review, liveness, calibration, reconcile, allocate};
