
import {
  FaPhone,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

import {
  SiLaravel,
  SiDjango,
  SiReact,
  SiNextdotjs,
  SiExpress,
  SiFlutter,
  SiRubyonrails,
  SiPhp,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiDart,
  SiKotlin,
  SiGo,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiNodered,
} from "react-icons/si";

import { Link } from "react-router-dom";

const techStacks = [
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { name: "Django", icon: SiDjango, color: "#092E20" },
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Express.js", icon: SiExpress, color: "#000000" },
  { name: "Flutter", icon: SiFlutter, color: "#02569B" },
  { name: "Ruby on Rails", icon: SiRubyonrails, color: "#CC0000" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
  { name: "Dart", icon: SiDart, color: "#0175C2" },
  { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
  { name: "Go", icon: SiGo, color: "#00ADD8" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "Node-RED", icon: SiNodered, color: "#8F0000" },
];

export default function About() {
  return (
    <section
      id="about"
      className="
        about-section
        bg-gradient-to-br from-[#0a0118] to-[#26006a]
        text-white
        pt-24 pb-0 px-6
        max-lg:pt-20 max-lg:px-8
        max-md:pt-16 max-md:px-6
        max-[374px]:pt-14 max-[374px]:px-4
      "
    >
      <style>{`
        /* Semua style dibatasi hanya untuk About */

        .about-section {
          overflow-x: clip;
        }

        .about-marquee {
          position: relative;
          width: calc(100% + 3rem);
          margin-left: -1.5rem;
          overflow: hidden;
          background: #ffffff;
          border-top: 1px solid #eeeeee;
          border-bottom: 1px solid #eeeeee;
        }

        .about-marquee-track {
          display: flex;
          width: max-content;
          animation: about-marquee-scroll 48s linear infinite;
          backface-visibility: hidden;
        }

        .about-marquee-group {
          display: flex;
          flex-shrink: 0;
          width: max-content;
        }

        .about-marquee-item {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-width: 135px;
          height: 82px;
          padding: 0 10px;
          border-right: 1px solid #eeeeee;
          color: #171717;
          white-space: nowrap;
          user-select: none;
        }

        .about-marquee-item svg {
          width: 36px;
          height: 36px;
          flex-shrink: 0;
        }

        .about-marquee-item span {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: -0.3px;
        }

        @keyframes about-marquee-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (max-width: 1024px) {
          .about-marquee {
            width: calc(100% + 4rem);
            margin-left: -2rem;
          }

          .about-marquee-item {
            min-width: 125px;
            height: 72px;
            gap: 6px;
            padding: 0 9px;
          }

          .about-marquee-item svg {
            width: 32px;
            height: 32px;
          }

          .about-marquee-item span {
            font-size: 13px;
          }
        }

        @media (max-width: 767px) {
          .about-marquee {
            width: calc(100% + 3rem);
            margin-left: -1.5rem;
          }

          .about-marquee-track {
            animation-duration: 42s;
          }

          .about-marquee-item {
            min-width: 112px;
            height: 64px;
            gap: 5px;
            padding: 0 7px;
          }

          .about-marquee-item svg {
            width: 28px;
            height: 28px;
          }

          .about-marquee-item span {
            font-size: 12px;
          }
        }

        @media (max-width: 374px) {
          .about-marquee-item {
            min-width: 102px;
            height: 58px;
            gap: 4px;
            padding: 0 6px;
          }

          .about-marquee-item svg {
            width: 25px;
            height: 25px;
          }

          .about-marquee-item span {
            font-size: 11px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-marquee-track {
            animation: none;
          }
        }
      `}</style>

      {/* ABOUT CONTENT */}
      <div
        className="
          max-w-7xl mx-auto
          grid lg:grid-cols-2
          gap-20 max-lg:grid-cols-1
          max-lg:gap-16 max-md:gap-14
          max-[374px]:gap-12
          pb-24 max-lg:pb-20
          max-md:pb-16 max-[374px]:pb-14
        "
      >
        {/* LEFT CONTENT */}
        <div>
          <h2
            className="
              text-5xl font-bold leading-tight mb-8
              max-md:text-4xl max-md:leading-[1.15]
              max-md:mb-6
              max-[374px]:text-[30px]
              max-[374px]:leading-[1.15]
              max-[374px]:mb-5
            "
          >
            IT Programmer & <br className="hidden sm:block" />
            Lulusan Teknik Informatika
          </h2>

          <p
            className="
              text-gray-300 leading-8 mb-5
              max-lg:text-base max-lg:leading-7
              max-md:text-sm max-md:leading-6
              max-md:mb-4
              max-[374px]:text-[13px]
              max-[374px]:leading-5
            "
          >
            Saya merupakan Fresh Graduate{" "}
            <b className="text-white">Teknik Informatika</b> STT Nurul Fikri
            yang memiliki ketertarikan pada teknologi informasi, pemrograman,
            dan pengembangan sistem.
          </p>

          <p
            className="
              text-gray-300 leading-8
              max-lg:text-base max-lg:leading-7
              max-md:text-sm max-md:leading-6
              max-[374px]:text-[13px]
              max-[374px]:leading-5
            "
          >
            Selama menempuh pendidikan, saya mengembangkan berbagai proyek
            teknologi, mulai dari UI/UX Design, website, aplikasi berbasis web
            (web application), aplikasi mobile (mobile application), RESTful
            API, sistem pengelolaan data, hingga sistem monitoring berbasis
            Internet of Things (IoT). Pengalaman tersebut membantu saya memahami
            proses pengembangan sistem secara menyeluruh, mulai dari perancangan
            antarmuka dan pengalaman pengguna, pemrograman, pengelolaan
            database, integrasi API, hingga implementasi aplikasi.
          </p>

          <h3
            className="
              text-4xl font-bold mt-16 mb-6
              max-lg:mt-12 max-lg:mb-5
              max-md:text-3xl max-md:mt-10
              max-[374px]:text-[26px]
              max-[374px]:mt-9 max-[374px]:mb-4
            "
          >
            Kontribusi Profesional
          </h3>

          <p
            className="
              text-gray-300 leading-8
              max-lg:text-base max-lg:leading-7
              max-md:text-sm max-md:leading-6
              max-[374px]:text-[13px]
              max-[374px]:leading-5
            "
          >
            Saya memiliki pengalaman di bidang Teknologi Informasi melalui
            proyek dan pekerjaan, mencakup pengembangan aplikasi, website, API,
            IoT, serta IT Support. Saya juga aktif dalam beberapa organisasi,
            salah satunya dipercaya sebagai Kepala Departemen Teknologi,
            Pendidikan dan Olahraga.
          </p>
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2
            className="
              text-5xl font-bold leading-tight mb-8
              max-md:text-4xl max-md:leading-[1.15]
              max-md:mb-6
              max-[374px]:text-[30px]
              max-[374px]:leading-[1.15]
              max-[374px]:mb-5
            "
          >
            Spesialisasi & <br className="hidden sm:block" />
            Tech Stack Inti
          </h2>

          <p
            className="
              text-gray-300 leading-8 mb-8
              max-lg:text-base max-lg:leading-7
              max-lg:mb-7
              max-md:text-sm max-md:leading-6
              max-md:mb-6
              max-[374px]:text-[13px]
              max-[374px]:leading-5
              max-[374px]:mb-5
            "
          >
            Sebagai IT Programmer, saya memiliki pengalaman dalam pengembangan
            aplikasi, website, backend system, pengelolaan database, dan
            teknologi IoT menggunakan berbagai tools dan teknologi berikut:
          </p>

          <div
            className="
              space-y-4 text-gray-300 leading-8
              max-lg:space-y-3 max-lg:text-base
              max-lg:leading-7
              max-md:text-sm max-md:leading-6
              max-[374px]:space-y-2.5
              max-[374px]:text-[13px]
              max-[374px]:leading-5
            "
          >
            <p>
              <b className="text-white">Technical Skill :</b>{" "}
              HTML, CSS, Laravel, Django, React.js, Next.js, Express.js, Flutter, Fiber,
              Ruby on Rails
            </p>

            <p>
              <b className="text-white">Programming :</b>{" "}
              PHP, Python, JavaScript, TypeScript, C++, Dart, Kotlin, Go, Ruby
            </p>

            <p>
              <b className="text-white">Database & Query Language :</b>{" "}
              SQL, MySQL, PostgreSQL, MongoDB
            </p>

            <p>
              <b className="text-white">IoT & Embedded Systems :</b>{" "}
              Node-RED, Blynk
            </p>

            <p>
              <b className="text-white">Version Control Software :</b>{" "}
              Git and GitHub
            </p>

            <p>
              <b className="text-white">
                Data Analysis & Visualization :
              </b>{" "}
              KNIME, Power BI, Tableau
            </p>
          </div>

          <h3
            className="
              text-4xl font-bold mt-16 mb-6
              max-lg:mt-12 max-lg:mb-5
              max-md:text-3xl max-md:mt-10
              max-[374px]:text-[26px]
              max-[374px]:mt-9 max-[374px]:mb-4
            "
          >
            Mari Terkoneksi
          </h3>

          <p
            className="
              text-gray-300 leading-8 mb-8
              max-lg:text-base max-lg:leading-7
              max-lg:mb-7
              max-md:text-sm max-md:leading-6
              max-md:mb-6
              max-[374px]:text-[13px]
              max-[374px]:leading-5
              max-[374px]:mb-5
            "
          >
            Saya selalu terbuka untuk kolaborasi, diskusi proyek, maupun peluang
            karier baru.
          </p>

          {/* SOCIAL MEDIA */}
          <div
            className="
              flex flex-wrap gap-5 text-xl
              max-lg:gap-4 max-md:gap-3
              max-[374px]:gap-2.5
            "
          >
            <a
              href="https://wa.me/qr/MCN447TT7DU3D1"
              aria-label="Phone"
              className="
                w-11 h-11 rounded-full border border-white/20
                flex items-center justify-center
                hover:bg-cyan-400 hover:text-black transition
                max-md:w-10 max-md:h-10 max-md:text-base
                max-[374px]:w-9 max-[374px]:h-9 max-[374px]:text-sm
              "
            >
              <FaPhone />
            </a>

            <Link
              to="/Email/Email"
              aria-label="Email"
              className="
                w-11 h-11 rounded-full border border-white/20
                flex items-center justify-center
                hover:bg-cyan-400 hover:text-black transition
                max-md:w-10 max-md:h-10 max-md:text-base
                max-[374px]:w-9 max-[374px]:h-9 max-[374px]:text-sm
              "
            >
              <FaEnvelope />
            </Link>

            <a
              href="https://www.linkedin.com/in/ahmad-fadli-64633a244/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="
                w-11 h-11 rounded-full border border-white/20
                flex items-center justify-center
                hover:bg-cyan-400 hover:text-black transition
                max-md:w-10 max-md:h-10 max-md:text-base
                max-[374px]:w-9 max-[374px]:h-9 max-[374px]:text-sm
              "
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/ahmfaadli"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="
                w-11 h-11 rounded-full border border-white/20
                flex items-center justify-center
                hover:bg-cyan-400 hover:text-black transition
                max-md:w-10 max-md:h-10 max-md:text-base
                max-[374px]:w-9 max-[374px]:h-9 max-[374px]:text-sm
              "
            >
              <FaGithub />
            </a>

            <a
              href="https://www.instagram.com/faadlli._/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="
                w-11 h-11 rounded-full border border-white/20
                flex items-center justify-center
                hover:bg-cyan-400 hover:text-black transition
                max-md:w-10 max-md:h-10 max-md:text-base
                max-[374px]:w-9 max-[374px]:h-9 max-[374px]:text-sm
              "
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* FULL WIDTH RUNNING LOGOS */}
      <div className="about-marquee" aria-label="Technologies and frameworks">
        <div className="about-marquee-track">
          {[0, 1].map((group) => (
            <div
              className="about-marquee-group"
              key={group}
              aria-hidden={group === 1}
            >
              {techStacks.map(({ name, icon: Icon, color }) => (
                <div
                  key={name}
                  className="about-marquee-item"
                  title={name}
                >
                  <Icon
                    aria-hidden="true"
                    style={{ color }}
                  />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}