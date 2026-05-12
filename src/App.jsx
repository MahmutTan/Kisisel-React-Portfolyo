import { useEffect, useMemo, useState } from "react";
import "./App.css";
import profilImg from "./assets/profil-bg-removed.png";
import heroImg from "./assets/laptop.png";

const navLinks = [
  ["Hakkımda", "about"],
  ["Yetenekler", "skills"],
  ["Portfolyo", "portfolio"],
  ["Hizmetler", "services"],
  ["İletişim", "contact"],
];

const categories = [
  "All",
  "Web Design",
  "UI/UX",
  "Development",
  "App Design",
  "Branding",
];

const aboutParagraphs = [
  "Merhaba! Ben Mahmut Tan. Dijital dünyada temiz, modern ve işlevsel deneyimler tasarlayıp kodlamaya tutkuyla bağlı yaratıcı bir geliştiriciyim.",
  "Minimalizmin gücüne inanıyorum. Estetik ve performansı bir araya getiriyor, sadece güzel görünen değil aynı zamanda kusursuz çalışan sistemler kuruyorum.",
  "Yeni teknolojileri denemek ve güçlü ürünleri koda dönüştürmek en büyük motivasyonum.",
];

const skillCards = [
  {
    title: "UI/UX Design",
    description: "Kullanıcı deneyimine odaklanan modern ve sezgisel arayüz tasarımları.",
  },
  {
    title: "Web Development",
    description: "Duyarlı, performanslı ve ölçeklenebilir web uygulamaları geliştirme.",
  },
  {
    title: "Branding",
    description: "Tutarlı kimlik, net mesaj ve güçlü dijital marka görünürlüğü oluşturma.",
  },
];

const services = [
  {
    title: "Web Tasarım",
    description: "Hedef kitlenizle etkileşim kuran modern ve kullanıcı dostu arayüzler.",
  },
  {
    title: "Uygulama Geliştirme",
    description: "iOS ve Android için performanslı ve güzel görünümlü ürün deneyimleri.",
  },
  {
    title: "Marka Stratejisi",
    description: "Logo, renk dili ve iletişim tonu ile tam kurumsal kimlik planlaması.",
  },
];

const projects = [
  {
    id: "minimal-workspace",
    title: "Minimal Workspace",
    category: "Web Design",
    image:
      "https://images.unsplash.com/photo-1774853094610-89be6f1a7690?auto=format&fit=crop&w=1080&q=80",
    details:
      "Sadelik ve işlevselliği bir araya getiren modern web arayüzü çalışması.",
  },
  {
    id: "modern-office",
    title: "Modern Office",
    category: "UI/UX",
    image:
      "https://images.unsplash.com/photo-1763191213523-1489179a1088?auto=format&fit=crop&w=1080&q=80",
    details:
      "Kreatif çalışma alanlarına odaklanan etkileşimli deneyim tasarımı.",
  },
  {
    id: "web-portfolio",
    title: "Web Portfolio",
    category: "Development",
    image:
      "https://images.unsplash.com/photo-1750056393300-102f7c4b8bc2?auto=format&fit=crop&w=1080&q=80",
    details:
      "React tabanlı responsive ve ölçeklenebilir portfolyo altyapısı.",
  },
  {
    id: "mobile-experience",
    title: "Mobile Experience",
    category: "App Design",
    image:
      "https://images.unsplash.com/photo-1707836916010-3c4ad261936c?auto=format&fit=crop&w=1080&q=80",
    details:
      "Mobil odaklı ürün akışına sahip yenilikçi uygulama arayüzü.",
  },
  {
    id: "brand-identity",
    title: "Brand Identity",
    category: "Branding",
    image:
      "https://images.unsplash.com/photo-1633533451997-8b6079082e3d?auto=format&fit=crop&w=1080&q=80",
    details:
      "Marka dili, tipografi ve görsel sistemin baştan tasarlanması.",
  },
  {
    id: "creative-dashboard",
    title: "Creative Dashboard",
    category: "App Design",
    image:
      "https://images.unsplash.com/photo-1774853094610-89be6f1a7690?auto=format&fit=crop&w=1080&q=80",
    details:
      "Karmaşık veriyi okunur hale getiren dashboard panel kurgusu.",
  },
];

const socialLinks = [
  ["GitHub", "https://github.com"],
  ["LinkedIn", "https://www.linkedin.com"],
  ["Twitter", "https://x.com"],
];

const sectionClass = "relative z-10 bg-transparent py-24";
const containerClass = "container mx-auto px-6";

// Uzun className'leri çok satırlı şablon literallerine çevirerek okunabilirliği artırıyoruz.
const titleClass = `
    mb-16 text-5xl font-bold 
    text-slate-900 md:text-6xl 
    dark:text-white
  `;

