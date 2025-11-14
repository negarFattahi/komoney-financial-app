"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useApp } from "@/lib/contexts/app-context"
import { translations } from "@/lib/translations"
import { AnimatedPage } from "@/components/animated-page"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

interface Goal {
  id: number
  name: string
  amount: string
  completedDate: string
  category: string
}

const achievedGoalsFa: Goal[] = [
  {
    id: 1,
    name: "خرید لپ‌تاپ جدید",
    amount: "35,000,000",
    completedDate: "15 مرداد 1403",
    category: "تکنولوژی",
  },
  {
    id: 2,
    name: "سفر به شمال",
    amount: "20,000,000",
    completedDate: "28 تیر 1403",
    category: "سفر",
  },
  {
    id: 3,
    name: "خرید گوشی هوشمند",
    amount: "18,000,000",
    completedDate: "10 خرداد 1403",
    category: "تکنولوژی",
  },
  {
    id: 4,
    name: "دوره آنلاین برنامه‌نویسی",
    amount: "5,000,000",
    completedDate: "3 اردیبهشت 1403",
    category: "آموزش",
  },
  {
    id: 5,
    name: "خرید دوچرخه",
    amount: "12,000,000",
    completedDate: "20 فروردین 1403",
    category: "ورزش",
  },
]

const achievedGoalsEn: Goal[] = [
  {
    id: 1,
    name: "New Laptop Purchase",
    amount: "3,500",
    completedDate: "Aug 15, 2024",
    category: "Technology",
  },
  {
    id: 2,
    name: "Northern Trip",
    amount: "2,000",
    completedDate: "Jul 28, 2024",
    category: "Travel",
  },
  {
    id: 3,
    name: "Smartphone Purchase",
    amount: "1,800",
    completedDate: "Jun 10, 2024",
    category: "Technology",
  },
  {
    id: 4,
    name: "Online Programming Course",
    amount: "500",
    completedDate: "Apr 3, 2024",
    category: "Education",
  },
  {
    id: 5,
    name: "Bicycle Purchase",
    amount: "1,200",
    completedDate: "Mar 20, 2024",
    category: "Sports",
  },
]

export default function GoalsPage() {
  const { language, user } = useApp()
  const router = useRouter()
  const t = translations[language]

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  if (!user) return null

  const goals = language === "fa" ? achievedGoalsFa : achievedGoalsEn
  const currency = language === "fa" ? "تومان" : "$"

  return (
    <>
      <Navbar />

      <AnimatedPage>
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 pb-12">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary via-secondary to-accent text-white p-8 md:p-12 mb-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-3xl md:text-5xl font-bold mb-2">{t.goalsAndAchievements}</h1>
              <p className="text-white/80 text-lg">{t.keepGoing}</p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-8">
            {/* Stats Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-primary to-secondary text-white p-6 border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm mb-1">{t.goalsAchieved}</p>
                    <p className="text-4xl font-bold">{goals.length}</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-secondary to-accent text-white p-6 border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm mb-1">{t.total}</p>
                    <p className="text-4xl font-bold">
                      {language === "fa" ? "90M" : "9K"} {currency}
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-accent to-primary text-white p-6 border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm mb-1">{t.congratulations}</p>
                    <p className="text-2xl font-bold">{language === "fa" ? "عالی هستید!" : "You're Amazing!"}</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg>
                  </div>
                </div>
              </Card>
            </div>

            {/* Achieved Goals List */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">{t.achievedGoals}</h2>

              <div className="space-y-4">
                {goals.map((goal, index) => (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-muted/50 border-border/50 p-4 md:p-6 hover:bg-muted/70 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-foreground mb-1">{goal.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              {t.completedOn}: {goal.completedDate}
                            </p>
                            <Badge variant="secondary" className="text-xs">
                              {goal.category}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-left md:text-right">
                          <p className="text-2xl font-bold text-primary">
                            {goal.amount} {currency}
                          </p>
                          <Badge className="mt-2 bg-primary/20 text-primary hover:bg-primary/30">{t.completed}</Badge>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Motivational Card */}
            <Card className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/20 p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                    {language === "fa" ? "شما در مسیر موفقیت مالی هستید!" : "You're on the path to financial success!"}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {language === "fa"
                      ? "با هر هدف محقق شده، به آینده مالی بهتری نزدیک‌تر می‌شوید. به این کار عالی ادامه دهید!"
                      : "With every goal achieved, you're getting closer to a better financial future. Keep up this amazing work!"}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </AnimatedPage>
    </>
  )
}
