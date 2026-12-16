#!/usr/bin/env node
// VERDE'S WORLD release gate. Structural checks only; not a substitute for pedagogical or native-speaker review.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const normalize = v => String(v ?? '').normalize('NFKC').toLocaleLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, ' ').trim();
const placeholder = v => /^(?:opzione|option|odpowiedź)\s*\d+$/i.test(String(v ?? '').trim());
const fail = [];
const warn = [];
const bankSource = read('bank.js');
const sandbox = {};
vm.runInNewContext(bankSource + '\n;globalThis.__BANK = BANK;', sandbox);
const bank = sandbox.__BANK;
const areas = ['it', 'pl', 'en', 'brain'];
const expected = 400;
const report = {};
for (const area of areas) {
  const rows = Array.isArray(bank[area]) ? bank[area] : [];
  const ids = new Set();
  const questions = new Set();
  const explanations = new Set();
  const issues = { duplicateQuestion: 0, duplicateExplanation: 0, duplicateId: 0, invalidId: 0, invalidOptionCount: 0, invalidOptionType: 0, invalidType: 0, missingAnswer: 0, placeholderOption: 0, duplicateOption: 0, malformed: 0, invalidLevel: 0, insufficientLevel3: 0 };
  for (const q of rows) {
    if (!q || typeof q !== 'object' || !q.id || !q.topic || !q.q || !q.a || !q.why || !Array.isArray(q.opts) || q.opts.length < 2) {
      issues.malformed++;
      continue;
    }
    const id = String(q.id);
    const question = normalize(q.q);
    if (ids.has(id)) issues.duplicateId++;
    ids.add(id);
    if (id !== area + '-' + String(ids.size).padStart(4, '0')) issues.invalidId++;
    if (q.opts.length !== 4) issues.invalidOptionCount++;
    if (q.opts.some(o => typeof o !== 'string')) issues.invalidOptionType++;
    if (q.type !== 'choice') issues.invalidType++;
    if (questions.has(question)) issues.duplicateQuestion++;
    questions.add(question);
    const explanation = normalize(q.why);
    if (explanations.has(explanation)) issues.duplicateExplanation++;
    explanations.add(explanation);
    if (!q.opts.some(o => normalize(o) === normalize(q.a))) issues.missingAnswer++;
    if (q.opts.some(placeholder)) issues.placeholderOption++;
    if (new Set(q.opts.map(normalize)).size !== q.opts.length) issues.duplicateOption++;
    if (!Number.isInteger(q.level) || q.level < 1 || q.level > 3) issues.invalidLevel++;
  }
  const uniqueQuestions = questions.size;
  const level3Count = rows.filter(q => q.level === 3).length;
  if (level3Count < 10) issues.insufficientLevel3 = 1;
  const passed = rows.length === expected && uniqueQuestions === expected && Object.values(issues).every(n => n === 0);
  report[area] = { records: rows.length, uniqueQuestions, level3Count, topics: [...new Set(rows.map(q => q.topic).filter(Boolean))].length, issues, passed };
  if (!passed) fail.push(area);
}
// Regression checks for previously observed question/explanation mismatches.
const explanationRegressions = {
  'it-0305': ['bambine', 'plurale', 'giocano'],
  'brain-0344': ['numbers increase by 3', '14'],
  'brain-0345': ['toy cars', 'blue box'],
  'brain-0346': ['socks', 'shoes', 'coat'],
  'brain-0347': ['north', 'east', 'south'],
  'brain-0348': ['pair', 'mittens', '6 individual'],
  'brain-0349': ['blue ribbon', 'red ribbon', 'shortest'],
  'brain-0352': ['wet ground', 'umbrellas', 'raining'],
  'brain-0353': ['red cup', 'yellow cup', 'green cup'],
  'brain-0354': ['magnifying glass', 'insect'],
  'brain-0355': ['square', '4 sides', '12'],
  'brain-0356': ['5 balloons', '3 more', '2 fly away', '6'],
  'brain-0357': ['Bea', 'Alex', 'Noor', 'front'],
  'brain-0358': ['3:00', '5:00', 'hours'],
  'brain-0360': ['12 biscuits', '3 plates', '4 biscuits'],
  'brain-0362': ['Monday', 'Thursday', 'three days'],
  'brain-0378': ['train', '11:30'],
  'brain-0389': ['ice cream', 'shade'],
  'brain-0392': ['4 + 6', '10'],
};
const foreignBrainExplanation = /\b(?:najpierw|potem|wszystkie|podpowiedź|przekątna|skręty|stoi|segue|prima|calzini|scarpe|cappotto|tazza|rossa|davanti|quindi|fila)\b/i;
for (const [area, rows] of Object.entries(bank)) {
  for (const q of rows) {
    if (area === 'brain' && foreignBrainExplanation.test(q.why)) fail.push('foreign-language-brain-explanation:' + q.id);
    const required = explanationRegressions[q.id];
    if (required && required.some(token => !normalize(q.why).includes(normalize(token)))) {
      fail.push('question-explanation-regression:' + q.id);
    }
  }
}

for (const imagePath of ['assets/verde-photo.webp', 'icons/icon-192.webp', 'icons/icon-512.webp']) {
  const imageBytes = fs.readFileSync(path.join(root, imagePath));
  if (imageBytes.length < 6000 || imageBytes.toString('ascii', 0, 4) !== 'RIFF' || imageBytes.toString('ascii', 8, 12) !== 'WEBP' || imageBytes.readUInt32LE(4) + 8 !== imageBytes.length) fail.push('webp-missing-or-truncated:' + imagePath);
}
const index = read('index.html');

