"use client";
import React, { useState } from "react";
import { User, Mail, MessageSquare, Send } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

interface ContactProps {
  isDarkMode: boolean;
}

const Contact: React.FC<ContactProps> = ({ isDarkMode }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");

    const data = {
      access_key: "9e52a885-585a-4dab-bf99-06d18cc2a77f",
      ...formData,
      replyto: formData.email,
      website: "",
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        setFormStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setFormStatus(""), 3000);
      } else setFormStatus("error");
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Entrons en contact pour toute collaboration
          </h2>
          <p className="text-xl text-purple-200">
            Je suis disponible pour des stages ou alternances. N’hésitez pas à
            remplir ce formulaire pour me contacter.
          </p>
        </div>

        <div
          className={`bg-white/5 backdrop-blur-lg rounded-2xl p-8 border transition-colors duration-300 ${
            isDarkMode ? "border-purple-500/20" : "border-blue-400/30"
          }`}
        >
          <form onSubmit={onSubmit} className="space-y-6">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  className={`block mb-2 flex items-center gap-2 ${
                    isDarkMode ? "text-purple-200" : "text-blue-800"
                  }`}
                >
                  <User className="w-4 h-4" /> Nom complet
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Kenny Antonio"
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors duration-300 ${
                    isDarkMode
                      ? "bg-slate-900/50 border border-purple-500/30 text-white placeholder-purple-300/50 focus:border-pink-500"
                      : "bg-blue-100 border border-blue-400 text-blue-800 placeholder-blue-400 focus:border-blue-600"
                  }`}
                />
              </div>

              <div>
                <label
                  className={`block mb-2 flex items-center gap-2 ${
                    isDarkMode ? "text-purple-200" : "text-blue-800"
                  }`}
                >
                  <Mail className="w-4 h-4" /> Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="name@example.com"
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors duration-300 ${
                    isDarkMode
                      ? "bg-slate-900/50 border border-purple-500/30 text-white placeholder-purple-300/50 focus:border-pink-500"
                      : "bg-blue-100 border border-blue-400 text-blue-800 placeholder-blue-400 focus:border-blue-600"
                  }`}
                />
              </div>
            </div>

            <div>
              <label
                className={`block mb-2 flex items-center gap-2 ${
                  isDarkMode ? "text-purple-200" : "text-blue-800"
                }`}
              >
                <MessageSquare className="w-4 h-4" /> Objet
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                placeholder="Collaboration sur un projet"
                className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors duration-300 ${
                  isDarkMode
                    ? "bg-slate-900/50 border border-purple-500/30 text-white placeholder-purple-300/50 focus:border-pink-500"
                    : "bg-blue-100 border border-blue-400 text-blue-800 placeholder-blue-400 focus:border-blue-600"
                }`}
              />
            </div>

            <div>
              <label
                className={`block mb-2 ${
                  isDarkMode ? "text-purple-200" : "text-blue-800"
                }`}
              >
                Votre message / projet
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                placeholder="Parlez-moi de votre projet..."
                className={`w-full px-4 py-3 rounded-lg focus:outline-none resize-none transition-colors duration-300 ${
                  isDarkMode
                    ? "bg-slate-900/50 border border-purple-500/30 text-white placeholder-purple-300/50 focus:border-pink-500"
                    : "bg-blue-100 border border-blue-400 text-blue-800 placeholder-blue-400 focus:border-blue-600"
                }`}
              />
            </div>

            <button
              type="submit"
              disabled={formStatus === "sending"}
              className={`w-full flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                isDarkMode
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-2xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              }`}
            >
              {formStatus === "sending" ? (
                "Envoi en cours..."
              ) : (
                <>
                  <Send className="w-5 h-5" /> Envoyer le message
                </>
              )}
            </button>

            {formStatus === "success" && (
              <div
                className={`bg-green-500/20 border rounded-lg p-4 text-center mt-4 transition-colors duration-300 ${
                  isDarkMode
                    ? "border-green-500/50 text-green-300"
                    : "border-green-600 text-green-800"
                }`}
              >
                ✨ Votre message a été envoyé avec succès ! Je vous répondrai
                dans les plus brefs délais.
              </div>
            )}
            {formStatus === "error" && (
              <div
                className={`bg-red-500/20 border rounded-lg p-4 text-center mt-4 transition-colors duration-300 ${
                  isDarkMode
                    ? "border-red-500/50 text-red-300"
                    : "border-red-600 text-red-800"
                }`}
              >
                ❌ Une erreur est survenue. Veuillez réessayer.
              </div>
            )}
          </form>

          <div className="mt-12 text-center">
            <p className="text-purple-200 mb-6">
              Ou contactez-moi directement via :
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
              <a
                href="mailto:kennyantonio.andrianavalona@gmail.com"
                className="flex items-center gap-2 text-purple-300 hover:text-pink-400 transition-colors text-sm sm:text-base break-all sm:break-normal"
              >
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span className="break-all">
                  kennyantonio.andrianavalona@gmail.com
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/kenny-antonio-andrianavalona-9291242a1/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-purple-300 hover:text-pink-400 transition-colors text-sm sm:text-base"
              >
                <FaLinkedin className="w-5 h-5 flex-shrink-0" />
                linkedin/in/kenny-antonio-andrianavalona
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
