
export type ProjectCategory = "web" | "mobile" | "uiux" | "iot" | "data";

export interface Project {
  category: ProjectCategory;
  cardCategory: string;
  cardTitle: string;
  title: string;
  image: string;
  images: string[];
  desc: string;
  tech: string[];
  to: string;
  github?: string;
}

// Menghasilkan: nama.webp, nama-2.webp, nama-3.webp
const slides = (name: string) =>
  ["", "-2", "-3"].map((n) => `/assets/proyek/${name}${n}.webp`);

const projects: Project[] = [
  {
    category: "mobile",
    cardCategory: "Mobile App Developer",
    cardTitle: "HR Employee Management",
    title: "Senvra Aplikasi Manajemen Karyawan Terintegrasi",
    image: "/assets/proyek/senvra-management.webp",
    images: [
      "/assets/hook/senvra-hook.webp",
    ],
    desc: "Senvra merupakan aplikasi mobile berbasis React Native yang dikembangkan untuk membantu perusahaan mengelola aktivitas dan administrasi karyawan dalam satu sistem yang terintegrasi. Aplikasi ini mencakup pengelolaan data pegawai, absensi, jobdesk, meeting, pengajuan surat, notifikasi, serta dashboard administrator dengan akses yang disesuaikan berdasarkan peran pengguna. Project ini menggunakan JavaScript, React Native, Expo, Expo Router, dan Supabase sebagai backend dan database, sekaligus menerapkan pemisahan service untuk membuat pengelolaan data lebih terstruktur dan mudah dikembangkan. Melalui project ini, pengembangan tidak hanya berfokus pada tampilan aplikasi, tetapi juga pada bagaimana fitur, alur pengguna, database, autentikasi, dan kebutuhan administrasi dapat bekerja secara terintegrasi dalam sebuah aplikasi mobile.",
    tech: ["JavaScript", "React Native", "Expo", "Expo Router", "Supabase"],
    to: "https://drive.google.com/drive/folders/1dZsH2D4g1WW0hG5HNlFmYK7EBnZXpqv9",
    github: "https://github.com/ahmfaadli/senvra-app",
  },
  {
    category: "mobile",
    cardCategory: "Mobile App Developer",
    cardTitle: "Personal Finance Management",
    title: "UangQu Aplikasi Manajemen Keuangan Pribadi",
    image: "/assets/proyek/uangqu.webp",
    images: [
      "/assets/hook/uangqu-hook.webp",
    ],
    desc: "UangQu merupakan aplikasi mobile berbasis Flutter yang dikembangkan untuk membantu pengguna mengelola dan memantau keuangan pribadi dalam satu aplikasi. Aplikasi ini mencakup pencatatan pemasukan dan pengeluaran, pengelolaan tabungan, pemantauan saldo, riwayat transaksi, serta rekap keuangan untuk membantu pengguna memahami kondisi keuangannya. UangQu juga menyediakan fitur penambahan transaksi berdasarkan kategori dan tanggal, pengaturan tema terang dan gelap, serta penyimpanan data secara lokal menggunakan SQLite. Project ini menggunakan Dart, Flutter, SQLite melalui package sqflite, SharedPreferences, dan Intl untuk mendukung pengelolaan data serta pemformatan nominal rupiah dan tanggal. Melalui project ini, pengembangan tidak hanya berfokus pada tampilan aplikasi, tetapi juga pada pengelolaan transaksi, perhitungan saldo, pemisahan data tabungan, dan penyajian informasi keuangan dalam antarmuka mobile yang sederhana dan mudah digunakan.",
    tech: ["Fluter", "Dart", "SQLite"],
    to: "https://drive.google.com/drive/folders/1Quu8eDi4DLWe9YfG5Ch8ERjv_X6AsCvp",
    github: "https://github.com/ahmfaadli/uangqu-app",
  },
  {
    category: "mobile",
    cardCategory: "Mobile App Developer",
    cardTitle: "Personal Notes App",
    title: "dNote Aplikasi Pencatatan Digital",
    image: "/assets/proyek/dnote.webp",
    images: [
      "/assets/hook/dnote-hook.webp",
    ],
    desc: "dNote merupakan aplikasi mobile berbasis Flutter yang dikembangkan untuk membantu pengguna mencatat, menyimpan, dan mengelola catatan pribadi dalam satu aplikasi. Aplikasi ini menyediakan fitur tambah, edit, hapus, dan pencarian catatan, serta pilihan warna untuk membedakan setiap catatan agar lebih mudah dikenali. dNote juga mendukung mode tampilan terang dan gelap yang dapat disesuaikan dengan preferensi pengguna. Project ini menggunakan Dart, Flutter, SQLite melalui package sqflite, Provider untuk pengelolaan state, serta SharedPreferences untuk mendukung penyimpanan pengaturan aplikasi. Melalui project ini, pengembangan tidak hanya berfokus pada tampilan antarmuka, tetapi juga pada pengelolaan data catatan, proses pencarian, penyimpanan lokal, dan pengaturan tema agar aplikasi dapat digunakan secara praktis untuk kebutuhan pencatatan sehari-hari.",
    tech: ["React.js", "Laravel", "MySQL"],
    to: "https://drive.google.com/drive/folders/12vZlfMEbUSubRtLmkoJcYrEFkb_WFUH4",
    github: "https://github.com/ahmfaadli/dnote-app",
  },
  {
    category: "web",
    cardCategory: "Full Stack Developer",
    cardTitle: "Learning Management System Pembelajaran Anak",
    title: "Interactive Islamic Learning Management System for Children",
    image: "/assets/proyek/syamil.webp",
    images: [
      "/assets/proyek/syamil.webp",
    ],
    desc: "An educational website that makes learning about Islam fun for children.",
    tech: ["Next.js", "Django"],
    to: "#",
    github: "https://github.com/ahmfaadli",
  },
  {
    category: "web",
    cardCategory: "Frontend Developer",
    cardTitle: "Dashboard Visualisasi Data Iklim Indonesia",
    title: "Dashboard Visualisasi Data Pola Iklim Indonesia Periode 2015–2025",
    image: "/assets/proyek/iklim.webp",
    images: [
      "/assets/hook/iklim-hook.webp",
    ],
    desc: "Explorer Iklim Nusantara merupakan aplikasi berbasis web yang dikembangkan untuk menampilkan dan mengeksplorasi data iklim di Indonesia secara visual. Aplikasi ini menyajikan data historis iklim periode 2015–2025 berdasarkan lokasi ibu kota provinsi, dilengkapi grafik perubahan suhu, curah hujan, dan perbandingan data iklim antarwilayah. Pengguna juga dapat memilih lokasi yang ingin dianalisis serta melihat persebaran lokasi melalui peta interaktif. Data iklim diperoleh melalui integrasi Open-Meteo API, dengan dukungan informasi prakiraan cuaca dari BMKG untuk provinsi yang dipilih. Project ini dikembangkan menggunakan React.js, JavaScript, Vite, dan Leaflet, dengan fokus pada integrasi API, pengolahan data, visualisasi grafik, serta penyajian informasi iklim melalui dashboard yang interaktif dan mudah dipahami",
    tech: ["React.js", "JavaScript", "Open-Meteo API"],
    to: "https://iklim-indonesia.vercel.app/",
    github: "https://github.com/ahmfaadli/iklim-indonesia",
  },
  {
    category: "web",
    cardCategory: "Frontend Developer",
    cardTitle: "BogorCam Public CCTV Monitoring",
    title: "Interactive CCTV Monitoring Dashboard",
    image: "/assets/proyek/bogorcam.webp",
    images: [
      "/assets/hook/bogorcam.webp",
    ],
    desc: "BogorCam merupakan aplikasi berbasis web yang dikembangkan untuk memudahkan pengguna melihat informasi dan siaran CCTV publik di wilayah Kota dan Kabupaten Bogor melalui satu dashboard. Aplikasi ini menyediakan daftar kamera, fitur pencarian dan filter berdasarkan wilayah maupun status kamera, serta peta interaktif untuk memilih lokasi CCTV dan melihat detailnya. BogorCam juga mendukung pemutaran video CCTV melalui stream HLS dan sumber video yang dapat disematkan, selama alamat siaran tersedia dan dapat diakses. Project ini menggunakan React.js, JavaScript, Vite, Leaflet, React Leaflet, HLS.js, dan Lucide React untuk membangun antarmuka, menampilkan peta, serta mendukung pemutaran video. Melalui project ini, pengembangan berfokus pada penggabungan data lokasi kamera, navigasi peta, dan akses siaran CCTV dalam antarmuka yang praktis dan mudah digunakan",
    tech: [],
    to: "https://bogor-cam.vercel.app/",
    github: "https://github.com/ahmfaadli/Bogor-cam",
  },
  {
    category: "web",
    cardCategory: "Frontend Developer",
    cardTitle: "COVID-19 Information System",
    title: "COVID-19 Website Monitoring Data COVID-19",
    image: "/assets/proyek/covidid.webp",
    images: [
      "/assets/hook/covidid-hook.webp",
    ],
    desc: "COVID-19 Monitoring merupakan aplikasi berbasis web yang dikembangkan untuk menampilkan dan memantau informasi kasus COVID-19 secara global maupun di Indonesia. Aplikasi ini menyajikan ringkasan data kasus, informasi berdasarkan wilayah, serta tabel statistik provinsi yang mencakup jumlah kasus positif, sembuh, dirawat, dan meninggal. Data global dan Indonesia diambil melalui integrasi API menggunakan Axios, sedangkan halaman provinsi menyediakan formulir untuk memperbarui angka statistik pada tampilan aplikasi. Project ini dikembangkan menggunakan React.js, JavaScript, Vite, React Router, dan Styled Components, dengan fokus pada pengembangan antarmuka berbasis komponen, integrasi API, serta penyajian data statistik agar lebih mudah dibaca dan dipahami",
    tech: [],
    to: "https://covidid-19.vercel.app/",
    github: "https://github.com/ahmfaadli/Covid19-Monitoring",
  },
  {
    category: "web",
    cardCategory: "Full Stack Developer",
    cardTitle: "Building Modeling Service System",
    title: "Senvra Studio Platform Jasa Konstruksi dan Renovasi Bangunan",
    image: "/assets/proyek/building-modeling.webp",
    images: [
      "/assets/hook/building-hook.webp",
    ],
    desc: "Senvra Building merupakan aplikasi berbasis web untuk mengelola layanan desain dan pemodelan bangunan. Website ini menyediakan halaman informasi layanan, portofolio proyek, paket harga, serta formulir konsultasi bagi calon pelanggan. Aplikasi ini juga dilengkapi dashboard admin untuk mengelola data portofolio, paket layanan, dan permintaan konsultasi pelanggan. Project ini dikembangkan dengan React.js, React Router, Express.js, dan MySQL, dengan fokus pada pengembangan frontend, backend API, serta pengelolaan data agar proses penyampaian informasi dan pengelolaan layanan menjadi lebih terstruktur.",
    tech: [],
    to: "https://senvra-building-poyq.vercel.app/",
    github: "https://github.com/ahmfaadli/senvra-Building",
  },
  {
    category: "web",
    cardCategory: "Full Stack Developer",
    cardTitle: "Senvra Company Profile",
    title: "Senvraid Platform Digital Agency & Teknologi Solusi",
    image: "/assets/proyek/senvra.webp",
    images: [
      "/assets/proyek/senvra.webp",
    ],
    desc: "Company SenvraID merupakan aplikasi berbasis web yang dikembangkan sebagai website profil perusahaan untuk menampilkan informasi perusahaan, layanan, portofolio proyek, dan berita atau insight terbaru. Website ini menyediakan halaman detail proyek serta halaman kontak untuk memudahkan pengunjung memperoleh informasi mengenai layanan perusahaan. Aplikasi ini juga dilengkapi dengan fitur pengelolaan portofolio dan berita agar konten website dapat diperbarui dengan lebih mudah. Project ini dikembangkan menggunakan React.js dan Tailwind CSS pada sisi frontend, serta Laravel sebagai backend API, dengan fokus pada pengembangan antarmuka, integrasi API, dan pengelolaan konten website.",
    tech: [],
    to: "https://senvraid.vercel.app/",
    github: "https://github.com/ahmfaadli/company-senvraid",
  },
  {
    category: "web",
    cardCategory: "Frontend Developer",
    cardTitle: "Booksure Book Discovery Platform",
    title: "Interactive Book Discovery Platform",
    image: "/assets/proyek/booksure.webp",
    images: [
      "/assets/hook/booksure-hook.webp",
    ],
    desc: "BookSure merupakan aplikasi berbasis web yang dikembangkan untuk membantu pengguna mencari dan mengeksplorasi informasi buku dari berbagai kategori dan publikasi. Aplikasi ini menyediakan fitur pencarian berdasarkan judul, penulis, ISBN, atau kata kunci tertentu, dilengkapi filter berdasarkan tahun terbit serta tampilan detail buku yang mencakup cover, penulis, penerbit, tanggal terbit, jumlah halaman, bahasa, kategori, ISBN, rating, deskripsi, dan tautan preview buku. Data buku diperoleh melalui integrasi Google Books API yang diakses melalui API Route pada Next.js, dengan penerapan pagination, caching, serta penanganan rate limit untuk mengoptimalkan proses pengambilan data. Project ini dikembangkan menggunakan Next.js, React.js, TypeScript, Tailwind CSS, dan Lucide React, dengan fokus pada integrasi API, pengelolaan data, component- based development, serta penyajian informasi buku melalui antarmuka yang responsif dan mudah digunakan..",
    tech: ["Google Books API"],
    to: "https://book-sure-seven.vercel.app/",
    github: "https://github.com/ahmfaadli/Book-sure",
  },
  {
    category: "web",
    cardCategory: "Full Stack Developer",
    cardTitle: "Sembako E-Commerce",
    title: "Faadmart Sistem Informasi Penjualan dan Manajemen Toko Sembako",
    image: "/assets/proyek/sembako.webp",
    images: [
      "/assets/hook/sembako-hook.webp",
    ],
    desc: "Sembako App merupakan aplikasi berbasis web yang dikembangkan untuk mendukung proses penjualan dan pengelolaan produk pada toko sembako. Aplikasi ini menyediakan halaman katalog produk, detail barang, dan login, serta dashboard untuk membantu pengelolaan data produk, kategori barang, dan pesanan. Sistem ini dilengkapi fitur CRUD (Create, Read, Update, Delete) untuk mengelola data serta integrasi database untuk menyimpan informasi produk dan transaksi pesanan. Project ini dikembangkan menggunakan HTML, CSS, dan JavaScript pada sisi frontend, PHP sebagai backend, serta MySQL untuk pengelolaan database. Melalui project ini, pengembangan berfokus pada pembuatan antarmuka web, pengolahan data menggunakan PHP, dan integrasi database untuk mendukung pengelolaan toko secara lebih terstruktur.",
    tech: [],
    to: "http://sembako-murah.site.je/?i=1",
    github: "https://github.com/ahmfaadli/Sembako-app",
  },
  {
    category: "iot",
    cardCategory: "IoT Engineer",
    cardTitle: "Smart Room IoT Monitoring & Control",
    title: "Sistem Pemantauan Ruang Kelas Berbasis Internet of Things",
    image: "/assets/proyek/smartroom.webp",
    images: [
      "/assets/hook/smartroom-hook.webp",
    ],
    desc: "Project ini merupakan tugas akhir berjudul “Rancang Bangun Perangkat Pemantauan Ruang Kelas di STT Terpadu Nurul Fikri untuk Meningkatkan Efisiensi Energi Listrik Berbasis Teknologi Internet of Things.” IoT Smartroom dikembangkan untuk memantau dan mengendalikan penggunaan perangkat listrik di ruang kelas, khususnya lampu dan AC, guna mendukung efisiensi energi listrik. Sistem ini memungkinkan pengguna memantau kondisi perangkat dan melakukan pengendalian dari jarak jauh melalui dashboard. Project ini menggunakan ESP32 sebagai perangkat utama, sensor DHT22 untuk membaca suhu dan kelembapan, relay untuk mengendalikan perangkat listrik, serta ESP32-CAM untuk mendukung pemantauan kondisi ruangan. Data perangkat diintegrasikan dengan Node-RED untuk ditampilkan pada dashboard pemantauan. Pengembangan ini berfokus pada penerapan teknologi Internet of Things (IoT), integrasi perangkat keras dan perangkat lunak, serta perbandingan penggunaan energi listrik sebelum dan sesudah penerapan sistem.",
    tech: ["ESP32", "Node-RED"],
    to: "https://www.youtube.com/watch?v=VLMxqXnwZ10&feature=youtu.be",
    github: "https://github.com/ahmfaadli/IoT-Smartroom",
  },
  {
    category: "uiux",
    cardCategory: "UI/UX Design",
    cardTitle: "Laptop Ordering System",
    title: "Laptop E-Commerce Ordering Experience Design",
    image: "/assets/proyek/laptopstore.webp",
    images: [
      "/assets/hook/laptopstore-hook.webp",
    ],
    desc: "Niblenest merupakan website e-commerce yang dikembangkan untuk memudahkan pengguna mencari dan membeli laptop secara online. Website ini menyediakan fitur katalog dan detail produk, keranjang belanja, serta login dan registrasi akun. Pengembangan dilakukan menggunakan React.js untuk membangun antarmuka website, Laravel untuk menangani proses di sisi server, dan MySQL sebagai database untuk menyimpan data aplikasi. Selain pengembangan website, proyek ini juga mencakup pembuatan flowchart, use case diagram, dan database schema untuk menggambarkan alur proses, interaksi pengguna dengan sistem, serta struktur dan hubungan antar tabel dalam database.",
    tech: [],
    to: "https://www.figma.com/design/rTF0PMqNcZr8fTyIV47BtM/Untitled?node-id=0-1&t=PAJKVTnkc5PaY3hA-1",
    github: "https://github.com/ahmfaadli/Niblenest_Laptop",
  },
  {
    category: "uiux",
    cardCategory: "UI/UX Design",
    cardTitle: "Astro Event Management Platform",
    title: "ASTRO Event Desain Antarmuka Pengguna untuk Pengelolaan Acara",
    image: "/assets/proyek/astro.webp",
    images: [
      "/assets/hook/astro-hook.webp",
    ],
    desc: "Perancangan UI/UX website ASTRO dilakukan untuk menyediakan platform informasi acara yang memuat ASTRO FEST, kompetisi, dan informasi partner. Proses perancangan berfokus pada penyusunan tata letak, navigasi, dan tampilan antarmuka agar pengunjung dapat mengenal rangkaian acara, memahami informasi serta ketentuan perlombaan, dan melakukan registrasi dengan mudah. Desain dibuat dengan memperhatikan konsistensi tampilan dan kemudahan penggunaan sehingga informasi dapat disampaikan secara jelas dan terstruktur.",
    tech: [],
    to: "https://www.figma.com/design/3353JqAoZXN2LaLAgcj3Xb/Untitled?node-id=0-1&t=m2tt882mCNumdzu8-1",
  },
  {
    category: "uiux",
    cardCategory: "UI/UX Design",
    cardTitle: "Student Organization Management System",
    title: "SIOM Sistem Informasi Manajemen Organisasi Mahasiswa",
    image: "/assets/proyek/siom.webp",
    images: [
      "/assets/hook/siom-hook.webp",
    ],
    desc: "Student Organization Management System merupakan perancangan UI/UX untuk sistem informasi organisasi mahasiswa yang bertujuan memudahkan mahasiswa dalam mengakses informasi dan jadwal kegiatan organisasi. Proses pengerjaan dilakukan menggunakan Figma, mulai dari menyusun layout, menentukan warna dan tipografi, merancang navigasi, hingga membuat desain halaman beranda, jadwal, informasi, dan kontak. Perancangan ini berfokus pada tampilan yang menarik, konsisten, dan mudah digunakan agar pengguna dapat menemukan informasi yang dibutuhkan dengan lebih praktis.",
    tech: [],
    to: "https://www.figma.com/design/JgEQNAFSslfqXWYVzmkDJB/SIOM",
  },
  {
    category: "uiux",
    cardCategory: "UI/UX Design",
    cardTitle: "Hydro Smart for Water Tank Usage Monitoring",
    title: "Desain Aplikasi Pemantauan Air Toren",
    image: "/assets/proyek/haydro.webp",
    images: [
      "/assets/hook/hydro-hook.webp",
    ],
    desc: "Proyek Hydro Smart adalah aplikasi mobile untuk memantau penggunaan air pada toren, mulai dari tampilan dashboard yang menyajikan informasi pemakaian air, statistik konsumsi, dan riwayat penggunaan hingga fitur notifikasi untuk memberikan informasi terkait kondisi dan penggunaan air. Proses desain mencakup penyusunan alur navigasi, pembuatan halaman login dan registrasi, fitur pemulihan kata sandi, serta perancangan antarmuka yang konsisten dengan tampilan modern dan mudah digunakan. Setiap halaman dirancang agar informasi penggunaan air dapat dipahami dengan cepat, sehingga pengguna lebih mudah memantau konsumsi air, mengetahui perubahan pemakaian, dan mengelola penggunaan air sehari-hari melalui satu aplikasi.",
    tech: [],
    to: "https://public.tableau.com/app/profile/ahmad.fadli3056/viz/PenjualandanSentimenPelanggan/Dashboard1",
  },
  {
    category: "data",
    cardCategory: "Data Analytics",
    cardTitle: "Sales Performance Analysis Dashboard",
    title: "Dashboard Interaktif Analisis Penjualan Coca-Cola Berbasis Power BI",
    image: "/assets/proyek/powerbi.webp",
    images: [
      "/assets/hook/powerbi-hook.webp",
    ],
    desc: "Coca-Cola Sales Dashboard merupakan proyek visualisasi data interaktif yang dikembangkan menggunakan Microsoft Power BI untuk menganalisis kinerja penjualan produk minuman pada periode 1 Juli 2022 hingga 25 Desember 2022. Dashboard ini dirancang dengan empat komponen utama yang saling melengkapi. Pertama, fitur Q&A memungkinkan pengguna mengajukan pertanyaan dalam bahasa natural, seperti menampilkan data terbaru atau mengurutkan data berdasarkan negara bagian, sehingga eksplorasi data menjadi lebih intuitif. Kedua, tabel ringkasan kinerja per merek (Beverage Brand) menyajikan metrik Total Sales, Units Sold, Average Price, Operating Profit, dan Operating Margin untuk lima merek, yakni Coca-Cola, Dasani Water, Diet Coke, Sprite, dan Powerade, dengan total penjualan sebesar 4.842.463 dan total operating profit sebesar 1.802.910, di mana Coca-Cola mencatat penjualan tertinggi sebesar 1.114.800. Ketiga, panel Operating Profit Analysis memanfaatkan visual Key Influencers untuk mengidentifikasi faktor-faktor yang memengaruhi peningkatan operating profit, dengan temuan bahwa merek Coca-Cola secara rata-rata meningkatkan operating profit sebesar 554,4 dibandingkan merek lainnya. Keempat, visual peta Sales by US State menampilkan sebaran penjualan di seluruh wilayah Amerika Serikat dalam bentuk bubble map, sehingga pola konsentrasi penjualan antarnegara bagian dapat diketahui secara geografis. Dengan dilengkapi filter rentang tanggal (date slicer), dashboard ini membantu proses pengambilan keputusan berbasis data melalui penyajian informasi yang ringkas, interaktif, dan mudah dipahami, sekaligus menunjukkan kemampuan penulis dalam pemodelan data, pembuatan visualisasi, dan analisis bisnis menggunakan Power BI..",
    tech: ["Power BI"],
    to: "https://drive.google.com/file/d/1hr15Kz9WGFnb9J3ZmlX9HnKZBh55j-eM/view",
  },
  {
    category: "data",
    cardCategory: "Data Analytics",
    cardTitle: "Product Sales & Customer Rating Analysis Dashboard",
    title: "Dashboard Analisis Penjualan dan Sentimen Pelanggan Berdasarkan Produk, Emosi, dan Lokasi",
    image: "/assets/proyek/tableau.webp",
    images: [
      "/assets/hook/tableau-hook.webp",
    ],
    desc: "Dashboard Analisis Penjualan dan Rating Produk merupakan proyek visualisasi data yang dirancang untuk menganalisis kinerja penjualan produk serta persepsi pelanggan berdasarkan ulasan dan lokasi. Dashboard ini terdiri atas tiga visualisasi utama yang saling melengkapi. Pertama, grafik batang Top 10 Penjualan Berdasarkan Nama Produk menampilkan sepuluh produk dengan jumlah terjual (Number Sold) tertinggi. Grafik ini menunjukkan satu produk unggulan yang mendominasi penjualan, dengan capaian di atas 2.500K unit, jauh melampaui produk peringkat kedua dan seterusnya. Kedua, diagram donut Overall Rating Berdasarkan Emotion mengelompokkan rating berdasarkan kategori emosi pelanggan, yaitu Happy (8.617), Sadness (5.811), Fear (4.442), dan Anger (3.377), sehingga diperoleh gambaran sentimen pelanggan yang didominasi emosi positif. Ketiga, grafik batang horizontal Top 10 Rating Berdasarkan Lokasi memperlihatkan sebaran rating menurut wilayah, dengan Jakarta Barat sebagai lokasi tertinggi (3.996), diikuti Jakarta Utara (2.797), Jakarta Pusat (1.421), dan Kota Tangerang (1.163), serta wilayah lain di Jabodetabek dan Kota Bandung. Melalui kombinasi ketiga visualisasi tersebut, dashboard ini membantu mengidentifikasi produk terlaris, memahami sentimen pelanggan, dan menentukan wilayah dengan keterlibatan konsumen tertinggi, sehingga dapat mendukung pengambilan keputusan strategi pemasaran dan distribusi berbasis data..",
    tech: ["Tableau"],
    to: "https://public.tableau.com/app/profile/ahmad.fadli3056/viz/PenjualandanSentimenPelanggan/Dashboard1",
  },
];

export default projects;