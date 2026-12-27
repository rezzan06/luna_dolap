<<<<<<< HEAD
var express = require("express");
var path = require("path");
var db = require("./database");

var app = express();
var PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/kombinler", function (req, res) {
  db.all("SELECT * FROM kombinler WHERE oylama_acik = 1 ORDER BY oy DESC, id DESC", [], function (err, rows) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, kombinler: rows });
  });
});

app.get("/api/ayin-kombini", function (req, res) {
  db.get("SELECT * FROM kombinler WHERE oylama_acik = 1 ORDER BY oy DESC, id ASC LIMIT 1", [], function (err, row) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, kombin: row || null });
  });
});

app.post("/api/kombinler", function (req, res) {
  var b = req.body;
  if (!b.isim || !b.ust || !b.alt) {
    return res.status(400).json({ ok: false, mesaj: "Kombin adi, ust ve alt zorunlu." });
  }
  var sql = `INSERT INTO kombinler (isim, ust, alt, dis_giyim, ayakkabi, aksesuar, oylama_acik, oy) VALUES (?, ?, ?, ?, ?, ?, ?, 0)`;
  db.run(sql, [b.isim, b.ust, b.alt, b.dis_giyim || "Yok", b.ayakkabi || "Loafer", b.aksesuar || "Yok", b.oylama_acik ? 1 : 0], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, id: this.lastID, mesaj: "Kombin oylamaya eklendi." });
  });
});

app.post("/api/kombinler/:id/oy", function (req, res) {
  db.run("UPDATE kombinler SET oy = oy + 1 WHERE id = ?", [Number(req.params.id)], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, mesaj: "Oyunuz kaydedildi." });
  });
});

app.get("/api/sepet", function (req, res) {
  db.all("SELECT * FROM sepet ORDER BY id DESC", [], function (err, rows) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, sepet: rows });
  });
});

app.post("/api/sepet", function (req, res) {
  var b = req.body;
  if (!b.urun_adi || !b.fiyat) {
    return res.status(400).json({ ok: false, mesaj: "Urun bilgisi eksik." });
  }
  db.run("INSERT INTO sepet (urun_adi, kategori, fiyat, adet) VALUES (?, ?, ?, ?)", [b.urun_adi, b.kategori || "Kiyafet", Number(b.fiyat), Number(b.adet) || 1], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, id: this.lastID, mesaj: "Sepete eklendi." });
  });
});

app.delete("/api/sepet/:id", function (req, res) {
  db.run("DELETE FROM sepet WHERE id = ?", [Number(req.params.id)], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true });
  });
});

app.get("/api/siparisler", function (req, res) {
  db.all("SELECT * FROM siparisler ORDER BY id DESC", [], function (err, rows) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, siparisler: rows });
  });
});

app.post("/api/siparisler", function (req, res) {
  var b = req.body;
  if (!b.ad_soyad || !b.adres) {
    return res.status(400).json({ ok: false, mesaj: "Ad soyad ve adres zorunlu." });
  }
  db.run(
    "INSERT INTO siparisler (ad_soyad, adres, odeme_yontemi, toplam_tutar, durum) VALUES (?, ?, ?, ?, 'Hazirlaniyor')",
    [b.ad_soyad, b.adres, b.odeme_yontemi || "Kart", Number(b.toplam_tutar) || 0],
    function (err) {
      if (err) return res.status(500).json({ ok: false, mesaj: err.message });
      db.run("DELETE FROM sepet", []);
      res.json({ ok: true, id: this.lastID, mesaj: "Siparisiniz alindi." });
    }
  );
});

app.post("/api/uyeler", function (req, res) {
  var b = req.body;
  if (!b.ad_soyad || !b.email) {
    return res.status(400).json({ ok: false, mesaj: "Ad soyad ve e-posta zorunlu." });
  }
  db.run("INSERT INTO uyeler (ad_soyad, email, beden, tarz) VALUES (?, ?, ?, ?)", [b.ad_soyad, b.email, b.beden || "M", b.tarz || "Minimal"], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, mesaj: "Bilgileriniz kaydedildi." });
  });
});

app.get("/api/yorumlar", function (req, res) {
  db.all("SELECT * FROM yorumlar ORDER BY id DESC", [], function (err, rows) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, yorumlar: rows });
  });
});

app.post("/api/yorumlar", function (req, res) {
  var b = req.body;
  if (!b.ad_soyad || !b.yorum) {
    return res.status(400).json({ ok: false, mesaj: "Ad ve yorum zorunlu." });
  }
  db.run("INSERT INTO yorumlar (ad_soyad, puan, yorum) VALUES (?, ?, ?)", [b.ad_soyad, Number(b.puan) || 5, b.yorum], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, mesaj: "Yorumunuz kaydedildi." });
  });
});

