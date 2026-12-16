export const icons={
 Home:'M3 10L12 3l9 7v10H15v-7H9v7H3Z',
 Lessons:'M12 6Q7 3 2 5v14q5 -2 10 1q5 -3 10 -1V5q-5 -2 -10 1V20',
 Practice:'M4 15L16 3q1 -1 2 0l3 3q1 1 0 2L9 20l-6 1zM14 5l5 5M4 15l5 5',
 'Mock test':'M9 5H5v16h14V5h-4M9 3h6v4H9ZM9 12h6m-6 4h4',
 right:'M4 12h16m-7 -7l7 7l-7 7',left:'M20 12H4m7 -7l-7 7l7 7',
 down:'M6 9l6 6l6 -6',next:'M9 6l6 6l-6 6',
 check:'M4 12l5 5l11 -11',close:'M6 6l12 12m0 -12L6 18',
 sun:'M17 12a5 5 0 1 0 -10 0a5 5 0 1 0 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12l1 1M5 19l1 -1M18 6l1 -1',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 screen:'M3 4h18v13H3ZM12 17v4m-5 0h10',
 bulb:'M9 17c0 -4 -4 -4 -4 -9a7 7 0 0 1 14 0c0 5 -4 5 -4 9ZM10 21h4',
 star:'M12 3q1 8 9 9q-8 1 -9 9q-1 -8 -9 -9q8 -1 9 -9M4 2v4M2 4h4',
 flag:'M5 21V4q4 -3 8 0t7 0v10q-4 3 -8 0t-7 0',
 copy:'M8 8h12v13H8ZM4 16V3h11',
 reset:'M3 4v6h6M4 9a9 9 0 1 1 0 7',
 save:'M4 4h13l4 4v13H4ZM8 4v6h8V4M8 21v-7h9v7',
 clock:'M21 12a9 9 0 1 0 -18 0a9 9 0 1 0 18 0M12 6v6l4 2',
 tools:'M4 3h16v18H4ZM8 8h8m-8 4h2m4 0h2m-8 4h2m4 0h2',
 play:'M5 3l15 9l-15 9Z', external:'M10 6H4v14h14v-6M13 4h7v7m0 -7L9 15',
 chart:'M3 20V4m0 16h18M8 16v-4m5 4V6m5 10V9',
 graph:'M2 10h20M12 2v20M3 4Q12 31 21 4'
}
export const icon=k=>'<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+icons[k]+'"/></svg>'
export const escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// Small display grammar for trusted course notation. MathML preserves the structure for screen readers.
export function math(source){
 let s=String(source),i=0
 function unit(){
  let t=s[i++]
  if(t==='[')return '<mfrac>'+row('|')+row(']')+'</mfrac>'
  if(t==='{')return row('}')
  if(t==='@')return '<msqrt>'+unit()+'</msqrt>'
  if(t==='~'){let n=unit();return '<mroot>'+unit()+n+'</mroot>'}
  if(t===' '){if(s.slice(i-1,i+3)===' or '){i+=3;return '<mtext>  or  </mtext>'}return '<mspace width=".25em"/>'}
  if(/[0-9]/.test(t)){while(i<s.length&&/[0-9.]/.test(s[i]))t+=s[i++];return '<mn>'+t+'</mn>'}
  if(/[a-z]/i.test(t))return '<mi>'+t+'</mi>'
  return '<mo>'+escape(t==='*'?'·':t==='-'?'−':t)+'</mo>'
 }
 function row(end){
  let a=[]
  while(i<s.length&&s[i]!==end){
    if(s[i]==='^'||s[i]==='_'){
      let tag=s[i++]==='^'?'msup':'msub'
      a.push('<'+tag+'>'+a.pop()+unit()+'</'+tag+'>')
    }else a.push(unit())
  }
  if(end)i++
  return '<mrow>'+a.join('')+'</mrow>'
 }
 return '<div class="equation" tabindex="0"><math display="block">'+row()+'</math></div>'
}
export function graph(h,a){
 let points=[],v=-4*a
 for(let x=-3;x<=3.01;x+=0.05)points.push((165+x*40)+','+(115-17*a*(x*x-4)))
 return `<svg viewBox="0 0 330 230" class="model" role="img" aria-label="Parabola centred on x = ${h}, vertex height ${v}, roots ${h-2} and ${h+2}">
 <path d="M15 115H315M165 5V220" stroke="currentColor" stroke-dasharray="5 3" fill="none"/>
 <polyline points="${points.join(' ')}" fill="none" stroke="var(--green)" stroke-width="3"/>
 ${[[85,115,h-2],[245,115,h+2],[165,115-17*v,'('+h+', '+v+')']].map(([x,y,label])=>`<circle cx="${x}" cy="${y}" r="5" fill="var(--green)"/><text x="${x}" y="${y+(a===1?24:-12)}" text-anchor="middle" fill="currentColor">${label}</text>`).join('')}</svg>`
}
export function visual(id,n){
 let art='',caption=''
 if(id===0){
  art='<div class="bags">'+Array(n).fill('<span>2x + 3</span>').join('')+'</div>'+math(2*n+'x+'+3*n+'='+n+'(2x+3)')
  caption='Count '+n+' identical groups. Each has two x pieces and three ones. Multiply the group count by each part to get the total.'
 }else if(id===1){
  art=math((n+1)+'^2-'+n+'^2='+((n+1)**2-n*n))+math('('+ (n+1)+'-'+n+')('+ (n+1)+'+'+n+')='+(2*n+1))
  caption='Subtract the areas of two squares. Now multiply the difference and the sum of the side lengths. Both calculations give the same area.'
 }else if(id===3){
  art=math('x^3-'+n**3+'=(x-'+n+')(x^2+'+n+'x+'+n*n+')')+math('x^3+'+n**3+'=(x+'+n+')(x^2-'+n+'x+'+n*n+')')
  caption='Compare the matching column of signs. Change from difference to sum and the middle sign reverses too. The last term stays positive.'
 }else if(id===9||id===19){
  art=math('[x|'+n+']=2')+'<div class="balance"><span>× '+n+'</span><b>=</b><span>× '+n+'</span></div>'+math('x='+2*n)
  caption='Multiplying both sides by '+n+' keeps the balance and clears the denominator. Check by dividing the final value back into '+n+' groups of two.'
 }else if(id===22){
  art=math('x^2-4x+'+n+'=0')+math('D=16-4*'+n+'='+(16-4*n))
  caption='The discriminant is '+(n<4?'positive. Two real roots.':n===4?'zero. The two roots coincide.':'negative. No real roots.')+' Change the constant and see where the count changes.'
 }else if(id===23){
  art=graph(n,1)
  caption='Move the symmetry line to x = '+n+'. The turning point moves with it. Each root stays two units from the line. The dashed vertical is the fold.'
 }else if(id===4||id===5||id===8){
  art='<div class="line">'+[0,1,2,3,4,5,6].map(k=>'<span class="'+(n===k?'hole':'')+'">'+k+'</span>').join('')+'</div>'
  caption='For 1/(x − '+n+'), the open circle at '+n+' marks a forbidden input. The denominator there would be zero.'
 }else if(id===6||id===7){
  art='<div class="tiles">'+Array.from({length:n*2},(_,j)=>'<span class="'+(j<n?'solid':'')+'">'+(j<n?'1':'·')+'</span>').join('')+'</div>'
  caption=n+' of '+n*2+' pieces still make one half. When pieces match, add their counts.'
 }else if(id<4||id===21||id===19||id===24){
  let b=id===21?n:2
  art=`<div class="area" style="grid-template-columns:5fr ${n}fr;grid-template-rows:5fr ${b}fr"><span>x²</span><span>${n}x</span><span>${b}x</span><span>${n*b}</span></div>`
  caption='The sides are x + '+n+' and x + '+b+'. Add the four areas to get x² + '+(n+b)+'x + '+n*b+'. '+(id===21?'The last tile fills the missing corner.':'Reading the side lengths turns a sum into factors.')
 }else if(id===18||id===20){
  art=math('(-'+n+')^2='+n*n+'='+n+'^2')+math(rooted(n*n)+'='+n)
  caption='Squaring hides the difference between the two signs. The root symbol chooses the nonnegative side. Check the sign in the original.'
 }else if(id===13){
  art=math('@{'+(n*n*2)+'}=@{'+n+'*'+n+'*2}='+n+'@{2}')
  caption='The matching pair of '+n+'s leaves one '+n+' outside the radical. The unmatched factor 2 stays inside.'
 }else if(id===10||id===11||id===12){
  art=math(Array(n).fill('2').join('*')+'=2^'+n+'='+2**n)+math('~{'+n+'}{'+2**n+'}=2')+math('2^{-'+n+'}=[1|'+2**n+']')
  caption='Count '+n+' copies. The root asks which number was repeated. The negative power puts the full product under 1.'
 }else if(id===16){
  art=math('['+n+'|@{3}]*[@{3}|@{3}]=['+n+'@{3}|3]')
  caption='One more copy of the radical below makes a whole 3. Putting it above as well keeps the fraction unchanged.'
 }else if(id===14){
  art=math(n+'@{2}+2@{2}='+(n+2)+'@{2}')
  caption='Use a single diagonal as the unit. Count '+n+' copies, then two more. The diagonal length stays fixed.'
 }else{
  art=math('('+n+'+@{2})('+n+'-@{2})')+math(n*n+'-'+n+'@{2}+'+n+'@{2}-2='+(n*n-2))
  caption='The two middle terms are opposites. This is why a conjugate clears both roots from the product.'
 }
 return art+'<p>'+caption+'</p>'
}
const rooted=n=>'@{'+n+'}'
