/**
 * 快乐冲刺赛 - Happy Sprint Race
 * 小学课堂互动答题竞赛游戏 v2
 */

// ==================== 全局状态 ====================
const TOTAL_QUESTIONS = 10;
const STRIDE = 60;
const WIN_DISTANCE = STRIDE * TOTAL_QUESTIONS;

const STATE = {
  players: [
    { id: 1, name: '学生 1（红色）', color: 'red',   position: 0, score: 0, correct: 0, qIndex: 0, done: false, doneTime: null },
    { id: 2, name: '学生 2（蓝色）', color: 'blue',  position: 0, score: 0, correct: 0, qIndex: 0, done: false, doneTime: null },
    { id: 3, name: '学生 3（绿色）', color: 'green', position: 0, score: 0, correct: 0, qIndex: 0, done: false, doneTime: null },
  ],
  questions: [],
  usedIndices: [],
  playerQuestions: { 1: [], 2: [], 3: [] },
  gameStarted: false,
  gameFinished: false,
  startTime: null,
  finishOrder: [],
};

const ENCOURAGEMENTS = [
  '真棒！', '继续加油！', '你真聪明！', '回答正确！',
  '太厉害啦！', '好厉害！', '答对啦！', '满分！',
  '太强了！', '优秀！', '完美！', '加油冲刺！',
];

// ==================== 音效 ====================
const AudioSys = {
  ctx: null,
  init() {
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      this.ctx = null;
    }
  },
  playTone(freq, dur, type, vol) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(vol, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + dur);
  },
  correct() {
    this.playTone(523, 0.08, 'square', 0.1);
    setTimeout(() => this.playTone(659, 0.08, 'square', 0.1), 80);
    setTimeout(() => this.playTone(784, 0.12, 'square', 0.12), 160);
  },
  win() {
    [523, 659, 784, 1047, 784, 1047].forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.18, 'triangle', 0.15), i * 140);
    });
    setTimeout(() => this.playTone(1047, 0.5, 'triangle', 0.18), 6 * 140);
  },
};

// ==================== 题库 ====================
async function loadQuestions() {
  try {
    const resp = await fetch('./questions.json');
    if (!resp.ok) throw new Error('fail');
    STATE.questions = await resp.json();
  } catch (e) {
    STATE.questions = getFallback();
  }
}

function getFallback() {
  return [
    { id: 1, type: 'choice', question: '"春眠不觉晓"的下一句是？', options: ['处处闻啼鸟', '夜来风雨声', '花落知多少'], answer: '处处闻啼鸟' },
    { id: 2, type: 'truefalse', question: '《静夜思》的作者是李白。', answer: '正确' },
    { id: 3, type: 'choice', question: '"小荷才露尖尖角"的下一句是？', options: ['早有蜻蜓立上头', '映日荷花别样红', '荷尽已无擎雨盖'], answer: '早有蜻蜓立上头' },
    { id: 4, type: 'truefalse', question: '"床前明月光"的下一句是"低头思故乡"。', answer: '错误' },
    { id: 5, type: 'choice', question: '"夜来风雨声"的上一句是？', options: ['春眠不觉晓', '处处闻啼鸟', '花落知多少'], answer: '春眠不觉晓' },
    { id: 6, type: 'truefalse', question: '"木"加"子"组成"李"字。', answer: '正确' },
    { id: 7, type: 'choice', question: '《吃水不忘挖井人》中，是谁挖的井？', options: ['毛主席', '周总理', '朱总司令'], answer: '毛主席' },
    { id: 8, type: 'truefalse', question: '"日"加"十"组成"早"字。', answer: '正确' },
    { id: 9, type: 'choice', question: '一（ ）小鸟', options: ['只', '条', '本'], answer: '只' },
    { id: 10, type: 'truefalse', question: '"口"加"十"组成"古"字。', answer: '错误' },
  ];
}