const skillCardClass = `
    group relative overflow-hidden rounded-2xl border 
    border-slate-200 bg-white/80 p-8 
    shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] 
    backdrop-blur-md transition-colors duration-300 
    hover:bg-purple-50/50 dark:border-white/10 
    dark:bg-white/5 dark:shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] 
    dark:hover:bg-white/10
  `;

const serviceCardClass = `
    group relative overflow-hidden rounded-2xl border 
    border-slate-200 bg-white/80 p-8 
    shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] 
    transition-all duration-300 hover:-translate-y-2 
    hover:shadow-[0_8px_32px_0_rgba(168,85,247,0.15)] 
    dark:border-white/10 dark:bg-white/5 
    dark:shadow-[0_8px_32px_0_rgba(31,38,135,0.15)]
  `;

const floatingFieldClass = `
    peer block w-full appearance-none border-b-2 
    border-slate-900/10 bg-transparent px-4 pb-2 pt-6 
    text-slate-900 focus:border-purple-500 focus:outline-none 
    focus:ring-0 dark:border-white/10 dark:text-white
  `;

const floatingLabelClass = `
    absolute left-4 top-4 z-10 origin-[0] -translate-y-4 scale-75 
    transform text-slate-500 duration-300 
    peer-placeholder-shown:translate-y-0 
    peer-placeholder-shown:scale-100 
    peer-focus:-translate-y-4 peer-focus:scale-75 
    peer-focus:text-purple-400 dark:text-gray-400
  `;

const overlayClass = `
    absolute inset-0 bg-gradient-to-t 
    from-slate-900 via-slate-900/60 to-transparent 
    opacity-0 transition-opacity duration-300 
    group-hover:opacity-100 dark:from-[#0a0a0f] 
    dark:via-[#0a0a0f]/60
  `;

const tagButtonClass = `
    rounded-xl border border-slate-200 bg-white 
    px-4 py-2 text-sm font-semibold text-slate-600 
    transition hover:bg-purple-50 dark:border-white/10 
    dark:bg-[#0a0a0f] dark:text-gray-300
  `;


const Title = ({ children, className = "" }) => (
  <h2 className={`${titleClass} ${className}`}>
    {children}
  </h2>
);

const GlassCard = ({ title, description, className }) => (
  <article className={className}>
    <div
      className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />
    <h3 className="relative z-10 mb-4 text-2xl font-bold text-slate-900 dark:text-white">
      {title}
    </h3>
    <p className="relative z-10 leading-relaxed text-slate-500 dark:text-gray-400">
      {description}
    </p>
  </article>
);

