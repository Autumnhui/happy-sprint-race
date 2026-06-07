// ============ STATE ============
let TOTAL_QUESTIONS = 5;
const TOTAL_PLAYERS = 3;

const STATE = {
  gameStarted: false,
  gameOver: false,
  players: [
    { id: 1, name: '同学1', color: 'red',   score: 0, done: false, doneTime: null, qIndex: 0, submitting: false },
    { id: 2, name: '同学2', color: 'blue',  score: 0, done: false, doneTime: null, qIndex: 0, submitting: false },
    { id: 3, name: '同学3', color: 'green', score: 0, done: false, doneTime: null, qIndex: 0, submitting: false },
  ],
  playerQuestions: {},
  usedQuestionIds: [],
  questions: null,
};

STATE.questions = QUESTIONS;

// ============ SETTINGS ============
const TYPE_MAP = {
  choice: '选择题',
  truefalse: '判断题',
  drag: '拖拽填空题',
};

const SETTINGS = {
  selectedTypes: [],
  selectedSubjects: [],
  selectedUnits: [],
  selectedKnowledges: [],
  questionsPerPlayer: 5,
};

function initSettings() {
  const types = [...new Set(QUESTIONS.map(q => q.type))];
  const subjects = [...new Set(QUESTIONS.map(q => q.subject))];
  const units = [...new Set(QUESTIONS.map(q => q.unit))];
  const knowledges = [...new Set(QUESTIONS.map(q => q.knowledge))];
  SETTINGS.selectedTypes = [...types];
  SETTINGS.selectedSubjects = [...subjects];
  SETTINGS.selectedUnits = [...units];
  SETTINGS.selectedKnowledges = [...knowledges];
  renderAllSettingsCheckboxes();
  document.getElementById('question-count').value = String(SETTINGS.questionsPerPlayer);
}

function renderCheckboxGroup(containerId, values, selectedArr, labelMap) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  values.forEach(value => {
    const label = document.createElement('label');
    label.className = 'type-checkbox-label';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = value;
    cb.checked = selectedArr.includes(value);
    cb.addEventListener('change', () => {
      if (cb.checked) {
        if (!selectedArr.includes(value)) selectedArr.push(value);
      } else {
        const idx = selectedArr.indexOf(value);
        if (idx > -1) selectedArr.splice(idx, 1);
      }
    });
    label.appendChild(cb);
    label.appendChild(document.createTextNode(labelMap ? (labelMap[value] || value) : value));
    container.appendChild(label);
  });
}

function renderAllSettingsCheckboxes() {
  const types = [...new Set(QUESTIONS.map(q => q.type))];
  const subjects = [...new Set(QUESTIONS.map(q => q.subject))];
  const units = [...new Set(QUESTIONS.map(q => q.unit))];
  const knowledges = [...new Set(QUESTIONS.map(q => q.knowledge))];
  renderCheckboxGroup('type-checkboxes', types, SETTINGS.selectedTypes, TYPE_MAP);
  renderCheckboxGroup('subject-checkboxes', subjects, SETTINGS.selectedSubjects, null);
  renderCheckboxGroup('unit-checkboxes', units, SETTINGS.selectedUnits, null);
  renderCheckboxGroup('knowledge-checkboxes', knowledges, SETTINGS.selectedKnowledges, null);
}

function getFilteredQuestions() {
  return QUESTIONS.filter(q =>
    SETTINGS.selectedTypes.includes(q.type) &&
    SETTINGS.selectedSubjects.includes(q.subject) &&
    SETTINGS.selectedUnits.includes(q.unit) &&
    SETTINGS.selectedKnowledges.includes(q.knowledge)
  );
}

function openSettings() {
  renderAllSettingsCheckboxes();
  document.getElementById('question-count').value = String(SETTINGS.questionsPerPlayer);
  document.getElementById('settings-overlay').classList.add('show');
}

function closeSettings() {
  document.getElementById('settings-overlay').classList.remove('show');
}

