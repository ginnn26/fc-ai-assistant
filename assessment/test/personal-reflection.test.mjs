import test from 'node:test';
import assert from 'node:assert/strict';
import {createReport} from '../lib/report.mjs';
import {renderReport} from '../public/report-view.mjs';
import {questions,VERSION} from '../public/schema.mjs';
const input=()=>({version:VERSION,lang:'zh',consent:true,safety:'clear',answers:Object.fromEntries(questions.map(q=>[q.id,1])),context:{goals:[],aims:[],phase:'',recentState:'',other:'',difficulty:'',understand:'',previousSupport:'',preference:'none'}});
test('isolated severe self-rating survives a low average and produces specific sleep guidance',()=>{
 const f=input();f.answers.q17=10;const r=createReport(f);
 assert.equal(r.scores[2].display,'2.5');assert.match(r.scores[2].interpretation.zh,/平均分不高/);
 assert.ok(r.personalPlan.find(p=>p.id==='sleep').actions.some(a=>a.zh.includes('夜间清醒')));
 assert.ok(r.recommendations.some(a=>a.id==='deep-relaxing-sleep'));
});
test('same sleep average from different items yields different explanation and action',()=>{
 const a=input(),b=input();a.answers.q16=10;b.answers.q17=10;
 const ra=createReport(a),rb=createReport(b);assert.equal(ra.scores[2].display,rb.scores[2].display);
 assert.notEqual(ra.scores[2].interpretation.zh,rb.scores[2].interpretation.zh);
 assert.notDeepEqual(ra.personalPlan,rb.personalPlan);assert.match(ra.personalPlan[0].actions[0].zh,/起夜/);
});
test('all six domains explain low and incomplete scores in both languages',()=>{
 const f=input();f.answers.q9=null;const r=createReport(f);
 for(const s of r.scores)for(const lang of ['zh','en'])assert.ok(s.interpretation[lang].length>20);
 assert.match(r.scores[1].interpretation.zh,/未确定/);assert.equal(r.scores[1].display,null);
});
test('combined thoughts and night waking explain relationship without diagnosing a cause',()=>{
 const f=input();f.answers.q5=10;f.answers.q17=10;f.context.goals=['body','sleep'];const r=createReport(f);
 assert.ok(r.patterns.some(p=>p.zh.includes('谁导致谁')));assert.equal(r.focus.length,2);
 assert.match(r.summary[0].zh,/10\/10/);assert.ok(r.summary.some(p=>p.zh.includes('相对稳定')));
});
test('life difficulty alone does not label someone negative or recommend Be Positive',()=>{
 const f=input();f.answers.q33=10;const r=createReport(f);
 assert.ok(!r.recommendations.some(a=>a.id==='be-positive'));assert.match(r.support.zh,/日常生活/);
});
test('explicit goal without symptoms is respected and not treated as illness',()=>{
 const f=input();f.context.goals=['emotion'];const r=createReport(f);
 assert.match(r.recommendations[0].reason.zh,/主动选择/);assert.match(r.focus[0].text.zh,/即使/);
});
test('risk branch still suppresses commercial suggestions',()=>{
 const f=input();f.answers.q10=8;const r=createReport(f);const html=renderReport(r);
 assert.equal(r.recommendations.length,0);assert.ok(!html.includes('想了解 Energy Reset'));assert.match(html,/急救/);
 f.safety='urgent';assert.equal(createReport(f).status,'safety');
});
test('bilingual view escapes user context, preserves actions, removes repeated disclaimer and implementation labels',()=>{
 const f=input();f.context.difficulty='<script>alert(1)</script>';f.answers.q5=8;const r=createReport(f);
 for(const lang of ['zh','en']){const html=renderReport(r,{lang});assert.ok(html.includes('&lt;script&gt;'));assert.ok(!html.includes('<script>'));assert.match(html,/data-action="print"/);assert.match(html,/data-action="edit"/);assert.equal((html.match(/class="score-item"/g)||[]).length,6);assert.ok(!html.includes('系统自动生成'));assert.ok(!html.includes('这些是你自己的回答，不是病因判断'));assert.ok(!html.includes('fc-reflection-'));}
});
