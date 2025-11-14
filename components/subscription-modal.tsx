"use client"

import { useState } from "react"
import { useApp } from "@/lib/contexts/app-context"
import { translations } from "@/lib/translations"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Check, Sparkles, Crown, Star } from 'lucide-react'
import { motion } from "framer-motion"

interface SubscriptionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SubscriptionModal({ open, onOpenChange }: SubscriptionModalProps) {
  const { language } = useApp()
  const t = translations[language]
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const plans = [
    {
      id: "monthly",
      name: t.monthlyPlan,
      price: language === "fa" ? "۱۵۰,۰۰۰ تومان" : "$15",
      duration: "1 " + t.month,
      icon: Star,
      gradient: "from-primary to-secondary",
      badge: null,
    },
    {
      id: "sixmonth",
      name: t.sixMonthPlan,
      price: language === "fa" ? "۷۵۰,۰۰۰ تومان" : "$75",
      duration: "6 " + (language === "fa" ? "ماه" : "months"),
      icon: Crown,
      gradient: "from-secondary to-accent",
      badge: t.popular,
      savings: language === "fa" ? "۱۵٪ تخفیف" : "15% OFF",
    },
    {
      id: "annual",
      name: t.annualPlan,
      price: language === "fa" ? "۱,۲۰۰,۰۰۰ تومان" : "$120",
      duration: "12 " + (language === "fa" ? "ماه" : "months"),
      icon: Sparkles,
      gradient: "from-accent to-primary",
      badge: t.bestValue,
      savings: language === "fa" ? "۳۰٪ تخفیف" : "30% OFF",
    },
  ]

  const features = [
    t.feature1,
    t.feature2,
    t.feature3,
    t.feature4,
    t.feature5,
    t.feature6,
    t.feature7,
    t.feature8,
  ]

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId)
    // Here you would integrate with a payment gateway
    alert(language === "fa" ? `پلن ${planId} انتخاب شد!` : `${planId} plan selected!`)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-center mb-2">{t.buySubscription}</DialogTitle>
          <DialogDescription className="text-center text-lg">{t.chooseYourPlan}</DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg z-10">
                  {plan.badge}
                </div>
              )}

              <div
                className={`relative bg-card border-2 ${
                  selectedPlan === plan.id ? "border-primary" : "border-border"
                } rounded-2xl p-6 hover:shadow-xl transition-all cursor-pointer h-full flex flex-col`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${plan.gradient} rounded-xl flex items-center justify-center mb-4`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>

                <div className="mb-4">
                  <div className="text-4xl font-bold text-foreground mb-1">{plan.price}</div>
                  <div className="text-sm text-muted-foreground">{plan.duration}</div>
                  {plan.savings && (
                    <div className="text-sm font-semibold text-primary mt-1">{plan.savings}</div>
                  )}
                </div>

                <Button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleSelectPlan(plan.id)
                  }}
                  className={`w-full mb-4 bg-gradient-to-r ${plan.gradient} text-white hover:opacity-90`}
                >
                  {t.selectPlan}
                </Button>

                <div className="flex-1" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Premium Features */}
        <div className="mt-8 p-6 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl border border-primary/20">
          <h4 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            {t.premiumFeatures}
          </h4>
          <div className="grid md:grid-cols-2 gap-3">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="flex items-start gap-3"
              >
                <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm text-foreground">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
