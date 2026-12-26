/**
 * DATA KATALOG PRODUK & LAYANAN - PT KEKAR DJAYA ALUMINDO
 * ========================================================
 * Kategori aktif (5 kategori):
 * 1. kusen-aluminium        -> Jendela & Kusen Aluminium (12 produk)
 * 2. jendela-bulat          -> Jendela Bulat (3 item siap diisi)
 * 3. kitchen-set-aluminium  -> Kitchen Set Aluminium (10 produk)
 * 4. jendela-lengkung       -> Jendela Lengkung (3 item siap diisi)
 * 5. partisi-kaca           -> Partisi Kaca / Tempered (Coming Soon)
 *
 * Cara menambah atau mengubah produk:
 * 1. Simpan foto produk (rasio 1:1 agar tampil penuh) di folder: images/katalog/
 * 2. Cari kategori yang ingin diubah di bawah ini.
 * 3. Ubah teks "nama", "gambar", "harga", "deskripsi", atau "spesifikasi" / "ukuranOpsi".
 *    - Jika foto belum ada, biarkan gambar: "" (kosong).
 *    - Untuk menonaktifkan mode Coming Soon di Partisi Kaca / Tempered nanti,
 *      ubah comingSoon: false lalu tambahkan item ke dalam array produk: [ ... ].
 */

window.KATALOG_CONFIG = {
  whatsappNumber: "6281283831336",
  companyName: "PT Kekar Djaya Alumindo"
};

window.KATALOG_ALIASES = {
  "bending-custom": "jendela-bulat"
};

