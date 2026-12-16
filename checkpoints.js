// A learner can take a worked detour without changing the page or the saved lesson step.
// Prompt, expression, answer, explanation, alternative, worked lesson ID.
const checks=[
 [[25],'Start on 2. Move three steps to the right. Where do you land?','2+3','5','Count one step at a time. From 2 you pass 3, then 4, then land at 5.','Picture two coins. Add three more and count the full group.'],
 [[26,27],'Find the product.','(-2)*3','-6','Three copies of −2 give −2 − 2 − 2. Start at zero and move two places left three times.','Three separate debts of $2 add up to $6 owed. A debt has a negative sign.',25],
 [[28,43],'Split twelve objects into three equal groups. How many go in each group?','12÷3','4','One per group uses three objects. Repeat four times to use all twelve.','Reverse it. Three groups of four give twelve.'],
 [[29,42],'Solve for x.','x+5=2','-3','Subtract 5 on the left and right. This leaves x = 2 − 5 = −3.','Move left five spaces from 2 on a number line. You pass zero and land on −3.',25],
 [[30,10],'Find the product.','(-4)*(-4)','16','Multiply the sizes to get 16. Two matching negative signs give a positive product.','A negative multiplier reverses direction. Reverse a loss of four four times to gain sixteen.',25],
 [[31,33,22],'Evaluate when x = −3.','x^2+1','10','Use (−3)² + 1. Multiply −3 by −3 to get 9, then add 1.','A square with sides 3 has area 9. Place one more unit beside it.',30],
 [[32,34,23],'Which number is b in standard form?','2x^2-5x+1=0','-5','Find the x with no raised power. Its multiplier includes the sign just before it.','Cover the x² term and the constant. You can read −5 copies of x.',31],
 [[35,36,37],'Find y when x = 2.','y=(x-2)^2+3','3','Substitute 2 into the bracket. The bracket is zero, its square is zero and 3 remains.','Imagine sliding the bottom of a U up three steps. Its lowest point ends at height three.',33],
 [[20,13,16,41,18],'Find the principal square root.','@{36}','6','We need a nonnegative number times itself that gives 36. Six times six works.','Arrange thirty-six tiles into a square and count one edge.',30],
 [[44,21],'Square half of the signed number.','(-6÷2)^2','9','First −6 divided by 2 gives −3. Then (−3)(−3) gives 9.','A corner tile has area 3 by 3. Its area is positive even when the middle coefficient is negative.',30],
 [[24,38,39,19],'Which TWO x-values make this product zero? Enter both, separated by a comma.','(x-2)(x+3)=0','2,-3','If either bracket is zero the whole product vanishes. Solve x − 2 = 0 by adding 2. Solve x + 3 = 0 by subtracting 3.','Try each answer in both brackets. You get 0 × 5 or −5 × 0. Each product is zero.',29],
 [[15,14],'Substitute x = 2.','3x+2x','10','Combine 3 copies and 2 copies to get 5x. Now use 5 × 2.','Count five identical objects worth two dollars each. A matching root can also act as one object.',27],
 [[17,40,1],'Evaluate this product.','(5+2)(5-2)','21','Compute both brackets first. Seven times three equals 21.','You also get 21 from 25 − 4. On expansion the two cross products +10 and −10 cancel.',27],
 [[0,2,3],'What does this expression equal when x = 4?','3(x+2)','18','First 4 + 2 gives 6. Multiply the entire group by 3 to get 18.','Distribute instead. Three copies of 4 plus three copies of 2 give 12 + 6.',27],
 [[4,45,5,8,9],'Which value of x makes the denominator zero?','[2|x-3]','3','The bottom is x − 3. Add 3 on both sides of x − 3 = 0. Exclude 3.','At x = 3 you would be asking how to divide 2 by zero. That operation is undefined.',29],
 [[6,7],'Give the exact sum.','[1|2]+[1|4]','3/4','A half equals two quarters. Add one more quarter to make three quarters.','Cut a pizza into four slices. Half of it uses two slices. One extra gives three.',28],
 [[11,12],'Find the reciprocal.','[2|3]','3/2','Swap the two levels. Multiplying 2/3 by 3/2 gives one.','Dividing by two thirds counts one and a half portions in one whole.',43]
]
export const checkpoint=id=>checks.find(([ids])=>ids.includes(id))


// Asked as the learner sees the problem, before any method has been named.
export const clues=[
 ['I see x² and need the roots',22,'Move every term to the left. Read a, b and c with their signs.','Use the formula when the method is open. Compute D first, then write both branches.','Substitute each value in the original. The number of roots should agree with D.'],
 ['I need to sketch a curve',34,'Find the vertex x with −b/(2a).','Substitute to get the height. Draw the symmetry line. Set x to zero for the y-intercept and y to zero for roots.','Check that points equally far from the line have equal heights.'],
 ['It says complete the square',21,'Divide through by the leading coefficient.','Move the constant, add the square of half the x coefficient on both sides, then take both root branches.','Expand the new square and look for the original middle term.'],
 ['A smaller piece and its square both appear',24,'Circle the smaller piece. Name it u.','Replace both occurrences. Solve the quadratic, then restore the original piece for each u.','Check the domain. A square root cannot give a negative u. A cube root can.'],
 ['There is a radical in a fraction',17,'Underline the level you are asked to clear.','For a single square root, multiply top and bottom by that same root. For a sum or difference with a square root, multiply both by the conjugate (flip the sign between terms).','The requested level should have no radical. If it is the top, open the numerator lesson too.'],
 ['A root contains the unknown',18,'Look for a quadratic pattern first. Otherwise isolate a root.','Square both sides for a square root. Expand the entire bracket and isolate again if needed.','Plug each answer back into the original equation. Squaring can introduce answers that fail this check.'],
 ['I need to factor',0,'Pull out common pieces. Count the terms left.','Two terms suggest squares or cubes. For three, try splitting the middle term.','Multiply the factors back together. Every term and sign should match.'],
 ['Fractions with x are multiplied or divided',5,'List all bottom zeros and exclude any zero divisor.','Keep the first fraction. Flip the second only for division. Factor and cancel whole matching pieces.','Test an allowed number in both versions. Keep every original restriction.'],
 ['Fractions with x are added or subtracted',7,'Factor the denominators.','Build the LCD. Multiply each top by what its bottom lacks. Distribute any minus through the entire next top.','Check that the LCD can be divided by every original bottom.'],
 ['Fractions with x sit on both sides of =',42,'Write forbidden values before clearing any bars.','Multiply every term by the LCD. Solve the remaining equation.','Substitute in the original and confirm every denominator stays nonzero.']
]
