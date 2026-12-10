"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import {
  COMPARE_ADVISOR_PROFILE,
  SUGGESTED_QUESTIONS,
  analyzePackages,
  buildCompareAdvisorReply,
} from "@/lib/compareAdvisor";
import { cn } from "@/lib/utils";

function TypingDots() {
  return (
    <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-md bg-light-blue px-3 py-2">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal [animation-delay:120ms]" />
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal [animation-delay:240ms]" />
    </div>
  );
}

export default function CompareAdvisorChat({ packages, onRecommendations }) {
  const packageKey = packages.map((pkg) => pkg.id).join(",");
  const analysis = analyzePackages(packages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [context, setContext] = useState({});
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      from: "advisor",
      text: `Assalamualaikum. Main Sara hun (demo AI advisor). Aapke ${packages.length} selected packages analyze kar sakti hun — budget, family aur comfort preferences bataein.`,
    },
  ]);
  const listRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    return () => timersRef.current.forEach((timer) => clearTimeout(timer));
  }, []);

  useEffect(() => {
    const seeded = buildCompareAdvisorReply(
      "recommend best value",
      packages,
      {},
    );
    onRecommendations?.(seeded.recommendations);
    // Re-seed when selected package IDs change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [packageKey]);

  const pushMessages = (items, nextContext, recommendations) => {
    setTyping(true);
    let delay = 450;
    items.forEach((item, index) => {
      const timer = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${index}`,
            from: "advisor",
            text: item.text,
          },
        ]);
        if (index === items.length - 1) {
          setTyping(false);
          setContext(nextContext);
          onRecommendations?.(recommendations);
        }
      }, delay);
      timersRef.current.push(timer);
      delay += 700;
    });
  };

  const sendMessage = (raw) => {
    const text = raw.trim();
    if (!text || typing) return;
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-user`, from: "user", text },
    ]);
    setInput("");
    const reply = buildCompareAdvisorReply(text, packages, context);
    pushMessages(reply.messages, reply.context, reply.recommendations);
  };

  return (
    <div className="card-shadow flex h-[560px] flex-col overflow-hidden rounded-2xl bg-white">
      <div className="flex items-center gap-3 bg-navy px-4 py-3.5 text-white">
        <div className="relative h-10 w-10 overflow-hidden rounded-full bg-light-blue">
          <Image
            src="/images/advisor.jpg"
            alt={COMPARE_ADVISOR_PROFILE.name}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{COMPARE_ADVISOR_PROFILE.name}</p>
          <p className="text-xs text-teal">
            {COMPARE_ADVISOR_PROFILE.status} · {COMPARE_ADVISOR_PROFILE.role}
          </p>
        </div>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/80">
          Demo AI
        </span>
      </div>

      <p className="border-b border-border bg-light-blue/50 px-4 py-2 text-xs leading-5 text-muted">
        {COMPARE_ADVISOR_PROFILE.notice}
      </p>

      <div
        ref={listRef}
        className="theme-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#F7F9FC] px-3 py-4"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex",
              message.from === "user" ? "justify-end" : "justify-start",
            )}
          >
            <div
              className={cn(
                "max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-6 whitespace-pre-wrap",
                message.from === "user"
                  ? "rounded-br-md bg-teal text-white"
                  : "rounded-bl-md bg-light-blue text-navy",
              )}
            >
              {message.text}
            </div>
          </div>
        ))}
        {typing ? <TypingDots /> : null}
      </div>

      <div className="border-t border-border bg-white p-3">
        <div className="mb-2 flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => sendMessage(question)}
              className="cursor-pointer rounded-full bg-light-blue px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-teal hover:text-white"
            >
              {question}
            </button>
          ))}
        </div>
        {analysis.bestValue ? (
          <p className="mb-2 text-[11px] text-muted">
            Quick signal: best value in selection is{" "}
            <span className="font-medium text-navy">{analysis.bestValue.title}</span>
          </p>
        ) : null}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage(input);
          }}
          className="flex gap-2"
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about budget, hotels, flights..."
            className="h-11 flex-1 rounded-xl border border-border bg-white px-3 text-sm text-navy outline-none focus:border-teal"
          />
          <button
            type="submit"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-teal text-white transition-colors hover:bg-teal-hover"
            aria-label="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
