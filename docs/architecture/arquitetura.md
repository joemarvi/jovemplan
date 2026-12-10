# Arquitetura proposta

Monólito modular com duas aplicações npm independentes. O Angular agrupa os módulos público, associado e administração em rotas lazy com layouts próprios. O Express organiza institucional, conteúdo, esporte, mídia, identidade, associação, pagamentos, sorteios e auditoria por domínio. Em cada domínio, rotas e controllers tratam HTTP, serviços aplicam regras, repositórios encapsulam dados. A composição de dependências fica no ponto de entrada. Operações críticas em múltiplas tabelas usam uma transação PostgreSQL.

## C4 em nível de contêiner

```mermaid
flowchart LR
    V[Visitante] --> N
    M[Associado] --> N
    A[Administrador] --> N
    subgraph EC2["AWS EC2 — Portal"]
        N["Nginx / TLS"]
        F["Angular — três layouts"]
        B["Express — API REST v1"]
        N -->|"Rotas do portal"| F
        N -->|"/api/v1"| B
    end
    F -->|"HTTPS na mesma origem"| N
    subgraph S["Supabase gerenciado"]
        T["Auth — JWT e MFA"]
        D["PostgreSQL — integridade e RLS"]
        O["Storage — buckets públicos e privados"]
    end
    B --> T
    B --> D
    B --> O
    T -. identidade .-> D
```

O Nginx entrega o Angular e encaminha a API para `127.0.0.1:3000`. O backend usa o SDK oficial do Supabase. Repositórios autenticados propagam o JWT do usuário para acionar RLS. Funções transacionais validam ator, escopo e invariantes. A credencial privilegiada permanece em processos de operação ou fluxos estritamente delimitados e auditados.

## Stack e arquitetura de API

A proposta inicial fixa as linhas Node.js 24 LTS a partir de 24.15, Angular e CLI 22, TypeScript 6.0 e RxJS 7.4+, Express 5, Bootstrap 5 e npm. Fixar patches, validar compatibilidade do Angular ESLint, Prettier, Vitest, Supertest, Playwright, SDK Supabase, Zod, Helmet, Pino, rate limiting e Font Awesome na Fase 01. Fixar o runtime em `.nvmrc` e nos manifestos, com lockfile independente para cada app. [Compatibilidade Angular](https://angular.dev/reference/versions) · [Ciclo do Node.js](https://nodejs.org/en/about/previous-releases)

OpenAPI será o contrato de `/api/v1`. As famílias são `/public`, `/auth`, `/member` e `/admin`, além de `/health` (processo) e `/ready` (dependências essenciais). Listagens têm limite máximo e ordenação estável. Erros incluem código estável e Request ID com mensagens genéricas para falhas sensíveis. Mutações financeiras exigem chave de idempotência e rejeitam seu reúso com outra operação. Telemetria em Pino registra latência, status e Request ID com redação de dados sensíveis. Readiness, métricas operacionais e encerramento gracioso integram a implantação.

## Estrutura alvo

```text
.github/workflows/                 CI e aprovação de produção
backend/
  src/{config,core,middlewares,modules,shared}/
  src/{app.ts,server.ts}
  tests/                           Vitest e Supertest
  scripts/                         provisionamento autorizado
  .env.example
  package.json, package-lock.json, tsconfig.json
frontend/
  src/app/{core,shared,layouts,features}/
  src/app/features/{public,member,admin}/
  src/{assets,environments}/
  tests/                           Playwright
  angular.json, package.json, package-lock.json
supabase/
  migrations/, seed.sql, config.toml
infrastructure/
  nginx/, systemd/, scripts/, backup/
docs/
  architecture/, adr/, api/, database/, security/, quality/, deployment/, operations/
README.md, ROADMAP.md, AGENTS.md, SECURITY.md, CHANGELOG.md
.editorconfig, .gitignore, .nvmrc
```

## Entrega e operação

Ambientes development, testing, staging e production usam configurações e credenciais independentes. Em produção, Nginx entrega HTTPS no domínio canônico e Systemd supervisiona o processo sem root. Releases imutáveis usam symlinks `current` e um rollback coordenado. Migrations seguem compatibilidade progressiva para preservar rollback de código. Preparar logs no journald com rotação e retenção, CSP, HSTS após validação TLS e porta interna fechada externamente.

Backup deve cobrir banco, objetos Storage, configuração, migrations e artefatos, com criptografia, integridade e cópia fora da EC2. Proposta para homologação de RPO de 24 h e RTO de 4 h, com retenção diária de 7 dias, semanal de 4 semanas e mensal de 3 meses. Medir em restauração isolada e aprovar custos e retenção antes de uso real. S3 privado é uma opção condicionada a autorização.
