import { BrowserRouter, Outlet, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Nav from "@/components/Nav";
import Button from "@/components/Button";
import GithubProfileCard from "@/components/GithubProfileCard";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { useTheme } from "@/hooks/useTheme";
import type { Page } from "@/types";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import ProjectDetail from "@/pages/ProjectDetail";
import Skills from "@/pages/Skills";

const paths: Record<Page, string> = { home: "/", projects: "/projetos", "grupo-sp": "/projetos/grupo-sp", transagua: "/projetos/transagua", skills: "/habilidades" };
function usePageNavigation() {
  const navigate = useNavigate();
  return (page: Page) => { navigate(paths[page]); window.scrollTo({ top: 0, behavior: "smooth" }); };
}
function Layout() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const nav = usePageNavigation();
  const current = (Object.keys(paths) as Page[]).find((page) => paths[page] === location.pathname) ?? "home";
  return <div className="app-shell min-h-screen bg-bone-white">
    <Nav current={current} nav={nav} />
    <div className="mx-auto flex max-w-[1400px] justify-end px-10 pt-4">
      <Button onClick={toggleTheme} aria-label={theme === "light" ? "Ativar tema escuro" : "Ativar tema claro"}>
        {theme === "light" ? "☾ Tema escuro" : "☀ Tema claro"}
      </Button>
    </div>
    <Outlet />
    <footer className="bg-[#121613] px-10 py-10 text-[#fafffa]"><div className="mx-auto max-w-[1400px]">Lucas Silva Lima · Desenvolvedor Full-Stack</div></footer>
  </div>;
}
function HomePage() { const nav = usePageNavigation(); return <Home nav={nav} />; }
function ProjectsPage() { const nav = usePageNavigation(); return <Projects nav={nav} />; }
function DetailPage({ id }: { id: "grupo-sp" | "transagua" }) { const nav = usePageNavigation(); return <ProjectDetail id={id} nav={nav} />; }
function SkillsPage() { const nav = usePageNavigation(); return <><Skills nav={nav} /><section className="mx-auto max-w-[1400px] px-10 pb-16"><GithubProfileCard /></section></>; }
export default function App() {
  return <ThemeProvider><BrowserRouter><Routes><Route element={<Layout />}>
    <Route index element={<HomePage />} /><Route path="projetos" element={<ProjectsPage />} />
    <Route path="projetos/grupo-sp" element={<DetailPage id="grupo-sp" />} />
    <Route path="projetos/transagua" element={<DetailPage id="transagua" />} />
    <Route path="habilidades" element={<SkillsPage />} />
    <Route path="*" element={<main className="p-10">Página não encontrada. <a href="/">Voltar ao início</a></main>} />
  </Route></Routes></BrowserRouter></ThemeProvider>;
}
