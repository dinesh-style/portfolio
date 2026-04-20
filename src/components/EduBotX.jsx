import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircleMore, SendHorizonal, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const quickPrompts = [
  "Which course fits my marks?",
  "Tell me about scholarships",
  "How do spot admissions work?",
];

function createBotReply(message) {
  const input = message.toLowerCase();

  if (input.includes("mbbs") || input.includes("medical")) {
    return "For MBBS and medical admissions, the key steps are eligibility review, college shortlist, counseling timeline planning, and scholarship screening. Share your 12th percentage and preferred state through the form for a faster shortlist.";
  }

  if (input.includes("engineering") || input.includes("b.tech") || input.includes("be")) {
    return "For Engineering admissions, we help compare BE and B.Tech options, match colleges to your marks, and guide scholarship-friendly campuses. Use the scholarship form and pick your course to get started.";
  }

  if (input.includes("scholarship") || input.includes("offer")) {
    return "EducationCare currently highlights scholarship support up to Rs. 50,000 for eligible spot admissions. Submit your marks, city, and preferred course so the counseling team can check your eligibility.";
  }

  if (input.includes("spot") || input.includes("admission")) {
    return "Spot admission guidance usually includes seat availability tracking, document preparation, and faster counselor support. EducationCare can help reduce the confusion by matching you to open seats and scholarship options.";
  }

  if (input.includes("nursing") || input.includes("paramedical") || input.includes("dental")) {
    return "For health science tracks like Nursing, Dental, and Paramedical, we usually suggest college options based on marks, budget, hostel preference, and placement potential. The scholarship form is the quickest way to receive a tailored suggestion.";
  }

  return "I can help with course selection, scholarship guidance, admission flow, and spot seat support. Ask me about MBBS, B.Tech, Nursing, Paramedical, scholarships, or admissions.";
}

export default function EduBotX({ avatar }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "bot",
      content:
        "Hi, I’m BotX. I can guide you on courses, scholarships, and admissions. What would you like to know?",
    },
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const pushConversation = (message) => {
    const trimmed = message.trim();

    if (!trimmed) {
      return;
    }

    setMessages((current) => [
      ...current,
      {
        id: current.length + 1,
        role: "user",
        content: trimmed,
      },
    ]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: current.length + 1,
          role: "bot",
          content: createBotReply(trimmed),
        },
      ]);
      setTyping(false);
    }, 700);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open ? (
          <motion.div
            className="mb-4 w-[min(24rem,calc(100vw-1.5rem))] overflow-hidden rounded-[2rem] border border-white/70 bg-slate-950 text-white shadow-[0_35px_90px_-30px_rgba(13,94,168,0.75)] backdrop-blur-2xl"
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.28 }}
          >
            <div className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(242,140,31,0.24),transparent_38%),linear-gradient(135deg,#081426,#102546)] p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 overflow-hidden rounded-2xl border border-white/10 bg-white/8 p-1 shadow-lg">
                    <img alt="EduBotX avatar" className="h-full w-full rounded-[0.9rem] object-cover" src={avatar} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-display text-lg font-bold">EduBotX</p>
                      <Sparkles className="text-brand-orange" size={16} />
                    </div>
                    <p className="text-sm text-white/70">
                      Futuristic guidance for courses, admissions, and scholarships
                    </p>
                  </div>
                </div>

                <button
                  aria-label="Close EduBotX"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white/80"
                  onClick={() => setOpen(false)}
                  type="button"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="border-b border-white/10 px-5 py-4">
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    className="rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs font-semibold text-white/80 transition hover:border-brand-orange/40 hover:text-white"
                    onClick={() => pushConversation(prompt)}
                    type="button"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-80 space-y-3 overflow-y-auto px-5 py-4" ref={scrollRef}>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-[1.4rem] px-4 py-3 text-sm leading-6 ${
                      message.role === "user"
                        ? "bg-brand-blue text-white"
                        : "bg-white/7 text-white/85"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}

              {typing ? (
                <div className="flex justify-start">
                  <div className="rounded-[1.4rem] bg-white/7 px-4 py-3 text-sm text-white/70">
                    EduBotX is thinking...
                  </div>
                </div>
              ) : null}
            </div>

            <form
              className="border-t border-white/10 p-4"
              onSubmit={(event) => {
                event.preventDefault();
                pushConversation(input);
              }}
            >
              <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-4 py-2">
                <Bot className="text-brand-orange" size={18} />
                <input
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-white/35"
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about courses or scholarships..."
                  value={input}
                />
                <button
                  aria-label="Send message"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange text-slate-950"
                  type="submit"
                >
                  <SendHorizonal size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        aria-label="Open BotX"
        className="chat-trigger glow-ring flex items-center gap-3 rounded-full border border-white/70 bg-white/92 px-4 py-3 shadow-2xl backdrop-blur-xl"
        onClick={() => setOpen((current) => !current)}
        type="button"
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="h-14 w-14 overflow-hidden rounded-full border border-brand-orange/30 bg-white p-1">
          <img alt="EduBotX launcher" className="h-full w-full rounded-full object-cover" src={avatar} />
        </div>
        <div className="hidden text-left sm:block">
          <p className="font-display text-base font-bold text-slate-950">BotX</p>
          <p className="text-xs font-semibold text-slate-500">Ask anything about admissions</p>
        </div>
        <MessageCircleMore className="text-brand-blue" size={18} />
      </motion.button>
    </div>
  );
}