function pickQuestionsForPlayer() {
  const pool = [...STATE.questions];
  // shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, TOTAL_QUESTIONS);
}

// ==================== 渲染答题面板 ====================
function renderPanel(pid) {
  const player = STATE.players[pid - 1];
  const panel = document.getElementById('panel-' + pid);
  const body = panel.querySelector('.quiz-body');
  body.innerHTML = '';

  if (!STATE.gameStarted) {
    body.innerHTML = '<div class="question-text" style="text-align:center;color:#999;padding-top:30px;">点击下方按钮开始！</div>';
    return;
  }

  if (player.done) {
    const badge = document.createElement('div');
    badge.className = 'complete-badge';
    badge.innerHTML = '<span>🎉</span><span>已完成！</span>';
    body.appendChild(badge);
    return;
  }

  const qs = STATE.playerQuestions[pid];
  if (player.qIndex >= qs.length) {
    finishPlayer(player);
    return;
  }

  const q = qs[player.qIndex];

  // type tag
  const tag = document.createElement('span');
  tag.className = 'question-type-tag tag-' + q.type;
  tag.textContent = q.type === 'choice' ? '选择题' : '判断题';
  body.appendChild(tag);

  // question text
  const qDiv = document.createElement('div');
  qDiv.className = 'question-text';
  qDiv.textContent = `${player.qIndex + 1}/${TOTAL_QUESTIONS}. ${q.question}`;
  body.appendChild(qDiv);

  // progress bar
  const progressWrap = document.createElement('div');
  progressWrap.style.cssText = 'height:4px;background:#eee;border-radius:2px;margin-bottom:8px;flex-shrink:0;';
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `height:100%;width:${(player.qIndex / TOTAL_QUESTIONS) * 100}%;background:linear-gradient(90deg,#38C172,#2D9CDB);border-radius:2px;transition:width 0.3s;`;
  progressWrap.appendChild(progressBar);
  body.appendChild(progressWrap);

  const ul = document.createElement('ul');
  ul.className = 'options-list';
  ul.dataset.selected = '';

  if (q.type === 'choice') {
    const letters = ['A', 'B', 'C'];
    q.options.forEach((opt, i) => {
      const li = document.createElement('li');
      li.className = 'option-item';
      li.innerHTML = `<span class="option-letter">${letters[i]}</span>${opt}`;
      li.addEventListener('click', () => {
        ul.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));
        li.classList.add('selected');
        ul.dataset.selected = opt;
      });
      ul.appendChild(li);
    });
  } else {
    // true/false
    ['正确', '错误'].forEach(opt => {
      const li = document.createElement('li');
      li.className = 'option-item';
      li.innerHTML = `<span class="option-letter">${opt === '正确' ? '√' : '×'}</span>${opt}`;
      li.addEventListener('click', () => {
        ul.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));
        li.classList.add('selected');
        ul.dataset.selected = opt;
      });
      ul.appendChild(li);
    });
  }

  body.appendChild(ul);

  const btn = document.createElement('button');
  btn.className = 'submit-btn';
  btn.textContent = '提交答案';
  btn.addEventListener('click', () => handleSubmit(pid, ul));
  body.appendChild(btn);
}

function handleSubmit(pid, ul) {
  if (!STATE.gameStarted || STATE.gameFinished) return;

  const player = STATE.players[pid - 1];
  if (player.done) return;

  const answer = ul.dataset.selected;
  if (!answer) return;

  const qs = STATE.playerQuestions[pid];
  const q = qs[player.qIndex];
  const correct = answer === q.answer;
  const panel = document.getElementById('panel-' + pid);

  if (correct) {
    player.correct++;
    player.score += 10;
    player.position = Math.min(player.correct * STRIDE, WIN_DISTANCE);
    showFeedback(panel, ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)], true);
    boostRunner(pid);
    spawnEffects(pid);
    AudioSys.correct();
  } else {
    showFeedback(panel, '✕', false);
  }

  player.qIndex++;

  updateRunnerPositions();
  updateRanking();

  // next question after delay
  setTimeout(() => {
    if (player.qIndex >= TOTAL_QUESTIONS) {
      finishPlayer(player);
    } else {
      renderPanel(pid);
    }
  }, correct ? 1000 : 600);
}

