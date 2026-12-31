'use client';

// One job: the AI chat. Answers come from the demo-chat Cloudflare Worker,
// which holds the facts, the limits, and the off switch (its code is in the
// mokelumne-comfort-hvac repository, workers/demo-chat). Nothing is saved:
// closing the tab ends the conversation.

import Link from 'next/link';
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { CONTACT, PHONE_HREF } from '@/data/restaurant';

const chatUrl = `${process.env.NEXT_PUBLIC_CHAT_URL || 'https://demo-chat.alecit-b101.workers.dev'}/chat`;

const starters = ['What is good for a vegetarian?', 'Do you take walk-ins?', 'Can we bring the kids?'];

type Message = { role: 'user' | 'assistant' | 'error'; content: string };

const greeting: Message = {
  role: 'assistant',
  content:
    'Hi, I can help with the menu, hours, parking, and how reservations work. What would you like to know?',
};

const pageNames = new Map([
  ['/menu/', 'Menu'],
  ['/farmers/', 'Farmers'],
  ['/reservations/', 'Reservations'],
  ['/events/', 'Events'],
  ['/about/', 'About'],
  ['/contact/', 'Contact'],
]);

const linkClass = 'font-medium text-gold-dark underline underline-offset-4 hover:text-forest';

// Replies are plain text. Known page paths, the phone number, and the
// Alectronic Solutions address become links; everything else stays text.
function withLinks(text: string, onNavigate: () => void): ReactNode[] {
  return text
    .split(/((?:\bthe )?\/[a-z][a-z/-]*\/?(?: page\b)?|\(209\) 555-\d{4}|(?:https?:\/\/)?(?:www\.)?alectronicsolutions\.com\/?)/g)
    .map((part, index) => {
      if (index % 2 === 0) return part;
      if (part === CONTACT.phone) {
        return (
          <a key={index} href={PHONE_HREF} className={`${linkClass} whitespace-nowrap`}>
            {part}
          </a>
        );
      }
      if (part.includes('alectronicsolutions.com')) {
        return (
          <a key={index} href={'https://alectronicsolutions.com'} className={linkClass}>
            alectronicsolutions.com
          </a>
        );
      }
      const [path] = part.match(/\/[a-z/-]*[a-z]/) ?? [''];
      const href = `${path}/`;
      if (!pageNames.has(href)) return part;
      return (
        <Link key={index} href={href} onClick={onNavigate} className={linkClass}>
          the {pageNames.get(href)} page
        </Link>
      );
    });
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [draft, setDraft] = useState('');
  const [waiting, setWaiting] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const isPhone = () => window.matchMedia('(max-width: 767px)').matches;

  // Phones get a full-screen modal. Bigger screens get a corner panel that
  // leaves the page usable behind it.
  const openChat = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    if (isPhone()) {
      dialog.showModal();
      // The heading, not the field, so the keyboard does not cover the
      // conversation before it has been read.
      titleRef.current?.focus();
    } else {
      dialog.show();
      inputRef.current?.focus();
    }
    setOpen(true);
  };

  const closeChat = () => dialogRef.current?.close();
  const closeOnPhone = () => {
    if (isPhone()) closeChat();
  };

  // On phones, stop the page scrolling behind the chat, and keep the panel
  // exactly as tall as the space left above the on-screen keyboard.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog || !isPhone()) return;
    const viewport = window.visualViewport;
    const fit = () => {
      dialog.style.height = viewport ? `${viewport.height}px` : '';
      dialog.style.top = viewport ? `${viewport.offsetTop}px` : '';
    };
    fit();
    document.documentElement.style.overflow = 'hidden';
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    return () => {
      document.documentElement.style.overflow = '';
      dialog.style.height = '';
      dialog.style.top = '';
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
    };
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, waiting, open]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || waiting) return;
    const next: Message[] = [...messages, { role: 'user', content }];
    setMessages(next);
    setDraft('');
    setWaiting(true);
    let answer: Message;
    try {
      const response = await fetch(chatUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          site: 'harvest-table',
          messages: next.filter((m) => m.role !== 'error').slice(-8),
        }),
        signal: AbortSignal.timeout(20_000),
      });
      const body: { reply?: string; error?: string } = await response.json();
      answer = body.reply
        ? { role: 'assistant', content: body.reply }
        : {
            role: 'error',
            content: body.error || 'I could not answer just now. Please try again in a moment.',
          };
    } catch {
      answer = { role: 'error', content: 'The chat could not connect. Check your connection and try again.' };
    }
    setMessages([...next, answer]);
    setWaiting(false);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send(draft);
  };

  return (
    <div data-chat className="print-hide">
      {/* On phones it sits just above the Call and Reserve bar. */}
      <button
        ref={launcherRef}
        type="button"
        onClick={openChat}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-30 min-h-14 min-w-14 items-center justify-center gap-2 rounded-full border border-gold bg-forest md:min-h-12 md:px-5 font-sans text-base font-medium text-linen shadow-lg hover:bg-ink lg:bottom-6 lg:right-6 ${
          open ? 'hidden' : 'inline-flex'
        }`}
      >
        <ChatIcon />
        <span className="sr-only md:not-sr-only">Ask a question</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="chat-title"
        onClose={() => {
          setOpen(false);
          // The launcher is hidden until React redraws it.
          requestAnimationFrame(() => launcherRef.current?.focus());
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') closeChat();
        }}
        className="fixed inset-0 z-[60] m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-linen p-0 font-sans text-ink open:flex md:inset-auto md:bottom-6 md:right-6 md:h-[min(38rem,calc(100dvh-9rem))] md:w-[24rem] md:border md:border-forest/20 md:shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 bg-forest py-2 pl-4 pr-2 text-linen">
          <h2
            ref={titleRef}
            id="chat-title"
            tabIndex={-1}
            className="text-2xl font-normal focus:outline-none"
          >
            Ask {CONTACT.name}
          </h2>
          <div className="flex shrink-0">
            <a
              href={PHONE_HREF}
              aria-label={`Call ${CONTACT.phone}`}
              className="flex h-12 w-12 items-center justify-center rounded-full hover:bg-linen/15"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>
            </a>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close chat"
              className="flex h-12 w-12 items-center justify-center rounded-full hover:bg-linen/15"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
        <p className="border-b border-forest/15 bg-paper px-4 py-2 text-sm leading-snug text-ink">
          AI assistant for a fictional restaurant. It can make mistakes, and it cannot book a table.
        </p>

        {/* Focusable so the keyboard can scroll it in every browser. */}
        <div
          ref={logRef}
          role="log"
          aria-label="Conversation"
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4 -outline-offset-4"
        >
          {messages.map((message, index) => (
            <p
              key={index}
              className={`w-fit max-w-[88%] whitespace-pre-line break-words px-3.5 py-2.5 text-base leading-relaxed ${
                message.role === 'user'
                  ? 'self-end bg-forest text-linen'
                  : message.role === 'error'
                    ? 'border-2 border-ember bg-paper'
                    : 'border border-forest/15 bg-paper'
              }`}
            >
              <span className="sr-only">{message.role === 'user' ? 'You: ' : 'Assistant: '}</span>
              {message.role === 'assistant' ? withLinks(message.content, closeOnPhone) : message.content}
            </p>
          ))}
          {messages.length === 1 && (
            <ul className="grid justify-items-start gap-2">
              {starters.map((question) => (
                <li key={question}>
                  <button
                    type="button"
                    onClick={() => {
                      void send(question);
                      // This button is about to disappear, so move focus on.
                      if (isPhone()) titleRef.current?.focus();
                      else inputRef.current?.focus();
                    }}
                    className="min-h-12 border border-forest/40 px-3.5 py-2 text-left text-base font-medium text-forest hover:border-forest hover:bg-paper"
                  >
                    {question}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {waiting && <p className="text-base text-fog-dark">Answering...</p>}
        </div>

        <form
          onSubmit={onSubmit}
          className="flex gap-2 border-t border-forest/15 bg-paper p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <label htmlFor="chat-input" className="sr-only">
            Your question
          </label>
          <input
            ref={inputRef}
            id="chat-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={400}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Type your question"
            className="min-h-12 min-w-0 flex-1 border border-fog bg-paper px-3 text-base text-ink placeholder:text-fog-dark focus-visible:outline-forest"
          />
          <button
            type="submit"
            aria-disabled={waiting || !draft.trim()}
            className="min-h-12 rounded-full bg-gold px-6 text-base font-semibold text-forest hover:bg-gold/90 focus-visible:outline-forest"
          >
            Send
          </button>
        </form>
      </dialog>
    </div>
  );
}

function ChatIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 md:h-5 md:w-5 text-gold"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 5h16v11H11l-5 4v-4H4z" />
    </svg>
  );
}
