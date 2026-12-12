import Link from "next/link"
import {motion} from "framer-motion"
import {Star, BookOpen} from "lucide-react"

let gradients = [
  "from-indigo-500 to-violet-600",
  "from-violet-500 to-fuchsia-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-cyan-500 to-blue-600",
  "from-rose-500 to-pink-600",
]

let levelLabels: any = {
  BEGINNER: "Beginner",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
}

let levelCls: any = {
  BEGINNER: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  INTERMEDIATE: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  ADVANCED: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
}

function gradientFor(text: string) {
  let sum = 0
  for (let ch of text || "") sum += ch.charCodeAt(0)
  return gradients[sum % gradients.length]
}

export default function CourseCard({c, i}: {c: any; i: number}) {
  let letter = (c?.title || "C").trim().charAt(0).toUpperCase()

  return (
    <motion.div
      initial={{opacity: 0, y: 12}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.3, delay: i * 0.04}}
      className="h-full"
    >
      <Link
        href={`/courses/${c?.id}`}
        className="group flex h-full cursor-pointer flex-col rounded-2xl border border-border bg-card p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4F46E5]/50 hover:shadow-md hover:shadow-[#4F46E5]/5 active:scale-[0.99]"
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-xl">
          {c?.cover ? (
            <img
              src={c.cover}
              alt={c?.title || "Course Cover"}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradientFor(c?.title || "")}`}
            >
              <span className="text-4xl font-bold text-white/90">{letter}</span>
            </div>
          )}
          {c?.reviewsCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              <Star size={11} className="fill-amber-400 text-amber-400" />
              {c.rating}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3">
          <h3 className="mb-1 line-clamp-2 text-sm font-semibold transition-colors duration-200 group-hover:text-[#4F46E5]">
            {c?.title}
          </h3>
          <p className="mb-3 line-clamp-2 text-xs text-muted-foreground">
            {c?.description}
          </p>
          <div className="mt-auto flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <BookOpen size={12} /> {c?.lessonsCount || 0} Lessons
            </span>
            <span
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${levelCls[c?.level] || ""}`}
            >
              {levelLabels[c?.level] || ""}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
