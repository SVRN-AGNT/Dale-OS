import {review, liveness, calibration, reconcile, allocate} from './contract.mjs';

function cases(){
  const names=[],assert=(ok,label)=>{if(!ok)throw Error("FAIL "+label);names.push(label)},reject=(fn,label)=>{let b=false;try{fn()}catch{b=true}assert(b,label)},d=c=>c.repeat(64),t=n=>"2030-01-01T00:"+String(n).padStart(2,"0")+":00.000Z",clone=x=>JSON.parse(JSON.stringify(x));
  const s={id:"synthetic",claim:d("a"),scope:d("b"),payload:d("c"),dependencies:{policy:d("d"),source:d("e")}};
  const v=(actor,receipt,n)=>({actor,role:actor==="actor-a"?"producer":"reviewer",receipt,digest:d(n),subject:s,verdict:"survived",scope:"one property",severity:"medium",basis:"pinned source",counterevidence:"checked contrary condition",resolution:"bounded result"});
  const a=v("actor-a","r-a","1"),b=v("actor-b","r-b","2"),record={subject:s,visibility:"withheld",verdicts:[a,b],recomputed_commitment:d("f")},obs={current:s,visibility:"withheld",receipts:[{...a,id:"r-a",channel:"host-a",locked_at:t(1)},{...b,id:"r-b",channel:"host-b",locked_at:t(3)}],sealed_at:t(2),revealed_at:t(4),compared_at:t(5),as_of:t(6),commitment:d("f")};
  const good=review(record,obs);assert(good.status==="CONSISTENT_NOT_AUTHORITY"&&!good.action_permitted&&!good.authority_verified,"consistent review never authorizes");
  for(const [label,mutate] of [
    ["stale policy",(r,o)=>o.current.dependencies.policy=d("0")],
    ["changed payload",(r,o)=>o.current.payload=d("0")],
    ["anchor exposed",(r,o)=>o.visibility="exposed"],
    ["same actor",(r,o)=>o.receipts[1].actor=o.receipts[0].actor],
    ["same channel",(r,o)=>o.receipts[1].channel=o.receipts[0].channel],
    ["forged receipt id",(r,o)=>o.receipts[1].id="other"],
    ["changed receipt digest",(r,o)=>o.receipts[1].digest=d("0")],
    ["inconclusive not refuted",(r,o)=>{r.verdicts[1].verdict="inconclusive";o.receipts[1].verdict="inconclusive"}],
    ["corrected proposition",(r,o)=>{r.verdicts[1].verdict="survived-with-correction";o.receipts[1].verdict="survived-with-correction"}],
    ["missing counterevidence",(r,o)=>r.verdicts[1].counterevidence="pending"],
    ["severity mismatch",(r,o)=>{r.verdicts[1].severity="low";o.receipts[1].severity="low"}],
    ["reveal before lock",(r,o)=>o.revealed_at=t(2)],
    ["seal after lock",(r,o)=>o.sealed_at=t(4)],
    ["commitment mismatch",(r,o)=>o.commitment=d("0")],
    ["future comparison",(r,o)=>o.compared_at=t(7)]
  ]){const rr=clone(record),oo=clone(obs);mutate(rr,oo);assert(review(rr,oo).status==="HOLD",label)}
  const e={id:"event",actor:"reviewer",revision:d("1"),issued_at:t(1),deadline:t(5)},h={id:"receipt",event_id:"event",actor:"reviewer",revision:d("1"),recorded_at:t(4),disposition:"completed",evidence:"artifact reference"};
  assert(liveness([e],[],t(6)).states[0].state==="OVERDUE","silent worker overdue");
  assert(liveness([e],[],t(4)).states[0].state==="PENDING","no premature overdue");
  assert(liveness([e],[h],t(6)).states[0].state==="RECEIPTED_COMPLETION_CLAIM","exact completion claim");
  assert(liveness([e],[{...h,revision:d("2")}],t(6)).states[0].state==="OVERDUE","stale revision not receipt");
  assert(liveness([e],[{...h,actor:"other"}],t(6)).states[0].state==="OVERDUE","wrong actor not receipt");
  assert(liveness([e],[{...h,disposition:"blocked"}],t(6)).states[0].state==="RECEIPTED_NONCOMPLETION","blocked not complete");
  assert(liveness([e],[h,{...h,id:"another"}],t(6)).states[0].state==="AMBIGUOUS","ambiguous receipts");
  reject(()=>liveness([e,e],[],t(6)),"duplicate event");
  const p=(actor,receipt,digest)=>({actor,receipt,subject_digest:digest,recorded_at:t(2),decision:true,probability:0.9}),row={id:"item",subject_digest:d("3"),predictions:[p("a","pa",d("3")),p("b","pb",d("3"))],settlement:{subject_digest:d("3"),receipt:"outcome",adjudicator:"external",recorded_at:t(5),outcome:false}},open={id:"open-item",subject_digest:d("4"),predictions:[p("a","pc",d("4")),p("b","pd",d("4"))],settlement:null};
  const c=calibration([row,open]);assert(c.pending_agreements===1&&c.settled_agreements===1&&c.shared_errors===1&&c.pending===1&&c.accuracy===0&&Math.abs(c.brier-.81)<1e-12&&c.realized_avoided_loss===null,"both agree can both be wrong");
  assert(calibration([open]).accuracy===null,"unsettled cohort not accuracy");
  reject(()=>calibration([row,{...row,id:"other"}]),"duplicate subject");
  reject(()=>calibration([row,{...open,predictions:[{...open.predictions[0],receipt:"pa"},open.predictions[1]]}]),"duplicate prediction receipt");
  reject(()=>calibration([{...row,settlement:{...row.settlement,recorded_at:t(1)}}]),"lookahead rejected");
  reject(()=>calibration([{...row,settlement:{...row.settlement,adjudicator:"a"}}]),"self-adjudication rejected");
  const earn={id:"e",kind:"earned",amount:10,source:"event e"},repr={id:"p",kind:"repricing",amount:-40,source:"event p"};
  assert(reconcile(100,[earn,repr],70).totals.earned===10,"repricing is not negative earned work");
  assert(reconcile(100,[earn,repr],71).status==="UNRECONCILED","residual exposed");
  assert(reconcile(100,[{...earn,kind:"unknown",amount:0}],100).status==="CLASSIFICATION_UNRESOLVED","zero unknown preserved");
  assert(reconcile(100,[earn,{id:"r",kind:"reversal",amount:-10,reverses:"e",source:"event r"}],100).status==="ARITHMETIC_RECONCILED","paired reversal");
  reject(()=>reconcile(100,[earn,earn],120),"duplicate metric event");
  reject(()=>reconcile(100,[{id:"r",kind:"reversal",amount:-10,reverses:"e",source:"event r"}],90),"unpaired reversal");
  const w=(id,p)=>({id,proposition:"same bounded question",prerequisites:[p],objective_relevance:true});
  assert(allocate([w("one","a"),w("two","a"),w("three","b"),w("four","c")],{a:"proven",b:"refuted"}).map(x=>x.disposition).join("|")==="CANDIDATE_NOT_AUTHORITY|DEDUPLICATE_CANDIDATE|PRUNE_REFUTED_PREMISE|WAIT_FOR_EVIDENCE","allocate by evidence not volume");
  const swapped=clone(obs);
  swapped.receipts.reverse();
  assert(review(record,swapped).status==="CONSISTENT_NOT_AUTHORITY","bind by role despite ordering");
  for(const [field,value] of [["scope","another"],["verdict","refuted"],["role","producer"]]){
    const rr=clone(record),oo=clone(obs);
    rr.verdicts[1][field]=oo.receipts[1][field]=value;
    assert(review(rr,oo).status==="HOLD","conflicting "+field);
  }
  const two=[e,{...e,id:"second"}];
  const broken={...h,event_id:"second",id:"bad",recorded_at:"broken"};
  const inventory=liveness(two,[h,broken,{...h,id:"extra",event_id:"absent"}],t(6));
  assert(inventory.states[0].receipt===h.id&&inventory.states[1].state==="INVALID_RECEIPT"&&inventory.unresolved===1,"isolate invalid timestamps");
  assert(inventory.issues.some(x=>x.index===2&&x.reason==="UNKNOWN_EVENT"),"unknown receipt surfaced");
  assert(liveness([e],[h,{...h,id:"extra",disposition:"oops"}],t(6)).states[0].state==="INVALID_RECEIPT","validate before ambiguity");
  assert(liveness([e],[h,h],t(6)).unresolved===1,"duplicate receipt cannot resolve");
  assert(liveness([e],[{...h,recorded_at:t(6)}],t(6)).states[0].late===true,"late receipt");
  assert(liveness([e],[{...h,recorded_at:t(5)}],t(6)).states[0].late===false,"on deadline");
  const predict=fields=>calibration([{...row,predictions:[{...row.predictions[0],...fields},row.predictions[1]]}]);
  reject(()=>predict({probability:.1}),"low probability affirmative");
  reject(()=>predict({decision:false,probability:.5}),"threshold tie resolves true");
  assert(predict({probability:.5}).accuracy===0,"threshold inclusive");
  const mixed=predict({decision:false,probability:.1});
  assert(mixed.accuracy===.5&&Math.abs(mixed.brier-.41)<1e-12,"mixed accuracy");
  const abstain=predict({decision:null,probability:null});
  assert(abstain.abstentions===1&&abstain.observations===1&&abstain.settled_agreements===0,"abstention excluded");
  reject(()=>reconcile(0,[{...earn,amount:-10}],-10),"negative earned");
  reject(()=>reconcile(0,[{...earn,kind:"penalty"}],10),"positive penalty");
  const rev={id:"rev",source:"reversal",kind:"reversal",amount:-10,reverses:"e"};
  reject(()=>reconcile(0,[{...earn,kind:"unknown"},rev],0),"unknown reversal");
  reject(()=>reconcile(0,[earn,rev,{...rev,id:"rr",amount:10,reverses:"rev"}],10),"reversal of reversal");
  reject(()=>reconcile(Number.MAX_SAFE_INTEGER,[earn],0),"balance overflow");
  reject(()=>reconcile(0,[earn,{...earn,id:"large",amount:Number.MAX_SAFE_INTEGER}],0),"category overflow");
  reject(()=>reconcile(-1,[],Number.MAX_SAFE_INTEGER),"residual overflow");
  const parked={...w("park","a"),objective_relevance:false};
  const plan=allocate([parked,w("next","a")],{a:"proven"});
  assert(plan[0].disposition==="PARK_NO_ESTABLISHED_RELEVANCE"&&plan[1].disposition==="CANDIDATE_NOT_AUTHORITY","parked item does not suppress relevant work");
  return names;
}

const results=cases();
for(const label of results) console.log('PASS', label);
console.log(`${results.length} harness contract cases passed`);
