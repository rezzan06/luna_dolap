<<<<<<< HEAD
var sqlite3 = require("sqlite3").verbose();

var db = new sqlite3.Database(
  "./butik.sqlite",
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  function (err) {
    if (err) {
      return console.error("Baglanti hatasi:", err.message);
    }
    console.log("connection successful");
  }
);

db.serialize(function () {
  db.run(`
    CREATE TABLE IF NOT EXISTS kombinler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      isim TEXT NOT NULL,
      ust TEXT NOT NULL,
      alt TEXT NOT NULL,
      dis_giyim TEXT NOT NULL,
      ayakkabi TEXT NOT NULL,
      aksesuar TEXT NOT NULL,
      oylama_acik INTEGER DEFAULT 1,
      oy INTEGER DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS sepet (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      urun_adi TEXT NOT NULL,
      kategori TEXT NOT NULL,
      fiyat INTEGER NOT NULL,
      adet INTEGER DEFAULT 1
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS siparisler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      adres TEXT NOT NULL,
      odeme_yontemi TEXT NOT NULL,
      toplam_tutar INTEGER NOT NULL,
      durum TEXT DEFAULT 'Hazirlaniyor'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS uyeler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      email TEXT NOT NULL,
      beden TEXT NOT NULL,
      tarz TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS yorumlar (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      puan INTEGER NOT NULL,
      yorum TEXT NOT NULL
    )
  `);

  db.get("SELECT COUNT(*) AS sayi FROM kombinler", [], function (err, row) {
    if (!err && row && row.sayi === 0) {
      var sql = `INSERT INTO kombinler (isim, ust, alt, dis_giyim, ayakkabi, aksesuar, oylama_acik, oy) VALUES (?, ?, ?, ?, ?, ?, 1, ?)`;
      db.run(sql, ["Gece Kadifesi", "Siyah Balıkçı Triko", "Siyah Kumaş Pantolon", "Koyu Gri Kaban", "Siyah Loafer", "Altın Küpe", 12]);
      db.run(sql, ["Krem Rüzgarı", "İpek Askılı Bluz", "Krem Saten Pantolon", "Krem Pelerin Kaban", "Kahve Topuklu", "İnci Küpe", 8]);
      db.run(sql, ["Bordo Akşam", "Bordo Saten Elbise", "Kapsül Parça", "Bordo Kadife Ceket", "Siyah Fiyonklu", "Altın Bileklik", 15]);
    }
  });
});

module.exports = db;var sqlite3 = require("sqlite3").verbose();

var db = new sqlite3.Database(
  "./butik.sqlite",
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  function (err) {
    if (err) {
      return console.error("Baglanti hatasi:", err.message);
    }
    console.log("connection successful");
  }
);

db.serialize(function () {
  db.run(`
    CREATE TABLE IF NOT EXISTS kombinler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      isim TEXT NOT NULL,
      ust TEXT NOT NULL,
      alt TEXT NOT NULL,
      dis_giyim TEXT NOT NULL,
      ayakkabi TEXT NOT NULL,
      aksesuar TEXT NOT NULL,
      oylama_acik INTEGER DEFAULT 1,
      oy INTEGER DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS sepet (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      urun_adi TEXT NOT NULL,
      kategori TEXT NOT NULL,
      fiyat INTEGER NOT NULL,
      adet INTEGER DEFAULT 1
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS siparisler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      adres TEXT NOT NULL,
      odeme_yontemi TEXT NOT NULL,
      toplam_tutar INTEGER NOT NULL,
      durum TEXT DEFAULT 'Hazirlaniyor'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS uyeler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      email TEXT NOT NULL,
      beden TEXT NOT NULL,
      tarz TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS yorumlar (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      puan INTEGER NOT NULL,
      yorum TEXT NOT NULL
    )
  `);

  db.get("SELECT COUNT(*) AS sayi FROM kombinler", [], function (err, row) {
    if (!err && row && row.sayi === 0) {
      var sql = `INSERT INTO kombinler (isim, ust, alt, dis_giyim, ayakkabi, aksesuar, oylama_acik, oy) VALUES (?, ?, ?, ?, ?, ?, 1, ?)`;
      db.run(sql, ["Gece Kadifesi", "Siyah Balıkçı Triko", "Siyah Kumaş Pantolon", "Koyu Gri Kaban", "Siyah Loafer", "Altın Küpe", 12]);
      db.run(sql, ["Krem Rüzgarı", "İpek Askılı Bluz", "Krem Saten Pantolon", "Krem Pelerin Kaban", "Kahve Topuklu", "İnci Küpe", 8]);
      db.run(sql, ["Bordo Akşam", "Bordo Saten Elbise", "Kapsül Parça", "Bordo Kadife Ceket", "Siyah Fiyonklu", "Altın Bileklik", 15]);
    }
  });
});

