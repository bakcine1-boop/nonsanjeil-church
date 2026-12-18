/* 논산제일성결교회 퀴즈: 교회 연혁으로 만든 다섯 문제 (작동, 저장·전송 없음) */
(() => {
  const Q = [
    { q: '1934년 7월 6일, 논산목재 이상숙 집사의 가정에서 드린 창립예배에는 몇 명이 모였을까요?', a: ['12명', '17명', '40명'], c: 1, e: '남자 2명, 여자 15명, 모두 열일곱 사람이었습니다.' },
    { q: '창립예배 날 드린 첫 헌금은 얼마였을까요?', a: ['20전', '2원', '20원'], c: 0, e: '교회 연혁에 ‘최초 헌금 20전’으로 적혀 있습니다.' },
    { q: '교회가 ‘창립자’라 부르는 김은덕 전도사는 몇 년 동안 시무했을까요?', a: ['12년', '25년', '36년'], c: 2, e: '1935년 7월부터 1971년 11월까지 36년입니다. 드림센터 1층 예배실은 ‘김은덕홀’입니다.' },
    { q: '1968년 사무총회에서 바꾼 교회 이름은 무엇일까요?', a: ['논산중앙교회', '논산제일교회', '내동교회'], c: 1, e: '논산교회에서 논산제일교회로 이름을 바꿨습니다.' },
    { q: '논산제일성결교회의 창립 100주년은 언제일까요?', a: ['2030. 7. 6.', '2034. 7. 6.', '2044. 7. 6.'], c: 1, e: '1934년 7월 6일 창립으로부터 100년, 2034년 7월 6일입니다.' }
  ];
  const box = document.getElementById('qzbox'), idx = document.getElementById('qzi');
  if (!box) return;
  let i = 0, score = 0;
  function render() {
    if (i >= Q.length) {
      idx.textContent = Q.length;
      box.innerHTML = `<p class="qz-q">${score} / ${Q.length} 문제를 맞혔습니다.</p><p class="qz-e">열일곱 사람에서 시작한 이야기를 아이들과 함께 기억해 주세요.</p><button class="qz-next" type="button">처음부터 다시</button>`;
      box.querySelector('.qz-next').onclick = () => { i = 0; score = 0; render(); };
      return;
    }
    const it = Q[i]; idx.textContent = i + 1;
    box.innerHTML = `<p class="qz-q">${it.q}</p><div class="qz-opts">${it.a.map((t, k) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div><p class="qz-e" hidden></p>`;
    box.querySelectorAll('.qz-opts button').forEach(b => b.onclick = () => {
      const k = +b.dataset.k, ok = k === it.c; if (ok) score++;
      box.querySelectorAll('.qz-opts button').forEach(x => { x.disabled = true; if (+x.dataset.k === it.c) x.classList.add('ok'); });
      if (!ok) b.classList.add('no');
      const e = box.querySelector('.qz-e'); e.hidden = false; e.textContent = (ok ? '맞습니다. ' : '아쉬워요. ') + it.e;
      const n = document.createElement('button'); n.type = 'button'; n.className = 'qz-next'; n.textContent = i < Q.length - 1 ? '다음 문제' : '결과 보기';
      n.onclick = () => { i++; render(); }; box.appendChild(n);
    });
  }
  render();
})();
