"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, TrendingUp, Clock, ArrowRight } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface InteractiveDemoProps {
  onNext: () => void
}

const games = [
  {
    id: 1,
    title: "Cyber Legends 2077",
    cover: "/cyberpunk-game-cover.png",
    daysLeft: 45,
    hypeLevel: 85,
  },
  {
    id: 2,
    title: "Fantasy Quest IX",
    cover: "/fantasy-rpg-cover.png",
    daysLeft: 12,
    hypeLevel: 92,
  },
  {
    id: 3,
    title: "Space Warriors",
    cover: "/space-shooter-game-cover.jpg",
    daysLeft: 89,
    hypeLevel: 78,
  },
]

export function InteractiveDemo({ onNext }: InteractiveDemoProps) {
  const [selectedGame, setSelectedGame] = useState<number | null>(null)
  const [showPrediction, setShowPrediction] = useState(false)
  const [excitement, setExcitement] = useState<{ [key: number]: number }>({})

  const generatePrediction = (gameId: number) => {
    setSelectedGame(gameId)
    setShowPrediction(true)
    setExcitement((prev) => ({ ...prev, [gameId]: (prev[gameId] || 0) + 1 }))
  }

  const getPredictionText = (game: (typeof games)[0]) => {
    const predictions = [
      `Based on community buzz, ${game.title} is predicted to be a massive hit! 🎮`,
      `AI suggests pre-ordering ${game.title} - limited editions may sell out quickly! 🔥`,
      `Perfect timing! ${game.title} releases during your free weekend. Plan ahead! 📅`,
      `${game.title} has ${game.hypeLevel}% hype score - one of the most anticipated releases! ⭐`,
    ]
    return predictions[Math.floor(Math.random() * predictions.length)]
  }

  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            <span className="bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
              Interactive Demo
            </span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance">
            Click on games to explore features and generate AI predictions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={excitement[game.id] ? "animate-excitement" : ""}
            >
              <Card className="overflow-hidden border-2 hover:border-primary/50 transition-all cursor-pointer group">
                <div className="relative">
                  <img
                    src={game.cover || "/placeholder.svg"}
                    alt={game.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-2 right-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="bg-secondary/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            {game.hypeLevel}%
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Community Hype Level</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-balance">{game.title}</h3>

                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="bg-muted rounded-lg p-4 mb-4 hover:bg-muted/70 transition-colors">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              Countdown Timer
                            </span>
                          </div>
                          <div className="text-3xl font-bold text-primary">{game.daysLeft} days</div>
                          <div className="w-full bg-background rounded-full h-2 mt-3">
                            <div
                              className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
                              style={{ width: `${Math.max(10, 100 - game.daysLeft)}%` }}
                            />
                          </div>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Real-time countdown to release date</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <Button
                    onClick={() => generatePrediction(game.id)}
                    className="w-full bg-gradient-to-r from-secondary to-accent hover:opacity-90 text-white"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate AI Prediction
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {showPrediction && selectedGame && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-8"
            >
              <Card className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/50 p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
                      AI Prediction
                      <span className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full">NEW</span>
                    </h4>
                    <p className="text-foreground leading-relaxed">
                      {getPredictionText(games.find((g) => g.id === selectedGame)!)}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <Button
            onClick={onNext}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full"
          >
            See Your Waiting List
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
