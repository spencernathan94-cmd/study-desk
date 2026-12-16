import {variants} from './supplement.js'
// Variants 0,1 introduce each method, 2 is the lesson check, 3,4,7 are practice, 5 and 6 supply the two mock forms.
export const modules=[
 ['Factoring','Break expressions into pieces you can multiply.','2 * (-3)','-6','One negative makes the product negative. Two groups of −3 add to −6.'],
 ['Rational expressions','Work with fractions that contain letters.','[1|2]+[1|4]','3/4','One half fills two quarters. Count two quarters plus one more, keeping the size of each piece.'],
 ['Exponents','Read powers, including negative and fractional ones.','3^2','9','The little 2 counts copies of 3 in a product. Multiply 3 by 3.'],
 ['Radicals','Simplify roots and solve equations that contain them.','@{36}','6','A square root asks for the nonnegative side of a square. Six times six makes 36.'],
 ['Quadratic equations','Find solutions and see what they mean on a graph.','x+5=2','-3','Subtract 5 from both sides. The left becomes x, and 2 minus 5 gives −3.']
]
export const videos=[
 ['9MUDAr1PnlE','Factoring Trinomials & Polynomials, Basic Introduction - Algebra','Watch how the two numbers in the brackets create the middle term.'],
 ['1fR_9ke5-n8','Solving Rational Equations','Follow the common denominator as it multiplies every term.'],
 ['-zUmvpkhvW8','Math Antics - Intro To Exponents (aka Indices)','Focus on the difference between the base and the raised number.'],
 ['wSBxW7LW3DA','How To Simplify Square Roots','Look for the square hiding inside a larger number.'],
 ['IlNAJl36-10','How To Solve Quadratic Equations Using The Quadratic Formula','Follow the signs when replacing a, b and c.'],
 ['0gicD4STzpg','Solving Radical Equations','Pause after the radical is isolated. Predict the next line before squaring.'],
 ['prx_Bf2hakw','How to Solve By Completing the Square (NancyPi)','Look for the number added to both sides to build a square.'],
 ['U7AXF75rC00','Simplifying Radicals','Watch for groups of two or three identical variable factors.']
]
export const lessons=[]
function teach(m,title,goal,rule,note,plain,mistake,miss,make){
  lessons.push({id:lessons.length,m,title,goal,rule,note,plain,mistake,miss,make})
}
const step=(math,why,alt)=>({math,why,alt})
const prob=(type,ask,math,answer,hints,steps,extra={})=>({type,ask,math,answer:String(answer),hints,steps,...extra})
const sign=n=>n<0?String(n):'+'+n
const coef=n=>n===1?'':n===-1?'-':n
const term=(n,x='x')=>n?(n>0?'+':'')+coef(n)+x:''
const series=i=>[2,4,3,5,6,7,8,11][i]
const frac=(a,b)=>'['+a+'|'+b+']'
const root=a=>'@{'+a+'}'
const factor='Factor completely. Enter a product of integer factors.'
const solve='Find all real solutions for x. Enter exact values.'
const exclude='Give the reduced expression and all excluded x-values.'
teach(0,'Finding common factors',
'A factor is a piece you multiply by another piece. We’ll pull out what every term shares so a long expression becomes a shorter product. A term is a chunk separated by + or −. The letter x stands for a number. Writing 2x means 2 times x.',
'ab+ac=a(b+c)','Divide every term by the same shared factor. The leftovers go inside the brackets.',
'Think of packing identical bags. If there are 6 apples and 9 pears, you can fill 3 bags with 2 apples and 3 pears each. The number of bags sits outside.',
'6x + 9 becomes 3(2x + 3). Writing 3(2x + 9) would put 27 back at the end. Multiply back to catch it.',
'Multiply the outside piece into each term. Do both original terms come back?',i=>{
 let a=series(i),b=i?2:1,c=i?3:2,e=i?'x':'',u=i?'x^2':'x',g=a+e
 return prob('factor',factor,a*b+u+'+'+a*c+e,g+'('+coef(b)+'x+'+c+')',
 ['Circle the biggest whole number dividing both coefficients. A coefficient is the number multiplying a letter.',i?'Both terms contain x. Take one copy out along with the number.':'The second term has no x. Only take a number outside.'],[
 step(a*b+u+'='+g+'*'+coef(b)+'x','Start with the first term. '+(i?'The raised 2 means x times x. Separate one x.':'Split the number from the letter.'),'Read adjacent pieces as multiplication. '+g+' groups of '+coef(b)+'x make this term.'),
 step(a*c+e+'='+g+'*'+c,'Split the second term using the same factor.','Divide '+a*c+e+' by '+g+' to count what remains.'),
 step(g+'('+coef(b)+'x+'+c+')','Write the common piece once. Add the two leftovers inside.','Distribute the outside piece to check both products. This reverses factoring.')])
})
teach(0,'Difference of squares',
'Recognize a subtraction of two squares. A square is a number or expression multiplied by itself. Spotting it helps you split a fraction into factors.',
'a^2-b^2=(a-b)(a+b)','Use the same pair twice, once with a minus and once with a plus.',
'Picture a square with a smaller corner cut out. Move the strip beside the cut to the bottom. The two new side lengths are the sum and the difference.',
'The product (x + 3)(x − 3) ends in −9. A sum like x² + 9 has no real linear factors because it stays positive. Check the sign between the squares first.',
'Look at the first and last products. The middle terms should cancel.',i=>{
 let a=i?[1,3,2,4,3,5,2,5][i]:1,b=[3,5,7,3,8,6,9,3][i],x=coef(a)+'x'
 return prob('factor',factor,coef(a*a)+'x^2-'+b*b,'('+x+'-'+b+')('+x+'+'+b+')',
 ['Find the two matching factors of each square.','Make two brackets with opposite signs.'],[
 step('('+x+')^2-'+b+'^2','Rewrite each term as something squared.','The first piece times itself produces the coefficient and two copies of x.'),
 step('('+x+'-'+b+')('+x+'+'+b+')','Place the two bases in both brackets. Reverse the sign in just one.','The cross products are '+a*b+'x and −'+a*b+'x. Together they contribute zero.')])
})
teach(0,'Factoring trinomials',
'A trinomial has three terms. We want two brackets that recreate all three. In ax² + bx + c, the numbers a, b and c include their signs.',
'pq=ac,   p+q=b','Split the middle term using p and q. Group pairs and pull out matching factors.',
'Build a rectangle with four smaller regions. Two corners give the square and the constant. The other two regions share the middle term. Their combined size must match it.',
'For x² + 7x + 12, the pair 2 and 6 multiplies to 12 but adds to 8. Test both clues.',
'Check the two cross products, including their signs. Their sum must give the middle term.',i=>{
 let a=i?2:1,b=series(i),c=[3,-3,1,-3,5,-5,3,-7][i],p=a*b,d=p+c,k=b*c
 return prob('factor',factor,coef(a)+'x^2'+term(d)+sign(k),'('+a+'x'+sign(c)+')(x+'+b+')',
 ['Multiply the leading coefficient by the signed constant.','List factor pairs for '+a*k+' and test which pair adds to '+d+'.'],[
 step(p+'*('+c+')='+a*k+',  '+p+sign(c)+'='+d,'Find a pair with the required product and sum.','Testing pairs in order avoids guessing. A negative product needs opposite signs.'),
 step(coef(a)+'x^2+'+p+'x'+term(c)+sign(k),'Split the middle term. The total has stayed the same.','Add the two x coefficients to recover '+d+'.'),
 step(coef(a)+'x(x+'+b+')'+term(c,'(x+'+b+')'),'Factor each pair separately. Take the sign of the third term with it.','Expand the right group alone. Its constant must be '+k+'.'),
 step('('+coef(a)+'x'+sign(c)+')(x+'+b+')','Pull out the entire matching bracket.','Cover the matching brackets with your finger. The uncovered pieces make the other factor.')])
})
teach(0,'Sum and difference of cubes',
'A cube uses the same factor three times. Two cubes can be added or subtracted and still split into a short bracket and a longer one.',
'a^3±b^3=(a±b)(a^2∓ab+b^2)','Keep the original sign in the short bracket, swap it in the middle of the long one, and finish with plus.',
'Imagine multiplying the short bracket back in. Each mixed term appears twice with opposite signs, leaving only the two cubes.',
'Using x² + 2x + 4 after x + 2 makes extra middle terms. For a sum the middle sign inside the long bracket must be negative.',
'Cube each base to check it. Then check the same, opposite, positive sign pattern.',i=>{
 let a=[1,2,1,3,1,2,3,2][i],b=[2,-3,4,2,-5,5,-4,-7][i],x=coef(a)+'x',r='('+x+sign(b)+')',t=coef(a*a)+'x^2'+term(-a*b)+'+'+b*b
 return prob('factor',factor,coef(a**3)+'x^3'+sign(b**3),r+'('+t+')',
 ['Which number used three times makes the constant?','Keep the sign in the first bracket. Reverse it for the product of the bases.'],[
 step('('+x+')^3'+(b<0?'-':'+')+Math.abs(b)+'^3','Write both terms as cubes with the sign between them.','Multiply each base by itself twice more to recover the original.'),
 step(r,'Build the short factor using the original sign.','This factor vanishes exactly when the two signed cubes sum to zero.'),
 step(r+'('+t+')','Square each base and put their product with the opposite sign between them.','The product of the final two constants is '+b**3+'. Check that the mixed terms cancel.')])
})
teach(1,'Restrictions and cancellation',
'A rational expression is a fraction of polynomials, sums of terms like 2x² and 5. The denominator is the bottom. Any input making it zero is excluded from the domain, the set of allowed inputs.',
'[AB|AC]=[B|C],  A≠0, C≠0','Write restrictions first. Cancel only whole factors of the numerator (top) and denominator.',
'Think of a cancelled factor as a removable label. The simplified expression looks continuous, but the original graph can still have a missing point called a hole. An uncancelled zero downstairs can leave a vertical asymptote.',
'In (x + 4)/x the x is only one term on top. At x = 2 the value is 3. Crossing out both x’s would give a different answer.',
'Factor the whole top. If two factors point in opposite directions, pull out a minus sign first.',i=>{
 let b=i===5?9:series(i),rev=[1,3,5].includes(i),d=rev?b+'-x':'x-'+b
 return prob('expr',exclude,frac('x^2-'+b*b,d),rev?'-x-'+b:'x+'+b,
 ['Set the original bottom equal to zero. Save that input in the exclusions box.','Use a difference of squares. Compare the order of the terms in the bottom factor.'],[
 step('x≠'+b,'Rule out the input that would make the bottom zero.','Division by zero stays undefined even if that factor disappears later.'),
 step(frac('(x-'+b+')(x+'+b+')',d),'Factor the difference of squares on top.','The two cross products have opposite signs.'),
 ...(rev?[step(d+'=-(x-'+b+')','Reverse the order by extracting −1.','Try x = 0. The left gives '+b+' and the right gives the negative of −'+b+'.')]:[]),
 step((rev?'-':'')+'(x+'+b+'), x≠'+b,'Divide both parts by the nonzero shared bracket. Keep the original restriction.','The shared part divided by itself is 1 at every allowed input.')],{excluded:''+b})
})
teach(1,'Multiplying and dividing fractions',
'Multiplication joins tops and bottoms. For division we need the reciprocal, the fraction with its top and bottom switched. This lets us use the same cancellation method.',
'[a|b]÷[c|d]=[a|b]*[d|c]','Keep the first fraction. Flip only the divisor. Its numerator must also be nonzero.',
'How many halves fit into three? Six. Dividing by one half has the same effect as multiplying by two. The switch works because a nonzero number times its reciprocal equals one.',
'Flipping both fractions changes the question. Mark the fraction after the division sign before moving anything.',
'Did you keep the first fraction in place? Check which factors end up on opposite sides of the bar.',i=>{
 let a=i===5?10:series(i),b=a+1,c=a-1,t='x+'+b,d='x-'+c
 return prob('expr',exclude,i?frac(a+'x',t)+'÷'+frac('x',d):frac('2','x')+'*'+frac('x','3'),i?a+'(x-'+c+')/(x+'+b+')':'2/3',
 ['List zeros of all original bottoms.' ,i?'The second fraction itself cannot be zero. Turn division into multiplication.':'Put both tops together, then both bottoms.'],i?[
 step('x≠-'+b+', '+c+', 0','Exclude both bottom zeros and the value making the divisor zero.','The divisor is sitting under one large division bar. A zero there is forbidden too.'),
 step(frac(a+'x',t)+'*'+frac(d,'x'),'Invert only the second fraction.','Multiplying the original divisor by its flip would give one.'),
 step(frac(a+'x('+d+')','x('+t+')'),'Multiply the numerators and denominators, keeping brackets.','Draw a single bar across both fractions.'),
 step(frac(a+'('+d+')',t),'Divide top and bottom by x. Retain all three restrictions.','The bracket containing x and a sum stays together.')]:
 [step('x≠0','The original denominator x must be nonzero.','Even though x will disappear, x = 0 would ask you to divide by zero.'),
 step('[2x|3x]','Multiply across both levels.','The two separate bars become one long bar.'),
 step('[2|3]','Divide both parts by x.','The common factor acts like a copy of one.')],{excluded:i?[-b,c,0].join(','):'0'})
})
teach(1,'Finding the common denominator',
'The lowest common denominator (LCD) is the smallest common multiple of the bottoms. We need matching piece sizes before adding fractions.',
'x^2, x(x+1) → x^2(x+1)','Factor each bottom. Use the highest number of copies needed for each factor.',
'Make a shopping list for two recipes, cooking just one of them. If one needs two eggs and the other needs three, having three is enough for either.',
'For x and x², using x³ works but repeats a factor you already have. Divide your LCD by each bottom to check.',
'Check that both original bottoms divide your LCD evenly and that no factor is counted twice unnecessarily.',i=>{
 let a=i===5?2:series(i),t='x+'+a,b='x-'+a
 return prob('expr','Enter the lowest common denominator, with positive leading coefficient.',i?frac(1,'('+t+')^2')+',  '+frac(1,'x^2-'+a*a):'[1|x],  [1|2x]',i?'('+t+')^2('+b+')':'2x',
 ['Ignore the tops for this question.','Break each bottom into factors and compare the counts.'],i?[
 step('x^2-'+a*a+'=('+t+')('+b+')','Split the second denominator using the difference of squares.','Multiply the two brackets to see why there is no x term.'),
 step('('+t+')^2=('+t+')('+t+')','Count two copies in the first denominator.','The lone copy from the second bottom is already covered.'),
 step('('+t+')^2('+b+')','Include the remaining distinct factor once.','Divide by either bottom. Only a single bracket remains in either case.')]:
 [step('2x=2*x','List the factors in the longer bottom.','It contains both a 2 and an x.'),step('2x','One copy of x already covers the first bottom.','Divide by x to get 2, or by 2x to get 1.')])
})
teach(1,'Adding and subtracting fractions',
'Make the denominators match so you can count pieces together. A subtraction acts on the entire next numerator.',
'[a|d]-[b|d]=[a-b|d]','Multiply each fraction by its missing factor over itself. Keep the LCD while combining the tops.',
'The bottom names the unit. Three fifths minus one fifth leaves two fifths. The size of a fifth never changes.',
'Subtracting (x − 4) gives −x + 4. Check by multiplying everything in the bracket by −1.',
'Recheck the sign on the last number. Subtraction reaches every term in the second top.',i=>{
 let a=series(i),t='x+'+a,b='x-'+a,d='x^2-'+a*a
 return prob('expr',i?exclude:'Add. Give the exact value.',i?frac(2,b)+'-'+frac(1,t):'[1|3]+[1|6]',i?'(x+'+3*a+')/('+d+')':'1/2',
 ['Find one denominator that both bottoms divide.','Multiply each top by the factor missing from its bottom.'],i?[
 step('x≠'+a+', -'+a,'Record each forbidden value.','Both of the original bottoms must survive division.'),
 step(frac('2('+t+')-('+b+')','('+b+')('+t+')'),'Use both brackets as the LCD and supply the missing factors above.','Each fraction has been multiplied by a carefully chosen form of one.'),
 step(frac('2x+'+2*a+'-x+'+a,d),'Distribute the 2 and the minus. Multiply the bottom brackets.','Think of subtracting a debt. The negative constant becomes positive.'),
 step(frac('x+'+3*a,d),'Collect like terms. Neither bottom factor cancels.','Compare the constant upstairs with the constants in the two bottom factors.')]:
 [step('[2|6]+[1|6]','Double both parts of one third to make sixths.','Two smaller pieces fill the same amount.'),step('[3|6]=[1|2]','Add the tops, then divide both parts by 3.','Three of six equal pieces fill half.')],i?{excluded:a+',-'+a,wrong:'(x+'+a+')/('+d+')',diagnosis:'The minus needs to change both signs in the second bracket. Try distributing −1 first.'}:{})
})
teach(1,'Fractions inside fractions',
'A complex fraction has another fraction above or below its main bar. Clear the small bars to see what is being divided.',
'[[a|x]|1-[b|x]]=[a|x-b]','Multiply the entire top and bottom by the inner LCD. The original bottom must also stay nonzero.',
'Imagine changing dollars into cents on both sides of a ratio. Both amounts grow by the same factor, so their comparison stays the same.',
'Multiplying 1 − 3/x by x gives x − 3. Leaving the 1 unchanged misses a term.',
'Check the whole bottom as well as each small denominator. Multiply every term by the LCD.',i=>{
 let a=i===5?9:series(i),b=a+2
 return prob('expr',i?exclude:'Evaluate this fraction.',i?frac('1+'+frac(a,'x'),'1-'+frac(b,'x')):'[[1|2]|[3|4]]',i?'(x+'+a+')/(x-'+b+')':'2/3',
 ['Find the longest fraction bar.','Choose a multiplier that clears all small bars.'],i?[
 step('x≠0, 1-'+frac(b,'x')+'≠0','The small denominators and the entire lower expression must be nonzero.','The lower expression is zero when its fraction equals one, so also exclude '+b+'.'),
 step(frac('x(1+'+frac(a,'x')+')','x(1-'+frac(b,'x')+')'),'Multiply top and bottom by x.','That is multiplication by x over x, which is one here.'),
 step(frac('x+'+a,'x-'+b),'Distribute x into all four terms.','Each whole 1 turns into x. The small bars disappear.')]:
 [step('[[1|2]*4|[3|4]*4]','Multiply both levels by 4.','Four is divisible by both small denominators.'),step('[2|3]','Evaluate the two products separately.','Two quarters divided by three quarters gives the ratio 2 to 3.')],i?{excluded:'0,'+b}:{})
})
teach(1,'Solving rational equations',
'An equation asks which values make both sides equal. Remove the fractions without losing track of forbidden inputs. An extraneous solution is a candidate that fails in the original.',
'[a|b]=[c|d] → ad=bc','Exclude zeros first. Multiply every term by the LCD. Cross multiplication works for one fraction on each side.',
'Imagine a balance. Multiply the weight on each side by the same nonzero number. The balance still tells you which sides were equal.',
'If clearing fractions gives x = 3 but the original has 1/(x − 3), reject 3. Substitution would require division by zero.',
'Check every product after clearing denominators. Substitute your candidate into the original equation.',i=>{
 let a=series(i),b=a+2,bad=i===4
 return prob('list',solve,i?frac('x^2-'+a*a,'x-'+a)+'='+(bad?2*a:a+b):'[6|x]=3',i?bad?'DNE':b:2,
 ['List the values that make any denominator zero.','Try factoring the top before clearing the bottom.'],i?[
 step('x≠'+a,'Set the original bottom to zero and exclude that value.','Write this on the margin so cancellation cannot erase it.'),
 step(frac('(x-'+a+')(x+'+a+')','x-'+a)+'='+(bad?2*a:a+b),'Factor the top as a difference of squares.','The cross terms cancel when you expand.'),
 step('x+'+a+'='+(bad?2*a:a+b),'Divide out the shared bracket on the allowed domain.','Clearing the denominator first gives the same equation after removing the forbidden factor.'),
 step('x='+(bad?a:b),'Subtract '+a+' from both sides to find a candidate.','Undo the addition with the same subtraction on each side.'),
 bad?step(a+'-'+a+'=0','The original bottom vanishes. There is no solution. Enter DNE.','The simplified expression filled a hole which never belonged to the original.'):step(frac(b*b+'-'+a*a,b+'-'+a)+'='+(a+b),'Check in the original. Both sides agree.','The denominator is nonzero, so the cancellation was valid.')]:
 [step('x≠0, 6=3x','Exclude zero. Multiply both sides by x.','The x below 6 cancels with the new x above it.'),step('x=2','Divide both sides by 3.','Split 6 into three equal groups.'),step('[6|2]=3','Put the value back.','The two sides have the same value.')],{reject:i?''+a:'0',rejection:'One candidate makes the original bottom zero. Cross it out, then check any others.'})
})


