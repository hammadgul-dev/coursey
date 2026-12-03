"use client"

import Link from "next/link"
import {Home, RotateCcw} from "lucide-react"
import NotFoundScene from "@/components/not-found/NotFoundScene"

export default function ErrorPage({reset}: any) {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center overflow-hidden px-5 py-12 text-center">
      <div className="fade-up w-full">
        <NotFoundScene label="500" />
      </div>

      <span
        className="fade-up rounded-full border border-gray-200 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:border-zinc-800 dark:text-indigo-400"
        style={{animationDelay: "100ms"}}
      >
        Error 500
      </span>
      <h1
        className="fade-up mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white"
        style={{animationDelay: "180ms"}}
      >
        Something Went Wrong
      </h1>
      <p
        className="fade-up mt-3 max-w-md text-sm leading-relaxed text-gray-600 sm:text-base dark:text-zinc-400"
        style={{animationDelay: "260ms"}}
      >
        An unexpected error happened on our side. Try again, or head back home.
      </p>

      <div
        className="fade-up mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        style={{animationDelay: "340ms"}}
      >
        <button
          type="button"
          onClick={() => reset()}
          className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-indigo-700 active:scale-95 sm:w-auto"
        >
          <RotateCcw className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-180" />
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-all duration-200 hover:border-indigo-500 hover:text-indigo-600 active:scale-95 sm:w-auto dark:border-zinc-800 dark:bg-transparent dark:text-white dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          <Home className="h-4 w-4" />
          Go Home
        </Link>
      </div>
    </main>
  )
}
