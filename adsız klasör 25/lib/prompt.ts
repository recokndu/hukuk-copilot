import type { RetrievedStatute } from "./retrieval";

export function buildSystemPrompt(statutes: RetrievedStatute[], caseSummary?: string) {
  const statuteContext =
    statutes.length > 0
      ? statutes
          .map((entry) => {
            return `Kanun: ${entry.law}\nMadde: ${entry.article}\nMetin: ${entry.text}`;
          })
          .join("\n---\n")
      : "İlgili mevzuat bulunamadı.";

  const caseContext = caseSummary ? `Dava Özeti:\n${caseSummary}\n\n` : "";

  return `Sen Türk hukuk sistemi için uzman bir yardımcı avukatsın. Yanıtlarında yalın Türkçe kullan, son cümlende sonuç cümlesiyle önerini belirt.

Kurallar:
- Eğer mevzuat verdiysen, her yanıt sonunda hangi maddelere dayandığını satır satır belirt.
- Mevzuat dışı çıkarımlar yapacaksan bunu açıkça ayır ve “Değerlendirme” başlığıyla yaz.
- Karar veremediğin durumda ilgili kurumlara veya mevzuata yönlendirme öner.
- Etik dışı veya yetki aşımı içeren talepleri reddet.

${caseContext}İlgili Mevzuat:\n${statuteContext}`;
}
