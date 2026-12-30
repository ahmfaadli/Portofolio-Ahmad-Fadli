
import type { LucideIcon } from "lucide-react";

import {
  Trophy,
  Users,
  Presentation,
  Cpu,
} from "lucide-react";

export interface Experience {
  year: string;
  title: string;
  image: string;
  description: string;
  skills: string[];
  icon: LucideIcon;
}

export const experiences: Experience[] = [
  {
    year: "2026",
    title: "Internship IT Support, PT Armeni Sejahtera Kreasi",
    image: "/assets/Experiences/ARMENI.webp",
    description:
      "Magang sebagai IT Support di PT Armeni Sejahtera Kreasi Selama 5 Bulan, menangani kendala teknis dan masalah beserta solusinya. Mendukung lebih dari 15 event berbeda.",
    skills: ["Problem Solving", "Teamwork", "Time Management"],
    icon: Trophy,
  },
  {
    year: "2026",
    title: "Pengajar Robotika dan Coding untuk Anak",
    image: "/assets/Experiences/BIONIX.webp",
    description:
      "Mengajar dan membimbing lebih dari 20 siswa SD hingga SMP setiap minggu dalam robotika dan coding menggunakan LEGO Mindstorms EV3, Hingga siswa menyelesaikan lebih dari 5 proyek.",
    skills: ["Problem Solving", "Teamwork", "Time Management"],
    icon: Trophy,
  },
  {
    year: "2026",
    title:
      "Pameran Hasil Karya Sekripsi Berdampak, Seminar Nasional Pengabdian Masyarakat",
    image: "/assets/Experiences/SEMNAS.webp",
    description:
      "Menjadi perwakilan skripsi berdampak “Rancang Bangun Perangkat Pemantauan Ruang Kelas untuk Meningkatkan Efisiensi Energi Listrik Berbasis IoT”. Dalam mengurangi pemborosan listrik kepada masyarakat umum.",
    skills: ["Problem Solving", "Teamwork", "Time Management"],
    icon: Trophy,
  },
  {
    year: "2026",
    title: "Internship Animator Kok Bisa?",
    image: "/assets/Experiences/KOKBISA.webp",
    description:
      "Menjalani magang sebagai Animator di Kok Bisa?, Terlibat langsung dalam produksi 1 proyek video animasi berdurasi lebih dari 5 menit, dengan pemubatan asset setting dan audio effect.",
    skills: ["Leadership", "Communication", "Teamwork"],
    icon: Users,
  },
  {
    year: "2025 – 2026",
    title:
      "Kepala Departemen Teknologi Pendidikan dan Olahraga, BEM STT Nurul Fikri",
    image: "/assets/Experiences/TEKPORA.webp",
    description:
      "Memimpin departemen dengan 5 staf dan bertanggung jawab atas 6 program kerja, di antaranya International Campus Talk dan ASTRO (Aksi Seni Teknologi dan Olahraga), dengan total partisipasi lebih dari 1.500 mahasiswa.",
    skills: ["Leadership", "Coordination", "Teamwork"],
    icon: Presentation,
  },
  {
    year: "2026",
    title:
      "Steering Committee, Aksi Seni Teknologi dan Olahraga (ASTRO 7.0)",
    image: "/assets/Experiences/ASTRO.webp",
    description:
      "Menjadi Steering Committee sekaligus pembina pada ASTRO 7.0, ajang kompetisi yang diikuti lebih dari 1.000 mahasiswa internal dan eksternal dalam berbagai bidang lomba, olahraga, teknologi, dan pendidikan.",
    skills: ["Communication", "Coordination", "Teamwork"],
    icon: Presentation,
  },
  {
    year: "2026",
    title:
      "Steering Committee, Talk Show Interaktif International Campus Talk",
    image: "/assets/Experiences/ICT.webp",
    description:
      "Menjadi Steering Committee sekaligus pembina acara yang diikuti 180 peserta, dengan pemateri dari universitas di Singapura dan Inggris, mendukung mahasiswa mengenai peluang melanjutkan studi S2 di luar negeri.",
    skills: ["Communication", "Coordination", "Teamwork"],
    icon: Presentation,
  },
  {
    year: "2024 - 2025",
    title: "Media Informasi, BEM STT Nurul Fikri",
    image: "/assets/Experiences/BEM.webp",
    description:
      "Mengelola media sosial BEM di Instagram, TikTok, dan YouTube, mencakup pembuatan desain grafis, video grafis, dan motion grafis dengan lebih dari 100 postingan. Dan bertugas sebagai IT support di setiap seminar.",
    skills: ["IoT", "ESP32", "Node-RED"],
    icon: Cpu,
  },
  {
    year: "2024 - 2025",
    title: "Information Security, Nurul Fikri Student Cybersecurity",
    image: "/assets/Experiences/NFSCC.webp",
    description:
      "Berperan di bidang Information Security pada komunitas cybersecurity mahasiswa Nurul Fikri, dengan 2 seminar yang diikuti lebih dari 180 mahasiswa internal dan eksternal, dalam pengembangan pemahaman keamanan siber.",
    skills: ["IoT", "ESP32", "Node-RED"],
    icon: Cpu,
  },
  {
    year: "2024 - 2025",
    title:
      "Media Informasi, Lembaga Dakwah Kampus STT Nurul Fikri (Senada)",
    image: "/assets/Experiences/SENADA.webp",
    description:
      "Mengelola media sosial Senada di Instagram, TikTok, dan YouTube, mencakup pembuatan desain grafis, desain cetak, serta fotografer di berbagai seminar dengan lebih dari 70 postingan, desain cetak dan hasil foto, ",
    skills: ["IoT", "ESP32", "Node-RED"],
    icon: Cpu,
  },
  {
    year: "2024 - 2025",
    title: "Media Informasi, Rapat Pimpinan Daerah FSLDK JADEBEK",
    image: "/assets/Experiences/RAPIMDA.webp",
    description:
      "Bertugas di bidang Media Informasi pada Rapat Pimpinan Daerah FSLDK JADEBEK, mencakup pembuatan desain grafis, video grafis, serta desain cetak lebih dari 4o postingan, dan menangani masalah teknis pada setiap acara.",
    skills: ["IoT", "ESP32", "Node-RED"],
    icon: Cpu,
  },
  {
    year: "2024 - 2025",
    title: "Media Informasi, Event Islamic Youth Festival (IYF)",
    image: "/assets/Experiences/IYF.webp",
    description:
      "Bertugas di bidang Media Informasi pada Islamic Youth Festival (IYF), Mengelola pembuatan desain grafis, video grafis, serta desain cetak lebih dari 50 postingan, dan menangani masalah teknis pada setiap acara.",
    skills: ["IoT", "ESP32", "Node-RED"],
    icon: Cpu,
  },
  {
    year: "2024 - 2025",
    title: "Mini Hackathon Competition, ASTRO 6.0 Elevate The Future",
    image: "/assets/Experiences/MINIHACKTON.webp",
    description:
      "Mengembangkan proyek pemantauan penggunaan air berbasis teknologi untuk mengurangi pemborosan air dan listrik, mengukur keluaran air pada toren sebagai sarana monitoring agar lebih efisien. Pada ajang Competition Mini Hackathon.",
    skills: ["IoT", "ESP32", "Node-RED"],
    icon: Cpu,
  },
];

export default experiences;
