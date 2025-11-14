"use client"

import { useEffect } from "react"
import { useRouter } from 'next/navigation'
import { useApp } from "@/lib/contexts/app-context"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { AnimatedPage } from "@/components/animated-page"
import { Navbar } from "@/components/navbar"
import { ExpensePlanner } from "@/components/expense-planner"
import { FallingCoins } from "@/components/falling-coins"
import { motion } from "framer-motion"
import { TrendingUp, PieChart, Target, MessageSquare, FileText, Sparkles, GraduationCap, Briefcase, Users, Rocket, Heart, Wallet, ChevronDown } from 'lucide-react'

export default function HomePage() {
  const { language, user } = useApp()
  const router = useRouter()
  const t = translations[language]

  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  const scrollToFeatures = () => {
    const element = document.getElementById("features")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <Navbar />

      <AnimatedPage>
        <div className="min-h-screen relative overflow-hidden">
          {/* Hero Section */}
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent" />

            <FallingCoins />

            {/* Animated orbs */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 7,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              />
            </div>

            <div className="relative z-10 px-4 py-20 max-w-7xl mx-auto w-full text-center">
              {/* Animated logo */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="mb-8 flex justify-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/30 shadow-2xl"
                >
                  <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </motion.div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-6xl md:text-8xl font-bold text-white mb-6 text-balance"
              >
                {t.heroTitle}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-2xl md:text-4xl text-white/90 font-semibold mb-6 text-balance"
              >
                {t.heroSubtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto text-pretty leading-relaxed"
              >
                {t.heroDescription}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex gap-4 justify-center flex-wrap"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    onClick={() => router.push("/login")}
                    className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 h-auto font-semibold shadow-2xl shadow-white/20 transition-all"
                  >
                    {t.getStarted}
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={scrollToFeatures}
                    className="bg-white/10 text-white border-white/30 hover:bg-white/20 text-lg px-8 py-6 h-auto font-semibold backdrop-blur-sm transition-all"
                  >
                    {t.learnMore}
                  </Button>
                </motion.div>
              </motion.div>

              {/* Scroll indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{
                  opacity: { delay: 1.2 },
                  y: { duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
                onClick={scrollToFeatures}
              >
                <ChevronDown className="w-8 h-8 text-white/60" />
              </motion.div>
            </div>
          </section>

          {/* About Section */}
          <section className="relative py-24 bg-background">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">{t.aboutTitle}</h2>
                <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed text-pretty">
                  {t.aboutDescription}
                </p>
              </div>

              {/* Demo Expense Planner */}
              <div className="max-w-4xl mx-auto">
                <ExpensePlanner />
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section
            id="features"
            className="relative py-24 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5"
          >
            <div className="max-w-7xl mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">{t.featuresTitle}</h2>
                <p className="text-lg text-muted-foreground">{t.featuresSubtitle}</p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    icon: TrendingUp,
                    title: t.feature1Title,
                    desc: t.feature1Desc,
                    gradient: "from-primary to-secondary",
                  },
                  {
                    icon: MessageSquare,
                    title: t.feature2Title,
                    desc: t.feature2Desc,
                    gradient: "from-secondary to-accent",
                  },
                  { icon: PieChart, title: t.feature3Title, desc: t.feature3Desc, gradient: "from-accent to-primary" },
                  { icon: Target, title: t.feature4Title, desc: t.feature4Desc, gradient: "from-primary to-accent" },
                  {
                    icon: Sparkles,
                    title: t.feature5Title,
                    desc: t.feature5Desc,
                    gradient: "from-secondary to-primary",
                  },
                  {
                    icon: FileText,
                    title: t.feature6Title,
                    desc: t.feature6Desc,
                    gradient: "from-accent to-secondary",
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:shadow-2xl hover:shadow-primary/10 transition-all cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-6`}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Target Audience Section */}
          <section className="relative py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">{t.audienceTitle}</h2>
                <p className="text-lg text-muted-foreground">{t.audienceSubtitle}</p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { icon: GraduationCap, title: t.audience1Title, desc: t.audience1Desc, color: "primary" },
                  { icon: Briefcase, title: t.audience2Title, desc: t.audience2Desc, color: "secondary" },
                  { icon: Users, title: t.audience3Title, desc: t.audience3Desc, color: "accent" },
                  { icon: Rocket, title: t.audience4Title, desc: t.audience4Desc, color: "primary" },
                  { icon: Heart, title: t.audience5Title, desc: t.audience5Desc, color: "secondary" },
                  { icon: Wallet, title: t.audience6Title, desc: t.audience6Desc, color: "accent" },
                ].map((audience, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    className={`relative bg-gradient-to-br from-${audience.color}/10 to-${audience.color}/5 border border-${audience.color}/20 rounded-2xl p-8 hover:shadow-xl hover:shadow-${audience.color}/20 transition-all cursor-pointer`}
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`w-14 h-14 bg-${audience.color}/20 rounded-full flex items-center justify-center mb-6`}
                    >
                      <audience.icon className={`w-7 h-7 text-${audience.color}`} />
                    </motion.div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{audience.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{audience.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="relative py-24 overflow-hidden">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent" />

            {/* Animated orbs */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">{t.ctaTitle}</h2>
              <p className="text-lg md:text-xl text-white/90 mb-10 text-pretty">{t.ctaDescription}</p>
              <Button
                size="lg"
                onClick={() => router.push("/login")}
                className="bg-white text-primary hover:bg-white/90 text-lg px-10 py-6 h-auto font-semibold shadow-2xl shadow-white/20 transition-all hover:scale-110"
              >
                {t.ctaButton}
              </Button>
            </div>
          </section>

          {/* Footer */}
          <footer className="relative py-12 bg-background border-t border-border">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <span className="text-xl font-bold text-foreground">Komoney</span>
              </div>
              <p className="text-sm text-muted-foreground">
                © 2025 Komoney. {language === "fa" ? "تمام حقوق محفوظ است." : "All rights reserved."}
              </p>
            </div>
          </footer>
        </div>
      </AnimatedPage>
    </>
  )
}
