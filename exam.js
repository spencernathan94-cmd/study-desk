import {question,lessons} from './course.js'
// Form-specific questions with a stable option order for resume and review.
function choice(id,ask,math,options,correct,rows,plot){
 let l=lessons[id],steps=rows.map(([math,why,alt])=>({math,why,alt}))
 return {id,ask,math,choices:options,answer:'ABCD'[correct],steps,plot,hints:[],miss:l.miss,success:steps.at(-1).why}
}
function written(id,ask,math,answer,rows,type='list',extra={}){
 let steps=rows.map(([math,why,alt])=>({math,why,alt}))
 return {id,ask,math,answer,steps,type,hints:[],miss:lessons[id].miss,success:steps.at(-1).why,...extra}
}
function firstPart(b){
 let i=b?6:5
 function reuse(id,ask,options,pos){
  let q=question(id,i)
  return {...q,ask,choices:options,answer:'ABCD'[pos],excluded:null}
 }
 return [
 reuse(31,'After subtracting the right side, which ordered triple gives a, b, c?',b?['4, 8, −9','4, −8, 9','4, −8, −9','−4, −8, 9']:['−3, −7, 8','−3, −7, −8','3, 7, −8','−3, 7, −8'],b?2:1),
 reuse(32,'How many distinct real roots are there?',b?['None','One','Two','Infinitely many']:['One','None','Infinitely many','Two'],b?0:3),
 reuse(34,'Which line is the axis of symmetry?',b?['y = −3','x = −8','y = 8','x = 8']:['x = 7','y = 7','x = −7','x = −3'],b?3:0),
 reuse(36,'Which statement gives the domain, range and turning point type?',b?['All x, y ≤ −8, maximum','All x, y ≥ −8, minimum','x ≥ 8, all y, minimum','All x, y ≥ 8, minimum']:['All x, y ≥ 7, minimum','x ≥ 7, all y, maximum','All x, y ≤ 7, maximum','All x, y ≤ −7, maximum'],b?1:2),
 reuse(35,'Where does the curve meet the y-axis?',b?['(0, −9)','(8, 0)','(0, 55)','(0, 64)']:['(0, −9)','(0, 40)','(7, 0)','(0, 49)'],b?2:1),
 reuse(37,'Read the solutions of y = 0 from the graph.',b?['−1 and 3','1 and 3','−2 and 2','−3 and 1']:['−2 and 2','0 and 12','−4 and 4','0 only'],0),
 reuse(13,'Which is in simplest radical form?',b?['4√5','16√5','8√10','8√5']:['5√3','30√3','10√3','10√5'],b?3:2),
 reuse(15,'Multiply and simplify.',b?['8√5 + 5','8√5 − 5','7√5','8 − √5']:['9√3 + 3','8√3','9 − √3','9√3 − 3'],b?1:3),
 b?choice(1,'Which statement is true over the real numbers?','x^2+25',['It equals (x + 5)²','It equals (x − 5)(x + 5)','It has no real linear factors','It equals x(x + 25)'],2,[
 ['x^2≥0','Every real square is nonnegative.','Both signs have the same square.'],['x^2+25≥25','It never reaches zero, so no real linear factor can vanish.','The opposite brackets would produce a difference of squares.']]):
 reuse(1,'Choose the complete factorization.',['(5x − 6)²','(5x − 6)(5x + 6)','(25x − 6)(x + 6)','(5x − 36)(5x + 1)'],1),
 reuse(4,'Which x-value is excluded from the original expression?',b?['−8','0','8 and −8','8']:['9','−9','9 and −9','None'],b?3:0),
 reuse(6,'Choose the lowest common denominator.',b?['(x + 8)(x − 8)','(x + 8)²(x − 8)','(x − 8)²','(x + 8)²(x − 8)²']:['(x − 2)²(x + 2)','(x + 2)²','(x + 2)(x − 2)','(x + 2)²(x − 2)'],b?1:3),
 b?choice(43,'Evaluate.','[5|6]÷[10|9]',['3/4','4/3','25/27','1/2'],0,[
 ['[5|6]*[9|10]','Flip the second fraction.','Multiplying by its reciprocal undoes division.'],['[45|60]=[3|4]','Multiply and divide both levels by 15.','Check by multiplying three quarters of ten ninths.']]):
 choice(28,'Evaluate.','[3|4]-[1|6]',['2/3','1/2','7/12','2/10'],2,[
 ['[9|12]-[2|12]','Convert both fractions into twelfths.','Multiply by 3/3 and 2/2 respectively.'],['[7|12]','Subtract the numerators.','The size of the pieces stays the same.']])
 ]
}
const formula=written(22,'Use the quadratic formula. Show the discriminant and give all exact real solutions.','3x^2+4x-2=0','(-2+sqrt(10))/3,(-2-sqrt(10))/3',[
 ['a=3, b=4, c=-2','Read the signed coefficients.','The constant belongs to the negative term.'],
 ['D=4^2-4(3)(-2)=40','Compute the discriminant.','Subtracting −24 adds 24.'],
 ['x=[-4±@{40}|6]','Apply the formula, dividing the full top by twice a.','Two distinct answers are expected.'],
 ['x=[-4±2@{10}|6]=[-2±@{10}|3]','Extract the factor 4 under the root and divide through by 2.','Both branches have the same denominator.']])