function finishPlayer(player) {
  player.done = true;
  player.doneTime = Date.now() - STATE.startTime;
  STATE.finishOrder.push(player.id);
  renderPanel(player.id);

  // check if all done
  if (STATE.finishOrder.length >= 3) {
    endGame();
  }
}

function showFeedback(panel, text, correct) {
  const fb = document.createElement('div');
  fb.className = 'panel-feedback ' + (correct ? 'fb-correct' : 'fb-wrong');
  fb.textContent = text;
  panel.appendChild(fb);
  setTimeout(() => fb.remove(), 1000);
}

// ==================== 赛道 ====================
function boostRunner(pid) {
  const slot = document.getElementById('runner-slot-' + pid);
  const runner = slot.querySelector('.runner');
  runner.classList.add('boost');
  setTimeout(() => runner.classList.remove('boost'), 500);
}

function updateRunnerPositions() {
  STATE.players.forEach(p => {
    const slot = document.getElementById('runner-slot-' + p.id);
    slot.style.transform = `translateX(${p.position}px)`;
  });
}

function spawnEffects(pid) {
  const layer = document.getElementById('effects-layer');
  const slot = document.getElementById('runner-slot-' + pid);
  const raceRect = document.getElementById('race-area').getBoundingClientRect();
  const slotRect = slot.getBoundingClientRect();
  const cx = slotRect.left - raceRect.left + 45;
  const cy = slotRect.top - raceRect.top + 40;

  // stars
  for (let i = 0; i < 6; i++) {
    const s = document.createElement('span');
    s.className = 'star-effect';
    s.textContent = ['⭐', '✨', '🌟'][Math.floor(Math.random() * 3)];
    s.style.left = (cx + (Math.random() - 0.5) * 100) + 'px';
    s.style.top = (cy + (Math.random() - 0.5) * 80) + 'px';
    s.style.animationDuration = (0.6 + Math.random() * 0.5) + 's';
    s.style.animationDelay = (Math.random() * 0.15) + 's';
    layer.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }

  // toast
  const t = document.createElement('span');
  t.className = 'toast-effect';
  t.textContent = '答对啦！';
  t.style.left = (cx - 30) + 'px';
  t.style.top = (cy - 20) + 'px';
  layer.appendChild(t);
  setTimeout(() => t.remove(), 1200);

  // confetti
  const colors = ['#FF5A5A', '#FFD700', '#4A90FF', '#38C172', '#FF69B4', '#FF8C00', '#00CED1'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = (cx + (Math.random() - 0.5) * 80) + 'px';
    p.style.top = cy + 'px';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width = (6 + Math.random() * 10) + 'px';
    p.style.height = (6 + Math.random() * 10) + 'px';
    p.style.animationDuration = (1 + Math.random()) + 's';
    p.style.animationDelay = (Math.random() * 0.2) + 's';
    layer.appendChild(p);
    setTimeout(() => p.remove(), 2000);
  }
}

// ==================== 排名 ====================
function updateRanking() {
  const sorted = [...STATE.players].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.done && b.done) return a.doneTime - b.doneTime;
    if (a.done) return -1;
    if (b.done) return 1;
    return a.qIndex - b.qIndex;
  });

  const badges = ['🥇', '🥈', '🥉'];
  sorted.forEach((p, i) => {
    const row = document.getElementById('rank-' + p.id);
    row.className = 'rank-row rank-' + (i + 1);
    row.querySelector('.rank-icon').textContent = badges[i];
    row.querySelector('.rank-info').textContent = p.done ? `${p.score}分 · 完成` : `${p.score}分 · ${p.qIndex}/${TOTAL_QUESTIONS}`;
  });
}

