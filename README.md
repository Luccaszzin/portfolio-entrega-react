# Portfólio — Lucas Silva Lima

Portfólio pessoal para apresentar minha formação, habilidades e os projetos Grupo São Paulo e Transágua SGOC. Esta é a entrega parcial do projeto final.

## Executar

Pré-requisitos: Node.js e pnpm instalados.

```bash
pnpm install
pnpm dev
```

Abra o endereço `Local` mostrado no terminal. Para gerar a versão de produção: `pnpm build`. Use o servidor Vite em vez da extensão Live Server para executar o projeto React.

## Escopo

- Apresentar informações pessoais, projetos e habilidades.
- Navegar entre Início, Projetos e Habilidades e os detalhes dos projetos.
- Alternar entre tema claro e escuro, lembrando a preferência.
- Consultar o perfil público do GitHub como demonstração de API.

## Organização

```text
src/
  components/  Componentes compartilhados (menu, botão, cartão)
  pages/       Conteúdo de cada página
  services/    Requisições para APIs externas
  contexts/    Estado compartilhado do tema
  hooks/       Funções React reutilizáveis, como useTheme
  imports/     Imagens dos projetos
  App.tsx      Rotas e layout com menu, conteúdo e rodapé
  index.css    Estilos globais e Tailwind
```

## Como funciona

- **React e JSX:** constroem a interface com componentes reutilizáveis. O projeto também usa TypeScript (JavaScript com tipos).
- **React Router:** define as rotas em `App.tsx`. O `Outlet` mostra a página escolhida dentro do layout com menu e rodapé. Para publicar em hospedagem estática, configure o servidor para servir `index.html` também nas rotas internas.
- **Tailwind CSS:** fornece classes de estilo, como as usadas no botão e no cartão. Estilos CSS e estilos em JSX ainda são usados nas páginas existentes.
- **API:** `services/api.ts` usa `fetch` para consultar `https://api.github.com/users/Luccaszzin`. O cartão na página Habilidades mostra carregamento, resultado ou erro. A API é pública, depende da internet e está sujeita ao limite de requisições do GitHub.
- **Context API:** `ThemeContext` compartilha o tema; `useTheme` permite acessá-lo. O `localStorage` guarda a preferência no navegador. O efeito visual usa um filtro CSS com compensação nas imagens.

## Reflexão

**Qual a importância de separar páginas, componentes reutilizáveis e lógica de API?**

As páginas organizam o conteúdo de cada rota. Os componentes reúnem elementos que podem ser reutilizados, evitando repetir código e facilitando manter uma aparência consistente. Os serviços concentram a comunicação com APIs, então uma mudança no endereço ou no tratamento da resposta pode ser feita em um lugar. Com essa separação, fica mais fácil encontrar problemas, testar partes do projeto e acrescentar funcionalidades conforme ele cresce.

## Observações para entrega

Confira o endereço de contato e as descrições dos projetos antes de enviar. O portfólio mostra informações dos projetos; ele não contém os sistemas completos do Grupo São Paulo e da Transágua.

## Repositório da entrega

https://github.com/Luccaszzin/portfolio-entrega-react
