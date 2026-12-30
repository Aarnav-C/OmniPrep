import type {Exam,Question} from './model'
const catalog=[
['SAT','US','College','400–1600','Math|Reading and Writing','Undergraduate admissions with digital math and literacy modules.'],
['ACT','US','College','1–36','English|Math|Reading|Science|Writing','College readiness across core subjects and optional sections.'],
['AP','US','School','1–5 per course','Calculus|Biology|English|Physics|Chemistry|History|Statistics','Advanced Placement courses and subject exams.'],
['IB','Global','School','Up to 45 diploma points','Language|Math|Sciences|Individuals and Societies|Arts','Diploma Programme subject groups and interdisciplinary work.'],
['GRE','Global','Graduate','130–170 per reasoning section','Quantitative Reasoning|Verbal Reasoning|Analytical Writing','Quantitative, verbal and written reasoning for graduate study.'],
['GMAT','Global','Graduate','205–805','Quantitative Reasoning|Verbal Reasoning|Data Insights','Business school admissions and data analysis.'],
['LSAT','US & Canada','Graduate','120–180','Logical Reasoning|Reading Comprehension|Argumentative Writing','Evaluate arguments and analyze passages for law school.'],
['MCAT','US & Canada','Graduate','472–528','Chemical and Physical Foundations|Critical Analysis|Biological Foundations|Psychological Foundations','Medical school admissions and scientific reasoning.'],
['TOEFL','Global','Language','1–6 bands','Reading|Listening|Speaking|Writing','Academic English skills for international study.'],
['IELTS','Global','Language','0–9 bands','Listening|Reading|Writing|Speaking','Academic and general English proficiency.'],
['Duolingo English Test','Global','Language','10–160','Reading|Listening|Speaking|Writing','Adaptive English proficiency and integrated communication.'],
['JEE','India','College','Varies by paper','Math|Physics|Chemistry','Engineering entrance preparation for Main and Advanced.'],
['NEET','India','College','Up to 720','Physics|Chemistry|Biology','Science preparation for undergraduate medical admissions.'],
['Gaokao','China','College','Varies by province','Chinese|Math|English|Physics|Chemistry|Biology|History','National college entrance subjects and regional electives.'],
['PSAT','US','School','320–1520','Math|Reading and Writing','Math and language practice for the PSAT/NMSQT.'],
['GCSE','UK','School','Varies by board','Math|English|Biology|Physics|Chemistry|History','Secondary school qualifications across core subjects.'],
['A Levels','UK','School','A*–E','Math|English|Biology|Physics|Chemistry|History','Advanced subject qualifications for university entry.'],
['CAT','India','Graduate','Scaled score and percentile','Quantitative Ability|Verbal Reasoning|Data Insights','Management entrance reasoning and data interpretation.'],
['PTE Academic','Global','Language','10–90','Speaking|Writing|Reading|Listening','English language practice for study abroad.'],
['UCAT','UK & ANZ','College','Scaled by section','Verbal Reasoning|Quantitative Reasoning|Decision Making|Situational Judgement','Clinical aptitude and decision making.'],
['CLAT','India','College','Varies by paper','English|Logical Reasoning|Legal Reasoning|Quantitative Techniques','Law admission reasoning and comprehension.'],
['CUET','India','College','Varies by subject','English|Math|Physics|Chemistry|Biology|Logical Reasoning','Undergraduate entrance language, domain and aptitude subjects.']
]
// Each item uses a short cue followed by a worked explanation and three distractors.
const sets:Record<string,string[][]>={
 English:[
 ['Words in context','The witness gave a lucid account that even the youngest juror could follow. What does “lucid” mean here?','Clear|Lengthy|Biased|Incomplete','Consider what a young listener could follow.','The phrase “could follow” indicates ease of understanding. A lucid account is clear.'],
 ['Standard English conventions','Which verb completes the sentence? The collection of rare maps ___ in the library.','belongs|belong|are belonging|have belonged','Identify the head noun before the preposition.','The subject is the singular noun “collection.” The intervening phrase “of rare maps” does not change the verb.'],
 ['Information and ideas','Researchers recorded twice as many bats near dark paths as near lit paths. Both paths had similar tree cover. Which claim is best supported?','More bats were observed near dark paths.|All bats avoid artificial light.|Tree cover caused the difference.|Lighting doubled the bat population.','Separate the actual observation from possible causes.','The counts show an association. The study neither proves causation nor describes all bats.'],
 ['Expression of ideas','The trail was steep. ___, the hikers reached camp ahead of schedule. Which transition fits?','Nevertheless|Consequently|For example|Similarly','Does the outcome contradict an expectation?','A steep trail might slow hikers down. The early arrival contrasts with that expectation.'],
 ['Standard English conventions','Which sentence is punctuated correctly?','The storm passed, and we left.|The storm passed, we left.|The storm, passed and we left.|The storm passed and, we left.','Look for two independent clauses.','Join two independent clauses with a comma followed by a coordinating conjunction such as “and.”'],
 ['Information and ideas','A library extended its weekend hours in May. Visits rose 12% that month, when exams also began. What limits the claim that longer hours caused the increase?','Exam season may have affected visits.|The library opened on weekends.|May has 31 days.|Visits were counted as a percentage change.','Look for another factor that changed at the same time.','Exam preparation could independently increase library use. A comparison period with similar exams would help isolate the effect.'],
 ['Words in context','“The engineer tempered her enthusiasm after seeing the costs.” What is the closest meaning of “tempered”?','Moderated|Announced|Intensified|Justified','Compare her reaction before and after learning the cost.','The costs led her to restrain or moderate her enthusiasm.'],
 ['Expression of ideas','Which version conveys the idea most concisely without changing its meaning?','The team collaborated.|The team collaborated together.|The team collectively collaborated together.|Together the team mutually collaborated.','What idea is already implied by collaboration?','Collaborating already implies working together, so the extra modifiers are redundant.']
 ],
 Logic:[
 ['Assumptions','A museum predicts that lowering ticket prices will increase ticket revenue. What must be true?','Attendance will rise enough to offset the lower price.|Operating costs will fall.|The museum will extend its hours.|All visitors will buy souvenirs.','Revenue equals price times quantity.','At a lower price, the number of paid visits must rise by enough to increase the product.'],
 ['Inference','All finalists submitted essays. No late submission was accepted. All finalist essays were accepted. Which statement follows?','No finalist essay was late.|All accepted essays were finalists.|Every early submission was accepted.|No finalist submitted an essay.','Follow the conditions from finalist to accepted.','Every finalist essay was accepted. A late essay could not be accepted, so none was late.'],
 ['Evaluating arguments','Students who attend tutoring earn higher grades. Which fact most weakens the claim that tutoring causes this gap?','Attendees had higher grades before tutoring.|Tutoring is free.|Sessions meet weekly.|Tutors cover several subjects.','Look for an existing difference between the groups.','Prior achievement can explain the gap independently of the tutoring.']
 ],
 Physics:[
 ['Mechanics','A net force of 18 N acts on a 3 kg cart. What is its acceleration?','6 m/s²|54 m/s²|15 m/s²|3 m/s²','Use F = ma.','Divide net force by mass. 18 ÷ 3 gives 6 m/s².'],
 ['Energy','A ball with mass 2 kg moves at 4 m/s. Find its kinetic energy.','16 J|8 J|32 J|4 J','Kinetic energy depends on the square of speed.','Compute ½mv² = ½ × 2 × 16 = 16 joules.'],
 ['Electricity','A 6 Ω resistor carries 2 A. What is the potential difference?','12 V|3 V|8 V|4 V','Recall Ohm’s law.','Multiply current by resistance. V = 2 × 6 = 12 volts.']
 ],
 Chemistry:[
 ['Atomic structure','How many protons are in a neutral atom with atomic number 8?','8|4|16|0','Recall the definition of atomic number.','Atomic number counts protons. Neutrality also implies eight electrons.'],
 ['Stoichiometry','How many moles are in 36 g of water with molar mass 18 g/mol?','2|18|0.5|36','Divide mass by molar mass.','36 g divided by 18 g/mol equals 2 mol.'],
 ['Bonding','Which interaction holds the ions of a sodium chloride crystal together?','Electrostatic attraction|Hydrogen bonds|Metallic bonds|Electron pair sharing','Consider the charges on sodium and chloride ions.','Positive and negative charges attract. The crystal consists of oppositely charged ions.']
 ],
 Biology:[
 ['Cell biology','Which organelle is the main site of aerobic ATP production in a typical animal cell?','Mitochondrion|Nucleus|Lysosome|Golgi apparatus','Think of cellular respiration.','Most ATP from aerobic respiration is produced by oxidative phosphorylation at the inner mitochondrial membrane.'],
 ['Genetics','In a simple Mendelian cross Aa × Aa, what fraction of offspring is expected to be aa?','1/4|1/2|3/4|1','Each parent contributes one allele.','Each parent passes a with probability ½. Multiply the independent probabilities to get ¼.'],
 ['Ecology','Which group converts sunlight into stored chemical energy?','Photosynthetic producers|Primary consumers|Secondary consumers|Fungal decomposers','Look at the base of a food chain.','Producers use light energy to synthesize energy-rich organic compounds.']
 ],
 History:[['Source analysis','Which is a primary source for a study of a historical election?','A diary written by a voter that day|A modern textbook|A later encyclopedia|A recent historical novel','Look for direct evidence from the period.','The diary provides a firsthand account, though its point of view still needs evaluation.']],
 Calculus:[['Differentiation','What is the derivative of 3x² + 4 at x = 2?','12|16|6|4','Apply the power rule to each term.','The derivative is 6x. At x = 2 this equals 12.'],['Integration','Find the area under y = 2x from x = 0 to x = 3.','9|6|3|12','Find the antiderivative or use a triangle.','The antiderivative is x². Subtract 0² from 3² to get 9.']],
 Statistics:[['Descriptive statistics','What is the median of 1, 4, 6, 9, 30?','6|10|9|4','Locate the middle ordered observation.','The third of five observations is the median, 6.']],
 Chinese:[['词语理解','“他做事一丝不苟”中，“一丝不苟”是什么意思？','十分认真|非常着急|毫无耐心|漫不经心','想一想这个词形容的做事态度。','“一丝不苟”强调做事认真细致，连最细微的地方也不马虎。']],
 Arts:[['Visual analysis','In a drawing, parallel tracks seem to converge in the distance. Which technique creates this effect?','Linear perspective|Collage|Stippling|Impasto','Look for a vanishing point.','Lines converging at a vanishing point create an illusion of depth.']],
 Psychology:[['Memory','Which is an example of retrieval practice?','Recalling a definition with the book closed|Rereading a definition|Highlighting a definition|Copying a definition','Consider when information must be recalled from memory.','Retrieval involves actively recalling information without looking at the original material.']],
 Speaking:[['Spoken responses','Which opening directly answers “Do you prefer a busy city or a quiet town, and why?”','I prefer a quiet town because I can cycle in peace.|Both places are different.|There are many cities.|I was born on a Tuesday.','Identify both parts of the question.','A clear response states a preference and immediately supports it with a relevant reason.']],
 Listening:[['Listening for detail','Transcript: “The lecture was moved from Tuesday to Thursday, but the room is unchanged.” What changed?','The day|The subject|The room|The speaker','Listen for the contrast after “but.”','The speaker names two different days and explicitly confirms that the room stayed the same.']]
}
sets.Math=[]
for(let i=0;i<15;i++){
 const x=i+2,a=i%4+2,b=i+3,c=a*x+b
 const row=(topic:string,prompt:string,v:number,hint:string,why:string)=>sets.Math.push([topic,prompt,[v,v+1,v-2,v+4].join('|'),hint,why])
 row('Algebra',`If ${a}x + ${b} = ${c}, what is the value of x?`,x,`Subtract ${b} from both sides first.`,`This leaves ${a}x = ${a*x}. Divide both sides by ${a} to get x = ${x}.`)
 row('Advanced math',`The function f is defined by f(x) = x² − ${x}x + ${b}. What is f(${x+1})?`,x+1+b,'Factor the first two terms as x(x − '+x+').',`At x = ${x+1}, the product is ${x+1} × 1. Add ${b} to get ${x+1+b}.`)
 row('Geometry and trigonometry',`A right triangle has legs of length ${3*x} and ${4*x}. How long is the hypotenuse?`,5*x,'Apply the Pythagorean theorem.',`The sum of the squares is ${25*x*x}. Its positive square root is ${5*x}.`)
 row('Problem-solving and data analysis',`A store discounts a $${x*20} jacket by 15%. What is the sale price in dollars?`,17*x,'Find the percentage of the original price remaining.',`After a 15% discount, 85% remains. Multiply ${x*20} by 0.85 to get ${17*x}.`)
}
const family=(s:string)=>sets[s]?s:/Quantitative|Data Insights/.test(s)?'Math':/Logic|Legal|Decision|Situational/.test(s)?'Logic':/Biological|Sciences|Science/.test(s)?'Biology':s.startsWith('Chemical')?'Chemistry':s.startsWith('Psych')?'Psychology':s.startsWith('Individuals')?'History':'English'
function uuid(n:number){return '00000000-0000-4000-8000-'+String(n).padStart(12,'0')}
export const exams:Exam[]=catalog.map(([name,region,category,scoring_scale,names,description],i)=>({
 id:uuid(i+1),slug:name.toLowerCase().replaceAll(' ','-'),name,region,category,description,scoring_scale,
 sections_json:names.split('|').map(name=>({name,topics:[...new Set(sets[family(name)].map(q=>q[0]))]}))
}))
export function bank(exam:Exam):Question[]{
 const index=exams.findIndex(x=>x.id===exam.id)
 if(index<0)return []
 return exam.sections_json.flatMap(({name},section)=>sets[family(name)].map(([topic,prompt,choices,hint,explanation],i)=>{
 const options_json=choices.split('|'), correct_answer=(i*3+section+index+1)%4
 options_json.splice(correct_answer,0,options_json.shift()!)
 return {id:uuid((index+1)*10000+section*1000+i),exam_id:exam.id,section:name,topic,prompt,hint,explanation,steps:[hint,explanation],options_json,correct_answer,source:'OmniPrep',
 difficulty:(['Easy','Medium','Hard'] as const)[i%3],breakdown:options_json.map((s,j)=>j===correct_answer?explanation:`“${s}” does not follow from the given information. ${explanation}`)}
 }))
}
