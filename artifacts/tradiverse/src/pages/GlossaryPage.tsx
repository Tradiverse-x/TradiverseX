import { useState } from "react";
import { Search, BookMarked } from "lucide-react";
import { glossaryTerms } from "@/data/glossary";
import { cn } from "@/lib/utils";

const categoryColors: Record<string, string> = {
  "Technical Analysis": "bg-blue-50 text-blue-700 border-blue-100",
  "Order Types": "bg-violet-50 text-violet-700 border-violet-100",
  "Market Concepts": "bg-amber-50 text-amber-700 border-amber-100",
  "Risk Management": "bg-rose-50 text-rose-700 border-rose-100",
};

export default function GlossaryPage() {
  const [query, setQuery] = useState("");

  const filtered = glossaryTerms.filter(
    (t) =>
      t.term.toLowerCase().includes(query.toLowerCase()) ||
      t.definition.toLowerCase().includes(query.toLowerCase()) ||
      t.category.toLowerCase().includes(query.toLowerCase())
  );

  const categories = [...new Set(glossaryTerms.map((t) => t.category))];

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium mb-2">
          <BookMarked className="w-4 h-4" />
          <span>Reference</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Glossary</h1>
        <p className="text-slate-500 text-sm sm:text-base max-w-lg">
          Essential trading terms explained in clear, plain language. Search to find any definition instantly.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
        <input
          type="search"
          placeholder="Search terms, definitions, or categories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-shadow shadow-sm"
        />
      </div>

      {/* Category filters */}
      {!query && (
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setQuery(cat)}
              className={cn("text-xs font-medium px-3 py-1 rounded-full border transition-colors hover:opacity-80", categoryColors[cat] || "bg-slate-100 text-slate-600 border-slate-200")}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <Search className="w-8 h-8 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No terms found for "{query}"</p>
          <button onClick={() => setQuery("")} className="mt-2 text-sm text-emerald-600 hover:underline">Clear search</button>
        </div>
      ) : (
        <div className="space-y-3">
          {query && (
            <p className="text-xs text-slate-400 px-1">{filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{query}"</p>
          )}
          {filtered.map((term) => (
            <div key={term.term} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-slate-200 hover:shadow-md transition-all p-5">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-base font-bold text-slate-900">{term.term}</h3>
                <span className={cn("text-[10px] font-semibold px-2.5 py-1 rounded-full border flex-shrink-0 mt-0.5", categoryColors[term.category] || "bg-slate-100 text-slate-500 border-slate-200")}>
                  {term.category}
                </span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">{term.definition}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
