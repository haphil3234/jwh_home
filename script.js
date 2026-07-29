/* =========================================================
   하종원 명예교수 홈페이지 — interaction
   1) 히어로 캔버스: 지식 네트워크(노드 그래프) + 공적 주파수(웨이브폼)
   2) 스크롤 리빌  3) 모바일 메뉴
   prefers-reduced-motion 환경에서는 정적 1프레임만 그립니다.
   ========================================================= */
(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 연도 */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* 모바일 메뉴 */
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.getAttribute("data-open") === "true";
      mobileNav.setAttribute("data-open", String(!open));
      mobileNav.hidden = open;
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "메뉴 열기" : "메뉴 닫기");
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileNav.setAttribute("data-open", "false");
        mobileNav.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "메뉴 열기");
      });
    });
  }

  /* 스크롤 리빌 */
  var revealTargets = document.querySelectorAll(
    ".section-title, .section-intro, .about-grid, .cluster, .books, .course, .act-col, .link-group"
  );
  revealTargets.forEach(function (el) { el.setAttribute("data-reveal", ""); });
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealTargets.forEach(function (el) { io.observe(el); });
  }

  /* 히어로 캔버스 */
  var canvas = document.getElementById("signal");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w = 0, h = 0, nodes = [];

  function seedNodes() {
    var count = Math.max(18, Math.min(46, Math.round((w * h) / 30000)));
    nodes = [];
    for (var i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.6 + 0.6
      });
    }
  }
  function resize() {
    var rect = canvas.getBoundingClientRect();
    w = rect.width; h = rect.height;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedNodes();
  }
  resize();
  window.addEventListener("resize", resize);

  var LINK = 132; // 노드 연결 거리

  function drawGraph() {
    // 엣지 (지식의 연결망)
    for (var i = 0; i < nodes.length; i++) {
      for (var j = i + 1; j < nodes.length; j++) {
        var dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK) {
          var a = (1 - d / LINK) * 0.16;
          ctx.strokeStyle = "rgba(56,199,214," + a.toFixed(3) + ")";
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }
    // 노드
    for (var k = 0; k < nodes.length; k++) {
      ctx.beginPath();
      ctx.fillStyle = "rgba(120,210,218,0.5)";
      ctx.arc(nodes[k].x, nodes[k].y, nodes[k].r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function stepNodes() {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
  }

  // 공적 주파수 — 위상이 다른 정현파를 하단에 겹친다
  var waves = [
    { amp: 0.10, freq: 1.4, speed: 0.55, alpha: 0.85, width: 1.6 },
    { amp: 0.07, freq: 2.3, speed: -0.35, alpha: 0.45, width: 1.2 },
    { amp: 0.14, freq: 0.9, speed: 0.22, alpha: 0.30, width: 2.4 }
  ];
  function drawWave(cfg, t) {
    var mid = h * 0.84;
    ctx.beginPath();
    ctx.lineWidth = cfg.width;
    ctx.strokeStyle = "rgba(43,179,186," + cfg.alpha + ")";
    for (var x = 0; x <= w; x += 4) {
      var nx = x / w;
      var y = mid + Math.sin(nx * Math.PI * 2 * cfg.freq + t * cfg.speed) * (h * cfg.amp) * Math.sin(nx * Math.PI);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function render(t) {
    ctx.clearRect(0, 0, w, h);
    drawGraph();
    for (var i = 0; i < waves.length; i++) drawWave(waves[i], t);
  }

  if (reduceMotion) {
    render(0.6);
  } else {
    var start = null;
    function loop(ts) {
      if (start === null) start = ts;
      var t = (ts - start) / 1000;
      stepNodes();
      render(t);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
})();
