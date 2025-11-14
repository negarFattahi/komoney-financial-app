"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useApp } from "@/lib/contexts/app-context"
import { translations } from "@/lib/translations"
import { AnimatedPage } from "@/components/animated-page"
import { StatCard } from "@/components/stat-card"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { ExpensePlanner } from "@/components/expense-planner"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { AIChatAssistant } from "@/components/ai-chat-assistant"
import { WishlistManager } from "@/components/wishlist-manager"
import { PersonalProfileForm } from "@/components/personal-profile-form"
import { BillsInstallmentsManager } from "@/components/bills-installments-manager"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
} from "recharts"
import { exportToPDF } from "@/lib/utils/pdf-export"

// Mock data for the chart
const chartData = [
  { name: "فروردین", income: 45000000, expenses: 32000000 },
  { name: "اردیبهشت", income: 52000000, expenses: 35000000 },
  { name: "خرداد", income: 48000000, expenses: 38000000 },
  { name: "تیر", income: 55000000, expenses: 36000000 },
  { name: "مرداد", income: 58000000, expenses: 40000000 },
  { name: "شهریور", income: 62000000, expenses: 42000000 },
]

const chartDataEn = [
  { name: "Jan", income: 4500, expenses: 3200 },
  { name: "Feb", income: 5200, expenses: 3500 },
  { name: "Mar", income: 4800, expenses: 3800 },
  { name: "Apr", income: 5500, expenses: 3600 },
  { name: "May", income: 5800, expenses: 4000 },
  { name: "Jun", income: 6200, expenses: 4200 },
]

const dailyDataFa = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  income: Math.floor(Math.random() * 3000000) + 1500000,
  expenses: Math.floor(Math.random() * 2000000) + 1000000,
}))

const dailyDataEn = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  income: Math.floor(Math.random() * 300) + 150,
  expenses: Math.floor(Math.random() * 200) + 100,
}))

const savingsProgressFa = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  savings: (i + 1) * 650000,
  target: (i + 1) * 700000,
}))

const savingsProgressEn = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  savings: (i + 1) * 65,
  target: (i + 1) * 70,
}))

const annualDataFa = [
  { year: "1401", income: 580000000, expenses: 420000000 },
  { year: "1402", income: 650000000, expenses: 460000000 },
  { year: "1403", income: 720000000, expenses: 500000000 },
]

const annualDataEn = [
  { year: "2022", income: 58000, expenses: 42000 },
  { year: "2023", income: 65000, expenses: 46000 },
  { year: "2024", income: 72000, expenses: 50000 },
]

