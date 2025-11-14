"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from 'next/navigation'
import { useApp } from "@/lib/contexts/app-context"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AnimatedPage } from "@/components/animated-page"
import { Navbar } from "@/components/navbar"
import { FallingCoins } from "@/components/falling-coins"
import { motion } from "framer-motion"

export default function LoginPage() {
  const { language, login } = useApp()
  const router = useRouter()
  const t = translations[language]
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim() && email.trim() && password.trim()) {
      login(name.trim())
      router.push("/dashboard")
    }
  }

  return (
    <>
      <Navbar />

      <AnimatedPage>
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-4">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent opacity-90" />

          {/* Falling coins animation */}
          <FallingCoins />

          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute bottom-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1,
              }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.5,
              }}
            />
          </div>

          {/* Login card with glassmorphism */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 w-full max-w-md"
          >
            <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/30 shadow-2xl">
              {/* Logo */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="flex justify-center mb-6"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30"
                >
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </motion.div>
              </motion.div>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-white text-center mb-2 text-balance"
              >
                {t.loginTitle}
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-white/80 text-center mb-8 text-pretty"
              >
                {t.loginSubtitle}
              </motion.p>

              {/* Login form */}
              <form onSubmit={handleLogin} className="space-y-5">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
                  <Input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="bg-white/90 backdrop-blur-sm border-white/50 text-foreground placeholder:text-muted-foreground h-12 text-base transition-all focus:scale-[1.02] focus:shadow-lg"
                    required
                  />
                </motion.div>

                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    className="bg-white/90 backdrop-blur-sm border-white/50 text-foreground placeholder:text-muted-foreground h-12 text-base transition-all focus:scale-[1.02] focus:shadow-lg"
                    required
                  />
                </motion.div>

                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }}>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.passwordPlaceholder}
                    className="bg-white/90 backdrop-blur-sm border-white/50 text-foreground placeholder:text-muted-foreground h-12 text-base transition-all focus:scale-[1.02] focus:shadow-lg"
                    required
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-white text-primary hover:bg-white/90 h-12 text-lg font-semibold shadow-lg hover:shadow-2xl transition-all"
                  >
                    {t.loginButton}
                  </Button>
                </motion.div>
              </form>

              {/* Back to home link */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => router.push("/")}
                className="mt-6 text-white/70 hover:text-white text-sm transition-colors w-full text-center"
              >
                {language === "fa" ? "بازگشت به صفحه اصلی" : "Back to home"}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </AnimatedPage>
    </>
  )
}
