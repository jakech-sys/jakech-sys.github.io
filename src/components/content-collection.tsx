import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCollection, collectionNames } from "@/lib/content";
import type { ContentKind } from "@/lib/content-schema";
import { profile } from "@/config/profile";
const descriptions = {
  projects:
    "Selected infrastructure and cloud engineering projects with implementation details and submitted reports.",
  labs: "Practical experiments in computing infrastructure and system behavior.",
  notes: "Technical explanations, observations, and lessons from continuous learning.",
};
export function ContentCollection({ kind }: { kind: ContentKind }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const collection = getCollection(kind);
  const numberedEntries = collection.filter((entry) => entry.order !== undefined).length;
  const categories = ["All", ...new Set(collection.flatMap((entry) => entry.categories))];
  const filtered = collection.filter(
    (entry) =>
      (category === "All" || entry.categories.includes(category)) &&
      `${entry.title} ${entry.summary} ${entry.body}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="site-container page-content">
      <p className="eyebrow">SELECTED WORK</p>
      <h1 className="page-title">{collectionNames[kind]}</h1>
      <p className="page-lead">{descriptions[kind]}</p>
      {collection.length === 0 ? (
        <div className="empty-collection">
          <p>No entries have been published yet.</p>
          <Button asChild variant="outline">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <Github />
              Visit my GitHub
              <ArrowUpRight />
            </a>
          </Button>
        </div>
      ) : (
        <>
          <div className="collection-tools">
            <div className="search-field">
              <Search size={18} />
              <Input
                aria-label={`Search ${collectionNames[kind]}`}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search entries"
              />
            </div>
            <div className="category-filters">
              {categories.map((item) => (
                <Button
                  key={item}
                  variant={item === category ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCategory(item)}
                  aria-pressed={item === category}
                >
                  {item}
                </Button>
              ))}
            </div>
          </div>
          <div className="content-list">
            {filtered.map((entry) => (
              <article key={entry.slug}>
                <div className="entry-meta">
                  <span>
                    {entry.order
                      ? `Project ${String(numberedEntries - entry.order + 1).padStart(2, "0")}`
                      : "Work"}
                    {" / "}
                    {entry.categories.join(" / ")}
                  </span>
                  <span>{entry.status ?? `${entry.readingTime} min read`}</span>
                </div>
                <Link
                  to={
                    kind === "projects"
                      ? "/projects/$slug/"
                      : kind === "labs"
                        ? "/labs/$slug/"
                        : "/notes/$slug/"
                  }
                  params={{ slug: entry.slug }}
                  className="entry-title"
                >
                  {entry.title}
                  <ArrowUpRight size={20} />
                </Link>
                <p>{entry.summary}</p>
                {entry.report && (
                  <a
                    href={entry.report}
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View project report
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {entry.repository && (
                  <a
                    href={entry.repository}
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View team repository on GitHub
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {entry.date && <time dateTime={entry.date}>{entry.date}</time>}
              </article>
            ))}
            {filtered.length === 0 && (
              <p className="py-8 text-muted-foreground">No entries match your search.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