module.exports = db;var sqlite3 = require("sqlite3").verbose();

var db = new sqlite3.Database(
  "./butik.sqlite",
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  function (err) {
    if (err) {
      return console.error("Baglanti hatasi:", err.message);
    }
    console.log("connection successful");
  }
);

db.serialize(function () {
  db.run(`
    CREATE TABLE IF NOT EXISTS kombinler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      isim TEXT NOT NULL,
      ust TEXT NOT NULL,
      alt TEXT NOT NULL,
      dis_giyim TEXT NOT NULL,
      ayakkabi TEXT NOT NULL,
      aksesuar TEXT NOT NULL,
      oylama_acik INTEGER DEFAULT 1,
      oy INTEGER DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS sepet (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      urun_adi TEXT NOT NULL,
      kategori TEXT NOT NULL,
      fiyat INTEGER NOT NULL,
      adet INTEGER DEFAULT 1
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS siparisler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      adres TEXT NOT NULL,
      odeme_yontemi TEXT NOT NULL,
      toplam_tutar INTEGER NOT NULL,
      durum TEXT DEFAULT 'Hazirlaniyor'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS uyeler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      email TEXT NOT NULL,
      beden TEXT NOT NULL,
      tarz TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS yorumlar (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      puan INTEGER NOT NULL,
      yorum TEXT NOT NULL
    )
  `);

  db.get("SELECT COUNT(*) AS sayi FROM kombinler", [], function (err, row) {
    if (!err && row && row.sayi === 0) {
      var sql = `INSERT INTO kombinler (isim, ust, alt, dis_giyim, ayakkabi, aksesuar, oylama_acik, oy) VALUES (?, ?, ?, ?, ?, ?, 1, ?)`;
      db.run(sql, ["Gece Kadifesi", "Siyah Balıkçı Triko", "Siyah Kumaş Pantolon", "Koyu Gri Kaban", "Siyah Loafer", "Altın Küpe", 12]);
      db.run(sql, ["Krem Rüzgarı", "İpek Askılı Bluz", "Krem Saten Pantolon", "Krem Pelerin Kaban", "Kahve Topuklu", "İnci Küpe", 8]);
      db.run(sql, ["Bordo Akşam", "Bordo Saten Elbise", "Kapsül Parça", "Bordo Kadife Ceket", "Siyah Fiyonklu", "Altın Bileklik", 15]);
    }
  });
});

=======
var sqlite3 = require("sqlite3").verbose();

var db = new sqlite3.Database(
  "./butik.sqlite",
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  function (err) {
    if (err) {
      return console.error("Baglanti hatasi:", err.message);
    }
    console.log("connection successful");
  }
);

db.serialize(function () {
  db.run(`
    CREATE TABLE IF NOT EXISTS kombinler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      isim TEXT NOT NULL,
      ust TEXT NOT NULL,
      alt TEXT NOT NULL,
      dis_giyim TEXT NOT NULL,
      ayakkabi TEXT NOT NULL,
      aksesuar TEXT NOT NULL,
      oylama_acik INTEGER DEFAULT 1,
      oy INTEGER DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS sepet (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      urun_adi TEXT NOT NULL,
      kategori TEXT NOT NULL,
      fiyat INTEGER NOT NULL,
      adet INTEGER DEFAULT 1
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS siparisler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      adres TEXT NOT NULL,
      odeme_yontemi TEXT NOT NULL,
      toplam_tutar INTEGER NOT NULL,
      durum TEXT DEFAULT 'Hazirlaniyor'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS uyeler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      email TEXT NOT NULL,
      beden TEXT NOT NULL,
      tarz TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS yorumlar (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      puan INTEGER NOT NULL,
      yorum TEXT NOT NULL
    )
  `);

  db.get("SELECT COUNT(*) AS sayi FROM kombinler", [], function (err, row) {
    if (!err && row && row.sayi === 0) {
      var sql = `INSERT INTO kombinler (isim, ust, alt, dis_giyim, ayakkabi, aksesuar, oylama_acik, oy) VALUES (?, ?, ?, ?, ?, ?, 1, ?)`;
      db.run(sql, ["Gece Kadifesi", "Siyah Balıkçı Triko", "Siyah Kumaş Pantolon", "Koyu Gri Kaban", "Siyah Loafer", "Altın Küpe", 12]);
      db.run(sql, ["Krem Rüzgarı", "İpek Askılı Bluz", "Krem Saten Pantolon", "Krem Pelerin Kaban", "Kahve Topuklu", "İnci Küpe", 8]);
      db.run(sql, ["Bordo Akşam", "Bordo Saten Elbise", "Kapsül Parça", "Bordo Kadife Ceket", "Siyah Fiyonklu", "Altın Bileklik", 15]);
    }
  });
});

module.exports = db;var sqlite3 = require("sqlite3").verbose();

