"use client"

import {motion} from "framer-motion"
import {BookOpen, Sparkles, ShieldCheck} from "lucide-react"

let stats = [
  {
    label: "Text-First Courses",
    sub: "Bite-sized, reading-first modules",
    icon: BookOpen,
  },
  {
    label: "AI Study Helpers",
    sub: "Chat, summary and quiz for every lesson",
    icon: Sparkles,
  },
  {
    label: "Admin-Reviewed Content",
    sub: "Every course is checked before it goes live",
    icon: ShieldCheck,
  },
]

let container = {
  hidden: {},
  show: {
    transition: {staggerChildren: 0.15},
  },
}

let item = {
  hidden: {opacity: 0, y: 24},
  show: {
    opacity: 1,
    y: 0,
    transition: {duration: 0.5, ease: "easeOut" as const},
  },
}

export default function Stats() {
  return (
    <section className="bg-surface-tint py-10">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{once: true}}
        className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {stats.map((stat) => {
          let Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              variants={item}
              whileHover={{y: -4}}
              className="bg-background border border-border rounded-xl p-6 text-center transition-colors duration-200 hover:border-primary/40"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5" />
              </div>
              <p className="font-bold text-lg">{stat.label}</p>
              <p className="text-text-muted text-sm">{stat.sub}</p>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
