/* 논산제일성결교회 · 연혁 짝 맞추기 (작동, 저장·전송 없음). 교회 홈페이지 '교회 발자취' 기록으로 만든 여섯 짝 */
(() => {
  const P = [
    { y: '1934', t: '논산목재 집에 열일곱 명이 모였다', e: '남 2명, 여 15명. 첫 헌금은 20전이었습니다.' },
    { y: '1935', t: '초가 다섯 칸 반을 사서 첫 성전으로', e: '창립 이듬해 11월의 일입니다.' },
    { y: '1943', t: '예배가 멈추고 교회가 문을 닫았다', e: '강호석 전도사가 50일 동안 갇혔고, 12월 교회가 폐쇄됐습니다.' },
    { y: '1962', t: '자택과 천막에서 예배를 이어 갔다', e: '교단이 나뉘던 해, 김은덕 전도사의 집에서 예배를 이어 갔습니다.' },
    { y: '1994', t: '내동 성전을 봉헌하고 60주년을 감사했다', e: '6월 28일 봉헌, 지금의 시민로 예배당입니다.' },
    { y: '2026', t: '드림센터에 ‘김은덕홀’이 문을 열었다', e: '2월 8일 준공예배. 36년을 시무한 김은덕 전도사의 이름입니다.' }
  ];
  const ev = document.getElementById('prev'), yr = document.getElementById('pryr');
  if (!ev || !yr) return;
  const msg = document.getElementById('prmsg'), cnt = document.getElementById('prn'), again = document.getElementById('pragain');
  let pick = null, done = 0;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function build() {
    ev.innerHTML = ''; yr.innerHTML = ''; pick = null; done = 0; cnt.textContent = '0'; msg.textContent = ''; again.hidden = true;
    shuffle(P).forEach(p => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.className = 'pr-card'; b.dataset.y = p.y; b.innerHTML = '<span class="pr-t">' + p.t + '</span><span class="pr-e">' + p.e + '</span>';
      b.onclick = () => { if (b.classList.contains('ok')) return; ev.querySelectorAll('.pr-card.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); pick = b; msg.textContent = ''; };
      li.appendChild(b); ev.appendChild(li);
    });
    P.map(p => p.y).forEach(y => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.className = 'pr-year'; b.textContent = y;
      b.onclick = () => {
        if (b.classList.contains('ok')) return;
        if (!pick) { msg.textContent = '왼쪽 기록을 먼저 고르세요.'; return; }
        if (pick.dataset.y === y) {
          pick.classList.remove('on'); pick.classList.add('ok'); b.classList.add('ok'); b.disabled = true;
          pick.querySelector('.pr-t').insertAdjacentHTML('afterbegin', '<b>' + y + '</b>');
          pick = null; done++; cnt.textContent = done;
          msg.textContent = done === P.length ? '여섯 짝을 모두 맞췄습니다. 열일곱 사람과 20전에서 시작한 교회의 이야기입니다.' : '맞았습니다.';
          if (done === P.length) again.hidden = false;
        } else {
          b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450);
          msg.textContent = y + '년은 아닙니다. 다른 해를 눌러 보세요.';
        }
      };
      li.appendChild(b); yr.appendChild(li);
    });
  }
  again.onclick = build;
  build();
})();
