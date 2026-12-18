/* ============================================================
   不倒莓 · Butterfly 交互特效引擎 (PJAX 兼容、零外链依赖)
   - 顶部彩虹阅读进度条
   - 首页双层动态波浪注入
   - 昼夜自适应全屏特效画布（日间落樱萤火 / 夜间星空流星 + 鼠标星尘拖尾）
   - 浏览器标签页动态标题彩蛋
   - 实时运行时间跳动 + 访客时段问候语
   - 文章卡片 3D 微倾悬浮效果
   ============================================================ */

(() => {
  'use strict';

  const SITE_LAUNCH_TIME = new Date('2024-11-13T16:00:00+08:00').getTime();
  const FX_STORAGE_KEY = 'budaomei-fx-enabled';
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. 顶部彩虹阅读进度条 ---------- */
  function ensureProgressBar() {
    let bar = document.getElementById('top-reading-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'top-reading-progress';
      document.body.appendChild(bar);
    }
    return bar;
  }

  function updateProgressBar() {
    const bar = ensureProgressBar();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    bar.style.width = `${pct.toFixed(1)}%`;
  }

  /* ---------- 2. 首页底部双层动态波浪 ---------- */
  function injectHeroWaves() {
    const header = document.getElementById('page-header');
    if (!header || !header.classList.contains('full_page')) return;
    if (header.querySelector('.hero-waves-container')) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'hero-waves-container';
    wrapper.innerHTML = `
      <svg class="hero-waves-svg" xmlns="http://www.w3.org/2000/svg"
           xmlns:xlink="http://www.w3.org/1999/xlink"
           viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
        <defs>
          <path id="gentle-wave"
                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
        </defs>
        <g class="hero-waves-parallax">
          <use xlink:href="#gentle-wave" x="48" y="0" />
          <use xlink:href="#gentle-wave" x="48" y="3" />
          <use xlink:href="#gentle-wave" x="48" y="5" />
          <use xlink:href="#gentle-wave" x="48" y="7" />
        </g>
      </svg>
    `;
    header.appendChild(wrapper);
  }

  /* ---------- 3. 动态时段问候语 ---------- */
  function updateVisitorGreeting() {
    const el = document.getElementById('visitor-greeting');
    if (!el) return;
    const hour = new Date().getHours();
    let msg = '✨ 祝你今天也闪闪发光！';
    if (hour >= 5 && hour < 9) msg = '🌅 早安！新的一天从一颗元气不倒莓开始~';
    else if (hour >= 9 && hour < 12) msg = '☀️ 上午好！代码写累了记得喝口水哦~';
    else if (hour >= 12 && hour < 14) msg = '🍱 中午好！干饭人能量补充中~';
    else if (hour >= 14 && hour < 18) msg = '🧋 下午好！来杯赛博下午茶继续折腾吧~';
    else if (hour >= 18 && hour < 22) msg = '🌆 傍晚好！极光与樱花正为你点亮夜空~';
    else msg = '🌙 夜深啦！熬夜写代码也别忘了早点休息哦~';
    el.textContent = msg;
  }

  /* ---------- 4. 页脚实时运行计时 ---------- */
  let runtimeTimer = null;
  function startRuntimeClock() {
    const render = () => {
      const el = document.getElementById('live-runtime');
      if (!el) return;
      const diff = Math.max(0, Date.now() - SITE_LAUNCH_TIME);
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      el.textContent = `🚀 不倒莓星舰已安全航行 ${days} 天 ${hours} 时 ${mins} 分 ${secs} 秒`;
    };
    render();
    if (!runtimeTimer) {
      runtimeTimer = window.setInterval(render, 1000);
    }
  }

  /* ---------- 5. 标签页动态标题彩蛋 ---------- */
  let originalTitle = document.title;
  let titleRestoreTimer = null;

  function initTitleEasterEgg() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        originalTitle = document.title;
        window.clearTimeout(titleRestoreTimer);
        document.title = '╭(°A°`)╮ 页面崩溃啦！快回来~';
      } else {
        document.title = '(ฅ>ω<*ฅ) 噫，又好了！欢迎回来~';
        titleRestoreTimer = window.setTimeout(() => {
          document.title = originalTitle;
        }, 2000);
      }
    });
  }

  /* ---------- 6. 文章卡片 3D 微倾悬浮 ---------- */
  function bindCard3DTilt() {
    if (window.innerWidth < 900 || prefersReducedMotion) return;
    const cards = document.querySelectorAll('#recent-posts .recent-post-item');
    cards.forEach((card) => {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-5px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------- 7. 全屏昼夜特效画布（樱花/星空流星 + 鼠标星尘拖尾） ---------- */
  let fxEnabled = !prefersReducedMotion;
  try {
    const saved = localStorage.getItem(FX_STORAGE_KEY);
    if (saved !== null) fxEnabled = saved === '1';
  } catch (_) {}

  function initMagicCanvas() {
    if (document.getElementById('magic-fx-canvas')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'magic-fx-canvas';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const pill = document.createElement('button');
    pill.id = 'fx-control-pill';
    pill.type = 'button';
    const syncPill = () => {
      pill.textContent = fxEnabled ? '✨ 特效: 炫酷开启' : '🌙 特效: 已暂停';
      pill.classList.toggle('fx-off', !fxEnabled);
      canvas.style.display = fxEnabled ? 'block' : 'none';
    };
    pill.addEventListener('click', () => {
      fxEnabled = !fxEnabled;
      try { localStorage.setItem(FX_STORAGE_KEY, fxEnabled ? '1' : '0'); } catch (_) {}
      syncPill();
    });
    document.body.appendChild(pill);
    syncPill();

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

    // 樱花/星光背景粒子
    const ambientCount = window.innerWidth < 768 ? 18 : 34;
    const ambients = Array.from({ length: ambientCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 3 + Math.random() * 5,
      vx: -0.4 - Math.random() * 0.7,
      vy: 0.45 + Math.random() * 0.85,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.03,
      phase: Math.random() * Math.PI * 2,
      hue: 320 + Math.random() * 40,
    }));

    // 夜间流星
    const meteors = [];
    // 鼠标彩虹星尘
    const sparkles = [];
    const trailColors = ['#ff4fa3', '#8b5cf6', '#00e5ff', '#34d399', '#ffd166'];

    let lastSparkle = 0;
    window.addEventListener('mousemove', (e) => {
      if (!fxEnabled) return;
      const now = performance.now();
      if (now - lastSparkle < 22) return;
      lastSparkle = now;
      for (let i = 0; i < 2; i++) {
        sparkles.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4 - 0.3,
          size: 1.8 + Math.random() * 2.8,
          alpha: 0.95,
          color: trailColors[Math.floor(Math.random() * trailColors.length)],
        });
      }
      if (sparkles.length > 80) sparkles.splice(0, sparkles.length - 80);
    });

    function drawSakura(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = `hsla(${p.hue}, 95%, 82%, 0.78)`;
      ctx.shadowColor = 'rgba(255, 79, 163, 0.45)';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-p.size, -p.size * 0.7, -p.size * 0.6, -p.size * 1.8, 0, -p.size * 1.2);
      ctx.bezierCurveTo(p.size * 0.6, -p.size * 1.8, p.size, -p.size * 0.7, 0, 0);
      ctx.fill();
      ctx.restore();
    }

    function loop() {
      requestAnimationFrame(loop);
      if (!fxEnabled) return;

      ctx.clearRect(0, 0, w, h);
      const dark = isDark();

      // 1) 环境粒子：夜间星辰 / 日间樱花
      for (const p of ambients) {
        p.phase += 0.03;
        if (dark) {
          const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(p.phase));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.32, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(196, 232, 255, ${twinkle * 0.85})`;
          ctx.shadowColor = 'rgba(0, 229, 255, 0.75)';
          ctx.shadowBlur = 10;
          ctx.fill();
          p.x += p.vx * 0.15;
          p.y += p.vy * 0.12;
        } else {
          p.x += p.vx + Math.sin(p.phase) * 0.45;
          p.y += p.vy;
          p.rot += p.vrot;
          drawSakura(p);
        }

        if (p.y > h + 20) { p.y = -15; p.x = Math.random() * w; }
        if (p.x < -20) { p.x = w + 15; p.y = Math.random() * h; }
      }

      // 2) 夜间偶发霓虹流星
      if (dark && Math.random() < 0.015 && meteors.length < 3) {
        meteors.push({
          x: Math.random() * w * 0.9 + w * 0.1,
          y: Math.random() * h * 0.35,
          vx: -9 - Math.random() * 5,
          vy: 5 + Math.random() * 3,
          len: 85 + Math.random() * 65,
          alpha: 1,
        });
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 8, m.y - m.vy * 8);
        grad.addColorStop(0, `rgba(0, 229, 255, ${m.alpha})`);
        grad.addColorStop(0.5, `rgba(255, 79, 163, ${m.alpha * 0.65})`);
        grad.addColorStop(1, 'rgba(139, 92, 246, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 8, m.y - m.vy * 8);
        ctx.stroke();

        m.x += m.vx;
        m.y += m.vy;
        m.alpha -= 0.022;
        if (m.alpha <= 0 || m.x < -120 || m.y > h + 120) meteors.splice(i, 1);
      }

      // 3) 鼠标彩虹星尘拖尾
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        s.x += s.vx;
        s.y += s.vy;
        s.size *= 0.96;
        s.alpha -= 0.032;
        if (s.alpha <= 0.02) sparkles.splice(i, 1);
      }
    }

    loop();
  }

  function runPageEnhancements() {
    ensureProgressBar();
    updateProgressBar();
    injectHeroWaves();
    updateVisitorGreeting();
    startRuntimeClock();
    bindCard3DTilt();
  }

  // 初次加载
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initTitleEasterEgg();
      initMagicCanvas();
      runPageEnhancements();
    });
  } else {
    initTitleEasterEgg();
    initMagicCanvas();
    runPageEnhancements();
  }

  window.addEventListener('scroll', updateProgressBar, { passive: true });
  // 兼容 Butterfly PJAX 无刷新切页
  document.addEventListener('pjax:complete', () => {
    originalTitle = document.title;
    runPageEnhancements();
  });
})();
