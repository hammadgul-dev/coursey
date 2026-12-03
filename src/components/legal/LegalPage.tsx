import Link from "next/link"
import {ArrowLeft} from "lucide-react"

export default function LegalPage({title, intro, updated, sections}: any) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href="/"
        className="group inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
        Back To Home
      </Link>

      <header className="fade-up mt-8">
        <span className="rounded-full border border-gray-200 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:border-zinc-800 dark:text-indigo-400">
          Legal
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
          {title}
        </h1>
        <div className="bar-grow mt-5 h-1 w-16 rounded-full bg-indigo-600" />
        <p className="mt-5 text-sm leading-relaxed text-gray-600 sm:text-base dark:text-zinc-400">
          {intro}
        </p>
        <p className="mt-2 text-xs text-gray-500 dark:text-zinc-500">
          Last Updated: {updated}
        </p>
      </header>

      <div className="mt-10 space-y-4">
        {(sections || []).map((s: any, i: number) => (
          <section
            key={s?.title}
            className="fade-up rounded-xl border border-gray-200 bg-white p-5 transition-colors duration-300 hover:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-indigo-500"
            style={{animationDelay: `${Math.min(i, 6) * 60}ms`}}
          >
            <h2 className="flex items-center gap-3 text-base font-semibold text-gray-900 dark:text-white">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                {i + 1}
              </span>
              {s?.title}
            </h2>
            {(s?.paragraphs || []).map((p: string, j: number) => (
              <p
                key={j}
                className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-zinc-400"
              >
                {p}
              </p>
            ))}
            {(s?.points || []).length > 0 && (
              <ul className="mt-3 space-y-2">
                {(s?.points || []).map((p: string, j: number) => (
                  <li
                    key={j}
                    className="flex gap-2.5 text-sm leading-relaxed text-gray-600 dark:text-zinc-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </main>
  )
}
