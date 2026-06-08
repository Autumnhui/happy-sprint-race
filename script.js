// ============ TOUCH DRAG POLYFILL ============
// HTML5 Drag API doesn't work on touch devices. This polyfill intercepts
// touch events on [draggable] elements and translates them into the
// standard drag events (dragstart / dragover / dragleave / drop / dragend).
(function () {
  if (!('ontouchstart' in window)) return;

  let dragSource = null;       // the element being dragged
  let ghost = null;            // visual clone following the finger
  let touchId = null;          // active touch identifier
  let startX, startY;          // touch-start coordinates
  let hasMoved = false;        // whether the touch has moved beyond threshold
  const THRESHOLD = 10;        // px threshold before drag kicks in

  function findDraggable(el) {
    while (el && el !== document.documentElement) {
      if (el.draggable) return el;
      el = el.parentElement;
    }
    return null;
  }

  function elementUnderTouch(x, y) {
    ghost.style.display = 'none';
    const el = document.elementFromPoint(x, y);
    ghost.style.display = '';
    return el;
  }

  function dispatchDragEvent(target, type, dataTransfer) {
    const e = new DragEvent(type, {
      bubbles: true,
      cancelable: true,
      dataTransfer: dataTransfer || new DataTransfer(),
    });
    target.dispatchEvent(e);
    return e;
  }

  document.addEventListener('touchstart', function (e) {
    if (dragSource) return; // already dragging
    const touch = e.changedTouches[0];
    const target = findDraggable(e.target);
    if (!target) return;

    dragSource = target;
    touchId = touch.identifier;
    startX = touch.clientX;
    startY = touch.clientY;
    hasMoved = false;
  }, { passive: false });

  document.addEventListener('touchmove', function (e) {
    if (!dragSource) return;

    let touch = null;
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === touchId) {
        touch = e.changedTouches[i];
        break;
      }
    }
    if (!touch) return;

    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;

    if (!hasMoved) {
      if (Math.abs(dx) < THRESHOLD && Math.abs(dy) < THRESHOLD) return;
      hasMoved = true;

      // Create dataTransfer and dispatch dragstart
      const dt = new DataTransfer();
      dt.setData('text/plain', dragSource.textContent.trim());
      dt.effectAllowed = 'move';
      const startEvt = dispatchDragEvent(dragSource, 'dragstart', dt);
      if (startEvt.defaultPrevented) {
        dragSource = null;
        return;
      }
      dragSource.classList.add('dragging');

      // Create ghost element
      ghost = dragSource.cloneNode(true);
      ghost.style.position = 'fixed';
      ghost.style.zIndex = '99999';
      ghost.style.pointerEvents = 'none';
      ghost.style.opacity = '0.85';
      ghost.style.width = dragSource.offsetWidth + 'px';
      ghost.style.transform = 'scale(1.05)';
      ghost.style.boxShadow = '0 4px 16px rgba(0,0,0,0.25)';
      document.body.appendChild(ghost);
    }

    // Update ghost position
    ghost.style.left = (touch.clientX - ghost.offsetWidth / 2) + 'px';
    ghost.style.top = (touch.clientY - ghost.offsetHeight / 2) + 'px';

    // Fire dragover on element under touch
    const elUnder = elementUnderTouch(touch.clientX, touch.clientY);
    dispatchDragEvent(elUnder, 'dragover', new DataTransfer());

    e.preventDefault();
  }, { passive: false });

  document.addEventListener('touchend', function (e) {
    if (!dragSource) return;

    let touch = null;
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === touchId) {
        touch = e.changedTouches[i];
        break;
      }
    }

    // Clean up ghost
    if (ghost) {
      ghost.remove();
      ghost = null;
    }

    if (hasMoved && touch) {
      // Fire drop on element under finger
      const dt = new DataTransfer();
      dt.setData('text/plain', dragSource.textContent.trim());
      const elUnder = elementUnderTouch(touch.clientX, touch.clientY);
      dispatchDragEvent(elUnder, 'drop', dt);

      // Fire dragleave on any element with drag-over
      document.querySelectorAll('.drag-over').forEach(el => {
        el.classList.remove('drag-over');
      });
    }

    // Fire dragend
    dispatchDragEvent(dragSource, 'dragend', new DataTransfer());
    dragSource.classList.remove('dragging');
    dragSource = null;
    touchId = null;
    hasMoved = false;
  }, { passive: false });

  document.addEventListener('touchcancel', function () {
    if (ghost) { ghost.remove(); ghost = null; }
    if (dragSource) {
      dragSource.classList.remove('dragging');
      dispatchDragEvent(dragSource, 'dragend', new DataTransfer());
      dragSource = null;
    }
    touchId = null;
    hasMoved = false;
  });
})();

// ============ STATE ============
let TOTAL_QUESTIONS = 5;
const TOTAL_PLAYERS = 3;

const STATE = {
  gameStarted: false,
  gameOver: false,
  players: [
    { id: 1, name: '同学1', color: 'red',   score: 0, correctCount: 0, done: false, doneTime: null, qIndex: 0, submitting: false },
    { id: 2, name: '同学2', color: 'blue',  score: 0, correctCount: 0, done: false, doneTime: null, qIndex: 0, submitting: false },
    { id: 3, name: '同学3', color: 'green', score: 0, correctCount: 0, done: false, doneTime: null, qIndex: 0, submitting: false },
  ],
  playerQuestions: {},
  usedQuestionIds: [],
  questions: null,
};

STATE.questions = QUESTIONS;

// ============ SETTINGS ============
const TYPE_LABELS = {
  choice: '选择题', truefalse: '判断题', drag: '拖拽填空题',
  drag_sort: '拖拽排序题', drag_punctuation: '拖拽标点题', match: '连线配对题'
};
const TYPE_ORDER = ['choice','truefalse','drag','drag_sort','drag_punctuation','match'];
const GRADE_LABELS = { '1A':'1A 一年级上','1B':'1B 一年级下','2A':'2A 二年级上','2B':'2B 二年级下' };
const GRADE_ORDER = ['1A','1B','2A','2B'];
const UNIT_ORDER = ['第一单元','第二单元','第三单元','第四单元','第五单元','第六单元','第七单元','第八单元','语文园地','课外拓展','专项复习'];

const TOPIC_MAP = {
  '识字写字': ['识字写字','识字','识记字词'],
  '古诗文':   ['古诗','古诗文'],
  '拼音':     ['拼音'],
  '课文阅读': ['课文','课文阅读'],
  '词语积累': ['词语积累'],
  '句子训练': ['句子训练'],
  '语言表达': ['语言表达'],
  '阅读理解': ['阅读','阅读理解'],
  '传统文化': ['传统文化'],
  '必读书目': ['必读书目']
};
const TOPIC_ORDER = ['识字写字','拼音','古诗文','课文阅读','词语积累','句子训练','语言表达','阅读理解','传统文化','必读书目'];

// Base question pool: either original QUESTIONS or CSV-imported
let questionsBase = QUESTIONS;
let csvImported = false;

// All multi-select
const sFilter = { grades:new Set(), units:new Set(), topics:new Set(), knowledges:new Set(), types:new Set() };
let sQuestionsPerPlayer = 5;
const _sAvailable = {};

