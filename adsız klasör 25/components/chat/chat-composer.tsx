import { Loader2, Send } from "lucide-react";
import { FormEvent } from "react";

interface ChatComposerProps {
  disabled?: boolean;
  onSubmit: (message: string) => void;
}

export function ChatComposer({ disabled, onSubmit }: ChatComposerProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const message = (formData.get("message") as string)?.trim();

    if (!message) {
      return;
    }

    onSubmit(message);
    form.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-2xl"
    >
      <textarea
        name="message"
        placeholder="Sorunuzu yazın. Örnek: “İş akdi feshi için hangi şartlar gerekir?”"
        className="h-28 w-full resize-none rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        disabled={disabled}
        required
      />
      <div className="mt-3 flex items-center justify-end gap-3 text-xs text-slate-400">
        <span>{disabled ? <Loader2 className="h-4 w-4 animate-spin" /> : "Shift + Enter ile yeni satır"}</span>
        <button
          type="submit"
          disabled={disabled}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Gönder
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
