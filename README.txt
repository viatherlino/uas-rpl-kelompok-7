RUMMY PIZZA — SISTEM PRE ORDER PIZZA
====================================

PROJECT UNTUK UAS REKAYASA PERANGKAT LUNAK
Teknologi: HTML, CSS, JavaScript, Firebase (Firestore + Authentication)

A. STRUKTUR FOLDER
------------------
Rummy_Pizza_VSCode/
|-- index.html
|-- style.css
|-- script.js
|-- firebase-config.js
|-- firestore.rules
|-- README.txt

B. CARA MEMBUKA DI VISUAL STUDIO CODE
-------------------------------------
1. Download ZIP dan Extract All.
2. Buka Visual Studio Code.
3. Pilih File > Open Folder.
4. Pilih folder Rummy_Pizza_VSCode.
5. Buka index.html.
6. Jalankan dengan klik kanan index.html > Open with Live Server.
   Jika Live Server belum ada, buka Extensions (Ctrl+Shift+X), cari
   "Live Server", lalu install. Alternatif: buka index.html langsung
   dari File Explorer menggunakan browser.

C. LOGIN ADMIN (PENJUAL)
------------------------
Admin login memakai Firebase Authentication. Akun penjual dibuat sendiri di
Firebase Console (Build > Authentication > Users > Add user). Tidak ada lagi
email/password yang tertulis di JavaScript.

Pesanan pelanggan disimpan di Firestore (database online), sehingga bisa
dilihat penjual dari perangkat mana pun secara realtime.

Catatan: menu pizza yang diedit admin masih tersimpan di browser admin saja
(localStorage), belum disinkronkan ke pelanggan.

CARA SETUP FIREBASE
1. Buat project di console.firebase.google.com.
2. Build > Firestore Database > Create database (lokasi asia-southeast2).
3. Build > Authentication > aktifkan Email/Password, lalu Add user (akun penjual).
4. Project settings > Your apps > Web (</>) > salin firebaseConfig.
5. Buka firebase-config.js, ganti semua nilai "GANTI-..." dan ADMIN_EMAIL.
6. Firestore > Rules: tempel isi firestore.rules (ganti emailnya), lalu Publish.
7. Authentication > Settings > Authorized domains: tambahkan username.github.io.
8. Upload semua file ke GitHub, aktifkan GitHub Pages.

PENTING: website harus dibuka lewat http/https (Live Server atau GitHub Pages).
Membuka index.html langsung dari File Explorer tidak bisa karena memakai
JavaScript module.

D. RINCIAN MENU PIZZA
---------------------
Semua pizza berukuran 18 cm dan harga dasar Rp25.000 per buah.

1. Cheesy BOLOGNAISE
   Saus bolognaise, sosis iris, parutan cheddar, mayonaise.
2. Cheesy Meat Overload
   Saus keju, saus bolognaise, parutan cheddar, daging cincang,
   pepperoni, mayonaise, saus tomat.
3. Cheesy PEPPERONI Drift
   Saus keju, parutan cheddar, pepperoni, mayonaise.
4. Jazukaze
   Jagung manis, saus krim, parutan cheddar.

E. ADD-ON TOPPING
-----------------
Sosis             Rp4.000
Jamur             Rp4.000
Daging            Rp6.000
Keju mozzarella   Rp6.000
Saus BBQ          Rp3.000
Smoked beef       Rp6.000

Harga add-on di atas merupakan harga contoh yang ditetapkan untuk prototype
karena harga add-on belum disebutkan secara khusus pada instruksi project.
Harga dapat diubah melalui file script.js pada array ADDONS.

F. FITUR WEBSITE
----------------
Pelanggan:
- Melihat menu dan deskripsi pizza.
- Mencari menu dan memfilter kategori.
- Memasukkan pizza ke keranjang.
- Menambah/mengurangi jumlah pizza.
- Memilih add-on topping untuk setiap pizza di keranjang.
- Menghitung total harga pizza dan topping otomatis.
- Mengisi nama, nomor WhatsApp, tanggal dan jam pre-order.
- Memilih ambil di toko atau diantar.
- Mengisi alamat jika memilih pengantaran.
- Memilih metode pembayaran (simulasi).
- Mendapat kode pesanan unik.
- Mencari pesanan menggunakan kode.
- Melihat status dan riwayat pesanan.

