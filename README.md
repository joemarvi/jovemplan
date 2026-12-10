# Portal Jovem Plan E.C.

Planejamento do portal oficial do clube de futebol amador fundado em 2007 em Planaltina, Distrito Federal. **Fortalecendo laços, agregando valores.**

O produto terá três áreas. O portal público reúne conteúdo institucional e esportivo. A área do associado centraliza plano, benefícios, carteirinha e histórico. O painel administrativo gerencia conteúdo e operações com auditoria.

A fundação usa Node.js 26.15.0 LTS, npm 11.21.3, Angular 22.3, Bootstrap 5, Express 5 e TypeScript 6. O portal mínimo oferece navegação pública. A API expõe os endpoints de saúde em uma origem compartilhada pelo proxy local. Supabase Auth, PostgreSQL e Storage entram na Fase 02.

- [Diagnóstico, riscos e dependências](docs/discovery.md)
- [Arquitetura, API e estrutura do repositório](docs/architecture/arquitetura.md)
- [ERD e dicionário inicial](docs/database/modelagem.md)
- [Matriz de permissões e controles](docs/security/permissoes.md)
- [Decisões arquiteturais](docs/adr/README.md)
- [Plano de testes](docs/quality/plano-de-testes.md)
- [Roadmap e backlog](ROADMAP.md)
- [Fluxo de trabalho e versionamento](AGENTS.md)
- [Política inicial de segurança](SECURITY.md)

## Execução local

Use o Node.js de `.nvmrc`. Com NVM, execute `nvm install` e `nvm use` na raiz. Instale dependências independentes:

```bash
npm --prefix backend ci
npm --prefix frontend ci
cp backend/.env.example backend/.env
```

Em dois terminais, rode `npm --prefix backend run dev` e `npm --prefix frontend start`. Abra `http://localhost:4200`. O proxy de desenvolvimento usa `http://127.0.0.1:3000`. Mantenha a porta e endereço do exemplo para esse fluxo. Use `APP_URL` para a origem permitida e habilite `TRUST_LOOPBACK_PROXY` apenas quando o proxy local confiável normalizar os cabeçalhos encaminhados. Staging e production exigem `APP_URL` HTTPS.

```bash
curl -fsS http://localhost:4200/api/v1/health
curl -fsS http://localhost:4200/api/v1/ready
```

O probe de prontidão cobre o ciclo de vida do servidor nesta fase. Dependências externas terão sondas quando integradas. Confira o [contrato OpenAPI](docs/api/openapi.yaml).

## Verificação e build

Execute `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build` e `npm audit --audit-level=high` dentro de cada aplicação. Os artefatos ficam em `backend/dist/` e `frontend/dist/frontend/browser/`.

Com as portas 3000 e 4200 livres e o backend compilado, execute dentro de `frontend/`:

```bash
npx --no-install playwright install chromium
npm run e2e
```

O [workflow de CI](.github/workflows/ci.yml) prepara validações em GitHub Actions, varredura de segredos e publicação de artefatos no próprio workflow. A etapa de implantação de produção será preparada na fase de infraestrutura, com aprovação explícita.
