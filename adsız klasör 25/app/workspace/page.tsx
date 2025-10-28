"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { MessageBubble } from "@/components/chat/message-bubble";
import { ChatComposer } from "@/components/chat/chat-composer";
import { CitationList } from "@/components/chat/citation-list";

interface UIMessage {
  role: "user" | "assistant";
  content: string;
  citations?: {
    id: string;
    law: string;
    article: string;
    text: string;
  }[];
}

interface ChatResponse {
  answer: string;
  citations: UIMessage["citations"];
  model: string;
  error?: string;
  details?: string;
}

export default function WorkspacePage() {
  const [caseTitle, setCaseTitle] = useState("");
  const [caseSummary, setCaseSummary] = useState("");
  const [messages, setMessages] = useState<UIMessage[]>([]);

  const chatMutation = useMutation({
    mutationFn: async ({
      updatedMessages,
      summary
    }: {
      updatedMessages: UIMessage[];
      summary: string;
    }): Promise<ChatResponse> => {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages,
          caseContext: summary
            ? {
                title: caseTitle,
                summary
              }
            : undefined
        })
      });

      if (!response.ok) {
        const errorJson = (await response.json().catch(() => null)) ?? {};
        throw new Error(errorJson.error ?? "İstek başarısız oldu.");
      }

      return (await response.json()) as ChatResponse;
    },
    onSuccess: (data) => {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.answer,
          citations: data.citations ?? []
        }
      ]);
    }
  });

  const handleSendMessage = (content: string) => {
    const nextMessages = [...messages, { role: "user" as const, content }];
    setMessages(nextMessages);
    chatMutation.mutate({ updatedMessages: nextMessages, summary: caseSummary });
  };

  return (
    <main className="mx-auto grid min-h-screen max-w-7xl grid-rows-[auto,1fr] gap-6 px-6 py-10 lg:grid-cols-[320px_1fr] lg:grid-rows-1">
      <section className="flex flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-100">Dava Özeti</h2>
          <p className="text-sm text-slate-400">
            Dava hakkında kısa bilgi girersen, yapay zekâ sorularını o bağlamda cevaplar.
          </p>
        </div>
        <div className="space-y-4">
          <label className="flex flex-col gap-2 text-sm">
            <span className="text-slate-300">Başlık</span>
            <input
              value={caseTitle}
              onChange={(event) => setCaseTitle(event.target.value)}
              placeholder="Örn. İşe İade Davası"
              className="rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            <span className="text-slate-300">Özet</span>
            <textarea
              value={caseSummary}
              onChange={(event) => setCaseSummary(event.target.value)}
              placeholder="Vaka hakkında özet yaz."
              className="min-h-[160px] rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-3 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </label>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4 text-xs text-slate-400">
          <p className="font-semibold text-slate-200">Yanıt modeli</p>
          <p>{chatMutation.data?.model ?? "gpt-4o-mini"}</p>
          <p className="mt-2">
            Yanıt içeriğinin doğruluğunu her zaman resmî mevzuatla teyit et. Bu araç bir hukuk uzmanının yerini
            almaz.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
        <header className="flex flex-col gap-2 border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-semibold text-slate-100">ChatGPT · Hukuk Asistanı</h1>
          <p className="text-sm text-slate-400">
            Türk mevzuatından maddelerle desteklenmiş yanıtlar al. Sorularını açık ve anlaşılır yazman daha iyi
            sonuç verir.
          </p>
        </header>
        <div className="flex grow flex-col gap-5 overflow-hidden">
          <div className="flex grow flex-col gap-4 overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
            {messages.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-700/80 bg-slate-900/40 p-6 text-sm text-slate-400">
                İlk sorunuzu yazın. Örneğin: “Haksız fesih halinde işçinin hakları nelerdir?” veya “Şu olayda TCK hangi
                madde uygulanır?”
              </div>
            )}
            {messages.map((message, index) => (
              <MessageBubble key={`${message.role}-${index}`} role={message.role}>
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-100">
                  {message.content}
                </div>
                {message.role === "assistant" && message.citations && message.citations.length > 0 && (
                  <CitationList citations={message.citations} />
                )}
              </MessageBubble>
            ))}
            {chatMutation.isPending && (
              <MessageBubble role="assistant">
                <p className="text-slate-300">Yanıt hazırlanıyor...</p>
              </MessageBubble>
            )}
          </div>
          <ChatComposer disabled={chatMutation.isPending} onSubmit={handleSendMessage} />
          {chatMutation.isError && (
            <div className="rounded-xl border border-rose-500/70 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {chatMutation.error instanceof Error ? chatMutation.error.message : "Bilinmeyen hata oluştu."}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
