# Auditoria de lançamentos e OpenCode Go — 29/11/2026

## Escopo
Atualização incremental da main após o comparativo anterior. Famílias existentes auditadas e novos fornecedores registrados; 53 registros adicionais, 10 serviços especializados, 32 ofertas Go e 6 utilitários. Os nove registros do comparativo anterior são reutilizados. O inventário, fontes, observações, watchlist e condições de preço estão em data/release-catalog-2026.js.

## Regras
- AA v5.0.2 fica separado do histórico v4.1.1. Configuração "reported" não é sinônimo de Medium ou High. Ausência é null/N/D, nunca zero.
- Preço direto e Go são distintos. Tarifa de tokens do tracker é provisória; franquia oficial prevalece. Não há soma de franquias por modelo: consumo proporcional = soma de USD consumidos / limite do respectivo modelo na janela. Teams é por membro.
- Cinco horas = 20% e semana = 50% da franquia mensal; todos os limites se aplicam simultaneamente. Estimativas de requisições não são garantia.
- Ofertas Free temporárias e identidades incertas não ganham franquia fictícia. GLM 5.2 tem divergência entre listagem e tracker/Console.
- GLM 5.5 não consta como lançado. Variantes sem comprovação ficam provisórias.

## Interface e compatibilidade
Novas rotas #releases e #go-current; dossiês no padrão #model/:id. Comparativo anterior ampliado com registros medidos. Painéis de atualização nos modelos, planos, plataformas, histórico, fontes e saúde. O domínio/ranking de setembro permanece versionado; as tabelas históricas não são recalculadas com benchmarks incompatíveis.

## Limites e próximas verificações
Consulta autenticada do endpoint Go não foi possível; IDs, limites exatos, endpoint específico e preços faltantes ficam N/D. As fontes têm naturezas distintas (oficiais, independentes e agregadores) explicitadas no registro. Sem novas pontuações de visão, 3D, UI/UX, guardrails ou harness sem evidência comparável. Dossiês novos usam os campos disponíveis; o grafo histórico e o motor antigo de recomendações não foram migrados integralmente. Graft MCP não estava disponível; inspeção e alteração pelo conector GitHub. Validação visual manual não substituída pelos testes estáticos.

## Testes
npm run test:releases valida integridade referencial, separação de esforço, comparador, dossiês, rotas e consumo proporcional. npm test inclui a suíte histórica e a nova.
