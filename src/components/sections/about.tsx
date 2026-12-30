
"use client";

import React from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import {
  FaPhone,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="max-w-7xl mx-auto py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <SectionHeader
        id="about"
        title="ABOUT ME"
        desc="Mengenal lebih dekat latar belakang, fokus keahlian, dan perjalanan saya di dunia teknologi."
      />

      <div className="relative z-[1] mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-slate-800 dark:text-white leading-tight">
                IT Programmer & <br className="hidden sm:block" />
                Lulusan Teknik Informatika
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed mb-4">
            Saya merupakan Fresh Graduate{" "}
            <span className="font-semibold text-slate-800 dark:text-white">
              Teknik Informatika STT Nurul Fikri
            </span>{" "}
            yang memiliki ketertarikan pada teknologi informasi, pemrograman,
            dan pengembangan sistem.
          </p>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            Selama menempuh pendidikan, saya mengembangkan berbagai proyek
            teknologi, mulai dari UI/UX Design, website, aplikasi berbasis web
            (web application), aplikasi mobile (mobile application), RESTful
            API, sistem pengelolaan data, hingga sistem monitoring berbasis
            Internet of Things (IoT). Pengalaman tersebut membantu saya
            memahami proses pengembangan sistem secara menyeluruh, mulai dari
            perancangan antarmuka dan pengalaman pengguna, pemrograman,
            pengelolaan database, integrasi API, hingga implementasi aplikasi.
          </p>

          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mt-12 mb-5 text-slate-800 dark:text-white">
            Kontribusi Profesional
          </h3>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            Saya memiliki pengalaman di bidang Teknologi Informasi melalui
            proyek dan pekerjaan, mencakup pengembangan aplikasi, website, API,
            IoT, serta IT Support. Saya juga aktif dalam beberapa organisasi,
            salah satunya dipercaya sebagai Kepala Departemen Teknologi,
            Pendidikan dan Olahraga.
          </p>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-zinc-800 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-slate-100/70 dark:bg-zinc-800/60 p-3">
              <p className="text-xl font-bold text-slate-800 dark:text-white">
                Web & App
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                Full-Stack & Android
              </p>
            </div>

            <div className="rounded-xl bg-slate-100/70 dark:bg-zinc-800/60 p-3">
              <p className="text-xl font-bold text-slate-800 dark:text-white">
                IoT & AI
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                ESP32 & OpenCV
              </p>
            </div>

            <div className="rounded-xl bg-slate-100/70 dark:bg-zinc-800/60 p-3">
              <p className="text-xl font-bold text-slate-800 dark:text-white">
                Creative
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                Design & Motion
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-7">
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-slate-800 dark:text-white leading-tight">
                Spesialisasi & Tech Stack Inti
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed mb-8">
            Sebagai IT Programmer, saya memiliki pengalaman dalam pengembangan
            aplikasi, website, backend system, pengelolaan database, dan
            teknologi IoT menggunakan berbagai tools dan teknologi berikut:
          </p>

          <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            <p>
              <b className="text-slate-800 dark:text-white">
                Technical Skill :
              </b>{" "}
              HTML, CSS, Laravel, Django, React.js, Next.js, Express.js, Flutter,
              Fiber, Ruby on Rails
            </p>

            <p>
              <b className="text-slate-800 dark:text-white">
                Programming :
              </b>{" "}
              PHP, Python, JavaScript, TypeScript, C++, Dart, Kotlin, Go, Ruby
            </p>

            <p>
              <b className="text-slate-800 dark:text-white">
                Database & Query Language :
              </b>{" "}
              SQL, MySQL, PostgreSQL, MongoDB
            </p>

            <p>
              <b className="text-slate-800 dark:text-white">
                IoT & Embedded Systems :
              </b>{" "}
              Node-RED, Blynk
            </p>

            <p>
              <b className="text-slate-800 dark:text-white">
                Version Control Software :
              </b>{" "}
              Git and GitHub
            </p>

            <p>
              <b className="text-slate-800 dark:text-white">
                Data Analysis & Visualization :
              </b>{" "}
              KNIME, Power BI, Tableau
            </p>
          </div>

          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mt-12 mb-5 text-slate-800 dark:text-white">
            Mari Terkoneksi
          </h3>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed mb-8">
            Saya selalu terbuka untuk kolaborasi, diskusi proyek, maupun peluang
            karier baru.
          </p>

          <div className="flex flex-wrap gap-5 text-xl max-lg:gap-4 max-md:gap-3 max-[374px]:gap-2.5">
            <a
              href="https://wa.me/qr/MCN447TT7DU3D1"
              aria-label="Phone"
              className="w-11 h-11 rounded-full border border-slate-300 dark:border-white/20 flex items-center justify-center text-slate-700 dark:text-white hover:bg-cyan-400 hover:text-black transition max-md:w-10 max-md:h-10 max-md:text-base max-[374px]:w-9 max-[374px]:h-9 max-[374px]:text-sm"
            >
              <FaPhone />
            </a>

            <a
              href="mailto:emailkamu@example.com"
              aria-label="Email"
              className="w-11 h-11 rounded-full border border-slate-300 dark:border-white/20 flex items-center justify-center text-slate-700 dark:text-white hover:bg-cyan-400 hover:text-black transition max-md:w-10 max-md:h-10 max-md:text-base max-[374px]:w-9 max-[374px]:h-9 max-[374px]:text-sm"
            >
              <FaEnvelope />
            </a>

            <a
              href="https://www.linkedin.com/in/ahmad-fadli-64633a244/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-full border border-slate-300 dark:border-white/20 flex items-center justify-center text-slate-700 dark:text-white hover:bg-cyan-400 hover:text-black transition max-md:w-10 max-md:h-10 max-md:text-base max-[374px]:w-9 max-[374px]:h-9 max-[374px]:text-sm"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/ahmfaadli"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-full border border-slate-300 dark:border-white/20 flex items-center justify-center text-slate-700 dark:text-white hover:bg-cyan-400 hover:text-black transition max-md:w-10 max-md:h-10 max-md:text-base max-[374px]:w-9 max-[374px]:h-9 max-[374px]:text-sm"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.instagram.com/faadlli._/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-11 h-11 rounded-full border border-slate-300 dark:border-white/20 flex items-center justify-center text-slate-700 dark:text-white hover:bg-cyan-400 hover:text-black transition max-md:w-10 max-md:h-10 max-md:text-base max-[374px]:w-9 max-[374px]:h-9 max-[374px]:text-sm"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
