"use client"

import { useState, useEffect } from "react"
import { useApp } from "@/lib/contexts/app-context"
import { translations } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion, AnimatePresence } from "framer-motion"

interface Bill {
  id: string
  name: string
  amount: number
  dueDate: string
  isPaid: boolean
  autoPayment: boolean
  autoPayDays: number
  recurring: boolean
  recurringDays: number
}

interface Installment {
  id: string
  name: string
  amount: number
  dueDate: string
  isPaid: boolean
  autoPayment: boolean
  autoPayDays: number
  totalPayments: number
  paidPayments: number
}

export function BillsInstallmentsManager() {
  const { language } = useApp()
  const t = translations[language]
  const [bills, setBills] = useState<Bill[]>([])
  const [installments, setInstallments] = useState<Installment[]>([])
  const [showAddBill, setShowAddBill] = useState(false)
  const [showAddInstallment, setShowAddInstallment] = useState(false)
  const [newBill, setNewBill] = useState<Partial<Bill>>({
    name: "",
    amount: 0,
    dueDate: "",
    isPaid: false,
    autoPayment: false,
    autoPayDays: 3,
    recurring: false,
    recurringDays: 30,
  })
  const [newInstallment, setNewInstallment] = useState<Partial<Installment>>({
    name: "",
    amount: 0,
    dueDate: "",
    isPaid: false,
    autoPayment: false,
    autoPayDays: 3,
    totalPayments: 12,
    paidPayments: 0,
  })

  // Load data from localStorage
  useEffect(() => {
    const savedBills = localStorage.getItem("komoney_bills")
    const savedInstallments = localStorage.getItem("komoney_installments")
    if (savedBills) setBills(JSON.parse(savedBills))
    if (savedInstallments) setInstallments(JSON.parse(savedInstallments))
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("komoney_bills", JSON.stringify(bills))
  }, [bills])

  useEffect(() => {
    localStorage.setItem("komoney_installments", JSON.stringify(installments))
  }, [installments])

  // Check for auto-payment and alerts
  useEffect(() => {
    const checkPayments = () => {
      const today = new Date()

      bills.forEach((bill) => {
        if (!bill.isPaid && bill.autoPayment) {
          const dueDate = new Date(bill.dueDate)
          const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

          if (daysUntilDue <= bill.autoPayDays && daysUntilDue >= 0) {
            handlePayBill(bill.id)
          }
        }

        // Alert for overdue bills
        if (!bill.isPaid) {
          const dueDate = new Date(bill.dueDate)
          if (today > dueDate) {
            console.log(`[v0] Alert: Bill "${bill.name}" is overdue!`)
          }
        }
      })

      installments.forEach((installment) => {
        if (!installment.isPaid && installment.autoPayment) {
          const dueDate = new Date(installment.dueDate)
          const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

          if (daysUntilDue <= installment.autoPayDays && daysUntilDue >= 0) {
            handlePayInstallment(installment.id)
          }
        }

        // Alert for overdue installments
        if (!installment.isPaid) {
          const dueDate = new Date(installment.dueDate)
          if (today > dueDate) {
            console.log(`[v0] Alert: Installment "${installment.name}" is overdue!`)
          }
        }
      })
    }

    const interval = setInterval(checkPayments, 1000 * 60 * 60) // Check every hour
    checkPayments() // Check immediately

    return () => clearInterval(interval)
  }, [bills, installments])

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date()
    const due = new Date(dueDate)
    const days = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return days
  }

  const handleAddBill = () => {
    if (newBill.name && newBill.amount && newBill.dueDate) {
      const bill: Bill = {
        id: Date.now().toString(),
        name: newBill.name,
        amount: newBill.amount,
        dueDate: newBill.dueDate,
        isPaid: false,
        autoPayment: newBill.autoPayment || false,
        autoPayDays: newBill.autoPayDays || 3,
        recurring: newBill.recurring || false,
        recurringDays: newBill.recurringDays || 30,
      }
      setBills([...bills, bill])
      setNewBill({
        name: "",
        amount: 0,
        dueDate: "",
        isPaid: false,
        autoPayment: false,
        autoPayDays: 3,
        recurring: false,
        recurringDays: 30,
      })
      setShowAddBill(false)
    }
  }

  const handleAddInstallment = () => {
    if (newInstallment.name && newInstallment.amount && newInstallment.dueDate) {
      const installment: Installment = {
        id: Date.now().toString(),
        name: newInstallment.name,
        amount: newInstallment.amount,
        dueDate: newInstallment.dueDate,
        isPaid: false,
        autoPayment: newInstallment.autoPayment || false,
        autoPayDays: newInstallment.autoPayDays || 3,
        totalPayments: newInstallment.totalPayments || 12,
        paidPayments: 0,
      }
      setInstallments([...installments, installment])
      setNewInstallment({
        name: "",
        amount: 0,
        dueDate: "",
        isPaid: false,
        autoPayment: false,
        autoPayDays: 3,
        totalPayments: 12,
        paidPayments: 0,
      })
      setShowAddInstallment(false)
    }
  }

  const handlePayBill = (id: string) => {
    setBills(
      bills.map((bill) => {
        if (bill.id === id) {
          // If recurring, create next bill
          if (bill.recurring && !bill.isPaid) {
            const nextDueDate = new Date(bill.dueDate)
            nextDueDate.setDate(nextDueDate.getDate() + bill.recurringDays)
            const nextBill: Bill = {
              ...bill,
              id: Date.now().toString(),
              dueDate: nextDueDate.toISOString().split("T")[0],
              isPaid: false,
            }
            setTimeout(() => setBills((prev) => [...prev, nextBill]), 100)
          }
          return { ...bill, isPaid: true }
        }
        return bill
      }),
    )
  }

  const handlePayInstallment = (id: string) => {
    setInstallments(
      installments.map((installment) => {
        if (installment.id === id) {
          const newPaidPayments = installment.paidPayments + 1
          const isFullyPaid = newPaidPayments >= installment.totalPayments

          // If not fully paid, create next installment
          if (!isFullyPaid) {
            const nextDueDate = new Date(installment.dueDate)
            nextDueDate.setMonth(nextDueDate.getMonth() + 1)
            const nextInstallment: Installment = {
              ...installment,
              id: Date.now().toString(),
              dueDate: nextDueDate.toISOString().split("T")[0],
              isPaid: false,
              paidPayments: newPaidPayments,
            }
            setTimeout(() => setInstallments((prev) => [...prev, nextInstallment]), 100)
          }

          return { ...installment, isPaid: true, paidPayments: newPaidPayments }
        }
        return installment
      }),
    )
  }

  const handleDeleteBill = (id: string) => {
    setBills(bills.filter((bill) => bill.id !== id))
  }

  const handleDeleteInstallment = (id: string) => {
    setInstallments(installments.filter((installment) => installment.id !== id))
  }

  const getStatusColor = (item: Bill | Installment) => {
    if (item.isPaid) return "text-secondary"
    const daysUntilDue = getDaysUntilDue(item.dueDate)
    if (daysUntilDue < 0) return "text-destructive"
    if (daysUntilDue <= 3) return "text-yellow-500"
    return "text-muted-foreground"
  }

  const getStatusText = (item: Bill | Installment) => {
    if (item.isPaid) return t.paid
    const daysUntilDue = getDaysUntilDue(item.dueDate)
    if (daysUntilDue < 0) return t.overdue
    return `${daysUntilDue} ${t.daysUntilDue}`
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-xl border-border/50 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/20 rounded-lg">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t.totalBills}</p>
              <p className="text-2xl font-bold text-foreground">{bills.length}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-secondary/10 to-primary/10 backdrop-blur-xl border-border/50 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-secondary/20 rounded-lg">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t.totalInstallments}</p>
              <p className="text-2xl font-bold text-foreground">{installments.length}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-xl border-border/50 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/20 rounded-lg">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t.upcomingPayments}</p>
              <p className="text-2xl font-bold text-foreground">
                {
                  [...bills, ...installments].filter((item) => !item.isPaid && getDaysUntilDue(item.dueDate) >= 0)
                    .length
                }
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Bills Section */}
      <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-foreground">{t.myBills}</h3>
          <Button onClick={() => setShowAddBill(true)} className="bg-primary text-primary-foreground">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {t.addNewBill}
          </Button>
        </div>

        <AnimatePresence>
          {showAddBill && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 p-4 bg-muted/30 rounded-lg border border-border"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>{t.billName}</Label>
                  <Input
                    value={newBill.name}
                    onChange={(e) => setNewBill({ ...newBill, name: e.target.value })}
                    placeholder={t.billName}
                  />
                </div>
                <div>
                  <Label>{t.amount}</Label>
                  <Input
                    type="number"
                    value={newBill.amount}
                    onChange={(e) => setNewBill({ ...newBill, amount: Number(e.target.value) })}
                    placeholder={t.amount}
                  />
                </div>
                <div>
                  <Label>{t.dueDate}</Label>
                  <Input
                    type="date"
                    value={newBill.dueDate}
                    onChange={(e) => setNewBill({ ...newBill, dueDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>{t.autoPayDays}</Label>
                  <Input
                    type="number"
                    value={newBill.autoPayDays}
                    onChange={(e) => setNewBill({ ...newBill, autoPayDays: Number(e.target.value) })}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newBill.autoPayment}
                    onChange={(e) => setNewBill({ ...newBill, autoPayment: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <Label>{t.autoPayment}</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newBill.recurring}
                    onChange={(e) => setNewBill({ ...newBill, recurring: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <Label>{t.recurringBill}</Label>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={handleAddBill} className="bg-primary text-primary-foreground">
                  {t.saveBill}
                </Button>
                <Button onClick={() => setShowAddBill(false)} variant="outline">
                  {t.cancel}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-3">
          {bills.map((bill) => (
            <motion.div
              key={bill.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-muted/30 rounded-lg border border-border/50 hover:bg-muted/50 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{bill.name}</h4>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="text-muted-foreground">
                      {language === "fa" ? `${bill.amount.toLocaleString()} تومان` : `$${bill.amount}`}
                    </span>
                    <span className="text-muted-foreground">{bill.dueDate}</span>
                    <span className={getStatusColor(bill)}>{getStatusText(bill)}</span>
                    {bill.autoPayment && (
                      <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                        {t.autoPaymentEnabled}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {!bill.isPaid && (
                    <Button
                      onClick={() => handlePayBill(bill.id)}
                      className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    >
                      {t.payNow}
                    </Button>
                  )}
                  <Button onClick={() => handleDeleteBill(bill.id)} variant="destructive" size="icon">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Installments Section */}
      <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-foreground">{t.myInstallments}</h3>
          <Button onClick={() => setShowAddInstallment(true)} className="bg-primary text-primary-foreground">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {t.addNewInstallment}
          </Button>
        </div>

        <AnimatePresence>
          {showAddInstallment && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 p-4 bg-muted/30 rounded-lg border border-border"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>{t.installmentName}</Label>
                  <Input
                    value={newInstallment.name}
                    onChange={(e) => setNewInstallment({ ...newInstallment, name: e.target.value })}
                    placeholder={t.installmentName}
                  />
                </div>
                <div>
                  <Label>{t.amount}</Label>
                  <Input
                    type="number"
                    value={newInstallment.amount}
                    onChange={(e) => setNewInstallment({ ...newInstallment, amount: Number(e.target.value) })}
                    placeholder={t.amount}
                  />
                </div>
                <div>
                  <Label>{t.dueDate}</Label>
                  <Input
                    type="date"
                    value={newInstallment.dueDate}
                    onChange={(e) => setNewInstallment({ ...newInstallment, dueDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>{t.autoPayDays}</Label>
                  <Input
                    type="number"
                    value={newInstallment.autoPayDays}
                    onChange={(e) => setNewInstallment({ ...newInstallment, autoPayDays: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label>{language === "fa" ? "تعداد کل اقساط" : "Total Payments"}</Label>
                  <Input
                    type="number"
                    value={newInstallment.totalPayments}
                    onChange={(e) => setNewInstallment({ ...newInstallment, totalPayments: Number(e.target.value) })}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newInstallment.autoPayment}
                    onChange={(e) => setNewInstallment({ ...newInstallment, autoPayment: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <Label>{t.autoPayment}</Label>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={handleAddInstallment} className="bg-primary text-primary-foreground">
                  {t.saveInstallment}
                </Button>
                <Button onClick={() => setShowAddInstallment(false)} variant="outline">
                  {t.cancel}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-3">
          {installments.map((installment) => (
            <motion.div
              key={installment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-muted/30 rounded-lg border border-border/50 hover:bg-muted/50 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{installment.name}</h4>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="text-muted-foreground">
                      {language === "fa" ? `${installment.amount.toLocaleString()} تومان` : `$${installment.amount}`}
                    </span>
                    <span className="text-muted-foreground">{installment.dueDate}</span>
                    <span className={getStatusColor(installment)}>{getStatusText(installment)}</span>
                    <span className="text-xs bg-muted px-2 py-1 rounded">
                      {installment.paidPayments}/{installment.totalPayments}
                    </span>
                    {installment.autoPayment && (
                      <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                        {t.autoPaymentEnabled}
                      </span>
                    )}
                  </div>
                  <div className="mt-3">
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
                        style={{ width: `${(installment.paidPayments / installment.totalPayments) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {!installment.isPaid && (
                    <Button
                      onClick={() => handlePayInstallment(installment.id)}
                      className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    >
                      {t.payNow}
                    </Button>
                  )}
                  <Button onClick={() => handleDeleteInstallment(installment.id)} variant="destructive" size="icon">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  )
}
