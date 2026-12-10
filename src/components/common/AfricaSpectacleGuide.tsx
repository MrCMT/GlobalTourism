import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Send, Sparkles, X } from 'lucide-react';
import { supabase } from '../../services/supabase/client';

type ChatMessage = { role: 'user' | 'assistant'; content: string; id: string };
const HISTORY_KEY = 'africa-spectacle-guide-history-v1';
const suggestions = ['What is AFRICA SPECTACLE?', 'What can I experience in Kenya 2027?', 'How can I attend or participate?'];

function readHistory(): ChatMessage[] {
  try {
    const saved = localStorage.getItem(HISTORY_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter((item) => item && ['user', 'assistant'].includes(item.role) && typeof item.content === 'string').slice(-30) : [];
  } catch { return []; }
}

export function AfricaSpectacleGuide() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => readHistory());
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(messages.slice(-30))); } catch { /* storage may be unavailable */ }
  }, [messages]);
  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }); }, [messages, open, minimized]);

  const sendMessage = async (text: string) => {
    const content = text.trim();
    if (!content || sending) return;
    const userMessage: ChatMessage = { role: 'user', content, id: crypto.randomUUID() };
    const next = [...messages, userMessage].slice(-30);
    setMessages(next);
    setDraft('');
    setNotice('');
    setSending(true);
    try {
      const { data, error } = await supabase.functions.invoke('africa-spectacle-guide', {
        body: { messages: next.slice(-12).map(({ role, content: message }) => ({ role, content: message })) },
      });
      if (error) throw error;
      const answer = typeof data?.answer === 'string' ? data.answer : '';
      if (!answer) throw new Error('The guide did not return an answer.');
      const assistantMessage: ChatMessage = { role: 'assistant', content: answer, id: crypto.randomUUID() };
      setMessages((current) => [...current, assistantMessage].slice(-30));
    } catch {
      setNotice('The guide is not connected yet. Please try again shortly.');
    } finally { setSending(false); }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(draft);
  };

  return (
    <>
      {!open && <button type="button" onClick={() => { setOpen(true); setMinimized(false); }} className="fixed bottom-5 right-5 z-[70] inline-flex items-center gap-3 rounded-full border border-[#e4c16f]/70 bg-[#10170f] px-4 py-3 text-sm font-bold text-[#f5e8c5] shadow-2xl shadow-black/40 transition hover:-translate-y-1 hover:bg-[#1a2419]" aria-label="Open AFRICA SPECTACLE AI Guide">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c99d42] text-[#11170f]"><Sparkles className="h-4 w-4" /></span>
        <span>Ask Africa Guide</span>
      </button>}

      {open && <aside aria-label="AFRICA SPECTACLE AI Guide" className={`fixed bottom-4 right-4 z-[70] flex h-[min(650px,calc(100svh-2rem))] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[#c99d42]/45 bg-[#f7f2e8] shadow-[0_24px_80px_rgba(0,0,0,.48)] transition-transform duration-300 ${minimized ? 'translate-x-[calc(100%-54px)]' : 'translate-x-0'}`}>
        <header className="flex shrink-0 items-center gap-3 bg-[#10170f] px-4 py-4 text-[#f5e8c5]">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#c99d42] text-[#11170f]"><Sparkles className="h-5 w-5" /></span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-extrabold uppercase tracking-[.12em]">AFRICA SPECTACLE AI GUIDE</p>
            <p className="mt-1 text-xs text-white/60">Discover the continent. Explore the experience.</p>
          </div>
          {!minimized && <button type="button" onClick={() => { setOpen(false); setMinimized(false); }} className="rounded-md p-2 text-white/75 hover:bg-white/10 hover:text-white" aria-label="Close guide" title="Close"><X className="h-4 w-4" /></button>}
          <button type="button" onClick={() => setMinimized((value) => !value)} className="rounded-md p-2 text-white/75 hover:bg-white/10 hover:text-white" aria-label={minimized ? 'Expand guide' : 'Minimise guide'} title="Minimise to the right edge"><ArrowRight className="h-4 w-4" /></button>
        </header>

        <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
          {messages.length === 0 && <div className="space-y-4">
            <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-[#e2d5b9] bg-white p-4 text-sm leading-relaxed text-[#343329]">
              Welcome. I’m the AFRICA SPECTACLE Guide. Ask me about our vision, Africa’s destinations and cultures, the Kenya 2027 inaugural experience, travel or participation.
            </div>
            <div className="space-y-2">
              {suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => void sendMessage(suggestion)} className="block w-full rounded-xl border border-[#c9b98f] bg-white/70 px-3 py-2.5 text-left text-xs font-semibold text-[#66502a] transition hover:bg-white">{suggestion}</button>)}
            </div>
          </div>}
          {messages.map((message) => <div key={message.id} className={`max-w-[92%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === 'user' ? 'ml-auto rounded-tr-sm bg-[#e8d9b9] text-[#30291d]' : 'mr-auto rounded-tl-sm border border-[#e2d5b9] bg-white text-[#343329]'}`}>{message.content}</div>)}
          {sending && <div className="mr-auto rounded-2xl rounded-tl-sm border border-[#e2d5b9] bg-white px-4 py-3 text-xs text-[#766b56]">The guide is thinking…</div>}
          {notice && <p role="status" className="rounded-lg bg-[#fff1df] px-3 py-2 text-xs text-[#80511e]">{notice}</p>}
        </div>

        <form onSubmit={submit} className="shrink-0 border-t border-[#d9ceb6] bg-[#eee6d6] p-3">
          <div className="flex items-end gap-2 rounded-xl border border-[#c8b990] bg-white p-2">
            <textarea value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void sendMessage(draft); } }} rows={2} maxLength={1200} placeholder="Ask about Africa, the experience or travel…" className="max-h-28 min-h-[42px] flex-1 resize-y bg-transparent px-2 py-2 text-sm text-[#29271f] outline-none placeholder:text-[#8c8371]" aria-label="Your question" />
            <button type="submit" disabled={!draft.trim() || sending} className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#b98b36] text-[#17170f] transition hover:bg-[#d9b45e] disabled:cursor-not-allowed disabled:opacity-40" aria-label="Send question"><Send className="h-4 w-4" /></button>
          </div>
          <p className="mt-2 text-center text-[10px] text-[#7b725f]">AI-generated guidance. Confirm travel, dates and access with official providers.</p>
        </form>
      </aside>}
    </>
  );
}
