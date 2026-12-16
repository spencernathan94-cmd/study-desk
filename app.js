import {checkpoint,clues} from './checkpoints.js'
import {pathGroups,route,groupOf} from './learn.js'
import {examQuestion,part} from './exam.js'
import {sheet} from './sheet.js'
import {plot,graphLab,updateGraph,extraModel} from './graph.js'
import {lessons,modules,question,videos} from './course.js'
import {paper} from './supplement.js'
import {grade} from './check.js'
import {icon as I,escape as E,math as M,visual,graph} from './ui.js'
const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog'),key='gb.study1160.v1'
const defaults=()=>({theme:'System',size:20,done:[],current:25,side:0,copied:{},notes:['',''],started:false,steps:{},attempts:{},history:[],miss:[],seen:{},test:null,reviews:[],practice:0})
let s=defaults()
try{Object.assign(s,JSON.parse(localStorage.getItem(key))||{})}catch{}
if(!s.started)s.current=route[0]
let view='Home',id=0,review=0,openModules=new Set(),mode='',num=3,revIndex=0
const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{$('#notice').textContent='Storage unavailable. This browser could not save your changes.'}}
const B=(action,label,cls='',attr='')=>`<button type="button" data-do="${action}" class="${cls}" ${attr}>${label}</button>`
const next=(act,label)=>B(act,label+' '+I('right'),'primary')
const back=(act,title)=>B(act,I('left')+title,'link')
const explain=(key='concept')=>B('explain:'+key,I('star')+'Explain it differently','link alt')
const video=(n)=>{let [url,title,desc]=videos[n];return `<div class="video"><a href="https://www.youtube.com/watch?v=${url}" target="_blank" rel="noopener noreferrer">${I('play')}${title} ${I('external')}</a><small>${desc} Opens YouTube in a new tab.</small></div>`}
const label=(n)=>String(n+1).padStart(2,'0')
const group=m=>pathGroups[m][1].map(j=>lessons[j])
const order=id=>route.indexOf(id)+1
const count=route.length
const modLabel=m=>'Module '+label(m)
const mark=m=>'<span aria-hidden="true" class="symbol m'+m+'">'+['±','x²',I('graph'),'u²','√x','(x)','½','a<sup>n</sup>'][m]+'</span>'
const levels=['The idea','First example','Course example','Your turn','Wrap up']
const topic=l=>'<div class="eyebrow">'+modLabel(groupOf(l.id))+' &nbsp; / &nbsp; '+pathGroups[groupOf(l.id)][0]+'</div>'
const pageTitle=(name,sub)=>'<h1>'+name+'</h1><p class="lead">'+sub+'</p>'
const active=()=>s.test&&!s.test.ended
function head(){
 let current=view==='Review'?'Mock test':view==='Lesson'?'Lessons':view
 document.documentElement.style.fontSize=s.size+'px'
 document.documentElement.dataset.theme=s.theme
 let symbol=s.theme==='System'?'screen':s.theme==='Dark'?'moon':'sun'
 $('header').innerHTML=`<div class="wrap top">${B('Home','<img src="./book.svg" width="43" height="43" alt="">Study Desk','brand')}
 <nav aria-label="Main">${['Home','Lessons','Practice','Sheet','Mock test'].map(k=>B(k,I(k==='Sheet'?'tools':k)+(k==='Sheet'?'Aid sheet':k),'',current===k?'aria-current="page"':'')).join('')}</nav>
 <div class="controls">${B('size','<b>Aa</b>'+I('down'),'normal','aria-label="Text size" title="Text size"')}${B('theme',I(symbol)+I('down'),'normal','aria-label="Theme, '+s.theme+'" title="Change theme"')}</div></div>`
 $('footer').innerHTML='<div class="wrap foot"><span>'+I('save')+' Saved in this browser</span>'+B('reset','Reset progress','link')+'</div>'
}
function moduleList(where){
 return pathGroups.map(([name],m)=>{
  let ls=group(m),count=ls.filter(l=>s.done.includes(l.id)).length,open=openModules.has(m)
  return `<section class="module ${open?'open':''}">${B('expand:'+m,mark(m)+'<span class="grow"><span class="eyebrow">'+modLabel(m)+'</span><strong>'+name+'</strong></span><span class="count">'+(where==='practice'?ls.length+' skills':count+' / '+ls.length)+'</span>'+I('down'),'mod','aria-expanded="'+open+'"')}
  ${open?ls.map(l=>B(where+':'+l.id,'<span class="index">'+(s.done.includes(l.id)?I('check'):label(order(l.id)-1))+'</span><span class="grow">'+l.title+'</span>'+(s.miss.includes(l.id)?'<small>Retry</small>':'')+I('next'),'lessonrow',s.done.includes(l.id)?'aria-label="'+l.title+', lesson complete"':'')).join(''):''}</section>`
 }).join('')
}
function home(){
 let n=s.done.length,pct=Math.round(n*100/count),l=lessons[s.current],pending=active()
 return `<div class="hero"><div class="intro"><div class="eyebrow"><span></span>George Brown <em> / </em> MATH1160</div>
 <h1>Test 2 study guide</h1>
 <p>${pending?'Your mock test is saved at question '+(s.test.at+1)+'.':s.started&&n<count?'Up next · '+l.title:n===count?'Study path complete. Revisit a topic or test your skills.':'Start with signs and symbols. Build up to Test 2.'}</p>
 ${B(pending?'Mock test':n===count?'Lessons':'lesson:'+s.current,(pending?'Resume mock test':n===count?'Review lessons':s.started?'Continue where I left off':'Start here')+I('right'),'gold')}</div><img src="./desk.svg" alt=""></div>
 <div class="detailsBar"><span>${I('clock')} <b>Thu, Dec 17</b></span><span>2 hours · 30 questions · 30% of your mark</span>${B('scope','Test details '+I('next'),'link')}</div>
 <div class="overview"><section><div class="between titleline"><h2>Your study path</h2><small>8 modules</small></div>${s.started&&!s.done.includes(25)&&s.current!==25?B('lesson:25','Start from the basics '+I('right'),'checkin'):''}${moduleList('lesson')}</section>
 <aside><section class="card progress"><h3>Your progress</h3><div class="progressbody"><div class="donut" style="--p:${pct}%"><b>${pct}%</b></div>
 <div><strong>${n} of ${count}</strong><span>lessons complete</span></div></div>
 <div class="stat">${I('Practice')} Practice attempts <b>${s.history.length}</b></div>
 <div class="stat">${I('Mock test')} Mock tests taken <b>${s.reviews.length}</b></div></section>
 <section class="card tools"><h3>Study tools</h3><a href="./plan.html" class="rowlink" target="_blank" rel="noopener">${I("clock")}Two-day study schedule${I("external")}</a>
 ${B('choose',I('bulb')+'Which method do I use?'+I('next'),'rowlink')}${B('Sheet',I('tools')+'Handwritten aid sheet'+I('next'),'rowlink')}${B('graph',I('graph')+'Explore a parabola'+I('next'),'rowlink')}
 ${B('rules',I('Lessons')+'Formula sheet'+I('next'),'rowlink')}
 ${B('miss',I('reset')+'Review mistakes'+I('next'),'rowlink')}</section>
 <div class="scope">Based on the course’s December 13 and 15 announcements. Test 2 covers material from Week 10 onward.</div>
 </aside></div>`
}
function path(){
 return '<div class="narrow">'+pageTitle('Lessons','Begin with Module 01 if you missed class. Then follow your professor’s order, starting with the quadratic formula. Module 08 is extra help when you need it.')+moduleList('lesson')+'</div>'
}
function getStep(){return s.steps[id]??={stage:0,line:0}}
function worked(q,line,full=false){
 return `<p>${q.ask}</p>${M(q.math)}${q.plot?plot(...q.plot,false):""}
 ${q.steps.slice(0,line).map((st,i)=>`<div class="move" id="move${i}"><small>Step ${i+1} of ${q.steps.length}</small>${M(st.math)}<p>${st.why}</p>${explain('step-'+i)}</div>`).join('')}
 ${line>=q.steps.length&&q.graph?plot(...q.graph,-4*q.graph[1]):''}
 ${full?'':line<q.steps.length?next('line',line?'Show next step':'Show first step'):next('advance',getStep().stage===1?'See a course example':'Try it yourself')}`
}
function bridge(j){
 const help={
 22:['How do I put the formula into a calculator?','Work out D separately. Press the square root key for √D. For the first answer type (−b + √D) ÷ (2 × a). For the second, change only the plus to a minus. Keep the exact root on paper if it does not come out evenly.'],
 24:['How do two brackets solve an equation?','For u² − 5u + 6 look for two numbers that multiply to 6 and add to −5. Try −2 and −3. Expanding (u − 2)(u − 3) gives u² − 3u − 2u + 6. When that product equals zero, one bracket must equal zero. This gives u = 2 or u = 3.'],
 38:['How do I find the pair?','For u² + bu + c, list factor pairs of c. Test both signs and choose the pair that adds to b. If c is negative, use opposite signs. Then set each bracket equal to zero.'],
 39:['How do cube roots work?','A cube is three copies multiplied together. Since (−2)(−2)(−2) = −8, the cube root of −8 is −2. The little 3 at the start of the radical counts copies. A raised 2 outside the bracket then squares the result.'],
 16:['How do I simplify a root first?','For √12, find a square dividing 12. Write 12 = 4 × 3. Then √12 = √4 × √3 = 2√3. A square root undoes two matching factors.'],
 17:['What is a difference of squares?','Multiply (a + b)(a − b). Each piece in the first bracket multiplies both pieces in the second. You get a² − ab + ab − b². The middle terms total zero.'],
 18:['How do I solve the quadratic after squaring?','Use the formula if the brackets are hard to spot. For x² − x − 6, the numbers −3 and 2 add to −1 and multiply to −6. So (x − 3)(x + 2) = 0 gives 3 or −2. Test both in the original equation.'],
 21:['Why add the same number to both sides?','An equation says both sides are equal. Giving each side the same extra amount keeps that equality. Here you choose the exact number that lets the left side fold into two matching brackets.']
 }[j]
 return help?'<details class="bridge"><summary>'+help[0]+'</summary><p>'+help[1]+'</p></details>':''
}
function lesson(){
 let l=lessons[id],{stage,line}=getStep(),q=question(id,stage===1?0:stage===2?1:2)
 let nav=levels.map((name,i)=>B('stage:'+i,name,'',i===stage?'aria-current="step"':'')).join('')
 let intro=`<div class="between"><h2>What’s the goal?</h2>${explain()}</div><p>${l.goal}</p>
 ${bridge(id)}
 <div class="rule"><div class="between"><h3>${I('Practice')} Write this down</h3>${B('copy',I('copy')+'Copy','link')}</div>
 ${M(l.rule)}<p>${l.note}</p>${explain('rule')}</div>
 <div class="mistake"><h3>Watch for this</h3><p>${l.mistake}</p>${explain('mistake')}</div>
 ${next('advance','See the first example')}`
 let wrap=`<h2>Does that make sense?</h2><p>${l.note}</p>${M(l.rule)}
 <div class="actions">${next('finish','Yes, next')}${B('another','Another example','outline')}${explain('rule')}</div>
 ${l.m===5?'':'<h3 class="spaced">Optional video</h3>'+video(({18:5,21:6,13:7})[id]??l.m)}`
 return `<div class="narrow">${back('Lessons','All lessons')}<div class="between spaced">${topic(l)}<small>Lesson ${order(id)} of ${count}</small></div><h1>${l.title}</h1>
 <div class="stages" aria-label="Lesson sections">${nav}</div>
 <section class="card work">${stage===0?B('first',I('bulb')+'What you need first '+I('next'),'checkin')+(groupOf(id)===2?B('graph',I('graph')+'Explore a parabola','checkin'):'')+intro:stage===4?wrap:stage===3?'<h2>Your turn</h2>'+task(q,'l'+id)+next('advance','Wrap up'): '<div class="between"><h2>'+levels[stage]+'</h2>'+B('rewind',I('reset')+'Restart example','link')+'</div>'+worked(q,line)}</section>
 <div class="between">${stage>0?back('stage:'+(stage-1),'Previous section'):''}${stage===0&&l.m!==5?B('watch','Optional video '+I('play'),'link'):''}</div></div>`
}
function fields(q,values){
 if(q.choices)return '<fieldset class="options"><legend>Select one answer</legend>'+q.choices.map((v,i)=>'<label><input type="radio" name="pick" value="'+'ABCD'[i]+'" '+(values[0]==='ABCD'[i]?'checked':'')+'><b>'+'ABCD'[i]+'</b> '+E(v)+'</label>').join('')+B('clear','Clear my choice','link')+'</fieldset>'
 return `<label for="answer">${q.type==='point'?'Vertex':q.type==='list'?'Real solutions':'Your answer'}</label><input id="answer" autocomplete="off" spellcheck="false" maxlength="140" aria-describedby="format" value="${E(values[0])}">
 <small id="format">${q.type==='triple'?'For example, 2, -5, 0. Keep the order a, b, c.':q.type==='list'?'List roots in any order, separated by commas. Use DNE for no real solution.':q.type==='point'?'Enter x first and y second, separated by a comma.':q.type==='factor'?'Use brackets for each factor, like (x+8)(x−2).':q.type==='positive'?'Use ^ for a power and brackets around a whole denominator.':'Use / for fractions, ^ for powers and sqrt( ) for roots.'}</small>
 ${q.excluded?'<label for="excluded">Excluded x-values</label><input id="excluded" autocomplete="off" aria-describedby="exc" maxlength="140" value="'+E(values[1])+'"><small id="exc">Numbers only, separated by commas. Order doesn’t matter.</small>':''}
 <details><summary>How to type answers</summary><p>Use <code>-3/5</code>, <code>2sqrt(6)</code>, <code>(x+1)/(2x)</code> or <code>-3, 1/2</code>. A pair like <code>4 ± √7</code> can be typed as <code>4+sqrt(7), 4-sqrt(7)</code>. Use whole numbers inside sqrt. Use parentheses for a numerator or denominator with several terms. Powers use ^ and an integer. Decimal approximations of irrational numbers won’t count as exact.</p></details>`
}
function solution(q){
 return `<div class="solution"><h3>Worked solution</h3>${worked(q,q.steps.length,true)}<div class="answer"><b>Answer</b> <code>${E(q.answer+(q.choices?' · '+q.choices['ABCD'.indexOf(q.answer)]:''))}</code>${q.excluded?'<br>Exclude '+q.excluded:''}</div></div>`
}
function practiceState(k){return s.attempts[k]??={values:[],hints:0}}
function task(q,k){
 let a=practiceState(k)
 return `<p>${q.ask}</p>${M(q.math)}${q.plot?plot(...q.plot,false):''}${fields(q,a.values)}
 <div class="actions">${B('check','Check answer','primary')}${a.hints<2?B('hint',I('bulb')+(a.hints?'Next hint':'Hint'),'outline'):''}${!a.show?B('show',a.checked?'Show solution':'Reveal answer','link'):''}</div>
 <div id="feedback" aria-live="polite">${q.hints.slice(0,a.hints).map((h,j)=>'<p class="hint">Hint '+(j+1)+' · '+h+'</p>').join('')}
 ${a.checked?'<section class="message '+(a.ok?'correct':'')+'"><strong>'+(a.ok?'That’s right.':'Let’s check that.')+'</strong><p>'+E(a.message)+'</p>'+explain('feedback')+'</section>':''}</div>
 ${a.show?solution(q):''}`
}
function retryList(){
 return s.miss.length?'<section class="card">'+s.miss.map(j=>B('practice:'+j,lessons[j].title+I('next'),'rowlink')).join('')+'</section>':'<p>Missed skills from lessons, guided practice and submitted tests will appear here.</p>'
}
function practice(){
 if(!mode)return `<div class="narrow">${pageTitle('Guided practice','Pick a skill to practise. Ask for two hints, check your work or open a full solution.')}
 ${s.attempts['p'+s.practice]?B('practice:'+s.practice,'Resume · '+lessons[s.practice].title+I('right'),'checkin'):''}${s.miss.length?'<h2>Skills to revisit</h2>'+retryList():''}<h2 class="spaced">Choose a skill</h2>${moduleList('practice')}
 ${s.history.length?'<h2 class="spaced">Recent checks</h2>'+s.history.slice(-10).reverse().map(a=>'<p>'+lessons[a.id].title+' · '+(a.ok?'Correct':'Try again')+' · <code>'+E(a.values.join(' / '))+'</code></p>').join(''):''}</div>`
 let q=practiceQ(),l=lessons[id]
 return `<div class="narrow">${back('Practice','All skills')}${topic(l)}<h1>${l.title}</h1><section class="card work">${task(q,'p'+id)}
 <div class="between spaced">${B('lesson:'+id,'Review lesson','link')}${next('similar','Another similar problem')}</div></section></div>`
}
const practiceQ=()=>question(id,s.seen[id]??3)
const currentKey=()=>view==='Practice'?'p'+id:'l'+id
function here(){
 if(view==='Review')return testQ(revIndex)
 if(view==='Practice')return practiceQ()
 return question(id,({1:0,2:1,3:2})[getStep().stage]??0)
}
const testQ=j=>examQuestion(view==='Review'?s.reviews[review]:s.test,j)
const blank=(q,a)=>!a.values[0]?.trim()||(q.excluded&&!a.values[1]?.trim())
const blanks=t=>t.answers.flatMap((a,j)=>blank(examQuestion(t,j),a)?[j+1]:[])
const clock=t=>{let sec=Math.max(0,Math.ceil((t.until-Date.now())/1000));return sec?Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'):'Time reached · finish when ready'}
function mock(){
 if(!active())return `<div class="narrow">${pageTitle('Mock test','Two full-length tests. Choose a different form for your second attempt.')}
 <section class="card work"><h2>Choose your test</h2><fieldset class="options"><legend>30 questions · 120 minutes</legend>${['A','B'].map(form=>'<label><input type="radio" name="form" value="'+form+'" '+((s.reviews[0]?.form==='A'?'B':'A')===form?'checked':'')+'> Test '+form+' · '+(s.reviews.some(t=>t.form===form)?'Attempted':'New')+'</label>').join('')}</fieldset>
 <p>Part 1 has 12 multiple-choice questions. Part 2 has 18 short answers. This split and one point per question are practice settings. The professor confirmed both sections, 30 questions and two hours.</p>
 <p>Have your own handwritten, double-sided aid sheet and scientific calculator ready. Plan for about four minutes per question on average.</p>
 <p>Keep paper nearby. Write your steps and sketches. Only final answers and requested exclusions are scored. You can compare your reasoning after you submit.</p>
 <p>Starting locks lessons, solutions and hints until you end the attempt. You can save and return.</p><label class="timer"><input type="checkbox" id="timed"> Use a 120-minute timer</label><small>The timer continues while away. It won’t submit for you.</small>${next('begin','Start mock test')}</section>
 ${s.reviews.length?'<h2>Previous attempts</h2>'+s.reviews.map((t,j)=>B('review:'+j,(t.form?'Test '+t.form:'Earlier practice')+' · '+new Date(t.ended).toLocaleDateString()+' · '+score(t)+'/'+t.answers.length+' '+I('next'),'rowlink')).join(''):''}</div>`
 let t=s.test,j=t.at,q=testQ(j),a=t.answers[j]
 return `<div class="between"><h1>${t.form?"Test "+t.form:"Earlier practice"}</h1>${t.until?'<strong id="clock">'+clock(t)+'</strong>':'<small>Untimed</small>'}${B('Home',I('save')+'Save & exit','outline')}</div>
 <div class="overview test"><section class="card work"><div class="eyebrow">${part(t,j)}</div><div class="between"><h2>Question ${j+1} of ${t.answers.length}</h2>${B('flag',I('flag')+(a.flag?'Marked for review':'Mark for review'),'outline','aria-pressed="'+!!a.flag+'"')}</div>
 <p>${q.ask}</p>${M(q.math)}${q.plot?plot(...q.plot,false):""}${fields(q,a.values)}
 <label for="notes">Written work or paper notes</label><textarea id="notes" rows="3" maxlength="3000" placeholder="For your own review. These steps aren’t graded.">${E(a.notes)}</textarea>
 <div class="between spaced">${j?back('jump:'+(j-1),'Back'):'<span></span>'}${j<t.answers.length-1?next('jump:'+(j+1),'Next question'):next('end','Finish test')}</div></section>
 <aside class="card"><h3>Question list</h3><div class="grid">${t.answers.map((v,k)=>B('jump:'+k,(k+1)+(v.flag?I('flag'):''),blank(testQ(k),v)?'':'filled','aria-label="Question '+(k+1)+(blank(testQ(k),v)?', unanswered':', answered')+(v.flag?', marked':'')+'" '+(j===k?'aria-current="step"':''))).join('')}</div>
 <small id="unanswered">${blanks(t).length} unanswered</small><small>Underline = answered · Flag = review</small>${B('end','End test','outline wide')}</aside></div>`
}
function score(t){return t.answers.filter(a=>a.ok).length}
function results(){
 let t=s.reviews[review],a=t.answers[revIndex],q=testQ(revIndex)
 return `<div class="narrow">${back('Mock test','Mock test')}<h1>Test review · ${score(t)}/${t.answers.length}</h1><p>Final answers only. Compare your written steps with each solution.</p>
 <div class="card">${[4,3,0,1,5,2].map(m=>{
 let items=t.answers.filter((a,j)=>lessons[examQuestion(t,j).id].m===m)
 return items.length?'<div class="stat">'+modules[m][0]+'<b>'+items.filter(a=>a.ok).length+' / '+items.length+'</b></div>':''
 }).join('')}</div>
 <div class="grid reviewgrid">${t.answers.map((v,j)=>B('rev:'+j,(j+1)+(v.ok?' ✓':' ×'),'','aria-label="Review question '+(j+1)+(v.ok?', correct':', missed')+'" '+(j===revIndex?'aria-current="step"':''))).join('')}</div>
 <section class="card work" id="review"><h2>Question ${revIndex+1} · ${a.ok?'Correct':blank(q,a)?'Unanswered':'Revisit'} ${a.flag?' ⚑':''}</h2>
 <p>Your response · <code>${E(a.values[0]||'Blank')}</code> ${q.choices&&a.values[0]?' · '+E(q.choices['ABCD'.indexOf(a.values[0])]):''} ${q.excluded?' · Exclusions '+E(a.values[1]||'Blank'):''}</p>
 ${a.notes?'<blockquote>'+E(a.notes)+'</blockquote>':''}<div class="message ${a.ok?'correct':''}"><p>${E(a.message)}</p>${explain('feedback')}</div>
 <div class="actions">${B('lesson:'+q.id,'Lesson · '+lessons[q.id].title,'link')}${B('practice:'+q.id,'Retry this skill','outline')}</div>${solution(q)}
 ${revIndex<t.answers.length-1?next('rev:'+(revIndex+1),'Next solution'):back('Mock test','Mock test')}</section></div>`
}
function modal(title,html){
 dialog.innerHTML='<div class="between"><h2 id="dialogTitle">'+title+'</h2>'+B('close',I('close'),'plain','aria-label="Close"')+'</div>'+html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
const model=(j,n)=>extraModel(j,n)||([33,34,35,36,37].includes(j)?plot(1,n-3,-4):visual(({32:22,38:24,42:9,44:21})[j]??j,n))
function more(type){
 let q=here(),l=lessons[q.id],st=type.startsWith('step-')?q.steps[+type.slice(5)]:null
 
 let intro=st?M(st.math)+'<p>'+st.alt+'</p>':type==='mistake'?'<p>'+l.miss+'</p>':type==='feedback'?'<p>'+(q.hints[1]??q.steps[0].alt)+'</p>':''
 modal('Explain it differently',intro+'<h3 class="spaced">In plain English</h3><p>'+l.plain+'</p><h3>Try a smaller example</h3><div id="demo" aria-live="polite">'+model(l.id,num)+'</div><div class="actions">'+B('minus','−','outline','aria-label="Decrease number"')+'<b id="num">'+num+'</b>'+B('plus','+','outline','aria-label="Increase number"')+B('original','Reset model','link')+'</div><small>Change the number from 2 to 6 and compare the result.</small>'+B('close','Back to my work','primary'))
}
function render(focus){
 if(dialog.open)dialog.close()
 save();head()
 main.innerHTML=({'Home':home,Lessons:path,Lesson:lesson,Practice:practice,'Mock test':mock,Review:results,Sheet:()=>sheet(s,B)})[view]()
 document.title=view+' · Study Desk · MATH1160'
 if(focus==='keep')return
 let target=focus&&$(focus)
 if(target){target.tabIndex=target.tabIndex||-1;target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'})}
 else {main.focus({preventScroll:true});window.scrollTo(0,0)}
}
function go(v){view=v;mode='';render()}
function checkin(l){
 let [,ask,problem]=checkpoint(id)
 modal('What you need first','<p>' +ask+' You can skip this check.</p>'+M(problem)+'<label for="warm">Your answer</label><input id="warm" maxlength="80"><div class="actions">'+B('warm','Check','primary')+B('close','Return to lesson','link')+'</div><div id="warmresult" aria-live="polite"></div>')
}
function setMiss(j,missed){
 s.miss=s.miss.filter(k=>k!==j)
 if(missed)s.miss.push(j)
}
function endTest(){
 let t=s.test
 if(!active())return
 t.ended=Date.now()
 t.answers.forEach((a,j)=>{
   let q=testQ(j),g=grade(q,a.values)
   Object.assign(a,g)
   if(blank(q,a))a.message='No complete answer was entered. '+q.miss
   if(!g.ok)setMiss(q.id,true)
   else if(!t.answers.slice(0,j).some((prev,k)=>!prev.ok&&examQuestion(t,k).id===q.id))setMiss(q.id,false)
 })
 s.reviews.unshift(t);s.test=null
 review=0;revIndex=Math.max(0,t.answers.findIndex(a=>!a.ok));go('Review')
}
function requestEnd(){
 let missing=blanks(s.test),flagged=s.test.answers.flatMap((a,j)=>a.flag?[j+1]:[])
 modal('End this test?','<p>'+missing.length+' unanswered'+(missing.length?' · '+missing.join(', '):'')+'</p><p>Marked for review · '+(flagged.join(', ')||'None')+'</p><p>Submitting will lock your answers and open your results.</p><div class="actions">'+B('close','Keep working','outline')+B('submit','Submit test','primary')+'</div>')
}
function lock(){modal('Mock test in progress','<p>Study help stays locked until you submit the test. Your answers are saved.</p>'+next('Mock test','Resume mock test'))}
document.addEventListener('input',e=>{
 let field=e.target.id
 if(e.target.hasAttribute('data-graph'))return updateGraph()
 if(e.target.hasAttribute('data-copied')){
   s.copied[e.target.dataset.copied]=e.target.checked;save()
   $('#copied').textContent=Object.values(s.copied).filter(Boolean).length+' of 16 copied';return
 }
 if(e.target.hasAttribute('data-note')){
   s.notes[e.target.dataset.note]=e.target.value;$('.showSide .printNote').textContent=e.target.value;save();return
 }
 if(e.target.name==='pick')field='answer'
 if(!['answer','excluded','notes'].includes(field))return
 let t=view==='Mock test'&&s.test,a=t?t.answers[t.at]:practiceState(currentKey())
 if(field==='notes')a.notes=e.target.value
 else a.values[field==='answer'?0:1]=e.target.value
 if(t){
   let el=$('.grid [aria-current]'),empty=blank(testQ(t.at),a)
   el.classList.toggle('filled',!empty)
   el.setAttribute('aria-label','Question '+(t.at+1)+(empty?', unanswered':', answered')+(a.flag?', marked':''))
   $('#unanswered').textContent=blanks(t).length+' unanswered'
 }else if(a.checked){
   a.checked=false
   $('.message')?.remove()
   if(!$('.solution'))$('[data-do="show"]').textContent='Reveal answer'
 }
 save()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.tagName==='INPUT'){
  if(e.target.id==='warm')dialog.querySelector('[data-do="warm"]')?.click()
  else if(!active())$('[data-do="check"]')?.click()
 }
})
document.addEventListener('click',async e=>{
 let el=e.target.closest('[data-do]')
 if(!el)return
 let [act,arg]=el.dataset.do.split(':'),n=Number(arg)
 if(active()&&!['Mock test','Home','jump','clear','flag','end','submit','theme','size','settheme','setsize','close','scope','reset','wipe'].includes(act))return lock()
 if(['Home','Practice','Lessons','Mock test','Sheet'].includes(act)){
  openModules.clear()
  if(act==='Lessons')openModules.add(groupOf(s.current))
  return go(act)
 }
 if(act==='close')return dialog.close()
 if(act==='theme'||act==='size'){
   let is=act==='theme'
   return modal(is?'Theme':'Text size','<div class="choices">'+(is?['System','Light','Dark']:[18,20,22,24,28]).map((val,j)=>B('set'+act+':'+val,(is?I(['screen','sun','moon'][j])+val:val+' px'+(val===20?' · Default':''))+(val===s[act]?I('check'):''),'outline','aria-pressed="'+(val===s[act])+'"')).join('')+'</div>')
 }
 if(act==='settheme'||act==='setsize'){
   s[act.slice(3)]=act==='setsize'?n:arg
   dialog.close();save();head();$('[data-do="'+act.slice(3)+'"]').focus({preventScroll:true});return
 }
 if(act==='choose')return modal('Which method do I use?',clues.map(([name,j,start,move,check])=>'<details><summary>'+name+'</summary><p><b>First</b> · '+start+'</p><p><b>Next</b> · '+move+'</p><p><b>Check</b> · '+check+'</p>'+B('lesson:'+j,lessons[j].title+I('next'),'link')+(j===17?B('lesson:40',lessons[40].title+I('next'),'link'):'')+'</details>').join(''))
 if(act==='scope')return modal('Test 2 · Thursday, Dec 17','<p><b>2 hours · 30 questions · 30% of your course mark</b></p><p>Part 1 is multiple choice and Part 2 is short answer. Bring your scientific calculator and one handwritten 8½ × 11 inch sheet, both sides. No sharing.</p><p>From Week 10 onward, study quadratics, radicals, factoring and rational functions. Start with algebra basics if you missed class. The December 15 review starts with the quadratic formula.</p><small>Course announcements, December 13 and 15, 2026. No start time or section weights were stated.</small>')
 if(act==='side'){s.side=n;return render()}
 if(act==='print')return window.print()
 if(act==='graph'||act==='graphreset'){modal('Explore a parabola',graphLab());return updateGraph()}
 if(act==='clear'){s.test.answers[s.test.at].values=[];return render()}
 if(act==='reset')return modal('Reset all progress?','<p>This deletes lessons, practice attempts, mock tests and display preferences from this browser. This can’t be undone.</p><div class="actions">'+B('close','Cancel','outline')+B('wipe','Delete my progress','danger')+'</div>')
 if(act==='wipe'){s=defaults();openModules.clear();return go('Home')}
 if(act==='expand'){
   openModules.has(n)?openModules.delete(n):openModules.add(n)
   render('keep');$('[data-do="expand:'+n+'"]').focus({preventScroll:true});return
 }
 if(act==='lesson'){id=n;s.started=true;s.current=n;openModules.add(groupOf(id));return go('Lesson')}
 if(act==='rules')return modal('Formula sheet',pathGroups.map(([name],m)=>'<details><summary>'+name+'</summary>'+group(m).map(l=>'<h3>'+l.title+'</h3>'+M(l.rule)+'<p>'+l.note+'</p>'+B('lesson:'+l.id,'Open lesson '+I('right'),'link')).join('')+'</details>').join(''))
 if(act==='miss')return modal('Review mistakes',retryList()+B('Practice','All practice skills','primary'))
 if(act==='first')return checkin(lessons[id])
 if(act==='warm'){
   let [,,,answer,why,alternate,prior]=checkpoint(id)
   let ok=grade({type:answer.includes(',')?'list':'number',answer},[$('#warm').value]).ok
   $('#warmresult').innerHTML='<p>'+(ok?'That’s right. ':'Let’s break it down. ')+why+'</p><details><summary>Explain it differently</summary>'+alternate+'</details>'+(prior!==undefined?B('detour:'+prior,'Walk me through it','outline'):'')+B('close','Back to the lesson','link')
   return
 }
 if(act==='copy'){
   let l=lessons[id]
   let rule=l.rule
   while(rule.includes('[')) rule=rule.replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g,'(($1)/($2))')
   rule=rule.replaceAll('@','√').replaceAll('~{n}','nth root ').replaceAll('{','(').replaceAll('}',')')
   try{await navigator.clipboard.writeText(rule+' — '+l.note);el.textContent='Copied'}catch{modal('Copy this rule','<textarea readonly>'+E(rule+' — '+l.note)+'</textarea>');dialog.querySelector('textarea').select()}return
 }
 if(act==='watch')return modal('Optional video',video(({18:5,21:6,13:7})[id]??lessons[id].m))
 if(act==='explain'){num=3;return more(arg)}
 if(['minus','plus','original'].includes(act)){
  num=act==='original'?3:Math.max(2,Math.min(6,num+(act==='minus'?-1:1)))
  $('#num').textContent=num
  $('#demo').innerHTML=model(here().id,num);return
 }
 if(act==='stage'||act==='advance'){
  let st=getStep();st.stage=act==='stage'?n:st.stage+1;st.line=0;return render()
 }
 if(act==='line'){let st=getStep();st.line++;return render('#move'+(st.line-1))}
 if(act==='rewind'){getStep().line=0;return render()}
 if(act==='finish'){
   if(!s.done.includes(id))s.done.push(id)
   let j=[...route.slice(order(id)),...route.slice(0,order(id))].map(j=>lessons[j]).find(l=>!s.done.includes(l.id))
   if(!j){s.current=25;return go('Home')}
   id=j.id;s.current=id;return render()
 }
 if(act==='detour'){
   let base=lessons[n]
   return modal(base.title,'<p>'+base.goal+'</p>'+M(base.rule)+'<p>'+base.note+'</p>'+workedExtra(question(n,0),n))
 }
 if(act==='another')return modal('Another example',workedExtra(paper[id]??question(id,7)))
 if(act==='extra'){
   let prior=el.dataset.prior, q=prior?question(+prior,0):paper[id]??question(id,7)
   if(n>=q.steps.length)return
   let st=q.steps[n]
   el.insertAdjacentHTML('beforebegin','<div class="move">'+M(st.math)+'<p>'+st.why+'</p><details><summary>Explain it differently</summary>'+st.alt+'</details></div>')
   el.dataset.do='extra:'+(n+1)
   if(n+1===q.steps.length){el.textContent='Back to lesson';el.dataset.do='close'}
   el.scrollIntoView({block:'nearest'});return
 }
 if(act==='practice'||act==='similar'){
   if(act==='practice'){
    if(view==='Review'&&s.attempts['p'+n]){
      s.seen[n]=({3:4,4:7,7:3,6:3})[s.seen[n]??3];delete s.attempts['p'+n]
    }
    id=n;mode='question';view='Practice';openModules.add(groupOf(id))
   }
   if(act==='similar'){s.seen[id]=({3:4,4:7,7:3,6:3})[s.seen[id]??3];delete s.attempts['p'+id]}
   s.practice=id;return render()
 }
 if(['hint','check','show'].includes(act)){
   let a=practiceState(currentKey()),q=here()
   if(act==='hint')a.hints=Math.min(2,a.hints+1)
   if(act==='show'){a.show=true;if(!a.ok)setMiss(id,true)}
   if(act==='check'){
    let g=grade(q,a.values);Object.assign(a,g,{checked:true})
    if(a.values[0]?.trim()){
     setMiss(id,!a.ok)
     s.history.push({id,index:q.index,values:a.values.slice(),ok:a.ok})
     s.history=s.history.slice(-500)
    }
   }
   return render(act==='show'?'.solution h3':'#feedback')
 }
 if(act==='begin'){
   s.test={form:$('input[name="form"]:checked').value,at:0,until:$('#timed').checked?Date.now()+7200000:0,answers:Array.from({length:30},()=>({values:[],notes:''}))};return render()
 }
 if(act==='jump'){s.test.at=n;return render()}
 if(act==='flag'){let a=s.test.answers[s.test.at];a.flag=!a.flag;return render('[data-do="flag"]')}
 if(act==='end')return requestEnd()
 if(act==='submit')return endTest()
 if(act==='review'){review=n;revIndex=0;return go('Review')}
 if(act==='rev'){revIndex=n;render('keep');$('#review').tabIndex=-1;$('#review').focus();$('#review').scrollIntoView();return}
})
function workedExtra(q,prior){return '<p>'+q.ask+'</p>'+M(q.math)+(q.plot?plot(...q.plot,false):'')+B('extra:0','Show next step','primary',prior!==undefined?'data-prior="'+prior+'"':'')}
setInterval(()=>{if($('#clock')&&s.test)$('#clock').textContent=clock(s.test)},1000)
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){s=JSON.parse(e.newValue);if(active()||view==='Mock test'||view==='Review')go('Home')}})
render('keep')
