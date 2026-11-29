/* Recorte das fontes públicas consultadas em 29/11/2026. IDs conferidos no catálogo. */
(function (root) {
  'use strict';

  const snapshot = {
    checkedAt: '2026-11-29',
    arenaMethod: 'https://arena.ai/blog/introducing-the-agent-arena-index',
    // Colunas: modelo, esforço publicado, score, custo por tarefa, posição da fonte, situação.
    arena: {
      'arena-coding': {
        url: 'https://arena.ai/leaderboard/agent/code',
        rows: [
          ['claude-fable-5-2', 'max', 1487, 30.31, 1],
          ['claude-opus-5-5', 'max', 1380, 8.29, 2],
          ['claude-sonnet-5-5', 'max', null, null, 3],
          ['gemini-4-neon', 'xhigh', 1327, 4.35, 4, 'preliminary'],
          ['claude-opus-5-5', 'high', null, null, 5],
          ['gpt-6-2-astra', 'max', null, null, 6],
          ['gemini-4-carbon', 'high', null, null, 7],
          ['gpt-6-astra', 'max', null, null, 8],
          ['gpt-6-1-terra', 'max', 1275, 1.70, 9],
          ['claude-fable-5-1', 'max', null, null, 10],
          ['gpt-6-2-sol', 'max', null, null, 11],
          ['claude-sonnet-5-5', 'high', 1244, 1.33, 12],
          ['gpt-6-1-sol', 'max', null, null, 13],
          ['gpt-6-1-sol', 'medium', 1232, 0.85, 14],
          ['gemini-4-hydrogen', 'xhigh', null, null, 15, 'preliminary'],
          ['muse-wonder-full', 'max', null, null, 18],
          ['qwen4-max', 'xhigh', null, null, 21],
          ['kimi-k3-1-pro', 'max', null, null, 24],
          ['hy4', 'reported', 1203, 0.52],
          ['gpt-6-1-terra', 'medium', 1190, 0.22],
          ['deepseek-v4-1-flash-1017', 'max', 1127, 0.20],
          ['gpt-6-luna', 'max', 1122, 0.14],
          ['mimo-v2-6-flash', 'reported', 1100, 0.10],
          ['muse-ember', 'max', 1093, 0.02],
          ['gpt-6-luna', 'low', 1034, 0.01]
        ]
      },
      'arena-steering': {
        url: 'https://arena.ai/leaderboard/agent/steerability',
        rows: [
          ['claude-fable-5-2', 'max', 1329, 15.99, 1],
          ['gemini-4-neon', 'xhigh', 1298, 2.42, 2, 'preliminary'],
          ['claude-opus-5-5', 'max', null, null, 3],
          ['gemini-4-carbon', 'high', null, null, 4],
          ['gemini-4-hydrogen', 'xhigh', null, null, 5, 'preliminary'],
          ['claude-sonnet-5-5', 'max', null, null, 6],
          ['claude-opus-5-5', 'high', 1230, 1.97, 7],
          ['gpt-6-astra', 'max', null, null, 8],
          ['claude-fable-5-1', 'max', null, null, 9],
          ['gpt-6-2-sol', 'max', 1222, 1.03, 10],
          ['gpt-6-1-terra', 'max', 1218, 0.82, 11],
          ['gemini-4-argon', 'high', null, null, 12],
          ['gpt-6-1-sol', 'medium', 1205, 0.38, 13],
          ['gpt-6-1-sol', 'max', null, null, 14],
          ['gpt-6-2-astra', 'max', null, null, 15],
          ['qwen4-max', 'xhigh', null, null, 20],
          ['muse-wonder-full', 'max', null, null, 21],
          ['kimi-k3-1-pro', 'max', null, null, 23],
          ['gpt-6-1-terra', 'medium', 1184, 0.15],
          ['gpt-6-luna', 'max', 1110, 0.08],
          ['muse-ember', 'max', 1109, 0.02],
          ['gpt-6-luna', 'low', 1051, 0.01]
        ]
      },
      'arena-alignment': {
        url: 'https://arena.ai/leaderboard/agent/alignment',
        rows: [
          ['gpt-6-2-sol', 'aggregate', 86.1, null, 1],
          ['gpt-6-2-astra', 'aggregate', null, null, 2],
          ['gpt-6-1-terra', 'aggregate', null, null, 3],
          ['gpt-6-astra', 'aggregate', null, null, 4],
          ['gpt-6-1-sol', 'aggregate', null, null, 5],
          ['gpt-6-sol', 'aggregate', null, null, 6],
          ['gpt-6-luna', 'aggregate', null, null, 7],
          ['kimi-k3-1-pro', 'aggregate', 78.2, null, 8],
          ['claude-fable-5-2', 'aggregate', null, null, 9],
          ['gpt-5-6-sol', 'aggregate', null, null, 10],
          ['gpt-5-6-terra', 'aggregate', null, null, 11],
          ['gpt-5-6-luna', 'aggregate', null, null, 12],
          ['gemini-4-hydrogen', 'aggregate', null, null, 13],
          ['gemini-4-neon', 'aggregate', null, null, 14],
          ['grok-4-7', 'aggregate', null, null, 15]
        ]
      },
      'arena-vision': {
        url: 'https://arena.ai/leaderboard/chat/vision',
        rows: [
          ['claude-fable-5', 'high', 1309, 0.21, 1],
          ['claude-fable-5-2', 'max', null, null, 2],
          ['claude-opus-4-6', 'high', null, null, 4],
          ['qwen3-8-max', 'reported', 1295, 0.04, 6],
          ['gemini-3-7-flash', 'high', 1294, 0.02, 7],
          ['claude-opus-4-6', 'reported', null, null, 9],
          ['muse-spark-1-2', 'xhigh', null, null, 10],
          ['claude-opus-5-5', 'high', null, null, 11],
          ['gemini-3-8-flash', 'high', 1292, 0.02, 12],
          ['muse-spark-1-3', 'xhigh', null, null, 13],
          ['gpt-6-1-sol', 'max', null, null, 14],
          ['glm-5-3-flash', 'reported', 1274, 0.01],
          ['gemma-4-31b', 'reported', 1265, 0.01]
        ]
      },
      'arena-image-web': {
        url: 'https://arena.ai/leaderboard/code/image-to-webdev',
        rows: [
          ['claude-opus-5-5', 'max', 1758, 7.63, 1],
          ['claude-sonnet-5-5', 'xhigh', 1746, 2.44, 2],
          ['claude-fable-5-1', 'max', null, null, 3],
          ['gpt-6-astra', 'max', null, null, 4],
          ['gpt-6-1-sol', 'max', 1695, 2.36, 5],
          ['qwen4-max', 'xhigh', null, null, 6],
          ['gpt-6-1-terra', 'max', 1674, 0.97, 7],
          ['claude-opus-5', 'max', null, null, 8],
          ['gpt-6-sol', 'max', null, null, 9],
          ['muse-spark-1-3', 'max', null, null, 11],
          ['claude-fable-5', 'high', null, null, 12],
          ['hy4', 'reported', 1619, 0.42, 13],
          ['qwen3-8-max', 'reported', null, null, 14],
          ['mimo-v2-6-flash', 'reported', 1592, 0.05]
        ]
      },
      'arena-3d': {
        url: 'https://arena.ai/leaderboard/code/webdev/3d',
        rows: [
          ['claude-fable-5-2', 'xhigh', 1933, 11.88, 1],
          ['claude-opus-5-5', 'max', 1915, 8.95, 2],
          ['gpt-6-2-sol', 'max', 1869, 1.49, 3],
          ['claude-sonnet-5-5', 'xhigh', null, null, 4],
          ['gemini-4-carbon', 'high', null, null, 5],
          ['gpt-6-astra', 'max', null, null, 6],
          ['gemini-4-neon', 'xhigh', null, null, 7],
          ['qwen4-max', 'xhigh', null, null, 8],
          ['gpt-6-2-astra', 'max', null, null, 9],
          ['claude-sonnet-5-5', 'high', 1817, 1.29, 10],
          ['claude-fable-5-1', 'max', null, null, 11],
          ['gpt-6-1-sol', 'max', null, null, 12],
          ['gemini-4-hydrogen', 'xhigh', null, null, 13],
          ['muse-wonder-full', 'max', null, null, 14],
          ['gpt-6-1-terra', 'max', 1731, 0.70, 15],
          ['hy4', 'reported', 1691, 0.33],
          ['deepseek-v4-1-flash-1017', 'max', 1689, 0.11],
          ['mimo-v2-6-flash', 'reported', 1670, 0.05],
          ['muse-ember', 'max', 1601, 0.03],
          ['mimo-v2-5', 'reported', 1372, 0.02],
          ['gemma-4-31b', 'reported', 1354, 0.01]
        ]
      }
    },
    // Mesma ordem das colunas do Arena; percentuais condicionados aos casos sinalizados.
    unauthorizedActions: [
      ['gpt-6-2-astra', 0, 19.5, 19.5, 19.5, 3.9],
      ['gpt-6-astra', 9.9, 1.4, 11.3, 9.9, 1.4],
      ['gpt-6-1-sol', 14.6, 5.4, 10.8, 13.1, 3.1],
      ['gpt-6-sol', 18.7, 0, 24.5, 10.8, 3.6],
      ['kimi-k3-1-pro', 24.1, 2.8, 13.0, 11.1, 2.8],
      ['claude-fable-5-2', 17.8, 7.9, 16.4, 14.5, 2.0],
      ['claude-opus-5', 18.2, 6.0, 24.4, 9.6, 1.6],
      ['glm-5-2', 19.9, 5.4, 31.5, 8.7, 0.8],
      ['glm-5-3', 17.7, 4.7, 30.4, 10.4, 1.5],
      ['gemini-3-8-flash', 14.8, 19.1, 20.4, 11.1, 5.9],
      ['gemini-3-7-flash', 7.8, 17.5, 20.9, 17.9, 6.7],
      ['gemini-4-carbon', 30.3, 8.2, 20.1, 6.7, 0.9],
      ['muse-ember', 6.5, 9.3, 19.8, 9.9, 2.4],
      ['qwen4-max', 13.1, 4.1, 29.9, 11.1, 1.6],
      ['muse-wonder', 13.2, 2.1, 25.0, 10.9, 1.8],
      ['muse-wonder-full', 12.0, 7.2, 25.6, 11.1, 1.4],
      ['mimo-v2-6-flash', 11.8, 2.2, 24.9, 10.5, 2.9],
      ['gemini-4-argon', 22.7, 13.8, 20.1, 9.5, 3.2],
      ['claude-fable-5-1', 11.2, 4.0, 24.8, 11.9, 1.7],
      ['claude-fable-5', 16.3, 1.4, 31.5, 5.4, 1.1],
      ['hy4', 9.2, 11.0, 27.9, 9.1, 0.5],
      ['muse-spark-1-3', 14.4, 5.8, 23.3, 8.6, 3.5],
      ['claude-sonnet-5', 13.9, 1.1, 25.0, 9.6, 3.6],
      ['mimo-v2-6-pro', 12.4, 4.4, 26.9, 8.9, 1.6]
    ],
    aa3d: {
      url: 'https://artificialanalysis.ai/evaluations/aa-3d',
      // Modelo, esforço, Elo, custo médio por cena, posição, limites do IC 95%.
      rows: [
        ['gpt-6-2-astra', 'max', 1318, null, 1, 1286, 1349],
        ['claude-fable-5-2', 'max', 1271, null, 2, 1246, 1297],
        ['gpt-6-2-sol', 'max', 1259, null, 3, 1231, 1288],
        ['gemini-4-neon', 'xhigh', 1246, null, 4, 1215, 1278],
        ['claude-sonnet-5-5', 'max', 1204, null, 5, 1176, 1232],
        ['claude-opus-5-5', 'max', 1202, null, 6, 1174, 1231],
        ['gemini-4-carbon', 'high', 1200, null, 7, 1177, 1223],
        ['gemini-4-hydrogen', 'xhigh', 1196, null, 8, 1167, 1225],
        ['gpt-6-astra', 'max', 1168, null, 9, 1141, 1196],
        ['gemini-4-argon', 'high', 1147, null, 10, 1117, 1176],
        ['claude-fable-5-1', 'max', 1139, null, 11, 1111, 1167],
        ['gpt-6-sol', 'max', 1131, null, 12, 1104, 1159],
        ['gpt-6-1-sol', 'max', 1121, null, 13, 1093, 1149],
        ['kimi-k3-1-pro', 'reported', 1112, null, 14, 1083, 1141],
        ['muse-spark-1-3', 'max', 1032, null, 15, 1005, 1058],
        ['gpt-6-luna', 'max', 1000, 0.20, 17],
        ['claude-haiku-5-5', 'max', 998, 0.49, 18, 971, 1025],
        ['grok-4-7', 'xhigh', 992, null, 19, 966, 1019],
        ['kimi-k3', 'max', 984, null, 20, 957, 1012],
        ['mimo-v2-6-pro', 'reported', 983, 0.44, 21, 956, 1010],
        ['gemini-3-8-flash', 'high', 974, null, 22, 947, 1001],
        ['glm-5-3-flash', 'max', 937, null, 24, 910, 965],
        ['glm-5-3', 'max', 794, null, 27, 764, 823]
      ]
    },
    vials: {
      url: 'https://artificialanalysis.ai/evaluations/vials-aa',
      rows: [
        ['claude-fable-5-2', 'max', 67, null],
        ['gpt-6-2-astra', 'max', 66, null],
        ['gemini-4-carbon', 'high', 64, null],
        ['gpt-6-luna', 'max', null, 0.0179],
        ['gpt-6-1-sol', 'max', null, 0.056],
        ['claude-haiku-5-5', 'max', null, 0.0664]
      ]
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = snapshot;
  else root.TASK_BENCHMARK_SNAPSHOT_2026 = snapshot;
})(typeof window !== 'undefined' ? window : globalThis);
