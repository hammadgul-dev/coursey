"use client"

import "./globals.css"

export default function GlobalError({reset}: any) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen items-center justify-center bg-white px-5 text-center dark:bg-zinc-950">
        <div className="max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Something Went Wrong
          </h1>
          <p className="mt-3 text-sm text-gray-600 dark:text-zinc-400">
            A critical error happened. Please try again.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => reset()}
              className="w-full cursor-pointer rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-indigo-700 active:scale-95 sm:w-auto"
            >
              Try Again
            </button>
            <a
              href="/"
              className="w-full cursor-pointer rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-900 transition-all duration-200 hover:border-indigo-500 active:scale-95 sm:w-auto dark:border-zinc-800 dark:text-white"
            >
              Go Home
            </a>
          </div>
        </div>
      </body>
    </html>
  )
}
