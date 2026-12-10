"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  BedDouble,
  Check,
  Hotel,
  MapPin,
  MessageCircle,
  Plane,
  Send,
  X,
} from "lucide-react";
import { ADVISOR_PROFILE, buildAdvisorReply } from "@/lib/advisor";
import { useCompare } from "@/context/CompareContext";
import { formatPKR } from "@/lib/packages";
import { cn } from "@/lib/utils";

const QUICK_REPLIES = [
  "Budget 2 lac, Karachi se",
  "Assalamualaikum",
  "250000 Lahore 10 days",
];

function TypingDots() {
  return (
    <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-md bg-light-blue px-3 py-2">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal [animation-delay:120ms]" />
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal [animation-delay:240ms]" />
    </div>
  );
}

function ChatPackageCard({ pkg, selected, onSelect }) {
  return (
    <article
      className={cn(
        "card-shadow overflow-hidden rounded-xl bg-white transition-[box-shadow,ring] duration-200",
        selected && "ring-2 ring-teal",
      )}
    >
      <div className="relative h-24 w-full bg-light-blue">
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          className="object-cover"
          sizes="280px"
        />
        <span className="absolute top-2 left-2 rounded-md bg-navy px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase">
          {pkg.packageType}
        </span>
        <span className="absolute right-2 bottom-2 rounded-md bg-white/95 px-2 py-1 text-xs font-bold text-teal">
          {formatPKR(pkg.pricePerPerson)}
          <span className="ml-1 text-[10px] font-medium text-muted">/pp</span>
        </span>
      </div>

      <div className="space-y-2 p-3">
        <h4 className="text-sm font-semibold text-navy">{pkg.title}</h4>
        <ul className="space-y-1.5 text-[12px] leading-snug text-muted">
          <li className="flex items-start gap-1.5">
            <Hotel className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
            <span>
              <span className="font-medium text-navy">Makkah:</span>{" "}
              {pkg.makkahHotel} · {pkg.makkahDistance}
            </span>
          </li>
          <li className="flex items-start gap-1.5">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
            <span>
              <span className="font-medium text-navy">Madinah:</span>{" "}
              {pkg.madinahHotel} · {pkg.madinahDistance}
            </span>
          </li>
          <li className="flex items-start gap-1.5">
            <Plane className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
            <span>
              <span className="font-medium text-navy">Flight:</span> {pkg.flight}
            </span>
          </li>
          <li className="flex items-start gap-1.5">
            <BedDouble className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
            <span>
              {pkg.duration} · {pkg.hotelCategory} · {pkg.roomSharing}
            </span>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => onSelect(pkg)}
          className={cn(
            "mt-1 inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors",
            selected
              ? "bg-navy text-white"
              : "bg-teal text-white hover:bg-teal-hover",
          )}
        >
          {selected ? (
            <>
              <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
              Selected
            </>
          ) : (
            "Select package"
          )}
        </button>
      </div>
    </article>
  );
}

