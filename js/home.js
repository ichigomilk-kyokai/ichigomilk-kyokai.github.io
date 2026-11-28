/* トップページ：最新のお知らせ（data/news.json） */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var ul = document.getElementById("home-news");
    if (!ul) return;
    IKM.data("news").then(function (items) {
      items = IKM.sortNews(items).slice(0, 5);
      if (!items.length) {
        ul.innerHTML = '<li class="loading">お知らせはまだありません。</li>';
        return;
      }
      ul.innerHTML = items.map(function (n) {
        return '<li class="news-item"><a href="news.html?id=' + encodeURIComponent(n.id) + '">' +
          '<span class="news-item__date">' + IKM.formatDate(n.date) + "</span>" +
          '<span><span class="cat-chip">' + IKM.esc(n.category) + "</span></span>" +
          '<span class="news-item__title">' + IKM.esc(n.title) + "</span></a></li>";
      }).join("");
    }).catch(function () {
      ul.innerHTML = '<li class="loading">お知らせを読み込めませんでした。</li>';
    });
  });
})();
