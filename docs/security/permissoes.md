# Matriz de permissões

| Recurso ou operação | GUEST | MEMBER | ADMIN |
| --- | --- | --- | --- |
| Institucional, notícias, esporte, galeria, parceiros e planos | Ler publicados e vigentes | Igual ao visitante | Ler, editar, publicar e arquivar conforme domínio |
| Contato | Enviar com rate limit e antispam | Enviar | Consultar e tratar mensagens |
| Cadastro e login | Cadastro MEMBER e telas separadas de acesso | Gerir a própria sessão | Gerir a própria sessão com MFA |
| Perfil, foto, senha, consentimentos e privacidade | — | Gerir próprios dados e abrir solicitações | Acessar dados mínimos necessários para atendimento autorizado |
| Associação e carteirinha | Validação mínima via identificador opaco | Solicitar adesão, alteração e cancelamento próprios. Ler carteirinha e histórico próprios. | Consultar, aprovar, renovar, suspender e cancelar com auditoria |
| Benefícios e comunicados | — | Ler os elegíveis ao plano ou público-alvo | Gerenciar catálogo e publicação |
| Pagamentos | — | Ler registros próprios | Registrar, consultar e exportar dados autorizados com auditoria |
| Sorteios | Ler somente resultados públicos aprovados | Ler campanhas elegíveis e inscrever-se uma vez | Gerenciar campanha e publicar resultado. Apuração condicionada à autorização. |
| Contas, auditoria e indicadores | — | — | Consultar, bloquear acessos e consultar trilhas. Alterações críticas exigem confirmação e reautenticação conforme risco. |
| Papéis administrativos e segredos | — | — | Provisionamento apenas por operador autorizado fora do painel. Segredos ficam na infraestrutura. |

A restrição é cumulativa. Express valida JWT e o usuário ativo, confirma papel, MFA e escopo antes de chamar o serviço. RLS valida proprietário, publicação, elegibilidade, papel e MFA conforme a tabela. Guards e interceptors Angular apoiam a navegação e a sessão. Políticas de Storage acompanham visibilidade, proprietário e necessidade de acesso.

## Fluxo administrativo proposto

```mermaid
sequenceDiagram
    actor Admin
    participant API as Express
    participant Auth as Supabase Auth
    participant DB as PostgreSQL
    Admin->>API: Login administrativo
    API->>Auth: Autenticar credenciais
    Auth-->>API: Sessão inicial
    API->>DB: Confirmar conta ativa e papel
    API-->>Admin: Solicitar segundo fator
    Admin->>API: Confirmar desafio MFA
    API->>Auth: Verificar desafio
    Auth-->>API: JWT com aal2
    API-->>Admin: Renovar cookies protegidos
    Admin->>API: Executar operação com controle CSRF
    API->>DB: Aplicar RLS e registrar auditoria transacional
```

O provisionamento explícito e idempotente usa `jp-administrator` e e-mail fornecido pelo responsável. Aplicar fluxo de ativação segura, preservar a senha existente em reexecuções e exigir MFA para operações administrativas. Logout revoga refresh tokens conforme escopo do provedor e limpa cookies. Para bloqueios imediatos, conferir estado da conta em cada operação protegida.

Buckets planejados: `club-assets`, `news-media`, `player-photos`, `galleries`, `sponsors` e `member-private`. Validar bytes, MIME e tamanho, gerar caminho seguro, otimizar imagens e assinar URLs privadas com prazo curto. Manter mídia em rascunho privada até publicação. Proteger a validação de carteirinha contra enumeração e limitar o retorno à validade.

Aplicar TLS, CSP, HSTS após validação, Helmet, CORS restritivo, Zod, saneamento de HTML, rate limiting e logs com redação. Priorizar campos necessários e documentar ciclo de retenção e atendimento aos titulares com o responsável.
