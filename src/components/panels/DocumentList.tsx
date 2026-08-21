import { DocumentIcon } from "@/components/icons";

const DOCUMENTS = [
  { id: "spec", name: "Technical specification", meta: "PDF · 1.2 MB" },
  { id: "warranty", name: "Warranty & service plan", meta: "PDF · 640 KB" },
  { id: "finance", name: "Finance illustration", meta: "PDF · 380 KB" },
  { id: "insurance", name: "Insurance summary", meta: "PDF · 210 KB" },
];

export function DocumentList() {
  return (
    <ul className="space-y-3">
      {DOCUMENTS.map((document) => (
        <li key={document.id}>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg border border-card-border bg-card px-4 py-3 text-left transition-colors hover:border-accent/50"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-chip text-ink">
              <DocumentIcon className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-sm text-ink">{document.name}</span>
              <span className="block text-[11px] text-ink-faint">
                {document.meta}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