const square=written(21,'Complete the square. Enter all exact roots.','3x^2-18x=6','3+sqrt(11),3-sqrt(11)',[
 ['x^2-6x=2','Divide through by 3.','This puts a 1 in front of x².'],
 ['(-6÷2)^2=9','Square half of −6.','The missing corner has area 9.'],
 ['x^2-6x+9=11','Add 9 to both sides.','Keep the equality balanced.'],
 ['(x-3)^2=11','Group the perfect square.','The two cross products give −6x.'],
 ['x-3=±@{11}','Take both roots.','Two distances from 3 work.'],
 ['x=3±@{11}','Add 3 to both branches.','Their average is 3.']])
const quartic=written(24,'Solve by substitution for all real x.','x^4-29x^2+100=0','-5,-2,2,5',[
 ['u=x^2, u^2=x^4','Name the repeated power.','The fourth power is a square of a square.'],
 ['u^2-29u+100=0','Substitute.','The middle power now acts like a first power.'],
 ['(u-4)(u-25)=0','Find the factor pair.','The two negatives add to −29.'],
 ['x^2=4  or  x^2=25','Set each factor to zero and restore x².','Each possible u gives a separate equation.'],
 ['x=±2, ±5','Take both signs for both roots.','Check by squaring each value.']])
const radical=written(18,'Solve and show your check for extraneous roots.','@{2x+15}=x','5',[
 ['x≥0','The principal root is nonnegative.','Reject any negative output.'],
 ['2x+15=x^2','Square both sides.','This can add a false root.'],
 ['x^2-2x-15=0','Subtract the left from the right.','The sign on each term changes.'],
 ['(x-5)(x+3)=0','The product is −15 and the sum is −2.','One factor must vanish.'],
 ['x=5  or  x=-3','Set each factor equal to zero.','Test each candidate separately.'],
 ['@{25}=5,  @{9}≠-3','Only 5 passes in the original.','The negative candidate fails before squaring.']], 'list',{reject:'-3',rejection:'The negative candidate fails when you restore the root sign.'})
const add=written(7,'Add and reduce. Give the original excluded values.','[3|x+2]+[2|x-2]','(5x-2)/(x^2-4)',[
 ['x≠±2','Exclude both bottom zeros.','They are still excluded after adding.'],
 ['[3(x-2)+2(x+2)|(x+2)(x-2)]','Supply each missing factor on top.','Each fraction was multiplied by one.'],
 ['[3x-6+2x+4|x^2-4]','Expand both products.','The bottom uses a difference of squares.'],
 ['[5x-2|x^2-4]','Combine like terms.','Neither factor cancels.']],'expr',{excluded:'-2,2'})
function secondPart(b){
 let take=id=>question(id,b?6:5)
 return [b?formula:take(22),take(23),b?square:take(21),b?quartic:take(24),
 take(38),take(39),b?radical:take(18),take(40),take(17),take(16),
 b?take(14):written(14,'Combine like radicals. Enter an exact value.','2@{45}-@{80}+@{20}','4sqrt(5)',[
 ['2@{9*5}-@{16*5}+@{4*5}','Find a square factor inside each root.','All three share a factor of 5.'],
 ['6@{5}-4@{5}+2@{5}','Extract those square roots.','The first term has an extra multiplier of two.'],
 ['4@{5}','Add the signed coefficients.','The common radical is unchanged.']],'number'),
 take(41),take(2),take(3),take(45),take(5),b?add:take(7),b?take(9):take(9)]
}
export const exams=['A','B'].map((form,i)=>[...firstPart(i),...secondPart(i)])
export const examQuestion=(t,j)=>t.form?exams[t.form==='B'?1:0][j]:question(j,5)
export const part=(t,j)=>!t.form?'Earlier practice set':j<12?'Part 1 · Multiple choice':'Part 2 · Short answer'

