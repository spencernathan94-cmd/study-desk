// Additional worked routes and applied questions. The same renderer handles each small step.
function build(ask,math,answer,rows,options={}){
 return {ask,math,answer,type:ask===solve?'list':'number',hints:[],steps:rows.map(([math,why,alt])=>({math,why,alt})),...options}
}
const solve='Find every real solution for x.'
export const variants={
 '9:1':build(solve,'[3|x]+[1|2]=[5|x]','4',[
 ['x≠0','Both variable denominators forbid zero.','Neither side could be read at zero.'],
 ['2x*[3|x]+2x*[1|2]=2x*[5|x]','Use 2x to clear the fractions. Multiply every term.','Each denominator divides 2x evenly.'],
 ['6+x=10','Cancel the matching factors term by term.','The 2 in 2x cancels the 2 under 1.'],
 ['x=4','Subtract 6 from both sides.','Undo the addition and keep the balance.'],
 ['[3|4]+[2|4]=[5|4]','Check the original with quarters.','One half is two quarters.']
 ]),
 '9:5':build('Show the excluded values on paper. '+solve,'[5|x]-[2|x-1]=[7|x^2-x]','4',[
 ['x^2-x=x(x-1)','Factor to find the LCD. Exclude 0 and 1.','Both factors are needed.'],
 ['5(x-1)-2x=7','Multiply every term by x(x − 1).','The first denominator leaves x − 1. The second leaves x.'],
 ['5x-5-2x=7','Expand the bracket and keep the subtraction.','Five groups of x − 1 contain five negative ones.'],
 ['3x=12','Combine x terms and add 5 on both sides.','Move the constant by doing the same addition twice, once on each side.'],
 ['x=4','Divide by 3. The result is allowed.','Four makes neither factor zero.'],
 ['[5|4]-[2|3]=[15-8|12]=[7|12]','Check the original in twelfths.','The original right side is also seven twelfths.']
 ],{type:'list',reject:'0,1',rejection:'One input zeros a denominator. Remove it and recheck the remaining candidates.'}),
 '11:1':build('Simplify with positive powers for x ≠ 0 and x ≠ −1.','(1+x^{-1})^{-2}','x^2/(x+1)^2',[
 ['(1+[1|x])^{-2}','Turn the negative power inside into a fraction.','Only x carries the inner exponent.'],
 ['([x+1|x])^{-2}','Write 1 as x divided by x and add the numerators.','The denominator gives both pieces a common unit.'],
 ['([x|x+1])^2','Flip the whole sum in fraction form.','A power of −2 asks for the reciprocal squared.'],
 ['[x^2|(x+1)^2]','Square each level, treating the sum as a unit.','The denominator expands to x² + 2x + 1.']
 ]),
 '12:5':build('Evaluate exactly. Show how you rewrote the decimal powers.','243^{0.4}+16^{-0.5}','37/4',[
 ['243^{[2|5]}+16^{-[1|2]}','Convert 4 tenths and −5 tenths to reduced fractions.','Divide the top and bottom of each exponent by their common factors.'],
 ['(~{5}{243})^2+[1|@{16}]','Use the denominators as root indices. The negative power takes a reciprocal.','The fifth power of 3 is 243.'],
 ['3^2+[1|4]','Evaluate the two roots.','Four is the principal square root of 16.'],
 ['[36|4]+[1|4]=[37|4]','Express nine in quarters and combine.','Nine whole units contain thirty-six quarters.']
 ]),
 '13:1':build('Reduce the index and simplify.','~{6}{1728}','2sqrt(3)',[
 ['~{6}{12^3}','Recognize that 12 cubed is 1728.','Twelve squared is 144. Multiply again by twelve.'],
 ['12^{[3|6]}=12^{[1|2]}','The sixth root raises the cube to the power 1/6. Reduce the fraction.','A group of six factors is two groups of three.'],
 ['@{12}=@{4*3}','A half power is a square root. Split off 4.','Four is the largest square factor.'],
 ['2@{3}','Take one 2 outside.','Squaring the result gives 12. Cubing that gives 1728.']
 ]),
 '14:1':build('A right triangle has legs of the lengths shown. Find the exact perimeter.','@{8},  @{18}','5sqrt(2)+sqrt(26)',[
 ['c^2=(@{8})^2+(@{18})^2','The Pythagorean theorem adds the leg squares to get the longest side squared.','The longest side c faces the right angle.'],
 ['c^2=26,  c=@{26}','Add 8 and 18, then take the positive root for a length.','The length of a real side must be positive.'],
 ['@{8}+@{18}+@{26}','Perimeter means the distance around all the sides.','Trace the triangle once. Count each side once.'],
 ['2@{2}+3@{2}+@{26}','Extract 4 and 9 from the first two roots.','The last radicand has no square factor larger than 1.'],
 ['5@{2}+@{26}','Only the first two roots match.','Count the five diagonals separately from the remaining length.']
 ]),
 '15:1':build('Expand the square.','(2+@{5})^2','9+4sqrt(5)',[
 ['(2+@{5})(2+@{5})','Write the base twice.','A square is a product with two identical factors.'],
 ['4+2@{5}+2@{5}+@{25}','Multiply each term in one bracket by both terms in the other.','Think of four regions in a square.'],
 ['4+4@{5}+5','Combine like radicals and evaluate √25.','Both cross products are positive.'],
 ['9+4@{5}','Collect the two whole numbers.','The remaining radical has no matching partner.']
 ]),
 '18:1':build(solve,'@{x}+3=@{x+21}','4',[
 ['x+6@{x}+9=x+21','Square both sides. The left is a binomial, so include the two cross terms.','Each cross product is three times the root.'],
 ['6@{x}=12','Subtract x and then 9 from both sides.','One root remains because it came from the cross products.'],
 ['@{x}=2','Divide both sides by 6 to isolate it.','Make the coefficient one before squaring again.'],
 ['x=4','Square both sides a second time.','Two multiplied by itself is four.'],
 ['@{4}+3=5=@{25}','Substitute into both sides of the original. Keep 4.','Both sides give the same positive number.']
 ]),
 '19:5':build('Solve by factoring. List each distinct real root once.','4x^2-12x+9=0','3/2',[
 ['(2x)^2-2(2x)(3)+3^2=0','The first and last terms are squares. Check the middle term.','Twice the product of the two bases is 12x.'],
 ['(2x-3)^2=0','Write the perfect square.','The middle sign tells you which bracket to repeat.'],
 ['2x-3=0','Both factors are identical, so there is only one branch.','The graph touches the horizontal axis once.'],
 ['2x=3,  x=[3|2]','Add 3 and divide both sides by 2.','Twice three halves gives three.']
 ],{type:'list'}),
 '24:1':build(solve,'x^4-13x^2+36=0','-3,-2,2,3',[
 ['u=x^2,   u^2=x^4','Use x squared as one unknown.','The second power doubles to four.'],
 ['u^2-13u+36=0','Replace both powers.','Keep the coefficients unchanged.'],
 ['(u-4)(u-9)=0','The constants multiply to 36 and add to −13.','Four times nine is 36. Both signs are negative.'],
 ['x^2=4  or  x^2=9','Set each factor to zero and put x² back.','There are two possible square values.'],
 ['x=±2, ±3','Take both signs for both roots.','Each opposite pair produces the same square.']
 ])
}

