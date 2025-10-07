"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trophy, Sparkles, Calendar, TrendingUp, CheckCircle2 } from "lucide-react"

interface FinalScreenProps {
  onNext: () => void
}

export function FinalScreen({ onNext }: FinalScreenProps) {
  const aiAdvice = [
    {
      icon: Calendar,
      title: "Plan Your Gaming Schedule",
      description: "You have 3 major releases in the next 30 days. Consider pre-ordering now!",
      color: "text-primary",
    },
    {
      icon: TrendingUp,
      title: "Trending Predictions",
      description: "Fantasy Quest IX is gaining massive hype - expected to be Game of the Year contender!",
      color: "text-secondary",
    },
    {
      icon: Trophy,
      title: "Achievement Unlocked",
      description: "You're tracking 12 games! You're in the top 10% of most active users.",
      color: "text-accent",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-12"
        >
          <div className="inline-block mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-secondary to-accent p-1 animate-pulse-glow">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-primary" />
              </div>
            </div>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-balance">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              You're All Set!
            </span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance">Your personalized game waiting list is ready</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <Card className="bg-card border-2 border-primary/30 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold">AI-Powered Insights</h3>
            </div>

            <div className="space-y-4">
              {aiAdvice.map((advice, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div
                    className={`w-10 h-10 rounded-full bg-background flex items-center justify-center flex-shrink-0 ${advice.color}`}
                  >
                    <advice.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{advice.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{advice.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-2xl p-8 text-center border border-primary/30"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Start Tracking?</h3>
          <p className="text-muted-foreground mb-6 text-balance leading-relaxed">
            Never miss a game release again. Get personalized recommendations, AI predictions, and stay ahead of the
            hype!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white text-lg px-8 py-6 rounded-full"
            >
              Get Started Free
              <Sparkles className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6 rounded-full bg-transparent"
              onClick={() => window.location.reload()}
            >
              Restart Tour
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            <span>Interactive tutorial completed</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