function applySettings() {
  if (SETTINGS.selectedTypes.length === 0) {
    alert('请至少选择一种题型');
    return;
  }
  const countVal = parseInt(document.getElementById('question-count').value, 10);
  if (isNaN(countVal) || countVal < 1) {
    alert('请输入有效的题目数量');
    return;
  }

  // 校验题目数量是否足够
  const filtered = getFilteredQuestions();
  const needed = TOTAL_PLAYERS * countVal;
  if (filtered.length < needed) {
    const subjectMatch = QUESTIONS.filter(q => SETTINGS.selectedSubjects.includes(q.subject)).length;
    const unitMatch = QUESTIONS.filter(q => SETTINGS.selectedUnits.includes(q.unit)).length;
    const typeMatch = QUESTIONS.filter(q => SETTINGS.selectedTypes.includes(q.type)).length;
    const knowledgeMatch = QUESTIONS.filter(q => SETTINGS.selectedKnowledges.includes(q.knowledge)).length;
    let msg = filtered.length === 0
      ? '综合筛选后没有匹配的题目。'
      : '综合筛选后仅有 ' + filtered.length + ' 道题，不够 3 人各 ' + countVal + ' 题（需 ' + needed + ' 题）。';
    msg += '\n\n各条件单独匹配：';
    msg += '\n科目匹配 ' + subjectMatch + ' 题';
    msg += '\n单元匹配 ' + unitMatch + ' 题';
    msg += '\n题型匹配 ' + typeMatch + ' 题';
    msg += '\n知识点匹配 ' + knowledgeMatch + ' 题';
    msg += '\n\n请放宽筛选条件。';
    alert(msg);
    return;
  }

  SETTINGS.questionsPerPlayer = countVal;
  TOTAL_QUESTIONS = countVal;
  document.getElementById('settings-overlay').classList.remove('show');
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

function renderPanel(pid) {
  const player = STATE.players[pid - 1];
  const panel = document.getElementById('panel-' + pid);
  if (!panel) return;

  // Remove old feedback/complete overlays from this panel only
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
    badge.innerHTML = `<div>🏁 完成！</div><div style="font-size:16px;">得分：${player.score} / ${TOTAL_QUESTIONS}</div>`;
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
  const typeTagClass = q.type === 'choice' ? 'tag-choice' : (q.type === 'truefalse' ? 'tag-truefalse' : 'tag-drag');
  const typeLabel = q.type === 'choice' ? '选择题' : (q.type === 'truefalse' ? '判断题' : '拖拽填空题');

  const content = document.createElement('div');
  content.className = 'quiz-content';

  // Progress
  const progressDiv = document.createElement('div');
  progressDiv.style.cssText = 'font-size:12px;color:#999;margin-bottom:6px;text-align:right;';
  progressDiv.textContent = `${player.qIndex + 1} / ${TOTAL_QUESTIONS}`;

  // Type tag
  const tag = document.createElement('span');
  tag.className = 'question-type-tag ' + typeTagClass;
  tag.textContent = typeLabel;

  // Question text
  const qText = document.createElement('div');
  qText.className = 'question-text';
  qText.textContent = q.question;

  content.appendChild(progressDiv);
  content.appendChild(tag);
  content.appendChild(qText);

  // Drag type: render inline blanks + draggable tokens
  if (q.type === 'drag') {
    renderDragQuestion(content, q, pid, body);
    return;
  }

  // Options list
  const ul = document.createElement('ul');
  ul.className = 'options-list';
  ul.dataset.playerId = String(pid);

  if (q.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    const shuffledOpts = [...q.options];
    for (let i = shuffledOpts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledOpts[i], shuffledOpts[j]] = [shuffledOpts[j], shuffledOpts[i]];
    }
    shuffledOpts.forEach((opt, i) => {
      const li = document.createElement('li');
      li.className = 'option-item';
      li.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
      li.addEventListener('click', () => {
        ul.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));
        li.classList.add('selected');
        ul.dataset.selected = opt;
      });
      ul.appendChild(li);
    });
  } else {
    ['对', '错'].forEach((label, i) => {
      const li = document.createElement('li');
      li.className = 'option-item';
      li.innerHTML = `<span class="option-letter">${['⚫', '✕'][i]}</span><span>${label}</span>`;
      li.addEventListener('click', () => {
        ul.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));
        li.classList.add('selected');
        ul.dataset.selected = label;
      });
      ul.appendChild(li);
    });
  }

  // Submit button
  const btn = document.createElement('button');
  btn.className = 'submit-btn';
  btn.textContent = '✓ 提交答案';
  btn.addEventListener('click', () => handleSubmit(pid, ul));

  content.appendChild(ul);
  body.appendChild(content);
  body.appendChild(btn);
}

