import type { RetrievedStatute } from "@/lib/retrieval";

interface CitationListProps {
  citations: Pick<RetrievedStatute, "id" | "law" | "article" | "text">[];
}

export function CitationList({ citations }: CitationListProps) {
  if (citations.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-left text-xs">
      <p className="text-[13px] font-semibold uppercase tracking-wide text-slate-400">İlgili Maddeler</p>
      <ul className="space-y-3">
        {citations.map((citation) => (
          <li key={citation.id} className="space-y-1">
            <p className="font-semibold text-slate-200">{citation.article}</p>
            <p className="text-slate-300">{citation.text}</p>
            <a
              href={`https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=&MevzuatTur=&MevzuatTertip=&mevzuatNo=${encodeURIComponent(
                citation.id
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-emerald-400 hover:text-emerald-300"
            >
              {citation.law}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
