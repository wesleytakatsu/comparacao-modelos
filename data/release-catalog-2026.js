'use strict';
// Inventário versionado de 11/12/2026; base de 29/11 preservada no histórico Git.
const RELEASE_CATALOG_2026 = {
  "date": "2026-12-11",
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
    },
    "goDec": {
      "url": "https://opencode.ai/console/go",
      "kind": "official",
      "date": "2026-12-11"
    },
    "goDocsDec": {
      "url": "https://opencode.ai/docs/console/go/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "consoleDec": {
      "url": "https://opencode.ai/docs/console/models/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "googleLifecycleDec": {
      "url": "https://ai.google.dev/gemini-api/docs/deprecations",
      "kind": "official",
      "date": "2026-12-11"
    },
    "metaEmber11": {
      "url": "https://research.meta.ai/blog/muse-ember-1-1",
      "kind": "official",
      "date": "2026-12-08"
    },
    "qwen4Local": {
      "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
      "kind": "official",
      "date": "2026-12-11"
    },
    "qwen4Repo": {
      "url": "https://github.com/QwenLM/Qwen4",
      "kind": "official",
      "date": "2026-12-11"
    },
    "minimaxM4": {
      "url": "https://www.minimax.io/blog/m4",
      "kind": "official",
      "date": "2026-12-11"
    },
    "minimaxWeights": {
      "url": "https://huggingface.co/MiniMaxAI",
      "kind": "official",
      "date": "2026-12-11"
    },
    "ergoCard": {
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html",
      "kind": "official",
      "date": "2026-12-11"
    },
    "ergoPricing": {
      "url": "https://aws.amazon.com/products/ergo/pricing/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "ergoLicense": {
      "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html",
      "kind": "official",
      "date": "2026-12-11"
    },
    "metaOpen": {
      "url": "https://research.meta.ai/blog/muse-spark-open",
      "kind": "official",
      "date": "2026-12-11"
    },
    "metaGlimmer": {
      "url": "https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model",
      "kind": "official",
      "date": "2026-12-11"
    },
    "metaCatalog": {
      "url": "https://dev.meta.ai/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "inklingSmall": {
      "url": "https://thinkingmachines.ai/news/inkling-2-small/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "aaInklingSmall": {
      "url": "https://artificialanalysis.ai/models/inkling-2-small/",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaInklingMini": {
      "url": "https://artificialanalysis.ai/models/inkling-2-mini",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaDec": {
      "url": "https://artificialanalysis.ai/models/releases",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "decTracker": {
      "url": "https://gateway.deemos.com/timeline/2026",
      "kind": "aggregator",
      "date": "2026-12-11"
    },
    "decLeague": {
      "url": "https://artificial-league.com/pt/models/",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "decPrice": {
      "url": "https://llmbenchmark.ai/model-updates/2026-12",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "deepseekDec": {
      "url": "https://deepseek.com/en/news/deepseek-v4-1-flash/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "aaChangelog": {
      "url": "https://artificialanalysis.ai/changelog",
      "kind": "independent",
      "date": "2026-12-11"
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
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text"
        ]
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
      "released": "2026-10-13",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": false,
      "status": "deprecated",
      "sourceIds": [
        "aa",
        "aaGoogle",
        "google",
        "go",
        "googleLifecycleDec"
      ],
      "predecessor": null,
      "notes": "Google: ID roteado automaticamente para Carbon e removido do seletor AI Studio em 15/12/2026. Neon é opção de menor latência. Go: disponibilidade futura independente.",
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
      "extraBenchmarks": [],
      "lifecycle": {
        "scope": "Google Gemini API / AI Studio",
        "effectiveDate": "2026-12-15",
        "action": "redirect",
        "replacement": "gemini-4-carbon",
        "alternative": "gemini-4-neon",
        "source": "googleLifecycleDec"
      }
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
        "tracker",
        "goDec",
        "goDocsDec"
      ],
      "predecessor": "hy4",
      "notes": "Oferta Go paga em 11/12; Console Free pode coexistir. Pesos e métricas pendentes.",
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
        "typing",
        "goDec"
      ],
      "predecessor": null,
      "notes": "Preview; AA confirma imagem. Vídeo citado pelo agregador, requer validação na model card. Oferta Go agora denominada Step 5, promoção de limites por tempo limitado.",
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
      "name": "Muse Ember 1.0",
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
        "console",
        "metaEmber11"
      ],
      "predecessor": null,
      "notes": "Não confundir versão do modelo com SKU Contributor. Versão 1.0 preservada; sucessor 1.1 em 08/12.",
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
      "extraBenchmarks": [],
      "apiId": "muse-ember-1.0"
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
        "aaRank",
        "metaOpen"
      ],
      "predecessor": "muse-spark-1-3",
      "notes": "Pesos abertos não significam inferência gratuita. Licença própria; 816B/42B reportados, verificar perfil de quantização e memória.",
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
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 816,
        "activeBillions": 42
      },
      "license": "Muse Model License"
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
        "aa",
        "metaGlimmer"
      ],
      "predecessor": null,
      "notes": "Modelo pequeno da família Muse. Agentes locais; licença e VRAM por quantização pendentes.",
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
        "reuters",
        "goDec",
        "goDocsDec",
        "decPrice"
      ],
      "predecessor": "glm-5-3",
      "notes": "Lançamento Coding Plan em 23/11; API em dezembro reportada. Go confirmado 11/12; retenção 0 dias; download público não confirmado.",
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
        "deepseek",
        "consoleDec",
        "deepseekDec"
      ],
      "predecessor": "deepseek-v4-flash-0731",
      "notes": "Família/versão inicial GA; endpoint deepseek-flash; não duplicar métricas da revisão 1017. DeepSeek V4 Pro mantido; não marcar descontinuação global. Ultra Fast é variante comercial temporária no Console.",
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
    },
    {
      "id": "muse-ember-1-1",
      "name": "Muse Ember 1.1",
      "family": "Muse",
      "provider": "Meta",
      "released": "2026-12-08",
      "contextTokens": 1000000,
      "maxOutputTokens": 512000,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "metaEmber11",
        "goDocsDec"
      ],
      "predecessor": "muse-ember",
      "notes": "API Meta e Muse Code. Gratuito até 15/12 inclusive segundo anúncio; tarifa de lista após promoção, sem adicional por contexto longo. 40,8 AA e custo por tarefa a preço de lista, publicados pela Meta em 08/12 (não teste próprio).",
      "pricing": {
        "input": 0,
        "cacheRead": 0,
        "output": 0,
        "source": "metaEmber11",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-08",
        "validThrough": "2026-12-15",
        "next": {
          "effectiveFrom": "2026-12-16",
          "input": 0.07,
          "cacheRead": 0.002,
          "output": 0.35
        }
      },
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 40.8,
          "costUsd": 0.077,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "metaEmber11",
          "terminal": 54,
          "frontier": 29.7,
          "automation": 42.2
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Agents' Last Exam",
          "value": 66.4,
          "unit": "percent",
          "source": "metaEmber11",
          "effort": "max"
        },
        {
          "benchmark": "Personal Superintelligence Index",
          "value": 50.6,
          "unit": "points",
          "source": "metaEmber11",
          "effort": "max"
        },
        {
          "benchmark": "Agent Arena Index",
          "value": 1125,
          "unit": "elo",
          "source": "metaEmber11",
          "effort": "max"
        },
        {
          "benchmark": "Coding Agent Index-AA",
          "value": 46,
          "unit": "points",
          "source": "metaEmber11",
          "effort": "max"
        },
        {
          "benchmark": "Arena 3D",
          "value": 1690,
          "unit": "elo",
          "source": "metaEmber11",
          "effort": "max"
        },
        {
          "benchmark": "GDP.pdf-AA",
          "value": 27.4,
          "unit": "percent",
          "source": "metaEmber11",
          "effort": "max"
        },
        {
          "benchmark": "OSWorld 2.1 — parcial",
          "value": 75.7,
          "unit": "percent",
          "source": "metaEmber11",
          "effort": "max"
        },
        {
          "benchmark": "OSWorld 2.1 — binário",
          "value": 39.1,
          "unit": "percent",
          "source": "metaEmber11",
          "effort": "max"
        },
        {
          "benchmark": "Vals Index",
          "value": 61.7,
          "unit": "points",
          "source": "metaEmber11",
          "effort": "max"
        }
      ],
      "apiId": "muse-ember-1.1"
    },
    {
      "id": "qwen4-35b-a3b",
      "name": "Qwen4-35B-A3B",
      "family": "Qwen",
      "provider": "Alibaba",
      "released": "2026-12-04",
      "contextTokens": 1048576,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "qwen4Local",
        "qwen4Repo",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "MoE, Gated DeltaNet e atenção esparsa. 35B principais + 20B n-gram + 2B MTP; não estimar memória a partir dos 3B ativos. Transformers, vLLM, SGLang, TokenSpeed; thinking off/low/high/xhigh. Atualização MTP de 07/12 a verificar no histórico do repositório.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "license": "Apache-2.0",
      "parameters": {
        "totalBillions": 35,
        "activeBillions": 3,
        "ngramEmbeddingBillions": 20,
        "mtpBillions": 2,
        "experts": 256,
        "routedExperts": 8,
        "sharedExperts": 1
      },
      "modelCard": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
      "apiId": "Qwen/Qwen4-35B-A3B",
      "localRuntimes": [
        "Transformers",
        "vLLM",
        "SGLang",
        "TokenSpeed",
        "llama.cpp",
        "Ollama",
        "MLX-VLM"
      ]
    },
    {
      "id": "minimax-m4",
      "name": "MiniMax M4",
      "family": "MiniMax",
      "provider": "MiniMax",
      "released": "2026-12-03",
      "contextTokens": 1000000,
      "maxOutputTokens": 262144,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "minimaxM4",
        "minimaxWeights",
        "decLeague",
        "decPrice",
        "goDec"
      ],
      "predecessor": "minimax-m3-1-flash",
      "notes": "API/Go disponível; pesos anunciados, download público ainda não confirmado. Anúncio de 03/12, relatório oficial datado 04/12. Saída máxima e preço reportados por fonte secundária; validar na API.",
      "pricing": {
        "input": 0.8,
        "cacheRead": null,
        "output": 3.1,
        "source": "decPrice",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-03",
        "status": "provisional"
      },
      "efforts": {},
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 2740,
        "activeBillions": 66
      },
      "weightAvailability": "announced-unverified"
    },
    {
      "id": "amazon-ergo-1-0",
      "name": "Amazon Ergo 1.0",
      "family": "Ergo",
      "provider": "Amazon",
      "released": "2026-12-01",
      "contextTokens": 1000000,
      "maxOutputTokens": 128000,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "ergoCard",
        "ergoPricing",
        "ergoLicense",
        "consoleDec"
      ],
      "predecessor": null,
      "notes": "Bedrock Global Cross-region; preço distinto do Console. Modelo de engenharia e agentes. Licença própria com condição comercial para certos serviços MaaS; não Apache/MIT. Velocidade reportada 400+ t/s; Turbo limitada 2.200 t/s, não benchmark comparável.",
      "pricing": {
        "input": 1,
        "cacheRead": 0.03,
        "output": 3,
        "source": "ergoPricing",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-01",
        "cacheWrite5m": 1.25,
        "surface": "Bedrock Global Cross-region"
      },
      "efforts": {},
      "extraBenchmarks": [],
      "license": "Amazon Ergo Open-Weights License",
      "parameters": {
        "totalBillions": 1100,
        "activeBillions": 55
      },
      "apiId": "global.amazon.ergo-1.0"
    },
    {
      "id": "subq-savant-1-4",
      "name": "SubQ Savant 1.4",
      "family": "SubQ",
      "provider": "SubQ",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "preview",
      "sourceIds": [
        "goDocsDec",
        "consoleDec"
      ],
      "predecessor": null,
      "notes": "Oferta Free temporária; sem treinamento segundo OpenCode, retenção e revisão antiabuso possíveis. Arquitetura, data e métricas não confirmadas.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "muse-spark-1-1",
      "name": "Muse Spark 1.1",
      "family": "Muse",
      "provider": "Meta",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": false,
      "status": "provisional",
      "sourceIds": [
        "metaCatalog"
      ],
      "predecessor": null,
      "notes": "Registro histórico candidato; data, especificações e disponibilidade antiga pendentes.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "inkling-2-small",
      "name": "Inkling 2 Small",
      "family": "Inkling",
      "provider": "Thinking Machines",
      "released": "2026-11-05",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "inklingSmall",
        "aaInklingSmall"
      ],
      "predecessor": null,
      "notes": "Pesos publicados em novembro; licença e requisitos de hardware pendentes. Índice 31 e custo 1,18 reportados, confirmar esforço/versão antes de inserir na coorte AA.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "AA Intelligence Index (versão/esforço a confirmar)",
          "value": 31,
          "unit": "points",
          "source": "aaInklingSmall",
          "effort": "reported"
        },
        {
          "benchmark": "USD/tarefa AA (configuração a confirmar)",
          "value": 1.18,
          "unit": "USD",
          "source": "aaInklingSmall",
          "effort": "reported"
        }
      ]
    },
    {
      "id": "inkling-2-mini",
      "name": "Inkling 2 Mini",
      "family": "Inkling",
      "provider": "Thinking Machines",
      "released": "2026-11-20",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaInklingMini"
      ],
      "predecessor": null,
      "notes": "Confirmar licença e model card. Métricas reportadas sem equivalência de configuração.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "AA Intelligence Index (versão/esforço a confirmar)",
          "value": 20,
          "unit": "points",
          "source": "aaInklingMini",
          "effort": "reported"
        },
        {
          "benchmark": "USD/tarefa AA (configuração a confirmar)",
          "value": 0.59,
          "unit": "USD",
          "source": "aaInklingMini",
          "effort": "reported"
        }
      ]
    },
    {
      "id": "inkling",
      "name": "Inkling",
      "family": "Inkling",
      "provider": "Thinking Machines",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec"
      ],
      "predecessor": null,
      "notes": "Ficha técnica e benchmarks pendentes de validação individual.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "qwen3-8-omni-flash",
      "name": "Qwen3.8 Omni Flash",
      "family": "Qwen",
      "provider": "Alibaba",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "consoleDec"
      ],
      "predecessor": null,
      "notes": "Oferta Console confirmada; modalidades e model card ainda não verificados.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "apiId": "qwen3.8-omni-flash"
    },
    {
      "id": "ling-3-2-flash",
      "name": "Ling 3.2 Flash",
      "family": "Ling",
      "provider": "InclusionAI",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "ling-3-2-air",
      "name": "Ling 3.2 Air",
      "family": "Ling",
      "provider": "InclusionAI",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "lfm3-1-7b",
      "name": "LFM3-1.7B",
      "family": "LFM",
      "provider": "Liquid AI",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "lfm3-vl-2b",
      "name": "LFM3-VL-2B",
      "family": "LFM",
      "provider": "Liquid AI",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "minicpm5-15b-a2-5b",
      "name": "MiniCPM5-15B-A2.5B",
      "family": "MiniCPM",
      "provider": "OpenBMB",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "ripple-65b-preview",
      "name": "Ripple 65B Preview",
      "family": "Ripple",
      "provider": "Ricursive AI",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "solar-pro-4-contributor",
      "name": "Solar Pro 4 Contributor",
      "family": "Solar",
      "provider": "Upstage",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "solar-mini-4-5",
      "name": "Solar Mini 4.5",
      "family": "Solar",
      "provider": "Upstage",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "ernie-5-5-flash-preview",
      "name": "ERNIE 5.5 Flash Preview",
      "family": "ERNIE",
      "provider": "Baidu",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "ernie-light-dt-1-0",
      "name": "ERNIE Light DT 1.0",
      "family": "ERNIE",
      "provider": "Baidu",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "mai-code-1-1-flash",
      "name": "MAI-Code-1.1-Flash",
      "family": "MAI",
      "provider": "Microsoft",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "midm-k-3-0-pro",
      "name": "Mi:dm K 3.0 Pro",
      "family": "Mi:dm",
      "provider": "KT",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "motif-3",
      "name": "Motif 3",
      "family": "Motif",
      "provider": "Motif Technologies",
      "released": null,
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": null,
      "openWeights": null,
      "status": "provisional",
      "sourceIds": [
        "aaDec",
        "decTracker"
      ],
      "predecessor": null,
      "notes": "Candidato da auditoria de dezembro, não confirmação de lançamento. Validar model card, pesos, licença, API e benchmarks antes de promover.",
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
    },
    {
      "id": "gemini-4-live",
      "name": "Gemini 4 Live",
      "provider": "Google",
      "type": "audio",
      "source": "googleLifecycleDec",
      "pricing": null,
      "notes": "Lançado 02/12/2026; modelo de streaming em tempo real."
    },
    {
      "id": "gemini-4-live-translate",
      "name": "Gemini 4 Live Translate",
      "provider": "Google",
      "type": "audio",
      "source": "googleLifecycleDec",
      "pricing": null,
      "notes": "Lançado 02/12/2026; tradução em tempo real."
    },
    {
      "id": "muse-image",
      "name": "Muse Image",
      "provider": "Meta",
      "type": "image",
      "source": "metaCatalog",
      "pricing": null,
      "notes": "Geração de imagem; especificações pendentes."
    },
    {
      "id": "muse-voice-transcribe",
      "name": "Muse Voice Transcribe",
      "provider": "Meta",
      "type": "audio",
      "source": "metaCatalog",
      "pricing": null,
      "notes": "Transcrição; especificações pendentes."
    },
    {
      "id": "sam-3-1",
      "name": "SAM 3.1",
      "provider": "Meta",
      "type": "vision",
      "source": "metaCatalog",
      "pricing": null,
      "notes": "Candidato à seção visão computacional, validação individual pendente."
    },
    {
      "id": "jev-1-13",
      "name": "Jev 1.13",
      "provider": "System One",
      "type": "decision",
      "source": "consoleDec",
      "pricing": null,
      "notes": "API jev-1.13; USD 0,042/M entrada; saída gratuita."
    },
    {
      "id": "jev-1-13-free",
      "name": "Jev 1.13 Free",
      "provider": "System One",
      "type": "decision",
      "source": "consoleDec",
      "pricing": null,
      "notes": "Oferta gratuita temporária."
    },
    {
      "id": "codestral-embed",
      "name": "Codestral Embed",
      "provider": "Mistral",
      "type": "embedding",
      "source": "consoleDec",
      "pricing": null,
      "notes": "US$ 0,15/M entrada."
    },
    {
      "id": "voyage-code-4",
      "name": "Voyage Code 4",
      "provider": "Voyage AI",
      "type": "embedding",
      "source": "consoleDec",
      "pricing": null,
      "notes": "US$ 0,12/M entrada."
    },
    {
      "id": "voyage-4",
      "name": "Voyage 4",
      "provider": "Voyage AI",
      "type": "embedding",
      "source": "consoleDec",
      "pricing": null,
      "notes": "US$ 0,06/M entrada."
    },
    {
      "id": "cohere-embed-5-pro",
      "name": "Cohere Embed 5 Pro",
      "provider": "Cohere",
      "type": "embedding",
      "source": "consoleDec",
      "pricing": null,
      "notes": "US$ 0,12/M entrada."
    },
    {
      "id": "cohere-embed-5-fast",
      "name": "Cohere Embed 5 Fast",
      "provider": "Cohere",
      "type": "embedding",
      "source": "consoleDec",
      "pricing": null,
      "notes": "US$ 0,08/M entrada."
    },
    {
      "id": "gemini-embedding-001",
      "name": "Gemini Embedding 001",
      "provider": "Google",
      "type": "embedding",
      "source": "consoleDec",
      "pricing": null,
      "notes": "US$ 0,15/M entrada."
    },
    {
      "id": "text-embedding-3-large",
      "name": "Text Embedding 3 Large",
      "provider": "OpenAI",
      "type": "embedding",
      "source": "consoleDec",
      "pricing": null,
      "notes": "US$ 0,13/M entrada."
    },
    {
      "id": "mistral-embed",
      "name": "Mistral Embed",
      "provider": "Mistral",
      "type": "embedding",
      "source": "consoleDec",
      "pricing": null,
      "notes": "US$ 0,10/M entrada."
    },
    {
      "id": "bge-m3",
      "name": "BGE M3",
      "provider": "BAAI",
      "type": "embedding",
      "source": "consoleDec",
      "pricing": null,
      "notes": "US$ 0,01/M entrada."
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
      },
      {
        "id": "go:gemini-4-argon",
        "modelId": "gemini-4-argon",
        "name": "Gemini 4 Argon",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": null
        },
        "requests5h": {
          "go": 142,
          "plus": 566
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
        "source": "goDec",
        "notes": "Desconto 50% até 30/11/2026; $4/$0,20/$20 depois. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração). Google redireciona ID direto para Carbon em 15/12; confirmar Go separadamente.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 55,
          "zdr": false,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Long context >200k: 4/1/12 USD por 1M. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": null,
          "source": "goDocsDec"
        }
      },
      {
        "id": "go:glm-5-4",
        "modelId": "glm-5-4",
        "name": "GLM-5.4",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": null
        },
        "requests5h": {
          "go": 198,
          "plus": 792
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Cache arredondado pelo tracker; verificar API. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
      },
      {
        "id": "go:kimi-k3-1-pro",
        "modelId": "kimi-k3-1-pro",
        "name": "Kimi K3.1 Pro",
        "apiId": "kimi-k3.1-pro",
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 120,
          "teams": null
        },
        "requests5h": {
          "go": 588,
          "plus": 1180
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
      },
      {
        "id": "go:minimax-m4",
        "modelId": "minimax-m4",
        "name": "MiniMax M4",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": null
        },
        "requests5h": {
          "go": 790,
          "plus": 3160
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "SKU sem revisão explícita; associação ao registro histórico é apenas referência. Confirmar backend. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração). ZDR mensal até 31/12/2026.",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec",
          "validThrough": "2026-12-31"
        }
      },
      {
        "id": "go:step-5-preview",
        "modelId": "step-5-preview",
        "name": "Step 5",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 180,
          "teams": null
        },
        "requests5h": {
          "go": 1700,
          "plus": 5110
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
        "source": "goDec",
        "notes": "Preview Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração). Promoção de limites temporária.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Franquia atual substitui promoção antiga de $500; desconto Console PAYG não presumido em Go. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Prompt >100k: $0,50/$0,05/$2,50; escrita cache $0,625. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Cache arredondado no tracker. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Cache $0,016 na documentação Console; tracker arredonda $0,02. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Regiões limitadas. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração). Hospedagem China; requer região Global.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Go usa tarifa reportada de $0,15/$0,003/$0,60; Console PAYG tem desconto diferente. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração). ZDR mensal até 31/12/2026.",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec",
          "validThrough": "2026-12-31"
        }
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
        "source": "goDec",
        "notes": "Contributor; regiões limitadas. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": null,
          "zdr": false,
          "training": true,
          "source": "goDocsDec"
        }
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
        "source": "goDec",
        "notes": "Contributor; regiões limitadas. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": null,
          "zdr": false,
          "training": true,
          "source": "goDocsDec"
        }
      },
      {
        "id": "go:hy4-flash",
        "modelId": "hy4-flash",
        "name": "Hy4 Flash",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 100,
          "plus": 200,
          "teams": null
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
        "notes": "Temporário; oferta Free não é garantia de acesso permanente. Franquias Go/Plus observadas 11/12; Teams anterior não revalidado (N/D se alteração).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        }
      },
      {
        "id": "go:beam-free",
        "modelId": "beam-free",
        "name": "Beam Contributor",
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
        "notes": "Gratuito temporário; consentimento de treinamento e limitações regionais.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": true,
          "source": "goDocsDec"
        }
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
          "source": "goDocsDec",
          "unit": "USD/1M tokens",
          "scope": "Go temporário",
          "status": "official"
        },
        "source": "goDocsDec",
        "notes": "Treinamento permitido; sem ZDR.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": null,
          "zdr": false,
          "training": true,
          "source": "goDocsDec"
        }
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
          "source": "goDocsDec",
          "unit": "USD/1M tokens",
          "scope": "Go temporário",
          "status": "official"
        },
        "source": "goDocsDec",
        "notes": "Documentação lista; tabela comercial ainda omite. Não assume disponibilidade na conta.",
        "availability": "conflicting",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": false,
          "source": "goDocsDec"
        }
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
      "tracker",
      "goDec",
      "goDocsDec"
    ],
    "note": "Franquia única proporcional por assinante; Go Teams por membro. Requisições estimadas, não garantidas. A lista curada de 32 modelos é o snapshot da tabela Go; seis utilitários documentados são separados. Atualização 11/12: franquias e requisições Go/Plus da tabela comercial; Teams sem confirmação nova (valores anteriores preservados só quando Go não mudou, explicitamente históricos). Ofertas Free temporárias e divergências não entram na projeção. Preços de tokens Go secundários de novembro não revalidados.",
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
      ],
      [
        "GLM-5.2",
        "Não listado no catálogo comercial Go em 11/12/2026; preservar histórico."
      ],
      [
        "Kimi K2.7 Code",
        "Não listado no catálogo comercial Go em 11/12/2026; preservar histórico."
      ],
      [
        "Hy4 preview",
        "Não listado no catálogo comercial Go em 11/12/2026; preservar histórico."
      ],
      [
        "Hy3",
        "Não listado no catálogo comercial Go em 11/12/2026; preservar histórico."
      ],
      [
        "HungerG Free",
        "Não listado no catálogo comercial Go em 11/12/2026; preservar histórico."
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
      ],
      [
        "Kilo Code CLI",
        "Builds com PR #13752; extensão VS Code não contemplada."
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
    ],
    [
      "Muse Ember 1.1",
      "Meta: Free até 15/12; depois 0,07 / 0,002 / 0,35 USD/M (entrada/cache/saída), sem adicional de contexto longo.",
      "metaEmber11"
    ],
    [
      "Amazon Ergo",
      "Bedrock Global: 1 / 0,03 / 3; cache write 1,25. Console: 1,10 / 0,033 / 3,30; cache write 1,375.",
      "ergoPricing"
    ],
    [
      "Gemini 4 Argon",
      "Redirecionamento automático para Carbon em 15/12 no Gemini API; não pressupor migração simultânea em Go.",
      "googleLifecycleDec"
    ],
    [
      "DeepSeek V4.1 Flash",
      "Ultra Fast temporário Console; não herdar tarifas para Go; ZDR Go válido até 31/12.",
      "consoleDec"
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
    ],
    [
      "MiniMax M4",
      "Pesos anunciados, publicação pública não confirmada.",
      "minimaxWeights"
    ],
    [
      "Candidatos de expansão",
      "Registros provisórios (Ling, LFM, MiniCPM, Ripple, Solar, ERNIE, MAI, Mi:dm, Motif) precisam de verificação individual.",
      "aaDec"
    ],
    [
      "NVIDIA Nemotron 4",
      "Anúncio de pesos não equivale a download disponível; investigar quando publicado.",
      "aaDec"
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
    ],
    [
      "Amazon",
      "Ergo",
      "1.0, pesos abertos com licença própria, Bedrock e Console."
    ],
    [
      "Thinking Machines",
      "Inkling",
      "Inkling 2 Small/Mini e histórico candidato."
    ],
    [
      "SubQ",
      "Savant",
      "Oferta temporária, identidade técnica pendente."
    ],
    [
      "Alibaba",
      "Qwen4 local",
      "35B-A3B: pesos Apache 2.0, n-gram/MTP separados."
    ]
  ],
  "methodology": [
    "Dados do AA v5.0.2 por configuração. 'reported' é esforço publicado sem rótulo equivalente a Medium/High; não atribuir ao nível de esforço por suposição.",
    "AA por tarefa inclui entrada, cache, raciocínio e saída; não multiplicar preços por token para reproduzir custo AA. Modelos com score sem custo conservam null.",
    "Contexto arredondado da listagem AA não é limite exato da API; maxOutputTokens permanece null quando não verificado.",
    "Dados do catálogo Go (franquia, estimativas) têm fonte oficial; tarifas-base secundárias explicitamente provisórias. API IDs nulos não são adivinhados.",
    "Nenhuma pontuação qualitativa ou de visão/3D/design foi extrapolada para novos modelos; validação dessas suites ainda necessária.",
    "A integração não altera histórico AA v4.1.1. Registros anteriores com IDs idênticos são reutilizados, não duplicados.",
    "Atualização 11/12/2026: preservar datas das fontes de novembro; dados não coletados novamente não ganham frescor artificial. Novos benchmarks da Meta são resultados publicados pelo fabricante, não execuções locais. Ofertas de Console e Go são separadas. Modelos especializados e candidatos não recebem pontuações inventadas."
  ],
  "previousDate": "2026-11-29",
  "lifecycle": [
    [
      "Google Gemini API",
      "Gemini 4 Argon",
      "2026-12-15",
      "redirecionamento",
      "Gemini 4 Carbon; Neon se latência prioritária",
      "googleLifecycleDec"
    ],
    [
      "Google Gemini API",
      "Gemini 3.7 Flash",
      null,
      "redirecionamento",
      "Gemini 3.8 Flash",
      "googleLifecycleDec"
    ],
    [
      "Google Gemini API",
      "Gemini 3.5 Flash",
      null,
      "redirecionamento",
      "Gemini 3.6 Flash",
      "googleLifecycleDec"
    ],
    [
      "Google Gemini API",
      "Gemini 3.1 Flash TTS Preview",
      "2026-12-18",
      "encerramento",
      null,
      "googleLifecycleDec"
    ],
    [
      "Google Gemini API",
      "Gemini 3.1 Flash-Lite",
      "2027-05-07",
      "encerramento",
      null,
      "googleLifecycleDec"
    ],
    [
      "Google Gemini API",
      "Lyria Realtime Exp",
      "2026-12-15",
      "encerramento sem redirecionamento",
      null,
      "googleLifecycleDec"
    ],
    [
      "OpenCode Console",
      "Claude Sonnet 4.5",
      "2026-12-07",
      "retirado",
      null,
      "consoleDec"
    ],
    [
      "OpenCode Console",
      "Kimi K2.7 Code",
      "2026-12-01",
      "retirado",
      null,
      "consoleDec"
    ],
    [
      "OpenCode Console",
      "LongCat 2.0",
      "2026-11-22",
      "retirado",
      null,
      "consoleDec"
    ],
    [
      "OpenCode Console",
      "GLM-5.2",
      "2026-11-19",
      "retirado",
      null,
      "consoleDec"
    ],
    [
      "OpenCode Console",
      "GLM-5.1",
      "2026-11-19",
      "retirado",
      null,
      "consoleDec"
    ],
    [
      "OpenCode Console",
      "Gemini 3.1 Pro",
      "2026-11-17",
      "retirado",
      null,
      "consoleDec"
    ],
    [
      "OpenCode Console",
      "Gemini 3 Flash",
      "2026-11-17",
      "retirado",
      null,
      "consoleDec"
    ],
    [
      "OpenCode Console",
      "DeepSeek V4 Flash",
      "2026-10-26",
      "retirado",
      null,
      "consoleDec"
    ]
  ],
  "console": {
    "date": "2026-12-11",
    "source": "consoleDec",
    "offers": [
      {
        "modelId": "amazon-ergo-1-0",
        "name": "Amazon Ergo 1.0",
        "apiId": "amazon-ergo-1.0",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 1.1,
          "cacheRead": 0.033,
          "output": 3.3,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 1.375
        },
        "notes": "",
        "status": "listed"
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
        "notes": "temporária",
        "status": "listed"
      },
      {
        "modelId": "deepseek-v4-1-flash-1017",
        "name": "DeepSeek V4.1 Flash",
        "apiId": "deepseek-v4.1-flash",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.12,
          "cacheRead": 0.0024,
          "output": 0.48,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "60% off; base 0,30 / 0,006 / 1,20",
        "status": "listed"
      },
      {
        "modelId": "kimi-k3-1-pro",
        "name": "Kimi K3.1 Pro",
        "apiId": "kimi-k3.1-pro",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 2,
          "cacheRead": 0.2,
          "output": 10,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 2
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "mistral-large-4",
        "name": "Mistral Large 4",
        "apiId": "mistral-large-4",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.68,
          "cacheRead": 0.07,
          "output": 2.09,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "50% off",
        "status": "listed"
      },
      {
        "modelId": "gemini-4-neon",
        "name": "Gemini 4 Neon",
        "apiId": "gemini-4-neon",
        "endpoint": "https://opencode.ai/inference/google/v1beta/models/gemini-4-neon",
        "price": {
          "input": 3,
          "cacheRead": 0.15,
          "output": 15,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gemini-4-carbon",
        "name": "Gemini 4 Carbon",
        "apiId": "gemini-4-carbon",
        "endpoint": "https://opencode.ai/inference/google/v1beta/models/gemini-4-carbon",
        "price": {
          "input": 4,
          "cacheRead": 0.2,
          "output": 20,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gemini-4-argon",
        "name": "Gemini 4 Argon",
        "apiId": "gemini-4-argon",
        "endpoint": "https://opencode.ai/inference/google/v1beta/models/gemini-4-argon",
        "price": {
          "input": 4,
          "cacheRead": 0.2,
          "output": 20,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gemini-4-hydrogen",
        "name": "Gemini 4 Hydrogen",
        "apiId": "gemini-4-hydrogen",
        "endpoint": "https://opencode.ai/inference/google/v1beta/models/gemini-4-hydrogen",
        "price": {
          "input": 1.5,
          "cacheRead": 0.075,
          "output": 7.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "grok-4-7",
        "name": "Grok 4.7",
        "apiId": "grok-4.7",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 2,
          "cacheRead": 0.5,
          "output": 6,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "até 200K; acima 4 / 1 / 12",
        "status": "listed"
      },
      {
        "modelId": "claude-haiku-5-5",
        "name": "Claude Haiku 5.5",
        "apiId": "claude-haiku-5-5",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 0.1,
          "cacheRead": 0.01,
          "output": 0.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 0.125
        },
        "notes": "até 100K; acima 0,50 / 0,05 / 2,50 / 0,625",
        "status": "listed"
      },
      {
        "modelId": "muse-ember",
        "name": "Muse Ember 1.0",
        "apiId": "muse-ember-1.0",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 0.1,
          "cacheRead": 0.004,
          "output": 0.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "até 200K; acima 0,30 / 0,012 / 1,50",
        "status": "listed"
      },
      {
        "modelId": "muse-wonder",
        "name": "Muse Wonder 1.0",
        "apiId": "muse-wonder-1.0",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 4,
          "cacheRead": 0.2,
          "output": 20,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "qwen3-8-omni-flash",
        "name": "Qwen3.8 Omni Flash",
        "apiId": "qwen3.8-omni-flash",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.113,
          "cacheRead": 0.014,
          "output": 0.382,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 0.113
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-fable-5-2",
        "name": "Claude Fable 5.2",
        "apiId": "claude-fable-5-2",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 8,
          "cacheRead": 0.2,
          "output": 40,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 10
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-opus-5-5",
        "name": "Claude Opus 5.5",
        "apiId": "claude-opus-5-5",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 4,
          "cacheRead": 0.2,
          "output": 20,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 5
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-sonnet-5-5",
        "name": "Claude Sonnet 5.5",
        "apiId": "claude-sonnet-5-5",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 2,
          "cacheRead": 0.1,
          "output": 10,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 2.5
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "qwen3-8-max",
        "name": "Qwen3.8 Max",
        "apiId": "qwen3.8-max",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 2,
          "cacheRead": 0.25,
          "output": 6,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 2.5
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "qwen3-8-flash",
        "name": "Qwen3.8 Flash",
        "apiId": "qwen3.8-flash",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 0.15,
          "cacheRead": 0.016,
          "output": 0.47,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 0.2
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "deepseek-v4-pro-0813",
        "name": "DeepSeek V4 Pro",
        "apiId": "deepseek-v4-pro",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 1.74,
          "cacheRead": 0.145,
          "output": 3.48,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "glm-5-3",
        "name": "GLM-5.3",
        "apiId": "glm-5.3",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.56,
          "cacheRead": 0.104,
          "output": 1.76,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "60% off",
        "status": "listed"
      },
      {
        "modelId": "gemini-3-8-flash",
        "name": "Gemini 3.8 Flash",
        "apiId": "gemini-3.8-flash",
        "endpoint": "https://opencode.ai/inference/google/v1beta/models/gemini-3.8-flash",
        "price": {
          "input": 0.75,
          "cacheRead": 0.075,
          "output": 3.75,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "50% até 31/12/2026",
        "status": "listed"
      },
      {
        "modelId": "gemini-3-7-flash",
        "name": "Gemini 3.7 Flash",
        "apiId": "gemini-3.7-flash",
        "endpoint": "https://opencode.ai/inference/google/v1beta/models/gemini-3.7-flash",
        "price": {
          "input": 0.75,
          "cacheRead": 0.075,
          "output": 3.75,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "50% até 31/12/2026",
        "status": "listed"
      },
      {
        "modelId": "gemini-3-6-flash",
        "name": "Gemini 3.6 Flash",
        "apiId": "gemini-3.6-flash",
        "endpoint": "https://opencode.ai/inference/google/v1beta/models/gemini-3.6-flash",
        "price": {
          "input": 0.75,
          "cacheRead": 0.075,
          "output": 3.75,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "50% até 31/12/2026",
        "status": "listed"
      }
    ],
    "free": [
      {
        "name": "Seaglass Alpha Free",
        "notes": "Oferta temporária; conferir disponibilidade, ID e privacidade na documentação.",
        "source": "consoleDec"
      },
      {
        "name": "Tidepool Alpha Free",
        "notes": "Oferta temporária; conferir disponibilidade, ID e privacidade na documentação.",
        "source": "consoleDec"
      },
      {
        "name": "Iceman Free",
        "notes": "Oferta temporária; conferir disponibilidade, ID e privacidade na documentação.",
        "source": "consoleDec"
      },
      {
        "name": "SubQ Savant 1.4 Free",
        "notes": "Oferta temporária; conferir disponibilidade, ID e privacidade na documentação.",
        "source": "consoleDec"
      },
      {
        "name": "Flint 1.1 Free",
        "notes": "Oferta temporária; conferir disponibilidade, ID e privacidade na documentação.",
        "source": "consoleDec"
      },
      {
        "name": "Nemotron 3.5 Lightning Free",
        "notes": "Oferta temporária; conferir disponibilidade, ID e privacidade na documentação.",
        "source": "consoleDec"
      },
      {
        "name": "Nemotron 3.5 Super VL Free",
        "notes": "Oferta temporária; conferir disponibilidade, ID e privacidade na documentação.",
        "source": "consoleDec"
      },
      {
        "name": "Hy4 Flash Free",
        "notes": "Oferta temporária; conferir disponibilidade, ID e privacidade na documentação.",
        "source": "consoleDec"
      }
    ]
  }
};
if(typeof module!=='undefined'&&module.exports) module.exports=RELEASE_CATALOG_2026;
if(typeof window!=='undefined') window.RELEASE_CATALOG_2026=RELEASE_CATALOG_2026;