export default function DashboardPage() {
  const { language, user, theme } = useApp()
  const router = useRouter()
  const t = translations[language]
  const [activeSection, setActiveSection] = useState("overview")

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  if (!user) return null

  const data = language === "fa" ? chartData : chartDataEn
  const totalIncome = language === "fa" ? "62,000,000" : "6,200"
  const totalExpenses = language === "fa" ? "42,000,000" : "4,200"
  const totalSavings = language === "fa" ? "20,000,000" : "2,000"
  const currency = language === "fa" ? "تومان" : "$"
  const dailyData = language === "fa" ? dailyDataFa : dailyDataEn
  const savingsData = language === "fa" ? savingsProgressFa : savingsProgressEn
  const annualData = language === "fa" ? annualDataFa : annualDataEn

  const currentSavings = language === "fa" ? "19,500,000" : "1,950"
  const targetSavings = language === "fa" ? "21,000,000" : "2,100"
  const savingsPercentage = 93

  const chartColors = {
    primary: "#6C5CE7", // Royal Purple
    secondary: "#1ABC9C", // Dark Turquoise Green
    tertiary: "#A29BFE", // Light Purple
    quaternary: "#55EFC4", // Light Turquoise
    quinary: "#6C5CE7", // Royal Purple
    gridColor: theme === "dark" ? "hsl(var(--border))" : "hsl(var(--border))",
    textColor: theme === "dark" ? "hsl(var(--muted-foreground))" : "hsl(var(--muted-foreground))",
  }

  const handleExportPDF = async () => {
    await exportToPDF("dashboard-content", "Komoney_Report.pdf")
  }

  const recentTransactions = [
    {
      id: 1,
      description: language === "fa" ? "خرید از سوپرمارکت" : "Supermarket Purchase",
      location: language === "fa" ? "فروشگاه زنجیره‌ای" : "Chain Store",
      amount: language === "fa" ? "2,500,000" : "250",
      category: language === "fa" ? "خوراکی" : "Food",
      date: language === "fa" ? "۱۴۰۳/۰۹/۱۵" : "2024/12/05",
    },
    {
      id: 2,
      description: language === "fa" ? "پرداخت قبض برق" : "Electricity Bill",
      location: language === "fa" ? "آنلاین" : "Online",
      amount: language === "fa" ? "1,200,000" : "120",
      category: language === "fa" ? "قبوض" : "Utilities",
      date: language === "fa" ? "۱۴۰۳/۰۹/۱۰" : "2024/12/01",
    },
    {
      id: 3,
      description: language === "fa" ? "خرید لباس" : "Clothing Purchase",
      location: language === "fa" ? "مرکز خرید" : "Shopping Mall",
      amount: language === "fa" ? "4,500,000" : "450",
      category: language === "fa" ? "پوشاک" : "Clothing",
      date: language === "fa" ? "۱۴۰۳/۰۹/۰۸" : "2024/11/28",
    },
  ]

  return (
    <>
      <Navbar />

      <AnimatedPage>
        <div className="flex min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
          <DashboardSidebar activeSection={activeSection} onSectionChange={setActiveSection} />

          <div className="flex-1 pb-12">
            <div id="dashboard-content">
              {/* Header */}
              <div className="bg-gradient-to-r from-primary via-secondary to-accent text-white p-8 md:p-12 mb-8 md:px-[78px] mr-[-300px] border-[px] rounded-sm">
                <div className="max-w-6xl mx-auto">
                  <h1 className="text-3xl md:text-5xl font-bold mb-2 text-secondary-foreground text-center">
                    {t.welcomeBack} {user.name}
                  </h1>
                  <p className="text-lg text-primary-foreground text-center">
                    {language === "fa" ? "آخرین به‌روزرسانی: امروز" : "Last updated: Today"}
                  </p>
                </div>
              </div>

              <div className="max-w-6xl mx-auto px-4 md:px-6 space-y-8">
                {/* Overview Section */}
                {activeSection === "overview" && (
                  <>
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <StatCard
                        title={t.income}
                        value={`${totalIncome} ${currency}`}
                        delay={0.1}
                        icon={
                          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                            />
                          </svg>
                        }
                      />
                      <StatCard
                        title={t.expenses}
                        value={`${totalExpenses} ${currency}`}
                        delay={0.2}
                        icon={
                          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 17h8m0 0V9m0 8l-8-8-4 4-6 6"
                            />
                          </svg>
                        }
                      />
                      <StatCard
                        title={t.savings}
                        value={`${totalSavings} ${currency}`}
                        delay={0.3}
                        icon={
                          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        }
                      />
                    </div>

                    {/* Monthly Overview Chart */}
                    <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                        <h2 className="text-2xl font-bold text-foreground">{t.monthlyOverview}</h2>
                        <Button
                          onClick={handleExportPDF}
                          className="bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          {t.downloadReport}
                        </Button>
                      </div>

                      <div className="h-80 md:h-96">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.gridColor} opacity={0.3} />
                            <XAxis
                              dataKey="name"
                              stroke={chartColors.textColor}
                              tick={{ fill: chartColors.textColor }}
                            />
                            <YAxis stroke={chartColors.textColor} tick={{ fill: chartColors.textColor }} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "0.5rem",
                                backdropFilter: "blur(12px)",
                                color: "hsl(var(--foreground))",
                              }}
                              labelStyle={{ color: "hsl(var(--foreground))" }}
                            />
                            <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="circle" />
                            <Line
                              type="monotone"
                              dataKey="income"
                              name={t.income}
                              stroke={chartColors.primary}
                              strokeWidth={3}
                              dot={{ fill: chartColors.primary, r: 5 }}
                              activeDot={{ r: 7 }}
                            />
                            <Line
                              type="monotone"
                              dataKey="expenses"
                              name={t.expenses}
                              stroke={chartColors.secondary}
                              strokeWidth={3}
                              dot={{ fill: chartColors.secondary, r: 5 }}
                              activeDot={{ r: 7 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </Card>

                    {/* Additional insights */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6">
                        <h3 className="text-xl font-bold text-foreground mb-4">
                          {language === "fa" ? "نکات مالی" : "Financial Tips"}
                        </h3>
                        <ul className="space-y-3 text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>
                              {language === "fa"
                                ? "حداقل ۲۰٪ درآمد خود را پس‌انداز کنید"
                                : "Save at least 20% of your income"}
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>
                              {language === "fa" ? "هزینه‌های غیرضروری را کاهش دهید" : "Reduce unnecessary expenses"}
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>
                              {language === "fa"
                                ? "برنامه‌ریزی مالی ماهانه داشته باشید"
                                : "Have a monthly financial plan"}
                            </span>
                          </li>
                        </ul>
                      </Card>

                      <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6">
                        <h3 className="text-xl font-bold text-foreground mb-4">
                          {language === "fa" ? "عملکرد ماه جاری" : "Current Month Performance"}
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-muted-foreground text-sm">
                                {language === "fa" ? "نرخ پس‌انداز" : "Savings Rate"}
                              </span>
                              <span className="text-foreground font-semibold">32%</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full" style={{ width: "32%" }} />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-muted-foreground text-sm">
                                {language === "fa" ? "هدف ماهانه" : "Monthly Goal"}
                              </span>
                              <span className="text-foreground font-semibold">78%</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-secondary h-2 rounded-full" style={{ width: "78%" }} />
                            </div>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </>
                )}

                {/* Analytics Section */}
                {activeSection === "analytics" && (
                  <>
                    <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
                      <h2 className="text-2xl font-bold text-foreground mb-6">{t.dailyComparison}</h2>
                      <div className="h-80 md:h-96">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={dailyData}>
                            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.gridColor} opacity={0.3} />
                            <XAxis
                              dataKey="day"
                              stroke={chartColors.textColor}
                              tick={{ fill: chartColors.textColor }}
                              label={{
                                value: t.day,
                                position: "insideBottom",
                                offset: -5,
                                fill: chartColors.textColor,
                              }}
                            />
                            <YAxis stroke={chartColors.textColor} tick={{ fill: chartColors.textColor }} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "0.5rem",
                                backdropFilter: "blur(12px)",
                                color: "hsl(var(--foreground))",
                              }}
                              labelStyle={{ color: "hsl(var(--foreground))" }}
                            />
                            <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="circle" />
                            <Bar dataKey="income" name={t.income} fill={chartColors.primary} radius={[4, 4, 0, 0]} />
                            <Bar
                              dataKey="expenses"
                              name={t.expenses}
                              fill={chartColors.secondary}
                              radius={[4, 4, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </Card>

                    <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
                      <h2 className="text-2xl font-bold text-foreground mb-4">{t.savingsProgress}</h2>
                      <div className="mb-6 p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">{t.goalProgress}</span>
                          <span className="text-lg font-bold text-foreground">{savingsPercentage}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-3 mb-3">
                          <div
                            className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all"
                            style={{ width: `${savingsPercentage}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            {t.currentSavings}: {currentSavings} {currency}
                          </span>
                          <span className="text-muted-foreground">
                            {t.targetAmount}: {targetSavings} {currency}
                          </span>
                        </div>
                      </div>
                      <div className="h-80 md:h-96">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={savingsData}>
                            <defs>
                              <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={chartColors.tertiary} stopOpacity={0.8} />
                                <stop offset="95%" stopColor={chartColors.tertiary} stopOpacity={0.1} />
                              </linearGradient>
                              <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={chartColors.quaternary} stopOpacity={0.8} />
                                <stop offset="95%" stopColor={chartColors.quaternary} stopOpacity={0.1} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.gridColor} opacity={0.3} />
                            <XAxis
                              dataKey="day"
                              stroke={chartColors.textColor}
                              tick={{ fill: chartColors.textColor }}
                              label={{
                                value: t.day,
                                position: "insideBottom",
                                offset: -5,
                                fill: chartColors.textColor,
                              }}
                            />
                            <YAxis stroke={chartColors.textColor} tick={{ fill: chartColors.textColor }} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "0.5rem",
                                backdropFilter: "blur(12px)",
                                color: "hsl(var(--foreground))",
                              }}
                              labelStyle={{ color: "hsl(var(--foreground))" }}
                            />
                            <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="circle" />
                            <Area
                              type="monotone"
                              dataKey="savings"
                              name={t.currentSavings}
                              stroke={chartColors.tertiary}
                              strokeWidth={3}
                              fillOpacity={1}
                              fill="url(#colorSavings)"
                            />
                            <Area
                              type="monotone"
                              dataKey="target"
                              name={t.targetAmount}
                              stroke={chartColors.quaternary}
                              strokeWidth={2}
                              strokeDasharray="5 5"
                              fillOpacity={1}
                              fill="url(#colorTarget)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </Card>

                    <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
                      <h2 className="text-2xl font-bold text-foreground mb-6">{t.annualPerformance}</h2>
                      <div className="h-80 md:h-96">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={annualData}>
                            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.gridColor} opacity={0.3} />
                            <XAxis
                              dataKey="year"
                              stroke={chartColors.textColor}
                              tick={{ fill: chartColors.textColor }}
                              label={{
                                value: t.year,
                                position: "insideBottom",
                                offset: -5,
                                fill: chartColors.textColor,
                              }}
                            />
                            <YAxis stroke={chartColors.textColor} tick={{ fill: chartColors.textColor }} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "0.5rem",
                                backdropFilter: "blur(12px)",
                                color: "hsl(var(--foreground))",
                              }}
                              labelStyle={{ color: "hsl(var(--foreground))" }}
                            />
                            <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="circle" />
                            <Bar dataKey="income" name={t.income} fill={chartColors.primary} radius={[8, 8, 0, 0]} />
                            <Bar
                              dataKey="expenses"
                              name={t.expenses}
                              fill={chartColors.secondary}
                              radius={[8, 8, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </Card>
                  </>
                )}

                {/* Expense Management Section */}
                {activeSection === "expenses" && (
                  <>
                    <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
                      <h2 className="text-2xl font-bold text-foreground mb-6">{t.expensePlanner}</h2>
                      <ExpensePlanner />
                    </Card>
                  </>
                )}

                {/* Transactions Section */}
                {activeSection === "transactions" && (
                  <>
                    <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
                      <h2 className="text-2xl font-bold text-foreground mb-6">{t.transactionHistory}</h2>
                      <div className="space-y-4">
                        {recentTransactions.map((transaction) => (
                          <div
                            key={transaction.id}
                            className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                          >
                            <div className="flex-1">
                              <h3 className="font-semibold text-foreground">{transaction.description}</h3>
                              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                    />
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                  </svg>
                                  {transaction.location}
                                </span>
                                <span className="flex items-center gap-1">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                                    />
                                  </svg>
                                  {transaction.category}
                                </span>
                                <span className="flex items-center gap-1">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                    />
                                  </svg>
                                  {transaction.date}
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-lg font-bold text-destructive">
                                -{transaction.amount} {currency}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </>
                )}

                {/* AI Assistant Section */}
                {activeSection === "assistant" && (
                  <>
                    <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold text-foreground">{t.aiAssistant}</h2>
                          <p className="text-sm text-muted-foreground">{t.askMeAnything}</p>
                        </div>
                      </div>
                      <AIChatAssistant />
                    </Card>
                  </>
                )}

                {/* Wishlist Section */}
                {activeSection === "wishlist" && (
                  <>
                    <WishlistManager />
                  </>
                )}

                {/* Bills and Installments Section */}
                {activeSection === "bills" && (
                  <>
                    <BillsInstallmentsManager />
                  </>
                )}

                {/* Profile Section */}
                {activeSection === "profile" && (
                  <>
                    <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
                      <PersonalProfileForm />
                    </Card>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </AnimatedPage>
    </>
  )
}