window.KATALOG_DATA = {
  "kusen-aluminium": {
    kode: "01",
    labelPendek: "Kusen & Jendela",
    judul: "Jendela & Kusen Aluminium",
    subjudul: "Pintu, Jendela Standar & Bentuk Custom",
    deskripsi: "Pembuatan dan pemasangan jendela, pintu, serta kusen aluminium standar maupun bentuk lengkung dan bulat. Tersedia berbagai merek dan pilihan warna.",
    icon: "fa-solid fa-door-closed",
    labelPoin: "Ukuran & Opsi",
    comingSoon: false,
    produk: [
      {
        nama: "Jendela Kaca Modern Buka Samping & Jungkit",
        gambar: "images/katalog/WhatsApp Image 2026-11-22 at 6.09.35 PM.jpeg",
        harga: "Rp1.750.000",
        deskripsi: "Jendela aluminium hitam berdesain minimalis yang memadukan bukaan samping (casement) dan jendela jungkit (awning) untuk pencahayaan alami serta sirkulasi udara yang optimal di hunian modern.",
        ukuranOpsi: ["Ukuran default: 120 x 150 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Swing Ganda Putih Minimalis",
        gambar: "images/katalog/WhatsApp_Image_2026-11-22_at_2.36.26_fe78984e.jpg",
        harga: "Rp1.100.000",
        deskripsi: "Jendela dua daun berbingkai putih dengan bukaan lebar untuk pencahayaan maksimal dan sirkulasi udara yang segar.",
        ukuranOpsi: ["Ukuran default: 100 x 120 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Swing Kisi-Kisi Hitam",
        gambar: "images/katalog/WhatsApp_Image_2026-11-22_at_2.36.26_38fde8b2.jpg",
        harga: "Rp550.000",
        deskripsi: "Jendela satu daun berbingkai hitam dengan aksen kisi-kisi klasik yang menghadirkan sentuhan industrial elegan pada ruangan.",
        ukuranOpsi: ["Ukuran default: 50 x 100 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Jungkit Ganda Kisi-Kisi Hitam",
        gambar: "images/katalog/WhatsApp_Image_2026-11-22_at_3.43.01_ddaf7e52.jpg",
        harga: "Rp1.250.000",
        deskripsi: "Jendela dua daun model jungkit berbingkai hitam dengan aksen kisi-kisi untuk sirkulasi udara yang aman dan tampilan industrial modern.",
        ukuranOpsi: ["Ukuran default: 120 x 120 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Geser Putih Kisi-Kisi Klasik",
        gambar: "images/katalog/WhatsApp_Image_2026-11-22_at_2.36.32_a0a18bf4.jpg",
        harga: "Rp1.500.000",
        deskripsi: "Jendela geser dua daun berbingkai putih dengan desain kisi-kisi klasik yang praktis, hemat ruang, dan menghadirkan pencahayaan alami.",
        ukuranOpsi: ["Ukuran default: 100 x 150 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Jungkit Horizontal Hitam",
        gambar: "images/katalog/WhatsApp_Image_2026-11-22_at_2.36.26_1982368c.jpg",
        harga: "Rp290.000",
        deskripsi: "Jendela jungkit horizontal berbingkai hitam yang ringkas dan modern, ideal untuk ventilasi optimal di area kamar mandi, dapur, atau ruang atas.",
        ukuranOpsi: ["Ukuran default: 40 x 60 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Jungkit Kisi-Kisi Coklat",
        gambar: "images/katalog/WhatsApp_Image_2026-11-22_at_2.57.19_986dd2c5.jpg",
        harga: "Rp550.000",
        deskripsi: "Jendela jungkit satu daun berwarna bronze dengan aksen kisi-kisi yang menghadirkan kesan hangat, elegan, serta sirkulasi udara yang aman.",
        ukuranOpsi: ["Ukuran default: 100 x 50 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Jungkit Vertikal Hitam Minimalis",
        gambar: "images/katalog/image.png_2e4872eb.jpg",
        harga: "Rp400.000",
        deskripsi: "Jendela jungkit satu daun berbingkai hitam dengan kaca bening tanpa sekat, menghadirkan tampilan bersih dan pencahayaan maksimal.",
        ukuranOpsi: ["Ukuran default: 50 x 80 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Geser Putih Minimalis",
        gambar: "images/katalog/WhatsApp_Image_2026-11-22_at_2.36.32_5613d048.jpg",
        harga: "Rp850.000",
        deskripsi: "Jendela geser horizontal berbingkai putih dengan kaca bening tanpa sekat, menghadirkan tampilan bersih, modern, dan pencahayaan alami maksimal.",
        ukuranOpsi: ["Ukuran default: 60 x 100 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Swing Hitam Minimalis",
        gambar: "images/katalog/WhatsApp_Image_2026-11-22_at_2.36.31_4abf5582.jpg",
        harga: "Rp400.000",
        deskripsi: "Jendela satu daun buka samping berbingkai hitam dengan kaca bening polos, cocok untuk memaksimalkan sirkulasi udara dan pencahayaan ruangan.",
        ukuranOpsi: ["Ukuran default: 40 x 80 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Geser Hitam Lis Klasik",
        gambar: "images/katalog/WhatsApp_Image_2026-11-22_at_2.36.30_b3c29c1f.jpg",
        harga: "Rp950.000",
        deskripsi: "Perpaduan jendela geser berbingkai hitam modern dengan lis ornamen klasik putih yang menghadirkan kesan mewah dan fungsional.",
        ukuranOpsi: ["Ukuran default: 100 x 100 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Swing & Kaca Mati Hitam Minimalis",
        gambar: "images/katalog/WhatsApp_Image_2026-11-22_at_2.36.31_e07dba1e.jpg",
        harga: "Rp750.000",
        deskripsi: "Jendela tinggi berbingkai hitam yang memadukan bukaan samping di bagian atas dan kaca mati di bagian bawah untuk pencahayaan maksimal.",
        ukuranOpsi: ["Ukuran default: 60 x 150 cm", "Ukuran custom tersedia"]
      }
    ]
  },

  "jendela-bulat": {
    kode: "02",
    labelPendek: "Jendela Bulat",
    judul: "Jendela Bulat",
    subjudul: "Pembuatan Jendela Bulat & Bending Aluminium Custom",
    deskripsi: "Layanan pembuatan jendela bulat aluminium serta jasa pemutaran dan tekuk profil aluminium custom untuk stoper, tutup M, transom, maupun proyek arsitektur sesuai mal dan desain.",
    icon: "fa-solid fa-circle-notch",
    labelPoin: "Spesifikasi",
    comingSoon: false,
    produk: [
      {
        nama: "Jendela Bulat Ornamen Ganda Kisi-Kisi Hitam",
        gambar: "images/katalog/WhatsApp_Image_2026-12-24_at_5.30.48_36750f17.jpg",
        harga: "Rp2.800.000",
        deskripsi: "Jendela lingkaran dua daun buka samping berbingkai hitam dengan aksen kisi-kisi klasik untuk sirkulasi udara optimal dan tampilan estetik.",
        labelPoin: "Ukuran & Opsi",
        ukuranOpsi: ["Diameter default: 80 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Bulat Bukaan Pivot Hitam Minimalis",
        gambar: "images/katalog/WhatsApp_Image_2026-12-24_at_5.30.48_561b164f.jpg",
        harga: "Rp2.750.000",
        deskripsi: "Jendela lingkaran dengan bukaan putar (pivot) berporos tengah dan kaca bening polos untuk sentuhan modern yang artistik.",
        labelPoin: "Ukuran & Opsi",
        ukuranOpsi: ["Diameter default: 120 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Kusen Bulat Kaca Mati Ornamen",
        gambar: "images/katalog/WhatsApp Image 2026-12-24 at 5.30.49 PM.jpeg",
        harga: "Rp2.200.000",
        deskripsi: "Jendela bulat kaca mati berbingkai hitam dengan ornamen kisi-kisi simetris untuk pencahayaan alami dan aksen arsitektur yang elegan.",
        labelPoin: "Ukuran & Opsi",
        ukuranOpsi: ["Diameter default: 120 cm", "Ukuran custom tersedia"]
      }
    ]
  },

  "kitchen-set-aluminium": {
    kode: "03",
    labelPendek: "Kitchen Set",
    judul: "Kitchen Set Aluminium",
    subjudul: "Kitchen Set & Kabinet Anti-Rayap",
    deskripsi: "Pembuatan furniture aluminium modern yang tahan air, anti-rayap, tidak lapuk, dan mudah dibersihkan dengan pilihan motif minimalis hingga serat kayu.",
    icon: "fa-solid fa-kitchen-set",
    labelPoin: "Spesifikasi",
    comingSoon: false,
    produk: [
      {
        nama: "Kitchen Set Aluminium Minimalis Custom",
        gambar: "images/katalog/Aluminum_kitchen_set_displayed_1308196c.jpg",
        harga: "Rp 2.190.000",
        deskripsi: "Kitchen set aluminium desain minimalis yang dapat disesuaikan ukuran dan tata letaknya. Tahan air, anti-rayap, bebas lapuk, dan mudah dibersihkan.",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Anti-rayap, tahan air & anti-jamur",
          "Ukuran & warna custom sesuai dapur"
        ]
      },
      {
        nama: "Kitchen Set Dapur Aluminium ACP",
        gambar: "images/katalog/1.jpg",
        harga: "Rp. 2.110.000",
        deskripsi: "Kitchen set aluminium dengan beragam model dan dapat disesuaikan tata letaknya dengan kebutuhan dapur Anda. Anti rayap dan tidak mudah berkarat.",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Finishing rapi sesuai interior rumah",
          "Tahan air dan mudah dibersihkan"
        ]
      },
      {
        nama: "Kitchen Set Aluminium Custom Minimalis Modern Kabinet Dapur Atas Bawah ACP",
        gambar: "images/katalog/Shopee_carousel_catalog_kitchen_set_6dfa0395.jpg",
        harga: "Rp. 2.115.000",
        deskripsi: "Kitchen set aluminium yang bergaya soft dengan warna putih elegan dan dapat disesuaikan dengan ukuran dapur Anda.",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Soft design",
          "Handle tersembunyi menambah kesan premium"
        ]
      },
      {
        nama: "Kitchen Set Aluminium ACP Minimalis Atas Bawah Motif Emas",
        gambar: "images/katalog/Premium_Modern_Kitchen_Catalog_slide_429a3431.jpg",
        harga: "Rp. 2.150.000",
        deskripsi: "Kitchen set aluminium yang memberikan kesan mewah dengan warna emas elegan dan dapat disesuaikan dengan ukuran dapur Anda.",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Aksen emas di sudut-sudutnya",
          "Kuat dan tahan lama"
        ]
      },
      {
        nama: "Kitchen Set Aluminium ACP Glossy Model L Minimalis Custom",
        gambar: "images/katalog/Modern_aluminum_kitchen_set_design_fa3f1cac.jpg",
        harga: "Rp. 2.120.000",
        deskripsi: "Kitchen set aluminium model L yang memberikan kesan modern dan elegan dengan warna gelap glossy dan dapat disesuaikan dengan ukuran dapur Anda.",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Finishing glossy yang kinclong",
          "Desain L modern"
        ]
      },
      {
        nama: "Kitchen Set Rak Piring Bawah Aluminium Minimalis Putih ACP Custom",
        gambar: "images/katalog/Aluminum_kitchen_set_customizati…_7dac369d.jpg",
        harga: "Rp. 2.115.000",
        deskripsi: "Kitchen set yang didesain untuk rak bawah berkualitas yang dapat meningkatkan kemewahan dan fungsionalitas di dapur rumah Anda.",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Ventilasi untuk sirkulasi udara",
          "Tahan air dan anti lembap"
        ]
      },
      {
        nama: "Kitchen Set Aluminium ACP Custom Motif Serat Kayu",
        gambar: "images/katalog/Kitchen_set_design_guidelines_e2685afe.jpg",
        harga: "Rp. 2.600.000",
        deskripsi: "Desain dengan motif serat kayu memberikan kesan elegan dengan nuansa alam bagi dapur Anda.",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Lemari atas dan bawah dengan serat kayu",
          "Anti rayap dan tidak mudah lapuk"
        ]
      },
      {
        nama: "Kitchen Set Motif Marmer Minimalis ACP Custom",
        gambar: "images/katalog/Kitchen_set_design_guidelines_1ad0a930.jpg",
        harga: "Rp. 2.300.000",
        deskripsi: "Desain dengan motif marmer memberikan kesan mewah dan elegan bagi dapur Anda.",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Lemari atas dan bawah dengan motif marmer",
          "Anti rayap dan tidak mudah lapuk"
        ]
      },
      {
        nama: "Kitchen Set Aluminium ACP Krem Cream Minimalis Custom Atas Bawah dengan LED",
        gambar: "images/katalog/Luxury_modern_kitchen_interior_d…_18e8159e.jpg",
        harga: "Rp. 2.115.000",
        deskripsi: "Kitchen set aluminium dengan desain minimalis yang dilengkapi lampu LED, memberikan kesan mewah dan elegan bagi dapur Anda.",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Lampu LED strip di bagian bawah lemari atas",
          "Dapat menyinari area kerja dapur"
        ]
      },
      {
        nama: "Kitchen Set Atas Aluminium ACP Custom Anti Rayap & Air",
        gambar: "images/katalog/Architectural_interior_kitchen_c…_d99ed547.jpg",
        harga: "Rp. 2.105.000",
        deskripsi: "Kitchen set rak atas yang didesain untuk meningkatkan fungsionalitas dan estetika dapur Anda.",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Desain minimalis",
          "Pilihan warna beragam"
        ]
      }
    ]
  },

  "jendela-lengkung": {
    kode: "04",
    labelPendek: "Jendela Lengkung",
    judul: "Jendela Lengkung",
    subjudul: "Desain Jendela Lengkung Aluminium Custom",
    deskripsi: "Pembuatan jendela lengkung aluminium presisi dengan profil halus untuk hunian modern, klasik Eropa, masjid, dan bangunan komersial. Ukuran dan warna dapat disesuaikan.",
    icon: "fa-solid fa-archway",
    labelPoin: "Ukuran & Opsi",
    comingSoon: false,
    produk: [
      {
        nama: "Jendela Lengkung Dua Daun Kisi-Kisi Hitam",
        gambar: "images/katalog/WhatsApp_Image_2026-12-24_at_4.51.16_12481541.jpg",
        harga: "Rp2.660.000",
        deskripsi: "Jendela lengkung berbingkai hitam dengan dua daun simetris dan ornamen kisi-kisi klasik, menghadirkan sentuhan arsitektur mewah serta pencahayaan alami yang luas.",
        ukuranOpsi: ["Ukuran default: 120 x 170 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Lengkung Satu Daun Kisi-Kisi Hitam",
        gambar: "images/katalog/WhatsApp_Image_2026-12-24_at_4.51.16_df9628e6.jpg",
        harga: "Rp1.800.000",
        deskripsi: "Jendela lengkung satu daun buka samping berbingkai hitam dengan aksen kisi-kisi, ideal untuk ruangan yang membutuhkan ventilasi optimal dengan gaya klasik modern.",
        ukuranOpsi: ["Ukuran default: 60 x 170 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Pintu Lengkung Kaca Ganda Kisi-Kisi Hitam",
        gambar: "images/katalog/WhatsApp_Image_2026-12-24_at_4.51.16_f42ca044.jpg",
        harga: "Rp2.600.000",
        deskripsi: "Pintu dua daun model lengkung berbingkai hitam dengan kaca penuh dan kisi-kisi klasik, cocok sebagai akses utama maupun penghubung ke area taman atau teras.",
        ukuranOpsi: ["Ukuran default: 100 x 180 cm", "Ukuran custom tersedia"]
      },
      {
        nama: "Jendela Lengkung Jalusi Dua Daun Cokelat",
        gambar: "images/katalog/WhatsApp_Image_2026-12-24_at_4.51.17_3a34eb27.jpg",
        harga: "Rp2.700.000",
        deskripsi: "Jendela lengkung berbingkai cokelat gelap yang memadukan kaca mati di bagian atas dan dua daun jalusi (krepyak) di bagian bawah untuk sirkulasi udara sekaligus privasi.",
        ukuranOpsi: ["Ukuran default: 120 x 160 cm", "Ukuran custom tersedia"]
      }
    ]
  },
  "partisi-kaca": {
    kode: "05",
    labelPendek: "Partisi Kaca",
    judul: "Partisi Kaca / Tempered",
    subjudul: "Katalog Produk Segera Hadir",
    deskripsi: "Partisi penyekat ruangan dan pintu kaca tempered frameless untuk kantor, ruko, shower room, dan toko. Katalog produk sedang dalam tahap persiapan.",
    icon: "fa-solid fa-border-all",
    labelPoin: "Spesifikasi",
    comingSoon: true,
    produk: []
  }
};