app.listen(PORT, function () {
  console.log("Sunucu calisiyor: http://localhost:" + PORT);
=======
var express = require("express");
var path = require("path");
var db = require("./database");

var app = express();
var PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/kombinler", function (req, res) {
  db.all("SELECT * FROM kombinler WHERE oylama_acik = 1 ORDER BY oy DESC, id DESC", [], function (err, rows) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, kombinler: rows });
  });
});

app.get("/api/ayin-kombini", function (req, res) {
  db.get("SELECT * FROM kombinler WHERE oylama_acik = 1 ORDER BY oy DESC, id ASC LIMIT 1", [], function (err, row) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, kombin: row || null });
  });
});

app.post("/api/kombinler", function (req, res) {
  var b = req.body;
  if (!b.isim || !b.ust || !b.alt) {
    return res.status(400).json({ ok: false, mesaj: "Kombin adi, ust ve alt zorunlu." });
  }
  var sql = `INSERT INTO kombinler (isim, ust, alt, dis_giyim, ayakkabi, aksesuar, oylama_acik, oy) VALUES (?, ?, ?, ?, ?, ?, ?, 0)`;
  db.run(sql, [b.isim, b.ust, b.alt, b.dis_giyim || "Yok", b.ayakkabi || "Loafer", b.aksesuar || "Yok", b.oylama_acik ? 1 : 0], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, id: this.lastID, mesaj: "Kombin oylamaya eklendi." });
  });
});

app.post("/api/kombinler/:id/oy", function (req, res) {
  db.run("UPDATE kombinler SET oy = oy + 1 WHERE id = ?", [Number(req.params.id)], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, mesaj: "Oyunuz kaydedildi." });
  });
});

app.get("/api/sepet", function (req, res) {
  db.all("SELECT * FROM sepet ORDER BY id DESC", [], function (err, rows) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, sepet: rows });
  });
});

app.post("/api/sepet", function (req, res) {
  var b = req.body;
  if (!b.urun_adi || !b.fiyat) {
    return res.status(400).json({ ok: false, mesaj: "Urun bilgisi eksik." });
  }
  db.run("INSERT INTO sepet (urun_adi, kategori, fiyat, adet) VALUES (?, ?, ?, ?)", [b.urun_adi, b.kategori || "Kiyafet", Number(b.fiyat), Number(b.adet) || 1], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, id: this.lastID, mesaj: "Sepete eklendi." });
  });
});

app.delete("/api/sepet/:id", function (req, res) {
  db.run("DELETE FROM sepet WHERE id = ?", [Number(req.params.id)], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true });
  });
});

app.get("/api/siparisler", function (req, res) {
  db.all("SELECT * FROM siparisler ORDER BY id DESC", [], function (err, rows) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, siparisler: rows });
  });
});

app.post("/api/siparisler", function (req, res) {
  var b = req.body;
  if (!b.ad_soyad || !b.adres) {
    return res.status(400).json({ ok: false, mesaj: "Ad soyad ve adres zorunlu." });
  }
  db.run(
    "INSERT INTO siparisler (ad_soyad, adres, odeme_yontemi, toplam_tutar, durum) VALUES (?, ?, ?, ?, 'Hazirlaniyor')",
    [b.ad_soyad, b.adres, b.odeme_yontemi || "Kart", Number(b.toplam_tutar) || 0],
    function (err) {
      if (err) return res.status(500).json({ ok: false, mesaj: err.message });
      db.run("DELETE FROM sepet", []);
      res.json({ ok: true, id: this.lastID, mesaj: "Siparisiniz alindi." });
    }
  );
});

app.post("/api/uyeler", function (req, res) {
  var b = req.body;
  if (!b.ad_soyad || !b.email) {
    return res.status(400).json({ ok: false, mesaj: "Ad soyad ve e-posta zorunlu." });
  }
  db.run("INSERT INTO uyeler (ad_soyad, email, beden, tarz) VALUES (?, ?, ?, ?)", [b.ad_soyad, b.email, b.beden || "M", b.tarz || "Minimal"], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, mesaj: "Bilgileriniz kaydedildi." });
  });
});

app.get("/api/yorumlar", function (req, res) {
  db.all("SELECT * FROM yorumlar ORDER BY id DESC", [], function (err, rows) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, yorumlar: rows });
  });
});

app.post("/api/yorumlar", function (req, res) {
  var b = req.body;
  if (!b.ad_soyad || !b.yorum) {
    return res.status(400).json({ ok: false, mesaj: "Ad ve yorum zorunlu." });
  }
  db.run("INSERT INTO yorumlar (ad_soyad, puan, yorum) VALUES (?, ?, ?)", [b.ad_soyad, Number(b.puan) || 5, b.yorum], function (err) {
    if (err) return res.status(500).json({ ok: false, mesaj: err.message });
    res.json({ ok: true, mesaj: "Yorumunuz kaydedildi." });
  });
});

app.listen(PORT, function () {
  console.log("Sunucu calisiyor: http://localhost:" + PORT);
>>>>>>> fbea269 (Luna Dolap final projesi)
});