function sToggleAllFilter(field) {
  const items = _sAvailable[field];
  if (!items || !items.length) return;
  const set = sFilter[field];
  const allSelected = items.every(item => set.has(item));
  if (allSelected) { items.forEach(item => set.delete(item)); }
  else { items.forEach(item => set.add(item)); }
  renderAllSFilters();
}

function getSQuestions(exclude) {
  return questionsBase.filter(q => {
    if (!exclude?.includes('grades') && sFilter.grades.size > 0 && !sFilter.grades.has(q.grade)) return false;
    if (!exclude?.includes('units') && sFilter.units.size > 0 && !sFilter.units.has(q.unit)) return false;
    if (!exclude?.includes('topics') && sFilter.topics.size > 0) {
      const anyMatch = [...sFilter.topics].some(t => {
        const subs = TOPIC_MAP[t];
        return subs && subs.includes(q.subject);
      });
      if (!anyMatch) return false;
    }
    if (!exclude?.includes('knowledges') && sFilter.knowledges.size > 0 && !sFilter.knowledges.has(q.knowledge)) return false;
    if (!exclude?.includes('types') && sFilter.types.size > 0 && !sFilter.types.has(q.type)) return false;
    return true;
  });
}

function sCountBy(field, arr) {
  const a = arr || getSQuestions();
  const m = {};
  a.forEach(q => { const v = q[field]; if (v) m[v] = (m[v]||0)+1; });
  return m;
}

function renderSGradeCards() {
  const filtered = getSQuestions(['grades']);
  const counts = sCountBy('grade', filtered);
  const allGr = GRADE_ORDER.filter(g => (counts[g]||0) > 0);
  _sAvailable.grades = allGr;
  const allSel = allGr.length > 0 && allGr.every(g => sFilter.grades.has(g));
  document.getElementById('grade-cards').innerHTML = GRADE_ORDER.map(g => {
    const cnt = counts[g]||0;
    return `<div class="filter-card ${sFilter.grades.has(g)?'selected':''}" onclick="sSelectGrade('${g}')">
      <span class="count">${cnt}</span><span class="label">${GRADE_LABELS[g]}</span>
    </div>`;
  }).join('');
  document.getElementById('grade-toggle').innerHTML = allGr.length > 0 ? `<button class="btn-toggle-all" onclick="event.stopPropagation();sToggleAllFilter('grades')">${allSel?'取消全选':'全选'}</button>` : '';
}

function sSelectGrade(g) {
  if (sFilter.grades.has(g)) sFilter.grades.delete(g); else sFilter.grades.add(g);
  renderAllSFilters();
}

function renderSUnitSection() {
  const sec = document.getElementById('sec-unit-settings');
  sec.style.display=''; sec.classList.remove('collapsed');

  const baseQ = getSQuestions(['units']);
  const counts = sCountBy('unit', baseQ);
  const units = UNIT_ORDER.filter(u => counts[u]);
  Object.keys(counts).forEach(u => { if (!UNIT_ORDER.includes(u) && u) units.push(u); });

  _sAvailable.units = units;
  const unitAllSel = units.length > 0 && units.every(u => sFilter.units.has(u));

  document.getElementById('unit-cards').innerHTML = units.map(u => {
    const cnt = counts[u]||0;
    return `<div class="filter-card ${sFilter.units.has(u)?'selected':''}" onclick="sSelectUnit('${u.replace(/'/g,"\\'")}')">
      <span class="count">${cnt}</span><span class="label">${u}</span>
    </div>`;
  }).join('');
  document.getElementById('unit-toggle').innerHTML = units.length > 0 ? `<button class="btn-toggle-all" onclick="event.stopPropagation();sToggleAllFilter('units')">${unitAllSel?'取消全选':'全选'}</button>` : '';
}

function sSelectUnit(u) {
  if (sFilter.units.has(u)) sFilter.units.delete(u); else sFilter.units.add(u);
  renderAllSFilters();
}

function renderSTopicSection() {
  const sec = document.getElementById('sec-topic-settings');
  sec.style.display=''; sec.classList.remove('collapsed');

  const filtered = getSQuestions(['topics']);
  const counts = {};
  TOPIC_ORDER.forEach(t => {
    const subs = TOPIC_MAP[t];
    counts[t] = filtered.filter(q => subs.includes(q.subject)).length;
  });

  const allT = TOPIC_ORDER.filter(t => counts[t] > 0);
  _sAvailable.topics = allT;
  const allSel = allT.length > 0 && allT.every(t => sFilter.topics.has(t));

  document.getElementById('topic-cards').innerHTML = TOPIC_ORDER.map(t => {
    const cnt = counts[t]||0;
    const cls = cnt===0 ? 'filter-card' : `filter-card ${sFilter.topics.has(t)?'selected':''}`;
    return `<div class="${cls}" ${cnt>0?`onclick="sSelectTopic('${t}')"`:''}>
      <span class="count">${cnt}</span><span class="label">${t}</span>
    </div>`;
  }).join('');
  document.getElementById('topic-toggle').innerHTML = allT.length > 0 ? `<button class="btn-toggle-all" onclick="event.stopPropagation();sToggleAllFilter('topics')">${allSel?'取消全选':'全选'}</button>` : '';
}

function sSelectTopic(t) {
  if (sFilter.topics.has(t)) sFilter.topics.delete(t); else sFilter.topics.add(t);
  renderAllSFilters();
}

function renderSKnowledgeSection() {
  const sec = document.getElementById('sec-knowledge-settings');
  sec.style.display=''; sec.classList.remove('collapsed');

  const filtered = getSQuestions(['knowledges']);
  const kMap = {};
  filtered.forEach(q => { if (q.knowledge) kMap[q.knowledge] = (kMap[q.knowledge]||0)+1; });
  const kps = Object.entries(kMap).sort((a,b) => b[1]-a[1]);

  const allK = kps.map(([k]) => k);
  _sAvailable.knowledges = allK;
  const kAllSel = allK.length > 0 && allK.every(k => sFilter.knowledges.has(k));

  document.getElementById('knowledge-tags').innerHTML = kps.map(([k,cnt]) => {
    return `<span class="tag ${sFilter.knowledges.has(k)?'selected':''}" onclick="sSelectKnowledge('${k.replace(/'/g,"\\'")}')">${k} (${cnt})</span>`;
  }).join('');
  document.getElementById('knowledge-toggle').innerHTML = allK.length > 0 ? `<button class="btn-toggle-all" onclick="event.stopPropagation();sToggleAllFilter('knowledges')">${kAllSel?'取消全选':'全选'}</button>` : '';
}

function sSelectKnowledge(k) {
  if (sFilter.knowledges.has(k)) sFilter.knowledges.delete(k); else sFilter.knowledges.add(k);
  renderAllSFilters();
}

function renderSTypeChips() {
  const filtered = getSQuestions(['types']);
  const counts = sCountBy('type', filtered);
  const allT = TYPE_ORDER.filter(t => (counts[t]||0) > 0);
  _sAvailable.types = allT;
  const allSel = allT.length > 0 && allT.every(t => sFilter.types.has(t));
  document.getElementById('type-chips').innerHTML = TYPE_ORDER.map(t => {
    const cnt = counts[t]||0;
    return `<span class="chip ${sFilter.types.has(t)?'selected':''}" onclick="sToggleType('${t}')">${TYPE_LABELS[t]}<span class="chip-count">${cnt}</span></span>`;
  }).join('');
  document.getElementById('type-toggle').innerHTML = allT.length > 0 ? `<button class="btn-toggle-all" onclick="event.stopPropagation();sToggleAllFilter('types')">${allSel?'取消全选':'全选'}</button>` : '';
}
function sToggleType(t) {
  if (sFilter.types.has(t)) sFilter.types.delete(t); else sFilter.types.add(t);
  renderAllSFilters();
}

