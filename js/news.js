/* お知らせ・活動日記（data/news.json） */
(function () {
  "use strict";
  var CATS = ["お知らせ", "新しい協会員", "おすすめ商品", "飲んだ記録", "新商品発見", "交流会"];
  var CAT_CLS = { "新しい協会員": "cat-chip--mint", "交流会": "cat-chip--yellow", "新商品発見": "cat-chip--mint" };

  function chip(c) { return '<span class="cat-chip ' + (CAT_CLS[c] || "") + '">' + IKM.esc(c) + "</span>"; }
  function excerpt(b) { var t = String(b || "").replace(/\s+/g, " "); return t.length > 80 ? t.slice(0, 80) + "…" : t; }
  function bodyHTML(text) {
    return String(text || "").split(/\n{2,}/).map(function (p) {
      return "<p>" + IKM.esc(p).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  function list(root, all, cat) {
    var cats = CATS.slice();
    all.forEach(function (n) { if (n.category && cats.indexOf(n.category) === -1) cats.push(n.category); });
    var items = all.filter(function (n) { return !cat || n.category === cat; });
    var filters = '<div class="cat-filter">' + [""].concat(cats).map(function (c) {
      return '<button type="button" data-cat="' + IKM.esc(c) + '" aria-pressed="' + (c === cat) + '">' + (c ? IKM.esc(c) : "すべて") + "</button>";
    }).join("") + "</div>";
    var body = items.length
      ? '<div class="post-list">' + items.map(function (n) {
          return '<a class="post-card" href="news.html?id=' + encodeURIComponent(n.id) + '"><div class="post-meta"><span>' + IKM.formatDate(n.date) + "</span>" + chip(n.category) +
            "</div><h3>" + IKM.esc(n.title) + "</h3><p>" + IKM.esc(excerpt(n.body)) + "</p></a>";
        }).join("") + "</div>"
      : '<div class="empty"><img src="img/icon-record.svg" alt=""><p class="empty__title">このカテゴリの日記は<br>まだありません</p><p>気が向いたら書きます。</p></div>';
    root.innerHTML = filters + body;
    Array.prototype.forEach.call(root.querySelectorAll(".cat-filter button"), function (b) {
      b.addEventListener("click", function () { list(root, all, b.dataset.cat); });
    });
  }

  function detail(root, n) {
    if (!n) {
      root.innerHTML = '<div class="empty"><img src="img/strawberry.svg" alt=""><p class="empty__title">記事が見つかりませんでした</p><a class="btn btn--cream btn--sm" href="news.html">一覧へ戻る</a></div>';
      return;
    }
    document.title = n.title + "｜いちごみるく協会";
    document.getElementById("news-h").textContent = "活動日記";
    document.getElementById("news-sub").textContent = IKM.formatDate(n.date);
    root.innerHTML = '<article class="article frame"><div class="post-meta">' + chip(n.category) + "<span>" + IKM.formatDate(n.date) + "</span></div>" +
      '<h2 class="retro-h retro-h--brown mt-1" style="font-size:clamp(22px,4vw,32px)">' + IKM.esc(n.title) + "</h2>" +
      '<div class="article__body">' + bodyHTML(n.body) + "</div></article>" +
      '<p class="center mt-2"><a class="btn btn--cream btn--sm" href="news.html">← 日記の一覧へ</a></p>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("news-root");
    var id = new URLSearchParams(location.search).get("id");
    IKM.data("news").then(function (items) {
      items = IKM.sortNews(items);
      if (id) detail(root, items.filter(function (n) { return String(n.id) === id; })[0]);
      else list(root, items, "");
    }).catch(function () {
      root.innerHTML = '<p class="loading">日記を読み込めませんでした。</p>';
    });
  });
})();
