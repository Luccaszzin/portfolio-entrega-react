import transagua1 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.44.jpeg";
import transagua2 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.45.jpeg";
import transagua3 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.45__1_.jpeg";
import gruposp1 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.06.jpeg";
import gruposp2 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.07.jpeg";
import gruposp3 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.07__1_.jpeg";

import type { Page } from "@/types";
export default function Home({ nav }: { nav: (p: Page) => void }) {
  return (
    <main>
      {/* Hero */}
      <section
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "80px 40px 60px",
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div style={{ flex: 1 }}>
            <p className="micro-label mb-6" style={{ color: "#516254" }}>
              Portfólio · 2026
            </p>
            <h1
              className="display-serif"
              style={{
                fontSize: "clamp(64px, 10vw, 155px)",
                color: "#121613",
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
              }}
            >
              Lucas
              <br />
              <em style={{ fontStyle: "italic", color: "#516254" }}>Silva</em>
              <br />
              Lima
            </h1>
          </div>

          <div
            style={{
              maxWidth: 360,
              display: "flex",
              flexDirection: "column",
              gap: 20,
              paddingBottom: 8,
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 18,
                fontWeight: 200,
                lineHeight: 1.5,
                color: "#121613",
                letterSpacing: "-0.36px",
              }}
            >
              Desenvolvedor full-stack, 20 anos. Cursando Engenharia da
              Computação (2º período). Construo sistemas completos — do banco de
              dados à interface.
            </p>
            <button onClick={() => nav("projects")} className="btn-primary" style={{ alignSelf: "flex-start" }}>
              Ver Projetos →
            </button>
          </div>
        </div>

        {/* Project teasers inline */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
            borderTop: "1px solid #232924",
            paddingTop: 40,
          }}
        >
          {[
            {
              id: "grupo-sp" as Page,
              label: "01 · Real Estate",
              title: "Grupo São Paulo",
              desc: "Plataforma de alocação de imóveis com painel administrativo completo",
              img: gruposp2,
            },
            {
              id: "transagua" as Page,
              label: "02 · Construção Civil",
              title: "Transágua SGOC",
              desc: "Sistema de gestão operacional de campo com 3 linhas hierárquicas",
              img: transagua1,
            },
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => nav(p.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                padding: 0,
              }}
            >
              <div
                style={{
                  overflow: "hidden",
                  borderRadius: 14,
                  marginBottom: 16,
                  aspectRatio: "16/9",
                  background: "#232924",
                }}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="img-green-filter"
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                  onMouseOver={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)")}
                  onMouseOut={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
                />
              </div>
              <p className="micro-label mb-2" style={{ color: "#2bee4b" }}>
                {p.label}
              </p>
              <h3
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 700,
                  fontSize: 24,
                  color: "#121613",
                  marginBottom: 8,
                }}
              >
                {p.title}
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#516254", lineHeight: 1.5 }}>
                {p.desc}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Dark editorial section */}
      <section style={{ background: "#121613", padding: "80px 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "center",
            }}
            className="grid-cols-1 md:grid-cols-2"
          >
            <div>
              <p className="micro-label mb-6" style={{ color: "#2bee4b" }}>
                Sobre mim
              </p>
              <h2
                className="display-serif"
                style={{
                  fontSize: "clamp(40px, 6vw, 96px)",
                  color: "#fafffa",
                  marginBottom: 32,
                }}
              >
                Engenheiro
                <br />
                <em style={{ color: "#93b799", fontStyle: "italic" }}>em formação</em>
              </h2>
              <button onClick={() => nav("skills")} className="btn-ghost">
                Ver habilidades →
              </button>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 18,
                  fontWeight: 200,
                  lineHeight: 1.6,
                  color: "#fafffa",
                  letterSpacing: "-0.36px",
                  marginBottom: 24,
                }}
              >
                Acredito que bons sistemas nascem da combinação entre lógica
                sólida e interfaces que as pessoas realmente conseguem usar.
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  color: "#516254",
                  lineHeight: 1.6,
                  letterSpacing: "0.14px",
                }}
              >
                Cada projeto neste portfólio foi construído do zero — banco de
                dados, back-end, autenticação e front-end. Python · JavaScript ·
                HTML & CSS.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 32,
                  marginTop: 40,
                  paddingTop: 40,
                  borderTop: "1px solid #232924",
                }}
              >
                {[
                  { num: "2", label: "Projetos entregues" },
                  { num: "20", label: "Anos de idade" },
                  { num: "2°", label: "Período — Eng. Computação" },
                  { num: "3", label: "Linguagens dominadas" },
                ].map((s) => (
                  <div key={s.label}>
                    <p
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: 48,
                        fontWeight: 400,
                        color: "#516254",
                        lineHeight: 1,
                        marginBottom: 4,
                      }}
                    >
                      {s.num}
                    </p>
                    <p className="micro-label" style={{ color: "#c8d2c8" }}>
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accent band */}
      <section
        style={{
          background: "#2bee4b",
          height: 200,
          display: "flex",
          alignItems: "flex-start",
          padding: "40px 40px",
          maxWidth: "100%",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto", width: "100%", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 120,
              fontWeight: 700,
              color: "#fafffa",
              lineHeight: 0.9,
              opacity: 0.4,
            }}
          >
            L
          </span>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12, paddingTop: 8 }}>
            <p className="micro-label" style={{ color: "#121613" }}>
              Disponível para projetos
            </p>
            <a
              href="mailto:lucassilvalima@email.com"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 400,
                color: "#121613",
                textDecoration: "underline",
              }}
            >
              lucassilvalima@email.com
            </a>
          </div>
        </div>
      </section>


    </main>
  );
}

