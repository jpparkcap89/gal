/* 차오르는 물결 로더 (cap89 스타일)
   - 화면 아래에서 반투명 유리층이 물처럼 차오르고, 수면에는 물결선이 흐릅니다.
   - 가운데 카드: Lucian UX/UI Prompt #080 궤도 스피너
     (MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#080)
   사용: const job = WaveLoader.show('불러오는 중', '잠시만 기다려 주세요');
         job.done('완료했어요')  /  job.fail()   (fail은 바로 닫힘)
   --ux-* 토큰은 페이지에서 정의합니다(없으면 아래 기본값). */
(function () {
  const css = `
.wl{position:fixed;inset:0;z-index:50;pointer-events:auto;opacity:0;transition:opacity .35s ease}
.wl.is-on{opacity:1}
.wl-water{position:absolute;left:0;right:0;bottom:0;height:var(--lv,0%);transition:height var(--lt,1.4s) cubic-bezier(.2,.8,.2,1);
  background:linear-gradient(180deg,rgba(232,238,252,.72),rgba(248,251,255,.9));backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.wl-veil{position:absolute;inset:0;background:rgba(248,251,255,.45);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.wl-surf{position:absolute;left:0;right:0;top:-14px;height:28px;overflow:hidden}
.wl-surf svg{position:absolute;left:0;top:0;width:200%;height:28px;animation:wl-flow 3.2s linear infinite}
.wl-surf svg.b{opacity:.45;animation-duration:5s;animation-direction:reverse;top:3px}
@keyframes wl-flow{to{transform:translateX(-50%)}}
.wl-card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:300px;max-width:calc(100% - 32px)}
.wl .u080{position:relative;width:100%;height:auto;display:flex;flex-direction:column;align-items:center;padding:18px 20px 22px;border-radius:30px;
  background:radial-gradient(80% 60% at 50% 35%,color-mix(in srgb,var(--ux-accent,#3b63f6) 14%,transparent),transparent 70%),var(--ux-surface,#fff);
  box-shadow:0 0 0 1px var(--ux-line,rgba(36,50,74,.07)),0 30px 60px -36px var(--ux-shadow-strong,rgba(67,89,146,.32));overflow:hidden;
  font-family:"Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Noto Sans KR",system-ui,sans-serif;color:var(--ux-ink,#24324a);letter-spacing:-.01em;word-break:keep-all}
.u080-sys{position:relative;width:230px;height:170px;flex:none;transform:scale(.85);margin:-6px 0}
.u080-o{position:absolute;left:50%;top:50%;width:var(--d);height:var(--d);margin:calc(var(--d) / -2) 0 0 calc(var(--d) / -2);transform:rotate(var(--t)) scaleY(.38);transition:transform .7s var(--ux-ease,cubic-bezier(.2,.8,.2,1)),opacity .5s}
.u080-o::before{content:"";position:absolute;inset:0;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--ux-ink,#24324a) 14%,transparent)}
.u080-p{position:absolute;left:0;top:0;width:var(--s);height:var(--s);margin:calc(var(--s) / -2) 0 0 calc(var(--s) / -2);border-radius:50%;background:var(--c);box-shadow:0 0 12px var(--c);transition:opacity .4s}
.u080.is-done .u080-p{opacity:0}
.u080-core{position:absolute;z-index:1;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fff,#9fb4ff 40%,#3b63f6);box-shadow:0 0 30px color-mix(in srgb,var(--ux-accent,#3b63f6) 60%,transparent);animation:u080-breath 2.2s ease-in-out infinite;display:grid;place-items:center;transition:background .5s,width .6s var(--ux-spring,cubic-bezier(.34,1.45,.64,1)),height .6s var(--ux-spring,cubic-bezier(.34,1.45,.64,1)),margin .6s var(--ux-spring,cubic-bezier(.34,1.45,.64,1))}
@keyframes u080-breath{50%{transform:scale(1.08);box-shadow:0 0 44px color-mix(in srgb,var(--ux-accent,#3b63f6) 70%,transparent)}}
.u080-core svg{width:34px;height:34px;fill:none;stroke:#fff;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.u080-core path{stroke-dasharray:30;stroke-dashoffset:30;transition:stroke-dashoffset .5s var(--ux-ease,cubic-bezier(.2,.8,.2,1)) .35s}
.u080-wave{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;border:2px solid var(--ux-mint,#2bb39a);opacity:0}
.u080.is-done .u080-o{transform:rotate(var(--t)) scaleY(.38) scale(0);opacity:0}
.u080.is-done .u080-core{width:84px;height:84px;margin:-42px 0 0 -42px;background:var(--ux-mint,#2bb39a);box-shadow:0 0 0 0 transparent;animation:none}
.u080.is-done .u080-core path{stroke-dashoffset:0}
.u080.is-done .u080-wave{animation:u080-wave 1.1s var(--ux-ease,cubic-bezier(.2,.8,.2,1)) .3s 2}
@keyframes u080-wave{from{transform:scale(1);opacity:.7}to{transform:scale(2.4);opacity:0}}
.u080-t{position:relative;height:26px;width:100%;margin-top:6px;text-align:center}
.u080-t b{position:absolute;left:0;right:0;font-size:18px;font-weight:850;letter-spacing:-.04em;transition:opacity .3s,transform .45s var(--ux-spring,cubic-bezier(.34,1.45,.64,1))}
.u080-t b.out{opacity:0;transform:translateY(-10px)}
.u080-t b.in{opacity:0;transform:translateY(10px)}
.u080-sub{margin:4px 0 0;font-size:13px;font-weight:650;color:var(--ux-ink-3,#98a2b3);text-align:center}
@media (prefers-reduced-motion:reduce){.wl-surf svg,.u080-core{animation:none!important}.wl-water{transition-duration:.01s!important}}`;
  const wave = '<svg viewBox="0 0 1200 28" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wlg" x1="0" x2="1"><stop offset="0" stop-color="#7fc4f5"/><stop offset=".5" stop-color="#6f8dff"/><stop offset="1" stop-color="#b5a6e0"/></linearGradient></defs>'
    + '<path d="M0 14 Q 37.5 2 75 14 T 150 14 T 225 14 T 300 14 T 375 14 T 450 14 T 525 14 T 600 14 T 675 14 T 750 14 T 825 14 T 900 14 T 975 14 T 1050 14 T 1125 14 T 1200 14" fill="none" stroke="url(#wlg)" stroke-width="3"/></svg>';
  let el = null, style = null;

  function build() {
    style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
    el = document.createElement('div');
    el.className = 'wl'; el.hidden = true;
    el.innerHTML = '<div class="wl-veil"></div><div class="wl-water"><div class="wl-surf">' + wave + wave.replace('<svg', '<svg class="b"').replace(/wlg/g, 'wlg2') + '</div></div>'
      + '<div class="wl-card"><div class="u080" role="status" aria-live="polite"><div class="u080-sys" aria-hidden="true">'
      + '<div class="u080-o" style="--d:210px;--t:-18deg"></div><div class="u080-o" style="--d:150px;--t:24deg"></div><div class="u080-o" style="--d:100px;--t:-58deg"></div>'
      + '<span class="u080-wave"></span><span class="u080-core"><svg viewBox="0 0 34 34"><path d="M9 17.5l5.5 5.5L25.5 12"/></svg></span></div>'
      + '<div class="u080-t"></div><p class="u080-sub"></p></div></div>';
    document.body.appendChild(el);
  }

  let orbitRun = false, token = 0;
  function startOrbit(root) {
    const sys = root.querySelector('.u080-sys'), core = root.querySelector('.u080-core');
    sys.querySelectorAll('.u080-p').forEach(p => p.remove());
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const O = [[105, -18, 5.5, '#2bb39a', 12], [75, 24, 3.6, '#ff9fb5', 10], [50, -58, 2.2, '#f59e0b', 9]];
    const planets = [];
    O.forEach((o, i) => [0, Math.PI].forEach((ph, k) => {
      const p = document.createElement('i'); p.className = 'u080-p';
      p.style.setProperty('--c', o[3]); p.style.setProperty('--s', (k ? o[4] - 4 : o[4]) + 'px');
      if (k) p.style.opacity = '.7';
      sys.insertBefore(p, core); planets.push({ el: p, o, ph: ph + i });
    }));
    let t = 0, last = performance.now();
    orbitRun = true;
    (function frame(now) {
      if (!orbitRun) return;
      if (!rm) t += (now - last) / 1000; last = now;
      planets.forEach(p => {
        const o = p.o, a = p.ph + t * Math.PI * 2 / o[2], tl = o[1] * Math.PI / 180;
        const x = Math.cos(a) * o[0], y = Math.sin(a) * o[0] * 0.38;
        p.el.style.transform = 'translate(' + (115 + x * Math.cos(tl) - y * Math.sin(tl)).toFixed(1) + 'px,' + (100 + x * Math.sin(tl) + y * Math.cos(tl)).toFixed(1) + 'px)';
        p.el.style.zIndex = Math.sin(a) < 0 ? 0 : 2;
      });
      requestAnimationFrame(frame);
    })(last);
  }
  function title(root, txt) {
    const w = root.querySelector('.u080-t'), old = w.querySelector('b:not(.out)'), b = document.createElement('b');
    b.textContent = txt; b.className = 'in'; w.appendChild(b); void b.offsetWidth; b.className = '';
    if (old) { old.className = 'out'; setTimeout(() => old.remove(), 450); }
  }
  function level(v, secs) { const w = el.querySelector('.wl-water'); w.style.setProperty('--lt', secs + 's'); w.style.setProperty('--lv', v + '%'); }

  function show(t, sub) {
    if (!el) build();
    const my = ++token, root = el.querySelector('.u080');
    root.classList.remove('is-done');
    root.querySelector('.u080-t').textContent = '';
    title(root, t || '불러오는 중'); root.querySelector('.u080-sub').textContent = sub || '잠시만 기다려 주세요';
    el.hidden = false; level(0, 0.01); void el.offsetWidth;
    el.classList.add('is-on'); startOrbit(root);
    // 처음엔 빠르게 절반까지, 그다음 천천히 거의 끝까지 차오릅니다
    setTimeout(() => { if (my === token) level(55, 1.2); }, 30);
    setTimeout(() => { if (my === token) level(88, 9); }, 1250);
    const close = delay => setTimeout(() => {
      if (my !== token) return;
      el.classList.remove('is-on');
      setTimeout(() => { if (my === token) { el.hidden = true; orbitRun = false; } }, 380);
    }, delay);
    return {
      done(msg, sub2) {
        if (my !== token) return;
        level(112, 0.45); root.classList.add('is-done');
        if (msg) title(root, msg);
        root.querySelector('.u080-sub').textContent = sub2 || '';
        close(900);
      },
      fail() { if (my === token) close(0); },
    };
  }
  window.WaveLoader = { show };
})();