function renderSStats() {
  const filtered = getSQuestions();
  const total = filtered.length;
  const choiceCount = filtered.filter(q => q.type==='choice').length;
  const interactiveCount = filtered.filter(q => ['drag','drag_sort','drag_punctuation','match'].includes(q.type)).length;
  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-choice').textContent = choiceCount;
  document.getElementById('stat-interactive').textContent = interactiveCount;
}

function renderAllSFilters() {
  renderSGradeCards();
  renderSUnitSection();
  renderSTopicSection();
  renderSKnowledgeSection();
  renderSTypeChips();
  renderSStats();
}

function toggleSFilter(id) {
  document.getElementById(id).classList.toggle('collapsed');
}

function initSFilter() {
  sFilter.grades = new Set();
  sFilter.units = new Set();
  sFilter.topics = new Set();
  sFilter.knowledges = new Set();
  sFilter.types = new Set(TYPE_ORDER);
}

// ============ CSV IMPORT ============
function handleCSVImport(file) {
  const reader = new FileReader();
  reader.onload = function(e) {
    const text = e.target.result;
    const lines = text.split(/\r?\n/).filter(l => l.trim());
    if (lines.length < 2) { alert('CSV 文件为空或格式不正确'); return; }

    const header = lines[0];
    const hasSubject = header.includes('科目');

    const rows = lines.slice(1);
    const imported = [];
    let nextId = 100000;

    for (const row of rows) {
      const cols = parseCSVLine(row);
      if (cols.length < 8) continue; // need at least ID through 答案

      // CSV: ID,年级,题型,难度,分值,题目,单元,知识点,答案,[科目]
      const idx = { id:0, grade:1, type:2, difficulty:3, score:4, question:5, unit:6, knowledge:7, answer:8, subject:9 };
      const q = {
        id: parseInt(cols[idx.id]) || nextId++,
        grade: cols[idx.grade] || '',
        type: reverseTypeLabel(cols[idx.type] || ''),
        difficulty: reverseDiffLabel(cols[idx.difficulty] || ''),
        score: parseInt(cols[idx.score]) || 10,
        question: cols[idx.question] || '',
        unit: cols[idx.unit] || '',
        knowledge: cols[idx.knowledge] || '',
        answer: cols[idx.answer] || '',
        subject: hasSubject ? (cols[idx.subject] || '') : (reverseTopicToSubject(cols[idx.knowledge] || '')),
        options: null
      };
      imported.push(q);
    }

    if (imported.length === 0) { alert('未能从 CSV 中解析到任何题目'); return; }

    questionsBase = imported;
    csvImported = true;
    initSFilter();
    renderAllSFilters();
    document.getElementById('import-status').textContent = `已导入 ${imported.length} 题`;
    document.getElementById('import-reset').style.display = '';
  };
  reader.readAsText(file, 'UTF-8');
}

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (i+1 < line.length && line[i+1]==='"') { current += '"'; i++; }
        else { inQuotes = false; }
      } else { current += ch; }
    } else {
      if (ch === '"') { inQuotes = true; }
      else if (ch === ',') { result.push(current); current = ''; }
      else { current += ch; }
    }
  }
  result.push(current);
  return result;
}

function reverseTypeLabel(label) {
  const map = { '选择题':'choice','判断题':'truefalse','拖拽填空题':'drag','拖拽排序题':'drag_sort','拖拽标点题':'drag_punctuation','连线配对题':'match' };
  return map[label] || label;
}
function reverseDiffLabel(label) {
  const map = { '简单':'easy','中等':'medium','困难':'hard' };
  return map[label] || label;
}
function reverseTopicToSubject(knowledge) {
  // Try to infer subject from knowledge if possible
  return '';
}

function resetQuestionsBase() {
  questionsBase = QUESTIONS;
  csvImported = false;
  initSFilter();
  renderAllSFilters();
  document.getElementById('import-status').textContent = '';
  document.getElementById('import-reset').style.display = 'none';
  document.getElementById('csv-import-input').value = '';
}

// ============ OPEN / CLOSE / APPLY ============
function openSettings() {
  document.getElementById('question-count').value = String(sQuestionsPerPlayer);
  renderAllSFilters();
  document.getElementById('settings-overlay').classList.add('show');
}

function closeSettings() {
  document.getElementById('settings-overlay').classList.remove('show');
  // Reset filter to last applied state on cancel
  if (!csvImported) questionsBase = QUESTIONS;
}

function applySettings() {
  if (sFilter.types.size === 0) {
    alert('请至少选择一种题型');
    return;
  }
  const countVal = parseInt(document.getElementById('question-count').value, 10);
  if (isNaN(countVal) || countVal < 1) {
    alert('请输入有效的题目数量');
    return;
  }

  const filtered = getSQuestions();
  const needed = TOTAL_PLAYERS * countVal;
  if (filtered.length < needed) {
    let msg = filtered.length === 0
      ? '综合筛选后没有匹配的题目。'
      : '综合筛选后仅有 ' + filtered.length + ' 道题，不够 3 人各 ' + countVal + ' 题（需 ' + needed + ' 题）。';
    msg += '\n\n请放宽筛选条件（如取消知识点筛选或多选题型）。';
    alert(msg);
    return;
  }

  sQuestionsPerPlayer = countVal;
  TOTAL_QUESTIONS = countVal;
  // Commit the filter state to STATE for startGame
  STATE.questions = [...filtered];
  document.getElementById('settings-overlay').classList.remove('show');
}

function getFilteredQuestions() {
  return getSQuestions();
}

