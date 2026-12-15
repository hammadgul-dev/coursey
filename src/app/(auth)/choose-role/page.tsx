"use client"
import {useState} from "react"
import {motion} from "framer-motion"
import toast from "react-hot-toast"
import {signOut, useSession} from "next-auth/react"
import {Check, GraduationCap, PencilLine} from "lucide-react"
import {request} from "@/lib/request"

let options = [
  {
    id: "STUDENT",
    label: "Student",
    icon: GraduationCap,
    text: "Learn From Published Courses, Track Your Progress And Use AI Study Tools",
  },
  {
    id: "INSTRUCTOR",
    label: "Instructor",
    icon: PencilLine,
    text: "Build Courses With AI Helpers And Publish Them After A Quick Review",
  },
]

export default function ChooseRolePage() {
  let {data, update} = useSession()
  let [role, setRole] = useState("STUDENT")
  let [loading, setLoading] = useState(false)
  let firstName = String((data?.user as any)?.name || "").split(" ")[0] || ""

  let submit = async () => {
    if (loading) return
    setLoading(true)
    let res: any = await request("/api/auth/choose-role", "POST", {role})
    if (!res?.ok) {
      toast.error(res?.error || "Something Went Wrong")
      setLoading(false)
      return
    }
    try {
      await update()
    } catch (e) {}
    toast.success("Welcome To Coursey")
    window.location.href =
      role === "INSTRUCTOR" ? "/instructor-dashboard" : "/student-dashboard"
  }

  return (
    <motion.div
      initial={{opacity: 0, scale: 0.97}}
      animate={{opacity: 1, scale: 1}}
      transition={{duration: 0.35}}
      className="w-full rounded-xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="mb-4 text-center">
        <div className="mb-2 flex items-center justify-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4F46E5] text-white">
            <GraduationCap size={16} />
          </span>
          <span className="font-semibold">Coursey</span>
        </div>
        <h1 className="text-xl font-semibold">
          {firstName ? "Welcome, " + firstName : "Choose Your Role"}
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Pick How You Want To Use Coursey. This Choice Cannot Be Changed Later
        </p>
      </div>

      <div className="space-y-2.5" role="radiogroup">
        {options.map((o: any, i: number) => {
          let active = role === o.id
          let Icon = o.icon
          return (
            <motion.button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={active}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.3, delay: 0.1 + i * 0.07}}
              whileTap={{scale: 0.98}}
              onClick={() => setRole(o.id)}
              className={`relative flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                active
                  ? "border-[#4F46E5] bg-[#4F46E5]/5 ring-4 ring-[#4F46E5]/10"
                  : "border-border hover:border-[#4F46E5]/50"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                  active
                    ? "bg-[#4F46E5] text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <Icon size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{o.label}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {o.text}
                </span>
              </span>
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                  active ? "border-[#4F46E5] bg-[#4F46E5]" : "border-border"
                }`}
              >
                <Check
                  size={12}
                  strokeWidth={3}
                  className={`text-white transition-all duration-200 ${
                    active ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  }`}
                />
              </span>
            </motion.button>
          )
        })}
      </div>

      <motion.button
        whileTap={{scale: 0.98}}
        type="button"
        onClick={submit}
        disabled={loading}
        className="mt-4 h-10 w-full cursor-pointer rounded-xl bg-[#4F46E5] text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4338CA] hover:shadow-md hover:shadow-[#4F46E5]/30 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Saving..." : "Continue"}
      </motion.button>

      <button
        type="button"
        onClick={() => signOut({callbackUrl: "/login"})}
        className="mt-3 w-full cursor-pointer text-center text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        Use A Different Account
      </button>
    </motion.div>
  )
}
