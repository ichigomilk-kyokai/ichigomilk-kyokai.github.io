/* お問い合わせ先（data/settings.json の contact_email と SNS を表示） */
(function () {
  "use strict";
  var LABEL = { x: "X（旧Twitter）", instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", line: "LINE" };
  document.addEventListener("DOMContentLoaded", function () {
    var slot = document.getElementById("contact-slot");
    IKM.data("settings").then(function (s) {
      var html = "";
      var mail = String(s.contact_email || "").trim();
      if (/^[^@\s<>"']+@[^@\s<>"']+\.[^@\s<>"']+$/.test(mail)) {
        html += '<p class="mt-0"><b>メール</b></p><a class="btn btn--red" href="mailto:' + IKM.esc(mail) + '">📮 ' + IKM.esc(mail) + "</a>";
      }
      var sns = s.sns || {};
      var links = Object.keys(LABEL).filter(function (k) { return IKM.safeUrl(sns[k]).indexOf("https://") === 0; }).map(function (k) {
        return '<a class="btn btn--cream btn--sm" href="' + IKM.esc(sns[k]) + '" target="_blank" rel="noopener noreferrer">' + LABEL[k] + "</a>";
      });
      if (links.length) html += '<p class="mt-2"><b>SNS（DM・メッセージでもOK）</b></p><div class="btn-row">' + links.join("") + "</div>";
      slot.innerHTML = html || '<div class="empty" style="border-width:2px"><img src="img/icon-talk.svg" alt=""><p class="empty__title">お問い合わせ窓口は準備中です</p><p>連絡先が決まりしだい、ここでお知らせします。</p></div>';
    }).catch(function () {
      slot.innerHTML = '<p class="loading">連絡先を読み込めませんでした。</p>';
    });
  });
})();