// ============ PICK UNIQUE QUESTIONS FOR ALL PLAYERS ============
function pickAllQuestions() {
  const all = [...STATE.questions];
  shuffle(all);
  const used = [];
  const result = {};

  for (let i = 0; i < TOTAL_PLAYERS; i++) {
    const pid = i + 1;
    const playerQs = [];
    for (let j = 0; j < all.length && playerQs.length < TOTAL_QUESTIONS; j++) {
      const q = all[j];
      if (used.includes(q.id)) continue;
      playerQs.push(q);
      used.push(q.id);
    }
    result[pid] = playerQs;
  }
  STATE.usedQuestionIds = used;
  STATE.playerQuestions = result;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// ============ RENDER ============
function renderAllPanels() {
  for (let pid = 1; pid <= TOTAL_PLAYERS; pid++) {
    renderPanel(pid);
  }
}

function getTypeTagClass(type) {
  const map = {
    choice: 'tag-choice',
    truefalse: 'tag-truefalse',
    drag: 'tag-drag',
    drag_sort: 'tag-drag-sort',
    drag_punctuation: 'tag-drag-punctuation',
    match: 'tag-match',
  };
  return map[type] || 'tag-choice';
}

function renderPanel(pid) {
  const player = STATE.players[pid - 1];
  const panel = document.getElementById('panel-' + pid);
  if (!panel) return;

  const oldFb = panel.querySelector('.panel-feedback');
  const oldCb = panel.querySelector('.complete-badge');
  if (oldFb) oldFb.remove();
  if (oldCb) oldCb.remove();

  const body = panel.querySelector('.quiz-body');
  if (!body) return;
  body.innerHTML = '';

  if (!STATE.gameStarted) {
    const content = document.createElement('div');
    content.className = 'quiz-content';
    content.innerHTML = '<div style="text-align:center;padding-top:30px;color:#999;">等待开始...</div>';
    body.appendChild(content);
    return;
  }
  if (player.done) {
    const badge = document.createElement('div');
    badge.className = 'complete-badge';
    badge.innerHTML = `<div>🏁 完成！</div><div style="font-size:16px;">答对：${player.correctCount} / ${TOTAL_QUESTIONS}</div>`;
    panel.appendChild(badge);
    return;
  }

  const qs = STATE.playerQuestions[pid];
  if (!qs || player.qIndex >= qs.length) {
    const content = document.createElement('div');
    content.className = 'quiz-content';
    content.innerHTML = '<div style="text-align:center;padding-top:30px;color:#999;">加载中...</div>';
    body.appendChild(content);
    return;
  }

  const q = qs[player.qIndex];
  const typeClass = getTypeTagClass(q.type);
  const typeLabel = TYPE_LABELS[q.type] || q.type;

  const content = document.createElement('div');
  content.className = 'quiz-content';

  // Question ID + Progress
  const metaRow = document.createElement('div');
  metaRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#999;margin-bottom:6px;';
  const qidSpan = document.createElement('span');
  qidSpan.textContent = `#${q.id}`;
  const progressSpan = document.createElement('span');
  progressSpan.textContent = `${player.qIndex + 1} / ${TOTAL_QUESTIONS}`;
  metaRow.appendChild(qidSpan);
  metaRow.appendChild(progressSpan);

  // Type tag
  const tag = document.createElement('span');
  tag.className = 'question-type-tag ' + typeClass;
  tag.textContent = typeLabel;

  // Question text
  const qText = document.createElement('div');
  qText.className = 'question-text';
  qText.textContent = q.question;

  content.appendChild(metaRow);
  content.appendChild(tag);
  content.appendChild(qText);

  // Dispatch by type
  if (q.type === 'drag') {
    renderDragQuestion(content, q, pid, body);
    return;
  }
  if (q.type === 'drag_sort') {
    renderDragSortQuestion(content, q, pid, body);
    return;
  }
  if (q.type === 'drag_punctuation') {
    renderDragPunctuationQuestion(content, q, pid, body);
    return;
  }
  if (q.type === 'match') {
    renderMatchQuestion(content, q, pid, body, player.color);
    return;
  }

  // Options list (choice / truefalse)
  const ul = document.createElement('ul');
  ul.className = 'options-list';
  ul.dataset.playerId = String(pid);

  if (q.type === 'choice') {
    const shuffledOpts = [...q.options];
    for (let i = shuffledOpts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledOpts[i], shuffledOpts[j]] = [shuffledOpts[j], shuffledOpts[i]];
    }
    shuffledOpts.forEach((opt, i) => {
      const li = document.createElement('li');
      li.className = 'option-item';
      li.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + i)}</span><span>${opt}</span>`;
      li.addEventListener('click', () => {
        ul.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));
        li.classList.add('selected');
        ul.dataset.selected = opt;
      });
      ul.appendChild(li);
    });
  } else {
    ['对', '错'].forEach((label, i) => {
      const value = label;
      const li = document.createElement('li');
      li.className = 'option-item';
      li.innerHTML = `<span class="option-letter">${['✅', '❎'][i]}</span><span>${label}</span>`;
      li.addEventListener('click', () => {
        ul.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));
        li.classList.add('selected');
        ul.dataset.selected = value;
      });
      ul.appendChild(li);
    });
  }

  const btn = document.createElement('button');
  btn.className = 'submit-btn';
  btn.textContent = '✓ 提交答案';
  btn.addEventListener('click', () => handleSubmit(pid, ul));

  content.appendChild(ul);
  body.appendChild(content);

  const footer = document.createElement('div');
  footer.className = 'quiz-footer';
  footer.appendChild(btn);
  body.appendChild(footer);
}

// ============ HANDLE SUBMIT (choice / truefalse) ============
function handleSubmit(pid, ul) {
  const player = STATE.players[pid - 1];
  if (player.done || player.submitting || !STATE.gameStarted) return;

  const answer = ul.dataset.selected;
  if (!answer) return;

  player.submitting = true;
  const panel = document.getElementById('panel-' + pid);
  panel.style.pointerEvents = 'none';
  const btn = panel.querySelector('.submit-btn');
  if (btn) btn.disabled = true;

  const qs = STATE.playerQuestions[pid];
  const q = qs[player.qIndex];
  const correct = (answer === q.answer);

  if (correct) {
    player.score += q.score;
    player.correctCount += 1;
    showFeedback(pid, true, q.correctMessage);
    spawnEffects(pid);
    boostRunner(pid);
  } else {
    showFeedback(pid, false, q.correctMessage);
    const selectedLi = ul.querySelector('.option-item.selected');
    if (selectedLi) {
      const wrongMark = document.createElement('span');
      wrongMark.className = 'wrong-mark';
      wrongMark.textContent = '❎';
      selectedLi.appendChild(wrongMark);
    }
    const opts = ul.querySelectorAll('.option-item');
    opts.forEach(li => {
      if (li === selectedLi) return;
      const optSpan = li.querySelector('span:last-child');
      if (optSpan && optSpan.textContent === q.answer) {
        li.classList.add('highlight-correct');
      }
    });
  }

  advancePlayer(pid, correct);
}

// ============ COMMON ANSWER PROCESSING ============
function boostRunner(pid) {
  const runnerEl = document.querySelector('.runner-slot-' + pid + ' .runner');
  if (runnerEl) {
    runnerEl.classList.add('boost');
    setTimeout(() => runnerEl.classList.remove('boost'), 500);
  }
  const runnerSlot = document.querySelector('.runner-slot-' + pid);
  if (runnerSlot) {
    runnerSlot.classList.add('glow');
    setTimeout(() => runnerSlot.classList.remove('glow'), 800);
  }
}

function advancePlayer(pid, correct) {
  const player = STATE.players[pid - 1];
  player.qIndex++;

  const delay = correct ? 1000 : 3000;
  setTimeout(() => {
    player.submitting = false;
    const panel = document.getElementById('panel-' + pid);
    if (panel) panel.style.pointerEvents = 'auto';
    const fb = panel ? panel.querySelector('.panel-feedback') : null;
    if (fb) fb.remove();

    if (player.qIndex >= TOTAL_QUESTIONS) {
      finishPlayer(player);
    } else {
      renderPanel(pid);
    }
    updateRanking();
    updateRunnerPositions();
  }, delay);
}

// ============ DRAG FILL-IN-THE-BLANK ============
function renderDragQuestion(content, q, pid, body) {
  const parts = q.question.split('___');

  const line = document.createElement('div');
  line.className = 'drag-question-line';

  parts.forEach((part, i) => {
    if (part) {
      const span = document.createElement('span');
      span.className = 'drag-text';
      span.textContent = part;
      line.appendChild(span);
    }
    if (i < parts.length - 1) {
      const blank = document.createElement('span');
      blank.className = 'drag-blank';
      blank.dataset.index = i;
      blank.addEventListener('click', () => handleBlankClick(blank, content));

      blank.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        blank.classList.add('drag-over');
      });
      blank.addEventListener('dragleave', () => {
        blank.classList.remove('drag-over');
      });
      blank.addEventListener('drop', (e) => {
        e.preventDefault();
        blank.classList.remove('drag-over');
        const text = e.dataTransfer.getData('text/plain');
        if (!text || blank.textContent.trim()) return;
        blank.textContent = text;
        blank.classList.add('drag-blank-filled');
        const tokens = content.querySelectorAll('.drag-token');
        tokens.forEach(t => {
          if (t.textContent === text && !t.classList.contains('used')) {
            t.classList.add('used');
          }
        });
        checkAllBlanksFilled(pid, content);
      });

      line.appendChild(blank);
    }
  });

  content.appendChild(line);

  const tokenArea = document.createElement('div');
  tokenArea.className = 'drag-tokens';

  const shuffledOpts = [...(q.options || q.answer)];
  for (let i = shuffledOpts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledOpts[i], shuffledOpts[j]] = [shuffledOpts[j], shuffledOpts[i]];
  }

  shuffledOpts.forEach(opt => {
    const token = document.createElement('span');
    token.className = 'drag-token';
    token.textContent = opt;
    token.draggable = true;
    token.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', opt);
      e.dataTransfer.effectAllowed = 'move';
      token.classList.add('dragging');
    });
    token.addEventListener('dragend', () => {
      token.classList.remove('dragging');
    });
    tokenArea.appendChild(token);
  });

  content.appendChild(tokenArea);
  body.appendChild(content);

  const btn = document.createElement('button');
  btn.className = 'submit-btn';
  btn.textContent = '✓ 确认';
  btn.addEventListener('click', () => handleDragSubmit(pid, content));

  const footer = document.createElement('div');
  footer.className = 'quiz-footer';
  footer.appendChild(btn);
  body.appendChild(footer);
}

function handleBlankClick(blank, content) {
  const text = blank.textContent.trim();
  if (!text) return;
  blank.textContent = '';
  blank.classList.remove('drag-blank-filled', 'drag-correct', 'drag-wrong');
  const tokens = content.querySelectorAll('.drag-token.used');
  tokens.forEach(t => {
    if (t.textContent === text) {
      t.classList.remove('used');
    }
  });
}

function checkAllBlanksFilled(pid, content) {
  const blanks = content.querySelectorAll('.drag-blank');
  const allFilled = Array.from(blanks).every(b => b.textContent.trim() !== '');
  if (allFilled) {
    handleDragSubmit(pid, content);
  }
}

function handleDragSubmit(pid, content) {
  const player = STATE.players[pid - 1];
  if (player.done || player.submitting || !STATE.gameStarted) return;

  player.submitting = true;
  const panel = document.getElementById('panel-' + pid);
  panel.style.pointerEvents = 'none';
  const btn = panel.querySelector('.submit-btn');
  if (btn) btn.disabled = true;

  const qs = STATE.playerQuestions[pid];
  const q = qs[player.qIndex];
  const blanks = content.querySelectorAll('.drag-blank');

  let allCorrect = true;
  const results = [];
  blanks.forEach(blank => {
    const idx = parseInt(blank.dataset.index);
    const filled = blank.textContent.trim();
    const correctAnswer = q.answer[idx];
    const correct = filled === correctAnswer;
    results.push({ blank, idx, correct, correctAnswer });
    if (!correct) allCorrect = false;
  });

  if (allCorrect) {
    player.score += q.score;
    player.correctCount += 1;
    showFeedback(pid, true, q.correctMessage);
    spawnEffects(pid);
    boostRunner(pid);
    results.forEach(r => {
      r.blank.textContent = '✅';
      r.blank.classList.add('drag-correct');
    });
  } else {
    showFeedback(pid, false, q.correctMessage);
    results.forEach(r => {
      if (!r.correct) {
        r.blank.textContent = '❎';
        r.blank.classList.add('drag-wrong');
      }
    });

    setTimeout(() => {
      blanks.forEach(blank => {
        const idx = parseInt(blank.dataset.index);
        blank.textContent = q.answer[idx];
        blank.classList.add('drag-blank-filled');
        const result = results.find(r => r.blank === blank);
        if (result && !result.correct) {
          blank.classList.add('drag-wrong');
        } else {
          blank.classList.add('drag-correct');
        }
      });
    }, 500);
  }

  advancePlayer(pid, allCorrect);
}

// ============ DRAG SORT (拖拽排序) ============
function renderDragSortQuestion(content, q, pid, body) {
  const sortContainer = document.createElement('div');
  sortContainer.className = 'drag-sort-container';

  const shuffled = [...q.answer];
  shuffle(shuffled);

  function renderSortItems() {
    sortContainer.innerHTML = '';
    shuffled.forEach((item, i) => {
      const el = document.createElement('div');
      el.className = 'drag-sort-item';
      el.textContent = item;
      el.draggable = true;
      el.dataset.index = i;

      el.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', String(i));
        e.dataTransfer.effectAllowed = 'move';
        el.classList.add('dragging');
      });
      el.addEventListener('dragend', () => {
        el.classList.remove('dragging');
        sortContainer.querySelectorAll('.drag-sort-item').forEach(e => e.classList.remove('drag-over'));
      });
      el.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        el.classList.add('drag-over');
      });
      el.addEventListener('dragleave', () => {
        el.classList.remove('drag-over');
      });
      el.addEventListener('drop', (e) => {
        e.preventDefault();
        el.classList.remove('drag-over');
        const fromIdx = parseInt(e.dataTransfer.getData('text/plain'));
        if (isNaN(fromIdx) || fromIdx === i) return;
        const moved = shuffled.splice(fromIdx, 1)[0];
        shuffled.splice(i, 0, moved);
        renderSortItems();
      });

      sortContainer.appendChild(el);
    });
  }

  renderSortItems();
  content.appendChild(sortContainer);
  body.appendChild(content);

  const btn = document.createElement('button');
  btn.className = 'submit-btn';
  btn.textContent = '✓ 确认顺序';
  btn.addEventListener('click', () => handleDragSortSubmit(pid, content, shuffled, q));

  const footer = document.createElement('div');
  footer.className = 'quiz-footer';
  footer.appendChild(btn);
  body.appendChild(footer);
}

function handleDragSortSubmit(pid, content, userAnswer, q) {
  const player = STATE.players[pid - 1];
  if (player.done || player.submitting || !STATE.gameStarted) return;

  player.submitting = true;
  const panel = document.getElementById('panel-' + pid);
  panel.style.pointerEvents = 'none';
  const btn = panel.querySelector('.submit-btn');
  if (btn) btn.disabled = true;

  const correct = arraysEqual(userAnswer, q.answer);
  const items = content.querySelectorAll('.drag-sort-item');

  if (correct) {
    player.score += q.score;
    player.correctCount += 1;
    showFeedback(pid, true, q.correctMessage);
    spawnEffects(pid);
    boostRunner(pid);
    items.forEach(el => el.classList.add('drag-correct'));
  } else {
    showFeedback(pid, false, q.correctMessage);
    items.forEach((el, i) => {
      if (userAnswer[i] !== q.answer[i]) {
        el.classList.add('drag-wrong');
      }
    });
    setTimeout(() => {
      items.forEach((el, i) => {
        el.textContent = q.answer[i];
        el.classList.add('drag-correct');
        el.classList.remove('drag-wrong');
      });
    }, 500);
  }

  advancePlayer(pid, correct);
}

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

// ============ DRAG PUNCTUATION (拖拽标点) ============
function renderDragPunctuationQuestion(content, q, pid, body) {
  const parts = q.question.split('__');

  const line = document.createElement('div');
  line.className = 'drag-punct-line';

  parts.forEach((part, i) => {
    if (part) {
      const span = document.createElement('span');
      span.textContent = part;
      line.appendChild(span);
    }
    if (i < parts.length - 1) {
      const blank = document.createElement('span');
      blank.className = 'punct-blank';
      blank.dataset.index = i;
      blank.addEventListener('click', () => {
        if (blank.textContent.trim()) {
          const text = blank.textContent.trim();
          blank.textContent = '';
          blank.classList.remove('punct-blank-filled', 'punct-correct', 'punct-wrong');
          const tokens = content.querySelectorAll('.punct-token.used');
          tokens.forEach(t => {
            if (t.textContent === text) t.classList.remove('used');
          });
        }
      });

      blank.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        blank.classList.add('drag-over');
      });
      blank.addEventListener('dragleave', () => {
        blank.classList.remove('drag-over');
      });
      blank.addEventListener('drop', (e) => {
        e.preventDefault();
        blank.classList.remove('drag-over');
        const text = e.dataTransfer.getData('text/plain');
        if (!text || blank.textContent.trim()) return;
        blank.textContent = text;
        blank.classList.add('punct-blank-filled');
        const tokens = content.querySelectorAll('.punct-token');
        tokens.forEach(t => {
          if (t.textContent === text && !t.classList.contains('used')) {
            t.classList.add('used');
          }
        });
      });

      line.appendChild(blank);
    }
  });

  content.appendChild(line);

  // Generate punctuation tokens from answer (unique values)
  const punctSet = [...new Set(q.answer)];
  shuffle(punctSet);

  const tokenArea = document.createElement('div');
  tokenArea.className = 'punct-tokens';

  punctSet.forEach(p => {
    const token = document.createElement('span');
    token.className = 'punct-token';
    token.textContent = p;
    token.draggable = true;
    token.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', p);
      e.dataTransfer.effectAllowed = 'move';
      token.classList.add('dragging');
    });
    token.addEventListener('dragend', () => {
      token.classList.remove('dragging');
    });
    tokenArea.appendChild(token);
  });

  content.appendChild(tokenArea);
  body.appendChild(content);

  const btn = document.createElement('button');
  btn.className = 'submit-btn';
  btn.textContent = '✓ 确认';
  btn.addEventListener('click', () => handleDragPunctuationSubmit(pid, content));

  const footer = document.createElement('div');
  footer.className = 'quiz-footer';
  footer.appendChild(btn);
  body.appendChild(footer);
}

function handleDragPunctuationSubmit(pid, content) {
  const player = STATE.players[pid - 1];
  if (player.done || player.submitting || !STATE.gameStarted) return;

  player.submitting = true;
  const panel = document.getElementById('panel-' + pid);
  panel.style.pointerEvents = 'none';
  const btn = panel.querySelector('.submit-btn');
  if (btn) btn.disabled = true;

  const qs = STATE.playerQuestions[pid];
  const q = qs[player.qIndex];
  const blanks = content.querySelectorAll('.punct-blank');

  let allCorrect = true;
  const results = [];
  blanks.forEach(blank => {
    const idx = parseInt(blank.dataset.index);
    const filled = blank.textContent.trim();
    const correctAnswer = q.answer[idx];
    const correct = filled === correctAnswer;
    results.push({ blank, idx, correct, correctAnswer });
    if (!correct) allCorrect = false;
  });

  if (allCorrect) {
    player.score += q.score;
    player.correctCount += 1;
    showFeedback(pid, true, q.correctMessage);
    spawnEffects(pid);
    boostRunner(pid);
    results.forEach(r => {
      r.blank.classList.add('punct-correct');
    });
  } else {
    showFeedback(pid, false, q.correctMessage);
    results.forEach(r => {
      if (!r.correct) {
        r.blank.classList.add('punct-wrong');
      }
    });
    setTimeout(() => {
      blanks.forEach(blank => {
        const idx = parseInt(blank.dataset.index);
        blank.textContent = q.answer[idx];
        blank.classList.add('punct-blank-filled');
        const result = results.find(r => r.blank === blank);
        if (result && !result.correct) {
          blank.classList.add('punct-wrong');
        } else {
          blank.classList.add('punct-correct');
        }
      });
    }, 500);
  }

  advancePlayer(pid, allCorrect);
}

// ============ MATCH (连线配对) ============
function renderMatchQuestion(content, q, pid, body, playerColor) {
  const answerMap = new Map(q.answer.map(pair => [pair[0], pair[1]]));
  const leftItems = [...answerMap.keys()];
  const rightItems = [...answerMap.values()];
  shuffle(leftItems);
  shuffle(rightItems);

  // Track user pairs: selectedLeft -> rightItem
  const userPairs = new Map();

  const container = document.createElement('div');
  container.className = 'match-container';
  container.style.position = 'relative';

  // SVG overlay for connection lines
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('class', 'match-lines');
  svg.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:1;';
  container.appendChild(svg);

  function drawLines(colorOverride, pairsOverride) {
    const color = colorOverride || '#4A90FF';
    const pairs = pairsOverride || userPairs;
    svg.innerHTML = '';
    const cRect = container.getBoundingClientRect();
    for (const [l, r] of pairs) {
      const leftEl = leftCol.querySelector(`.match-item[data-value="${escapeAttr(l)}"]`);
      const rightEl = rightCol.querySelector(`.match-item[data-value="${escapeAttr(r)}"]`);
      if (!leftEl || !rightEl) continue;
      const lRect = leftEl.getBoundingClientRect();
      const rRect = rightEl.getBoundingClientRect();
      const x1 = lRect.right - cRect.left;
      const y1 = lRect.top + lRect.height / 2 - cRect.top;
      const x2 = rRect.left - cRect.left;
      const y2 = rRect.top + rRect.height / 2 - cRect.top;

      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', x1);
      line.setAttribute('y1', y1);
      line.setAttribute('x2', x2);
      line.setAttribute('y2', y2);
      line.setAttribute('stroke', color);
      line.setAttribute('stroke-width', '2');
      line.setAttribute('stroke-dasharray', '6,3');
      svg.appendChild(line);
    }
  }

  const leftCol = document.createElement('div');
  leftCol.className = 'match-col';
  leftCol.style.position = 'relative';
  leftCol.style.zIndex = '2';
  const leftLabel = document.createElement('div');
  leftLabel.className = 'match-col-label';
  leftLabel.textContent = '左侧';
  leftCol.appendChild(leftLabel);

  const rightCol = document.createElement('div');
  rightCol.className = 'match-col';
  rightCol.style.position = 'relative';
  rightCol.style.zIndex = '2';
  const rightLabel = document.createElement('div');
  rightLabel.className = 'match-col-label';
  rightLabel.textContent = '右侧';
  rightCol.appendChild(rightLabel);

  let selectedLeft = null;
  let selectedLeftEl = null;

  function createLeftItem(text) {
    const el = document.createElement('div');
    el.className = 'match-item';
    el.textContent = text;
    el.dataset.value = text;

    el.addEventListener('click', () => {
      // If already paired: unpair
      if (el.classList.contains('paired')) {
        const oldRight = userPairs.get(text);
        if (oldRight) {
          const oldRightEl = rightCol.querySelector(`.match-item[data-value="${escapeAttr(oldRight)}"]`);
          if (oldRightEl) oldRightEl.classList.remove('paired');
          userPairs.delete(text);
        }
        el.classList.remove('paired');
        // Deselect any currently selected left
        if (selectedLeftEl && selectedLeftEl !== el) {
          selectedLeftEl.classList.remove('selected');
        }
        selectedLeft = text;
        selectedLeftEl = el;
        el.classList.add('selected');
        drawLines();
        return;
      }

      // Not paired: select this left, deselect previous
      if (selectedLeftEl && selectedLeftEl !== el) {
        selectedLeftEl.classList.remove('selected');
      }
      selectedLeft = text;
      selectedLeftEl = el;
      el.classList.add('selected');
    });
    return el;
  }

  function createRightItem(text) {
    const el = document.createElement('div');
    el.className = 'match-item';
    el.textContent = text;
    el.dataset.value = text;

    el.addEventListener('click', () => {
      if (!selectedLeft) return;

      // If this right is already paired with another left, steal it
      if (el.classList.contains('paired')) {
        for (const [l, r] of userPairs) {
          if (r === text) {
            const oldLeftEl = leftCol.querySelector(`.match-item[data-value="${escapeAttr(l)}"]`);
            if (oldLeftEl) oldLeftEl.classList.remove('paired');
            userPairs.delete(l);
            break;
          }
        }
        el.classList.remove('paired');
      }

      // Unpair old right for selectedLeft if any
      const oldRight = userPairs.get(selectedLeft);
      if (oldRight) {
        const oldEl = rightCol.querySelector(`.match-item[data-value="${escapeAttr(oldRight)}"]`);
        if (oldEl) oldEl.classList.remove('paired');
      }

      userPairs.set(selectedLeft, text);
      selectedLeftEl.classList.add('paired');
      selectedLeftEl.classList.remove('selected');
      el.classList.add('paired');

      selectedLeft = null;
      selectedLeftEl = null;
      drawLines();
    });
    return el;
  }

  leftItems.forEach(text => leftCol.appendChild(createLeftItem(text)));
  rightItems.forEach(text => rightCol.appendChild(createRightItem(text)));

  container.appendChild(leftCol);
  container.appendChild(rightCol);
  content.appendChild(container);
  body.appendChild(content);

  const btn = document.createElement('button');
  btn.className = 'submit-btn';
  btn.textContent = '✓ 确认配对';
  btn.addEventListener('click', () => handleMatchSubmit(pid, content, q, userPairs, drawLines, playerColor));

  const footer = document.createElement('div');
  footer.className = 'quiz-footer';
  footer.appendChild(btn);
  body.appendChild(footer);
}

function escapeAttr(str) {
  return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function handleMatchSubmit(pid, content, q, userPairs, drawLines, playerColor) {
  const player = STATE.players[pid - 1];
  if (player.done || player.submitting || !STATE.gameStarted) return;

  const expectedPairs = new Map(q.answer.map(p => [p[0], p[1]]));

  if (userPairs.size < expectedPairs.size) {
    // Not all paired
    return;
  }

  player.submitting = true;
  const panel = document.getElementById('panel-' + pid);
  panel.style.pointerEvents = 'none';
  const btn = panel.querySelector('.submit-btn');
  if (btn) btn.disabled = true;

  let allCorrect = true;
  const leftItems = content.querySelectorAll('.match-col:first-child .match-item');
  const rightItems = content.querySelectorAll('.match-col:last-child .match-item');

  for (const [left, right] of userPairs) {
    if (expectedPairs.get(left) !== right) {
      allCorrect = false;
      break;
    }
  }

  if (allCorrect) {
    player.score += q.score;
    player.correctCount += 1;
    showFeedback(pid, true, q.correctMessage);
    spawnEffects(pid);
    boostRunner(pid);
    leftItems.forEach(el => el.classList.add('match-correct'));
    rightItems.forEach(el => el.classList.add('match-correct'));
  } else {
    showFeedback(pid, false, q.correctMessage);
    // Mark wrong pairs
    for (const [left, right] of userPairs) {
      if (expectedPairs.get(left) !== right) {
        const leftEl = content.querySelector(`.match-col:first-child .match-item[data-value="${escapeAttr(left)}"]`);
        const rightEl = content.querySelector(`.match-col:last-child .match-item[data-value="${escapeAttr(right)}"]`);
        if (leftEl) { leftEl.classList.add('match-wrong'); leftEl.classList.remove('paired'); }
        if (rightEl) { rightEl.classList.add('match-wrong'); rightEl.classList.remove('paired'); }
      }
    }
    setTimeout(() => {
      leftItems.forEach(el => {
        const val = el.dataset.value;
        if (expectedPairs.has(val)) {
          el.classList.add('match-correct');
          el.classList.remove('match-wrong', 'paired');
        }
      });
      rightItems.forEach(el => {
        const val = el.dataset.value;
        el.classList.add('match-correct');
        el.classList.remove('match-wrong', 'paired');
      });
      const playerColors = { red: '#FF5A5A', blue: '#4A90FF', green: '#38C172' };
      drawLines(playerColors[playerColor] || '#4A90FF', expectedPairs);
    }, 500);
  }

  advancePlayer(pid, allCorrect);
}

// ============ FEEDBACK ============
function showFeedback(pid, correct, correctMessage) {
  const panel = document.getElementById('panel-' + pid);
  const fb = document.createElement('div');
  fb.className = 'panel-feedback ' + (correct ? 'fb-correct' : 'fb-wrong');
  if (correct) {
    fb.innerHTML = '<div>' + (correctMessage || '答对了！') + '</div><div style="font-size:18px;">⭐</div>';
    panel.appendChild(fb);
  } else {
    panel.classList.add('shake');
    setTimeout(() => panel.classList.remove('shake'), 500);
  }
}

// ============ EFFECTS ============
function spawnEffects(pid) {
  const area = document.getElementById('race-area');
  const layer = area.querySelector('.effects-layer') || createEffectsLayer(area);
  const slot = document.querySelector('.runner-slot-' + pid);
  if (!slot) return;
  const slotRect = slot.getBoundingClientRect();
  const areaRect = area.getBoundingClientRect();
  const cx = slotRect.left - areaRect.left + 40;
  const cy = slotRect.top - areaRect.top + 40;

  // Stars
  const stars = ['⭐', '🌟', '✨'];
  for (let i = 0; i < 5; i++) {
    const el = document.createElement('div');
    el.className = 'star-effect';
    el.textContent = stars[Math.floor(Math.random() * stars.length)];
    el.style.left = (cx + (Math.random() - 0.5) * 80) + 'px';
    el.style.top = (cy + (Math.random() - 0.5) * 80) + 'px';
    el.style.animationDelay = (i * 0.08) + 's';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  // Toast
  const toasts = ['+1', 'GO', 'YES'];
  const toast = document.createElement('div');
  toast.className = 'toast-effect';
  toast.textContent = toasts[Math.floor(Math.random() * toasts.length)];
  toast.style.left = (cx - 15) + 'px';
  toast.style.top = (cy - 10) + 'px';
  layer.appendChild(toast);
  setTimeout(() => toast.remove(), 1200);

  // Confetti
  const colors = ['#FF6B6B','#FFD93D','#6BCB77','#4D96FF','#FF922B'];
  for (let i = 0; i < 12; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = (cx + (Math.random() - 0.5) * 60) + 'px';
    piece.style.top = (cy + (Math.random() - 0.5) * 40) + 'px';
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (4 + Math.random() * 6) + 'px';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = (i * 0.04) + 's';
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 1600);
  }
}

function createEffectsLayer(area) {
  const layer = document.createElement('div');
  layer.className = 'effects-layer';
  area.appendChild(layer);
  return layer;
}

// ============ FINISH PLAYER ============
function finishPlayer(player) {
  player.done = true;
  player.doneTime = Date.now();
  const panel = document.getElementById('panel-' + player.id);
  if (!panel) return;
  const oldCb = panel.querySelector('.complete-badge');
  if (oldCb) oldCb.remove();
  const body = panel.querySelector('.quiz-body');
  if (body) body.innerHTML = '';
  const badge = document.createElement('div');
  badge.className = 'complete-badge';
  badge.innerHTML = `<div class="cb-icon">🏁 完成！</div><div class="cb-score">答对：${player.correctCount} / ${TOTAL_QUESTIONS}</div>`;
  panel.appendChild(badge);

  if (STATE.players.every(p => p.done)) {
    setTimeout(declareWinner, 800);
  }
}

// ============ RANKING ============
function updateRanking() {
  const sorted = [...STATE.players].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.done && b.done) return a.doneTime - b.doneTime;
    if (a.done) return -1;
    if (b.done) return 1;
    return 0;
  });

  const container = document.getElementById('ranking-content');
  if (!container) return;
  container.innerHTML = '';

  sorted.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'rank-row';
    div.id = 'rank-' + p.id;
    if (!STATE.gameOver) {
      div.classList.add('rank-' + p.id);
    } else {
      div.classList.add('rank-' + (i + 1));
    }

    const icon = document.createElement('span');
    icon.className = 'rank-icon';
    if (STATE.gameOver) {
      icon.textContent = ['1st', '2nd', '3rd'][i];
    } else {
      icon.textContent = ['🥇', '🥈', '🥉'][p.id - 1];
    }

    const name = document.createElement('span');
    name.className = 'rank-name';
    name.textContent = p.name;

    const info = document.createElement('span');
    info.className = 'rank-info';
    info.textContent = p.done ? `答对 ${p.correctCount}/${TOTAL_QUESTIONS}` : `第${p.qIndex + 1}题`;

    div.appendChild(icon);
    div.appendChild(name);
    div.appendChild(info);
    container.appendChild(div);
  });
}

// ============ RUNNER POSITIONS ============
function updateRunnerPositions() {
  if (!STATE.gameStarted) return;
  const trackWidth = document.querySelector('.track')?.clientWidth || 800;
  const maxTravel = trackWidth - 180;

  STATE.players.forEach((p) => {
    const slot = document.querySelector('.runner-slot-' + p.id);
    if (!slot) return;

    const correctCount = p.correctCount;
    const wrongCount = Math.max(0, p.qIndex - correctCount);
    const effectiveSteps = correctCount + wrongCount * 0.3;
    const progress = Math.min(effectiveSteps / TOTAL_QUESTIONS, 1);
    const tx = Math.min(progress * maxTravel, maxTravel);
    slot.style.transform = `translateX(${tx}px)`;
  });
}

// ============ WINNER ============
function declareWinner() {
  STATE.gameOver = true;
  const sorted = [...STATE.players].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.done && b.done) return a.doneTime - b.doneTime;
    if (a.done) return -1;
    if (b.done) return 1;
    return a.id - b.id;
  });
  const winner = sorted[0];

  const overlay = document.getElementById('winner-overlay');
  const nameEl = document.getElementById('winner-name');
  nameEl.textContent = winner.name;
  nameEl.style.color = 'var(--' + winner.color + ')';
  overlay.classList.add('show');

  updateRanking();
}

function resetGame() {
  STATE.gameStarted = false;
  STATE.gameOver = false;
  TOTAL_QUESTIONS = sQuestionsPerPlayer;
  STATE.players.forEach(p => {
    p.score = 0;
    p.correctCount = 0;
    p.done = false;
    p.doneTime = null;
    p.qIndex = 0;
    p.submitting = false;
  });
  STATE.playerQuestions = {};
  STATE.usedQuestionIds = [];
  document.getElementById('winner-overlay').classList.remove('show');
  document.getElementById('btn-start').disabled = false;
  document.getElementById('control-bar').classList.remove('hidden');
  document.getElementById('corner-btn').style.display = 'none';
  for (let i = 1; i <= TOTAL_PLAYERS; i++) {
    const panel = document.getElementById('panel-' + i);
    if (panel) panel.style.pointerEvents = 'auto';
  }

  for (let i = 1; i <= TOTAL_PLAYERS; i++) {
    const slot = document.querySelector('.runner-slot-' + i);
    if (slot) {
      slot.style.top = ((i - 1) * 33.33) + '%';
      slot.style.transform = 'translateX(0px)';
    }
  }

  updateRanking();
  renderAllPanels();
}

function startGame() {
  const filtered = getFilteredQuestions();

  TOTAL_QUESTIONS = sQuestionsPerPlayer;
  const needed = TOTAL_PLAYERS * TOTAL_QUESTIONS;
  if (filtered.length < needed) {
    let msg = filtered.length === 0
      ? '综合筛选后没有匹配的题目，请先点击"出题设置"调整筛选条件。'
      : '综合筛选后仅有 ' + filtered.length + ' 道题，不够 3 人各 ' + TOTAL_QUESTIONS + ' 题（需 ' + needed + ' 题），请放宽筛选条件。';
    alert(msg);
    return;
  }

  STATE.gameStarted = true;
  STATE.gameOver = false;
  STATE.questions = filtered;
  STATE.players.forEach(p => {
    p.score = 0;
    p.correctCount = 0;
    p.done = false;
    p.doneTime = null;
    p.qIndex = 0;
    p.submitting = false;
  });

  pickAllQuestions();
  renderAllPanels();
  updateRanking();
  updateRunnerPositions();

  document.getElementById('btn-start').disabled = true;
  document.getElementById('control-bar').classList.add('hidden');
  document.getElementById('corner-btn').style.display = '';
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  initSFilter();
  document.getElementById('btn-start').addEventListener('click', startGame);
  document.getElementById('btn-reset').addEventListener('click', resetGame);
  document.getElementById('btn-reset-winner').addEventListener('click', () => {
    document.getElementById('winner-overlay').classList.remove('show');
    resetGame();
  });
  document.getElementById('corner-btn').addEventListener('click', resetGame);
  document.getElementById('overlay-settings').addEventListener('click', openSettings);
  document.getElementById('settings-cancel').addEventListener('click', closeSettings);
  document.getElementById('settings-confirm').addEventListener('click', applySettings);
  document.getElementById('settings-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'settings-overlay') closeSettings();
  });

  // CSV import
  document.getElementById('csv-import-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleCSVImport(file);
  });
  document.getElementById('import-reset').addEventListener('click', resetQuestionsBase);

  renderAllPanels();
  updateRanking();
});
