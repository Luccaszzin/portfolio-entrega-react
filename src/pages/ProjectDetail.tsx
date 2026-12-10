import transagua1 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.44.jpeg";
import transagua2 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.45.jpeg";
import transagua3 from "@/imports/WhatsApp_Image_2026-09-01_at_10.12.45__1_.jpeg";
import gruposp1 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.06.jpeg";
import gruposp2 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.07.jpeg";
import gruposp3 from "@/imports/WhatsApp_Image_2026-09-01_at_10.13.07__1_.jpeg";

import type { Page } from "@/types";
export default function ProjectDetail({ id, nav }: { id: "grupo-sp" | "transagua"; nav: (p: Page) => void }) {
  const isGrupo = id === "grupo-sp";

  const project = isGrupo
    ? {
        num: "01",
        tag: "Full-Stack · Plataforma Imobiliária",
        title: "Grupo São Paulo",
        subtitle: "Gestão completa de imóveis para locação",
        year: "2025–2026",
        desc: `O Grupo São Paulo é uma empresa de alocação de imóveis que precisava de uma presença digital completa. Desenvolvi o site institucional e um sistema administrativo do zero — cobrindo tudo desde o cadastro de imóveis até o controle financeiro de reservas.`,
        challenge: `O desafio principal foi construir um sistema de múltiplos perfis: locatários que buscam e reservam imóveis, e administradores que gerenciam toda a operação. Cada parte precisava de lógica de autenticação, permissões e fluxos distintos.`,
        stack: ["JavaScript", "HTML & CSS", "Python"],
        features: [
          "Autenticação com múltiplos perfis (admin / locatário)",
          "Cadastro e gestão de imóveis com fotos",
          "Sistema de reservas com aprovação",
          "Painel administrativo com métricas financeiras",
          "Avaliações de imóveis por locatários",
          "Tokens de acesso e controle de permissões",
        ],
        images: [gruposp1, gruposp2, gruposp3],
        imgLabels: ["Tela de login", "Painel administrativo", "Gestão de imóveis"],
      }
    : {
        num: "02",
        tag: "Full-Stack · Construção Civil",
        title: "Transágua SGOC",
        subtitle: "Sistema de Gestão Operacional de Campo",
        year: "2025–2026",
        desc: `A Transágua precisava de um sistema para gerenciar operações em campo de forma hierárquica. Criei o SGOC — Sistema de Gestão Operacional de Campo — com 3 linhas de acesso distintas: trabalhadores em campo, supervisores e gestores.`,
        challenge: `O principal desafio foi modelar a hierarquia de 3 linhas onde cada nível tem visibilidade e permissões diferentes. Dados de produção (RDOs), logística e combustível precisavam fluir entre os níveis em tempo real, com alertas automáticos para ocorrências críticas.`,
        stack: ["JavaScript", "Python", "HTML & CSS"],
        features: [
          "3 linhas de acesso hierárquico (Campo / Supervisão / Gestão)",
          "RDO (Relatório Diário de Obras) com controle de metas",
          "Dashboard de visão geral consolidada",
          "Gestão de equipes e contratos ativos",
          "Controle de logística e consumo de combustível",
          "Sistema de ocorrências com alertas críticos",
          "Relatórios de produtividade por contrato",
        ],
        images: [transagua2, transagua1, transagua3],
        imgLabels: ["Dashboard gestão (Linha 3)", "Visão geral consolidada", "Interface de campo (Linha 1)"],
      };

  return (
    <main style={{ minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 40px 60px" }}>
        <button
          onClick={() => nav("projects")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.11px",
            color: "#516254",
            marginBottom: 48,
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: 0,
          }}
        >
          ← Todos os projetos
        </button>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "end" }}>
          <div>
            <p className="micro-label mb-4" style={{ color: "rgba(43, 238, 75, 0.7)" }}>
              {project.tag}
            </p>
            <h1
              className="display-serif"
              style={{
                fontSize: "clamp(56px, 8vw, 120px)",
                color: "#121613",
                marginBottom: 20,
              }}
            >
              {project.title}
            </h1>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 20,
                fontWeight: 200,
                color: "#516254",
                letterSpacing: "-0.4px",
              }}
            >
              {project.subtitle}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              paddingBottom: 8,
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 300,
                color: "#121613",
                lineHeight: 1.6,
              }}
            >
              {project.desc}
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {project.stack.map((s) => (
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
          </div>
        </div>
      </section>

      {/* Main screenshot */}
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px 80px" }}>
        <div
          style={{
            borderRadius: 14,
            overflow: "hidden",
            background: "#232924",
            aspectRatio: "16/9",
          }}
        >
          <img
            src={project.images[0]}
            alt={project.imgLabels[0]}
            className="img-green-filter"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <p className="micro-label mt-3" style={{ color: "#516254" }}>
          {project.imgLabels[0]}
        </p>
      </section>

      {/* Challenge + Features */}
      <section style={{ background: "#121613", padding: "80px 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
            <div>
              <p className="micro-label mb-6" style={{ color: "#2bee4b" }}>
                O desafio
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 18,
                  fontWeight: 200,
                  color: "#fafffa",
                  lineHeight: 1.6,
                  letterSpacing: "-0.36px",
                }}
              >
                {project.challenge}
              </p>
            </div>
            <div>
              <p className="micro-label mb-6" style={{ color: "#2bee4b" }}>
                Funcionalidades
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {project.features.map((f, i) => (
                  <li
                    key={i}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      color: "#c8d2c8",
                      lineHeight: 1.5,
                      paddingLeft: 16,
                      position: "relative",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 6,
                        width: 6,
                        height: 6,
                        background: "#2bee4b",
                        borderRadius: "50%",
                        display: "block",
                      }}
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshot grid */}
      <section style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 40px" }}>
        <p className="micro-label mb-8" style={{ color: "#516254" }}>
          Telas do sistema
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {project.images.slice(1).map((img, i) => (
            <div key={i}>
              <div
                style={{
                  borderRadius: 14,
                  overflow: "hidden",
                  background: "#232924",
                  aspectRatio: "16/10",
                }}
              >
                <img
                  src={img}
                  alt={project.imgLabels[i + 1]}
                  className="img-green-filter"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <p className="micro-label mt-3" style={{ color: "#516254" }}>
                {project.imgLabels[i + 1]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Next project */}
      <section
        style={{
          borderTop: "1px solid #232924",
          padding: "60px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: 1400,
          margin: "0 auto",
          flexWrap: "wrap",
          gap: 20,
        }}
      >
        <button
          onClick={() => nav("projects")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.11px",
            color: "#516254",
            padding: 0,
          }}
        >
          ← Todos os projetos
        </button>
        <button
          onClick={() => nav(isGrupo ? "transagua" : "grupo-sp")}
          className="btn-primary"
        >
          {isGrupo ? "Ver Transágua →" : "Ver Grupo São Paulo →"}
        </button>
      </section>
    </main>
  );
}

