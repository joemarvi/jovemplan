# Decisões arquiteturais

## ADR-001 · Monólito modular e REST versionada

**Aceita para planejamento.** Um backend concentra a implantação e as transações, com módulos por domínio e contrato OpenAPI. Dois apps independentes permitem build e validação próprios. A alternativa de múltiplos serviços foi avaliada pelo custo de observabilidade, consistência e implantação. Rever caso surja necessidade operacional comprovada de isolamento.

## ADR-002 · Supabase Auth, sessão na mesma origem e RBAC no banco

**Proposta para validação na Fase 02.** Adotar sessão mediada pelo Express com cookies HttpOnly, Secure em produção e SameSite, preservando Supabase como único emissor de JWT. Manter refresh token exclusivamente em cookie protegido, serializar renovações concorrentes e aplicar proteção CSRF por token vinculado à sessão mais validação de origem. Validar assinatura, emissor, audiência, expiração e demais claims com o SDK e regras da aplicação. Usar papéis em estrutura administrada no banco, usuário ativo e RLS por recurso. ADMIN requer MFA com `aal2` na API e nas políticas. A alternativa com tokens persistidos no navegador aumentaria exposição ao JavaScript. Validar em especial verificação de e-mail, recuperação, atualização de cookies após MFA e comportamento de revogação com JWT ainda válido. [Verificação de claims](https://supabase.com/docs/reference/javascript/auth-getclaims) · [Supabase MFA](https://supabase.com/docs/guides/auth/auth-mfa)

## ADR-003 · Renderização pública híbrida

**Proposta para Fases 04 e 08.** Avaliar prerender para rotas institucionais estáveis e SSR público para notícias e outras rotas dinâmicas indexáveis. Manter renderização no cliente nas áreas privadas com `noindex`. Comparar atualidade, HTML sem JavaScript, Core Web Vitals e custo operacional. Se SSR for adotado, usar runtime e serviço independentes e impedir cache de respostas privadas. Sitemap e dados estruturados refletem somente conteúdo publicado.

## ADR-004 · Pagamentos manuais e sorteios controlados

**Aceita para planejamento.** Pagamentos manuais geram registro monetário, evento e auditoria em transação idempotente. Adaptadores de gateway, webhooks e conciliação serão introduzidos quando houver fornecedor aprovado. Sorteios mantêm critérios versionados, entradas únicas e registros de apuração imutáveis. A execução real exige habilitação autorizada e validação operacional e jurídica.
