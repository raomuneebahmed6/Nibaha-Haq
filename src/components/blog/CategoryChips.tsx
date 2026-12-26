import Link from "next/link";
import { getCategoriesInUse } from "@/lib/data/blog";
import { cn } from "@/lib/utils";

export function CategoryChips({ active }: { active?: string }) {
  const cats = getCategoriesInUse();
  return (
    <nav aria-label="Blog categories" className="flex flex-wrap gap-2">
      <Link
        href="/blog"
        className={cn(
          "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
          !active ? "border-primary bg-primary text-white" : "border-border bg-white text-ink/70 hover:border-primary/40",
        )}
      >
        All
      </Link>
      {cats.map((c) => (
        <Link
          key={c.slug}
          href={`/blog/category/${c.slug}`}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
            active === c.slug
              ? "border-primary bg-primary text-white"
              : "border-border bg-white text-ink/70 hover:border-primary/40",
          )}
        >
          {c.name} <span className="opacity-60">({c.count})</span>
        </Link>
      ))}
    </nav>
  );
}
