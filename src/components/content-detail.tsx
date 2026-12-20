import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import { ArrowLeft, ArrowUpRight, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCollection, collectionNames, headingId } from "@/lib/content";
import type { ContentEntry } from "@/lib/content-schema";
function textContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textContent).join("");
  if (node && typeof node === "object" && "props" in node)
    return textContent((node.props as { children?: ReactNode }).children);
  return "";
}
function CodeBlock({ children }: { children?: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(textContent(children));
      setCopied(true);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }
  return (
    <div className="code-block">
      <Button
        variant="ghost"
        size="icon"
        onClick={copy}
        aria-label={copied ? "Code copied" : "Copy code"}
        title={copied ? "Code copied" : "Copy code"}
      >
        {copied ? <Check /> : <Copy />}
      </Button>
      <pre>{children}</pre>
      {failed && <p role="status">Copy unavailable. Select the code to copy it.</p>}
    </div>
  );
}
export function ContentDetail({ entry }: { entry: ContentEntry }) {
  const headings = entry.body
    .split("\n")
    .filter((line) => /^#{2,3} /.test(line))
    .map((line) => line.replace(/^#+ /, ""));
  const collection = getCollection(entry.kind);
  const index = collection.findIndex((item) => item.slug === entry.slug);
  const adjacent = [collection[index - 1], collection[index + 1]].filter(
    (item): item is ContentEntry => Boolean(item),
  );
  const related = collection
    .filter(
      (item) =>
        item.slug !== entry.slug &&
        item.categories.some((category) => entry.categories.includes(category)),
    )
    .slice(0, 3);
  const destination =
    entry.kind === "projects"
      ? "/projects/$slug/"
      : entry.kind === "labs"
        ? "/labs/$slug/"
        : "/notes/$slug/";
  return (
    <article className="site-container page-content">
      <Link
        to={entry.kind === "projects" ? "/projects/" : entry.kind === "labs" ? "/labs/" : "/notes/"}
        className="text-link"
      >
        <ArrowLeft size={16} />
        {collectionNames[entry.kind]}
      </Link>
      <header className="article-header">
        <h1 className="page-title">{entry.title}</h1>
        <p className="page-lead">{entry.summary}</p>
        <div className="entry-meta">
          {entry.kind !== "projects" && entry.date && (
            <time dateTime={entry.date}>{entry.date}</time>
          )}
          {entry.kind !== "projects" && entry.updated && <span>Updated {entry.updated}</span>}
          {entry.kind === "notes" && <span>{entry.readingTime} min read</span>}
          {entry.status && entry.status !== "Completed" && <span>{entry.status}</span>}
        </div>
        {entry.cover && <img className="article-cover" src={entry.cover} alt={entry.title} />}
      </header>
      <div className="article-layout">
        <div className="prose">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeKatex, rehypeHighlight]}
            components={{
              pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
              h2: ({ children }) => <h2 id={headingId(textContent(children))}>{children}</h2>,
              h3: ({ children }) => <h3 id={headingId(textContent(children))}>{children}</h3>,
              a: ({ children, href }) => (
                <a
                  href={href}
                  {...(href?.startsWith("https://")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {children}
                </a>
              ),
              img: ({ src, alt }) => <img src={src} alt={alt ?? ""} loading="lazy" />,
            }}
          >
            {entry.body}
          </ReactMarkdown>
        </div>
        {headings.length > 0 && (
          <aside className="article-toc">
            {headings.map((heading, i) => (
              <a key={`${heading}-${i}`} href={`#${headingId(heading)}`}>
                {heading}
              </a>
            ))}
          </aside>
        )}
      </div>
      <div className="article-links">
        {entry.report && (
          <Button variant="outline" asChild>
            <a href={entry.report} target="_blank" rel="noopener noreferrer">
              View project report
              <ArrowUpRight />
            </a>
          </Button>
        )}
        {entry.repository && (
          <Button variant="outline" asChild>
            <a href={entry.repository} target="_blank" rel="noopener noreferrer">
              View team repository on GitHub
              <ArrowUpRight />
            </a>
          </Button>
        )}
        {entry.demo && (
          <Button variant="outline" asChild>
            <a href={entry.demo} target="_blank" rel="noopener noreferrer">
              Live demonstration
              <ArrowUpRight />
            </a>
          </Button>
        )}
      </div>
      {related.length > 0 && (
        <section className="related-entries">
          <h2>Related entries</h2>
          {related.map((item) => (
            <Link
              className="text-link"
              to={destination}
              params={{ slug: item.slug }}
              key={item.slug}
            >
              {item.title}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </section>
      )}
      <nav
        className="adjacent-entries"
        aria-label={entry.kind === "projects" ? "Project navigation" : "Adjacent entries"}
      >
        {adjacent.map((item) => (
          <Link className="text-link" key={item.slug} to={destination} params={{ slug: item.slug }}>
            {entry.kind === "projects"
              ? collection.indexOf(item) < index
                ? "Previous project: "
                : "Next project: "
              : collection.indexOf(item) < index
                ? "Newer: "
                : "Older: "}
            {item.title}
            <ArrowUpRight size={16} />
          </Link>
        ))}
      </nav>
    </article>
  );
}
