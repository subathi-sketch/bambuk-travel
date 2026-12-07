"use client";

import Link from "next/link";
import { useState } from "react";
import { BambukPageShell } from "./BambukPageShell";
import { CONTACT_SUBJECTS } from "./data";

export function ContactsClient() {
  const [solution, setSolution] = useState(CONTACT_SUBJECTS[0].name);
  const [budget, setBudget] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const activeSubject = CONTACT_SUBJECTS.find((s) => s.name === solution) ?? CONTACT_SUBJECTS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !agreed) {
      setError("Please fill in your name, valid e-mail, and accept the Privacy Policy.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <BambukPageShell mainClass="page_contacts">
      <section className="subpage-hero" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Travel Concierge · Contact</p>
            <div className="pillar-card" style={{ marginTop: "16px" }}>
              <p className="font-8" style={{ color: "var(--color-grey-100)" }}>
                Direct email
              </p>
              <a href="mailto:welcome@bambuktravel.com" className="font-6" style={{ textDecoration: "underline" }}>
                welcome@bambuktravel.com
              </a>
              <p className="font-8" style={{ color: "var(--color-grey-100)", marginTop: "12px" }}>
                Travel Base
              </p>
              <p className="font-7">Lviv, Ukraine · Curating Journeys Worldwide</p>
            </div>
          </div>

          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-2">Tell us where you dream of going and our travel curator will reach out</h1>

            {submitted ? (
              <div className="pillar-card" style={{ marginTop: "20px", gap: "16px" }}>
                <p className="font-5">Thank you, {name}!</p>
                <p className="font-7" style={{ color: "var(--color-grey-100)" }}>
                  Your trip inquiry regarding <strong>{solution}</strong> has been received. Our expedition curators
                  will craft your initial route ideas shortly.
                </p>
                <div>
                  <button
                    type="button"
                    className="cta with-text toxic"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                      setBudget("");
                    }}
                  >
                    <span className="with-text">
                      <span className="with-text-col" data-text="Send another inquiry">
                        Send another inquiry
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex-v"
                style={{ gap: "20px", marginTop: "20px", maxWidth: "680px" }}
              >
                <div className="flex-v" style={{ gap: "10px" }}>
                  <span className="font-8" style={{ color: "var(--color-grey-100)" }}>
                    Select travel experience
                  </span>
                  <div className="subpage-filters">
                    {CONTACT_SUBJECTS.map((s) => (
                      <button
                        key={s.name}
                        type="button"
                        className={`subpage-chip${solution === s.name ? " active" : ""}`}
                        onClick={() => {
                          setSolution(s.name);
                          setBudget("");
                        }}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-v" style={{ gap: "10px" }}>
                  <span className="font-8" style={{ color: "var(--color-grey-100)" }}>
                    Estimated trip budget (per traveler)
                  </span>
                  <div className="subpage-filters">
                    {activeSubject.budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        className={`subpage-chip${budget === b ? " active" : ""}`}
                        onClick={() => setBudget(b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="subpage-grid-2">
                  <label className="flex-v" style={{ gap: "8px" }}>
                    <span className="font-8">Your name *</span>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{
                        padding: "14px 16px",
                        borderRadius: "6px",
                        border: "1px solid rgba(25, 47, 24, 0.2)",
                        background: "var(--color-light1-100)",
                      }}
                    />
                  </label>

                  <label className="flex-v" style={{ gap: "8px" }}>
                    <span className="font-8">E-mail *</span>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        padding: "14px 16px",
                        borderRadius: "6px",
                        border: "1px solid rgba(25, 47, 24, 0.2)",
                        background: "var(--color-light1-100)",
                      }}
                    />
                  </label>
                </div>

                <label className="flex-v" style={{ gap: "8px" }}>
                  <span className="font-8">Journey details</span>
                  <textarea
                    rows={4}
                    placeholder="Tell us your preferred destinations, travel dates, group size, and pace"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{
                      padding: "14px 16px",
                      borderRadius: "6px",
                      border: "1px solid rgba(25, 47, 24, 0.2)",
                      background: "var(--color-light1-100)",
                    }}
                  />
                </label>

                <label className="flex-h y-center" style={{ gap: "10px", cursor: "pointer" }}>
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                  <span className="font-8">
                    I accept the{" "}
                    <Link href="/privacy-policy" style={{ textDecoration: "underline" }}>
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                {error && (
                  <p className="font-8" style={{ color: "#ec3a4c" }}>
                    {error}
                  </p>
                )}

                <div>
                  <button type="submit" className="cta with-text toxic">
                    <span className="with-text">
                      <span className="with-text-col" data-text="Send message">
                        Send message
                      </span>
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}
