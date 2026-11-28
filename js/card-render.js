/* デジタル会員証（牛乳瓶ラベル風）を canvas に描画 */
(function () {
  "use strict";
  var W = 1120, H = 700;

  function loadImg(src) {
    return new Promise(function (res, rej) {
      var i = new Image();
      i.onload = function () { res(i); };
      i.onerror = rej;
      i.src = src;
    });
  }

  function loadFonts(nickname) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var head = "いちごみるく協会会員証番号入日MEMBER'SCARDNo.0123456789";
    return Promise.all([
      document.fonts.load('40px "Dela Gothic One"', head),
      document.fonts.load('700 40px "Zen Maru Gothic"', nickname + "お名前入会日会員資格いちごみるくが好きいちごとミルクに、今日も乾杯。公式" + "0123456789.・"),
      document.fonts.load('40px "Yusei Magic"', "いちごとミルクに、今日も乾杯。")
    ]).catch(function () {});
  }

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function fitText(ctx, text, maxW, size, family) {
    var s = size;
    do { ctx.font = family.replace("{s}", s); s -= 2; } while (ctx.measureText(text).width > maxW && s > 18);
  }

  window.IKM = window.IKM || {};
  IKM.drawCard = function (canvas, m) {
    var ctx = canvas.getContext("2d");
    canvas.width = W; canvas.height = H;
    return Promise.all([loadFonts(m.nickname), loadImg("img/emblem.svg")]).then(function (r) {
      var emblem = r[1];
      var brown = "#4A2C21", red = "#D7263D", pink = "#F4A7B9", cream = "#FFF6E5", mint = "#BFE3D0";

      // 背景：サンバースト
      ctx.fillStyle = pink; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.translate(250, 330);
      for (var i = 0; i < 36; i++) {
        ctx.rotate(Math.PI / 18);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1400, -60); ctx.lineTo(1400, 60); ctx.closePath();
        ctx.fillStyle = i % 2 ? "#FBD5DE" : pink; ctx.fill();
      }
      ctx.restore();

      // 外枠
      ctx.lineWidth = 10; ctx.strokeStyle = brown; rr(ctx, 5, 5, W - 10, H - 10, 34); ctx.stroke();

      // ラベル本体
      ctx.fillStyle = cream; rr(ctx, 450, 60, 620, 520, 24); ctx.fill();
      ctx.lineWidth = 6; ctx.stroke();
      ctx.setLineDash([6, 10]); ctx.lineWidth = 3; ctx.strokeStyle = red; rr(ctx, 466, 76, 588, 488, 16); ctx.stroke(); ctx.setLineDash([]);

      // エンブレム（牛乳瓶のフタ風）
      ctx.save(); ctx.beginPath(); ctx.arc(250, 330, 190, 0, Math.PI * 2); ctx.fillStyle = cream; ctx.fill();
      ctx.lineWidth = 8; ctx.strokeStyle = brown; ctx.stroke(); ctx.restore();
      ctx.drawImage(emblem, 82, 162, 336, 336);

      // 見出し
      ctx.fillStyle = red; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
      ctx.font = '18px "Dela Gothic One", sans-serif';
      ctx.fillText("★ ICHIGO MILK KYOKAI  MEMBER'S CARD ★", 760, 122);
      ctx.font = '56px "Dela Gothic One", sans-serif';
      ctx.lineWidth = 10; ctx.strokeStyle = brown; ctx.lineJoin = "round";
      ctx.strokeText("いちごみるく協会", 760, 196); ctx.fillText("いちごみるく協会", 760, 196);
      ctx.fillStyle = brown; ctx.font = '30px "Dela Gothic One", sans-serif'; ctx.fillText("会 員 証", 760, 244);

      // 項目
      ctx.textAlign = "left";
      function line(y, label, value, big, maxW) {
        ctx.fillStyle = mint; rr(ctx, 500, y - 34, 130, 46, 10); ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = brown; ctx.stroke();
        ctx.fillStyle = brown; ctx.font = '700 22px "Zen Maru Gothic", sans-serif'; ctx.textAlign = "center";
        ctx.fillText(label, 565, y - 3); ctx.textAlign = "left";
        ctx.fillStyle = big ? red : brown;
        fitText(ctx, value, maxW || 380, big ? 46 : 40, big ? '{s}px "Dela Gothic One", sans-serif' : '700 {s}px "Zen Maru Gothic", sans-serif');
        ctx.fillText(value, 650, y + 2);
        ctx.strokeStyle = "rgba(74,44,33,.35)"; ctx.lineWidth = 3; ctx.setLineDash([3, 8]);
        ctx.beginPath(); ctx.moveTo(650, y + 18); ctx.lineTo(1030, y + 18); ctx.stroke(); ctx.setLineDash([]);
      }
      line(320, "お名前", m.nickname + " 様", true);
      line(400, "入会日", IKM.formatDate ? IKM.formatDate(m.joined_at) : String(m.joined_at).slice(0, 10));
      line(480, "会員資格", "いちごみるくが好き", false, 250);

      // 認定スタンプ
      ctx.save(); ctx.translate(985, 505); ctx.rotate(-0.25);
      ctx.strokeStyle = red; ctx.lineWidth = 5; ctx.globalAlpha = .85;
      ctx.beginPath(); ctx.arc(0, 0, 58, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 49, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = red; ctx.textAlign = "center"; ctx.font = '34px "Dela Gothic One", sans-serif'; ctx.fillText("認定", 0, 4);
      ctx.font = '700 14px "Zen Maru Gothic", sans-serif'; ctx.fillText("いちご印", 0, 30);
      ctx.restore();

      // 下の帯（ひさし柄）
      for (var x = 0; x < W; x += 56) {
        ctx.fillStyle = (x / 56) % 2 ? cream : red;
        ctx.fillRect(x, 610, 56, 80);
      }
      ctx.fillStyle = brown; ctx.fillRect(0, 606, W, 6);
      ctx.fillStyle = cream; rr(ctx, 300, 624, 520, 52, 26); ctx.fill();
      ctx.strokeStyle = brown; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = brown; ctx.textAlign = "center"; ctx.font = '26px "Yusei Magic", sans-serif';
      ctx.fillText("いちごとミルクに、今日も乾杯。", 560, 660);

      ctx.lineWidth = 10; ctx.strokeStyle = brown; rr(ctx, 5, 5, W - 10, H - 10, 34); ctx.stroke();
    });
  };

  IKM.downloadCard = function (canvas, m) {
    var a = document.createElement("a");
    a.download = "ichigomilk-kyokai-card.png";
    a.href = canvas.toDataURL("image/png");
    document.body.appendChild(a); a.click(); a.remove();
  };

  var KEY = "ikm_member_card";
  IKM.saveCard = function (m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} };
  IKM.loadCard = function () {
    try {
      var m = JSON.parse(localStorage.getItem(KEY) || "null");
      if (m && m.nickname && m.joined_at) return m;
    } catch (e) {}
    return null;
  };
  IKM.forgetCard = function () { try { localStorage.removeItem(KEY); } catch (e) {} };
})();
