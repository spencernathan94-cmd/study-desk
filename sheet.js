import {escape as E,icon} from './ui.js'
// Each column is a short transcription checklist. Keep its line length suitable for handwriting.
const sides=[
 [
  ['Read the quadratic',31,'ax² + bx + c = 0   (a ≠ 0)','Move everything left. Keep signs.','Missing term → coefficient 0.','D = b² − 4ac','D > 0 two roots · D = 0 one double','D < 0 no real roots (DNE)'],
  ['Quadratic formula',22,'x = (−b ± √D) / (2a)','2x² − 4x − 3 = 0','a = 2, b = −4, c = −3','D = (−4)² − 4(2)(−3) = 40','x = (4 ± √40) / 4','= (4 ± 2√10) / 4 = 1 ± √10/2'],
  ['Sketch from the vertex',23,'h = −b/(2a), k = f(h)','Vertex (h, k) · axis x = h','a > 0 opens up · min k · y ≥ k','a < 0 opens down · max k · y ≤ k','Domain all real x. Roots where y = 0.','y-intercept (0, c) where x = 0.'],
  ['Example sketch',34,'y = x² − 4x + 3 = (x − 2)² − 1','h = 4/2 = 2, k = 4 − 8 + 3 = −1','(x − 1)(x − 3) = 0 → x = 1, 3','(0,3), (1,0), (2,−1), (3,0), (4,3)','Minimum −1 · y ≥ −1 · axis x = 2'],
  ['Complete the square',21,'2x² + 12x − 8 = 0','÷ 2 → x² + 6x − 4 = 0','x² + 6x = 4. Add (6/2)² = 9.','x² + 6x + 9 = 13','(x + 3)² = 13 → x + 3 = ±√13','x = −3 ± √13'],
  ['Quadratic in form',24,'x⁴ − 13x² + 36 = 0 · u = x²','u² − 13u + 36 = (u − 4)(u − 9)','u = 4, 9 → x = ±2, ±3','Repeated bracket? Let u = bracket.','1/x² − 5/x + 6 = 0 · u = 1/x, x ≠ 0','(u − 2)(u − 3) = 0 → x = 1/2, 1/3'],
  ['Square-root substitution',38,'x − 5√x + 6 = 0 · u = √x ≥ 0','u² − 5u + 6 = (u − 2)(u − 3)','u = 2, 3 → x = u² = 4, 9','Discard negative u before squaring.'],
  ['Cube-root substitution',39,'(∛x)² + ∛x − 6 = 0 · u = ∛x','u² + u − 6 = (u + 3)(u − 2)','u = −3, 2 → x = u³ = −27, 8','Cube roots can be negative.']
 ],
 [
  ['Simplify roots',13,'√(ab) = √a √b for a, b ≥ 0','√72 = √(36 × 2) = 6√2','∛54 = ∛(27 × 2) = 3∛2','√(x²) = |x| · x⁻² = 1/x² (x ≠ 0)','x^(m/n) = (ⁿ√x)ᵐ for positive x'],
  ['Combine, multiply, divide',41,'√12 + √27 − √3 = (2+3−1)√3','= 4√3 · Match root and index first.','√3(2 + √3) = 2√3 + 3','√48 / √3 = √16 = 4','(a ± b)² = a² ± 2ab + b²'],
  ['Clear a root',40,'Bottom · 3/√5 × √5/√5 = 3√5/5','1/(3 − √2) × (3 + √2)/(3 + √2)','= (3 + √2)/(9 − 2) = (3 + √2)/7','Top · (√7 + 2)/5 × (√7 − 2)/(√7 − 2)','= (7 − 4)/[5(√7 − 2)] = 3/[5(√7 − 2)]'],
  ['Isolate, square, check',18,'√(x + 6) = x → x + 6 = x²','x² − x − 6 = (x − 3)(x + 2) = 0','3 works. −2 fails since √4 ≠ −2.','Root left? Isolate and square again.'],
  ['Factor first',3,'ab + ac = a(b + c)','a² − b² = (a − b)(a + b)','x² + 9 has no real linear factors.','a³ + b³ = (a + b)(a² − ab + b²)','a³ − b³ = (a − b)(a² + ab + b²)'],
  ['Split the middle term',2,'Find p + q = b and pq = ac.','2x² + 5x − 3 → 6 and −1','= 2x² + 6x − x − 3','= 2x(x + 3) − (x + 3)','= (2x − 1)(x + 3)'],
  ['Rational expressions',5,'Exclude original bottom zeros.','Cancel whole factors only.','(x² − 4)/(x − 2) = x + 2, x ≠ 2','a/b × c/d = ac/(bd)','a/b ÷ c/d = ad/(bc), b,c,d ≠ 0','[x/(x + 2)] ÷ [x/(x − 1)]','= [x/(x + 2)] × [(x − 1)/x]','= (x − 1)/(x + 2), x ≠ −2, 1, 0'],
  ['LCD and equations',42,'Use each factor’s highest power.','2/(x − 1) − 1/(x + 1), x ≠ ±1','= [2(x + 1) − (x − 1)]/(x² − 1)','= (x + 3)/(x² − 1)','3/x + 1 = 2/x + 2 · x ≠ 0','× x → 3 + x = 2 + 2x → x = 1']
 ]
]
const sketch=`<svg class="sketch" viewBox="0 0 240 96" role="img" aria-label="Upward parabola through (0,3), (1,0), (2,−1), (3,0) and (4,3)">
<path d="M15 61H230M40 6V90M120 6V90" fill="none" stroke="currentColor" stroke-dasharray="4 2"/><path d="M40 16Q120 136 200 16" fill="none" stroke="currentColor" stroke-width="2"/>
<g fill="currentColor" font-size="11"><circle cx="40" cy="16" r="3"/><circle cx="80" cy="61" r="3"/><circle cx="120" cy="76" r="3"/><circle cx="160" cy="61" r="3"/><circle cx="200" cy="16" r="3"/><text x="6" y="15">(0,3)</text><text x="73" y="54">1</text><text x="162" y="54">3</text><text x="128" y="85">(2,−1)</text><text x="126" y="16">x = 2</text></g></svg>`
export function sheet(s,B){
 let count=Object.values(s.copied).filter(Boolean).length
 return `<div class="sheetIntro"><div class="eyebrow">MATH1160 · Test 2</div><h1>My handwritten aid sheet</h1>
 <p>Use one 8½ × 11 inch sheet, both sides, in your own handwriting. Draw a line down the middle of each side. Copy one block at a time and tick it off here. Bring your handwritten version and scientific calculator. No sharing.</p>
 <div class="between"><div class="actions">${B('side:0','Front','outline','aria-pressed="'+(s.side===0)+'"')}${B('side:1','Back','outline','aria-pressed="'+(s.side===1)+'"')}</div><strong id="copied">${count} of 16 copied</strong>${B('print','Print reference','outline')}</div></div>
 ${sides.map((blocks,side)=>`<article class="sheet ${side===s.side?'showSide':''}"><div class="between"><h2>${side?'Back · Radicals, factors & fractions':'Front · Quadratic equations'}</h2><small>Copy by hand · ${side+1}/2</small></div><div class="columns">${[0,4].map(start=>'<div>'+blocks.slice(start,start+4).map(([title,id,...lines],k)=>{
  let key=8*side+start+k
  return `<section class="block"><h3>${key+1}. ${title}</h3>${lines.map(line=>'<div>'+E(line)+'</div>').join('')}${key===3?sketch:''}
  <div class="between aidTools"><label><input type="checkbox" data-copied="${key}" ${s.copied[key]?'checked':''}> Copied</label>${B('lesson:'+id,'Learn this '+icon('next'),'link')}</div></section>`
 }).join('')+'</div>').join('')}</div><div class="aidNotes"><label for="personal${side}">My reminder for this side</label><textarea maxlength="95" id="personal${side}" data-note="${side}" placeholder="Optional · add a step you often forget">${E(s.notes[side])}</textarea></div><div class="printNote">${E(s.notes[side])}</div></article>`).join('')}
 <div class="actions aidTools">${B('side:'+(1-s.side),s.side?'See the front':'Turn to the back','primary')}</div>`
}
