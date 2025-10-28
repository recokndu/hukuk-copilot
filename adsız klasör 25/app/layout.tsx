"use client";

import "./globals.css";
import type { Metadata } from "next";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from "react";

export const metadata: Metadata = {
  title: "Hukuk Yapay Zekâ Asistanı",
  description:
    "Türk mevzuatına dayalı, avukatlar ve hukuk profesyonelleri için yapay zekâ destekli çalışma alanı."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <html lang="tr">
      <body className="min-h-screen bg-slate-950 text-slate-200">
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </body>
    </html>
  );
}
