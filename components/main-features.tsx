"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Bell, Sparkles, ListChecks, ArrowRight } from "lucide-react"

interface MainFeaturesProps {
  onNext: () => void
}

export function MainFeatures({ onNext }: MainFeaturesProps) {
  const features = [
    {
      icon: Bell,
      title: "Subscribe & Get Notified",
      description:
        "Follow your favorite upcoming games and receive instant notifications when release dates are announced or changed.",
      color: "from-primary to-cyan-400",
      iconColor: "text-primary",
    },
    {
      icon: Sparkles,
      title: "AI-Powered Insights",
      description:
        "Get intelligent predictions about game popularity, personalized recommendations, and smart planning suggestions for your gaming schedule.",
      color: "from-secondary to-pink-400",
      iconColor: "text-secondary",
    },
    {
      icon: ListChecks,
      title: "Personalized Waiting Lists",
      description:
        "Create beautiful, organized lists with game covers, countdown timers, and visual progress indicators for all your anticipated titles.",
      color: "from-accent to-yellow-400",
      iconColor: "text-accent",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-20 min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Track Games
            </span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance">Powerful features designed for passionate gamers</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              <div className="bg-card border border-border rounded-2xl p-8 h-full hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/20">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} p-0.5 mb-6`}>
                  <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                    <feature.icon className={`w-8 h-8 ${feature.iconColor}`} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Button
            onClick={onNext}
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white text-lg px-8 py-6 rounded-full"
          >
            Try It Yourself
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