// ============ HANDLE SUBMIT ============
function handleSubmit(pid, ul) {
  const player = STATE.players[pid - 1];
  if (player.done) return;
  if (player.submitting) return;
  if (!STATE.gameStarted) return;

  const answer = ul.dataset.selected;
  if (!answer) return;

  // Lock this player
  player.submitting = true;

  // Lock entire panel to prevent double-submit
  const panel = document.getElementById('panel-' + pid);
  panel.style.pointerEvents = 'none';

  // Disable submit button immediately
  const btn = panel.querySelector('.submit-btn');
  if (btn) btn.disabled = true;

  const qs = STATE.playerQuestions[pid];
  const q = qs[player.qIndex];
  const correct = (answer === q.answer);

  if (correct) {
    player.score++;
    showFeedback(pid, true);
    spawnEffects(pid);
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
  } else {
    showFeedback(pid, false);
    // ❎ on the selected wrong option
    const selectedLi = ul.querySelector('.option-item.selected');
    if (selectedLi) {
      const wrongMark = document.createElement('span');
      wrongMark.className = 'wrong-mark';
      wrongMark.textContent = '❎';
      selectedLi.appendChild(wrongMark);
    }
    // Highlight the correct answer (no ❎ on it)
    const opts = ul.querySelectorAll('.option-item');
    opts.forEach(li => {
      if (li === selectedLi) return; // skip the wrong one
      const optSpan = li.querySelector('span:last-child');
      if (optSpan && optSpan.textContent === q.answer) {
        li.classList.add('highlight-correct');
      }
    });
  }

  player.qIndex++;

  setTimeout(() => {
    player.submitting = false;
    panel.style.pointerEvents = 'auto';

    // Clean feedback overlay from this panel only
    const fb = panel.querySelector('.panel-feedback');
    if (fb) fb.remove();

    if (player.qIndex >= TOTAL_QUESTIONS) {
      finishPlayer(player);
    } else {
      renderPanel(pid);
    }
    updateRanking();
    updateRunnerPositions();
  }, correct ? 1000 : 3000);
}

