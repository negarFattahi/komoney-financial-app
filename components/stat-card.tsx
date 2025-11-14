"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import type { ReactNode } from "react"

interface StatCardProps {
  title: string
  value: string
  icon: ReactNode
  delay?: number
}

export function StatCard({ title, value, icon, delay = 0 }: StatCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay }}>
      <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 hover:bg-card/80 transition-all hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{title}</p>
            <p className="text-2xl md:text-3xl font-bold text-foreground">{value}</p>
          </div>
          <div className="text-primary">{icon}</div>
        </div>
      </Card>
    </motion.div>
  )
}
