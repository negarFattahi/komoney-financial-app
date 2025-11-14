"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface Coin {
  id: number
  left: string
  delay: number
  duration: number
  size: number
  rotation: number
}

export function FallingCoins() {
  const [coins, setCoins] = useState<Coin[]>([])

  useEffect(() => {
    // Generate random coins
    const generatedCoins: Coin[] = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 6,
      size: 30 + Math.random() * 30,
      rotation: Math.random() * 360,
    }))
    setCoins(generatedCoins)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {coins.map((coin) => (
        <motion.div
          key={coin.id}
          className="absolute -top-20"
          style={{
            left: coin.left,
            width: coin.size,
            height: coin.size,
          }}
          initial={{
            y: -100,
            rotate: coin.rotation,
            opacity: 0,
          }}
          animate={{
            y: ["0vh", "120vh"],
            rotate: [coin.rotation, coin.rotation + 720],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: coin.duration,
            delay: coin.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Coin SVG */}
          <svg viewBox="0 0 100 100" fill="none" className="drop-shadow-lg">
            {/* Gold coin */}
            <circle cx="50" cy="50" r="45" fill="url(#goldGradient)" />
            <circle cx="50" cy="50" r="38" fill="url(#goldGradient2)" />
            <circle cx="50" cy="50" r="35" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
            
            {/* Currency symbol */}
            <text
              x="50"
              y="65"
              fontSize="45"
              fontWeight="bold"
              fill="rgba(255,255,255,0.9)"
              textAnchor="middle"
              fontFamily="Arial"
            >
              $
            </text>

            {/* Gradient definitions */}
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFD700" />
                <stop offset="50%" stopColor="#FFA500" />
                <stop offset="100%" stopColor="#FF8C00" />
              </linearGradient>
              <linearGradient id="goldGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFC700" />
                <stop offset="100%" stopColor="#FFB000" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}

      {/* Dollar bills */}
      {Array.from({ length: 15 }, (_, i) => {
        const left = `${Math.random() * 100}%`
        const delay = Math.random() * 5
        const duration = 10 + Math.random() * 8
        const rotation = Math.random() * 360
        const swingAmount = 20 + Math.random() * 30

        return (
          <motion.div
            key={`bill-${i}`}
            className="absolute -top-20"
            style={{
              left,
              width: 60,
              height: 28,
            }}
            initial={{
              y: -100,
              rotate: rotation,
              opacity: 0,
            }}
            animate={{
              y: ["0vh", "120vh"],
              x: [`0px`, `${swingAmount}px`, `-${swingAmount}px`, `0px`],
              rotate: [rotation, rotation + 180, rotation + 360],
              opacity: [0, 0.7, 0.7, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {/* Dollar bill SVG */}
            <svg viewBox="0 0 120 56" fill="none" className="drop-shadow-lg">
              <rect width="120" height="56" rx="4" fill="url(#billGradient)" />
              <rect x="2" y="2" width="116" height="52" rx="3" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="none" />
              
              {/* Dollar sign */}
              <text
                x="60"
                y="38"
                fontSize="28"
                fontWeight="bold"
                fill="rgba(255,255,255,0.95)"
                textAnchor="middle"
                fontFamily="Arial"
              >
                $
              </text>

              {/* Decorative circles */}
              <circle cx="20" cy="28" r="8" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />
              <circle cx="100" cy="28" r="8" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />

              <defs>
                <linearGradient id="billGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1ABC9C" />
                  <stop offset="50%" stopColor="#16A085" />
                  <stop offset="100%" stopColor="#1ABC9C" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        )
      })}
    </div>
  )
}
