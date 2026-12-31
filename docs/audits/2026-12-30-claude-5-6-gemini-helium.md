# Auditoria — Claude 5.6 e Gemini Helium (30/12/2026)

Base main a8547924a129122ac75cb2eaafb327d1f561ad0c. Lançamentos: Helium 18/12; Claude 21/12. Dados proprietários; parâmetros, VRAM e quantização N/D. Colab somente API; nenhum modelo é gerador nativo de malha.

## AA v5.1.1 (independente)

| Modelo | Esforço | Índice | USD/tarefa | Min/tarefa |
|---|---|---:|---:|---:|
| Claude Opus 5.6 | max | 65 | 11.54 | 27 |
| Claude Opus 5.6 | xhigh | 62 | 3.48 | 9.6 |
| Claude Opus 5.6 | high | 61 | 2.2 | 6.3 |
| Claude Opus 5.6 | medium | 59 | 1.62 | 4.8 |
| Claude Opus 5.6 | low | 59 | 1.44 | 4.4 |
| Claude Sonnet 5.6 | max | 59 | 7.96 | 22.3 |
| Claude Sonnet 5.6 | xhigh | 57 | 2.84 | 10.5 |
| Claude Sonnet 5.6 | high | 54 | 1.42 | 6 |
| Claude Sonnet 5.6 | medium | 49 | 0.74 | 3.4 |
| Claude Sonnet 5.6 | low | 46 | 0.56 | 2.7 |
| Gemini Helium | xhigh | 55 | 3.78 | 12.8 |
| Gemini Helium | high | 50 | 2.25 | 7.7 |
| Gemini Helium | medium | 40 | 0.91 | 3.5 |
| Gemini Helium | low | 25 | 0.27 | 1.2 |
| Gemini Helium | minimal | 21 | 0.18 | 0.9 |

Claude usa Default Fallback; métricas do AA são móveis e não equivalem a avaliações do fornecedor. Snapshot legado 5.0.2 preservado. A fonte do Opus/Helium e a do Sonnet/Helium foram coletadas em momentos próximos; não interpolar dados ausentes. Os benchmarks com resultado do fornecedor são observações separadas.

## 3D e CAD

BenchCAD 2.1 com ferramentas: Opus 91,4% (5.5: 65,3%), Sonnet 82,0% (5.5: 60,9%). RoboDojo Sim: 82,2%/59,6%. Helium: demo Brasswork Bastion 36,1% menos tempo e 56,7% menos tokens de entrada vs Hydrogen; não mede fidelidade de mesh. Nenhum resultado Blender comparável ou validação local. Sugestão de campanha: mesma cena e referência, Python Blender, medir malha manifold, faces inválidas, dimensões, fidelidade visual, tempo, custo e taxa de sucesso por esforço.

## Fontes
- [claude56Launch](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) — official
- [opus56Api](https://platform.claude.com/docs/en/models/opus-5-6/overview) — official
- [sonnet56Api](https://platform.claude.com/docs/en/models/sonnet-5-6/overview) — official
- [claude56Price](https://platform.claude.com/docs/en/about-claude/pricing) — official
- [claude56Effort](https://platform.claude.com/docs/en/build-with-claude/effort) — official
- [heliumLaunch](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) — official
- [heliumCard](https://deepmind.google/models/model-cards/gemini-helium/) — official
- [heliumApi](https://docs.cloud.google.com/gemini/platform/models/gemini/helium) — official
- [heliumGuide](https://docs.cloud.google.com/gemini/platform/models/guides/gemini-helium) — official
- [opus56AA](https://artificialanalysis.ai/models/comparisons/claude-opus-5-6-vs-gemini-helium) — independent
- [sonnet56AA](https://artificialanalysis.ai/models/comparisons/claude-sonnet-5-6-vs-gemini-helium) — independent
- [heliumAA](https://artificialanalysis.ai/models/gemini-helium) — independent
- [consoleDec30](https://opencode.ai/docs/console/models/) — official

## Limites

Sem chamada paga, conta validada ou execução local dos modelos. Console confirmado nas docs; Go não confirmado. Fast Opus depende de superfície. Testes de regressão adicionados; CI deve executar npm test.

## Revisão complementar — 31/12

Adicionados System Card §8, benchmarks com e sem ferramentas, ARC-AGI-3 com harness separado (Sonnet pré-lançamento), regressões de GDPval e Briefcase, GMMLU/MILU, CursorBench, OSWorld parcial/estrito e coortes do Model Card Google com concorrentes. BenchCAD Core: 100 tarefas, cinco repetições; sem ferramentas 89,5/64,5%, com ferramentas 91,4/82%; não é teste de qualidade Blender. A demonstração oficial da Golden Gate Bridge usa Blender via mouse/teclado, sem código e sem score quantitativo. Dossiês exibem seções estruturadas por modelo, fontes por campo, limites multimodais e IDs de nuvem, migração, cache, retenção e diferenças de harness. Comparador permite selecionar a versão AA, inclui Minimal e não ordena versões diferentes como uma coorte. A documentação Google diverge quanto ao número de áudios, explicitado no dossiê. Não houve benchmark local nem confirmação de conta, preços especiais ou franquias Go. Fontes adicionais: [claude56System](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf); [claude56SystemText](https://systemcards.org/docs/anthropic-claude-opus-5-6-system-card); [opus56Migration](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide); [opus56Changes](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6); [sonnet56Changes](https://platform.claude.com/docs/en/models/sonnet-5-6/whats-new-sonnet-5-6); [heliumEval](https://deepmind.google/models/evals-methodology/gemini-helium); [openrouter56](https://openrouter.ai/compare/anthropic/claude-opus-5.6/google/gemini-helium).

## Integração com PR #12 (31/12)

Main 58e9e6f01d827c9c4ab937fb56c3930889b46574 integrada. Preservadas as 66 coortes Blender (616 linhas), DeepSeek 1214, Vals, Muse e ofertas de dezembro. Gemini Helium tem um único ID, 110 observações de snapshots distintos, cinco esforços AA v5.1.1 e tarifas Standard, Batch, Flex, Priority, Free; fontes do lançamento e dos guias de AI Studio/Google Cloud separadas. Console não listado em 18/12 e listado em 30/12; Go N/D. Total: 123 registros de lançamento, 132 com snapshot anterior, 175 coortes, 80 ofertas Console. Sem merge na main.