const uiStart = index.indexOf('const UI={');
const uiEnd = index.indexOf('\n};', uiStart);
if (uiStart < 0 || uiEnd < 0) fail.push('localized-ui-object-not-found');
else {
  const uiSandbox = {};
    vm.runInNewContext(index.slice(uiStart, uiEnd + 3) + '\nglobalThis.__UI = UI;', uiSandbox);
  const ui = uiSandbox.__UI;
  const checks = [
    [ui.it.storyResult(1, 5).includes('1 stella'), 'it-story-singular-star'],
    [ui.it.storyResult(2, 5).includes('2 stelle'), 'it-story-plural-stars'],
    [ui.pl.storyResult(1, 5).includes('1 gwiazdkę'), 'pl-story-singular-star'],
    [ui.pl.storyResult(2, 5).includes('2 gwiazdki'), 'pl-story-few-stars'],
    [ui.pl.storyResult(5, 5).includes('5 gwiazdek'), 'pl-story-many-stars'],
    [ui.pl.storyResult(22, 22).includes('22 gwiazdki'), 'pl-story-compound-number-stars'],
    [ui.en.storyResult(1, 5).includes('1 star.'), 'en-story-singular-star'],
    [ui.en.storyResult(2, 5).includes('2 stars.'), 'en-story-plural-stars'],
    [ui.it.treasureCount(1) === '1 scrigno bonus', 'it-treasure-singular'],
    [ui.pl.treasureCount(1) === '1 skrzynia bonusowa', 'pl-treasure-singular'],
    [ui.pl.treasureCount(2) === '2 skrzynie bonusowe', 'pl-treasure-few'],
    [ui.pl.treasureCount(5) === '5 skrzyń bonusowych', 'pl-treasure-many'],
    [ui.pl.treasureCount(22) === '22 skrzynie bonusowe', 'pl-treasure-compound-number'],
    [ui.en.treasureCount(1) === '1 bonus chest', 'en-treasure-singular'],
    [ui.en.treasureCount(2) === '2 bonus chests', 'en-treasure-plural'],
    [ui.it.sessionCount(1) === '1 missione' && ui.it.sessionCount(2) === '2 missioni', 'it-session-count'],
    [ui.pl.sessionCount(1) === '1 misja' && ui.pl.sessionCount(2) === '2 misje' && ui.pl.sessionCount(5) === '5 misji' && ui.pl.sessionCount(22) === '22 misje', 'pl-session-count'],
    [ui.en.sessionCount(1) === '1 mission' && ui.en.sessionCount(2) === '2 missions', 'en-session-count'],
    [ui.it.storiesProgress(2, 15) === '📖 Storie lette 2/15', 'it-story-progress-label'],
    [ui.pl.storiesProgress(2, 15) === '📖 Przeczytane opowieści 2/15', 'pl-story-progress-label'],
    [ui.en.storiesProgress(2, 15) === '📖 Stories read 2/15', 'en-story-progress-label'],
    [ui.it.libraryUnavailable !== ui.pl.libraryUnavailable && ui.pl.libraryUnavailable !== ui.en.libraryUnavailable, 'library-unavailable-localized']
  ];
  for (const [passed, name] of checks) if (!passed) fail.push('localized-pluralization:' + name);
}

