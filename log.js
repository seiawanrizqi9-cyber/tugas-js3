// // Soal 1
// Operator Aritmatika / operator hitungan
// (+) penjumlahan
// (-) pengurangan
// (*) perkalian
// (/) pembagian
// (%) modulus (sisa bagi)
// (**) pangkat
// (++) increment (tambah 1)
// (--) decrement (kurang 1)

// Assigment Operator / operator tugas
// (+) assignment dasar
// (+=) tambah dan simpan
// (-=) kurang dan simpan
// (*=) kali dan simpan
// (/=) bagi dan simpan
// (%=) modulus dan simpan
// (**=) pangkat dan simpan

// Logical Assigment Operators / operator tugas dengan logika
// (&&=) apabila kedua variabel true maka isi variabel muncul
// (||=) berikan true apabila salah satu dari variabel benar
// (??=) isi bagian pertama apabila ada, kalau tidak isi dengan yang selanjutnya

// Comparison Operator / perbandingan
// (==) sama dengan (cek nilai saja)
// (===) sama persis (cek nilai + tipe data/ identific)
// (!=) tidak sama dengan (cek nilai saja)
// (!==) tidak sama persis (cek nilai + tipe data)
// (>) lebih besar dari
// (<) lebih kecil dari
// (>=) lebih besar atau sama dari
// (<=) lebih kecil atau sama dari

// Array & Object
// Array method ---> .push[], .pop[], shift[], .unshift[], .forEach[], .map[], .filter[]
// (. & []) cara akses object

// Regex & Match
// Regex ---> Regular Exspression
// Match ---> untuk mencari pola dalam suatu teks
// (/ / , i, g) ditulis dengan kode tanda seperti ini

// Trio Sakti Js (kata gpt)
// (.split) pemisah yang mencegah string menjadi array
// (.reverse) pembalik urutan array
// (.join) menggabungkan array jadi string

// Soal 2
//1
function cekWaktuShalat(jam) {
  if (jam >= 4 && jam <= 5) {     //menggunakan && untuk mengukur jarak antar waktu
    console.log("Waktu Subuh");
  } else if (jam >= 12 && jam <= 13) {
    console.log("Waktu Dzuhur");
  } else if (jam >= 15 && jam <= 16) {
    console.log("Waktu Ashar");
  } else if (jam >= 18 && jam <= 19) {
    console.log("Waktu Maghrib");
  } else if (jam > 19 && jam <= 20) console.log("Waktu Isya");
  else {
    console.log("Bukan waktu shalat");
  }
}

cekWaktuShalat(4.3);

//2
function validasiUsia(usia) {
  if (usia >= 12 && usia <= 18) console.log("layak mondok");
  else console.log("tidak layak mondok");
}

validasiUsia(17);

//3
function inputNilai(akhlak) {
  if (akhlak >= 85) console.log("Akhlak mulia");
  else console.log("perlu pembinaan");
}

inputNilai(92);

//4
function persiapan(pakaiSarung, pakaiKopiah, bawaSajadah) {
  if (pakaiSarung && pakaiKopiah && bawaSajadah) {    // menggunakan && yang berarti semuanya harus true
    console.log("Siap shalat");
  } else if (!pakaiSarung) {                          // menggunakan ! untuk reverse action
    console.log("Belum pakai sarung");
  } else if (!pakaiKopiah) {
    console.log("Belum pakai kopiah");
  } else if (!bawaSajadah) {
    console.log("Belum bawa sajadah");
  }
}

persiapan(true, false, true); // cek perlengkapan

//5
function izin(alasan) {
  let alasanIzin = alasan.toLowerCase(); // mengubah input menjadi huruf kecil

  if (
    alasanIzin === "sakit" || alasanIzin === "keluarga" || alasanIzin === "prestasi") { // memberikan true apabila salah satu terpenuhi
    return "Izin diterima";
  } else {
    return "Izin ditolak";
  }
}

console.log(izin("sakit")); // Izin diterima
console.log(izin("jalan-jalan")); // Izin  tidak diterima

//6
let hari = "selasa";

switch (
  hari // menggunakan switch untuk keperluan memilih banyak opsi
) {
  case "senin":
    console.log("Upacara.");
    break; // menggunakan break agar tidak lanjut kebawah
  case "selasa":
    console.log("Acara public speaking.");
    break;
  case "rabu":
    console.log("Ekstrakulikuler.");
    break;
  case "kamis":
    console.log("Pramuka.");
    break;
  case "jumat":
    console.log("Setoran hafalan.");
    break;
  case "sabtu":
    console.log("Belajar bahasa.");
    break;
  case "minggu":
    console.log("Kerja bakti.");
    break;
  default:
    console.log("ini bukan nama hari.");
}

//7
let menu = "2";

switch (menu) {
  case "1":
    console.log("Nasi goreng Rp.8000 .");
    break;
  case "2":
    console.log("Sate ayam Rp.10000 .");
    break;
  case "3":
    console.log("Mie goreng/kuah Rp.6000 .");
    break;
  case "4":
    console.log("Bakso Rp.6000 .");
    break;
  case "5":
    console.log("Aqua botol Rp.2500 .");
    break;
  default:
    console.log("Menu tidak tersedia.");
}

//8
function kodeKamar(nomer) {
  switch (nomer) {
    case "1":
      return "Asrama bola";
    case "2":
      return "Asrama badminton";
    case "3":
      return "Asrama voli";
    case "4":
      return "Asrama renang";
    default:
      return "Kode kamar tidak valid";
  }
}

console.log(kodeKamar("1"));

//9
function pelanggaran(sanksi) {
  switch (sanksi) {
    case "1":
      return "Nasehat";
    case "2":
      return "Hafalan";
    case "3":
      return "Taubat";
    case "4":
      return "Kerja sosial";
    default:
      return "Skors";
  }
}

