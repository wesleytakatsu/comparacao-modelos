# Auditoria de mercado — 31/12/2026

Base ccd40073 (PR #13 mesclada). Nove novos LLMs e atualização GLM-5.4; 118 observações adicionais, 10 configurações AA, 14 coortes. Preservadas as 175 coortes anteriores e 616 linhas Blender. Preços e ofertas são snapshot, não disponibilidade autenticada. Sem testes pagos/Colab/Blender. Preço Go não inferido de Console. AA v5.1.1 e lançamento v5.1 separados. Modelos abertos não equivalem a execução em GPU única. GLM licença personalizada.

## Dados anteriores de ofertas substituídas (histórico)

```json
[
  {
    "id": "go:hy4-flash",
    "modelId": "hy4-flash",
    "name": "Hy4 Flash",
    "apiId": null,
    "access": "subscription",
    "allowance": {
      "go": 100,
      "plus": 200,
      "teams": 105
    },
    "requests5h": {
      "go": 60700,
      "plus": 121000
    },
    "price": {
      "input": null,
      "cacheRead": null,
      "output": null,
      "source": "goDec",
      "unit": "USD/1M tokens",
      "status": "unverified",
      "scope": "Go — tarifa individual não confirmada"
    },
    "source": "goDec",
    "notes": "Temporário; oferta Free não é garantia de acesso permanente. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
    "availability": "listed",
    "endpoint": null,
    "privacy": {
      "retentionDays": 0,
      "zdr": true,
      "training": null,
      "source": "goDocsDec"
    },
    "allowanceSource": "goDocsDec"
  },
  {
    "id": "go:subq-savant-1-4-free",
    "modelId": "subq-savant-1-4",
    "name": "SubQ Savant 1.4 Free",
    "apiId": null,
    "access": "temporary-free",
    "allowance": {
      "go": null,
      "plus": null,
      "teams": null
    },
    "requests5h": {
      "go": null,
      "plus": null
    },
    "price": {
      "input": 0,
      "cacheRead": 0,
      "output": 0,
      "source": "goDocsDec",
      "unit": "USD/1M tokens",
      "scope": "Go temporário",
      "status": "official"
    },
    "source": "goDocsDec",
    "notes": "Retenção/revisão antiabuso possíveis; sem ZDR.",
    "availability": "listed",
    "endpoint": null,
    "privacy": {
      "retentionDays": null,
      "zdr": false,
      "training": false,
      "source": "goDocsDec"
    }
  },
  {
    "id": "go:muse-ember-1-1-free",
    "modelId": "muse-ember-1-1",
    "name": "Muse Ember 1.1 Free",
    "apiId": null,
    "access": "temporary-free",
    "allowance": {
      "go": null,
      "plus": null,
      "teams": null
    },
    "requests5h": {
      "go": null,
      "plus": null
    },
    "price": {
      "input": 0,
      "cacheRead": 0,
      "output": 0,
      "source": "goDocsDec15",
      "unit": "USD/1M tokens",
      "scope": "Go temporário",
      "status": "official"
    },
    "source": "goDec15",
    "notes": "Listado na tabela comercial em 15/12; oferta temporária e regiões autorizadas pela Meta. Sem treinamento, retenção 30 dias; acesso autenticado não verificado. Gratuidade Go não implica mesma data final da API direta.",
    "availability": "listed",
    "endpoint": null,
    "privacy": {
      "retentionDays": 30,
      "zdr": false,
      "training": false,
      "source": "goDocsDec15"
    }
  },
  {
    "modelId": "deepseek-v4-1-flash-1017",
    "name": "DeepSeek V4.1 Flash Ultra Fast",
    "apiId": "deepseek-v4.1-flash-ultra-fast",
    "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
    "price": {
      "input": 1.2,
      "cacheRead": 0.024,
      "output": 4.8,
      "source": "consoleDec",
      "unit": "USD/1M tokens",
      "cacheWrite": null
    },
    "notes": "temporária; revisão de backend não confirmada em 15/12, não atribuir resultados 1214.",
    "status": "listed"
  }
]
```

## Fontes

- kimi32Doc: https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart (official)
- kimi32List: https://platform.kimi.ai/docs/models (official)
- kimi32AA: https://artificialanalysis.ai/models/comparisons/kimi-k3-2-flash-vs-gpt-oss-120b (independent)
- kimi32ApiDate: https://runtimewire.com/article/moonshot-kimi-k3-2-flash-api (secondary)
- mistral5Doc: https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview (official)
- mistral5AA: https://artificialanalysis.ai/models/comparisons/mistral-5-0-flash-vs-mistral-5-0-nano (independent)
- mistral5Launch: https://mistral.ai/news/mistral-5/ (official)
- muse15Card: https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B (official)
- muse15INT4: https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-INT4 (official)
- muse15GGUF: https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-GGUF (official)
- muse15Launch: https://research.meta.ai/blog/muse-glimmer-1-5 (official)
- muse15AA: https://artificialanalysis.ai/models/muse-glimmer-1-5 (independent)
- ling33Card: https://huggingface.co/inclusionAI/Ling-3.3-flash (official)
- hy41Card: https://huggingface.co/tencent/Hy4.1-flash (official)
- sav15AA: https://artificialanalysis.ai/models/subq-savant-1-5 (independent)
- sav15Article: https://artificialanalysis.ai/articles/subq-savant-1-5 (independent)
- glm54Weights: https://huggingface.co/zai-org/GLM-5.4 (official)
- glm54WeightsDate: https://rits.shanghai.nyu.edu/ai/z-ai-releases-glm-5-4-weights-for-its-754b-loop-transformer/ (secondary)
- intellect4Card: https://huggingface.co/PrimeIntellect/INTELLECT-4 (official)
- llada3Card: https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview (official)
- aaReleasesDec31: https://artificialanalysis.ai/models/releases (independent)
- goDec31: https://opencode.ai/console/go?for=teams (official)
- goDocsDec31: https://opencode.ai/docs/console/go/ (official)
- consoleDec31: https://opencode.ai/docs/console/models/ (official)
- aa51LaunchDec18: https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1 (independent)
- releaseWatchDec31: https://hotrank.ai/ai-model-releases (secondary)

## Lacunas

Cobertura não exaustiva; triagem restante em watchlist. Não foram revalidados todos os 34 SKUs Go (parte oculta) nem toda a tabela Console. Sem nota Blender específica para os lançamentos. Tarifas e limites variam por superfície.
