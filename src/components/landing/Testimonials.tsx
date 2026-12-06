"use client"

import {motion} from "framer-motion"
import {Clock, MessageCircle, PenLine} from "lucide-react"

let points = [
  {
    title: "Read At Your Own Pace",
    text: "No video timelines. Open a lesson, read, pause, and come back anytime. Your progress is saved lesson by lesson.",
    icon: Clock,
  },
  {
    title: "Ask Your Lesson",
    text: "Stuck on a paragraph? Chat with the AI about the lesson you are reading, or get a quick summary and a practice quiz.",
    icon: MessageCircle,
  },
  {
    title: "Teach With AI Help",
    text: "Instructors can draft lessons, outlines and checkpoints with AI, then review everything before submitting for approval.",
    icon: PenLine,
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

export default function Testimonials() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-20">
      <motion.h2
        initial={{opacity: 0, y: 10}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.5}}
        className="text-3xl font-bold text-center mb-10"
      >
        Built For Focused Learning
      </motion.h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{once: true}}
        className="grid md:grid-cols-3 gap-6"
      >
        {points.map((p) => {
          let Icon = p.icon
          return (
            <motion.div
              key={p.title}
              variants={item}
              whileHover={{y: -6}}
              className="bg-card border border-border rounded-xl p-6 transition-colors duration-200 hover:border-primary/40"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <p className="font-semibold mb-2">{p.title}</p>
              <p className="text-text-secondary text-sm text-justify">
                {p.text}
              </p>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
