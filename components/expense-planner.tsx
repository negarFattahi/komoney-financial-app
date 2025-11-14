"use client"

import { useState } from "react"
import { useApp } from "@/lib/contexts/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion, AnimatePresence } from "framer-motion"

interface ExpenseItem {
  name: string
  amount: number
}

interface PlanResult {
  dailySavings: number
  dailyBudget: number
  monthlyPlan: string[]
}

export function ExpensePlanner() {
  const { language } = useApp()
  const [income, setIncome] = useState("")
  const [goalAmount, setGoalAmount] = useState("")
  const [expenses, setExpenses] = useState<ExpenseItem[]>([{ name: "", amount: 0 }])
  const [plan, setPlan] = useState<PlanResult | null>(null)

  const addExpenseField = () => {
    setExpenses([...expenses, { name: "", amount: 0 }])
  }

  const updateExpense = (index: number, field: "name" | "amount", value: string | number) => {
    const newExpenses = [...expenses]
    if (field === "name") {
      newExpenses[index].name = value as string
    } else {
      newExpenses[index].amount = typeof value === "string" ? Number.parseFloat(value) || 0 : value
    }
    setExpenses(newExpenses)
  }

  const removeExpense = (index: number) => {
    setExpenses(expenses.filter((_, i) => i !== index))
  }

  const calculatePlan = () => {
    const monthlyIncome = Number.parseFloat(income) || 0
    const goal = Number.parseFloat(goalAmount) || 0
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)

    const availableForSavings = monthlyIncome - totalExpenses
    const dailySavings = goal / 30
    const dailyBudget = (monthlyIncome - goal) / 30

    const suggestions: string[] = []

    if (language === "fa") {
      suggestions.push(`درآمد ماهانه شما: ${monthlyIncome.toLocaleString()} تومان`)
      suggestions.push(`هزینه‌های ماهانه: ${totalExpenses.toLocaleString()} تومان`)
      suggestions.push(`هدف پس‌انداز: ${goal.toLocaleString()} تومان`)
      suggestions.push(`پس‌انداز روزانه مورد نیاز: ${dailySavings.toLocaleString()} تومان`)
      suggestions.push(`بودجه روزانه: ${dailyBudget.toLocaleString()} تومان`)

      if (availableForSavings >= goal) {
        suggestions.push("شما می‌توانید به راحتی به هدف خود برسید!")
      } else {
        const deficit = goal - availableForSavings
        suggestions.push(
          `برای رسیدن به هدف، باید ${deficit.toLocaleString()} تومان از هزینه‌های خود کم کنید یا درآمد خود را افزایش دهید.`,
        )
      }

      suggestions.push("توصیه: هزینه‌های غیرضروری را حذف کنید")
      suggestions.push("توصیه: از خریدهای احساسی پرهیز کنید")
    } else {
      suggestions.push(`Your monthly income: $${monthlyIncome.toLocaleString()}`)
      suggestions.push(`Monthly expenses: $${totalExpenses.toLocaleString()}`)
      suggestions.push(`Savings goal: $${goal.toLocaleString()}`)
      suggestions.push(`Daily savings needed: $${dailySavings.toLocaleString()}`)
      suggestions.push(`Daily budget: $${dailyBudget.toLocaleString()}`)

      if (availableForSavings >= goal) {
        suggestions.push("You can easily reach your goal!")
      } else {
        const deficit = goal - availableForSavings
        suggestions.push(`To reach your goal, reduce expenses by $${deficit.toLocaleString()} or increase income.`)
      }

      suggestions.push("Tip: Eliminate unnecessary expenses")
      suggestions.push("Tip: Avoid impulse purchases")
    }

    setPlan({
      dailySavings,
      dailyBudget,
      monthlyPlan: suggestions,
    })
  }

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 md:p-8">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold text-foreground mb-6"
        >
          {language === "fa" ? "برنامه‌ریز هزینه و پس‌انداز" : "Expense & Savings Planner"}
        </motion.h2>

        <div className="space-y-6">
          {/* Income Input */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <Label htmlFor="income" className="text-foreground">
              {language === "fa" ? "درآمد ماهانه (تومان)" : "Monthly Income ($)"}
            </Label>
            <Input
              id="income"
              type="number"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              placeholder={language === "fa" ? "مثال: 50000000" : "e.g., 5000"}
              className="mt-2 transition-all focus:scale-[1.01] focus:shadow-md"
            />
          </motion.div>

          {/* Goal Amount Input */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <Label htmlFor="goal" className="text-foreground">
              {language === "fa" ? "هدف پس‌انداز ماهانه (تومان)" : "Monthly Savings Goal ($)"}
            </Label>
            <Input
              id="goal"
              type="number"
              value={goalAmount}
              onChange={(e) => setGoalAmount(e.target.value)}
              placeholder={language === "fa" ? "مثال: 10000000" : "e.g., 1000"}
              className="mt-2 transition-all focus:scale-[1.01] focus:shadow-md"
            />
          </motion.div>

          {/* Expense Items */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
            <Label className="text-foreground mb-2 block">{language === "fa" ? "موارد هزینه" : "Expense Items"}</Label>
            <AnimatePresence mode="popLayout">
              <div className="space-y-3">
                {expenses.map((expense, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8, x: -50 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="flex gap-2"
                  >
                    <Input
                      type="text"
                      value={expense.name}
                      onChange={(e) => updateExpense(index, "name", e.target.value)}
                      placeholder={language === "fa" ? "نام هزینه" : "Expense name"}
                      className="flex-1 transition-all focus:scale-[1.01]"
                    />
                    <Input
                      type="number"
                      value={expense.amount || ""}
                      onChange={(e) => updateExpense(index, "amount", e.target.value)}
                      placeholder={language === "fa" ? "مبلغ" : "Amount"}
                      className="w-32 transition-all focus:scale-[1.01]"
                    />
                    {expenses.length > 1 && (
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => removeExpense(index)}
                          className="shrink-0"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </Button>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button onClick={addExpenseField} variant="outline" className="mt-3 bg-transparent" size="sm">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                {language === "fa" ? "افزودن هزینه" : "Add Expense"}
              </Button>
            </motion.div>
          </motion.div>

          {/* Calculate Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button onClick={calculatePlan} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              {language === "fa" ? "محاسبه برنامه" : "Calculate Plan"}
            </Button>
          </motion.div>

          {/* Results */}
          <AnimatePresence>
            {plan && (
              <motion.div
                initial={{ opacity: 0, y: 20, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -20, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 p-6 bg-muted/50 rounded-lg border border-border overflow-hidden"
              >
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {language === "fa" ? "برنامه پیشنهادی شما" : "Your Recommended Plan"}
                </h3>
                <div className="space-y-2">
                  {plan.monthlyPlan.map((item, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-muted-foreground leading-relaxed"
                    >
                      {item}
                    </motion.p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </motion.div>
  )
}
