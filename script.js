function login() {
  var email = document.getElementById("email").value;

  var password = document.getElementById("password").value;

  var cek = false;

  for (var i = 0; i < dataPengguna.length; i++) {
    if (
      email == dataPengguna[i].email &&
      password == dataPengguna[i].password
    ) {
      cek = true;

      localStorage.setItem("namaUser", dataPengguna[i].nama);
    }
  }

  if (cek == true) {
    alert("Login Berhasil");

    window.location = "dashboard.html";
  } else {
    alert("email/password yang anda masukkan salah");
  }
}

function greeting() {
  var jam = new Date().getHours();

  var teks = "";

  var nama = localStorage.getItem("namaUser");

  if (jam < 12) {
    teks = "☀ Selamat Pagi";
  } else if (jam < 15) {
    teks = "🌤 Selamat Siang";
  } else if (jam < 18) {
    teks = "🌇 Selamat Sore";
  } else {
    teks = "🌙 Selamat Malam";
  }

  document.getElementById("greeting").innerHTML = teks + ", " + nama;
}

function tracking() {
  var nomor = document.getElementById("nomor").value;

  var data = dataTracking[nomor];

  if (data != undefined) {
    var isi = "";

    isi += "<div class='tracking-box'>";

    isi += "<h2>📦 Informasi Pengiriman</h2>";

    isi += "<p><b>Nama Mahasiswa :</b> " + data.nama + "</p>";

    isi += "<p><b>Status Pengiriman :</b></p>";

    isi += "<div class='progress'>";

    isi += "<div class='progress-bar'>";

    isi += data.status;

    isi += "</div>";

    isi += "</div>";

    isi += "<br>";

    isi += "<table border='1' width='100%'>";

    isi += "<tr>";

    isi += "<th>Detail</th>";

    isi += "<th>Informasi</th>";

    isi += "</tr>";

    isi += "<tr>";

    isi += "<td>Ekspedisi</td>";

    isi += "<td>" + data.ekspedisi + "</td>";

    isi += "</tr>";

    isi += "<tr>";

    isi += "<td>Tanggal Kirim</td>";

    isi += "<td>" + data.tanggalKirim + "</td>";

    isi += "</tr>";

    isi += "<tr>";

    isi += "<td>Jenis Paket</td>";

    isi += "<td>" + data.paket + "</td>";

    isi += "</tr>";

    isi += "<tr>";

    isi += "<td>Total Pembayaran</td>";

    isi += "<td>" + data.total + "</td>";

    isi += "</tr>";

    isi += "</table>";

    isi += "<br>";

    isi += "<h3>🚚 Riwayat Pengiriman</h3>";

    isi += "<div class='timeline'>";

    for (var i = 0; i < data.perjalanan.length; i++) {
      isi += "<div class='timeline-item'>";

      isi += "<div class='circle'></div>";

      isi += "<div class='timeline-content'>";

      isi += "<p><b>";

      isi += data.perjalanan[i].waktu;

      isi += "</b></p>";

      isi += "<p>";

      isi += data.perjalanan[i].keterangan;

      isi += "</p>";

      isi += "</div>";

      isi += "</div>";
    }

    isi += "</div>";

    isi += "</div>";

    document.getElementById("hasil").innerHTML = isi;
  } else {
    alert("Data Tidak Ditemukan");
  }
}

// List Stok dan nambah stok buku //

function tampilStok() {
  var isi = "";

  for (var i = 0; i < dataBahanAjar.length; i++) {
    isi +=
      "<div class='card'>" +
      "<img src='" +
      dataBahanAjar[i].cover +
      "'>" +
      "<div class='nama-barang'>" +
      dataBahanAjar[i].namaBarang +
      "</div>" +
      "<p><b>Kode Lokasi :</b> " +
      dataBahanAjar[i].kodeLokasi +
      "</p>" +
      "<p><b>Kode Barang :</b> " +
      dataBahanAjar[i].kodeBarang +
      "</p>" +
      "<p><b>Jenis :</b> " +
      dataBahanAjar[i].jenisBarang +
      "</p>" +
      "<p><b>Edisi :</b> " +
      dataBahanAjar[i].edisi +
      "</p>" +
      "<div class='stok-bg'>";

    isi += "Stok : " + dataBahanAjar[i].stok;

    isi += "</div>";

    isi += "</div>";
  }

  document.getElementById("daftarStok").innerHTML = isi;
}

function bukaPopup() {
  document.getElementById("popup").style.display = "block";
}

function tutupPopup() {
  document.getElementById("popup").style.display = "none";
}

function tambahStok() {
  var nama = document.getElementById("namaBarang").value;

  var stok = document.getElementById("stokBarang").value;

  var dataBaru = {
    kodeLokasi: "0NEW",

    kodeBarang: "NEW001",

    namaBarang: nama,

    jenisBarang: "BMP",

    edisi: "1",

    stok: stok,

    cover: "img/default.jpg",
  };

  dataBahanAjar.push(dataBaru);

  tampilStok();

  tutupPopup();

  alert("Stok berhasil ditambahkan");
}
