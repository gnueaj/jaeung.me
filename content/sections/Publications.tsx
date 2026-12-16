import { PublicationItem } from "@/components/items";
import { data, type Publication } from "@/data";

const byYear = new Map<number, Publication[]>();
for (const paper of data.publications().publications) {
  const papers = byYear.get(paper.displayYear) ?? [];
  papers.push(paper);
  byYear.set(paper.displayYear, papers);
}
const groups = [...byYear].sort(([a], [b]) => b - a);

export default function Publications() {
  return (
    <div className="flex flex-col gap-6">
      {groups.map(([year, papers]) => (
        <section
          key={year}
          aria-labelledby={`publications-${year}`}
          className="flex flex-col gap-2">
          <h3
            id={`publications-${year}`}
            className="not-prose flex items-center gap-3 text-base font-semibold text-zinc-500 tabular-nums after:h-px after:flex-1 after:bg-zinc-200 dark:text-zinc-400 dark:after:bg-zinc-800">
            {year}
          </h3>
          <ol className="me-list gap-5">
            {papers.map((paper) => (
              <PublicationItem key={paper.id} {...paper} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
