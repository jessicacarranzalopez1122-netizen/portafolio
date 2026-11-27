"use client";

import React, { useEffect, useState } from "react";
import ContactSection from "../components/ContactSection";

export default function Home() {
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--bg)]/85 border-b border-[var(--border)]">
        <div className="container mx-auto px-6 max-w-5xl h-16 flex items-center justify-between">
          <a href="#inicio" className="font-extrabold text-lg">
            Jessica<span className="text-[var(--accent-2)]">.</span>Palacios
          </a>

          <nav className="hidden md:flex gap-6 text-sm font-medium text-[var(--muted)]">
            <a href="#sobre-mi" className="hover:text-[var(--accent)] transition-colors">Sobre mí</a>
            <a href="#intereses" className="hover:text-[var(--accent)] transition-colors">Intereses</a>
            <a href="#experiencia" className="hover:text-[var(--accent)] transition-colors">Experiencia</a>
            <a href="#habilidades" className="hover:text-[var(--accent)] transition-colors">Habilidades</a>
            <a href="#educacion" className="hover:text-[var(--accent)] transition-colors">Educación</a>
            <a href="#contacto" className="hover:text-[var(--accent)] transition-colors">Contacto</a>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} aria-label="Cambiar tema" className="w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-lg cursor-pointer flex items-center justify-center">
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú" className="md:hidden w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-lg cursor-pointer flex items-center justify-center">
              ☰
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden flex flex-col px-6 py-4 bg-[var(--surface)] border-b border-[var(--border)] gap-3 font-medium">
            <a href="#sobre-mi" onClick={() => setMenuOpen(false)}>Sobre mí</a>
            <a href="#intereses" onClick={() => setMenuOpen(false)}>Intereses</a>
            <a href="#experiencia" onClick={() => setMenuOpen(false)}>Experiencia</a>
            <a href="#habilidades" onClick={() => setMenuOpen(false)}>Habilidades</a>
            <a href="#educacion" onClick={() => setMenuOpen(false)}>Educación</a>
            <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {/* HERO */}
        <section id="inicio" className="py-20 md:py-28 relative overflow-hidden">
          <div className="container mx-auto px-6 max-w-5xl grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-12 items-center relative z-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent-2)] mb-2">Hola, soy</p>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] bg-clip-text text-transparent">
                  Jessica Elizabeth
                </span>{" "}
                Palacios López
              </h1>
              <p className="text-lg font-semibold text-[var(--accent)] mb-4">
                Estudiante de Bachillerato General · Programa ¡Supérate!
              </p>
              <p className="italic text-[var(--muted)] border-l-4 border-[var(--accent-2)] pl-4 max-w-lg mb-5">
                «Aprender, crear y crecer son parte del camino hacia mis metas».
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["🌍 Idiomas", "💻 Tecnología", "🤖 Inteligencia artificial", "✈️ Turismo y viajes"].map((chip) => (
                  <span key={chip} className="px-3.5 py-1.5 rounded-full text-sm bg-[var(--surface)] border border-[var(--border)]">
                    {chip}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="#experiencia" className="px-6 py-3 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white font-semibold shadow-md hover:-translate-y-0.5 transition-transform">
                  Ver experiencia
                </a>
                <a href="#contacto" className="px-6 py-3 rounded-full border-2 border-[var(--accent)] text-[var(--accent)] font-semibold hover:-translate-y-0.5 transition-transform">
                  Contáctame
                </a>
              </div>
            </div>

            <div className="flex justify-center order-first md:order-last">
              <div className="w-60 h-60 md:w-80 md:h-80 rounded-[50%_50%_50%_18%] border-3 border-dashed border-[var(--accent-2)] bg-[var(--surface)] flex items-center justify-center shadow-xl overflow-hidden text-[var(--muted)] font-medium">
                <img src="/foto.png" alt="Jessica Palacios" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* SOBRE MÍ */}
        <section id="sobre-mi" className="py-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent-2)] mb-1">Sobre mí</p>
              <h2 className="text-3xl font-bold">¿Quién soy?</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] mt-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 items-start">
              <div className="space-y-4 leading-relaxed">
                <p>
                  Soy Jessica Palacios, estudiante de Bachillerato General y del programa ¡Supérate!, donde he
                  fortalecido mis conocimientos en inglés, informática y valores.
                </p>
                <p>
                  Me considero una persona sociable, responsable, puntual y atenta. Me gusta aprender cosas nuevas,
                  trabajar en equipo y asumir retos que me permitan desarrollar mis capacidades.
                </p>
                <p>
                  <strong>Mis objetivos:</strong> continuar mi formación académica y profesional, fortalecer mis
                  conocimientos en idiomas y tecnología, y prepararme para nuevas oportunidades laborales y personales.
                </p>
              </div>
              <ul className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-md space-y-3">
                <li className="flex justify-between gap-4 border-b border-[var(--border)] pb-2.5">
                  <strong>Ubicación</strong><span className="text-[var(--muted)] text-right">El Salvador</span>
                </li>
                <li className="flex justify-between gap-4 border-b border-[var(--border)] pb-2.5">
                  <strong>Idiomas</strong><span className="text-[var(--muted)] text-right">Español (nativo) · Inglés</span>
                </li>
                <li className="flex justify-between gap-4 border-b border-[var(--border)] pb-2.5">
                  <strong>Programa</strong><span className="text-[var(--muted)] text-right">¡Supérate! – Fundación Frech</span>
                </li>
                <li className="flex justify-between gap-4">
                  <strong>Voluntariado</strong><span className="text-[var(--muted)] text-right">TECHO El Salvador</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* INTERESES Y FORTALEZAS */}
        <section id="intereses" className="py-20 bg-[var(--surface-2)]">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent-2)] mb-1">Intereses y fortalezas</p>
              <h2 className="text-3xl font-bold">Lo que me mueve</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] mt-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {[
                { icon: "✈️", title: "Turismo y viajes" },
                { icon: "🗣️", title: "Aprendizaje de idiomas" },
                { icon: "💡", title: "Tecnología e innovación" },
                { icon: "🤝", title: "Atención al cliente" },
                { icon: "🌎", title: "Conocer nuevas culturas" },
              ].map((item) => (
                <article key={item.title} className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:-translate-y-1 hover:border-[var(--accent-2)] transition-all">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h3 className="font-bold text-base">{item.title}</h3>
                </article>
              ))}
            </div>

            <h3 className="text-xl font-bold mt-12 mb-5">Mis fortalezas</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {[
                "Responsabilidad",
                "Comunicación",
                "Trabajo en equipo",
                "Adaptabilidad",
                "Puntualidad",
                "Creatividad",
                "Disposición para aprender",
              ].map((st) => (
                <div key={st} className="p-4 text-center rounded-2xl font-semibold bg-[var(--surface)] border border-[var(--border)]">
                  <span className="block text-[var(--accent-2)] text-lg mb-1">✦</span>
                  {st}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCIA */}
        <section id="experiencia" className="py-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent-2)] mb-1">Experiencia</p>
              <h2 className="text-3xl font-bold">Formación y participación</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] mt-2" />
            </div>

            <div className="space-y-5">
              <article className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 p-6 rounded-2xl border border-[var(--accent)] bg-gradient-to-br from-[var(--accent-soft)] to-pink-500/10 shadow-md">
                <div className="font-extrabold text-[var(--accent-2)] text-lg">2024 – 2026</div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white mb-2">
                    Formación académica
                  </span>
                  <h3 className="text-xl font-bold">Programa ¡Supérate!</h3>
                  <p className="text-[var(--muted)] font-medium mb-3">Fundación Frech</p>
                  <ul className="space-y-1.5">
                    {["Formación en inglés.", "Formación en informática y tecnología.", "Desarrollo de habilidades personales y profesionales.", "Participación en actividades y proyectos académicos."].map((li) => (
                      <li key={li} className="flex items-start gap-2">
                        <span className="text-[var(--accent-2)]">✿</span>
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <article className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <div className="font-extrabold text-[var(--accent-2)] text-lg">Voluntariado</div>
                <div>
                  <h3 className="text-xl font-bold mb-3">TECHO El Salvador</h3>
                  <ul className="space-y-1.5">
                    {["Participación en actividades de voluntariado.", "Apoyo en iniciativas de recaudación.", "Desarrollo de habilidades de comunicación y trabajo en equipo."].map((li) => (
                      <li key={li} className="flex items-start gap-2">
                        <span className="text-[var(--accent-2)]">✿</span>
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <article className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <div className="font-extrabold text-[var(--accent-2)] text-lg">Proyectos</div>
                <div>
                  <h3 className="text-xl font-bold mb-3">Proyectos académicos</h3>
                  <ul className="space-y-1.5">
                    {["Participación en proyectos tecnológicos.", "Trabajo colaborativo.", "Resolución de problemas mediante herramientas digitales."].map((li) => (
                      <li key={li} className="flex items-start gap-2">
                        <span className="text-[var(--accent-2)]">✿</span>
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* HABILIDADES */}
        <section id="habilidades" className="py-20 bg-[var(--surface-2)]">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent-2)] mb-1">Habilidades</p>
              <h2 className="text-3xl font-bold">Con qué trabajo</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] mt-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <h3 className="font-bold text-base mb-3">🌍 Idiomas</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">Español: nativo</span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">Inglés</span>
                </div>
                <p className="text-sm text-[var(--muted)]">Inglés: formación académica en el programa ¡Supérate!</p>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <h3 className="font-bold text-base mb-3">💻 Tecnología</h3>
                <div className="flex flex-wrap gap-2">
                  {["Microsoft Excel", "HTML", "CSS", "JavaScript", "Git y GitHub"].map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">{t}</span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <h3 className="font-bold text-base mb-3">🤖 Inteligencia artificial</h3>
                <div className="flex flex-wrap gap-2">
                  {["Regresión lineal", "K-Means", "KNN", "Árboles de decisión"].map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">{t}</span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <h3 className="font-bold text-base mb-3">🌸 Habilidades personales</h3>
                <div className="flex flex-wrap gap-2">
                  {["Comunicación", "Trabajo en equipo", "Responsabilidad", "Organización", "Adaptabilidad", "Creatividad"].map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCACIÓN */}
        <section id="educacion" className="py-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent-2)] mb-1">Educación</p>
              <h2 className="text-3xl font-bold">Mi formación académica</h2>
              <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white mb-3">
                  2025 – 2026
                </span>
                <h3 className="text-xl font-bold">Bachillerato General</h3>
                <p className="text-[var(--muted)] font-medium mt-1">Centro Escolar General Francisco Morazán</p>
              </article>

              <article className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white mb-3">
                  2024 – 2026
                </span>
                <h3 className="text-xl font-bold">Programa ¡Supérate! · Tercer año</h3>
                <p className="text-[var(--muted)] font-medium mt-1">Fundación Frech</p>
                <p className="mt-2 text-sm">Formación en inglés, informática y valores.</p>
              </article>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <ContactSection />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[var(--border)] py-6 text-sm text-[var(--muted)]">
        <div className="container mx-auto px-6 max-w-5xl flex justify-between items-center flex-wrap gap-4">
          <p>© 2026 Jessica Elizabeth Palacios López. Hecho con 💜 en El Salvador.</p>
          <a href="#inicio" className="text-[var(--accent)] hover:underline">Volver arriba ↑</a>
        </div>
      </footer>
    </div>
  );
}