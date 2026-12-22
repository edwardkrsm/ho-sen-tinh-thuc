/* =====================================================================
   Hồ sen tỉnh thức. · app.js
   Đọc dữ liệu từ data.js, dựng các cảnh hồ sen (scene.js), canvas không
   khí, GSAP theo cuộn, bốn khối gập mở (10 tuần, 30 ngày biết ơn, Final
   Pitch của 11 nhóm, bài tổng kết), khung xem ảnh lớn và góc "dừng lại & thở".
   Chạy được cả khi thiếu GSAP hoặc trình duyệt không có WebGL2 (dùng ảnh tĩnh).
   ===================================================================== */
(function () {
  "use strict";

  var D = window.REFLECTION_DATA;
  var main = document.getElementById("main");
  if (!D) {
    main.innerHTML = '<section class="act act-dawn concept"><div class="wrap"><h1 class="h2">Chưa tải được data.js</h1><p class="lede">Hãy đặt data.js cùng thư mục với index.html.</p></div></section>';
    return;
  }

  /* ---------------------------------------------------------------
     Helpers
     --------------------------------------------------------------- */
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function moduleOf(id) { for (var i = 0; i < D.modules.length; i++) if (D.modules[i].id === id) return D.modules[i]; return D.modules[0]; }
  function weekIndex(n) { for (var i = 0; i < D.weeks.length; i++) if (D.weeks[i].num === n) return i; return -1; }
  function refreshScroll() { if (window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh(); }, 560); }

  /* Gọi fn một lần khi phần tử vào khung nhìn */
  function onceVisible(el, ratio, fn) {
    if (!("IntersectionObserver" in window)) { fn(el); return; }
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(el); }
    }, { threshold: ratio });
    io.observe(el);
  }

  var chevron = '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>';

  /* ---------------------------------------------------------------
     1. Đoá sen: 12 khung hình từ nụ đến nở trọn, dựng từ chính bông sen
     3D trong scene.js, dùng cho những đoá nhỏ trong trang.
     --------------------------------------------------------------- */
  var FRAMES = 12;
  function frameSrc(b) { return "./assets/lotus/" + pad(Math.round(clamp(b, 0, 1) * (FRAMES - 1))) + ".webp"; }
  function lotusImg(b, lazy) { return '<img class="lotus" src="' + frameSrc(b) + '" data-b="' + b + '" width="560" height="306" alt="" decoding="async"' + (lazy ? ' loading="lazy"' : "") + ">"; }
  function setLotus(img, b) { var src = frameSrc(b); if (img && img.getAttribute("src") !== src) img.setAttribute("src", src); if (img) img.setAttribute("data-b", b); }
  function growLotus(img, to, ms) {   /* nở dần qua từng khung hình */
    var from = +img.getAttribute("data-b"), t0 = 0;
    if (reduce.matches) { setLotus(img, to); return; }
    requestAnimationFrame(function step(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / ms); setLotus(img, from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); });
  }
  function preloadLotus() { for (var i = 0; i < FRAMES; i++) new Image().src = frameSrc(i / (FRAMES - 1)); }

  /* ---------------------------------------------------------------
     2. Hero, concept
     --------------------------------------------------------------- */
  var m = D.meta, h = D.hero;
  $("#brandName").textContent = m.siteName || "Hồ sen tỉnh thức.";
  var t2 = esc(h.titleLines[1]).replace("nở hoa", "<em>nở hoa</em>");
  $("#heroTitle").innerHTML = '<span class="ln ln-1"><span>' + esc(h.titleLines[0]) + '</span></span><span class="ln ln-2"><span>' + t2 + "</span></span>";
  $("#heroCourse").textContent = h.eyebrow;
  $("#heroLead").textContent = h.lead;
  $("#heroCta").textContent = h.cta.replace("↓", "").trim();
  $("#heroAuthor").innerHTML =
    '<div class="who">' + esc(m.author) + " · " + esc(m.cohort) + " · " + esc(m.faculty) + ", ULIS-VNU</div>" +
    '<div class="meta">' + (m.studentId ? "MSV " + esc(m.studentId) + " · " : "") + "Lớp " + esc(m.classCode) + " · Giảng viên " + esc(m.lecturer) + "</div>";

  $("#conceptTitle").textContent = D.about.title;
  $("#conceptIntro").innerHTML = D.about.intro.map(function (p, i) {
    return "<p>" + (i === 0 ? p.split(" ").map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ") : p) + "</p>";
  }).join("");
  var stageOpen = [0, 0.36, 1];
  $("#stages").innerHTML = D.about.stages.map(function (s, i) {
    return '<li style="--i:' + i + '"><span class="rise-lotus" aria-hidden="true">' + lotusImg(stageOpen[i]) + "</span>" +
      '<div><span class="mark">' + esc(s.mark) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></li>";
  }).join("");

  /* ---------------------------------------------------------------
     3. Nội dung khối văn (dùng chung cho các accordion + bài tổng kết)
     --------------------------------------------------------------- */
  /* ảnh bấm được để xem lớn; nhiều ảnh dùng chung một chú thích thì xếp thành hàng cân đối theo tỉ lệ */
  function zoomImg(x, cap, ratio) {
    var label = String(cap || "Ảnh minh hoạ").replace(/<[^>]+>/g, "");
    return '<button type="button" class="zoom"' + (ratio ? ' style="--r:' + ratio + '"' : "") + ' data-cap="' + esc(cap || "") + '" aria-label="Xem ảnh lớn: ' + esc(label) + '">' +
      '<img src="' + esc(x.img) + '" alt="' + esc(label) + '"' + (x.w ? ' width="' + x.w + '" height="' + x.h + '"' : "") + ' loading="lazy" decoding="async"></button>';
  }
  function figure(b) {
    return "<figure>" + zoomImg(b, b.caption) + (b.caption ? "<figcaption>" + b.caption + "</figcaption>" : "") + "</figure>";
  }
  function figs(b) {
    return '<figure class="figs n' + b.figs.length + '"><div class="figs-row">' + b.figs.map(function (x) { return zoomImg(x, b.caption, (x.w / x.h).toFixed(4)); }).join("") + "</div>" +
      "<figcaption>" + b.caption + "</figcaption></figure>";
  }
  function blocks(arr) {
    return (arr || []).map(function (b) {
      if (typeof b === "string") return "<p>" + b + "</p>";
      if (b.h) return "<h4>" + b.h + "</h4>";
      if (b.list) return "<ul>" + b.list.map(function (li) { return "<li>" + li + "</li>"; }).join("") + "</ul>";
      if (b.quote) return "<blockquote>" + b.quote + (b.cite ? "<cite>" + b.cite + "</cite>" : "") + "</blockquote>";
      if (b.figs) return figs(b);
      if (b.img) return figure(b);
      if (b.gallery) return '<div class="gallery">' + b.gallery.map(figure).join("") + "</div>";
      return "";
    }).join("");
  }

  /* ---------------------------------------------------------------
     4. Hành trình 10 tuần — mỗi tuần một mục, bấm vào để mở
     --------------------------------------------------------------- */
  var weekFilter = "all";

  function reviewText(w) { return w.review.works.map(function (x) { return x.title; }).join(" & "); }

  function weekPanelHTML(w) {
    var i = weekIndex(w.num), prev = D.weeks[i - 1], next = D.weeks[i + 1];
    var fig = w.image ? '<figure class="wfig"><img src="' + esc(w.image) + '" alt="Ảnh minh hoạ tuần ' + w.num + '" onerror="this.parentNode.remove()"></figure>' : "";
    var theory = (w.theory && w.theory.length) ? '<aside class="theory" aria-label="Khung lý thuyết tham chiếu"><p class="k">Khung lý thuyết tham chiếu</p><dl>' +
      w.theory.map(function (t) { return "<div><dt>" + esc(t.term) + "</dt><dd>" + esc(t.note) + (t.source ? "<small>" + esc(t.source) + "</small>" : "") + "</dd></div>"; }).join("") + "</dl></aside>" : "";
    var panelA = '<div class="rgrid"><div class="prose">' + fig + blocks(w.reflection) + "</div>" + theory + "</div>";

    var rv = w.review, panelB;
    if (!rv) {
      panelB = '<div class="no-review"><p>Tuần này chưa có phần review.</p><p>Theo đề cương, các nhóm bắt đầu Book/Film Review từ tuần 3 để có thêm thời gian chuẩn bị.</p></div>';
    } else {
      panelB = '<div class="works">' + rv.works.map(function (x) { return '<div class="work"><span class="type">' + esc(x.type) + "</span><span><b>" + esc(x.title) + "</b><small>" + esc(x.by) + "</small></span></div>"; }).join("") + "</div>";
      var meta = [];
      if (rv.group) meta.push("Nhóm trình bày: <b>" + esc(rv.group) + "</b>");
      if (rv.format) meta.push("Hình thức: <b>" + esc(rv.format) + "</b>");
      if (meta.length) panelB += '<p class="rmeta">' + meta.join(" · ") + "</p>";
      panelB += '<div class="prose">' + blocks(rv.paragraphs) + "</div>";
    }
    var panelC = '<ul class="quotes">' + (w.quotes || []).map(function (q) {
      return '<li class="quote"><p>' + esc(q.text) + "</p>" + (q.cite ? "<cite>" + esc(q.cite) + "</cite>" : "") + "</li>";
    }).join("") + "</ul>";

    return '<div class="wk-tabs" role="tablist" aria-label="Nội dung tuần ' + w.num + '">' +
        '<button class="rtab" role="tab" data-k="a" id="tab-a-' + w.num + '" aria-controls="panel-a-' + w.num + '" aria-selected="true" type="button">Chiêm nghiệm lý thuyết &amp; trải nghiệm</button>' +
        '<button class="rtab" role="tab" data-k="b" id="tab-b-' + w.num + '" aria-controls="panel-b-' + w.num + '" aria-selected="false" tabindex="-1" type="button">Cảm nhận Book/Film Review</button>' +
        '<button class="rtab" role="tab" data-k="c" id="tab-c-' + w.num + '" aria-controls="panel-c-' + w.num + '" aria-selected="false" tabindex="-1" type="button">Câu nói đọng lại</button>' +
      "</div>" +
      '<div class="rpanel" role="tabpanel" data-k="a" id="panel-a-' + w.num + '" aria-labelledby="tab-a-' + w.num + '">' + panelA + "</div>" +
      '<div class="rpanel" role="tabpanel" data-k="b" id="panel-b-' + w.num + '" aria-labelledby="tab-b-' + w.num + '" hidden>' + panelB + "</div>" +
      '<div class="rpanel" role="tabpanel" data-k="c" id="panel-c-' + w.num + '" aria-labelledby="tab-c-' + w.num + '" hidden>' + panelC + "</div>" +
      '<nav class="wk-switch" aria-label="Chuyển tuần">' +
        '<button type="button" class="wk-prev"' + (prev ? "" : " disabled") + '><small>← Tuần trước</small><span>' + (prev ? "Tuần " + prev.num + " · " + esc(prev.title) : "Đầu hành trình") + "</span></button>" +
        '<button type="button" class="wk-next"' + (next ? "" : " disabled") + '><small>Tuần sau →</small><span>' + (next ? "Tuần " + next.num + " · " + esc(next.title) : "Cuối hành trình") + "</span></button>" +
      "</nav>";
  }

  function renderWeeks() {
    var list = D.weeks.filter(function (w) { return weekFilter === "all" || w.module === weekFilter; });
    $("#weeks").innerHTML = list.map(function (w) {
      return '<li class="wk-item"><div class="wk" data-week="' + w.num + '" data-open="false">' +
        '<button type="button" class="wk-summary" aria-expanded="false" aria-controls="wk-panel-' + w.num + '" id="wk-sum-' + w.num + '" aria-label="Tuần ' + w.num + ": " + esc(w.title) + '">' +
          '<span class="wk-num"><b>' + pad(w.num) + "</b></span>" +
          '<span class="wk-head">' +
            "<span class=\"wk-title\">" + esc(w.title) + "</span>" +
            '<span class="wk-theme">' + esc(w.theme) + "</span>" +
            '<span class="wk-ex-line">' + esc(w.excerpt) + "</span>" +
          "</span>" +
          (w.review ? '<span class="badge"><span>' + esc(reviewText(w)) + "</span></span>" : "") +
          '<span class="wk-go" aria-hidden="true">' + chevron + "</span>" +
        "</button>" +
        '<div class="wk-panel" id="wk-panel-' + w.num + '" role="region" aria-labelledby="wk-sum-' + w.num + '" inert>' +
          '<div class="wk-panel-in">' + weekPanelHTML(w) + "</div>" +
        "</div>" +
      "</div></li>";
    }).join("");
    $("#weekCount").textContent = weekFilter === "all" ? "" : list.length + " trên " + D.weeks.length + " tuần";
    $("#weeksAll").hidden = weekFilter === "all";
    if (finePointer) $$("#weeks .wk-summary").forEach(spotlight);
    syncWeeksToggleLabel();
  }
  /* Mặt cắt hồ: tuần càng về sau, đoá sen càng cao và càng nở */
  $("#pondMap").innerHTML =
    '<svg class="pm-water" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">' +
      '<path class="w1" d="M0 14 Q50 4 100 14 T200 14 T300 14 T400 14 T500 14 T600 14 T700 14 T800 14 T900 14 T1000 14 T1100 14 T1200 14 T1300 14 T1400 14 V60 H0Z"/>' +
      '<path class="w2" d="M0 18 Q50 28 100 18 T200 18 T300 18 T400 18 T500 18 T600 18 T700 18 T800 18 T900 18 T1000 18 T1100 18 T1200 18 T1300 18 T1400 18 V60 H0Z"/></svg>' +
    '<ol class="pm-row">' + D.weeks.map(function (w, i) {
      var rise = i / (D.weeks.length - 1), bend = i % 2 ? 1 : -1;
      return '<li><button type="button" class="pm" data-week="' + w.num + '" data-m="' + w.module + '" style="--h:' + (10 + rise * 58).toFixed(1) + "%;--i:" + i + '" aria-label="Mở tuần ' + w.num + ": " + esc(w.title) + '">' +
        '<span class="pm-plant" aria-hidden="true">' +
          '<svg class="pm-stem" viewBox="0 0 40 100" preserveAspectRatio="none"><path pathLength="1" d="M20 100 C' + (20 + 14 * bend) + " 70 " + (20 - 12 * bend) + ' 35 20 0"/></svg>' +
          '<span class="pm-lotus">' + lotusImg(0, false) + "</span></span>" +
        '<b>' + pad(w.num) + "</b><span class=\"pm-title\">" + esc(w.title) + "</span></button></li>";
    }).join("") + "</ol>" +
    '<div class="pm-mods" id="weekFilters" role="group" aria-label="Lọc theo module">' + D.modules.map(function (md) {
      var n = D.weeks.filter(function (w) { return w.module === md.id; }).length;
      return '<button type="button" data-f="' + md.id + '" aria-pressed="false" style="grid-column:span ' + n + '"><b>' + esc(md.short) + "</b><i> " + esc(md.name) + "</i></button>";
    }).join("") + "</div>";
  function syncMap() {
    $$("#pondMap .pm").forEach(function (b) {
      var card = $('#weeks .wk[data-week="' + b.getAttribute("data-week") + '"]');
      b.classList.toggle("dim", weekFilter !== "all" && b.getAttribute("data-m") !== weekFilter);
      b.classList.toggle("on", !!card && card.getAttribute("data-open") === "true");
    });
  }
  $("#weeksAll").addEventListener("click", function () { setWeekFilter("all"); });
  $("#pondMap").addEventListener("click", function (e) {
    var f = e.target.closest("[data-f]");
    if (f) { setWeekFilter(f.getAttribute("aria-pressed") === "true" ? "all" : f.getAttribute("data-f")); return; }
    var b = e.target.closest(".pm");
    if (!b) return;
    var num = +b.getAttribute("data-week"), w = D.weeks[weekIndex(num)], r = b.querySelector(".pm-lotus").getBoundingClientRect();
    ambient.burst(r.left + r.width / 2, r.top + r.height / 2, 8);
    if (weekFilter !== "all" && w.module !== weekFilter) {
      weekFilter = "all";
      $$("#weekFilters button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-f") === "all")); });
      renderWeeks();
    }
    var card = $('#weeks .wk[data-week="' + num + '"]');
    if (card.getAttribute("data-open") === "true") card.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
    else toggleWeek(num);
    card.querySelector(".wk-summary").focus({ preventScroll: true });
  });
  onceVisible($("#pondMap"), 0.35, function (el) {
    el.classList.add("in");
    $$(".lotus", el).forEach(function (s, i, all) { setTimeout(function () { growLotus(s, i / (all.length - 1), 1500); }, reduce.matches ? 0 : 500 + i * 130); });
  });

  function setWeekFilter(id) {
    weekFilter = id;
    $$("#weekFilters button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-f") === id)); });
    var grid = $("#weeks");
    if (window.gsap && !reduce.matches) {
      gsap.to(grid, { opacity: 0, y: 8, duration: 0.22, ease: "power2.in", onComplete: function () {
        renderWeeks();
        gsap.fromTo(grid, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out" });
        refreshScroll();
      } });
    } else { renderWeeks(); refreshScroll(); }
  }
  function spotlight(el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  function setWeekOpen(card, open) {
    card.setAttribute("data-open", open ? "true" : "false");
    card.querySelector(".wk-summary").setAttribute("aria-expanded", open ? "true" : "false");
    var panel = card.querySelector(".wk-panel");
    if (open) panel.removeAttribute("inert"); else panel.setAttribute("inert", "");
    var num = card.getAttribute("data-week");
    if (open) { if (location.hash !== "#tuan-" + num) history.replaceState(null, "", "#tuan-" + num); }
    else if (location.hash === "#tuan-" + num) { history.replaceState(null, "", location.pathname + location.search); }
  }
  function toggleWeek(num, silent) {
    var card = $('#weeks .wk[data-week="' + num + '"]');
    if (!card) return;
    var open = card.getAttribute("data-open") === "true";
    setWeekOpen(card, !open);
    if (!open && !silent) setTimeout(function () { card.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" }); }, 30);
    syncWeeksToggleLabel();
    refreshScroll();
  }
  function syncWeeksToggleLabel() {
    var all = $$("#weeks .wk"), btn = $("#weeksExpandAll");
    var allOpen = all.length > 0 && all.every(function (c) { return c.getAttribute("data-open") === "true"; });
    btn.textContent = allOpen ? "Thu gọn tất cả" : "Mở tất cả";
    btn.setAttribute("aria-pressed", String(allOpen));
    syncMap();
  }
  $("#weeksExpandAll").addEventListener("click", function () {
    var all = $$("#weeks .wk");
    var allOpen = all.length > 0 && all.every(function (c) { return c.getAttribute("data-open") === "true"; });
    all.forEach(function (c) { setWeekOpen(c, !allOpen); });
    syncWeeksToggleLabel();
    refreshScroll();
  });

  function selectWeekTab(tabBtn, focus) {
    var wkEl = tabBtn.closest(".wk"), k = tabBtn.getAttribute("data-k");
    ["a", "b", "c"].forEach(function (x) {
      var t = wkEl.querySelector('.rtab[data-k="' + x + '"]'), p = wkEl.querySelector('.rpanel[data-k="' + x + '"]'), on = x === k;
      t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; p.hidden = !on;
    });
    if (focus) tabBtn.focus({ preventScroll: true });
    var bar = wkEl.querySelector(".wk-tabs");
    if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = Math.max(0, tabBtn.offsetLeft - (bar.clientWidth - tabBtn.offsetWidth) / 2);
  }

  $("#weeks").addEventListener("click", function (e) {
    var sum = e.target.closest(".wk-summary");
    if (sum) { toggleWeek(+sum.closest(".wk").getAttribute("data-week")); return; }
    var tab = e.target.closest(".rtab");
    if (tab) { selectWeekTab(tab, false); return; }
    var nav = e.target.closest(".wk-prev,.wk-next");
    if (nav && !nav.disabled) {
      var curCard = nav.closest(".wk"), cur = +curCard.getAttribute("data-week");
      var dir = nav.classList.contains("wk-prev") ? -1 : 1;
      var w = D.weeks[weekIndex(cur) + dir];
      if (!w) return;
      setWeekOpen(curCard, false);
      if (weekFilter !== "all" && w.module !== weekFilter) {
        weekFilter = "all";
        $$("#weekFilters button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-f") === "all")); });
        renderWeeks();
      }
      toggleWeek(w.num);
    }
  });
  $("#weeks").addEventListener("keydown", function (e) {
    var t = e.target.closest(".rtab");
    if (!t) return;
    var keys = ["a", "b", "c"], i = keys.indexOf(t.getAttribute("data-k"));
    if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); selectWeekTab(t.closest(".wk").querySelector('.rtab[data-k="' + keys[(i + 1) % 3] + '"]'), true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); selectWeekTab(t.closest(".wk").querySelector('.rtab[data-k="' + keys[(i + 2) % 3] + '"]'), true); }
  });
  renderWeeks();

  /* ---------------------------------------------------------------
     5. Nhật ký biết ơn — nhóm theo tuần, mỗi nhóm một mục gập mở
     --------------------------------------------------------------- */
  $("#grIntro").textContent = D.gratitudeIntro;
  var icons = {
    bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
    lotus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5c2.6 3 2.6 7.3 0 11-2.6-3.7-2.6-8 0-11z"/><path d="M12 15.5c-4.2-.4-7-3-8-7 4.2 0 7 2.6 8 7zm0 0c4.2-.4 7-3 8-7-4.2 0-7 2.6-8 7z"/><path d="M5 19.5h14" stroke-linecap="round"/></svg>',
    camera: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/></svg>',
    leaf: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19 13 11"/></svg>'
  };
  $("#practices").innerHTML = D.practices.map(function (p) {
    return "<li>" + (icons[p.icon] || icons.leaf) + "<h3>" + esc(p.name) + "</h3><p>" + esc(p.desc) + "</p>" + (p.note ? '<span class="note">' + esc(p.note) + "</span>" : "") + "</li>";
  }).join("");

  var ranges = { w1: [1, 7], w2: [8, 14], w3: [15, 21], w4: [22, 30] };
  var groupOrder = ["w1", "w2", "w3", "w4"];
  var groupLabel = { w1: "Tuần 1", w2: "Tuần 2", w3: "Tuần 3", w4: "Tuần 4" };
  var grQuery = "", listView = false;

  function foldChar(c) { if (c === "đ" || c === "Đ") return "d"; return (c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().charAt(0)) || c; }
  function fold(s) { var o = ""; for (var i = 0; i < s.length; i++) o += foldChar(s[i]); return o; }
  function highlight(text, q) {
    if (!q) return esc(text);
    var f = fold(text), out = "", from = 0, idx;
    while ((idx = f.indexOf(q, from)) !== -1) { out += esc(text.slice(from, idx)) + "<mark>" + esc(text.slice(idx, idx + q.length)) + "</mark>"; from = idx + q.length; }
    return out + esc(text.slice(from));
  }

  function renderGratitude() {
    var q = fold(grQuery.trim()), totalMatches = 0;
    var html = groupOrder.map(function (gid) {
      var r = ranges[gid];
      var days = D.gratitude30Days.filter(function (d) { return d.day >= r[0] && d.day <= r[1]; });
      var matched = q ? days.filter(function (d) { return fold(d.items.join(" ") + " " + d.date + " " + d.weekday).indexOf(q) !== -1; }) : days;
      totalMatches += matched.length;
      var shown = matched;
      var itemsHtml = shown.length ? shown.map(function (d) {
        return '<li class="petal"><div class="petal-head"><span class="petal-day">Ngày ' + pad(d.day) + '</span><span class="petal-date">' + esc(d.weekday) + "<br>" + esc(d.date) + "</span></div><ul>" +
          d.items.map(function (it) { return "<li>" + highlight(it, q) + "</li>"; }).join("") + "</ul></li>";
      }).join("") : '<li class="empty">Không có ngày nào trong tuần này khớp với tìm kiếm.</li>';
      var countLabel = q ? (matched.length + " trên " + days.length + " ngày khớp") : (days.length + " ngày · " + days.length * 3 + " điều");
      var openNow = !!q && matched.length > 0;
      return '<li class="gr-group"><div class="gr-acc" data-g="' + gid + '" data-open="' + openNow + '">' +
        '<button type="button" class="gr-summary" aria-expanded="' + openNow + '" aria-controls="gr-panel-' + gid + '" id="gr-sum-' + gid + '">' +
          '<span class="gr-g-label">' + groupLabel[gid] + "</span>" +
          '<span class="gr-g-range">Ngày ' + pad(r[0]) + "-" + pad(r[1]) + " · " + esc(days[0].date) + " - " + esc(days[days.length - 1].date) + "</span>" +
          '<span class="gr-g-count">' + countLabel + "</span>" +
          '<span class="gr-chevron" aria-hidden="true">' + chevron + "</span>" +
        "</button>" +
        '<div class="gr-panel" id="gr-panel-' + gid + '" role="region" aria-labelledby="gr-sum-' + gid + '"' + (openNow ? "" : " inert") + '>' +
          '<div class="gr-panel-in"><ol class="petals">' + itemsHtml + "</ol></div>" +
        "</div>" +
      "</div></li>";
    }).join("");
    $("#grGroups").innerHTML = html;
    if (listView) $("#grCount").textContent = q ? (totalMatches + " trên 30 ngày khớp với \u201c" + grQuery.trim() + "\u201d") : "30 ngày · 90 điều biết ơn";
    if (q && totalMatches === 0) {
      $("#grGroups").insertAdjacentHTML("beforeend", '<li class="empty gr-empty">Chưa có điều biết ơn nào khớp với \u201c' + esc(grQuery.trim()) + "\u201d. Thử một từ khác nhé.</li>");
    }
    if (listView && !reduce.matches && window.gsap) {
      gsap.from("#grGroups .gr-group", { opacity: 0, y: 10, duration: 0.5, ease: "expo.out", stagger: 0.04, overwrite: true });
    }
    syncGrToggleLabel();
    refreshScroll();
  }
  function syncGrToggleLabel() {
    var all = $$("#grGroups .gr-acc"), btn = $("#grExpandAll");
    var allOpen = all.length > 0 && all.every(function (c) { return c.getAttribute("data-open") === "true"; });
    btn.textContent = allOpen ? "Thu gọn tất cả" : "Mở tất cả";
    btn.setAttribute("aria-pressed", String(allOpen));
  }
  function setGrOpen(acc, open) {
    acc.setAttribute("data-open", open ? "true" : "false");
    acc.querySelector(".gr-summary").setAttribute("aria-expanded", open ? "true" : "false");
    var panel = acc.querySelector(".gr-panel");
    if (open) panel.removeAttribute("inert"); else panel.setAttribute("inert", "");
  }
  $("#grGroups").addEventListener("click", function (e) {
    var btn = e.target.closest(".gr-summary");
    if (!btn) return;
    var acc = btn.closest(".gr-acc"), open = acc.getAttribute("data-open") === "true";
    setGrOpen(acc, !open);
    syncGrToggleLabel();
    refreshScroll();
  });
  $("#grExpandAll").addEventListener("click", function () {
    var all = $$("#grGroups .gr-acc");
    var allOpen = all.length > 0 && all.every(function (c) { return c.getAttribute("data-open") === "true"; });
    all.forEach(function (c) { setGrOpen(c, !allOpen); });
    syncGrToggleLabel();
    refreshScroll();
  });
  var searchTimer;
  $("#grSearch").addEventListener("input", function (e) { clearTimeout(searchTimer); searchTimer = setTimeout(function () { grQuery = e.target.value; renderGratitude(); syncBloom(true); }, 140); });
  renderGratitude();

  /* ---------------------------------------------------------------
     5b. Đoá sen 30 cánh
     Vòng trong cùng là tuần 1, vòng ngoài cùng là tuần 4. Mỗi cánh một
     ngày; mở cánh nào, cánh đó sáng lên như đèn hoa đăng và một hạt
     trong đài sen được thắp. Hoa tự xoay để cánh vừa mở hướng về thẻ đọc.
     --------------------------------------------------------------- */
  var days30 = D.gratitude30Days;
  var rings = [{ h: 114, w: 54, off: 0 }, { h: 164, w: 78, off: 25.7 }, { h: 213, w: 96, off: 0 }, { h: 262, w: 92, off: 20 }];
  var flower = { rot: 0, day: 0, week: "all", seen: {} };
  var petalAngle = {};
  function wideStack() { return window.matchMedia("(min-width:981px)").matches; }

  (function buildFlower() {
    var out = "", g = groupOrder.map(function (gid, ri) {
      var R = rings[ri], r = ranges[gid], n = r[1] - r[0] + 1, s = "";
      var w = R.w, h = R.h, shape = "M0,0 C" + [w, -h * 0.36, w * 1.02, -h * 0.72, w * 0.3, -h * 0.915].join(" ") + " Q" + [w * 0.1, -h * 0.965, 0, -h].join(" ") +
        " Q" + [-w * 0.1, -h * 0.965, -w * 0.3, -h * 0.915].join(" ") + " C" + [-w * 1.02, -h * 0.72, -w, -h * 0.36, 0, 0].join(" ") + "Z";
      for (var i = 0; i < n; i++) {
        var day = r[0] + i, a = R.off + i * 360 / n, d = days30[day - 1];
        petalAngle[day] = a;
        s += '<g class="gp" role="button" tabindex="-1" aria-pressed="false" data-day="' + day + '" data-g="' + gid + '" aria-label="Ngày ' + day + ", " + esc(d.weekday) + " " + esc(d.date) + '" style="--a:' + a.toFixed(2) + "deg;--d:" + (day * 0.045).toFixed(2) + 's">' +
          '<g class="gp-in"><path class="gp-shape" d="' + shape + '" fill="url(#gr' + (ri + 1) + ')"/><path class="gp-lit" d="' + shape + '" fill="url(#grLit)"/>' +
          '<path class="gp-vein" d="M0,' + (-R.h * 0.5) + " V" + (-R.h + 46) + '"/>' +
          '<g transform="translate(0,' + (-R.h + 31) + ')"><text class="gp-num" text-anchor="middle" dy=".34em">' + day + "</text></g></g></g>";
      }
      return '<g class="ring" style="--depth:' + (4 - ri) + '">' + s + "</g>";
    });
    for (var k = g.length - 1; k >= 0; k--) out += g[k];
    var seeds = "";
    for (var i2 = 0; i2 < 30; i2++) {
      var rr = 6.1 * Math.sqrt(i2 + 0.5), th = i2 * 2.39996;
      seeds += '<circle class="seed" data-seed="' + (i2 + 1) + '" cx="' + (rr * Math.cos(th)).toFixed(1) + '" cy="' + (rr * Math.sin(th)).toFixed(1) + '" r="2.5"/>';
    }
    var veins = "";
    for (var v = 0; v < 18; v++) veins += '<path d="M0,0 L0,-288" transform="rotate(' + v * 20 + ')"/>';
    $("#b30Flower").innerHTML = '<svg class="b30 shut" viewBox="-305 -305 610 610" role="group" aria-label="Đoá sen 30 cánh. Dùng phím mũi tên để đi giữa các ngày, Enter để mở.">' +
      '<g class="b30-pad" aria-hidden="true"><path d="M0,0 L-34,-294 A296,296 0 1,0 34,-294Z" fill="url(#pPad)"/><g class="b30-padv">' + veins + "</g></g>" +
      '<g class="b30-spin">' + out + '<g class="b30-pod" aria-hidden="true"><circle r="41" fill="url(#pPod)"/>' + seeds + "</g></g></svg>";
  })();
  var b30 = $("#b30Flower svg"), b30Card = $("#b30Card");
  var petalEls = {};
  $$(".gp", b30).forEach(function (p) { petalEls[p.getAttribute("data-day")] = p; });

  /* các ngày đang được chọn theo vòng (tuần) và từ khoá */
  function pool() {
    var q = fold(grQuery.trim());
    return days30.filter(function (d) {
      var r = ranges[flower.week];
      return (!r || (d.day >= r[0] && d.day <= r[1])) && (!q || fold(d.items.join(" ") + " " + d.date + " " + d.weekday).indexOf(q) !== -1);
    }).map(function (d) { return d.day; });
  }
  function setTabStop(day) { Object.keys(petalEls).forEach(function (k) { petalEls[k].setAttribute("tabindex", +k === day ? "0" : "-1"); }); }
  function turnTo(day, extra) {
    var want = (wideStack() ? 90 : 180) - petalAngle[day], delta = ((want - flower.rot) % 360 + 540) % 360 - 180;
    flower.rot += delta + (extra || 0);
    b30.style.setProperty("--turn", extra ? "2.6s" : "1.3s");
    b30.style.setProperty("--rot", flower.rot.toFixed(2) + "deg");
  }
  var petalGlyph = '<svg viewBox="-12 -26 24 28" aria-hidden="true"><path d="M0,0 C11,-9 9,-20 0,-25 C-9,-20 -11,-9 0,0Z" fill="url(#pMid)"/></svg>';
  function restCard(title, text) {
    b30Card.className = "b30-card rest";
    b30Card.innerHTML = '<p class="b30-hint">' + title + "</p><p>" + text + "</p>";
  }
  function showRest() {
    restCard("Chạm vào một cánh hoa", "Mỗi cánh là một ngày, mở ra ba điều biết ơn. Mỗi vòng là một tuần: hoa nở từ trong ra ngoài, từ ngày 1 đến ngày 30.");
  }
  function updateBloomCount() {
    if (listView) return;
    var q = grQuery.trim(), n = Object.keys(flower.seen).length;
    $("#grCount").textContent = q ? pool().length + " ngày khớp với \u201c" + q + "\u201d" : (n === 30 ? "Cả 30 cánh đã sáng" : n ? "Đã thắp " + n + " trên 30 cánh" : "");
  }
  function openDay(day, opt) {
    opt = opt || {};
    var d = days30[day - 1], q = fold(grQuery.trim()), p = petalEls[day];
    flower.day = day;
    Object.keys(petalEls).forEach(function (k) {
      petalEls[k].classList.toggle("sel", +k === day);
      petalEls[k].setAttribute("aria-pressed", String(+k === day));
    });
    setTabStop(day);
    turnTo(day, opt.spin);
    var show = function () {
      if (flower.day !== day) return;
      p.classList.add("lit");
      $('.seed[data-seed="' + day + '"]', b30).classList.add("lit");
      var first = !flower.seen[day]; flower.seen[day] = 1;
      b30Card.className = "b30-card"; void b30Card.offsetWidth;
      b30Card.className = "b30-card open";
      b30Card.innerHTML = '<header><h3>Ngày ' + pad(day) + "</h3><p>" + esc(d.weekday) + "<br>" + esc(d.date) + "</p></header><ol>" +
        d.items.map(function (it, i) { return '<li style="--n:' + i + '">' + petalGlyph + "<span>" + highlight(it, q) + "</span></li>"; }).join("") + "</ol>";
      updateBloomCount();
      var r = p.querySelector(".gp-num").getBoundingClientRect();
      if (!opt.quiet) ambient.burst(r.left + r.width / 2, r.top + r.height / 2, 7);
      if (first && Object.keys(flower.seen).length === 30) {
        b30.classList.add("full");
        var c = b30.getBoundingClientRect();
        for (var i = 0; i < 5; i++) setTimeout(function () { ambient.burst(c.left + c.width / 2, c.top + c.height / 2, 28); }, i * 260);
      }
      if (!wideStack() && !opt.quiet) {
        var cr = b30Card.getBoundingClientRect();
        if (cr.bottom > innerHeight) window.scrollBy({ top: Math.min(cr.bottom - innerHeight + 24, cr.top - 90), behavior: reduce.matches ? "auto" : "smooth" });
      }
    };
    clearTimeout(openDay.t);
    if (opt.spin && !reduce.matches) openDay.t = setTimeout(show, 2100); else show();
  }
  /* làm mờ các cánh ngoài vùng chọn; khi tìm kiếm thì mở luôn ngày khớp đầu tiên */
  function syncBloom(fromSearch) {
    var list = pool(), filtered = !!grQuery.trim() || flower.week !== "all";
    Object.keys(petalEls).forEach(function (k) {
      var hit = list.indexOf(+k) !== -1;
      petalEls[k].classList.toggle("dim", filtered && !hit);
      petalEls[k].classList.toggle("hit", filtered && hit);
    });
    ["#b30Prev", "#b30Next", "#b30Wind"].forEach(function (s) { $(s).disabled = !list.length; });
    updateBloomCount();
    if (!list.length) {
      clearTimeout(openDay.t); flower.day = 0;
      $$(".gp.sel", b30).forEach(function (p) { p.classList.remove("sel"); p.setAttribute("aria-pressed", "false"); });
      restCard("Chưa có cánh nào khớp", "Thử một từ khác nhé.");
      return;
    }
    if (fromSearch && grQuery.trim() && !listView) openDay(list.indexOf(flower.day) !== -1 ? flower.day : list[0], { quiet: true });
    else if (flower.day && (fromSearch || list.indexOf(flower.day) !== -1)) openDay(flower.day, { quiet: true });
    else if (!flower.day) { showRest(); setTabStop(list[0]); }
    else setTabStop(list[0]);
  }
  function step(dir) {
    var list = pool(), i = list.indexOf(flower.day);
    if (!list.length) return;
    openDay(i === -1 ? (dir > 0 ? list[0] : list[list.length - 1]) : list[(i + dir + list.length) % list.length]);
  }
  $("#b30Prev").addEventListener("click", function () { step(-1); });
  $("#b30Next").addEventListener("click", function () { step(1); });
  $("#b30Wind").addEventListener("click", function () {
    var list = pool().filter(function (d) { return d !== flower.day; });
    var fresh = list.filter(function (d) { return !flower.seen[d]; });
    if (fresh.length) list = fresh;
    if (list.length) openDay(list[Math.floor(Math.random() * list.length)], { spin: 360 });
  });
  b30.addEventListener("click", function (e) { var p = e.target.closest(".gp"); if (p) openDay(+p.getAttribute("data-day")); });
  b30.addEventListener("keydown", function (e) {
    var p = e.target.closest(".gp");
    if (!p) return;
    var day = +p.getAttribute("data-day"), to = { ArrowRight: day + 1, ArrowLeft: day - 1, ArrowUp: day + 7, ArrowDown: day - 7, Home: 1, End: 30 }[e.key];
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDay(day); return; }
    if (to === undefined) return;
    e.preventDefault();
    to = clamp(to, 1, 30); setTabStop(to); petalEls[to].focus({ preventScroll: true });
  });
  if (finePointer) $("#b30Flower").addEventListener("pointermove", function (e) {   /* các vòng cánh lệch nhẹ theo con trỏ, tạo chiều sâu */
    var r = b30.getBoundingClientRect();
    b30.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    b30.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });
  $("#grWeeks").innerHTML = [["all", "Cả đoá"]].concat(groupOrder.map(function (g) { return [g, groupLabel[g]]; })).map(function (x) {
    return '<button type="button" data-g="' + x[0] + '" aria-pressed="' + (x[0] === "all") + '">' + x[1] + "</button>";
  }).join("");
  $("#grWeeks").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    flower.week = b.getAttribute("data-g");
    $$("#grWeeks button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    syncBloom(false);
  });
  $("#grView").addEventListener("click", function () {
    listView = !listView;
    $("#grView").textContent = listView ? "Xem dạng đoá sen" : "Xem dạng danh sách";
    $("#bloom30").hidden = listView; $("#grWeeks").hidden = listView;
    $("#grGroups").hidden = !listView; $("#grExpandAll").hidden = !listView;
    if (listView) renderGratitude(); else syncBloom(true);
    refreshScroll();
  });
  syncBloom(false);
  onceVisible($("#b30Flower"), 0.3, function () { b30.classList.remove("shut"); setTimeout(function () { b30.classList.add("born"); }, 2400); });

  /* ---------------------------------------------------------------
     5c. Final Pitch: 11 hoa đăng, 11 bài reflection gập mở
     --------------------------------------------------------------- */
  var P = D.finalPitch, pitchOn = !!(P && P.show && P.pitches && P.pitches.length), pitchLamps = null, pitchRead = {};
  var plus = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/><path class="pv" d="M12 5v14"/></svg>';
  function pitchItem(i) { return document.getElementById("pitch-" + (i + 1)); }
  function setPitchOpen(li, open) {
    var i = +li.getAttribute("data-i");
    li.setAttribute("data-open", String(open));
    li.querySelector(".pi-sum").setAttribute("aria-expanded", String(open));
    var panel = li.querySelector(".pi-panel");
    if (open) panel.removeAttribute("inert"); else panel.setAttribute("inert", "");
    if (open) { pitchRead[i] = 1; $$("#lamps button")[i].classList.add("read"); if (pitchLamps) pitchLamps(i); }
    if (open) { if (location.hash !== "#pitch-" + (i + 1)) history.replaceState(null, "", "#pitch-" + (i + 1)); }
    else if (location.hash === "#pitch-" + (i + 1)) history.replaceState(null, "", location.pathname + location.search);
  }
  function syncPitch() {
    var all = $$("#pitchList .pi"), btn = $("#pitchAll"), n = Object.keys(pitchRead).length;
    var allOpen = all.every(function (c) { return c.getAttribute("data-open") === "true"; });
    btn.textContent = allOpen ? "Thu gọn tất cả" : "Mở tất cả";
    btn.setAttribute("aria-pressed", String(allOpen));
    $("#pitchCount").textContent = n === all.length ? "Cả " + n + " hoa đăng đã sáng" : n ? "Đã thắp " + n + " trên " + all.length + " hoa đăng" : all.length + " nhóm · " + all.length + " dự án";
    refreshScroll();
  }
  function goPitch(i) {
    var li = pitchOn && pitchItem(i);
    if (!li) return;
    setPitchOpen(li, true); syncPitch();
    setTimeout(function () { li.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" }); }, 30);
  }
  (function buildPitch() {
    if (!pitchOn) {
      $("#final-pitch").remove();
      $('#navLinks a[href="#final-pitch"]').parentNode.remove();
      return;
    }
    var n = P.pitches.length;
    $("#pitchTitle").textContent = P.title;
    $("#pitchHeading").textContent = P.heading;
    $("#pitchIntro").textContent = P.intro;
    $("#lamps").innerHTML = P.pitches.map(function (p, i) {
      return '<li><button type="button" data-i="' + i + '" style="--ac:' + p.accent + '" aria-label="' + esc(p.group + ": " + p.title) + '"><b>' + esc(p.group) + "</b></button></li>";
    }).join("");
    $("#pitchList").innerHTML = P.pitches.map(function (p, i) {
      var next = P.pitches[i + 1], id = i + 1;
      return '<li class="pi" id="pitch-' + id + '" data-i="' + i + '" data-open="false" style="--ac:' + p.accent + '">' +
        '<h3><button type="button" class="pi-sum" id="pi-sum-' + id + '" aria-expanded="false" aria-controls="pi-panel-' + id + '">' +
          '<span class="pi-group">' + esc(p.group) + '</span><span class="sr-only">: </span><span class="pi-title">' + esc(p.title) + '</span><span class="pi-go" aria-hidden="true">' + plus + "</span></button></h3>" +
        '<div class="pi-panel" id="pi-panel-' + id + '" role="region" aria-labelledby="pi-sum-' + id + '" inert><div class="pi-in">' +
          '<article class="pi-sheet prose" data-group>' + blocks(p.blocks) +
          '<p class="pi-foot"><button type="button" class="pi-close">Thu gọn</button>' + (next ? '<button type="button" class="pi-next">' + esc(next.group) + " · " + esc(next.title) + " →</button>" : "") + "</p></article></div></div></li>";
    }).join("");
    $("#lamps").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) goPitch(+b.getAttribute("data-i")); });
    $("#pitchList").addEventListener("click", function (e) {
      var li = e.target.closest(".pi"); if (!li) return;
      var i = +li.getAttribute("data-i");
      if (e.target.closest(".pi-sum")) { setPitchOpen(li, li.getAttribute("data-open") !== "true"); hidePeek(); syncPitch(); }
      else if (e.target.closest(".pi-close")) {
        setPitchOpen(li, false); syncPitch(); li.querySelector(".pi-sum").focus({ preventScroll: true });
        li.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "nearest" });
      }
      else if (e.target.closest(".pi-next")) { setPitchOpen(li, false); goPitch(i + 1); pitchItem(i + 1).querySelector(".pi-sum").focus({ preventScroll: true }); }
    });
    $("#pitchAll").addEventListener("click", function () {
      var open = this.getAttribute("aria-pressed") !== "true";
      $$("#pitchList .pi").forEach(function (li) { setPitchOpen(li, open); });
      history.replaceState(null, "", location.pathname + location.search);
      syncPitch();
    });
    /* rê chuột qua tên dự án: ảnh sản phẩm hé ra theo con trỏ */
    var peek = $("#peek"), px = 0, py = 0, tx = 0, ty = 0, raf = 0;
    function follow() { px += (tx - px) * 0.16; py += (ty - py) * 0.16; peek.style.transform = "translate(" + px.toFixed(1) + "px," + py.toFixed(1) + "px)"; raf = peek.classList.contains("on") ? requestAnimationFrame(follow) : 0; }
    function hidePeek() { peek.classList.remove("on"); }
    if (finePointer && !reduce.matches) {
      peek.innerHTML = P.pitches.map(function (p) { var f = p.blocks.filter(function (b) { return b.figs; })[0].figs[0]; return '<img data-src="' + esc(f.img) + '" width="' + f.w + '" height="' + f.h + '" alt="" decoding="async">'; }).join("");
      $("#pitchList").addEventListener("pointermove", function (e) {
        var s = e.target.closest(".pi-sum"), li = s && s.closest(".pi");
        if (!li || li.getAttribute("data-open") === "true") { hidePeek(); return; }
        var i = +li.getAttribute("data-i"), im = peek.children[i];
        if (!im.src) im.src = im.getAttribute("data-src");
        $$("img", peek).forEach(function (x, k) { x.classList.toggle("on", k === i); });
        tx = Math.min(e.clientX + 36, innerWidth - 400); ty = clamp(e.clientY - 130, 90, innerHeight - 280);
        if (!peek.classList.contains("on")) { px = tx; py = ty; peek.classList.add("on"); }
        if (!raf) raf = requestAnimationFrame(follow);
      });
      $("#pitchList").addEventListener("pointerleave", hidePeek);
      window.addEventListener("scroll", hidePeek, { passive: true });
    }
    syncPitch();
  })();

  /* ---------------------------------------------------------------
     6. Bài tổng kết — bốn phần, mỗi phần một mục gập mở
     --------------------------------------------------------------- */
  var F = D.finalReflection;
  $("#finalKicker").textContent = F.kicker;
  $("#finalTitle").textContent = F.title;
  $("#toc").innerHTML = F.sections.map(function (s) { return '<li><a href="#' + s.id + '" data-toc="' + s.id + '"><span>' + s.roman + ".</span>" + esc(s.title) + "</a></li>"; }).join("");

  var frDesc = {
    "dau-an": "Những khoảnh khắc đọng lại qua 15 tuần, từ lớp học đến Final Pitch và buổi toạ đàm.",
    "du-vi": "Cảm giác đọng lại sau cùng và những chuyển biến trong cách em nhìn nhận cảm xúc.",
    "ke-hoach": "Những điều cụ thể em sẽ tiếp tục thực hành sau khi môn học khép lại.",
    "loi-cam-on": "Lời cảm ơn gửi đến cô, lớp học và Nhóm 1."
  };
  $("#essay").innerHTML = '<p class="intro">' + F.intro + "</p>" + F.sections.map(function (s) {
    var body = s.id === "loi-cam-on"
      ? '<div class="thanks">' + D.acknowledgments.map(function (a) { return '<div class="thank"><h3>' + esc(a.to) + "</h3>" + a.text.map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>"; }).join("") + "</div>"
      : blocks(s.blocks);
    return '<div class="fr-sec" id="' + s.id + '" data-open="false">' +
      '<button type="button" class="fr-summary" aria-expanded="false" aria-controls="fr-panel-' + s.id + '" id="fr-sum-' + s.id + '">' +
        '<span class="fr-head"><h2><span class="rn">' + s.roman + ".</span>" + esc(s.title) + "</h2>" +
        (frDesc[s.id] ? '<p class="fr-desc">' + frDesc[s.id] + "</p>" : "") + "</span>" +
        '<span class="fr-chevron" aria-hidden="true">' + chevron + "</span>" +
      "</button>" +
      '<div class="fr-panel" id="fr-panel-' + s.id + '" role="region" aria-labelledby="fr-sum-' + s.id + '" inert>' +
        '<div class="fr-panel-in"><div class="fr-prose prose" data-group>' + body + "</div></div>" +
      "</div>" +
    "</div>";
  }).join("");

  /* Đoá sen nhỏ ở mục lục: mỗi phần đã mở đọc, hoa nở thêm một nấc */
  $("#tocLotus").innerHTML = lotusImg(0, true);
  var tocLotus = $("#tocLotus img"), frRead = {};
  function setFrOpen(sec, open) {
    if (open && !frRead[sec.id]) {
      frRead[sec.id] = 1;
      growLotus(tocLotus, Object.keys(frRead).length / F.sections.length, 1100);
    }
    sec.setAttribute("data-open", open ? "true" : "false");
    sec.querySelector(".fr-summary").setAttribute("aria-expanded", open ? "true" : "false");
    var panel = sec.querySelector(".fr-panel");
    if (open) panel.removeAttribute("inert"); else panel.setAttribute("inert", "");
  }
  function openFrSection(id, scroll) {
    var sec = document.getElementById(id);
    if (!sec || !sec.classList.contains("fr-sec")) return;
    setFrOpen(sec, true);
    if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
    if (scroll) setTimeout(function () { sec.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" }); }, 30);
    refreshScroll();
  }
  $("#toc").addEventListener("click", function (e) {
    var a = e.target.closest("a[data-toc]");
    if (!a) return;
    e.preventDefault();
    openFrSection(a.getAttribute("data-toc"), true);
  });
  $("#essay").addEventListener("click", function (e) {
    var btn = e.target.closest(".fr-summary");
    if (!btn) return;
    var sec = btn.closest(".fr-sec"), open = sec.getAttribute("data-open") === "true";
    setFrOpen(sec, !open);
    if (!open && location.hash !== "#" + sec.id) history.replaceState(null, "", "#" + sec.id);
    refreshScroll();
  });

  $("#footLotus").innerHTML = lotusImg(1, true);
  $("#footClosing").textContent = D.footer.closing;
  $("#footSign").textContent = D.footer.signoff + " · " + m.author;
  $("#footMeta1").textContent = m.courseName + " · " + m.classCode + " · Giảng viên " + m.lecturer;
  $("#footMeta2").textContent = m.school + " · " + m.place + ", " + m.date;

  /* mục lục toàn trang: cuối trang trên màn hình, trang đầu trong bản in */
  var tocCols = [
    ["#hanh-trinh", "Hành trình 10 tuần", D.weeks.map(function (w) { return ["#tuan-" + w.num, "Tuần " + w.num, w.title]; })],
    ["#final-pitch", "Final Pitch", pitchOn ? P.pitches.map(function (p, i) { return ["#pitch-" + (i + 1), p.group, p.title]; }) : []],
    ["#final", "Final Reflection", F.sections.map(function (s) { return ["#" + s.id, s.roman, s.title]; })],
    ["#biet-on", "30 ngày biết ơn", groupOrder.map(function (g) { return ["#biet-on", groupLabel[g], "Ngày " + pad(ranges[g][0]) + "-" + pad(ranges[g][1]), g]; })]
  ].filter(function (c) { return c[2].length; });
  function tocHTML(order) {
    return order.map(function (k) { return tocCols.filter(function (c) { return c[0] === k; })[0]; }).filter(Boolean).map(function (c) {
      return '<div><p class="st-h"><a href="' + c[0] + '">' + c[1] + "</a></p><ol>" + c[2].map(function (x) { return '<li><a href="' + x[0] + '"' + (x[3] ? ' data-gw="' + x[3] + '"' : "") + "><span>" + esc(x[1]) + "</span> " + esc(x[2]) + "</a></li>"; }).join("") + "</ol></div>";
    }).join("");
  }
  $("#siteToc").innerHTML = '<h2>Mục lục</h2><div class="st-cols">' + tocHTML(["#hanh-trinh", "#final-pitch", "#final", "#biet-on"]) + "</div>";
  $("#printToc").innerHTML = '<div class="wrap"><h2>Mục lục</h2><div class="st-cols">' + tocHTML(["#hanh-trinh", "#biet-on", "#final-pitch", "#final"]) + "</div></div>";
  $("#siteToc").addEventListener("click", function (e) {
    var a = e.target.closest("a"); if (!a) return;
    var g = a.getAttribute("data-gw");
    if (g) { if (listView) $("#grView").click(); $('#grWeeks button[data-g="' + g + '"]').click(); }
    else if (a.getAttribute("href") === location.hash) { e.preventDefault(); fromHash(); }
  });

  /* in / lưu PDF: tải đủ mọi ảnh trước khi mở hộp thoại in */
  function loadAllImages() {
    return Promise.all($$("main img").map(function (im) { im.loading = "eager"; return im.decode ? im.decode().catch(function () {}) : null; }));
  }
  $("#printBtn").addEventListener("click", function () {
    var btn = this, label = btn.textContent;
    btn.disabled = true; btn.textContent = "Đang chuẩn bị bản in…";
    Promise.race([loadAllImages(), new Promise(function (ok) { setTimeout(ok, 12000); })]).then(function () { btn.disabled = false; btn.textContent = label; window.print(); });
  });
  window.addEventListener("beforeprint", loadAllImages);

  /* xem ảnh lớn */
  (function () {
    var box = $("#lightbox"), img = $("#lbImg"), cap = $("#lbCap"), list = [], at = 0, opener = null;
    function show(i) {
      at = (i + list.length) % list.length; var b = list[at], im = b.querySelector("img");
      img.src = im.getAttribute("src"); img.alt = im.alt; if (im.getAttribute("width")) { img.width = im.getAttribute("width"); img.height = im.getAttribute("height"); } else { img.removeAttribute("width"); img.removeAttribute("height"); }
      cap.innerHTML = b.getAttribute("data-cap"); $("#lbCount").textContent = (at + 1) + " / " + list.length;
      img.classList.remove("in"); void img.offsetWidth; img.classList.add("in");
      box.classList.toggle("single", list.length < 2);
    }
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".zoom"); if (!b) return;
      opener = b; list = $$(".zoom", b.closest("[data-group]") || b.closest("figure")); box.showModal(); lockScroll(true); show(list.indexOf(b));
    });
    $("#lbPrev").addEventListener("click", function () { show(at - 1); });
    $("#lbNext").addEventListener("click", function () { show(at + 1); });
    $("#lbClose").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box || e.target.tagName === "FIGURE") box.close(); });
    box.addEventListener("keydown", function (e) { if (list.length < 2) return; if (e.key === "ArrowRight") show(at + 1); if (e.key === "ArrowLeft") show(at - 1); });
    box.addEventListener("close", function () { lockScroll(false); if (opener) opener.focus({ preventScroll: true }); });
    var sx = 0; box.addEventListener("pointerdown", function (e) { sx = e.clientX; });
    box.addEventListener("pointerup", function (e) { var d = e.clientX - sx; if (e.pointerType !== "mouse" && list.length > 1 && Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); });
  })();

  /* bản in đầy đủ 10 tuần (độc lập với accordion trên màn hình) */
  $("#printWeeks").innerHTML = '<div class="wrap"><h2 class="h2">Phần 1 · Hành trình 10 tuần</h2>' + D.weeks.map(function (w) {
    var rv = w.review;
    return '<div class="pw prose"><h3>Tuần ' + w.num + ": " + esc(w.title) + '</h3><p class="theme">' + esc(w.theme) + "</p>" +
      "<h5>Chiêm nghiệm lý thuyết &amp; trải nghiệm cá nhân</h5>" + blocks(w.reflection) +
      "<h5>Cảm nhận Book/Film Review</h5>" + (rv ? "<p><strong>" + esc(rv.works.map(function (x) { return x.title + " (" + x.by + ")"; }).join("; ")) + "</strong>" + (rv.group ? " · " + esc(rv.group) : "") + "</p>" + blocks(rv.paragraphs) : "<p>Tuần này chưa có phần review.</p>") +
      "<h5>Câu nói đọng lại</h5>" + (w.quotes || []).map(function (q) { return "<blockquote>" + esc(q.text) + (q.cite ? "<cite>" + esc(q.cite) + "</cite>" : "") + "</blockquote>"; }).join("") + "</div>";
  }).join("") + "</div>";

  /* ---------------------------------------------------------------
     7. Canvas không khí: cánh hoa, bụi nắng, gợn nước
     --------------------------------------------------------------- */
  var ambient = (function () {
    var cv = $("#ambient"), ctx = cv.getContext("2d");
    var fx = $("#fx"), base = ctx, top = fx.getContext("2d"), fxDirty = false;   /* cánh hoa tung khi bấm nằm trên nội dung, phần còn lại nằm dưới */
    var W = 0, H = 0, dpr = 1, petals = [], sparks = [], ripples = [], flecks = [], raf = 0, last = 0;
    var palettes = {
      dawn:    { petal: [236, 160, 180], petalA: 0.5,  spark: [242, 214, 150], sparkA: 0.55, ring: [45, 104, 105],  ringA: 0.22, rise: 0 },
      pond:    { petal: [250, 196, 210], petalA: 0.78, spark: [214, 240, 232], sparkA: 0.5,  ring: [214, 240, 232], ringA: 0.28, rise: 0 },
      lantern: { petal: [255, 206, 216], petalA: 0.75, spark: [246, 212, 140], sparkA: 0.8,  ring: [246, 212, 140], ringA: 0.26, rise: 1 },
      sun:     { petal: [240, 170, 160], petalA: 0.45, spark: [255, 238, 214], sparkA: 0.7,  ring: [162, 72, 107],  ringA: 0.18, rise: 0 }
    };
    var cur = JSON.parse(JSON.stringify(palettes.dawn)), target = palettes.dawn;
    function lerpArr(a, b, t) { for (var i = 0; i < 3; i++) a[i] += (b[i] - a[i]) * t; }
    function rgba(c, a) { return "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + a.toFixed(3) + ")"; }
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fx.width = W * dpr; fx.height = H * dpr; top.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      var np = W < 700 ? 4 : 8, ns = W < 700 ? 9 : 16;
      petals = []; sparks = [];
      for (var i = 0; i < np; i++) petals.push(newPetal(true));
      for (var j = 0; j < ns; j++) sparks.push({ x: Math.random() * W, y: Math.random() * H, r: 0.6 + Math.random() * 1.8, ph: Math.random() * 6.28, sp: 0.4 + Math.random() * 1.2, vy: -(0.05 + Math.random() * 0.25) });
    }
    function newPetal(anywhere) {
      return { x: Math.random() * W, y: anywhere ? Math.random() * H : -20, s: 5 + Math.random() * 9, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.02,
        vx: 0.12 + Math.random() * 0.3, vy: 0.18 + Math.random() * 0.35, ph: Math.random() * 6.28, z: 0.5 + Math.random() * 0.5 };
    }
    function drawPetal(p, t) {
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(t * 0.0012 + p.ph)));
      var s = p.s;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.9, -s * 0.5, s * 0.6, s * 0.7, 0, s);
      ctx.bezierCurveTo(-s * 0.6, s * 0.7, -s * 0.9, -s * 0.5, 0, -s);
      var g = ctx.createLinearGradient(0, -s, 0, s);
      g.addColorStop(0, rgba(cur.petal, cur.petalA * p.z));
      g.addColorStop(1, rgba([255, 244, 240], cur.petalA * 0.6 * p.z));
      ctx.fillStyle = g; ctx.fill();
      ctx.restore();
    }
    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (api.paused || document.hidden) return;
      var dt = Math.min(48, t - (last || t)); last = t;
      var k = Math.min(1, dt / 600);
      lerpArr(cur.petal, target.petal, k); lerpArr(cur.spark, target.spark, k); lerpArr(cur.ring, target.ring, k);
      cur.petalA += (target.petalA - cur.petalA) * k; cur.sparkA += (target.sparkA - cur.sparkA) * k; cur.ringA += (target.ringA - cur.ringA) * k; cur.rise += (target.rise - cur.rise) * k;
      ctx.clearRect(0, 0, W, H);
      var f = dt / 16.7;
      for (var j = 0; j < sparks.length; j++) {
        var s = sparks[j];
        s.y += s.vy * f * (0.4 + cur.rise * 2.2);
        if (s.y < -10) { s.y = H + 10; s.x = Math.random() * W; }
        var tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.001 * s.sp + s.ph));
        var rr = s.r * (1 + cur.rise * 0.7);
        var g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, rr * 4);
        g.addColorStop(0, rgba(cur.spark, cur.sparkA * tw)); g.addColorStop(1, rgba(cur.spark, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, rr * 4, 0, 6.283); ctx.fill();
      }
      for (var i = 0; i < petals.length; i++) {
        var p = petals[i];
        p.ph += 0.01 * f;
        p.x += (p.vx + Math.sin(p.ph) * 0.35) * f * p.z; p.y += p.vy * f * p.z; p.rot += p.vr * f;
        if (p.y > H + 30 || p.x > W + 30) { var n = newPetal(false); n.x = Math.random() * W * 0.9 - 40; petals[i] = n; }
        drawPetal(p, t);
      }
      if (fxDirty) top.clearRect(0, 0, W, H);
      fxDirty = flecks.length > 0; ctx = top;
      for (var b = flecks.length - 1; b >= 0; b--) {
        var c = flecks[b];
        c.life -= dt / c.ttl;
        if (c.life <= 0) { flecks.splice(b, 1); continue; }
        c.vx *= Math.pow(0.96, f); c.vy = c.vy * Math.pow(0.96, f) + 0.018 * f;
        c.x += (c.vx + Math.sin(c.ph + t * 0.003) * 0.3) * f; c.y += c.vy * f; c.rot += c.vr * f;
        ctx.globalAlpha = Math.min(1, c.life * 1.8); drawPetal(c, t); ctx.globalAlpha = 1;
      }
      ctx = base;
      for (var r = ripples.length - 1; r >= 0; r--) {
        var q = ripples[r];
        q.r += 0.9 * f; q.a -= 0.008 * f;
        if (q.a <= 0) { ripples.splice(r, 1); continue; }
        ctx.strokeStyle = rgba(cur.ring, cur.ringA * q.a * 2.2); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(q.x, q.y, q.r, q.r * 0.34, 0, 0, 6.283); ctx.stroke();
        if (q.r > 14) { ctx.beginPath(); ctx.ellipse(q.x, q.y, q.r * 0.6, q.r * 0.2, 0, 0, 6.283); ctx.stroke(); }
      }
    }
    var lastRip = { x: 0, y: 0, t: 0 };
    function onMove(e) {
      if (api.paused) return;
      var now = performance.now(), dx = e.clientX - lastRip.x, dy = e.clientY - lastRip.y;
      if (now - lastRip.t < 120 || dx * dx + dy * dy < 900) return;
      lastRip = { x: e.clientX, y: e.clientY, t: now };
      if (ripples.length > 14) ripples.shift();
      ripples.push({ x: e.clientX, y: e.clientY, r: 2, a: 0.5 });
    }
    var api = {
      paused: false,
      /* tung n cánh hoa từ điểm (x, y) trên màn hình */
      burst: function (x, y, n) {
        if (reduce.matches) return;
        for (var i = 0; i < n && flecks.length < 160; i++) {
          var a = Math.random() * 6.28, v = 1 + Math.random() * 3.4;
          flecks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.2, s: 4 + Math.random() * 7, rot: a, vr: (Math.random() - 0.5) * 0.1, ph: a, z: 1, life: 1, ttl: 1600 + Math.random() * 1400 });
        }
        ripples.push({ x: x, y: y, r: 4, a: 0.7 });
      },
      setAct: function (name) { if (palettes[name]) target = palettes[name]; },
      start: function () {
        size(); seed();
        window.addEventListener("resize", function () { size(); seed(); }, { passive: true });
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerdown", function (e) { lastRip.t = 0; onMove(e); }, { passive: true });
        raf = requestAnimationFrame(frame);
      },
      stop: function () { cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); top.clearRect(0, 0, W, H); }
    };
    return api;
  })();
  if (!reduce.matches) ambient.start();
  reduce.addEventListener && reduce.addEventListener("change", function (e) { if (e.matches) ambient.stop(); else ambient.start(); });

  /* ---------------------------------------------------------------
     8. Nav, tiến độ đọc, mục lục
     --------------------------------------------------------------- */
  var nav = $("#nav"), bar = $("#progress"), ticking = false, heroDive = 0;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var st = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? st / max : 0).toFixed(4) + ")";
      nav.classList.toggle("solid", st > 24);
      var probe = document.elementFromPoint(innerWidth / 2, (nav.offsetHeight || 64) + 4);
      var act = probe && probe.closest ? probe.closest("[data-act]") : null;
      var dark = !!act && (act.getAttribute("data-act") === "pond" || act.getAttribute("data-act") === "lantern" || (act.id === "top" && heroDive > 0.93) || (act.id === "final" && act.getBoundingClientRect().top > -innerHeight * 0.22));
      nav.classList.toggle("dark", dark && !nav.classList.contains("open"));
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", function () {
    var open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    onScroll();
  });
  $$("#navLinks a, #brand").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-label", "Mở menu"); });
  });

  if ("IntersectionObserver" in window) {
    var navMap = { "hanh-trinh": 1, "biet-on": 1, "final-pitch": 1, "final": 1, "khong-gian": 1 };
    var secIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) $$("#navLinks a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(navMap).forEach(function (id) { var s = document.getElementById(id); if (s) secIO.observe(s); });
    var tocIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) $$("#toc a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-toc") === e.target.id); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $$(".fr-sec").forEach(function (s) { tocIO.observe(s); });
    var actIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) ambient.setAct(e.target.getAttribute("data-act")); });
    }, { rootMargin: "-50% 0px -50% 0px" });
    $$("[data-act]").forEach(function (s) { actIO.observe(s); });
  }

  if (finePointer) $$(".btn").forEach(function (b) {
    b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); b.style.setProperty("--mx", (e.clientX - r.left) + "px"); b.style.setProperty("--my", (e.clientY - r.top) + "px"); });
  });

  /* ---------------------------------------------------------------
     9. Dừng lại & thở (4 · 4 · 6)
     --------------------------------------------------------------- */
  var sanct = $("#breath"), bPhase = $("#bPhase"), bCount = $("#bCount"), bCycles = $("#bCycles"), bLotusHost = $("#bLotus");
  var breathScene = null, breathB = 0.12, breathFrom = 0.12, breathTo = 0.12, breathDur = 1, breathT = 0;
  function breathe(to, sec) { breathFrom = breathB; breathTo = to; breathDur = sec; breathT = 0; if (!breathScene) growLotus($("img", bLotusHost), to, sec * 1000); }
  function breathStart() {
    if (!breathScene && window.HoSen && !reduce.matches) {
      breathScene = HoSen.create($("#bScene"), { palette: "dawn", transparent: true, eye: [0, 1.5, 5], at: [0, 0.32, 0], fov: 0.42, flowers: [{ x: 0, y: 0, z: 0, s: 1 }] });
      if (breathScene) breathScene.onTick(function (dt, S) { breathT = Math.min(1, breathT + dt / breathDur); var k = breathT; k = k * k * (3 - 2 * k); breathB = breathFrom + (breathTo - breathFrom) * k; S.bloom = breathB; });
    }
    sanct.classList.toggle("no-gl", !breathScene);
    if (breathScene) breathScene.start(); else if (!bLotusHost.firstChild) bLotusHost.innerHTML = lotusImg(0.12);
  }
  var steps = [{ t: "Hít vào", s: 4, cls: "inhale" }, { t: "Giữ", s: 4, cls: "hold" }, { t: "Thở ra", s: 6, cls: "exhale" }];
  var bTimers = [], cycles = 0, breathOpener = null;
  var lockCount = 0;
  function lockScroll(on) {
    lockCount = Math.max(0, lockCount + (on ? 1 : -1));
    document.body.classList.toggle("locked", lockCount > 0);
    ambient.paused = lockCount > 0;
  }
  function clearB() { bTimers.forEach(function (x) { clearTimeout(x); clearInterval(x); }); bTimers = []; }
  function runStep(i) {
    var st = steps[i];
    sanct.classList.remove("inhale", "hold", "exhale");
    void sanct.offsetWidth;
    sanct.classList.add(st.cls);
    if (st.cls === "inhale") breathe(1, st.s);
    if (st.cls === "exhale") breathe(0.12, st.s);
    $$(".b-steps li", sanct).forEach(function (li) { li.classList.toggle("on", +li.getAttribute("data-step") === i); });
    bPhase.textContent = st.t;
    var left = st.s; bCount.textContent = left + " giây";
    var iv = setInterval(function () { left--; if (left > 0) bCount.textContent = left + " giây"; }, 1000);
    bTimers.push(iv);
    bTimers.push(setTimeout(function () {
      clearInterval(iv);
      if (i === steps.length - 1) {
        cycles++;
        bCycles.textContent = cycles >= 3 ? "Ba hơi thở trọn vẹn. Em đã trở về với chính mình." : cycles + " hơi thở trọn vẹn";
      }
      runStep((i + 1) % steps.length);
    }, st.s * 1000));
  }
  function openBreath() {
    breathOpener = document.activeElement; cycles = 0; bCycles.textContent = "";
    sanct.hidden = false; void sanct.offsetWidth; sanct.classList.add("on");
    breathStart(); breathe(0.12, 0.6);
    lockScroll(true);
    bPhase.textContent = "Sẵn sàng"; bCount.textContent = "Thả lỏng vai, đặt tay lên bụng";
    setTimeout(function () { $("#bClose").focus({ preventScroll: true }); }, 80);
    bTimers.push(setTimeout(function () { runStep(0); }, 1400));
  }
  function closeBreath() {
    if (sanct.hidden) return;
    clearB();
    sanct.classList.remove("on", "inhale", "hold", "exhale");
    $$(".b-steps li", sanct).forEach(function (li) { li.classList.remove("on"); });
    setTimeout(function () { sanct.hidden = true; if (breathScene) breathScene.stop(); }, 700);
    lockScroll(false);
    if (breathOpener && breathOpener.focus) breathOpener.focus({ preventScroll: true });
  }
  $("#openBreath").addEventListener("click", openBreath);
  $("#bClose").addEventListener("click", closeBreath);
  sanct.addEventListener("click", function (e) { if (e.target === sanct) closeBreath(); });

  /* ---------------------------------------------------------------
     10. Bàn phím: ESC và bẫy focus trong góc thở
     --------------------------------------------------------------- */
  document.addEventListener("keydown", function (e) {
    var breathOn = !sanct.hidden;
    if (e.key === "Escape") {
      if (breathOn) closeBreath(); else if (nav.classList.contains("open")) menuBtn.click();
      return;
    }
    if (!breathOn) return;
    if (e.key === "Tab") {
      var f = $$('button:not([disabled]),a[href],input,[tabindex]:not([tabindex="-1"])', sanct).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  function fromHash() {
    var h = location.hash.slice(1);
    if (!h) return;
    var mt = h.match(/^tuan-(\d+)$/);
    if (mt) {
      var num = +mt[1], w = D.weeks[weekIndex(num)];
      if (!w) return;
      if (weekFilter !== "all" && w.module !== weekFilter) {
        weekFilter = "all";
        $$("#weekFilters button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-f") === "all")); });
        renderWeeks();
      }
      var card = $('#weeks .wk[data-week="' + num + '"]');
      if (card) { setWeekOpen(card, true); syncWeeksToggleLabel(); setTimeout(function () { card.scrollIntoView({ behavior: "auto", block: "start" }); }, 60); }
      return;
    }
    var mp = h.match(/^pitch-(\d+)$/);
    if (mp) { goPitch(+mp[1] - 1); return; }
    openFrSection(h, true);
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();

  /* ---------------------------------------------------------------
     11. Ba cảnh hồ: bình minh (hero), đêm hoa đăng (Final Pitch),
     nắng mai (Final Reflection). Cảnh chỉ chạy khi đang trong khung nhìn.
     --------------------------------------------------------------- */
  var narrow = function () { return innerWidth <= 980 || innerWidth / innerHeight < 0.85; };
  function scene(canvas, make, after) {   /* dựng khi gần tới, chạy khi nhìn thấy */
    var sc = null, tried = false, shown = false, mode = null, host = canvas.closest(".scene");
    function build() { mode = narrow(); sc = window.HoSen ? HoSen.create(canvas, make(mode)) : null; tried = true; if (sc) { after(sc, mode); sc.render(); host.classList.add("live"); } else host.classList.add("flat"); }
    function sync() { if (!sc) return; if (shown && !reduce.matches) sc.start(); else sc.stop(); }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting && !tried) { build(); sync(); } }, { rootMargin: "60% 0px" }).observe(canvas);
      new IntersectionObserver(function (es) { shown = es[es.length - 1].isIntersecting; sync(); }).observe(canvas);
    } else { build(); shown = true; sync(); }
    window.addEventListener("resize", function () { if (!sc) return; if (narrow() !== mode) { sc.stop(); build(); sync(); } else sc.render(); after(sc, mode); });
    reduce.addEventListener && reduce.addEventListener("change", sync);
    return function () { return sc; };
  }
  function pointerOn(el, get) {   /* con trỏ tạo gợn nước và làm góc nhìn lệch rất nhẹ */
    var lx = 0, ly = 0, lt = 0;
    el.addEventListener("pointermove", function (e) {
      var sc = get(); if (!sc || reduce.matches) return;
      var r = $("canvas", el).getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, now = performance.now();
      sc.aim = [x - 0.5, 0.5 - y];
      if (now - lt > 150 && Math.hypot(e.clientX - lx, e.clientY - ly) > 26) { lt = now; lx = e.clientX; ly = e.clientY; sc.ripple(x, y, 0.55); }
    }, { passive: true });
    el.addEventListener("pointerdown", function (e) { var sc = get(); if (!sc || reduce.matches) return; var r = $("canvas", el).getBoundingClientRect(); sc.ripple((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, 1.5); });
  }
  function drift(sc, S, dt) { var a = sc.aim || [0, 0], k = Math.min(1, dt * 2.2); S.px += (a[0] - S.px) * k; S.py += (a[1] - S.py) * k; }

  /* Hồi I: sen nở khi trang mở; cuộn xuống thì mặt nước dâng qua ống kính */
  var heroSec = $("#top"), heroStage = $("#heroStage"), heroBloom = reduce.matches ? 1 : 0.02, heroGoal = 1;
  function heroSize() { heroSec.style.setProperty("--sh", heroStage.offsetHeight + "px"); }
  function heroScroll() {
    if (reduce.matches) { heroDive = 0; return; }
    var pin = heroSec.offsetHeight - heroStage.offsetHeight, st = scrollY - (heroStage.offsetHeight - innerHeight);
    var p = clamp(st / Math.max(1, pin), 0, 1);
    p = clamp(p / 0.7, 0, 1); heroDive = p; heroStage.style.setProperty("--p", p.toFixed(4)); heroStage.classList.toggle("under", p > 0.42);
  }
  heroSize(); window.addEventListener("resize", function () { heroSize(); heroScroll(); }); window.addEventListener("scroll", heroScroll, { passive: true }); heroScroll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { heroSize(); heroScroll(); });
  var heroScene = scene($("#heroScene"), function (sm) {
    return sm ? { palette: "dawn", eye: [0, 1.25, 10.2], at: [0, 0.4, 0], fov: 0.62, shift: [0.03, 0.27], bloom: heroBloom,
        pads: [[0.1, 0.1, 1.35, 0.6], [-1.75, 0.9, 0.7, 2], [1.9, -1.2, 0.9, 4], [-1.5, -2.4, 0.9, 1], [2.6, -4.4, 1.1, 2.2], [-3.2, -6, 1.2, 0.4]],
        flowers: [{ x: 0, y: 0.06, z: 0, s: 1 }, { x: -1.5, y: 0.05, z: -2.4, s: 0.55, bloom: 0.42, lite: 1 }, { x: 2.7, y: 0.05, z: -4.4, s: 0.7, bloom: 0.75, lite: 1 }] }
      : { palette: "dawn", eye: [0, 1.42, 6.1], at: [0, 0.4, 0], fov: 0.56, shift: [0.44, -0.24], bloom: heroBloom,
        pads: [[0.15, 0.1, 1.45, 0.6], [2.35, 0.85, 0.8, 2], [2.1, -1.5, 1, 4], [-1.35, 1.35, 0.5, 3], [4.2, -3.6, 1.3, 2.2], [0.3, -4.6, 1, 0.4], [-4.6, -7.5, 1.5, 1.1], [6.4, -7, 1.6, 3.1]],
        flowers: [{ x: 0, y: 0.06, z: 0, s: 1 }, { x: 2.15, y: 0.05, z: -1.6, s: 0.62, bloom: 0.62, lite: 1 }, { x: 0.4, y: 0.05, z: -4.7, s: 0.62, bloom: 0.9, lite: 1 }, { x: 4.4, y: 0.05, z: -3.7, s: 0.8, bloom: 0.8, lite: 1 }] };
  }, function (sc) {
    sc.onTick(function (dt, S) {
      heroBloom += (heroGoal - heroBloom) * (1 - Math.exp(-dt * (heroGoal < 0.5 ? 2.6 : 0.95)));
      S.bloom = heroBloom; S.dive = heroDive; S.eye[1] = S.eye0 - heroDive * 0.55; drift(sc, S, dt);
    });
    if (sc.state.eye0 == null) sc.state.eye0 = sc.state.eye[1];
    sc.state.bloom = heroBloom; sc.state.dive = heroDive;
  });
  pointerOn(heroStage, heroScene);
  $("#heroScene").addEventListener("click", function (e) {   /* chạm vào sen: hoa khép lại rồi nở lần nữa */
    var sc = heroScene(); if (!sc || heroGoal < 0.5 || reduce.matches) return;
    var r = this.getBoundingClientRect(), c = sc.project([0, 0.5, 0]);
    if (Math.hypot((e.clientX - r.left) - c[0] * r.width, (e.clientY - r.top) - c[1] * r.height) > r.height * 0.24) return;
    heroGoal = 0.1; ambient.burst(e.clientX, e.clientY, 22);
    setTimeout(function () { heroGoal = 1; }, 1300);
  });

  /* Đêm hoa đăng: 11 đoá, màu lấy từ chính sản phẩm của mỗi nhóm; bài đã mở thì đèn sáng hơn */
  function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.slice(i, i + 2), 16) / 255; }); }
  if (pitchOn) (function () {
    var spots = [], glow = [], stage = $("#pitchStage"), btns = $$("#lamps button");
    var wide = [[-4.7, -3.9], [-1.6, -4.4], [1.45, -3.8], [4.6, -4.3], [-2.75, -1.3], [0.1, -1.6], [2.7, -1.2], [-2.75, 1.15], [-0.95, 1.45], [0.95, 1.2], [2.7, 1.35]];
    var tall = [[-1.45, -6.4], [0.05, -6.9], [1.5, -6.4], [-0.95, -4.5], [0.75, -4.7], [-0.35, -3.0], [1.05, -2.9], [-0.95, -1.5], [0.4, -1.4], [-0.45, 0.1], [0.72, 0.05]];
    function level(i) { return pitchRead[i] ? 1.55 : 0.82; }
    var get = scene($("#pitchScene"), function (sm) {
      spots = (sm ? tall : wide).map(function (s) { return s.slice(); });
      glow = P.pitches.map(function (p, i) { return level(i); });
      return { palette: "night", eye: sm ? [0, 4.3, 8.4] : [0, 2.7, 8.6], at: sm ? [0, 0, -1.2] : [0, 0.2, -1], fov: sm ? 0.62 : 0.56, shift: sm ? [0, -0.52] : [0, -0.30], bloom: 1,
        flowers: P.pitches.map(function (p, i) { return { x: spots[i][0], y: 0.04, z: spots[i][1], s: sm ? 0.38 : 0.5, rot: i * 1.3, bloom: 0.80 + (i % 3) * 0.06, lite: 1, glow: glow[i], tint: hex(p.accent) }; }) };
    }, function (sc, sm) {
      btns.forEach(function (b, i) {
        if (!spots[i]) return;
        var c = sc.project([spots[i][0], 0.1, spots[i][1]]), size = (sm ? 0.85 : 1.12) / c[2];
        b.style.left = (c[0] * 100).toFixed(2) + "%"; b.style.top = (c[1] * 100).toFixed(2) + "%";
        b.style.setProperty("--d", (size * stage.offsetHeight * (sm ? 1.0 : 1.15)).toFixed(0) + "px");
      });
      stage.classList.add("placed");
      var hot = -1;
      sc.onTick(function (dt, S) {
        drift(sc, S, dt);
        btns.some(function (b, i) { var on = b.matches(":hover,:focus-visible"); if (on) hot = i; return on; }) || (hot = -1);
        glow.forEach(function (g, i) { var to = level(i) + (hot === i ? 0.55 : 0); if (Math.abs(to - g) > 0.012) { glow[i] = g + (to - g) * Math.min(1, dt * 5); sc.setGlow(i, glow[i]); } });
      });
    });
    pitchLamps = function (i) { var sc = get(); if (sc && reduce.matches) { sc.setGlow(i, level(i)); sc.render(); } };
    pointerOn(stage, get);
  })();

  /* Hồi IV: mặt trời lên, sen nở theo nhịp cuộn */
  var finalB = reduce.matches ? 1 : 0.1;
  pointerOn($("#finalStage"), scene($("#finalScene"), function (sm) {
    return { palette: "sun", bloom: finalB, eye: sm ? [0, 1.0, 7.4] : [0, 0.9, 6.5], at: [0, 0.6, 0], fov: 0.56, shift: sm ? [0.06, 0.22] : [0.5, -0.26],
      pads: [[0.1, 0.1, 1.4, 0.6], [-2.2, 0.7, 0.8, 2], [2.3, -1.2, 1, 4], [-1.7, -2.6, 1, 1], [-3.8, -4.6, 1.3, 5], [4, -4, 1.4, 2.2]],
      flowers: [{ x: 0, y: 0.06, z: 0, s: 1 }, { x: 3.9, y: 0.05, z: -4.1, s: 0.7, bloom: 0.8, lite: 1 }] };
  }, function (sc) {
    sc.onTick(function (dt, S) {
      var r = $("#finalStage").getBoundingClientRect(), goal = clamp(1.12 - r.top / innerHeight, 0.1, 1);
      finalB += (goal - finalB) * Math.min(1, dt * 1.8); S.bloom = finalB; drift(sc, S, dt);
    });
  }));
  if ("requestIdleCallback" in window) requestIdleCallback(preloadLotus, { timeout: 3000 }); else setTimeout(preloadLotus, 1500);

  /* ---------------------------------------------------------------
     12. GSAP + ScrollTrigger: câu chuyện bốn hồi theo cuộn
     --------------------------------------------------------------- */
  function choreograph() {
    if (!window.gsap || !window.ScrollTrigger) return false;
    gsap.registerPlugin(ScrollTrigger);
    var mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-title .ln > span", { yPercent: 112, duration: 1.5, stagger: 0.14 }, 0.1)
        .from([".hero-course", ".hero-lead", ".hero-actions", ".author"], { opacity: 0, y: 18, duration: 1.2, stagger: 0.09 }, 0.55)
        .from(".hero-quote", { opacity: 0, y: 14, duration: 1.2 }, 1.2);
      setTimeout(function () { if (tl.progress() < 1) tl.progress(1); }, 4000);

      /* bùn, thân, hoa: mỗi bậc cao hơn một chút, sen nở tới đâu theo cuộn tới đó */
      $$("#stages li").forEach(function (li, i) {
        var im = li.querySelector("img"); setLotus(im, 0);
        ScrollTrigger.create({ trigger: li, start: "top 88%", end: "top 46%", scrub: 0.6, onUpdate: function (st) { setLotus(im, st.progress * stageOpen[i]); } });
      });
      /* câu mở đầu hiện dần từng chữ, như mặt nước lắng lại */
      gsap.fromTo("#conceptIntro .w", { opacity: 0.18 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: "#conceptIntro", start: "top 82%", end: "top 34%", scrub: 0.5 } });

      gsap.to(".lantern-paint .glow", { yPercent: -40, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".gratitude", start: "top bottom", end: "bottom top", scrub: true } });

      return function () { $$("#stages img").forEach(function (im, i) { setLotus(im, stageOpen[i]); }); };
    });

    $$("[data-act]").forEach(function (sec) {
      ScrollTrigger.create({ trigger: sec, start: "top 55%", end: "bottom 55%", onToggle: function (s) { if (s.isActive) ambient.setAct(sec.getAttribute("data-act")); } });
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
    return true;
  }
  if (!choreograph()) {
    window.addEventListener("load", function () { choreograph(); });
  }

})();
