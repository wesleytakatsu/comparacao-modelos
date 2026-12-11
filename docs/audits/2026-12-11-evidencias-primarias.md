# Auditoria de evidências primárias — 11/12/2026 (revisão .3)

Base: main após PR #5, commit 6389866a0b93be3e77d8d7a01dc81d20b6134cd1.

## Resultados
- 112 registros de lançamentos (121 com os nove do snapshot de novembro), 268 resultados especializados (+131), 5 novas tabelas independentes com 29 resultados e 31 serviços especializados. 98 fontes registradas, com data de coleta.
- Novos registros: MiMo V2.6 Pro MOPD, LongCat 2.5 W4A4, Nemotron 3.5 Bolt 74B IQ2 e E4B BF16. E4B 4GB e Q4_K_M identificados como aliases, não checkpoints distintos.
- Gemma 4: cinco model cards IT e DiffusionGemma, parâmetros totais versus efetivos/ativos, áudio onde suportado, licença Apache 2.0. Resultados do fabricante não entram no índice AA.
- LongCat 2.5: pesos MIT, 1.6T / ~48B ativos, 31 resultados publicados pelo fabricante. W4A4 não herda scores. Tarifas do gateway provisórias, não API direta.
- MiMo: MOPD separado de RL/API; Pro 1.02T/42B, Flash 309B/15B, MIT. API internacional Pro US$0,435/0,0036/0,87, Flash 0,14/0,0028/0,28 por milhão de tokens (entrada/cache/saída), fonte oficial. Retirada da V2.5 em 21/10.
- Kimi K3.1 Pro: preço flat, cache writes e SKU Highspeed, planos Free/Plus/Pro/Max/Ultra com preços mensais efetivos anuais, artigo oficial publicado/atualizado 08/12 mas taxas checadas em 24/10.
- Qwen4 Max: 1M contexto, limite de geração depende de thinking, preços International/Global/Batch China, cache N/D. Preview retirado no Token Plan em 25/11.
- DeepSeek: API atual serve 1017/0813; 1M contexto, máximo 384K de saída. Tarifas pico/fora de pico separadas; aliases V4 Flash antigos redirecionam à 1017, não copiar seus resultados.
- NVIDIA: card IQ2 24GB descreve receitas com GPU 32GB+ em 64K e 48GB+ em 256K para uma sequência, com especificação de KV/drafter. E4B 8B totais/4B efetivos e 64K, não 131K. Resultados oficiais BF16 e Q4_K_M distintos.
- Nanbeige4.3-3B: 4,17B totais, Apache 2.0, 524.288 tokens. MiniCPM5: 15B/2,5B, Apache 2.0, 524.288 tokens, estrutura e benchmarks AA publicados.
- Decision Index v2.1: cinco resultados especializados em pontos e custo por milhão de tarefas; não entram em ranking geral. CalendarBench v0.1 (10/12): pass^5, custo por tentativa. Office (08/12): navegador, código e tarefas longas bancárias separados. Calendar e Office integrados aos rankings pertinentes; decisão especializada e banking por superfície ficam nas tabelas do catálogo.
- Novos testes de licenças, parâmetros, identidade, tarifas e coortes.

## Fontes principais
URLs e datas em `data/release-catalog-2026.js`, com natureza vendor/independent quando indicada. AA: [CalendarBench](https://artificialanalysis.ai/articles/aa-calendarbench), [Office](https://artificialanalysis.ai/articles/ai-agents-office-work-browser), [Decision v2.1](https://artificialanalysis.ai/articles/snap-1-3-scores-77-on-the-decision-index-v2-1), [API](https://artificialanalysis.ai/data-api/docs/reference). Model cards: [Gemma](https://gemma.ai/models/gemma-4/model-card/), [LongCat](https://huggingface.co/meituan-longcat/LongCat-2.5), [MiMo Pro MOPD](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-MOPD), [Nemotron IQ2](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-24GB-GGUF). Tarifas: [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/), [Kimi](https://www.kimi.ai/resources/kimi-k3-1-pro-pricing), [Qwen](https://www.alibabacloud.com/help/en/model-studio/qwen4-max), [MiMo](https://mimo.mi.com/platform/docs/en-US/pricing).

## Pontos pendentes
- AA API: `performance` legado retorna null desde 10/12, utilizar `performance_v3` e registrar janela/metodologia. Busca no repo por endpoints AA não encontrou coletor existente; alerta documentado, nenhuma coleta autenticada executada.
- Safety Index e Diarization Index: metodologia registrada, pontuações individuais ainda não integradas.
- Benchmarks de model cards são vendor-reported, não execuções do projeto. Sem teste real de VRAM. Os pesos teóricos não garantem execução local; parâmetros de modelo podem não incluir todos os encoders.
- Novas variantes sem score próprio permanecem N/D; não há reavaliação independente universal. Preço Kimi contém data de verificação original e MiMo tabela oficial foi acessível no índice de busca, sem corpo legível no render. Identificadores autenticados do Go, preços de cache Qwen e demais planos ainda requerem confirmação.
- Integração usa overlays e catálogo atual; dossiês legados não foram todos reescritos. A matriz de execução local continua distinta das receitas documentadas. CI deve validar os testes novos antes de publicar.
