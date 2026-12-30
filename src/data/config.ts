const config = {
  title: "Ahmad Fadli | Junior Developer",
  description: {
    long: "Portfolio of Ahmad Fadli, a Junior Developer specializing in Web Development, Mobile Apps, IoT Prototyping, Graphic Design, and Video Editing.",
    short:
      "Discover the portfolio of Ahmad Fadli, creating interactive web, mobile, IoT solutions, graphic designs, and video edits.",
  },
  keywords: [
    "Ahmad Fadli",
    "Junior Developer",
    "portfolio",
    "web development",
    "mobile developer",
    "IoT developer",
    "ESP32",
    "Vue.js",
    "Laravel",
    "Tailwind CSS",
    "Kotlin",
    "graphic designer",
    "video editing",
    "3D portfolio",
  ],
  author: "Ahmad Fadli",
  tagline: "Junior Developer | Mobile & IoT Developer | Designer | Video Editor",
  email: "ahmadfaadli05@gmail.com",
  site: "https://www.portofolio-ahmadfadli.my.id",

  // GitHub configuration
  githubUsername: "https://github.com/ahmfaadli",
  githubRepo: "NAMA_REPOSITORY_KAMU",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },

  portfoliosHere: "https://github.com/",

  social: {
    whatsapp: "https://wa.me/62XXXXXXXXXX",
    linkedin: "https://www.linkedin.com/in/ahmad-fadli-64633a244/",
    instagram: "https://www.instagram.com/faadlli._/",
    facebook: "FACEBOOK_KAMU",
    github: "https://github.com/ahmfaadli",
    tiktok: "TIKTOK_KAMU",
  },
};

export { config };