Admin:
- Login admin menggunakan email dan password demo.
- Melihat ringkasan total pesanan, pesanan aktif, dan pesanan selesai.
- Melihat pesanan pelanggan.
- Memfilter pesanan berdasarkan status.
- Mengubah status Pesanan Diterima, Sedang Diproses, Telah Selesai, atau Ditolak.
- Menambah, mengedit, dan menghapus varian menu.

G. CARA UJI COBA
----------------
1. Buka website, masuk ke Menu Pizza.
2. Tambahkan satu atau beberapa varian pizza.
3. Buka keranjang dan pilih add-on pada setiap pizza.
4. Ubah kuantitas jika diperlukan.
5. Isi detail pelanggan dan jadwal.
6. Coba metode "Diantar ke alamat" dan pastikan alamat wajib diisi.
7. Klik Konfirmasi Pre-Order.
8. Catat kode pesanan yang muncul.
9. Buka Pesanan Saya dan cari menggunakan kode tersebut.
10. Buka Admin, masukkan email admin@rummypizza.com dan password admin123.
11. Ubah status pesanan menjadi Sedang Diproses lalu Telah Selesai.
12. Kembali ke Pesanan Saya dan periksa perubahan status.
13. Coba filter pesanan dan fitur kelola menu.

H. KETERKAITAN DENGAN DOKUMEN PROJECT UAS
-----------------------------------------
Aktor:
- Pelanggan: melihat menu, membuat pesanan, memilih jadwal/penerimaan,
  memilih pembayaran simulasi, melihat status dan riwayat.
- Admin/Penjual: mengelola menu, melihat pesanan, memperbarui status.

Kebutuhan fungsional yang didukung prototype:
- REQ-002: menampilkan daftar menu dan harga.
- REQ-003: memilih menu dan jumlah.
- REQ-004: menentukan jadwal, metode pengantaran/pengambilan dan alamat.
- REQ-005: menampilkan ringkasan dan total.
- REQ-006: menyimpan pesanan dengan kode unik.
- REQ-007: admin melihat daftar dan detail pesanan.
- REQ-008: admin memperbarui status.
- REQ-009: pelanggan melihat status dan riwayat di browser yang sama.
- REQ-010: admin menambah, mengubah, dan menghapus menu.
- REQ-011: filter pesanan berdasarkan status.
- REQ-012: validasi data wajib dan konfirmasi pesanan.

Login pelanggan/admin sesuai REQ-001 belum diterapkan sebagai sistem akun penuh;
admin menggunakan email dan password demo sederhana. Data disimpan di LocalStorage, bukan
database server. Data hanya tersedia pada browser/perangkat yang sama.

I. CATATAN PENTING
------------------
- Prototype ini adalah front-end dan cocok untuk demonstrasi alur.
- LocalStorage bukan database multi-pengguna; pesanan tidak otomatis terlihat
  pada perangkat pelanggan dan perangkat admin yang berbeda.
- Pembayaran transfer/QRIS hanya dicatat sebagai pilihan simulasi; belum ada
  integrasi payment gateway.
- Email dan password admin di JavaScript dapat dilihat dari source code; jangan gunakan untuk
  data pelanggan sungguhan.
- Untuk sistem online yang digunakan banyak orang, perlu backend dan database
  (misalnya PHP + MySQL, Node.js + MySQL, atau layanan backend lain), autentikasi,
  hosting HTTPS, dan pengamanan data.
- Status dan tanggal perlu diperbarui admin secara konsisten.


FOTO / GAMBAR RUMMY PIZZA
- Semua gambar ada di folder images.
- Foto menu: pizza-bolognaise.jpg, pizza-meat-overload.jpg, pizza-pepperoni.jpg, pizza-jazukaze.jpg.
- Logo toko: rummy-logo.jpg.
- Background beranda: rummy-pizza-poster.jpg.
- Untuk mengganti foto, cukup timpa file gambar dengan nama yang sama (disarankan JPG/PNG), lalu refresh browser.
