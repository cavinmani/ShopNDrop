"use client";

import React, { useState } from "react";
import styles from "../../styles/chat-support.module.scss";

export default function ChatSupport() {
  const [activeThread, setActiveThread] = useState<string>("T-1");
  const [msgText, setMsgText] = useState<string>("");
  const [chatHistory, setChatHistory] = useState([
    { id: "h-1", sender: "customer", text: "Hi, I placed order #9901 but forgot to add milk. Can we update it?", time: "15:40" },
    { id: "h-2", sender: "agent", text: "Hi Sarah! Yes, I can add that for you. One moment while I update your registry.", time: "15:42" },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    setChatHistory([
      ...chatHistory,
      { id: Date.now().toString(), sender: "agent", text: msgText, time: "Just now" }
    ]);
    setMsgText("");
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Chat Support Portal</h1>
        <div className={styles.actions}>
          <button className={styles.btn}>Portal Settings</button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.label}>Active Live Chats</span>
          <span className={styles.value}>3 Sessions</span>
          <span className={styles.change}>Avg. response under 45s</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.label}>Queued Customers</span>
          <span className={styles.value}>0 Waiting</span>
          <span className={styles.change} style={{ color: "#10b981" }}>No backlog queue</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.label}>Satisfactory Rating</span>
          <span className={styles.value}>98.8%</span>
          <span className={styles.change} style={{ color: "#10b981" }}>+0.8% increase</span>
        </div>
      </div>

      <div className={styles.contentCard}>
        <h2 className={styles.cardTitle}>Customer Live Chat Support</h2>
        <div className={styles.chatGrid}>
          {/* Threads list */}
          <div className={styles.threadsList}>
            <button
              className={`${styles.threadItem} ${activeThread === "T-1" ? styles.active : ""}`}
              onClick={() => setActiveThread("T-1")}
            >
              <span className={styles.threadUser}>Sarah Jenkins</span>
              <span className={styles.threadPreview}>Update Order #9901...</span>
            </button>
            <button
              className={`${styles.threadItem} ${activeThread === "T-2" ? styles.active : ""}`}
              onClick={() => setActiveThread("T-2")}
            >
              <span className={styles.threadUser}>Liam Neeson</span>
              <span className={styles.threadPreview}>Thank you so much!</span>
            </button>
            <button
              className={`${styles.threadItem} ${activeThread === "T-3" ? styles.active : ""}`}
              onClick={() => setActiveThread("T-3")}
            >
              <span className={styles.threadUser}>Bruce Wayne</span>
              <span className={styles.threadPreview}>Is express van shipping available?</span>
            </button>
          </div>

          {/* Chat Window */}
          <div className={styles.chatWindow}>
            <div className={styles.chatHeader}>
              Talking with {activeThread === "T-1" ? "Sarah Jenkins" : activeThread === "T-2" ? "Liam Neeson" : "Bruce Wayne"}
            </div>
            
            <div className={styles.chatMessages}>
              {chatHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`${styles.messageBubble} ${msg.sender === "customer" ? styles.received : styles.sent}`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <form className={styles.chatInputArea} onSubmit={handleSend}>
              <input
                type="text"
                placeholder="Type your support message..."
                value={msgText}
                onChange={(e) => setMsgText(e.target.value)}
              />
              <button type="submit" className={styles.sendBtn}>Send</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