const Field = ({ id, label, multiline = false }) => (
  <div className="relative group">
    {multiline ? (
      <textarea
        id={id}
        name={id}
        rows={4}
        required
        placeholder=" "
        className={`${floatingFieldClass} resize-none`}
      />
    ) : (
      <input
        id={id}
        name={id}
        type={id === "email" ? "email" : "text"}
        required
        placeholder=" "
        className={floatingFieldClass}
      />
    )}
    <label htmlFor={id} className={floatingLabelClass}>
      {label}
    </label>
  </div>
);

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (filter === "All") return true;
      return project.category === filter;
    });
  }, [filter]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-slate-50 text-slate-900 dark:bg-[#0a0a0f] dark:text-white">

      {/* Background Ornaments */}
      <div className="pointer-events-none fixed inset-0 z-0 hidden dark:block">
        <div
          className="absolute left-[10%] top-[5%] h-[50vw] w-[50vw] max-h-[40rem] max-w-[40rem] rounded-full bg-purple-700/30 blur-[120px]"
        />
        <div
          className="absolute bottom-[20%] right-[10%] h-[45vw] w-[45vw] max-h-[35rem] max-w-[35rem] rounded-full bg-indigo-600/20 blur-[120px]"
        />
      </div>

      <div
        className="pointer-events-none fixed inset-0 z-0 block bg-gradient-to-br from-slate-50 via-purple-50/30 to-indigo-50/20 dark:hidden"
      />

      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200 bg-white/90 py-5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#0a0a0f]/90">
        <div className={containerClass}>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={scrollToTop}
              className="bg-gradient-to-r from-slate-800 to-purple-600 bg-clip-text text-2xl font-bold text-transparent dark:from-white dark:to-purple-400"
            >
              MT
            </button>

            <nav className="hidden flex-1 justify-center gap-4 md:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:gap-12">
              {navLinks.map(([name, href]) => (
                <a
                  key={href}
                  href={`#${href}`}
                  className="text-sm font-semibold tracking-wide text-slate-500 transition-all duration-300 hover:text-slate-900 lg:text-base dark:text-gray-300 dark:hover:text-white"
                >
                  {name}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              {/* Theme Toggle Button */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Tema değiştir"
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-xl transition-all duration-300 hover:bg-slate-50 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <span
                  className={`absolute transition-all duration-300 ${
                    darkMode
                      ? "rotate-0 scale-100 opacity-100"
                      : "rotate-90 scale-0 opacity-0"
                  }`}
                >
                  🌙
                </span>
                <span
                  className={`absolute transition-all duration-300 ${
                    darkMode
                      ? "-rotate-90 scale-0 opacity-0"
                      : "rotate-0 scale-100 opacity-100"
                  }`}
                >
                  ☀️
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="rounded-full border border-slate-300 bg-white px-6 py-2.5 font-medium text-slate-700 transition-all hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                Hadi Görüşelim
              </button>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              {/* Mobile Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Tema değiştir"
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-lg transition-all duration-300 dark:border-white/10 dark:bg-white/5"
              >
                <span
                  className={`absolute transition-all duration-300 ${
                    darkMode
                      ? "rotate-0 scale-100 opacity-100"
                      : "rotate-90 scale-0 opacity-0"
                  }`}
                >
                  🌙
                </span>
                <span
                  className={`absolute transition-all duration-300 ${
                    darkMode
                      ? "-rotate-90 scale-0 opacity-0"
                      : "rotate-0 scale-100 opacity-100"
                  }`}
                >
                  ☀️
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Mobil menu"
                className="rounded-lg px-3 py-2 text-slate-600 dark:text-gray-300"
              >
                <span className="flex h-5 w-6 flex-col justify-between">
                  <span
                    className={`h-0.5 w-6 bg-current transition ${mobileMenuOpen ? "translate-y-2 rotate-45" : ""}`}
                  />
                  <span
                    className={`h-0.5 w-6 bg-current transition ${mobileMenuOpen ? "opacity-0" : ""}`}
                  />
                  <span
                    className={`h-0.5 w-6 bg-current transition ${mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className={`${mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} overflow-hidden border-b border-slate-200 bg-white/95 transition-all duration-300 md:hidden dark:border-white/5 dark:bg-[#12121a]/95`}>
          <div className="space-y-3 px-6 py-4">
            {navLinks.map(([name, href]) => (
              <button
                key={href}
                type="button"
                onClick={() => scrollTo(href)}
                className="block w-full py-2 text-left text-lg font-medium text-slate-600 transition-colors hover:text-purple-400 dark:text-gray-300"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-col pt-28">

        {/* Hero Section */}
        <section id="hero" className="min-h-screen bg-transparent pb-24">
          <div className={`${containerClass} pt-16`}>
            <div className="mx-auto flex max-w-4xl flex-col items-center text-center">

              <div className="relative mb-6 flex w-full max-w-[14rem] items-center justify-center md:max-w-[18rem] lg:max-w-[22rem]">
                <div className="absolute inset-0 rounded-3xl bg-purple-600/20 blur-2xl" />
                <img
                  src={heroImg}
                  alt="Portfolio 3D Artwork"
                  className="relative z-10 h-auto w-full rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.3)] transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 drop-shadow-md md:text-5xl dark:text-white">
                Mahmut Tan
              </h1>

              <button
                type="button"
                onClick={() => scrollTo("portfolio")}
                className="mb-8 rounded-full bg-purple-600 px-10 py-5 text-xl font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-purple-500 hover:shadow-[0_0_50px_rgba(168,85,247,0.5)]"
              >
                Projeleri İncele
              </button>

            </div>
          </div>
        </section>

        {/* Hakkimda Section */}
        <section id="about" className={sectionClass}>
          <div className={containerClass}>
            <div className="mx-auto max-w-6xl">
              <Title>Hakkımda</Title>

              <div className="grid items-center gap-12 md:grid-cols-2">

                <div className="relative flex items-center justify-center">
                  <div
                    className="absolute h-72 w-72 rounded-full bg-purple-200/30 blur-2xl dark:bg-purple-600/10 md:h-80 md:w-80"
                  />
                  <div
                    className="absolute h-64 w-64 animate-[spin_10s_linear_infinite] rounded-full border border-dashed border-purple-300/30 dark:border-purple-500/15 md:h-[22rem] md:w-[22rem]"
                  />
                  <div className="relative z-10 flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-2 border-purple-300/40 bg-white shadow-[0_0_20px_rgba(168,85,247,0.1)] dark:border-purple-500/20 dark:bg-gradient-to-br dark:from-purple-900/20 dark:to-[#12121a] md:h-80 md:w-80">
                    <img
                      src={profilImg}
                      alt="Mahmut Tan"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  {aboutParagraphs.map((text) => (
                    <p
                      key={text}
                      className="text-xl leading-relaxed text-slate-600 dark:text-gray-300"
                    >
                      {text}
                    </p>
                  ))}
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Yetenekler Section */}
        <section id="skills" className={sectionClass}>
          <div className={containerClass}>
            <div className="mx-auto max-w-6xl">
              <Title>Yetenekler</Title>

              <div className="grid gap-8 md:grid-cols-3">
                {skillCards.map((skill) => (
                  <GlassCard
                    key={skill.title}
                    title={skill.title}
                    description={skill.description}
                    className={skillCardClass}
                  />
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* Portfolyo Section */}
        <section id="portfolio" className="relative z-10 bg-transparent py-12">
          <div className={containerClass}>
            <div className="mx-auto max-w-7xl">

              <div className="mb-16 flex flex-wrap items-center justify-center gap-4">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    className={`rounded-full border px-6 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 ${filter === category
                      ? "border-purple-500 bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                      : "border-slate-200 bg-white text-slate-500 hover:border-purple-500/50 hover:bg-purple-50 hover:text-slate-900 dark:border-white/5 dark:bg-[#12121a] dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
                      }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group relative h-full cursor-pointer overflow-hidden rounded-2xl shadow-lg shadow-purple-900/10"
                  >
                    <div className="relative h-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className={overlayClass}>
                        <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-6 text-white transition-transform duration-300 group-hover:translate-y-0">
                          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-purple-400">
                            {project.category}
                          </p>
                          <h3 className="mb-2 text-2xl font-bold text-white">
                            {project.title}
                          </h3>
                          <p className="text-sm text-white/80">
                            {project.details}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* Hizmetler Section */}
        <section id="services" className={sectionClass}>
          <div className={containerClass}>
            <div className="mx-auto max-w-6xl">
              <Title>Hizmetler</Title>

              <div className="grid gap-8 md:grid-cols-3">
                {services.map((service) => (
                  <GlassCard
                    key={service.title}
                    title={service.title}
                    description={service.description}
                    className={serviceCardClass}
                  />
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* İletişim Section */}
        <section id="contact" className={sectionClass}>
          <div className={containerClass}>
            <div className="mx-auto max-w-4xl">
              <Title className="mb-8">İletişime Geçin</Title>
              <p className="mb-12 text-xl text-slate-500 dark:text-gray-400">
                Aklınızda bir proje mi var? Birlikte harika bir şeyler inşa edelim.
              </p>

              <div className="grid gap-12 md:grid-cols-2">

                <form className="space-y-8 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/5 dark:bg-[#12121a] dark:shadow-none">
                  <Field id="name" label="Adınız" />
                  <Field id="email" label="E-posta Adresiniz" />
                  <Field id="message" label="Mesajınız" multiline />

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-purple-600 py-4 text-lg font-bold text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
                  >
                    Gönder
                  </button>
                </form>

                <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-purple-100 to-white p-10 backdrop-blur-md dark:border-white/10 dark:from-purple-900/40 dark:to-[#0a0a0f]">
                  <h3 className="relative z-10 text-3xl font-bold text-slate-900 dark:text-white">
                    Mahmut Tan
                  </h3>
                  <p className="relative z-10 mb-8 mt-2 font-medium text-purple-400">
                    Sr. Frontend Developer
                  </p>

                  <div className="relative z-10 space-y-5 text-slate-600 dark:text-gray-300">
                    <p><span className="font-semibold">Mail:</span> mahmuttan673@gmail.com</p>
                    <p><span className="font-semibold">Lokasyon:</span> Kırıkkale, Türkiye</p>
                  </div>

                  <div className="relative z-10 mt-8 flex gap-3">
                    {socialLinks.map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className={tagButtonClass}
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 mt-auto border-t border-slate-200 bg-white py-8 text-slate-900 backdrop-blur-sm dark:border-white/10 dark:bg-transparent dark:text-white">
          
          {/* Yukarı Çık Butonu */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Yukarı çık"
            className="absolute bottom-full right-8 mb-6 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-purple-300/60 bg-purple-600 text-xl font-black text-white shadow-[0_0_24px_rgba(168,85,247,0.45)] transition hover:-translate-y-1 hover:bg-purple-500"
          >
            ↑
          </button>

          <div className="container mx-auto mt-4 px-6">
            <div className="mx-auto flex max-w-4xl flex-col items-center justify-center space-y-6">

              <h3 className="bg-gradient-to-r from-slate-800 to-purple-600 bg-clip-text text-2xl font-bold tracking-wide text-transparent dark:from-white dark:to-purple-400">
                Mahmut Tan
              </h3>

              <div className="flex items-center gap-6 text-sm text-slate-400 dark:text-gray-500">
                <p>© 2026 Mahmut Tan. Tüm hakları saklıdır.</p>
                <p>•</p>
                <p>Coded with passion</p>
              </div>

            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
