'use strict';
// Inventário versionado de 29/11/2026, fontes e lacunas explícitas.
const RELEASE_CATALOG_2026 = {
  "date": "2026-11-29",
  "benchmarkVersion": "5.0.2",
  "efforts": [
    "none",
    "low",
    "medium",
    "high",
    "xhigh",
    "max",
    "reported"
  ],
  "sources": {
    "apiAstra62": {
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-astra",
      "kind": "official",
      "date": "2026-11-29"
    },
    "aa": {
      "url": "https://artificialanalysis.ai/models/releases",
      "kind": "independent",
      "date": "2026-11-29"
    },
    "aaRank": {
      "url": "https://artificialanalysis.ai/leaderboards/models",
      "kind": "independent",
      "date": "2026-11-29"
    },
    "aaOpenAI": {
      "url": "https://artificialanalysis.ai/providers/openai/",
      "kind": "independent",
      "date": "2026-11-29"
    },
    "aaAnthropic": {
      "url": "https://artificialanalysis.ai/providers/anthropic",
      "kind": "independent",
      "date": "2026-11-29"
    },
    "aaGoogle": {
      "url": "https://artificialanalysis.ai/providers/google",
      "kind": "independent",
      "date": "2026-11-29"
    },
    "aaKimi": {
      "url": "https://artificialanalysis.ai/pt/models/creators/kimi",
      "kind": "independent",
      "date": "2026-11-29"
    },
    "tb40": {
      "url": "https://artificialanalysis.ai/evaluations/terminalbench-4-0",
      "kind": "independent",
      "date": "2026-11-29"
    },
    "openai": {
      "url": "https://developers.openai.com/api/docs/pricing",
      "kind": "official",
      "date": "2026-11-29"
    },
    "claude": {
      "url": "https://platform.claude.com/docs/en/about-claude/pricing?v=20261011",
      "kind": "official",
      "date": "2026-11-29"
    },
    "claudeRelease": {
      "url": "https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2",
      "kind": "official",
      "date": "2026-11-29"
    },
    "google": {
      "url": "https://ai.google.dev/gemini-api/docs/pricing",
      "kind": "official",
      "date": "2026-11-29"
    },
    "googleAG": {
      "url": "https://discuss.ai.google.dev/t/gemini-4-neon-and-orchestrator-neon-are-now-available-in-google-antigravity/202301",
      "kind": "official-forum",
      "date": "2026-11-29"
    },
    "go": {
      "url": "https://opencode.ai/console/go",
      "kind": "official",
      "date": "2026-11-29"
    },
    "goDocs": {
      "url": "https://opencode.ai/docs/console/go",
      "kind": "official",
      "date": "2026-11-29"
    },
    "console": {
      "url": "https://opencode.ai/docs/console/models",
      "kind": "official",
      "date": "2026-11-29"
    },
    "tracker": {
      "url": "https://julien.cloud/opencode-go-models/",
      "kind": "independent-tracker",
      "date": "2026-11-29"
    },
    "typing": {
      "url": "https://www.typingmind.com/guide?provider=opencode-go",
      "kind": "aggregator",
      "date": "2026-11-29"
    },
    "deepseek": {
      "url": "https://deepseek.com/en/news/deepseek-v4-1-flash/",
      "kind": "official",
      "date": "2026-11-29"
    },
    "reuters": {
      "url": "https://www.reuters.com/world/china/us-chip-curbs-distillation-crackdown-threaten-chinese-ai-model-development-2026-11-26/",
      "kind": "independent",
      "date": "2026-11-26"
    },
    "glmFlashX": {
      "url": "https://verticaltabs.com/z-ai/families/glm",
      "kind": "aggregator",
      "date": "2026-11-29"
    },
    "gateway": {
      "url": "https://gateway.deemos.com/timeline/2026",
      "kind": "aggregator",
      "date": "2026-11-29"
    },
    "plotly": {
      "url": "https://plotly.com/blog/open-models-vs-closed-models-2026/",
      "kind": "independent",
      "date": "2026-11-29"
    },
    "cursor": {
      "url": "https://forum.cursor.com/tag/composer/347",
      "kind": "community",
      "date": "2026-11-29"
    }
  },
  "records": [
    {
      "id": "gpt-6-2-astra",
      "name": "GPT-6.2 Astra",
      "family": "GPT",
      "provider": "OpenAI",
      "released": "2026-11",
      "contextTokens": 1050000,
      "maxOutputTokens": 128000,
      "api": {
        "id": "gpt-6.2-astra",
        "source": "apiAstra62",
        "contextTokens": 1050000,
        "maxInputTokens": 922000,
        "maxOutputTokens": 128000,
        "input": ["text", "image"],
        "output": ["text"]
      },
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaOpenAI",
        "openai",
        "apiAstra62"
      ],
      "predecessor": "gpt-6-astra",
      "notes": "Flagship; API Standard. Benchmark em execução padrão, não Fast/Ultrafast.",
      "pricing": {
        "input": 8,
        "cacheRead": 0.4,
        "output": 40,
        "source": "openai",
        "unit": "USD/1M tokens",
        "cacheWrite30m": 10,
        "cacheWrite12h": 20
      },
      "efforts": {
        "low": {
          "effort": "low",
          "intelligence": 46,
          "costUsd": 0.66,
          "minutes": 2.3,
          "benchmarkVersion": "5.0.2",
          "source": "aaOpenAI",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "medium": {
          "effort": "medium",
          "intelligence": 57,
          "costUsd": 1.62,
          "minutes": 5.6,
          "benchmarkVersion": "5.0.2",
          "source": "aaOpenAI",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "high": {
          "effort": "high",
          "intelligence": 60,
          "costUsd": 2.07,
          "minutes": 7.4,
          "benchmarkVersion": "5.0.2",
          "source": "aaOpenAI",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 62,
          "costUsd": 2.52,
          "minutes": 9.1,
          "benchmarkVersion": "5.0.2",
          "source": "aaOpenAI",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "max": {
          "effort": "max",
          "intelligence": 62,
          "costUsd": 4,
          "minutes": 17,
          "benchmarkVersion": "5.0.2",
          "source": "aaOpenAI",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "claude-fable-5-2",
      "name": "Claude Fable 5.2",
      "family": "Claude",
      "provider": "Anthropic",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaAnthropic",
        "claude",
        "claudeRelease"
      ],
      "predecessor": "claude-fable-5-1",
      "notes": "AA com fallback padrão; Fast custa o dobro da entrada/saída.",
      "pricing": {
        "input": 8,
        "cacheRead": 0.2,
        "output": 40,
        "source": "claude",
        "unit": "USD/1M tokens",
        "cacheWrite5m": 10,
        "cacheWrite1h": 16
      },
      "efforts": {
        "low": {
          "effort": "low",
          "intelligence": 54,
          "costUsd": 3.1,
          "minutes": 5.4,
          "benchmarkVersion": "5.0.2",
          "source": "aaAnthropic",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "medium": {
          "effort": "medium",
          "intelligence": 56,
          "costUsd": 3.8,
          "minutes": 6.6,
          "benchmarkVersion": "5.0.2",
          "source": "aaAnthropic",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "high": {
          "effort": "high",
          "intelligence": 62,
          "costUsd": 9.08,
          "minutes": 14.8,
          "benchmarkVersion": "5.0.2",
          "source": "aaAnthropic",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 62,
          "costUsd": 14.83,
          "minutes": 24.1,
          "benchmarkVersion": "5.0.2",
          "source": "aaAnthropic",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "max": {
          "effort": "max",
          "intelligence": 65,
          "costUsd": 26.54,
          "minutes": 40.6,
          "benchmarkVersion": "5.0.2",
          "source": "aaAnthropic",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "gemini-4-neon",
      "name": "Gemini 4 Neon",
      "family": "Gemini",
      "provider": "Google",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaGoogle",
        "google",
        "googleAG"
      ],
      "predecessor": null,
      "notes": "Novo padrão Antigravity em planos elegíveis; cache implícito.",
      "pricing": {
        "input": 3,
        "cacheRead": 0.15,
        "output": 15,
        "source": "google",
        "unit": "USD/1M tokens"
      },
      "efforts": {
        "low": {
          "effort": "low",
          "intelligence": 44,
          "costUsd": 0.88,
          "minutes": 3.8,
          "benchmarkVersion": "5.0.2",
          "source": "aaGoogle",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "medium": {
          "effort": "medium",
          "intelligence": 55,
          "costUsd": 1.9,
          "minutes": 8.8,
          "benchmarkVersion": "5.0.2",
          "source": "aaGoogle",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "high": {
          "effort": "high",
          "intelligence": 60,
          "costUsd": 3.74,
          "minutes": 15.5,
          "benchmarkVersion": "5.0.2",
          "source": "aaGoogle",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 62,
          "costUsd": 6.44,
          "minutes": 25.1,
          "benchmarkVersion": "5.0.2",
          "source": "aaGoogle",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "gemini-4-carbon",
      "name": "Gemini 4 Carbon",
      "family": "Gemini",
      "provider": "Google",
      "released": "2026-10",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaGoogle",
        "google",
        "googleAG"
      ],
      "predecessor": null,
      "notes": "Tarifa promocional termina 30/11; nova tarifa de US$4 / $0,20 / $20 a partir de 01/12.",
      "pricing": {
        "input": 2,
        "cacheRead": 0.1,
        "output": 10,
        "source": "google",
        "unit": "USD/1M tokens",
        "validThrough": "2026-11-30",
        "next": {
          "effectiveFrom": "2026-12-01",
          "input": 4,
          "cacheRead": 0.2,
          "output": 20
        }
      },
      "efforts": {
        "low": {
          "effort": "low",
          "intelligence": 54,
          "costUsd": 7.19,
          "minutes": 28.8,
          "benchmarkVersion": "5.0.2",
          "source": "aaGoogle",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "medium": {
          "effort": "medium",
          "intelligence": 58,
          "costUsd": 6.59,
          "minutes": 28.3,
          "benchmarkVersion": "5.0.2",
          "source": "aaGoogle",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "high": {
          "effort": "high",
          "intelligence": 60,
          "costUsd": 7.76,
          "minutes": 37.6,
          "benchmarkVersion": "5.0.2",
          "source": "aaGoogle",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "gemini-4-argon",
      "name": "Gemini 4 Argon",
      "family": "Gemini",
      "provider": "Google",
      "released": "2026-09",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaGoogle",
        "google",
        "go"
      ],
      "predecessor": null,
      "notes": "AA AI Studio; lançamento do modelo em setembro e chegada ao Go em outubro são eventos distintos.",
      "pricing": {
        "input": 2,
        "cacheRead": 0.1,
        "output": 10,
        "source": "google",
        "unit": "USD/1M tokens",
        "validThrough": "2026-11-30",
        "next": {
          "effectiveFrom": "2026-12-01",
          "input": 4,
          "cacheRead": 0.2,
          "output": 20
        }
      },
      "efforts": {
        "medium": {
          "effort": "medium",
          "intelligence": 48,
          "costUsd": 8.63,
          "minutes": 24.3,
          "benchmarkVersion": "5.0.2",
          "source": "aaGoogle",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "high": {
          "effort": "high",
          "intelligence": 51,
          "costUsd": 7.06,
          "minutes": 25.2,
          "benchmarkVersion": "5.0.2",
          "source": "aaGoogle",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "kimi-k3-1-pro",
      "name": "Kimi K3.1 Pro",
      "family": "Kimi",
      "provider": "Moonshot AI",
      "released": "2026-10",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank",
        "aaKimi",
        "go",
        "console",
        "plotly"
      ],
      "predecessor": "kimi-k3",
      "notes": "Uma configuração publicada no AA. Pesos abertos disponibilizados em novembro; não confundir com licença permissiva sem verificar.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 47,
          "costUsd": 3.68,
          "minutes": 33.3,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Terminal-Bench 4.0",
          "score": 67.2,
          "unit": "percent",
          "effort": "reported",
          "source": "tb40"
        }
      ]
    },
    {
      "id": "qwen4-max",
      "name": "Qwen4 Max",
      "family": "Qwen",
      "provider": "Alibaba",
      "released": "2026-11",
      "contextTokens": 984000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank",
        "go",
        "tracker"
      ],
      "predecessor": "qwen3-8-max",
      "notes": "Contexto 984k no AA, 1M arredondado na oferta Go.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 43,
          "costUsd": 3.27,
          "minutes": 17.5,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "qwen3-8-flash-next",
      "name": "Qwen3.8 Flash Next",
      "family": "Qwen",
      "provider": "Alibaba",
      "released": "2026-08",
      "contextTokens": 256000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank"
      ],
      "predecessor": "qwen3-8-flash",
      "notes": "Modelo de pesos abertos distinto da oferta Qwen3.8 Flash.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 28,
          "costUsd": 0.57,
          "minutes": 29.1,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "minimax-m3-1-flash",
      "name": "MiniMax M3.1 Flash",
      "family": "MiniMax",
      "provider": "MiniMax",
      "released": "2026-10",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank",
        "go",
        "tracker"
      ],
      "predecessor": "minimax-m3",
      "notes": "Configuração AA única; níveis do fornecedor não confirmados.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 29,
          "costUsd": 0.49,
          "minutes": 16.9,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "mimo-v2-6-pro",
      "name": "MiMo V2.6 Pro",
      "family": "MiMo",
      "provider": "Xiaomi",
      "released": "2026-09",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank",
        "go",
        "tracker"
      ],
      "predecessor": "mimo-v2-5-pro",
      "notes": "Go e AA têm superfícies distintas.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 30,
          "costUsd": 0.26,
          "minutes": 43.6,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "mimo-v2-6-flash",
      "name": "MiMo V2.6 Flash",
      "family": "MiMo",
      "provider": "Xiaomi",
      "released": "2026-09",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank",
        "go",
        "tracker"
      ],
      "predecessor": "mimo-v2-5",
      "notes": "Uma medição AA; custo baixo não garante latência baixa.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 27,
          "costUsd": 0.13,
          "minutes": 57.5,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "mimo-v2-6-flash-mopd",
      "name": "MiMo V2.6 Flash MOPD",
      "family": "MiMo",
      "provider": "Xiaomi",
      "released": "2026-09",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "plotly"
      ],
      "predecessor": "mimo-v2-6-flash",
      "notes": "Pesos abertos MoE: 309B totais / 15B ativos; avaliação externa não equivale ao AA.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 309,
        "activeBillions": 15
      }
    },
    {
      "id": "hy4",
      "name": "Tencent Hy4",
      "family": "Hy",
      "provider": "Tencent",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank",
        "go",
        "tracker"
      ],
      "predecessor": "hy4-preview",
      "notes": "Não é o mesmo SKU que Hy4 Preview ou Hy4 Flash Free.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 35,
          "costUsd": 1.03,
          "minutes": 13.1,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "hy4-flash",
      "name": "Hy4 Flash",
      "family": "Hy",
      "provider": "Tencent",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": null,
      "status": "preview",
      "sourceIds": [
        "go",
        "typing",
        "tracker"
      ],
      "predecessor": "hy4",
      "notes": "Oferta Free temporária confirmada; status de lançamento geral, pesos e benchmark não confirmados.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "longcat-2-5",
      "name": "LongCat 2.5",
      "family": "LongCat",
      "provider": "Meituan",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "go",
        "tracker",
        "typing"
      ],
      "predecessor": "longcat-2-0",
      "notes": "Oferta Go limitada regionalmente; sem score AA v5.0.2 confirmado nesta coleta.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "step-5-preview",
      "name": "Step 5 Preview",
      "family": "Step",
      "provider": "StepFun",
      "released": "2026-09",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "preview",
      "sourceIds": [
        "aa",
        "aaRank",
        "go",
        "tracker",
        "typing"
      ],
      "predecessor": null,
      "notes": "Preview; AA confirma imagem. Vídeo citado pelo agregador, requer validação na model card.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 29,
          "costUsd": 3.94,
          "minutes": 23.5,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "beam-1-0",
      "name": "Beam 1.0",
      "family": "Beam",
      "provider": "Reflection",
      "released": "2026-10",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank"
      ],
      "predecessor": null,
      "notes": "Beam Free no Go é uma oferta separada; correspondência exata não confirmada.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 18,
          "costUsd": 0.28,
          "minutes": 1.6,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "muse-ember",
      "name": "Muse Ember",
      "family": "Muse",
      "provider": "Meta",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank",
        "console"
      ],
      "predecessor": null,
      "notes": "Não confundir versão do modelo com SKU Contributor.",
      "pricing": null,
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 36,
          "costUsd": 0.14,
          "minutes": 4.1,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "muse-wonder",
      "name": "Muse Wonder",
      "family": "Muse",
      "provider": "Meta",
      "released": "2026-10",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank"
      ],
      "predecessor": null,
      "notes": "A fonte lista dois esforços; apenas Max teve custo/tempo confirmado nesta coleta.",
      "pricing": null,
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 44,
          "costUsd": 6.95,
          "minutes": 21.5,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "muse-wonder-full",
      "name": "Muse Wonder Full",
      "family": "Muse",
      "provider": "Meta",
      "released": "2026-10",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank"
      ],
      "predecessor": "muse-wonder",
      "notes": "Score disponível; custo e tempo não divulgados.",
      "pricing": null,
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 50,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "muse-spark-open",
      "name": "Muse Spark Open",
      "family": "Muse",
      "provider": "Meta",
      "released": "2026-10",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank"
      ],
      "predecessor": "muse-spark-1-3",
      "notes": "Pesos abertos não significam inferência gratuita.",
      "pricing": null,
      "efforts": {
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 25,
          "costUsd": 1.77,
          "minutes": 5.3,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "muse-glimmer",
      "name": "Muse Glimmer",
      "family": "Muse",
      "provider": "Meta",
      "released": "2026-08",
      "contextTokens": 131000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa"
      ],
      "predecessor": null,
      "notes": "Modelo pequeno da família Muse.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 6,
          "costUsd": 0.15,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aa",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "nemotron-3-5-super-vl",
      "name": "Nemotron 3.5 Super VL",
      "family": "Nemotron",
      "provider": "NVIDIA",
      "released": "2026-10",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank",
        "console"
      ],
      "predecessor": "nemotron-3-5-lightning",
      "notes": "Visão e pesos abertos.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 14,
          "costUsd": 0.55,
          "minutes": 3.8,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "nemotron-3-5-bolt-74b-a9b",
      "name": "Nemotron 3.5 Bolt 74B A9B",
      "family": "Nemotron",
      "provider": "NVIDIA",
      "released": "2026-10",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa"
      ],
      "predecessor": null,
      "notes": "74B totais, 9B ativos; VRAM não calculada sem formato/quantização.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 74,
        "activeBillions": 9
      }
    },
    {
      "id": "nemotron-3-5-bolt-e4b",
      "name": "Nemotron 3.5 Bolt E4B 4GB",
      "family": "Nemotron",
      "provider": "NVIDIA",
      "released": "2026-10",
      "contextTokens": 131000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa"
      ],
      "predecessor": null,
      "notes": "Nome do modelo inclui 4GB; não representa requisito total de execução.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "gemma-4-e2b",
      "name": "Gemma 4 E2B",
      "family": "Gemma",
      "provider": "Google",
      "released": "2026-04",
      "contextTokens": 128000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa"
      ],
      "predecessor": null,
      "notes": "Dados de catálogo AA; não confundir contexto com limite de saída.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "gemma-4-e4b",
      "name": "Gemma 4 E4B",
      "family": "Gemma",
      "provider": "Google",
      "released": "2026-04",
      "contextTokens": 128000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa"
      ],
      "predecessor": null,
      "notes": "Dados de catálogo AA; não confundir contexto com limite de saída.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 5,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aa",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "gemma-4-12b",
      "name": "Gemma 4 12B",
      "family": "Gemma",
      "provider": "Google",
      "released": "2026-06",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa"
      ],
      "predecessor": null,
      "notes": "Dados de catálogo AA; não confundir contexto com limite de saída.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "gemma-4-26b-a4b",
      "name": "Gemma 4 26B A4B",
      "family": "Gemma",
      "provider": "Google",
      "released": "2026-04",
      "contextTokens": 256000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa"
      ],
      "predecessor": null,
      "notes": "Dados de catálogo AA; não confundir contexto com limite de saída.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 4,
          "costUsd": 0.19,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aa",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "gemma-4-31b",
      "name": "Gemma 4 31B",
      "family": "Gemma",
      "provider": "Google",
      "released": "2026-04",
      "contextTokens": 256000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa"
      ],
      "predecessor": null,
      "notes": "Dados de catálogo AA; não confundir contexto com limite de saída.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 4,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aa",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "diffusiongemma-26b-a4b",
      "name": "DiffusionGemma 26B A4B",
      "family": "Gemma",
      "provider": "Google",
      "released": "2026-06",
      "contextTokens": 256000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa"
      ],
      "predecessor": null,
      "notes": "Dados de catálogo AA; não confundir contexto com limite de saída.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "gemini-3-5-flash-lite",
      "name": "Gemini 3.5 Flash-Lite",
      "family": "Gemini",
      "provider": "Google",
      "released": "2026-07",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank",
        "console"
      ],
      "predecessor": null,
      "notes": "Modelo anterior ausente no catálogo.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 12,
          "costUsd": 0.69,
          "minutes": 1.5,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "glm-5-4",
      "name": "GLM-5.4",
      "family": "GLM",
      "provider": "Z.ai",
      "released": "2026-11-23",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "reuters"
      ],
      "predecessor": "glm-5-3",
      "notes": "Lançamento confirmado por Reuters: 750B parâmetros totais; disponibilidade Go e benchmarks ainda não confirmados.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 750,
        "activeBillions": null
      }
    },
    {
      "id": "glm-5-3-flashx",
      "name": "GLM-5.3 FlashX",
      "family": "GLM",
      "provider": "Z.ai",
      "released": "2026-09-18",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "glmFlashX"
      ],
      "predecessor": "glm-5-3-flash",
      "notes": "Registro de agregador; confirmar release, preço e licença na fonte primária.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "glm-5-3-flashx-legal",
      "name": "GLM-5.3 FlashX Legal",
      "family": "GLM",
      "provider": "Z.ai",
      "released": "2026-11-02",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": false,
      "status": "provisional",
      "sourceIds": [
        "glmFlashX"
      ],
      "predecessor": "glm-5-3-flashx",
      "notes": "Variante especializada de catálogo externo; confirmar model card.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "kimi-k3-1-pro-prime",
      "name": "Kimi K3.1 Pro Prime",
      "family": "Kimi",
      "provider": "Moonshot AI",
      "released": "2026-11-20",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "gateway"
      ],
      "predecessor": "kimi-k3-1-pro",
      "notes": "Registro de gateway, identidade independente e oferta primária a confirmar.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "deepseek-v4-1-flash-cyber",
      "name": "DeepSeek V4.1 Flash Cyber",
      "family": "DeepSeek",
      "provider": "DeepSeek",
      "released": "2026-10-29",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "gateway"
      ],
      "predecessor": "deepseek-v4-1-flash-1017",
      "notes": "Variante citada por gateway; não inferir disponibilidade nem score do 1017.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "deepseek-v4-1-flash",
      "name": "DeepSeek V4.1 Flash (GA)",
      "family": "DeepSeek",
      "provider": "DeepSeek",
      "released": "2026-09-10",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "deepseek"
      ],
      "predecessor": "deepseek-v4-flash-0731",
      "notes": "Família/versão inicial GA; endpoint deepseek-flash; não duplicar métricas da revisão 1017.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "qwen3-7-plus",
      "name": "Qwen3.7 Plus",
      "family": "Qwen",
      "provider": "Alibaba",
      "released": "2026-06",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "aa",
        "go",
        "tracker"
      ],
      "predecessor": null,
      "notes": "Presente no Go atual, ausente como entidade do catálogo antigo.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "qwen3-6-plus",
      "name": "Qwen3.6 Plus",
      "family": "Qwen",
      "provider": "Alibaba",
      "released": "2026-04",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "console",
        "typing"
      ],
      "predecessor": null,
      "notes": "Não consta da tabela Go de 29/11; Console é acesso distinto.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "gpt-6-1-sol",
      "name": "GPT-6.1 Sol",
      "family": "GPT",
      "provider": "OpenAI",
      "released": null,
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aaOpenAI",
        "openai"
      ],
      "predecessor": "gpt-6-sol",
      "notes": "Geração intermediária anterior a 6.2; apenas Medium/High confirmados nesta coleta.",
      "pricing": {
        "input": 2,
        "cacheRead": 0.1,
        "output": 10,
        "source": "openai",
        "unit": "USD/1M tokens",
        "cacheWrite30m": 2.5,
        "cacheWrite12h": 5
      },
      "efforts": {
        "medium": {
          "effort": "medium",
          "intelligence": 46,
          "costUsd": 0.36,
          "minutes": 4.6,
          "benchmarkVersion": "5.0.2",
          "source": "aaOpenAI",
          "terminal": null,
          "frontier": null,
          "automation": null
        },
        "high": {
          "effort": "high",
          "intelligence": 50,
          "costUsd": 0.59,
          "minutes": 7.8,
          "benchmarkVersion": "5.0.2",
          "source": "aaOpenAI",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "gpt-6-sol",
      "name": "GPT-6 Sol",
      "family": "GPT",
      "provider": "OpenAI",
      "released": "2026-09",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa"
      ],
      "predecessor": "gpt-5-6-sol",
      "notes": "Sem medidas atuais confirmadas; predecessor da versão 6.1.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "gpt-6-2-astra-law",
      "name": "GPT-6.2 Astra for Law",
      "family": "GPT",
      "provider": "OpenAI",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": false,
      "status": "specialized",
      "sourceIds": [
        "aa",
        "openai"
      ],
      "predecessor": "gpt-6-2-astra",
      "notes": "Configuração jurídica especializada; preço promocional até pelo menos 31/12.",
      "pricing": {
        "input": 8,
        "cacheRead": 0.4,
        "output": 40,
        "source": "openai",
        "unit": "USD/1M tokens",
        "cacheWrite30m": 10,
        "cacheWrite12h": 20
      },
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "gpt-6-2-astra-healthcare",
      "name": "GPT-6.2 Astra Healthcare",
      "family": "GPT",
      "provider": "OpenAI",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": false,
      "status": "specialized",
      "sourceIds": [
        "openai"
      ],
      "predecessor": "gpt-6-2-astra",
      "notes": "Configuração especializada; alguns endpoints exigem acesso autorizado. Não integrar ao ranking de coding geral.",
      "pricing": {
        "input": 8,
        "cacheRead": 0.4,
        "output": 40,
        "source": "openai",
        "unit": "USD/1M tokens"
      },
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "gpt-6-2-sol-healthcare",
      "name": "GPT-6.2 Sol Healthcare",
      "family": "GPT",
      "provider": "OpenAI",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": false,
      "status": "specialized",
      "sourceIds": [
        "openai"
      ],
      "predecessor": "gpt-6-2-sol",
      "notes": "Configuração especializada; alguns endpoints exigem acesso autorizado. Não integrar ao ranking de coding geral.",
      "pricing": {
        "input": 2,
        "cacheRead": 0.1,
        "output": 10,
        "source": "openai",
        "unit": "USD/1M tokens"
      },
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "gpt-6-rosalind",
      "name": "GPT-6 Rosalind",
      "family": "GPT",
      "provider": "OpenAI",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": false,
      "status": "specialized",
      "sourceIds": [
        "openai"
      ],
      "predecessor": "gpt-6-astra",
      "notes": "Configuração especializada; alguns endpoints exigem acesso autorizado. Não integrar ao ranking de coding geral.",
      "pricing": {
        "input": 10,
        "cacheRead": 1,
        "output": 50,
        "source": "openai",
        "unit": "USD/1M tokens"
      },
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "gpt-6-cyber",
      "name": "GPT-6 Cyber",
      "family": "GPT",
      "provider": "OpenAI",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": false,
      "status": "specialized",
      "sourceIds": [
        "openai"
      ],
      "predecessor": "gpt-6-astra",
      "notes": "Configuração especializada; alguns endpoints exigem acesso autorizado. Não integrar ao ranking de coding geral.",
      "pricing": {
        "input": 20,
        "cacheRead": 2,
        "output": 100,
        "source": "openai",
        "unit": "USD/1M tokens"
      },
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "claude-mythos-5-2",
      "name": "Claude Mythos 5.2",
      "family": "Claude",
      "provider": "Anthropic",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": false,
      "status": "specialized",
      "sourceIds": [
        "claude",
        "claudeRelease"
      ],
      "predecessor": null,
      "notes": "Modelo especializado/restrito conforme documentação; não presumir acesso geral.",
      "pricing": {
        "input": 8,
        "cacheRead": 0.2,
        "output": 40,
        "source": "claude",
        "unit": "USD/1M tokens",
        "cacheWrite5m": 10,
        "cacheWrite1h": 16
      },
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "grok-build-0-1",
      "name": "Grok Build 0.1",
      "family": "Grok",
      "provider": "xAI",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "console"
      ],
      "predecessor": null,
      "notes": "Listado no Console, sem confirmação de oferta Go.",
      "pricing": {
        "input": 1,
        "cacheRead": 0.2,
        "output": 2,
        "source": "console",
        "unit": "USD/1M tokens",
        "surface": "Console PAYG"
      },
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "mistral-large-4",
      "name": "Mistral Large 4",
      "family": "Mistral",
      "provider": "Mistral",
      "released": "2026-10",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaRank",
        "console"
      ],
      "predecessor": null,
      "notes": "Modelo adicional do Console, não consta no Go atual.",
      "pricing": null,
      "efforts": {
        "high": {
          "effort": "high",
          "intelligence": 26,
          "costUsd": 2.06,
          "minutes": 15.2,
          "benchmarkVersion": "5.0.2",
          "source": "aaRank",
          "terminal": null,
          "frontier": null,
          "automation": null
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "beam-free",
      "name": "Beam Free",
      "family": "Oferta Go",
      "provider": "Não divulgado",
      "released": null,
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "temporary",
      "sourceIds": [
        "go",
        "tracker"
      ],
      "predecessor": null,
      "notes": "Oferta temporária; fabricante não atribuído sem correspondência confirmada.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "hungerg-free",
      "name": "HungerG Free",
      "family": "Oferta Go",
      "provider": "Não divulgado",
      "released": null,
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "temporary",
      "sourceIds": [
        "go",
        "tracker"
      ],
      "predecessor": null,
      "notes": "Oferta temporária anônima.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "iceman-contributor-free",
      "name": "Iceman Contributor Free",
      "family": "Oferta Go",
      "provider": "Não divulgado",
      "released": null,
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "temporary",
      "sourceIds": [
        "go",
        "tracker"
      ],
      "predecessor": null,
      "notes": "Oferta Contributor temporária; identidade não confirmada.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    }
  ],
  "specials": [
    {
      "id": "gpt-image-2-6-sunburst",
      "name": "GPT Image 2.6 Sunburst",
      "provider": "OpenAI",
      "type": "image",
      "source": "openai",
      "pricing": null,
      "notes": "Imagem: $8 entrada, $30 saída, cache $2 por 1M; texto $5 entrada."
    },
    {
      "id": "gpt-image-2-6-flare",
      "name": "GPT Image 2.6 Flare",
      "provider": "OpenAI",
      "type": "image",
      "source": "openai",
      "pricing": null,
      "notes": "Imagem: $8 entrada, $30 saída, cache $2 por 1M; texto $5 entrada."
    },
    {
      "id": "gemini-nano-banana-2-1",
      "name": "Nano Banana 2.1",
      "provider": "Google",
      "type": "image",
      "source": "console",
      "pricing": null,
      "notes": "Console PAYG: entrada $1,50, saída texto $7,50, imagem $30 por 1M; 1K ~$0,034, 2K ~$0,050, 4K ~$0,113. Não confirmado no Go."
    },
    {
      "id": "gpt-image-2-5-sunburst",
      "name": "GPT Image 2.5 Sunburst",
      "provider": "OpenAI",
      "type": "image",
      "source": "console",
      "pricing": null,
      "notes": "Console PAYG: $1/imagem mais tokens; não confirmado no Go."
    },
    {
      "id": "grok-imagine-image-2-0",
      "name": "Grok Imagine Image 2.0",
      "provider": "xAI",
      "type": "image",
      "source": "console",
      "pricing": null,
      "notes": "Console PAYG: $0,04 por imagem; entrada de imagem $0,01, qualidade/resolução podem elevar."
    },
    {
      "id": "gpt-live-1-1",
      "name": "GPT-Live 1.1",
      "provider": "OpenAI",
      "type": "audio",
      "source": "openai",
      "pricing": null,
      "notes": "$0,05/min ativo, $0,02/min standby."
    },
    {
      "id": "gpt-realtime-2-1",
      "name": "GPT Realtime 2.1",
      "provider": "OpenAI",
      "type": "audio",
      "source": "openai",
      "pricing": null,
      "notes": "Áudio $32/$64 por 1M; texto $4/$24."
    },
    {
      "id": "gpt-realtime-2-1-mini",
      "name": "GPT Realtime 2.1 Mini",
      "provider": "OpenAI",
      "type": "audio",
      "source": "openai",
      "pricing": null,
      "notes": "Áudio $10/$20 por 1M; texto $0,60/$2,40."
    },
    {
      "id": "genie-4",
      "name": "Genie 4",
      "provider": "Google",
      "type": "video",
      "source": "google",
      "pricing": null,
      "notes": "Vídeo: $17,50 por 1M tokens de saída, aproximadamente $6,05/min; não é chat."
    },
    {
      "id": "gemini-omni-1-2-flash",
      "name": "Gemini Omni 1.2 Flash",
      "provider": "Google",
      "type": "video",
      "source": "google",
      "pricing": null,
      "notes": "Geração/edição de vídeo; preços por modalidade, consultar fonte."
    }
  ],
  "go": {
    "plans": [
      {
        "id": "go",
        "name": "Go",
        "monthlyUsd": 10,
        "minMembers": 1
      },
      {
        "id": "plus",
        "name": "Go Plus",
        "monthlyUsd": 40,
        "minMembers": 1
      },
      {
        "id": "teams",
        "name": "Go Teams",
        "monthlyUsd": 20,
        "minMembers": 2
      }
    ],
    "windows": {
      "fiveHours": 0.2,
      "weekly": 0.5,
      "monthly": 1
    },
    "offers": [
      {
        "id": "go:kimi-k3",
        "modelId": "kimi-k3",
        "name": "Kimi K3",
        "apiId": "kimi-k3",
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 98,
          "plus": 392
        },
        "price": {
          "input": 3,
          "cacheRead": 0.3,
          "output": 15,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": 3,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:kimi-k3-1-pro",
        "modelId": "kimi-k3-1-pro",
        "name": "Kimi K3.1 Pro",
        "apiId": "kimi-k3.1-pro",
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 147,
          "plus": 588
        },
        "price": {
          "input": 2,
          "cacheRead": 0.2,
          "output": 10,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": 2,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:qwen3-8-max",
        "modelId": "qwen3-8-max",
        "name": "Qwen3.8 Max",
        "apiId": "qwen3.8-max",
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 162,
          "plus": 647
        },
        "price": {
          "input": 2,
          "cacheRead": 0.25,
          "output": 6,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": 2.5,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:grok-4-7",
        "modelId": "grok-4-7",
        "name": "Grok 4.7",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 169,
          "plus": 676
        },
        "price": {
          "input": 2,
          "cacheRead": 0.5,
          "output": 6,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Long context >200k: 4/1/12 USD por 1M.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:step-5-preview",
        "modelId": "step-5-preview",
        "name": "Step 5 Preview",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 426,
          "plus": 1700
        },
        "price": {
          "input": 1,
          "cacheRead": 0.1,
          "output": 2.7,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Preview",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:qwen4-max",
        "modelId": "qwen4-max",
        "name": "Qwen4 Max",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 463,
          "plus": 1850
        },
        "price": {
          "input": 1.5,
          "cacheRead": 0.07,
          "output": 4.5,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Cache arredondado pelo tracker; verificar API.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:gemini-4-argon",
        "modelId": "gemini-4-argon",
        "name": "Gemini 4 Argon",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 30,
          "plus": 120,
          "teams": 35
        },
        "requests5h": {
          "go": 566,
          "plus": 2260
        },
        "price": {
          "input": 2,
          "cacheRead": 0.1,
          "output": 10,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Desconto 50% até 30/11/2026; $4/$0,20/$20 depois.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:glm-5-2",
        "modelId": "glm-5-2",
        "name": "GLM-5.2",
        "apiId": "glm-5.2",
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 180,
          "teams": 65
        },
        "requests5h": {
          "go": 792,
          "plus": 2370
        },
        "price": {
          "input": 1.4,
          "cacheRead": 0.26,
          "output": 4.4,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Divergência: tabela Go lista, tracker e Console PAYG indicam remoção/depreciação. Confirmar API autenticada.",
        "availability": "conflicting",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:kimi-k2-7-code",
        "modelId": "kimi-k2-7-code",
        "name": "Kimi K2.7 Code",
        "apiId": "kimi-k2.7-code",
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 180,
          "teams": 65
        },
        "requests5h": {
          "go": 994,
          "plus": 2980
        },
        "price": {
          "input": 0.95,
          "cacheRead": 0.19,
          "output": 4,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:deepseek-v4-pro-0813",
        "modelId": "deepseek-v4-pro-0813",
        "name": "DeepSeek V4 Pro",
        "apiId": "deepseek-v4-pro",
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 1040,
          "plus": 4180
        },
        "price": {
          "input": 0.66,
          "cacheRead": 0.02,
          "output": 1.98,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "SKU sem revisão explícita; associação ao registro histórico é apenas referência. Confirmar backend.",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:hy4-preview",
        "modelId": "hy4-preview",
        "name": "Hy4 preview",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 30,
          "plus": 120,
          "teams": 35
        },
        "requests5h": {
          "go": 1350,
          "plus": 5410
        },
        "price": {
          "input": 0.83,
          "cacheRead": 0.04,
          "output": 2.5,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Preview separado",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:gpt-5-6-luna",
        "modelId": "gpt-5-6-luna",
        "name": "GPT-5.6 Luna",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 2050,
          "plus": 8200
        },
        "price": {
          "input": 0.2,
          "cacheRead": 0.02,
          "output": 1.2,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:glm-5-3",
        "modelId": "glm-5-3",
        "name": "GLM-5.3",
        "apiId": "glm-5.3",
        "access": "subscription",
        "allowance": {
          "go": 200,
          "plus": 400,
          "teams": 205
        },
        "requests5h": {
          "go": 2640,
          "plus": 5280
        },
        "price": {
          "input": 1.4,
          "cacheRead": 0.26,
          "output": 4.4,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Franquia atual substitui promoção antiga de $500; desconto Console PAYG não presumido em Go.",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:hy4",
        "modelId": "hy4",
        "name": "Hy4",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 240,
          "teams": 65
        },
        "requests5h": {
          "go": 2710,
          "plus": 10800
        },
        "price": {
          "input": 0.83,
          "cacheRead": 0.04,
          "output": 2.5,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:minimax-m3",
        "modelId": "minimax-m3",
        "name": "MiniMax M3",
        "apiId": "minimax-m3",
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 180,
          "teams": 65
        },
        "requests5h": {
          "go": 3210,
          "plus": 9620
        },
        "price": {
          "input": 0.3,
          "cacheRead": 0.06,
          "output": 1.2,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:mimo-v2-6-pro",
        "modelId": "mimo-v2-6-pro",
        "name": "MiMo V2.6 Pro",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 3260,
          "plus": 13000
        },
        "price": {
          "input": 0.43,
          "cacheRead": 0.0036,
          "output": 0.87,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:claude-haiku-5-5",
        "modelId": "claude-haiku-5-5",
        "name": "Claude Haiku 5.5",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 3850,
          "plus": 15400
        },
        "price": {
          "input": 0.1,
          "cacheRead": 0.01,
          "output": 0.5,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": 0.125,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Prompt >100k: $0,50/$0,05/$2,50; escrita cache $0,625.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:minimax-m3-1-flash",
        "modelId": "minimax-m3-1-flash",
        "name": "MiniMax M3.1 Flash",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 20,
          "plus": 80,
          "teams": 25
        },
        "requests5h": {
          "go": 3880,
          "plus": 15500
        },
        "price": {
          "input": 0.15,
          "cacheRead": 0.01,
          "output": 0.6,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Cache arredondado no tracker.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:gpt-6-luna",
        "modelId": "gpt-6-luna",
        "name": "GPT-6 Luna",
        "apiId": "gpt-6-luna",
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 4230,
          "plus": 16900
        },
        "price": {
          "input": 0.1,
          "cacheRead": 0.01,
          "output": 0.5,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:hy3-tencent",
        "modelId": "hy3-tencent",
        "name": "Hy3",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 240,
          "teams": 65
        },
        "requests5h": {
          "go": 4300,
          "plus": 17200
        },
        "price": {
          "input": 0.14,
          "cacheRead": 0.04,
          "output": 0.58,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:qwen3-7-plus",
        "modelId": "qwen3-7-plus",
        "name": "Qwen3.7 Plus",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 180,
          "teams": 65
        },
        "requests5h": {
          "go": 4310,
          "plus": 12900
        },
        "price": {
          "input": 0.4,
          "cacheRead": 0.04,
          "output": 1.6,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:qwen3-8-flash",
        "modelId": "qwen3-8-flash",
        "name": "Qwen3.8 Flash",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 30,
          "plus": 90,
          "teams": 35
        },
        "requests5h": {
          "go": 5400,
          "plus": 16200
        },
        "price": {
          "input": 0.15,
          "cacheRead": 0.016,
          "output": 0.47,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": 0.2,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Cache $0,016 na documentação Console; tracker arredonda $0,02.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:glm-5-3-flash",
        "modelId": "glm-5-3-flash",
        "name": "GLM-5.3 Flash",
        "apiId": "glm-5.3-flash",
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 180,
          "teams": 65
        },
        "requests5h": {
          "go": 6320,
          "plus": 18900
        },
        "price": {
          "input": 0.15,
          "cacheRead": 0.03,
          "output": 0.5,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:longcat-2-5",
        "modelId": "longcat-2-5",
        "name": "LongCat 2.5",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 240,
          "teams": 65
        },
        "requests5h": {
          "go": 11400,
          "plus": 45700
        },
        "price": {
          "input": 0.3,
          "cacheRead": 0.006,
          "output": 1.2,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Regiões limitadas.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:mimo-v2-6-flash",
        "modelId": "mimo-v2-6-flash",
        "name": "MiMo V2.6 Flash",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 120,
          "teams": 65
        },
        "requests5h": {
          "go": 30100,
          "plus": 60200
        },
        "price": {
          "input": 0.14,
          "cacheRead": 0.0028,
          "output": 0.28,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:deepseek-v4-1-flash-1017",
        "modelId": "deepseek-v4-1-flash-1017",
        "name": "DeepSeek V4.1 Flash 1017",
        "apiId": "deepseek-v4.1-flash",
        "access": "subscription",
        "allowance": {
          "go": 100,
          "plus": 200,
          "teams": 105
        },
        "requests5h": {
          "go": 43300,
          "plus": 86700
        },
        "price": {
          "input": 0.15,
          "cacheRead": 0.003,
          "output": 0.6,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Go usa tarifa reportada de $0,15/$0,003/$0,60; Console PAYG tem desconto diferente.",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go"
      },
      {
        "id": "go:muse-spark-1-2",
        "modelId": "muse-spark-1-2",
        "name": "Muse Spark 1.2 Contributor",
        "apiId": null,
        "access": "contributor",
        "allowance": {
          "go": 60,
          "plus": 120,
          "teams": 65
        },
        "requests5h": {
          "go": 45300,
          "plus": 90600
        },
        "price": {
          "input": 0.1,
          "cacheRead": 0.002,
          "output": 0.2,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Contributor; regiões limitadas.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:muse-spark-1-3",
        "modelId": "muse-spark-1-3",
        "name": "Muse Spark 1.3 Contributor",
        "apiId": null,
        "access": "contributor",
        "allowance": {
          "go": 60,
          "plus": 120,
          "teams": 65
        },
        "requests5h": {
          "go": 45300,
          "plus": 90600
        },
        "price": {
          "input": 0.1,
          "cacheRead": 0.002,
          "output": 0.2,
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Contributor; regiões limitadas.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:beam-free",
        "modelId": "beam-free",
        "name": "Beam Free",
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
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Temporário; regiões limitadas; identidade base não confirmada.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:hungerg-free",
        "modelId": "hungerg-free",
        "name": "HungerG Free",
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
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Temporário; identidade base não confirmada.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:hy4-flash",
        "modelId": "hy4-flash",
        "name": "Hy4 Flash Free",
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
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Temporário; oferta Free não é garantia de acesso permanente.",
        "availability": "listed",
        "endpoint": null
      },
      {
        "id": "go:iceman-contributor-free",
        "modelId": "iceman-contributor-free",
        "name": "Iceman Contributor Free",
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
          "source": "tracker",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "scope": "Go (fonte secundária; confirmar no Console)",
          "status": "provisional"
        },
        "source": "go",
        "notes": "Temporário; fabricante não confirmado.",
        "availability": "listed",
        "endpoint": null
      }
    ],
    "utility": [
      {
        "id": "jev-1-14",
        "name": "Jev 1.14",
        "apiId": "jev-1.14",
        "type": "decision",
        "allowance": {
          "go": 10,
          "plus": 40,
          "teams": 15
        },
        "price": {
          "input": 0.042,
          "cacheRead": null,
          "output": 0,
          "source": "goDocs",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "endpoint": "https://opencode.ai/inference/go/systemone/v1/systemone",
        "notes": "Tarifa de lista; não possui desconto Go.",
        "source": "goDocs"
      },
      {
        "id": "gemini-decision-1",
        "name": "Gemini Decision 1",
        "apiId": "gemini-decision-1",
        "type": "decision",
        "allowance": {
          "go": 10,
          "plus": 40,
          "teams": 15
        },
        "price": {
          "input": 0.1,
          "cacheRead": null,
          "output": 0,
          "source": "goDocs",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "endpoint": "https://opencode.ai/inference/go/systemone/v1/systemone",
        "notes": "Tarifa de lista; não possui desconto Go.",
        "source": "goDocs"
      },
      {
        "id": "gpt-6-luna-decision",
        "name": "GPT 6 Luna Decision",
        "apiId": "gpt-6-luna-decision",
        "type": "decision",
        "allowance": {
          "go": 10,
          "plus": 40,
          "teams": 15
        },
        "price": {
          "input": 0.1,
          "cacheRead": 0.01,
          "output": 0,
          "source": "goDocs",
          "unit": "USD/1M tokens",
          "cacheWrite": 0.125
        },
        "endpoint": "https://opencode.ai/inference/go/systemone/v1/systemone",
        "notes": "Prompt >272k: entrada $0,20, cache lido $0,02, escrita $0,25, saída gratuita.",
        "source": "goDocs"
      },
      {
        "id": "text-embedding-3-small",
        "name": "text-embedding-3-small",
        "apiId": "text-embedding-3-small",
        "type": "embedding",
        "allowance": {
          "go": 10,
          "plus": 40,
          "teams": 15
        },
        "price": {
          "input": 0.02,
          "cacheRead": null,
          "output": null,
          "source": "goDocs",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "endpoint": "https://opencode.ai/inference/go/openai/v1/embeddings",
        "notes": "Tarifa de lista; não possui desconto Go.",
        "source": "goDocs"
      },
      {
        "id": "qwen3-embedding-8b",
        "name": "Qwen3 Embedding 8B",
        "apiId": "qwen3-embedding-8b",
        "type": "embedding",
        "allowance": {
          "go": 10,
          "plus": 40,
          "teams": 15
        },
        "price": {
          "input": 0.01,
          "cacheRead": null,
          "output": null,
          "source": "goDocs",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "endpoint": "https://opencode.ai/inference/go/openai/v1/embeddings",
        "notes": "Tarifa de lista; não possui desconto Go.",
        "source": "goDocs"
      },
      {
        "id": "gemini-embedding-2",
        "name": "Gemini Embedding 2",
        "apiId": "gemini-embedding-2",
        "type": "embedding",
        "allowance": {
          "go": 10,
          "plus": 40,
          "teams": 15
        },
        "price": {
          "input": 0.2,
          "cacheRead": null,
          "output": null,
          "source": "goDocs",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "endpoint": "https://opencode.ai/inference/go/openai/v1/embeddings",
        "notes": "Tarifa de lista; não possui desconto Go.",
        "source": "goDocs"
      }
    ],
    "sourceIds": [
      "go",
      "goDocs",
      "tracker"
    ],
    "note": "Franquia única proporcional por assinante; Go Teams por membro. Requisições estimadas, não garantidas. A lista curada de 32 modelos é o snapshot da tabela Go; seis utilitários documentados são separados.",
    "api": "https://opencode.ai/inference/go/v1/models",
    "usage": "https://opencode.ai/inference/go/v1/usage",
    "removedOrUnlisted": [
      [
        "DeepSeek V4 Flash",
        "Removido em tracker; Console depreciação 26/10; usar V4.1."
      ],
      [
        "LongCat 2.0",
        "Console depreciação 22/11; Go não lista."
      ],
      [
        "GLM-5.1",
        "Console depreciação 19/11; Go não lista."
      ],
      [
        "Kimi K2.6",
        "Não listado na tabela atual; tracker informa remoção."
      ],
      [
        "Qwen3.7 Max",
        "Não listado; tracker informa remoção."
      ],
      [
        "Qwen3.6 Plus",
        "Não listado; tracker informa remoção."
      ],
      [
        "MiMo V2.5 Pro / V2.5",
        "Não listados; tracker informa remoção."
      ],
      [
        "MiniMax M2.7",
        "Não listado; tracker informa remoção."
      ],
      [
        "Crouton Alpha Free",
        "Histórico de preview; tracker informa remoção."
      ],
      [
        "Cat Jam Free",
        "Histórico de preview; tracker informa remoção."
      ],
      [
        "Space Bunny",
        "Histórico de preview; tracker informa remoção."
      ],
      [
        "LongCat 2.5 Preview Free / LongCat 2.5 Free",
        "Ofertas anteriores retiradas; LongCat 2.5 pago listado."
      ],
      [
        "MiniMax M3.1 Flash Free / Step 5 Preview Free / Gemini 4 Argon Contributor",
        "Ofertas antigas não listadas; versões comerciais atuais são entidades distintas."
      ]
    ],
    "clients": [
      [
        "OpenCode",
        "Nativo"
      ],
      [
        "Claude Code / Codex / ZCode",
        "Cabeçalhos nativos de sessão reconhecidos; preservar ao usar proxy"
      ],
      [
        "Hermes",
        "v0.21.6+"
      ],
      [
        "jcode",
        "v0.81.6+"
      ],
      [
        "OpenClaw",
        "Login web 2026.11.7+"
      ],
      [
        "Pi",
        "Build atual"
      ],
      [
        "MiMo Code",
        "v0.1.16+"
      ],
      [
        "DeepSeek Harness",
        "Suporte parcial; adapters ainda podem omitir sessão"
      ],
      [
        "GitHub Copilot Chat",
        "Solicitação de suporte ao cabeçalho pendente"
      ],
      [
        "Kimi Code",
        "Pedido de suporte encerrado como não planejado"
      ]
    ]
  },
  "pricingNotes": [
    [
      "GPT-6.2 Astra / Sol",
      "Background elegível: desconto 30% para janela de 2h e 40% para 8h. Fast 2×; Ultrafast 3× até 28/02/2027, 6× a partir de 01/03/2027. Não confundir latência com esforço.",
      "openai"
    ],
    [
      "Gemini 4 Argon / Carbon",
      "Promocional 2 / 0,10 / 10 até 30/11/2026; 4 / 0,20 / 20 a partir de 01/12/2026 (entrada/cache/saída).",
      "google"
    ],
    [
      "Claude Fable 5.2",
      "Fast $16 entrada/$80 saída; cache 5min $10, 1h $16; leitura $0,20 em Standard.",
      "claude"
    ],
    [
      "OpenCode Console",
      "Preços PAYG, promoções e lista de depreciações são distintos do catálogo Go. Não aplicar desconto GLM 60% ou DeepSeek 60% automaticamente no Go.",
      "console"
    ]
  ],
  "watch": [
    [
      "GLM-5.5",
      "Não lançado em 29/11; Reuters 26/11 relata adiamento.",
      "reuters"
    ],
    [
      "Composer 2.6 / 3",
      "Sem lançamento confirmado; fórum ainda discute Composer 2.5.",
      "cursor"
    ],
    [
      "Kimi K3.1 Pro Prime",
      "Gateway registra variante; model card e oferta primária pendentes.",
      "gateway"
    ],
    [
      "DeepSeek V4.1 Flash Cyber",
      "Gateway registra variante; model card e oferta primária pendentes.",
      "gateway"
    ],
    [
      "GLM-5.3 FlashX / Legal",
      "Fontes de agregador; confirmação primária e benchmark pendentes.",
      "glmFlashX"
    ]
  ],
  "familyAudit": [
    [
      "OpenAI",
      "GPT",
      "Astra/Sol/Terra/Luna, especializados e mídia; variantes anteriores preservadas."
    ],
    [
      "Anthropic",
      "Claude",
      "Fable 5.2 e Mythos; Opus/Sonnet/Haiku já no comparativo."
    ],
    [
      "Google",
      "Gemini / Gemma",
      "Neon, Carbon, Argon, Gemma e DiffusionGemma; Hydrogen já presente."
    ],
    [
      "DeepSeek",
      "DeepSeek",
      "V4.1 GA/1017; Cyber provisório."
    ],
    [
      "Moonshot AI",
      "Kimi",
      "K3.1 Pro, Prime provisório."
    ],
    [
      "Z.ai",
      "GLM",
      "5.4 confirmado; FlashX/Legal provisórios; 5.5 não lançado."
    ],
    [
      "Alibaba",
      "Qwen",
      "4 Max, Flash Next, Plus; ofertas vigentes."
    ],
    [
      "MiniMax",
      "MiniMax",
      "M3.1 Flash; M3 antigo mantido."
    ],
    [
      "Xiaomi",
      "MiMo",
      "V2.6 Pro/Flash/MOPD."
    ],
    [
      "Tencent",
      "Hy",
      "Hy4 e oferta Flash temporária."
    ],
    [
      "Meituan",
      "LongCat",
      "2.5; 2.0 histórico."
    ],
    [
      "Meta",
      "Muse",
      "Ember, Wonder/Full, Spark Open, Glimmer."
    ],
    [
      "NVIDIA",
      "Nemotron",
      "Super VL e Bolt."
    ],
    [
      "xAI",
      "Grok",
      "4.7 já presente; Build 0.1 Console."
    ],
    [
      "Cursor",
      "Composer",
      "Nenhuma versão posterior a 2.5 confirmada nesta coleta."
    ],
    [
      "StepFun / Reflection",
      "Step / Beam",
      "Novas famílias confirmadas por AA; Beam Free identidade não atribuída."
    ],
    [
      "Mistral",
      "Mistral",
      "Large 4; Console, não Go."
    ]
  ],
  "methodology": [
    "Dados do AA v5.0.2 por configuração. 'reported' é esforço publicado sem rótulo equivalente a Medium/High; não atribuir ao nível de esforço por suposição.",
    "AA por tarefa inclui entrada, cache, raciocínio e saída; não multiplicar preços por token para reproduzir custo AA. Modelos com score sem custo conservam null.",
    "Contexto arredondado da listagem AA não é limite exato da API; maxOutputTokens permanece null quando não verificado.",
    "Dados do catálogo Go (franquia, estimativas) têm fonte oficial; tarifas-base secundárias explicitamente provisórias. API IDs nulos não são adivinhados.",
    "Nenhuma pontuação qualitativa ou de visão/3D/design foi extrapolada para novos modelos; validação dessas suites ainda necessária.",
    "A integração não altera histórico AA v4.1.1. Registros anteriores com IDs idênticos são reutilizados, não duplicados."
  ]
};
if(typeof module!=='undefined'&&module.exports) module.exports=RELEASE_CATALOG_2026;
if(typeof window!=='undefined') window.RELEASE_CATALOG_2026=RELEASE_CATALOG_2026;
