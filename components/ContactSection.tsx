"use client";

import React, { useState } from "react";

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setStatusMessage("Enviando mensaje...");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      access_key: "7dbc68e5-a74e-4a68-90ff-7782b18b1b54",
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      subject: "Nuevo mensaje desde el Portafolio de Jessica",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setStatusMessage("¡Mensaje enviado con éxito! Gracias por contactar.");
        form.reset();
      } else {
        setStatus("error");
        setStatusMessage(data.message || "Hubo un error al enviar el mensaje.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Error de conexión. Inténtalo de nuevo.");
    }
  };

  return (
    <section id="contacto" className="py-20 bg-[var(--surface-2)]">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent-2)] mb-1">Contacto</p>
          <h2 className="text-3xl font-bold">Hablemos</h2>
          <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] mt-2 mb-3" />
          <p className="text-[var(--muted)]">¿Tienes una idea u oportunidad? Escríbeme.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <ul className="space-y-4">
            <li className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <strong className="text-xs uppercase text-[var(--muted)] tracking-wider block mb-1">Correo</strong>
              <a href="mailto:jessica@ejemplo.com" className="text-[var(--accent)] font-medium hover:underline">
                jessica@ejemplo.com
              </a>
            </li>
            <li className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <strong className="text-xs uppercase text-[var(--muted)] tracking-wider block mb-1">GitHub</strong>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-[var(--accent)] font-medium hover:underline">
                github.com/jessica-palacios
              </a>
            </li>
            <li className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <strong className="text-xs uppercase text-[var(--muted)] tracking-wider block mb-1">LinkedIn</strong>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[var(--accent)] font-medium hover:underline">
                linkedin.com/in/jessica-palacios
              </a>
            </li>
          </ul>

          <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg space-y-4">
            <label className="block font-semibold text-sm">
              Nombre
              <input type="text" name="name" required className="w-full mt-1.5 p-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] font-normal focus:outline-none focus:ring-2 focus:ring-[var(--accent-2)]" />
            </label>
            <label className="block font-semibold text-sm">
              Correo
              <input type="email" name="email" required className="w-full mt-1.5 p-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] font-normal focus:outline-none focus:ring-2 focus:ring-[var(--accent-2)]" />
            </label>
            <label className="block font-semibold text-sm">
              Mensaje
              <textarea name="message" rows={4} required className="w-full mt-1.5 p-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] font-normal focus:outline-none focus:ring-2 focus:ring-[var(--accent-2)] resize-none" />
            </label>
            <button type="submit" disabled={status === "submitting"} className="w-full py-3 px-6 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white font-semibold shadow-md hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-50">
              {status === "submitting" ? "Enviando..." : "Enviar mensaje"}
            </button>
            {statusMessage && (
              <p className={`text-sm font-medium mt-2 ${status === "success" ? "text-emerald-500" : "text-[var(--accent)]"}`}>
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}