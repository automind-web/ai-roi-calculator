function calculate(x) {
  const keys=["tasks","minutes","automation","review","hourly","cash","setup","recurring"];
  for(const k of keys) if(typeof x[k]!=="number"||!Number.isFinite(x[k])||x[k]<0) throw new Error("Invalid input: "+k);
  if(x.automation>100||x.cash>100) throw new Error("Percent must be 0–100");
  const hours=x.tasks*x.minutes*x.automation/6000-x.review;
  const capacity=hours*x.hourly;
  const monthly=(capacity>=0?capacity*x.cash/100:capacity)-x.recurring;
  const cost=x.setup+12*x.recurring;
  const result={hours,capacity,monthly,payback:monthly>0?x.setup/monthly:null,roi:cost>0?100*(12*monthly-x.setup)/cost:null};
  for(const v of Object.values(result)) if(v!==null&&!Number.isFinite(v)) throw new Error("Input exceeds calculation range");
  return result;
}
if(typeof module!=='undefined') module.exports=calculate;
