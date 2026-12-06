"use client";

import { FormEvent, useState } from "react";

const services = [
  ["01", "AI Website Assistants", "Answer customer questions around the clock and turn visitors into qualified leads."],
  ["02", "Appointment Requests", "Capture service requests and preferred times so your team can follow up faster."],
  ["03", "Business Automations", "Reduce repetitive admin with thoughtful workflows for enquiries and follow-ups."],
];

export default function Home() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("Hi, I’m the NOVIX AI demo assistant. Ask me how AI can help a small business.");
  const [loading, setLoading] = useState(false);

  async function askAssistant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim() || loading) return;
    const question = message.trim();
    setLoading(true);
    setReply("");
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });
      const data = await response.json();
      setReply(data.reply || data.error || "I couldn’t complete that request. Please try again.");
    } catch {
      setReply("The demo assistant is temporarily unavailable. Please try again.");
    } finally {
      setLoading(false);
      setMessage("");
    }
  }

  return (
    <main>
      <div className="ambient ambientOne" />
      <div className="ambient ambientTwo" />
      <div className="shell">
        <header className="nav">
          <a className="brand" href="#" aria-label="NOVIX AI home"><span className="brandMark">N</span>NOVIX<span className="brandLight">AI</span></a>
          <nav><a href="#services">Solutions</a><a href="#how">How it works</a><a href="#demo">AI demo</a></nav>
          <a className="navButton" href="#contact">Let’s talk <span>↗</span></a>
        </header>

        <section className="hero">
          <div className="heroCopy">
            <div className="eyebrow"><i /> INTELLIGENT SYSTEMS FOR MODERN BUSINESS</div>
            <h1>Make your business<br /><span>work smarter.</span></h1>
            <p className="heroLead">NOVIX AI builds practical AI assistants and automations that help service businesses respond faster, capture more opportunities, and spend less time on repetitive work.</p>
            <div className="heroActions"><a className="button buttonPrimary" href="#services">Explore solutions <span>↗</span></a><a className="textLink" href="#demo">Try the AI demo <span>↓</span></a></div>
            <div className="heroFoot"><span>AI THAT WORKS FOR PEOPLE</span><span className="footLine" /><span>BUILT FOR BUSINESS</span></div>
          </div>
          <div className="heroArt" aria-label="Abstract silver NOVIX AI brand artwork">
            <div className="orbit orbitA" /><div className="orbit orbitB" /><div className="core"><span>N</span><small>NOVIX AI</small></div>
            <div className="artTag tagTop"><b>01 / RESPOND</b><span>Always-on assistance</span></div>
            <div className="artTag tagBottom"><b>02 / AUTOMATE</b><span>Less repetitive work</span></div>
          </div>
        </section>

        <section className="ticker" aria-label="NOVIX AI capabilities"><span>AI ASSISTANTS</span><i>✳</i><span>SMART WORKFLOWS</span><i>✳</i><span>LEAD CAPTURE</span><i>✳</i><span>BETTER CUSTOMER EXPERIENCES</span></section>

        <section id="services" className="section">
          <div className="sectionHead"><div><div className="eyebrow">WHAT WE BUILD / 001</div><h2>Technology that<br /><span>moves work forward.</span></h2></div><p>Not AI for the sake of AI. Focused tools that solve real operational problems and fit the way your business already works.</p></div>
          <div className="serviceGrid">{services.map(([number, title, description]) => <article className="serviceCard" key={number}><div className="serviceTop"><span>{number}</span><span>↗</span></div><h3>{title}</h3><p>{description}</p><div className="cardRule" /></article>)}</div>
        </section>

        <section id="how" className="process">
          <div className="eyebrow">A CLEARER WAY TO WORK / 002</div><h2>Simple by design.<br /><span>Useful by default.</span></h2>
          <div className="steps"><div><b>01</b><h3>Understand</h3><p>We identify the repetitive tasks and customer questions slowing your team down.</p></div><div><b>02</b><h3>Build</h3><p>We shape an assistant or workflow around your actual services and business process.</p></div><div><b>03</b><h3>Improve</h3><p>We review how it performs and refine the experience as your needs change.</p></div></div>
        </section>

        <section id="demo" className="demoSection">
          <div className="demoIntro"><div className="eyebrow">INTERACTIVE PREVIEW / 003</div><h2>Meet your new<br /><span>first response.</span></h2><p>Try the NOVIX AI assistant preview. Ask about customer support, appointment requests, or automating everyday tasks.</p></div>
          <div className="chatPanel"><div className="chatHeader"><div className="statusDot" /><div><b>NOVIX AI ASSISTANT</b><small>LIVE PRODUCT PREVIEW</small></div><span className="chatVersion">DEMO 01</span></div><div className="chatBody"><div className="assistantAvatar">N</div><div className="chatBubble">{reply || (loading ? "Thinking through that..." : "")}</div></div><form className="chatForm" onSubmit={askAssistant}><input value={message} onChange={event => setMessage(event.target.value)} placeholder="Ask how AI can help your business..." aria-label="Message the NOVIX AI demo assistant" maxLength={1000} /><button disabled={loading || !message.trim()}>{loading ? "..." : "SEND ↗"}</button></form><p className="demoNote">Preview only. This demo does not book appointments or access customer records.</p></div>
        </section>

        <section id="contact" className="contact">
          <div><div className="eyebrow">YOUR NEXT STEP / 004</div><h2>Build a smarter<br /><span>way to work.</span></h2><p>Tell us what slows your business down. We’ll start with the problem, then find the right solution.</p></div>
          <a className="button buttonPrimary" href="mailto:hello@novixai.com?subject=NOVIX%20AI%20consultation">Start a conversation <span>↗</span></a>
        </section>
        <footer className="footer"><a className="brand" href="#"><span className="brandMark">N</span>NOVIX<span className="brandLight">AI</span></a><span>INTELLIGENCE, PUT TO WORK.</span><span>© {new Date().getFullYear()} NOVIX AI</span></footer>
      </div>
    </main>
  );
}
