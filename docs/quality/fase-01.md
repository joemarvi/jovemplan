# Evidências da Fase 01

Validação em 10/12/2026 com Node.js 26.15.0 e npm 11.21.3. Express 5.3.0, Zod 4.6.7, Pino 10.4.0, Helmet 9.0.0 e express-rate-limit 8.7.6. Angular 22.3.3, CLI 22.3.1, Bootstrap 5.3.9, RxJS 7.8.2 e Font Awesome 7.3.1. As duas aplicações usam TypeScript 6.0.3, ESLint 10.16.0, Prettier 3.10.2 e Vitest 5.1.2. Supertest 7.3.2 e Playwright 1.65.2.

| Verificação | Resultado observado |
| --- | --- |
| `npm ci`, `npm run format:check`, `npm run lint`, `npm run typecheck` | Aprovados nas duas aplicações. |
| `npm test` no backend | 7 testes passaram, cobrindo configuração, identificação de requisição, disponibilidade, CORS e rota inexistente. |
| `npm test` no frontend | 2 testes passaram, cobrindo renderização da rota inicial e link de retorno. |
| `npm run e2e` | 2 testes passaram no Chromium, incluindo chamada da API pelo navegador via proxy e recuperação da navegação. Bibliotecas e fontes de teste foram extraídas em diretório temporário após a falha inicial de inicialização. |
| `npm run build` | Aprovado nas duas aplicações. Build Angular com bundle inicial de 458,40 kB brutos e estimativa de transferência de 86,14 kB. |
| `npm audit --audit-level=high` | Zero vulnerabilidades reportadas nos dois projetos. |
| `actionlint` e Gitleaks | Workflow validado localmente. Nenhum segredo detectado na inspeção local. |

O npm sinalizou scripts de instalação de dependências do Angular e a descontinuação transitiva de `dts-resolver`. Instalação e build passaram com os lockfiles atuais. Acompanhar a atualização pelo Angular CLI e seus componentes. O workflow inclui instalação das dependências do Chromium no runner. A execução hospedada e a geração de artefatos no GitHub poderão ser verificadas após publicação autorizada. Banco de dados e migrations pertencem à Fase 02.
