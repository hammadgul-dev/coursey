"use client"
import {Search, X} from "lucide-react"

export default function SearchBar({query, onChange}: any) {
  let value = query || ""
  return (
    <div className="relative mx-auto mb-8 w-full max-w-2xl sm:mb-12">
      <Search
        size={17}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
      />
      <input
        value={value}
        onChange={(ev) => onChange(ev.target.value)}
        placeholder="Search Courses Or Topics"
        aria-label="Search Courses"
        className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-10 text-base outline-none transition-all duration-200 placeholder:text-muted-foreground/60 focus:border-[#4F46E5] focus:ring-4 focus:ring-[#4F46E5]/10 sm:text-sm"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear Search"
          className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground active:scale-90"
        >
          <X size={15} />
        </button>
      ) : null}
    </div>
  )
}