console.log(pelanggaran("4"));

//10
function jabatan(tugasUtama) {
  switch (tugasUtama) {
    case "kepala desa":
      return "mengayomi warga di desa sekitar";
    case "gubernur":
      return "mengatur masyarakat daan daerah";
    case "menteri":
      return "mengatur urusan dalam negeri";
    case "presiden":
      return "mengatur setiap urusan internal maupun eksternal negara";
    default:
      return "tidak ada jabatan yang bertugas";
  }
}

console.log(jabatan("menteri"));

//11
let namaSantri = [
  "Budi",
  "Sarah",
  "Najwa",
  "Hiban",
  "Arya",
  "Bima",
  "Zaki",
  "Azka",
];

for (let start = 0; start < namaSantri.length; start++) {
  console.log(start + 1 + "." + namaSantri[start]);
}

//12
let hafalan = [
  "setoran 12 ayat",
  "setoran 9 ayat",
  "setoran 13 ayat",
  "setoran 11 ayat",
  "setoran 12 ayat",
  "setoran 10 ayat",
  "setoran 8 ayat",
];

for (let start = 0; start < hafalan.length; start++) {
  console.log(start + 1 + "." + hafalan[start]);
}

//13
let jadwalShalat = [                      // menggunakan array untuk mengisi beberapa kolom opsi seklaigus
  { jam: "04:30", shalat: "Subuh" },      // object, menyimpan pasangan antara key dan value jadi satu
  { jam: "12:00", shalat: "Dzuhur" },
  { jam: "15:15", shalat: "Ashar" },
  { jam: "18:00", shalat: "Maghrib" },
  { jam: "19:15", shalat: "Isya" },
];

console.log("=== Jadwal Shalat ===");
for (let start = 1; start < jadwalShalat.length; start++) {
  console.log(jadwalShalat[start].jam + " - " + jadwalShalat[start].shalat);
}

//14
function kata(N) {
  for (let A = 1; A <= N; A++) {
    console.log("Semangat santri!");
  }
}

kata(7);

//15
function segitiga(X) {
  for (let A = X; A >= 1; A--) {     // mulai dari n sampai 1
    let baris = "";
    for (let B = 1; B <= A; B++) {   // jumlah * sesuai i
      baris += "*";
    }
    console.log(baris);              // cetak setiap baris
  }
}

segitiga(8);

//16
function hitungZakat(harta, nisab) {
  if (harta >= nisab) {               // mengecek apakah harta sudah mencapai nisab
    let zakat = (harta * 2.5) / 100; // hitung pengeluaran zakatnya dari harta yang dimiliki
    console.log("Jumlah zakat: Rp " + zakat);
  } else {
    console.log("Belum wajib zakat");
  }
}

hitungZakat(100000000, 85000000);
hitungZakat(50000000, 85000000);

//17
let username = "Rizqi";
let password = "Admin#1234";
function login(username, password) {
  if (username && password) {         // menggunakan && yang berarti semuanya harus true
    console.log("Login berhasil");
  } else {
    console.log("Login gagal");
  }
}

login("Rizqi", "Admin#1234");

//18
function capaian(Hafalan, Akhlak) {
  if (Hafalan >= 10 && Akhlak >= 80) console.log("Lulus");
  else console.log("Belum lulus");
}

capaian(16, 95);

//19
function diskonKitab(diskonUsia, totalBelanja) {
  if (diskonUsia < 18 || totalBelanja > 1000000) {
    let hargaAkhir = totalBelanja * 0.9; // menggunakan 0.9 karena itu desimal dari 10%
    console.log(
      "Anda mendapat diskon 10%, jadi total pembelian Rp." + hargaAkhir
    );
  } else {
    console.log("Anda tidak dapat diskon, total pembelian " + totalBelanja);
  }
}

diskonKitab(17, 870000);

//20
function cekPassword(password) {
  if (
    password.length >= 8 &&
    password.match(/[A-Z]/) &&    // menggunakan match untuk menyeleksi isi dalam value(harus ada huruf besar)
    password.match(/[a-z]/) &&    // (harus ada huruf kecil)
    password.match(/\d/)          // (harus ada angka)
  ) {
    console.log("Password valid");
  } else {
    console.log("Password tidak valid, coba lagi");
  }
}

cekPassword("Santri123");
cekPassword("santri123");

//21
function jadwalKajian(ustadz, hari) {
  return "Ngaji bersama " + ustadz + " setiap hari " + hari;
}

console.log(jadwalKajian("Ustadz khodir", "Senin"));

//22
function persegiPanjang(panjang, lebar) {
  let luas = panjang * lebar;
  let keliling = 2 * (panjang * lebar);
  return { luas: luas, keliling: keliling };  // berubah menjadi object  
}
let hasil = persegiPanjang(10, 15);
console.log(hasil);

//23
function kalender(hijriyah, masehi) {
  return hijriyah + 622;
}
let perhitungan = kalender(1446);
console.log(hasil);

//24
function totalHafalan(harian) {
  let total = 1;
  for (let H = 1; H < harian.length; H++) {
    total += harian[H];           // [H] array untuk mengambil data yang ada
  }
  return total;
}

let hafalanMinggu = [6, 5, 4, 7, 5, 6, 5];
console.log("Total hafalan:", totalHafalan(hafalanMinggu));

//25
function pecah(nama) {
  return nama.split("").reverse().join(""); 
  //split untuk memecah setiap huruf, reverse untuk membalikkan dari depan kebelakang, dan join untuk merangkai ulang
}

console.log(pecah("Belajar JavaScript"));
