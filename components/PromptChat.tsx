"use client";

import { useEffect, useRef, useState } from "react";

/** Premium AI Assistant Chat Widget */
export default function PromptChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [visitorId] = useState(() => `visitor_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`);
  const [error, setError] = useState<string | null>(null);
  const [msgs, setMsgs] = useState<{role:"user"|"assistant"; text:string}[]>([
    {
      role: "assistant",
      text:
        "Hello! I'm your AI assistant at PromptEdge. I can help you learn about our AI products, book a free demo, or answer questions about our autonomous AI systems. How can I help?",
    },
  ]);

  const paneRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (paneRef.current) paneRef.current.scrollTop = paneRef.current.scrollHeight;
  }, [msgs, open]);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  async function onSend() {
    const q = input.trim();
    if (!q) return;
    
    setMsgs(m => [...m, { role: "user", text: q }]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      // Try Python backend first (default: http://localhost:8001), fallback to Next.js API route
      const pythonBackendUrl = "http://localhost:8001";
      const requestBody = {
        messages: [...msgs, { role: "user" as const, text: q }],
        visitor_id: visitorId,
      };
      
      let response: Response;
      let data: any;
      
      // Try Python backend first
      try {
        response = await fetch(`${pythonBackendUrl}/api/chat`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        });

        if (response.ok) {
          data = await response.json();
          setMsgs(m => [...m, { role: "assistant", text: data.message.text }]);
          setLoading(false);
          return; // Success with Python backend
        }
      } catch (pythonError) {
        console.log("Python backend not available, trying Next.js API route...", pythonError);
      }
      
      // Fallback to Next.js API route
      response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      data = await response.json();
      setMsgs(m => [...m, { role: "assistant", text: data.message.text }]);
    } catch (err) {
      console.error("Chat error:", err);
      setError("Sorry, I'm having trouble connecting. Please try again.");
      setMsgs(m => [...m, { 
        role: "assistant", 
        text: "I apologize, but I'm experiencing technical difficulties. Please try again in a moment or contact us directly at support@promptedgetechnologies.com." 
      }]);
    } finally {
      setLoading(false);
    }
  }

  // Clean SVG Icons
  const ChatIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );

  const CloseIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  const UserIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );

  const SendIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  );

  return (
    <>
      {/* Circular Chat Button */}
      <button
        aria-label="Open chat"
        onClick={() => setOpen(v => !v)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl bg-[#1CE783] hover:bg-[#1CE783]/90 text-black transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
      >
        {open ? (
          <CloseIcon />
        ) : (
          <ChatIcon />
        )}
      </button>

      {/* Chat Panel */}
      {open && (
        <div className="fixed bottom-28 right-6 z-50 w-[420px] max-w-[calc(100vw-3rem)] rounded-2xl border border-white/10 bg-black shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1CE783]/20 flex items-center justify-center border border-[#1CE783]/30">
                <ChatIcon />
              </div>
              <div>
                <div className="font-semibold text-white">AI Assistant</div>
                <div className="text-xs text-white/60">We're here to help</div>
              </div>
            </div>
            <button 
              onClick={() => setOpen(false)} 
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors border border-white/10"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Messages */}
          <div ref={paneRef} className="h-[400px] overflow-y-auto p-5 space-y-4 bg-black">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role==="user" ? "justify-end" : "justify-start"}`}>
                <div className={`flex items-start gap-2 max-w-[80%] ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                  {m.role === "assistant" && (
                    <div className="w-8 h-8 rounded-lg bg-[#1CE783]/20 border border-[#1CE783]/30 flex items-center justify-center flex-shrink-0">
                      <ChatIcon />
                    </div>
                  )}
                  <div
                    className={`rounded-lg px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#1CE783] text-black rounded-br-sm"
                        : "bg-white/10 border border-white/10 text-white rounded-bl-sm"
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{m.text}</div>
                  </div>
                  {m.role === "user" && (
                    <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                      <UserIcon />
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="flex items-start gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#1CE783]/20 border border-[#1CE783]/30 flex items-center justify-center">
                    <ChatIcon />
                  </div>
                  <div className="bg-white/10 border border-white/10 rounded-lg rounded-bl-sm px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-[#1CE783] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 bg-[#1CE783] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 bg-[#1CE783] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 rounded px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-white/10 bg-black rounded-b-2xl p-4">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && onSend()}
                placeholder="Type your message..."
                className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#1CE783] focus:ring-1 focus:ring-[#1CE783] transition-all"
                disabled={loading}
              />
              <button
                onClick={onSend}
                disabled={loading || !input.trim()}
                className="rounded-lg bg-[#1CE783] text-black px-4 py-2.5 hover:bg-[#1CE783]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <SendIcon />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
