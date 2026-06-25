"use client";
import { useState } from "react";
import ChatPanel from "../components/ChatPanel";

const AGENTS = {
  matchmaker: {
    id: "matchmaker",
    name: "Zuri",
    title: "AI Matchmaker",
    tagline: "Finding your people in Nairobi",
    color: "#F59B23",
    avatar: "✦",
    greeting: "Karibu! I'm Zuri. Tell me — who are you looking to meet in Nairobi? Don't start with what they should look like. Tell me what kind of energy you want in your life.",
  },
  coach: {
    id: "coach",
    name: "Amani",
    title: "Relationship Coach",
    tagline: "Helping your connections grow deeper",
    color: "#4CAF7D",
    avatar: "◈",
    greeting: "Habari. I'm Amani. Whether you're preparing for a first meeting, working through a difficult connection, or trying to understand your own patterns — I'm here. What's on your mind?",
  },
};

export default function Home() {
  const [active, setActive] = useState("matchmaker");

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0A", color: "#F0EDE8" }}>

      {/* Nav */}
      <nav style={{
        padding: "18px 28px",
        borderBottom: "1px solid #1E1E1E",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "30px", height: "30px", borderRadius: "7px",
            background: "rgba(245,155,35,0.12)",
            border: "1px solid rgba(245,155,35,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#F59B23", fontWeight: 700, fontSize: "14px",
          }}>U</div>
          <span style={{ fontWeight: 700, fontSize: "15px", letterSpacing: "-0.02em" }}>
            Ubuntu<span style={{ color: "#F59B23", fontWeight: 300 }}> Connect</span>
          </span>
        </div>
        <span style={{ fontSize: "11px", color: "#5A5550", letterSpacing: "0.08em" }}>
          NAIROBI, KENYA
        </span>
      </nav>

      {/* Hero */}
      <div style={{ padding: "40px 28px 24px", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{
          fontSize: "10px", fontWeight: 600, letterSpacing: "0.14em",
          color: "#F59B23", textTransform: "uppercase", marginBottom: "12px",
        }}>
          Two agents. One roof.
        </div>
        <h1 style={{
          fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 700,
          lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: "12px",
        }}>
          Find your people.<br />
          <span style={{ color: "#F59B23", fontWeight: 300 }}>Then grow with them.</span>
        </h1>
        <p style={{ fontSize: "14px", color: "#7A7570", lineHeight: 1.75, maxWidth: "440px" }}>
          Zuri matches you with the right people in Nairobi.
          Amani helps you show up for those connections.
          The goal — leave the app for real human life.
        </p>
      </div>

      {/* Chat panels */}
      <div style={{
        padding: "0 28px 44px",
        maxWidth: "900px", margin: "0 auto",
        display: "flex", gap: "14px", flexWrap: "wrap",
      }}>
        {Object.values(AGENTS).map(agent => (
          <ChatPanel
            key={agent.id}
            agent={agent}
            active={active === agent.id}
            onActivate={() => setActive(agent.id)}
          />
        ))}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center", padding: "24px 28px 36px",
        borderTop: "1px solid #161616",
      }}>
        <p style={{ fontSize: "13px", color: "#4A4540", fontStyle: "italic" }}>
          "Umuntu ngumuntu ngabantu" — a person is a person through other people
        </p>
        <p style={{ fontSize: "10px", color: "#252520", marginTop: "8px", letterSpacing: "0.1em" }}>
          UBUNTU.AFRICA
        </p>
      </div>
    </div>
  );
}
