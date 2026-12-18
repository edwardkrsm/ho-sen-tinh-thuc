/* =====================================================================
   Hồ sen tỉnh thức. · app.js
   Đọc dữ liệu từ data.js, vẽ sen SVG, canvas không khí, GSAP theo cuộn,
   ba khối accordion (hành trình 10 tuần, 30 ngày biết ơn, bài tổng kết)
   và góc "dừng lại & thở".
   Chạy được cả khi không tải được GSAP (mạng chặn CDN) hoặc thiếu ảnh.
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

  /* Ảnh cảm hứng: chỉ hiện khi tải được, lỗi thì ẩn hẳn (tranh SVG vẫn đứng một mình) */
  function paintImage(img, src) {
    if (!img) return;
    if (!src) { img.classList.add("gone"); return; }
    img.addEventListener("load", function () { img.classList.add("ready"); }, { once: true });
    img.addEventListener("error", function () { img.classList.add("gone"); }, { once: true });
    img.src = src;
  }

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
     1. Đoá sen SVG
     open: 0 (nụ) đến 1 (nở trọn). Mỗi cánh mang biến CSS:
     --a/--k (khi nở), --a0/--k0 (khi khép), --d (độ trễ), --i (thứ tự)
     --------------------------------------------------------------- */
  function petalPath(w, h) {
    return "M0,0 C" + w + "," + (-h * 0.3) + " " + (w * 0.56) + "," + (-h * 0.82) + " 0," + (-h) +
      " C" + (-w * 0.56) + "," + (-h * 0.82) + " " + (-w) + "," + (-h * 0.3) + " 0,0Z";
  }
  function lotusSVG(opt) {
    opt = opt || {};
    var open = clamp(opt.open == null ? 1 : opt.open, 0, 1);
    var layers = [
      { n: 6, h: 80, w: 31, s: 10 + 80 * open, fill: "pBack" },
      { n: 5, h: 88, w: 31, s: 6 + 54 * open, fill: "pMid" },
      { n: 4, h: 86, w: 27, s: 3 + 32 * open, fill: "pFront" },
      { n: 1, h: 92, w: 27, s: 0, fill: "pFront" }
    ];
    var idx = 0, petals = "";
    layers.forEach(function (L, li) {
      if (li === 3 && open > 0.55) {
        petals += '<g class="pod"><ellipse cx="0" cy="-30" rx="15" ry="6.5" fill="url(#pPod)"/>' +
          '<g fill="#B48A33" opacity=".7"><circle cx="-6" cy="-31" r="1.3"/><circle cx="0" cy="-32" r="1.3"/><circle cx="6" cy="-31" r="1.3"/><circle cx="-3" cy="-28.5" r="1.1"/><circle cx="3.5" cy="-28.5" r="1.1"/></g></g>';
      }
      for (var i = 0; i < L.n; i++) {
        var a = L.n === 1 ? 0 : -L.s + i * (2 * L.s / (L.n - 1));
        var k = 1 - 0.34 * Math.abs(a) / 90;
        var a0 = a * 0.1, k0 = 1;
        var d = (li * 0.12 + Math.abs(a) / 220).toFixed(3);
        petals += '<path class="pt" d="' + petalPath(L.w, L.h) + '" fill="url(#' + L.fill + ')" stroke="rgba(162,72,107,.28)" stroke-width=".7"' +
          ' style="--a:' + a.toFixed(2) + "deg;--k:" + k.toFixed(3) + ";--a0:" + a0.toFixed(2) + "deg;--k0:" + k0 + ";--d:" + d + "s;--i:" + (idx++) + '"/>';
        if (opt.veins && L.n > 1) {
          petals += '<path class="pt" d="M0,-6 Q' + (L.w * 0.12) + "," + (-L.h * 0.5) + " 0," + (-L.h * 0.9) + '" fill="none" stroke="rgba(162,72,107,.22)" stroke-width=".6"' +
            ' style="--a:' + a.toFixed(2) + "deg;--k:" + k.toFixed(3) + ";--a0:" + a0.toFixed(2) + "deg;--k0:1;--d:" + d + 's"/>';
        }
      }
    });

    var padShape = opt.pad ? '<path d="M-128,6 C-120,-14 -40,-20 0,-16 C40,-20 120,-14 128,6 C120,26 40,30 0,28 C-40,30 -120,26 -128,6Z" fill="url(#pPad)" opacity=".82"/>' +
      '<path d="M-128,6 C-60,2 -20,4 0,6" stroke="rgba(60,100,70,.35)" stroke-width=".8" fill="none"/>' : "";
    var stem = opt.stem ? '<path d="M0,0 C2,20 -3,38 1,58" stroke="#7FA56B" stroke-width="2.2" fill="none" stroke-linecap="round"/>' : "";
    var refl = opt.reflect ? '<g mask="url(#reflMask)" opacity=".55"><g class="refl" transform="scale(1,-1)">' + petals + "</g></g>" : "";
    var vb = opt.reflect ? "-135 -128 270 200" : (opt.stem ? "-115 -118 230 180" : "-115 -118 230 134");
    var cls = "lotus" + (opt.closed ? " closed" : "") + (opt.scrub ? " scrub" : "");
    return '<svg class="' + cls + '" viewBox="' + vb + '" role="presentation" focusable="false">' +
      stem + padShape + refl + '<g class="' + (opt.wc ? "lotus-wc" : "") + '">' + petals + "</g></svg>";
  }

  /* ---------------------------------------------------------------
     2. Hero, concept
     --------------------------------------------------------------- */
  var m = D.meta, h = D.hero, atm = D.atmosphere || {};
  $("#brandName").textContent = m.siteName || "Hồ sen tỉnh thức.";
  var t2 = esc(h.titleLines[1]).replace("nở hoa", "<em>nở hoa</em>");
  $("#heroTitle").innerHTML = '<span class="ln ln-1"><span>' + esc(h.titleLines[0]) + '</span></span><span class="ln ln-2"><span>' + t2 + "</span></span>";
  $("#heroCourse").textContent = h.eyebrow;
  $("#heroLead").textContent = h.lead;
  $("#heroCta").textContent = h.cta.replace("↓", "").trim();
  $("#heroAuthor").innerHTML =
    '<div class="who">' + esc(m.author) + " · " + esc(m.cohort) + " · " + esc(m.faculty) + ", ULIS-VNU</div>" +
    '<div class="meta">' + (m.studentId ? "MSV " + esc(m.studentId) + " · " : "") + "Lớp " + esc(m.classCode) + " · Giảng viên " + esc(m.lecturer) + "</div>";
  $("#heroLotus").innerHTML = lotusSVG({ open: 0.94, wc: true, reflect: true, pad: true, veins: true, closed: true });
  paintImage($("#inspoHero"), atm.dawn || h.image);

  $("#conceptTitle").textContent = D.about.title;
  $("#conceptIntro").innerHTML = D.about.intro.map(function (p, i) {
    return "<p>" + (i === 0 ? p.split(" ").map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ") : p) + "</p>";
  }).join("");
  var stageOpen = [0.02, 0.45, 1];
  $("#stages").innerHTML = D.about.stages.map(function (s, i) {
    return '<li><span class="mini" aria-hidden="true">' + lotusSVG({ open: stageOpen[i], stem: i === 0, scrub: true }) + "</span>" +
      '<div><span class="mark">' + esc(s.mark) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></li>";
  }).join("");

  /* ---------------------------------------------------------------
     3. Nội dung khối văn (dùng chung cho các accordion + bài tổng kết)
     --------------------------------------------------------------- */
  function figure(b) {
    return '<figure><img src="' + esc(b.img) + '" alt="' + esc(b.caption || "Ảnh minh hoạ") + '" loading="lazy" decoding="async" onerror="this.closest(\'figure\').classList.add(\'photo-missing\')">' +
      (b.caption ? "<figcaption>" + b.caption + "</figcaption>" : "") + "</figure>";
  }
  function blocks(arr) {
    return (arr || []).map(function (b) {
      if (typeof b === "string") return "<p>" + b + "</p>";
      if (b.h) return "<h4>" + b.h + "</h4>";
      if (b.list) return "<ul>" + b.list.map(function (li) { return "<li>" + li + "</li>"; }).join("") + "</ul>";
      if (b.quote) return "<blockquote>" + b.quote + (b.cite ? "<cite>" + b.cite + "</cite>" : "") + "</blockquote>";
      if (b.img) return figure(b);
      if (b.gallery) return '<div class="gallery">' + b.gallery.map(figure).join("") + "</div>";
      return "";
    }).join("");
  }

  /* ---------------------------------------------------------------
     4. Hành trình 10 tuần — mỗi tuần một mục, bấm vào để mở
     --------------------------------------------------------------- */
  paintImage($("#inspoPond"), atm.pond);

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
          '<span class="pm-lotus">' + lotusSVG({ open: 0.04 + rise * 0.96, closed: true }) + "</span></span>" +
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
    $$(".lotus", el).forEach(function (s, i) { setTimeout(function () { s.classList.remove("closed"); }, reduce.matches ? 0 : 500 + i * 130); });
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
  paintImage($("#inspoLantern"), atm.lantern);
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
     5c. Final Pitch: nhóm chưa có nội dung là nụ, có nội dung thì nở
     --------------------------------------------------------------- */
  var P = D.finalPitch, pitchOn = !!(P && P.show && P.pitches && P.pitches.length);
  var pitchParts = [["idea", "Ý tưởng & kế hoạch vận dụng"], ["connection", "Kết nối với khoá học"], ["sources", "Từ sách và phim"], ["gallery", "Sản phẩm & hình ảnh"], ["report", "Quá trình làm việc nhóm"], ["reflection", "Điều em đọng lại"]];
  function has(v) { return !!(v && v.length); }
  function pitchReady(p) { return has(p.title) || has(p.summary) || has(p.image) || has(p.links) || pitchParts.some(function (k) { return has(p[k[0]]); }); }
  function openPitch(i, scroll) {
    var p = pitchOn && P.pitches[i];
    if (!p || !pitchReady(p)) return;
    var btns = $$("#pitchRow .pt-bud"), now = btns[i].getAttribute("aria-expanded") !== "true" || scroll;
    btns.forEach(function (b, k) { b.setAttribute("aria-expanded", String(now && k === i)); });
    $$("#pitchBody .pt-art").forEach(function (a) { a.hidden = !(now && +a.getAttribute("data-i") === i); });
    if (now) {
      history.replaceState(null, "", "#pitch-" + (i + 1));
      var r = btns[i].querySelector("svg").getBoundingClientRect();
      ambient.burst(r.left + r.width / 2, r.top + r.height / 2, 8);
      if (scroll) $("#pitch-" + (i + 1)).scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
    } else if (location.hash === "#pitch-" + (i + 1)) history.replaceState(null, "", location.pathname + location.search);
    refreshScroll();
  }
  (function buildPitch() {
    if (!pitchOn) {
      $("#final-pitch").remove();
      var link = $('#navLinks a[href="#final-pitch"]'); link.parentNode.remove();
      return;
    }
    var ready = P.pitches.filter(pitchReady).length;
    $("#pitchTitle").textContent = P.title;
    $("#pitchIntro").textContent = P.intro;
    $("#pitchHint").textContent = ready ? "Chạm vào một đoá sen đã nở để đọc bài pitch." : P.waiting;
    $("#final-pitch").classList.toggle("no-pitch", !ready);
    $("#pitchRow").innerHTML = P.pitches.map(function (p, i) {
      var ok = pitchReady(p);
      return '<li><button type="button" class="pt-bud' + (ok ? " ready" : "") + '" data-i="' + i + '"' + (ok ? ' aria-expanded="false" aria-controls="pitch-' + (i + 1) + '"' : " disabled") + ">" +
        '<span class="pt-lotus" aria-hidden="true">' + lotusSVG({ open: ok ? 1 : 0.05, stem: true, closed: ok }) + "</span>" +
        "<b>" + esc(p.group) + "</b>" + (p.title ? "<span>" + esc(p.title) + "</span>" : ok ? "" : '<span class="sr-only">Chưa có nội dung</span>') + "</button></li>";
    }).join("");
    $("#pitchBody").innerHTML = P.pitches.map(function (p, i) {
      if (!pitchReady(p)) return "";
      var meta = [["Chủ đề", p.topic], ["Thành viên", p.members], ["Ngày trình bày", p.date]].filter(function (x) { return has(x[1]); });
      return '<article class="pt-art prose" id="pitch-' + (i + 1) + '" data-i="' + i + '" hidden><h3>' + esc(p.group) + (p.title ? ": " + esc(p.title) : "") + "</h3>" +
        (p.summary ? '<p class="pt-sum">' + p.summary + "</p>" : "") +
        (meta.length ? '<dl class="pt-meta">' + meta.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
        (p.image ? figure({ img: p.image, caption: "" }) : "") +
        pitchParts.map(function (k) {
          var v = p[k[0]];
          return has(v) ? '<section class="pt-part"><h4>' + esc(k[1]) + "</h4>" + (k[0] === "gallery" ? blocks([{ gallery: v }]) : blocks(v)) + "</section>" : "";
        }).join("") +
        (has(p.links) ? '<p class="pt-links">' + p.links.map(function (l) { return '<a class="btn btn-line" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("") + "</p>" : "") +
      "</article>";
    }).join("");
    $("#pitchRow").addEventListener("click", function (e) {
      var b = e.target.closest(".pt-bud.ready");
      if (b) openPitch(+b.getAttribute("data-i"));
    });
    onceVisible($("#pitchRow"), 0.3, function (el) {
      $$(".lotus.closed", el).forEach(function (s, i) { setTimeout(function () { s.classList.remove("closed"); }, reduce.matches ? 0 : i * 160); });
    });
  })();

  /* ---------------------------------------------------------------
     6. Bài tổng kết — bốn phần, mỗi phần một mục gập mở
     --------------------------------------------------------------- */
  var F = D.finalReflection;
  $("#finalKicker").textContent = F.kicker;
  $("#finalTitle").textContent = F.title;
  $("#finalBloom").innerHTML = lotusSVG({ open: 1, wc: true, veins: true, pad: true, scrub: true });
  paintImage($("#inspoFinal"), atm.sun || F.banner);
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
        '<div class="fr-panel-in"><div class="fr-prose prose">' + body + "</div></div>" +
      "</div>" +
    "</div>";
  }).join("");

  /* Đoá sen nhỏ ở mục lục: mỗi phần đã mở đọc, hoa nở thêm một nấc */
  $("#tocLotus").innerHTML = lotusSVG({ open: 1, pad: true, scrub: true });
  var tocSvg = $("#tocLotus svg"), frRead = {};
  tocSvg.style.setProperty("--b", "0.04");
  function setFrOpen(sec, open) {
    if (open && !frRead[sec.id]) {
      frRead[sec.id] = 1;
      tocSvg.style.setProperty("--b", String(Math.max(0.04, Object.keys(frRead).length / F.sections.length)));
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

  $("#footLotus").innerHTML = lotusSVG({ open: 0.8, pad: true });
  $("#footClosing").textContent = D.footer.closing;
  $("#footSign").textContent = D.footer.signoff + " · " + m.author;
  $("#footMeta1").textContent = m.courseName + " · " + m.classCode + " · Giảng viên " + m.lecturer;
  $("#footMeta2").textContent = m.school + " · " + m.place + ", " + m.date;
  $("#printBtn").addEventListener("click", function () { window.print(); });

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
      var np = W < 700 ? 10 : 20, ns = W < 700 ? 18 : 34;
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
  var nav = $("#nav"), bar = $("#progress"), ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var st = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? st / max : 0).toFixed(4) + ")";
      nav.classList.toggle("solid", st > 24);
      var probe = document.elementFromPoint(innerWidth / 2, (nav.offsetHeight || 64) + 4);
      var act = probe && probe.closest ? probe.closest("[data-act]") : null;
      var dark = !!act && (act.getAttribute("data-act") === "pond" || act.getAttribute("data-act") === "lantern");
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
  bLotusHost.innerHTML = lotusSVG({ open: 1, veins: true, closed: true });
  var bSvg = bLotusHost.firstChild;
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
    bSvg.style.setProperty("--dur", st.s + "s");
    if (st.cls === "inhale") bSvg.classList.remove("closed");
    if (st.cls === "exhale") bSvg.classList.add("closed");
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
    bSvg.classList.add("closed"); bSvg.style.setProperty("--dur", ".6s");
    sanct.hidden = false; void sanct.offsetWidth; sanct.classList.add("on");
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
    setTimeout(function () { sanct.hidden = true; }, 500);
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
    if (mp) { openPitch(+mp[1] - 1, true); return; }
    openFrSection(h, true);
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();

  /* ---------------------------------------------------------------
     11. Bình minh: hoa nở khi trang mở
     --------------------------------------------------------------- */
  var heroSvg = $("#heroLotus svg");
  $("#heroLotus").addEventListener("click", function (e) {   /* chạm vào sen: hoa khép lại rồi nở lần nữa */
    if (heroSvg.classList.contains("closed")) return;
    heroSvg.classList.add("closed");
    ambient.burst(e.clientX, e.clientY, 22);
    setTimeout(function () { heroSvg.classList.remove("closed"); }, reduce.matches ? 0 : 1300);
  });
  requestAnimationFrame(function () { setTimeout(function () { heroSvg.classList.remove("closed"); }, 250); });

  /* ---------------------------------------------------------------
     12. GSAP + ScrollTrigger: câu chuyện bốn hồi theo cuộn
     --------------------------------------------------------------- */
  function setBloom(el, v) { if (el) el.style.setProperty("--b", v.toFixed(3)); }
  function choreograph() {
    if (!window.gsap || !window.ScrollTrigger) return false;
    gsap.registerPlugin(ScrollTrigger);
    var mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-title .ln > span", { yPercent: 112, duration: 1.5, stagger: 0.14 }, 0.1)
        .from([".hero-course", ".hero-lead", ".hero-actions", ".author"], { opacity: 0, y: 18, duration: 1.2, stagger: 0.09 }, 0.55)
        .from(".hero-lotus .halo", { scale: 0.7, opacity: 0, duration: 2.2 }, 0)
        .from(".hero-quote", { opacity: 0, y: 14, duration: 1.2 }, 1.2);
      setTimeout(function () { if (tl.progress() < 1) tl.progress(1); }, 4000);

      gsap.to("#heroLotus", { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero .mist.m1", { yPercent: 30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".inspo-hero", { yPercent: 8, scale: 1.04, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      /* thân sen lên tới đâu, đoá hoa ở chặng đó nở tới đó */
      $$("#stages li").forEach(function (li) {
        var s = li.querySelector("svg"); setBloom(s, 0);
        ScrollTrigger.create({ trigger: li, start: "top 78%", end: "top 42%", scrub: 0.6, onUpdate: function (st) { setBloom(s, st.progress); } });
      });
      /* câu mở đầu hiện dần từng chữ, như mặt nước lắng lại */
      gsap.fromTo("#conceptIntro .w", { opacity: 0.18 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: "#conceptIntro", start: "top 82%", end: "top 34%", scrub: 0.5 } });
      gsap.fromTo(".stem", { "--grow": 0 }, { "--grow": 1, ease: "none", scrollTrigger: { trigger: ".stem", start: "top 75%", end: "bottom 55%", scrub: 0.6 } });

      gsap.to(".inspo-pond", { yPercent: -6, ease: "none", scrollTrigger: { trigger: ".journey", start: "top bottom", end: "bottom top", scrub: true } });

      gsap.to(".lantern-paint .glow", { yPercent: -40, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".gratitude", start: "top bottom", end: "bottom top", scrub: true } });

      var fb = $("#finalBloom svg"); setBloom(fb, 0);
      ScrollTrigger.create({ trigger: ".final-banner", start: "top 85%", end: "center 45%", scrub: 0.8, onUpdate: function (s) { setBloom(fb, s.progress); } });
      gsap.fromTo(".sun-paint .sun", { yPercent: 40, scale: 0.8 }, { yPercent: -10, scale: 1, ease: "none", scrollTrigger: { trigger: ".final", start: "top bottom", end: "top top", scrub: true } });

      return function () { setBloom(fb, 1); $$("#stages svg").forEach(function (s) { setBloom(s, 1); }); };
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

  window.addEventListener("beforeprint", function () { setBloom($("#finalBloom svg"), 1); });
})();
