"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"

type WeightEntry = {
  date: string
  weight: number
}

export default function Home() {
  const [weight, setWeight] = useState("")
  const [weights, setWeights] = useState<WeightEntry[]>([])
  const [goal, setGoal] = useState(62)
  const allValues = [...weights.map(w => w.weight), goal]
  const [height, setHeight] = useState(172)


  useEffect(() => {
    const savedData = localStorage.getItem("taro-weights")
    if (savedData) {
      setWeights(JSON.parse(savedData))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("taro-weights", JSON.stringify(weights))
  }, [weights])

  const latestWeight = weights.length > 0
  ? weights[weights.length - 1].weight
  : null

const bmi =
  latestWeight && height
    ? (latestWeight / ((height / 100) ** 2)).toFixed(1)
    : null

    const bmiColor =
  bmi && Number(bmi) < 18.5
    ? "text-blue-400"
    : bmi && Number(bmi) < 25
    ? "text-green-400"
    : "text-red-400"


  const handleSave = () => {
    if (!weight) return

    const today = new Date().toLocaleDateString()

    const newEntry: WeightEntry = {
      date: today,
      weight: Number(weight),
    }

    setWeights([...weights, newEntry])
    setWeight("")
  }

  const handleDelete = (indexToDelete: number) => {
    const updatedWeights = weights.filter(
      (_, index) => index !== indexToDelete
    )
    setWeights(updatedWeights)
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white p-8 overflow-hidden">
  
  {/* 背景グロー */}
  <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600 opacity-30 blur-[150px] rounded-full"></div>
      <div className="max-w-3xl mx-auto">

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-8 text-center tracking-tight"
        >
          TaroFit
        </motion.h1>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-zinc-900/60 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-zinc-800 mb-8"
        >
          <h2 className="text-xl mb-4 font-semibold">今日の体重</h2>

          <div className="flex gap-3">
            <input
              type="number"
              placeholder="体重 (kg)"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="flex-1 px-4 py-2 rounded-xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleSave}
              className="px-6 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 transition font-medium"
            >
              保存
            </motion.button>
          </div>
          <div className="mt-4">
  <input
    type="number"
    placeholder="目標体重 (kg)"
    value={goal}
    onChange={(e) => setGoal(Number(e.target.value))}
    className="w-full px-4 py-2 rounded-xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
  />
</div> 

<div className="mt-4">
  <input
    type="number"
    placeholder="身長 (cm)"
    value={height}
    onChange={(e) => setHeight(Number(e.target.value))}
    className="w-full px-4 py-2 rounded-xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
  />
</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-zinc-900/60 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-zinc-800 mb-8"
        >
          <h2 className="text-xl mb-4 font-semibold">体重推移</h2>

          <div className="w-full h-72">
            <ResponsiveContainer>
              <LineChart data={weights}>
              <ReferenceLine
                y={goal}
                stroke="#22c55e"
                strokeDasharray="5 5"
                label="Goal"
                />
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="date" stroke="#aaa" />
                <YAxis
                  stroke="#aaa"
                  domain={[
                    Math.min(...allValues) - 2,
                    Math.max(...allValues) + 2,
                  ]}
                />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="#a855f7"
                  strokeWidth={3}
                />
                
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="bg-zinc-900/60 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-zinc-800">
          <h2 className="text-xl mb-4 font-semibold">履歴</h2>

          {bmi && (
            <div className="mb-4 p-4 bg-zinc-800 rounded-xl">
              <p className="text-sm text-zinc-400">現在のBMI</p>
              <p className={`text-2xl font-bold ${bmiColor}`}>
                {bmi}
            </p>
            </div>
          )}

          <ul className="space-y-2">
  <AnimatePresence>
    {weights.map((entry, index) => (
      <motion.li
        key={entry.date + entry.weight}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        layout
        className="flex justify-between items-center bg-zinc-800 px-4 py-2 rounded-xl"
      >
        <span>
          {entry.date} - {entry.weight} kg
        </span>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => handleDelete(index)}
          className="text-sm px-3 py-1 rounded-lg bg-red-600 hover:bg-red-500 transition"
        >
          削除
        </motion.button>
      </motion.li>
    ))}
  </AnimatePresence>
</ul>
        </div>

      </div>
    </div>
  )
}
