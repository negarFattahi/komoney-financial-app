"use client"

import { useState } from "react"
import { useApp } from "@/lib/contexts/app-context"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"

interface Wish {
  id: string
  title: string
  targetAmount: number
  currentSaved: number
  deadline: string
  isAchieved: boolean
  achievedDate?: string
}

export function WishlistManager() {
  const { language } = useApp()
  const t = translations[language]
  const currency = language === "fa" ? "تومان" : "$"

  const [wishes, setWishes] = useState<Wish[]>([
    {
      id: "1",
      title: language === "fa" ? "خرید لپ‌تاپ جدید" : "Buy New Laptop",
      targetAmount: language === "fa" ? 50000000 : 5000,
      currentSaved: language === "fa" ? 35000000 : 3500,
      deadline: "2025-03-01",
      isAchieved: false,
    },
    {
      id: "2",
      title: language === "fa" ? "سفر به شمال" : "Trip to North",
      targetAmount: language === "fa" ? 20000000 : 2000,
      currentSaved: language === "fa" ? 15000000 : 1500,
      deadline: "2025-02-15",
      isAchieved: false,
    },
  ])

  const [achievedWishes, setAchievedWishes] = useState<Wish[]>([
    {
      id: "3",
      title: language === "fa" ? "خرید گوشی" : "Buy Phone",
      targetAmount: language === "fa" ? 30000000 : 3000,
      currentSaved: language === "fa" ? 30000000 : 3000,
      deadline: "2024-12-01",
      isAchieved: true,
      achievedDate: "2024-11-28",
    },
    {
      id: "4",
      title: language === "fa" ? "دوره آنلاین" : "Online Course",
      targetAmount: language === "fa" ? 5000000 : 500,
      currentSaved: language === "fa" ? 5000000 : 500,
      deadline: "2024-11-15",
      isAchieved: true,
      achievedDate: "2024-11-10",
    },
  ])

  const [isOpen, setIsOpen] = useState(false)
  const [newWish, setNewWish] = useState({
    title: "",
    targetAmount: "",
    currentSaved: "",
    deadline: "",
  })

  const handleAddWish = () => {
    if (!newWish.title || !newWish.targetAmount || !newWish.deadline) return

    const wish: Wish = {
      id: Date.now().toString(),
      title: newWish.title,
      targetAmount: Number.parseFloat(newWish.targetAmount),
      currentSaved: Number.parseFloat(newWish.currentSaved) || 0,
      deadline: newWish.deadline,
      isAchieved: false,
    }

    setWishes((prev) => [...prev, wish])
    setNewWish({ title: "", targetAmount: "", currentSaved: "", deadline: "" })
    setIsOpen(false)
  }

  const calculateProgress = (wish: Wish) => {
    return Math.min(Math.round((wish.currentSaved / wish.targetAmount) * 100), 100)
  }

  const calculateDaysLeft = (deadline: string) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 0
  }

  return (
    <div className="space-y-8">
      {/* Active Wishes */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-foreground">{t.myWishes}</h3>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                {t.addNewWish}
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">{t.addNewWish}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-foreground">
                    {t.wishTitle}
                  </Label>
                  <Input
                    id="title"
                    value={newWish.title}
                    onChange={(e) => setNewWish({ ...newWish, title: e.target.value })}
                    placeholder={language === "fa" ? "مثلا: خرید ماشین" : "e.g., Buy a Car"}
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div>
                  <Label htmlFor="target" className="text-foreground">
                    {t.targetAmount}
                  </Label>
                  <Input
                    id="target"
                    type="number"
                    value={newWish.targetAmount}
                    onChange={(e) => setNewWish({ ...newWish, targetAmount: e.target.value })}
                    placeholder={language === "fa" ? "مثلا: 100000000" : "e.g., 10000"}
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div>
                  <Label htmlFor="saved" className="text-foreground">
                    {t.currentSaved}
                  </Label>
                  <Input
                    id="saved"
                    type="number"
                    value={newWish.currentSaved}
                    onChange={(e) => setNewWish({ ...newWish, currentSaved: e.target.value })}
                    placeholder="0"
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div>
                  <Label htmlFor="deadline" className="text-foreground">
                    {t.deadline}
                  </Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={newWish.deadline}
                    onChange={(e) => setNewWish({ ...newWish, deadline: e.target.value })}
                    className="bg-background border-border text-foreground"
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <Button onClick={handleAddWish} className="flex-1 bg-primary text-primary-foreground">
                    {t.saveGoal}
                  </Button>
                  <Button onClick={() => setIsOpen(false)} variant="outline" className="flex-1">
                    {t.cancel}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wishes.map((wish, index) => {
            const progress = calculateProgress(wish)
            const daysLeft = calculateDaysLeft(wish.deadline)

            return (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">{wish.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {daysLeft} {t.daysLeft}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">
                        {wish.currentSaved.toLocaleString()} {currency}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        / {wish.targetAmount.toLocaleString()} {currency}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{t.progress}</span>
                      <span className="font-bold text-foreground">{progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full"
                      />
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                      {language === "fa" ? "مهلت:" : "Deadline:"}{" "}
                      {new Date(wish.deadline).toLocaleDateString(language === "fa" ? "fa-IR" : "en-US")}
                    </p>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Achieved Wishes */}
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-6">{t.achievedWishes}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievedWishes.map((wish, index) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-xl border-primary/30 p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-lg font-bold text-foreground">{wish.title}</h4>
                        <span className="text-2xl">🎉</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t.completedOn}:{" "}
                        {wish.achievedDate &&
                          new Date(wish.achievedDate).toLocaleDateString(language === "fa" ? "fa-IR" : "en-US")}
                      </p>
                    </div>
                    <div className="bg-primary/20 px-3 py-1 rounded-full">
                      <span className="text-sm font-bold text-primary">{t.achieved}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">
                      {wish.targetAmount.toLocaleString()} {currency}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
