// Exact arithmetic in sums of c*x^n*sqrt(r), with a polynomial denominator.
// No JavaScript evaluation. Reject unsupported syntax, excessive work and undefined operations.
function assert(ok, msg='Use numbers, x, parentheses, + − * / ^ and sqrt(number).') {
  if(!ok) throw new Error(msg)
}
const limit='That expression is too large. Try a shorter equivalent form.'
function square(n) {
  assert(Number.isSafeInteger(n)&&n>=0&&n<=1000000,'Use a whole number from 0 to 1000000 inside sqrt().')
  if(!n)return [0,1]
  let c=1
  for(let d=2;d*d<=n;d++)while(n%(d*d)===0){c*=d;n/=d*d}
  return [c,n]
}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function poly(...items){
  const p=new Map()
  for(const [i,r,v] of items){
    assert(i<=40 && Number.isSafeInteger(r) && r<=1e12,limit)
    const key=i+':'+r, c=(p.get(key)?.[2]||0n)+v
    assert(c.toString().length<500 && p.size<=100,limit)
    if(c)p.set(key,[i,r,c]);else p.delete(key)
  }
  return p
}
const constant=(n=1,r=1,i=0)=>poly([i,r,BigInt(n)])
const plus=(a,b)=>poly(...a.values(),...b.values())
function mul(a,b){
  let terms=[]
  for(const [i,r,c] of a.values()) for(const [j,s,d] of b.values()){
    let g=gcd(r,s)
    terms.push([i+j,(r/g)*(s/g),c*d*BigInt(g)])
  }
  return poly(...terms)
}
const degree=p=>Math.max(0,...Array.from(p.values(),v=>v[0]))
const num=(n,r=1,i=0,d=1)=>({p:constant(n,r,i),q:constant(d),parts:i?[i]:[]})
function op(a,b,sign){
  let p,q,parts
  if(sign==='+'||sign==='-'){
    p=plus(mul(a.p,b.q),mul(mul(b.p,a.q),constant(sign==='-'?-1:1)))
    q=mul(a.q,b.q)
    // Keep track of a common integer left inside a bracket.
    let content=0n
    for(let [,r,v] of p.values())content=r===1?gcd(content,v<0n?-v:v):2n
    parts=degree(p)?[degree(p)*(content===1n?1:-1)]:[]
  }else{
    if(sign==='/'){
      assert(b.p.size,'Division by zero is undefined. Check the denominator.')
      ;[p,q]=[mul(a.p,b.q),mul(a.q,b.p)]
    }else [p,q]=[mul(a.p,b.p),mul(a.q,b.q)]
    parts=a.parts.concat(sign==='/'?[]:b.parts)
  }
  return {p,q,parts}
}
function parse(raw){
  let s=raw.toLowerCase().trim().replace(/[−–]/g,'-').replace(/×|·/g,'*').replace(/÷/g,'/').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√\s*(\d+)/g,'sqrt($1)').replace(/√/g,'sqrt')
  assert(s.length>0 && s.length<=140,'Enter a short answer in each box.')
  let tokens=s.match(/sqrt|\d+(?:\.\d+)?|\.\d+|[()+\-*/x^]|\S/g),i=0,negativePower=false,radicalBelow=false
  let take=t=>tokens[i]===t?(i++,true):false
  function atom(){
    if(take('(')){
      let a=sum()
      assert(take(')'),'Close each opening parenthesis with a matching ).')
      return a
    }
    if(take('x'))return num(1,1,1)
    if(take('sqrt')){
      assert(take('(')&&/^\d+$/.test(tokens[i]) && tokens[i+1]===')','Write square roots like sqrt(12). Use a whole number inside.')
      let [c,r]=square(+tokens[i]); i+=2
      return num(c,r)
    }
    let t=tokens[i++]
    assert(t && /^[0-9.]+$/.test(t))
    return num(BigInt(t.replace('.','')),1,0,10n**BigInt(t.split('.')[1]?.length||0))
  }
  function unary(){
    if(take('-'))return op(num(-1),unary(),'*')
    if(take('+'))return unary()
    let a=atom()
    if(!take('^'))return a
    let par=take('('),neg=take('-'),k=tokens[i++]
    assert(/^\d+$/.test(k)&&+k<=12&&(!par||take(')')),'Use whole number powers up to 12. Write a square root as sqrt(3).')
    assert(+k||a.p.size,'Zero to the power zero is undefined here.')
    if(neg)negativePower=true
    let b=num(1)
    for(let j=0;j<+k;j++)b=op(b,a,neg?'/':'*')
    return b
  }
  function product(){
    let a=unary()
    while(true){
      let sign=take('/')?'/':take('*')||['(','x','sqrt'].includes(tokens[i])?'*':null
      if(!sign)return a
      let b=unary()
      if(sign==='/'&&Array.from(b.p.values()).some(t=>t[1]!==1))radicalBelow=true
      a=op(a,b,sign)
    }
  }
  function sum(){
    let a=product()
    while(tokens[i]==='+'||tokens[i]==='-'){let sign=tokens[i++];a=op(a,product(),sign)}
    return a
  }
  let a=sum()
  assert(i===tokens.length)
  return {...a,negativePower,radicalBelow,hasX:s.includes('x')}
}
function same(a,b){
  return plus(mul(a.p,b.q),mul(mul(a.q,b.p),constant(-1))).size===0
}
function list(s){
  s=s.trim().replace(/^\{(.*)\}$/,'$1').replace(/\+\/-|−\/\+|∓/g,'±')
  if(/^(dne|none|no real (roots?|solutions?)|no solutions?|∅)$/i.test(s))return []
  return s.split(/,|;|\bor\b/i).flatMap(v=>{
    v=v.trim().replace(/^x\s*(?:=|!=|≠)\s*/i,'')
    return v.includes('±')?[v.replace('±','+'),v.replace('±','-')]:[v]
  }).map(v=>{
    let a=parse(v)
    assert(!a.hasX,'Give numbers only in a solution list.')
    return a
  })
}
const matches=(a,b)=>a.every(x=>b.some(y=>same(x,y)))&&b.every(y=>a.some(x=>same(x,y)))
const result=(ok,message)=>({ok,message})
export function grade(q,values){
  try{
    let [given='',extra='']=values
    if(!given.trim())return result(false,'Try the first box, or ask for a hint when you’re ready.')
    let ok=false
    if(q.choices)return result(given===q.answer,given===q.answer?q.success:q.miss)
    if(q.type==='triple'){
      let items=list(given),target=list(q.answer)
      ok=items.length===3&&items.every((x,i)=>same(x,target[i]))
    }else if(q.type==='list'||q.type==='point'){
      let a=list(q.type==='point'?given.replace(/^\s*\((.*?,.*?)\)\s*$/,'$1'):given), b=list(q.answer)
      if(q.type==='point'){
        ok=a.length===2&&a.every((x,i)=>same(x,b[i]))
        if(!ok&&matches(a,b))return result(false,'Put the horizontal coordinate first, then the height.')
      }else{
        ok=matches(a,b)
        if(!ok && q.reject && a.some(x=>list(q.reject).some(y=>same(x,y))))return result(false,q.rejection)
        if(!ok&&a.length&&a.every(x=>b.some(y=>same(x,y))))return result(false,'Those values work. Look for another branch or factor before you finish.')
      }
    }else{
      let v=parse(given),a=parse(q.answer)
      assert(a.hasX||!v.hasX,'This answer is a number. Leave out the variable.')
      ok=same(v,a)
      if(ok&&q.type==='factor'&&(v.parts.sort().join()!==a.parts.sort().join()||v.q.get('0:1')?.[2]!==1n&&v.q.get('0:1')?.[2]!==-1n))
        return result(false,'The value matches. Show the factors as a product, with the common factor outside.')
      if(ok&&degree(v.q)>degree(a.q))return result(false,'The values agree where defined. Reduce the fraction so no variable factors cancel or create extra exclusions.')
      if(ok&&q.type==='positive'&&v.negativePower)return result(false,'Equivalent value. Move each negative power across the fraction bar for the requested form.')
      if(ok&&q.type==='numerator'&&Array.from(v.p.values()).some(t=>t[1]!==1))return result(false,'Equivalent value. The question asks for a numerator with no radical. Multiply both levels by the top conjugate.')
      if(ok&&q.type==='rational'&&(v.radicalBelow||Array.from(v.q.values()).some(t=>t[1]!==1)))return result(false,'The value agrees. Clear the remaining root from the denominator.')
      if(ok&&q.excluded&&(!extra.trim()||!matches(list(extra),list(q.excluded))))return result(false,'Your expression works. Revisit the excluded values. Check each original denominator and any divisor before cancelling.')
    }
    if(!ok&&q.id===4){
      let x=q.excluded
      if(same(parse(given),parse(q.answer.startsWith('-')?'x+'+x:'-x-'+x)))return result(false,'The factors match in size but one sign is reversed. Remember that a − x is the negative of x − a.')
    }
    if(!ok&&q.id===7&&q.excluded){
      let x=q.excluded.split(',')[0]
      if(same(parse(given),parse('(x+'+x+')/(x^2-'+x*x+')')))return result(false,'The minus changed the x but missed the constant. Change both signs in the second numerator.')
    }
    if(!ok&&q.id===0&&given.includes('('))return result(false,'Distribute your outside factor back to both terms. If the second term grows, check that you divided it too.')
    if(!ok&&q.wrong&&given.replace(/\s/g,'')===q.wrong)return result(false,q.diagnosis)
    return result(ok,ok?q.success:q.miss)
  }catch(err){return result(false,err.message)}
}
