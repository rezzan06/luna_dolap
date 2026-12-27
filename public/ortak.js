// Sabit ust menuyu, otomatik asistan butonunu ve sesli komutu yonetir
(function () {
  var aktifDosya = window.location.pathname.split("/").pop() || "index.html";
  var navLinkler = document.querySelectorAll("header nav a");

  for (var i = 0; i < navLinkler.length; i++) {
    var href = navLinkler[i].getAttribute("href");
    if (href === aktifDosya) {
      navLinkler[i].classList.add("aktif");
    } else {
      navLinkler[i].classList.remove("aktif");
    }
  }

  // Sayfada #lunaAlani yoksa otomatik olustur
  if (!document.getElementById("lunaAlani")) {
    var aside = document.createElement("aside");
    aside.id = "lunaAlani";
    aside.innerHTML =
      '<div id="lunaPanel" class="card p-2">' +
        '<div class="d-flex justify-content-between align-items-center mb-2">' +
          '<strong class="small">Luna Asistan</strong>' +
          '<button id="lunaKapat" type="button" class="btn btn-sm btn-kahve py-0 px-2">&times;</button>' +
        '</div>' +
        '<div id="lunaCikti" class="alert alert-secondary py-1 px-2 small mb-2">Yazabilir veya "Luna" diyebilirsin.</div>' +
        '<div class="input-group input-group-sm mb-2">' +
          '<input type="text" id="lunaGirdi" class="form-control" placeholder="Komut yaz...">' +
          '<button id="lunaGonderBtn" type="button" class="btn btn-kahve">Git</button>' +
        '</div>' +
        '<button id="lunaSesBtn" type="button" class="btn btn-kahve btn-sm w-100">Sesli Dinle ("Luna")</button>' +
      '</div>' +
      '<button id="lunaBtn" type="button" class="btn btn-kahve rounded-pill px-3">' +
        '<i class="fa-solid fa-microphone"></i> Asistan' +
      '</button>';
    document.body.appendChild(aside);
    if (!document.getElementById("lunaAlani") && !document.getElementById("lunaBtn")) {
  // aside oluşturma kodu
}
  }

  var lunaBtn = document.getElementById("lunaBtn");
  var lunaPanel = document.getElementById("lunaPanel");
  var lunaKapat = document.getElementById("lunaKapat");
  var lunaSesBtn = document.getElementById("lunaSesBtn");
  var lunaGonderBtn = document.getElementById("lunaGonderBtn");
  var lunaGirdi = document.getElementById("lunaGirdi");
  var lunaCikti = document.getElementById("lunaCikti");

  if (lunaBtn && lunaPanel) {
    lunaBtn.addEventListener("click", function () {
      lunaPanel.style.display = "block";
    });
  }

  if (lunaKapat && lunaPanel) {
    lunaKapat.addEventListener("click", function () {
      lunaPanel.style.display = "none";
    });
  }

  function komutCalistir(metin) {
    var k = metin.toLowerCase().trim();
    if (lunaPanel) lunaPanel.style.display = "block";

    if (k.indexOf("luna") !== -1 && lunaCikti) {
      lunaCikti.innerHTML = "Dinliyorum! sepet, ödeme, sipariş, kıyafet, aksesuar, kapsül veya ayın kombini de.";
    }

    if (k.indexOf("ayın") !== -1) {
      window.open("manken.html?ayin=1", "_blank");
    } else if (k.indexOf("sepet") !== -1) {
      window.location.href = "sepet.html";
    } else if (k.indexOf("ödeme") !== -1 || k.indexOf("odeme") !== -1) {
      window.location.href = "odeme.html";
    } else if (k.indexOf("sipariş") !== -1 || k.indexOf("siparis") !== -1) {
      window.location.href = "siparis.html";
    } else if (k.indexOf("aksesuar") !== -1) {
      window.location.href = "aksesuar.html";
    } else if (k.indexOf("kapsül") !== -1 || k.indexOf("kapsul") !== -1) {
      window.open("kapsul-dolap.html", "_blank");
    } else if (k.indexOf("kıyafet") !== -1 || k.indexOf("kiyafet") !== -1) {
      window.location.href = "urunler.html";
    } else if (k.indexOf("kişisel") !== -1 || k.indexOf("kisisel") !== -1) {
      window.location.href = "uyelik.html";
    }
  }

  if (lunaGonderBtn && lunaGirdi) {
    lunaGonderBtn.addEventListener("click", function () {
      if (lunaGirdi.value.trim() !== "") {
        komutCalistir(lunaGirdi.value);
        lunaGirdi.value = "";
      }
    });
  }

  if (lunaSesBtn) {
    lunaSesBtn.addEventListener("click", function () {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        alert("Tarayıcı sesli komutu desteklemiyor.");
        return;
      }
      var tanima = new SR();
      tanima.lang = "tr-TR";
      tanima.onresult = function (e) {
        var soz = e.results[0][0].transcript;
        if (lunaCikti) lunaCikti.innerHTML = "Duyulan: " + soz;
        komutCalistir(soz);
      };
      tanima.start();
    });
  }
})();