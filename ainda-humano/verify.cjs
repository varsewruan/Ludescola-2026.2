const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');const ctx=vm.createContext({module:{exports:{}}});vm.runInContext(fs.readFileSync(__dirname+'/dist/story.js','utf8')+'\n'+fs.readFileSync(__dirname+'/dist/continuity.js','utf8'),ctx);const {STORY,ENDINGS}=ctx.module.exports;
const counts={monster:0,home:0,repair:0,common:0};let visits=0;
function walk(id,s,depth=0){assert(depth<100,'Ciclo ou rota excessiva: '+id);if(id.startsWith('end:')){const end=id.slice(4);assert(ENDINGS[end]);counts[end]++;return;}const n=STORY[id];assert(n,'Destino ausente: '+id);visits++;assert(n.lines?.length);for(const l of n.lines){const v=typeof l==='function'?l(s):l;assert(v.who&&v.text,'Fala sem autor ou conteúdo');}if(n.choices){let available=0;for(const c of n.choices){if(c.condition&&!c.condition(s))continue;available++;const t={...s};for(const[k,v]of Object.entries(c.effects))t[k]+=v;for(const l of c.reply){const v=typeof l==='function'?l(t):l;assert(v.who&&v.text);}const target=typeof c.next==='function'?c.next(t):c.next;walk(target,t,depth+1);}assert(available>=2);}else walk(n.next,s,depth+1);}
walk('m1',{bond:0,drive:0,harm:0,care:0,guard:0,community:0,stay:0});
for(const [end,count]of Object.entries(counts))assert(count>0,'Desfecho inalcançável: '+end);
const final=STORY.d11;
assert.equal(final.choices[1].next({bond:20,stay:1}),'leavingHome');
assert.equal(final.choices[1].next({bond:20,stay:0}),'leavingAlone');
assert.equal(final.choices[1].next({bond:-5,stay:1}),'leavingAlone');
assert(!final.choices[2].condition({guard:0,community:1,care:8}));
assert(!final.choices[2].condition({guard:2,community:0,care:8}));
assert(final.choices[2].condition({guard:1,community:1,care:4}));
assert(STORY.monster.forceMonster&&STORY.homeEnd.warm);
console.log(JSON.stringify({status:'ok',sceneVisits:visits,completeRoutes:counts}));
