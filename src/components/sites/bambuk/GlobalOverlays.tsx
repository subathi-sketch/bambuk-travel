"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CONTACT_SUBJECTS } from "./data";

interface GlobalOverlaysProps {
  contactOpen: boolean;
  onCloseContact: () => void;
  showreelOpen: boolean;
  onCloseShowreel: () => void;
}

const CONFETTI_PIECES = [
  { x: -48, y: -62, r: "-40deg", d: "0ms", c: "#c9f59a" },
  { x: -24, y: -76, r: "25deg", d: "40ms", c: "#fafbfa" },
  { x: 6, y: -82, r: "-15deg", d: "80ms", c: "#cef79f" },
  { x: 34, y: -72, r: "48deg", d: "30ms", c: "#ec3a4c" },
  { x: 52, y: -54, r: "-65deg", d: "60ms", c: "#c9f59a" },
  { x: -54, y: -34, r: "70deg", d: "90ms", c: "#fafbfa" },
  { x: 46, y: -32, r: "-30deg", d: "20ms", c: "#cef79f" },
  { x: -12, y: -56, r: "15deg", d: "100ms", c: "#ec3a4c" },
];

export function GlobalOverlays({
  contactOpen,
  onCloseContact,
  showreelOpen,
  onCloseShowreel,
}: GlobalOverlaysProps) {
  const [cookiesDismissed, setCookiesDismissed] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [preloaderProgress, setPreloaderProgress] = useState(0.25);

  // Contact form state
  const [selectedSolution, setSelectedSolution] = useState("");
  const [selectedBudget, setSelectedBudget] = useState("");
  const [solutionMenuOpen, setSolutionMenuOpen] = useState(false);
  const [budgetMenuOpen, setBudgetMenuOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // Custom pointer state
  const pointerRef = useRef<HTMLDivElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let skipPreloader = false;
    const t0 = window.setTimeout(() => {
      try {
        if (localStorage.getItem("bambuk_cookies_accepted") === "1") {
          setCookiesDismissed(true);
        }
        if (sessionStorage.getItem("bambuk_preloader_shown") === "1") {
          skipPreloader = true;
          setPreloaderDone(true);
        }
      } catch {
        // ignore storage errors
      }
    }, 0);

    const t1 = window.setTimeout(() => {
      if (!skipPreloader) setPreloaderProgress(0.65);
    }, 180);
    const t2 = window.setTimeout(() => {
      if (!skipPreloader) setPreloaderProgress(1);
    }, 520);
    const t3 = window.setTimeout(() => {
      setPreloaderDone(true);
      try {
        sessionStorage.setItem("bambuk_preloader_shown", "1");
      } catch {
        // ignore
      }
    }, 880);

    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  useEffect(() => {
    const pointer = pointerRef.current;
    if (!pointer || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      pointer.classList.add("visible");
      pointer.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
    };
    const onLeave = () => pointer.classList.remove("visible");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (contactOpen) onCloseContact();
        if (showreelOpen) onCloseShowreel();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [contactOpen, showreelOpen, onCloseContact, onCloseShowreel]);

  useEffect(() => {
    const vid = modalVideoRef.current;
    if (!vid) return;
    if (showreelOpen) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [showreelOpen]);

  const activeSubject = CONTACT_SUBJECTS.find((s) => s.name === selectedSolution);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!selectedSolution) nextErrors.solution = "Please select an experience";
    if (!selectedBudget) nextErrors.budget = "Please select a trip budget";
    if (!name.trim()) nextErrors.name = "Please enter your name";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid e-mail";
    }
    if (!policyAccepted) nextErrors.policy = "Please accept the Privacy Policy";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const resetContact = () => {
    setSubmitted(false);
    setSelectedSolution("");
    setSelectedBudget("");
    setName("");
    setEmail("");
    setMessage("");
    setPolicyAccepted(false);
    setErrors({});
  };

  return (
    <>
      {!preloaderDone && (
        <>
          <div className="preloader-backdrop" aria-hidden="true" data-theme="dark">
            <span className="preloader-tint" />
            <video className="preloader-video" muted playsInline autoPlay loop preload="auto">
              <source src="/sites/bambuk/videos/preloader-av1.mp4" type='video/mp4; codecs="av01.0.04M.08"' />
              <source src="/sites/bambuk/videos/preloader.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="preloader-copy" role="status" aria-busy="true" data-theme="dark">
            <div className="container">
              <div className="preloader-content col-start-7 col-span-6">
                <p className="preloader-title font-6">Real travel begins with wonder</p>
                <div className="preloader-progress">
                  <span
                    className="preloader-progress-fill"
                    style={{ transform: `scaleX(${preloaderProgress})` }}
                  />
                </div>
                <span className="preloader-label">Loading</span>
              </div>
            </div>
          </div>
        </>
      )}

      <div ref={pointerRef} className="custom-pointer" aria-hidden="true">
        <div className="custom-pointer--dot" />
        <div className="custom-pointer--link">View</div>
      </div>

      {!cookiesDismissed && (
        <div className="cookies" data-theme="dark" role="region" aria-label="Cookie consent">
          <p>This website uses cookies.</p>
          <button
            type="button"
            className="cta transparent"
            onClick={() => {
              setCookiesDismissed(true);
              try {
                localStorage.setItem("bambuk_cookies_accepted", "1");
              } catch {
                // ignore
              }
            }}
          >
            <span className="with-text">
              <span className="with-text-col" data-text="Accept">
                Accept
              </span>
              <span className="mask mask-checked" style={{ width: "20px", height: "20px" }} />
            </span>
          </button>
        </div>
      )}

      <Link
        className="advent-gift-link"
        href="/advent-calendar-2026"
        aria-label="Open the Bambuk seasonal travel calendar"
      >
        <span className="note" aria-hidden="true">
          Psst… open me
        </span>
        <span className="spark" aria-hidden="true" />
        <span className="confetti" aria-hidden="true">
          {CONFETTI_PIECES.map((piece, idx) => (
            <i
              key={idx}
              style={
                {
                  "--x": piece.x,
                  "--y": piece.y,
                  "--r": piece.r,
                  "--d": piece.d,
                  "--c": piece.c,
                } as React.CSSProperties
              }
            />
          ))}
        </span>
        <span className="box" aria-hidden="true">
          <span className="q q1" />
          <span className="q q2" />
          <span className="q q3" />
          <span className="q q4" />
          <svg viewBox="0 0 76 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              className="bow-lr"
              d="M38.5 25.5C44.5 14 59 5.5 67 11.5C73.5 16.5 67.5 29.5 38.5 25.5Z"
              stroke="#FAFBFA"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="bow-ll"
              d="M37.5 25.5C31.5 14 17 5.5 9 11.5C2.5 16.5 8.5 29.5 37.5 25.5Z"
              stroke="#FAFBFA"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="bow-tl"
              d="M37.5 25.5C32 34 25 42 18 47"
              stroke="#FAFBFA"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              className="bow-tr"
              d="M38.5 25.5C44 34 51 42 58 47"
              stroke="#FAFBFA"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </Link>

      {/* Contact Form Popup */}
      <div
        id="contact-form"
        className={`popup${contactOpen ? " active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!contactOpen}
        data-theme="light"
        onClick={(e) => {
          if (e.target === e.currentTarget) onCloseContact();
        }}
      >
        <div
          className="popup-scroller"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseContact();
          }}
        >
          {submitted ? (
            <div className="popup-content modal-msg">
              <button
                type="button"
                className="cta close with-text"
                aria-label="Close"
                onClick={() => {
                  resetContact();
                  onCloseContact();
                }}
              >
                <span className="with-text">
                  <span className="with-text-col" data-text="Close">
                    Close
                  </span>
                  <span className="mask mask-close" />
                </span>
              </button>
              <div className="modal-msg-body">
                <div className="modal-msg-text">
                  <p className="font-5">Trip inquiry received!</p>
                  <p className="font-8">Thanks for reaching out. Our travel curator panda will get back to you soon</p>
                </div>
                <button
                  type="button"
                  className="cta toxic with-text"
                  onClick={() => {
                    resetContact();
                    onCloseContact();
                  }}
                >
                  <span className="with-text">
                    <span className="with-text-col" data-text="Got it">
                      Got it
                    </span>
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="popup-content contact-popup">
              <button
                type="button"
                className="cta close with-text"
                aria-label="Close"
                onClick={onCloseContact}
              >
                <span className="with-text">
                  <span className="with-text-col" data-text="Close">
                    Close
                  </span>
                  <span className="mask mask-close" />
                </span>
              </button>
              <div className="contact-popup-head">
                <p className="font-5">Plan your trip</p>
                <p>Our travel curator will contact you as soon as possible</p>
              </div>

              <form className="form" onSubmit={handleSubmit} noValidate>
                <label className={solutionMenuOpen ? "open" : undefined}>
                  <span className="label">Experience</span>
                  <div
                    className="select"
                    role="combobox"
                    aria-controls="solution-listbox"
                    aria-expanded={solutionMenuOpen}
                    aria-haspopup="listbox"
                    tabIndex={0}
                    onClick={() => {
                      setSolutionMenuOpen((prev) => !prev);
                      setBudgetMenuOpen(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSolutionMenuOpen((prev) => !prev);
                      }
                    }}
                  >
                    <input
                      className="text"
                      readOnly
                      placeholder="Experience"
                      value={selectedSolution}
                      tabIndex={-1}
                    />
                    <span className="mask mask-arrow-tiny" />
                  </div>
                  {solutionMenuOpen && (
                    <div id="solution-listbox" className="options" role="listbox">
                      <div className="options-cta">
                        <span className="font-medium">Experience</span>
                      </div>
                      {CONTACT_SUBJECTS.map((subj) => (
                        <button
                          key={subj.name}
                          type="button"
                          role="option"
                          aria-selected={selectedSolution === subj.name}
                          className={`option${selectedSolution === subj.name ? " selected" : ""}`}
                          onClick={() => {
                            setSelectedSolution(subj.name);
                            setSelectedBudget("");
                            setSolutionMenuOpen(false);
                            setErrors((prev) => ({ ...prev, solution: "" }));
                          }}
                        >
                          {subj.name}
                        </button>
                      ))}
                      <button
                        type="button"
                        className="option"
                        style={{ color: "var(--color-dark1-100)" }}
                        onClick={() => {
                          setSelectedSolution("");
                          setSelectedBudget("");
                          setSolutionMenuOpen(false);
                        }}
                      >
                        Clear all
                      </button>
                    </div>
                  )}
                  {errors.solution && <span className="error-message">{errors.solution}</span>}
                </label>

                <label className={budgetMenuOpen ? "open" : undefined}>
                  <span className="label">Trip Budget</span>
                  <div
                    className={`select${!activeSubject ? " disabled" : ""}`}
                    role="combobox"
                    aria-controls="budget-listbox"
                    aria-expanded={budgetMenuOpen}
                    aria-haspopup="listbox"
                    tabIndex={activeSubject ? 0 : -1}
                    onClick={() => {
                      if (!activeSubject) return;
                      setBudgetMenuOpen((prev) => !prev);
                      setSolutionMenuOpen(false);
                    }}
                  >
                    <input
                      className="text"
                      readOnly
                      disabled={!activeSubject}
                      placeholder="Trip Budget"
                      value={selectedBudget}
                      tabIndex={-1}
                    />
                    <span className="mask mask-arrow-tiny" />
                  </div>
                  {budgetMenuOpen && activeSubject && (
                    <div id="budget-listbox" className="options" role="listbox">
                      {activeSubject.budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          role="option"
                          aria-selected={selectedBudget === b}
                          className={`option${selectedBudget === b ? " selected" : ""}`}
                          onClick={() => {
                            setSelectedBudget(b);
                            setBudgetMenuOpen(false);
                            setErrors((prev) => ({ ...prev, budget: "" }));
                          }}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  )}
                  {errors.budget && <span className="error-message">{errors.budget}</span>}
                </label>

                <label>
                  <span className="label">Name</span>
                  <span className="wpcf7-form-control-wrap">
                    <input
                      className="text"
                      type="text"
                      name="your_name"
                      required
                      maxLength={40}
                      placeholder="Enter Your name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: "" }));
                      }}
                    />
                  </span>
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </label>

                <label>
                  <span className="label">E-mail</span>
                  <span className="wpcf7-form-control-wrap">
                    <input
                      className="text"
                      type="email"
                      name="your_email"
                      required
                      maxLength={40}
                      placeholder="Enter Your e-mail"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                    />
                  </span>
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </label>

                <label>
                  <span className="label">Message</span>
                  <span className="wpcf7-form-control-wrap">
                    <textarea
                      className="text"
                      rows={3}
                      maxLength={2000}
                      name="your_message"
                      placeholder="Enter Your message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </span>
                </label>

                <div className="flex-h x-between y-center" style={{ width: "100%", flexWrap: "wrap", gap: "16px" }}>
                  <label className="checkbox">
                    <input
                      className="box"
                      type="checkbox"
                      checked={policyAccepted}
                      onChange={(e) => {
                        setPolicyAccepted(e.target.checked);
                        setErrors((prev) => ({ ...prev, policy: "" }));
                      }}
                    />
                    <span className="label">
                      I understand &amp; accept the{" "}
                      <Link href="/privacy-policy">
                        Privacy Policy
                      </Link>
                    </span>
                  </label>

                  <button type="submit" className="cta toxic with-text">
                    <span className="with-text">
                      <span className="with-text-col" data-text="Send Message">
                        Send Message
                      </span>
                    </span>
                  </button>
                </div>
                {errors.policy && <span className="error-message">{errors.policy}</span>}
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Showreel Fullscreen Video Modal */}
      <div
        className={`popup${showreelOpen ? " active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!showreelOpen}
        data-theme="dark"
        onClick={(e) => {
          if (e.target === e.currentTarget) onCloseShowreel();
        }}
      >
        <div
          className="popup-scroller"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseShowreel();
          }}
        >
          <div className="popup-content video-modal">
            <button
              type="button"
              className="cta close with-text"
              aria-label="Close"
              onClick={onCloseShowreel}
            >
              <span className="with-text">
                <span className="with-text-col" data-text="Close">
                  Close
                </span>
                <span className="mask mask-close" />
              </span>
            </button>
            <video ref={modalVideoRef} controls playsInline preload="metadata">
              <source src="/sites/bambuk/videos/showreel_full_hd.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </>
  );
}
