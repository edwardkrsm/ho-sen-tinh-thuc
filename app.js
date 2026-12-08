/* =====================================================================
   hồ sen tỉnh thức. · app.js
   Đọc dữ liệu từ data.js, vẽ sen SVG, canvas không khí, GSAP theo cuộn,
   trình đọc từng tuần, nhật ký biết ơn và góc "dừng lại & thở".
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

  /* Ảnh cảm hứng: chỉ hiện khi tải được, lỗi thì ẩn hẳn (tranh SVG vẫn đứng một mình) */
  function paintImage(img, src) {
    if (!img) return;
    if (!src) { img.classList.add("gone"); return; }
    img.addEventListener("load", function () { img.classList.add("ready"); }, { once: true });
    img.addEventListener("error", function () { img.classList.add("gone"); }, { once: true });
    img.src = src;
  }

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
        // hạt sen giữa đoá khi đã nở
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
        // gân cánh: nét mảnh kiểu tranh thuỷ mặc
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
  $("#brandName").textContent = m.siteName || "hồ sen tỉnh thức.";
  var t2 = esc(h.titleLines[1]).replace("nở hoa", "<em>nở hoa</em>");
  $("#heroTitle").innerHTML = '<span class="ln ln-1"><span>' + esc(h.titleLines[0]) + '</span></span><span class="ln ln-2"><span>' + t2 + "</span></span>";
  $("#heroCourse").textContent = h.eyebrow;
  $("#heroLead").textContent = h.lead;
  $("#heroCta").textContent = h.cta.replace("↓", "").trim();
  $("#heroAuthor").innerHTML =
    "<dt>" + esc(m.author.trim().split(" ").pop().charAt(0)) + "</dt>" +
    '<dd class="who">' + esc(m.author) + " · " + esc(m.cohort) + " · " + esc(m.faculty) + ", ULIS-VNU</dd>" +
    '<dd class="meta">' + (m.studentId ? "MSV " + esc(m.studentId) + " · " : "") + "Lớp " + esc(m.classCode) + " · Giảng viên " + esc(m.lecturer) + "</dd>";
  $("#heroLotus").innerHTML = lotusSVG({ open: 0.94, wc: true, reflect: true, pad: true, veins: true, closed: true });
  paintImage($("#inspoHero"), atm.dawn || h.image);

  $("#conceptTitle").textContent = D.about.title;
  $("#conceptIntro").innerHTML = D.about.intro.map(function (p) { return "<p>" + p + "</p>"; }).join("");
  var stageOpen = [0.02, 0.45, 1];
  $("#stages").innerHTML = D.about.stages.map(function (s, i) {
    return '<li><span class="mini" aria-hidden="true">' + lotusSVG({ open: stageOpen[i], stem: i === 0 }) + "</span>" +
      '<div><span class="mark">' + esc(s.mark) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></li>";
  }).join("");

  /* ---------------------------------------------------------------
     3. Hành trình 10 tuần
     --------------------------------------------------------------- */
  $("#journeyBloom").innerHTML = lotusSVG({ open: 1, pad: true, veins: true, scrub: true });
  paintImage($("#inspoPond"), atm.pond);

  var bookIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5z"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5-.7 1.5-1.5z"/></svg>';
  var arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var weekFilter = "all";
  var filters = [{ id: "all", label: "Tất cả (" + D.weeks.length + ")" }].concat(D.modules.map(function (md) { return { id: md.id, label: md.filterLabel }; }));
  $("#weekFilters").innerHTML = filters.map(function (f) {
    return '<button type="button" data-f="' + f.id + '" aria-pressed="' + (f.id === "all") + '">' + esc(f.label) + "</button>";
  }).join("");
  $$("#weekFilters button").forEach(function (b) { b.addEventListener("click", function () { setWeekFilter(b.getAttribute("data-f")); }); });

  function reviewText(w) { return w.review ? w.review.works.map(function (x) { return x.title; }).join(" & ") : "Chưa có review ở tuần này"; }
  function renderWeeks() {
    var list = D.weeks.filter(function (w) { return weekFilter === "all" || w.module === weekFilter; });
    $("#weeks").innerHTML = list.map(function (w) {
      var md = moduleOf(w.module);
      return '<li><button type="button" class="wk" data-week="' + w.num + '" aria-label="Đọc Tuần ' + w.num + ": " + esc(w.title) + '">' +
        '<span class="wk-top"><span class="wk-num"><small>tuần · ' + esc(md.short.toLowerCase()) + "</small><b>" + pad(w.num) + "</b></span>" +
        '<span class="wk-lotus" aria-hidden="true">' + lotusSVG({ open: (w.num - 1) / 9 }) + "</span></span>" +
        "<h3>" + esc(w.title) + '</h3><span class="wk-theme">' + esc(w.theme) + "</span>" +
        '<span class="wk-ex">' + esc(w.excerpt) + "</span>" +
        '<span class="wk-foot"><span class="badge' + (w.review ? "" : " none") + '">' + bookIcon + "<span>" + esc(reviewText(w)) + "</span></span>" +
        '<span class="wk-go" aria-hidden="true">' + arrow + "</span></span></button></li>";
    }).join("");
    $("#weekCount").textContent = list.length + " trên " + D.weeks.length + " tuần";
    $$("#weeks .wk").forEach(function (c) {
      c.addEventListener("click", function () { openReader(+c.getAttribute("data-week"), c); });
      if (finePointer) spotlight(c);
    });
  }
  function setWeekFilter(id) {
    weekFilter = id;
    $$("#weekFilters button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-f") === id)); });
    var grid = $("#weeks");
    if (window.gsap && !reduce.matches) {
      gsap.to(grid, { opacity: 0, y: 8, duration: 0.22, ease: "power2.in", onComplete: function () {
        renderWeeks();
        gsap.fromTo(grid, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out" });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      } });
    } else { renderWeeks(); }
  }
  function spotlight(el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }
  renderWeeks();

  /* ---------------------------------------------------------------
     4. Nội dung khối văn (dùng chung cho reader + bài tổng kết)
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
     5. Trình đọc (drawer)
     --------------------------------------------------------------- */
  var reader = $("#reader"), scrim = $("#readerScrim"), current = null, readerOpener = null, closeTimer = null;
  function fillReader(w) {
    var md = moduleOf(w.module), i = weekIndex(w.num), prev = D.weeks[i - 1], next = D.weeks[i + 1];
    $("#rCrumb").textContent = md.short + " · " + md.name + " · tuần " + w.num + " trên " + D.weeks.length;
    $("#rNum").textContent = "Tuần " + pad(w.num) + " · " + md.sub;
    $("#rTitle").textContent = w.title;
    $("#rTheme").textContent = w.theme;
    $("#rLotus").innerHTML = lotusSVG({ open: (w.num - 1) / 9, pad: true, veins: true });

    var fig = w.image ? '<figure class="wfig"><img src="' + esc(w.image) + '" alt="Ảnh minh hoạ tuần ' + w.num + '" onerror="this.parentNode.remove()"></figure>' : "";
    var theory = (w.theory && w.theory.length) ? '<aside class="theory" aria-label="Khung lý thuyết tham chiếu"><p class="k">Khung lý thuyết tham chiếu</p><dl>' +
      w.theory.map(function (t) { return "<div><dt>" + esc(t.term) + "</dt><dd>" + esc(t.note) + (t.source ? "<small>" + esc(t.source) + "</small>" : "") + "</dd></div>"; }).join("") + "</dl></aside>" : "";
    $("#panel-a").innerHTML = '<div class="rgrid"><div class="prose">' + fig + blocks(w.reflection) + "</div>" + theory + "</div>";

    var rv = w.review, html;
    if (!rv) {
      html = '<div class="no-review"><p>Tuần này chưa có phần review.</p><p>Theo đề cương, các nhóm bắt đầu Book/Film Review từ tuần 3 để có thêm thời gian chuẩn bị.</p></div>';
    } else {
      html = '<div class="works">' + rv.works.map(function (x) { return '<div class="work"><span class="type">' + esc(x.type) + "</span><span><b>" + esc(x.title) + "</b><small>" + esc(x.by) + "</small></span></div>"; }).join("") + "</div>";
      var meta = [];
      if (rv.group) meta.push("Nhóm trình bày: <b>" + esc(rv.group) + "</b>");
      if (rv.format) meta.push("Hình thức: <b>" + esc(rv.format) + "</b>");
      if (meta.length) html += '<p class="rmeta">' + meta.join(" · ") + "</p>";
      html += '<div class="prose">' + blocks(rv.paragraphs) + "</div>";
    }
    $("#panel-b").innerHTML = html;
    $("#panel-c").innerHTML = '<ul class="quotes">' + (w.quotes || []).map(function (q) {
      return '<li class="quote"><p>' + esc(q.text) + "</p>" + (q.cite ? "<cite>" + esc(q.cite) + "</cite>" : "") + "</li>";
    }).join("") + "</ul>";

    ["#rPrev", "#rPrevTop"].forEach(function (s) { $(s).disabled = !prev; });
    ["#rNext", "#rNextTop"].forEach(function (s) { $(s).disabled = !next; });
    $("#rPrev span").textContent = prev ? "Tuần " + prev.num + " · " + prev.title : "Đầu hành trình";
    $("#rNext span").textContent = next ? "Tuần " + next.num + " · " + next.title : "Cuối hành trình";
    selectTab("a", false);
    $("#rScroll").scrollTop = 0;
  }
  function openReader(n, opener) {
    var i = weekIndex(n); if (i < 0) return;
    current = D.weeks[i];
    fillReader(current);
    if (!reader.classList.contains("on")) {
      clearTimeout(closeTimer);
      readerOpener = opener || document.activeElement;
      reader.hidden = false; scrim.hidden = false;
      reader.classList.remove("closing");
      void reader.offsetWidth;
      reader.classList.add("on"); scrim.classList.add("on");
      lockScroll(true);
      setTimeout(function () { $("#rClose").focus({ preventScroll: true }); }, 80);
    }
    if (location.hash !== "#tuan-" + n) history.replaceState(null, "", "#tuan-" + n);
  }
  function closeReader() {
    if (!reader.classList.contains("on")) return;
    reader.classList.add("closing");
    reader.classList.remove("on"); scrim.classList.remove("on");
    closeTimer = setTimeout(function () { reader.hidden = true; scrim.hidden = true; reader.classList.remove("closing"); }, 450);
    lockScroll(false);
    history.replaceState(null, "", location.pathname + location.search);
    var back = readerOpener;
    if (current) { var card = $('#weeks .wk[data-week="' + current.num + '"]'); if (card) back = card; }
    if (back && back.focus) back.focus({ preventScroll: true });
  }
  function step(dir) { if (!current) return; var w = D.weeks[weekIndex(current.num) + dir]; if (w) openReader(w.num); }
  function selectTab(k, focus) {
    ["a", "b", "c"].forEach(function (x) {
      var t = $("#tab-" + x), p = $("#panel-" + x), on = x === k;
      t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; p.hidden = !on;
    });
    if (focus) $("#tab-" + k).focus({ preventScroll: true });
    // thanh tab cuộn ngang trên điện thoại: đưa tab đang chọn vào khung nhìn
    var bar = $(".reader-tabs"), sel = $("#tab-" + k);
    if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = Math.max(0, sel.offsetLeft - (bar.clientWidth - sel.offsetWidth) / 2);
  }
  $$(".rtab").forEach(function (t) {
    t.addEventListener("click", function () {
      selectTab(t.id.slice(-1), false);
      var tabs = $(".reader-tabs"), sc = $("#rScroll");
      if (sc.scrollTop > tabs.offsetTop) sc.scrollTop = tabs.offsetTop;
    });
    t.addEventListener("keydown", function (e) {
      var keys = ["a", "b", "c"], i = keys.indexOf(t.id.slice(-1));
      if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); selectTab(keys[(i + 1) % 3], true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); selectTab(keys[(i + 2) % 3], true); }
    });
  });
  $("#rClose").addEventListener("click", closeReader);
  scrim.addEventListener("click", closeReader);
  $("#rPrev").addEventListener("click", function () { step(-1); });
  $("#rNext").addEventListener("click", function () { step(1); });
  $("#rPrevTop").addEventListener("click", function () { step(-1); });
  $("#rNextTop").addEventListener("click", function () { step(1); });

  var lockCount = 0;
  function lockScroll(on) {
    lockCount = Math.max(0, lockCount + (on ? 1 : -1));
    document.body.classList.toggle("locked", lockCount > 0);
    ambient.paused = lockCount > 0;
  }

  /* ---------------------------------------------------------------
     6. Nhật ký biết ơn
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

  var ranges = { w1: [1, 7], w2: [8, 14], w3: [15, 21], w4: [22, 30], all: [1, 30] };
  var grFilter = "all", grQuery = "";
  var gfs = [{ id: "w1", label: "Tuần 1" }, { id: "w2", label: "Tuần 2" }, { id: "w3", label: "Tuần 3" }, { id: "w4", label: "Tuần 4" }, { id: "all", label: "Cả 30 ngày" }];
  $("#grFilters").innerHTML = gfs.map(function (f) { return '<button type="button" data-g="' + f.id + '" aria-pressed="' + (f.id === "all") + '">' + f.label + "</button>"; }).join("");
  $$("#grFilters button").forEach(function (b) {
    b.addEventListener("click", function () {
      grFilter = b.getAttribute("data-g");
      $$("#grFilters button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      renderGratitude(true);
    });
  });
  /* tìm không dấu: chuẩn hoá từng ký tự để vị trí tô sáng khớp văn bản gốc */
  function foldChar(c) { if (c === "đ" || c === "Đ") return "d"; return (c.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().charAt(0)) || c; }
  function fold(s) { var o = ""; for (var i = 0; i < s.length; i++) o += foldChar(s[i]); return o; }
  function highlight(text, q) {
    if (!q) return esc(text);
    var f = fold(text), out = "", from = 0, idx;
    while ((idx = f.indexOf(q, from)) !== -1) { out += esc(text.slice(from, idx)) + "<mark>" + esc(text.slice(idx, idx + q.length)) + "</mark>"; from = idx + q.length; }
    return out + esc(text.slice(from));
  }
  function renderGratitude(animate) {
    var r = ranges[grFilter], q = fold(grQuery.trim());
    var list = D.gratitude30Days.filter(function (d) {
      if (d.day < r[0] || d.day > r[1]) return false;
      return !q || fold(d.items.join(" ") + " " + d.date + " " + d.weekday).indexOf(q) !== -1;
    });
    var grid = $("#grGrid");
    grid.innerHTML = list.length ? list.map(function (d) {
      return '<li class="petal"><div class="petal-head"><span class="petal-day">Ngày ' + pad(d.day) + '</span><span class="petal-date">' + esc(d.weekday) + "<br>" + esc(d.date) + "</span></div><ul>" +
        d.items.map(function (it) { return "<li>" + highlight(it, q) + "</li>"; }).join("") + "</ul></li>";
    }).join("") : '<li class="empty">Chưa có điều biết ơn nào khớp với “' + esc(grQuery.trim()) + "”. Thử một từ khác nhé.</li>";
    $("#grCount").textContent = q ? list.length + " ngày có “" + grQuery.trim() + "”" : list.length + " ngày · " + list.length * 3 + " điều biết ơn";
    if (animate && window.gsap && !reduce.matches && list.length) {
      gsap.fromTo(grid.children, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out", stagger: 0.015, overwrite: true });
    }
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  var searchTimer;
  $("#grSearch").addEventListener("input", function (e) { clearTimeout(searchTimer); searchTimer = setTimeout(function () { grQuery = e.target.value; renderGratitude(false); }, 140); });
  renderGratitude(false);

  /* ---------------------------------------------------------------
     7. Bài tổng kết
     --------------------------------------------------------------- */
  var F = D.finalReflection;
  $("#finalKicker").textContent = F.kicker;
  $("#finalTitle").textContent = F.title;
  $("#finalBloom").innerHTML = lotusSVG({ open: 1, wc: true, veins: true, pad: true, scrub: true });
  paintImage($("#inspoFinal"), atm.sun || F.banner);
  $("#toc").innerHTML = F.sections.map(function (s) { return '<li><a href="#' + s.id + '" data-toc="' + s.id + '"><span>' + s.roman + ".</span>" + esc(s.title) + "</a></li>"; }).join("");
  $("#essay").innerHTML = '<p class="intro">' + F.intro + "</p>" + F.sections.map(function (s) {
    var body = s.id === "loi-cam-on"
      ? '<div class="thanks">' + D.acknowledgments.map(function (a) { return '<div class="thank"><h3>' + esc(a.to) + "</h3>" + a.text.map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>"; }).join("") + "</div>"
      : blocks(s.blocks);
    return '<section class="fr-sec" id="' + s.id + '" aria-labelledby="h-' + s.id + '"><h2 id="h-' + s.id + '"><span class="rn">' + s.roman + ".</span>" + esc(s.title) + "</h2>" + body + "</section>";
  }).join("");

  $("#footLotus").innerHTML = lotusSVG({ open: 0.8, pad: true });
  $("#footClosing").textContent = D.footer.closing;
  $("#footSign").textContent = D.footer.signoff + " · " + m.author;
  $("#footMeta1").textContent = m.courseName + " · " + m.classCode + " · Giảng viên " + m.lecturer;
  $("#footMeta2").textContent = m.school + " · " + m.place + ", " + m.date;
  $("#printBtn").addEventListener("click", function () { window.print(); });

  /* bản in đầy đủ 10 tuần */
  $("#printWeeks").innerHTML = '<div class="wrap"><h2 class="h2">Phần 1 · Hành trình 10 tuần</h2>' + D.weeks.map(function (w) {
    var rv = w.review;
    return '<div class="pw prose"><h3>Tuần ' + w.num + ": " + esc(w.title) + '</h3><p class="theme">' + esc(w.theme) + "</p>" +
      "<h5>Chiêm nghiệm lý thuyết &amp; trải nghiệm cá nhân</h5>" + blocks(w.reflection) +
      "<h5>Cảm nhận Book/Film Review</h5>" + (rv ? "<p><strong>" + esc(rv.works.map(function (x) { return x.title + " (" + x.by + ")"; }).join("; ")) + "</strong>" + (rv.group ? " · " + esc(rv.group) : "") + "</p>" + blocks(rv.paragraphs) : "<p>Tuần này chưa có phần review.</p>") +
      "<h5>Câu nói đọng lại</h5>" + (w.quotes || []).map(function (q) { return "<blockquote>" + esc(q.text) + (q.cite ? "<cite>" + esc(q.cite) + "</cite>" : "") + "</blockquote>"; }).join("") + "</div>";
  }).join("") + "</div>";

  /* ---------------------------------------------------------------
     8. Canvas không khí: cánh hoa, bụi nắng, gợn nước
     --------------------------------------------------------------- */
  var ambient = (function () {
    var cv = $("#ambient"), ctx = cv.getContext("2d");
    var W = 0, H = 0, dpr = 1, petals = [], sparks = [], ripples = [], raf = 0, last = 0;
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
      // bụi nắng / đèn lồng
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
      // cánh hoa trôi
      for (var i = 0; i < petals.length; i++) {
        var p = petals[i];
        p.ph += 0.01 * f;
        p.x += (p.vx + Math.sin(p.ph) * 0.35) * f * p.z; p.y += p.vy * f * p.z; p.rot += p.vr * f;
        if (p.y > H + 30 || p.x > W + 30) { var n = newPetal(false); n.x = Math.random() * W * 0.9 - 40; petals[i] = n; }
        drawPetal(p, t);
      }
      // gợn nước theo con trỏ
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
      setAct: function (name) { if (palettes[name]) target = palettes[name]; },
      start: function () {
        size(); seed();
        window.addEventListener("resize", function () { size(); seed(); }, { passive: true });
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerdown", function (e) { lastRip.t = 0; onMove(e); }, { passive: true });
        raf = requestAnimationFrame(frame);
      },
      stop: function () { cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); }
    };
    return api;
  })();
  if (!reduce.matches) ambient.start();
  reduce.addEventListener && reduce.addEventListener("change", function (e) { if (e.matches) ambient.stop(); else ambient.start(); });

  /* ---------------------------------------------------------------
     9. Nav, tiến độ đọc, mục lục
     --------------------------------------------------------------- */
  var nav = $("#nav"), bar = $("#progress"), ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var st = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? st / max : 0).toFixed(4) + ")";
      nav.classList.toggle("solid", st > 24);
      // chữ nav sáng khi đi qua hai hồi tối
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
    var navMap = { "hanh-trinh": 1, "biet-on": 1, "final": 1, "khong-gian": 1 };
    var secIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) $$("#navLinks a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(navMap).forEach(function (id) { secIO.observe(document.getElementById(id)); });
    var tocIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) $$("#toc a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-toc") === e.target.id); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $$(".fr-sec").forEach(function (s) { tocIO.observe(s); });
    // hồi hiện tại cho canvas (dùng khi không có ScrollTrigger)
    var actIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) ambient.setAct(e.target.getAttribute("data-act")); });
    }, { rootMargin: "-50% 0px -50% 0px" });
    $$("[data-act]").forEach(function (s) { actIO.observe(s); });
  }

  /* nút: ánh hồng nhẹ theo con trỏ */
  if (finePointer) $$(".btn").forEach(function (b) {
    b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); b.style.setProperty("--mx", (e.clientX - r.left) + "px"); b.style.setProperty("--my", (e.clientY - r.top) + "px"); });
  });

  /* ---------------------------------------------------------------
     10. Dừng lại & thở (4 · 4 · 6)
     --------------------------------------------------------------- */
  var sanct = $("#breath"), bPhase = $("#bPhase"), bCount = $("#bCount"), bCycles = $("#bCycles"), bLotusHost = $("#bLotus");
  bLotusHost.innerHTML = lotusSVG({ open: 1, veins: true, closed: true });
  var bSvg = bLotusHost.firstChild;
  var steps = [{ t: "Hít vào", s: 4, cls: "inhale" }, { t: "Giữ", s: 4, cls: "hold" }, { t: "Thở ra", s: 6, cls: "exhale" }];
  var bTimers = [], cycles = 0, breathOpener = null;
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
     11. Bàn phím: ESC, bẫy focus, ← → trong trình đọc
     --------------------------------------------------------------- */
  document.addEventListener("keydown", function (e) {
    var breathOn = !sanct.hidden, readerOn = reader.classList.contains("on");
    if (e.key === "Escape") {
      if (breathOn) closeBreath(); else if (readerOn) closeReader(); else if (nav.classList.contains("open")) menuBtn.click();
      return;
    }
    var dlg = breathOn ? sanct : (readerOn ? reader : null);
    if (!dlg) return;
    if (e.key === "Tab") {
      var f = $$('button:not([disabled]),a[href],input,[tabindex]:not([tabindex="-1"])', dlg).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    if (readerOn && !breathOn && document.activeElement.getAttribute("role") !== "tab") {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    }
  });

  /* deep link #tuan-3 */
  function fromHash() { var mt = location.hash.match(/^#tuan-(\d+)$/); if (mt) openReader(+mt[1]); }
  window.addEventListener("hashchange", fromHash);
  fromHash();

  /* ---------------------------------------------------------------
     12. Bình minh: hoa nở khi trang mở (CSS, có hoặc không có GSAP)
     --------------------------------------------------------------- */
  var heroSvg = $("#heroLotus svg");
  requestAnimationFrame(function () { setTimeout(function () { heroSvg.classList.remove("closed"); }, 250); });

  /* ---------------------------------------------------------------
     13. GSAP + ScrollTrigger: câu chuyện bốn hồi theo cuộn
     --------------------------------------------------------------- */
  function setBloom(el, v) { if (el) el.style.setProperty("--b", v.toFixed(3)); }
  function choreograph() {
    if (!window.gsap || !window.ScrollTrigger) return false;
    gsap.registerPlugin(ScrollTrigger);
    var mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      // Hồi I: chữ hiện lên từ mặt nước
      var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-title .ln > span", { yPercent: 112, duration: 1.5, stagger: 0.14 }, 0.1)
        .from([".hero-course", ".hero-lead", ".hero-actions", ".author"], { opacity: 0, y: 18, duration: 1.2, stagger: 0.09 }, 0.55)
        .from(".hero-lotus .halo", { scale: 0.7, opacity: 0, duration: 2.2 }, 0)
        .from(".hero-quote", { opacity: 0, y: 14, duration: 1.2 }, 1.2);
      // lưới an toàn: tab nền hoặc máy chậm làm khung hình bị bóp, chữ vẫn phải hiện
      setTimeout(function () { if (tl.progress() < 1) tl.progress(1); }, 4000);

      // chiều sâu màu nước khi cuộn qua bình minh
      gsap.to("#heroLotus", { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero .mist.m1", { yPercent: 30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".inspo-hero", { yPercent: 8, scale: 1.04, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      // thân sen mọc: từ bùn lên hoa
      gsap.fromTo(".stem", { "--grow": 0 }, { "--grow": 1, ease: "none", scrollTrigger: { trigger: ".stem", start: "top 75%", end: "bottom 55%", scrub: 0.6 } });

      // Hồi II: đoá sen ở đầu hồ nở theo nhịp cuộn
      var jb = $("#journeyBloom svg"); setBloom(jb, 0);
      ScrollTrigger.create({ trigger: ".journey-head", start: "top 90%", end: "top 30%", scrub: 0.8, onUpdate: function (s) { setBloom(jb, s.progress); } });
      gsap.to(".fan", { rotate: 8, yPercent: 20, ease: "none", scrollTrigger: { trigger: ".journey", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".inspo-pond", { yPercent: -6, ease: "none", scrollTrigger: { trigger: ".journey", start: "top bottom", end: "bottom top", scrub: true } });

      // Hồi III: đèn trôi chậm hơn mặt nước
      gsap.to(".lantern-paint .glow", { yPercent: -40, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".gratitude", start: "top bottom", end: "bottom top", scrub: true } });

      // Hồi IV: mặt trời lên, sen tổng kết nở
      var fb = $("#finalBloom svg"); setBloom(fb, 0);
      ScrollTrigger.create({ trigger: ".final-banner", start: "top 85%", end: "center 45%", scrub: 0.8, onUpdate: function (s) { setBloom(fb, s.progress); } });
      gsap.fromTo(".sun-paint .sun", { yPercent: 40, scale: 0.8 }, { yPercent: -10, scale: 1, ease: "none", scrollTrigger: { trigger: ".final", start: "top bottom", end: "top top", scrub: true } });

      return function () { setBloom(jb, 1); setBloom(fb, 1); };
    });

    // đổi bảng màu canvas theo hồi (cả khi giảm chuyển động, canvas đã tắt thì vô hại)
    $$("[data-act]").forEach(function (sec) {
      ScrollTrigger.create({ trigger: sec, start: "top 55%", end: "bottom 55%", onToggle: function (s) { if (s.isActive) ambient.setAct(sec.getAttribute("data-act")); } });
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
    return true;
  }
  if (!choreograph()) {
    // CDN chưa sẵn sàng: thử lại khi trang tải xong, không thì vẫn chạy bản tĩnh
    window.addEventListener("load", function () { choreograph(); });
  }

  /* in: mở hết mọi thứ */
  window.addEventListener("beforeprint", function () { setBloom($("#journeyBloom svg"), 1); setBloom($("#finalBloom svg"), 1); });
})();
