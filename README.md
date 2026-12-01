<div align="center">

<h3>Kopi Nusantara — Etalase &amp; Pemesanan Kopi Lokal Indonesia</h3>

[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Custom-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

<p>
  <a href="#fitur-utama">Fitur Utama</a> •
  <a href="#alur-halaman">Alur Halaman</a> •
  <a href="#tech-stack--struktur">Tech Stack</a> •
  <a href="#cara-menjalankan">Cara Menjalankan</a>
</p>

</div>

---

## Tentang Kopi Nusantara

**Kopi Nusantara** adalah situs web profil dan pemesanan kopi lokal Indonesia yang menampilkan variasi produk kopi dari berbagai daerah lengkap dengan informasi harga, deskripsi cita rasa, galeri, serta formulir pemesanan dan kontak dalam antarmuka responsif berbasis **Bootstrap 5.3**.

---

## Fitur Utama

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Katalog, Cerita &amp; Galeri</h3>
      <ul>
        <li><b>Beranda (<code>index.html</code>)</b>: Hero section, profil ringkas toko, dan highlight produk kopi unggulan.</li>
        <li><b>Produk (<code>produk.html</code>)</b>: Katalog kopi khas nusantara lengkap dengan informasi harga dan catatan cita rasa.</li>
        <li><b>Tentang &amp; Galeri</b>: Cerita merek (<code>tentang.html</code>) serta galeri foto produk dan aktivitas (<code>galeri.html</code>).</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>Pemesanan, Kontak &amp; Navigasi</h3>
      <ul>
        <li><b>Pemesanan (<code>pemesanan.html</code>)</b>: Formulir pemesanan kopi yang praktis dan terstruktur.</li>
        <li><b>Kontak (<code>kontak.html</code>)</b>: Informasi toko serta formulir pertanyaan pelanggan.</li>
        <li><b>Navbar Aktif Otomatis</b>: Penanda tautan halaman aktif secara dinamis melalui script <code>main.js</code> dan tampilan responsif di semua ukuran layar.</li>
      </ul>
    </td>
  </tr>
</table>

---

## Alur Halaman

```mermaid
flowchart LR
    A["Beranda\nindex.html"] --> B["Daftar Produk\nproduk.html"]
    A --> C["Tentang &amp; Galeri\ntentang.html · galeri.html"]
    B --> D["Pemesanan Kopi\npemesanan.html"]
    A --> E["Kontak Pelanggan\nkontak.html"]
```

---

## Tech Stack &amp; Struktur

| Lapisan | Teknologi |
| :--- | :--- |
| **Markup &amp; Styling** | HTML5 • CSS3 (`style.css`) • Bootstrap `5.3.3` (CDN) |
| **Interaktivitas** | Vanilla JavaScript (`main.js` — active navigation state) |
| **Lisensi** | MIT License ([LICENSE](LICENSE)) |

<details>
<summary><b>Struktur Berkas Proyek</b></summary>

```text
KOPINUSANTARA/
├── index.html                   # Halaman beranda
├── produk.html                  # Katalog produk kopi nusantara
├── tentang.html                 # Profil & cerita toko
├── galeri.html                  # Galeri foto produk & aktivitas
├── pemesanan.html               # Formulir pemesanan kopi
├── kontak.html                  # Informasi & formulir kontak
├── main.js                      # Script penanda link navbar aktif
├── style.css                    # Styling kustom di atas Bootstrap 5
└── LICENSE                      # MIT License
```

</details>

---

## Cara Menjalankan

Karena situs ini dibangun 100% secara statis tanpa langkah build, Anda dapat langsung menjalankannya:

```powershell
git clone https://github.com/briandicky09/KOPINUSANTARA.git
cd KOPINUSANTARA
# Buka langsung index.html di browser, atau jalankan server statis lokal:
python -m http.server 3000
```

<div align="center">
  <br />
  <sub>Built with HTML5, Bootstrap 5 &amp; Vanilla JavaScript — Kopi Nusantara</sub>
</div>
