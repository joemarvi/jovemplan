# Diagnóstico da Fase 00

Inspeção realizada em 10/12/2026, em UTC.

| Item | Evidência |
| --- | --- |
| Workspace | `/home/ubuntu/jovemplan`, inicialmente apenas com `.git` |
| Git | 2.53.0, branch `main` sem commits, refs locais sem histórico e árvore limpa antes da documentação |
| Remote | `origin` aponta para `https://github.com/joemarvi/jovemplan.git` para fetch e push. A inspeção foi local. Existência, acesso e conteúdo remoto seguem sem validação. |
| Identidade | Autor e committer resolvidos como `joemarvi` com e-mail configurado. |
| Runtime | Node.js v26.15.0 e npm 11.21.3 via NVM. Ambos estavam ausentes do PATH padrão do executor. |
| Ferramentas | `rg`, Python 3, curl e systemctl localizados. Docker, Supabase CLI, psql e Nginx ausentes do PATH verificado. |
| Dependências da aplicação | Nenhum manifesto, lockfile, aplicação, migration, configuração CI ou credencial de projeto presente na árvore inicial. |
| Restrições | Workspace gravável. Metadados de `.git` sujeitos à escalada para escrita. Executor padrão falhou no loopback do sandbox, com leitura recuperada por escalada. Rede restrita. |

Comandos de inspeção executados incluem `pwd`, `ls -la`, `git status --short --branch`, `git branch --show-current`, `git remote -v`, `git var GIT_AUTHOR_IDENT`, `git var GIT_COMMITTER_IDENT`, `git ls-files`, `git rev-parse --verify HEAD`, `git log --all --oneline -5`, `git --version`, `command -v`, `node --version` e `npm --version` com a pasta do NVM no PATH.

## Riscos e dependências

| Prioridade | Risco ou dependência | Tratamento e prazo |
| --- | --- | --- |
| Alta | Pipeline, instalação npm e runtime de teste dependem de rede e permissões do runner | Verificar acesso, fixar patch LTS e reproduzir `npm ci` na Fase 01. |
| Alta | Docker e CLI Supabase indisponíveis no PATH | Habilitar runner isolado com ambos ou prover projeto descartável autorizado antes da Fase 02. |
| Alta | Vazamento por RLS, sessão ou Storage | Validar proprietário, papel ativo e MFA via API e Data API. Cobrir acesso cruzado e chaves privilegiadas na Fase 02. |
| Alta | Configuração Supabase, SMTP, redirects e e-mail administrativo pendentes | Responsável fornece parâmetros por ambiente e e-mail inicial antes da integração correspondente. Testar verificação, recuperação, entrega e MFA. |
| Alta | Sorteios, retenção, privacidade e termos dependem de validação jurídica e operacional | Responsável valida documentos, bases legais, operadores e autorizações antes do uso real. Apuração fica desabilitada por padrão. |
| Alta | Credenciais, região, arquitetura, DNS e acesso à AWS pendentes | Selecionar AMI oficial por região e arquitetura, validar versões, TLS e custo antes de implantar. A Canonical documenta imagens 26.04 no catálogo. [Ubuntu na AWS](https://ubuntu.com/aws/docs/aws-how-to/instances/find-ubuntu-images/) |
| Alta | Restauração parcial entre PostgreSQL, Storage e Auth | Ensaiar restauração isolada, reconciliar objetos e metadados e medir tempos na Fase 09. |
| Média | Conteúdo, logo, contatos oficiais e preços ainda dependem do clube | Usar marca textual e estados vazios. Restringir exemplos identificados a desenvolvimento e testes. |
| Média | Regras competitivas, elegibilidade e cobrança ainda precisam de validação | Formalizar critérios por competição, campanhas e vigências com a operação nas Fases 04, 06 e 07. |
| Média | Remote pode conter histórico não observado | Validar acesso e refs antes de qualquer integração remota. Push condicionado a autorização. |
