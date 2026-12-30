/* AgriPathshala Open Tools — MIT licensed. Pure calculation helpers. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AgriCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  'use strict';
  const sum = (...values) => values.reduce((a,b)=>a+b,0);
  const ratio = (n,d) => d > 0 ? n/d : null;
  function emi(principal, annualRate, months) {
    if (months <= 0) throw new RangeError('Tenure must be positive');
    if (annualRate === 0) return principal/months;
    const r = annualRate/1200;
    return principal*r/(-Math.expm1(-months*Math.log1p(r)));
  }
  const areaFactors = {sqm:1, sqft:0.09290304, acre:4046.8564224, hectare:10000, sqyd:0.83612736};
  return {
    subsidy(v) {
      const eligible=Math.min(v.cost,v.eligible), grant=Math.min(eligible*v.rate/100, v.cap), balance=v.cost-grant;
      return {eligible, grant, balance, own:balance*v.own/100, loan:balance*(1-v.own/100)};
    },
    loan(v) {
      const monthly=emi(v.principal,v.rate,v.months), total=monthly*v.months;
      return {monthly,total,interest:total-v.principal};
    },
    sheep(v) {
      const offspring=v.breeding*v.births*v.survival/100, sold=offspring*v.sold/100, revenue=sold*v.price+v.other, cost=v.animals*v.daily*365+v.annual, profit=revenue-cost;
      return {offspring,sold,revenue,cost,profit,roi:ratio(profit*100,v.investment)};
    },
    dairy(v) {
      const milk=v.milking*v.yield*v.days, revenue=milk*v.price+v.other, cost=v.animals*v.feed*365+v.annual, profit=revenue-cost;
      return {milk,revenue,cost,profit,monthly:profit/12,breakEven:ratio(Math.max(0,cost-v.other),milk)};
    },
    dpr(v) {
      const cost=sum(v.building,v.equipment,v.other,v.working), grant=Math.min(v.grant,cost), own=Math.min(v.own,cost-grant), loan=cost-grant-own, profit=v.sales-v.expense, monthly=emi(loan,v.rate,v.months), annualDebt=monthly*Math.min(v.months,12), surplus=profit-annualDebt;
      return {cost,grant,own,loan,profit,monthly,annualDebt,surplus,coverage:ratio(profit,annualDebt),payback:profit>0?cost/profit:null};
    },
    fpo(v) {
      const volume=v.members*v.volume*v.share/100, sales=volume*v.salePrice, procurement=volume*v.buyPrice, variable=volume*v.handling, margin=sales-procurement-variable, profit=margin-v.fixed, unitMargin=v.salePrice-v.buyPrice-v.handling;
      return {volume,sales,procurement,variable,margin,profit,breakEven:unitMargin>0?v.fixed/unitMargin:null};
    },
    area(v) {
      const factor=v.unit==='bigha'?v.bigha:areaFactors[v.unit], sqm=v.amount*factor;
      return {sqm,sqft:sqm/areaFactors.sqft,acre:sqm/areaFactors.acre,hectare:sqm/10000,sqyd:sqm/areaFactors.sqyd,bigha:ratio(sqm,v.bigha)};
    },
    seed(v) {
      const seed=v.area*v.seedRate*100/v.germination*(1+v.buffer/100), n=v.area*v.n, p=v.area*v.p, k=v.area*v.k;
      return {seed,n,p,k,seedCost:seed*v.seedPrice};
    },
    oil(v) {
      const input=v.capacity*v.days*v.utilization/100*1000, oil=input*v.oil/100, cake=input*v.cake/100, sales=oil*v.oilPrice+cake*v.cakePrice, raw=input*v.rawPrice, cost=raw+input*v.processing+v.fixed, profit=sales-cost;
      return {input,oil,cake,sales,raw,cost,profit,roi:ratio(profit*100,v.investment)};
    },
    roi(v) {
      const profit=v.revenue-v.cost;
      return {profit,margin:ratio(profit*100,v.revenue),roi:ratio(profit*100,v.investment),benefitCost:ratio(v.revenue,v.cost),payback:profit>0?v.investment/profit:null};
    }, emi
  };
});
