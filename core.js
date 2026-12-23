(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.MizanCore=api})(globalThis,function(){
  const categories=['IN-WEEK','WEEKEND','DIVERS'];
  function dateAtDay(date,day){const d=new Date(date);d.setHours(0,0,0,0);d.setDate(d.getDate()+day);return d}
  function periodStart(date,category){const d=new Date(date);d.setHours(0,0,0,0);if(category==='IN-WEEK'){const diff=(d.getDay()+6)%7;d.setDate(d.getDate()-diff)}else{const diff=(d.getDay()-5+7)%7;d.setDate(d.getDate()-diff)}return d}
  function periodCount(month,category){const [year,monthNumber]=month.split('-').map(Number),firstDay=new Date(year,monthNumber-1,1),lastDay=new Date(year,monthNumber,0);let cursor=periodStart(firstDay,category),count=0;if(cursor<firstDay)cursor=dateAtDay(cursor,7);for(;cursor<=lastDay;cursor=dateAtDay(cursor,7))count++;return Math.max(1,count)}
  function weeklyAmount(state,category,plan=calculateFinance(state).plan){return state.weekly?.[category]??Math.floor((plan[category]||0)/periodCount(state.month,category))}
  function weeklyBalance(state,category,now=new Date()){const c=calculateFinance(state),base=weeklyAmount(state,category,c.plan);const first=new Date(`${state.month}-01T00:00:00`),current=periodStart(now,category);let cursor=periodStart(first,category),carry=0,result={allocation:base,spent:0,remaining:base},guard=0;const tx=state.transactions.filter(t=>t.kind==='expense'&&t.category===category);while(cursor<=current&&guard++<80){const end=dateAtDay(cursor,category==='IN-WEEK'?4:3),spent=tx.filter(t=>{const d=new Date(t.date);return d>=cursor&&d<end}).reduce((a,t)=>a+t.amount,0),allocation=base+carry,remaining=allocation-spent;result={allocation,spent,remaining};carry=remaining;cursor=dateAtDay(cursor,7)}return result}
  function calculateFinance(state){
    const obligations=state.credits.filter(c=>c.status==='Active'||(c.status==='Paid'&&c.paidMonth===state.month)).reduce((a,c)=>a+c.installment,0);
    const periods={'IN-WEEK':periodCount(state.month,'IN-WEEK'),WEEKEND:periodCount(state.month,'WEEKEND')};
    const plan={...state.allocations};
    for(const cat of ['IN-WEEK','WEEKEND'])plan[cat]=(state.weekly?.[cat]??Math.floor((state.allocations[cat]||0)/periods[cat]))*periods[cat];
    const monthlyAvailable=state.monthlyNetBudget??(state.salary-state.savingsTarget-obligations);
    plan.DIVERS=state.autoDivers?Math.max(0,monthlyAvailable-plan['IN-WEEK']-plan.WEEKEND):(plan.DIVERS||0);
    const balances={'IN-WEEK':plan['IN-WEEK']||0,WEEKEND:plan.WEEKEND||0,DIVERS:plan.DIVERS||0};
    let savings=state.savingsOpening,monthlySaved=0,expenses=0,income=0,creditThisMonth=0;
    for(const t of [...state.transactions].sort((a,b)=>a.date.localeCompare(b.date))){
      const inMonth=t.date.slice(0,7)===state.month;
      if(t.kind==='expense'){if(inMonth&&categories.includes(t.category))balances[t.category]-=t.amount;if(inMonth)expenses+=t.amount}
      else if(t.kind==='income'){if(inMonth){income+=t.amount;if(categories.includes(t.category))balances[t.category]+=t.amount}if(t.category==='SAVINGS'){savings+=t.amount;if(inMonth)monthlySaved+=t.amount}}
      else if(t.kind==='transfer'){if(inMonth&&categories.includes(t.category))balances[t.category]-=t.amount;if(t.category==='SAVINGS')savings-=t.amount;if(t.to==='SAVINGS'){savings+=t.amount;if(inMonth)monthlySaved+=t.amount}else if(inMonth&&categories.includes(t.to))balances[t.to]+=t.amount}
      else if(t.kind==='saving'){savings+=t.amount;if(t.date.slice(0,7)===state.month)monthlySaved+=t.amount}
      else if(t.kind==='credit'&&t.date.slice(0,7)===state.month)creditThisMonth+=t.amount
      else if(t.kind==='adjustment'){if(t.category==='SAVINGS')savings+=t.amount;else if(inMonth&&t.category==='INCOME')income+=t.amount;else if(inMonth&&categories.includes(t.category))balances[t.category]+=t.amount}
    }
    const paidFor=id=>state.transactions.filter(t=>t.kind==='credit'&&t.creditId===id).reduce((a,t)=>a+t.amount,0);
    const outstanding=state.credits.filter(c=>c.status!=='Paid').reduce((a,c)=>a+Math.max(0,c.initial-paidFor(c.id)),0);
    const allocated=plan['IN-WEEK']+plan.WEEKEND+plan.DIVERS;
    return {plan,balances,savings,monthlySaved,expenses,income,creditThisMonth,obligations,outstanding,monthlyAvailable,unallocated:monthlyAvailable-allocated};
  }
  return {calculateFinance,weeklyBalance,periodCount,weeklyAmount};
});