// ============ DRAG FILL-IN-THE-BLANK ============
function renderDragQuestion(content, q, pid, body) {
  const parts = q.question.split('___');

  // Question line with inline blanks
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
        // Hide the used token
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

  // Token area
  const tokenArea = document.createElement('div');
  tokenArea.className = 'drag-tokens';

  const shuffledOpts = [...q.options];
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

  // Append content to body first (progress + type tag + question + blanks + tokens)
  body.appendChild(content);

  // Confirm button
  const btn = document.createElement('button');
  btn.className = 'submit-btn';
  btn.textContent = '✓ 确认';
  btn.addEventListener('click', () => handleDragSubmit(pid, content));
  body.appendChild(btn);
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
    player.score++;
    showFeedback(pid, true);
    spawnEffects(pid);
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
    results.forEach(r => {
      r.blank.textContent = '✅';
      r.blank.classList.add('drag-correct');
    });
  } else {
    showFeedback(pid, false);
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

  player.qIndex++;

  const delay = allCorrect ? 1000 : 2700;
  setTimeout(() => {
    player.submitting = false;
    panel.style.pointerEvents = 'auto';
    const fb = panel.querySelector('.panel-feedback');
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

// ============ FEEDBACK ============
function showFeedback(pid, correct) {
  const panel = document.getElementById('panel-' + pid);
  const fb = document.createElement('div');
  fb.className = 'panel-feedback ' + (correct ? 'fb-correct' : 'fb-wrong');
  if (correct) {
    // Random encouragement
    const msgs = ['太棒了！', '厉害！', '真聪明！', '答对了！', 'Good！'];
    fb.innerHTML = '<div>' + msgs[Math.floor(Math.random() * msgs.length)] + '</div><div style="font-size:18px;">⭐</div>';
    panel.appendChild(fb);
  } else {
    // Only shake, ❎ is rendered on the selected wrong option by caller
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
  // Render complete badge
  const oldCb = panel.querySelector('.complete-badge');
  if (oldCb) oldCb.remove();
  const body = panel.querySelector('.quiz-body');
  if (body) body.innerHTML = '';
  const badge = document.createElement('div');
  badge.className = 'complete-badge';
  badge.innerHTML = `<div class="cb-icon">🏁 完成！</div><div class="cb-score">得分：${player.score} / ${TOTAL_QUESTIONS}</div>`;
  panel.appendChild(badge);

  // Check if all done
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
    info.textContent = p.done ? `${p.score}分` : `${p.score}分 / 第${p.qIndex + 1}题`;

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

    // Each player stays in own lane, only moves right
    // Right answer = full step, wrong answer = small step (30% of full)
    const fullSteps = p.score;
    const wrongSteps = Math.max(0, p.qIndex - p.score);
    const effectiveSteps = fullSteps + wrongSteps * 0.3;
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
  TOTAL_QUESTIONS = SETTINGS.questionsPerPlayer;
  STATE.players.forEach(p => {
    p.score = 0;
    p.done = false;
    p.doneTime = null;
    p.qIndex = 0;
    p.submitting = false;
  });
  STATE.playerQuestions = {};
  STATE.usedQuestionIds = [];
  document.getElementById('winner-overlay').classList.remove('show');
  document.getElementById('btn-start').disabled = false;

  // Restore all panels
  for (let i = 1; i <= TOTAL_PLAYERS; i++) {
    const panel = document.getElementById('panel-' + i);
    if (panel) panel.style.pointerEvents = 'auto';
  }

  // Reset runners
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

  TOTAL_QUESTIONS = SETTINGS.questionsPerPlayer;
  STATE.gameStarted = true;
  STATE.gameOver = false;
  STATE.questions = filtered;
  STATE.players.forEach(p => {
    p.score = 0;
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
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  initSettings();
  document.getElementById('btn-start').addEventListener('click', startGame);
  document.getElementById('btn-reset').addEventListener('click', resetGame);
  document.getElementById('btn-reset-winner').addEventListener('click', () => {
    document.getElementById('winner-overlay').classList.remove('show');
    resetGame();
  });
  document.getElementById('settings-btn').addEventListener('click', openSettings);
  document.getElementById('settings-cancel').addEventListener('click', closeSettings);
  document.getElementById('settings-confirm').addEventListener('click', applySettings);
  document.getElementById('settings-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'settings-overlay') closeSettings();
  });

  // Filter group select-all / deselect-all buttons
  const groupMap = {
    subject:    { container: 'subject-checkboxes',    selected: SETTINGS.selectedSubjects,    values: () => [...new Set(QUESTIONS.map(q => q.subject))] },
    unit:       { container: 'unit-checkboxes',       selected: SETTINGS.selectedUnits,       values: () => [...new Set(QUESTIONS.map(q => q.unit))] },
    type:       { container: 'type-checkboxes',       selected: SETTINGS.selectedTypes,       values: () => [...new Set(QUESTIONS.map(q => q.type))] },
    knowledge:  { container: 'knowledge-checkboxes',  selected: SETTINGS.selectedKnowledges,  values: () => [...new Set(QUESTIONS.map(q => q.knowledge))] },
  };

  document.querySelector('.settings-card').addEventListener('click', (e) => {
    const actionEl = e.target.closest('.filter-action');
    if (!actionEl) return;
    const group = actionEl.dataset.group;
    const cfg = groupMap[group];
    if (!cfg) return;

    const container = document.getElementById(cfg.container);
    if (!container) return;

    const isSelectAll = actionEl.classList.contains('filter-select-all');
    const cbs = container.querySelectorAll('input[type="checkbox"]');

    if (isSelectAll) {
      const allValues = cfg.values();
      cbs.forEach(cb => { cb.checked = true; });
      cfg.selected.length = 0;
      cfg.selected.push(...allValues);
    } else {
      cbs.forEach(cb => { cb.checked = false; });
      cfg.selected.length = 0;
    }
  });

  renderAllPanels();
  updateRanking();
});
