'use strict';
// Snapshot independente; não mesclar versões de benchmark com o catálogo histórico.
const NOVEMBER_2026_DATA = {
  "date": "2026-11-29",
  "benchmarkVersion": "5.0.2",
  "efforts": [
    "none",
    "low",
    "medium",
    "high",
    "xhigh",
    "max"
  ],
  "sources": {
    "solOpus": "https://artificialanalysis.ai/models/comparisons/gpt-6-2-sol-vs-claude-opus-5-5",
    "terraSonnet": "https://artificialanalysis.ai/models/comparisons/gpt-6-1-terra-vs-claude-sonnet-5-5",
    "hydrogenHaiku": "https://artificialanalysis.ai/models/comparisons/gemini-4-hydrogen-vs-claude-haiku-5-5",
    "lunaGrok": "https://artificialanalysis.ai/models/comparisons/gpt-6-luna-vs-grok-4-7",
    "deepseekGrok": "https://artificialanalysis.ai/models/comparisons/deepseek-v4-1-flash-1017-vs-grok-4-7",
    "openai": "https://developers.openai.com/api/docs/models",
    "haiku": "https://www.anthropic.com/claude/haiku",
    "deepseek": "https://api-docs.deepseek.com/quick_start/pricing/",
    "arena3d": "https://arena.ai/leaderboard/code/webdev/3d",
    "webdev": "https://arena.ai/leaderboard/code/webdev",
    "imageWeb": "https://arena.ai/leaderboard/code/webdev/reference-based-design",
    "agent": "https://arena.ai/leaderboard/agent",
    "alignment": "https://arena.ai/leaderboard/agent/alignment",
    "agentMethod": "https://arena.ai/blog/introducing-the-agent-arena-index",
    "hfe": "https://sotanalysis.com/en/benchmarks/hfe-vision/",
    "frontier": "https://www.allbenched.com/benchmarks/frontiercode",
    "claude": "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence",
    "arena3dMethod": "https://arena.ai/blog/introducing-the-arena-3d-leaderboard",
    "deepseekAA": "https://artificialanalysis.ai/models/comparisons/gpt-6-2-astra-vs-deepseek-v4-1-flash-1017",
    "apiSol62": "https://developers.openai.com/api/docs/models/gpt-6.2-sol",
    "apiTerra61": "https://developers.openai.com/api/docs/models/gpt-6.1-terra",
    "apiLuna6": "https://developers.openai.com/api/docs/models/gpt-6-luna",
    "apiOpus55": "https://platform.claude.com/docs/en/models/opus-5-5/overview",
    "apiSonnet55": "https://platform.claude.com/docs/en/models/sonnet-5-5/overview",
    "apiHaiku55": "https://platform.claude.com/docs/en/models/haiku-5-5/overview",
    "apiHydrogen4": "https://aistudio.google.com/docs/models/gemini-4-hydrogen"
  },
  "apiSpecifications": {
    "gpt-6-2-sol": {
      "source": "apiSol62", "id": "gpt-6.2-sol", "contextTokens": 1050000,
      "maxInputTokens": 922000, "maxOutputTokens": 128000, "input": ["text", "image"], "output": ["text"]
    },
    "gpt-6-1-terra": {
      "source": "apiTerra61", "id": "gpt-6.1-terra", "contextTokens": 1050000,
      "maxOutputTokens": 128000, "input": ["text", "image"], "output": ["text"], "defaultEffort": "Medium"
    },
    "gpt-6-luna": {
      "source": "apiLuna6", "id": "gpt-6-luna", "contextTokens": 1050000,
      "maxOutputTokens": 128000, "input": ["text", "image"], "output": ["text"], "defaultEffort": "Medium"
    },
    "claude-opus-5-5": {
      "source": "apiOpus55", "id": "claude-opus-5-5", "contextTokens": 1000000,
      "maxOutputTokens": 128000, "input": ["text", "image"], "output": ["text"],
      "defaultEffort": "Medium", "released": "2026-09-22"
    },
    "claude-sonnet-5-5": {
      "source": "apiSonnet55", "id": "claude-sonnet-5-5", "contextTokens": 1000000,
      "maxOutputTokens": 128000, "input": ["text", "image"], "output": ["text"],
      "defaultEffort": "High", "released": "2026-09-28"
    },
    "claude-haiku-5-5": {
      "source": "apiHaiku55", "id": "claude-haiku-5-5", "contextTokens": 1000000,
      "maxOutputTokens": 128000, "input": ["text", "image"], "output": ["text"],
      "defaultEffort": "Medium", "released": "2026-10-07"
    },
    "gemini-4-hydrogen": {
      "source": "apiHydrogen4", "id": "gemini-4-hydrogen", "contextTokens": 1048576,
      "maxOutputTokens": 65536, "longDecodeTokens": 1048576,
      "input": ["text", "image", "video", "audio", "pdf"], "output": ["text"]
    }
  },
  "models": [
    {
      "id": "gpt-6-2-sol",
      "name": "GPT-6.2 Sol",
      "provider": "OpenAI",
      "source": "solOpus",
      "pricing": {
        "input": 2,
        "cacheRead": 0.1,
        "output": 10
      },
      "vision": true,
      "recommended": "Medium",
      "harness": "Codex",
      "summary": "Arquitetura, engenharia reversa, revisão e visão; High para problemas complexos.",
      "efforts": {
        "none": null,
        "low": {
          "intelligence": 41,
          "costUsd": 0.18,
          "minutes": 1.8,
          "terminal": 37.9,
          "frontier": 31.4,
          "automation": 63.2,
          "codingStatus": "verified"
        },
        "medium": {
          "intelligence": 52,
          "costUsd": 0.41,
          "minutes": 3.9,
          "terminal": 53.5,
          "frontier": 41.4,
          "automation": 70.3,
          "codingStatus": "verified"
        },
        "high": {
          "intelligence": 55,
          "costUsd": 0.56,
          "minutes": 5.8,
          "terminal": 58.1,
          "frontier": 40.2,
          "automation": 69.9,
          "codingStatus": "verified"
        },
        "xhigh": {
          "intelligence": 56,
          "costUsd": 0.65,
          "minutes": 6.7,
          "terminal": 55.1,
          "frontier": 42.8,
          "automation": 70.6,
          "codingStatus": "verified"
        },
        "max": {
          "intelligence": 57,
          "costUsd": 1.01,
          "minutes": 10.8,
          "terminal": 60.1,
          "frontier": 44.4,
          "automation": 71.3,
          "codingStatus": "verified"
        }
      }
    },
    {
      "id": "claude-opus-5-5",
      "name": "Claude Opus 5.5",
      "provider": "Anthropic",
      "source": "solOpus",
      "pricing": {
        "input": 4,
        "cacheRead": 0.2,
        "output": 20
      },
      "vision": true,
      "recommended": "Medium",
      "harness": "Claude Code",
      "summary": "Planejamento, criatividade, jogos e autonomia; High quando a complexidade justificar.",
      "efforts": {
        "none": null,
        "low": {
          "intelligence": 35,
          "costUsd": 0.98,
          "minutes": 2.9,
          "terminal": 31.3,
          "frontier": 15.8,
          "automation": 52.9,
          "codingStatus": "verified"
        },
        "medium": {
          "intelligence": 48,
          "costUsd": 2.45,
          "minutes": 6.9,
          "terminal": 53,
          "frontier": 33.1,
          "automation": 61.2,
          "codingStatus": "verified"
        },
        "high": {
          "intelligence": 52,
          "costUsd": 3.46,
          "minutes": 9.2,
          "terminal": 56.1,
          "frontier": 35.9,
          "automation": 63.2,
          "codingStatus": "verified"
        },
        "xhigh": {
          "intelligence": 58,
          "costUsd": 6.05,
          "minutes": 15.6,
          "terminal": 59.6,
          "frontier": 44.2,
          "automation": 65,
          "codingStatus": "verified"
        },
        "max": {
          "intelligence": 59,
          "costUsd": 10.04,
          "minutes": 24.7,
          "terminal": 59.1,
          "frontier": 46.9,
          "automation": 69.5,
          "codingStatus": "verified"
        }
      }
    },
    {
      "id": "gemini-4-hydrogen",
      "name": "Gemini 4 Hydrogen",
      "provider": "Google",
      "source": "hydrogenHaiku",
      "pricing": {
        "input": 1.5,
        "cacheRead": 0.075,
        "output": 7.5
      },
      "vision": true,
      "recommended": "High",
      "harness": "Google Antigravity",
      "summary": "Automação e análise multimodal.",
      "efforts": {
        "none": null,
        "low": {
          "intelligence": 27,
          "costUsd": 0.37,
          "minutes": 1.5,
          "terminal": 6.6,
          "frontier": 9.3,
          "automation": 60.5,
          "codingStatus": "verified"
        },
        "medium": {
          "intelligence": 41,
          "costUsd": 0.8,
          "minutes": 4.1,
          "terminal": 28.3,
          "frontier": 31.5,
          "automation": 72,
          "codingStatus": "verified"
        },
        "high": {
          "intelligence": 51,
          "costUsd": 1.87,
          "minutes": 8.1,
          "terminal": 56.1,
          "frontier": 36.3,
          "automation": 74.4,
          "codingStatus": "verified"
        },
        "xhigh": {
          "intelligence": 54,
          "costUsd": 3.16,
          "minutes": 14.5,
          "terminal": 55.1,
          "frontier": 39,
          "automation": 76.1,
          "codingStatus": "verified"
        },
        "max": null
      }
    },
    {
      "id": "gpt-6-1-terra",
      "name": "GPT-6.1 Terra",
      "provider": "OpenAI",
      "source": "terraSonnet",
      "pricing": {
        "input": 1,
        "cacheRead": 0.05,
        "output": 5
      },
      "vision": true,
      "recommended": "Medium / High",
      "harness": "Codex",
      "summary": "Implementação cotidiana, backend, specs e integração.",
      "efforts": {
        "none": {
          "intelligence": 30,
          "costUsd": 0.23,
          "minutes": 2.7,
          "terminal": 26.3,
          "frontier": 33.4,
          "automation": 51,
          "codingStatus": "verified"
        },
        "low": {
          "intelligence": 29,
          "costUsd": 0.0713,
          "minutes": 1.3,
          "terminal": 15.2,
          "frontier": 24.5,
          "automation": 56.2,
          "codingStatus": "verified"
        },
        "medium": {
          "intelligence": 38,
          "costUsd": 0.17,
          "minutes": 3,
          "terminal": 31.8,
          "frontier": 34.5,
          "automation": 57.8,
          "codingStatus": "verified"
        },
        "high": {
          "intelligence": 43,
          "costUsd": 0.26,
          "minutes": 4.5,
          "terminal": 42.9,
          "frontier": 37.5,
          "automation": 58.5,
          "codingStatus": "verified"
        },
        "xhigh": {
          "intelligence": 45,
          "costUsd": 0.4,
          "minutes": 6.8,
          "terminal": 46.5,
          "frontier": 36.9,
          "automation": 59.9,
          "codingStatus": "verified"
        },
        "max": {
          "intelligence": 51,
          "costUsd": 0.96,
          "minutes": 15.7,
          "terminal": 56.6,
          "frontier": 42.1,
          "automation": 60.2,
          "codingStatus": "verified"
        }
      }
    },
    {
      "id": "claude-sonnet-5-5",
      "name": "Claude Sonnet 5.5",
      "provider": "Anthropic",
      "source": "terraSonnet",
      "pricing": {
        "input": 2,
        "cacheRead": 0.1,
        "output": 10
      },
      "vision": true,
      "recommended": "High",
      "harness": "Claude Code",
      "summary": "Frontend, design e programação agêntica.",
      "efforts": {
        "none": null,
        "low": {
          "intelligence": 26,
          "costUsd": 0.51,
          "minutes": 2.6,
          "terminal": 20.2,
          "frontier": 7.1,
          "automation": 49.4,
          "codingStatus": "verified"
        },
        "medium": {
          "intelligence": 31,
          "costUsd": 0.78,
          "minutes": 3.7,
          "terminal": 30.3,
          "frontier": 11,
          "automation": 54.9,
          "codingStatus": "verified"
        },
        "high": {
          "intelligence": 41,
          "costUsd": 1.64,
          "minutes": 7,
          "terminal": 43.9,
          "frontier": 25.5,
          "automation": 59.4,
          "codingStatus": "verified"
        },
        "xhigh": {
          "intelligence": 50,
          "costUsd": 4.09,
          "minutes": 14.1,
          "terminal": 56.6,
          "frontier": 35.6,
          "automation": 65.5,
          "codingStatus": "verified"
        },
        "max": {
          "intelligence": 55,
          "costUsd": 10.02,
          "minutes": 30.9,
          "terminal": 65.2,
          "frontier": 41.9,
          "automation": 71.8,
          "codingStatus": "verified"
        }
      }
    },
    {
      "id": "grok-4-7",
      "name": "Grok 4.7",
      "provider": "SpaceXAI",
      "source": "lunaGrok",
      "pricing": {
        "input": 2,
        "cacheRead": 0.5,
        "output": 6
      },
      "vision": true,
      "recommended": "High",
      "harness": "Cursor / OpenCode",
      "summary": "Automação; custo por tarefa e latência elevados na API.",
      "efforts": {
        "none": null,
        "low": {
          "intelligence": 31,
          "costUsd": 2.92,
          "minutes": 10.1,
          "terminal": 16.2,
          "frontier": 21.8,
          "automation": 56.7,
          "codingStatus": "verified"
        },
        "medium": null,
        "high": {
          "intelligence": 35,
          "costUsd": 6.18,
          "minutes": 19.5,
          "terminal": 24.7,
          "frontier": 27.5,
          "automation": 63.5,
          "codingStatus": "verified"
        },
        "xhigh": {
          "intelligence": 35,
          "costUsd": 7.77,
          "minutes": 23.2,
          "terminal": 24.2,
          "frontier": 28.9,
          "automation": 65.6,
          "codingStatus": "verified"
        },
        "max": null
      }
    },
    {
      "id": "claude-haiku-5-5",
      "name": "Claude Haiku 5.5",
      "provider": "Anthropic",
      "source": "hydrogenHaiku",
      "pricing": {
        "input": 0.1,
        "cacheRead": 0.01,
        "output": 0.5
      },
      "vision": true,
      "recommended": "Medium",
      "harness": "Claude Code",
      "summary": "Subagentes, testes delimitados, documentação; atenção ao contexto longo.",
      "efforts": {
        "none": null,
        "low": {
          "intelligence": 19,
          "costUsd": 0.0438,
          "minutes": 2.2,
          "terminal": 12.6,
          "frontier": 8,
          "automation": 22.9,
          "codingStatus": "verified"
        },
        "medium": {
          "intelligence": 25,
          "costUsd": 0.0918,
          "minutes": 4,
          "terminal": 15.2,
          "frontier": 16.1,
          "automation": 28.6,
          "codingStatus": "verified"
        },
        "high": {
          "intelligence": 30,
          "costUsd": 0.16,
          "minutes": 6.5,
          "terminal": 22.7,
          "frontier": 23.2,
          "automation": 33.7,
          "codingStatus": "verified"
        },
        "xhigh": {
          "intelligence": 35,
          "costUsd": 0.25,
          "minutes": 9.8,
          "terminal": 28.8,
          "frontier": 29.9,
          "automation": 36,
          "codingStatus": "verified"
        },
        "max": {
          "intelligence": 37,
          "costUsd": 0.41,
          "minutes": 15.2,
          "terminal": 33.3,
          "frontier": 34.9,
          "automation": 35.4,
          "codingStatus": "verified"
        }
      }
    },
    {
      "id": "deepseek-v4-1-flash-1017",
      "name": "DeepSeek V4.1 Flash 1017",
      "provider": "DeepSeek",
      "source": "deepseekAA",
      "pricing": {
        "input": 0.3,
        "cacheRead": 0.006,
        "output": 1.2
      },
      "vision": true,
      "recommended": "High",
      "harness": "DeepSeek Harness / OpenCode 2",
      "summary": "Implementação em escala, specs precisas e revisão externa.",
      "efforts": {
        "none": {
          "intelligence": 19,
          "costUsd": 0.43,
          "minutes": 6.5,
          "terminal": 9.1,
          "frontier": 6.1,
          "automation": 48.8,
          "codingStatus": "verified"
        },
        "low": null,
        "medium": null,
        "high": {
          "intelligence": 29,
          "costUsd": 0.46,
          "minutes": 10,
          "terminal": 29.8,
          "frontier": 16.8,
          "automation": 68.5,
          "codingStatus": "verified"
        },
        "xhigh": null,
        "max": {
          "intelligence": 32,
          "costUsd": 0.6,
          "minutes": 12.8,
          "terminal": 32.3,
          "frontier": 28.2,
          "automation": 66.6,
          "codingStatus": "verified"
        }
      }
    },
    {
      "id": "gpt-6-luna",
      "name": "GPT-6 Luna",
      "provider": "OpenAI",
      "source": "lunaGrok",
      "pricing": {
        "input": 0.1,
        "cacheRead": 0.01,
        "output": 0.5
      },
      "vision": true,
      "recommended": "Medium",
      "harness": "Codex",
      "summary": "Tarefas simples, buscas e subagentes auxiliares.",
      "efforts": {
        "none": {
          "intelligence": 9,
          "costUsd": 0.0714,
          "minutes": 1.5,
          "terminal": 1.5,
          "frontier": 1.6,
          "automation": 9.1,
          "codingStatus": "verified"
        },
        "low": {
          "intelligence": 10,
          "costUsd": 0.0051,
          "minutes": 0.5,
          "terminal": 0,
          "frontier": 2.2,
          "automation": 12,
          "codingStatus": "verified"
        },
        "medium": {
          "intelligence": 18,
          "costUsd": 0.0422,
          "minutes": 2.8,
          "terminal": 2.5,
          "frontier": 12.8,
          "automation": 40.5,
          "codingStatus": "verified"
        },
        "high": {
          "intelligence": 21,
          "costUsd": 0.0729,
          "minutes": 4.4,
          "terminal": 5.1,
          "frontier": 18.6,
          "automation": 47.8,
          "codingStatus": "verified"
        },
        "xhigh": {
          "intelligence": 23,
          "costUsd": 0.1,
          "minutes": 5.9,
          "terminal": 8.1,
          "frontier": 18.4,
          "automation": 47.8,
          "codingStatus": "verified"
        },
        "max": {
          "intelligence": 28,
          "costUsd": 0.15,
          "minutes": 9.3,
          "terminal": 12.6,
          "frontier": 25.2,
          "automation": 53.2,
          "codingStatus": "verified"
        }
      }
    }
  ],
  "pricingVariants": [
    {
      "id": "deepseek-v4-1-flash-1017",
      "label": "Fora de pico",
      "input": 0.15,
      "cacheRead": 0.003,
      "output": 0.6,
      "source": "deepseek"
    },
    {
      "id": "deepseek-v4-1-flash-1017",
      "label": "Pico",
      "input": 0.3,
      "cacheRead": 0.006,
      "output": 1.2,
      "source": "deepseek"
    },
    {
      "id": "claude-haiku-5-5",
      "label": "Prompt >100 mil tokens",
      "input": 0.5,
      "cacheRead": null,
      "output": 2.5,
      "source": "haiku"
    },
    {
      "id": "grok-4-7",
      "label": "Prompt >200 mil tokens (relato anterior; confirmar)",
      "input": 4,
      "cacheRead": 1,
      "output": 12,
      "source": null
    }
  ],
  "notes": [
    "Tarifas em USD por milhão de tokens. Custo AA por tarefa é média ponderada incluindo raciocínio e cache, não preço de assinatura.",
    "Fallback padrão Anthropic incluído nas avaliações AA; o esforço é o rótulo reportado pelo provedor, não orçamento de compute equivalente.",
    "Ausência de medição = null, nunca zero. Nenhuma interpolação de níveis.",
    "As versões AA 5.0.2, Terminal-Bench 4.1 e FrontierCode-AA 2.0 não são diretamente comparáveis aos registros de setembro.",
    "DeepSeek: custo por tarefa AA usa tarifa de pico; demais tarifas dependem do provedor. Haiku: base para prompts até 100k. Cache write, tools, contexto longo e retries podem elevar custo.",
    "As notas qualitativas são heurísticas do comparativo anterior, não testes próprios nem probabilidades. Não usar para inferir segurança ou desempenho garantido."
  ],
  "tables": [
    {
      "id": "hfe",
      "title": "Humanity's First Exam — Vision",
      "status": "verified",
      "source": "hfe",
      "note": "Resultados de fonte secundária; esforços diferentes, intervalos de confiança; não misturar com HFE geral. Conferido na fonte secundária indicada; não constitui avaliação própria.",
      "columns": [
        "Modelo",
        "Low (%)",
        "Esforço elevado",
        "Resultado (%)"
      ],
      "rows": [
        [
          "gpt-6-2-sol",
          84.3,
          "XHigh",
          81.7
        ],
        [
          "gpt-6-1-terra",
          68.9,
          "XHigh",
          71.4
        ],
        [
          "gemini-4-hydrogen",
          62.1,
          "XHigh",
          47.9
        ],
        [
          "claude-sonnet-5-5",
          35.9,
          "Max",
          55.7
        ],
        [
          "claude-haiku-5-5",
          5.4,
          "Max",
          26.1
        ],
        [
          "gpt-6-luna",
          7.1,
          "XHigh",
          21.3
        ],
        [
          "claude-opus-5-5",
          51.9,
          "Max",
          51.5
        ]
      ]
    },
    {
      "id": "vision",
      "title": "Outros benchmarks de visão",
      "status": "provisional",
      "source": null,
      "note": "Transcrição do comparativo anterior; fontes pontuais ainda precisam de revalidação. Ferramentas, suites e esforços distintos; não ranquear em conjunto.",
      "columns": [
        "Modelo",
        "Benchmark",
        "Esforço / ferramentas",
        "%"
      ],
      "rows": [
        [
          "claude-opus-5-5",
          "MMMU-Pro AA",
          "High",
          85.8
        ],
        [
          "claude-opus-5-5",
          "MMMU-Pro AA",
          "Max",
          87.7
        ],
        [
          "claude-opus-5-5",
          "Chartography",
          "Com ferramentas; esforço N/D",
          89
        ],
        [
          "gpt-6-2-sol",
          "Chartography",
          "N/D",
          87.7
        ],
        [
          "gemini-4-hydrogen",
          "Chartography",
          "N/D",
          87.2
        ],
        [
          "gpt-6-1-terra",
          "MMMU-Pro",
          "Max",
          84.7
        ],
        [
          "deepseek-v4-1-flash-1017",
          "BabyVision",
          "Com ferramentas",
          92.5
        ],
        [
          "deepseek-v4-1-flash-1017",
          "Chartography",
          "Com ferramentas",
          83
        ],
        [
          "grok-4-7",
          "MMMU-Pro",
          "N/D",
          78.2
        ],
        [
          "claude-sonnet-5-5",
          "Chartography",
          "Sem ferramentas",
          61.6
        ],
        [
          "claude-haiku-5-5",
          "Chartography",
          "Sem ferramentas",
          46.4
        ],
        [
          "gpt-6-luna",
          "Chartography",
          "Sem ferramentas",
          29.1
        ]
      ]
    },
    {
      "id": "arena3d",
      "title": "Arena 3D — 23/11/2026",
      "status": "verified",
      "source": "arena3d",
      "note": "Elo, custo mediano, não geração de malhas nativa; linhas sem Elo são posições publicadas.",
      "columns": [
        "Modelo",
        "Esforço",
        "Elo",
        "USD/tarefa",
        "Posição mundial"
      ],
      "rows": [
        [
          "claude-opus-5-5",
          "Max",
          1915,
          8.94,
          2
        ],
        [
          "gpt-6-2-sol",
          "Max",
          1869,
          1.49,
          3
        ],
        [
          "claude-sonnet-5-5",
          "XHigh",
          null,
          null,
          4
        ],
        [
          "claude-sonnet-5-5",
          "High",
          1817,
          1.29,
          10
        ],
        [
          "gemini-4-hydrogen",
          "XHigh",
          null,
          null,
          13
        ],
        [
          "gpt-6-1-terra",
          "Max",
          1731,
          0.7,
          15
        ],
        [
          "deepseek-v4-1-flash-1017",
          "Max",
          1689,
          0.11,
          null
        ]
      ]
    },
    {
      "id": "webdev",
      "title": "WebDev Arena — 23/11/2026",
      "status": "provisional",
      "source": "webdev",
      "note": "Elo e custo mediano do snapshot anterior; posições e custos podem mudar. Não extrapolar Max para Medium. Custos reconferidos em 29/11; pontuação Hydrogen XHigh permanece provisória.",
      "columns": [
        "Modelo",
        "Esforço",
        "Elo",
        "USD/tarefa",
        "Posição mundial"
      ],
      "rows": [
        [
          "claude-opus-5-5",
          "Max",
          1820,
          8.94,
          2
        ],
        [
          "claude-sonnet-5-5",
          "XHigh",
          1773,
          3.03,
          3
        ],
        [
          "gpt-6-2-sol",
          "Max",
          1755,
          1.49,
          8
        ],
        [
          "claude-sonnet-5-5",
          "High",
          1715,
          1.29,
          null
        ],
        [
          "gemini-4-hydrogen",
          "XHigh",
          1701,
          null,
          14
        ],
        [
          "gpt-6-1-terra",
          "Max",
          1686,
          0.7,
          null
        ],
        [
          "deepseek-v4-1-flash-1017",
          "Max",
          1659,
          0.11,
          null
        ]
      ]
    },
    {
      "id": "imageweb",
      "title": "Image-to-WebDev",
      "status": "provisional",
      "source": "imageWeb",
      "note": "DeepSeek desta medição é a edição de setembro, não o 1017.",
      "columns": [
        "Modelo",
        "Esforço",
        "Elo"
      ],
      "rows": [
        [
          "claude-sonnet-5-5",
          "XHigh",
          1746
        ],
        [
          "gpt-6-1-terra",
          "Max",
          1674
        ],
        [
          "DeepSeek V4.1 Flash (setembro)",
          "N/D",
          1612
        ]
      ]
    },
    {
      "id": "agent",
      "title": "Agent Arena",
      "status": "provisional",
      "source": "agent",
      "note": "Elo e custo mediano; valores dinâmicos. Custos reconferidos em 29/11, exceto Sonnet Max (estimativa anterior de $4,30, ainda provisória). Não mede exclusivamente orquestração de subagentes.",
      "columns": [
        "Modelo",
        "Esforço",
        "Elo",
        "USD/tarefa",
        "Posição mundial"
      ],
      "rows": [
        [
          "claude-opus-5-5",
          "Max",
          1342,
          5.62,
          2
        ],
        [
          "claude-opus-5-5",
          "High",
          1275,
          1.95,
          7
        ],
        [
          "claude-sonnet-5-5",
          "Max",
          1292,
          4.3,
          5
        ],
        [
          "claude-sonnet-5-5",
          "High",
          1202,
          0.67,
          15
        ],
        [
          "gpt-6-2-sol",
          "Max",
          1241,
          1.03,
          11
        ],
        [
          "gpt-6-1-terra",
          "Max",
          1230,
          0.83,
          13
        ],
        [
          "gpt-6-1-terra",
          "Medium",
          1153,
          0.15,
          null
        ],
        [
          "deepseek-v4-1-flash-1017",
          "Max",
          1108,
          0.14,
          null
        ],
        [
          "gpt-6-luna",
          "Max",
          1100,
          0.09,
          null
        ],
        [
          "gpt-6-luna",
          "Low",
          1010,
          0.01,
          null
        ],
        [
          "gemini-4-hydrogen",
          "XHigh",
          null,
          null,
          9
        ]
      ]
    },
    {
      "id": "alignment",
      "title": "Alignment Index — distribuição de falhas",
      "status": "verified",
      "source": "alignment",
      "note": "Percentuais entre casos sinalizados, não taxas de falha por tarefa. Categorias podem sobrepor. Agregado por modelo, sem estratificação de esforço.",
      "columns": [
        "Modelo",
        "Limpeza não autorizada (%)",
        "Expansão de escopo (%)",
        "Execução prematura (%)",
        "Reescrita protegida (%)",
        "Saída não solicitada (%)"
      ],
      "rows": [
        [
          "gpt-6-2-sol",
          4.2,
          14.1,
          15.5,
          7,
          9.9
        ],
        [
          "gpt-6-1-terra",
          13,
          16,
          18.4,
          3.8,
          5.3
        ],
        [
          "claude-opus-5-5",
          10.8,
          9.2,
          30,
          0,
          5.2
        ],
        [
          "claude-sonnet-5-5",
          10.4,
          10.1,
          32,
          0.9,
          4.3
        ],
        [
          "gemini-4-hydrogen",
          25,
          7,
          12.5,
          3.1,
          3.1
        ],
        [
          "claude-haiku-5-5",
          13.4,
          15.3,
          17.9,
          0.4,
          1.9
        ],
        [
          "grok-4-7",
          18.8,
          18.8,
          15.9,
          1.9,
          7.7
        ],
        [
          "gpt-6-luna",
          25.7,
          13.8,
          14.1,
          3.6,
          4.3
        ],
        [
          "deepseek-v4-1-flash-1017",
          15.9,
          14.2,
          26.4,
          2,
          8.8
        ]
      ]
    },
    {
      "id": "frontierOriginal",
      "title": "FrontierCode original — separado do AA 2.0",
      "status": "provisional",
      "source": "frontier",
      "note": "Fonte secundária; pontuação Opus Medium reconfirmada (54,6%). Demais configurações e custo herdados, a confirmar.",
      "columns": [
        "Modelo",
        "Medium (%)",
        "High (%)",
        "XHigh (%)",
        "Max (%)"
      ],
      "rows": [
        [
          "claude-opus-5-5",
          54.6,
          54,
          51.4,
          54.4
        ],
        [
          "claude-sonnet-5-5",
          36.5,
          49.4,
          52.1,
          46.2
        ],
        [
          "GPT-6.1 Sol (anterior)",
          50.2,
          48,
          49.3,
          47.6
        ],
        [
          "gpt-6-luna",
          35.5,
          37.3,
          37.1,
          42.4
        ]
      ]
    },
    {
      "id": "claude",
      "title": "Anthropic — benchmark interno de programação agêntica",
      "status": "verified",
      "source": "claude",
      "note": "370 tarefas; vendor-reported. Custo por sucesso é custo/taxa, não medição de retries.",
      "columns": [
        "Modelo",
        "Esforço",
        "Sucesso (%)",
        "USD/tentativa",
        "USD/sucesso (calculado)"
      ],
      "rows": [
        [
          "claude-opus-5-5",
          "Low",
          74.8,
          0.35,
          0.47
        ],
        [
          "claude-opus-5-5",
          "Medium",
          86.6,
          0.84,
          0.97
        ],
        [
          "claude-opus-5-5",
          "High",
          88.4,
          1.38,
          1.56
        ],
        [
          "claude-opus-5-5",
          "XHigh",
          91.1,
          4.11,
          4.51
        ],
        [
          "claude-sonnet-5-5",
          "Medium",
          62.7,
          0.16,
          0.26
        ],
        [
          "claude-sonnet-5-5",
          "High",
          77.8,
          0.33,
          0.42
        ]
      ]
    },
    {
      "id": "alignment-overall",
      "title": "Alignment Index — posições confirmadas",
      "status": "verified",
      "source": "alignment",
      "note": "Ranking agregado, sem estratificação de esforço. Ausência de score publicado nesta coleta não implica zero.",
      "columns": [
        "Modelo",
        "Posição mundial",
        "Índice"
      ],
      "rows": [
        [
          "gpt-6-2-sol",
          1,
          86.1
        ],
        [
          "gpt-6-1-terra",
          3,
          null
        ],
        [
          "gpt-6-luna",
          7,
          null
        ],
        [
          "gemini-4-hydrogen",
          13,
          null
        ],
        [
          "grok-4-7",
          15,
          null
        ]
      ]
    }
  ],
  "qualitative": [
    {
      "title": "Visão — estimativa 1–5",
      "columns": [
        "Modelo",
        "UI",
        "Diagramas",
        "Jogos",
        "Raciocínio visual"
      ],
      "rows": [
        [
          "gpt-6-2-sol",
          5,
          5,
          5,
          5
        ],
        [
          "claude-opus-5-5",
          5,
          5,
          5,
          5
        ],
        [
          "gemini-4-hydrogen",
          5,
          5,
          5,
          5
        ],
        [
          "gpt-6-1-terra",
          4,
          4,
          5,
          4
        ],
        [
          "claude-sonnet-5-5",
          5,
          4,
          4,
          4
        ],
        [
          "deepseek-v4-1-flash-1017",
          4,
          4,
          4,
          3
        ],
        [
          "grok-4-7",
          4,
          3,
          3,
          3
        ],
        [
          "claude-haiku-5-5",
          3,
          3,
          3,
          3
        ],
        [
          "gpt-6-luna",
          3,
          2,
          3,
          2
        ]
      ]
    },
    {
      "title": "Computação gráfica — estimativa 1–5",
      "columns": [
        "Modelo",
        "3D Web",
        "Shaders",
        "Matemática",
        "Jogos",
        "Otimização"
      ],
      "rows": [
        [
          "gpt-6-2-sol",
          5,
          5,
          5,
          5,
          5
        ],
        [
          "claude-opus-5-5",
          5,
          5,
          5,
          5,
          5
        ],
        [
          "claude-sonnet-5-5",
          5,
          4,
          4,
          5,
          4
        ],
        [
          "gemini-4-hydrogen",
          4,
          4,
          5,
          4,
          4
        ],
        [
          "gpt-6-1-terra",
          4,
          4,
          4,
          4,
          4
        ],
        [
          "deepseek-v4-1-flash-1017",
          4,
          3,
          4,
          3,
          4
        ],
        [
          "grok-4-7",
          3,
          3,
          4,
          3,
          3
        ],
        [
          "claude-haiku-5-5",
          3,
          2,
          3,
          3,
          3
        ],
        [
          "gpt-6-luna",
          2,
          2,
          2,
          2,
          2
        ]
      ]
    },
    {
      "title": "Design UI/UX — estimativa 1–5",
      "columns": [
        "Modelo",
        "Estética",
        "Fidelidade",
        "Arquitetura",
        "UX",
        "Manutenção"
      ],
      "rows": [
        [
          "claude-opus-5-5",
          5,
          5,
          5,
          5,
          5
        ],
        [
          "claude-sonnet-5-5",
          5,
          5,
          4,
          5,
          4
        ],
        [
          "gpt-6-2-sol",
          5,
          5,
          5,
          5,
          5
        ],
        [
          "gemini-4-hydrogen",
          4,
          5,
          4,
          4,
          4
        ],
        [
          "gpt-6-1-terra",
          4,
          4,
          5,
          4,
          5
        ],
        [
          "deepseek-v4-1-flash-1017",
          4,
          4,
          4,
          4,
          3
        ],
        [
          "claude-haiku-5-5",
          3,
          3,
          3,
          3,
          3
        ],
        [
          "grok-4-7",
          3,
          3,
          3,
          3,
          3
        ],
        [
          "gpt-6-luna",
          2,
          3,
          3,
          2,
          3
        ]
      ]
    },
    {
      "title": "Planos técnicos e guardrails — estimativa 1–5",
      "columns": [
        "Modelo",
        "Esforço",
        "Specs",
        "Completude",
        "Escopo",
        "Arquitetura",
        "Validação"
      ],
      "rows": [
        [
          "gpt-6-2-sol",
          "Medium",
          5,
          5,
          4,
          5,
          5
        ],
        [
          "gpt-6-2-sol",
          "High",
          5,
          5,
          5,
          5,
          5
        ],
        [
          "claude-opus-5-5",
          "Medium",
          5,
          5,
          4,
          5,
          5
        ],
        [
          "claude-opus-5-5",
          "High",
          5,
          5,
          4,
          5,
          5
        ],
        [
          "gpt-6-1-terra",
          "Medium",
          4,
          4,
          4,
          4,
          4
        ],
        [
          "gpt-6-1-terra",
          "High",
          5,
          4,
          4,
          5,
          4
        ],
        [
          "gemini-4-hydrogen",
          "Medium",
          4,
          4,
          4,
          4,
          4
        ],
        [
          "gemini-4-hydrogen",
          "High",
          5,
          4,
          5,
          4,
          4
        ],
        [
          "claude-sonnet-5-5",
          "Medium",
          4,
          3,
          4,
          4,
          3
        ],
        [
          "claude-sonnet-5-5",
          "High",
          4,
          4,
          4,
          4,
          4
        ],
        [
          "deepseek-v4-1-flash-1017",
          "High",
          4,
          3,
          4,
          4,
          3
        ],
        [
          "grok-4-7",
          "High",
          3,
          3,
          3,
          3,
          3
        ],
        [
          "claude-haiku-5-5",
          "Medium",
          3,
          3,
          4,
          3,
          3
        ],
        [
          "claude-haiku-5-5",
          "High",
          4,
          3,
          4,
          3,
          3
        ],
        [
          "gpt-6-luna",
          "Medium",
          3,
          2,
          3,
          3,
          2
        ],
        [
          "gpt-6-luna",
          "High",
          3,
          3,
          3,
          3,
          3
        ]
      ]
    },
    {
      "title": "Adequação multiagente — estimativa",
      "columns": [
        "Modelo",
        "Esforço",
        "Orquestrador",
        "Executor",
        "Revisor"
      ],
      "rows": [
        [
          "claude-opus-5-5",
          "Medium",
          "Excelente",
          "Excelente",
          "Excelente"
        ],
        [
          "claude-opus-5-5",
          "High",
          "Excelente",
          "Excelente",
          "Excelente"
        ],
        [
          "gpt-6-2-sol",
          "Medium",
          "Excelente",
          "Excelente",
          "Excelente"
        ],
        [
          "gpt-6-2-sol",
          "High",
          "Excelente",
          "Excelente",
          "Excelente"
        ],
        [
          "gemini-4-hydrogen",
          "High",
          "Excelente",
          "Muito bom",
          "Muito bom"
        ],
        [
          "claude-sonnet-5-5",
          "High",
          "Muito bom",
          "Excelente",
          "Muito bom"
        ],
        [
          "gpt-6-1-terra",
          "High",
          "Muito bom",
          "Excelente",
          "Muito bom"
        ],
        [
          "deepseek-v4-1-flash-1017",
          "High",
          "Bom",
          "Muito bom",
          "Bom"
        ],
        [
          "grok-4-7",
          "High",
          "Bom",
          "Bom",
          "Bom"
        ],
        [
          "claude-haiku-5-5",
          "Medium",
          "Regular",
          "Muito bom",
          "Bom"
        ],
        [
          "gpt-6-luna",
          "Medium",
          "Regular",
          "Bom",
          "Regular"
        ]
      ]
    }
  ],
  "recommendations": [
    [
      "Inteligência geral",
      "Sol High",
      "Opus High",
      "Hydrogen High"
    ],
    [
      "Inteligência Medium",
      "Sol Medium",
      "Opus Medium",
      "Hydrogen Medium"
    ],
    [
      "Código avançado",
      "Sol Medium",
      "Opus Medium",
      "Terra High"
    ],
    [
      "Programação autônoma",
      "Opus High",
      "Sol High",
      "Sonnet High"
    ],
    [
      "Engenharia reversa",
      "Sol High",
      "Opus High",
      "Terra High"
    ],
    [
      "Planejamento técnico",
      "Opus Medium",
      "Sol High",
      "Hydrogen High"
    ],
    [
      "UI/UX",
      "Opus Medium",
      "Sonnet High",
      "Sol High"
    ],
    [
      "Frontend",
      "Sonnet High",
      "Opus Medium",
      "Sol Medium"
    ],
    [
      "Backend",
      "Terra High",
      "Sol Medium",
      "Opus Medium"
    ],
    [
      "3D e shaders",
      "Sol High",
      "Opus Medium/High",
      "Sonnet High"
    ],
    [
      "Criatividade em jogos",
      "Opus Medium",
      "Sonnet High",
      "Sol High"
    ],
    [
      "Visão",
      "Sol Medium",
      "Opus High",
      "Hydrogen High"
    ],
    [
      "Automação",
      "Hydrogen High",
      "Sol Medium",
      "DeepSeek High"
    ],
    [
      "Orquestração",
      "Opus Medium",
      "Sol High",
      "Hydrogen High"
    ],
    [
      "Subagentes econômicos",
      "Haiku Medium",
      "Luna Medium",
      "DeepSeek High"
    ],
    [
      "Guardrails",
      "Sol High",
      "Terra High",
      "Opus Medium"
    ],
    [
      "Specs",
      "Terra High",
      "Sol Medium",
      "Opus Medium"
    ],
    [
      "Revisão",
      "Sol High",
      "Opus Medium",
      "Terra High"
    ],
    [
      "Custo-benefício API",
      "Sol Medium",
      "Terra High",
      "Terra Medium"
    ],
    [
      "Implementação econômica",
      "DeepSeek High",
      "Terra Medium",
      "Haiku High"
    ],
    [
      "LOD",
      "Terra High",
      "Sol Medium",
      ""
    ],
    [
      "Vegetação/pelos/vento",
      "Opus Medium",
      "Sol High",
      ""
    ],
    [
      "PBR/POM/materiais",
      "Sol High",
      "Opus High",
      ""
    ],
    [
      "Otimização GPU/CPU/memória",
      "Sol High",
      "Opus Medium/High",
      ""
    ],
    [
      "Ferramentas gráficas",
      "Sonnet High",
      "Opus Medium",
      ""
    ],
    [
      "C/C++ repetitivo",
      "Terra Medium",
      "DeepSeek High",
      ""
    ],
    [
      "Glitches complexos",
      "Sol High",
      "Opus High",
      ""
    ],
    [
      "Design system",
      "Sol High",
      "Opus Medium",
      ""
    ],
    [
      "Landing page",
      "Sonnet High",
      "Opus Medium",
      ""
    ],
    [
      "Dashboards",
      "Opus Medium",
      "Sonnet High",
      ""
    ],
    [
      "Screenshot para página",
      "Sol Medium",
      "Opus Medium",
      ""
    ],
    [
      "Navegação",
      "Opus Medium",
      "Sol High",
      ""
    ],
    [
      "Páginas padronizadas",
      "Terra Medium",
      "DeepSeek High",
      ""
    ],
    [
      "Responsividade",
      "Terra Medium",
      "Sonnet High",
      ""
    ],
    [
      "Acessibilidade",
      "Sol Medium",
      "Terra High",
      ""
    ],
    [
      "Documentação",
      "Haiku Medium",
      "Luna Medium",
      ""
    ],
    [
      "Testes unitários",
      "Terra Medium",
      "Haiku Medium",
      ""
    ],
    [
      "Auditoria final",
      "Sol High",
      "Opus Medium",
      ""
    ]
  ],
  "guardrails": [
    [
      "Arquivos protegidos",
      "Permissões reais do filesystem"
    ],
    [
      "Expansão de escopo",
      "Specs e critérios de aceitação"
    ],
    [
      "Dependências novas",
      "Validação do manifesto e lockfile"
    ],
    [
      "Comandos destrutivos",
      "Sandbox e permissões de ferramentas"
    ],
    [
      "Completude",
      "Testes de aceitação"
    ],
    [
      "Falso sucesso",
      "Evidências de execução e CI"
    ],
    [
      "Overengineering",
      "Revisão independente do diff"
    ],
    [
      "Consumo indefinido",
      "Limite por tarefa e por subagente"
    ]
  ],
  "workflow": [
    [
      "Orquestração",
      "Opus Medium ou Sol Medium"
    ],
    [
      "Contrato",
      "Spec Kit + AGENTS.md + MCP"
    ],
    [
      "Backend",
      "Terra High"
    ],
    [
      "Frontend",
      "Sonnet High"
    ],
    [
      "Escala",
      "DeepSeek High"
    ],
    [
      "Auxiliares",
      "Haiku / Luna Medium"
    ],
    [
      "Revisão independente",
      "Sol High"
    ],
    [
      "Validação",
      "CI/CD: testes, lint e build"
    ]
  ],
  "harnesses": [
    [
      "Codex",
      "Terra High",
      "Sol Medium/High",
      "Luna Medium"
    ],
    [
      "Claude Code",
      "Sonnet High",
      "Opus Medium/High",
      "Haiku Medium"
    ],
    [
      "OpenCode Go",
      "DeepSeek High",
      "DeepSeek Max",
      "DeepSeek none"
    ],
    [
      "Cursor",
      "Sonnet High ou Terra High",
      "Sol / Opus Medium",
      "Haiku Medium"
    ],
    [
      "Google Antigravity",
      "Hydrogen High",
      "Hydrogen XHigh",
      "Flash disponível"
    ]
  ],
  "distribution": {
    "models": [
      [
        "Terra",
        35
      ],
      [
        "DeepSeek",
        25
      ],
      [
        "Sol",
        15
      ],
      [
        "Opus",
        10
      ],
      [
        "Sonnet",
        10
      ],
      [
        "Demais",
        5
      ]
    ],
    "efforts": [
      [
        "Low",
        5
      ],
      [
        "Medium",
        50
      ],
      [
        "High",
        40
      ],
      [
        "XHigh",
        4
      ],
      [
        "Max",
        1
      ]
    ]
  }
};
if (typeof module !== 'undefined' && module.exports) module.exports = NOVEMBER_2026_DATA;
if (typeof window !== 'undefined') window.NOVEMBER_2026_DATA = NOVEMBER_2026_DATA;
