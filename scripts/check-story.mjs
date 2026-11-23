import { NODES, START, TIPS, PREP, ITEMS, QUIZ, EVENT_POOLS } from '../src/data/story.js'
import bgB from '../src/i18n/story/bg.js'
import enB from '../src/i18n/story/en.js'
import bgX from '../src/i18n/story/bg.extra.js'
import enX from '../src/i18n/story/en.extra.js'
import bgS from '../src/i18n/story/bg.solo.js'
import enS from '../src/i18n/story/en.solo.js'
function merge(b,x){const o={...b,...x};['chapters','tips','bonus','flags'].forEach(k=>o[k]={...b[k],...x[k]});o.nodes={...b.nodes};for(const[id,t]of Object.entries(x.nodes))o.nodes[id]={...(b.nodes[id]||{}),...t};return o}
const bg=merge(bgB,bgX), en=merge(enB,enX)
const err=[]
const allEv=Object.values(EVENT_POOLS).flat()
const links=id=>{const n=NODES[id],o=[];if(n.next)o.push(n.next);if(n.type==='pack')o.push('pack');(n.choices||[]).forEach(c=>{if(c.to&&c.to!=='@after')o.push(c.to);if(c.roll)o.push(c.roll.ok,c.roll.fail);if(c.game)o.push(c.ok,c.fail);if(c.ev)o.push(...EVENT_POOLS[c.ev])});return o}
const seen=new Set(['end_dead','pack']);const q=[START,'pack']
while(q.length){const id=q.shift();if(seen.has(id)&&id!=='pack')continue;seen.add(id);if(!NODES[id]){err.push('missing '+id);continue};links(id).forEach(x=>{if(!seen.has(x))q.push(x)})}
Object.keys(NODES).filter(k=>!seen.has(k)).forEach(k=>err.push('unreachable '+k))
const flagsKnown=new Set([...PREP.map(p=>p.id),...ITEMS.map(i=>i.id),'split','group','drill','rifle','helped','minewarn','kind','exposed','heavy','mila_hurt','s_spring','s_summer','s_autumn','s_winter','hard'])
const used=new Set()
for(const[L,T]of[['bg',bg],['en',en]]){
 for(const[id,n]of Object.entries(NODES)){
  const t=T.nodes[id];if(!t){err.push(L+' notext '+id);continue}
  if(!t.t)err.push(L+' title '+id); if(!T.chapters[n.ch])err.push(L+' ch '+n.ch+' '+id)
  n.text.forEach(p=>{const k=Array.isArray(p)?p[0]:p;if(!t[k])err.push(`${L} ${id} para ${k}`);if(Array.isArray(p))p[1].replace('!','').split(',').forEach(f=>{if(!flagsKnown.has(f))err.push('flag? '+f)})})
  const nc=(n.choices||[]).length,tc=(t.c_||[]).length;if(nc!==tc)err.push(`${L} ${id} choices ${nc}/${tc}`)
  ;(n.choices||[]).forEach((c,i)=>{if(c.roll&&!Array.isArray(t.c_[i]))err.push(`${L} ${id} why ${i}`);(c.roll?.bonus||[]).forEach(f=>{if(!T.bonus[f])err.push(L+' bonus '+f)});if(c.mistake){if(!TIPS[c.mistake])err.push('mistake tip '+c.mistake)}})
  if(n.tip){used.add(n.tip);if(!T.tips[n.tip])err.push(L+' tip '+n.tip)}
 }
 ITEMS.forEach(i=>{if(!T.items[i.id])err.push(L+' item '+i.id)})
 if(T.quiz.length!==QUIZ.length)err.push(L+' quiz len')
 T.quiz.forEach((q,i)=>{if(q[2]!==QUIZ[i].tip)err.push(L+' quiz tip '+i)})
 const s=JSON.stringify(T);if(/[–—]/.test(s))err.push(L+' long dash')
}
Object.values(NODES).forEach(n=>(n.choices||[]).forEach(c=>c.mistake&&used.add(c.mistake)))
Object.keys(TIPS).filter(k=>!used.has(k)).forEach(k=>err.push('tip unused '+k))
for(const[L,S,T]of[['bg',bgS,bg],['en',enS,en]])for(const[id,o]of Object.entries(S)){const n=NODES[id],t=T.nodes[id];if(!n){err.push(L+' solo missing node '+id);continue}for(const k of Object.keys(o)){if(k==='c_'){if(o.c_.length!==(n.choices||[]).length)err.push(`${L} solo ${id} c_ length`);o.c_.forEach((c,i)=>{if(n.choices[i].roll&&!Array.isArray(c))err.push(`${L} solo ${id} why ${i}`)})}else if(!(k in t))err.push(`${L} solo ${id} unknown key ${k}`)}if(/[–—]/.test(JSON.stringify(o)))err.push(L+' solo dash '+id)}
console.log('nodes',Object.keys(NODES).length,'tips',Object.keys(TIPS).length);console.log(err.length?err.join('\n'):'OK')
