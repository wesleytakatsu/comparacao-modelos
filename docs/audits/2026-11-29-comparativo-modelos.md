# Auditoria do comparativo de novembro de 2026

Data de coleta: 29/11/2026. O catálogo principal foi auditado por busca de IDs e versões em data.js, data/domain.js, data/dossiers.js, data/behavior.js, data/use-cases.js e interface. O snapshot anterior (setembro) contém versões GPT-5.6, GPT-6 Astra, Claude 5, Grok 4.6, Gemini 3.8, DeepSeek V4 e AA v4.1.1; não contém os nove IDs deste levantamento.

## Cobertura da entrega

| Categoria | Implementação |
|---|---|
| Modelos, modalidades, recomendações por esforço | data/november-2026.js + perfis |
| Inteligência, custo por tarefa, tempo e programação | matriz por esforço, ranking e projeção |
| Tarifas por token, descontos e variantes | tabela e simulador |
| Visão, 3D, design, Agent Arena, Alignment Index | tabelas específicas com status e fontes |
| Specs, overengineering, guardrails, autonomia | matrizes qualitativas e mecanismos determinísticos |
| Casos de uso, workflow, harnesses, distribuição | recomendações práticas |
| Fontes, metodologia e ausência de medições | seção explícita e links |

## Decisão arquitetural

A versão 5.0.2 do AA não pode substituir scores 4.1.1 nas funções de ranking histórico; o mesmo vale para Terminal-Bench 4.1 e FrontierCode-AA 2.0. O novo snapshot usa IDs e níveis explícitos, dados ausentes como null e fonte por família/avaliação. Foi adicionado à SPA em #november-2026, com painéis compactos alimentados pelo mesmo data pack e links nas rotas de catálogo, comparação, benchmarks, custos, casos de uso, comunidade, harnesses, fontes e saúde. Nenhum dado anterior foi apagado.

O snapshot é um catálogo complementar, ainda não uma migração de AI_MODELS_DATA, dossiês, planos, ofertas, histórico ou Data Health canônico. A integração plena exigirá auditoria de SKUs, datas, limites, planos e versões de suites; não preencher lacunas com suposições. As notas qualitativas da conversa são heurísticas A e não entram em rankings de medições. Tabelas especializadas com fonte pontual não reconfirmada são provisórias; seus números ficam visíveis apenas para revisão. Rankings AA não usam métricas especializadas provisórias.

## Fontes e validações

URLs no data pack, com data de referência. As páginas comparativas AA foram reconferidas para índice, custo, tempo, tarifas e métricas de código dos nove modelos, incluindo DeepSeek 1017 em None, High e Max. O Alignment Index da variante 20261017 e os resultados HFE Vision foram reconferidos; WebDev e Agent Arena tiveram custos atualizados, mantendo sinalização provisória para dados pontuais não reconfirmados. Arena 3D e Alignment Index conferidos, assim como benchmark agêntico interno Anthropic. A distribuição de falhas no Alignment Index é condicional a casos sinalizados, não taxa de falha por tarefa. Não misturar taxas de sucesso de fornecedor, scores de terceiros, Elo e heurísticas.

O teste scripts/test-november-2026.js verifica IDs, ausência de medidas, limites, ordenação, cálculo, tabelas, rota e scripts. npm test inclui o teste. Teste visual manual ainda necessário em navegador; a suíte anterior permanece intacta.
