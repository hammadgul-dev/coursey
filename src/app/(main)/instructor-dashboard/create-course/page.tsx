import {redirect} from "next/navigation"
import {AlertTriangle, Info} from "lucide-react"
import {getSessionUser} from "@/lib/session"
import {getEditorData} from "@/lib/editor"
import CourseEditor from "@/components/instructor-dashboard/CourseEditor"

let statusStyle: any = {
  draft:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
  rejected:
    "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20",
  published:
    "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20",
}

export default async function CreateCoursePage({
  searchParams,
}: {
  searchParams: Promise<any>
}) {
  let params = await searchParams
  let id = typeof params?.id === "string" ? params.id : ""

  let sessionUser: any = await getSessionUser()
  let userId: string | null = sessionUser?.id || null
  if (!userId) redirect("/login")

  let data: any = await getEditorData(userId, id)
  if (data?.state === "denied") redirect("/")
  if (data?.state === "missing") redirect("/instructor-dashboard")

  let course: any = data?.course || null
  if (course && !["DRAFT", "REJECTED", "PUBLISHED"].includes(course?.status)) {
    redirect("/instructor-dashboard")
  }

  let isEdit = !!course?.id
  let status = (course?.status || "DRAFT").toLowerCase()

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      {status === "rejected" && course?.rejectionReason && (
        <div
          className="fade-up mb-6 flex gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 dark:border-rose-500/20 dark:bg-rose-500/10"
          style={{animationDelay: "0ms"}}
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <div>
            <p className="text-sm font-semibold text-rose-700 dark:text-rose-400">
              Rejection Feedback From Admin
            </p>
            <p className="mt-1 text-sm text-rose-600 dark:text-rose-300">
              {course?.rejectionReason}
            </p>
          </div>
        </div>
      )}

      {status === "published" && (
        <div
          className="fade-up mb-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/20 dark:bg-amber-500/10"
          style={{animationDelay: "0ms"}}
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">
              Published Course: Only Text Edits Allowed
            </p>
            <p className="mt-1 text-sm text-amber-600 dark:text-amber-300">
              Changes go live immediately. Modules, lessons and checkpoints
              cannot be added, removed or reordered.
            </p>
          </div>
        </div>
      )}

      <div className="fade-up mb-6" style={{animationDelay: "80ms"}}>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {isEdit ? "Edit Course" : "Create Course"}
          </h1>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyle[status] || statusStyle.draft}`}
          >
            {status}
          </span>
        </div>
        <p className="mt-1 text-sm text-gray-500 dark:text-zinc-400">
          Craft text-first lessons. All courses are open and free.
        </p>
      </div>

      <div className="fade-up" style={{animationDelay: "160ms"}}>
        <CourseEditor key={course?.id || "new"} course={course} />
      </div>
    </main>
  )
}
