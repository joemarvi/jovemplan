# Modelagem relacional inicial

Modelo lógico para refinamento por domínio. As tabelas abaixo têm UUID como chave quando adequado, FKs explícitas e carimbos `timestamptz`. Usar UTC para persistência e `America/Sao_Paulo` para apresentação. Referências a colunas neste dicionário indicam o contrato inicial, que será detalhado nas migrations.

```mermaid
erDiagram
    AUTH_USERS ||--o| PROFILES : identifica
    PROFILES ||--o{ USER_ROLES : recebe
    ROLES ||--o{ USER_ROLES : concede
    PROFILES ||--o| MEMBERS : cadastra
    PROFILES ||--o{ AUDIT_LOGS : origina
    PROFILES ||--o{ USER_CONSENTS : aceita
    PROFILES ||--o{ PRIVACY_REQUESTS : solicita
    MEMBERS ||--o{ MEMBERSHIPS : contrata
    MEMBERSHIP_PLANS ||--o{ MEMBERSHIPS : define
    MEMBERSHIP_PLANS ||--o{ PLAN_BENEFITS : inclui
    BENEFITS ||--o{ PLAN_BENEFITS : compoe
    MEMBERSHIPS ||--o{ MEMBERSHIP_HISTORY : registra
    MEMBERSHIPS ||--o{ PAYMENTS : recebe
    PAYMENTS ||--o{ PAYMENT_EVENTS : gera
    RAFFLES ||--o{ RAFFLE_ENTRIES : recebe
    MEMBERS ||--o{ RAFFLE_ENTRIES : inscreve
    RAFFLES ||--o{ RAFFLE_ELIGIBLE_PLANS : restringe
    MEMBERSHIP_PLANS ||--o{ RAFFLE_ELIGIBLE_PLANS : habilita
    RAFFLE_ENTRIES ||--o| RAFFLE_RESULTS : contempla
    NEWS_CATEGORIES ||--o{ NEWS : classifica
    NEWS ||--o{ NEWS_TAGS : possui
    TAGS ||--o{ NEWS_TAGS : classifica
    GALLERIES ||--o{ GALLERY_ITEMS : contem
    MEDIA_ASSETS ||--o{ GALLERY_ITEMS : referencia
    COMPETITIONS ||--o{ SEASONS : organiza
    SEASONS ||--o{ COMPETITION_PARTICIPANTS : inclui
    SEASONS ||--o{ ROUNDS : possui
    ROUNDS ||--o{ MATCHES : agrupa
    OPPONENTS ||--o{ MATCHES : disputa
    MATCHES ||--o{ MATCH_EVENTS : registra
    MATCHES ||--o{ PLAYER_STATISTICS : agrega
    PLAYERS ||--o{ PLAYER_STATISTICS : acumula
```

## Dicionário

| Tabelas | Dados e integridade |
| --- | --- |
| `auth.users`, `profiles`, `roles`, `user_roles` | Auth guarda e-mail, verificação e identidade. Perfil referencia o UUID Auth e guarda nome, estado de acesso e preferências. Papéis únicos e junção única por perfil e papel. `GUEST` é implícito. |
| `audit_logs` | Ator, ação, recurso, instante, Request ID e contexto mínimo redigido. Escrita controlada e registros append-only. |
| `club_settings`, `institutional_pages`, `board_members`, `banners`, `contact_messages` | Configuração institucional, documentos legais versionados, páginas com slug único, diretoria, destaque com ordem e vigência, mensagens privadas com status de atendimento. |
| `news`, `news_categories`, `tags`, `news_tags` | Título, texto, slug único, autor, capa, categoria, estado editorial, data de publicação e junção única notícia/tag. |
| `media_assets`, `galleries`, `gallery_items`, `sponsors`, `partners` | Objeto por bucket e caminho único, metadados e visibilidade. Álbum com categoria e publicação, itens ordenados. Patrocínio e parceria com vigência, ordem e estado. |
| `players`, `coaching_staff`, `opponents` | Nome esportivo, foto, função, camisa, posição e status conforme entidade. Escudo vinculado à mídia. Dados sensíveis ficam fora das projeções públicas. |
| `competitions`, `seasons`, `competition_participants`, `rounds`, `standings` | Regulamento, temporada, participantes, número de rodada e classificação por participante. Pontos e desempates documentados ou configurados por competição. |
| `matches`, `match_events`, `player_statistics` | Rodada, adversário, local, horário, status e placar não negativo. Evento por partida e estatística única por jogador/partida. |
| `members`, `membership_plans`, `memberships`, `membership_history` | Perfil único, número de associado único, plano com periodicidade e vigência, associação com estado e histórico. Registrar preço e condições contratadas na adesão e controlar concorrência para adesão/renovação. |
| `benefits`, `plan_benefits` | Parceiro, condições, vigência e junção única por plano/benefício. |
| `payments`, `payment_events` | Valor em centavos BRL, moeda, estado financeiro, vencimento, data de registro, ator e idempotência única por escopo. Eventos financeiros e auditoria na mesma transação. A precisão monetária deve ser preservada na API. |
| `raffles`, `raffle_eligible_plans`, `raffle_entries`, `raffle_results` | Regulamento, critérios versionados, prêmio, datas, planos elegíveis e inscrição única por sorteio/associado. Resultado referencia inscrição da mesma campanha e mantém trilha imutável após apuração. |
| `notifications`, `user_consents`, `privacy_requests` | Público-alvo dos comunicados, aceite por versão de documento, solicitações por titular com estado e histórico de atendimento. |

Adicionar índices para FKs consultadas, slugs, publicação, calendário, vencimentos, status e busca quando demonstrado pelo plano de execução. Validar intervalos com constraints e alterações concorrentes com transações ou locks específicos. Separar estado de associação do financeiro. Proposta de inadimplência para homologação: obrigação registrada vencida, com saldo aberto, excluídas as canceladas. Fixar regras antes de exibir o indicador. Exclusão lógica, anonimização e retenção serão definidas por entidade.
