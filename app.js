(function () {
  'use strict';

  var TYPES = {
    t: {
      name: '태양인 (太陽人)', short: '태양인', color: '#d9534f',
      desc: '진취적이고 창의적이며 리더십이 강합니다. 사교적이고 추진력이 좋지만, 독단적이거나 계획 없이 밀어붙이는 경향이 있을 수 있습니다. 매우 드문 체질로 알려져 있습니다.',
      good: '메밀, 냉면, 모과, 오가피, 포도, 새우, 조개류',
      bad: '맵고 기름진 음식, 과도한 육류',
      tip: '화를 다스리고 마음을 차분히 하는 시간을 가지세요. 하체 운동이 도움이 됩니다.'
    },
    e: {
      name: '태음인 (太陰人)', short: '태음인', color: '#8a6d3b',
      desc: '듬직하고 인내심이 강하며 꾸준합니다. 체격이 크고 식욕이 좋은 편이며, 변화를 싫어하고 느긋한 면이 있습니다. 땀이 많고 체중 관리가 중요합니다.',
      good: '소고기, 콩, 두부, 도라지, 율무, 밤, 호두, 무',
      bad: '과식, 기름진 음식, 찬 음식을 지나치게 많이 먹는 것',
      tip: '땀이 나는 유산소 운동을 꾸준히 하세요. 폐와 호흡기 건강에 신경 쓰세요.'
    },
    y: {
      name: '소양인 (少陽人)', short: '소양인', color: '#e8a33d',
      desc: '활발하고 정의감이 강하며 판단이 빠릅니다. 일을 시작하는 속도가 빠르지만 끈기가 부족하거나 성급할 수 있습니다. 열이 많고 상체가 발달한 편입니다.',
      good: '보리, 오이, 배추, 돼지고기, 해물, 수박, 참외',
      bad: '맵고 뜨거운 음식, 인삼·꿀 등 열이 많은 음식',
      tip: '몸의 열을 식히고 충분히 쉬세요. 일을 마무리하는 습관을 들이면 좋습니다.'
    },
    s: {
      name: '소음인 (少陰人)', short: '소음인', color: '#4a90b8',
      desc: '섬세하고 차분하며 내성적입니다. 꼼꼼하고 계획적이지만 걱정이 많고 소화기가 약한 편입니다. 몸이 차고 추위를 잘 탑니다.',
      good: '닭고기, 찹쌀, 생강, 대추, 감자, 꿀, 따뜻한 차',
      bad: '찬 음식, 날것, 빙과류, 맥주',
      tip: '몸을 따뜻하게 유지하고 규칙적으로 식사하세요. 걱정을 줄이는 취미를 가져 보세요.'
    }
  };

  // w: 체질별 가중치 (t=태양, e=태음, y=소양, s=소음). 답변(1~5)에서 3을 뺀 값에 곱해 합산
  var QUESTIONS = [
    { q: '새로운 일을 구상하고 앞장서서 추진하는 것을 좋아한다.', w: { t: 2, y: 1 } },
    { q: '한번 자리를 잡으면 변화 없이 느긋하게 지내는 편이다.', w: { e: 2, s: 1 } },
    { q: '결정을 빠르게 내리고 바로 행동으로 옮긴다.', w: { y: 2, t: 1 } },
    { q: '일을 꼼꼼하게 계획하고, 시작 전에 걱정을 많이 한다.', w: { s: 2, e: 1 } },
    { q: '사람들 앞에 나서서 의견을 말하는 것이 편하다.', w: { t: 2, y: 1 } },
    { q: '인내심이 강하고 한 가지 일을 오래 꾸준히 한다.', w: { e: 2 } },
    { q: '남의 일에도 정의감을 느끼고 적극적으로 돕는다.', w: { y: 2 } },
    { q: '낯선 사람 앞에서는 조용해지고 내성적이다.', w: { s: 2 } },
    { q: '내 생각이 옳다고 믿으면 주변 시선에 크게 신경 쓰지 않는다.', w: { t: 2 } },
    { q: '체격이 큰 편이거나 살이 잘 찌는 편이다.', w: { e: 2 } },
    { q: '몸에서 열이 많이 나고 더위를 많이 탄다.', w: { y: 2, t: 1 } },
    { q: '손발이 차고 추위를 많이 탄다.', w: { s: 2 } },
    { q: '상체(어깨·가슴)가 발달하고 하체는 약한 느낌이 든다.', w: { y: 1, t: 2 } },
    { q: '땀이 많이 나고, 땀을 흘리고 나면 개운하다.', w: { e: 2 } },
    { q: '식욕이 왕성하고 많이 먹어도 잘 소화된다.', w: { e: 2, y: 1 } },
    { q: '조금만 과식하거나 찬 음식을 먹어도 속이 불편하다.', w: { s: 2 } },
    { q: '매운 음식이나 뜨거운 음식을 먹으면 속이 쓰리거나 열이 오른다.', w: { y: 2 } },
    { q: '변비가 잦거나 화장실 가는 것이 불규칙하다.', w: { y: 1, t: 1 } },
    { q: '잠자리에 들면 금방 깊이 잠드는 편이다.', w: { e: 2 } },
    { q: '잠을 얕게 자거나 쉽게 깬다.', w: { s: 1, y: 1 } },
    { q: '일을 벌이는 것은 빠르지만 끝까지 마무리하는 데는 약하다.', w: { y: 2 } },
    { q: '기분이 상하면 분노가 치밀어 오르는 편이다.', w: { t: 2, y: 1 } },
    { q: '사소한 일에도 마음이 쓰이고 오래 곱씹는다.', w: { s: 2 } },
    { q: '큰 변화보다 안정적이고 익숙한 환경이 더 편하다.', w: { e: 1, s: 2 } }
  ];

  var CHOICES = ['전혀 그렇지 않다', '그렇지 않다', '보통이다', '그렇다', '매우 그렇다'];
  var KEY = 'sasang-state-v1';
  var ORDER = ['t', 'e', 'y', 's'];

  var $ = function (id) { return document.getElementById(id); };
  var state = { idx: 0, answers: [] };

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && Array.isArray(s.answers) && s.answers.length < QUESTIONS.length) return s;
    } catch (e) { /* ignore */ }
    return null;
  }
  function clearSaved() {
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  }

  function show(id) {
    ['screen-start', 'screen-quiz', 'screen-result'].forEach(function (s) {
      $(s).hidden = s !== id;
    });
  }

  function renderQuestion() {
    var i = state.idx;
    $('q-count').textContent = '문항 ' + (i + 1) + ' / ' + QUESTIONS.length;
    $('progress-bar').style.width = (i / QUESTIONS.length * 100) + '%';
    $('q-text').textContent = QUESTIONS[i].q;
    $('btn-prev').hidden = i === 0;
    var box = $('choices');
    box.innerHTML = '';
    CHOICES.forEach(function (label, k) {
      var b = document.createElement('button');
      b.textContent = label;
      b.dataset.value = String(k + 1);
      if (state.answers[i] === k + 1) b.className = 'sel';
      b.addEventListener('click', function () { answer(k + 1); });
      box.appendChild(b);
    });
  }

  function answer(v) {
    state.answers[state.idx] = v;
    if (state.idx < QUESTIONS.length - 1) {
      state.idx++;
      save();
      renderQuestion();
    } else {
      clearSaved();
      renderResult();
    }
  }

  function score(answers) {
    var s = { t: 0, e: 0, y: 0, s: 0 };
    QUESTIONS.forEach(function (q, i) {
      var a = (answers[i] || 3) - 3;
      Object.keys(q.w).forEach(function (k) { s[k] += a * q.w[k]; });
    });
    return s;
  }

  function renderResult() {
    var s = score(state.answers);
    var ranked = ORDER.slice().sort(function (a, b) { return s[b] - s[a]; });
    var top = ranked[0], second = ranked[1];
    var info = TYPES[top];

    $('r-name').textContent = info.name;
    $('r-desc').textContent = info.desc;
    $('r-good').textContent = info.good;
    $('r-bad').textContent = info.bad;
    $('r-tip').textContent = info.tip;

    var mix = $('r-mix');
    if (s[top] - s[second] <= 2) {
      mix.hidden = false;
      mix.textContent = TYPES[second].short + ' 성향도 비슷하게 나타났어요. (복합 성향)';
    } else {
      mix.hidden = true;
    }

    // 막대 그래프: 가장 낮은 점수를 0 기준으로 옮겨 비율 계산
    var min = Math.min.apply(null, ORDER.map(function (k) { return s[k]; }));
    var max = Math.max.apply(null, ORDER.map(function (k) { return s[k]; }));
    var span = Math.max(max - min, 1);
    var bars = $('r-bars');
    bars.innerHTML = '';
    ORDER.forEach(function (k) {
      var row = document.createElement('div');
      row.className = 'bar-row';
      var pct = 10 + 90 * (s[k] - min) / span;
      row.innerHTML = '<span></span><div class="bar-track"><div class="bar-fill"></div></div><span></span>';
      row.children[0].textContent = TYPES[k].short;
      var fill = row.querySelector('.bar-fill');
      fill.style.width = pct + '%';
      fill.style.background = TYPES[k].color;
      row.children[2].textContent = s[k];
      bars.appendChild(row);
    });

    show('screen-result');
    window.scrollTo(0, 0);
  }

  function start() {
    state = { idx: 0, answers: [] };
    save();
    show('screen-quiz');
    renderQuestion();
  }

  $('btn-start').addEventListener('click', function () { clearSaved(); start(); });
  $('btn-resume').addEventListener('click', function () {
    var s = load();
    if (!s) return start();
    state = s;
    state.idx = Math.min(state.answers.length, QUESTIONS.length - 1);
    show('screen-quiz');
    renderQuestion();
  });
  $('btn-prev').addEventListener('click', function () {
    if (state.idx > 0) { state.idx--; save(); renderQuestion(); }
  });
  $('btn-retry').addEventListener('click', function () {
    show('screen-start');
    $('btn-resume').hidden = true;
  });

  // 저장된 진행 상태가 있으면 "이어서 하기" 노출
  var saved = load();
  $('btn-resume').hidden = !(saved && saved.answers.length > 0);
  show('screen-start');

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* ignore */ });
    });
  }
})();
