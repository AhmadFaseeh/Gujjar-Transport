"use client";

import { useEffect, useState } from "react";

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 480);
    };

    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      <a
        href="https://wa.me/971501234567"
        target="_blank"
        rel="noreferrer"
        className="group flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_15px_35px_rgba(37,211,102,0.35)] transition hover:-translate-y-1"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="text-xl">💬</span>
        <span className="hidden sm:inline">Chat with us</span>
      </a>

      <button
        type="button"
        onClick={scrollToTop}
        className={`rounded-full border border-[#10231b]/10 bg-white p-3 text-[#10231b] shadow-lg transition-all duration-300 ${isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </div>
  );
}
