import transagua1 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.44.jpeg";
import transagua2 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.45.jpeg";
import transagua3 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.45__1_.jpeg";
import gruposp1 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.06.jpeg";
import gruposp2 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.07.jpeg";
import gruposp3 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.07__1_.jpeg";

import type { Page } from "@/types";
export default function Skills({ nav }: { nav: (p: Page) => void }) {
  const skills = [
    {
      name: "Python",
      tag: "Back-end · Automação",
      desc: "Desenvolvimento de APIs, scripts de automação e lógica de negócio. Principal linguagem para back-end dos projetos.",
      level: 75,
      uses: ["APIs REST", "Automação de dados", "Lógica de negócio", "Banco de dados"],
    },
    {
      name: "JavaScript",
      tag: "Front-end · Full-stack",
      desc: "Construção de interfaces dinâmicas, manipulação do DOM e integração com APIs. Base do front-end em todos os projetos.",
      level: 80,
      uses: ["Interfaces dinâmicas", "DOM manipulation", "Fetch / APIs", "Lógica front-end"],
    },
    {
      name: "HTML",
      tag: "Estrutura · Semântica",
      desc: "Estruturação semântica de páginas web. Base de toda interface construída.",
      level: 90,
      uses: ["Estrutura semântica", "Formulários", "Acessibilidade básica", "SEO on-page"],
    },
    {
      name: "CSS",
      tag: "Estilo · Layout",
      desc: "Estilização e layout responsivo. Flexbox, Grid e animações para interfaces que funcionam em qualquer tela.",
      level: 82,
      uses: ["Flexbox & Grid", "Responsividade", "Animações", "Design systems"],
    },
  ];

  const learning = ["React", "TypeScript", "SQL", "Git & GitHub", "Node.js"];

  return (
    <main style={{ minHeight: "100vh" }}>
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 40px 60px" }}>
        <p className="micro-label mb-4" style={{ color: "#516254" }}>
          Stack técnico
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 24,
            marginBottom: 80,
          }}
        >
          <h1
            className="display-serif"
            style={{ fontSize: "clamp(48px, 8vw, 120px)", color: "#121613" }}
          >
            Habilidades
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 18,
              fontWeight: 200,
              color: "#516254",
              letterSpacing: "-0.36px",
              maxWidth: 360,
            }}
          >
            Tecnologias que uso para construir produtos do início ao fim.
          </p>
        </div>

        {/* Skills list */}
        <div style={{ borderTop: "1px solid #232924" }}>
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              style={{
                borderBottom: "1px solid #232924",
                padding: "40px 0",
                display: "grid",
                gridTemplateColumns: "200px 1fr 200px",
                gap: 40,
                alignItems: "center",
              }}
            >
              <div>
                <p className="display-serif" style={{ fontSize: 56, color: "#c8d2c8", lineHeight: 1 }}>
                  0{i + 1}
                </p>
              </div>
              <div>
                <p className="micro-label mb-2" style={{ color: "#2bee4b" }}>
                  {skill.tag}
                </p>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 40,
                    fontWeight: 700,
                    color: "#121613",
                    marginBottom: 12,
                  }}
                >
                  {skill.name}
                </h2>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    fontWeight: 300,
                    color: "#516254",
                    lineHeight: 1.6,
                    maxWidth: 480,
                    marginBottom: 16,
                  }}
                >
                  {skill.desc}
                </p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {skill.uses.map((u) => (
                    <span
                      key={u}
                      style={{
                        background: "#f0f5f0",
                        borderRadius: 4,
                        padding: "3px 10px",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 11,
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.11px",
                        color: "#516254",
                      }}
                    >
                      {u}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="micro-label mb-3" style={{ color: "#516254" }}>
                  Nível
                </p>
                <div
                  style={{
                    height: 2,
                    background: "#c8d2c8",
                    borderRadius: 1,
                    overflow: "hidden",
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${skill.level}%`,
                      background: "#2bee4b",
                      borderRadius: 1,
                    }}
                  />
                </div>
                <p
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 32,
                    fontWeight: 400,
                    color: "#121613",
                  }}
                >
                  {skill.level}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning section */}
      <section style={{ background: "#121613", padding: "80px 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px" }}>
          <p className="micro-label mb-6" style={{ color: "#2bee4b" }}>
            Em aprendizado
          </p>
          <h2
            className="display-serif"
            style={{ fontSize: "clamp(40px, 5vw, 72px)", color: "#fafffa", marginBottom: 40 }}
          >
            Próximos
            <em style={{ color: "#93b799", fontStyle: "italic" }}> passos</em>
          </h2>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {learning.map((tech) => (
              <span
                key={tech}
                style={{
                  border: "1px solid #232924",
                  borderRadius: 999,
                  padding: "10px 20px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  fontWeight: 400,
                  color: "#c8d2c8",
                  letterSpacing: "0.14px",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA to projects */}
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
        <p
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(24px, 4vw, 48px)",
            color: "#121613",
            maxWidth: 500,
          }}
        >
          Veja essas habilidades em prática nos projetos.
        </p>
        <button onClick={() => nav("projects")} className="btn-primary">
          Ver projetos →
        </button>
      </section>

      {/* Accent band */}
      <section style={{ background: "#2bee4b", height: 80, display: "flex", alignItems: "center", padding: "0 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", width: "100%" }}>
          <p className="micro-label" style={{ color: "#121613" }}>
            Lucas Silva Lima · Engenharia da Computação · 2º Período
          </p>
        </div>
      </section>
    </main>
  );
}