// Optional paper walkthroughs. No automatic grading of multi-variable work or proofs.
export const paper={
 0:build('Factor using the largest shared piece.','12x^3y^2-18x^2y','',[
 ['12=6*2,  18=6*3','The greatest common factor of the numbers is 6.','No bigger number divides both evenly.'],
 ['x^3y^2=x^2y*xy','Both terms have at least two x factors and one y.','Use the smaller exponent of each letter.'],
 ['12x^3y^2=6x^2y*2xy','Combine the number and letter factors.','Divide the first term by the shared piece to see the leftover.'],
 ['18x^2y=6x^2y*3','Repeat for the second term.','The letters here have all been taken outside.'],
 ['6x^2y(2xy-3)','Keep the original minus between the leftovers.','Multiply both terms back to verify.']
 ]),
 3:build('Factor completely.','3x^4-81x','',[
 ['3x(x^3-27)','Look for a common factor before looking for cubes.','Both terms are multiples of 3x.'],
 ['3x(x^3-3^3)','Write 27 as a cube.','Three times three times three gives 27.'],
 ['3x(x-3)(x^2+3x+9)','Use the difference of cubes. Keep the original factor.','The two middle terms created by each bracket cancel in pairs.']
 ]),
 5:build('Multiply and reduce. Record restrictions first.','[x^2-4|x^2+5x+6]*[x+3|x-2]','',[
 ['x^2+5x+6=(x+2)(x+3)','The numbers 2 and 3 multiply to 6 and add to 5.','This locates both forbidden values from the first denominator.'],
 ['x≠-2, -3, 2','Include the zero of the other denominator.','These three restrictions stay in place until the end.'],
 ['[(x-2)(x+2)(x+3)|(x+2)(x+3)(x-2)]','Split the difference of squares and multiply across.','Line up all top factors, then all bottom factors.'],
 ['1,   x≠-2, -3, 2','Every nonzero factor cancels. The result is one.','A nonzero number divided by itself is one, even when all the letters disappear.']
 ]),
 7:build('Add and give the restrictions.','[2|x^2]+[3|x^2+x]','',[
 ['x^2+x=x(x+1), x≠0,-1','Factor both bottoms and exclude their zeros.','The repeated x only contributes one forbidden input.'],
 ['x^2(x+1)','The LCD needs two x factors and one x + 1.','Use the highest count of each factor.'],
 ['[2(x+1)|x^2(x+1)]+[3x|x^2(x+1)]','Multiply the first fraction by (x + 1)/(x + 1), the second by x/x.','Each new multiplier equals one.'],
 ['[2x+2+3x|x^2(x+1)]','Add the numerators and keep one denominator.','These are counts of the same size part.'],
 ['[5x+2|x^2(x+1)],  x≠0,-1','Combine the x terms.','The numerator does not vanish at either excluded value, so neither factor cancels.']
 ]),
 11:build('Simplify. Assume a and b are nonzero.','(2a^{-1}b^2)^{-3}','',[
 ['([2b^2|a])^{-3}','Move only the factor with negative power below.','The 2 and b² still belong upstairs.'],
 ['([a|2b^2])^3','Now invert the whole bracket.','That uses the minus from the outer exponent.'],
 ['[a^3|2^3(b^2)^3]','Cube each factor of the fraction.','There are three copies of 2b² below.'],
 ['[a^3|8b^6]','Multiply exponents on b.','Write b² three times and count all six copies.']
 ]),
 12:build('Simplify for positive x.','[x^{[3|4]}*x^{[1|2]}|x^{-[1|4]}]','',[
 ['x^{[3|4]+[1|2]-(-[1|4])}','Add powers above the bar and subtract the power below.','All three factors have base x.'],
 ['x^{[3|4]+[2|4]+[1|4]}','Use quarters. Subtracting a negative is addition.','A negative power on the bottom comes upstairs positive.'],
 ['x^{[6|4]}=x^{[3|2]}','Add the numerators and reduce.','Six quarters equal three halves.'],
 ['x@{x}','Separate one whole power from the leftover half power.','The exponent 3/2 is 1 + 1/2.']
 ]),
 13:build('Simplify for positive x and y.','~{3}{54x^7y^3}','',[
 ['~{3}{27*2*x^6*x*y^3}','Split off the largest perfect cube factors.','The exponent 7 contains two groups of three and one leftover.'],
 ['~{3}{3^3*(x^2)^3*y^3*2x}','Rewrite each complete group as a cube.','Cubing x² gives x⁶.'],
 ['3x^2y~{3}{2x}','Bring out one base from each cube. Leave 2x inside.','Cube the answer to rebuild the original radicand.']
 ]),
 16:build('Clear the cube root below.','[1|~{3}{5}]','',[
 ['5*5^2=125=5^3','A cube needs three copies. We have one, so supply two.','The missing factor is 25.'],
 ['[1|~{3}{5}]*[~{3}{25}|~{3}{25}]','Put the partner on both levels.','The new multiplier is one.'],
 ['[~{3}{25}|~{3}{125}]=[~{3}{25}|5]','Combine the cube roots below and evaluate.','Only the denominator was meant to lose its radical.']
 ]),
 17:build('Rationalize the numerator this time.','[@{7}+2|5]','',[
 ['[@{7}+2|5]*[@{7}-2|@{7}-2]','Choose the conjugate of the top.','The requested location decides which conjugate to use.'],
 ['[7-4|5(@{7}-2)]','Use the difference of squares above.','The two cross terms cancel.'],
 ['[3|5(@{7}-2)]','Subtract in the numerator. The root below is intentional.','Rationalizing the bottom again would undo the requested change.']
 ]),
 24:build('Use a reciprocal as the unknown.','[1|x^2]-[7|x]+10=0','',[
 ['u=[1|x],   x≠0','The repeated piece is one over x.','Its square is one over x squared.'],
 ['u^2-7u+10=0','Replace the reciprocal and its square.','The middle coefficient stays negative.'],
 ['(u-2)(u-5)=0','Find the pair adding to −7 and multiplying to 10.','Two negative signs give a positive product.'],
 ['[1|x]=2  or  [1|x]=5','Set each bracket equal to zero and replace u.','Two and five are values of the reciprocal.'],
 ['x=[1|2]  or  x=[1|5]','Take reciprocals. Both candidates are allowed.','Substitute the fractions and you recover the two zero products.']
 ])
}
