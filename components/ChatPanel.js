"use client";
import { useState, useRef, useEffect } from "react";

const T = {
  void: "#0A0A0A",
  surface: "#111111",
  card: "#181818",
  border: "#242424",
  amber: "#F59B23",
  green: "#4CAF7D",
  text: "#F0EDE8",
  muted: "#7A7570",
};

function Bubble({ msg, color }) {
  const isUser = msg.role === "user";
  return (
    <div style={{
      display: "flex",
      justifyContent: isUser ? "flex-end" : "flex-start",
      marginBottom: "12px",
      animation: "fadeIn 0.2s ease",
    }}>
      <div style={{
        maxWidth: "78%",
        padding: "11px 15px",
        borderRadius: isUser ? "16px 16px 3px 16px" : "16px 16px 16px 3px",
        background: isUser ? "#1C1C1C" : `linear-gradient(135deg, ${color}12, ${color}05)`,
        border: isUser ? "1px solid #2A2A2A" : `1px solid ${color}25`,
        color: T.text,
        fontSize: "14px",
        lineHeight: "1.65",
        whiteSpace: "pre-wrap",
      }}>
        {msg.content}
      </div>
    </div>
  );
}

function TypingDots({ color }) {
  return (
    <div style={{ display: "flex", gap: "5px", padding: "6px 2px 12px" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: "6px", height: "6px", borderRadius: "50%",
          background: color,
          animation: `ub-pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
        }} />
      ))}
    </div>
  );
}

export default function ChatPanel({ agent, active, onActivate }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (active && messages.length === 0) {
      setMessages([{ role: "assistant", content: agent.greeting }]);
    }
    if (active) setTimeout(() => inputRef.current?.focus(), 50);
  }, [active]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agent: agent.id,
          messages: next.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: data.text || "Pole, something went wrong." }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Pole, could not connect. Please try again." }]);
    }
    setLoading(false);
  };

  return (
    <div
      onClick={onActivate}
      style={{
        flex: 1,
        minWidth: "260px",
        display: "flex",
        flexDirection: "column",
        background: T.card,
        border: `1px solid ${active ? agent.color + "50" : T.border}`,
        borderRadius: "16px",
        overflow: "hidden",
        transition: "border-color 0.3s, box-shadow 0.3s",
        boxShadow: active ? `0 0 36px ${agent.color}12` : "none",
        cursor: active ? "default" : "pointer",
        minHeight: "520px",
      }}
    >
      {/* Header */}
      <div style={{
        padding: "18px 20px",
        borderBottom: `1px solid ${T.border}`,
        background: `linear-gradient(135deg, ${agent.color}10, transparent)`,
        display: "flex",
        alignItems: "center",
        gap: "12px",
      }}>
        <div style={{
          width: "42px", height: "42px", borderRadius: "10px",
          background: `${agent.color}18`,
          border: `1px solid ${agent.color}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "18px", color: agent.color, flexShrink: 0,
        }}>
          {agent.avatar}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span style={{ fontWeight: 700, fontSize: "15px", color: T.text, letterSpacing: "-0.02em" }}>
              {agent.name}
            </span>
            <span style={{
              fontSize: "10px", fontWeight: 600, letterSpacing: "0.07em",
              color: agent.color, background: `${agent.color}15`,
              padding: "2px 8px", borderRadius: "20px", textTransform: "uppercase",
            }}>
              {agent.title}
            </span>
          </div>
          <div style={{ fontSize: "11px", color: T.muted, marginTop: "2px" }}>
            {agent.tagline}
          </div>
        </div>
        {active && (
          <div style={{
            width: "7px", height: "7px", borderRadius: "50%",
            background: agent.color, boxShadow: `0 0 8px ${agent.color}`,
            flexShrink: 0,
          }} />
        )}
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "16px 16px 4px",
        scrollbarWidth: "thin", scrollbarColor: "#2A2A2A transparent",
      }}>
        {messages.length === 0 && (
          <div style={{
            textAlign: "center", color: "#4A4540",
            fontSize: "13px", marginTop: "60px", lineHeight: 1.8,
          }}>
            <div style={{ fontSize: "28px", color: agent.color, opacity: 0.25, marginBottom: "10px" }}>
              {agent.avatar}
            </div>
            Tap to start a conversation<br />with {agent.name}
          </div>
        )}
        {messages.map((m, i) => <Bubble key={i} msg={m} color={agent.color} />)}
        {loading && <TypingDots color={agent.color} />}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: "12px 16px",
        borderTop: `1px solid ${T.border}`,
        display: "flex", gap: "9px", alignItems: "flex-end",
      }}>
        <textarea
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          onClick={e => { e.stopPropagation(); onActivate(); }}
          placeholder={`Message ${agent.name}…`}
          rows={1}
          style={{
            flex: 1,
            background: T.surface,
            border: `1px solid ${active ? agent.color + "45" : "#222"}`,
            borderRadius: "10px",
            padding: "9px 13px",
            color: T.text,
            fontSize: "14px",
            lineHeight: 1.5,
            resize: "none",
            outline: "none",
            maxHeight: "96px",
            overflowY: "auto",
            transition: "border-color 0.2s",
          }}
        />
        <button
          onClick={e => { e.stopPropagation(); send(); }}
          disabled={!input.trim() || loading}
          style={{
            width: "38px", height: "38px", borderRadius: "9px",
            background: input.trim() && !loading ? agent.color : "#202020",
            border: "none",
            cursor: input.trim() && !loading ? "pointer" : "default",
            color: input.trim() && !loading ? "#0A0A0A" : "#404040",
            fontSize: "17px", fontWeight: 700,
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background 0.2s, color 0.2s",
            flexShrink: 0,
          }}
        >
          ↑
        </button>
      </div>
    </div>
  );
}
