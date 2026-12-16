(function () {
  "use strict";

  var TOTAL = 15;
  /* 右下翻页控件与底边进度条：按各最终截图原样显示（01/04、02/04、03/05、04/05、04/04），不统一成 /05 */
  var PAGER_DISPLAY = [
    { cur: "01", total: "04", progress: 25 },
    { cur: "02", total: "04", progress: 50 },
    { cur: "03", total: "05", progress: 60 },
    { cur: "04", total: "05", progress: 80 },
    { cur: "04", total: "04", progress: 100 },
    { cur: "06", total: "06", progress: 100 },
    { cur: "07", total: "07", progress: 100 },
    { cur: "08", total: "08", progress: 100 },
    { cur: "09", total: "", progress: 100 },
    { cur: "10", total: "", progress: 100 },
    { cur: "11", total: "", progress: 100 },
    { cur: "12", total: "", progress: 100 },
    { cur: "13", total: "", progress: 100 },
    { cur: "14", total: "", progress: 100 },
    { cur: "15", total: "", progress: 100 }
  ];
  var PAGE_TITLES = [
    "封面",
    "从睡前空间，到「眠语」",
    "从构想到可运行 Demo",
    "现行 Demo",
    "五个原创 IP，构成眠语的角色矩阵",
    "IP设计-守绒迭代",
    "从玩法收敛到产品形态",
    "首发展示与后续规划",
    "",
    "",
    "",
    "最终成果陈列",
    "",
    "未来展望",
    ""
  ];
  var DOC_TITLES = [
    "眠语 · 1/5 · 封面",
    "眠语 · 2/5 · 从睡前空间，到「眠语」",
    "眠语 · 3/5 · 从构想到可运行 Demo",
    "眠语 · 4/5 · 现行 Demo",
    "眠语 · 5/5 · 五个原创 IP",
    "眠语 · 6 · IP设计-守绒迭代",
    "眠语 · 7 · 从玩法收敛到产品形态",
    "眠语 · 8 · 首发展示与后续规划",
    "眠语 · 9",
    "眠语 · 10",
    "眠语 · 11",
    "眠语 · 12 · 最终成果陈列",
    "眠语 · 13",
    "眠语 · 14 · 未来展望",
    "眠语 · 15"
  ];
  /* ivory paper deck: all pages use light chrome */
  var LIGHT_PAGES = { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true, 14: true, 15: true };

  var current = 1;
  var tocOpen = false;

  var canvas = document.getElementById("slide-canvas");
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var pagerCur = document.getElementById("pager-cur");
  var pagerTotal = document.getElementById("pager-total");
  var pageLabel = document.getElementById("page-label");
  var progressBar = document.getElementById("progress-bar");
  var btnPrev = document.getElementById("btn-prev");
  var btnNext = document.getElementById("btn-next");
  var btnToc = document.getElementById("btn-toc");
  var btnFs = document.getElementById("btn-fs");
  var toc = document.getElementById("toc-overlay");
  var tocButtons = Array.prototype.slice.call(document.querySelectorAll("[data-toc-goto]"));

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function clampPage(n) {
    n = parseInt(n, 10);
    if (isNaN(n) || n < 1 || n > TOTAL) return 1;
    return n;
  }

  function parseHash() {
    var h = (location.hash || "").replace(/^#/, "");
    if (!h) return 1;
    return clampPage(h);
  }

  function setHash(n) {
    var target = "#" + n;
    if (location.hash === target) return;
    history.replaceState(null, "", target);
  }

  function updateTheme(n) {
    if (!canvas) return;
    if (LIGHT_PAGES[n]) canvas.setAttribute("data-theme", "light");
    else canvas.removeAttribute("data-theme");
  }

  function updateChrome(n) {
    var pd = PAGER_DISPLAY[n - 1] || { cur: String(n), total: "", progress: 100 };
    if (pagerCur) pagerCur.textContent = pd.cur;
    if (pageLabel) pageLabel.textContent = PAGE_TITLES[n - 1] || "";
    if (pagerTotal) {
      pagerTotal.textContent = pd.total;
      var sep = pagerTotal.previousElementSibling;
      if (sep && sep.classList.contains("sep")) {
        sep.style.display = pd.total ? "" : "none";
      }
      pagerTotal.style.display = pd.total ? "" : "none";
    }
    if (progressBar) progressBar.style.width = pd.progress + "%";
    document.title = DOC_TITLES[n - 1];
    updateTheme(n);

    if (btnPrev) {
      var atStart = n <= 1;
      btnPrev.setAttribute("aria-disabled", atStart ? "true" : "false");
      btnPrev.disabled = atStart;
    }
    if (btnNext) {
      var atEnd = n >= TOTAL;
      btnNext.setAttribute("aria-disabled", atEnd ? "true" : "false");
      btnNext.disabled = atEnd;
    }

    tocButtons.forEach(function (btn) {
      var g = clampPage(btn.getAttribute("data-toc-goto"));
      if (g === n) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
  }

  function showSlide(n, opts) {
    opts = opts || {};
    n = clampPage(n);
    if (n === current && !opts.force) {
      updateChrome(n);
      return;
    }
    current = n;
    slides.forEach(function (el) {
      var idx = parseInt(el.getAttribute("data-page"), 10);
      if (idx === n) el.classList.add("is-active");
      else el.classList.remove("is-active");
    });
    updateChrome(n);
    if (!opts.skipHash) setHash(n);
  }

  function slideExists(n) {
    return slides.some(function (el) {
      return parseInt(el.getAttribute("data-page"), 10) === n;
    });
  }

  function next() {
    var n = current + 1;
    while (n <= TOTAL && !slideExists(n)) n += 1;
    if (n <= TOTAL) showSlide(n);
  }
  function prev() {
    var n = current - 1;
    while (n >= 1 && !slideExists(n)) n -= 1;
    if (n >= 1) showSlide(n);
  }

  function openToc() {
    tocOpen = true;
    if (toc) toc.classList.add("is-open");
    if (btnToc) {
      btnToc.classList.add("is-active");
      btnToc.setAttribute("aria-expanded", "true");
    }
  }
  function closeToc() {
    tocOpen = false;
    if (toc) toc.classList.remove("is-open");
    if (btnToc) {
      btnToc.classList.remove("is-active");
      btnToc.setAttribute("aria-expanded", "false");
    }
  }
  function toggleToc() { if (tocOpen) closeToc(); else openToc(); }

  function toggleFullscreen() {
    var root = document.documentElement;
    if (!document.fullscreenElement) {
      if (root.requestFullscreen) root.requestFullscreen();
      else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  }

  function fit() {
    if (!canvas) return;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var s = Math.min(vw / 1920, vh / 1080);
    canvas.style.transform = "scale(" + s + ")";
  }

  function isTypingTarget(el) {
    if (!el) return false;
    var tag = (el.tagName || "").toLowerCase();
    return tag === "input" || tag === "textarea" || tag === "select" || el.isContentEditable;
  }

  function onKey(e) {
    if (isTypingTarget(e.target)) return;

    if (e.key === "Escape") {
      if (tocOpen) { e.preventDefault(); closeToc(); }
      return;
    }
    if (e.key === "m" || e.key === "M") { e.preventDefault(); toggleToc(); return; }
    if ((e.key === "f" || e.key === "F") && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault(); toggleFullscreen(); return;
    }

    var k = e.key;
    if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown") {
      e.preventDefault(); if (tocOpen) closeToc(); next(); return;
    }
    if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") {
      e.preventDefault(); if (tocOpen) closeToc(); prev(); return;
    }
    if (k === " " || k === "Spacebar") {
      e.preventDefault();
      if (tocOpen) { closeToc(); return; }
      if (document.activeElement && document.activeElement.classList.contains("btn")) {
        document.activeElement.blur();
      }
      if (e.shiftKey) prev(); else next();
      return;
    }
    if (k === "Home") { e.preventDefault(); showSlide(1); return; }
    if (k === "End") { e.preventDefault(); showSlide(TOTAL); return; }
  }

  var touchX = null, touchY = null;
  function onTouchStart(e) {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    touchX = e.changedTouches[0].clientX;
    touchY = e.changedTouches[0].clientY;
  }
  function onTouchEnd(e) {
    if (touchX == null || !e.changedTouches || !e.changedTouches[0]) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    touchX = touchY = null;
    if (Math.abs(dx) < 50) return;
    if (Math.abs(dy) > Math.abs(dx)) return;
    if (dx < 0) next(); else prev();
  }

  function bind() {
    window.addEventListener("resize", fit);
    window.addEventListener("hashchange", function () {
      showSlide(parseHash(), { skipHash: true, force: true });
    });
    document.addEventListener("keydown", onKey);
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchend", onTouchEnd, { passive: true });

    if (btnPrev) btnPrev.addEventListener("click", function () { prev(); });
    if (btnNext) btnNext.addEventListener("click", function () { next(); });
    if (btnToc) btnToc.addEventListener("click", function () { toggleToc(); });
    if (btnFs) btnFs.addEventListener("click", function () { toggleFullscreen(); });

    if (toc) {
      toc.addEventListener("click", function (e) {
        if (e.target === toc) closeToc();
      });
    }
    tocButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var g = clampPage(btn.getAttribute("data-toc-goto"));
        closeToc();
        showSlide(g);
      });
    });
  }

  function preloadImages() {
    var imgs = document.querySelectorAll(".slide img[src]");
    Array.prototype.forEach.call(imgs, function (img) {
      if (img.decode) img.decode().catch(function () {});
    });
  }

  function boot() {
    document.body.classList.add("fonts-pending");
    bind();
    fit();
    showSlide(parseHash(), { force: true, skipHash: false });
    setHash(current);
    preloadImages();

    var ready = function () {
      document.body.classList.remove("fonts-pending");
      document.body.classList.add("fonts-ready");
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(ready).catch(ready);
      setTimeout(ready, 1200);
    } else {
      ready();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
