# Instruções de desenvolvimento

- Trabalhe por fase e atualize o ROADMAP. Antes da fase, informe objetivo, escopo, arquivos, dependências, riscos e critérios de aceite.
- Preserve alterações locais. Confira diretório, status, branch, remotes e identidade antes de editar. Verifique histórico remoto antes da primeira integração com o GitHub.
- Organize código por domínio. Controllers tratam HTTP, serviços aplicam regras e repositórios operam dados. Valide dados com Zod e mantenha o contrato OpenAPI.
- Use TypeScript estrito, português do Brasil para documentação e convenções existentes de cada app. Mantenha lockfiles, migrations e exemplos de ambiente versionados.
- Reserve `main` para versões estáveis e `develop` para integração. Use `feature/*`, `fix/*`, `hotfix/*`, `docs/*` e `chore/*` conforme o trabalho. Na fase inicial sem histórico, use `main` para o commit raiz documental.
- Revise `git diff` e `git diff --cached`. Use `git diff --check` e `git diff --cached --check`. Faça commits locais pequenos com Conventional Commits. Mantenha CHANGELOG e SemVer. Reserve tags para releases aprovadas.
- Execute `npm ci` e as rotinas de lint, type checking, testes e build de cada app quando seus scripts existirem. Execute testes de integração e E2E em ambiente isolado.
- Proteja segredos, dados pessoais, logs, backups e credenciais. Valide autorização no servidor, políticas RLS e isolamento por recurso. Registre evidência dos controles e testes relevantes.
- Exija autorização explícita para push, deploy, custos AWS, DNS, mudanças de rede, operações destrutivas, migrations e restaurações em produção, pagamentos, sorteios e comunicações reais.
- Para encerrar a fase, registre arquivos, comandos, resultados reais, alterações de banco, riscos, pendências, branch, commits, status Git e próxima etapa.
