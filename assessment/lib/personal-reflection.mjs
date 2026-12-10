import {domains,questions,pair,phases,recentStates} from '../public/schema.mjs';

// These are wording triggers on a self-report scale, not diagnostic cut-offs.
const text=(zh,en)=>pair(zh,en);
const join=(items,lang)=>items.map(q=>`“${q.title[lang]}” (${q.score}/10)`).join(lang==='zh'?'、':', ');
const domainFor=q=>domains.find(d=>q.number>=d.start&&q.number<=d.end).id;
const goalDomains={sleep:['sleep'],emotion:['emotion'],body:['body','tension'],work:['life'],relationships:['life'],other:[]};
const strategies={
 thoughts:text('把反复出现的担心写下来，分成「今天能做的」和「暂时无法控制的」。为前者安排一个具体步骤，为后者留一个白天再想的时段。睡前不必强迫自己把所有问题想通。','Write recurring worries down. Separate what you can act on today from what you cannot control. Choose a concrete action for the first group and a daytime time to revisit the rest; you do not need to solve everything at bedtime.'),
 emotions:text('情绪升起时，先为它命名，例如「我现在很烦，也有点委屈」。暂缓重要争论，等自己平静一些，再用「我感到……我需要……」表达需要。记录什么情境最常触发你，而不是责备自己。','When a feeling rises, name it: for example, “I feel irritated and hurt.” Pause important arguments and return when calmer, using “I feel… I need…”. Notice recurring triggers without blaming yourself.'),
 support:text('选一个你信任的人，告诉对方你最近最难承受的部分，并提出具体帮助，例如分担一项任务或留时间听你说。若一直压着不说，可以先写下来，再决定愿意分享多少。','Tell someone you trust which part feels hardest and ask for specific support, such as sharing a task or listening. If speaking feels difficult, write it down first and decide how much you want to share.'),
 settle:text('在安全、安静的地方停一会儿，让肩膀松下来，保持自然舒适的呼吸，不憋气、不追求深呼吸。留意休息后身体是否松一点；反复出现的心悸、头晕或异常血压需要另行了解原因。','Pause somewhere safe and quiet, release your shoulders and breathe naturally without holding or forcing your breath. Notice whether tension eases. Recurrent palpitations, dizziness or unusual blood-pressure readings need a separate assessment.'),
 sleep:text('先固定每天起床的时间，晚上有睡意再上床。观察咖啡、茶、酒精和临睡前屏幕是否与你的睡眠有关，不预设你一定有这些习惯。安排一段安静的睡前过渡时间，避免把睡觉变成必须完成的任务。','Start with a consistent wake-up time and go to bed when sleepy. Check whether caffeine, alcohol or late screen use relate to your sleep, without assuming you have these habits. Allow a quiet wind-down period rather than treating sleep as a task to force.'),
 waking:text('夜间清醒时，尽量不要反复看时间或处理工作。若一直清醒、越来越烦躁，可起身到安全、光线柔和的地方做安静的事，有睡意再回床。第二天记录醒来的情况和白天精神，帮助找出规律。','When awake at night, avoid repeatedly checking the time or doing work. If you remain awake and frustrated, move somewhere safe with soft lighting for a quiet activity and return when sleepy. Note the waking pattern and next-day energy to identify what repeats.'),
 urinary:text('把起夜次数、晚间饮水时间及是否伴随尿痛或特别口渴记录下来。不要为了少起夜而过度限制全天饮水；反复起夜会有不同原因，适合向医生了解，而不是只增加睡眠音轨。','Note how often you wake to pass urine, evening drink timing, and any pain or unusual thirst. Do not excessively restrict daily fluids. Repeated night-time urination can have different causes and deserves discussion with a clinician rather than simply adding sleep audio.'),
 energy:text('把最费力的任务放在自己相对有精神的时段，任务之间留休息空隙。记录休息后是否恢复；若疲惫持续或加重，不要单靠意志硬撑。困倦到注意力下降时，不开车或操作机器。','Place demanding tasks in your more alert periods and leave breaks between them. Notice whether rest restores your energy; persistent or worsening fatigue deserves attention. Do not drive or operate machinery when drowsiness reduces your attention.'),
 comfort:text('记录不适的位置、持续时间、与姿势或活动的关系。选择舒适范围内的活动和休息，不勉强拉伸疼痛处。若持续、加重或影响活动，带着这些记录咨询医护人员，帮助更具体地评估。','Note where discomfort occurs, its duration and any link with posture or activity. Balance rest with movement within a comfortable range; do not force painful stretches. If it persists, worsens or limits activity, bring your notes to a clinician.'),
 food:text('先观察用餐时间、食物和餐后感受，找出是否有重复出现的关联。尽量让用餐规律、进食从容，不凭一次不适就大量戒口。若情绪会改变食欲，留意当时更需要的是食物、休息还是支持；持续不适应进一步评估。','Observe meal timing, food and how you feel afterwards for recurring patterns. Aim for regular, unhurried meals rather than cutting out many foods after one episode. If emotions affect appetite, consider whether you need food, rest or support. Persistent discomfort merits assessment.'),
 life:text('把「影响生活」具体到一件事：是工作难集中、家务负担，还是沟通更容易起冲突？先调整一项可协商的安排，例如任务优先次序或分工。观察事情是否更容易应对，而不只是盯着分数下降。','Make the life impact concrete: difficulty concentrating at work, household demands, or conflict in conversations? Negotiate one practical change, such as priorities or shared responsibilities. Look for everyday life becoming easier, not just a lower score.'),
 overall:text('写下目前最消耗你的事情，以及你已经在做、对自己有帮助的事情。先保留有效的支持，再选择一个最希望改善的方向。担心未来不等于未来一定会出问题，你可以根据实际变化逐步安排支持。','Name what drains you most and what already helps. Keep useful supports in place, then choose the change that matters most to you. Worry about the future does not mean harm is inevitable; plan support around what actually changes.')
};
const strategyFor=q=>({q5:'thoughts',q6:'support',q14:'sleep',q15:'waking',q16:'urinary',q17:'waking',q18:'energy',q19:'energy',q26:'food',q27:'energy',q28:'food',q29:'food',q30:'food',q35:'life',q36:'overall',q37:'support'}[q.id]||({emotion:'emotions',tension:'settle',sleep:'sleep',body:'comfort',life:'life',overall:'overall'}[q.domain]));
const meaning={
 thoughts:text('这说明「让思绪停下来」是你目前较费力的部分：即使事情暂时放下，心里也可能仍在忙。支持可以从整理担心、减少反复思考的负担开始。','Switching off your thoughts is a difficult part of your current experience: your mind may remain busy even when a task is put aside. Start by organising worries and reducing the burden of revisiting them.'),
 emotions:text('这里反映的是情绪出现时的负担与调节需要，不是性格好坏。值得了解哪些情境最消耗你，以及怎样让自己有缓冲和表达需要的空间。','This concerns the load of emotions and the support needed to respond to them, not whether your character is good or bad. Notice demanding situations and make room to pause and express your needs.'),
 support:text('这一回答提示你可能需要更多表达和被支持的空间。重点不是再要求自己撑住，而是了解哪些负担可以有人一起分担。','This response points towards a need for space to express yourself and receive support. Consider what can be shared rather than simply asking yourself to keep pushing through.'),
 settle:text('这里值得关注的是身体是否容易进入紧绷、又难以松下来的状态。需要结合出现情境理解；身体感觉不应一律被归因于情绪。','Notice how easily tension develops and how difficult it is to settle. Context matters; physical sensations should not automatically be attributed to emotions.'),
 sleep:text('入睡这一步对你比较费力，支持重点是帮助日常节奏和睡前状态更适合休息，而不只是要求你提早上床。','Falling asleep is a difficult step for you. Support should consider daily rhythm and the transition into rest rather than simply telling you to go to bed earlier.'),
 waking:text('这里的重点是睡眠连续性或醒后重新入睡，而不只是睡得早不早。了解醒来时的身体感觉、思绪及第二天精神，会比笼统地说「多休息」更有帮助。','The issue here is sleep continuity or returning to sleep, not simply an early bedtime. Notice sensations and thoughts when awake, and next-day energy, rather than relying on a general instruction to rest more.'),
 urinary:text('夜间上厕所本身可能打断休息，因此需要同时了解起夜情况和睡眠，不能把它等同于单纯想太多或放松不够。','Getting up to pass urine may interrupt rest. Consider the urinary pattern alongside sleep rather than equating it with overthinking or insufficient relaxation.'),
 energy:text('你关注的不只是有没有休息，而是休息后能否恢复、白天够不够精神。调整是否有帮助，可以从日常活动是否更容易应对来观察。','The concern is not only whether you rest, but whether rest feels restorative and you have energy during the day. Notice whether everyday activities become easier to manage.'),
 comfort:text('这个具体部位或不适值得被单独照顾。了解出现时间、持续情况与活动的关系，有助于找到更合适的下一步，而不是把所有疼痛当作同一种问题。','This particular discomfort deserves individual attention. Its timing, duration and relation to activity can help guide the next step rather than treating all pain as the same problem.'),
 food:text('这一部分涉及进食体验或情绪与饮食的联系，不能只用意志力或「吃清淡一点」概括。先了解什么时候、怎样不舒服，才能选择合适的调整。','This concerns eating experiences or the connection between emotions and eating. It needs more than willpower or generic food advice; identify when and how difficulties occur before choosing changes.'),
 life:text('这些回答让我们看到感受已经怎样进入工作、家庭或日常生活。建议需要包括现实中的安排和支持，不能只停在让你放松。','These responses show how your experience reaches work, home or everyday life. Guidance should include practical arrangements and support, not only relaxation.'),
 overall:text('这里记录的是你对生活品质、未来或长期负担的感受。担心值得被听见，但它不是身体将要出问题的预测；重点是把需要的帮助具体化。','This reflects how you experience quality of life, future concerns or ongoing demands. Worry deserves to be heard, but it does not predict future illness; make the support you need concrete.')
};

