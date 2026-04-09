import { useState } from "react";
import { Search, BookMarked } from "lucide-react";
import { glossaryTerms } from "@/data/glossary";
import { cn } from "@/lib/utils";

const categoryColors: Record<string, string> = {
  "Technical Analysis": "bg-neutral-800 text-white border-neutral-700",
  "Order Types": "bg-neutral-200 text-neutral-700 border-neutral-300",
  "Market Concepts": "bg-neutral-100 text-neutral-600 border-neutral-200",
  "Risk Management": "bg-neutral-900 text-white border-neutral-800",
  "Indicators": "bg-neutral-700 text-white border-neutral-600",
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
        <div className="flex items-center gap-2 text-neutral-500 text-sm font-medium mb-2">
          <BookMarked className="w-4 h-4" />
          <span>Reference</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Glossary</h1>
        <p className="text-neutral-500 text-sm sm:text-base max-w-lg">
          Essential trading terms explained in clear, plain language. Search to find any definition instantly.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
        <input
          type="search"
          placeholder="Search terms, definitions, or categories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white border border-neutral-200 rounded-xl text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-neutral-400 transition-shadow shadow-sm"
        />
      </div>

      {/* Category filters */}
      {!query && (
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setQuery(cat)}
              className={cn("text-[10px] font-semibold px-3 py-1 rounded-full border transition-colors hover:opacity-80", categoryColors[cat] || "bg-neutral-100 text-neutral-600 border-neutral-200")}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-neutral-200">
          <Search className="w-8 h-8 text-neutral-300 mx-auto mb-3" />
          <p className="text-neutral-500 font-medium">No terms found for "{query}"</p>
          <button onClick={() => setQuery("")} className="mt-2 text-sm text-neutral-900 font-semibold hover:underline">Clear search</button>
        </div>
      ) : (
        <div className="space-y-3">
          {query && (
            <p className="text-xs text-neutral-400 px-1">{filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{query}"</p>
          )}
          {filtered.map((term) => (
            <div key={term.term} className="bg-white rounded-2xl border border-neutral-200 shadow-sm hover:border-neutral-300 hover:shadow-md transition-all p-5">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-base font-bold text-neutral-900">{term.term}</h3>
                <span className={cn("text-[10px] font-semibold px-2.5 py-1 rounded-full border flex-shrink-0 mt-0.5", categoryColors[term.category] || "bg-neutral-100 text-neutral-500 border-neutral-200")}>
                  {term.category}
                </span>
              </div>
              <p className="text-sm text-neutral-500 leading-relaxed">{term.definition}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
