/* 会員紹介 */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("member-list");
    IKM.data("members").then(function (d) {
      var items = (d || []).filter(function (m) { return m && m.nickname; });
      if (!items.length) {
        root.innerHTML = '<div class="empty"><span class="sticker sticker--pink">募集中</span><img src="img/icon-gather.svg" alt="">' +
          '<p class="empty__title">紹介できる仲間を<br>ただいま募集中！</p>' +
          "<p>掲載を希望してくださった協会員を、ここでご紹介していきます。<br>載ってみたい方は<a href='contact.html'>お問い合わせ</a>の連絡先からどうぞ。</p>" +
          '<a class="btn btn--red mt-1" href="join.html">🍓 入会して載ってみる</a></div>';
        return;
      }
      root.innerHTML = '<div class="member-grid">' + items.map(function (m, i) {
        return '<article class="m-card"><div class="m-card__icon">' + IKM.avatarSVG(m.icon != null ? m.icon : i) + "</div>" +
          '<h3 class="m-card__name">' + IKM.esc(m.nickname) + "</h3>" +
          (m.since ? '<p class="m-card__no">' + IKM.esc(IKM.formatDate(m.since)) + " 入会</p>" : '<p class="m-card__no">いちごみるく協会員</p>') +
          (m.favorite ? '<p class="m-card__fav">好きないちごみるく：<b>' + IKM.esc(m.favorite) + "</b></p>" : "") +
          (m.love ? '<p class="m-card__love">' + IKM.esc(m.love) + "</p>" : "") +
          "</article>";
      }).join("") + "</div>";
    }).catch(function () {
      root.innerHTML = '<p class="loading">会員紹介を読み込めませんでした。</p>';
    });
  });
})();
