# Auditoria de atualização — 11/12/2026

## Escopo e navegação
- [Catálogo de lançamentos](../../data/release-catalog-2026.js): 76 registros (23 novos em relação a 29/11), mais 9 modelos do snapshot comparativo e 26 serviços especializados. Modelos provisórios têm lacunas explícitas e não recebem métricas inventadas.
- `#releases`, `#model/:id`, `#go-current`, `#rankings`, `#platforms`, `#plans` e `#history`: integração de novos dossiês, ofertas e eventos.
- Snapshot de 29/11 preservado no [commit original](https://github.com/wesleytakatsu/comparacao-modelos/blob/bcbd21109a00aa29b374be66b28fd56dfdce120b/data/release-catalog-2026.js). O núcleo histórico de setembro e as campanhas práticas não foram reescritos.

## Evidências e correções
| Item | Ação | Fonte |
|---|---|---|
| Muse Ember 1.1 | Modelo, preço promocional e preço de lista, 512K saída, 1M contexto, benchmarks publicados pela Meta | [Anúncio Meta](https://research.meta.ai/blog/muse-ember-1-1) |
| Muse Spark Open / Glimmer | Pesos disponíveis; licença própria, parâmetros e lacunas de hardware | [Spark Open](https://research.meta.ai/blog/muse-spark-open), [Glimmer](https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model) |
| Qwen4-35B-A3B | 35B principais + 20B n-gram + 2B MTP, 3B ativos, 1.048.576 contexto, Apache 2.0 | [Model card](https://huggingface.co/Qwen/Qwen4-35B-A3B) |
| MiniMax M4 | 2,74T/66B, 1M contexto, API disponível, pesos anunciados porém download não confirmado | [Relatório](https://www.minimax.io/blog/m4), [HF](https://huggingface.co/MiniMaxAI) |
| Amazon Ergo | 1,1T/55B, pesos sob licença própria; Bedrock e Console com preços distintos | [Ficha](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html), [Preços](https://aws.amazon.com/products/ergo/pricing/) |
| Gemini 4 Argon | Descontinuação anunciada, roteamento para Carbon em 15/12 (Neon como alternativa) | [Google](https://ai.google.dev/gemini-api/docs/deprecations) |
| OpenCode Go | 27 ofertas pagas e 4 temporárias (uma divergente entre documentação e catálogo comercial); franquias, retenção, treinamento e ZDR | [Go](https://opencode.ai/console/go), [Docs](https://opencode.ai/docs/console/go/) |
| Console / Zen | 24 ofertas com API ID, endpoint e tarifas por escopo; lista de ofertas Free e descontinuações | [Console](https://opencode.ai/docs/console/models/) |

## Limitações e fila de trabalho
- Sem consulta autenticada aos endpoints Go/Console: IDs, valores de Teams não revalidados, tarifas Go individuais e disponibilidade por conta podem mudar. Preservar a distinção entre valores históricos e atuais. Nunca somar franquias por modelo.
- Muse Ember Free aparece na documentação Go, mas não na tabela comercial; oferta divergente fica fora do simulador.
- Os resultados da Meta foram publicados pelo fabricante. Não constituem nova campanha própria. Métricas de Inkling são informativas até validar esforço/versão. Não extrapolar benchmarks de modelos predecessores, aliases ou ofertas.
- MiniMax M4: preço e saída máxima são reportados por fontes secundárias, não validados na API direta; tarifa provisória fica fora da projeção de ranking.
- Candidatos Ling, LFM, MiniCPM, Ripple, Solar, ERNIE, MAI, Mi:dm e Motif: validar individualmente fonte primária, licença, disponibilidade, benchmark e versão. Nemotron 4: monitorar disponibilização de pesos.
- Ainda faltam perfis de VRAM/KV cache medidos para novos modelos locais, auditoria exaustiva de todos os planos diretos, reconciliação de todos os dossiês e tabelas legadas, e nova campanha de benchmarks. Não calcular VRAM MoE só com parâmetros ativos.
- Verificar promoção MTP do Qwen de 07/12 no histórico de arquivos. Não confundir checkpoint, modo de inferência e oferta comercial.
- Testes: `npm run test:releases`, `npm run test:rankings` e `npm test`. A execução local não foi possível no ambiente de chat (sem resolução DNS do GitHub); verificar CI da PR e realizar smoke test visual antes da publicação.