export function personalize(r,answers){
 if(r.status!=='complete')return r;
 const items=questions.filter(q=>answers[q.id]!==null).map(q=>({id:q.id,title:q.text,score:answers[q.id],domain:domainFor(q)}));
 const ranked=[...items].sort((a,b)=>b.score-a.score);
 const prominent=ranked.filter(q=>q.score>=7);
 const selected=r.goals.flatMap(g=>goalDomains[g.id]||[]);
 const strength=r.scores.filter(s=>s.complete&&items.filter(q=>q.domain===s.id).every(q=>q.score<=3));
 const explain=s=>{
  const list=items.filter(q=>q.domain===s.id).sort((a,b)=>b.score-a.score), max=list[0]?.score;
  const peaks=list.filter(q=>q.score===max).slice(0,2);
  const explanation=text(
   !s.complete?`这一方向有未确定的答案，所以暂不提供完整平均分。已回答的项目中，${join(peaks,'zh')}最值得进一步了解；没有测量的血压不会被当作正常。`:max===1?'这一方向的项目你都选择了「完全没有」。目前没有报告这些困扰，可继续保持对你有帮助的日常安排。':max<=3?`你在这一方向的评分都在量表较低端（最高 ${max}/10），目前报告的困扰较少。保留有帮助的习惯，同时留意之后是否有变化。`:`这一方向中，${join(peaks,'zh')}是你评分较高的感受。${max>=7&&Number(s.display)<5?'平均分不高，但这项具体困扰仍值得单独照顾。':'接下来的调整可以先从这些具体感受开始，而不必同时改变所有事情。'}`,
   !s.complete?`An uncertain answer means there is no complete average here. Among answered items, ${join(peaks,'en')} deserves clarification; unmeasured blood pressure is not treated as normal.`:max===1?'You selected “not at all” for every item in this area. No difficulties in these items were reported today; keep routines that support you.':max<=3?`All answers in this area are near the lower end of the scale (highest ${max}/10), indicating fewer reported difficulties here. Keep helpful habits and notice any changes.`:`Your more prominent responses here were ${join(peaks,'en')}. ${max>=7&&Number(s.display)<5?'The average is not high, but this specific difficulty still deserves individual attention.':'These specific experiences offer a starting point without needing to change everything at once.'}`);
  if(max>=4){const m=meaning[strategyFor(peaks[0])];explanation.zh+=' '+m.zh;explanation.en+=' '+m.en;}
  return explanation;
 };
 const headline=ranked.filter(q=>q.score>1).slice(0,3);
 const summary=[text(
  r.allMinimum?'你这次没有报告问卷列出的困扰。报告可以帮助你辨认值得保持的日常支持；若你仍有问卷没有涵盖的担心，也值得单独说出来。':`看完你这次的回答，值得先照顾的是：${join(headline,'zh')}。${prominent.length?'这些是你在量表上标得较明显的体验，值得逐项理解，不能只看六个平均分。':'这些是你本次相对较高的回答，不等于已经达到某种疾病程度。'}`,
  r.allMinimum?'You did not report difficulties in the listed items today. This report can help you preserve supportive routines; concerns not covered by these questions still deserve a conversation.':`Your responses point first towards ${join(headline,'en')}. ${prominent.length?'You marked these experiences prominently on the scale; they deserve attention beyond the six averages.':'These are your relatively higher responses today, not a measure of clinical severity.'}`)];
 if(strength.length)summary.push(text(`相对稳定的部分包括「${strength.map(s=>s.title.zh).join('、')}」：这些方向所有已答项目都在较低端。你并不是每一个方面都同样吃力，可以把现有的稳定习惯作为调整的基础。`,`Relatively settled areas include ${strength.map(s=>s.title.en).join(', ')}: all answered items there were near the lower end. Not every area is equally difficult; existing supportive routines can be a useful foundation.`));
 else if(!r.allMinimum)summary.push(text('本次没有一个完整方向的所有项目都落在量表较低端。与其要求自己一次处理所有事情，不如先围绕最困扰你、最影响生活的部分安排支持。','No complete area had every item near the lower end today. Rather than trying to address everything at once, prioritise what troubles you most and affects everyday life.'));
 const patterns=[];
 const high=id=>answers[id]>=7;
 if(high('q5')&&['q14','q15','q17'].some(high))patterns.push(text('你同时报告了思绪停不下来和睡眠上的明显困扰。这提示我们要把白天的心理负担与夜间休息一起了解：可以观察夜间清醒时是否也在反复想事情。仅凭这次回答不能确定谁导致谁，但不应只给你一首睡眠音轨就结束。','You reported both persistent thoughts and prominent sleep difficulties. It is worth looking at daytime mental load alongside night-time rest: notice whether thoughts also recur when awake at night. These answers do not establish which causes which; a sleep track alone is not a complete response.'));
 if(['q1','q2','q4','q5'].some(high)&&['q31','q32'].some(high))patterns.push(text('情绪困扰同时延伸到了工作或关系。支持的重点不只是让心情好一点，也包括减少现实中的负担、改善沟通和获得具体帮助。','Emotional difficulties are also reaching work or relationships. Support should address practical demands, communication and help from others, as well as how you feel.'));
 if(high('q30')&&['q28','q29','q26'].some(high))patterns.push(text('你报告情绪会影响饮食，同时有食欲或进食后的困扰。可以一起记录当时的情绪、用餐情况和身体感受，观察重复的关联，不急着把所有不适归因于情绪或某一种食物。','You reported that emotions affect eating alongside appetite or meal-related difficulties. Track feelings, meals and physical sensations together for repeating patterns without assuming emotions or a particular food explain everything.'));
 if(['q14','q15','q17'].some(high)&&['q18','q19'].some(high))patterns.push(text('睡眠困难也伴随着醒后或白天的疲惫。评估改善时，除了看睡了多久，也要看白天是否更能应付日常；若一直受影响，值得获得针对睡眠的专业帮助。','Sleep difficulties occur alongside tiredness after waking or during the day. Look for better daytime functioning as well as sleep duration; ongoing impact deserves sleep-focused professional support.'));
 const phase=phases.find(x=>x.id===r.context.phase), state=recentStates.find(x=>x.id===r.context.recentState);
 if(phase||state)summary.push(text(`你也提到${[phase?.label.zh,state?.label.zh].filter(Boolean).join('，')}。建议会从你当前可承受的节奏出发，不把调整变成额外压力。`,`You also described ${[phase?.label.en,state?.label.en].filter(Boolean).join('; ')}. Start at a manageable pace so that making changes does not become another demand.`));
 const candidateDomains=[...new Set([...prominent.map(q=>q.domain),...selected,...r.highlighted])];
 const priorities=candidateDomains.length?candidateDomains:['overall'];
 const plan=priorities.map(id=>{
  const list=ranked.filter(q=>q.domain===id), peak=list[0];
  const keys=[...new Set(list.filter(q=>q.score>=7).map(strategyFor))];
  if(!keys.length)keys.push(peak.score>1?strategyFor(peak):({emotion:'support',tension:'settle',sleep:'sleep',body:'comfort',life:'life',overall:'overall'}[id]));
  const why=peak.score>1?text(`因为你在「${peak.title.zh}」给了 ${peak.score}/10，先从这一点安排支持。`,`You rated “${peak.title.en}” ${peak.score}/10, so this is a concrete starting point.`):text('这一方向没有报告明显困扰；若这是你主动选择的关注方向，可以以保持舒适和观察变化为主。','You did not report difficulty in this area; if it is your chosen focus, concentrate on maintaining comfort and noticing changes.');
  return {id,title:domains.find(d=>d.id===id).title,why,actions:keys.slice(0,3).map(k=>strategies[k]),observe:text('接下来几天，留意相关感受出现的情境、持续多久，以及生活有没有更容易应对。记录有帮助和没有帮助的做法，方便再调整。','Over the next few days, notice when this experience occurs, how long it lasts and whether daily life feels easier. Keep track of what helps and what does not, so you can adjust.')};
 });
 const focus=r.goals.map(g=>{
  const relevant=ranked.filter(q=>(goalDomains[g.id]||[]).includes(q.domain)&&q.score>1).slice(0,2);
  return {title:g.label,text:relevant.length?text(`你希望关注这一方向，而回答中「${relevant.map(q=>q.title.zh).join('、')}」提供了具体起点。下面的建议会围绕这些感受，兼顾你希望生活有什么改变。`,`This is an area you want to support. Your responses about ${relevant.map(q=>q.title.en).join(' and ')} provide specific starting points for the guidance below.`):text('这是你主动选择的需要，即使相关分数不高，也值得被听见。可以进一步说明你最希望哪一件日常事情变得更轻松，避免只围绕分数讨论。','This is a need you chose, and it matters even without a high score. Identify the everyday change you most want rather than discussing scores alone.')};
 });
 // Keep the approved catalog and existing membership-protected detail links.
 const recs=r.recommendations.filter(a=>a.id!=='be-positive'||r.goals.some(g=>g.id==='emotion')||ranked.some(q=>q.domain==='emotion'&&q.score>=4));
 const hasSleep=ranked.some(q=>q.domain==='sleep'&&q.score>=7);
 if(hasSleep&&!r.chestFollowup&&!recs.some(a=>a.id==='deep-relaxing-sleep'))recs.unshift({id:'deep-relaxing-sleep',name:text('深度放松睡眠','Deep Relaxing Sleep'),en:'Deep Relaxing Sleep',tag:text('REST · 放松与睡眠','REST · Relaxation & sleep'),href:'https://frequencies-clinic.learnworlds.com/detail-deep-relaxing-sleep'});
 const recommendations=recs.map(a=>{
  const sleep=a.id==='deep-relaxing-sleep';
  const basis=ranked.filter(q=>q.domain===(sleep?'sleep':'emotion')&&q.score>1).slice(0,2);
  const reason=basis.length?text(`推荐理由：你在${join(basis,'zh')}报告了相关体验。${sleep?'这首可以作为睡前安静过渡时的聆听选择，配合作息调整；留意听后是否更容易松下来。':'这首提供一个温和照顾情绪的聆听主题，不代表你是「负面的人」，也不要求你压下真实感受。留意听后是否更容易平静地面对眼前的事情。'}`,`Why this fits: you reported ${join(basis,'en')}. ${sleep?'Consider this track during a quiet wind-down alongside sleep-routine changes. Notice whether you find it easier to settle afterwards.':'This offers a gentle theme for emotional self-care. It does not label you as negative or ask you to suppress feelings. Notice whether you feel more able to approach the present situation calmly.'}`):text('你主动选择了这一关注方向，所以把这首列作可尝试的聆听选择；不是因为你的答案显示了严重问题。是否保留，以自己的舒适度和实际体验为准。','This is offered because you selected this focus, not because your answers establish a serious problem. Keep it only if it feels comfortable and useful.');
  return {...a,reason,use:text('选一个安全、无需保持驾驶或操作警觉的休息时段，按音轨详情指引、以舒适音量聆听。不需要为了追求效果不断延长；若不舒服或没有帮助，可以停止并调整。','Choose a safe resting period when you do not need to drive or operate equipment. Follow the track guidance at a comfortable volume. There is no need to keep extending listening to force a result; stop or change approach if it is uncomfortable or unhelpful.')};
 });
 const impact=['q31','q32','q33','q34','q35'].some(high);
 return {...r,scores:r.scores.map(s=>({...s,interpretation:explain(s)})),summary,patterns,focus,personalPlan:plan,recommendations,
 support:text(impact?'你的回答显示日常生活也受到明显影响，不需要只靠自己或只靠音疗撑着。建议把报告带给合适的医护或心理专业人员，一起了解原因和可用的支持；同时也可以请 FC 团队协助梳理日常安排。':'如果你希望有人一起梳理，可以联系 FC 团队，说说最困扰你的部分、尝试过什么，以及你希望得到怎样的帮助。如果困扰持续、加重或影响日常生活，也应寻求合适的专业评估。',impact?'Your answers show notable everyday impact. You do not need to rely on yourself or audio alone. Consider discussing this report with an appropriate health or mental-health professional to explore causes and support; the FC team can also help you discuss everyday routines.':'If you would like someone to help you reflect, contact the FC team about what troubles you, what you have tried and what support you want. Persistent, worsening or disruptive concerns also deserve appropriate professional assessment.'),
 energy:text('若你对 Energy Reset／能量调理有兴趣，可联系 FC 团队了解具体服务过程、费用、适合情况和限制，再自行决定是否参加。它是可选的身心关怀服务；本次分数不代表你必须购买，也不能据此判断疗效或替代必要的医疗照护。','If Energy Reset interests you, ask the FC team about the process, cost, suitability and limitations before deciding. It is an optional wellbeing service; these scores do not mean you need to buy it or establish its effectiveness, and it does not replace necessary healthcare.'),
 conclusion:text('这份报告的价值，是把你的感受整理成可理解、可讨论的方向。先从最影响你的一个具体困扰开始，同时保留已经有帮助的习惯；你可以根据实际体验调整，也可以带着报告寻求支持。','Use this report to turn your experiences into clear starting points for reflection and support. Begin with one difficulty that matters most while keeping habits that already help. Adjust according to your experience and bring this report to a support conversation.')};
}
