// 핸드폰에서 화면을 누르면 그 자리에 고양이 발바닥이 꾹! 찍혔다가 사라진다 (손가락 터치에만)
(() => {
  'use strict';
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const PAW = "<svg width=\"100%\" height=\"100%\" aria-hidden=\"true\" viewBox=\"0 0 28 28\"><g transform=\"rotate(0 14 15)\"><g fill=\"#5a3d2b\" stroke=\"#5a3d2b\" stroke-width=\"2.6\"><ellipse cx=\"14\" cy=\"17.6\" rx=\"8.6\" ry=\"7.2\" /><ellipse cx=\"7.4\" cy=\"11.2\" rx=\"3.5\" ry=\"3.7\" /><ellipse cx=\"11.6\" cy=\"7.6\" rx=\"3.5\" ry=\"3.8\" /><ellipse cx=\"16.4\" cy=\"7.6\" rx=\"3.5\" ry=\"3.8\" /><ellipse cx=\"20.6\" cy=\"11.2\" rx=\"3.5\" ry=\"3.7\" /></g><g fill=\"#fff7ef\"><ellipse cx=\"14\" cy=\"17.6\" rx=\"8.6\" ry=\"7.2\" /><ellipse cx=\"7.4\" cy=\"11.2\" rx=\"3.5\" ry=\"3.7\" /><ellipse cx=\"11.6\" cy=\"7.6\" rx=\"3.5\" ry=\"3.8\" /><ellipse cx=\"16.4\" cy=\"7.6\" rx=\"3.5\" ry=\"3.8\" /><ellipse cx=\"20.6\" cy=\"11.2\" rx=\"3.5\" ry=\"3.7\" /></g><path d=\"M9.4 18.6C9.4 15.6 11.6 13.6 14 13.6S18.6 15.6 18.6 18.6C18.6 20.6 17.4 21.6 16.2 21.2C15.4 20.9 14.9 21.5 14 21.5S12.6 20.9 11.8 21.2C10.6 21.6 9.4 20.6 9.4 18.6Z\" fill=\"#ff8fae\"/><ellipse cx=\"7.4\" cy=\"11.7\" rx=\"1.9\" ry=\"2.1\" fill=\"#ff8fae\"/><ellipse cx=\"11.6\" cy=\"8.1\" rx=\"1.9\" ry=\"2.1\" fill=\"#ff8fae\"/><ellipse cx=\"16.4\" cy=\"8.1\" rx=\"1.9\" ry=\"2.1\" fill=\"#ff8fae\"/><ellipse cx=\"20.6\" cy=\"11.7\" rx=\"1.9\" ry=\"2.1\" fill=\"#ff8fae\"/></g></svg>";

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
