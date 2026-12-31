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
