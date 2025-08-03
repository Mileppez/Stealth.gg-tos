"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useState } from "react"
import { Shield, Headphones, Sparkles, DollarSign, Sun, Moon } from "lucide-react"

export default function Component() {
  const [language, setLanguage] = useState<"pt" | "en">("pt")
  const [theme, setTheme] = useState<"dark" | "light">("dark")

  const toggleLanguage = () => {
    setLanguage(language === "pt" ? "en" : "pt")
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const content = {
    pt: {
      title: "Termos de Serviço da",
      brand: "STEALTH CHEATZ",
      terms: [
        "Ao usar nossos serviços, você automaticamente aceita todos os termos descritos nesta página.",
        "Todos os produtos vendidos são digitais/virtuais. Não vendemos produtos físicos.",
        "O não cumprimento destes termos pode resultar na suspensão ou banimento da sua conta.",
        "Violações graves dos termos podem resultar em bloqueio permanente dos nossos serviços.",
      ],
      refundTitle: "Política de Reembolso:",
      refundIntro: "Reembolsos podem ser solicitados apenas nas seguintes situações:",
      refundConditions: [
        "Pagamento realizado mas produto não foi entregue corretamente",
        "Falha técnica que impede o funcionamento do produto para todos os usuários",
        "Problemas pessoais, mudança de opinião ou uso inadequado NÃO são motivos válidos para reembolso",
      ],
      responsibilityTitle: "Nossas Responsabilidades:",
      responsibilities: [
        "Protegemos suas informações pessoais conforme nossa política de privacidade.",
        "Você é responsável por guardar e fazer backup dos produtos adquiridos.",
        "Temos sistemas de backup, mas em caso de falha global, a responsabilidade é compartilhada.",
      ],
      footer: "Todos os Direitos Reservados.",
      languageButton: "Mudar para: EN",
      // Features section
      featuresTitle: "O que",
      featuresHighlight: "oferecemos",
      featuresSubtitle: "para você?",
      features: {
        security: {
          title: "Segurança",
          description:
            "Usamos criptografia padrão da indústria e métodos de hash para garantir que seus dados sensíveis sejam armazenados de forma segura e longe dos olhos de qualquer hacker.",
        },
        support: {
          title: "Suporte",
          description:
            "Entendemos a importância da acessibilidade. É por isso que nosso suporte está disponível 24 horas por dia, 7 dias por semana, garantindo que você nunca fique sem assistência.",
        },
        easyToUse: {
          title: "Fácil de usar",
          description:
            "Simplifique seu acesso com nosso método de autenticação sem complicações, projetado para eficiência e facilidade.",
        },
        affordable: {
          title: "Acessível",
          description:
            "Ao considerar o valor pelo dinheiro, nossos preços são incomparáveis em comparação com outras ofertas no mercado.",
        },
      },
    },
    en: {
      title: "Terms of Service of",
      brand: "STEALTH CHEATZ",
      terms: [
        "By using our services, you automatically accept all terms described on this page.",
        "All products sold are digital/virtual. We do not sell physical products.",
        "Non-compliance with these terms may result in suspension or banning of your account.",
        "Serious violations of the terms may result in permanent blocking of our services.",
      ],
      refundTitle: "Refund Policy:",
      refundIntro: "Refunds can only be requested in the following situations:",
      refundConditions: [
        "Payment made but product was not delivered correctly",
        "Technical failure that prevents the product from working for all users",
        "Personal problems, change of mind or improper use are NOT valid reasons for refund",
      ],
      responsibilityTitle: "Our Responsibilities:",
      responsibilities: [
        "We protect your personal information according to our privacy policy.",
        "You are responsible for storing and backing up purchased products.",
        "We have backup systems, but in case of global failure, responsibility is shared.",
      ],
      footer: "All Rights Reserved.",
      languageButton: "Switch to: PT",
      // Features section
      featuresTitle: "What",
      featuresHighlight: "do we offer",
      featuresSubtitle: "you?",
      features: {
        security: {
          title: "Security",
          description:
            "We use industry-standard encryption and hashing methods to ensure your sensitive data is stored securely and out of eyes from any hacker.",
        },
        support: {
          title: "Support",
          description:
            "We understand the importance of accessibility. That's why our support is available 24 hours a day, 7 days a week, ensuring you're never without assistance.",
        },
        easyToUse: {
          title: "Easy to use",
          description:
            "Simplify your access with our hassle-free authentication method, designed for efficiency and ease.",
        },
        affordable: {
          title: "Affordable",
          description:
            "When considering value for money, our pricing is unmatched compared to other offerings in the market.",
        },
      },
    },
  }

  const currentContent = content[language]

  return (
    <div className={`min-h-screen ${theme === "dark" ? "bg-black text-white" : "bg-white text-black"}`}>
      {/* Header */}
      <header
        className={`${theme === "dark" ? "bg-transparent border-zinc-700" : "bg-white/90 border-zinc-400"} border-b`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Stealth Cheatz Logo" width={32} height={32} className="rounded-full" />
            <span className="text-xl font-semibold">Stealth Cheatz</span>
          </div>

          {/* Language Toggle */}
          <div className="flex items-center gap-4">
            <Button
              onClick={toggleTheme}
              className={`${theme === "dark" ? "bg-zinc-800 hover:bg-zinc-700 text-white" : "bg-zinc-300 hover:bg-zinc-400 text-black"} px-4 py-2 rounded-lg text-sm flex items-center gap-2`}
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {theme === "dark" ? "Claro" : "Escuro"}
            </Button>
            <Button
              onClick={toggleLanguage}
              className={`${theme === "dark" ? "bg-zinc-800 hover:bg-zinc-700 text-white" : "bg-zinc-300 hover:bg-zinc-400 text-black"} px-4 py-2 rounded-lg text-sm`}
            >
              {currentContent.languageButton}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-12 text-center">
          {currentContent.title}{" "}
          <span className={`${theme === "dark" ? "text-red-500" : "text-red-600"}`}>{currentContent.brand}</span>
        </h1>

        {/* Terms Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`${theme === "dark" ? "bg-zinc-950 border border-zinc-800" : "bg-gray-200 border border-gray-300"} rounded-lg p-8 mb-8`}
        >
          <div className="space-y-6">
            {currentContent.terms.map((term, index) => (
              <div key={index} className="flex gap-4 items-start">
                <span
                  className={`${theme === "dark" ? "text-red-500" : "text-red-600"} font-bold text-lg min-w-[24px]`}
                >
                  {index + 1}.
                </span>
                <p className={`${theme === "dark" ? "text-gray-200" : "text-gray-700"} leading-relaxed text-lg`}>
                  {term}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Refund Policy Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`${theme === "dark" ? "bg-zinc-950 border border-zinc-800" : "bg-gray-200 border border-gray-300"} rounded-lg p-8 mb-8`}
        >
          <h2 className="text-2xl font-bold mb-6 text-red-600">{currentContent.refundTitle}</h2>

          <p className={`${theme === "dark" ? "text-gray-200" : "text-gray-700"} mb-6 text-lg`}>
            {currentContent.refundIntro}
          </p>

          <div className="space-y-4">
            {currentContent.refundConditions.map((condition, index) => (
              <div key={index} className="flex gap-4 items-start">
                <span className="text-xl text-red-800">•</span>
                <p className={`${theme === "dark" ? "text-gray-200" : "text-gray-700"} leading-relaxed`}>{condition}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Responsibility Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`${theme === "dark" ? "bg-zinc-950 border border-zinc-800" : "bg-gray-200 border border-gray-300"} rounded-lg p-8 mb-8`}
        >
          <h2 className="text-2xl font-bold mb-6 text-red-600">{currentContent.responsibilityTitle}</h2>

          <div className="space-y-6">
            {currentContent.responsibilities.map((responsibility, index) => (
              <div key={index} className="flex gap-4 items-start">
                <span
                  className={`${theme === "dark" ? "text-red-500" : "text-red-600"} font-bold text-lg min-w-[24px]`}
                >
                  {index + 1}.
                </span>
                <p className={`${theme === "dark" ? "text-gray-200" : "text-gray-700"} leading-relaxed text-lg`}>
                  {responsibility}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Features Section */}
      <section className={`${theme === "dark" ? "bg-zinc-950" : "bg-gray-100"} py-16`}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              {currentContent.featuresTitle} <span className="text-red-500">{currentContent.featuresHighlight}</span>{" "}
              {currentContent.featuresSubtitle}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Security */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-start"
            >
              <div className="bg-red-600 p-4 rounded-lg mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{currentContent.features.security.title}</h3>
              <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-600"} leading-relaxed`}>
                {currentContent.features.security.description}
              </p>
            </motion.div>

            {/* Support */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-start"
            >
              <div className="bg-red-600 p-4 rounded-lg mb-4">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{currentContent.features.support.title}</h3>
              <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-600"} leading-relaxed`}>
                {currentContent.features.support.description}
              </p>
            </motion.div>

            {/* Easy to use */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex flex-col items-start"
            >
              <div className="bg-red-600 p-4 rounded-lg mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{currentContent.features.easyToUse.title}</h3>
              <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-600"} leading-relaxed`}>
                {currentContent.features.easyToUse.description}
              </p>
            </motion.div>

            {/* Affordable */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col items-start"
            >
              <div className="bg-red-600 p-4 rounded-lg mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{currentContent.features.affordable.title}</h3>
              <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-600"} leading-relaxed`}>
                {currentContent.features.affordable.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`${theme === "dark" ? "bg-zinc-950 border-zinc-700" : "bg-gray-200 border-zinc-300"} border-t mt-16`}
      >
        <div className="max-w-7xl mx-auto px-6 py-8 text-center">
          <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-600"} text-sm`}>
            © 2025 STEALTH CHEATZ™. {currentContent.footer}
          </p>
        </div>
      </footer>

      {/* Discord Button - Fixed Bottom Left */}
      <div className="fixed bottom-6 left-6 z-50">
        <a
          href="https://discord.gg/gerwF35UU5"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center gap-3 group"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.30zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
          </svg>
          <span className="hidden group-hover:block whitespace-nowrap">Entrar no Discord</span>
        </a>
      </div>
    </div>
  )
}
