// Stable lesson IDs keep old progress and previous mock reviews usable.
export const pathGroups=[
 ['Algebra from scratch',[25,26,27,28,43,29,30]],
 ['Quadratic formula',[31,32,22]],
 ['Graphing quadratics',[33,34,36,35,37,23]],
 ['Solving other quadratic forms',[20,44,21,24,38,39]],
 ['Roots and radicals',[16,17,40,13,15,41,14,18]],
 ['Factoring polynomials',[0,1,2,3,19]],
 ['Rational functions',[4,45,5,6,7,8,42,9]],
 ['Extra help with exponents',[10,11,12]]
]
export const route=pathGroups.flatMap(g=>g[1])
export const groupOf=id=>pathGroups.findIndex(g=>g[1].includes(id))
const signed=n=>n<0?String(n):'+'+n
const lit=n=>n===1?'':n===-1?'-':n
const power=n=>n<10?String(n):'{'+n+'}'
const mult=(a,h)=>lit(a)+'(x'+signed(-h)+')^2'
export function extend(teach){
 function add(m,title,goal,rule,note,plain,trap,miss,build){
  teach(m,title,goal,rule,note,plain,trap,miss,i=>{
   let n=[2,4,3,5,6,7,8,9][i],a=[1,-2,2,-1,3,-3,4,5][i]
   let [ask,math,value,hints,rows,type='number',extra={}]=build(n,a,i)
   return {ask,math,answer:String(value),hints,steps:rows.map(([math,why,alt])=>({math,why,alt})),type,...extra}
  })
 }
 add(5,'Positive and negative numbers',
 'Start at zero. Positive numbers are to the right and negative numbers are to the left. A minus can tell you where a number is, or tell you to subtract. We need both meanings when we solve equations.',
 '3-(-2)=3+2=5','Adding a negative moves left. Subtracting a negative moves right. In multiplication or division, matching signs give positive and unlike signs give negative.',
 'If you owe $3, your balance is −3. Removing a $2 debt brings it to −1. Removing a loss helps you.',
 '−3 − 2 moves left to −5. Only a minus followed by a negative changes to addition.',
 'Mark your starting point first. Read subtraction of a negative as a move to the right.',(n,a,i)=>[
 'Find the value.',i?'-'+n+'-(-'+(n+3)+')*2':'-2+5',i?n+6:3,
 ['Work out multiplication before adding or subtracting.','A minus before a negative reverses direction.'],
 i?[
 ['(-'+(n+3)+')*2=-'+2*(n+3),'Do the multiplication first. Two copies of a negative amount are negative.','Add the same negative number twice.'],
 ['-'+n+'-(-'+2*(n+3)+')','Replace just the product. Keep the subtraction sign.','The minus between the two numbers is an instruction. The one in brackets belongs to the number.'],
 ['-'+n+'+'+2*(n+3)+'='+(n+6),'Subtracting the negative moves you right.','Use '+n+' steps to get back to zero. Count what remains.']]:
 [['-2+2=0','Start two places left of zero. Use two of your five steps to reach zero.','A loss of two plus a gain of two balances out.'],['0+3=3','Use the remaining three steps to the right.','Five steps split into two and three.']]])
 add(5,'What does x mean?',
 'A letter such as x stands for a number. An expression is a calculation you can read, like 3x + 1. Two pieces touching mean multiply. Substitution means putting a specific number in each place the letter appears.',
 '3x=3*x','A coefficient is the number multiplying the letter. An x by itself means 1x. Replace x with the value in parentheses, then multiply.',
 'If a ticket costs x dollars, 3x pays for three tickets. A separate $1 fee makes the total 3x + 1.',
 'At x = 4, 3x is 12. Writing 34 joins digits instead of multiplying.',
 'Circle each x. Replace the entire letter with the given number in brackets before calculating.',(n,a,i)=>{
 let x=i?-n:n,b=i?-3:3
 return ['Evaluate when x = '+x+'.',b+'x+1',b*x+1,['Write the number in place of x.','Multiply before adding the separate 1.'],[
 [b+'('+x+')+1','Replace x with '+x+'.','Keep the sign inside the brackets so it travels with the number.'],
 [b*x+'+1','Multiply the adjacent pieces.','The product has '+(i?'two negative factors':'two positive factors')+', so it is positive.'],
 [String(b*x+1),'Add the remaining 1.','That one is separate from the multiplication.']]]})
 add(5,'Opening brackets and collecting terms',
 'A term is a part added or subtracted. Brackets hold a group together. Distributing means multiplying every term inside by the outside number. Then collect terms with the same letters and powers.',
 'a(b+c)=ab+ac','Multiply into each term, including its sign. Add coefficients of like terms. Keep constants, the numbers without letters, separate.',
 'Three boxes each hold two pencils and one pen. Opening them gives six pencils and three pens. You can count extra pencils with pencils.',
 '−(x − 4) becomes −x + 4. Think of the outside as −1 multiplying both terms.',
 'Check both products. Two negative factors make a positive constant.',(n,a,i)=>{
 let b=i?-n:n,c=i?-3:3
 return ['Expand and combine like terms.',b+'(x'+signed(c)+')+x',lit(b+1)+'x'+signed(b*c),['Multiply the number outside into both pieces.','The final x has an invisible 1 in front.'],[
 [b+'*x'+(i?'+('+b+')*(-3)':'+'+b+'*3')+'+x','Write out both products.','Imagine two arrows from the outside factor, one to each piece.'],
 [b+'x+'+b*c+'+x','Multiply the constants with their signs.','The x term keeps its coefficient.'],
 [lit(b+1)+'x+'+b*c,'Combine '+b+' copies of x with one more x.','The constant has no x, so leave it alone.']],'expr']})
 add(5,'How fractions work',
 'A fraction bar means division. The bottom number, the denominator, names the size of a piece. The top number, the numerator, counts pieces. We need the same piece size to add.',
 '[1|2]=[2|4]','Multiply or divide the top and bottom by the same nonzero number to keep the value. Once bottoms match, add or subtract the tops.',
 'Cut every slice of a pizza in two. You now hold twice as many slices, but the amount of pizza is unchanged.',
 'A half plus a half is one whole. Adding the bottoms would give 2/4, only half.',
 'Choose a denominator both originals divide. Change the numerator by the same multiplier.',(n,a,i)=>{
 let k=i?3:2
 return ['Give the exact sum as a number or fraction.','[1|'+n+']+[1|'+n*k+']',(k+1)+'/'+n*k,['Which bottom is a multiple of the other?','Split each larger piece into '+k+' smaller pieces.'],[
 ['[1|'+n+']=['+k+'|'+n*k+']','Multiply both levels of the first fraction by '+k+'.','The multiplier '+k+'/'+k+' equals one.'],
 ['['+k+'|'+n*k+']+[1|'+n*k+']','Now both bottoms match.','The numbers above count identical pieces.'],
 ['['+(k+1)+'|'+n*k+']','Add the tops. Divide both levels by any common factor to reduce.','The piece size stayed the same while the count increased.']]]})
 add(5,'Keeping an equation balanced',
 'The equals sign says two amounts have the same value. To solve, find what x must be. Isolate means leave x alone on one side.',
 '2x+3=9 → 2x=6 → x=3','Undo addition or subtraction first, then multiplication or division. Do the same thing to both sides and check by substitution.',
 'Two identical bags and three loose marbles weigh nine marbles. Remove the three loose marbles. The six left are shared between two bags.',
 'Subtracting 3 from only the left side changes the balance. Write the same operation under both sides.',
 'Move the loose number first. Then divide both sides by the signed coefficient.',(n,a,i)=>{
 let b=i?-n:2,c=i?5:3,x=i?-3:3,d=b*x+c
 return ['Solve for x.',b+'x+'+c+'='+d,x,['Which addition can you undo?','Divide both sides by the number next to x, including its sign.'],[
 [b+'x+'+c+'-'+c+'='+d+'-'+c,'Subtract '+c+' on both sides.','The two opposite constants on the left sum to zero.'],
 [b+'x='+b*x,'Simplify each side.','The left side is now a product.'],
 ['['+b+'x|'+b+']=['+b*x+'|'+b+']','Divide both sides by '+b+'.','The coefficient divided by itself is one.'],
 ['x='+x,'Simplify to find the unknown.','The sign follows the division rule.'],
 [b+'('+x+')+'+c+'='+d,'Check in the original equation.','The value you found restores equality.']],'list']})
 add(5,'Squares and square roots',
 'A small raised 2 tells you to multiply a number by itself. The square root symbol √ asks for the nonnegative number whose square gives the value under the bar.',
 '(-3)^2=9,  @{9}=3','Do brackets, powers and roots, multiplication and division, then addition and subtraction. For equal priority work left to right.',
 'A square of side 3 has area 9. Knowing the area, the square root finds its side. Length is never negative.',
 '−3² means −(3 × 3) = −9. In (−3)² the minus is inside the repeated piece, giving 9.',
 'Check whether the minus is inside the brackets before multiplying.',(n,a,i)=>[
 'Evaluate exactly.',i?'(-'+n+')^2-@{'+(n+1)**2+'}':'@{16}',i?n*n-n-1:4,['List the square numbers 1, 4, 9, 16, 25, …','The root sign by itself picks the positive value or zero.'],
 i?[
 ['(-'+n+')(-'+n+')='+n*n,'Multiply two copies of the signed number.','A negative times a negative is positive.'],
 ['@{'+(n+1)**2+'}='+(n+1),'Find which nonnegative number squares to the radicand.','Check by multiplying it by itself.'],
 [n*n+'-'+(n+1)+'='+(n*n-n-1),'Now subtract.','The middle minus was outside both operations.']]:
 [['4*4=16','Find a matching pair of factors.','Four rows of four give sixteen squares.'],['@{16}=4','Choose the nonnegative value.','Solving x² = 16 would use both signs. The radical alone gives just one value.']]])
 add(4,'Recognizing a quadratic',
 'A quadratic equation has x squared as its highest power after simplifying. Its solutions, also called roots, make the equation true. We label three signed numbers a, b and c to use the formula.',
 'ax^2+bx+c=0, a≠0','First get zero on the right. Read a beside x², b beside x and c alone. Missing terms have coefficient zero. A bare minus before x means −1.',
 'Imagine three labelled slots for squares, single x terms and plain numbers. Fill empty slots with zero. Keep the sign attached to each entry.',
 'In 2x² = 8 the constant is −8 after moving everything left. The middle coefficient is zero.',
 'Check the right side first. Write out all three slots, even the empty one.',(n,a,i)=>{
 let b=i===1||i===4?0:-n,c=n+1,t=lit(a)+'x^2'+(b?b+'x':'')
 return ['Keep all variable terms on the left. Enter a, b, c in that order, separated by commas.',t+'='+c,[a,b,-c].join(','),['Subtract the right side from both sides.','Look for an invisible coefficient or a missing term.'],[
 [t+'-'+c+'=0','Subtract '+c+' on both sides.','The same change preserves the roots.'],
 [a+'x^2'+signed(b)+'x-'+c+'=0','Write every coefficient explicitly.','Zero copies of x contribute nothing. A single copy carries a 1.'],
 ['a='+a+', b='+b+', c=-'+c,'Read the three signed numbers in order.','Compare each slot against ax² + bx + c.']],'triple']})
 add(4,'Inside the formula',
 'The discriminant is the number under the square root in the quadratic formula. It tells us how many real solutions to expect before we try to calculate them.',
 'D=b^2-4ac','Positive D means two distinct real roots. Zero means one repeated root. Negative D means no real roots. Type DNE when asked for an empty real solution set.',
 'Two branches come from adding and subtracting the square root. When that root is zero, adding or subtracting it gives the same answer.',
 'For b = −3 use (−3)² = 9. A calculator can read −3² without brackets as −9.',
 'Square the signed b in brackets. Calculate 4ac separately, then subtract the entire product.',(n,a,i)=>{
 let c=i===0?1:i===2?5:n-1,d=n*n-4*a*c
 return ['Find the discriminant D. Enter its value.',lit(a)+'x^2-'+n+'x+'+c+'=0',d,['Read the signs of a, b and c.','Put brackets around negative numbers.'],[
 ['a='+a+', b=-'+n+', c='+c,'Read the coefficients in standard form.','The minus in front of the x term belongs to b.'],
 ['D=(-'+n+')^2-4('+a+')('+c+')','Substitute all three values.','The square applies only to b.'],
 ['D='+n*n+'-('+4*a*c+')='+d,'Calculate both products before subtracting.','A negative second product changes subtraction into addition.'],
 ['D'+(d>0?'>':d<0?'<':'=')+'0',d>0?'Expect two real roots.':d<0?'There are no real roots.':'Both branches give the same root.','On a graph this means '+(d>0?'two crossings.':d<0?'no contact with the horizontal axis.':'one touch at the vertex.')]] ]})
 add(4,'Reading a point on a graph',
 'A function turns an input x into an output y. The notation f(x) means the output at x. A point (x, y) records both numbers. From the origin (0, 0), go sideways first and then vertically.',
 'y=f(x),   (x,y)','Positive x goes right and negative x goes left. Positive y goes up and negative y goes down. Plug in the input to find the height.',
 'Think of a street map. The first number locates your street. The second tells how far up or down that street to go.',
 'The point (−2, 3) is left two and up three. Reversing the numbers puts you in a different part of the graph.',
 'Put the entire signed input in brackets. Finish the square before adding the constant.',(n,a,i)=>{
 let x=i?-n:2,b=i?n*n+2:1
 return ['Find the height y at x = '+x+'.','y=x^2-'+b,x*x-b,['Replace x with the signed input.','Use the square of the entire number.'],[
 ['y=('+x+')^2-'+b,'Substitute the input.','The letter x is a space for the input value.'],
 ['y='+x*x+'-'+b+'='+(x*x-b),'Square first, then subtract.','A negative input can still have a positive square.'],
 ['('+x+','+(x*x-b)+')','Pair the input with its height.','Plot it by moving '+Math.abs(x)+(x<0?' left':' right')+' and '+Math.abs(x*x-b)+(x*x-b<0?' down.':' up.')]]]})
 add(4,'Vertex and symmetry line',
 'A parabola is the U-shaped graph of a quadratic. The vertex is its turning point. A vertical line through the vertex divides it into mirror halves.',
 'h=[-b|2a],  k=f(h),  x=h','Find the horizontal position h first. The axis is the line x = h. Substitute h to get k. The vertex is the point (h, k).',
 'Fold the U in half. Both arms line up along a crease. Every point on that crease has the same x coordinate.',
 'If the vertex is (3, −2), the axis is x = 3. The second coordinate is a height.',
 'Negate the signed middle coefficient and divide by twice the leading coefficient.',(n,a)=>{
 let b=-2*a*n,c=a*n*n-3
 return ['Find the axis of symmetry. Enter only its x-value.', 'y='+lit(a)+'x^2'+signed(b)+'x'+signed(c),n,['Locate a and b.','Use the opposite of b over the entire product 2a.'],[
 ['a='+a+', b='+b,'Read the signed coefficients.','Only the square and linear terms determine the fold.'],
 ['h=['+-b+'|2('+a+')]='+n,'Compute −b divided by 2a.','The parentheses keep the sign of a attached.'],
 ['x='+n,'This vertical line is the symmetry axis.','Every point with this x-value lies on the line.'],
 ['k='+a+'('+n+')^2'+signed(b)+'('+n+')'+signed(c)+'=-3','Substitute back for the height. The vertex is ('+n+', −3).','Check that moving one step to either side gives the same height.']]]})
 add(4,'Finding intercepts',
 'An intercept is where the curve meets an axis. The y-axis runs vertically through x = 0. The x-axis runs horizontally through y = 0. At an x-intercept the input solves the quadratic equation.',
 'f(0)=c,   f(x)=0 → x=r','Set x to zero for the y-intercept (0, c). Set y to zero for the x-intercepts (r, 0). Use the formula or undo a square.',
 'A point on the floor has height zero. A point on the upright measuring stick is zero steps sideways.',
 'The constant 5 in y = x² + 5 puts the graph at (0, 5). It does not create a root at 5.',
 'For the x-intercepts make the height zero. Look for both signs when taking a square root.',(n,a,i)=>{
 let h=i?n:0,d=i?3:2
 return ['Find both kinds of intercepts. Enter only the x-values where the curve meets the x-axis.', 'y='+(h?'(x-'+h+')':'x')+'^2-'+d*d,[h-d,h+d].join(','),['Substitute zero for x to find the height at the y-axis.','Now set the height to zero and isolate the square.'],[
 ['f(0)=('+(-h)+')^2-'+d*d+'='+(h*h-d*d),'The y-intercept is (0, '+(h*h-d*d)+').','Only x is set to zero here.'],
 ['(x-'+h+')^2-'+d*d+'=0','Now look for height zero.','Each solution marks an x-intercept.'],
 ['(x-'+h+')^2='+d*d,'Add '+d*d+' to both sides.','The square is now alone.'],
 ['x-'+h+'=±'+d,'Take both square roots.','Both signs square to the same positive value.'],
 ['x='+(h-d)+'  or  x='+(h+d),'Add '+h+' to each branch. Both points have y = 0.','These x-values sit equally far from the symmetry line.']],'list']})
 add(4,'Domain, range and turning points',
 'The domain lists allowed x inputs. The range lists possible y heights. A full quadratic accepts every real x. Its vertex gives a minimum (lowest height) or maximum (highest height).',
 'y=a(x-h)^2+k','If a is positive the curve opens up, so y ≥ k. If a is negative it opens down, so y ≤ k. Both include k. The symbols mean greater than or equal to, and less than or equal to.',
 'Sweep a horizontal line up the page. Every height where it touches the curve belongs to the range. The turning point is the boundary.',
 'In y = −(x − 2)² + 5 the range ends at 5. The number 2 describes the sideways position.',
 'Read the vertical shift outside the square. A negative multiplier makes the vertex the highest point.',(n,a,i)=>{
 let k=i%3===0?-n:n
 return ['Give the domain and range on paper. Enter the '+(a>0?'minimum':'maximum')+' height.', 'y='+mult(a,n)+signed(k),k,['Which value makes the squared bracket zero?','Use the sign out front to decide which way the arms point.'],[
 ['x='+n+',  (x-'+n+')^2=0','Find the input that makes the square zero.','A square cannot get smaller than zero.'],
 ['y='+a+'(0)'+signed(k)+'='+k,'The vertex height is '+k+'.','This is the constant outside the squared term.'],
 ['y'+(a>0?'≥':'≤')+k,'The graph opens '+(a>0?'up. This is a minimum.':'down. This is a maximum.'),'Every other input adds a '+(a>0?'positive':'negative')+' amount to the vertex height.'],
 ['-∞<x<∞','The domain includes every real number.','Any real input can be squared. The infinity signs mean the inputs extend without end.']]]})

 add(4,'Solving from a graph',
 'Solving by graphing means locating the horizontal axis and reading where the curve meets it. The x-values at height zero are your answers. A touch counts once.',
 'y=0 → x=r','Look for crossings or a touch. Read the horizontal scale. Check by substituting each x. If there is no meeting, write DNE for no real roots.',
 'Imagine the horizontal axis is the waterline. Only the places where the curve reaches that waterline solve the equation.',
 'The turning point might be below the axis. Its x coordinate is a root only when its height is zero.',
 'Follow the line y = 0. Read across, using the labelled x ticks.',(n,a,i)=>{
 let h=i%4-1,r=i===3?0:i===4?-1:i?2:1,k=r===-1?a:-a*r*r
 let eq=mult(a,h)+signed(k)
 return ['Read all real roots from the graph.','y='+eq,r===-1?'DNE':r===0?h:[h-r,h+r].join(','),['Trace the horizontal axis from left to right.','Count touches as well as crossings.'],[
 ['y=0','Find the horizontal line through the origin.','All points here have height zero.'],
 [r===-1?'(x'+signed(-h)+')^2=-1':'(x'+signed(-h)+')^2='+r*r,'Check by subtracting the constant and dividing by '+a+'.','The square measures distance from x = '+h+'.'],
 [r<0?'0<1':r===0?'x='+h:'x='+(h-r)+'  or  x='+(h+r),r<0?'A square cannot be negative. The curve misses the axis. Enter DNE.':r===0?'There is one touch at the vertex.':'Read both crossings. Each lies '+r+' units from the symmetry line.',r<0?'No point has zero height.':'Set the bracket to each possible square root.']],'list',{plot:[a,h,k]}]})
 for(const cube of [false,true]){
 add(4,cube?'Quadratics with cube roots':'Quadratics with square roots',
 'A quadratic pattern can hide inside roots. Look for a piece and its square. Call the piece u so you can solve a familiar equation first.',
 cube?'u=~{3}{x}, u^2=(~{3}{x})^2, x=u^3':'u=@{x}, u^2=x, x=u^2',
 cube?'Cube each u to get x. Cube roots can be negative because three negative factors give a negative product.':'Keep only nonnegative u values. Square each survivor to recover x.',
 cube?'A cube with side 2 has volume 8. Taking a cube root reverses cubing. The same arithmetic works for signed numbers.':'A square root is a machine whose output never goes below zero. Reject any temporary answer it cannot produce.',
 cube?'If the cube root is −2 then x is −8. Squaring it would give the wrong sign and size.':'If u = √x is −3, writing x = 9 would hide an impossible negative root.',
 'Check which radical you called u. Undo that root after solving for u.',(n,a,i)=>{
 let b=i%2?1:-1,d=n+b,v=cube?'~{3}{x}':'@{x}',t=cube?'('+v+')^2':'x'
 return ['Solve for all real x.',t+signed(-d)+v+signed(n*b)+'=0',cube?n**3+','+b:i%2?n*n+',1':n*n,['Replace the repeated radical by u.','Find constants with sum '+(-d)+' and product '+n*b+'.'],[
 ['u='+v+',  u^2='+t,'Name the root and its square.','You only need one temporary letter.'],
 ['u^2'+signed(-d)+'u'+signed(n*b)+'=0','Replace both pieces.','Read it as a quadratic whose unknown is u.'],
 ['(u-'+n+')(u'+signed(-b)+')=0','Factor using the sum and product.','Expand the two brackets to check the middle sign.'],
 ['u='+n+'  or  u='+b,'Set each factor equal to zero.','One zero factor makes the whole product zero.'],
 [v+'='+n+((cube||b>0)?'  or  '+v+'='+b:''),cube?'Both signs are allowed for a cube root.':b<0?'Discard the negative value because √x cannot be negative.':'Both values are nonnegative, so keep both.','Restore the original meaning of u before undoing the root.'],
 ['x='+(cube?n**3:n*n)+((cube||b>0)?'  or  x='+b:''),cube?'Cube each side.':'Square each remaining value.','Take the original root of each answer to recover one of the valid u values.']],'list',!cube&&b<0?{reject:'1',rejection:'The negative u fails the principal-root condition. Discard it before squaring.'}:{}]})
 }
 add(3,'Rationalizing the numerator',
 'The numerator is the top of a fraction. When asked to clear its root, focus on that level. A conjugate has the opposite sign between the same two terms.',
 '[@{a}+b|c]*[@{a}-b|@{a}-b]=[a-b^2|c(@{a}-b)]','Multiply both levels by the top’s conjugate. The two mixed products vanish. Check that the top contains no root.',
 'A pair of opposite middle terms adds to zero. The extra root moves downstairs. Leave it there when the instruction targets the numerator.',
 'Using the conjugate of the bottom would target the other side. Underline the word numerator before starting.',
 'Find the opposite middle sign. Multiply the entire bottom by that new bracket too.',(n,a,i)=>{
 let d=[3,7,5,11,13,17,19,23][i],b=i?2:1,r=d-b*b
 return ['Rationalize the top. Enter an exact fraction with no root in the numerator.','[@{'+d+'}+'+b+'|'+n+']',r+'/('+n+'(sqrt('+d+')-'+b+'))',['Change only the sign between the two top terms.','Multiply by that new bracket over itself.'],[
 ['[@{'+d+'}+'+b+'|'+n+']*[@{'+d+'}-'+b+'|@{'+d+'}-'+b+']','Use the top conjugate.','Its ratio to itself equals one.'],
 ['['+d+'-'+b+'^2|'+n+'(@{'+d+'}-'+b+')]','Apply the difference of squares on top.','The opposite cross terms cancel.'],
 ['['+r+'|'+n+'(@{'+d+'}-'+b+')]','Subtract on top. Keep the bottom bracket together.','Only the bottom may now contain a radical.']],'numerator']})
 add(3,'Dividing radicals',
 'A fraction of square roots can be combined under one root when the bottom is positive. Reduce the numbers inside before taking the root.',
 '[@{a}|@{b}]=@{[a|b]}, b>0','Divide the numbers outside separately. For matching indices, divide inside and extract squares. Clear any root left below.',
 'If a rectangle side scales by a factor of three, its square scales by nine. Taking the root of a ratio reverses that scaling.',
 '√18 divided by √2 gives √9, not √16. Keep the division sign when you bring the two radicands together.',
 'Divide the outside factors, then form the inside quotient.',(n,a,i)=>{
 let k=i?2:1,b=i?3:2
 return ['Divide. Give the exact value.','['+(i?'6':'')+'@{'+b*n*n*k+'}|'+(i?'3':'')+'@{'+b+'}]',i?2*n+'sqrt(2)':n,['Group the outside coefficients.','Look for the largest square in the ratio of radicands.'],[
 [(i?'[6|3]':'1')+'*@{['+b*n*n*k+'|'+b+']}','Combine the roots under a single bar.','The two indices match. The denominator is positive.'],
 [(i?'2':'')+'@{'+n*n*k+'}','Reduce each division.','Divide the radicands by '+b+'.'],
 [i?2*n+'@{2}':String(n),'Extract the square factor '+n*n+'.','Take out one '+n+' and multiply by the outside coefficient.']]]})
 add(1,'Clearing fractions with the LCD',
 'An equation with several fractional terms needs a common multiplier. The lowest common denominator (LCD) is the smallest product that clears every bar.',
 '[a|x]+b=c → a+bx=cx, x≠0','Write restrictions. Multiply every term on each side by the LCD, including the whole numbers. Solve and check the original.',
 'Think about paying in cents. All amounts in the equality must change units together.',
 'In 2/x + 1 = 4 the 1 also becomes x after multiplying by x. Leaving it alone changes the answer.',
 'Write the LCD beside each term before cancelling anything.',(n,a,i)=>{
 let b=i?2:1,d=n*b+1
 return ['Solve for x. Show restrictions on paper.','['+d+'|x]+1=['+1+'|x]+'+(b+1),n,['Exclude zero.','Multiply all four terms by x.'],[
 ['x≠0','Both denominators are x.','Zero would make division undefined.'],
 ['x*['+d+'|x]+x= x*[1|x]+'+(b+1)+'x','Multiply every term by x.','There are four products, two on each side.'],
 [d+'+x=1+'+(b+1)+'x','Cancel x in each fraction.','The whole numbers keep their new x.'],
 [d+'-1='+b+'x','Subtract x and 1 on both sides.','Collect terms of the same kind.'],
 ['x='+n,'Divide both sides by '+b+'.','The value is allowed because it is nonzero.'],
 ['['+d+'|'+n+']+1=[1|'+n+']+'+(b+1),'Check the result. Both sides equal '+(b+1)+' plus 1/'+n+'.','The left numerator is '+b+' groups of '+n+' plus one.']],'list']})
 add(5,'Multiplying and dividing fractions',
 'Multiplication finds a fraction of an amount. Division asks how many portions fit. The reciprocal of a nonzero fraction swaps the top and bottom.',
 '[a|b]÷[c|d]=[a|b]*[d|c]=[ad|bc]','Multiply straight across. To divide, invert just the second fraction first. Reduce by dividing top and bottom by the same factor.',
 'How many quarters fit in one half? Two. Dividing by a quarter counts four portions per whole.',
 'The reciprocal of 2/3 is 3/2. Turning both fractions upside down changes the first amount.',
 'Keep the first amount untouched. Check whether the sign means multiply or divide.',(n,a,i)=>[
 'Calculate exactly.',i?'[2|'+n+']÷[3|'+(n+1)+']':'[1|2]*[2|3]',i?2*(n+1)+'/'+3*n:'1/3',['Look for a division symbol between fractions.','Multiply the two top numbers and the two bottom numbers separately.'],i?[
 ['[2|'+n+']*['+(n+1)+'|3]','Flip the second fraction and switch to multiplication.','A number times its reciprocal is one.'],
 ['[2*'+(n+1)+'|'+n+'*3]','Multiply straight across.','Keep both numerator factors upstairs.'],
 ['['+2*(n+1)+'|'+3*n+']','Calculate both products. Reduce any shared factors.','Check by multiplying your result by the original divisor.']]:
 [['[1*2|2*3]','Multiply the numerators together and the denominators together.','You want half of two thirds.'],['[2|6]=[1|3]','Divide both levels by 2.','Two sixths fill one third.']]])
 add(4,'Building a perfect square',
 'A perfect square trinomial is a three-term expression made by multiplying a bracket by itself. Finding the missing constant is the key to completing the square.',
 '(x+p)^2=x^2+2px+p^2','The middle coefficient counts two identical cross products. Halve that coefficient and square the result to get the missing corner.',
 'Make an x by x square. Share the extra x strips equally between the top and the right. A small square is missing where they meet.',
 'For x² − 8x the half is −4, but the missing number is positive 16. It is the area of the corner.',
 'Divide the middle coefficient by two, then square the signed result.',(n,a,i)=>{
 let b=i?-n:n
 return ['Find the missing constant that makes a perfect square.','x^2'+signed(2*b)+'x+?',b*b,['Count the two equal cross terms.','The missing number is the square of one half of the middle coefficient.'],[
 ['p=['+2*b+'|2]='+b,'Divide the middle coefficient by two.','Each cross product contributes '+b+'x.'],
 ['p^2=('+b+')^2='+b*b,'Square the signed half.','The square of a negative number is positive.'],
 ['x^2'+signed(2*b)+'x+'+b*b+'=(x'+signed(b)+')^2','Write the completed bracket.','Expand the two copies to check all three terms.']]]})
 add(1,'Multiplying rational expressions',
 'A rational expression is a fraction built from polynomial terms. Multiplication works just as it does for number fractions. Factoring reveals whole pieces that can cancel.',
 '[a|b]*[c|d]=[ac|bd]','Exclude each original denominator zero. Factor before multiplying. Cancel whole factors above and below.',
 'Line up both fractions along a single long bar. You can divide both rows by the same nonzero piece even if those pieces came from different fractions.',
 'In (x + 2)/x you cannot cross out x. The top is a sum. You need a whole matching multiplier.',
 'Check each original bottom. Split the difference of squares before looking for matching brackets.',(n,a,i)=>{
 let b=n+1
 return ['Enter the reduced expression and all excluded values.','[x^2-'+n*n+'|x+'+b+']*['+b+'|x-'+n+']',b+'(x+'+n+')/(x+'+b+')',['Record the zero of each denominator.','The numerator is a difference of squares.'],[
 ['x≠-'+b+', '+n,'Set each bottom equal to zero and exclude those inputs.','Both original fractions need a nonzero denominator.'],
 ['[('+ 'x-'+n+')(x+'+n+')*'+b+'|(x+'+b+')(x-'+n+')]','Factor the top and multiply across.','The two middle terms cancel when you expand the square difference.'],
 ['['+b+'(x+'+n+')|x+'+b+']','Cancel the common factor x − '+n+'. Keep both restrictions.','The factor divided by itself is one for every allowed x.']],'expr',{excluded:-b+','+n}]})
}

