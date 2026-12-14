/**
 * DATA KATALOG PRODUK & LAYANAN - PT KEKAR DJAYA ALUMINDO
 * ========================================================
 * Cara menambah atau mengubah produk:
 * 1. Simpan foto produk di folder: images/katalog/ (contoh: images/katalog/kusen-hitam.jpg)
 * 2. Cari kategori yang ingin diubah di bawah ini.
 * 3. Ubah teks "nama", "gambar", "harga", "deskripsi", atau "spesifikasi".
 *    - Jika foto belum ada, biarkan gambar: "" (kosong), tampilan akan otomatis memakai ikon placeholder.
 *    - Jika ingin menambah produk baru, cukup salin (copy-paste) satu blok { ... }, lalu pisahkan dengan koma (,).
 */

window.KATALOG_CONFIG = {
  whatsappNumber: "6281283831336",
  companyName: "PT Kekar Djaya Alumindo"
};

window.KATALOG_DATA = {
  "kusen-aluminium": {
    judul: "Jendela & Kusen Aluminium",
    subjudul: "Pintu, Jendela Standar & Bentuk Custom",
    deskripsi: "Pembuatan dan pemasangan jendela, pintu, serta kusen aluminium standar maupun bentuk lengkung dan bulat. Tersedia berbagai merek dan pilihan warna.",
    icon: "fa-solid fa-door-closed",
    labelPoin: "Ukuran & Opsi",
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

  "bending-custom": {
    judul: "Bending Custom",
    subjudul: "Jasa Pemutaran & Tekuk Profil Aluminium",
    deskripsi: "Layanan jasa bending/pemutaran profil aluminium custom untuk kebutuhan kontraktor maupun proyek arsitektur khusus sesuai mal/desain.",
    icon: "fa-solid fa-gears",
    produk: [
      {
        nama: "Bending Stoper & Tutup M",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Jasa tekuk profil stoper dan tutup M secara presisi untuk kebutuhan perakitan kusen lengkung.",
        spesifikasi: [
          "Profil: Stoper, Tutup M, Open Back",
          "Bisa bawa bahan sendiri atau terima beres",
          "Hasil halus minim kerutan"
        ]
      },
      {
        nama: "Bending Transom & Profil Khusus",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Pemutaran profil transom, tiang, dan profil aluminium custom mengikuti pola lengkungan atau sudut khusus.",
        spesifikasi: [
          "Acuan: Mal triplek / file gambar ukuran",
          "Cocok untuk proyek masjid, kafe, & villa",
          "Kapasitas pengerjaan satuan & partai"
        ]
      },
      {
        nama: "Jasa Roll Aluminium Custom Proyek",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Pengerjaan roll aluminium melengkung untuk kanopi, partisi lengkung, atau lis fasad bangunan.",
        spesifikasi: [
          "Radius lengkung fleksibel",
          "Konsultasi teknis langsung di workshop",
          "Pengerjaan cepat & akurat"
        ]
      }
    ]
  },

  "kitchen-set-aluminium": {
    judul: "Kitchen Set Aluminium",
    subjudul: "Kitchen Set & Kabinet Anti-Rayap",
    deskripsi: "Pembuatan furniture aluminium modern yang tahan air, anti-rayap, tidak lapuk, dan mudah dibersihkan dengan pilihan motif minimalis hingga serat kayu.",
    icon: "fa-solid fa-kitchen-set",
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
        deskripsi: "Kitchen set aluminium dengan beragam model dana dapat disesuaikan tata letaknya dengan kebutuhan dapur Anda. Anti rayap dan tidak mudah berkarat.",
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
        deskripsi: "Kitchen set aluminium yang bergaya soft dengan warna putih elegan dan dapat disesuaikan dengan ukuran dapur Anda",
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
        deskripsi: "Kitchen set aluminium yang memberikan kesan mewah dengan warna emas elegan dan dapat disesuaikan dengan ukuran dapur Anda",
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
        deskripsi: "Kitchen set yang di desain untuk rak bawah dengan berkualitas yang dapat meningkatkan kemewahan dan fungsionalitas di dapur rumah Anda",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Ventilasi untuk sirkulasi udara",
          "Tahan dengan air dan anti lembap"
        ]
      },
      {
        nama: "Kitchen Set Aluminium ACP Custom Motif Serat Kayu",
        gambar: "images/katalog/Kitchen_set_design_guidelines_e2685afe.jpg",
        harga: "Rp. 2.600.000",
        deskripsi: "Desain dengan motif serat kayu memberikan kesan elegan dengan nuansa alam bagi dapur Anda",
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
        deskripsi: "Desain dengan motif marmer memberikan kesan mewah dan elegan bagi dapur Anda",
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
        deskripsi: "Kitchen set aluminium dengan desain minimalis yang dilengkapi dengan lampu LED, memberikan kesan mewah dan elegan bagi dapur Anda",
        spesifikasi: [
          "Rangka aluminium serta panel ACP",
          "Lampu LED strip di bagian bawah lemari atas",
          "Dapat menyinari di kegelapan"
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

  "partisi-kaca": {
    judul: "Partisi Kaca / Tempered",
    subjudul: "Penyekat Ruangan & Pintu Frameless",
    deskripsi: "Pemasangan partisi kaca dan pintu tempered frameless untuk kantor, ruko, ruang rapat, shower kamar mandi, dan etalase toko.",
    icon: "fa-solid fa-border-all",
    produk: [
      {
        nama: "Partisi Kaca Kantor (Frameless / Frame)",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Sekat ruangan kantor yang modern, terang, dan membantu meredam kebisingan antar ruangan.",
        spesifikasi: [
          "Ketebalan Kaca: 10mm / 12mm Tempered",
          "Opsi: Full kaca atau kombinasi rangka aluminium",
          "Opsional stiker sandblast / logo kantor"
        ]
      },
      {
        nama: "Pintu Kaca Tempered Floor Hinge",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Pintu kaca frameless lengkap dengan engsel tanam (floor hinge), patch fitting, dan handle stainless.",
        spesifikasi: [
          "Kaca: 12mm Tempered Safety Glass",
          "Aksesori: Floor Hinge & Patch Fitting",
          "Cocok untuk lobi, ruko, & klinik"
        ]
      },
      {
        nama: "Shower Box / Partisi Kamar Mandi",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Penyekat area basah dan kering kamar mandi menggunakan kaca tempered yang kuat dan higienis.",
        spesifikasi: [
          "Kaca: 10mm Tempered",
          "Model: Sliding atau Swing",
          "Aksesori stainless tahan karat"
        ]
      }
    ]
  },

  "baja-ringan": {
    judul: "Rangka Baja Ringan",
    subjudul: "Konstruksi Atap & Kanopi Kokoh",
    deskripsi: "Pemasangan rangka atap dan kanopi baja ringan berstandar SNI yang kuat, tahan karat, anti-rayap, dan dikerjakan oleh tenaga berpengalaman.",
    icon: "fa-solid fa-house-chimney",
    produk: [
      {
        nama: "Rangka Atap Baja Ringan",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Konstruksi kuda-kuda atap rumah, ruko, atau gudang menggunakan profil kanal C dan reng berkualitas.",
        spesifikasi: [
          "Ketebalan Kanal C: 0.75mm / 1.00mm",
          "Opsi Penutup: Genteng Metal, Spandek, UPVC",
          "Perhitungan struktur rapi & aman"
        ]
      },
      {
        nama: "Kanopi Baja Ringan Minimalis",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Kanopi carport atau teras menggunakan rangka baja ringan double/cremona dengan atap sesuai pilihan.",
        spesifikasi: [
          "Atap: Alderon / Spandek Pasir / Solarflat",
          "Finishing cat opsional",
          "Pengerjaan cepat 1–3 hari"
        ]
      }
    ]
  },

  "plafon": {
    judul: "Plafon (Gypsum & PVC)",
    subjudul: "Interior Plafon Elegan & Rapi",
    deskripsi: "Jasa pemasangan plafon PVC tahan air maupun plafon gypsum minimalis dengan model flat, drop ceiling, dan pencahayaan hidden LED.",
    icon: "fa-solid fa-layer-group",
    produk: [
      {
        nama: "Plafon PVC Anti-Air",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Plafon modern berbahan PVC yang tahan rembesan air, anti-rayap, ringan, dan tidak perlu dicat ulang.",
        spesifikasi: [
          "Motif: Putih polos, marmer, urat kayu",
          "Rangka: Hollow Galvalum",
          "Include list profil tepi"
        ]
      },
      {
        nama: "Plafon Gypsum Flat & Drop Ceiling",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Plafon gypsum dengan sambungan halus tanpa sambungan terlihat, siap untuk model drop ceiling dan lampu LED strip.",
        spesifikasi: [
          "Papan Gypsum: 9mm berkualitas",
          "Rangka: Hollow Galvanis / Meni",
          "Finishing rapi siap cat"
        ]
      }
    ]
  },

  "besi-tempa": {
    judul: "Besi Tempa",
    subjudul: "Pagar, Railing & Kanopi Klasik/Modern",
    deskripsi: "Pembuatan dan pemasangan besi tempa klasik bermotif maupun besi minimalis modern untuk pagar rumah, railing tangga, balkon, kanopi, dan teralis.",
    icon: "fa-solid fa-shield-halved",
    produk: [
      {
        nama: "Pagar Besi Tempa Klasik & Minimalis",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Pagar gerbang dorong atau lipat dengan ornamen besi tempa mewah maupun garis minimalis yang kokoh.",
        spesifikasi: [
          "Material: Besi Nako / Hollow Galvanis",
          "Finishing: Cat dasar anti-karat + warna pilihan",
          "Desain custom sesuai fasad"
        ]
      },
      {
        nama: "Railing Tangga & Balkon Besi Tempa",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Pengaman tangga dan balkon dengan motif artistik klasik atau modern yang aman dan tahan lama.",
        spesifikasi: [
          "Ketinggian standar keamanan bangunan",
          "Opsi pegangan kayu / besi",
          "Las rapi & kuat"
        ]
      },
      {
        nama: "Kanopi & Teralis Besi",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Kanopi rangka besi hollow/WF serta teralis jendela pengaman rumah dengan desain custom.",
        spesifikasi: [
          "Atap Kanopi: Kaca Tempered / Alderon / Polycarbonate",
          "Anti-karat & tahan cuaca",
          "Survei ukur ke lokasi"
        ]
      }
    ]
  },

  "stainless-steel": {
    judul: "Stainless Steel",
    subjudul: "Railing, Kanopi & Pekerjaan Anti-Karat",
    deskripsi: "Pengerjaan material stainless steel mengkilap maupun hairline anti-karat untuk railing tangga, balkon, pagar, dan kanopi.",
    icon: "fa-solid fa-bars-staggered",
    produk: [
      {
        nama: "Railing Tangga Stainless + Kaca",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Kombinasi tiang dan handrail stainless steel dengan kaca tempered untuk tampilan bangunan yang bersih dan mewah.",
        spesifikasi: [
          "Grade Material: Stainless 201 / 304",
          "Finishing: Kilap (Mirror) atau Hairline",
          "Opsi: Full pipa atau kombinasi kaca"
        ]
      },
      {
        nama: "Pagar & Kanopi Stainless Steel",
        gambar: "",
        harga: "Hubungi untuk Harga",
        deskripsi: "Pagar dan kanopi berbahan stainless steel yang bebas karat dan minim perawatan jangka panjang.",
        spesifikasi: [
          "Sambungan las argon rapi",
          "Tahan korosi luar ruangan",
          "Desain custom sesuai ukuran lokasi"
        ]
      }
    ]
  },

  "bangun-renovasi": {
    judul: "Bangun Baru & Renovasi",
    subjudul: "Kontraktor Pelaksana Rumah, Ruko & Gedung",
    deskripsi: "Layanan kontraktor pelaksana untuk pembangunan baru maupun renovasi total dan parsial dengan RAB transparan serta pengawasan teknis berpengalaman.",
    icon: "fa-solid fa-helmet-safety",
    produk: [
      {
        nama: "Jasa Bangun Baru (Rumah / Ruko / Gudang)",
        gambar: "",
        harga: "Hubungi untuk Survei & RAB",
        deskripsi: "Pengerjaan pembangunan dari nol mulai dari pekerjaan struktur, dinding, atap, hingga finishing menyeluruh.",
        spesifikasi: [
          "Sistem borongan penuh atau jasa",
          "Penyusunan RAB jelas dan terukur",
          "Garansi kerapian pekerjaan"
        ]
      },
      {
        nama: "Renovasi Total & Parsial",
        gambar: "",
        harga: "Hubungi untuk Survei & RAB",
        deskripsi: "Renovasi fasad, penambahan lantai/ruangan, perbaikan atap bocor, hingga peremajaan interior kantor atau toko.",
        spesifikasi: [
          "Survei lokasi & konsultasi teknis gratis",
          "Jadwal pengerjaan terencana",
          "Area layanan Bogor & Jabodetabek"
        ]
      }
    ]
  },

  "bongkar-gedung": {
    judul: "Jasa Bongkar Gedung & Jual Beli Besi Tua",
    subjudul: "Pembongkaran Aman & Beli Scrap Material",
    deskripsi: "Layanan pembongkaran gedung, pabrik, gudang, atau bangunan tua secara aman dan profesional, sekaligus menerima jual beli besi tua, aluminium bekas, dan scrap material.",
    icon: "fa-solid fa-dumpster-fire",
    produk: [
      {
        nama: "Jasa Bongkar Gedung, Pabrik & Bangunan Tua",
        gambar: "",
        harga: "Hubungi untuk Survei Lokasi",
        deskripsi: "Pembongkaran struktur bangunan bertingkat, gudang baja, atau rumah lama dengan prosedur keselamatan kerja dan pembersihan puing.",
        spesifikasi: [
          "Tim bongkar berpengalaman & terorganisir",
          "Bisa sistem borongan atau tukar nilai material",
          "Include pembersihan area"
        ]
      },
      {
        nama: "Jual Beli Besi Tua, Aluminium & Scrap",
        gambar: "",
        harga: "Harga Mengikuti Pasar & Tonase",
        deskripsi: "Menerima pembelian besi bekas bongkaran, sisa profil aluminium, tembaga, kabel, dan material scrap proyek dalam jumlah besar maupun sedang.",
        spesifikasi: [
          "Timbangan jujur & transparan",
          "Pembayaran cepat di tempat",
          "Siap jemput ke lokasi proyek/gudang"
        ]
      }
    ]
  }
};
