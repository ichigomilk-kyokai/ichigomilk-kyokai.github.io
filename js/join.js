/* デジタル会員証メーカー（この端末の中だけで作成。どこにも送信しません） */
(function () {
  "use strict";
  function confetti() {
    var box = document.createElement("div");
    box.className = "confetti"; box.setAttribute("aria-hidden", "true");
    var chars = ["🍓", "🥛", "💗", "✿", "🍓"];
    for (var i = 0; i < 40; i++) {
      var s = document.createElement("i");
      s.textContent = chars[i % chars.length];
      s.style.left = Math.random() * 100 + "vw";
      s.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
      s.style.animationDelay = Math.random() * 1.2 + "s";
      s.style.fontSize = 18 + Math.random() * 20 + "px";
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 6500);
  }

  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("maker-form");
    if (!form) return;
    var cv = document.getElementById("card-canvas");
    var current = null;

    function show(m, celebrate) {
      current = m;
      document.getElementById("maker-box").hidden = true;
      document.getElementById("maker-done").hidden = false;
      IKM.drawCard(cv, m);
      if (celebrate) {
        document.getElementById("maker-done").scrollIntoView({ behavior: "smooth" });
        confetti();
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.nickname.value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 20);
      if (!name) {
        document.getElementById("maker-msg").innerHTML = '<div class="form-msg form-msg--error">ニックネームを入力してください。</div>';
        form.nickname.focus();
        return;
      }
      document.getElementById("maker-msg").innerHTML = "";
      var m = { nickname: name, joined_at: today() };
      IKM.saveCard(m);
      show(m, true);
    });

    document.getElementById("card-dl").addEventListener("click", function () { if (current) IKM.downloadCard(cv, current); });
    document.getElementById("card-redo").addEventListener("click", function () {
      document.getElementById("maker-done").hidden = true;
      document.getElementById("maker-box").hidden = false;
      form.nickname.value = current ? current.nickname : "";
      form.nickname.focus();
    });

    var saved = IKM.loadCard();
    if (saved) show(saved, false);
  });
})();
