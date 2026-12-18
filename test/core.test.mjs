import test from "node:test";import assert from "node:assert/strict";import {sample,score,addLead,transition,pipeline,publishMock} from "../core.mjs";
test("high-intent referral scores 100",()=>assert.equal(score(sample[0]),100));
test("adding lead validates input",()=>{assert.throws(()=>addLead([],{company:" ",budget:-1,timeframe:30},"a"));assert.equal(addLead([],{company:"Demo",source:"Website",budget:500,timeframe:30},"a")[0].stage,"New")});
test("stage change is immutable and produces event",async()=>{const r=transition(sample,"l1","Won");assert.equal(sample[0].stage,"Qualified");assert.equal(r.leads[0].stage,"Won");assert.equal((await publishMock(r.event)).status,"accepted")});
test("lost and won leads are excluded from open pipeline",()=>assert.equal(pipeline(transition(sample,"l1","Won").leads).open,2));
