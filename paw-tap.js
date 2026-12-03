// 핸드폰에서 화면을 누르면 그 자리에 고양이 발바닥이 꾹! 찍혔다가 사라진다 (손가락 터치에만)
(() => {
  'use strict';
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const PAW =
    '<svg viewBox="0 0 28 28" width="100%" height="100%" aria-hidden="true">' +
    '<g fill="#fff7ef" stroke="#5a3d2b" stroke-width="1.5">' +
    '<path d="M14 13.2c-4.3 0-7.6 3.3-7.6 6.6 0 2.4 2 3.6 4 3.6 1.4 0 2.4-.7 3.6-.7s2.2.7 3.6.7c2 0 4-1.2 4-3.6 0-3.3-3.3-6.6-7.6-6.6z"/>' +
    '<ellipse cx="6.4" cy="11.6" rx="2.7" ry="3.3"/><ellipse cx="10.9" cy="6.9" rx="2.7" ry="3.5"/>' +
    '<ellipse cx="17.1" cy="6.9" rx="2.7" ry="3.5"/><ellipse cx="21.6" cy="11.6" rx="2.7" ry="3.3"/></g>' +
    '<g fill="#ff8fae"><ellipse cx="14" cy="18.9" rx="3.6" ry="2.4"/>' +
    '<ellipse cx="6.4" cy="12" rx="1.2" ry="1.5"/><ellipse cx="10.9" cy="7.3" rx="1.2" ry="1.6"/>' +
    '<ellipse cx="17.1" cy="7.3" rx="1.2" ry="1.6"/><ellipse cx="21.6" cy="12" rx="1.2" ry="1.5"/></g></svg>';

  let live = 0;
  function stamp(x, y) {
    if (live >= 6) return; // 마구 두드려도 화면이 발바닥으로 덮이지 않게
    live++;
    const el = document.createElement('div');
    el.className = 'paw-tap';
    el.innerHTML = PAW;
    // 손가락 끝(발가락 쪽)이 누른 곳에 오도록 살짝 아래로, 매번 조금씩 다른 각도로
    const tilt = Math.round(Math.random() * 40 - 20);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--tilt', `${tilt}deg`);
    document.body.appendChild(el);
    const done = () => { el.remove(); live--; };
    el.addEventListener('animationend', done, { once: true });
    setTimeout(() => el.isConnected && done(), 1500); // 혹시 애니메이션 끝 신호가 안 와도 치운다
  }

  document.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType !== 'touch') return; // 마우스·펜은 그대로
      if (e.target.closest && e.target.closest('.grip, textarea, input, [contenteditable="true"]')) return; // 끌기·글쓰기 중엔 방해하지 않게
      stamp(e.clientX, e.clientY);
    },
    { capture: true, passive: true },
  );
})();
