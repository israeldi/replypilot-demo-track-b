import test from "node:test";
import assert from "node:assert/strict";
import { calculateEstimate, defaults, plans, planPrice } from "../src/calculator.mjs";
test("example uses the exact requested formula", () => {
  const x = calculateEstimate(defaults); assert.equal(x.valid,true); assert.equal(x.hours,182); assert.equal(x.savings,5460);
});
test("hand-computed independent fixture: 300 tickets, five minutes, 40 percent, 25 dollars", () => {
  const x=calculateEstimate({tickets:300,minutes:5,hourlyCost:25,automation:40});assert.equal(x.hours,10);assert.equal(x.savings,250);
});
test("zero and full automation are valid boundaries", () => {
  const v={tickets:120,minutes:30,hourlyCost:20,automation:0};
  assert.equal(calculateEstimate(v).savings,0);
  assert.equal(calculateEstimate({...v,automation:100}).hours,60);
  assert.equal(calculateEstimate({...v,automation:100}).savings,1200);
});
test("decimal handling time and hourly cost preserve precision", () => {
  const x=calculateEstimate({tickets:80,minutes:7.5,hourlyCost:12.34,automation:50});assert.equal(x.hours,5);assert.equal(x.savings,61.7);
});
test("zero tickets and zero labor cost do not become invalid", () => {
  assert.equal(calculateEstimate({...defaults,tickets:0}).hours,0);
  assert.equal(calculateEstimate({...defaults,hourlyCost:0}).savings,0);
});
test("blank, negative, fractional tickets and out-of-range automation have field errors", () => {
  for(const [key,value] of [["tickets",""],["minutes",-1],["hourlyCost",-1],["tickets",1.5],["automation",101],["automation",-1]]) {
    const x=calculateEstimate({...defaults,[key]:value});assert.equal(x.valid,false);assert.ok(x.errors[key]);assert.equal(x.hours,null);assert.equal(x.savings,null);
  }
});
test("non-finite inputs and overflow never produce displayed Infinity", () => {
  assert.equal(calculateEstimate({...defaults,minutes:Infinity}).valid,false);
  assert.equal(calculateEstimate({...defaults,hourlyCost:"abc"}).valid,false);
  assert.equal(calculateEstimate({tickets:1e300,minutes:1e300,hourlyCost:1e300,automation:100}).valid,false);
});
test("each plan gets exactly twenty percent off the full annual total", () => {
  const expected=[182.4,470.4,950.4];
  plans.forEach((p,i)=>{assert.equal(planPrice(p.monthlyCents,"yearly").total,expected[i]);assert.equal(planPrice(p.monthlyCents,"monthly").total,p.monthlyCents/100);assert.equal(planPrice(p.monthlyCents,"yearly").monthly,[15.2,39.2,79.2][i]);});
});
test("unknown billing modes fail explicitly",()=>assert.throws(()=>planPrice(1900,"weekly"),RangeError));
