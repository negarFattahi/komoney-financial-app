"use client"

import { useState, useRef, useEffect } from "react"
import { useApp } from "@/lib/contexts/app-context"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export function AIChatAssistant() {
  const { language } = useApp()
  const t = translations[language]
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        language === "fa"
          ? "سلام! من دستیار هوشمند مالی شما هستم. می‌توانم به شما در مدیریت هزینه‌ها، برنامه‌ریزی پس‌انداز، پیشنهاد سرمایه‌گذاری و تصمیمات خرید کمک کنم."
          : "Hello! I'm your AI financial assistant. I can help you manage expenses, plan savings, suggest investments, and guide purchase decisions.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Get user's financial data from localStorage
    const userData = typeof window !== "undefined" ? localStorage.getItem("user") : null
    const userName = userData ? JSON.parse(userData).name : "User"

    // Mock financial data for demonstration
    const monthlyIncome = 20000000 // 20 million tomans
    const monthlyExpenses = 12000000 // 12 million tomans
    const monthlySavings = monthlyIncome - monthlyExpenses
    const savingsRate = (monthlySavings / monthlyIncome) * 100

    if (language === "fa") {
      // Purchase advice - Car, House, Digital devices, Clothes
      if (lowerMessage.includes("ماشین") || lowerMessage.includes("خودرو") || lowerMessage.includes("اتومبیل")) {
        if (savingsRate >= 30) {
          return `🚗 با توجه به وضعیت مالی شما:\n\n✅ **بله، می‌توانید خرید ماشین را در نظر بگیرید**\n\n📊 تحلیل:\n• درآمد ماهانه: ${monthlyIncome.toLocaleString("fa-IR")} تومان\n• پس‌انداز ماهانه: ${monthlySavings.toLocaleString("fa-IR")} تومان\n• نرخ پس‌انداز: ${savingsRate.toFixed(1)}%\n\n💡 پیشنهادات:\n1. حداکثر 40% از پس‌انداز سالانه را برای خرید ماشین اختصاص دهید\n2. ماشین دست دوم با کیفیت را در نظر بگیرید\n3. هزینه‌های نگهداری را محاسبه کنید (بنزین، بیمه، سرویس)\n4. از وام خودرو با نرخ بهره پایین استفاده کنید`
        } else {
          return `🚗 با توجه به وضعیت مالی شما:\n\n⚠️ **فعلا خرید ماشین توصیه نمی‌شود**\n\n📊 تحلیل:\n• درآمد ماهانه: ${monthlyIncome.toLocaleString("fa-IR")} تومان\n• پس‌انداز ماهانه: ${monthlySavings.toLocaleString("fa-IR")} تومان\n• نرخ پس‌انداز: ${savingsRate.toFixed(1)}%\n\n🎯 دلایل:\n1. نرخ پس‌انداز شما کمتر از 30% است\n2. خرید ماشین هزینه‌های ثابت ماهانه ایجاد می‌کند\n3. ابتدا صندوق اضطراری خود را تقویت کنید\n\n💡 پیشنهاد:\n• حداقل 6 ماه از هزینه‌های زندگی را پس‌انداز کنید\n• سپس برای خرید ماشین برنامه‌ریزی کنید\n• در این مدت از حمل‌ونقل عمومی استفاده کنید`
        }
      }

      if (lowerMessage.includes("خانه") || lowerMessage.includes("ملک") || lowerMessage.includes("آپارتمان")) {
        if (savingsRate >= 40) {
          return `🏠 با توجه به وضعیت مالی شما:\n\n✅ **بله، سرمایه‌گذاری در ملک توصیه می‌شود**\n\n📊 تحلیل:\n• پس‌انداز ماهانه قوی: ${monthlySavings.toLocaleString("fa-IR")} تومان\n• نرخ پس‌انداز عالی: ${savingsRate.toFixed(1)}%\n\n💰 راهکارها:\n1. خرید خانه کوچک‌تر در مناطق در حال رشد\n2. مشارکت در ساخت با سرمایه‌گذار معتبر\n3. پیش‌پرداخت و اقساط بلندمدت بانکی\n4. خرید ملک پیش‌ساخت با تخفیف\n\n⚠️ توجه:\n• هزینه‌های جانبی (تعمیرات، مالیات، بیمه) را محاسبه کنید\n• حداقل 20% پیش‌پرداخت داشته باشید`
        } else {
          return `🏠 با توجه به وضعیت مالی شما:\n\n⏳ **فعلا خرید خانه زود است، اما می‌توانید آماده شوید**\n\n📊 وضعیت:\n• پس‌انداز ماهانه: ${monthlySavings.toLocaleString("fa-IR")} تومان\n• نرخ پس‌انداز: ${savingsRate.toFixed(1)}%\n\n📋 برنامه پیشنهادی:\n1. ابتدا یک صندوق سرمایه ملکی ایجاد کنید\n2. هدف: پس‌انداز 20% مبلغ خانه مورد نظر\n3. مدت زمان تخمینی: 3-5 سال\n4. در این مدت، اجاره مناسب انتخاب کنید\n\n💡 نکته:\n• با پس‌انداز ماهانه فعلی، در 60 ماه ${(monthlySavings * 60).toLocaleString("fa-IR")} تومان جمع می‌شود`
        }
      }

      if (
        lowerMessage.includes("لپ‌تاپ") ||
        lowerMessage.includes("موبایل") ||
        lowerMessage.includes("گوشی") ||
        lowerMessage.includes("دیجیتال")
      ) {
        return `📱 با توجه به وضعیت مالی شما:\n\n✅ **بله، می‌توانید خرید کنید**\n\n💡 پیشنهادات هوشمند:\n1. از فروش‌های ویژه و جمعه سیاه استفاده کنید\n2. مدل سال قبل با قیمت کمتر را در نظر بگیرید\n3. حداکثر 10% از پس‌انداز ماهانه برای لوازم دیجیتال\n4. در صورت امکان، نقدی خرید کنید (تخفیف بیشتر)\n\n⚠️ توجه:\n• از خرید اقساطی با بهره بالا پرهیز کنید\n• نیاز واقعی خود را ارزیابی کنید\n• برندهای معتبر با گارانتی معتبر انتخاب کنید`
      }

      if (lowerMessage.includes("لباس") || lowerMessage.includes("پوشاک") || lowerMessage.includes("کفش")) {
        return `👔 راهنمای خرید پوشاک:\n\n💰 بودجه پیشنهادی:\n• حداکثر 5-7% از درآمد ماهانه برای پوشاک\n• برای شما: ${(monthlyIncome * 0.06).toLocaleString("fa-IR")} تومان در ماه\n\n✅ توصیه‌های اقتصادی:\n1. خرید در فصل‌های تخفیف (پایان فصل)\n2. کیفیت بالا با تعداد کمتر بهتر از تعداد زیاد با کیفیت پایین\n3. از برندهای اقتصادی داخلی استفاده کنید\n4. برای مناسبت‌های خاص خرید کنید، نه احساسی\n\n🎯 قانون طلایی:\n• قبل از خرید 24 ساعت فکر کنید\n• از لیست خرید استفاده کنید`
      }

      // Lifestyle and economic choices
      if (
        lowerMessage.includes("کافه") ||
        lowerMessage.includes("رستوران") ||
        (lowerMessage.includes("غذا") && lowerMessage.includes("خانه"))
      ) {
        return `🍽️ مقایسه هزینه غذا:\n\n📊 تحلیل هزینه‌ای:\n\n🏠 **غذای خانگی:**\n• هزینه روزانه: 150,000 تومان (برای 3 وعده)\n• هزینه ماهانه: 4,500,000 تومان\n• مزایا: سالم‌تر، کنترل کیفیت، صرفه‌جویی 60%\n\n☕ **غذای بیرون:**\n• هزینه روزانه: 400,000 تومان (میانگین)\n• هزینه ماهانه: 12,000,000 تومان\n• مزایا: راحتی، تنوع، صرفه‌جویی در زمان\n\n💡 **توصیه متعادل:**\n• 80% غذای خانگی (صرفه‌جویی 7,200,000 تومان)\n• 20% غذای بیرون (لذت و تنوع)\n• مخصوص تعطیلات و مناسبت‌ها بیرون غذا بخورید\n\n🎯 با این برنامه ماهانه 7 میلیون تومان صرفه‌جویی می‌کنید!`
      }

      if (lowerMessage.includes("غذای حاضر") || lowerMessage.includes("غذای آماده") || lowerMessage.includes("پخت")) {
        return `🍲 غذای حاضری vs پخت خانگی:\n\n💰 مقایسه هزینه:\n\n🛒 **پخت خانگی:**\n• هزینه یک وعده: 40,000-60,000 تومان\n• زمان: 45-60 دقیقه\n• کیفیت: بالا، تازه، سالم\n• ماندگاری: 2-3 روز در یخچال\n\n🍱 **غذای حاضری:**\n• هزینه یک وعده: 80,000-120,000 تومان\n• زمان: 5-10 دقیقه\n• کیفیت: متوسط، نگهدارنده دارد\n• ماندگاری: طبق تاریخ انقضا\n\n✅ **توصیه:**\n1. آخر هفته غذای یک هفته را بپزید و فریز کنید\n2. هزینه: 300,000 تومان برای 7 روز\n3. صرفه‌جویی: 50-60% نسبت به غذای حاضر\n4. سالم‌تر و با کیفیت‌تر\n\n📅 برنامه هفتگی:\n• روز چهارشنبه: لیست خرید\n• روز پنجشنبه: خرید مواد\n• روز جمعه: پخت و ذخیره`
      }

      if (lowerMessage.includes("تاکسی") || lowerMessage.includes("اسنپ") || lowerMessage.includes("حمل و نقل")) {
        return `🚕 مقایسه حمل‌ونقل:\n\n💰 هزینه ماهانه (30 روز):\n\n🚌 **حمل‌ونقل عمومی:**\n• اتوبوس: 600,000 تومان\n• مترو: 450,000 تومان\n• مزایا: ارزان، کم‌ترین آلودگی\n• معایب: شلوغی، محدودیت زمانی\n\n🚕 **تاکسی اینترنتی:**\n• اسنپ/تپسی: 4,500,000 تومان\n• مزایا: راحتی، سرعت\n• معایب: گران، ترافیک\n\n🚲 **دوچرخه/پیاده:**\n• هزینه: 0 تومان\n• مزایا: ورزش، رایگان\n• معایب: محدودیت فاصله، آب‌وهوا\n\n💡 **برنامه ترکیبی:**\n• 70% حمل‌ونقل عمومی\n• 30% تاکسی (مواقع ضروری)\n• صرفه‌جویی ماهانه: 3,000,000 تومان`
      }

      // Investment advice
      if (lowerMessage.includes("سرمایه") || lowerMessage.includes("پول")) {
        return `با توجه به وضعیت مالی شما، پیشنهادات زیر را دارم:\n\n🥇 طلا: با توجه به نوسانات ارز، سرمایه‌گذاری 30% از پس‌انداز در طلا\n🏢 ملک: برای بلندمدت، 40% سرمایه‌گذاری در ملک\n📈 بورس: 20% در سهام پربازده\n💱 ارز: 10% در ارز برای تنوع‌بخشی`
      }

      if (lowerMessage.includes("هزینه") || lowerMessage.includes("خرج")) {
        return "بر اساس تحلیل هزینه‌های شما، می‌توانید 15% در هزینه‌های غذایی و 20% در خریدهای آنلاین صرفه‌جویی کنید. همچنین پیشنهاد می‌کنم بودجه ماهانه برای هر دسته تعیین کنید."
      }

      if (lowerMessage.includes("پس‌انداز") || lowerMessage.includes("ذخیره")) {
        return "برای رسیدن به اهداف پس‌انداز، توصیه می‌کنم:\n\n1. حداقل 20% درآمد ماهانه را پس‌انداز کنید\n2. یک حساب جداگانه برای پس‌انداز باز کنید\n3. از روش 50/30/20 استفاده کنید (50% نیازها، 30% خواسته‌ها، 20% پس‌انداز)"
      }

      return "من می‌توانم در موارد زیر به شما کمک کنم:\n\n📊 تحلیل هزینه‌ها و درآمدها\n💰 پیشنهاد برنامه پس‌انداز\n📈 راهنمایی سرمایه‌گذاری\n🛒 مشاوره خرید (ماشین، خانه، لوازم دیجیتال)\n🍽️ انتخاب‌های اقتصادی (غذا، حمل‌ونقل)\n💡 بهینه‌سازی بودجه\n\nلطفا سوال خود را بپرسید."
    } else {
      // English responses
      if (lowerMessage.includes("car") || lowerMessage.includes("vehicle") || lowerMessage.includes("auto")) {
        if (savingsRate >= 30) {
          return `🚗 Based on your financial situation:\n\n✅ **Yes, you can consider buying a car**\n\n📊 Analysis:\n• Monthly income: $${(monthlyIncome / 1000).toLocaleString()}\n• Monthly savings: $${(monthlySavings / 1000).toLocaleString()}\n• Savings rate: ${savingsRate.toFixed(1)}%\n\n💡 Recommendations:\n1. Allocate max 40% of annual savings for car purchase\n2. Consider quality used cars\n3. Calculate maintenance costs (fuel, insurance, service)\n4. Use low-interest car loans`
        } else {
          return `🚗 Based on your financial situation:\n\n⚠️ **Car purchase not recommended yet**\n\n📊 Analysis:\n• Savings rate: ${savingsRate.toFixed(1)}% (below 30%)\n\n🎯 Reasons:\n1. Your savings rate is below optimal\n2. Car ownership creates fixed monthly costs\n3. Build emergency fund first\n\n💡 Suggestion:\n• Save 6 months of living expenses first\n• Then plan for car purchase\n• Use public transportation meanwhile`
        }
      }

      if (lowerMessage.includes("house") || lowerMessage.includes("home") || lowerMessage.includes("property")) {
        if (savingsRate >= 40) {
          return `🏠 Based on your financial situation:\n\n✅ **Yes, property investment is recommended**\n\n📊 Analysis:\n• Strong monthly savings: $${(monthlySavings / 1000).toLocaleString()}\n• Excellent savings rate: ${savingsRate.toFixed(1)}%\n\n💰 Options:\n1. Smaller property in growing areas\n2. Partnership with trusted investor\n3. Down payment with long-term bank installments\n4. Pre-construction property with discount\n\n⚠️ Note:\n• Calculate side costs (repairs, taxes, insurance)\n• Have at least 20% down payment`
        } else {
          return `🏠 Based on your financial situation:\n\n⏳ **Too early for home purchase, but you can prepare**\n\n📊 Status:\n• Monthly savings: $${(monthlySavings / 1000).toLocaleString()}\n• Savings rate: ${savingsRate.toFixed(1)}%\n\n📋 Suggested plan:\n1. Create a property investment fund\n2. Goal: Save 20% of desired home price\n3. Estimated time: 3-5 years\n4. Meanwhile, choose suitable rental\n\n💡 Note:\n• With current monthly savings, in 60 months you'll have $${((monthlySavings * 60) / 1000).toLocaleString()}`
        }
      }

      if (lowerMessage.includes("laptop") || lowerMessage.includes("phone") || lowerMessage.includes("digital")) {
        return `📱 Based on your financial situation:\n\n✅ **Yes, you can make the purchase**\n\n💡 Smart suggestions:\n1. Use special sales and Black Friday\n2. Consider last year's model at lower price\n3. Max 10% of monthly savings for digital devices\n4. Buy cash if possible (better discount)\n\n⚠️ Note:\n• Avoid installments with high interest\n• Evaluate your real need\n• Choose reputable brands with warranty`
      }

      if (lowerMessage.includes("clothes") || lowerMessage.includes("clothing") || lowerMessage.includes("fashion")) {
        return `👔 Clothing purchase guide:\n\n💰 Recommended budget:\n• Max 5-7% of monthly income for clothing\n• For you: $${((monthlyIncome * 0.06) / 1000).toLocaleString()} per month\n\n✅ Economic tips:\n1. Buy during sales (end of season)\n2. High quality with less quantity beats many low-quality items\n3. Use economic domestic brands\n4. Buy for special occasions, not emotionally\n\n🎯 Golden rule:\n• Think 24 hours before buying\n• Use shopping lists`
      }

      if (
        lowerMessage.includes("cafe") ||
        lowerMessage.includes("restaurant") ||
        (lowerMessage.includes("food") && lowerMessage.includes("home"))
      ) {
        return `🍽️ Food expense comparison:\n\n📊 Cost analysis:\n\n🏠 **Home cooking:**\n• Daily cost: $5 (for 3 meals)\n• Monthly cost: $150\n• Benefits: Healthier, quality control, 60% savings\n\n☕ **Eating out:**\n• Daily cost: $13 (average)\n• Monthly cost: $400\n• Benefits: Convenience, variety, time savings\n\n💡 **Balanced recommendation:**\n• 80% home cooking (save $240/month)\n• 20% eating out (enjoyment & variety)\n• Reserve eating out for weekends and occasions\n\n🎯 Save $240 monthly with this plan!`
      }

      if (
        lowerMessage.includes("ready") ||
        lowerMessage.includes("prepared food") ||
        lowerMessage.includes("cooking")
      ) {
        return `🍲 Ready-made vs Home cooking:\n\n💰 Cost comparison:\n\n🛒 **Home cooking:**\n• Cost per meal: $1.5-2\n• Time: 45-60 minutes\n• Quality: High, fresh, healthy\n• Shelf life: 2-3 days refrigerated\n\n🍱 **Ready-made food:**\n• Cost per meal: $3-4\n• Time: 5-10 minutes\n• Quality: Medium, contains preservatives\n• Shelf life: Check expiration date\n\n✅ **Recommendation:**\n1. Cook weekly meals on weekend and freeze\n2. Cost: $10 for 7 days\n3. Savings: 50-60% vs ready-made\n4. Healthier and better quality\n\n📅 Weekly schedule:\n• Wednesday: Shopping list\n• Thursday: Buy ingredients\n• Friday: Cook and store`
      }

      if (lowerMessage.includes("invest") || lowerMessage.includes("money")) {
        return `Based on your financial situation, here are my suggestions:\n\n🥇 Gold: 30% of savings in gold due to currency fluctuations\n🏢 Real Estate: 40% for long-term investment\n📈 Stocks: 20% in high-yield stocks\n💱 Forex: 10% for diversification`
      }

      if (lowerMessage.includes("expense") || lowerMessage.includes("cost")) {
        return "Based on your expense analysis, you can save 15% on food expenses and 20% on online purchases. I also recommend setting a monthly budget for each category."
      }

      if (lowerMessage.includes("saving") || lowerMessage.includes("save")) {
        return "To reach your savings goals, I recommend:\n\n1. Save at least 20% of monthly income\n2. Open a separate savings account\n3. Use the 50/30/20 rule (50% needs, 30% wants, 20% savings)"
      }

      return "I can help you with:\n\n📊 Expense and income analysis\n💰 Savings plan suggestions\n📈 Investment guidance\n🛒 Purchase advice (car, house, digital devices)\n🍽️ Economic choices (food, transportation)\n💡 Budget optimization\n\nPlease ask your question."
    }
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateResponse(input),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  return (
    <div className="flex flex-col h-[600px]">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-lg ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-foreground border border-border"
                }`}
              >
                <p className="whitespace-pre-line text-sm leading-relaxed">{message.content}</p>
                <span className="text-xs opacity-70 mt-2 block">
                  {message.timestamp.toLocaleTimeString(language === "fa" ? "fa-IR" : "en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-muted/50 border border-border p-4 rounded-lg">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder={t.chatPlaceholder}
            className="flex-1 px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
          />
          <Button onClick={handleSend} className="bg-primary text-primary-foreground hover:bg-primary/90">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </Button>
        </div>
      </div>
    </div>
  )
}
