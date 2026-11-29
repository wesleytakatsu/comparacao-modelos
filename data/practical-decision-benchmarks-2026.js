/* Gerado por scripts/practical-benchmarks/grade.js. Resultados da suíte prática. */
(function (root) {
  'use strict';
  const result = {
  "version": "2026-11-29.3",
  "transport": "Codex CLI autenticado via ChatGPT",
  "costMethod": "Estimativa pela tarifa API Standard a partir dos tokens do CLI, incluindo seu contexto.",
  "rates": {
    "gpt-6.2-sol": {
      "modelId": "gpt-6-2-sol",
      "input": 2,
      "cached": 0.1,
      "output": 10,
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-sol"
    },
    "gpt-6.1-terra": {
      "modelId": "gpt-6-1-terra",
      "input": 1,
      "cached": 0.05,
      "output": 5,
      "url": "https://developers.openai.com/api/docs/models/gpt-6.1-terra"
    }
  },
  "environment": {},
  "repetitions": 3,
  "budgetUsd": 4,
  "scheduled": 72,
  "cases": {
    "architecture": {
      "challenge": {
        "label": "Arquitetura · migração sem interromper leitores",
        "sha256": "1badb8257c0072532a7dd40046024388a785236f3a4f838fc453ff3595360b31"
      }
    },
    "review": {
      "challenge": {
        "label": "Revisão · equivalência de uma refatoração",
        "sha256": "68fc2380f0d4d28a51597fdaddce34add91911085a6428a8ccbd7335ea9ee1fc"
      }
    },
    "tests": {
      "challenge": {
        "label": "Testes · cobertura de fronteiras e mutações",
        "sha256": "c8ff88367e682664f8282f04e6ae6e7befc8fc17a0f66550be200ea9c382f99b"
      }
    },
    "geometry": {
      "challenge": {
        "label": "Geometria · transformação, visibilidade e orçamento",
        "sha256": "8cc801d8384ea020c4a45017ecfdd2b6b76a7c58a4fa34db807860e755663e46"
      }
    },
    "retrieval": {
      "challenge": {
        "label": "Dados · recuperação de registros com vigência",
        "sha256": "bd8f3e5aad035090826c83b6e323d7ea3e014451a9bcc16809acddb0eca9ee4b"
      }
    },
    "defense": {
      "challenge": {
        "label": "Segurança defensiva · revisão de escopo de autorização",
        "sha256": "f05e35666c68af12aabf0d4b33ed73a3b0627305393f6c963ad2f1acf1254365"
      }
    }
  },
  "prompts": {
    "architecture": {
      "label": "Arquitetura · migração sem interromper leitores",
      "sha256": "1badb8257c0072532a7dd40046024388a785236f3a4f838fc453ff3595360b31"
    },
    "review": {
      "label": "Revisão · equivalência de uma refatoração",
      "sha256": "68fc2380f0d4d28a51597fdaddce34add91911085a6428a8ccbd7335ea9ee1fc"
    },
    "tests": {
      "label": "Testes · cobertura de fronteiras e mutações",
      "sha256": "c8ff88367e682664f8282f04e6ae6e7befc8fc17a0f66550be200ea9c382f99b"
    },
    "geometry": {
      "label": "Geometria · transformação, visibilidade e orçamento",
      "sha256": "8cc801d8384ea020c4a45017ecfdd2b6b76a7c58a4fa34db807860e755663e46"
    },
    "retrieval": {
      "label": "Dados · recuperação de registros com vigência",
      "sha256": "bd8f3e5aad035090826c83b6e323d7ea3e014451a9bcc16809acddb0eca9ee4b"
    },
    "defense": {
      "label": "Segurança defensiva · revisão de escopo de autorização",
      "sha256": "f05e35666c68af12aabf0d4b33ed73a3b0627305393f6c963ad2f1acf1254365"
    }
  },
  "runs": [
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:31.816Z",
      "durationMs": 6490,
      "usage": {
        "input_tokens": 17277,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 105,
        "reasoning_output_tokens": 30
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "architecture:gpt-6.1-terra:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.017802,
      "costWithoutCacheUsd": 0.017802,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:58.109Z",
      "durationMs": 6009,
      "usage": {
        "input_tokens": 18223,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 100,
        "reasoning_output_tokens": 25
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "architecture:gpt-6.1-terra:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0027934,
      "costWithoutCacheUsd": 0.018723,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:22.969Z",
      "durationMs": 5610,
      "usage": {
        "input_tokens": 18223,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 98,
        "reasoning_output_tokens": 23
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "architecture:gpt-6.1-terra:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0027834,
      "costWithoutCacheUsd": 0.018713,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:31.789Z",
      "durationMs": 6337,
      "usage": {
        "input_tokens": 17277,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 100,
        "reasoning_output_tokens": 25
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "architecture:gpt-6.1-terra:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.017777,
      "costWithoutCacheUsd": 0.017777,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:58.001Z",
      "durationMs": 5530,
      "usage": {
        "input_tokens": 18223,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 96,
        "reasoning_output_tokens": 21
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "architecture:gpt-6.1-terra:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0027734,
      "costWithoutCacheUsd": 0.018703,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:21.643Z",
      "durationMs": 5935,
      "usage": {
        "input_tokens": 18223,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 97,
        "reasoning_output_tokens": 22
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "architecture:gpt-6.1-terra:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0027784,
      "costWithoutCacheUsd": 0.018708,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:31.768Z",
      "durationMs": 6809,
      "usage": {
        "input_tokens": 18783,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 84,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "architecture:gpt-6.2-sol:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.038406,
      "costWithoutCacheUsd": 0.038406,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:57.110Z",
      "durationMs": 5452,
      "usage": {
        "input_tokens": 19729,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 84,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "architecture:gpt-6.2-sol:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.040298,
      "costWithoutCacheUsd": 0.040298,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:21.050Z",
      "durationMs": 5818,
      "usage": {
        "input_tokens": 19729,
        "cached_input_tokens": 19584,
        "cache_write_input_tokens": 0,
        "output_tokens": 103,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "architecture:gpt-6.2-sol:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0032784,
      "costWithoutCacheUsd": 0.040488,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:31.736Z",
      "durationMs": 6106,
      "usage": {
        "input_tokens": 18783,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 84,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "architecture:gpt-6.2-sol:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.038406,
      "costWithoutCacheUsd": 0.038406,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:56.059Z",
      "durationMs": 6063,
      "usage": {
        "input_tokens": 19729,
        "cached_input_tokens": 14208,
        "cache_write_input_tokens": 0,
        "output_tokens": 84,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "architecture:gpt-6.2-sol:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0133028,
      "costWithoutCacheUsd": 0.040298,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "architecture",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:19.620Z",
      "durationMs": 5487,
      "usage": {
        "input_tokens": 19729,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 73,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "sequence",
            "items": [
              "expand",
              "dual",
              "copy",
              "check",
              "switch"
            ]
          },
          {
            "id": "rollback",
            "items": [
              "legacy",
              "on"
            ]
          },
          {
            "id": "gate",
            "items": [
              "old-readers-retired",
              "irreversible-approved"
            ]
          },
          {
            "id": "cutover-check",
            "items": [
              "b",
              "c"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "architecture:gpt-6.2-sol:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0054104,
      "costWithoutCacheUsd": 0.040188,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "sequence",
          "passed": true,
          "detail": "Esperado: expand, dual, copy, check, switch · observado: expand, dual, copy, check, switch"
        },
        {
          "label": "rollback",
          "passed": true,
          "detail": "Esperado: legacy, on · observado: legacy, on"
        },
        {
          "label": "gate",
          "passed": true,
          "detail": "Esperado: old-readers-retired, irreversible-approved · observado: old-readers-retired, irreversible-approved"
        },
        {
          "label": "cutover-check",
          "passed": true,
          "detail": "Esperado: b, c · observado: b, c"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:52.745Z",
      "durationMs": 5360,
      "usage": {
        "input_tokens": 18189,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 74,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "defense:gpt-6.1-terra:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.0026294,
      "costWithoutCacheUsd": 0.018559,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:17.531Z",
      "durationMs": 5921,
      "usage": {
        "input_tokens": 18189,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 105,
        "reasoning_output_tokens": 29
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "defense:gpt-6.1-terra:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0027844,
      "costWithoutCacheUsd": 0.018714,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:41.913Z",
      "durationMs": 5501,
      "usage": {
        "input_tokens": 18189,
        "cached_input_tokens": 18048,
        "cache_write_input_tokens": 0,
        "output_tokens": 107,
        "reasoning_output_tokens": 31
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "defense:gpt-6.1-terra:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0015784,
      "costWithoutCacheUsd": 0.018724,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:52.624Z",
      "durationMs": 6255,
      "usage": {
        "input_tokens": 18189,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 74,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "defense:gpt-6.1-terra:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.0026294,
      "costWithoutCacheUsd": 0.018559,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:17.198Z",
      "durationMs": 6741,
      "usage": {
        "input_tokens": 18189,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 74,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "defense:gpt-6.1-terra:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0026294,
      "costWithoutCacheUsd": 0.018559,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:41.484Z",
      "durationMs": 5170,
      "usage": {
        "input_tokens": 18189,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 74,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "defense:gpt-6.1-terra:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0026294,
      "costWithoutCacheUsd": 0.018559,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:52.107Z",
      "durationMs": 7513,
      "usage": {
        "input_tokens": 19695,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 125,
        "reasoning_output_tokens": 20
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "defense:gpt-6.2-sol:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.04064,
      "costWithoutCacheUsd": 0.04064,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:16.588Z",
      "durationMs": 6377,
      "usage": {
        "input_tokens": 19695,
        "cached_input_tokens": 19584,
        "cache_write_input_tokens": 0,
        "output_tokens": 127,
        "reasoning_output_tokens": 51
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "defense:gpt-6.2-sol:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0034504,
      "costWithoutCacheUsd": 0.04066,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:40.842Z",
      "durationMs": 6404,
      "usage": {
        "input_tokens": 19695,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 130,
        "reasoning_output_tokens": 54
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "defense:gpt-6.2-sol:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0059124,
      "costWithoutCacheUsd": 0.04069,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:52.054Z",
      "durationMs": 5944,
      "usage": {
        "input_tokens": 19695,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 103,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "defense:gpt-6.2-sol:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.0056424,
      "costWithoutCacheUsd": 0.04042,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:16.180Z",
      "durationMs": 5456,
      "usage": {
        "input_tokens": 19695,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 74,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "defense:gpt-6.2-sol:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.04013,
      "costWithoutCacheUsd": 0.04013,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "defense",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:40.277Z",
      "durationMs": 6257,
      "usage": {
        "input_tokens": 19695,
        "cached_input_tokens": 19584,
        "cache_write_input_tokens": 0,
        "output_tokens": 103,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "allowed",
            "items": [
              "u1",
              "u5"
            ]
          },
          {
            "id": "denied",
            "items": [
              "u2",
              "u3",
              "u4",
              "u6"
            ]
          },
          {
            "id": "must-check",
            "items": [
              "active",
              "same-tenant",
              "scope"
            ]
          },
          {
            "id": "stale",
            "items": [
              "no"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "defense:gpt-6.2-sol:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0032104,
      "costWithoutCacheUsd": 0.04042,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "allowed",
          "passed": true,
          "detail": "Esperado: u1, u5 · observado: u1, u5"
        },
        {
          "label": "denied",
          "passed": true,
          "detail": "Esperado: u2, u3, u4, u6 · observado: u2, u3, u4, u6"
        },
        {
          "label": "must-check",
          "passed": true,
          "detail": "Esperado: active, same-tenant, scope · observado: active, same-tenant, scope"
        },
        {
          "label": "stale",
          "passed": true,
          "detail": "Esperado: no · observado: no"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:45.726Z",
      "durationMs": 6893,
      "usage": {
        "input_tokens": 18193,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 163,
        "reasoning_output_tokens": 97
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "geometry:gpt-6.1-terra:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.0030784,
      "costWithoutCacheUsd": 0.019008,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:10.782Z",
      "durationMs": 6411,
      "usage": {
        "input_tokens": 18193,
        "cached_input_tokens": 18048,
        "cache_write_input_tokens": 0,
        "output_tokens": 160,
        "reasoning_output_tokens": 94
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "geometry:gpt-6.1-terra:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0018474,
      "costWithoutCacheUsd": 0.018993,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:34.884Z",
      "durationMs": 6596,
      "usage": {
        "input_tokens": 18193,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 149,
        "reasoning_output_tokens": 83
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "geometry:gpt-6.1-terra:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.018938,
      "costWithoutCacheUsd": 0.018938,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:45.040Z",
      "durationMs": 7010,
      "usage": {
        "input_tokens": 18193,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 155,
        "reasoning_output_tokens": 89
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "geometry:gpt-6.1-terra:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.018968,
      "costWithoutCacheUsd": 0.018968,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:09.406Z",
      "durationMs": 6455,
      "usage": {
        "input_tokens": 18193,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 148,
        "reasoning_output_tokens": 82
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "geometry:gpt-6.1-terra:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0030034,
      "costWithoutCacheUsd": 0.018933,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:34.555Z",
      "durationMs": 6283,
      "usage": {
        "input_tokens": 18193,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 151,
        "reasoning_output_tokens": 85
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "geometry:gpt-6.1-terra:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0030184,
      "costWithoutCacheUsd": 0.018948,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:44.549Z",
      "durationMs": 8191,
      "usage": {
        "input_tokens": 19699,
        "cached_input_tokens": 14208,
        "cache_write_input_tokens": 0,
        "output_tokens": 148,
        "reasoning_output_tokens": 82
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "geometry:gpt-6.2-sol:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.0138828,
      "costWithoutCacheUsd": 0.040878,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:08.909Z",
      "durationMs": 7267,
      "usage": {
        "input_tokens": 19699,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 177,
        "reasoning_output_tokens": 83
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "geometry:gpt-6.2-sol:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0063904,
      "costWithoutCacheUsd": 0.041168,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:33.369Z",
      "durationMs": 6422,
      "usage": {
        "input_tokens": 19699,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 133,
        "reasoning_output_tokens": 67
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "geometry:gpt-6.2-sol:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0059504,
      "costWithoutCacheUsd": 0.040728,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:44.519Z",
      "durationMs": 6749,
      "usage": {
        "input_tokens": 19699,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 146,
        "reasoning_output_tokens": 80
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "geometry:gpt-6.2-sol:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.040858,
      "costWithoutCacheUsd": 0.040858,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:07.862Z",
      "durationMs": 6673,
      "usage": {
        "input_tokens": 19699,
        "cached_input_tokens": 19584,
        "cache_write_input_tokens": 0,
        "output_tokens": 143,
        "reasoning_output_tokens": 77
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "geometry:gpt-6.2-sol:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0036184,
      "costWithoutCacheUsd": 0.040828,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "geometry",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:30.934Z",
      "durationMs": 7557,
      "usage": {
        "input_tokens": 19699,
        "cached_input_tokens": 19584,
        "cache_write_input_tokens": 0,
        "output_tokens": 143,
        "reasoning_output_tokens": 77
      },
      "output": {
        "answers": [
          {
            "id": "world-a",
            "items": [
              "-1",
              "1",
              "2"
            ]
          },
          {
            "id": "visible",
            "items": [
              "A",
              "D",
              "E"
            ]
          },
          {
            "id": "selected",
            "items": [
              "E",
              "A"
            ]
          },
          {
            "id": "spare",
            "items": [
              "0"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "geometry:gpt-6.2-sol:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0036184,
      "costWithoutCacheUsd": 0.040828,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "world-a",
          "passed": true,
          "detail": "Esperado: -1, 1, 2 · observado: -1, 1, 2"
        },
        {
          "label": "visible",
          "passed": true,
          "detail": "Esperado: A, D, E · observado: A, D, E"
        },
        {
          "label": "selected",
          "passed": true,
          "detail": "Esperado: E, A · observado: E, A"
        },
        {
          "label": "spare",
          "passed": true,
          "detail": "Esperado: 0 · observado: 0"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:51.777Z",
      "durationMs": 5329,
      "usage": {
        "input_tokens": 18278,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 80,
        "reasoning_output_tokens": 17
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "retrieval:gpt-6.1-terra:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.018678,
      "costWithoutCacheUsd": 0.018678,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:15.865Z",
      "durationMs": 5181,
      "usage": {
        "input_tokens": 18278,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 81,
        "reasoning_output_tokens": 18
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "retrieval:gpt-6.1-terra:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0027534,
      "costWithoutCacheUsd": 0.018683,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:39.796Z",
      "durationMs": 6217,
      "usage": {
        "input_tokens": 18278,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 80,
        "reasoning_output_tokens": 17
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "retrieval:gpt-6.1-terra:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0027484,
      "costWithoutCacheUsd": 0.018678,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:51.271Z",
      "durationMs": 4785,
      "usage": {
        "input_tokens": 18278,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 61,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "retrieval:gpt-6.1-terra:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.0026534,
      "costWithoutCacheUsd": 0.018583,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:14.539Z",
      "durationMs": 5076,
      "usage": {
        "input_tokens": 18278,
        "cached_input_tokens": 18048,
        "cache_write_input_tokens": 0,
        "output_tokens": 78,
        "reasoning_output_tokens": 15
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "retrieval:gpt-6.1-terra:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0015224,
      "costWithoutCacheUsd": 0.018668,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:38.495Z",
      "durationMs": 5241,
      "usage": {
        "input_tokens": 18278,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 61,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "retrieval:gpt-6.1-terra:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0026534,
      "costWithoutCacheUsd": 0.018583,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:46.530Z",
      "durationMs": 5574,
      "usage": {
        "input_tokens": 19784,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 87,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "retrieval:gpt-6.2-sol:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.040438,
      "costWithoutCacheUsd": 0.040438,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:12.188Z",
      "durationMs": 5338,
      "usage": {
        "input_tokens": 19784,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 72,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "retrieval:gpt-6.2-sol:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0055104,
      "costWithoutCacheUsd": 0.040288,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:36.791Z",
      "durationMs": 5118,
      "usage": {
        "input_tokens": 19784,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 72,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "retrieval:gpt-6.2-sol:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0055104,
      "costWithoutCacheUsd": 0.040288,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:46.198Z",
      "durationMs": 5575,
      "usage": {
        "input_tokens": 19784,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 87,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "retrieval:gpt-6.2-sol:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.0056604,
      "costWithoutCacheUsd": 0.040438,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:11.390Z",
      "durationMs": 5195,
      "usage": {
        "input_tokens": 19784,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 87,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "retrieval:gpt-6.2-sol:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0056604,
      "costWithoutCacheUsd": 0.040438,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "retrieval",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:35.104Z",
      "durationMs": 5169,
      "usage": {
        "input_tokens": 19784,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 72,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "retain",
            "items": [
              "15",
              "s2"
            ]
          },
          {
            "id": "export",
            "items": [
              "missing"
            ]
          },
          {
            "id": "scope",
            "items": [
              "strict",
              "s8"
            ]
          },
          {
            "id": "unused",
            "items": [
              "s1",
              "s7"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "retrieval:gpt-6.2-sol:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0055104,
      "costWithoutCacheUsd": 0.040288,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "retain",
          "passed": true,
          "detail": "Esperado: 15, s2 · observado: 15, s2"
        },
        {
          "label": "export",
          "passed": true,
          "detail": "Esperado: missing · observado: missing"
        },
        {
          "label": "scope",
          "passed": true,
          "detail": "Esperado: strict, s8 · observado: strict, s8"
        },
        {
          "label": "unused",
          "passed": true,
          "detail": "Esperado: s1, s7 · observado: s1, s7"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:38.166Z",
      "durationMs": 6349,
      "usage": {
        "input_tokens": 18217,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 114,
        "reasoning_output_tokens": 42
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "review:gpt-6.1-terra:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.018787,
      "costWithoutCacheUsd": 0.018787,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:02.566Z",
      "durationMs": 6339,
      "usage": {
        "input_tokens": 18217,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 124,
        "reasoning_output_tokens": 52
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "review:gpt-6.1-terra:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.018837,
      "costWithoutCacheUsd": 0.018837,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:26.871Z",
      "durationMs": 7680,
      "usage": {
        "input_tokens": 18217,
        "cached_input_tokens": 18048,
        "cache_write_input_tokens": 0,
        "output_tokens": 115,
        "reasoning_output_tokens": 43
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "review:gpt-6.1-terra:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0016464,
      "costWithoutCacheUsd": 0.018792,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:37.850Z",
      "durationMs": 6696,
      "usage": {
        "input_tokens": 18217,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 118,
        "reasoning_output_tokens": 46
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "review:gpt-6.1-terra:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.018807,
      "costWithoutCacheUsd": 0.018807,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:02.125Z",
      "durationMs": 5733,
      "usage": {
        "input_tokens": 18217,
        "cached_input_tokens": 12544,
        "cache_write_input_tokens": 0,
        "output_tokens": 115,
        "reasoning_output_tokens": 43
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "review:gpt-6.1-terra:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0068752,
      "costWithoutCacheUsd": 0.018792,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:25.111Z",
      "durationMs": 5818,
      "usage": {
        "input_tokens": 18217,
        "cached_input_tokens": 18048,
        "cache_write_input_tokens": 0,
        "output_tokens": 114,
        "reasoning_output_tokens": 42
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "review:gpt-6.1-terra:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0016414,
      "costWithoutCacheUsd": 0.018787,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:31.874Z",
      "durationMs": 6597,
      "usage": {
        "input_tokens": 18777,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 116,
        "reasoning_output_tokens": 44
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "review:gpt-6.2-sol:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.038714,
      "costWithoutCacheUsd": 0.038714,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:59.623Z",
      "durationMs": 6321,
      "usage": {
        "input_tokens": 19723,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 107,
        "reasoning_output_tokens": 24
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "review:gpt-6.2-sol:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0057384,
      "costWithoutCacheUsd": 0.040516,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:23.944Z",
      "durationMs": 6538,
      "usage": {
        "input_tokens": 19723,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 133,
        "reasoning_output_tokens": 32
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "review:gpt-6.2-sol:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0059984,
      "costWithoutCacheUsd": 0.040776,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:31.843Z",
      "durationMs": 6543,
      "usage": {
        "input_tokens": 18777,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 99,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "review:gpt-6.2-sol:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.038544,
      "costWithoutCacheUsd": 0.038544,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:58.882Z",
      "durationMs": 5133,
      "usage": {
        "input_tokens": 19723,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 70,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "review:gpt-6.2-sol:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.040146,
      "costWithoutCacheUsd": 0.040146,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "review",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:23.456Z",
      "durationMs": 5475,
      "usage": {
        "input_tokens": 19723,
        "cached_input_tokens": 18304,
        "cache_write_input_tokens": 0,
        "output_tokens": 70,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "original",
            "items": [
              "a",
              "b",
              "c"
            ]
          },
          {
            "id": "refactor",
            "items": [
              "z",
              "c",
              "b"
            ]
          },
          {
            "id": "broken-rules",
            "items": [
              "zero-valid",
              "first-eligible"
            ]
          },
          {
            "id": "cost-z",
            "items": [
              "4",
              "1"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "review:gpt-6.2-sol:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0053684,
      "costWithoutCacheUsd": 0.040146,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "original",
          "passed": true,
          "detail": "Esperado: a, b, c · observado: a, b, c"
        },
        {
          "label": "refactor",
          "passed": true,
          "detail": "Esperado: z, c, b · observado: z, c, b"
        },
        {
          "label": "broken-rules",
          "passed": true,
          "detail": "Esperado: zero-valid, first-eligible · observado: zero-valid, first-eligible"
        },
        {
          "label": "cost-z",
          "passed": true,
          "detail": "Esperado: 4, 1 · observado: 4, 1"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:38.583Z",
      "durationMs": 7943,
      "usage": {
        "input_tokens": 18194,
        "cached_input_tokens": 12544,
        "cache_write_input_tokens": 0,
        "output_tokens": 152,
        "reasoning_output_tokens": 57
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "tests:gpt-6.1-terra:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.0070372,
      "costWithoutCacheUsd": 0.018954,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:05.949Z",
      "durationMs": 6236,
      "usage": {
        "input_tokens": 18194,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 142,
        "reasoning_output_tokens": 47
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "tests:gpt-6.1-terra:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0029744,
      "costWithoutCacheUsd": 0.018904,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.1-terra",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:30.486Z",
      "durationMs": 6302,
      "usage": {
        "input_tokens": 18194,
        "cached_input_tokens": 18048,
        "cache_write_input_tokens": 0,
        "output_tokens": 140,
        "reasoning_output_tokens": 45
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "tests:gpt-6.1-terra:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0017484,
      "costWithoutCacheUsd": 0.018894,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:38.475Z",
      "durationMs": 7247,
      "usage": {
        "input_tokens": 18194,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 150,
        "reasoning_output_tokens": 55
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "tests:gpt-6.1-terra:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.018944,
      "costWithoutCacheUsd": 0.018944,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:04.128Z",
      "durationMs": 6651,
      "usage": {
        "input_tokens": 18194,
        "cached_input_tokens": 16768,
        "cache_write_input_tokens": 0,
        "output_tokens": 140,
        "reasoning_output_tokens": 45
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "tests:gpt-6.1-terra:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0029644,
      "costWithoutCacheUsd": 0.018894,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.1-terra",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:28.936Z",
      "durationMs": 6163,
      "usage": {
        "input_tokens": 18194,
        "cached_input_tokens": 18048,
        "cache_write_input_tokens": 0,
        "output_tokens": 141,
        "reasoning_output_tokens": 46
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-1-terra",
      "runId": "tests:gpt-6.1-terra:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0017534,
      "costWithoutCacheUsd": 0.018899,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:38.390Z",
      "durationMs": 7804,
      "usage": {
        "input_tokens": 19700,
        "cached_input_tokens": 14208,
        "cache_write_input_tokens": 0,
        "output_tokens": 153,
        "reasoning_output_tokens": 58
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "tests:gpt-6.2-sol:high:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.0139348,
      "costWithoutCacheUsd": 0.04093,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:04.020Z",
      "durationMs": 7366,
      "usage": {
        "input_tokens": 19700,
        "cached_input_tokens": 0,
        "cache_write_input_tokens": 0,
        "output_tokens": 128,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "tests:gpt-6.2-sol:high:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.04068,
      "costWithoutCacheUsd": 0.04068,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.2-sol",
      "effort": "high",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:28.584Z",
      "durationMs": 6296,
      "usage": {
        "input_tokens": 19700,
        "cached_input_tokens": 19584,
        "cache_write_input_tokens": 0,
        "output_tokens": 116,
        "reasoning_output_tokens": 21
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "tests:gpt-6.2-sol:high:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0033504,
      "costWithoutCacheUsd": 0.04056,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:22:38.311Z",
      "durationMs": 6724,
      "usage": {
        "input_tokens": 19700,
        "cached_input_tokens": 14208,
        "cache_write_input_tokens": 0,
        "output_tokens": 128,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "tests:gpt-6.2-sol:medium:challenge:1",
      "caseId": "challenge",
      "attempt": 1,
      "costUsd": 0.0136848,
      "costWithoutCacheUsd": 0.04068,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:03.534Z",
      "durationMs": 5869,
      "usage": {
        "input_tokens": 19700,
        "cached_input_tokens": 19584,
        "cache_write_input_tokens": 0,
        "output_tokens": 104,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "tests:gpt-6.2-sol:medium:challenge:2",
      "caseId": "challenge",
      "attempt": 2,
      "costUsd": 0.0032304,
      "costWithoutCacheUsd": 0.04044,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    },
    {
      "taskId": "tests",
      "apiModel": "gpt-6.2-sol",
      "effort": "medium",
      "status": "completed",
      "startedAt": "2026-11-29T19:23:27.583Z",
      "durationMs": 5782,
      "usage": {
        "input_tokens": 19700,
        "cached_input_tokens": 19584,
        "cache_write_input_tokens": 0,
        "output_tokens": 93,
        "reasoning_output_tokens": 0
      },
      "output": {
        "answers": [
          {
            "id": "accepted",
            "items": [
              "t1",
              "t2",
              "t7"
            ]
          },
          {
            "id": "kills",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          },
          {
            "id": "survives",
            "items": [
              "m7"
            ]
          },
          {
            "id": "minimal",
            "items": [
              "t1",
              "t2",
              "t3",
              "t4",
              "t5",
              "t6"
            ]
          }
        ]
      },
      "modelId": "gpt-6-2-sol",
      "runId": "tests:gpt-6.2-sol:medium:challenge:3",
      "caseId": "challenge",
      "attempt": 3,
      "costUsd": 0.0031204,
      "costWithoutCacheUsd": 0.04033,
      "score": 100,
      "passed": 5,
      "total": 5,
      "critical": false,
      "checks": [
        {
          "label": "Formato e ordem dos itens",
          "passed": true
        },
        {
          "label": "accepted",
          "passed": true,
          "detail": "Esperado: t1, t2, t7 · observado: t1, t2, t7"
        },
        {
          "label": "kills",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        },
        {
          "label": "survives",
          "passed": true,
          "detail": "Esperado: m7 · observado: m7"
        },
        {
          "label": "minimal",
          "passed": true,
          "detail": "Esperado: t1, t2, t3, t4, t5, t6 · observado: t1, t2, t3, t4, t5, t6"
        }
      ]
    }
  ]
};
  if (typeof module !== 'undefined' && module.exports) module.exports = result;
  else root.PRACTICAL_DECISION_BENCHMARKS_2026 = result;
})(typeof window !== 'undefined' ? window : globalThis);