// ==================== 游戏控制 ====================
function startGame() {
  if (STATE.gameStarted) return;

  AudioSys.init();
  STATE.gameStarted = true;
  STATE.gameFinished = false;
  STATE.startTime = Date.now();
  STATE.finishOrder = [];
  STATE.players.forEach(p => {
    p.position = 0; p.score = 0; p.correct = 0; p.qIndex = 0; p.done = false; p.doneTime = null;
  });

  STATE.playerQuestions = {
    1: pickQuestionsForPlayer(),
    2: pickQuestionsForPlayer(),
    3: pickQuestionsForPlayer(),
  };

  updateRunnerPositions();
  updateRanking();
  [1, 2, 3].forEach(id => renderPanel(id));

  document.getElementById('winner-overlay').classList.remove('show');
  document.getElementById('btn-start').disabled = true;
}

function endGame() {
  STATE.gameFinished = true;
  AudioSys.win();

  const sorted = [...STATE.players].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.doneTime - b.doneTime;
  });
  const winner = sorted[0];

  const overlay = document.getElementById('winner-overlay');
  const colorMap = { red: '#FF5A5A', blue: '#4A90FF', green: '#38C172' };
  overlay.querySelector('.winner-name').textContent = winner.name;
  overlay.querySelector('.winner-name').style.color = colorMap[winner.color];
  overlay.querySelector('#winner-detail').textContent =
    `答对 ${winner.correct}/${TOTAL_QUESTIONS} 题 · 得分 ${winner.score}`;
  overlay.classList.add('show');

  spawnCelebration();
}

function spawnCelebration() {
  const layer = document.getElementById('effects-layer');
  const raceRect = document.getElementById('race-area').getBoundingClientRect();
  const colors = ['#FF5A5A', '#FFD700', '#4A90FF', '#38C172', '#FF69B4', '#FF8C00', '#00CED1', '#FF1493'];

  for (let burst = 0; burst < 5; burst++) {
    setTimeout(() => {
      for (let i = 0; i < 25; i++) {
        const p = document.createElement('div');
        p.className = 'confetti-piece';
        p.style.left = (Math.random() * raceRect.width) + 'px';
        p.style.top = (Math.random() * raceRect.height * 0.6) + 'px';
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.width = (8 + Math.random() * 14) + 'px';
        p.style.height = (8 + Math.random() * 14) + 'px';
        p.style.animationDuration = (2 + Math.random() * 2) + 's';
        p.style.animationDelay = (Math.random() * 0.3) + 's';
        layer.appendChild(p);
        setTimeout(() => p.remove(), 4000);
      }
    }, burst * 350);
  }
}

function resetGame() {
  STATE.gameStarted = false;
  STATE.gameFinished = false;
  STATE.startTime = null;
  STATE.finishOrder = [];
  STATE.players.forEach(p => {
    p.position = 0; p.score = 0; p.correct = 0; p.qIndex = 0; p.done = false; p.doneTime = null;
  });
  STATE.playerQuestions = { 1: [], 2: [], 3: [] };

  updateRunnerPositions();
  updateRanking();

  [1, 2, 3].forEach(id => {
    renderPanel(id);
  });

  document.getElementById('winner-overlay').classList.remove('show');
  document.getElementById('btn-start').disabled = false;
  document.getElementById('effects-layer').innerHTML = '';
}

// ==================== 初始化 ====================
async function init() {
  await loadQuestions();
  updateRanking();
  [1, 2, 3].forEach(id => renderPanel(id));

  document.getElementById('btn-start').addEventListener('click', startGame);
  document.getElementById('btn-reset').addEventListener('click', resetGame);
  document.getElementById('winner-reset').addEventListener('click', resetGame);
}

document.addEventListener('DOMContentLoaded', init);