if (index.indexOf('const STATE_VERSION=6;') < 0 || index.indexOf('const STATE_VERSION=2;') > index.indexOf('let state=loadState()')) fail.push('state-version-must-initialize-before-load');
if (!index.includes('verdeWorldV2') || !index.includes('localStorage.getItem("verdeWorldV2")') || !index.includes('localStorage.removeItem("verdeWorldV2")')) fail.push('fresh-progress-storage-key-missing');
if (!index.includes('localStorage.removeItem("verdeWorldV1")')) fail.push('legacy-trial-progress-not-cleared');
if (!index.includes('const TOPICS=Object.fromEntries')) fail.push('dynamic-topic-discovery-missing');
if (!index.includes('function topicCategory(q,area=world)') || !index.includes('function topicMatches(q,topic)') || !index.includes('oldTopics.map(t=>lessonId(t))')) fail.push('logic-topic-grouping-or-progress-preservation-missing');
if (!index.includes('const sessionSize=Math.min(8,freshPool.length)') || !index.includes('state.recent[recentKey]=[...previousIds,...questions.map(q=>q.id)].slice(-40)') || !index.includes('const previousIds=[...new Set(state.recent?.[recentKey]||[])]')) fail.push('mission-repeat-avoidance-history-missing');
if (!index.includes('const lastSession=previousIds.slice(-8);previousIds.splice(0,previousIds.length,...lastSession);freshPool=pool.filter(q=>!previousIds.includes(q.id))')) fail.push('mission-repeat-exhaustion-rotation-missing');
if (!index.includes('recent[k]=[...new Set(v.filter(id=>typeof id===\"string\"&&/^[\\w-]{1,80}$/.test(id)))].slice(-40)')) fail.push('mission-repeat-history-normalization-too-short');
if (!index.includes('let key=lessonId(topicCategory(q,world))')) fail.push('mission-mastery-category-key-missing');
const categoryStart=index.indexOf('function topicCategory(q,area=world){');
const categoryEnd=index.indexOf('const TOPIC_PREFERENCE=',categoryStart);
if(categoryStart<0||categoryEnd<0) fail.push('mission-category-function-missing');
else {
 const categoryContext={world:'it'};
 try {
  vm.runInNewContext(index.slice(categoryStart,categoryEnd)+';globalThis.__category=topicCategory;',categoryContext);
  for(const area of areas){const counts={};for(const q of bank[area]){const k=categoryContext.__category(q,area);counts[k]=(counts[k]||0)+1;}if(Object.values(counts).some(n=>n<8)||Object.keys(counts).length<4)fail.push('mission-category-too-small:'+area+':'+JSON.stringify(counts));}
 } catch(e){fail.push('mission-category-runtime:'+e.message);}
}
if (!index.includes('function isPlayableQuestion(q)')) fail.push('playable-question-validator-missing');
if (!index.includes('function recommendedTopicLevel(area,topic)') || !index.includes('pool.find(q=>q.id===id)')) fail.push('per-mission-difficulty-or-level-safe-review-missing');
if (!index.includes('function goWorld(){renderLessons();screen("world")}')) fail.push('world-return-navigation-missing');
if (!index.includes('function startErrorReview()') || !index.includes('function updateReviewErrors()')) fail.push('dedicated-mistake-review-missing');
if (!index.includes('mixedMode=false') || !index.includes('gameTopic.textContent=mixedMode?lesson:lesson+') || !index.includes('mixedChallengeBtn.textContent=l.mixedChallenge')) fail.push('rainbow-challenge-mode-display-missing');
if (!index.includes('function startMixedChallenge()') || !index.includes('id="mixedChallengeBtn"') || !index.includes('onclick="startMixedChallenge()"')) fail.push('rainbow-mixed-challenge-missing');
if (!index.includes('mixedChallenge:"🌈 Sfida arcobaleno · 6 domande"') || !index.includes('mixedChallenge:"🌈 Tęczowe wyzwanie · 6 pytań"') || !index.includes('mixedChallenge:"🌈 Rainbow challenge · 6 questions"')) fail.push('rainbow-challenge-language-labels-missing');
if (!index.includes('function startQuickChallenge(){startChallenge(3,"quick")}') || !index.includes('id="quickChallengeBtn"') || !index.includes('onclick="startQuickChallenge()"')) fail.push('quick-three-question-challenge-missing');
if (!index.includes('quickChallenge:"⚡ Allenamento lampo · 3 domande"') || !index.includes('quickChallenge:"⚡ Szybka runda · 3 pytania"') || !index.includes('quickChallenge:"⚡ Quick challenge · 3 questions"')) fail.push('quick-challenge-language-labels-missing');
if (!index.includes('quickChallengeBtn.textContent=l.quickChallenge') || !index.includes('lesson=mode==="quick"?l.quickChallenge:mode==="special"?l.specialChallenge:mode==="daily"?l.dailyChallenge:l.mixedChallenge')) fail.push('quick-challenge-localization-or-mode-missing');
if (!index.includes('function startSpecialChallenge(){startChallenge(5,"special")}') || !index.includes('id="specialChallengeBtn"') || !index.includes('onclick="startSpecialChallenge()"')) fail.push('special-five-question-challenge-missing');
if (!index.includes('specialChallenge:"✨ Missione speciale · 5 domande"') || !index.includes('specialChallenge:"✨ Misja specjalna · 5 pytań"') || !index.includes('specialChallenge:"✨ Special mission · 5 questions"')) fail.push('special-challenge-language-labels-missing');
if (!index.includes('specialChallengeBtn.textContent=l.specialChallenge') || !read('theme.css').includes('.special-challenge:focus-visible')) fail.push('special-challenge-localization-or-accessibility-missing');
if (!read('theme.css').includes('.quick-challenge{display:block;width:100%') || !read('theme.css').includes('@media(prefers-reduced-motion:reduce){.quick-challenge{transition:none}}')) fail.push('quick-challenge-visual-or-reduced-motion-style-missing');
if (!read('theme.css').includes('.mixed-challenge{display:block;width:100%')) fail.push('rainbow-challenge-visual-style-missing');
if (!read('theme.css').includes('.special-challenge{display:block;width:100%') || !read('theme.css').includes('@media(prefers-reduced-motion:reduce){.special-challenge{transition:none}}')) fail.push('special-challenge-visual-or-reduced-motion-style-missing');
const playable = {};
for (const area of areas) {
  const rows = bank[area] || [];
  const valid = q => q && typeof q.q === 'string' && q.q.trim() && typeof q.a === 'string' && q.a.trim() &&
    typeof q.why === 'string' && q.why.trim() && Array.isArray(q.opts) && q.opts.length === 4 &&
    q.opts.every(o => typeof o === 'string' && o.trim()) &&
    q.opts.some(o => normalize(o) === normalize(q.a)) &&
    new Set(q.opts.map(normalize)).size === 4 && !q.opts.some(placeholder);
  const topics = [...new Set(rows.map(q => q.topic).filter(Boolean))];
  const playableTopics = topics.filter(topic => rows.some(q => q.topic === topic && valid(q)));
  const unavailableTopics = topics.filter(topic => !rows.some(q => q.topic === topic && valid(q)));
  playable[area] = { total: rows.length, topics: topics.length, topicsWithPlayableQuestions: playableTopics.length,
    topicsWithoutPlayableQuestions: unavailableTopics, playableQuestions: rows.filter(valid).length };
  if (!topics.length || unavailableTopics.length) fail.push(area + '-topic-without-playable-question');
}
const inlineHandlers=[...index.matchAll(/on(?:click|change|submit)="([A-Za-z_$][\w$]*)\s*\(/g)].map(m=>m[1]);
const declaredFunctions=new Set([...index.matchAll(/function\s+([A-Za-z_$][\w$]*)\s*\(/g)].map(m=>m[1]));
for(const handler of new Set(inlineHandlers)) if(!declaredFunctions.has(handler)) fail.push('missing-inline-handler:'+handler);
const inlineScripts = [...index.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim());
for (let i = 0; i < inlineScripts.length; i++) {
  try { new vm.Script(inlineScripts[i], { filename: 'index.html:inline-script-' + i }); }
  catch (e) { fail.push('index-inline-js-' + i); console.error(e.message); }
}
for (const file of ['bank.js', 'stories.js', 'sw.js']) {
  try { new vm.Script(read(file), { filename: file }); }
  catch (e) { fail.push(file + '-syntax'); console.error(e.message); }
}
let manifest;
try { manifest = JSON.parse(read('manifest.webmanifest')); }
catch (e) { fail.push('manifest-json'); console.error(e.message); }
if (manifest?.icons) for (const icon of manifest.icons) if (!fs.existsSync(path.join(root, icon.src))) fail.push('manifest-icon:' + icon.src);
const manifestIconSizes = new Map((manifest?.icons || []).map(icon => [icon.src, String(icon.sizes || '')]));
if (manifestIconSizes.get('icons/icon-192.webp') !== '192x192' || manifestIconSizes.get('icons/icon-512.webp') !== '512x512' || (manifest?.icons || []).length < 2) fail.push('manifest-install-icons-missing-or-invalid-sizes');
const deployWorkflow = read('.github/workflows/deploy-pages.yml');
if (!deployWorkflow.includes("github.ref == 'refs/heads/main'") || !deployWorkflow.includes("inputs.confirm_public_site == 'yes'") || !deployWorkflow.includes('workflow_dispatch:')) fail.push('public-pages-deploy-guard-missing');
if (!deployWorkflow.includes('actions/checkout@v5') || !deployWorkflow.includes('actions/setup-node@v5') || !deployWorkflow.includes('node-version: 24')) fail.push('pages-workflow-runtime-outdated');
if (!deployWorkflow.includes('node scripts/audit-logic-candidates.cjs') || !deployWorkflow.includes('node scripts/audit-content-consistency.cjs')) fail.push('pages-workflow-missing-content-audits');
const sw = read('sw.js');
const cachePaths = [...sw.matchAll(/'\.\/([^']+)'/g)].map(m => m[1]).filter(p => p !== '');
for (const p of cachePaths) if (!fs.existsSync(path.join(root, p))) fail.push('precache-missing:' + p);
if (!index.includes('theme.css')) fail.push('theme-css-not-linked');
if (!index.includes('stories.js')) fail.push('stories-js-not-linked');
if ((index.match(/class=\"verde-portrait\"/g) || []).length !== 2 || (index.match(/src=\"\.\/assets\/verde-photo\.webp\"/g) || []).length !== 2 || !index.includes('alt=\"Foto di Verde\"')) fail.push('verde-photo-not-in-app-or-direct-asset-source');
if (!fs.existsSync(path.join(root, 'assets/verde-photo.webp')) || !fs.existsSync(path.join(root, 'icons/icon-192.webp')) || !fs.existsSync(path.join(root, 'icons/icon-512.webp'))) fail.push('verde-photo-or-install-icons-missing');
if (!fs.existsSync(path.join(root, 'assets/verde-avatar.svg')) || !fs.existsSync(path.join(root, 'icons/icon.svg'))) fail.push('privacy-safe-svg-assets-missing');
if (!index.includes('connectionStatus')) fail.push('connection-status-ui-missing');
if (!index.includes('connectionOnline:') || !index.includes('connectionOffline:') || !index.includes('l.saveFailed') || !index.includes('setConnectionStatus();')) fail.push('connection-status-language-localization-missing');
const theme = read('theme.css');
if (!theme.includes('@media(prefers-reduced-motion:reduce)')) fail.push('reduced-motion-support-missing');
if (!theme.includes(':focus-visible')) fail.push('keyboard-focus-indicator-missing');
if (!theme.includes('@keyframes correctAnswerCelebrate') || !theme.includes('@keyframes wrongAnswerNudge') || !theme.includes('#answerArea .option.correct{animation:correctAnswerCelebrate') || !theme.includes('#answerArea .option.wrong{animation:wrongAnswerNudge')) fail.push('distinct-answer-feedback-animation-missing');
if (!theme.includes('@media(prefers-reduced-motion:reduce)') || !theme.includes('#answerArea .option.correct,#answerArea .option.wrong{animation:none!important}')) fail.push('answer-animation-reduced-motion-override-missing');
if (!/<label[^>]*for=["']pinInput["']/.test(index)) fail.push('parent-pin-label-missing');
if (!index.includes('id="pinSetup"') || !index.includes('id="setupPinConfirm"') || !index.includes('function setupParentPin()')) fail.push('first-use-parent-pin-setup-missing');
if (index.includes('PIN iniziale: 1234') || index.includes('entra con PIN 1234') || index.includes('state.pin||"1234"')) fail.push('known-default-parent-pin-exposed');
if (!index.includes('String(s.pin)!=="1234"?String(s.pin):null')) fail.push('legacy-default-pin-not-invalidated');
const changePinStart = index.indexOf('function changePin(){');
const changePinEnd = index.indexOf('function exportData()', changePinStart);
const changePinBody = changePinStart >= 0 && changePinEnd > changePinStart ? index.slice(changePinStart, changePinEnd) : '';
if (!changePinBody.includes('p==="1234"')) fail.push('pin-change-allows-known-default');
if (!index.includes('restored.pin=state.pin||null')) fail.push('backup-import-reintroduces-default-pin');
if (!/<label[^>]*for=["']newPin["']/.test(index)) fail.push('new-pin-label-missing');
if (!/<label[^>]*for=["']newPinConfirm["']/.test(index) || !index.includes('id="newPinConfirm"')) fail.push('new-pin-confirmation-field-missing');
if (!index.includes('Il PIN limita l’accesso casuale a questa schermata')) fail.push('parent-pin-security-scope-warning-missing');
if (!changePinBody.includes('p!==newPinConfirm.value')) fail.push('pin-change-confirmation-check-missing');
if (!index.includes('id="question" aria-live="polite"')) fail.push('question-live-announcement-missing');
if (!index.includes('id="gameProgress" role="progressbar" aria-label="Mission progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"')) fail.push('mission-progress-accessible-markup-missing');
if (!index.includes('const progress=Math.round((qi+1)/questions.length*100);gameBar.style.width=progress+"%";gameProgress.setAttribute("aria-label",l.progressLabel);gameProgress.setAttribute("aria-valuenow",String(progress))')) fail.push('mission-progress-must-include-current-question');
if (!index.includes('progressLabel:"Avanzamento della missione"') || !index.includes('progressLabel:"Postęp misji"') || !index.includes('progressLabel:"Mission progress"') || !index.includes('gameProgress.setAttribute("aria-label",l.progressLabel)') || !index.includes('gameProgress.setAttribute("aria-valuetext",l.progressLabel')) fail.push('mission-progress-localization-missing');

if (!index.includes('id="feedback" class="feedback hidden" role="status" aria-live="polite"')) fail.push('feedback-live-announcement-missing');
if (!index.includes('feedback.innerHTML=ok?l.correct+(treasureEarned?" "+l.treasure:"")+"<br>"+esc(q.why):')) fail.push('correct-answer-explanation-feedback-missing');
if (!index.includes('alt="Foto di Verde"')) fail.push('verde-photo-alt-text-missing');
if (!index.includes('formatVersion:1')) fail.push('versioned-backup-export-missing');
if (!index.includes('function speakText(text,lang,rate,labels)') || !index.includes('const voice=voices.find(v=>v.lang.toLowerCase()===lang.toLowerCase())')) fail.push('speech-voice-language-selection-missing');
if (!index.includes('navigator.vibrate(ok?22:[35,45,35])') || !index.includes('speakText(parts.join(". "),lang,.86,l)')) fail.push('localized-audio-or-answer-feedback-missing');
const storySpeechStart = index.indexOf('function speakStory()');
const storySpeechEnd = index.indexOf('function startStoryQuiz()', storySpeechStart);
const storySpeechBody = storySpeechStart >= 0 && storySpeechEnd > storySpeechStart ? index.slice(storySpeechStart, storySpeechEnd) : '';
if (!storySpeechBody.includes('speakText(activeStory.paragraphs.join(" "),lang,.88,l)')) fail.push('story-tts-fallback-missing');
if (!index.includes('const firstCompletion=!state.readStories.includes(activeStory.id);if(firstCompletion){state.readStories.push(activeStory.id);state.stars+=Math.max(1,storyScore)}save();')) fail.push('story-replay-must-not-award-stars-again');
if (!index.includes('function normalizeState')) fail.push('state-sanitizer-missing');
if (!index.includes('comboLabel:"🔥 Serie: {n}"') || !index.includes('comboLabel:"🔥 Seria: {n}"') || !index.includes('comboLabel:"🔥 Streak: {n}"')) fail.push('combo-labels-not-localized');
if (!index.includes('function updateComboStatus()') || !index.includes('combo++;bestCombo=Math.max(bestCombo,combo)')) fail.push('combo-streak-tracking-missing');
if (!index.includes('combo%3===0') || !index.includes('state.chests=(state.chests||0)+1') || !index.includes('bonusStars+=2')) fail.push('treasure-reward-economy-missing');
if (!index.includes('bestCombo:safeCount(s.bestCombo),chests:safeCount(s.chests)') || !index.includes('const STATE_VERSION=6;')) fail.push('combo-progress-persistence-missing');
if (!index.includes('id="comboStatus"') || !read('theme.css').includes('.combo-chip.combo-hot') || !read('theme.css').includes('@media(prefers-reduced-motion:reduce){.combo-chip,.combo-chip.combo-hot{animation:none;transition:none;transform:none}}')) fail.push('combo-visual-accessibility-missing');

if (!index.includes('recommendedLevel(id)+" / 3"')) fail.push('three-level-progression-missing');
if (!sw.includes("verdes-world-shell-v92")) fail.push('service-worker-cache-version-not-bumped');
if (!index.includes('speechUnavailable:') || !index.includes('voiceUnavailable:') || !index.includes('alert(labels.speechUnavailable)') || !index.includes('alert(labels.voiceUnavailable)')) fail.push('story-text-to-speech-errors-must-be-localized');
if (!sw.includes("const CACHE_PREFIX = 'verdes-world-shell-';") || !sw.includes('key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME')) fail.push('service-worker-must-only-delete-its-own-old-caches');
if (!sw.includes("const response = await fetch(request);") || !sw.includes("return cachedHome || Response.error();") || !sw.includes("return cachedHome || response;")) fail.push('service-worker-navigation-network-first-cache-fallback-missing');
if (!sw.includes('const cached = await cache.match(request);') || !sw.includes('if (cached) return cached;')) fail.push('service-worker-static-assets-not-cache-first');

if (!index.includes('offlineReady=true;setConnectionStatus()') || !index.includes('connectionReady:') || !index.includes('l.connectionReady')) fail.push('offline-readiness-status-missing');
if (!index.includes('serviceWorker')) warn.push('service-worker-registration-not-detected');
if (!read('theme.css').includes('@keyframes storyLineIn') || !read('theme.css').includes('.story-text p:nth-child(3)')) fail.push('story-reading-animation-missing');
let stories = [];
try { const w = {}; vm.runInNewContext(read('stories.js') + ';', { window: w }); stories = w.STORIES || []; }
catch (e) { fail.push('stories-runtime'); console.error(e.message); }
const storyIds = new Set();
const storyTitles = new Set();
const storyQuizPrompts = new Set();
for (const story of stories) {
  const titleKey = story.lang + '::' + normalize(story.title);
  if (storyTitles.has(titleKey)) fail.push('duplicate-story-title:' + story.id);
  storyTitles.add(titleKey);
  for (const question of story.quiz || []) {
    const promptKey = story.lang + '::' + normalize(question.q);
    if (storyQuizPrompts.has(promptKey)) fail.push('duplicate-story-quiz-prompt:' + story.id + ':' + question.q);
    storyQuizPrompts.add(promptKey);
  }
}
const storyLanguageCounts = { it: 0, pl: 0, en: 0 };
for (const s of stories) {
  if (storyLanguageCounts[s.lang] !== undefined) storyLanguageCounts[s.lang]++;
  if (!Array.isArray(s.paragraphs) || s.paragraphs.length < 3 || s.paragraphs.some(p => typeof p !== 'string' || p.trim().length < 35)) fail.push('story-reading-content-too-short:' + (s.id || 'unknown'));
  if (!Array.isArray(s.quiz) || s.quiz.length < 3) fail.push('story-quiz-needs-three-questions:' + (s.id || 'unknown'));
  for (const q of s.quiz || []) {
    if (!Array.isArray(q.o) || q.o.length !== 3 || new Set(q.o.map(normalize)).size !== 3) fail.push('story-quiz-options-invalid:' + s.id);
    if (q.o?.filter(option => normalize(option) === normalize(q.a)).length !== 1) fail.push('story-quiz-answer-not-unique:' + s.id);
    if (!q.ex || normalize(q.ex) === normalize(q.q)) fail.push('story-quiz-explanation-invalid:' + s.id);
  }
}
if (stories.length < 15 || Object.values(storyLanguageCounts).some(n => n < 5)) fail.push('story-library-needs-five-stories-per-language');
if (stories.some(s => s.id === 'st_it_2' && s.paragraphs.some(p => p.includes('«aveva» più fame') || p.includes('«ava» fame')))) fail.push('italian-h-missing-example-is-invalid');
for (const lang of ['it', 'pl', 'en', 'brain']) {
  for (const q of bank[lang] || []) {
    if (normalize(q.q) === normalize(q.why)) fail.push('exercise-explanation-repeats-question:' + q.id);
  }
}
for (const s of stories) {
  if (!s.id || storyIds.has(s.id) || !['it','pl','en'].includes(s.lang) || !s.title || !Array.isArray(s.paragraphs) || !s.paragraphs.length || !Array.isArray(s.quiz) || !s.quiz.length) fail.push('story-invalid:' + (s.id || 'unknown'));
  storyIds.add(s.id);
  for (const q of s.quiz || []) if (!q.q || !q.a || !Array.isArray(q.o) || !q.o.includes(q.a) || !q.ex) fail.push('story-quiz-invalid:' + s.id);
}
if (stories.length !== 15 || Object.values(storyLanguageCounts).some(count => count !== 5)) fail.push('story-library-count-or-language-balance');
if (!index.includes('Storie lette 0/15') || !index.includes('window.STORIES.length:15')) fail.push('story-progress-total-does-not-match-library');
const logicEditorialExpected = {
  'brain-0067': 'transparent', 'brain-0068': 'magnet', 'brain-0069': 'dark cupboard',
  'brain-0070': 'crossing a road', 'brain-0072': 'sunny days', 'brain-0073': 'mammal',
  'brain-0074': 'life cycle of a butterfly', 'brain-0075': 'One third',
  'brain-0076': 'save water', 'brain-0077': '1 litre'
};
for (const [id, phrase] of Object.entries(logicEditorialExpected)) {
  const q = (bank.brain || []).find(item => item.id === id);
  if (!q || !q.q.toLocaleLowerCase().includes(phrase.toLocaleLowerCase()) || !q.opts?.includes(q.a)) fail.push('logic-editorial-regression:' + id);
}
const polishSpellingSpecific = {
  'pl-0003': 'Jaką samogłoskę zapisujemy po',
  'pl-0004': 'Jaką literę zapisujemy po',
  'pl-0016': 'Którą samogłoskę nosową zawiera',
  'pl-0018': 'Jaką literę zapisujemy po'
};
for (const id of [...Array.from({ length: 13 }, (_, i) => 'pl-' + String(i + 1).padStart(4, '0')), 'pl-0016', 'pl-0017', 'pl-0018', 'pl-0019', 'pl-0020']) {
  const q = (bank.pl || []).find(item => item.id === id);
  const expected = polishSpellingSpecific[id];
  if (!q || (expected ? !q.q.startsWith(expected) : !q.q.startsWith('Jak zapisujemy wyraz '))) fail.push('polish-spelling-prompt-regression:' + id);
}
if (!(bank.en || []).find(q => q.id === 'en-0004')?.q.includes('Which colour do grass and most leaves')) fail.push('english-colour-question-regression');
const englishEditorialExpected = {
  'en-0001': 'Which fruit is round and can be red, green or yellow?',
  'en-0005': 'Which drink does our body need every day?',
  'en-0009': 'Which adjective describes something that looks very pretty?',
  'en-0016': 'Complete the sentence: A girl is her parents’ ___.',
  'en-0019': 'Which word means something happens every time?'
};
for (const [id, expected] of Object.entries(englishEditorialExpected)) {
  const q = (bank.en || []).find(item => item.id === id);
  if (!q || q.q !== expected || !q.opts?.includes(q.a)) fail.push('english-editorial-regression:' + id);
}
const polishBellStory = stories.find(s => s.id === 'st_pl_4');
if (!polishBellStory?.paragraphs?.some(p => p.includes('Wstążka od dzwonka zaplątała się w gałązki')) || polishBellStory?.quiz?.[2]?.q !== 'Co sprawiło, że wstążka od dzwonka zaplątała się w gałązki?' || polishBellStory?.quiz?.[2]?.a !== 'Kos zbierał gałązki do gniazda' || !polishBellStory?.quiz?.[2]?.ex.includes('wstążka od dzwonka zaplątała się w nie')) fail.push('polish-bell-story-continuity-regression');
if (!index.includes('id="achievementGrid"')) fail.push("achievement-collection-ui-missing");
if (!index.includes("function updateAchievements()")) fail.push("achievement-renderer-missing");
if (!(index.includes("First adventure") && index.includes("Pierwsza przygoda") && index.includes("Prima avventura"))) fail.push("achievement-localization-missing");
if (!(index.includes("state.bestCombo") && index.includes("state.readStories") && index.includes("state.sessions"))) fail.push("achievement-progress-source-missing");
if (!(read("theme.css").includes(".achievement-grid") && read("theme.css").includes("prefers-reduced-motion:reduce"))) fail.push("achievement-responsive-or-reduced-motion-style-missing");

if (!index.includes('id="dailyChallengeBtn"') || !index.includes('function startDailyChallenge()')) fail.push("daily-challenge-entry-missing");
if (!index.includes('id="adventureStages"') || !index.includes('function startAdventureStage(stage)') || !index.includes('function renderAdventurePath()')) fail.push("three-stage-adventure-route-missing");
if (!index.includes('adventureStageNames:["Il sentiero della scoperta","Il ponte delle idee","La vetta dei campioni"]') || !index.includes('adventureStageNames:["Szlak odkrywców","Most pomysłów","Szczyt mistrzów"]') || !index.includes('adventureStageNames:["Discovery trail","Bridge of ideas","Champions’ summit"]')) fail.push("adventure-stage-localization-missing");
if (!index.includes('right>=4') || !index.includes('adventureReward=3') || !index.includes('state.adventureProgress[world].includes(adventureStage)')) fail.push("adventure-mastery-gate-or-one-time-reward-missing");
if (!index.includes('adventureProgress,stars:safeCount(s.stars)') || !index.includes('const contiguous=[];for(let stage=1;stage<=3;stage++){if(clean.includes(stage))contiguous.push(stage);else break}adventureProgress[area]=contiguous')) fail.push("adventure-progress-persistence-sanitizer-missing");
if (!read("theme.css").includes(".adventure-stage.locked") || !read("theme.css").includes("prefers-reduced-motion:reduce")) fail.push("adventure-stage-accessibility-styles-missing");
if (!index.includes('id="hintBtn"') || !index.includes('function useHint()') || !index.includes('hintUsed=false;hintBtn.disabled=false')) fail.push("50-50-hint-control-or-reset-missing");
if (!index.includes('hint:"💡 Aiuto 50:50"') || !index.includes('hint:"💡 Podpowiedź 50:50"') || !index.includes('hint:"💡 50:50 hint"')) fail.push("50-50-hint-localization-missing");
if (!index.includes('wrong.slice(0,2).forEach') || !index.includes('normalizeOption(b.textContent)!==normalizeOption(q.a)')) fail.push("50-50-hint-must-remove-only-two-wrong-options");
if (!read("theme.css").includes(".option.hint-removed") || !read("theme.css").includes(".hint-note")) fail.push("50-50-hint-visual-style-missing");
if (!read("theme.css").includes("@keyframes answer-correct") || !read("theme.css").includes("@keyframes answer-wrong") || !read("theme.css").includes(".option.selected")) fail.push("answer-feedback-animation-or-selection-style-missing");
if (!index.includes('dailyChallenge:"🌞 Misja dnia · 5 pytań"') || !index.includes('dailyChallenge:"🌞 Daily quest · 5 questions"') || !index.includes('dailyChallenge:"🌞 Missione del giorno · 5 domande"')) fail.push("daily-challenge-localization-missing");
if (!index.includes('state.dailyRewardDate===localDayKey()') || !index.includes('dailyReward=5')) fail.push("daily-reward-once-per-local-day-missing");
if (!index.includes('activeChallengeMode==="daily"') || !index.includes('state.recent?.[key]')) fail.push("daily-challenge-repeat-avoidance-missing");
if (!read("theme.css").includes(".daily-challenge") || !read("theme.css").includes("prefers-reduced-motion:reduce")) fail.push("daily-challenge-accessibility-style-missing");
if (!read("sw.js").includes("verdes-world-shell-v92")) fail.push("consolidation-offline-cache-version-missing");
if (!index.includes('id="consolidationChallengeBtn"') || !index.includes('function startConsolidationChallenge()')) fail.push("targeted-consolidation-game-missing");
if ((bank.brain||[]).filter(q=>/bags with .* marbles in each bag/i.test(q.q)).length>0) fail.push("logic-word-problem-context-overrepeated");
const logicPromptFamilies=new Map();for(const q of bank.brain||[]){const key=normalize(q.q).replace(/[0-9]+(?:[.,][0-9]+)?/g,"#");logicPromptFamilies.set(key,(logicPromptFamilies.get(key)||0)+1)}
if(Math.max(0,...logicPromptFamilies.values())>8)fail.push("logic-prompt-template-overrepeated");
if (!index.includes('consolidationChallenge:"🎯 Consolida un argomento · 6 domande"') || !index.includes('consolidationChallenge:"🎯 Utrwal wybrany temat · 6 pytań"') || !index.includes('consolidationChallenge:"🎯 Strengthen a topic · 6 questions"')) fail.push("consolidation-game-localization-missing");
if (!index.includes('const attempted=stats.filter(x=>x.total>0)') || !index.includes('const priority=shuffle(fresh.filter(q=>missed.has(q.id)))')) fail.push("consolidation-weak-topic-or-error-priority-missing");
if (!index.includes('const contiguous=[];for(let stage=1;stage<=3;stage++)')) fail.push("adventure-contiguous-progress-sanitizer-missing");

// The native-language handoff is a multiline CSV (story paragraphs contain newlines).
// Parse quoted fields correctly and guard the complete review scope before release.
function parseCsv(source) {
  const records = [];
  let record = [], field = '', quoted = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (ch === '"' && quoted && source[i + 1] === '"') { field += '"'; i++; }
    else if (ch === '"') quoted = !quoted;
    else if (ch === ',' && !quoted) { record.push(field); field = ''; }
    else if ((ch === '\n' || ch === '\r') && !quoted) {
      if (ch === '\r' && source[i + 1] === '\n') i++;
      record.push(field);
      if (record.some(value => value !== '')) records.push(record);
      record = []; field = '';
    } else field += ch;
  }
  if (field !== '' || record.length) { record.push(field); records.push(record); }
  return records;
}
const nativePack = parseCsv(read('docs/NATIVE-LANGUAGE-REVIEW-PACK.csv'));
const nativeHeader = ['language','content_type','item_id','topic_or_key','level','title_or_context','question_or_text','options','approved_answer','explanation_or_story_context','review_status','reviewer_correction','reviewer_notes'];
if (JSON.stringify(nativePack[0]) !== JSON.stringify(nativeHeader)) fail.push('native-review-pack-header-invalid');
const nativeCounts = new Map();
const nativeIds = new Set();
for (const row of nativePack.slice(1)) {
  if (row.length !== nativeHeader.length) { fail.push('native-review-pack-column-count-invalid'); continue; }
  const key = row[0] + '/' + row[1];
  nativeCounts.set(key, (nativeCounts.get(key) || 0) + 1);
  const idKey = row[0] + '/' + row[1] + '/' + row[2];
  if (!row[0] || !row[1] || !row[2] || nativeIds.has(idKey)) fail.push('native-review-pack-missing-or-duplicate-id');
  nativeIds.add(idKey);
  if (row[10] !== 'PENDING') fail.push('native-review-pack-review-status-unexpected');
}
for (const [key, count] of Object.entries({
  'pl/exercise':400,'en/exercise':400,'pl/story':5,'en/story':5,
  'pl/story_quiz':15,'en/story_quiz':15,'pl/interface':105,'en/interface':105
})) if (nativeCounts.get(key) !== count) fail.push('native-review-pack-scope:' + key);
if (nativePack.length !== 1051) fail.push('native-review-pack-total-record-count');

const bankByLanguage = { pl: bank.pl || [], en: bank.en || [] };
const nativeExerciseRows = nativePack.slice(1).filter(row => row[1] === 'exercise');
for (const row of nativeExerciseRows) {
  const source = bankByLanguage[row[0]]?.find(q => q.id === row[2]);
  if (!source || row[6] !== source.q || row[7] !== source.opts.join(' | ') || row[8] !== source.a || row[9] !== source.why) {
    fail.push('native-review-pack-exercise-out-of-sync:' + row[2]);
  }
}
if (nativeExerciseRows.length !== 800) fail.push('native-review-pack-exercise-sync-scope');

const nativeStoryRows = nativePack.slice(1).filter(row => row[1] === 'story');
const nativeStoryQuizRows = nativePack.slice(1).filter(row => row[1] === 'story_quiz');
for (const story of stories.filter(story => ['pl', 'en'].includes(story.lang))) {
  const storyRow = nativeStoryRows.find(row => row[0] === story.lang && row[2] === story.id);
  if (!storyRow || storyRow[5] !== story.title || storyRow[6] !== story.paragraphs.join('\n')) {
    fail.push('native-review-pack-story-out-of-sync:' + story.id);
  }
  for (let i = 0; i < (story.quiz || []).length; i++) {
    const quiz = story.quiz[i];
    const quizId = story.id + '_q' + (i + 1);
    const quizRow = nativeStoryQuizRows.find(row => row[0] === story.lang && row[2] === quizId);
    if (!quizRow || quizRow[5] !== story.title || quizRow[6] !== quiz.q || quizRow[7] !== quiz.o.join(' | ') || quizRow[8] !== quiz.a || quizRow[9] !== quiz.ex) {
      fail.push('native-review-pack-story-quiz-out-of-sync:' + quizId);
    }
  }
}
if (nativeStoryRows.length !== 10 || nativeStoryQuizRows.length !== 30) fail.push('native-review-pack-story-sync-scope');



if (!index.includes('id="comboPips"') || !index.includes('pips.querySelectorAll("span")') || !read("theme.css").includes(".combo-pips span.filled")) fail.push("three-step-treasure-progress-meter-missing");
if (!index.includes("comboGoal:n=>") || !index.includes('role="img" aria-label="Three correct answers in a row unlock a treasure chest"') || !index.includes('pips.setAttribute("aria-label",goal)') || !index.includes("pips.title=goal")) fail.push("localized-accessible-treasure-goal-missing");


// PWA installation guidance must be available and localized on the home screen.
if (!index.includes('id="homeInstallBtn"') || !index.includes('function installApp()') || !index.includes('beforeinstallprompt')) fail.push('pwa-install-entry-or-prompt-missing');
for (const phrase of ['installHelp:', 'Zainstaluj aplikację', 'Install app', 'Installa app']) if (!index.includes(phrase)) fail.push('pwa-install-localization-missing:' + phrase);
if (!read("theme.css").includes(".install-app")) fail.push("pwa-install-button-style-missing");

if (!index.includes("class='story-quiz-progress'") || !index.includes('aria-valuenow=') || !read("theme.css").includes(".story-quiz-progress span")) fail.push("story-quiz-progress-indicator-missing");
if (!index.includes('Pytanie "+current+" z "+total') || !index.includes('Question "+current+" of "+total') || !index.includes('Domanda "+current+" di "+total')) fail.push("story-quiz-progress-language-missing");

 // Sticker album interaction: play-on-demand animation, no idle looping.
if (!index.includes("function playAnimalSticker(button)") || !index.includes("onanimationend=")) fail.push("sticker-animation-replay-or-reset-missing");
if (!read("theme.css").includes(".animal-album-card.unlocked .animal-album-art{filter:none;opacity:1;animation:none}") || !read("theme.css").includes(".animal-album-card.playing .animal-album-art{animation:sticker-play")) fail.push("sticker-idle-animation-performance-rule-missing");

if (!read('theme.css').includes('#answerArea .option.correct::after') || !read('theme.css').includes('#answerArea .option.wrong::after')) fail.push('answer-feedback-symbols-missing');

console.log(JSON.stringify({ database: report, playable, stories: { count: stories.length, languages: [...new Set(stories.map(s => s.lang))] }, inlineScripts: inlineScripts.length, precacheFiles: cachePaths.length, warnings: warn, failedChecks: fail }, null, 2));
if (fail.length) process.exitCode = 1;