var db = new sqlite3.Database(
  "./butik.sqlite",
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  function (err) {
    if (err) {
      return console.error("Baglanti hatasi:", err.message);
    }
    console.log("connection successful");
  }
);

db.serialize(function () {
  db.run(`
    CREATE TABLE IF NOT EXISTS kombinler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      isim TEXT NOT NULL,
      ust TEXT NOT NULL,
      alt TEXT NOT NULL,
      dis_giyim TEXT NOT NULL,
      ayakkabi TEXT NOT NULL,
      aksesuar TEXT NOT NULL,
      oylama_acik INTEGER DEFAULT 1,
      oy INTEGER DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS sepet (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      urun_adi TEXT NOT NULL,
      kategori TEXT NOT NULL,
      fiyat INTEGER NOT NULL,
      adet INTEGER DEFAULT 1
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS siparisler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      adres TEXT NOT NULL,
      odeme_yontemi TEXT NOT NULL,
      toplam_tutar INTEGER NOT NULL,
      durum TEXT DEFAULT 'Hazirlaniyor'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS uyeler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      email TEXT NOT NULL,
      beden TEXT NOT NULL,
      tarz TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS yorumlar (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      puan INTEGER NOT NULL,
      yorum TEXT NOT NULL
    )
  `);

  db.get("SELECT COUNT(*) AS sayi FROM kombinler", [], function (err, row) {
    if (!err && row && row.sayi === 0) {
      var sql = `INSERT INTO kombinler (isim, ust, alt, dis_giyim, ayakkabi, aksesuar, oylama_acik, oy) VALUES (?, ?, ?, ?, ?, ?, 1, ?)`;
      db.run(sql, ["Gece Kadifesi", "Siyah Balıkçı Triko", "Siyah Kumaş Pantolon", "Koyu Gri Kaban", "Siyah Loafer", "Altın Küpe", 12]);
      db.run(sql, ["Krem Rüzgarı", "İpek Askılı Bluz", "Krem Saten Pantolon", "Krem Pelerin Kaban", "Kahve Topuklu", "İnci Küpe", 8]);
      db.run(sql, ["Bordo Akşam", "Bordo Saten Elbise", "Kapsül Parça", "Bordo Kadife Ceket", "Siyah Fiyonklu", "Altın Bileklik", 15]);
    }
  });
});

module.exports = db;var sqlite3 = require("sqlite3").verbose();

var db = new sqlite3.Database(
  "./butik.sqlite",
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  function (err) {
    if (err) {
      return console.error("Baglanti hatasi:", err.message);
    }
    console.log("connection successful");
  }
);

db.serialize(function () {
  db.run(`
    CREATE TABLE IF NOT EXISTS kombinler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      isim TEXT NOT NULL,
      ust TEXT NOT NULL,
      alt TEXT NOT NULL,
      dis_giyim TEXT NOT NULL,
      ayakkabi TEXT NOT NULL,
      aksesuar TEXT NOT NULL,
      oylama_acik INTEGER DEFAULT 1,
      oy INTEGER DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS sepet (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      urun_adi TEXT NOT NULL,
      kategori TEXT NOT NULL,
      fiyat INTEGER NOT NULL,
      adet INTEGER DEFAULT 1
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS siparisler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      adres TEXT NOT NULL,
      odeme_yontemi TEXT NOT NULL,
      toplam_tutar INTEGER NOT NULL,
      durum TEXT DEFAULT 'Hazirlaniyor'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS uyeler (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      email TEXT NOT NULL,
      beden TEXT NOT NULL,
      tarz TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS yorumlar (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      puan INTEGER NOT NULL,
      yorum TEXT NOT NULL
    )
  `);

  db.get("SELECT COUNT(*) AS sayi FROM kombinler", [], function (err, row) {
    if (!err && row && row.sayi === 0) {
      var sql = `INSERT INTO kombinler (isim, ust, alt, dis_giyim, ayakkabi, aksesuar, oylama_acik, oy) VALUES (?, ?, ?, ?, ?, ?, 1, ?)`;
      db.run(sql, ["Gece Kadifesi", "Siyah Balıkçı Triko", "Siyah Kumaş Pantolon", "Koyu Gri Kaban", "Siyah Loafer", "Altın Küpe", 12]);
      db.run(sql, ["Krem Rüzgarı", "İpek Askılı Bluz", "Krem Saten Pantolon", "Krem Pelerin Kaban", "Kahve Topuklu", "İnci Küpe", 8]);
      db.run(sql, ["Bordo Akşam", "Bordo Saten Elbise", "Kapsül Parça", "Bordo Kadife Ceket", "Siyah Fiyonklu", "Altın Bileklik", 15]);
    }
  });
});

>>>>>>> fbea269 (Luna Dolap final projesi)
module.exports = db;