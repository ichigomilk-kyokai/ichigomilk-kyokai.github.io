/* いちごみるく図鑑 */
(function () {
  "use strict";
  var items = [];

  function dots(n, ch) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += i <= n ? ch : '<span class="off">' + ch + "</span>";
    return s;
  }

  function lv(v) { var n = parseInt(v, 10); return isNaN(n) ? 3 : Math.max(1, Math.min(5, n)); }
  function safeImg(u) {
    u = String(u || "").trim();
    return /^(img\/[\w\-\/.]+|https:\/\/\S+)$/.test(u) && u.indexOf("..") === -1 ? u : "";
  }
  function normalize(z, i) {
    return {
      id: z.id || i + 1, name: String(z.name || ""), maker: String(z.maker || ""), image: safeImg(z.image),
      review: String(z.review || ""), comment: String(z.comment || ""), date: z.date || "",
      sweet: lv(z.sweet), berry: lv(z.berry), milk: lv(z.milk), recommend: lv(z.recommend)
    };
  }

  function card(z, i) {
    var img = z.image
      ? '<img src="' + IKM.esc(z.image) + '" alt="' + IKM.esc(z.name) + 'の写真" loading="lazy">'
      : '<img class="ph" src="img/bottle.svg" alt="">';
    return '<article class="z-card"><div class="z-card__no"><span>No.' + String(z.id).padStart(3, "0") + "</span><span>" + IKM.formatDate(z.date) + "</span></div>" +
      '<div class="z-card__img">' + img + "</div>" +
      '<div class="z-card__body"><h3 class="z-card__name">' + IKM.esc(z.name) + "</h3>" +
      (z.maker ? '<p class="z-card__maker">' + IKM.esc(z.maker) + "</p>" : "") +
      (z.comment ? '<p class="z-card__comment">「' + IKM.esc(z.comment) + "」</p>" : "") +
      '<div class="meters">' +
      '<div class="meter"><span>甘さ</span><span class="meter__dots" aria-label="5段階中' + z.sweet + '">' + dots(z.sweet, "●") + "</span></div>" +
      '<div class="meter"><span>いちご感</span><span class="meter__dots" aria-label="5段階中' + z.berry + '">' + dots(z.berry, "🍓") + "</span></div>" +
      '<div class="meter"><span>ミルク感</span><span class="meter__dots" aria-label="5段階中' + z.milk + '">' + dots(z.milk, "●") + "</span></div>" +
      '<div class="meter"><span>おすすめ度</span><span class="recommend" aria-label="5段階中' + z.recommend + '">' + dots(z.recommend, "★") + "</span></div>" +
      "</div>" +
      (z.review ? '<p class="z-card__review">' + IKM.esc(z.review).replace(/\n/g, "<br>") + "</p>" : "") +
      "</div></article>";
  }

  function render() {
    var list = document.getElementById("zukan-list");
    var q = document.getElementById("zq").value.trim().toLowerCase();
    var sort = document.getElementById("zsort").value;
    var arr = items.filter(function (z) {
      return !q || (z.name + " " + z.maker).toLowerCase().indexOf(q) !== -1;
    });
    var key = { rec: "recommend", sweet: "sweet", berry: "berry", milk: "milk" }[sort];
    if (key) arr.sort(function (a, b) { return b[key] - a[key] || b.id - a.id; });
    list.innerHTML = arr.length
      ? '<div class="zukan-grid">' + arr.map(card).join("") + "</div>"
      : '<div class="empty"><img src="img/icon-search.svg" alt=""><p class="empty__title">見つかりませんでした</p><p>「' + IKM.esc(q) + "」に当てはまるいちごみるくは、まだ図鑑にありません。</p></div>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var list = document.getElementById("zukan-list");
    IKM.data("zukan").then(function (d) {
      items = (d || []).filter(function (z) { return z && z.name && !z.draft; }).map(normalize);
      if (!items.length) {
        list.innerHTML = '<div class="empty"><span class="sticker">COMING SOON</span><img src="img/glass.svg" alt="">' +
          '<p class="empty__title">図鑑は現在準備中！</p>' +
          "<p>協会員がせっせといちごみるくを飲んで、データを集めています。<br>（つまり、飲むのに忙しいということです）</p>" +
          "<p>最初の1ページ目が載るまで、もう少々お待ちください。</p></div>";
        return;
      }
      document.getElementById("zukan-tools").hidden = false;
      document.getElementById("zq").addEventListener("input", render);
      document.getElementById("zsort").addEventListener("change", render);
      render();
    }).catch(function () {
      list.innerHTML = '<p class="loading">図鑑を読み込めませんでした。</p>';
    });
  });
})();
