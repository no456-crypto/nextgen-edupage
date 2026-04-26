import { useEffect, useRef, useState } from "react";
import { Search, X, Sparkles, Loader2, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

type Result = { path: string; title: string; reason: string };

export function SmartSearch({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!query.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const resp = await fetch("/api/smart-search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query }),
        });
        const data = await resp.json();
        setResults(data.results || []);
        setSearched(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div
        className="mx-auto mt-[10vh] w-[92vw] max-w-2xl rounded-2xl bg-card border border-border shadow-glow overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
          <Sparkles className="h-5 w-5 text-primary" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: where can I see fees, contact admissions, sports…"
            className="flex-1 bg-transparent text-base focus:outline-none placeholder:text-muted-foreground"
          />
          {loading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
          <button onClick={onClose} className="h-8 w-8 grid place-items-center rounded-lg hover:bg-muted" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query.trim() && (
            <div className="px-4 py-8 text-center text-sm text-muted-foreground">
              <Search className="h-6 w-6 mx-auto mb-2 opacity-50" />
              AI-powered search — ask in your own words.
            </div>
          )}
          {query.trim() && searched && results.length === 0 && !loading && (
            <div className="px-4 py-6 text-center text-sm text-muted-foreground">
              No matches found.
            </div>
          )}
          {results.map((r) => (
            <Link
              key={r.path}
              to={r.path}
              onClick={onClose}
              className="flex items-start gap-3 rounded-xl px-3 py-3 hover:bg-muted group"
            >
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">{r.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{r.reason}</div>
                <div className="text-[10px] text-primary/70 mt-1 font-mono">{r.path}</div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
