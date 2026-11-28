/* いちごみるく協会 共通スクリプト（ヘッダー・フッター・ロゴ・データ読み込み） */
(function () {
  "use strict";

  var NAV = [
    { href: "index.html", label: "トップ", key: "index" },
    { href: "about.html", label: "協会について", key: "about" },
    { href: "activities.html", label: "活動紹介", key: "activities" },
    { href: "zukan.html", label: "いちごみるく図鑑", key: "zukan" },
    { href: "members.html", label: "会員紹介", key: "members" },
    { href: "news.html", label: "活動日記", key: "news" },
    { href: "fun.html", label: "おたのしみ", key: "fun" },
    { href: "join.html", label: "入会する", key: "join", cls: "gnav__join" }
  ];

  var FOOTER_NAV = [
    { href: "index.html", label: "トップページ" },
    { href: "about.html", label: "協会について" },
    { href: "greeting.html", label: "会長挨拶" },
    { href: "activities.html", label: "活動紹介" },
    { href: "zukan.html", label: "いちごみるく図鑑" },
    { href: "members.html", label: "会員紹介" },
    { href: "join.html", label: "入会案内" },
    { href: "news.html", label: "お知らせ・活動日記" },
    { href: "fun.html", label: "占い・検定" },
    { href: "join.html#card", label: "デジタル会員証" },
    { href: "contact.html", label: "お問い合わせ" }
  ];

  var HITOKOTO = [
    "本日も平和にいちごみるくを飲みましょう。",
    "牛乳といちごの出会いに感謝。",
    "甘さは正義。",
    "世界平和といちごみるく。",
    "迷ったら、いちごみるく。",
    "ストローは、心の架け橋。",
    "冷やしてもよし、ぬるくてもよし。",
    "いちごみるくに、休肝日はいりません。",
    "ピンク色は、やさしさの色。",
    "おかわりは、自己責任で。"
  ];

  var IKM = (window.IKM = {});

  IKM.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* data/ フォルダの JSON を読む（GitHub Pages ではこれがデータベース代わり） */
  var cache = {};
  IKM.data = function (name) {
    if (!cache[name]) {
      cache[name] = fetch("data/" + name + ".json", { cache: "no-cache" }).then(function (res) {
        if (!res.ok) throw new Error("data/" + name + ".json を読み込めませんでした");
        return res.json();
      });
    }
    return cache[name];
  };

  /* 安全なリンクだけ通す（https:// と mailto: のみ） */
  IKM.safeUrl = function (u) {
    u = String(u || "").trim();
    return /^(https:\/\/|mailto:)/i.test(u) ? u : "";
  };

  /* 日付の新しい順（同じ日なら id の大きい順）。非公開（"draft": true）は除く */
  IKM.sortNews = function (items) {
    return (items || []).filter(function (n) { return n && n.title && !n.draft; }).sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date)) || (b.id || 0) - (a.id || 0);
    });
  };

  IKM.formatDate = function (iso) {
    if (!iso) return "";
    var m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return iso;
    return m[1] + "." + m[2] + "." + m[3];
  };

  IKM.randomHitokoto = function () {
    return HITOKOTO[Math.floor(Math.random() * HITOKOTO.length)];
  };
  IKM.HITOKOTO = HITOKOTO;

  /* ---------- ロゴ（ページのフォントで描くためインラインSVG） ---------- */
  var logoCount = 0;
  IKM.logoSVG = function (opts) {
    opts = opts || {};
    var id = "lg" + (++logoCount);
    var dark = opts.dark;
    var ink = dark ? "#FFF6E5" : "#4A2C21";
    return (
      '<svg class="ikm-logo" viewBox="0 0 520 330" role="img" aria-label="いちごみるく協会 ロゴ">' +
      "<defs>" +
      '<path id="' + id + 'a" d="M152 140 A108 108 0 0 1 368 140"/>' +
      "</defs>" +
      // 背景の後光
      '<g opacity="' + (dark ? ".25" : ".9") + '">' +
      '<circle cx="260" cy="140" r="132" fill="#FFF6E5" stroke="' + ink + '" stroke-width="4"/>' +
      '<circle cx="260" cy="140" r="120" fill="none" stroke="#D7263D" stroke-width="2.5" stroke-dasharray="3 7"/>' +
      "</g>" +
      '<text font-family="Dela Gothic One, sans-serif" font-size="18" letter-spacing="4" fill="#D7263D" text-anchor="middle">' +
      '<textPath href="#' + id + 'a" startOffset="50%">ICHIGO MILK KYOKAI</textPath></text>' +
      '<image href="img/emblem.svg" x="178" y="58" width="164" height="164"/>' +
      // リボン
      '<g stroke="' + ink + '" stroke-width="5" stroke-linejoin="round">' +
      '<path d="M40 222 L92 222 L92 294 L40 294 L60 258Z" fill="#A8172B"/>' +
      '<path d="M480 222 L428 222 L428 294 L480 294 L460 258Z" fill="#A8172B"/>' +
      '<path d="M74 208 Q260 180 446 208 L446 284 Q260 256 74 284Z" fill="#D7263D"/>' +
      "</g>" +
      '<text x="260" y="262" font-family="Dela Gothic One, sans-serif" font-size="52" fill="#FFF6E5" text-anchor="middle" ' +
      'stroke="#4A2C21" stroke-width="3" paint-order="stroke" letter-spacing="2">いちごみるく協会</text>' +
      '<text x="260" y="320" font-family="Zen Maru Gothic, sans-serif" font-weight="700" font-size="17" fill="' + ink + '" text-anchor="middle" letter-spacing="6">公式・EST.2026</text>' +
      "</svg>"
    );
  };

  /* ---------- ヘッダー ---------- */
  function currentKey() {
    var f = location.pathname.split("/").pop().replace(/\.html$/, "");
    return f || "index";
  }

  function renderHeader() {
    var el = document.getElementById("site-header");
    if (!el) return;
    var key = currentKey();
    var ticker = HITOKOTO.concat(["ただいま協会員募集中（入会無料）", "いちごとミルクに、今日も乾杯。"]);
    var tick = ticker.map(function (t) { return "<span>🍓 " + IKM.esc(t) + "</span>"; }).join("");
    var links = NAV.map(function (n) {
      return '<li class="' + (n.cls || "") + '"><a href="' + n.href + '"' + (n.key === key ? ' aria-current="page"' : "") + ">" + n.label + "</a></li>";
    }).join("");
    el.className = "site-header";
    el.innerHTML =
      '<div class="ticker" aria-hidden="true"><div class="ticker__inner">' + tick + tick + "</div></div>" +
      '<div class="site-header__bar"><div class="wrap site-header__inner">' +
      '<a class="brand" href="index.html"><img class="brand__mark" src="img/emblem.svg" alt="" width="50" height="50">' +
      '<span class="brand__name"><small>ICHIGO MILK KYOKAI</small>いちごみるく協会</span></a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="gnav"><span class="menu-btn__lines"><i></i></span>MENU</button>' +
      '<nav class="gnav" id="gnav" aria-label="メインメニュー"><ul>' + links + "</ul></nav>" +
      '<div class="nav-backdrop"></div>' +
      "</div></div>" +
      '<div class="awning" aria-hidden="true"></div>';

    var btn = el.querySelector(".menu-btn");
    function setOpen(open) {
      document.body.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
    }
    btn.addEventListener("click", function () { setOpen(!document.body.classList.contains("menu-open")); });
    el.querySelector(".nav-backdrop").addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- フッター ---------- */
  var SNS_LABEL = { x: "X（旧Twitter）", instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", line: "LINE" };

  function renderFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    el.className = "site-footer";
    el.innerHTML =
      '<div class="wrap footer-grid">' +
      '<div class="footer-brand"><div class="footer-logo">' + IKM.logoSVG({ dark: true }) + "</div>" +
      "<p>「いちごとミルクに、今日も乾杯。」</p></div>" +
      '<nav class="footer-nav" aria-label="フッターメニュー"><h4>MENU</h4><ul>' +
      FOOTER_NAV.map(function (n) { return '<li><a href="' + n.href + '">' + n.label + "</a></li>"; }).join("") +
      "</ul></nav>" +
      '<div class="footer-sns"><h4>SNS</h4><div id="sns-slot"><p class="sns-note">読み込み中…</p></div></div>' +
      "</div>" +
      '<p class="copyright">© <span id="y"></span> いちごみるく協会 公式ホームページ</p>';
    el.querySelector("#y").textContent = new Date().getFullYear();

    IKM.data("settings").then(function (d) {
      var s = d.sns || {};
      var items = Object.keys(SNS_LABEL).filter(function (k) { return IKM.safeUrl(s[k]); }).map(function (k) {
        return '<li><a href="' + IKM.esc(IKM.safeUrl(s[k])) + '" target="_blank" rel="noopener noreferrer">' + SNS_LABEL[k] + "</a></li>";
      });
      document.getElementById("sns-slot").innerHTML = items.length
        ? '<ul class="sns-list">' + items.join("") + "</ul>"
        : '<p class="sns-note">SNSアカウントは準備中です。<br>開設したらここでお知らせします！</p>';
    }).catch(function () {
      document.getElementById("sns-slot").innerHTML = '<p class="sns-note">SNSアカウントは準備中です。</p>';
    });
  }

  function renderLogos() {
    var nodes = document.querySelectorAll("[data-logo]");
    for (var i = 0; i < nodes.length; i++) nodes[i].innerHTML = IKM.logoSVG({ dark: nodes[i].dataset.logo === "dark" });
  }

  function renderHitokoto() {
    var nodes = document.querySelectorAll("[data-hitokoto]");
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = IKM.randomHitokoto();
  }

  /* ---------- 会員アイコン（似顔絵風いちご） ---------- */
  var ICON_COLORS = [
    ["#E23B4E", "#FBD5DE"], ["#F4A7B9", "#FFF6E5"], ["#D7263D", "#BFE3D0"],
    ["#E87D97", "#FFE9B0"], ["#C2334A", "#E6F3EC"], ["#F06A82", "#F3E7CF"]
  ];
  IKM.avatarSVG = function (seed) {
    var n = Math.abs(parseInt(seed, 10) || 0);
    var c = ICON_COLORS[n % ICON_COLORS.length];
    var faces = [
      '<path d="M42 66 Q50 73 58 66" fill="none" stroke="#4A2C21" stroke-width="3" stroke-linecap="round"/>',
      '<ellipse cx="50" cy="68" rx="5" ry="4" fill="#4A2C21"/>',
      '<path d="M42 66 Q50 62 58 66" fill="none" stroke="#4A2C21" stroke-width="3" stroke-linecap="round"/><path d="M47 66 L53 66" stroke="#FF9AAE" stroke-width="3"/>',
      '<path d="M43 64 Q50 76 57 64Z" fill="#4A2C21"/>'
    ];
    var eyes = (n >> 2) % 2 === 0
      ? '<ellipse cx="40" cy="56" rx="3.2" ry="4.4" fill="#4A2C21"/><ellipse cx="60" cy="56" rx="3.2" ry="4.4" fill="#4A2C21"/>'
      : '<path d="M35 57 Q40 51 45 57 M55 57 Q60 51 65 57" fill="none" stroke="#4A2C21" stroke-width="3" stroke-linecap="round"/>';
    return (
      '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="' + c[1] + '"/>' +
      '<path d="M50 94 C24 84 12 62 16 42 C19 28 32 24 50 30 C68 24 81 28 84 42 C88 62 76 84 50 94Z" fill="' + c[0] + '" stroke="#4A2C21" stroke-width="3.2"/>' +
      '<path d="M50 32 L38 20 L47 23 L45 10 L54 21 L62 9 L60 24 L70 19 L60 32Z" fill="#6DBE8C" stroke="#4A2C21" stroke-width="3" stroke-linejoin="round"/>' +
      eyes + faces[n % faces.length] +
      '<ellipse cx="31" cy="66" rx="5" ry="3" fill="#FF9AAE" opacity=".9"/><ellipse cx="69" cy="66" rx="5" ry="3" fill="#FF9AAE" opacity=".9"/>' +
      '<g fill="#FFE7A3"><ellipse cx="30" cy="78" rx="1.8" ry="2.6"/><ellipse cx="70" cy="78" rx="1.8" ry="2.6"/><ellipse cx="50" cy="84" rx="1.8" ry="2.6"/></g>' +
      "</svg>"
    );
  };

  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
    renderLogos();
    renderHitokoto();
  });
})();
