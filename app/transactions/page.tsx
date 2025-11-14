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
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

interface Transaction {
  id: number
  description: string
  amount: string
  date: string
  location: string
  category: string
  type: "expense" | "income"
}

const transactionsFa: Transaction[] = [
  {
    id: 1,
    description: "خرید مواد غذایی",
    amount: "2,500,000",
    date: "20 شهریور 1403",
    location: "سوپرمارکت رفاه",
    category: "خوراکی",
    type: "expense",
  },
  {
    id: 2,
    description: "پرداخت قبض برق",
    amount: "850,000",
    date: "18 شهریور 1403",
    location: "شرکت برق",
    category: "قبوض",
    type: "expense",
  },
  {
    id: 3,
    description: "خرید لباس",
    amount: "3,200,000",
    date: "15 شهریور 1403",
    location: "پاساژ علاءالدین",
    category: "پوشاک",
    type: "expense",
  },
  {
    id: 4,
    description: "شام رستوران",
    amount: "1,800,000",
    date: "12 شهریور 1403",
    location: "رستوران سنتی",
    category: "رستوران",
    type: "expense",
  },
  {
    id: 5,
    description: "خرید کتاب",
    amount: "450,000",
    date: "10 شهریور 1403",
    location: "کتابفروشی پاتوق",
    category: "آموزش",
    type: "expense",
  },
  {
    id: 6,
    description: "بنزین",
    amount: "600,000",
    date: "8 شهریور 1403",
    location: "پمپ بنزین آزادی",
    category: "حمل و نقل",
    type: "expense",
  },
  {
    id: 7,
    description: "سینما",
    amount: "350,000",
    date: "5 شهریور 1403",
    location: "سینما آزادی",
    category: "سرگرمی",
    type: "expense",
  },
  {
    id: 8,
    description: "خرید دارو",
    amount: "280,000",
    date: "3 شهریور 1403",
    location: "داروخانه پاستور",
    category: "سلامت",
    type: "expense",
  },
]

const transactionsEn: Transaction[] = [
  {
    id: 1,
    description: "Grocery Shopping",
    amount: "250",
    date: "Sep 20, 2024",
    location: "Refah Supermarket",
    category: "Food",
    type: "expense",
  },
  {
    id: 2,
    description: "Electricity Bill",
    amount: "85",
    date: "Sep 18, 2024",
    location: "Power Company",
    category: "Bills",
    type: "expense",
  },
  {
    id: 3,
    description: "Clothing Purchase",
    amount: "320",
    date: "Sep 15, 2024",
    location: "Alaedin Mall",
    category: "Clothing",
    type: "expense",
  },
  {
    id: 4,
    description: "Restaurant Dinner",
    amount: "180",
    date: "Sep 12, 2024",
    location: "Traditional Restaurant",
    category: "Restaurant",
    type: "expense",
  },
  {
    id: 5,
    description: "Book Purchase",
    amount: "45",
    date: "Sep 10, 2024",
    location: "Patough Bookstore",
    category: "Education",
    type: "expense",
  },
  {
    id: 6,
    description: "Gasoline",
    amount: "60",
    date: "Sep 8, 2024",
    location: "Azadi Gas Station",
    category: "Transport",
    type: "expense",
  },
  {
    id: 7,
    description: "Cinema",
    amount: "35",
    date: "Sep 5, 2024",
    location: "Azadi Cinema",
    category: "Entertainment",
    type: "expense",
  },
  {
    id: 8,
    description: "Medicine Purchase",
    amount: "28",
    date: "Sep 3, 2024",
    location: "Pasteur Pharmacy",
    category: "Health",
    type: "expense",
  },
]

// Group transactions by location and calculate totals
const getLocationData = (transactions: Transaction[], language: string) => {
  const locationMap: { [key: string]: number } = {}

  transactions.forEach((t) => {
    if (locationMap[t.location]) {
      locationMap[t.location] += Number.parseFloat(t.amount.replace(/,/g, ""))
    } else {
      locationMap[t.location] = Number.parseFloat(t.amount.replace(/,/g, ""))
    }
  })

  return Object.entries(locationMap)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}

const COLORS = [
  "#6C5CE7", // Royal Purple
  "#1ABC9C", // Dark Turquoise Green
  "#A29BFE", // Light Purple
  "#55EFC4", // Light Turquoise
  "#74B9FF", // Light Blue
]

export default function TransactionsPage() {
  const { language, user } = useApp()
  const router = useRouter()
  const t = translations[language]

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  if (!user) return null

  const transactions = language === "fa" ? transactionsFa : transactionsEn
  const currency = language === "fa" ? "تومان" : "$"
  const locationData = getLocationData(transactions, language)
  const totalSpent = transactions.reduce((sum, t) => sum + Number.parseFloat(t.amount.replace(/,/g, "")), 0)

  return (
    <>
      <Navbar />

      <AnimatedPage>
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 pb-12">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary via-secondary to-accent text-white p-8 md:p-12 mb-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-3xl md:text-5xl font-bold mb-2">{t.transactionHistory}</h1>
              <p className="text-white/80 text-lg">
                {language === "fa"
                  ? "تمام خرید‌ها و پرداخت‌های شما در یک نگاه"
                  : "All your purchases and payments at a glance"}
              </p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-primary to-secondary text-white p-6 border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm mb-1">{t.totalTransactions}</p>
                    <p className="text-4xl font-bold">{transactions.length}</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-secondary to-accent text-white p-6 border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm mb-1">{t.totalSpent}</p>
                    <p className="text-4xl font-bold">
                      {language === "fa" ? (totalSpent / 1000000).toFixed(1) + "M" : totalSpent.toLocaleString()}{" "}
                      {currency}
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2z"
                      />
                    </svg>
                  </div>
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-accent to-primary text-white p-6 border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm mb-1">{t.locationsVisited}</p>
                    <p className="text-4xl font-bold">{locationData.length}</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  </div>
                </div>
              </Card>
            </div>

            {/* Spending by Location Chart */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">{t.spendingByLocation}</h2>
              <div className="h-80 md:h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={locationData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {locationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "0.5rem",
                        backdropFilter: "blur(12px)",
                      }}
                      formatter={(value: number) => `${value.toLocaleString()} ${currency}`}
                    />
                    <Legend wrapperStyle={{ paddingTop: "20px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Top Spending Locations */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">{t.topSpendingLocations}</h2>
              <div className="space-y-4">
                {locationData.slice(0, 5).map((location, index) => (
                  <motion.div
                    key={location.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">{location.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {transactions.filter((t) => t.location === location.name).length}{" "}
                          {language === "fa" ? "تراکنش" : "transactions"}
                        </p>
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-foreground">
                      {location.value.toLocaleString()} {currency}
                    </p>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* All Transactions List */}
            <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">{t.allTransactions}</h2>

              <div className="space-y-3">
                {transactions.map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="bg-muted/50 border-border/50 p-4 hover:bg-muted/70 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-12 h-12 bg-destructive/20 rounded-full flex items-center justify-center shrink-0">
                            <svg
                              className="w-6 h-6 text-destructive"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2z"
                              />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-foreground mb-1">{transaction.description}</h3>
                            <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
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
                              <span>•</span>
                              <span>{transaction.date}</span>
                            </div>
                            <div className="mt-2">
                              <Badge variant="secondary" className="text-xs">
                                {transaction.category}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="text-left md:text-right">
                          <p className="text-2xl font-bold text-destructive">
                            -{transaction.amount} {currency}
                          </p>
                          <Badge variant="outline" className="mt-2">
                            {t.expense}
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </AnimatedPage>
    </>
  )
}
