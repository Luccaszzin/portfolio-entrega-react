import transagua1 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.44.jpeg";
import transagua2 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.45.jpeg";
import transagua3 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.45__1_.jpeg";
import gruposp1 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.06.jpeg";
import gruposp2 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.07.jpeg";
import gruposp3 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.07__1_.jpeg";

import type { Page } from "@/types";
export default function Projects({ nav }: { nav: (p: Page) => void }) {
  return (
    <main style={{ minHeight: "100vh" }}>
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 40px" }}>
        <p className="micro-label mb-4" style={{ color: "#516254" }}>
          Portfólio
        </p>
        <h1
          className="display-serif"
          style={{ fontSize: "clamp(48px, 8vw, 120px)", color: "#121613", marginBottom: 16 }}
        >
          Projetos
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            fontWeight: 200,
            color: "#516254",
            letterSpacing: "-0.36px",
            marginBottom: 80,
            maxWidth: 480,
          }}
        >
          Dois sistemas completos, construídos do zero com back-end, banco de
          dados e front-end.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 0, borderTop: "1px solid #232924" }}>
          {[
            {
              id: "grupo-sp" as Page,
              num: "01",
              tag: "Full-Stack · Real Estate",
              title: "Grupo São Paulo",
              desc: "Site institucional e painel administrativo para empresa de alocação de imóveis. Autenticação, cadastro de imóveis, sistema de reservas, avaliações e relatórios financeiros.",
              stack: ["JavaScript", "HTML & CSS", "Python"],
              img: gruposp2,
              year: "2025–2026",
            },
            {
              id: "transagua" as Page,
              num: "02",
              tag: "Full-Stack · Construção Civil",
              title: "Transágua SGOC",
              desc: "Sistema de Gestão Operacional de Campo com 3 linhas hierárquicas. Controle de RDOs, equipes, logística, combustível e ocorrências em tempo real.",
              stack: ["JavaScript", "Python", "HTML & CSS"],
              img: transagua1,
              year: "2025–2026",
            },
          ].map((p, i) => (
            <div
              key={p.id}
              style={{ borderBottom: "1px solid #232924", padding: "60px 0" }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 1fr 1fr",
                  gap: 40,
                  alignItems: "start",
                }}
                className="project-row"
              >
                <p className="display-serif" style={{ fontSize: 48, color: "#c8d2c8" }}>
                  {p.num}
                </p>

                <div>
                  <p className="micro-label mb-3" style={{ color: "#2bee4b" }}>
                    {p.tag}
                  </p>
                  <h2
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: 48,
                      fontWeight: 700,
                      color: "#121613",
                      lineHeight: 1.05,
                      marginBottom: 20,
                    }}
                  >
                    {p.title}
                  </h2>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 16,
                      fontWeight: 300,
                      color: "#516254",
                      lineHeight: 1.6,
                      marginBottom: 24,
                      maxWidth: 400,
                    }}
                  >
                    {p.desc}
                  </p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        style={{
                          border: "1px solid #c8d2c8",
                          borderRadius: 999,
                          padding: "4px 14px",
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 11,
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.11px",
                          color: "#516254",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <button onClick={() => nav(p.id)} className="btn-primary">
                    Ver projeto →
                  </button>
                </div>

                <div
                  style={{
                    overflow: "hidden",
                    borderRadius: 14,
                    aspectRatio: "4/3",
                    background: "#232924",
                  }}
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    className="img-green-filter"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accent band */}
      <section style={{ background: "#2bee4b", height: 120, display: "flex", alignItems: "center", padding: "0 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", width: "100%" }}>
          <p className="micro-label" style={{ color: "#121613" }}>
            Mais projetos em desenvolvimento —{" "}
            <a href="mailto:lucassilvalima@email.com" style={{ textDecoration: "underline", color: "#121613" }}>
              entre em contato
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}