function ChatMessage({ message, isSelected, onSelectPackage }) {
  const isUser = message.from === "user";

  return (
    <div className={cn("flex w-full flex-col gap-2.5", isUser ? "items-end" : "items-start")}>
      <div
        className={cn(
          "max-w-[min(100%,480px)] rounded-2xl px-3.5 py-2.5 text-sm leading-6 whitespace-pre-wrap select-text",
          isUser
            ? "rounded-br-md bg-teal text-white"
            : "rounded-bl-md bg-light-blue text-navy",
        )}
      >
        {message.text}
      </div>

      {message.packages?.length ? (
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {message.packages.map((pkg) => (
            <ChatPackageCard
              key={pkg.id}
              pkg={pkg}
              selected={isSelected(pkg.id)}
              onSelect={onSelectPackage}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function PackageAdvisor() {
  const { isSelected, toggleCompare } = useCompare();
  const [fabOpen, setFabOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [context, setContext] = useState({});
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      from: "advisor",
      text: "Assalamualaikum. Main Sara hun — UmrahPackagePrice.pk ki package advisor. Budget aur city bataein, main aapke liye packages, hotels aur flights cards mein compare karke dikhati hun.",
    },
  ]);
  const listRef = useRef(null);
  const bottomRef = useRef(null);
  const timersRef = useRef([]);

  const scrollChatToBottom = () => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  };

  useEffect(() => {
    scrollChatToBottom();
  }, [messages, typing]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const pushAdvisorMessages = (replyMessages) => {
    setTyping(true);
    let delay = 550;

    replyMessages.forEach((item, index) => {
      const timer = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${index}`,
            from: "advisor",
            text: item.text,
            packages: item.packages,
          },
        ]);
        if (index === replyMessages.length - 1) {
          setTyping(false);
        }
      }, delay);
      timersRef.current.push(timer);
      delay += 850;
    });
  };

  const sendMessage = (rawText) => {
    const text = rawText.trim();
    if (!text || typing) return;

    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-user`, from: "user", text },
    ]);
    setInput("");

    const reply = buildAdvisorReply(text, context);
    setContext(reply.context);
    pushAdvisorMessages(reply.messages);
  };

  const handleSelectPackage = (pkg) => {
    const already = isSelected(pkg.id);
    toggleCompare(pkg);

    if (!already) {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-select`,
          from: "advisor",
          text: `${pkg.title} select ho gaya (${formatPKR(pkg.pricePerPerson)}/pp). Aap compare bar se side-by-side dekh sakte hain, ya aur packages select karein.`,
        },
      ]);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <section id="advisor" className="bg-white py-12 sm:py-16">
        <div className="mx-auto mb-8 w-full max-w-[1250px] px-4 text-center sm:px-6">
          <p className="mb-1.5 text-sm font-medium text-teal">Live package support</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Talk to our package advisor
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            Budget bataein — Sara packages, hotels aur flights ko cards mein compare
            karke best option suggest karti hai. Cards select bhi kar sakte hain.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[1250px] px-4 sm:px-6">
          <div className="card-shadow flex h-[min(78vh,720px)] min-h-[560px] flex-col overflow-hidden rounded-2xl bg-white">
            <div className="flex shrink-0 items-center gap-3 border-b border-border bg-navy px-4 py-3.5 text-white sm:px-5">
              <div className="relative h-11 w-11 overflow-hidden rounded-full bg-light-blue">
                <Image
                  src={ADVISOR_PROFILE.avatar}
                  alt={ADVISOR_PROFILE.name}
                  fill
                  className="object-cover"
                  sizes="44px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold sm:text-base">
                  {ADVISOR_PROFILE.name}
                </p>
                <p className="text-xs text-teal">
                  {ADVISOR_PROFILE.status} · {ADVISOR_PROFILE.role}
                </p>
              </div>
              <span className="hidden rounded-full bg-white/10 px-3 py-1 text-xs text-white/80 sm:inline">
                Umrah chat
              </span>
            </div>

            <div
              ref={listRef}
              className="theme-scrollbar min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-[#F7F9FC] px-3 py-4 sm:px-5"
            >
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  isSelected={isSelected}
                  onSelectPackage={handleSelectPackage}
                />
              ))}
              {typing ? <TypingDots /> : null}
              <div ref={bottomRef} className="h-px" />
            </div>

            <div className="shrink-0 border-t border-border bg-white p-3 sm:p-4">
              <div className="mb-2.5 flex flex-wrap gap-2">
                {QUICK_REPLIES.map((reply) => (
                  <button
                    key={reply}
                    type="button"
                    onClick={() => sendMessage(reply)}
                    className="cursor-pointer rounded-full bg-light-blue px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-teal hover:text-white"
                  >
                    {reply}
                  </button>
                ))}
              </div>
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Type budget, city, days..."
                  className="h-12 flex-1 rounded-xl border border-border bg-white px-4 text-sm text-navy outline-none transition-colors focus:border-teal"
                />
                <button
                  type="submit"
                  className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl bg-teal text-white transition-colors hover:bg-teal-hover"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <button
        type="button"
        onClick={() => {
          setFabOpen((prev) => !prev);
          if (!fabOpen) {
            document.getElementById("advisor")?.scrollIntoView({ behavior: "smooth" });
          }
        }}
        className="fixed right-5 bottom-5 z-50 inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-teal text-white transition-colors hover:bg-teal-hover lg:hidden"
        aria-label="Open package advisor chat"
      >
        {fabOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </>
  );
}
