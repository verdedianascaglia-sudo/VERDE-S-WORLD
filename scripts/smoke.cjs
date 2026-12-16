#!/usr/bin/env node
// Lightweight browser-free smoke test for app boot and one playable answer.
const fs = require('node:fs');
const vm = require('node:vm');
const root = require('node:path').resolve(__dirname, '..');
const read = p => fs.readFileSync(require('node:path').join(root, p), 'utf8');
const index = read('index.html');
const scripts = [...index.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim());
if (scripts.length !== 1) throw new Error('Expected exactly one inline application script');
const elements = new Map();
function element() {
  const classes = new Set();
  const classList = {
    add(...names){ names.forEach(name=>classes.add(name)); },
    remove(...names){ names.forEach(name=>classes.delete(name)); },
    contains(name){ return classes.has(name); },
    toggle(name, force){ const next=force===undefined?!classes.has(name):!!force; if(next)classes.add(name);else classes.delete(name);return next; }
  };
  const el = { children: [], style: {}, classList,
    appendChild(child){ this.children.push(child); return child; },
    querySelectorAll(selector){ const found=[]; const visit=node=>{ for(const child of node.children||[]){ if(selector==='button'&&child.tagName==='BUTTON'||selector==='.option'&&String(child.className||'').split(/\s+/).includes('option'))found.push(child); visit(child); } }; visit(this); return found; }, setAttribute(name,value){ this[name]=String(value); }, getAttribute(name){ return this[name]??null; }, addEventListener(){}, textContent:'', innerHTML:'', value:'',
    disabled:false, className:'' };
  let html='';
  Object.defineProperty(el,'innerHTML',{get(){return html;},set(value){html=String(value);this.children=[];}});
  return el;
}
const local = new Map();
const alerts=[];
let failStorageWrites=false;
let lastBlob=null;
class FakeBlob { constructor(parts, options={}) { this.parts=parts; this.type=options.type||''; } }
class FakeFileReader { readAsText(file) { this.result=file.content; if(this.onload)this.onload(); } }
const document = {
  visibilityState:'visible', documentElement:{dataset:{}},
  getElementById(id){ if(!elements.has(id)) elements.set(id, element()); return elements.get(id); },
  createElement(tagName='div'){ const el=element(); el.tagName=String(tagName).toUpperCase(); el.click=()=>{}; return el; }, addEventListener(){}, 
};
const context = {
  alerts,
  __getLastBlob(){return lastBlob;},
  __setStorageFailure(value){failStorageWrites=!!value;},
  console, document, navigator:{onLine:true}, localStorage:{
    getItem(k){return local.get(k)||null;}, setItem(k,v){if(failStorageWrites)throw new Error('simulated quota exceeded');local.set(k,String(v));}, removeItem(k){local.delete(k);}
  },
  window:{addEventListener(){}}, URL:{createObjectURL(blob){lastBlob=blob;return 'blob:smoke';},revokeObjectURL(){}}, Blob:FakeBlob, FileReader:FakeFileReader, setTimeout(){}, alert(message){alerts.push(String(message));}, confirm(){return true;}, location:{reload(){}}, Date, Math, JSON, Object, Array, String, Number, Set,
};
context.window.addEventListener = () => {}; 
for (const match of index.matchAll(/\bid=[\"']([^\"']+)[\"']/g)) context[match[1]] = document.getElementById(match[1]);
vm.createContext(context);
if(context.gameProgress) context.gameProgress.role='progressbar'; // The fake DOM does not parse static HTML attributes.
vm.runInContext(read('bank.js')+'\n'+read('stories.js')+'\nglobalThis.STORIES=window.STORIES;\n'+scripts[0]+String.raw`
const areas=['it','pl','en','brain'];
// The home screen must be fully usable in all three languages, not only after entering a world.
for(const [lang,expected] of [
 ['it',{welcome:'Ciao, Verde! Benvenuta nella tua avventura! 🌟',worlds:'🌈 I quattro mondi',journey:'📚 Il tuo viaggio',stories:'📖 Storie magiche',storyLabel:'Storie lette',how:'ℹ️ Come si gioca',install:'⬇️ Installa app',installHelp:'Per installare:'}],
 ['pl',{welcome:'Cześć, Verde! Witaj w swojej przygodzie! 🌟',worlds:'🌈 Cztery światy',journey:'📚 Twoja podróż',stories:'📖 Magiczne opowieści',storyLabel:'Przeczytane opowieści',how:'ℹ️ Jak grać',install:'⬇️ Zainstaluj aplikację',installHelp:'Aby zainstalować:'}],
 ['en',{welcome:'Hello, Verde! Welcome to your adventure! 🌟',worlds:'🌈 The four worlds',journey:'📚 Your journey',stories:'📖 Magical stories',storyLabel:'Stories read',how:'ℹ️ How to play',install:'⬇️ Install app',installHelp:'To install:'}]
]){
 setHomeLanguage(lang);
 if(document.documentElement.lang!==lang||localStorage.getItem('verdeHomeLanguage')!==lang||homeWelcome.textContent!==expected.welcome||homeWorldsHeading.textContent!==expected.worlds||homeJourneyTitle.textContent!==expected.journey||homeStoriesBtn.textContent!==expected.stories||homeStoriesLabel.textContent!==expected.storyLabel||homeHowBtn.textContent!==expected.how||homeInstallBtn.textContent!==expected.install) throw new Error('Home screen is not fully localized in '+lang);
 for(const [id,selected] of [['homeLangIt',lang==='it'],['homeLangPl',lang==='pl'],['homeLangEn',lang==='en']])if(document.getElementById(id).getAttribute('aria-pressed')!==String(selected))throw new Error('Home language selector state is not accessible for '+lang);
 installApp();
 if(!alerts.at(-1)?.startsWith(expected.installHelp))throw new Error('PWA install fallback guidance is not localized in '+lang);
 showHow();
 const howExpected=lang==='pl'?'✨ Jak grać':lang==='en'?'✨ How to play':'✨ Come si gioca';
 if(howTitle.textContent!==howExpected||!howIntro.textContent||!howAudioText.textContent||!howProgressText.textContent||!howOfflineText.textContent||!howParentText.textContent)throw new Error('How-to guide is incomplete or untranslated in '+lang);
 const badgeExpected=lang==='pl'?'📚 MAGICZNA BIBLIOTEKA':lang==='en'?'📚 MAGIC STORY LIBRARY':'📚 BIBLIOTECA MAGICA';
 if(storyLibraryBadge.textContent!==badgeExpected||!appFooter.textContent)throw new Error('Story-library badge or footer is not localized in '+lang);
}
setHomeLanguage('it');
setHomeLanguage('pl');openWorld('pl');goHome();
if(document.documentElement.lang!=='pl'||homeWelcome.textContent!=='Cześć, Verde! Witaj w swojej przygodzie! 🌟')throw new Error('Returning from the Polish world did not preserve the Polish home language');
setHomeLanguage('en');openWorld('en');goHome();
if(document.documentElement.lang!=='en'||homeWelcome.textContent!=='Hello, Verde! Welcome to your adventure! 🌟')throw new Error('Returning from the English world did not preserve the English home language');
setHomeLanguage('it');

const balancedSample=selectBalancedQuestions([
 {id:'a1',topic:'Words'},{id:'a2',topic:'Words'},{id:'a3',topic:'Words'},
 {id:'b1',topic:'Numbers'},{id:'b2',topic:'Numbers'},{id:'c1',topic:'Patterns'},{id:'c2',topic:'Patterns'}
],7);
if(balancedSample.length!==7||new Set(balancedSample.map(q=>q.id)).size!==7)throw new Error('Balanced lesson selection returned missing or repeated exercises');
for(let run=0;run<100;run++){const sample=selectBalancedQuestions([{id:'a1',topic:'Words'},{id:'a2',topic:'Words'},{id:'a3',topic:'Words'},{id:'b1',topic:'Numbers'},{id:'b2',topic:'Numbers'},{id:'c1',topic:'Patterns'},{id:'c2',topic:'Patterns'}],7);for(let i=1;i<sample.length;i++)if(sample[i].topic===sample[i-1].topic)throw new Error('Balanced selection produced adjacent topics on randomized run '+run);}

for(let i=1;i<balancedSample.length;i++)if(balancedSample[i].topic===balancedSample[i-1].topic)throw new Error('Balanced lesson selection placed the same subtopic back-to-back');

const recentMistakeCandidates=selectReviewCandidates(['r1'],[{id:'r1',topic:'Numbers'},{id:'r2',topic:'Words'}],['r1']);
if(recentMistakeCandidates.length!==0)throw new Error('A just-answered incorrect exercise was repeated before its cooldown');
const cooledMistakeCandidates=selectReviewCandidates(['r1'],[{id:'r1',topic:'Numbers'},{id:'r2',topic:'Words'}],['r2']);
if(cooledMistakeCandidates.length!==1||cooledMistakeCandidates[0].id!=='r1')throw new Error('An older incorrect exercise did not return to spaced review after its cooldown');
const reviewSample=insertReviewQuestions([
 {id:'a1',topic:'Words'},{id:'b1',topic:'Numbers'},{id:'a2',topic:'Words'},{id:'c1',topic:'Patterns'}
],[{id:'r1',topic:'Numbers'},{id:'r2',topic:'Words'}],2);
if(reviewSample.length!==4||new Set(reviewSample.map(q=>q.id)).size!==4)throw new Error('Review insertion duplicated or removed an exercise');
for(let i=1;i<reviewSample.length;i++)if(reviewSample[i].topic===reviewSample[i-1].topic)throw new Error('Review insertion broke adjacent topic balance');
const repeatedReview=insertReviewQuestions([{id:'x1',topic:'Words'},{id:'x2',topic:'Numbers'}],[{id:'x1',topic:'Words'}],2);
if(repeatedReview.some(q=>q.id==='x1')&&repeatedReview.filter(q=>q.id==='x1').length!==1)throw new Error('Review insertion duplicated an existing exercise');
const originalMastery=state.mastery;
state.mastery={'it::Grammatica':{right:30,total:30}};
if(recommendedTopicLevel('it','Grammatica')!==3) throw new Error('A mastered mission did not advance its own difficulty');
const independentTopic=TOPICS.it.find(topic=>topic!=='Grammatica');
if(!independentTopic||recommendedTopicLevel('it',independentTopic)!==1) throw new Error('Progress in one subject incorrectly raised difficulty in another');
const italianVocabulary=BANK.it.filter(q=>topicCategory(q,'it')==='Lessico e vocabolario');
const crowdedQuestion=italianVocabulary.find(q=>q.id==='it-0280'&&q.q==='Se una strada è «affollata», che cosa significa?');
if(italianVocabulary.length<30||!crowdedQuestion) throw new Error('The reported Italian vocabulary exercise is not reachable in the consolidated mission');
state.mastery=originalMastery;
if(TOPICS.brain.length!==10) throw new Error('Logic missions must be grouped into ten clear categories');
if(BANK.brain.some(q=>!TOPICS.brain.includes(topicCategory(q,'brain')))) throw new Error('A logic exercise is not assigned to a visible category');
const legacyCategory={};
for(const q of BANK.brain){const category=topicCategory(q,'brain');if(legacyCategory[q.topic]&&legacyCategory[q.topic]!==category)throw new Error('A legacy topic splits across categories: '+q.topic);legacyCategory[q.topic]=category;}
world='brain';
state.mastery['brain::Deduzione']={right:15,total:20};
if(mastery('Logic and deduction')!==75) throw new Error('Legacy logic-topic mastery was not preserved after grouping');
state.errors['brain::Deduzione']=['brain-0334'];
startLesson('Logic and deduction');
const firstProgress=Math.round(100/questions.length);
const expectedProgressLabel=(world==='pl'?'Postęp misji':world==='en'?'Mission progress':'Avanzamento della missione')+': 1 / '+questions.length;
if(gameProgress.getAttribute('role')!=='progressbar'||gameProgress.getAttribute('aria-valuenow')!==String(firstProgress)||gameProgress.getAttribute('aria-valuetext')!==expectedProgressLabel) throw new Error('Mission progress is not initialized with a localized accessible value');
if(!questions.some(q=>q.id==='brain-0334')) throw new Error('Legacy logic error was not carried into the grouped review');
for(const area of areas){
  if(!TOPICS[area].length) throw new Error('No mission topics for '+area);
  for(const topic of TOPICS[area]){
    if(!BANK[area].some(q=>topicCategory(q,area)===topic)) throw new Error('Topic not reachable: '+area+'/'+topic);
  }
  if(!TOPICS[area].some(topic=>BANK[area].some(q=>topicCategory(q,area)===topic&&isPlayableQuestion(q)))) throw new Error('No playable mission in '+area);
}
state.errors={};state.recent={};
for(const area of areas){
  openWorld(area);
  for(const topic of TOPICS[area]){
    startLesson(topic);
    if(!questions.length) throw new Error('Mission cannot start for '+area+'/'+topic+' at the initial progress level');
    if(questions.some(q=>Number(q.level||1)>lessonLevel)) throw new Error('Lesson level does not match selected questions for '+area+'/'+topic);
    const eligibleCount=BANK[area].filter(q=>topicCategory(q,area)===topic&&isPlayableQuestion(q)&&Number(q.level||1)<=lessonLevel).length;
    if(questions.length!==Math.min(8,eligibleCount)) throw new Error('Mission did not offer the maximum available fresh challenges for '+area+'/'+topic);
    let previousMissionIds=questions.map(q=>q.id);
    for(let replay=2;replay<=5;replay++){
      const intentionallyWrong=previousMissionIds[0];
      state.errors[lessonId(topic)]=[intentionallyWrong];
      startLesson(topic);
      const currentMissionIds=questions.map(q=>q.id);
      if(previousMissionIds.some(id=>currentMissionIds.includes(id))) throw new Error('Immediate repeat found on replay '+replay+' for '+area+'/'+topic);
      if(!(state.errors[lessonId(topic)]||[]).includes(intentionallyWrong)) throw new Error('Recent incorrect answer was lost instead of being deferred for review in '+area+'/'+topic);
      previousMissionIds=currentMissionIds;
    }
    // Complete every category, not just the first category in each world.
    state.errors={};
    state.recent??={};
    state.recent[lessonId(topic)]=[];
    state.mastery??={};
    state.mastery[lessonId(topic)]={right:0,total:0};
    startLesson(topic);
    const completionIds=questions.map(q=>q.id);
    const sessionsBefore=state.sessions||0;
    if(!completionIds.length||new Set(completionIds).size!==completionIds.length) throw new Error('Full mission starts with repeated or empty questions in '+area+'/'+topic);
    for(let i=0;i<completionIds.length;i++){
      if(qi!==i||questions[qi].id!==completionIds[i]) throw new Error('Full mission stalled or skipped a question in '+area+'/'+topic+'/'+i);
      const expectedProgress=Math.round((i+1)/completionIds.length*100);
      if(gameProgress.getAttribute('aria-valuenow')!==String(expectedProgress)||gameBar.style.width!==expectedProgress+'%') throw new Error('Mission progress did not advance correctly in '+area+'/'+topic+'/'+i);
      const correctButton=answerArea.querySelectorAll('.option').find(button=>button.textContent===questions[qi].a);
      if(!correctButton) throw new Error('Correct answer missing in full mission '+area+'/'+topic+'/'+i);
      correctButton.onclick();checkAnswer();nextQuestion();
    }
    const labels=UI[area]||UI.it;
    if((state.sessions||0)!==sessionsBefore+1||qi!==questions.length||![labels.perfect,labels.completed].includes(resultTitle.textContent)) throw new Error('Full mission did not complete exactly once in '+area+'/'+topic);
    if(area==='it'&&topic==='Lessico e vocabolario'&&BANK.it.filter(q=>topicCategory(q,'it')===topic).length<30) throw new Error('Italian vocabulary mission was not properly consolidated');
  }
}
// Rainbow challenge regression: six unique mixed-topic questions, localized labels and no immediate replay.
for(const area of areas){
 state.errors={};state.recent={};openWorld(area);startMixedChallenge();
 if(questions.length!==6||new Set(questions.map(q=>q.id)).size!==6)throw new Error('Rainbow challenge must contain six distinct questions in '+area);
 const categorySet=new Set(questions.map(q=>topicCategory(q,area)));
 if(categorySet.size<Math.min(6,TOPICS[area].length))throw new Error('Rainbow challenge should mix as many categories as available in '+area);
 const labels=UI[area]||UI.it;
 if(mixedChallengeBtn.textContent!==labels.mixedChallenge)throw new Error('Rainbow challenge button is not localized in '+area);
 if(lesson!==labels.mixedChallenge||gameTopic.textContent!==labels.mixedChallenge)throw new Error('Rainbow challenge label is not localized in '+area);
 const firstIds=questions.map(q=>q.id),before=state.sessions||0;
 for(let i=0;i<firstIds.length;i++){
  const correctButton=answerArea.querySelectorAll('.option').find(button=>button.textContent===questions[qi].a);
  if(!correctButton)throw new Error('Rainbow challenge correct answer missing in '+area+'/'+i);
  correctButton.onclick();checkAnswer();nextQuestion();
 }
 if((state.sessions||0)!==before+1||qi!==6)throw new Error('Rainbow challenge did not complete exactly once in '+area);
 startMixedChallenge();
 if(questions.some(q=>firstIds.includes(q.id)))throw new Error('Rainbow challenge repeated a recent question in '+area);
}
// Quick challenge regression: three distinct questions, mixed topics, localization and no immediate replay.
for(const area of areas){
 state.errors={};state.recent={};openWorld(area);startQuickChallenge();
 if(questions.length!==3||new Set(questions.map(q=>q.id)).size!==3)throw new Error('Quick challenge must contain three distinct questions in '+area);
 const categorySet=new Set(questions.map(q=>topicCategory(q,area)));
 if(categorySet.size<Math.min(3,TOPICS[area].length))throw new Error('Quick challenge should mix as many categories as available in '+area);
 const labels=UI[area]||UI.it;
 if(quickChallengeBtn.textContent!==labels.quickChallenge)throw new Error('Quick challenge button is not localized in '+area);
 if(lesson!==labels.quickChallenge||gameTopic.textContent!==labels.quickChallenge)throw new Error('Quick challenge label is not localized in '+area);
 const firstIds=questions.map(q=>q.id),before=state.sessions||0;
 for(let i=0;i<firstIds.length;i++){
  const correctButton=answerArea.querySelectorAll('.option').find(button=>button.textContent===questions[qi].a);
  if(!correctButton)throw new Error('Quick challenge correct answer missing in '+area+'/'+i);
  correctButton.onclick();checkAnswer();nextQuestion();
 }
 if((state.sessions||0)!==before+1||qi!==3)throw new Error('Quick challenge did not complete exactly once in '+area);
 startQuickChallenge();
 if(questions.some(q=>firstIds.includes(q.id)))throw new Error('Quick challenge repeated a recent question in '+area);
}
// Special adventure regression: five unique questions, topic variety, localization and no immediate replay.
for(const area of areas){
 state.errors={};state.recent={};openWorld(area);startSpecialChallenge();
 if(questions.length!==5||new Set(questions.map(q=>q.id)).size!==5)throw new Error('Special challenge must contain five distinct questions in '+area);
 const categorySet=new Set(questions.map(q=>topicCategory(q,area)));
 if(categorySet.size<Math.min(5,TOPICS[area].length))throw new Error('Special challenge should mix as many categories as available in '+area);
 const labels=UI[area]||UI.it;
 if(specialChallengeBtn.textContent!==labels.specialChallenge)throw new Error('Special challenge button is not localized in '+area);
 if(lesson!==labels.specialChallenge||gameTopic.textContent!==labels.specialChallenge)throw new Error('Special challenge label is not localized in '+area);
 const firstIds=questions.map(q=>q.id),before=state.sessions||0,chestsBefore=state.chests||0,starsBefore=state.stars||0;
 if(combo!==0||!comboStatus.textContent.includes('0'))throw new Error('Special challenge combo must reset at start in '+area);

 for(let i=0;i<firstIds.length;i++){
  const correctButton=answerArea.querySelectorAll('.option').find(button=>button.textContent===questions[qi].a);
  if(!correctButton)throw new Error('Special challenge correct answer missing in '+area+'/'+i);
  correctButton.onclick();checkAnswer();
  if(i===2&&((state.chests||0)!==chestsBefore+1||(state.stars||0)!==starsBefore+2||combo!==3))throw new Error('Three-answer treasure reward failed in '+area);
  nextQuestion();
 }
 if((state.sessions||0)!==before+1||qi!==5)throw new Error('Special challenge did not complete exactly once in '+area);
 startSpecialChallenge();
 if(questions.some(q=>firstIds.includes(q.id)))throw new Error('Special challenge repeated a recent question in '+area);
}
// Regression: a complete Italian vocabulary mission must advance through every distinct item and finish.
state.errors={};state.recent={};
openWorld('it');
startLesson('Lessico e vocabolario');
const vocabularyIds=questions.map(q=>q.id);
const sessionsBeforeVocabulary=state.sessions||0;
if(vocabularyIds.length<2||new Set(vocabularyIds).size!==vocabularyIds.length) throw new Error('Italian vocabulary mission starts with repeated or insufficient questions');
for(let i=0;i<vocabularyIds.length;i++){
  if(qi!==i||questions[qi].id!==vocabularyIds[i]) throw new Error('Italian vocabulary mission stalled or skipped a question at '+i);
  const correctButton=answerArea.querySelectorAll('.option').find(button=>button.textContent===questions[qi].a);
  if(!correctButton) throw new Error('Correct answer missing in Italian vocabulary mission at '+i);
  correctButton.onclick();checkAnswer();
  nextQuestion();
}
if((state.sessions||0)!==sessionsBeforeVocabulary+1||qi!==questions.length||![UI.it.perfect,UI.it.completed].includes(resultTitle.textContent)) throw new Error('Italian vocabulary mission did not reach its completion state');
// Full-session regression across the other learning worlds: each mission must finish exactly once.
for (const area of ['pl','en','brain']) {
  state.errors={};state.recent={};
  openWorld(area);
  const topic=TOPICS[area].find(name=>BANK[area].some(q=>topicCategory(q,area)===name&&isPlayableQuestion(q)));
  if(!topic) throw new Error('No playable full-session regression topic for '+area);
  startLesson(topic);
  const ids=questions.map(q=>q.id);
  const before=state.sessions||0;
  if(!ids.length||new Set(ids).size!==ids.length) throw new Error('Mission starts with repeated or empty questions in '+area);
  for(let i=0;i<ids.length;i++){
    if(qi!==i||questions[qi].id!==ids[i]) throw new Error('Mission stalled or skipped a question in '+area+'/'+topic+'/'+i);
    const correctButton=answerArea.querySelectorAll('.option').find(button=>button.textContent===questions[qi].a);
    if(!correctButton) throw new Error('Correct answer missing in '+area+'/'+topic+'/'+i);
    correctButton.onclick();checkAnswer();nextQuestion();
  }
  if((state.sessions||0)!==before+1||qi!==questions.length||![UI[area==='brain'?'it':area].perfect,UI[area==='brain'?'it':area].completed].includes(resultTitle.textContent)) throw new Error('Mission did not reach its completion state in '+area+'/'+topic);
}
openWorld('pl');
if(document.documentElement.lang!=='pl'||worldBack.textContent!=='← Wszystkie światy'||missionHeading.textContent!=='🗺️ Wybierz misję'||listenBtn.textContent!=='🔊 Słuchaj'||checkBtn.textContent!=='Sprawdź') throw new Error('Polish interface is not fully localized');
openWorld('en');
if(document.documentElement.lang!=='en'||worldBack.textContent!=='← All worlds'||missionHeading.textContent!=='🗺️ Choose a mission'||listenBtn.textContent!=='🔊 Listen'||checkBtn.textContent!=='Check') throw new Error('English interface is not fully localized');
const playableTopic=TOPICS.en.find(topic=>BANK.en.some(q=>q.topic===topic&&isPlayableQuestion(q)));
startLesson(playableTopic);
if(!questions.length) throw new Error('Lesson did not load a question');
const q=questions[0];
const shownAnswer=q.a.toUpperCase();
questions[0]={...q,a:q.a.toLowerCase(),opts:q.opts.map(option=>option===q.a?shownAnswer:option)};
answerArea.children=[];
showQuestion();
const answerGroup=answerArea.children[0];
if(answerGroup.role!=='group'||!answerGroup['aria-label']) throw new Error('Answer options are not exposed as an accessible group');
const buttons=answerGroup.children;
if(buttons.some(button=>button['aria-pressed']!=='false')) throw new Error('Answer options must start unselected for assistive technology');
const correct=buttons.find(button=>button.textContent===shownAnswer);
if(!correct) throw new Error('Correct answer button missing');
correct.onclick();
if(correct['aria-pressed']!=='true'||buttons.some(button=>button!==correct&&button['aria-pressed']!=='false')) throw new Error('Selected answer state was not announced accessibly');
checkAnswer();
if(!feedback.innerHTML.includes(esc(q.why))) throw new Error("Correct-answer feedback did not explain why the answer is right");
if(buttons.some(button=>!button.disabled)) throw new Error('Answer choices remain interactive after grading');
if(!localStorage.getItem('verdeWorldV2')) throw new Error('Answer did not persist to local storage');
globalThis.__smokeResult={topics:Object.fromEntries(areas.map(a=>[a,TOPICS[a].length])),loadedQuestions:questions.length,persisted:true};
const reviewQuestion=BANK.it[0];
state.errors={['it::'+reviewQuestion.topic]:[reviewQuestion.id]};
openWorld('it');
if(reviewErrorsBtn.disabled||!reviewErrorsBtn.textContent.includes('(1)'))throw new Error('The dedicated mistake-review button did not count pending errors');
startErrorReview();
if(questions.length!==1||questions[0].id!==reviewQuestion.id)throw new Error('Mistake review did not load the saved incorrect exercise');
const reviewChoice=answerArea.querySelectorAll('.option').find(button=>button.textContent===reviewQuestion.a);
if(!reviewChoice)throw new Error('Correct choice missing in mistake review');
reviewChoice.onclick();checkAnswer();nextQuestion();
if((state.errors['it::'+reviewQuestion.topic]||[]).includes(reviewQuestion.id))throw new Error('A corrected mistake was not removed from the review queue');
goWorld();
if(document.getElementById('world').classList.contains('hidden'))throw new Error('Returning from a completed review did not reopen the world screen');
if(!reviewErrorsBtn.disabled)throw new Error('The mistake-review button remained active after correcting the only pending error');
globalThis.__smokeResult.mistakeReview={loaded:true,clearedAfterCorrectAnswer:true,worldReturn:true};
openStories();
if(storyList.children.length!==STORIES.length) throw new Error('Story library did not render every story');
if(STORIES.length<9||['it','pl','en'].some(lang=>STORIES.filter(story=>story.lang===lang).length<3)) throw new Error('The reading library must contain at least three stories in each language');
for(const story of STORIES){
  if(!Array.isArray(story.quiz)||story.quiz.length<3) throw new Error('Every story must provide at least three comprehension questions: '+story.id);
  for(const [index,question] of story.quiz.entries()){
    if(!question.q||!question.a||!question.ex||!Array.isArray(question.o)||question.o.length!==3||new Set(question.o.map(value=>String(value).normalize('NFKC').toLowerCase().trim())).size!==3||!question.o.includes(question.a)) throw new Error('Story comprehension question is incomplete or ambiguous: '+story.id+'/'+index);
  }
}
const completedStories=[];
for(const story of STORIES){
  openStory(story.id);
  startStoryQuiz();
  for(let i=0;i<story.quiz.length;i++){
    if(!storyQuiz.innerHTML.includes("story-quiz-progress")||!storyQuiz.innerHTML.includes("aria-valuenow='"+(i+1)+"'")) throw new Error('Localized story quiz progress did not advance for '+story.id+'/'+i);
    const storyQuestion=story.quiz[i];
    const optionsGroup=storyQuiz.children.find(node=>node.className==='options story-options');
    if(!optionsGroup||optionsGroup.role!=='group'||!optionsGroup['aria-label']) throw new Error('Story quiz options are not grouped accessibly for '+story.id);
    const visibleOptions=storyQuiz.querySelectorAll('.option');
    if(visibleOptions.some(button=>button['aria-pressed']!=='false')) throw new Error('Story quiz options must start unselected for '+story.id);
    const correctOption=visibleOptions.find(button=>button.textContent===storyQuestion.a);
    if(!correctOption) throw new Error('Story quiz answer missing for '+story.id+' question '+i);
    correctOption.onclick();
    if(correctOption['aria-pressed']!=='true'||visibleOptions.some(button=>button!==correctOption&&button['aria-pressed']!=='false')) throw new Error('Story quiz selected answer state was not announced for '+story.id);
    const status=storyQuiz.children.find(node=>node.getAttribute&&node.getAttribute('role')==='status');
    if(!status||status.getAttribute('aria-live')!=='polite') throw new Error('Story quiz feedback is not announced accessibly for '+story.id);
    const nextStoryButton=storyQuiz.children[storyQuiz.children.length-1];
    if(!nextStoryButton||typeof nextStoryButton.onclick!=='function') throw new Error('Story quiz next button missing for '+story.id);
    nextStoryButton.onclick();
  }
  if(!state.readStories.includes(story.id)) throw new Error('Completed story was not saved: '+story.id);
  completedStories.push(story.id);
}
globalThis.__smokeResult.stories={count:completedStories.length,allCompleted:true,languages:[...new Set(STORIES.map(story=>story.lang))]};
goHome();
if(storiesProgress.textContent!=='📖 Storie lette '+STORIES.length+'/'+STORIES.length) throw new Error('Home reading progress did not update after completing all stories');
`, context, {filename:'app-smoke.js'});

vm.runInContext(String.raw`
world="it";const weakTopic=TOPICS.it[0],strongTopic=TOPICS.it[1],missedQuestion=BANK.it.find(q=>topicCategory(q,"it")===weakTopic);state.mastery={[lessonId(weakTopic)]:{right:1,total:10},[lessonId(strongTopic)]:{right:9,total:10}};state.errors={[lessonId(weakTopic)]:[missedQuestion.id]};state.recent={};startConsolidationChallenge();if(!lesson.includes(weakTopic)||questions.length!==6||new Set(questions.map(q=>q.id)).size!==6)throw new Error("Consolidation challenge did not target weakest topic "+weakTopic+"; got "+lesson+" with "+questions.length+" questions");if(!questions.some(q=>q.id===missedQuestion.id))throw new Error("Consolidation challenge did not prioritize a missed exercise");const firstConsolidation=questions.map(q=>q.id);startConsolidationChallenge();if(firstConsolidation.some(id=>questions.some(q=>q.id===id)))throw new Error("Consolidation challenge repeated the immediately previous set");globalThis.__smokeResult.consolidation={weakestTopicTargeted:true,missedQuestionsPrioritized:true,sixDistinctQuestions:true,noImmediateReplay:true};
world="it";state.adventureProgress={};const beforeAdventureStars=state.stars||0;startAdventureStage(2);if(activeChallengeMode==="adventure")throw new Error("A locked adventure stage started before its prerequisite");startAdventureStage(1);if(activeChallengeMode!=="adventure"||adventureStage!==1||questions.length!==5||new Set(questions.map(q=>q.id)).size!==5)throw new Error("Adventure stage did not load five distinct playable questions");const stageCategories=new Set(adventureTopicGroups("it")[0]);if(questions.some(q=>!stageCategories.has(topicCategory(q,"it"))))throw new Error("Adventure stage included an exercise outside its learning focus");for(let n=0;n<questions.length;n++){const q=questions[qi],choice=answerArea.querySelectorAll(".option").find(b=>b.textContent===q.a);if(!choice)throw new Error("Adventure answer option missing");choice.onclick();checkAnswer();nextQuestion()}if(!state.adventureProgress.it.includes(1)||state.stars<beforeAdventureStars+3)throw new Error("Passing an adventure stage did not unlock and reward it");openWorld("it");const unlockedStage=adventureStages.children.find(button=>button.id==="adventureStage2Btn");if(!unlockedStage||unlockedStage.disabled)throw new Error("Passing stage one did not unlock stage two");const restored=normalizeState({adventureProgress:{it:[1,3,9,-1],pl:["1",3],xx:[1]}});if(restored.adventureProgress.it.join(",")!=="1"||restored.adventureProgress.pl.join(",")!==""||restored.adventureProgress.xx)throw new Error("Adventure progress sanitizer accepted invalid values");globalThis.__smokeResult.adventures={fiveDistinctQuestions:true,topicFocused:true,lockedUntilPrerequisite:true,stageUnlock:true,oneTimeReward:true,progressSanitized:true,nonContiguousProgressRejected:true};
`,context);

if(index.includes('PIN iniziale: 1234') || index.includes('entra con PIN 1234')) throw new Error('Known default parent PIN is still exposed in the UI');
vm.runInContext(String.raw`
if(state.pin!==null) throw new Error('Fresh install must not create a default parent PIN');
showParent();
setupPin.value='8642';
setupPinConfirm.value='8642';
setupParentPin();
if(state.pin!=='8642') throw new Error('First-use parent PIN setup did not persist the personal PIN');
newPin.value='1234';
newPinConfirm.value='1234';
changePin();
if(state.pin!=='8642') throw new Error('Changing the parent PIN must reject the legacy default');
newPin.value='2468';
newPinConfirm.value='1357';
changePin();
if(state.pin!=='8642') throw new Error('Mismatched confirmation must not change the parent PIN');
newPin.value='2468';
newPinConfirm.value='2468';
changePin();
if(state.pin!=='2468') throw new Error('Changing to a valid personal PIN failed');
showParent();
pinInput.value='1234';
unlockParent();
if(!parentData.classList.contains('hidden')||pinArea.classList.contains('hidden')) throw new Error('The legacy default PIN unlocked the parent area');
pinInput.value='2468';
unlockParent();
if(parentData.classList.contains('hidden')) throw new Error('The configured personal PIN did not unlock the parent area');

if(normalizeState({pin:'1234'}).pin!==null) throw new Error('Legacy default PIN must require reconfiguration');
pinInput.value='1234';
unlockParent();
if(state.pin!=='2468') throw new Error('A failed default-PIN attempt changed the configured PIN');
globalThis.__smokeResult.parentPin={noDefault:true,firstUseSetup:true,legacyDefaultRequiresSetup:true};
`, context);

vm.runInContext(String.raw`exportData();
const backupBlob=__getLastBlob();
if(!backupBlob || backupBlob.type!=='application/json') throw new Error('Backup export did not create a JSON blob');
const exported=JSON.parse(backupBlob.parts.join(''));
if(exported.app!=='VERDES-WORLD'||exported.formatVersion!==1||!exported.data) throw new Error('Backup envelope is invalid');
if(Object.prototype.hasOwnProperty.call(exported.data,'pin')) throw new Error('Backup export must not contain the local parent PIN');
const validBackup={app:'VERDES-WORLD',formatVersion:1,exportedAt:new Date().toISOString(),data:{stars:42,sessions:5,mastery:{'en::Grammar':{right:4,total:5}},errors:{'en::Grammar':['en-0001']},readStories:['story-1'],pin:'4321'}};
importData({target:{files:[{size:JSON.stringify(validBackup).length,content:JSON.stringify(validBackup)}],value:'selected'}});
if(state.stars!==42||state.sessions!==5||state.mastery['en::Grammar'].right!==4||state.pin!=='2468') throw new Error('Valid backup did not restore progress while preserving the device-local parent PIN');
const backupWithoutPin={app:'VERDES-WORLD',formatVersion:1,exportedAt:new Date().toISOString(),data:{stars:43,sessions:6,mastery:{'en::Grammar':{right:5,total:6}},errors:{},readStories:[]}};
importData({target:{files:[{size:JSON.stringify(backupWithoutPin).length,content:JSON.stringify(backupWithoutPin)}],value:'selected'}});
if(state.stars!==43||state.sessions!==6||state.pin!=='2468') throw new Error('Local PIN was not preserved when importing a backup without a PIN');
const before=localStorage.getItem('verdeWorldV2');
importData({target:{files:[{size:14,content:'{"broken":'}],value:'selected'}});
if(localStorage.getItem('verdeWorldV2')!==before) throw new Error('Malformed backup modified existing progress');
importData({target:{files:[{size:1024*1024+1,content:'{}'}],value:'selected'}});
if(localStorage.getItem('verdeWorldV2')!==before) throw new Error('Oversized backup modified existing progress');
globalThis.__smokeResult.backup={exported:true,validRestore:true,malformedPreservesProgress:true,oversizePreservesProgress:true};
const savedTimestamp=state.lastSaved;
__setStorageFailure(true);
state.stars++;
save();
if(state.lastSaved!==savedTimestamp)throw new Error('Failed storage write falsely advanced the last-saved timestamp');
const statusLabels=UI[document.documentElement.lang]||UI.it;
if(!connectionStatus.textContent.includes(statusLabels.saveFailed))throw new Error('Failed storage write was not visible in the localized connection status');
__setStorageFailure(false);
save();
if(!state.lastSaved||!connectionStatus.textContent.includes(statusLabels.saved)||connectionStatus.textContent.includes(statusLabels.saveFailed))throw new Error('Successful retry did not clear the localized unsaved-progress warning');
globalThis.__smokeResult.persistenceFailure={failureVisible:true,noFalseSavedTimestamp:true,recoveryClearsWarning:true};

`, context);


if(!index.includes('renderAnimalStickerAlbum();\n}\nfunction setHomeLanguage'))throw new Error('Animal album does not refresh when the home language changes');
if(!index.includes('id="animalStickerReward"')||!index.includes('id="animalStickerAlbum"'))throw new Error('Animal sticker reward or album UI is missing');
if(!index.includes('animalStickerNew:')||!index.includes('animalStickerAlready:')||!index.includes('name:{it:')||!index.includes('pl:"')||!index.includes('en:"'))throw new Error('Animal sticker copy is not localized in all three languages');
if((index.match(/\{id:"(?:panda|owl|fox|turtle|dolphin|hedgehog|penguin|elephant|koala|lion|butterfly|bear|frog|raccoon|deer|squirrel|whale|octopus|flamingo|kangaroo|bee|wolf|capybara|peacock)"/g)||[]).length!==24)throw new Error('Expected 24 animal sticker species');
if(!index.includes('type="button" class="animal-album-card')||!index.includes('onclick="playAnimalSticker(this)"')||!index.includes('onanimationend='))throw new Error('Unlocked animal stickers do not replay and reset their touch animation');
if(!read('theme.css').includes('@keyframes sticker-play'))throw new Error('Touch sticker animation is missing');
if(!read('theme.css').includes('@keyframes sticker-reveal')||!read('theme.css').includes('prefers-reduced-motion:reduce'))throw new Error('Animated sticker reveal or reduced-motion support is missing');
vm.runInContext(String.raw`
const previousStickerState=state.animalStickers;
state.animalStickers=[];
const awarded=[];
for(let i=0;i<ANIMAL_STICKERS.length;i++){const reward=awardAnimalSticker();if(!reward.isNew||!reward.sticker||state.animalStickers.includes('not-a-sticker'))throw new Error('A new sticker was not awarded correctly');awarded.push(reward.sticker.id)}
if(ANIMAL_STICKERS.length!==24||new Set(awarded).size!==ANIMAL_STICKERS.length||state.animalStickers.length!==ANIMAL_STICKERS.length)throw new Error('Animal sticker album contains duplicate or missing unlocks');
const completedAlbumReward=awardAnimalSticker();
if(completedAlbumReward.isNew||state.animalStickers.length!==ANIMAL_STICKERS.length)throw new Error('Completed album awarded a duplicate sticker');
world='pl';document.documentElement.lang='pl';showAnimalStickerReward({sticker:ANIMAL_STICKERS[0],isNew:true});
if(!animalStickerReward.innerHTML.includes('Nowa naklejka!')||!animalStickerReward.innerHTML.includes('Panda'))throw new Error('Polish sticker celebration is not localized');
world='en';document.documentElement.lang='en';showAnimalStickerReward({sticker:ANIMAL_STICKERS[0],isNew:true});
if(!animalStickerReward.innerHTML.includes('New sticker!')||!animalStickerReward.innerHTML.includes('Panda'))throw new Error('English sticker celebration is not localized');
state.animalStickers=previousStickerState;
globalThis.__smokeResult.animalStickers={catalogue:ANIMAL_STICKERS.length,uniqueUnlocks:true,touchInteractive:true,noDuplicateAfterCompletion:true,polishAndEnglishRewards:true};
`,context);

async function verifyOfflineNavigation() {
  const handlers={};
  const store=new Map();
  const deletedCaches=[];
  const self={location:{origin:'https://app.test'},clients:{claim:async()=>{}},addEventListener:(name,fn)=>{handlers[name]=fn;},skipWaiting:async()=>{}};
  const keyOf=request=>typeof request==='string'?request:request.url;
  let networkFetch=async()=>{throw new Error('simulated offline');};
  const caches={
    async open(name){return {async addAll(paths){for(const path of paths)store.set(new URL(path,'https://app.test/').href,{cached:path});},async put(request,response){store.set(keyOf(request),response);},async match(request){const key=keyOf(request);return store.get(key)||[...store.entries()].find(([k])=>k.endsWith(new URL(key,'https://app.test/').pathname))?.[1]||null;}};},
    async keys(){return ['unrelated-app-cache','verdes-world-shell-v6'];},
    async delete(name){deletedCaches.push(name);return true;},
    async match(request){const key=keyOf(request);return store.get(key)||[...store.entries()].find(([k])=>k.endsWith(new URL(key,'https://app.test/').pathname))?.[1]||null;}
  };
  if(!read('sw.js').includes('verdes-world-shell-v92'))throw new Error('Service worker cache version was not bumped for the new release');
  vm.runInNewContext(read('sw.js'),{self,caches,fetch:(...args)=>networkFetch(...args),URL,Response:{error:()=>({offlineError:true})},Promise});
  let pending;
  handlers.install({waitUntil(p){pending=p;}});
  await pending;
  const cachedHome=await caches.match('./index.html');
  if(!cachedHome)throw new Error('Service worker install did not precache the app shell');
  for(const asset of ['./bank.js','./stories.js','./theme.css','./manifest.webmanifest','./assets/verde-photo.webp','./icons/icon-192.webp','./icons/icon-512.webp']){
    if(!await caches.match(asset))throw new Error('Offline app shell is missing a required asset: '+asset);
  }
  handlers.activate({waitUntil(p){pending=p;}});
  await pending;
  if(deletedCaches.length!==1||deletedCaches[0]!=='verdes-world-shell-v6')throw new Error('Service worker must preserve caches belonging to other apps and remove only its own previous version');
  let responsePromise=null;
  handlers.fetch({request:{method:'GET',mode:'navigate',url:'https://app.test/'},respondWith(p){responsePromise=p;}});
  if(!responsePromise)throw new Error('Service worker did not intercept same-origin navigation');
  const response=await responsePromise;
  if(response!==cachedHome)throw new Error('Offline navigation did not return cached app shell');
  networkFetch=async()=>({ok:false,status:404});
  let failedHttpNavigation=null;
  handlers.fetch({request:{method:'GET',mode:'navigate',url:'https://app.test/missing-route'},respondWith(p){failedHttpNavigation=p;}});
  if(await failedHttpNavigation!==cachedHome)throw new Error('A failed HTTP navigation did not fall back to the cached app shell');
  let staticPromise=null;
  handlers.fetch({request:{method:'GET',mode:'same-origin',url:'https://app.test/bank.js'},respondWith(p){staticPromise=p;}});
  if(!staticPromise)throw new Error('Service worker did not intercept same-origin app assets');
  const staticResponse=await staticPromise;
  if(staticResponse?.cached!=='./bank.js')throw new Error('Offline static asset was not served from the precache');
  let intercepted=false;
  handlers.fetch({request:{method:'GET',mode:'navigate',url:'https://outside.test/'},respondWith(){intercepted=true;}});
  if(intercepted)throw new Error('Service worker intercepted cross-origin navigation');
  context.__smokeResult.offline={shellPrecached:true,navigationFallback:true,httpErrorFallback:true,staticAssetsCacheFirst:true,crossOriginIgnored:true,unrelatedCachesPreserved:true};
}
if(!read('theme.css').includes('#answerArea .option.correct::after')||!read('theme.css').includes('#answerArea .option.wrong::after'))throw new Error('Answer feedback symbols are missing');
verifyOfflineNavigation().then(()=>console.log(JSON.stringify(context.__smokeResult,null,2))).catch(error=>{console.error(error);process.exitCode=1;});
