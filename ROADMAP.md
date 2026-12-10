# Roadmap e backlog

Estados: `PENDING`, `IN_PROGRESS`, `BLOCKED`, `DONE`. P0 cobre fundação, segurança e liberação. P1 cobre funcionalidade prioritária. P2 cobre funcionalidades dependentes de validação adicional. A ordem abaixo é incremental.

| Fase / ID | Prioridade | Estado | Backlog | Dependência e critério de aceite |
| --- | --- | --- | --- | --- |
| 00 / JP-00 | P0 | DONE | Diagnóstico, arquitetura, ERD, permissões, riscos, testes, Git e decisões | Documentação inicial revisada e registrada em commit local |
| 01 / JP-01 | P0 | PENDING | Angular e Express, runtime, env, lint, Prettier, testes, health/readiness e CI | Autorização da Fase 01. Instalação reprodutível, lint, tipos, testes e builds passando. |
| 02 / JP-02 | P0 | PENDING | Supabase, migrations, Auth, RBAC, RLS, MFA, auditoria e provisionamento | Runner isolado. Testes de isolamento, privilégio, sessão e MFA aprovados. |
| 03 / JP-03 | P1 | PENDING | Tokens, Bootstrap, fontes, marca textual, layouts, responsividade e logins | Navegação responsiva e acessível nos três ambientes. |
| 04 / JP-04 | P1 | PENDING | Home e banners, páginas, notícias, elenco, calendário, competições, galeria, parceiros e contato | Leitura de dados reais publicados, estados vazios e envio protegido de contato. |
| 05 / JP-05 | P1 | PENDING | Dashboard real, CRUD institucional/esportivo/editorial, mídia, usuários, configurações e auditoria | Controle administrativo e integração ponta a ponta com portal público. |
| 06 / JP-06 | P1 | PENDING | Cadastro, planos, associação, benefícios, carteira, perfil, pagamentos manuais e CSV | Regras de cobrança validadas, transação idempotente e isolamento E2E. |
| 07 / JP-07 | P2 | PENDING | Campanhas, regulamento, inscrições, elegibilidade, apuração e publicação | Inscrição única, trilha imutável e execução real desabilitada por padrão. |
| 08 / JP-08 | P0 | PENDING | Hardening, acessibilidade, SEO, performance e dependências | Revisão de dados e permissões e resultados medidos em staging. |
| 09 / JP-09 | P0 | PENDING | Nginx, Systemd, releases, logs, backup, restauração, rollback e runbooks | Ensaio isolado de implantação e recuperação. |
| 10 / JP-10 | P0 | PENDING | Homologação, manuais, regressão, evidências e release | Aceite técnico, funcional e operacional. Implantação mediante autorização explícita. |

A fundação técnica é a próxima etapa e aguarda autorização. As dependências de ambiente, dados e validação estão no [diagnóstico](docs/discovery.md). As verificações estão no [plano de testes](docs/quality/plano-de-testes.md).