teach(2,'Multiplying and dividing powers',
'An exponent is a raised number that counts copies of a base. Count matching factors without writing them all out.',
'[x^a*x^b|x^c]=x^{a+b-c}','Add exponents when multiplying the same base. Subtract when dividing. Multiply the exponents in a power of a power.',
'Joining a chain of two links and a chain of three links gives five. Three bags of two links gives six.',
'x² + x³ cannot become x⁵. Look for multiplication before adding powers.',
'Count the copies above the bar, then remove those below.',i=>{
 let a=series(i),b=a+2
 return prob('positive','Simplify with positive powers. Assume x ≠ 0.',i?frac('(x^'+a+')^2*x^3','x^'+b):'x^2*x^3','x^'+(i?a+1:5),['Identify the repeated base.','An outer power repeats the entire bracket.'],i?[
 step('(x^'+a+')^2=x^{'+2*a+'}','Two groups of '+a+' copies give '+2*a+'.','Write the same bracket twice and add their exponents.'),
 step(frac('x^{'+(2*a+3)+'}','x^'+b),'Add three more copies in the numerator.','Every factor is still x.'),
 step('x^{'+(2*a+3)+'-'+b+'}=x^'+(a+1),'Subtract the copies downstairs.','Pair each x below the bar with one above.')]:
 [step('(x*x)(x*x*x)','Expand each power into repeated factors.','Count only the x’s.'),step('x^5','Five matching factors make a fifth power.','The new exponent is 2 + 3.')])
})
teach(2,'Zero and negative powers',
'A negative exponent takes a reciprocal. It tells us where a factor belongs. A nonzero base to the power zero is 1.',
'x^{-n}=[1|x^n],   x^0=1','Move a negative power across the fraction bar. Respect brackets around the base.',
'Walk down from 2³ = 8. Each step divides by 2, giving 4, 2, 1, then one half. Negative powers continue that pattern.',
'−5⁰ is −1, while (−5)⁰ is 1. Only the second base includes the minus. A sum raised to −1 stays together under 1.',
'Check which pieces belong to the base. Flip the entire base before you raise it.',i=>{
 let a=i===5?9:series(i), b=i===4?3:2
 return prob('positive',i?'Simplify with positive exponents. Assume x ≠ 0.':'Evaluate exactly.',i?'(-'+a+')^0*('+a+'x^{-1})^{-'+b+'}':'2^{-2}',i?'x^'+b+'/'+a**b:'1/4',
 ['Start with any zero power.','Replace an inner negative exponent first.'],i?[
 step('1*('+frac(a,'x')+')^{-'+b+'}','The first bracket becomes one. Replace x⁻¹ by its reciprocal.','The minus is inside the bracket raised to zero.'),
 step('('+frac('x',a)+')^'+b,'Invert the whole fraction and make the exponent positive.','Swapping the numerator and denominator gives the reciprocal.'),
 step(frac('x^'+b,a**b),'Raise both levels to the power.','Multiply '+b+' copies of the fraction.')]:
 [step('[1|2^2]','Move the factor under 1 and reverse the exponent sign.','Divide 1 by 2 twice.'),step('[1|4]','Compute the power below.','The result is still positive.')])
})
teach(2,'Fractional exponents',
'A root undoes repeated multiplication. The bottom of a fractional exponent gives the root index, the number of matching factors to look for.',
'a^{[m|n]}=(~{n}{a})^m','Reduce the fraction first. Even roots need nonnegative inputs for real answers. Odd roots can take negative inputs.',
'The power 1/3 asks which number was used three times. In 8^(2/3), find that number first, then multiply it by itself. A decimal power like 0.4 means 4/10 or 2/5.',
'A minus outside stays outside. (−8)^(1/3) has a negative base and gives −2. An even root of a negative has no real value.',
'Use the bottom number for the root. For a negative power remember the reciprocal.',i=>{
 let a=series(i),n=i===3||i===5?4:3,k=a**n,neg=i&&i!==4
 return prob('number','Evaluate exactly.',k+'^{'+(neg?'-':'')+frac(2,n)+'}',(neg?'1/':'')+a*a,['Read the denominator as the root index.','Try writing the base as a perfect '+(n===4?'fourth power.':'cube.')],[
 step('~{'+n+'}{'+k+'}='+a,'Find the number used '+n+' times to make '+k+'.','Verify by raising '+a+' to '+n+'.'),
 step(a+'^2='+a*a,'Apply the numerator of the power.','Square the smaller base. For this positive input you could also square first.'),
 ...(neg?[step(frac(1,a*a),'The original power was negative. Take the reciprocal.','The positive power and this answer multiply to one.')]:[])])
})
teach(3,'Simplifying roots',
'The radical sign √ asks for a root. The quantity under its bar is the radicand. Pull complete groups outside so matching roots are easier to see.',
 '@{a^2*b}=a@{b},   a≥0, b≥0','Find the largest perfect square factor. For cube roots find groups of three. Reduce a root’s index by reducing its fractional power.',
'Match socks in pairs. Each pair contributes one factor outside a square root. A leftover stays inside. A sixth root of 2³ uses 3/6 = 1/2, so it becomes √2.',
'√(9 + 16) is √25 = 5. Splitting across the plus would give 7. You can split over a product of nonnegative factors.',
'Try dividing the radicand by 4, 9, 16 or 25. A complete pair leaves one factor outside.',i=>{
 let a=i===5?10:series(i),b=[2,3,5,2,7,3,5,2][i],v=a*a*b
 return prob('number','Simplify on paper. Enter the exact value using sqrt().',root(v),a+'sqrt('+b+')',['Find a square dividing the number under the bar.','Try the square of '+a+'.'],[
 step(root(a*a+'*'+b),'Split into a square and what remains.','Multiply the two numbers to check the original.'),
 step(root(a*a)+'*'+root(b),'Both pieces are nonnegative, so split the root of the product.','Squaring this product gives the original radicand.'),
 step(a+root(b),'Evaluate the perfect square root.','A standalone radical asks for the nonnegative value. No ± here.')])
})
teach(3,'Combining like radicals',
'Lengths often contain roots. To add or subtract them, simplify until you see identical roots. These are called like radicals.',
'a@{n}+b@{n}=(a+b)@{n}','Match both index and radicand. Combine only the outside coefficients.',
'Each √2 can stand for one diagonal of a unit square. Three diagonals end to end give three copies of the same length.',
'√2 + √3 cannot become √5. Squaring the sum produces an extra cross term.',
'Reduce each root separately. Keep the same root when combining its coefficients.',i=>{
 let a=series(i),b=i===4?5:3,t=i===5
 return prob('number',t?'A right triangle has the legs shown. Find its exact perimeter. Show the missing side on paper.':'Combine like radicals on paper. Enter the exact value.',t?'3@{2}, 4@{2}':i?root(a*a*b)+'+2'+root(4*b)+'-'+root(b):'2@{3}+@{3}',t?'12sqrt(2)':(i?a+3:3)+'sqrt('+b+')',['Simplify each length.',t?'The longest side squared equals the sum of the two leg squares.':'Find a square factor. Count copies of the same root.'],t?[
 step('c^2=(3@{2})^2+(4@{2})^2','Use the Pythagorean theorem. The hypotenuse c is opposite the right angle.','The two leg squares together have the same area as the largest square.'),
 step('c^2=18+32=50','Square the outside numbers and the roots.','The square of √2 contributes a factor of 2 each time.'),
 step('c=@{50}=5@{2}','Use the positive length and pull out √25.','Lengths cannot be negative.'),
 step('(3+4+5)@{2}=12@{2}','Perimeter adds all sides.','Count twelve copies of the same diagonal.')]:[
 ...(i?[step(a+root(b)+'+2*2'+root(b)+'-'+root(b),'Extract the squares '+a*a+' and 4. Keep the original multiplier 2.','That 2 multiplies what comes out of the second radical.')]:[]),
 step((i?'('+a+'+4-1)':'(2+1)')+root(b),'Factor out the shared root. A lone root counts once.','Temporarily call the root a single letter.'),
 step((i?a+3:3)+root(b),'Do the arithmetic outside the radical.','The unit of length stays the same.')])
})
teach(3,'Multiplying radicals',
'Multiplication can join different numbers under one root bar when the indices match. Brackets still follow the distributive rule.',
 '@{a}*@{b}=@{ab},  a,b≥0','Multiply outside numbers together and inside numbers together. For different indices use fractional powers with a common denominator.',
'A rectangle with sides √2 and √8 has area √16 or 4. If a side has two pieces, add the two smaller areas.',
'(1 + √3)² includes two copies of √3 from the cross products. Expand both brackets before simplifying.',
'Multiply the outside radical into each term. A root times itself gives its radicand.',i=>{
 let a=i===5?9:series(i),b=[2,3,5,2,7,3,5,7][i]
 return prob('number','Multiply and give the exact value.',i?root(b)+'('+a+'-'+root(b)+')':'@{3}*@{12}',i?a+'sqrt('+b+')-'+b:'6',['Distribute into any bracket.','Pair identical square roots.'],i?[
 step(a+root(b)+'-'+root(b)+'*'+root(b),'Multiply the outside root by both terms.','Split a rectangle into two widths and subtract the smaller area.'),
 step(a+root(b)+'-'+root(b*b),'Join the matching roots.','The product is a square root of a perfect square.'),
 step(a+root(b)+'-'+b,'Take the square root of '+b*b+'.','The integer and root represent unlike terms.')]:
 [step('@{3*12}','Place both factors under one square root.','Both roots have index two.'),step('@{36}=6','Multiply inside and evaluate.','Six squared checks the radicand.')])
})
teach(3,'Clearing a root from the bottom',
'Rationalizing means rewriting a fraction so its denominator has no radical. We can do this without changing its value.',
'[a|@{b}]=[a@{b}|b],  b>0','Multiply top and bottom by the same root. For a cube root, supply the factors that finish a cube.',
'Supply a partner to make a whole number downstairs. For 1/∛2 the partner is ∛4 because the bottom becomes ∛8.',
'Multiplying only the bottom changes the fraction. Check that your multiplier equals one.',
'Complete a square below and carry the new factor to the top as well.',i=>{
 let a=series(i),b=[3,5,2,7,3,5,3,2][i],v=i?4*b:b
 return prob('rational','Give an exact value with no root in the denominator.',frac(a,root(v)),a+'sqrt('+b+')/'+(i?2*b:b),['Simplify the bottom root if possible.','Use a copy of the remaining root over itself.'],[
 ...(i?[step(frac(a,'2'+root(b)),'Take out 4 as 2.','The radicand is four times '+b+'.')]:[]),
 step(frac(a,(i?'2':'')+root(b))+'*'+frac(root(b),root(b)),'Multiply by one in a useful form.','Both levels grow by the same multiplier.'),
 step(frac(a+root(b),i?2*b:b),'Paired roots give '+b+' below.','Square the matching radical to check.'),
 ...(i&&a%2===0?[step(frac(a/2+root(b),b),'Divide both levels by 2.','Only the outside coefficient above gets divided.')]:[])])
})
teach(3,'Using a conjugate',
'A conjugate keeps both terms and switches the sign between them. It clears a root from a two-term denominator.',
'(a+@{b})(a-@{b})=a^2-b','Use the conjugate over itself. To rationalize a numerator instead, target the top with the same trick.',
'The mixed products are equal and opposite. They disappear as a pair. Only the first square and last square survive.',
'The conjugate of 3 − √2 is 3 + √2. Changing both signs merely negates the original.',
'Switch only the middle sign. The denominator should become a difference of squares.',i=>{
 let a=i===5?3:series(i),b=[2,3,5,2,7,5,3,6][i],n=i?2:1,d=a*a-b,s=i%2?'-':'+',c=a+(s==='-'?'+':'-'),t=c+root(b)
 return prob('rational','Rationalize the denominator. Enter the exact value.',frac(n,a+s+root(b)),n+'*('+c+'sqrt('+b+'))/'+d,['Identify both terms below.','Multiply both levels by the conjugate.'],[
 step(frac(n,a+s+root(b))+'*'+frac(t,t),'Choose the opposite middle sign.','The new numerator and denominator match, so their quotient is one.'),
 step(frac(n+'('+t+')',a+'^2-('+root(b)+')^2'),'Use the difference of squares below.','The cross products cancel.'),
 step(frac(n+'('+t+')',d),'Compute the squares and subtract.','Multiply the original denominator by the conjugate to check.'),
 ...(n===2&&d%2===0?[step(frac(t,d/2),'Divide both levels by 2.','Divide only the outside multiplier above.')]:[])])
})
teach(3,'Solving radical equations',
'Isolate the root so squaring removes it. Squaring can introduce false answers, so the original equation makes the final decision.',
 '@{A}=B → A=B^2, B≥0','Isolate, square both sides, solve, then substitute back. If a root remains, isolate again before squaring a second time.',
'Both 3 and −3 become 9 when squared. That lost sign lets a wrong candidate appear. A principal square root cannot equal a negative number.',
'√x = −2 gives 4 after squaring, but √4 is positive. Always check.',
'Put the candidate back before squaring. Is the side facing the square root nonnegative?',i=>{
 let a=i===5?9:series(i),b=a-1,c=a*b
 return prob('list',solve,i?root('x+'+c)+'-1=x-1':'@{x+2}=3',i?a:7,['Move terms until the root is alone.','Square both sides, then collect terms on one side if you see x².'],i?[
 step(root('x+'+c)+'=x','Add 1 on both sides. Now x must be nonnegative.','The root cannot return a negative value.'),
 step('x+'+c+'=x^2','Square both sides.','The radical disappears but the right gains a power.'),
 step('x^2-x-'+c+'=0','Subtract x and '+c+' from both sides.','Zero on one side lets us use the zero product rule.'),
 step('(x-'+a+')(x+'+b+')=0','The constants multiply to −'+c+' and add to −1.','At least one bracket must be zero. The next module explores why.'),
 step('x='+a+'  or  x=-'+b,'Set each bracket to zero separately.','One candidate is suspicious because of its sign.'),
 step(root(a+c)+'-1='+(a-1)+',  '+root(c-b)+'-1≠'+(-b-1),'Check both in the original. Keep only '+a+'.','The negative candidate fails because the root gives a nonnegative result.')]:
 [step('x+2=9','Square both sides.','A square undoes a square root.'),step('x=7','Subtract 2 from both sides.','Undo the addition.'),step('@{7+2}=3','Test in the original.','The nonnegative root of 9 really is 3.')],i?{reject:''+-b,rejection:'One value only works after squaring. The original isolated square root cannot equal a negative number.'}:{})
})
teach(4,'Solving by factoring',
'A quadratic has highest power two. Its roots are the x-values that make it zero. Factoring turns the search for roots into smaller equations.',
'AB=0 → A=0  or  B=0','Move everything to one side. Factor completely and set each factor equal to zero.',
'If rows times seats equals zero seats, either there are no rows or every row has zero seats. One zero factor is enough.',
'If x(x − 3) = 0, dividing by x loses the possibility x = 0. Give every factor a turn.',
'Set each bracket equal to zero separately and undo the addition or subtraction.',i=>{
 let a=series(i),b=a+2
 return prob('list',solve,i?'x^2+2x='+a*b:'(x-2)(x+1)=0',i?a+',-'+b:'2,-1',['Make sure one side is zero.','A zero product needs at least one zero factor.'],[
 ...(i?[step('x^2+2x-'+a*b+'=0','Subtract the right side from both sides.','The zero product rule needs a zero.'),
 step('(x-'+a+')(x+'+b+')=0','Find constants with product −'+a*b+' and sum 2.','Expand the middle terms to check.')]:[]),
 step('x-'+a+'=0  or  x+'+(i?b:1)+'=0','Let each factor be the zero one.','Each branch describes a way the whole product can vanish.'),
 step('x='+a+'  or  x=-'+(i?b:1),'Add or subtract to leave x alone.','Substitute either result and see one bracket disappear.')])
})
teach(4,'Taking square roots',
'When a square stands alone we can undo it directly. There can be two solutions even though the radical symbol gives one value.',
'A^2=k → A=±@{k},  k≥0','For positive k use both signs. Zero gives one solution. A negative k gives no real solutions.',
'On a number line, 4 and −4 are equally far from zero. A square records that distance squared, losing the direction.',
'In (x − 2)² = 9, writing only x − 2 = 3 misses the branch x − 2 = −3.',
'Isolate the entire square first. Check for a second sign before undoing the shift.',i=>{
 let a=i===5?10:series(i),b=a-1,k=i===4?-9:a*a
 return prob('list',solve,i?'2(x-'+b+')^2='+2*k:'x^2=4',k<0?'DNE':i?(b+a)+',-1':'2,-2',['Is there a multiplier to divide away?','Check the sign of the number equal to the square.'],[
 ...(i?[step('(x-'+b+')^2='+k,'Divide both sides by 2.','Keep the entire bracket together.')]:[]),
 ...(k<0?[step('A^2≥0','A real square cannot equal −9. Enter DNE.','Both a negative times itself and a positive times itself are positive.')]:[
 step('x'+(i?'-'+b:'')+'=±'+a,'Take both square root branches. The symbol ± means plus or minus.','Both signs square to '+k+'.'),
 step('x='+(i?b+a:a)+'  or  x='+(i?-1:-a),i?'Add '+b+' to both choices.':'List both choices.','Both values give the same square.')])])
})
teach(4,'Completing the square',
'Turn a quadratic into a square you can undo. Normalize first, meaning divide through until the x² coefficient is 1.',
'x^2+bx+([b|2])^2=(x+[b|2])^2','Move the constant away. Halve the x coefficient, square that half and add it to both sides.',
'Share the x term equally along two edges of an x by x square. The empty corner has two equal sides. Its area is the square of half the coefficient.',
'With 6x, add 9 to each side. Adding 3 misses the area of the corner. Adding 9 to one side changes the equation.',
'Divide all terms by the leading number first. Halve the new middle coefficient and square it.',i=>{
 let a=series(i),b=a+1,k=b*b-a*a,n=i?2:1
 return prob('list','Complete the square on paper. Enter all real roots.',coef(n)+'x^2+'+2*a*n+'x='+k*n,'1,-'+(a+b),['Start by making the leading coefficient 1.','The added number is the square of half the new x coefficient.'],[
 ...(i?[step('x^2+'+2*a+'x='+k,'Divide every term by 2.','The right side also needs to shrink by half.')]:[]),
 step('('+frac(2*a,2)+')^2='+a*a,'Halve the middle coefficient and square the result.','This is the missing corner area.'),
 step('x^2+'+2*a+'x+'+a*a+'='+k+'+'+a*a,'Add the missing area to both sides.','Equal additions preserve the balance.'),
 step('(x+'+a+')^2='+b*b,'Fold the left into a square and add on the right.','Expanding gives two cross terms of '+a+'x each.'),
 step('x+'+a+'=±'+b,'Take both root branches.','Either sign restores the square.'),
 step('x=1  or  x=-'+(a+b),'Subtract '+a+' in each branch.','The negative branch moves farther left.')])
})
teach(4,'The quadratic formula',
'Write ax² + bx + c = 0 with a nonzero a. The discriminant D = b² − 4ac counts real roots. Positive means two, zero means one repeated root and negative means none.',
'x=[-b±@{b^2-4ac}|2a]','Use signed coefficients. Divide the entire top by 2a. For integer coefficients a positive nonsquare D gives two irrational roots.',
'Complete the square once with letters. Divide by a, move c/a, then add (b/2a)² to both sides. The right becomes (b² − 4ac)/(4a²). Its sign decides if a real square is possible. Taking both roots and subtracting b/(2a) gives the formula.',
'If b = −6, then −b is 6 and b² is 36. Keep the signed number in brackets when squaring.',
'Recalculate the discriminant with signed values. Divide both parts of the numerator by the full denominator.',i=>{
 let a=i?2:1,b=i?-2:-4,c=[3,-3,-1,3,0,-5,-4,-6][i],d=b*b-4*a*c,r=(1-2*c),exact=i?'(1+sqrt('+r+'))/2,(1-sqrt('+r+'))/2':'1,3'
 return prob('list','Use the quadratic formula. Show the discriminant on paper. Enter all exact real roots.',coef(a)+'x^2'+term(b)+(c?sign(c):'')+'=0',d<0?'DNE':exact,
 ['Read a, b and c including their signs.','Compute b² − 4ac before starting the fraction.'],[
 step('a='+a+', b='+b+', c='+c,'Match the terms to standard form.','An absent constant is zero. A lone x² has coefficient one.'),
 step('D=('+b+')^2-4('+a+')('+c+')='+d,'Square the signed middle coefficient and subtract 4ac.','The product 4ac is '+4*a*c+'. Subtracting a negative adds.'),
 ...(d<0?[step('D<0','The root would require a negative radicand. Enter DNE for real roots.','The graph never reaches the horizontal axis.')]:[
 step('x='+frac(-b+'±'+root(d),2*a),'Insert −b, the discriminant and twice a.','The fraction bar covers both terms.'),
 step(i?'x='+frac('2±2'+root(r),4):'x='+frac('4±2',2),'Simplify the square root.','Extract the square factor 4.'),
 step(!i?'x=1  or  x=3':r===1?'x=0  or  x=1':r===9?'x=-1  or  x=2':'x='+frac('1±'+root(r),2),'Divide out the shared 2 and keep both branches.','Their sum must equal −b/a. The opposite radicals cancel.')])])
})
teach(4,'Sketching a parabola',
'The U-shaped graph of a quadratic is a parabola. Its turning point is the vertex. Roots mark where it meets the horizontal axis. A positive leading coefficient opens up and a negative one opens down.',
'x_v=[-b|2a],   y_v=f(x_v)','Find the vertex x, then plug it into the function for height. The vertical line through the vertex is the axis of symmetry.',
'Fold the graph through its turning point. Matching heights line up. In vertex form y = a(x − h)² + k the fold is x = h and the vertex is (h, k). In factored form the two roots are equally far from the fold.',
'In (x − 3)² + 4 the vertex starts at positive 3. Ask which input makes the bracket zero.',
'Put the horizontal coordinate first. Substitute that value into the full expression to find the second coordinate.',i=>{
 let h=i===5?2:i?series(i):0,a=i%2?-1:1,b=-2*a*h,c=a*(h*h-4),g=coef(a)+'x^2'+term(b)+(c?sign(c):'')
 return prob('point','Sketch on paper. Label both intercepts on the x-axis, the y-intercept and the axis of symmetry. Enter the vertex as (x, y).','y='+g,h+','+-4*a,['Find the leading and middle coefficients.','Use −b divided by twice a. Then substitute.'],[
 step('x_v='+frac(-b,2*a)+'='+h,'Compute the horizontal coordinate. This is also the symmetry line x = '+h+'.','A missing x term gives b = 0.'),
 step('y_v='+a+'('+h+')^2'+sign(b)+'('+h+')'+sign(c)+'='+-4*a,'Substitute that x into the original. The vertex is ('+h+', '+(-4*a)+').','The vertex is the '+(a>0?'lowest':'highest')+' point because the curve opens '+(a>0?'up.':'down.')),
 step('y='+coef(a)+'(x-'+h+')^2'+sign(-4*a),'Write vertex form. The domain is all real x. The range is y '+(a>0?'≥ −4.':'≤ 4.'),'The square measures distance from the symmetry line.'),
 step('x='+h+'±2,   y(0)='+c,'Set y to zero to get x = '+(h-2)+' and '+(h+2)+'. Set x to zero for the y-intercept. Draw the curve through these points.','The roots sit two units on either side of the fold.')],{graph:[h,a]})
})
teach(4,'Quadratics in disguise',
'A repeated piece can act like one unknown. Call it u. If you see that piece and its square, solve a smaller quadratic, then switch back.',
'au^2+bu+c=0','Substitute, solve for u, then undo the substitution for every root. Keep restrictions on the original expression.',
'Use a sticky note to cover each repeated piece. For x⁴ and x² cover x². For x and √x cover √x. For reciprocal powers try u = 1/x with x ≠ 0.',
'If u = x² and u = 9, the x values are 3 and −3. Listing 9 answers the temporary question.',
'Go back to what u meant. Could each u produce more than one real x?',i=>{
 let a=i===5?3:series(i),v=a*a,s=i===3||i===6,u=!i?'x+1':s?'@{x}':'x^2'
 return prob('list','Use substitution. Show your choice of u and give every real x.',(!i?'(x+1)^2':s?'x':'x^4')+'-'+(v+1)+(i?u:'(x+1)')+'+'+v+'=0',!i?'0,3':s?'1,'+v*v:'1,-1,'+a+',-'+a,['Find the piece that appears once and also squared.','Give it a shorter name. Factor the new quadratic.'],[
 step('u='+u+',  u^2='+(!i?'(x+1)^2':s?'x':'x^4'),'Name the repeated piece and identify its square.','The largest power is twice the smaller one.'),
 step('u^2-'+(v+1)+'u+'+v+'=0','Replace both occurrences.','Every x should be covered now.'),
 step('(u-1)(u-'+v+')=0','Find two factors with the right sum and product.','Both constants are negative, so their product is positive.'),
 step(u+'=1  or  '+u+'='+v,'Set each factor to zero and replace u with the original expression.','There are two smaller equations to finish.'),
 step(!i?'x=0, 3':s?'x=1, '+v*v:'x=±1, ±'+a,!i?'Subtract 1 from both sides of each equation.':s?'Both values are nonnegative. Square each one.':'Take both signs for each square root.','Put each result back into the substitution. It must give 1 or '+v+'.')])
})
export function question(id,index){
 let l=lessons[id],q=variants[id+':'+index]??l.make(index)
 return {...q,id,index,miss:l.miss,success:q.steps.at(-1).why}
}
import {extend} from './learn.js'
modules.push(['Algebra from scratch','First steps','2+3','5','Start at two and count three spaces to the right.'])
extend(teach)
