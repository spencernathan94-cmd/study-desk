import {math as M} from './ui.js'
const fmt=x=>String(+x.toFixed(3)).replace('-','−')
const plus=x=>x===0?'':x<0?String(x):'+'+x
export function plot(a,h,k,labels=true){
 const d=-k/a,r=d<0?null:Math.sqrt(d),y0=a*h*h+k
 const span=Math.max(3,Math.abs(h)+1,Math.ceil((r||0)+1))
 const l=h-span,u=h+span,top=Math.max(1,k,y0,k+a*4)+2,bottom=Math.min(-1,k,y0,k+a*4)-2
 const X=x=>28+(x-l)*424/(u-l),Y=y=>16+(top-y)*252/(top-bottom)
 let grid='',ticks='',marks=''
 const line=(x,y,p,q,c='currentColor',extra='')=>'<path d="M'+x+' '+y+'L'+p+' '+q+'" stroke="'+c+'" '+extra+'/>'
 const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" fill="currentColor" text-anchor="middle">'+t+'</text>'
 for(let x=l;x<=u;x++){
  grid+=line(X(x),16,X(x),268)
  if(span<=6||x%2===0)ticks+=txt(X(x),288,fmt(x))
 }
 for(let y=bottom;y<=top;y++){
   let skip=Math.max(1,Math.ceil((top-bottom)/9))
   if(y%skip===0){grid+=line(28,Y(y),452,Y(y));ticks+=txt(14,Y(y)+4,fmt(y))}
 }
 const dot=(x,y,fill)=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="5" fill="'+fill+'" stroke="var(--card)" stroke-width="1.8"/>'
 if(labels){
  marks=line(X(h),16,X(h),268,'var(--green)','stroke-dasharray="6 5" stroke-width="2"')+dot(0,y0,'var(--ink)')+dot(h,k,'#c45925')
  if(r!==null)marks+=dot(h-r,0,'var(--green)')+dot(h+r,0,'var(--green)')
 }
 const roots=r===null?'None':r===0?fmt(h):fmt(h-r)+' and '+fmt(h+r)
 const desc='Parabola opening '+(a>0?'up':'down')+'. '+(labels?'Vertex ('+h+', '+k+'). Roots '+roots+'.':'The curve meets y = 0 at '+(r===null?'no points':r===0?'one point at the turn':'two points, one '+fmt(r)+' units on each side of x = '+h)+'.')
 const p='M'+X(l)+' '+Y(a*span*span+k)+' Q'+X(h)+' '+Y(k-a*span*span)+' '+X(u)+' '+Y(a*span*span+k)
 return `<div class="plot"><svg role="img" aria-label="${desc}" viewBox="0 0 480 300"><g opacity=".17">${grid}</g>${ticks}
 ${line(X(0),16,X(0),268)}${line(28,Y(0),452,Y(0))}${txt(467,Y(0)+3,'x')}${txt(X(0),12,'y')}
 <svg x="28" y="16" width="424" height="252" viewBox="28 16 424 252" overflow="hidden"><path d="${p}" fill="none" stroke="var(--green)" stroke-width="3.5"/></svg>${marks}</svg>
 ${labels?`<div class="readings"><span>Vertex <b>(${h}, ${k})</b></span><span>Axis <b>x = ${h}</b></span><span>Roots <b>${roots}</b></span><span>y-intercept <b>(0, ${y0})</b></span><span>${a>0?'Minimum':'Maximum'} <b>${k}</b></span><span>Range <b>y ${a>0?'≥':'≤'} ${k}</b></span></div><small>Domain · All real x. The dashed line marks symmetry. Root values are rounded to three decimals when needed.</small>`:'<small>Read x on the bottom scale and y on the left. The solid horizontal axis is y = 0.</small>'}</div>`
}
export function graphLab(){
 return '<p>Start with the turning point (h, k). Move one slider at a time. Watch the number of crossings change as the vertex passes through the x-axis.</p><div id="curve"></div>'+
 [['a','Opening and width',-2,2,1],['h','Move sideways',-4,4,2],['k','Move vertically',-5,5,-4]].map(([key,label,min,max,val])=>'<label class="slider">'+label+'<b>'+key+' = <output id="v'+key+'">'+val+'</output></b><input type="range" data-graph="'+key+'" aria-label="'+label+'" min="'+min+'" max="'+max+'" value="'+val+'"></label>').join('')+
 '<p id="noticeGraph"></p><button class="outline" data-do="graphreset">Reset graph</button>'
}
export function updateGraph(){
 let [a,h,k]=Array.from(document.querySelectorAll('[data-graph]'),el=>{
  let v=Number(el.value)
  if(el.dataset.graph==='a'&&!v){v=Number(document.querySelector('#va').value)>0?-1:1;el.value=v}
  document.querySelector('#v'+el.dataset.graph).value=v
  return v
 })
 const lead=a===1?'':a===-1?'-':String(a)
 document.querySelector('#curve').innerHTML=M('y='+lead+(h?'(x'+plus(-h)+')':'x')+'^2'+plus(k))+plot(a,h,k)
 document.querySelector('#noticeGraph').textContent='At x = '+h+' the square is zero, leaving '+k+'. One step either way changes the height by '+a+'. The coefficient skips zero because a quadratic needs an x² term.'
}
export function extraModel(id,n){
 const examples={
 25:['-'+n+'-(-2)='+(-n+2),'Start at −'+n+'. Removing a loss of 2 moves two places right.'],
 26:[n+'x='+n+'*3='+3*n,'Give x the value 3. Count '+n+' groups of three.'],
 27:['-'+n+'(x-2)=-'+n+'x+'+2*n,'The outside minus meets another minus on the second term.'],
 28:['[1|'+n+']=[2|'+2*n+']','Split each piece in two. The count doubles and the portion stays the same.'],
 29:[n+'x+2='+(n*3+2)+' → '+n+'x='+n*3,'Remove two from each side. Divide both sides by '+n+' and x stays 3.'],
 30:['(-'+n+')^2='+n*n+',  -'+n+'^2=-'+n*n,'Brackets let the minus repeat too.'],
 31:[n+'x^2=4 → '+n+'x^2+0x-4=0','Only a changes. The invisible middle term has coefficient zero.'],
 38:['@{x}='+n+' → x='+n*n,'Undo a square root by squaring a nonnegative value.'],
 39:['~{3}{x}=-'+n+' → x=-'+n**3,'Three copies of a negative multiply to a negative.'],
 40:['[@{'+(n*n+1)+'}+'+n+'|2]=[1|2(@{'+(n*n+1)+'}-'+n+')]','The difference of squares on top is exactly one.'],
 41:['[@{'+n*n*3+'}|@{3}]=@{'+n*n+'}='+n,'Divide inside first. The remaining number is a square.'],
 43:['[1|2]÷[1|'+2*n+']='+n,'Count how many pieces of size 1/'+2*n+' fit inside a half.'],
 45:['[x|'+n+']*['+n+'|3]=[x|3]','A shared nonzero multiplier divides out across the two fractions.']
 }
 return examples[id]?M(examples[id][0])+'<p>'+examples[id][1]+'</p>':''
}
