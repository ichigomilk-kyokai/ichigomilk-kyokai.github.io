/* 占い・ひとこと・検定 */
(function () {
  "use strict";
  var FORTUNES = [
    { luck: "いちご大吉", msg: "今日は濃厚いちごみるく日和！" },
    { luck: "いちご吉", msg: "ラッキーアイテムは赤いストロー！" },
    { luck: "いちご大吉", msg: "本日のいちごみるく運は絶好調！" },
    { luck: "みるく吉", msg: "今日は迷わず甘いものを選びましょう。" },
    { luck: "いちご中吉", msg: "コンビニの新商品棚に、運命の出会いがあるかも。" },
    { luck: "みるく小吉", msg: "牛乳瓶のフタは、丁寧に開けると吉。" },
    { luck: "いちご吉", msg: "ラッキーカラーはいちごミルクピンク。" },
    { luck: "いちご末吉", msg: "ちょっとぬるくなっても、それはそれでおいしい日。" },
    { luck: "いちご大吉", msg: "おかわりが許される日です。" },
    { luck: "みるく中吉", msg: "誰かにいちごみるくの魅力を語ると運気上昇。" },
    { luck: "いちご吉", msg: "ラッキースポットは昔ながらの喫茶店。" },
    { luck: "みるく吉", msg: "グラスを冷やしておくと、いいことがあります。" },
    { luck: "いちご小吉", msg: "ラッキーナンバーは15（いちご）。" },
    { luck: "いちご大吉", msg: "今日のあなたは、ほぼいちごみるく。" }
  ];

  function $(id) { return document.getElementById(id); }

  function setupOmikuji() {
    var btn = $("omikuji-btn"), box = $("omikuji");
    if (!btn || !box) return;
    var last = -1;
    btn.addEventListener("click", function () {
      var i;
      do { i = Math.floor(Math.random() * FORTUNES.length); } while (i === last && FORTUNES.length > 1);
      last = i;
      box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
      box.innerHTML = '<div><span class="luck">' + IKM.esc(FORTUNES[i].luck) + "</span>" + IKM.esc(FORTUNES[i].msg) +
        "<small>※ 占いはノリです。結果に責任は持てません。</small></div>";
      btn.textContent = "🍓 もう一回占う";
    });
  }

  function setupHitokoto() {
    var btn = $("hitokoto-btn"), box = $("hitokoto-box");
    if (!btn || !box) return;
    btn.addEventListener("click", function () {
      var cur = box.textContent, next;
      do { next = IKM.randomHitokoto(); } while (next === cur && IKM.HITOKOTO.length > 1);
      box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
      box.textContent = next;
    });
  }

  var QUIZ = [
    { q: "いちごは、何科の植物でしょう？", c: ["ウリ科", "バラ科", "ナス科", "ミカン科"], a: 1,
      e: "正解は「バラ科」。りんごや桃、さくらんぼの仲間です。いちごは意外とエレガントな家柄。" },
    { q: "いちごの表面にある、あのつぶつぶの正体は？", c: ["いちごの毛穴", "ただの模様", "ひとつひとつが果実（中に種がある）", "砂糖の結晶"], a: 2,
      e: "正解は「果実」。植物学的には、つぶつぶの一粒一粒が果実で、その中に種が入っています。赤い部分は花の土台（花托）がふくらんだものです。" },
    { q: "1月15日は「いちごの日」。その由来は？", c: ["初めていちごが日本に来た日", "「いい(1)いち(1)ご(5)」の語呂合わせ", "いちご農家さんの誕生日", "いちごが一番甘くなる日"], a: 1,
      e: "正解は語呂合わせ。「いい(1) いち(1) ご(5)」で、いいいちごの日です。覚えやすいですね。" },
    { q: "6月1日は、ミルクにまつわる何の日？", c: ["世界牛乳の日（牛乳の日）", "ミルクティーの日", "ミルクレープの日", "牛の昼寝の日"], a: 0,
      e: "正解は「世界牛乳の日」。国連食糧農業機関（FAO）が提唱した記念日で、日本でも「牛乳の日」とされています。" },
    { q: "いちごみるく協会の活動頻度は？", c: ["毎日朝6時", "週3回", "年に1回の総会のみ", "気が向いたとき"], a: 3,
      e: "正解は「気が向いたとき」。無理はしません。それが協会の基本方針です。" }
  ];

  function titleFor(n) {
    if (n <= 1) return { t: "見習い協会員", m: "伸びしろしかありません。まずは一杯どうぞ。" };
    if (n <= 3) return { t: "いちごみるく愛好家", m: "なかなかの通です。語り合いましょう。" };
    if (n === 4) return { t: "いちごみるく博士", m: "あと一歩で伝説。研究熱心ですね！" };
    return { t: "伝説のいちごみるくマスター", m: "全問正解！あなたの血液は、たぶんピンク色です。" };
  }

  function setupQuiz() {
    var box = $("quiz-box");
    if (!box) return;
    var idx = 0, score = 0, marks = [];

    function progress() {
      return '<div class="quiz__progress" aria-hidden="true">' + QUIZ.map(function (_, i) {
        var cls = marks[i] === true ? "ok" : marks[i] === false ? "ng" : i === idx ? "now" : "";
        return '<i class="' + cls + '"></i>';
      }).join("") + "</div>";
    }

    function start() {
      box.innerHTML = '<div class="center"><img src="img/icon-record.svg" alt="" style="width:110px;margin:0 auto 10px">' +
        "<p>全5問、すべて4択です。<br>制限時間はありません。いちごみるくでも飲みながらどうぞ。</p>" +
        '<button class="btn btn--red" type="button" id="quiz-start">検定スタート！</button></div>';
      $("quiz-start").addEventListener("click", function () { idx = 0; score = 0; marks = []; show(); });
    }

    function show() {
      var q = QUIZ[idx];
      box.innerHTML = progress() + '<p class="quiz__q"><span>第' + (idx + 1) + "問</span>" + IKM.esc(q.q) + "</p>" +
        '<div class="quiz__choices">' + q.c.map(function (c, i) {
          return '<button type="button" class="quiz__choice" data-i="' + i + '">' + "ABCD"[i] + ". " + IKM.esc(c) + "</button>";
        }).join("") + '</div><div id="quiz-after"></div>';
      var btns = box.querySelectorAll(".quiz__choice");
      Array.prototype.forEach.call(btns, function (b) {
        b.addEventListener("click", function () { answer(parseInt(b.dataset.i, 10), btns); });
      });
      btns[0].focus({ preventScroll: true });
    }

    function answer(i, btns) {
      var q = QUIZ[idx], ok = i === q.a;
      if (ok) score++;
      marks[idx] = ok;
      Array.prototype.forEach.call(btns, function (b, j) {
        b.disabled = true;
        if (j === q.a) b.classList.add("correct");
        else if (j === i) b.classList.add("wrong");
      });
      var last = idx === QUIZ.length - 1;
      $("quiz-after").innerHTML = '<div class="quiz__explain"><b>' + (ok ? "⭕ 正解！" : "❌ ざんねん！") + "</b><br>" + IKM.esc(q.e) + "</div>" +
        '<div class="center mt-1"><button class="btn btn--sm" type="button" id="quiz-next">' + (last ? "結果を見る" : "次の問題へ →") + "</button></div>";
      $("quiz-next").addEventListener("click", function () { if (last) result(); else { idx++; show(); } });
      $("quiz-next").focus({ preventScroll: true });
    }

    function result() {
      idx = QUIZ.length;
      var t = titleFor(score);
      box.innerHTML = progress() + '<div class="quiz__result"><p>' + QUIZ.length + "問中 <b style=\"font-size:24px;color:var(--red)\">" + score +
        "問</b> 正解！あなたの称号は…</p>" +
        '<div class="stamp" style="width:120px;height:120px;margin:6px auto">認定<b>' + score + "/5</b>いちご印</div>" +
        '<p class="quiz__title">' + IKM.esc(t.t) + "</p><p>" + IKM.esc(t.m) + "</p>" +
        '<div class="btn-row mt-2"><button class="btn btn--cream btn--sm" type="button" id="quiz-retry">もう一度挑戦</button>' +
        '<a class="btn btn--red btn--sm" href="join.html">協会に入会する</a></div></div>';
      $("quiz-retry").addEventListener("click", function () { idx = 0; score = 0; marks = []; show(); });
    }

    start();
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupOmikuji();
    setupHitokoto();
    setupQuiz();
  });
})();
