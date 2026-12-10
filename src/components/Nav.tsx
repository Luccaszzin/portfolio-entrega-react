import { useState } from "react";
import type { Page } from "@/types";
export default function Nav({ current, nav }: { current: Page; nav: (p: Page) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header
      style={{ borderBottom: "1px solid #232924" }}
      className="sticky top-0 z-50 bg-bone-white"
    >
      <div
        style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px" }}
        className="flex items-center justify-between h-14"
      >
        {/* Wordmark */}
        <button
          onClick={() => nav("home")}
          className="flex items-center gap-1 select-none"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700,
              fontSize: 20,
              color: "#121613",
              position: "relative",
            }}
          >
            Lucas
            <span
              style={{
                display: "block",
                position: "absolute",
                bottom: -2,
                left: 0,
                width: "100%",
                height: 2,
                background: "#2bee4b",
              }}
            />
          </span>
          <span
            className="micro-label"
            style={{ color: "#516254", marginLeft: 6 }}
          >
            · Dev
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {(
            [
              ["home", "Início"],
              ["projects", "Projetos"],
              ["skills", "Habilidades"],
            ] as [Page, string][]
          ).map(([page, label]) => (
            <button
              key={page}
              onClick={() => nav(page)}
              className={`nav-link ${current === page || (current === "grupo-sp" && page === "projects") || (current === "transagua" && page === "projects") ? "active" : ""}`}
              style={{ background: "none", border: "none" }}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="mailto:lucassilvalima@email.com"
            className="btn-primary"
            style={{ textDecoration: "none" }}
          >
            Contato →
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden micro-label flex items-center gap-2"
          style={{ background: "none", border: "none", cursor: "pointer", color: "#121613" }}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              width: 20,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  height: 2,
                  background: menuOpen && i === 1 ? "#2bee4b" : "#121613",
                  borderRadius: 1,
                  transition: "background 0.2s",
                }}
              />
            ))}
          </span>
          Menu
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "#fafffa",
            borderTop: "1px solid #232924",
            padding: "24px 40px",
          }}
        >
          {(
            [
              ["home", "Início"],
              ["projects", "Projetos"],
              ["skills", "Habilidades"],
            ] as [Page, string][]
          ).map(([page, label]) => (
            <button
              key={page}
              onClick={() => { nav(page); setMenuOpen(false); }}
              className="nav-link block mb-5"
              style={{ background: "none", border: "none", display: "block" }}
            >
              {label}
            </button>
          ))}
          <a
            href="mailto:lucassilvalima@email.com"
            className="btn-primary"
            style={{ textDecoration: "none", display: "inline-flex" }}
          >
            Contato →
          </a>
        </div>
      )}
    </header>
  );
}

