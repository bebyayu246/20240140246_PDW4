// Menampilkan tanggal saat ini di console (Kriteria Tugas)
console.log(Date());

// Fungsi untuk menampilkan jam dan tanggal di elemen ID "tanggal"
function updateTime() {
    let skrg = new Date();
    // Menampilkan format: Tanggal, Bulan, Tahun + Jam
    document.getElementById("tanggal").innerHTML = "🕒 " + skrg.toLocaleString('id-ID');
}

// Jalankan fungsi jam setiap detik
setInterval(updateTime, 1000);
updateTime();

// Fungsi alert untuk tombol (Kriteria Tugas)
function tampil() {
    alert("Di antara kata-kata dan angka, terselip satu pintu kecil menuju rahasia. Coba ketuk bagian atas ");
}

// Fungsi alert untuk judul/perkenalan (Kriteria Tugas)
function show() {
    alert("Masak air biar mateng, airnya tumpah kena kemeja Kenalin aku bibey si orang cantik, tapi bohong aja.😎");
}