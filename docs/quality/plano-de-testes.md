# Plano de testes

| Camada | Ferramenta e ambiente | Cobertura e aceite |
| --- | --- | --- |
| Unidade | Vitest com relógio e dependências controlados | Validação e estados esportivos, datas de publicação, transições da associação, inadimplência, idempotência, elegibilidade e limites de upload. |
| API | Vitest e Supertest, Supabase isolado para persistência e autenticação | JWT válido, expirado, inválido, emissor ou audiência divergente. Acesso visitante, MEMBER em ADMIN, MFA, usuário inativo, acesso cruzado e tentativa de elevação. Cobrir cadastro, perfil, CRUD esportivo, publicação, pagamentos, upload e erros sem stack. |
| Banco e Storage | Supabase local ou projeto exclusivo Testing | Aplicar migrations do zero e de snapshot compatível. Exercitar grants e RLS com JWTs reais de duas contas e MFA. Exercitar Data API e Storage, duplicidade, condições de corrida, rollback de transação, trilha de auditoria e apuração imutável. |
| E2E | Playwright em Testing e smoke em Staging | Navegação pública, busca e páginas de notícias. Cadastro, verificação de e-mail, recuperação, dashboard, carteirinha e adesão. Login ADMIN e MFA, edição, publicação e pagamento manual. Sessão, logout, negação de rotas e navegação por teclado. |
| Segurança e dependências | CI e revisão controlada | Análise de dependências, segredos, cabeçalhos, CSRF, limites de requisição, isolamento por recurso, privacidade de logs e confirmação de mutações críticas. |
| Acessibilidade, SEO e performance | Staging com dados controlados | WCAG 2.2 AA com auditoria automatizada e teclado, leitura de HTML público, metadados, canonical, sitemap e ausência de rotas privadas. Metas propostas de p75 para LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1. Registrar método, perfil e resultados reais. |
| Operações | Staging e restauração isolada | Health/readiness, encerramento gracioso, TLS, rollback, recuperação, tempo medido versus RPO/RTO e verificação de integridade. |

CI executa checkout, Node.js fixado, `npm ci` por aplicação, lint, formatação, type checking, testes unitários e de integração, builds, verificação de dependências e segredos e geração de artefatos. Rodar E2E em ambiente descartável com dados sintéticos. Falhas bloqueiam a promoção. Aprovação explícita para produção. Registrar identificador do requisito, teste, resultado e commit na revisão de cada fase. A Fase 00 tem somente validações documentais e Git.
