import {getCourses, getCategories} from "@/lib/courses"
import {courseQuerySchema} from "@/validations/course"
import CoursesExplorer from "./_components/catalog/CoursesExplorer"

let levels = [
  {label: "All Levels"},
  {label: "Beginner"},
  {label: "Intermediate"},
  {label: "Advanced"},
]

function pick(v: any) {
  let value = Array.isArray(v) ? v[0] : v
  return typeof value === "string" ? value.trim() : ""
}

function StudyPattern() {
  let fade = "linear-gradient(to bottom, black 35%, transparent 100%)"
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[360px] overflow-hidden"
      style={{maskImage: fade, WebkitMaskImage: fade}}
    >
      <svg
        className="h-full w-full text-indigo-500/20 dark:text-indigo-400/15"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="study-pattern"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="12" y="12" width="22" height="28" rx="3" />
              <path d="M17 20h12M17 26h12M17 32h7" />
              <path d="M70 20h18a4 4 0 0 1 4 4v22H74a4 4 0 0 1-4-4z" />
              <path d="M70 20v22" />
              <path d="M20 90l22-22 8 8-22 22-10 2z" />
              <path d="M38 72l8 8" />
              <circle cx="92" cy="92" r="6" />
              <path d="M104 62l4 4M108 62l-4 4" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#study-pattern)" />
      </svg>
    </div>
  )
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<any>
}) {
  let sp: any = await searchParams

  let raw: any = {limit: "9"}
  let q = pick(sp?.q)
  let cat = pick(sp?.cat)
  let level = pick(sp?.level)
  let page = pick(sp?.page)
  if (q) raw.search = q
  if (cat) raw.category = cat
  if (level) raw.level = level
  if (page) raw.page = page

  let parsed = courseQuerySchema.safeParse(raw)
  let params: any = parsed.success ? parsed.data : {page: 1, limit: 9}

  let data: any = await getCourses(params)
  let cats: any = await getCategories()
  let categories = [{label: "All Topics"}, ...cats]

  return (
    <div className="relative">
      <StudyPattern />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-6 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-2 duration-500">
          <h1 className="mb-2 text-3xl font-bold sm:text-4xl">
            Browse Courses
          </h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Explore text-first courses written by instructors and reviewed by
            our admin team. Zero video fluff, distraction-free reading, and
            interactive code checkpoints.
          </p>
        </div>

        <CoursesExplorer
          courses={data?.courses || []}
          total={data?.total || 0}
          page={data?.page || 1}
          totalPages={data?.totalPages || 1}
          pageSize={9}
          categories={categories}
          levels={levels}
          initialQuery={params?.search || ""}
          cat={params?.category || ""}
          level={params?.level || ""}
        />
      </div>
    </div>
  )
}
