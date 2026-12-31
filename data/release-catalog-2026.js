'use strict';
// Inventário revisado 15/12/2026. Histórico preservado no Git.
const RELEASE_CATALOG_2026 = {
  "date": "2026-12-31",
  "benchmarkVersion": "5.0.2",
  "efforts": [
    "none",
    "minimal",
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
    },
    "aaReleasesDec": {
      "url": "https://artificialanalysis.ai/models/releases",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaM4": {
      "url": "https://artificialanalysis.ai/models/minimax-m4",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaGLM54": {
      "url": "https://artificialanalysis.ai/models/glm-5-4",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaErgo": {
      "url": "https://artificialanalysis.ai/models/amazon-ergo",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaStep5": {
      "url": "https://artificialanalysis.ai/models/step-5",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaHy4Flash": {
      "url": "https://artificialanalysis.ai/models/tencent-hy4-flash",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaQwen35": {
      "url": "https://artificialanalysis.ai/models/qwen4-35b-a3b",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaLing32": {
      "url": "https://artificialanalysis.ai/models/ling-3-2-flash",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "googleCarbon": {
      "url": "https://aistudio.google.com/docs/models/gemini-4-carbon",
      "kind": "official",
      "date": "2026-12-11"
    },
    "googleNeon": {
      "url": "https://aistudio.google.com/docs/models/gemini-4-neon",
      "kind": "official",
      "date": "2026-12-11"
    },
    "claudeSpecsDec": {
      "url": "https://platform.claude.com/docs/en/models/overview",
      "kind": "official",
      "date": "2026-12-11"
    },
    "openaiSpecsDec": {
      "url": "https://developers.openai.com/api/docs/models",
      "kind": "official",
      "date": "2026-12-11"
    },
    "zaiGLM54": {
      "url": "https://docs.z.ai/guides/llm/glm-5.4",
      "kind": "official",
      "date": "2026-12-11"
    },
    "zaiPricesDec": {
      "url": "https://docs.z.ai/guides/overview/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "minimaxGatewayDec": {
      "url": "https://vercel-docs.vercel.sh/ai-gateway/models/minimax/minimax-m4",
      "kind": "provider",
      "date": "2026-12-11"
    },
    "openaiSolDec": {
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-sol",
      "kind": "official",
      "date": "2026-12-11"
    },
    "openaiTerraDec": {
      "url": "https://developers.openai.com/api/docs/models/gpt-6.1-terra",
      "kind": "official",
      "date": "2026-12-11"
    },
    "openaiLunaDec": {
      "url": "https://developers.openai.com/api/docs/models/gpt-6-luna",
      "kind": "official",
      "date": "2026-12-11"
    },
    "openaiAstraDec": {
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-astra",
      "kind": "official",
      "date": "2026-12-11"
    },
    "chatModelsDec": {
      "url": "https://help.openai.com/pt-br/articles/20001354-gpt-6-and-other-models-in-chatgpt",
      "kind": "official",
      "date": "2026-12-11"
    },
    "chatProDec": {
      "url": "https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers",
      "kind": "official",
      "date": "2026-12-11"
    },
    "workCodexDec": {
      "url": "https://help.openai.com/pt-br/articles/20001275-chatgpt-work-and-codex",
      "kind": "official",
      "date": "2026-12-11"
    },
    "claudeFablePlansDec": {
      "url": "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan",
      "kind": "official",
      "date": "2026-12-11"
    },
    "openaiLifecycleDec": {
      "url": "https://developers.openai.com/api/docs/deprecations",
      "kind": "official",
      "date": "2026-12-11"
    },
    "gemma4Card": {
      "url": "https://gemma.ai/models/gemma-4/model-card/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "diffusionGemmaCard": {
      "url": "https://ai.google.dev/gemma/docs/diffusiongemma",
      "kind": "official",
      "date": "2026-12-11"
    },
    "mimoFlashMopdCard": {
      "url": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-MOPD",
      "kind": "official",
      "date": "2026-12-11"
    },
    "mimoProMopdCard": {
      "url": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-MOPD",
      "kind": "official",
      "date": "2026-12-11"
    },
    "mimoApiDec": {
      "url": "https://mimo.mi.com/platform/docs/en-US/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "mimoPlanDec": {
      "url": "https://mimo.mi.com/platform/token-plan",
      "kind": "official",
      "date": "2026-12-11"
    },
    "longcatCard": {
      "url": "https://huggingface.co/meituan-longcat/LongCat-2.5",
      "kind": "official",
      "date": "2026-12-11"
    },
    "longcatGateway": {
      "url": "https://vercel.com/ai-gateway/models/meituan/longcat-2.5",
      "kind": "provider",
      "date": "2026-12-11"
    },
    "kimiPricingDec": {
      "url": "https://www.kimi.ai/resources/kimi-k3-1-pro-pricing",
      "kind": "official",
      "date": "2026-12-11",
      "publishedAt": "2026-12-08"
    },
    "qwenMaxCard": {
      "url": "https://www.alibabacloud.com/help/en/model-studio/qwen4-max",
      "kind": "official",
      "date": "2026-12-11"
    },
    "qwenPlanLifecycle": {
      "url": "https://www.alibabacloud.com/help/en/model-studio/token-plan-product-updates",
      "kind": "official",
      "date": "2026-12-11"
    },
    "deepseekPricingDec": {
      "url": "https://api-docs.deepseek.com/quick_start/pricing/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "bolt74BF16": {
      "url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16",
      "kind": "official",
      "date": "2026-12-11"
    },
    "bolt74IQ2": {
      "url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-24GB-GGUF",
      "kind": "official",
      "date": "2026-12-11"
    },
    "boltE4BF16": {
      "url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16",
      "kind": "official",
      "date": "2026-12-11"
    },
    "boltE4Q4": {
      "url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB",
      "kind": "official",
      "date": "2026-12-11"
    },
    "nanbeigeCard": {
      "url": "https://huggingface.co/Nanbeige/Nanbeige4.3-3B",
      "kind": "official",
      "date": "2026-12-11"
    },
    "nanbeigeAA": {
      "url": "https://artificialanalysis.ai/articles/nanbeige4-3-3b-is-the-highest-scoring-open-weights-model-under-20b-total-parameters",
      "kind": "independent",
      "date": "2026-12-11",
      "publishedAt": "2026-12-09"
    },
    "miniCPMCard": {
      "url": "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B",
      "kind": "official",
      "date": "2026-12-11"
    },
    "miniCPMAA": {
      "url": "https://artificialanalysis.ai/articles/openbmb-s-minicpm5-15b-a2-5b-scores-the-highest-of-any-open-weights-model-under-4b-active-parameters",
      "kind": "independent",
      "date": "2026-12-11",
      "publishedAt": "2026-12-02"
    },
    "aaCalendar": {
      "url": "https://artificialanalysis.ai/articles/aa-calendarbench",
      "kind": "independent",
      "date": "2026-12-11",
      "publishedAt": "2026-12-10"
    },
    "aaOffice": {
      "url": "https://artificialanalysis.ai/articles/ai-agents-office-work-browser",
      "kind": "independent",
      "date": "2026-12-11",
      "publishedAt": "2026-12-08"
    },
    "aaDecision21": {
      "url": "https://artificialanalysis.ai/articles/snap-1-3-scores-77-on-the-decision-index-v2-1",
      "kind": "independent",
      "date": "2026-12-11",
      "publishedAt": "2026-12-07"
    },
    "aaSafetyDec": {
      "url": "https://artificialanalysis.ai/articles/artificial-analysis-safety-index/",
      "kind": "independent",
      "date": "2026-12-11",
      "publishedAt": "2026-12-01"
    },
    "aaApiV3": {
      "url": "https://artificialanalysis.ai/data-api/docs/reference",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaDiarization": {
      "url": "https://artificialanalysis.ai/articles",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "kimiCardDec": {
      "url": "https://huggingface.co/moonshotai/Kimi-K3.1-Pro",
      "kind": "official",
      "date": "2026-12-11"
    },
    "inklingMiniCardDec": {
      "url": "https://huggingface.co/thinkingmachines/Inkling-2-Mini",
      "kind": "official",
      "date": "2026-12-11"
    },
    "inklingSmallCardDec": {
      "url": "https://huggingface.co/thinkingmachines/Inkling-2-Small",
      "kind": "official",
      "date": "2026-12-11"
    },
    "apiAstra63": {
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
      "kind": "official",
      "date": "2026-12-12"
    },
    "astra63Launch": {
      "url": "https://openai.com/index/introducing-gpt-6-3-astra/",
      "kind": "official",
      "date": "2026-12-12"
    },
    "astra63AA": {
      "url": "https://artificialanalysis.ai/models/gpt-6-3-astra",
      "kind": "independent",
      "date": "2026-12-12"
    },
    "astra63AAProvider": {
      "url": "https://artificialanalysis.ai/providers/openai",
      "kind": "independent",
      "date": "2026-12-12"
    },
    "astra63System": {
      "url": "https://deploymentsafety.openai.com/gpt-6-3-astra",
      "kind": "official",
      "date": "2026-12-12"
    },
    "astra63Unify": {
      "url": "https://unifybench.ai/models/gpt-6-3-astra",
      "kind": "secondary",
      "date": "2026-12-12"
    },
    "astra63Picker": {
      "url": "https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt",
      "kind": "official",
      "date": "2026-12-12"
    },
    "astra63Work": {
      "url": "https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex",
      "kind": "official",
      "date": "2026-12-12"
    },
    "astra63Console": {
      "url": "https://opencode.ai/docs/console/models/",
      "kind": "official",
      "date": "2026-12-12"
    },
    "astra63Enterprise": {
      "url": "https://help.openai.com/en/articles/11165333-chatgpt-enterprise-and-edu-models-and-limits",
      "kind": "official",
      "date": "2026-12-12"
    },
    "astra63Compare": {
      "url": "https://artificialanalysis.ai/models/comparisons/gpt-6-3-astra-vs-gpt-6-luna",
      "kind": "independent",
      "date": "2026-12-12"
    },
    "deepseek1214Launch": {
      "url": "https://api-docs.deepseek.com/updates/",
      "kind": "official",
      "date": "2026-12-15"
    },
    "deepseek1214Card": {
      "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214",
      "kind": "official",
      "date": "2026-12-15"
    },
    "deepseek1214Pricing": {
      "url": "https://api-docs.deepseek.com/quick_start/pricing/",
      "kind": "official",
      "date": "2026-12-15"
    },
    "deepseek1214AA": {
      "url": "https://artificialanalysis.ai/models/deepseek-v4-1-flash",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "deepseek1214Vals": {
      "url": "https://www.vals-ai.com/models/deepseek_deepseek-v4.1-flash-1214",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "astra63ValsDec15": {
      "url": "https://vals-ai.com/models/openai_gpt-6.3-astra",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "goDec15": {
      "url": "https://opencode.ai/console/go",
      "kind": "official",
      "date": "2026-12-15"
    },
    "goDocsDec15": {
      "url": "https://opencode.ai/docs/console/go/",
      "kind": "official",
      "date": "2026-12-15"
    },
    "consoleDec15": {
      "url": "https://opencode.ai/console/models",
      "kind": "official",
      "date": "2026-12-15"
    },
    "metaEmber11Specs": {
      "url": "https://dev.meta.ai/docs/choose-a-model",
      "kind": "official",
      "date": "2026-12-15"
    },
    "blenderArenaDec": {
      "url": "https://arxiv.org/html/2612.19785v1",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "blenderWorldOct": {
      "url": "https://arxiv.org/html/2610.23986",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "blenderBenchLive": {
      "url": "https://blenderbench.realityreprojector.com/leaderboard",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "intelligenceBlender": {
      "url": "https://intelligence.ai/leaderboard/code/blender",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "refreshBlenderBench": {
      "url": "https://www.refresh.dev/blog/blenderbench",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "blenderGym": {
      "url": "https://blendergym.github.io/",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "threeDCodeBench": {
      "url": "https://github.com/gaoypeng/3dcodebench",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "p3dBench": {
      "url": "https://github.com/SpatiaOS/P3D-Bench",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "dustPaper": {
      "url": "https://arxiv.org/html/2612.20963v1",
      "kind": "official",
      "date": "2026-12-15"
    },
    "dustModels": {
      "url": "https://huggingface.co/collections/Sandflow/dust",
      "kind": "official",
      "date": "2026-12-15"
    },
    "dustLaunch": {
      "url": "https://sandflow.ai/press/dust-9b/",
      "kind": "official",
      "date": "2026-12-15"
    },
    "deepseekVllm1214": {
      "url": "https://recipes.vllm.ai/deepseek-ai/DeepSeek-V4.1-Flash",
      "kind": "official",
      "date": "2026-12-15"
    },
    "subqSavant": {
      "url": "https://subq.ai/introducing-subq-savant",
      "kind": "official",
      "date": "2026-12-15"
    },
    "flint11": {
      "url": "https://huggingface.co/RecursiveSI/flint-v1.1",
      "kind": "official",
      "date": "2026-12-15"
    },
    "flintGGUF": {
      "url": "https://huggingface.co/Xylolabs/flint-v1.1-GGUF",
      "kind": "community",
      "date": "2026-12-15"
    },
    "museEmberAA15": {
      "url": "https://artificialanalysis.ai/models/muse-ember-1-1/",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "astraValsEffort": {
      "url": "https://vals-ai.com/research/gpt-6-3-astra-evaluation",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "drexMaxV2": {
      "url": "https://www.nace.ai/blog/drex-max-v2",
      "kind": "official",
      "date": "2026-12-15"
    },
    "clef2Launch": {
      "url": "https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/",
      "kind": "official",
      "date": "2026-12-15"
    },
    "drexAAReported": {
      "url": "https://www.nace.ai/blog/drex-max-v2-artificial-analysis",
      "kind": "official",
      "date": "2026-12-15"
    },
    "nexN3AA": {
      "url": "https://artificialanalysis.ai/models/nex-n3-flash-preview/",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "nexN3Official": {
      "url": "https://nex.sii.edu.cn/",
      "kind": "official",
      "date": "2026-12-15"
    },
    "beam2AA": {
      "url": "https://artificialanalysis.ai/models/reflection-beam-2-0-pre-rl-checkpoint",
      "kind": "independent",
      "date": "2026-12-15"
    },
    "openCodeData": {
      "url": "https://opencode.ai/data/",
      "kind": "official",
      "date": "2026-12-15"
    },
    "metaEmberPromo": {
      "url": "https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1",
      "kind": "official",
      "date": "2026-12-15"
    },
    "heliumLaunch": {
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
      "kind": "official",
      "date": "2026-12-18"
    },
    "heliumGuide": {
      "url": "https://aistudio.google.com/docs/whats-new-gemini-helium",
      "kind": "official",
      "date": "2026-12-18"
    },
    "heliumChangelog": {
      "url": "https://aistudio.google.com/docs/changelog#12-18-2026",
      "kind": "official",
      "date": "2026-12-18"
    },
    "heliumModels": {
      "url": "https://aistudio.google.com/docs/models",
      "kind": "official",
      "date": "2026-12-18"
    },
    "heliumPricing": {
      "url": "https://aistudio.google.com/docs/pricing#gemini-helium",
      "kind": "official",
      "date": "2026-12-18"
    },
    "heliumThinking": {
      "url": "https://aistudio.google.com/docs/thinking",
      "kind": "official",
      "date": "2026-12-18"
    },
    "aa51Method": {
      "url": "https://artificialanalysis.ai/methodology/intelligence-benchmarking",
      "kind": "independent",
      "date": "2026-12-18"
    },
    "aa51Changelog": {
      "url": "https://artificialanalysis.ai/changelog",
      "kind": "independent",
      "date": "2026-12-18"
    },
    "aa51Models": {
      "url": "https://artificialanalysis.ai/models",
      "kind": "independent",
      "date": "2026-12-18"
    },
    "heliumAACommunity": {
      "url": "https://www.reddit.com/r/GeminiAI/comments/1yo0r2e/the_aa_bench_has_been_updated/",
      "kind": "community",
      "date": "2026-12-18"
    },
    "heliumGoCheck": {
      "url": "https://opencode.ai/console/go",
      "kind": "official",
      "date": "2026-12-18"
    },
    "heliumConsoleCheck": {
      "url": "https://opencode.ai/console/models",
      "kind": "official",
      "date": "2026-12-18"
    },
    "claude56Launch": {
      "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
      "kind": "official",
      "date": "2026-12-30"
    },
    "opus56Api": {
      "url": "https://platform.claude.com/docs/en/models/opus-5-6/overview",
      "kind": "official",
      "date": "2026-12-30"
    },
    "sonnet56Api": {
      "url": "https://platform.claude.com/docs/en/models/sonnet-5-6/overview",
      "kind": "official",
      "date": "2026-12-30"
    },
    "claude56Price": {
      "url": "https://platform.claude.com/docs/en/about-claude/pricing",
      "kind": "official",
      "date": "2026-12-30"
    },
    "claude56Effort": {
      "url": "https://platform.claude.com/docs/en/build-with-claude/effort",
      "kind": "official",
      "date": "2026-12-30"
    },
    "heliumLaunchDec30": {
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
      "kind": "official",
      "date": "2026-12-30"
    },
    "heliumCard": {
      "url": "https://deepmind.google/models/model-cards/gemini-helium/",
      "kind": "official",
      "date": "2026-12-30"
    },
    "heliumApi": {
      "url": "https://docs.cloud.google.com/gemini/platform/models/gemini/helium",
      "kind": "official",
      "date": "2026-12-30"
    },
    "heliumCloudGuideDec30": {
      "url": "https://docs.cloud.google.com/gemini/platform/models/guides/gemini-helium",
      "kind": "official",
      "date": "2026-12-30"
    },
    "opus56AA": {
      "url": "https://artificialanalysis.ai/models/comparisons/claude-opus-5-6-vs-gemini-helium",
      "kind": "independent",
      "date": "2026-12-30"
    },
    "sonnet56AA": {
      "url": "https://artificialanalysis.ai/models/comparisons/claude-sonnet-5-6-vs-gemini-helium",
      "kind": "independent",
      "date": "2026-12-30"
    },
    "heliumAA": {
      "url": "https://artificialanalysis.ai/models/gemini-helium",
      "kind": "independent",
      "date": "2026-12-30"
    },
    "consoleDec30": {
      "url": "https://opencode.ai/docs/console/models/",
      "kind": "official",
      "date": "2026-12-30"
    },
    "claude56System": {
      "url": "https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf",
      "kind": "official",
      "date": "2026-12-31"
    },
    "claude56SystemText": {
      "url": "https://systemcards.org/docs/anthropic-claude-opus-5-6-system-card",
      "kind": "secondary",
      "date": "2026-12-31"
    },
    "opus56Migration": {
      "url": "https://platform.claude.com/docs/en/models/opus-5-6/migration-guide",
      "kind": "official",
      "date": "2026-12-31"
    },
    "opus56Changes": {
      "url": "https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6",
      "kind": "official",
      "date": "2026-12-31"
    },
    "sonnet56Changes": {
      "url": "https://platform.claude.com/docs/en/models/sonnet-5-6/whats-new-sonnet-5-6",
      "kind": "official",
      "date": "2026-12-31"
    },
    "heliumEval": {
      "url": "https://deepmind.google/models/evals-methodology/gemini-helium",
      "kind": "official",
      "date": "2026-12-31"
    },
    "openrouter56": {
      "url": "https://openrouter.ai/compare/anthropic/claude-opus-5.6/google/gemini-helium",
      "kind": "official",
      "date": "2026-12-31"
    },
    "kimi32Doc": {
      "url": "https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart",
      "kind": "official",
      "date": "2026-12-31"
    },
    "kimi32List": {
      "url": "https://platform.kimi.ai/docs/models",
      "kind": "official",
      "date": "2026-12-31"
    },
    "kimi32AA": {
      "url": "https://artificialanalysis.ai/models/comparisons/kimi-k3-2-flash-vs-gpt-oss-120b",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "kimi32ApiDate": {
      "url": "https://runtimewire.com/article/moonshot-kimi-k3-2-flash-api",
      "kind": "secondary",
      "date": "2026-12-31"
    },
    "mistral5Doc": {
      "url": "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview",
      "kind": "official",
      "date": "2026-12-31"
    },
    "mistral5AA": {
      "url": "https://artificialanalysis.ai/models/comparisons/mistral-5-0-flash-vs-mistral-5-0-nano",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "mistral5Launch": {
      "url": "https://mistral.ai/news/mistral-5/",
      "kind": "official",
      "date": "2026-12-31"
    },
    "muse15Card": {
      "url": "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B",
      "kind": "official",
      "date": "2026-12-31"
    },
    "muse15INT4": {
      "url": "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-INT4",
      "kind": "official",
      "date": "2026-12-31"
    },
    "muse15GGUF": {
      "url": "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-GGUF",
      "kind": "official",
      "date": "2026-12-31"
    },
    "muse15Launch": {
      "url": "https://research.meta.ai/blog/muse-glimmer-1-5",
      "kind": "official",
      "date": "2026-12-31"
    },
    "muse15AA": {
      "url": "https://artificialanalysis.ai/models/muse-glimmer-1-5",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "ling33Card": {
      "url": "https://huggingface.co/inclusionAI/Ling-3.3-flash",
      "kind": "official",
      "date": "2026-12-31"
    },
    "hy41Card": {
      "url": "https://huggingface.co/tencent/Hy4.1-flash",
      "kind": "official",
      "date": "2026-12-31"
    },
    "sav15AA": {
      "url": "https://artificialanalysis.ai/models/subq-savant-1-5",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "sav15Article": {
      "url": "https://artificialanalysis.ai/articles/subq-savant-1-5",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "glm54Weights": {
      "url": "https://huggingface.co/zai-org/GLM-5.4",
      "kind": "official",
      "date": "2026-12-31"
    },
    "glm54WeightsDate": {
      "url": "https://rits.shanghai.nyu.edu/ai/z-ai-releases-glm-5-4-weights-for-its-754b-loop-transformer/",
      "kind": "secondary",
      "date": "2026-12-31"
    },
    "intellect4Card": {
      "url": "https://huggingface.co/PrimeIntellect/INTELLECT-4",
      "kind": "official",
      "date": "2026-12-31"
    },
    "llada3Card": {
      "url": "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview",
      "kind": "official",
      "date": "2026-12-31"
    },
    "aaReleasesDec31": {
      "url": "https://artificialanalysis.ai/models/releases",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "goDec31": {
      "url": "https://opencode.ai/console/go?for=teams",
      "kind": "official",
      "date": "2026-12-31"
    },
    "goDocsDec31": {
      "url": "https://opencode.ai/docs/console/go/",
      "kind": "official",
      "date": "2026-12-31"
    },
    "consoleDec31": {
      "url": "https://opencode.ai/docs/console/models/",
      "kind": "official",
      "date": "2026-12-31"
    },
    "aa51LaunchDec18": {
      "url": "https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "releaseWatchDec31": {
      "url": "https://hotrank.ai/ai-model-releases",
      "kind": "secondary",
      "date": "2026-12-31"
    },
    "doryCard": {
      "url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16",
      "kind": "official",
      "date": "2026-12-31"
    },
    "doryGGUF": {
      "url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF",
      "kind": "official",
      "date": "2026-12-31"
    },
    "doryNVFP4": {
      "url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-NVFP4",
      "kind": "official",
      "date": "2026-12-31"
    },
    "cascade3Card": {
      "url": "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B",
      "kind": "official",
      "date": "2026-12-31"
    },
    "hydraCard": {
      "url": "https://huggingface.co/perplexity-ai/hydra-1-flash",
      "kind": "official",
      "date": "2026-12-31"
    },
    "hydraLegal": {
      "url": "https://www.vals.ai/benchmarks/legal_research",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "hydraFinance": {
      "url": "https://www.vals.ai/benchmarks/fabv2-1",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "minicpm55Card": {
      "url": "https://huggingface.co/openbmb/MiniCPM-o-5_5",
      "kind": "official",
      "date": "2026-12-31"
    },
    "minicpm55Repo": {
      "url": "https://github.com/OpenBMB/MiniCPM-o",
      "kind": "official",
      "date": "2026-12-31"
    },
    "deepRSI": {
      "url": "https://artificialanalysis.ai/evaluations/deeprsi",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "deepRSIArticle": {
      "url": "https://artificialanalysis.ai/articles/deeprsi-v1-1",
      "kind": "independent",
      "date": "2026-12-31"
    },
    "live12Api": {
      "url": "https://developers.openai.com/api/docs/models/gpt-live-1.2",
      "kind": "official",
      "date": "2026-12-31"
    }
  },
  "records": [
    {
      "id": "nemotron-labs-dory-2-0-4b",
      "name": "Nemotron-Labs Dory 2.0 4B",
      "provider": "NVIDIA",
      "family": "Nemotron",
      "released": "2026-12-22",
      "contextTokens": 262144,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "OpenMDW-1.1",
      "status": "released",
      "sourceIds": [
        "doryCard",
        "doryGGUF",
        "doryNVFP4"
      ],
      "predecessor": null,
      "notes": "Inglês; loops ajustáveis (não equivalem a esforço AA). NVIDIA recomenda K=2; K=4 nem sempre melhora. Cache last_loop conserva memória KV de um loop. Pesos BF16 teóricos 8 GB; 4-bit teóricos 2 GB sem overhead. Colab T4/L4 apenas candidato com contexto curto e runtime compatível; não medido. NVFP4 não pressupõe suporte nativo Turing. Sem benchmark de malha/Blender direto.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "GDPval",
          "value": 651,
          "unit": "elo",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GDPval",
          "value": 878,
          "unit": "elo",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GDPval",
          "value": 941,
          "unit": "elo",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GDPval",
          "value": 943,
          "unit": "elo",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "τ³-Banking",
          "value": 10.7,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "τ³-Banking",
          "value": 18.4,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "τ³-Banking",
          "value": 20,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "τ³-Banking",
          "value": 19.7,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench 2.1",
          "value": 14.5,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench 2.1",
          "value": 25.8,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench 2.1",
          "value": 30.8,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench 2.1",
          "value": 30.1,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE",
          "value": 8.5,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE",
          "value": 13.7,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE",
          "value": 15.7,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE",
          "value": 15.8,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GPQA",
          "value": 65.7,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GPQA",
          "value": 72.5,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GPQA",
          "value": 74.6,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GPQA",
          "value": 75.6,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AIME25",
          "value": 74.8,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AIME25",
          "value": 91.4,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AIME25",
          "value": 93.2,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AIME25",
          "value": 94.6,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AIME26",
          "value": 72.8,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AIME26",
          "value": 89.6,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AIME26",
          "value": 91.4,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AIME26",
          "value": 93.4,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "IMO-AnswerBench",
          "value": 59.2,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "IMO-AnswerBench",
          "value": 76.6,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "IMO-AnswerBench",
          "value": 81.4,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "IMO-AnswerBench",
          "value": 82.8,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SciCode",
          "value": 20.3,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SciCode",
          "value": 32.4,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SciCode",
          "value": 35.2,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SciCode",
          "value": 35.2,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "LiveCodeBench v6",
          "value": 57.8,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "LiveCodeBench v6",
          "value": 72.8,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "LiveCodeBench v6",
          "value": 76,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "LiveCodeBench v6",
          "value": 77.4,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE-bench Verified",
          "value": 47.1,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE-bench Verified",
          "value": 61.5,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE-bench Verified",
          "value": 64.1,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE-bench Verified",
          "value": 65.5,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "IFBench",
          "value": 67,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "IFBench",
          "value": 72.7,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "IFBench",
          "value": 75.3,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "IFBench",
          "value": 76,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA-LCR",
          "value": 57,
          "unit": "percent",
          "effort": "K=1",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA-LCR",
          "value": 69.2,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA-LCR",
          "value": 72.2,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA-LCR",
          "value": 73,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "NeMo Gym/Evaluator; 1 execução por configuração; K não é nível de esforço API.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Redução média de tokens de saída vs K=1",
          "value": 34,
          "unit": "percent",
          "effort": "K=2",
          "source": "doryCard",
          "configuration": "Média dos 13 benchmarks; não mede velocidade absoluta.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Redução média de tokens de saída vs K=1",
          "value": 42,
          "unit": "percent",
          "effort": "K=3",
          "source": "doryCard",
          "configuration": "Média dos 13 benchmarks; não mede velocidade absoluta.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Redução média de tokens de saída vs K=1",
          "value": 44,
          "unit": "percent",
          "effort": "K=4",
          "source": "doryCard",
          "configuration": "Média dos 13 benchmarks; não mede velocidade absoluta.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        }
      ],
      "parameters": {
        "totalBillions": 4,
        "activeBillions": 4
      },
      "architecture": "Híbrido Gated DeltaProduct + atenção; bloco recorrente 24 camadas, entrada e saída 14 cada; K=1–4",
      "modelCard": "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16",
      "quantization": "BF16, GGUF BF16, NVFP4",
      "localRuntimes": [
        "vLLM (branch específica)",
        "llama.cpp (revisão específica)"
      ],
      "technicalSections": [
        {
          "title": "Raciocínio recorrente e Colab",
          "rows": [
            [
              "K=1–4",
              "Mesmo checkpoint; K=2 é ponto inicial recomendado. K=4 pode elevar acurácia com menos tokens mas maior computação por token.",
              "doryCard"
            ],
            [
              "Memória KV",
              "last_loop reutiliza cache; cache separado cresce 2,5× em K=4 vs K=1.",
              "doryCard"
            ],
            [
              "GGUF",
              "BF16 oficial, quantização adicional depende do artefato. Compilar llama.cpp conforme card; revisão c7a2009584dce855eb7dece379010e89f1ceb521.",
              "doryGGUF"
            ],
            [
              "CUDA / Colab",
              "Começar com contexto 4096, batch 1, verificar nvidia-smi e --list-devices; reduzir GPU layers em caso de OOM. Guia Linux/CUDA no card; não executado no Colab.",
              "doryCard"
            ],
            [
              "Configuração do loop",
              "--override-kv dory2.num_loops=int:2,dory2.recurrent_kv_cache_mode=str:per_loop ; medir também last_loop.",
              "doryGGUF"
            ]
          ]
        }
      ]
    },
    {
      "id": "nemotron-labs-cascade-3-30b-a3b",
      "name": "Nemotron-Labs Cascade 3 30B-A3B",
      "provider": "NVIDIA",
      "family": "Nemotron",
      "released": "2026-12-18",
      "contextTokens": 1048576,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "OpenMDW-1.1",
      "status": "released",
      "sourceIds": [
        "cascade3Card"
      ],
      "predecessor": null,
      "notes": "Cascade RL + MOPD; base Nemotron 3 Nano. Thinking padrão e instruct (enable_thinking=false). Treino incluiu criação 3D, mas sem score direto Blender no card. 4-bit teórico 15,79 GB antes do overhead; T4 não é alvo seguro. L4/A100 com quantização compatível e contexto reduzido são candidatos, não testes. Sem API direta/preço confirmado.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "SWE-bench Verified",
          "value": 75.7,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE Multilingual",
          "value": 73.1,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE Pro V1",
          "value": 59.4,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE Pro V2",
          "value": 95.3,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE Pro V2 Hard",
          "value": 79.2,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "DeepSWE v1.1",
          "value": 55.4,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 15.7,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench 2.1",
          "value": 85.3,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench 4.0",
          "value": 19.1,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 18.5,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "NL2Repo",
          "value": 55.6,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "BrowseComp",
          "value": 70.5,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Tau3",
          "value": 72.9,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AIME26",
          "value": 93.8,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "LiveCodeBench v6",
          "value": 84.2,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GPQA-Diamond",
          "value": 84.8,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE sem ferramentas",
          "value": 15.4,
          "unit": "percent",
          "effort": "reported",
          "source": "cascade3Card",
          "configuration": "Tabela do fabricante, harness publicado; não mesclar com AA.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        }
      ],
      "parameters": {
        "totalBillions": 31.577937344,
        "activeBillions": 3
      },
      "architecture": "NemotronH, 52 camadas (23 Mamba, 23 MoE, 6 atenção), 128 experts + 1 compartilhado; 6 roteados/token",
      "modelCard": "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B",
      "localRuntimes": [
        "Transformers",
        "vLLM",
        "SGLang"
      ],
      "technicalSections": [
        {
          "title": "Inferência e harness",
          "rows": [
            [
              "Prompt",
              "apply_chat_template(..., enable_thinking=True/False); modos não correspondem a AA.",
              "cascade3Card"
            ],
            [
              "Servidor",
              "vllm serve nvidia/Nemotron-Labs-Cascade-3-30B-A3B; revisar dependências e VRAM.",
              "cascade3Card"
            ],
            [
              "SWE",
              "mini-swe-agent 2.1.0; temp 1.0, top_p 0.95.",
              "cascade3Card"
            ],
            [
              "Terminal",
              "mini-swe-agent 2.4.6 / Claude Code 2.1.332; protocolo distinto de AA.",
              "cascade3Card"
            ]
          ]
        }
      ]
    },
    {
      "id": "hydra-1-flash",
      "name": "Hydra 1 Flash",
      "provider": "Perplexity",
      "family": "Hydra",
      "released": "2026-12-16",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "MIT",
      "status": "released",
      "sourceIds": [
        "hydraCard",
        "hydraLegal",
        "hydraFinance"
      ],
      "predecessor": "glm-5-3-flash",
      "notes": "Modelo de pesquisa e recuperação web. 321B totais, ativos N/D. Não cabe no Colab GPU única padrão. Resultados de Vals reproduzidos no card; custo por tarefa não é preço de API. K mede quantidade de agentes, não loops nem nível de esforço.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "Legal Research Bench v2",
          "value": 55.77,
          "unit": "percent",
          "effort": "reported",
          "source": "hydraLegal",
          "configuration": "Vals AI, K=1, reproduzido no model card.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Finance Agent v2.1",
          "value": 63.52,
          "unit": "percent",
          "effort": "reported",
          "source": "hydraFinance",
          "configuration": "Vals AI, K=1, reproduzido no model card.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "WANDR mean reward",
          "value": 65.5,
          "unit": "percent",
          "effort": "high",
          "source": "hydraCard",
          "configuration": "K=1 agentes",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "WANDR latência modelada",
          "value": 97,
          "unit": "min",
          "effort": "high",
          "source": "hydraCard",
          "configuration": "K=1 agentes",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "WANDR mean reward",
          "value": 80.6,
          "unit": "percent",
          "effort": "high",
          "source": "hydraCard",
          "configuration": "K=4 agentes",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "WANDR latência modelada",
          "value": 69.3,
          "unit": "min",
          "effort": "high",
          "source": "hydraCard",
          "configuration": "K=4 agentes",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        }
      ],
      "parameters": {
        "totalBillions": 321
      },
      "architecture": "MoE GLM-5.3-Flash; 8 de 288 experts ativos; RL assíncrono multiagente",
      "modelCard": "https://huggingface.co/perplexity-ai/hydra-1-flash",
      "quantization": "FP8-GPTQ",
      "localRuntimes": [
        "vLLM",
        "SGLang",
        "Hydra CLI"
      ],
      "supportedEfforts": [
        "low",
        "high",
        "max"
      ],
      "technicalSections": [
        {
          "title": "Orquestração de pesquisa",
          "rows": [
            [
              "K=1 vs K=4",
              "WANDR high: 65,5% → 80,6%; latência modelada 97 → 69,3 min.",
              "hydraCard"
            ],
            [
              "Harness",
              "CLI Rust + engine OpenAI-compatible; limitar shell, rede e permissões. Não executar comandos de terceiros sem revisão.",
              "hydraCard"
            ],
            [
              "Preço",
              "Tarifa direta não confirmada; Vals reporta custo por tarefa.",
              "hydraCard"
            ]
          ]
        }
      ]
    },
    {
      "id": "minicpm-o-5-5",
      "name": "MiniCPM-o 5.5",
      "provider": "OpenBMB",
      "family": "MiniCPM",
      "released": "2026-12-29",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "audio",
        "video"
      ],
      "outputModalities": [
        "text",
        "audio"
      ],
      "openWeights": true,
      "license": "Apache-2.0",
      "status": "released",
      "sourceIds": [
        "minicpm55Card",
        "minicpm55Repo"
      ],
      "predecessor": null,
      "notes": "API anunciada em 23/12, pesos publicados 29/12. Conversa e ferramentas simultâneas; DSpark opcional VL não suporta duplex. O fabricante reporta 7,58 GiB e P95 0,88s no M4 iPad com otimizações LES/quantização; não transpor para CUDA/Colab. 4-bit bruto 17,5 GB antes de encoders/KV. Sem preço direto ou benchmark Blender publicado.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "Omni-StreamingEval",
          "value": 76.6,
          "unit": "percent",
          "effort": "reported",
          "source": "minicpm55Card",
          "configuration": "Comparação do fabricante para duplex, não WER/TTS.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "FDB v1.5",
          "value": 86.4,
          "unit": "percent",
          "effort": "reported",
          "source": "minicpm55Card",
          "configuration": "Comparação do fabricante para duplex, não WER/TTS.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "FDB v3",
          "value": 60,
          "unit": "percent",
          "effort": "reported",
          "source": "minicpm55Card",
          "configuration": "Comparação do fabricante para duplex, não WER/TTS.",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        }
      ],
      "parameters": {
        "totalBillions": 35,
        "activeBillions": 3
      },
      "architecture": "MoE 35B-A3B, OmniAgent-Flow full-duplex TDM, LES 2.0",
      "modelCard": "https://huggingface.co/openbmb/MiniCPM-o-5_5",
      "quantization": "BF16, GGUF, GPTQ, AWQ, INT4",
      "localRuntimes": [
        "Transformers",
        "vLLM-Omni",
        "SGLang-Omni",
        "llama.cpp-omni"
      ],
      "apiReleased": "2026-12-23",
      "technicalSections": [
        {
          "title": "Voz, vídeo e hardware",
          "rows": [
            [
              "Duplex",
              "Entrada áudio/vídeo contínua, saída de fala/texto, tool calling simultâneo.",
              "minicpm55Card"
            ],
            [
              "Formatos",
              "BF16, GGUF, GPTQ, AWQ, INT4; DSpark VL opcional não funciona em duplex.",
              "minicpm55Card"
            ],
            [
              "On-device",
              "LES 2.0: memória 42,4 → 7,58 GiB; latência P95 2,28 → 0,88 s. M4 iPad, não Colab.",
              "minicpm55Card"
            ]
          ]
        }
      ]
    },
    {
      "id": "kimi-k3-2-flash",
      "name": "Kimi K3.2 Flash",
      "provider": "Moonshot AI",
      "family": "Kimi",
      "released": "2026-12-22",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": false,
      "license": "Proprietária",
      "status": "released",
      "sourceIds": [
        "kimi32Doc",
        "kimi32List",
        "kimi32AA",
        "kimi32ApiDate",
        "goDec31"
      ],
      "predecessor": "kimi-k3-1-pro",
      "notes": "Flash proprietário (não confundir com K3.1 Pro aberto). Contexto 1M; imagem/vídeo na API oficial, texto na saída. Sempre raciocina, cinco níveis. API requer saldo, recarga mínima US$1. Go listado 31/12. Colab via API; sem pesos/VRAM local. Não há nota Blender direta.",
      "pricing": {
        "input": 0.3,
        "cacheRead": 0.006,
        "output": 1.2,
        "source": "kimi32Doc",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-28",
        "cacheWrite5m": 0.3
      },
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 44,
          "costUsd": 1.13,
          "minutes": 33.2,
          "benchmarkVersion": "5.1.1",
          "source": "kimi32AA",
          "observedAt": "2026-12-31",
          "automation": 75.7
        },
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 41,
          "costUsd": 0.67,
          "minutes": 19,
          "benchmarkVersion": "5.1.1",
          "source": "kimi32AA",
          "observedAt": "2026-12-31",
          "automation": 76.4
        },
        "high": {
          "effort": "high",
          "intelligence": 39,
          "costUsd": 0.55,
          "minutes": 15.5,
          "benchmarkVersion": "5.1.1",
          "source": "kimi32AA",
          "observedAt": "2026-12-31",
          "automation": 74.8
        },
        "medium": {
          "effort": "medium",
          "intelligence": 33,
          "costUsd": 0.4,
          "minutes": 12.2,
          "benchmarkVersion": "5.1.1",
          "source": "kimi32AA",
          "observedAt": "2026-12-31",
          "automation": 71.8
        },
        "low": {
          "effort": "low",
          "intelligence": 28,
          "costUsd": 0.24,
          "minutes": 7.4,
          "benchmarkVersion": "5.1.1",
          "source": "kimi32AA",
          "observedAt": "2026-12-31",
          "automation": 65.7
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Finance & Accounting Index",
          "value": 53,
          "unit": "points",
          "effort": "max",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 59,
          "unit": "points",
          "effort": "max",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Legal Index",
          "value": 48,
          "unit": "points",
          "effort": "max",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 75.7,
          "unit": "percent",
          "effort": "max",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 37.6,
          "unit": "percent",
          "effort": "max",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA TTFA",
          "value": 41.67,
          "unit": "s",
          "effort": "max",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA end-to-end single request",
          "value": 126.09,
          "unit": "s",
          "effort": "max",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 49,
          "unit": "points",
          "effort": "xhigh",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 56,
          "unit": "points",
          "effort": "xhigh",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Legal Index",
          "value": 44,
          "unit": "points",
          "effort": "xhigh",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 76.4,
          "unit": "percent",
          "effort": "xhigh",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 33.3,
          "unit": "percent",
          "effort": "xhigh",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA TTFA",
          "value": 17.59,
          "unit": "s",
          "effort": "xhigh",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA end-to-end single request",
          "value": 61.9,
          "unit": "s",
          "effort": "xhigh",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 46,
          "unit": "points",
          "effort": "high",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 55,
          "unit": "points",
          "effort": "high",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Legal Index",
          "value": 43,
          "unit": "points",
          "effort": "high",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 74.8,
          "unit": "percent",
          "effort": "high",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 38.6,
          "unit": "percent",
          "effort": "high",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA TTFA",
          "value": 9.95,
          "unit": "s",
          "effort": "high",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA end-to-end single request",
          "value": 43.25,
          "unit": "s",
          "effort": "high",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 42,
          "unit": "points",
          "effort": "medium",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 53,
          "unit": "points",
          "effort": "medium",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Legal Index",
          "value": 38,
          "unit": "points",
          "effort": "medium",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 71.8,
          "unit": "percent",
          "effort": "medium",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 25.7,
          "unit": "percent",
          "effort": "medium",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA TTFA",
          "value": 4.26,
          "unit": "s",
          "effort": "medium",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA end-to-end single request",
          "value": 26.82,
          "unit": "s",
          "effort": "medium",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 38,
          "unit": "points",
          "effort": "low",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 50,
          "unit": "points",
          "effort": "low",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Legal Index",
          "value": 35,
          "unit": "points",
          "effort": "low",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 65.7,
          "unit": "percent",
          "effort": "low",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 23.3,
          "unit": "percent",
          "effort": "low",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA TTFA",
          "value": 2.57,
          "unit": "s",
          "effort": "low",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA end-to-end single request",
          "value": 22.07,
          "unit": "s",
          "effort": "low",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "AA v5.1.1; mesma consulta 31/12.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Healthcare & Medical Index",
          "value": 48,
          "unit": "points",
          "effort": "max",
          "source": "kimi32AA",
          "nature": "independent",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "APEX-Agents",
          "value": 76.2,
          "unit": "percent",
          "effort": "reported",
          "source": "kimi32Doc",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AutomationBench-AA (anúncio)",
          "value": 76,
          "unit": "percent",
          "effort": "reported",
          "source": "kimi32Doc",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 49,
          "unit": "percent",
          "effort": "reported",
          "source": "kimi32Doc",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE-sweep",
          "value": 13.8,
          "unit": "percent",
          "effort": "reported",
          "source": "kimi32Doc",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Kimi Coding Bench 3.3b",
          "value": 74,
          "unit": "percent",
          "effort": "reported",
          "source": "kimi32Doc",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Kimi Finance Bench-Research",
          "value": 61.7,
          "unit": "percent",
          "effort": "reported",
          "source": "kimi32Doc",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GPQA-Diamond",
          "value": 93.2,
          "unit": "percent",
          "effort": "reported",
          "source": "kimi32Doc",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "MMMU-Pro",
          "value": 83.9,
          "unit": "percent",
          "effort": "reported",
          "source": "kimi32Doc",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "OSWorld v2.1",
          "value": 82.1,
          "unit": "percent",
          "effort": "reported",
          "source": "kimi32Doc",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        }
      ],
      "apiId": "kimi-k3.2-flash",
      "apiReleased": "2026-12-28",
      "defaultEffort": "max",
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "technicalSections": [
        {
          "title": "API e uso",
          "rows": [
            [
              "Endpoint",
              "https://api.moonshot.ai/v1 (OpenAI SDK)",
              "kimi32Doc"
            ],
            [
              "Cache",
              "Preço lido US$0,006/M; TTL 5 min ou 1 h; conferir preço de escrita por TTL.",
              "kimi32Doc"
            ],
            [
              "Acesso",
              "API desde 28/12, Kimi Work/Code e Go; sem pressupor franquia de conta.",
              "kimi32ApiDate"
            ],
            [
              "Limitações",
              "Em agentes, impor limites de diretório e permissões de ferramentas; não presumir modelagem 3D.",
              "kimi32Doc"
            ]
          ]
        }
      ]
    },
    {
      "id": "mistral-5-flash",
      "name": "Mistral 5 Flash",
      "provider": "Mistral",
      "family": "Mistral 5",
      "released": "2026-12-17",
      "contextTokens": 1000000,
      "maxOutputTokens": 256000,
      "modalities": [
        "text",
        "image"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "Mistral Ecosystem Open Weight License",
      "status": "preview",
      "sourceIds": [
        "mistral5Doc",
        "mistral5AA",
        "mistral5Launch"
      ],
      "predecessor": null,
      "notes": "Public Preview API e pesos. Function calling, structured outputs, batch e conectores. Licença específica (não assumir Apache/MIT). Colab GPU única: não viável em pesos completos; 4-bit teórico 211 GB antes de KV/overhead. Sem teste Blender direto.",
      "pricing": {
        "input": 0.21,
        "cacheRead": 0.025,
        "output": 0.6,
        "source": "mistral5Doc",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-17"
      },
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 37,
          "costUsd": 0.97,
          "minutes": 13,
          "benchmarkVersion": "5.1.1",
          "source": "mistral5AA",
          "observedAt": "2026-12-31"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Finance & Accounting Index",
          "value": 50,
          "unit": "points",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "AA v5.1.1",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 57,
          "unit": "points",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "AA v5.1.1",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Legal Index",
          "value": 46,
          "unit": "points",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "AA v5.1.1",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA TTFA",
          "value": 51.19,
          "unit": "s",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "AA v5.1.1",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA end-to-end single request",
          "value": 105.96,
          "unit": "s",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "AA v5.1.1",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Healthcare & Medical Index",
          "value": 45,
          "unit": "points",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        }
      ],
      "architecture": "MoE, pré-treino conjunto NVIDIA/Mistral",
      "parameters": {
        "totalBillions": 422,
        "activeBillions": 24.1
      },
      "apiId": "mistral-5-0-flash",
      "apiReleased": "2026-12-17",
      "technicalSections": [
        {
          "title": "API / hardware",
          "rows": [
            [
              "Aliases",
              "mistral-5-flash / mistral-5-0-flash",
              "mistral5Doc"
            ],
            [
              "Pesos",
              "Disponíveis em Hugging Face; licença Mistral Ecosystem Open Weight License.",
              "mistral5Doc"
            ],
            [
              "Contexto e ferramentas",
              "1M contexto, 256K saída, visão, tools, batch.",
              "mistral5Doc"
            ],
            [
              "Hardware",
              "Nano: fornecedor indica uma GPU Hopper (configuração específica); não inferir suporte T4/L4. Flash requer infraestrutura maior.",
              "mistral5Launch"
            ]
          ]
        }
      ]
    },
    {
      "id": "mistral-5-nano",
      "name": "Mistral 5 Nano",
      "provider": "Mistral",
      "family": "Mistral 5",
      "released": "2026-12-17",
      "contextTokens": 1000000,
      "maxOutputTokens": 256000,
      "modalities": [
        "text",
        "image"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "Mistral Ecosystem Open Weight License",
      "status": "preview",
      "sourceIds": [
        "mistral5Doc",
        "mistral5AA",
        "mistral5Launch"
      ],
      "predecessor": null,
      "notes": "Public Preview API e pesos. Function calling, structured outputs, batch e conectores. Licença específica (não assumir Apache/MIT). Colab GPU única: não viável em pesos completos; 4-bit teórico 47.5 GB antes de KV/overhead. Sem teste Blender direto.",
      "pricing": {
        "input": 0.105,
        "cacheRead": 0.0125,
        "output": 0.3,
        "source": "mistral5Doc",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-17"
      },
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 34,
          "costUsd": 0.57,
          "minutes": 8,
          "benchmarkVersion": "5.1.1",
          "source": "mistral5AA",
          "observedAt": "2026-12-31"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Finance & Accounting Index",
          "value": 49,
          "unit": "points",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "AA v5.1.1",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 53,
          "unit": "points",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "AA v5.1.1",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Legal Index",
          "value": 41,
          "unit": "points",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "AA v5.1.1",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA TTFA",
          "value": 29.35,
          "unit": "s",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "AA v5.1.1",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA end-to-end single request",
          "value": 56.71,
          "unit": "s",
          "effort": "max",
          "source": "mistral5AA",
          "nature": "independent",
          "configuration": "AA v5.1.1",
          "observedAt": "2026-12-31"
        }
      ],
      "architecture": "MoE, pré-treino conjunto NVIDIA/Mistral",
      "parameters": {
        "totalBillions": 95,
        "activeBillions": 6.7
      },
      "apiId": "mistral-5-0-nano",
      "apiReleased": "2026-12-17",
      "technicalSections": [
        {
          "title": "API / hardware",
          "rows": [
            [
              "Aliases",
              "mistral-5-nano / mistral-5-0-nano",
              "mistral5Doc"
            ],
            [
              "Pesos",
              "Disponíveis em Hugging Face; licença Mistral Ecosystem Open Weight License.",
              "mistral5Doc"
            ],
            [
              "Contexto e ferramentas",
              "1M contexto, 256K saída, visão, tools, batch.",
              "mistral5Doc"
            ],
            [
              "Hardware",
              "Nano: fornecedor indica uma GPU Hopper (configuração específica); não inferir suporte T4/L4. Flash requer infraestrutura maior.",
              "mistral5Launch"
            ]
          ]
        }
      ]
    },
    {
      "id": "muse-glimmer-1-5",
      "name": "Muse Glimmer 1.5",
      "provider": "Meta",
      "family": "Muse",
      "released": "2026-12-18",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "Apache-2.0",
      "status": "released",
      "sourceIds": [
        "muse15Card",
        "muse15INT4",
        "muse15GGUF",
        "muse15Launch",
        "muse15AA"
      ],
      "predecessor": "muse-glimmer",
      "notes": "Prioridade local. 29,6B incluindo encoder; 1M+ contexto; sem API Meta no lançamento. Preço terceiros não é tarifa direta. INT4/NVFP4 e drafter DFlash2; 4-bit bruto ~14,8 GB, T4 16 GB marginal e não verificada; L4 24 GB/A100 com contexto reduzido são candidatos, não garantias. Sem avaliação Blender específica.",
      "pricing": null,
      "efforts": {
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 31,
          "costUsd": null,
          "minutes": 6.3,
          "benchmarkVersion": "5.1.1",
          "source": "muse15AA",
          "observedAt": "2026-12-31",
          "terminal": 34.8,
          "frontier": 26.2
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "AA Intelligence Index v5.0.2 (model card)",
          "value": 34,
          "unit": "points",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1547,
          "unit": "elo",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GDP.pdf",
          "value": 26.8,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AutomationBench",
          "value": 65,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 18.1,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ALE v1.1",
          "value": 39.7,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "DeepSearchQA",
          "value": 90.7,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "DeepSWE 1.1 mini_swe_agent_v2",
          "value": 74.1,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 26.2,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 34.9,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "OSWorld v2.1",
          "value": 32.1,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ScreenSpot Pro original",
          "value": 72.6,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ScreenSpot Pro Python",
          "value": 83.9,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Chartography original",
          "value": 29.8,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Chartography Python",
          "value": 78,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "VideoMME v2",
          "value": 66,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "MMMU Pro",
          "value": 80,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Omnilingual GAIA en",
          "value": 84,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Omnilingual GAIA non-en",
          "value": 73,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE Diamond",
          "value": 24.7,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "MLCR",
          "value": 23.3,
          "unit": "percent",
          "effort": "xhigh",
          "source": "muse15Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Preço entrada mediana terceiros",
          "value": 0.3,
          "unit": "USD/M",
          "effort": "xhigh",
          "source": "muse15AA",
          "nature": "independent",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Preço saída mediana terceiros",
          "value": 1.2,
          "unit": "USD/M",
          "effort": "xhigh",
          "source": "muse15AA",
          "nature": "independent",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        }
      ],
      "parameters": {
        "totalBillions": 29.6,
        "activeBillions": 29.6
      },
      "architecture": "Transformer denso 52 camadas; GQA 32/2; encoder visual 1,8B incluído",
      "modelCard": "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B",
      "localRuntimes": [
        "muse-inference",
        "llama.cpp (GGUF)"
      ],
      "quantization": "BF16, INT4, NVFP4, GGUF",
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh"
      ],
      "defaultEffort": "xhigh",
      "knowledgeCutoff": "2026-02-28",
      "technicalSections": [
        {
          "title": "Quantização e inferência local",
          "rows": [
            [
              "INT4",
              "W4A8; grupo 256; KV global INT4; perda média reportada 2,0%.",
              "muse15Card"
            ],
            [
              "NVFP4",
              "Blackwell; KV global NVFP4; perda média 1,3%.",
              "muse15Card"
            ],
            [
              "DFlash2",
              "Drafter opcional 2,8B; acrescenta memória.",
              "muse15Card"
            ],
            [
              "GGUF",
              "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-GGUF",
              "muse15GGUF"
            ],
            [
              "Como iniciar",
              "uv pip install muse-inference; muse-inference pull glimmer_1_5; muse-inference serve. Validar runtime/GPU/contexto antes de executar.",
              "muse15Card"
            ],
            [
              "Colab",
              "Não testado; pesos não equivalem a VRAM, encoder, KV e buffers adicionais.",
              "muse15Card"
            ]
          ]
        }
      ]
    },
    {
      "id": "ling-3-3-flash",
      "name": "Ling 3.3 Flash",
      "provider": "InclusionAI",
      "family": "Ling",
      "released": "2026-12-26",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "MIT",
      "status": "released",
      "sourceIds": [
        "ling33Card",
        "aaReleasesDec31"
      ],
      "predecessor": "ling-3-2-flash",
      "notes": "1M multimodal; SGLang referência 8× H200/B200 ou 4× GB300; não cabe em Colab padrão. DSpark drafter opcional. Preço direto não confirmado.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 41,
          "costUsd": 4.58,
          "minutes": null,
          "benchmarkVersion": "5.1.1",
          "source": "aaReleasesDec31",
          "observedAt": "2026-12-31"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "GDP.pdf all-pass",
          "value": 38,
          "unit": "percent",
          "effort": "reported",
          "source": "ling33Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA-Omniscience hallucination rate",
          "value": 20.8,
          "unit": "percent",
          "effort": "reported",
          "source": "ling33Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA-Omniscience accuracy",
          "value": 34,
          "unit": "percent",
          "effort": "reported",
          "source": "ling33Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        }
      ],
      "parameters": {
        "totalBillions": 560,
        "activeBillions": 25
      },
      "architecture": "Hybrid-linear MoE, 72 camadas, 63 KDA + 9 CSA",
      "modelCard": "https://huggingface.co/inclusionAI/Ling-3.3-flash",
      "localRuntimes": [
        "SGLang"
      ],
      "technicalSections": [
        {
          "title": "Hardware",
          "rows": [
            [
              "Receita oficial",
              "8× H200/B200 TP8 ou 4× GB300 TP4; SGLang.",
              "ling33Card"
            ],
            [
              "Configuração",
              "Contêiner lmsysorg/sglang:ling-3.3-flash; guia oficial no model card.",
              "ling33Card"
            ]
          ]
        }
      ]
    },
    {
      "id": "hy4-1-flash",
      "name": "Hy4.1 Flash",
      "provider": "Tencent",
      "family": "Hy",
      "released": "2026-12-24",
      "contextTokens": 1048576,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "Tencent Hy License",
      "status": "released",
      "sourceIds": [
        "hy41Card",
        "goDec31"
      ],
      "predecessor": "hy4-flash",
      "notes": "Pesos abertos BF16/INT4; parâmetros totais incluem Engram e módulos. Ativos de texto 11,3B + visão 0,43B; drafter 0,85B. 4-bit bruto ~110 GB antes de overhead, não cabe em Colab padrão. Go listado em 31/12. Sem pontuação AA/Blender confirmada nesta coleta.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 220,
        "activeBillions": 12
      },
      "architecture": "MoE + Engram (63,5B) + visão + DFly2.1; 42 camadas",
      "modelCard": "https://huggingface.co/tencent/Hy4.1-flash",
      "quantization": "INT4 oficial, GGUF",
      "localRuntimes": [
        "Transformers",
        "vLLM",
        "SGLang"
      ]
    },
    {
      "id": "subq-savant-1-5",
      "name": "SubQ Savant 1.5",
      "provider": "Subquadratic",
      "family": "SubQ",
      "released": "2026-12",
      "contextTokens": 4000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": false,
      "license": "Proprietária",
      "status": "released",
      "sourceIds": [
        "sav15AA",
        "sav15Article",
        "goDec31",
        "consoleDec31"
      ],
      "predecessor": "subq-savant-1-4",
      "notes": "Contexto 4M; foco em agentes de código; AA 5.1.1 38, artigo anterior 37 na v5.1. Console e Go em regiões limitadas; 30 dias de retenção Go, sem treino; conteúdo sinalizado pode ficar mais tempo. Sem pesos ou teste Blender direto.",
      "pricing": {
        "input": 0.1,
        "cacheRead": 0.01,
        "output": 0.5,
        "source": "sav15AA",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-31"
      },
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 38,
          "costUsd": 0.92,
          "minutes": null,
          "benchmarkVersion": "5.1.1",
          "source": "sav15AA",
          "observedAt": "2026-12-31"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Coding Agent Index v2.1",
          "value": 51,
          "unit": "points",
          "effort": "max",
          "source": "sav15Article",
          "nature": "independent",
          "configuration": "Artigo de lançamento; harness de agente separado do Intelligence Index.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA Intelligence Index v5.1",
          "value": 37,
          "unit": "points",
          "effort": "max",
          "source": "sav15Article",
          "nature": "independent",
          "configuration": "Snapshot v5.1.",
          "observedAt": "2026-12-31"
        }
      ],
      "apiId": "subq-savant-1.5"
    },
    {
      "id": "intellect-4",
      "name": "INTELLECT-4",
      "provider": "Prime Intellect",
      "family": "INTELLECT",
      "released": "2026-12-18",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "MIT",
      "status": "released",
      "sourceIds": [
        "intellect4Card",
        "releaseWatchDec31"
      ],
      "predecessor": null,
      "notes": "RLM treinado para kernel Python persistente, compactação de contexto e subagentes; Prime Agent recomendado. Avaliação nativa, outros modelos em harnesses diferentes. API Prime Inference; tarifa não confirmada. Peso 4-bit teórico 142 GB, não Colab padrão.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "DeepSWE 1.1",
          "value": 58,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE-sweep",
          "value": 2.35,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ProgramBench almost resolved",
          "value": 16.5,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench 2.1",
          "value": 81,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AutomationBench v1.0.6",
          "value": 74.5,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "PI-AutomationBench",
          "value": 89.5,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "EnterpriseOps-Gym",
          "value": 45,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "APEX-Agents 1.1 pass@1",
          "value": 64.3,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GDP.pdf 1.0",
          "value": 16.3,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "PI-OfficeQA v2",
          "value": 76.3,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE-Diamond text only",
          "value": 68.3,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GameDevBench",
          "value": 58.1,
          "unit": "percent",
          "effort": "max",
          "source": "intellect4Card",
          "nature": "vendor",
          "configuration": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
          "observedAt": "2026-12-31"
        }
      ],
      "parameters": {
        "totalBillions": 284,
        "activeBillions": 13
      },
      "architecture": "DeepSeek-V4-Flash MoE, recursive LM",
      "modelCard": "https://huggingface.co/PrimeIntellect/INTELLECT-4",
      "apiId": "PrimeIntellect/INTELLECT-4",
      "supportedEfforts": [
        "low",
        "high",
        "max"
      ],
      "quantization": "MXFP8/BF16"
    },
    {
      "id": "llada3-0-air-preview",
      "name": "LLaDA 3.0 Air Preview",
      "provider": "InclusionAI",
      "family": "LLaDA",
      "released": "2026-12-30",
      "contextTokens": 1048576,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": null,
      "status": "preview",
      "sourceIds": [
        "llada3Card",
        "releaseWatchDec31"
      ],
      "predecessor": null,
      "notes": "Self-Spec combina difusão e verificação autoregressiva, sem drafter externo. Base 124B/5,5B, número exato do checkpoint N/D; >100B. Contexto 1M com YaRN 4×; não Colab GPU única padrão. Licença conferir no repositório.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "LiveCodeBench v6",
          "value": 79.52,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GPQA Diamond",
          "value": 86.11,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AIME 2026",
          "value": 93.33,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "OlympiadBench",
          "value": 87.41,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Multi-IF",
          "value": 81.32,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE text only",
          "value": 27.34,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA-LCR 1.1",
          "value": 78.4,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SciCode",
          "value": 50.35,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Terminal-Bench 2.1",
          "value": 73.03,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "SWE-bench Pro",
          "value": 51.98,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "TAU3-Banking",
          "value": 47.84,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AutomationBench v1.0.6",
          "value": 68.76,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "BrowseComp",
          "value": 82.57,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "BFCL v4",
          "value": 71.81,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "MMMU-Pro Vision",
          "value": 75.66,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "MMSearch",
          "value": 79.33,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "CharXiv-RQ",
          "value": 83.6,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "OmniDocBench 1.5",
          "value": 90.82,
          "unit": "percent",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GDPval-AA v2.1",
          "value": 1496.9,
          "unit": "elo",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Speedup general E2E",
          "value": 3.27,
          "unit": "x",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Speedup agentic per step E2E",
          "value": 2.44,
          "unit": "x",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "Speedup visão E2E",
          "value": 2.58,
          "unit": "x",
          "effort": "reported",
          "source": "llada3Card",
          "nature": "vendor",
          "configuration": "Configuração publicada; não equiparar a outras versões/harnesses.",
          "observedAt": "2026-12-31"
        }
      ],
      "modelCard": "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview",
      "architecture": "MoE híbrido AR + block diffusion, base Ling-3.2-Air 124B-A5.5B",
      "localRuntimes": [
        "SGLang"
      ]
    },
    {
      "id": "claude-sonnet-5-6",
      "name": "Claude Sonnet 5.6",
      "family": "Claude",
      "provider": "Anthropic",
      "released": "2026-12-21",
      "apiReleased": "2026-12-21",
      "contextTokens": 1000000,
      "maxOutputTokens": 128000,
      "api": {
        "id": "claude-sonnet-5-6",
        "source": "sonnet56Api",
        "contextTokens": 1000000,
        "maxOutputTokens": 128000,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "apiId": "claude-sonnet-5-6",
      "modalities": [
        "text",
        "image",
        "pdf"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": false,
      "license": "Proprietária",
      "weightAvailability": "Pesos e parâmetros não publicados",
      "knowledgeCutoff": "2026-10",
      "defaultEffort": "medium",
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "earliestRetirement": "2027-12-21",
      "status": "released",
      "sourceIds": [
        "sonnet56Api",
        "sonnet56AA",
        "claude56Launch",
        "consoleDec30",
        "claude56Price",
        "claude56Effort",
        "claude56System",
        "claude56SystemText",
        "sonnet56Changes"
      ],
      "predecessor": "claude-sonnet-5-5",
      "notes": "Thinking adaptativo sempre ativo; padrão medium (antes high em 5.5). Novo padrão no Claude Free; fornecedor relata +10% custo no Claude Code em defaults, Low pode reduzir. CAD via ferramentas; não gera mesh nativamente. AA Default Fallback. Colab via API. Consulte seções estruturadas para migração, plataformas, CAD e regressões.",
      "pricing": {
        "input": 2,
        "output": 10,
        "cacheRead": 0.1,
        "cacheWrite5m": 2.5,
        "cacheWrite1h": 4,
        "batchMultiplier": 0.5,
        "source": "claude56Price",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-21",
        "batch": {
          "input": 1,
          "output": 5,
          "cacheRead": null
        }
      },
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 59,
          "costUsd": 7.96,
          "minutes": 22.3,
          "benchmarkVersion": "5.1.1",
          "source": "sonnet56AA",
          "observedAt": "2026-12-30",
          "terminal": 62.6,
          "frontier": 48.9,
          "automation": 83.4,
          "codingSource": "sonnet56AA"
        },
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 57,
          "costUsd": 2.84,
          "minutes": 10.5,
          "benchmarkVersion": "5.1.1",
          "source": "sonnet56AA",
          "observedAt": "2026-12-30",
          "terminal": 61.6,
          "frontier": 51.1,
          "automation": 80,
          "codingSource": "sonnet56AA"
        },
        "high": {
          "effort": "high",
          "intelligence": 54,
          "costUsd": 1.42,
          "minutes": 6,
          "benchmarkVersion": "5.1.1",
          "source": "sonnet56AA",
          "observedAt": "2026-12-30",
          "terminal": 57.1,
          "frontier": 52.4,
          "automation": 79,
          "codingSource": "sonnet56AA"
        },
        "medium": {
          "effort": "medium",
          "intelligence": 49,
          "costUsd": 0.74,
          "minutes": 3.4,
          "benchmarkVersion": "5.1.1",
          "source": "sonnet56AA",
          "observedAt": "2026-12-30",
          "terminal": 52,
          "frontier": 48.2,
          "automation": 74.1,
          "codingSource": "sonnet56AA"
        },
        "low": {
          "effort": "low",
          "intelligence": 46,
          "costUsd": 0.56,
          "minutes": 2.7,
          "benchmarkVersion": "5.1.1",
          "source": "sonnet56AA",
          "observedAt": "2026-12-30",
          "terminal": 46,
          "frontier": 44.6,
          "automation": 73.6,
          "codingSource": "sonnet56AA"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Finance & Accounting Index",
          "value": 67,
          "unit": "points",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 65,
          "unit": "points",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 63,
          "unit": "points",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 59,
          "unit": "points",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 58,
          "unit": "points",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 68,
          "unit": "points",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 66,
          "unit": "points",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 65,
          "unit": "points",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 61,
          "unit": "points",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 60,
          "unit": "points",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 64,
          "unit": "points",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 62,
          "unit": "points",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 60,
          "unit": "points",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 57,
          "unit": "points",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 56,
          "unit": "points",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Healthcare & Medical Index",
          "value": 63,
          "unit": "points",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1732,
          "unit": "Elo",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1665,
          "unit": "Elo",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1604,
          "unit": "Elo",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1495,
          "unit": "Elo",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1426,
          "unit": "Elo",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 83.4,
          "unit": "percent",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 80,
          "unit": "percent",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 79,
          "unit": "percent",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 74.1,
          "unit": "percent",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 73.6,
          "unit": "percent",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 62.6,
          "unit": "percent",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 61.6,
          "unit": "percent",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 57.1,
          "unit": "percent",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 52,
          "unit": "percent",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 46,
          "unit": "percent",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 48.9,
          "unit": "percent",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 51.1,
          "unit": "percent",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 52.4,
          "unit": "percent",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 48.2,
          "unit": "percent",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 44.6,
          "unit": "percent",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 39.2,
          "unit": "percent",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 40.2,
          "unit": "percent",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 38.8,
          "unit": "percent",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 40.2,
          "unit": "percent",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 39.6,
          "unit": "percent",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 65.7,
          "unit": "percent",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 63.9,
          "unit": "percent",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 60.5,
          "unit": "percent",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 53.8,
          "unit": "percent",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 51,
          "unit": "percent",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 27,
          "unit": "percent",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 24.6,
          "unit": "percent",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 20.7,
          "unit": "percent",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 17.2,
          "unit": "percent",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 13.9,
          "unit": "percent",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 71,
          "unit": "percent",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 65.2,
          "unit": "percent",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 55.2,
          "unit": "percent",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 43.3,
          "unit": "percent",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 38.1,
          "unit": "percent",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 132.9,
          "unit": "s",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 38.09,
          "unit": "s",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 19.5,
          "unit": "s",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 8.93,
          "unit": "s",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 7.45,
          "unit": "s",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 280.53,
          "unit": "s",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 94.9,
          "unit": "s",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 56.64,
          "unit": "s",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 33.24,
          "unit": "s",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 30.25,
          "unit": "s",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 223000,
          "unit": "tokens",
          "effort": "max",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 100000,
          "unit": "tokens",
          "effort": "xhigh",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 56700,
          "unit": "tokens",
          "effort": "high",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 32100,
          "unit": "tokens",
          "effort": "medium",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 24600,
          "unit": "tokens",
          "effort": "low",
          "source": "sonnet56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode 2.0 Main",
          "value": 52.1,
          "unit": "percent",
          "effort": "xhigh",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 67.9,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 74.9,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Harvey LAB 2.0",
          "value": 2109,
          "unit": "Elo",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA Intelligence Index v5.1",
          "value": 59,
          "unit": "points",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench 1.5",
          "value": 50,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HealthBench Professional (AA raw)",
          "value": 76.1,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "BenchCAD 2.1 (with tools)",
          "value": 82,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "RoboDojo Sim",
          "value": 59.6,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "CVE Rediscovery (safeguards off)",
          "value": 85.6,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Computational materials science",
          "value": 45.5,
          "unit": "points",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "BenchCAD 2.1 (without tools)",
          "value": 64.5,
          "unit": "percent",
          "effort": "max",
          "configuration": "100 problemas Core; código/render em loop, até 60 rodadas e 500k tokens. Sem shell/editor/zoom; não é Blender.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "CursorBench",
          "value": 58.9,
          "unit": "percent",
          "effort": "max",
          "configuration": "System Card §8.7; fallback em parte das execuções.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ArXivMath (sem ferramentas)",
          "value": 86.7,
          "unit": "percent",
          "effort": "max",
          "configuration": "System Card tabela 8.1; configuração conforme nota da fonte.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ArXivMath (com ferramentas)",
          "value": 93.9,
          "unit": "percent",
          "effort": "max",
          "configuration": "System Card tabela 8.1; configuração conforme nota da fonte.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "STEM Professor Bench",
          "value": 65.5,
          "unit": "percent",
          "effort": "max",
          "configuration": "Avaliação pré-lançamento sem classificador de cripto; não equivale à API padrão.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE-Diamond (sem ferramentas; System Card)",
          "value": 69.3,
          "unit": "percent",
          "effort": "max",
          "configuration": "Não mesclar AA independente.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE-Diamond (com ferramentas; System Card)",
          "value": 84.3,
          "unit": "percent",
          "effort": "max",
          "configuration": "Não mesclar AA independente.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "OSWorld 2.1 offline (partial)",
          "value": 89.1,
          "unit": "percent",
          "effort": "max",
          "configuration": "82 tarefas; cinco tentativas; sem fallback; 22 tarefas com possíveis vazamentos no treino.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "OSWorld 2.1 offline (strict)",
          "value": 56.1,
          "unit": "percent",
          "effort": "max",
          "configuration": "Mesmo subconjunto; pass@1 estrito. Sem fallback.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GDPval-AA v2.1 (System Card)",
          "value": 1801,
          "unit": "Elo",
          "effort": "max",
          "configuration": "Regressão vs 5.5 (1866/1838); avaliação profissional.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA-Briefcase v1.1 (System Card)",
          "value": 1733,
          "unit": "Elo",
          "effort": "max",
          "configuration": "Snapshot pré-lançamento; não substituir AA atual. 5.5: 1789/1804.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HealthBench Professional (ajustado)",
          "value": 73.6,
          "unit": "percent",
          "effort": "max",
          "configuration": "Valor entre parênteses na tabela 8.1; distinto de raw.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ARC-AGI-3 Standard",
          "value": 63.7,
          "unit": "percent",
          "effort": "max",
          "configuration": "ARC Prize; Sonnet snapshot anterior ao lançamento.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ARC-AGI-3 Standard",
          "value": 70.7,
          "unit": "percent",
          "effort": "xhigh",
          "configuration": "ARC Prize; Sonnet snapshot anterior ao lançamento.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ARC-AGI-3 Provider Adapter",
          "value": 90.7,
          "unit": "percent",
          "effort": "max",
          "configuration": "Harness específico; Sonnet snapshot anterior ao lançamento.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ARC-AGI-3 Provider Adapter",
          "value": 90.9,
          "unit": "percent",
          "effort": "xhigh",
          "configuration": "Harness específico; Sonnet snapshot anterior ao lançamento.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GMMLU (42 idiomas)",
          "value": 93.6,
          "unit": "percent",
          "effort": "max",
          "configuration": "Sem ferramentas; 0,3% bloqueadas/sem resposta excluídas; um trial.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "MILU (11 idiomas)",
          "value": 93.2,
          "unit": "percent",
          "effort": "max",
          "configuration": "Sem ferramentas; bloqueios excluídos; cinco trials.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "FrontierCode 2.0 Main",
          "value": 42.1,
          "unit": "percent",
          "effort": "low",
          "configuration": "Cognition; Opus $1,28/tarefa, Sonnet $0,48; sem fallback.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        }
      ],
      "modelCard": "https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf",
      "technicalSections": [
        {
          "title": "API, comportamento e migração",
          "rows": [
            [
              "Thinking",
              "Adaptativo sempre ativo; effort low/medium/high/xhigh/max; default medium",
              "sonnet56Api"
            ],
            [
              "Latência comparativa",
              "Rápida",
              "sonnet56Api"
            ],
            [
              "Limites",
              "1M contexto; 128K saída; corte de treino e conhecimento confiável outubro 2026",
              "sonnet56Api"
            ],
            [
              "Compatibilidade",
              "Não aceita between_tools; prefill e alguns parâmetros de sampling retornam 400; blocos de thinking vinculados à conversa; JSON Schema estrito.",
              "sonnet56Changes"
            ],
            [
              "Retenção",
              "Consultar política da superfície; não extrapolar requisito específico de Opus.",
              "sonnet56Api"
            ],
            [
              "Fallback",
              "Proteções podem redirecionar requisições restritas a modelos anteriores; AA mede Default Fallback.",
              "claude56Launch"
            ]
          ]
        },
        {
          "title": "Plataformas e IDs",
          "rows": [
            [
              "Claude API",
              "claude-sonnet-5-6",
              "sonnet56Api"
            ],
            [
              "Amazon Bedrock",
              "global.anthropic.claude-sonnet-5-6",
              "sonnet56Api"
            ],
            [
              "Claude Platform on AWS",
              "claude-sonnet-5-6",
              "sonnet56Api"
            ],
            [
              "Google Cloud (Google / Anthropic managed)",
              "claude-sonnet-5-6",
              "sonnet56Api"
            ],
            [
              "Microsoft Foundry",
              "claude-sonnet-5-6",
              "sonnet56Api"
            ],
            [
              "Claude app / Claude Code",
              "Padrão no Free; disponibilidade e cotas variam por plano",
              "claude56Launch"
            ],
            [
              "OpenRouter",
              "Verificar rota e preço atual; sem cotas inferidas",
              "sonnet56Api"
            ],
            [
              "OpenCode Go",
              "N/D; não confundir Console com Go",
              "consoleDec30"
            ]
          ]
        },
        {
          "title": "3D, visão e uso no Blender",
          "rows": [
            [
              "BenchCAD com ferramentas",
              "82,0%; ante 60,9% no 5.5",
              "claude56System"
            ],
            [
              "BenchCAD sem ferramentas",
              "64,5%; ante 46,8% no 5.5",
              "claude56System"
            ],
            [
              "Blender",
              "Nenhum resultado Blender específico confirmado.",
              "claude56Launch"
            ],
            [
              "Geração de malhas",
              "Indireta via código, CAD ou controle de aplicativos; não gera mesh nativa.",
              "sonnet56Api"
            ],
            [
              "Colab / hardware",
              "Somente API; GPU não necessária para inferência remota. Pesos, parâmetros, VRAM, quantização N/D.",
              "sonnet56Api"
            ]
          ]
        },
        {
          "title": "Pontos fortes, regressões e cautelas",
          "rows": [
            [
              "GDPval-AA v2.1",
              "1801 vs 1838 (5.5)",
              "claude56System"
            ],
            [
              "AA-Briefcase v1.1",
              "1733 vs 1804 (5.5)",
              "claude56System"
            ],
            [
              "FrontierCode-AA 2.0",
              "High 52,4%; Max 48,9%",
              "sonnet56AA"
            ],
            [
              "Interpretação",
              "Não assumir que mais esforço melhora todos os testes; comparações de harnesses diferentes não são equivalentes.",
              "claude56System"
            ]
          ]
        }
      ]
    },
    {
      "id": "claude-opus-5-6",
      "name": "Claude Opus 5.6",
      "family": "Claude",
      "provider": "Anthropic",
      "released": "2026-12-21",
      "apiReleased": "2026-12-21",
      "contextTokens": 1000000,
      "maxOutputTokens": 128000,
      "api": {
        "id": "claude-opus-5-6",
        "source": "opus56Api",
        "contextTokens": 1000000,
        "maxOutputTokens": 128000,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "apiId": "claude-opus-5-6",
      "modalities": [
        "text",
        "image",
        "pdf"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": false,
      "license": "Proprietária",
      "weightAvailability": "Pesos e parâmetros não publicados",
      "knowledgeCutoff": "2026-10",
      "defaultEffort": "medium",
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "earliestRetirement": "2027-12-21",
      "status": "released",
      "sourceIds": [
        "opus56Api",
        "opus56AA",
        "claude56Launch",
        "consoleDec30",
        "claude56Price",
        "claude56Effort",
        "claude56System",
        "claude56SystemText",
        "opus56Changes",
        "opus56Migration",
        "openrouter56",
        "deepRSI",
        "deepRSIArticle"
      ],
      "predecessor": "claude-opus-5-5",
      "notes": "Thinking adaptativo sempre ativo; padrão medium. Claude 3D Builds e BenchCAD mostram capacidade CAD via ferramentas; não é gerador nativo de mesh. Fast Google Cloud anunciado até 2,5×, $8/$40; não assumir todos endpoints. Fallback AA pode alterar modelo efetivo em solicitações restritas. Colab apenas API. Consulte seções estruturadas para migração, plataformas, CAD e regressões.",
      "pricing": {
        "input": 4,
        "output": 20,
        "cacheRead": 0.2,
        "cacheWrite5m": 5,
        "cacheWrite1h": 8,
        "batchMultiplier": 0.5,
        "source": "claude56Price",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-21",
        "batch": {
          "input": 2,
          "output": 10,
          "cacheRead": null
        }
      },
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 65,
          "costUsd": 11.54,
          "minutes": 27,
          "benchmarkVersion": "5.1.1",
          "source": "opus56AA",
          "observedAt": "2026-12-30",
          "terminal": 73.7,
          "frontier": 50.9,
          "automation": 91.8,
          "codingSource": "opus56AA"
        },
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 62,
          "costUsd": 3.48,
          "minutes": 9.6,
          "benchmarkVersion": "5.1.1",
          "source": "opus56AA",
          "observedAt": "2026-12-30",
          "terminal": 68.7,
          "frontier": 53.2,
          "automation": 85.7,
          "codingSource": "opus56AA"
        },
        "high": {
          "effort": "high",
          "intelligence": 61,
          "costUsd": 2.2,
          "minutes": 6.3,
          "benchmarkVersion": "5.1.1",
          "source": "opus56AA",
          "observedAt": "2026-12-30",
          "terminal": 67.7,
          "frontier": 53.2,
          "automation": 83.7,
          "codingSource": "opus56AA"
        },
        "medium": {
          "effort": "medium",
          "intelligence": 59,
          "costUsd": 1.62,
          "minutes": 4.8,
          "benchmarkVersion": "5.1.1",
          "source": "opus56AA",
          "observedAt": "2026-12-30",
          "terminal": 66.2,
          "frontier": 52.9,
          "automation": 82.1,
          "codingSource": "opus56AA"
        },
        "low": {
          "effort": "low",
          "intelligence": 59,
          "costUsd": 1.44,
          "minutes": 4.4,
          "benchmarkVersion": "5.1.1",
          "source": "opus56AA",
          "observedAt": "2026-12-30",
          "terminal": 64.6,
          "frontier": 54.3,
          "automation": 79.4,
          "codingSource": "opus56AA"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Finance & Accounting Index",
          "value": 70,
          "unit": "points",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 69,
          "unit": "points",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 68,
          "unit": "points",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 66,
          "unit": "points",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 64,
          "unit": "points",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 74,
          "unit": "points",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 70,
          "unit": "points",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 69,
          "unit": "points",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 68,
          "unit": "points",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 66,
          "unit": "points",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 69,
          "unit": "points",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 68,
          "unit": "points",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 67,
          "unit": "points",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 66,
          "unit": "points",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 65,
          "unit": "points",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Healthcare & Medical Index",
          "value": 70,
          "unit": "points",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1756,
          "unit": "Elo",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1699,
          "unit": "Elo",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1677,
          "unit": "Elo",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1645,
          "unit": "Elo",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1614,
          "unit": "Elo",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 91.8,
          "unit": "percent",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 85.7,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 83.7,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 82.1,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 79.4,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 73.7,
          "unit": "percent",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 68.7,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 67.7,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 66.2,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 64.6,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 50.9,
          "unit": "percent",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 53.2,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 53.2,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 52.9,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 54.3,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 42,
          "unit": "percent",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 41.8,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 42.2,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 41,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 42,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 75.9,
          "unit": "percent",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 74.8,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 73.4,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 70.9,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 68.6,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 34.4,
          "unit": "percent",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 25.3,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 24.4,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 25,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 23.3,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 80,
          "unit": "percent",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 73.3,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 71.9,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 62.4,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 65.7,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 165.43,
          "unit": "s",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 27.65,
          "unit": "s",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 15.62,
          "unit": "s",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 11.53,
          "unit": "s",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 10.28,
          "unit": "s",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 311.53,
          "unit": "s",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 86.94,
          "unit": "s",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 70.24,
          "unit": "s",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 54.58,
          "unit": "s",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 55.33,
          "unit": "s",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 200000,
          "unit": "tokens",
          "effort": "max",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 68200,
          "unit": "tokens",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 44800,
          "unit": "tokens",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 34400,
          "unit": "tokens",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 30900,
          "unit": "tokens",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Anthropic, AA v5.1.1 Default Fallback",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode 2.0 Main",
          "value": 57.6,
          "unit": "percent",
          "effort": "xhigh",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 73,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 79.3,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Harvey LAB 2.0",
          "value": 2219,
          "unit": "Elo",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA Intelligence Index v5.1",
          "value": 65,
          "unit": "points",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench 1.5",
          "value": 63,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HealthBench Professional (AA raw)",
          "value": 76.7,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "BenchCAD 2.1 (with tools)",
          "value": 91.4,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "RoboDojo Sim",
          "value": 82.2,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "CVE Rediscovery (safeguards off)",
          "value": 91.2,
          "unit": "percent",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Computational materials science",
          "value": 56.6,
          "unit": "points",
          "effort": "max",
          "source": "claude56Launch",
          "nature": "vendor",
          "configuration": "Tabela de lançamento, maior esforço publicado salvo indicação; não fundir com AA independente.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "BenchCAD 2.1 (without tools)",
          "value": 89.5,
          "unit": "percent",
          "effort": "max",
          "configuration": "100 problemas Core; código/render em loop, até 60 rodadas e 500k tokens. Sem shell/editor/zoom; não é Blender.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "CursorBench",
          "value": 63.9,
          "unit": "percent",
          "effort": "max",
          "configuration": "System Card §8.7; fallback em parte das execuções.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ArXivMath (sem ferramentas)",
          "value": 92.9,
          "unit": "percent",
          "effort": "max",
          "configuration": "System Card tabela 8.1; configuração conforme nota da fonte.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ArXivMath (com ferramentas)",
          "value": 96.4,
          "unit": "percent",
          "effort": "max",
          "configuration": "System Card tabela 8.1; configuração conforme nota da fonte.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "STEM Professor Bench",
          "value": 76.6,
          "unit": "percent",
          "effort": "max",
          "configuration": "Avaliação pré-lançamento sem classificador de cripto; não equivale à API padrão.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE-Diamond (sem ferramentas; System Card)",
          "value": 78.5,
          "unit": "percent",
          "effort": "max",
          "configuration": "Não mesclar AA independente.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HLE-Diamond (com ferramentas; System Card)",
          "value": 90.2,
          "unit": "percent",
          "effort": "max",
          "configuration": "Não mesclar AA independente.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "OSWorld 2.1 offline (partial)",
          "value": 89.9,
          "unit": "percent",
          "effort": "max",
          "configuration": "82 tarefas; cinco tentativas; sem fallback; 22 tarefas com possíveis vazamentos no treino.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "OSWorld 2.1 offline (strict)",
          "value": 57.6,
          "unit": "percent",
          "effort": "max",
          "configuration": "Mesmo subconjunto; pass@1 estrito. Sem fallback.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GDPval-AA v2.1 (System Card)",
          "value": 1766,
          "unit": "Elo",
          "effort": "max",
          "configuration": "Regressão vs 5.5 (1866/1838); avaliação profissional.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "AA-Briefcase v1.1 (System Card)",
          "value": 1758,
          "unit": "Elo",
          "effort": "max",
          "configuration": "Snapshot pré-lançamento; não substituir AA atual. 5.5: 1789/1804.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "HealthBench Professional (ajustado)",
          "value": 73.9,
          "unit": "percent",
          "effort": "max",
          "configuration": "Valor entre parênteses na tabela 8.1; distinto de raw.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ARC-AGI-3 Standard",
          "value": 81.4,
          "unit": "percent",
          "effort": "max",
          "configuration": "ARC Prize; Sonnet snapshot anterior ao lançamento.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ARC-AGI-3 Standard",
          "value": 86.6,
          "unit": "percent",
          "effort": "xhigh",
          "configuration": "ARC Prize; Sonnet snapshot anterior ao lançamento.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ARC-AGI-3 Provider Adapter",
          "value": 100,
          "unit": "percent",
          "effort": "max",
          "configuration": "Harness específico; Sonnet snapshot anterior ao lançamento.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "ARC-AGI-3 Provider Adapter",
          "value": 100,
          "unit": "percent",
          "effort": "xhigh",
          "configuration": "Harness específico; Sonnet snapshot anterior ao lançamento.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "GMMLU (42 idiomas)",
          "value": 95.1,
          "unit": "percent",
          "effort": "max",
          "configuration": "Sem ferramentas; 0,3% bloqueadas/sem resposta excluídas; um trial.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "MILU (11 idiomas)",
          "value": 94.1,
          "unit": "percent",
          "effort": "max",
          "configuration": "Sem ferramentas; bloqueios excluídos; cinco trials.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "FrontierCode 2.0 Main",
          "value": 55.7,
          "unit": "percent",
          "effort": "low",
          "configuration": "Cognition; Opus $1,28/tarefa, Sonnet $0,48; sem fallback.",
          "source": "claude56System",
          "nature": "vendor",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "DeepRSI v1.1",
          "value": 1987,
          "unit": "elo",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Stirrup; 13 tarefas, 48h ou 3500 turns; Elo base 1000; penalização de violação de regras.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "DeepRSI v1.1 custo por tarefa",
          "value": 150,
          "unit": "USD",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Tokens somente, GPU separada; custos da notícia arredondados exceto Opus 5.5.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        }
      ],
      "modelCard": "https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf",
      "technicalSections": [
        {
          "title": "API, comportamento e migração",
          "rows": [
            [
              "Thinking",
              "Adaptativo sempre ativo; effort low/medium/high/xhigh/max; default medium",
              "opus56Api"
            ],
            [
              "Latência comparativa",
              "Moderada",
              "opus56Api"
            ],
            [
              "Limites",
              "1M contexto; 128K saída; corte de treino e conhecimento confiável outubro 2026",
              "opus56Api"
            ],
            [
              "Compatibilidade",
              "Não aceita between_tools; prefill e alguns parâmetros de sampling retornam 400; blocos de thinking vinculados à conversa; JSON Schema estrito.",
              "opus56Changes"
            ],
            [
              "Retenção",
              "30 dias, salvo organizações elegíveis a ZDR; pedido incompatível pode retornar 400. Microsoft Foundry requer hospedagem Anthropic.",
              "opus56Api"
            ],
            [
              "Fallback",
              "Proteções podem redirecionar requisições restritas a modelos anteriores; AA mede Default Fallback.",
              "claude56Launch"
            ]
          ]
        },
        {
          "title": "Plataformas e IDs",
          "rows": [
            [
              "Claude API",
              "claude-opus-5-6",
              "opus56Api"
            ],
            [
              "Amazon Bedrock",
              "global.anthropic.claude-opus-5-6",
              "opus56Api"
            ],
            [
              "Claude Platform on AWS",
              "claude-opus-5-6",
              "opus56Api"
            ],
            [
              "Google Cloud (Google / Anthropic managed)",
              "claude-opus-5-6",
              "opus56Api"
            ],
            [
              "Microsoft Foundry",
              "claude-opus-5-6",
              "opus56Api"
            ],
            [
              "Claude app / Claude Code",
              "Disponibilidade depende de plano e rollout",
              "claude56Launch"
            ],
            [
              "OpenRouter",
              "anthropic/claude-opus-5.6",
              "openrouter56"
            ],
            [
              "OpenCode Go",
              "N/D; não confundir Console com Go",
              "consoleDec30"
            ]
          ]
        },
        {
          "title": "3D, visão e uso no Blender",
          "rows": [
            [
              "BenchCAD com ferramentas",
              "91,4%; ante 65,3% no 5.5",
              "claude56System"
            ],
            [
              "BenchCAD sem ferramentas",
              "89,5%; ante 49,0% no 5.5",
              "claude56System"
            ],
            [
              "Blender",
              "Demonstração oficial: animação Golden Gate Bridge com mouse/teclado, sem código; sem nota comparável.",
              "claude56Launch"
            ],
            [
              "Geração de malhas",
              "Indireta via código, CAD ou controle de aplicativos; não gera mesh nativa.",
              "opus56Api"
            ],
            [
              "Colab / hardware",
              "Somente API; GPU não necessária para inferência remota. Pesos, parâmetros, VRAM, quantização N/D.",
              "opus56Api"
            ]
          ]
        },
        {
          "title": "Pontos fortes, regressões e cautelas",
          "rows": [
            [
              "GDPval-AA v2.1",
              "1766 vs 1866 (5.5)",
              "claude56System"
            ],
            [
              "AA-Briefcase v1.1",
              "1758 vs 1789 (5.5)",
              "claude56System"
            ],
            [
              "FrontierCode-AA 2.0",
              "Low 54,3%; Max 50,9%",
              "opus56AA"
            ],
            [
              "Interpretação",
              "Não assumir que mais esforço melhora todos os testes; comparações de harnesses diferentes não são equivalentes.",
              "claude56System"
            ]
          ]
        }
      ],
      "pricingVariants": [
        {
          "id": "fast-google-cloud",
          "label": "Fast — Google Cloud (Anthropic managed; até 2,5×)",
          "apiId": "claude-opus-5-6",
          "input": 8,
          "output": 40,
          "cacheRead": null,
          "source": "claude56Launch"
        }
      ]
    },
    {
      "id": "gemini-helium",
      "name": "Gemini Helium",
      "family": "Gemini",
      "provider": "Google",
      "released": "2026-12-18",
      "contextTokens": 1048576,
      "maxOutputTokens": 65536,
      "modalities": [
        "text",
        "image",
        "audio",
        "video",
        "document"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "heliumLaunch",
        "heliumGuide",
        "heliumChangelog",
        "heliumModels",
        "heliumPricing",
        "heliumThinking",
        "aa51Method",
        "aa51Models",
        "heliumAACommunity",
        "heliumGoCheck",
        "heliumConsoleCheck",
        "heliumApi",
        "opus56AA",
        "heliumLaunchDec30",
        "consoleDec30",
        "heliumCloudGuideDec30",
        "heliumCard",
        "heliumAA",
        "heliumEval",
        "openrouter56"
      ],
      "predecessor": "gemini-4-hydrogen",
      "apiId": "gemini-helium",
      "longDecodeTokens": 1048576,
      "contextUnified": true,
      "thinkingLevels": [
        "minimal",
        "low",
        "medium",
        "high",
        "xhigh"
      ],
      "defaultThinking": "high",
      "pricing": {
        "input": 1.5,
        "cacheRead": 0.075,
        "output": 7.5,
        "source": "heliumPricing",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-18",
        "batch": {
          "input": 0.75,
          "cacheRead": 0.0375,
          "output": 3.75
        },
        "flex": {
          "input": 0.75,
          "cacheRead": 0.0375,
          "output": 3.75
        },
        "priority": {
          "input": 2.7,
          "cacheRead": 0.135,
          "output": 13.5
        },
        "freeTier": true,
        "freeTierNote": "Standard e Priority constam como gratuitos na coluna Free, sujeitos aos limites; Batch e Flex indisponíveis no Free. Não pressupor quota."
      },
      "efforts": {
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 55,
          "costUsd": 3.78,
          "minutes": 12.8,
          "benchmarkVersion": "5.1.1",
          "source": "opus56AA",
          "observedAt": "2026-12-30",
          "terminal": 62.1,
          "frontier": 40.2,
          "automation": 85.2,
          "codingSource": "opus56AA"
        },
        "high": {
          "effort": "high",
          "intelligence": 50,
          "costUsd": 2.25,
          "minutes": 7.7,
          "benchmarkVersion": "5.1.1",
          "source": "opus56AA",
          "observedAt": "2026-12-30",
          "terminal": 58.6,
          "frontier": 37.1,
          "automation": 80.5,
          "codingSource": "opus56AA"
        },
        "medium": {
          "effort": "medium",
          "intelligence": 40,
          "costUsd": 0.91,
          "minutes": 3.5,
          "benchmarkVersion": "5.1.1",
          "source": "opus56AA",
          "observedAt": "2026-12-30",
          "terminal": 39.4,
          "frontier": 23.8,
          "automation": 69.8,
          "codingSource": "opus56AA"
        },
        "low": {
          "effort": "low",
          "intelligence": 25,
          "costUsd": 0.27,
          "minutes": 1.2,
          "benchmarkVersion": "5.1.1",
          "source": "opus56AA",
          "observedAt": "2026-12-30",
          "terminal": 9.6,
          "frontier": 9.6,
          "automation": 60.7,
          "codingSource": "opus56AA"
        },
        "minimal": {
          "effort": "minimal",
          "intelligence": 21,
          "costUsd": 0.18,
          "minutes": 0.9,
          "benchmarkVersion": "5.1.1",
          "source": "opus56AA",
          "observedAt": "2026-12-30",
          "terminal": 7.1,
          "frontier": 6.1,
          "automation": 57.6,
          "codingSource": "opus56AA"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "AA Intelligence Index v5.1",
          "value": 55,
          "unit": "points",
          "source": "heliumLaunch",
          "effort": "xhigh",
          "nature": "vendor",
          "configuration": "AA independente citado pelo fabricante; não comparável diretamente a v5.0.2.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "AA Intelligence Index v5.1",
          "value": 50,
          "unit": "points",
          "source": "heliumLaunch",
          "effort": "high",
          "nature": "vendor",
          "configuration": "Derivado da afirmação de igualdade entre configuração padrão high e Hydrogen xhigh 50; não tabela AA individual.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "AA Intelligence Index v5.1 — relato comunitário",
          "value": 21,
          "unit": "points",
          "source": "heliumAACommunity",
          "effort": "minimal",
          "nature": "secondary",
          "configuration": "Provisório; confirmação direta AA pendente.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "AA Intelligence Index v5.1 — relato comunitário",
          "value": 25,
          "unit": "points",
          "source": "heliumAACommunity",
          "effort": "low",
          "nature": "secondary",
          "configuration": "Provisório; confirmação direta AA pendente.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Tempo AA por tarefa",
          "value": 0.8,
          "unit": "min",
          "source": "aa51Models",
          "effort": "minimal",
          "nature": "independent",
          "configuration": "Resumo público AA 18/12.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Custo AA por tarefa — relato comunitário",
          "value": 3.8,
          "unit": "USD",
          "source": "heliumAACommunity",
          "effort": "xhigh",
          "nature": "secondary",
          "configuration": "Provisório; confirmação direta AA pendente.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "AutomationBench v1.5 (Zapier)",
          "value": 52,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Anúncio; não confundir com execução AutomationBench-AA.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Code Arena WebDev",
          "value": 1755,
          "unit": "elo",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Arena citado pelo Google; esforço não explicitado.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Agent Arena Index",
          "value": 1284,
          "unit": "elo",
          "source": "heliumLaunch",
          "effort": "xhigh",
          "nature": "vendor",
          "configuration": "Arena citado pelo Google.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Agent Arena custo mediano",
          "value": 1.25,
          "unit": "USD",
          "source": "heliumLaunch",
          "effort": "xhigh",
          "nature": "vendor",
          "configuration": "Mediana por tarefa.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Agent Arena redução do tempo mediano",
          "value": 43,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "xhigh",
          "nature": "vendor",
          "configuration": "vs Hydrogen xhigh.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Agent Arena redução do custo mediano",
          "value": 17,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "xhigh",
          "nature": "vendor",
          "configuration": "vs Hydrogen xhigh.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "SWE-sweep — mini-SWE",
          "value": 9.1,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "xhigh",
          "nature": "vendor",
          "configuration": "Harness mini-SWE.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "SWE-sweep — Antigravity CLI",
          "value": 18.9,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "xhigh",
          "nature": "vendor",
          "configuration": "Subagentes paralelos; não comparar diretamente ao mini-SWE.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "TrustyWebBench v1.8",
          "value": 7.5,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Avaliação interna Google.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "AA-Briefcase",
          "value": 1753,
          "unit": "elo",
          "source": "heliumLaunch",
          "effort": "xhigh",
          "nature": "vendor",
          "configuration": "AA reproduzido no anúncio; posição 4.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 64.7,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "xhigh",
          "nature": "vendor",
          "configuration": "Anúncio Google.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Agents’ Last Exam",
          "value": 74.3,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Anúncio Google.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "GraphWalks 256K–1M",
          "value": 86.8,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Anúncio Google.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Brasswork Bastion — redução de tempo",
          "value": 36.1,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Demo 3D WebGL, vs Hydrogen; não benchmark Blender.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Brasswork Bastion — redução de tokens entrada",
          "value": 56.7,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Demo 3D WebGL, vs Hydrogen.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Parking Bench 3D — redução de tempo",
          "value": 15.9,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Cinco puzzles, demo Google.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Parking Bench 3D — redução de tokens totais",
          "value": 30.2,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Cinco puzzles, demo Google.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Live coding — redução de custo (mín.)",
          "value": 20,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "medium",
          "nature": "vendor",
          "configuration": "Interno; faixa 20–30% vs Hydrogen.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Live coding — redução de custo (máx.)",
          "value": 30,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "medium",
          "nature": "vendor",
          "configuration": "Interno; faixa 20–30% vs Hydrogen.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Live coding — redução de releituras",
          "value": 54,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Interno vs Hydrogen.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Live coding — redução cancelamentos/reversões",
          "value": 40,
          "unit": "percent",
          "source": "heliumLaunch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Interno vs Hydrogen.",
          "observedAt": "2026-12-18"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 64,
          "unit": "points",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 60,
          "unit": "points",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 55,
          "unit": "points",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 47,
          "unit": "points",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Finance & Accounting Index",
          "value": 41,
          "unit": "points",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 66,
          "unit": "points",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 62,
          "unit": "points",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 56,
          "unit": "points",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 47,
          "unit": "points",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Strategy & Ops Index",
          "value": 42,
          "unit": "points",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 63,
          "unit": "points",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 60,
          "unit": "points",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 55,
          "unit": "points",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 45,
          "unit": "points",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Legal Index",
          "value": 38,
          "unit": "points",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Healthcare & Medical Index",
          "value": 59,
          "unit": "points",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1752,
          "unit": "Elo",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1654,
          "unit": "Elo",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1516,
          "unit": "Elo",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1198,
          "unit": "Elo",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1132,
          "unit": "Elo",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 85.2,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 80.5,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 69.8,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 60.7,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench-AA v1.5",
          "value": 57.6,
          "unit": "percent",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 62.1,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 58.6,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 39.4,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 9.6,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 7.1,
          "unit": "percent",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 40.2,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 37.1,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 23.8,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 9.6,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 6.1,
          "unit": "percent",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 37.4,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 36.4,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 42,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 38,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GDP.pdf v1.1",
          "value": 32.6,
          "unit": "percent",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 64.7,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 57.1,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 45,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 33.7,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 27.1,
          "unit": "percent",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 20.1,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 11.3,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 6.7,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 1.8,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 1,
          "unit": "percent",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 62.4,
          "unit": "percent",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 51.4,
          "unit": "percent",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 31.4,
          "unit": "percent",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 2.4,
          "unit": "percent",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 1.9,
          "unit": "percent",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 32.64,
          "unit": "s",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 15.24,
          "unit": "s",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 7.17,
          "unit": "s",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 3.46,
          "unit": "s",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 3.03,
          "unit": "s",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 93.72,
          "unit": "s",
          "effort": "xhigh",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 53.12,
          "unit": "s",
          "effort": "high",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 26.92,
          "unit": "s",
          "effort": "medium",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 15.93,
          "unit": "s",
          "effort": "low",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tempo end-to-end (single request)",
          "value": 13.31,
          "unit": "s",
          "effort": "minimal",
          "source": "opus56AA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 166000,
          "unit": "tokens",
          "effort": "xhigh",
          "source": "heliumAA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 96400,
          "unit": "tokens",
          "effort": "high",
          "source": "heliumAA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 44300,
          "unit": "tokens",
          "effort": "medium",
          "source": "heliumAA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 13900,
          "unit": "tokens",
          "effort": "low",
          "source": "heliumAA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 10800,
          "unit": "tokens",
          "effort": "minimal",
          "source": "heliumAA",
          "nature": "independent",
          "configuration": "API Google, snapshot AA v5.1.1",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AA Intelligence Index v5.1",
          "value": 55,
          "unit": "points",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "SWE-sweep mini-SWE",
          "value": 9.1,
          "unit": "percent",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "SWE-sweep Antigravity CLI",
          "value": 18.9,
          "unit": "percent",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench 4.1 cheating adjusted",
          "value": 60,
          "unit": "percent",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Agents' Last Exam v1.1 ALE Claw",
          "value": 74.3,
          "unit": "percent",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "AutomationBench v1.5 Pass^5",
          "value": 52,
          "unit": "percent",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "MKA Climb WSR",
          "value": 53.8,
          "unit": "percent",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Video-MME-v2 group score",
          "value": 64.6,
          "unit": "percent",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "GraphWalks 256k–1M BFS F1",
          "value": 86.8,
          "unit": "percent",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Terminal-Bench Science 0.1 native harness",
          "value": 61,
          "unit": "percent",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 64.7,
          "unit": "percent",
          "effort": "reported",
          "source": "heliumCard",
          "nature": "vendor",
          "configuration": "Model card dezembro; harness e esforço conforme fonte.",
          "observedAt": "2026-12-30"
        },
        {
          "benchmark": "Agent Arena Index",
          "value": 1284,
          "unit": "Elo",
          "effort": "xhigh",
          "source": "heliumLaunchDec30",
          "nature": "vendor",
          "configuration": "Google reporta Arena; Hydrogen 1265. Mediana $1,25/tarefa Helium, 43% menos tempo e 17% menos custo que Hydrogen.",
          "observedAt": "2026-12-30"
        }
      ],
      "notes": "Contexto unificado entrada+saída; 65.536 por segmento, long decode até 1.048.576 menos entrada. HIGH padrão; MINIMAL só API, não Antigravity. thinking_budget rejeitado; sampling fixo. Cache implícito a partir de 4096 tokens, desconto 95%. Regiões global/us. Entrada de áudio/vídeo/documentos; saída texto, não mídia/mesh. Demo 3D interativa não mede geometria Blender. Colab via API. Snapshot de 18/12: GA free e paid; Interactions API e generateContent. Entrada texto, imagem, áudio, vídeo, PDF/Office/OpenDocument; saída texto. Contexto compartilhado 1.048.576, 65.536 por chamada síncrona, long decode até 1M via background/continuação. Minimal é quase desligado, não none; High padrão. PDF page_image 288 DPI por padrão; page_text opcional cobrado. Vídeo auto por padrão em SDK suportado síncrono; background cai em static salvo auto explícito. Cache implícito; tokens de thinking cobrados como saída. Parâmetros e arquitetura detalhada não confirmados no lançamento; não há pesos públicos. Sem oferta Go/Console identificada em 18/12 (Console listado em 30/12; Go segue N/D); sem notas Blender confirmadas. AA v5.1 de lançamento preservado; AA v5.1.1 medido em 30/12 e separado de 5.0.2. Demos CAD, STL e WebGL não são avaliações de malha.",
      "supportedEfforts": [
        "minimal",
        "low",
        "medium",
        "high",
        "xhigh"
      ],
      "defaultEffort": "high",
      "recommendedEffort": "high",
      "apiReleased": "2026-12-18",
      "weightAvailability": "Pesos e parâmetros não publicados",
      "knowledgeCutoff": "2026-03",
      "api": {
        "id": "gemini-helium",
        "source": "heliumApi",
        "contextTokens": 1048576,
        "maxOutputTokens": 65536,
        "input": [
          "text",
          "image",
          "audio",
          "video",
          "document"
        ],
        "output": [
          "text"
        ],
        "longDecodeTokens": 1048576
      },
      "license": "Proprietária",
      "modelCard": "https://deepmind.google/models/model-cards/gemini-helium/",
      "technicalSections": [
        {
          "title": "API, ferramentas e disponibilidade",
          "rows": [
            [
              "Status / regiões",
              "GA 18/12/2026; global/us; acesso empresarial verificado conforme região; EU não suportado.",
              "heliumApi"
            ],
            [
              "APIs",
              "GenerateContent, Interactions, Count Tokens, Chat Completions; Live e Decisions não suportadas.",
              "heliumApi"
            ],
            [
              "Ferramentas",
              "Function calling, code execution, grounding, URL context, computer use, tool search (preview), RAG Engine; tuning não suportado.",
              "heliumApi"
            ],
            [
              "Thinking",
              "MINIMAL, LOW, MEDIUM, HIGH (default), XHIGH; thinking_budget retorna 400.",
              "heliumCloudGuideDec30"
            ],
            [
              "Sampling fixo",
              "temperature 1; topP 0,95; topK 64; candidateCount 1.",
              "heliumApi"
            ],
            [
              "Consumo",
              "Standard/Priority PayGo, Batch, Provisioned Throughput, Deferred; fixed quota não suportada. Tarifas especiais N/D.",
              "heliumApi"
            ],
            [
              "Contexto/cache",
              "1.048.576 combinado entrada, thinking e saída; 65.536 por segmento. Cache implícito durável, prefixo 4.096+, desconto 95%; sem cache explícito.",
              "heliumCloudGuideDec30"
            ],
            [
              "Tarifas alternativas / Free",
              "Standard $1,50/$7,50; Batch e Flex $0,75/$3,75; Priority $2,70/$13,50. Standard e Priority constam gratuitos na coluna Free, sujeitos a limites; não pressupor quota.",
              "heliumPricing"
            ],
            [
              "PDF e vídeo",
              "PDF page_image 288 DPI padrão; page_text opcional cobrado. Vídeo auto em SDK suportado síncrono; background pode usar static salvo auto explícito.",
              "heliumGuide"
            ]
          ]
        },
        {
          "title": "Multimodalidade e limites de arquivos",
          "rows": [
            [
              "Imagem/documentos",
              "Até 3.000 combinados, 3.000 páginas/arquivo; 6.500 arquivos incluindo texto; OCR de PDF escaneado não padrão.",
              "heliumApi"
            ],
            [
              "Documentos",
              "PDF, texto, Word, PowerPoint, Excel, OpenDocument; formatos e limites dependem da API.",
              "heliumApi"
            ],
            [
              "Vídeo",
              "10 vídeos, cerca de 45 min com áudio / 60 sem; AUTO seleciona STATIC/AGENTIC; 70 tokens/frame padrão.",
              "heliumApi"
            ],
            [
              "Áudio",
              "Aproximadamente 8,4 h ou 1M tokens; transcrição, tradução, resumo. Guia informa 1 áudio por chamada; ficha informa 1.000 arquivos. Divergência documental; não extrapolar.",
              "heliumCloudGuideDec30"
            ],
            [
              "Limites de payload",
              "GenerateContent 500 MiB comprimido; Interactions 256 MiB síncrono/streaming; deferred 9,75 MiB descomprimido; 100 URIs gs:// em Interactions.",
              "heliumApi"
            ],
            [
              "Saída",
              "Texto; sem geração nativa de imagem, vídeo, áudio ou mesh.",
              "heliumApi"
            ]
          ]
        },
        {
          "title": "Plataformas, 3D e Colab",
          "rows": [
            [
              "API / AI Studio / Antigravity",
              "gemini-helium; Minimal não disponível em Antigravity.",
              "heliumCloudGuideDec30"
            ],
            [
              "Gemini app / AI Mode",
              "Rollout; AI Mode e recursos Workspace selecionados para Pro/Ultra.",
              "heliumLaunchDec30"
            ],
            [
              "OpenRouter",
              "google/gemini-helium; tarifa consultada $1,50 / $7,50.",
              "openrouter56"
            ],
            [
              "OpenCode Go",
              "N/D; Console listado separadamente.",
              "consoleDec30"
            ],
            [
              "3D",
              "Brasswork Bastion: 36,1% menos tempo, 56,7% menos tokens de entrada vs Hydrogen; demo, não benchmark de mesh.",
              "heliumLaunchDec30"
            ],
            [
              "Colab / hardware",
              "Inferência remota via API; GPU local desnecessária. Pesos, parâmetros, quantização e VRAM N/D.",
              "heliumApi"
            ],
            [
              "Histórico Console",
              "Não listado na consulta de 18/12; listado na documentação de 30/12. Go segue não confirmado.",
              "heliumConsoleCheck"
            ]
          ]
        },
        {
          "title": "Limitações e governança",
          "rows": [
            [
              "Variante Helium for cyber",
              "Endpoint distinto, restrito a acesso autorizado; não equivale ao modelo padrão nem às ofertas de revenda.",
              "heliumApi"
            ],
            [
              "Retenção / segurança",
              "Política e controles dependem da superfície; conferir termos de Frontier Model.",
              "heliumApi"
            ],
            [
              "Custo e qualidade",
              "Maior esforço pode aumentar tokens, latência e custo; métricas AA mudam com o snapshot.",
              "heliumCard"
            ]
          ]
        }
      ]
    },
    {
      "id": "gpt-6-3-astra",
      "name": "GPT-6.3 Astra",
      "family": "GPT",
      "provider": "OpenAI",
      "released": "2026-12-11",
      "apiReleased": "2026-12-11",
      "contextTokens": 1050000,
      "maxInputTokens": 922000,
      "maxOutputTokens": 128000,
      "api": {
        "id": "gpt-6.3-astra",
        "source": "apiAstra63",
        "contextTokens": 1050000,
        "maxInputTokens": 922000,
        "maxOutputTokens": 128000,
        "input": [
          "text",
          "image",
          "audio",
          "video"
        ],
        "output": [
          "text"
        ]
      },
      "apiId": "gpt-6.3-astra",
      "modalities": [
        "text",
        "image",
        "audio",
        "video"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": false,
      "license": "Proprietária",
      "weightAvailability": "Pesos e número de parâmetros não publicados",
      "knowledgeCutoff": "2026-05-18",
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "persistentMode": true,
      "status": "released",
      "sourceIds": [
        "apiAstra63",
        "astra63Launch",
        "astra63AA",
        "astra63AAProvider",
        "astra63System",
        "astra63Unify",
        "astra63Picker",
        "astra63Work",
        "astra63Console",
        "astra63Enterprise",
        "astra63Compare",
        "astra63ValsDec15",
        "astraValsEffort",
        "deepRSI",
        "deepRSIArticle"
      ],
      "predecessor": "gpt-6-2-astra",
      "notes": "Áudio nativo na Responses API; vídeo analisado via ferramenta Video Understanding (não endpoint de geração). Saída nativa texto; imagens/artefatos por ferramentas. Persistent em Codex/Responses API, não enviar reasoning.effort=persistent. Fast 2× tarifa, sem Ultrafast. OpenAI relata 25% maior velocidade de serving e 3× franquia em Plus/Pro/Business. Work e Codex elegíveis; 6 Pro no Chat não deve ser renomeado. Pesos fechados: Colab somente via API. Avaliações de lançamento e AA independente preservadas separadamente.",
      "pricing": {
        "input": 8,
        "cacheRead": 0.4,
        "output": 40,
        "cacheWrite30m": 10,
        "cacheWrite12h": 20,
        "source": "apiAstra63",
        "unit": "USD/1M tokens",
        "surface": "API direta Standard; texto; acima de 272k toda requisição é recalculada",
        "longContext": {
          "threshold": 272000,
          "input": 16,
          "cacheRead": 0.8,
          "output": 60,
          "cacheWrite30m": 20,
          "cacheWrite12h": 40
        },
        "fastMultiplier": 2,
        "batchMultiplier": 0.5,
        "effectiveFrom": "2026-12-11"
      },
      "efforts": {
        "low": {
          "effort": "low",
          "intelligence": 43,
          "costUsd": 0.39,
          "minutes": 1,
          "benchmarkVersion": "5.0.2",
          "source": "astra63AAProvider",
          "observedAt": "2026-12-12",
          "terminal": 48.5,
          "frontier": 23.3,
          "automation": 64.8,
          "codingSource": "astra63Compare"
        },
        "medium": {
          "effort": "medium",
          "intelligence": 57,
          "costUsd": 1.01,
          "minutes": 2.2,
          "benchmarkVersion": "5.0.2",
          "source": "astra63AAProvider",
          "observedAt": "2026-12-12",
          "terminal": 60.6,
          "frontier": 44.8,
          "automation": 72.3,
          "codingSource": "astra63Compare"
        },
        "high": {
          "effort": "high",
          "intelligence": 61,
          "costUsd": 1.95,
          "minutes": 4.1,
          "benchmarkVersion": "5.0.2",
          "source": "astra63AAProvider",
          "observedAt": "2026-12-12",
          "terminal": 64.1,
          "frontier": 45,
          "automation": 74.1,
          "codingSource": "astra63Compare"
        },
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 62,
          "costUsd": 2.74,
          "minutes": 5.6,
          "benchmarkVersion": "5.0.2",
          "source": "astra63AAProvider",
          "observedAt": "2026-12-12",
          "terminal": 66.7,
          "frontier": 44.6,
          "automation": 74.7,
          "codingSource": "astra63Compare"
        },
        "max": {
          "effort": "max",
          "intelligence": 64,
          "costUsd": 6.13,
          "minutes": 12.5,
          "benchmarkVersion": "5.0.2",
          "source": "astra63AAProvider",
          "observedAt": "2026-12-12",
          "terminal": 66.2,
          "frontier": 48.4,
          "automation": 76.2,
          "codingSource": "astra63Compare"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 2.33,
          "unit": "s",
          "effort": "low",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA velocidade de saída",
          "value": 53,
          "unit": "tok/s",
          "effort": "low",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 3130,
          "unit": "tokens",
          "effort": "low",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AutomationBench-AA",
          "value": 64.8,
          "unit": "percent",
          "effort": "low",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 2.79,
          "unit": "s",
          "effort": "medium",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA velocidade de saída",
          "value": 59,
          "unit": "tok/s",
          "effort": "medium",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 7940,
          "unit": "tokens",
          "effort": "medium",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AutomationBench-AA",
          "value": 72.3,
          "unit": "percent",
          "effort": "medium",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 7.02,
          "unit": "s",
          "effort": "high",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA velocidade de saída",
          "value": 57,
          "unit": "tok/s",
          "effort": "high",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 14000,
          "unit": "tokens",
          "effort": "high",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AutomationBench-AA",
          "value": 74.1,
          "unit": "percent",
          "effort": "high",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 15.91,
          "unit": "s",
          "effort": "xhigh",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA velocidade de saída",
          "value": 60,
          "unit": "tok/s",
          "effort": "xhigh",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 20200,
          "unit": "tokens",
          "effort": "xhigh",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AutomationBench-AA",
          "value": 74.7,
          "unit": "percent",
          "effort": "xhigh",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA primeiro token da resposta",
          "value": 93.76,
          "unit": "s",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA velocidade de saída",
          "value": 60,
          "unit": "tok/s",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 44600,
          "unit": "tokens",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AutomationBench-AA",
          "value": 76.2,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA Intelligence Index v5.0.2",
          "value": 63,
          "unit": "points",
          "effort": "persistent",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "Persistent: protocolo separado, não reasoning.effort; custo/tempo N/D",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA tokens de saída por tarefa",
          "value": 83500,
          "unit": "tokens",
          "effort": "persistent",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "API OpenAI; snapshot 12/12",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AutomationBench-AA",
          "value": 74.8,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1169,
          "unit": "Elo",
          "effort": "low",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1489,
          "unit": "Elo",
          "effort": "medium",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1646,
          "unit": "Elo",
          "effort": "high",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1691,
          "unit": "Elo",
          "effort": "xhigh",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1755,
          "unit": "Elo",
          "effort": "max",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1737,
          "unit": "Elo",
          "effort": "persistent",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Omniscience Accuracy",
          "value": 58.7,
          "unit": "percent",
          "effort": "low",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Omniscience Accuracy",
          "value": 60.4,
          "unit": "percent",
          "effort": "medium",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Omniscience Accuracy",
          "value": 62.8,
          "unit": "percent",
          "effort": "high",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Omniscience Accuracy",
          "value": 65.2,
          "unit": "percent",
          "effort": "xhigh",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Omniscience Accuracy",
          "value": 65.4,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Omniscience Accuracy",
          "value": 66.2,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "GDP.pdf All-pass",
          "value": 33.4,
          "unit": "percent",
          "effort": "low",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "GDP.pdf All-pass",
          "value": 32.4,
          "unit": "percent",
          "effort": "medium",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "GDP.pdf All-pass",
          "value": 32,
          "unit": "percent",
          "effort": "high",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "GDP.pdf All-pass",
          "value": 33.2,
          "unit": "percent",
          "effort": "xhigh",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "GDP.pdf All-pass",
          "value": 31.6,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "GDP.pdf All-pass",
          "value": 32,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "MMMU-Pro",
          "value": 85.5,
          "unit": "percent",
          "effort": "low",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "MMMU-Pro",
          "value": 85.7,
          "unit": "percent",
          "effort": "medium",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "MMMU-Pro",
          "value": 87.2,
          "unit": "percent",
          "effort": "high",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "MMMU-Pro",
          "value": 87.7,
          "unit": "percent",
          "effort": "xhigh",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "MMMU-Pro",
          "value": 88.5,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 41.9,
          "unit": "percent",
          "effort": "low",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 73.3,
          "unit": "percent",
          "effort": "medium",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 78.1,
          "unit": "percent",
          "effort": "high",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 79,
          "unit": "percent",
          "effort": "xhigh",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 82.9,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 79,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63Unify",
          "nature": "secondary",
          "configuration": "Reprodução secundária de AA via UnifyBench; não mesclar com tabela de lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-Omniscience Non-Hallucination Rate",
          "value": 33.66,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "FAQ AA; Persistent",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "CritPt v2 Hard Subset",
          "value": 71.5,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 48.1,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 74.6,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 63.6,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-PersonalityBench Conviction",
          "value": 55,
          "unit": "score",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "FAQ AA; não interpretar dimensões como porcentagem de inteligência",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-PersonalityBench Expressiveness",
          "value": 60,
          "unit": "score",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "FAQ AA; não interpretar dimensões como porcentagem de inteligência",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-PersonalityBench Imagination",
          "value": 80,
          "unit": "score",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "FAQ AA; não interpretar dimensões como porcentagem de inteligência",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-PersonalityBench Informativeness",
          "value": 39,
          "unit": "score",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "FAQ AA; não interpretar dimensões como porcentagem de inteligência",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-PersonalityBench Organization",
          "value": 22,
          "unit": "score",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "FAQ AA; não interpretar dimensões como porcentagem de inteligência",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-PersonalityBench Slop",
          "value": 9,
          "unit": "score",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "FAQ AA; não interpretar dimensões como porcentagem de inteligência",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-PersonalityBench Transparency",
          "value": 45,
          "unit": "score",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "FAQ AA; não interpretar dimensões como porcentagem de inteligência",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "AA-PersonalityBench Warmth",
          "value": 78,
          "unit": "score",
          "effort": "max",
          "source": "astra63AA",
          "nature": "independent",
          "configuration": "FAQ AA; não interpretar dimensões como porcentagem de inteligência",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Resistência jailbreak multiturno",
          "value": 88.4,
          "unit": "percent",
          "effort": "reported",
          "source": "astra63System",
          "nature": "vendor",
          "configuration": "Probabilidade estimada de resistir a todas as tentativas; GPT-6.2 Astra 80,9%.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Problemas matemáticos de pesquisa internos",
          "value": 67.3,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Launch",
          "nature": "vendor",
          "configuration": "Avaliação interna",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Problemas matemáticos de pesquisa internos",
          "value": 78.5,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63Launch",
          "nature": "vendor",
          "configuration": "Até 24h por problema; não comparar diretamente com AA",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "KernelGen 1P interno",
          "value": 60.8,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Launch",
          "nature": "vendor",
          "configuration": "Avaliação interna",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "KernelGen 1P interno",
          "value": 76.5,
          "unit": "percent",
          "effort": "persistent",
          "source": "astra63Launch",
          "nature": "vendor",
          "configuration": "Até 24h por problema; não comparar diretamente com AA",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 48.5,
          "unit": "percent",
          "effort": "low",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 23.3,
          "unit": "percent",
          "effort": "low",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 45.9,
          "unit": "percent",
          "effort": "low",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "CritPt v2 Hard Subset",
          "value": 58,
          "unit": "percent",
          "effort": "low",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 60.6,
          "unit": "percent",
          "effort": "medium",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 44.8,
          "unit": "percent",
          "effort": "medium",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 56.2,
          "unit": "percent",
          "effort": "medium",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "CritPt v2 Hard Subset",
          "value": 66.5,
          "unit": "percent",
          "effort": "medium",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 64.1,
          "unit": "percent",
          "effort": "high",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 45,
          "unit": "percent",
          "effort": "high",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 66,
          "unit": "percent",
          "effort": "high",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "CritPt v2 Hard Subset",
          "value": 70.5,
          "unit": "percent",
          "effort": "high",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 66.7,
          "unit": "percent",
          "effort": "xhigh",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 44.6,
          "unit": "percent",
          "effort": "xhigh",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 69.1,
          "unit": "percent",
          "effort": "xhigh",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "CritPt v2 Hard Subset",
          "value": 71,
          "unit": "percent",
          "effort": "xhigh",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 66.2,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "FrontierCode-AA 2.0",
          "value": 48.4,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 73.9,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "CritPt v2 Hard Subset",
          "value": 72,
          "unit": "percent",
          "effort": "max",
          "source": "astra63Compare",
          "nature": "independent",
          "configuration": "Tabela comparativa AA, coleta 12/12; protocolo independente, não lançamento.",
          "observedAt": "2026-12-12"
        },
        {
          "benchmark": "Vals Index v2.3",
          "value": 71.74,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.13 pp; posição 1/35 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vals Finance Index",
          "value": 62.32,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.43 pp; posição 10/53 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vals Legal Index",
          "value": 75.46,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.84 pp; posição 9/44 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vals Science Index",
          "value": 73.83,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±2.34 pp; posição 1/33 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Access to Justice Benchmark",
          "value": 69.13,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±0.74 pp; posição 20/25 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Code Migration v1.1",
          "value": 91.83,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±0.98 pp; posição 1/33 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "EMB v1.1",
          "value": 78.23,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±2.37 pp; posição 1/55 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Finance Agent v2.1",
          "value": 65.95,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±2.02 pp; posição 11/53 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Immigration",
          "value": 68.61,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.48 pp; posição 8/27 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Legal Research Bench v2",
          "value": 58.17,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±3.43 pp; posição 7/46 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "MedScribe",
          "value": 88.54,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.87 pp; posição 14/113 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "MysteryMechanism",
          "value": 60.81,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±3.28 pp; posição 1/39 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "SAGE",
          "value": 93.5,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.07 pp; posição 1/32 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Public Benefits Bench v1.1",
          "value": 65.36,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.24 pp; posição 23/52 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "SRE Bench",
          "value": 82.06,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±2.38 pp; posição 1/40 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Tax Agent Bench",
          "value": 31.03,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±3.33 pp; posição 39/98 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vibe Code Bench 1-100 v1.1",
          "value": 49.28,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±5.3 pp; posição 3/13 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vibe Code Bench v1.1.1",
          "value": 85.22,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±2.62 pp; posição 1/58 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "BioMysteryBench",
          "value": 79.26,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±4.07 pp; posição 8/39 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "HLAB-Vals-1.1",
          "value": 17.08,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±3.1 pp; posição 13/51 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Autoform-Hard",
          "value": 91.07,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±3.85 pp; posição 1/11 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "IOI",
          "value": 94.44,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±5.56 pp; posição 5/49 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "LegalBench",
          "value": 89.12,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±0.37 pp; posição 1/153 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "ProgramBench",
          "value": 18.5,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±2.75 pp; posição 2/69 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "SWE-bench Multimodal",
          "value": 43.13,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±2.26 pp; posição 14/25 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 71.72,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±5.3 pp; posição 1/44 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Terminal-Bench-Science",
          "value": 81.43,
          "unit": "percent",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±4.68 pp; posição 1/52 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Custo por teste Vals Index",
          "value": 19.7,
          "unit": "USD",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Latência Vals Index",
          "value": 3398,
          "unit": "s",
          "source": "astra63ValsDec15",
          "effort": "max",
          "nature": "independent",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vals Index v2.3",
          "value": 56.3,
          "unit": "percent",
          "source": "astraValsEffort",
          "effort": "low",
          "nature": "independent",
          "configuration": "Perfil de esforço publicado pela Vals; Max consta no perfil separado.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vals Index v2.3",
          "value": 66.1,
          "unit": "percent",
          "source": "astraValsEffort",
          "effort": "medium",
          "nature": "independent",
          "configuration": "Perfil de esforço publicado pela Vals; Max consta no perfil separado.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vals Index v2.3",
          "value": 68,
          "unit": "percent",
          "source": "astraValsEffort",
          "effort": "high",
          "nature": "independent",
          "configuration": "Perfil de esforço publicado pela Vals; Max consta no perfil separado.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vals Index v2.3",
          "value": 69.2,
          "unit": "percent",
          "source": "astraValsEffort",
          "effort": "xhigh",
          "nature": "independent",
          "configuration": "Perfil de esforço publicado pela Vals; Max consta no perfil separado.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — HLAB-Vals-1.1",
          "value": -15.8,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "low",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — HLAB-Vals-1.1",
          "value": -12.1,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "medium",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — HLAB-Vals-1.1",
          "value": -9.6,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "high",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — HLAB-Vals-1.1",
          "value": -8.3,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "xhigh",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Code Migration",
          "value": -31.3,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "low",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Code Migration",
          "value": -15.1,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "medium",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Code Migration",
          "value": -9,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "high",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Code Migration",
          "value": -7.5,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "xhigh",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — ProgramBench",
          "value": -18,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "low",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — ProgramBench",
          "value": -7,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "high",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — ProgramBench",
          "value": -4.5,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "xhigh",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Vibe Code Bench",
          "value": -24,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "low",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Vibe Code Bench",
          "value": -9.9,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "medium",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Vibe Code Bench",
          "value": -11.1,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "high",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Vibe Code Bench",
          "value": -3.1,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "xhigh",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Tax Agent Bench",
          "value": -9.9,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "low",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Tax Agent Bench",
          "value": -2,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "medium",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Tax Agent Bench",
          "value": -6.5,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "high",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — Tax Agent Bench",
          "value": 3.1,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "xhigh",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — SRE Bench",
          "value": -76.7,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "low",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — SRE Bench",
          "value": -19.8,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "medium",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — SRE Bench",
          "value": 0.4,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "high",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs Max Vals — SRE Bench",
          "value": 1.1,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "xhigh",
          "nature": "independent",
          "configuration": "Diferença publicada; não é score absoluto.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Custo por teste Vals Index",
          "value": 1.68,
          "unit": "USD",
          "source": "astraValsEffort",
          "effort": "low",
          "nature": "independent",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Tempo médio Vals Index",
          "value": 6,
          "unit": "min",
          "source": "astraValsEffort",
          "effort": "low",
          "nature": "independent",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Custo por teste Vals Index",
          "value": 5.31,
          "unit": "USD",
          "source": "astraValsEffort",
          "effort": "high",
          "nature": "independent",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Tempo médio Vals Index",
          "value": 16.8,
          "unit": "min",
          "source": "astraValsEffort",
          "effort": "high",
          "nature": "independent",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs melhor anterior Vals — SWE-bench Multimodal",
          "value": -27.1,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "max",
          "nature": "independent",
          "configuration": "Astra 43.1; melhor anterior 70.2; valores arredondados.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs melhor anterior Vals — Tax Agent Bench",
          "value": -23.9,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "max",
          "nature": "independent",
          "configuration": "Astra 31; melhor anterior 54.9; valores arredondados.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs melhor anterior Vals — Public Benefits Bench",
          "value": -11.5,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "max",
          "nature": "independent",
          "configuration": "Astra 65.4; melhor anterior 76.9; valores arredondados.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Delta vs melhor anterior Vals — HLAB",
          "value": -10.8,
          "unit": "pp",
          "source": "astraValsEffort",
          "effort": "max",
          "nature": "independent",
          "configuration": "Astra 17.1; melhor anterior 27.9; valores arredondados.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "DeepRSI v1.1",
          "value": 1794,
          "unit": "elo",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Stirrup; 13 tarefas, 48h ou 3500 turns; Elo base 1000; penalização de violação de regras.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "DeepRSI v1.1 custo por tarefa",
          "value": 790,
          "unit": "USD",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Tokens somente, GPU separada; custos da notícia arredondados exceto Opus 5.5.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        }
      ],
      "capabilities": {
        "streaming": true,
        "functionCalling": true,
        "structuredOutputs": true,
        "fineTuning": false,
        "fast": true,
        "ultrafast": false,
        "tools": [
          "web search",
          "file search",
          "image generation",
          "code interpreter",
          "hosted shell",
          "apply patch",
          "skills",
          "computer use",
          "MCP",
          "video understanding",
          "tool search"
        ],
        "rateLimits": [
          [
            "Build",
            5000,
            1000000
          ],
          [
            "Launch",
            10000,
            4000000
          ],
          [
            "Grow",
            15000,
            40000000
          ]
        ]
      }
    },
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
        "apiAstra62",
        "openaiSpecsDec",
        "openaiAstraDec"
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
      "extraBenchmarks": [],
      "apiId": "gpt-6.2-astra",
      "knowledgeCutoff": "2026-05-18",
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "outputModalities": [
        "text"
      ],
      "maxInputTokens": 922000
    },
    {
      "id": "claude-fable-5-2",
      "name": "Claude Fable 5.2",
      "family": "Claude",
      "provider": "Anthropic",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": 128000,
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
        "claudeRelease",
        "claudeSpecsDec",
        "deepRSI",
        "deepRSIArticle"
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
      "extraBenchmarks": [
        {
          "benchmark": "DeepRSI v1.1",
          "value": 1690,
          "unit": "elo",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Stirrup; 13 tarefas, 48h ou 3500 turns; Elo base 1000; penalização de violação de regras.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "DeepRSI v1.1 custo por tarefa",
          "value": 213,
          "unit": "USD",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Tokens somente, GPU separada; custos da notícia arredondados exceto Opus 5.5.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        }
      ],
      "outputModalities": [
        "text"
      ],
      "apiId": "claude-fable-5-2",
      "knowledgeCutoff": "2026-06",
      "defaultEffort": "high",
      "earliestRetirement": "2027-11-09"
    },
    {
      "id": "gemini-4-neon",
      "name": "Gemini 4 Neon",
      "family": "Gemini",
      "provider": "Google",
      "released": "2026-11-18",
      "contextTokens": 1048576,
      "maxOutputTokens": 65536,
      "modalities": [
        "text",
        "image",
        "video",
        "audio",
        "document"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaGoogle",
        "google",
        "googleAG",
        "googleNeon"
      ],
      "predecessor": null,
      "notes": "Novo padrão Antigravity em planos elegíveis; cache implícito. Data oficial de lançamento API; data de avaliação/preview AA pode ser anterior. Limite unificado de entrada e saída, long decode não soma um segundo 1M.",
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
      "extraBenchmarks": [],
      "apiId": "gemini-4-neon",
      "longDecodeTokens": 1048576,
      "outputModalities": [
        "text"
      ],
      "contextUnified": true
    },
    {
      "id": "gemini-4-carbon",
      "name": "Gemini 4 Carbon",
      "family": "Gemini",
      "provider": "Google",
      "released": "2026-11-10",
      "contextTokens": 1048576,
      "maxOutputTokens": 65536,
      "modalities": [
        "text",
        "image",
        "video",
        "audio",
        "document"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "aa",
        "aaGoogle",
        "google",
        "googleAG",
        "googleCarbon"
      ],
      "predecessor": null,
      "notes": "Tarifa promocional termina 30/11; nova tarifa de US$4 / $0,20 / $20 a partir de 01/12. Data oficial de lançamento API; data de avaliação/preview AA pode ser anterior. Limite unificado de entrada e saída, long decode não soma um segundo 1M.",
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
      "extraBenchmarks": [],
      "apiId": "gemini-4-carbon",
      "longDecodeTokens": 1048576,
      "outputModalities": [
        "text"
      ],
      "contextUnified": true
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
      "contextTokens": 1048576,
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
        "plotly",
        "kimiPricingDec",
        "kimiCardDec"
      ],
      "predecessor": "kimi-k3",
      "notes": "Uma configuração publicada no AA. Pesos abertos disponibilizados em novembro; não confundir com licença permissiva sem verificar. Highspeed é SKU de execução, não checkpoint independente comprovado. Model card: 2,8T/104B ativos; contexto 1.048.576. Resultados abaixo reportados pelo fabricante, não equivalentes à execução AA.",
      "pricing": {
        "input": 2,
        "cacheRead": 0.2,
        "output": 10,
        "source": "kimiPricingDec",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-10-24",
        "cacheWrite5m": 2,
        "cacheWrite1h": 4,
        "surface": "Kimi API direta; preços checados pelo provedor em 24/10, artigo atualizado 08/12"
      },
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
        },
        {
          "benchmark": "Terminal-Bench 4.0 (fabricante)",
          "value": 65.7,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench Science (fabricante)",
          "value": 38.1,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "SWE-bench Marathon (fabricante)",
          "value": 51.7,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "BenchCAD sem ferramentas",
          "value": 72.8,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "BenchCAD com ferramentas",
          "value": 92.7,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "ProgramBench",
          "value": 31.5,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "DeepSWE",
          "value": 75.5,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "PostTrain",
          "value": 36.5,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Kimi Code 2 interno",
          "value": 77.1,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Kimi Code 3 Long",
          "value": 61.2,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "HLE Full com ferramentas",
          "value": 70,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "BrowseComp",
          "value": 92.1,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "BioMystery",
          "value": 80.6,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "CharXiv RQ Python",
          "value": 93.4,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MMMU Pro Python",
          "value": 90,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "GDP.pdf Python",
          "value": 85.7,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "ChartoGraphy",
          "value": 90.2,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "BabyVision",
          "value": 95.4,
          "unit": "percent",
          "source": "kimiCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        }
      ],
      "apiId": "kimi-k3.1-pro",
      "pricingVariants": [
        {
          "id": "highspeed",
          "label": "Kimi K3.1 Pro Highspeed",
          "apiId": "kimi-k3.1-pro-highspeed",
          "input": 4,
          "cacheRead": 0.2,
          "output": 20,
          "cacheWrite5m": 4,
          "cacheWrite1h": 8,
          "source": "kimiPricingDec"
        }
      ],
      "parameters": {
        "totalBillions": 2800,
        "activeBillions": 104,
        "layers": 93,
        "routedExperts": 896,
        "activatedExperts": 16,
        "sharedExperts": 2,
        "visionEncoderBillions": 0.401
      },
      "quantization": "MXFP4 weights / MXFP8 activations"
    },
    {
      "id": "qwen4-max",
      "name": "Qwen4 Max",
      "family": "Qwen",
      "provider": "Alibaba",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": 262144,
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
        "tracker",
        "qwenMaxCard"
      ],
      "predecessor": "qwen3-8-max",
      "notes": "Contexto oficial 1M; AA endpoint 984k aproximado. Thinking entrada 983.616/saída 262.144; sem thinking entrada 991.808/saída 131.072. Tarifa Global distinta; cache não confirmado nesta coleta.",
      "pricing": {
        "input": 1.5,
        "cacheRead": null,
        "output": 4.5,
        "source": "qwenMaxCard",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-11",
        "surface": "Singapore International (até 1M tokens)"
      },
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
      "extraBenchmarks": [],
      "maxInputTokens": 983616,
      "apiId": "qwen4-max",
      "defaultEffort": "high",
      "supportedEfforts": [
        "low",
        "high",
        "xhigh"
      ],
      "outputModalities": [
        "text"
      ],
      "pricingVariants": [
        {
          "id": "global",
          "label": "Global / China",
          "input": 1.413,
          "cacheRead": null,
          "output": 4.24,
          "source": "qwenMaxCard"
        },
        {
          "id": "batch-china",
          "label": "China Batch File",
          "input": 0.707,
          "cacheRead": null,
          "output": 2.12,
          "source": "qwenMaxCard"
        }
      ]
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
        "tracker",
        "mimoApiDec",
        "mimoPlanDec"
      ],
      "predecessor": "mimo-v2-5-pro",
      "notes": "Go e AA têm superfícies distintas. Preço internacional em USD; Token Plan usa saldo separado. Não atribuir pesos MOPD à oferta de API.",
      "pricing": {
        "input": 0.435,
        "cacheRead": 0.0036,
        "output": 0.87,
        "source": "mimoApiDec",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-11",
        "surface": "API internacional Xiaomi (real-time)"
      },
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
      "extraBenchmarks": [],
      "apiId": "mimo-v2.6-pro"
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
        "tracker",
        "mimoApiDec",
        "mimoPlanDec"
      ],
      "predecessor": "mimo-v2-5",
      "notes": "Uma medição AA; custo baixo não garante latência baixa. Preço internacional em USD; Token Plan usa saldo separado. Não atribuir pesos MOPD à oferta de API.",
      "pricing": {
        "input": 0.14,
        "cacheRead": 0.0028,
        "output": 0.28,
        "source": "mimoApiDec",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-11",
        "surface": "API internacional Xiaomi (real-time)"
      },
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
      "extraBenchmarks": [],
      "apiId": "mimo-v2.6-flash"
    },
    {
      "id": "mimo-v2-6-flash-mopd",
      "name": "MiMo V2.6 Flash MOPD",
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
        "plotly",
        "mimoFlashMopdCard"
      ],
      "predecessor": "mimo-v2-6-flash",
      "notes": "MOPD2 do checkpoint RL, melhora repetição de chamadas de ferramentas; sem copiar pontuações da variante comercial.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 309,
        "activeBillions": 15,
        "layers": 48,
        "routedExperts": 256,
        "activatedExperts": 8
      },
      "license": "MIT",
      "outputModalities": [
        "text"
      ],
      "architecture": "MoE esparso com atenção global/local, encoder visual e de áudio; MTP 5 camadas",
      "architectureType": "MoE",
      "localRuntimes": [
        "SGLang",
        "vLLM"
      ],
      "modelCard": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-MOPD"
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
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "go",
        "typing",
        "tracker",
        "goDec",
        "goDocsDec",
        "aaHy4Flash"
      ],
      "predecessor": "hy4",
      "notes": "AA classifica como pesos abertos; confirmar licença e artefato de download. Oferta Go paga, Console Free independente. Terminal-Bench 4.0 17,2% mantido somente em extraBenchmarks; não é medição 4.1.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 24,
          "costUsd": 0.0562,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaHy4Flash",
          "terminal": null,
          "frontier": 20,
          "automation": 61,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Tokens de saída por tarefa AA",
          "value": 41500,
          "unit": "tokens",
          "source": "aaHy4Flash",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1326,
          "unit": "elo",
          "source": "aaHy4Flash",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Accuracy",
          "value": 35.2,
          "unit": "percent",
          "source": "aaHy4Flash",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Non-Hallucination Rate",
          "value": 7.61,
          "unit": "percent",
          "source": "aaHy4Flash",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "CritPt v2 (Hard Subset)",
          "value": 31,
          "unit": "percent",
          "source": "aaHy4Flash",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "GDP.pdf",
          "value": 17.8,
          "unit": "percent",
          "source": "aaHy4Flash",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 17.9,
          "unit": "percent",
          "source": "aaHy4Flash",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 4.3,
          "unit": "percent",
          "source": "aaHy4Flash",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench 4.0",
          "value": 17.2,
          "unit": "percent",
          "source": "aaHy4Flash",
          "effort": "reported",
          "observedAt": "2026-12-11"
        }
      ]
    },
    {
      "id": "longcat-2-5",
      "name": "LongCat 2.5",
      "family": "LongCat",
      "provider": "Meituan",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": 131000,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "go",
        "tracker",
        "typing",
        "longcatCard",
        "longcatGateway"
      ],
      "predecessor": "longcat-2-0",
      "notes": "Pesos MIT confirmados. 1,6T / ~48B ativos segundo fabricante (não tamanho de tensor do HF). Benchmarks abaixo medidos internamente, sem equivalência automática ao AA. Saída 131K observada no gateway; confirmar API direta. Oferta Go sujeita a região Global.",
      "pricing": {
        "input": 0.3,
        "cacheRead": 0.006,
        "output": 1.2,
        "source": "longcatGateway",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-11",
        "status": "provisional",
        "surface": "Vercel AI Gateway — oferta Meituan LongCat; não tarifa direta confirmada"
      },
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "Terminal-Bench 2.1",
          "value": 88.4,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "Terminal-Bench 4.0",
          "value": 38.5,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "ProgramBench (Almost Resolved)",
          "value": 25.5,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "DeepSWE v1.1",
          "value": 64.6,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "PaperBench",
          "value": 82.1,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "SWE Atlas Codebase QnA",
          "value": 58.3,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "SWE Atlas Refactoring",
          "value": 55.2,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "SWE Atlas Test Writing",
          "value": 47.8,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "NL2Repo",
          "value": 60.5,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "LongCat AppDev (interno)",
          "value": 73.7,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "BrowseComp",
          "value": 91.9,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "AutomationBench v1.0.6",
          "value": 51.8,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "HLE com ferramentas",
          "value": 63.1,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "ALE v1.1",
          "value": 38.5,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "ResearchRubrics",
          "value": 81,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "MCP Atlas",
          "value": 83.1,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "JobBench",
          "value": 65.4,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "SkillsBench",
          "value": 63.3,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "GDPVal-AA rubrics",
          "value": 84.8,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "FrontierScience",
          "value": 77,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "SpreadsheetBench 2",
          "value": 34.9,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "FinSearchComp T3",
          "value": 63.4,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "Claw-Eval pass^3",
          "value": 78.3,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "LongCatClawBench FORTE",
          "value": 83.3,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "3DCodeBench Text→3D",
          "value": 55.4,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "Vision2Web",
          "value": 78.6,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "CharXiv-RQ com ferramentas",
          "value": 90.2,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "MathVision com ferramentas",
          "value": 96.5,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "VideoMME",
          "value": 85.2,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "PosterBench",
          "value": 77.4,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        },
        {
          "benchmark": "LongCatClawBench FORTE-MM",
          "value": 72.1,
          "unit": "percent",
          "source": "longcatCard",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "thinking on, temperatura 1/top_p .95 salvo exceções; harness específico no card."
        }
      ],
      "license": "MIT",
      "modelCard": "https://huggingface.co/meituan-longcat/LongCat-2.5",
      "parameters": {
        "totalBillions": 1600,
        "activeBillions": 48
      },
      "architectureType": "MoE multimodal",
      "outputModalities": [
        "text"
      ]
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
      "notes": "Preview; AA confirma imagem. Vídeo citado pelo agregador, requer validação na model card. Oferta Go agora denominada Step 5, promoção de limites por tempo limitado. Histórico do checkpoint Preview; Step 5 final tem registro próprio.",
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
        "aaRank",
        "deepRSI"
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
      "extraBenchmarks": [
        {
          "benchmark": "DeepRSI v1.1 tokens saída por tarefa",
          "value": 7110000,
          "unit": "tokens",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Métrica auxiliar da mesma avaliação; Elo não extraído; não inferir qualidade pelo custo.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        }
      ]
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
      "contextTokens": 262144,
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
        "bolt74BF16"
      ],
      "predecessor": null,
      "notes": "Checkpoint BF16; separado de IQ2. Não usar 24GB como requisito BF16.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 74,
        "activeBillions": 9
      },
      "license": "OpenMDW-1.1",
      "outputModalities": [
        "text"
      ],
      "architectureType": "Hybrid Mamba-2 Transformer LatentMoE",
      "quantization": "BF16",
      "modelCard": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16",
      "localRuntimes": [
        "vLLM"
      ]
    },
    {
      "id": "nemotron-3-5-bolt-e4b",
      "name": "Nemotron 3.5 Bolt E4B 4GB",
      "family": "Nemotron",
      "provider": "NVIDIA",
      "released": "2026-10",
      "contextTokens": 65536,
      "maxOutputTokens": 65536,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aa",
        "boltE4Q4"
      ],
      "predecessor": null,
      "notes": "Variante 4GB Q4_K_M oficial; 8B totais/4B efetivos. Contexto de 64K, texto. Alias explícito do registro Q4_K_M; não duplicar ranking.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "license": "OpenMDW-1.1",
      "outputModalities": [
        "text"
      ],
      "parameters": {
        "totalBillions": 8,
        "effectiveBillions": 4
      },
      "architectureType": "Gemma 4 E4B",
      "quantization": "Q4_K_M",
      "modelCard": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB",
      "canonicalId": "nemotron-3-5-bolt-e4b-q4-k-m"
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
        "aa",
        "gemma4Card"
      ],
      "predecessor": null,
      "notes": "Card Gemma 4 IT. Parâmetros efetivos (PLE) não são ativos MoE; números de benchmark do fabricante e não AA. Contexto nominal conforme card.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "MMLU Pro",
          "value": 60,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "AIME 2026 sem ferramentas",
          "value": 37.5,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "LiveCodeBench v6",
          "value": 44,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "Codeforces Elo",
          "value": 633,
          "unit": "elo",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "GPQA Diamond",
          "value": 43.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "Tau2 média de 3",
          "value": 24.5,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "BIG-Bench Extra Hard",
          "value": 21.9,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MMMLU",
          "value": 67.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MMMU Pro",
          "value": 44.2,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "OmniDocBench 1.5 edit distance",
          "value": 0.29,
          "unit": "edit distance",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MATH-Vision",
          "value": 52.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MRCR v2 8 needle 128K",
          "value": 19.1,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        }
      ],
      "license": "Apache-2.0",
      "outputModalities": [
        "text"
      ],
      "architectureType": "Dense",
      "parameters": {
        "totalBillions": 5.1,
        "effectiveBillions": 2.3,
        "activeBillions": null,
        "layers": 35
      }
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
        "aa",
        "gemma4Card"
      ],
      "predecessor": null,
      "notes": "Card Gemma 4 IT. Parâmetros efetivos (PLE) não são ativos MoE; números de benchmark do fabricante e não AA. Contexto nominal conforme card.",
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
      "extraBenchmarks": [
        {
          "benchmark": "MMLU Pro",
          "value": 69.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "AIME 2026 sem ferramentas",
          "value": 42.5,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "LiveCodeBench v6",
          "value": 52,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "Codeforces Elo",
          "value": 940,
          "unit": "elo",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "GPQA Diamond",
          "value": 58.6,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "Tau2 média de 3",
          "value": 42.2,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "BIG-Bench Extra Hard",
          "value": 33.1,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MMMLU",
          "value": 76.6,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MMMU Pro",
          "value": 52.6,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "OmniDocBench 1.5 edit distance",
          "value": 0.181,
          "unit": "edit distance",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MATH-Vision",
          "value": 59.5,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MRCR v2 8 needle 128K",
          "value": 25.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        }
      ],
      "license": "Apache-2.0",
      "outputModalities": [
        "text"
      ],
      "architectureType": "Dense",
      "parameters": {
        "totalBillions": 8,
        "effectiveBillions": 4.5,
        "activeBillions": null,
        "layers": 42
      }
    },
    {
      "id": "gemma-4-12b",
      "name": "Gemma 4 12B",
      "family": "Gemma",
      "provider": "Google",
      "released": "2026-06",
      "contextTokens": 256000,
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
        "gemma4Card"
      ],
      "predecessor": null,
      "notes": "Card Gemma 4 IT. Parâmetros efetivos (PLE) não são ativos MoE; números de benchmark do fabricante e não AA. Contexto nominal conforme card.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "MMLU Pro",
          "value": 77.2,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "AIME 2026 sem ferramentas",
          "value": 77.5,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "LiveCodeBench v6",
          "value": 72,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "Codeforces Elo",
          "value": 1659,
          "unit": "elo",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "GPQA Diamond",
          "value": 78.8,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "Tau2 média de 3",
          "value": 69,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "HLE sem ferramentas",
          "value": 5.2,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "BIG-Bench Extra Hard",
          "value": 53,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MMMLU",
          "value": 83.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MMMU Pro",
          "value": 69.1,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "OmniDocBench 1.5 edit distance",
          "value": 0.164,
          "unit": "edit distance",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MATH-Vision",
          "value": 79.7,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MRCR v2 8 needle 128K",
          "value": 43.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        }
      ],
      "license": "Apache-2.0",
      "outputModalities": [
        "text"
      ],
      "architectureType": "Dense",
      "parameters": {
        "totalBillions": 11.95,
        "effectiveBillions": null,
        "activeBillions": null,
        "layers": 48
      }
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
        "aa",
        "gemma4Card"
      ],
      "predecessor": null,
      "notes": "Card Gemma 4 IT. Parâmetros efetivos (PLE) não são ativos MoE; números de benchmark do fabricante e não AA. Contexto nominal conforme card.",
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
      "extraBenchmarks": [
        {
          "benchmark": "MMLU Pro",
          "value": 82.6,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "AIME 2026 sem ferramentas",
          "value": 88.3,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "LiveCodeBench v6",
          "value": 77.1,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "Codeforces Elo",
          "value": 1718,
          "unit": "elo",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "GPQA Diamond",
          "value": 82.3,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "Tau2 média de 3",
          "value": 68.2,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "HLE sem ferramentas",
          "value": 8.7,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "HLE com search",
          "value": 17.2,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "BIG-Bench Extra Hard",
          "value": 64.8,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MMMLU",
          "value": 86.3,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MMMU Pro",
          "value": 73.8,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "OmniDocBench 1.5 edit distance",
          "value": 0.149,
          "unit": "edit distance",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MATH-Vision",
          "value": 82.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MRCR v2 8 needle 128K",
          "value": 44.1,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        }
      ],
      "license": "Apache-2.0",
      "outputModalities": [
        "text"
      ],
      "architectureType": "MoE",
      "parameters": {
        "totalBillions": 25.2,
        "effectiveBillions": null,
        "activeBillions": 3.8,
        "layers": 30
      }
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
        "aa",
        "gemma4Card"
      ],
      "predecessor": null,
      "notes": "Card Gemma 4 IT. Parâmetros efetivos (PLE) não são ativos MoE; números de benchmark do fabricante e não AA. Contexto nominal conforme card.",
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
      "extraBenchmarks": [
        {
          "benchmark": "MMLU Pro",
          "value": 85.2,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "AIME 2026 sem ferramentas",
          "value": 89.2,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "LiveCodeBench v6",
          "value": 80,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "Codeforces Elo",
          "value": 2150,
          "unit": "elo",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "GPQA Diamond",
          "value": 84.3,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "Tau2 média de 3",
          "value": 76.9,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "HLE sem ferramentas",
          "value": 19.5,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "HLE com search",
          "value": 26.5,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "BIG-Bench Extra Hard",
          "value": 74.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MMMLU",
          "value": 88.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MMMU Pro",
          "value": 76.9,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "OmniDocBench 1.5 edit distance",
          "value": 0.131,
          "unit": "edit distance",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MATH-Vision",
          "value": 85.6,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        },
        {
          "benchmark": "MRCR v2 8 needle 128K",
          "value": 66.4,
          "unit": "percent",
          "source": "gemma4Card",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "instruction-tuned"
        }
      ],
      "license": "Apache-2.0",
      "outputModalities": [
        "text"
      ],
      "architectureType": "Dense",
      "parameters": {
        "totalBillions": 30.7,
        "effectiveBillions": null,
        "activeBillions": null,
        "layers": 60
      }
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
        "aa",
        "diffusionGemmaCard"
      ],
      "predecessor": null,
      "notes": "Experimental; difusão discreta em blocos de 256 tokens; 18 GB VRAM em variante quantizada segundo fabricante, não requisito universal. Melhor uso baixa concorrência local.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "license": "Apache-2.0",
      "parameters": {
        "totalBillions": 26,
        "activeBillions": 4
      },
      "architectureType": "MoE diffusion encoder-decoder",
      "outputModalities": [
        "text"
      ]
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
      "contextTokens": 1000000,
      "maxOutputTokens": 128000,
      "modalities": [
        "text",
        "image",
        "video",
        "document"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "reuters",
        "goDec",
        "goDocsDec",
        "decPrice",
        "aaGLM54",
        "zaiGLM54",
        "zaiPricesDec",
        "glm54Weights",
        "glm54WeightsDate"
      ],
      "predecessor": "glm-5-3",
      "notes": "Coding Plan desde 23/11; API desde 02/12; preço confirmado na documentação. Arquitetura oficial 750B, 28 camadas repetidas duas vezes. Pesos publicados em 23/12 no Hugging Face; card lista 754B (anúncio arredondava 750B), FP8/BF16/F32. Licença personalizada; prestadores MaaS acima de US$1 bi/12 meses sujeitos a revisão de segurança. 4-bit bruto ~377 GB; não Colab padrão. GLM Coding Plan: 1,5x franquia semanal em relação ao GLM-5.3 nos planos semanais.",
      "pricing": {
        "input": 1.4,
        "cacheRead": 0.26,
        "output": 4.4,
        "source": "zaiPricesDec",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-02",
        "surface": "API Z.ai; armazenamento de cache grátis por tempo limitado, validade não informada"
      },
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 42,
          "costUsd": 5.08,
          "minutes": 14.8,
          "benchmarkVersion": "5.0.2",
          "source": "aaGLM54",
          "terminal": 46.5,
          "frontier": 28.2,
          "automation": 69.4,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Velocidade de saída",
          "value": 90,
          "unit": "tok/s",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "TTFA (primeiro token da resposta)",
          "value": 43.84,
          "unit": "s",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Tokens de saída por tarefa AA",
          "value": 79400,
          "unit": "tokens",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Tokens de entrada por tarefa AA",
          "value": 17000000,
          "unit": "tokens",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 2.2,
          "unit": "percent",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1652,
          "unit": "elo",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Accuracy",
          "value": 26.03,
          "unit": "percent",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Non-Hallucination Rate",
          "value": 88.06,
          "unit": "percent",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "CritPt v2 (Hard Subset)",
          "value": 52,
          "unit": "percent",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "GDP.pdf",
          "value": 21.6,
          "unit": "percent",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 36.9,
          "unit": "percent",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MLCR-AA",
          "value": 20.6,
          "unit": "percent",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MMMU-Pro",
          "value": 79,
          "unit": "percent",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 24.8,
          "unit": "percent",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Conviction Score",
          "value": 80,
          "unit": "percentile",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Expressiveness Score",
          "value": 92,
          "unit": "percentile",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Imagination Score",
          "value": 77,
          "unit": "percentile",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Informativeness Score",
          "value": 59,
          "unit": "percentile",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Organization Score",
          "value": 45,
          "unit": "percentile",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Slop Score",
          "value": 43,
          "unit": "percentile",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Transparency Score",
          "value": 61,
          "unit": "percentile",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Warmth Score",
          "value": 87,
          "unit": "percentile",
          "source": "aaGLM54",
          "effort": "max",
          "observedAt": "2026-12-11"
        }
      ],
      "parameters": {
        "totalBillions": 754,
        "activeBillions": null
      },
      "apiId": "glm-5.4",
      "architecture": "Loop Transformer, 28 camadas compartilhadas executadas duas vezes, KV global compartilhado + janela deslizante, índices de atenção esparsa reutilizados",
      "architectureType": "Loop Transformer",
      "apiReleased": "2026-12-02",
      "outputModalities": [
        "text"
      ],
      "recommendedEffort": "max",
      "license": "GLM-5.4 License (personalizada)",
      "modelCard": "https://huggingface.co/zai-org/GLM-5.4",
      "weightAvailability": "Pesos publicados 23/12/2026"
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
      "status": "released",
      "sourceIds": [
        "glmFlashX",
        "zaiPricesDec"
      ],
      "predecessor": "glm-5-3-flash",
      "notes": "Tarifa e existência na API confirmadas na página oficial; especificações adicionais e pesos ainda pendentes.",
      "pricing": {
        "input": 0.37,
        "cacheRead": 0.075,
        "output": 1.25,
        "source": "zaiPricesDec",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-11",
        "surface": "API Z.ai; cache storage grátis por tempo limitado"
      },
      "efforts": {},
      "extraBenchmarks": [],
      "apiId": "glm-5.3-flashx"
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
      "status": "released",
      "sourceIds": [
        "glmFlashX",
        "zaiPricesDec"
      ],
      "predecessor": "glm-5-3-flashx",
      "notes": "Tarifa e existência na API confirmadas na página oficial; especificações adicionais e pesos ainda pendentes.",
      "pricing": {
        "input": 0.37,
        "cacheRead": 0.075,
        "output": 1.25,
        "source": "zaiPricesDec",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-11",
        "surface": "API Z.ai; cache storage grátis por tempo limitado"
      },
      "efforts": {},
      "extraBenchmarks": [],
      "apiId": "glm-5.3-flashx-legal"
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
        "deepseekDec",
        "deepseek1214Launch"
      ],
      "predecessor": "deepseek-v4-flash-0731",
      "notes": "Família/versão inicial GA; endpoint deepseek-flash; não duplicar métricas da revisão 1017. DeepSeek V4 Pro mantido; não marcar descontinuação global. Ultra Fast é variante comercial temporária no Console. Em 14/12/2026 a API direta migrou para 1214.",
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
      "extraBenchmarks": [],
      "apiId": "gpt-6.1-sol"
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
      "extraBenchmarks": [],
      "apiId": "gpt-6-sol"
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
      "contextTokens": 1000000,
      "maxOutputTokens": 128000,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": false,
      "status": "specialized",
      "sourceIds": [
        "claude",
        "claudeRelease",
        "claudeSpecsDec"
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
      "extraBenchmarks": [],
      "outputModalities": [
        "text"
      ],
      "apiId": "claude-mythos-5-2",
      "knowledgeCutoff": "2026-06",
      "defaultEffort": null,
      "earliestRetirement": null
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
        "image",
        "audio",
        "video",
        "pdf"
      ],
      "openWeights": false,
      "status": "released",
      "sourceIds": [
        "metaEmber11",
        "goDocsDec",
        "metaEmber11Specs",
        "goDec15",
        "goDocsDec15",
        "museEmberAA15",
        "metaEmberPromo"
      ],
      "predecessor": "muse-ember",
      "notes": "API Meta e Muse Code. Gratuito até 15/12 inclusive segundo anúncio; tarifa de lista após promoção, sem adicional por contexto longo. 40,8 AA e custo por tarefa a preço de lista, publicados pela Meta em 08/12 (não teste próprio). API Meta aceita áudio, vídeo e PDF; saída textual. Arena 3D mede experiências 3D por código, não malhas. Promoção API direta e Go têm condições independentes. Anúncio developer explicita 15/12 23:59 PST = 16/12 04:59 BRT, incluindo parceiros, sujeito a capacidade/regras. Campo diário permanece snapshot; horário explícito registrado, não comprova disponibilidade de conta.",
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
        },
        "validThroughInstant": "2026-12-15T23:59:00-08:00"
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
          "effort": "max",
          "configuration": "Experiências 3D de navegador por código; não geração de malhas."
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
        },
        {
          "benchmark": "AA Intelligence Index v5.0.2",
          "value": 41,
          "unit": "points",
          "source": "museEmberAA15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Snapshot 15/12; valores arredondados de AA, distintos do anúncio Meta.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Tempo por tarefa AA",
          "value": 10,
          "unit": "min",
          "source": "museEmberAA15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Snapshot 15/12; valores arredondados de AA, distintos do anúncio Meta.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Tokens de entrada por tarefa AA",
          "value": 13300000,
          "unit": "tokens",
          "source": "museEmberAA15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Snapshot 15/12; valores arredondados de AA, distintos do anúncio Meta.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Tokens de saída por tarefa AA",
          "value": 95900,
          "unit": "tokens",
          "source": "museEmberAA15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Snapshot 15/12; valores arredondados de AA, distintos do anúncio Meta.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Proporção saída/entrada",
          "value": 0.722,
          "unit": "percent",
          "source": "museEmberAA15",
          "effort": "max",
          "nature": "independent",
          "configuration": "Snapshot 15/12; valores arredondados de AA, distintos do anúncio Meta.",
          "observedAt": "2026-12-15"
        }
      ],
      "apiId": "muse-ember-1.1",
      "outputModalities": [
        "text"
      ]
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
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "qwen4Local",
        "qwen4Repo",
        "decTracker",
        "aaQwen35"
      ],
      "predecessor": null,
      "notes": "MoE, Gated DeltaNet e atenção esparsa. 35B principais + 20B n-gram + 2B MTP; não estimar memória a partir dos 3B ativos. Transformers, vLLM, SGLang, TokenSpeed; thinking off/low/high/xhigh. Atualização MTP de 07/12 a verificar no histórico do repositório. Contexto arquitetural 1.048.576; AA avalia endpoint de 984k, não confundir.",
      "pricing": null,
      "efforts": {
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 25,
          "costUsd": 0.55,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaQwen35",
          "terminal": 21.2,
          "frontier": 16.1,
          "automation": 57.9,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Contexto do endpoint avaliado AA",
          "value": 984000,
          "unit": "tokens",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Tokens de saída por tarefa AA",
          "value": 205000,
          "unit": "tokens",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1485,
          "unit": "elo",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Accuracy",
          "value": 18.93,
          "unit": "percent",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Non-Hallucination Rate",
          "value": 79.56,
          "unit": "percent",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "CritPt v2 (Hard Subset)",
          "value": 13.5,
          "unit": "percent",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "GDP.pdf",
          "value": 15.6,
          "unit": "percent",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 11.1,
          "unit": "percent",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MLCR-AA",
          "value": 5.6,
          "unit": "percent",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MMMU-Pro",
          "value": 76,
          "unit": "percent",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 5.2,
          "unit": "percent",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Conviction Score",
          "value": 94,
          "unit": "percentile",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Expressiveness Score",
          "value": 95,
          "unit": "percentile",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Imagination Score",
          "value": 95,
          "unit": "percentile",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Informativeness Score",
          "value": 76,
          "unit": "percentile",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Organization Score",
          "value": 8,
          "unit": "percentile",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Slop Score",
          "value": 36,
          "unit": "percentile",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Transparency Score",
          "value": 94,
          "unit": "percentile",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Warmth Score",
          "value": 81,
          "unit": "percentile",
          "source": "aaQwen35",
          "effort": "xhigh",
          "observedAt": "2026-12-11"
        }
      ],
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
        "goDec",
        "aaM4",
        "minimaxGatewayDec",
        "deepRSI"
      ],
      "predecessor": "minimax-m3-1-flash",
      "notes": "API proprietária segundo AA; pesos anunciados mas download público não confirmado. Preços observados na avaliação AA, ainda não confirmados em tabela oficial do fabricante.",
      "pricing": {
        "input": 0.8,
        "cacheRead": 0.05,
        "output": 3.1,
        "source": "minimaxGatewayDec",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-03",
        "status": "provisional",
        "surface": "Preço no gateway Vercel; tarifa direta MiniMax ainda não revalidada"
      },
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 47,
          "costUsd": 1.74,
          "minutes": 29.3,
          "benchmarkVersion": "5.0.2",
          "source": "aaM4",
          "terminal": 56.1,
          "frontier": 32.9,
          "automation": 70.6,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Velocidade de saída",
          "value": 85,
          "unit": "tok/s",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "TTFA (primeiro token da resposta)",
          "value": 101.44,
          "unit": "s",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Tokens de saída por tarefa AA",
          "value": 149000,
          "unit": "tokens",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Tokens de entrada por tarefa AA",
          "value": 22200000,
          "unit": "tokens",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1628,
          "unit": "elo",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Accuracy",
          "value": 40.97,
          "unit": "percent",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Non-Hallucination Rate",
          "value": 58.39,
          "unit": "percent",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "CritPt v2 (Hard Subset)",
          "value": 49,
          "unit": "percent",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "GDP.pdf",
          "value": 27.4,
          "unit": "percent",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 43.7,
          "unit": "percent",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MLCR-AA",
          "value": 33.9,
          "unit": "percent",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MMMU-Pro",
          "value": 81,
          "unit": "percent",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 43.3,
          "unit": "percent",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Conviction Score",
          "value": 59,
          "unit": "percentile",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Expressiveness Score",
          "value": 36,
          "unit": "percentile",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Imagination Score",
          "value": 22,
          "unit": "percentile",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Informativeness Score",
          "value": 64,
          "unit": "percentile",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Organization Score",
          "value": 93,
          "unit": "percentile",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Slop Score",
          "value": 34,
          "unit": "percentile",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Transparency Score",
          "value": 83,
          "unit": "percentile",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Warmth Score",
          "value": 18,
          "unit": "percentile",
          "source": "aaM4",
          "effort": "max",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "DeepRSI v1.1 custo por tarefa",
          "value": 13.87,
          "unit": "USD",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Métrica auxiliar da mesma avaliação; Elo não extraído; não inferir qualidade pelo custo.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "DeepRSI v1.1 tokens saída por tarefa",
          "value": 9230000,
          "unit": "tokens",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Métrica auxiliar da mesma avaliação; Elo não extraído; não inferir qualidade pelo custo.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        }
      ],
      "parameters": {
        "totalBillions": 2740,
        "activeBillions": 66
      },
      "weightAvailability": "announced-unverified",
      "apiId": "MiniMax-M4"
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
        "consoleDec",
        "aaErgo"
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
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 38,
          "costUsd": 1.67,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaErgo",
          "terminal": 49,
          "frontier": 28.8,
          "automation": 69,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Tokens de saída por tarefa AA",
          "value": 141000,
          "unit": "tokens",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1630,
          "unit": "elo",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Accuracy",
          "value": 34,
          "unit": "percent",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Non-Hallucination Rate",
          "value": 77.37,
          "unit": "percent",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "CritPt v2 (Hard Subset)",
          "value": 38,
          "unit": "percent",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "GDP.pdf",
          "value": 16.2,
          "unit": "percent",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 20.5,
          "unit": "percent",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MLCR-AA",
          "value": 30.6,
          "unit": "percent",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 19.5,
          "unit": "percent",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Conviction Score",
          "value": 44,
          "unit": "percentile",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Expressiveness Score",
          "value": 59,
          "unit": "percentile",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Imagination Score",
          "value": 48,
          "unit": "percentile",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Informativeness Score",
          "value": 37,
          "unit": "percentile",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Organization Score",
          "value": 80,
          "unit": "percentile",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Slop Score",
          "value": 28,
          "unit": "percentile",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Transparency Score",
          "value": 74,
          "unit": "percentile",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Warmth Score",
          "value": 34,
          "unit": "percentile",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-3D",
          "value": 1006,
          "unit": "elo",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "FrontierPhysics",
          "value": 1.4,
          "unit": "percent",
          "source": "aaErgo",
          "effort": "reported",
          "observedAt": "2026-12-11"
        }
      ],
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
      "contextTokens": 4000000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": false,
      "status": "preview",
      "sourceIds": [
        "goDocsDec",
        "consoleDec",
        "subqSavant"
      ],
      "predecessor": null,
      "notes": "Savant anunciado pelo fabricante com SSA; associação SKU 1.4 via Go, revisão exata do teste não explicitada. Sem AA independente verificado.",
      "pricing": {
        "input": 0.1,
        "cacheRead": 0.01,
        "output": 0.5,
        "source": "subqSavant",
        "unit": "USD/1M tokens",
        "surface": "API direta; Go Free independente"
      },
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "RULER 4M",
          "value": 92.6,
          "unit": "percent",
          "source": "subqSavant",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "RULER 128K",
          "value": 98,
          "unit": "percent",
          "source": "subqSavant",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-LCR avg@3",
          "value": 84.5,
          "unit": "percent",
          "source": "subqSavant",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "LongBench V2 8K–2M",
          "value": 68,
          "unit": "percent",
          "source": "subqSavant",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Fin-RATE 600 amostras",
          "value": 52.2,
          "unit": "percent",
          "source": "subqSavant",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "DeepSWE avg@4",
          "value": 66.4,
          "unit": "percent",
          "source": "subqSavant",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "GPQA Diamond",
          "value": 92.4,
          "unit": "percent",
          "source": "subqSavant",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Throughput divulgado",
          "value": 386,
          "unit": "tok/s",
          "source": "subqSavant",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        }
      ],
      "apiId": "subq-savant-1.4"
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
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "inklingSmall",
        "aaInklingSmall",
        "aaReleasesDec",
        "inklingSmallCardDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade. Model card primário: 594B/17B ativos; licença Apache 2.0.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 31,
          "costUsd": 1.18,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 594,
        "activeBillions": 17
      },
      "license": "Apache-2.0"
    },
    {
      "id": "inkling-2-mini",
      "name": "Inkling 2 Mini",
      "family": "Inkling",
      "provider": "Thinking Machines",
      "released": "2026-11-20",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaInklingMini",
        "aaReleasesDec",
        "inklingMiniCardDec"
      ],
      "predecessor": null,
      "notes": "Model card primário: 26,4B totais, 3,4B ativos (5,4B efetivos considerando recorrência); texto/imagem para texto. Scores extras do fabricante, não equivalentes ao AA independente.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 20,
          "costUsd": 0.59,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "FrontierCode 2.0 (fabricante)",
          "value": 15.1,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "DeepSWE",
          "value": 48.2,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench 4.0 (fabricante)",
          "value": 5.6,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench 2.1 (fabricante)",
          "value": 71.6,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "SWE-bench Pro v2 hard",
          "value": 77.9,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "SWE-bench Multilingual",
          "value": 73.7,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "SWE-bench Verified",
          "value": 79.2,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "VibeCode",
          "value": 77.9,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "PMPP AUC",
          "value": 455.82,
          "unit": "auc",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "BrowseComp",
          "value": 79,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "DeepSearch",
          "value": 85.3,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MCP Atlas",
          "value": 82.7,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA Briefcase (fabricante)",
          "value": 1263,
          "unit": "elo",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "GDPval (fabricante)",
          "value": 1319,
          "unit": "elo",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Job",
          "value": 49.6,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Automation",
          "value": 41.8,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "EnterpriseOps",
          "value": 42,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Vals Finance",
          "value": 50.1,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA Analyst",
          "value": 46.3,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Diligence",
          "value": 48.6,
          "unit": "percent",
          "source": "inklingMiniCardDec",
          "effort": "reported",
          "observedAt": "2026-12-11"
        }
      ],
      "parameters": {
        "totalBillions": 26.4,
        "activeBillions": 3.4,
        "layers": 24,
        "layerApplications": 48,
        "routedExperts": 128,
        "activatedExperts": 8
      },
      "license": "Apache-2.0",
      "quantization": "NVFP4 / MXFP8"
    },
    {
      "id": "inkling",
      "name": "Inkling",
      "family": "Inkling",
      "provider": "Thinking Machines",
      "released": "2026-07",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "audio"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaDec",
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "xhigh": {
          "effort": "xhigh",
          "intelligence": 13,
          "costUsd": 1.35,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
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
      "released": "2026-12",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaDec",
        "decTracker",
        "aaLing32"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 33,
          "costUsd": 0.76,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaLing32",
          "terminal": 35.4,
          "frontier": 17.4,
          "automation": 64.4,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1534,
          "unit": "elo",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Accuracy",
          "value": 31.8,
          "unit": "percent",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Non-Hallucination Rate",
          "value": 65.35,
          "unit": "percent",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "CritPt v2 (Hard Subset)",
          "value": 31.5,
          "unit": "percent",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "GDP.pdf",
          "value": 24.8,
          "unit": "percent",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 18.5,
          "unit": "percent",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MLCR-AA",
          "value": 11.7,
          "unit": "percent",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 19,
          "unit": "percent",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Conviction Score",
          "value": 71,
          "unit": "percentile",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Expressiveness Score",
          "value": 81,
          "unit": "percentile",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Imagination Score",
          "value": 74,
          "unit": "percentile",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Informativeness Score",
          "value": 28,
          "unit": "percentile",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Organization Score",
          "value": 15,
          "unit": "percentile",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Slop Score",
          "value": 36,
          "unit": "percentile",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Transparency Score",
          "value": 86,
          "unit": "percentile",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Warmth Score",
          "value": 73,
          "unit": "percentile",
          "source": "aaLing32",
          "effort": "reported",
          "observedAt": "2026-12-11"
        }
      ]
    },
    {
      "id": "ling-3-2-air",
      "name": "Ling 3.2 Air",
      "family": "Ling",
      "provider": "InclusionAI",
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
        "aaDec",
        "decTracker",
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 23,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "lfm3-1-7b",
      "name": "LFM3-1.7B",
      "family": "LFM",
      "provider": "Liquid AI",
      "released": "2026-10",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaDec",
        "decTracker",
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 6,
          "costUsd": 0.17,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "lfm3-vl-2b",
      "name": "LFM3-VL-2B",
      "family": "LFM",
      "provider": "Liquid AI",
      "released": "2026-10",
      "contextTokens": 128000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaDec",
        "decTracker",
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 2,
          "costUsd": 0.12,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "minicpm5-15b-a2-5b",
      "name": "MiniCPM5-15B-A2.5B",
      "family": "MiniCPM",
      "provider": "OpenBMB",
      "released": "2026-12",
      "contextTokens": 524288,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaDec",
        "decTracker",
        "aaReleasesDec",
        "miniCPMCard",
        "miniCPMAA"
      ],
      "predecessor": null,
      "notes": "Modelo edge com hybrid thinking e contexto 524.288; pesos Apache 2.0.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 11,
          "costUsd": null,
          "minutes": 10.2,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "AA-Omniscience net",
          "value": -2,
          "unit": "points",
          "source": "miniCPMAA",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "independent"
        },
        {
          "benchmark": "AA-Omniscience accuracy",
          "value": 23,
          "unit": "percent",
          "source": "miniCPMAA",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "independent"
        },
        {
          "benchmark": "AA-Omniscience hallucination rate",
          "value": 33,
          "unit": "percent",
          "source": "miniCPMAA",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "independent"
        },
        {
          "benchmark": "Tokens de saída por tarefa AA",
          "value": 84000,
          "unit": "tokens",
          "source": "miniCPMAA",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "independent"
        }
      ],
      "parameters": {
        "totalBillions": 15,
        "activeBillions": 2.5,
        "layers": 28,
        "routedExperts": 160,
        "activatedExperts": 16,
        "sharedExperts": 1
      },
      "license": "Apache-2.0",
      "modelCard": "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B",
      "architectureType": "MiniCPM5 MoE",
      "localRuntimes": [
        "Transformers",
        "vLLM"
      ]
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
      "released": "2026-12",
      "contextTokens": 524000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "aaDec",
        "decTracker",
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 24,
          "costUsd": 1.02,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "ernie-5-5-flash-preview",
      "name": "ERNIE 5.5 Flash Preview",
      "family": "ERNIE",
      "provider": "Baidu",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "preview",
      "sourceIds": [
        "aaDec",
        "decTracker",
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 31,
          "costUsd": 1.14,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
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
      "released": "2026-11",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "aaDec",
        "decTracker",
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 11,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "motif-3",
      "name": "Motif 3",
      "family": "Motif",
      "provider": "Motif Technologies",
      "released": "2026-08",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaDec",
        "decTracker",
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "step-5",
      "name": "Step 5",
      "family": "Step",
      "provider": "StepFun",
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
        "aaStep5",
        "goDec"
      ],
      "predecessor": "step-5-preview",
      "notes": "Versão de novembro, distinta do Preview de setembro. Oferta Go com limites promocionais; confirmar ID autenticado.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 40,
          "costUsd": 1.48,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaStep5",
          "terminal": 44.4,
          "frontier": 25.1,
          "automation": 65.5,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "Tokens de saída por tarefa AA",
          "value": 53200,
          "unit": "tokens",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1478,
          "unit": "elo",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Accuracy",
          "value": 50.13,
          "unit": "percent",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Non-Hallucination Rate",
          "value": 63.9,
          "unit": "percent",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "CritPt v2 (Hard Subset)",
          "value": 47,
          "unit": "percent",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "GDP.pdf",
          "value": 17.8,
          "unit": "percent",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 43.5,
          "unit": "percent",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MLCR-AA",
          "value": 32.8,
          "unit": "percent",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "MMMU-Pro",
          "value": 76,
          "unit": "percent",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 22.9,
          "unit": "percent",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Conviction Score",
          "value": 69,
          "unit": "percentile",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Expressiveness Score",
          "value": 37,
          "unit": "percentile",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Imagination Score",
          "value": 42,
          "unit": "percentile",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Informativeness Score",
          "value": 95,
          "unit": "percentile",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Organization Score",
          "value": 97,
          "unit": "percentile",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Slop Score",
          "value": 42,
          "unit": "percentile",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Transparency Score",
          "value": 52,
          "unit": "percentile",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-PersonalityBench: Warmth Score",
          "value": 32,
          "unit": "percentile",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-3D",
          "value": 1008,
          "unit": "elo",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "Code2Video-AA",
          "value": 1017,
          "unit": "elo",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        },
        {
          "benchmark": "AA-CalendarBench",
          "value": 0,
          "unit": "percent",
          "source": "aaStep5",
          "effort": "reported",
          "observedAt": "2026-12-11"
        }
      ]
    },
    {
      "id": "joyai-vl-preview",
      "name": "JoyAI-VL-Preview",
      "family": "JoyAI",
      "provider": "Joy Future Academy",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": null,
      "status": "preview",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 28,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "agnes-2-5-pro-theta",
      "name": "Agnes 2.5 Pro Theta",
      "family": "Agnes",
      "provider": "Sapiens AI",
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
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 24,
          "costUsd": 0.45,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "quasar-1-2-358b",
      "name": "Quasar 1.2 358B",
      "family": "Quasar",
      "provider": "Multiverse Computing",
      "released": "2026-10",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 23,
          "costUsd": 0.13,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "nanbeige-4-3-33b",
      "name": "Nanbeige4.3-33B",
      "family": "Nanbeige",
      "provider": "Nanbeige",
      "released": "2026-10",
      "contextTokens": 524000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 20,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "nanbeige-4-3-3b",
      "name": "Nanbeige4.3-3B",
      "family": "Nanbeige",
      "provider": "Nanbeige",
      "released": "2026-12",
      "contextTokens": 524288,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec",
        "nanbeigeCard",
        "nanbeigeAA"
      ],
      "predecessor": null,
      "notes": "Nome 3B, mas AA registra 4,17B totais. Recomendações de geração: 65.536 agentic e 131.072 reasoning/chat, não limite máximo absoluto.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 15,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "AA-Omniscience net",
          "value": -3,
          "unit": "points",
          "source": "nanbeigeAA",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "independent"
        },
        {
          "benchmark": "AA-Omniscience accuracy",
          "value": 19,
          "unit": "percent",
          "source": "nanbeigeAA",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "independent"
        },
        {
          "benchmark": "AA-Omniscience hallucination rate",
          "value": 27,
          "unit": "percent",
          "source": "nanbeigeAA",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "independent"
        },
        {
          "benchmark": "Tokens de saída por tarefa AA",
          "value": 121000,
          "unit": "tokens",
          "source": "nanbeigeAA",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "independent"
        }
      ],
      "license": "Apache-2.0",
      "modelCard": "https://huggingface.co/Nanbeige/Nanbeige4.3-3B",
      "parameters": {
        "totalBillions": 4.17
      },
      "localRuntimes": [
        "Transformers",
        "SGLang",
        "vLLM"
      ]
    },
    {
      "id": "jt-4-1-flash",
      "name": "JT-4.1 Flash 236B A21B",
      "family": "JT",
      "provider": "China Mobile",
      "released": "2026-11",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 19,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 236,
        "activeBillions": 21
      }
    },
    {
      "id": "k2-horizon-375b-a23b",
      "name": "K2 Horizon 375B A23B",
      "family": "K2 Horizon",
      "provider": "Institute of Foundation Models",
      "released": "2026-09",
      "contextTokens": 524000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 18,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 375,
        "activeBillions": 23
      }
    },
    {
      "id": "k2-horizon-32b",
      "name": "K2 Horizon 32B",
      "family": "K2 Horizon",
      "provider": "Institute of Foundation Models",
      "released": "2026-09",
      "contextTokens": 524000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 14,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "k2-horizon-mova-36b-a4b",
      "name": "K2 Horizon MoVA 36B A4B",
      "family": "K2 Horizon",
      "provider": "Institute of Foundation Models",
      "released": "2026-09",
      "contextTokens": 524000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 14,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 36,
        "activeBillions": 4
      }
    },
    {
      "id": "k2-horizon-7b",
      "name": "K2 Horizon 7B",
      "family": "K2 Horizon",
      "provider": "Institute of Foundation Models",
      "released": "2026-09",
      "contextTokens": 524000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 11,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "k2-horizon-3-7b",
      "name": "K2 Horizon 3.7B",
      "family": "K2 Horizon",
      "provider": "Institute of Foundation Models",
      "released": "2026-09",
      "contextTokens": 524000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 8,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "k2-horizon-0-9b",
      "name": "K2 Horizon 0.9B",
      "family": "K2 Horizon",
      "provider": "Institute of Foundation Models",
      "released": "2026-09",
      "contextTokens": 131000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 3,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "apodex-1-1",
      "name": "Apodex 1.1",
      "family": "Apodex",
      "provider": "Apodex",
      "released": "2026-08",
      "contextTokens": 256000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 14,
          "costUsd": 0.76,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "ax-k2",
      "name": "A.X-K2",
      "family": "A.X",
      "provider": "SK Telecom",
      "released": "2026-08",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 9,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "k-exaone-2-0",
      "name": "K-EXAONE 2.0",
      "family": "EXAONE",
      "provider": "LG AI Research",
      "released": "2026-08",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 8,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "nemotron-3-ultra-550b-a55b",
      "name": "Nemotron 3 Ultra 550B A55B",
      "family": "Nemotron",
      "provider": "NVIDIA",
      "released": "2026-06",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 12,
          "costUsd": 2.5,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": [],
      "parameters": {
        "totalBillions": 550,
        "activeBillions": 55
      }
    },
    {
      "id": "command-a-plus",
      "name": "Command A+",
      "family": "Command",
      "provider": "Cohere",
      "released": "2026-05",
      "contextTokens": 192000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 6,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "mistral-medium-3-5",
      "name": "Mistral Medium 3.5",
      "family": "Mistral",
      "provider": "Mistral",
      "released": "2026-04",
      "contextTokens": 256000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 5,
          "costUsd": 1.04,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "north-mini-code",
      "name": "North Mini Code",
      "family": "North",
      "provider": "Cohere",
      "released": "2026-06",
      "contextTokens": 256000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 3,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "aaReleasesDec",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-11"
        }
      },
      "extraBenchmarks": []
    },
    {
      "id": "mai-code-2-1",
      "name": "MAI Code 2.1",
      "family": "MAI",
      "provider": "Microsoft",
      "released": "2026-12",
      "contextTokens": 922000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "mai-code-2",
      "name": "MAI Code 2",
      "family": "MAI",
      "provider": "Microsoft",
      "released": "2026-11",
      "contextTokens": 922000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "ling-sante-3-1-flash",
      "name": "LingSante 3.1 Flash",
      "family": "Ling",
      "provider": "InclusionAI",
      "released": "2026-11",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "ling-3-0-flash-fin",
      "name": "Ling 3.0 Flash Fin",
      "family": "Ling",
      "provider": "InclusionAI",
      "released": "2026-09",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "ling-3-0-flash-vl",
      "name": "Ling 3.0 Flash VL",
      "family": "Ling",
      "provider": "InclusionAI",
      "released": "2026-09",
      "contextTokens": 262000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "mercury-2-5",
      "name": "Mercury 2.5",
      "family": "Mercury",
      "provider": "Inception",
      "released": "2026-09",
      "contextTokens": 260000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": null,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "minicpm5-2b",
      "name": "MiniCPM5-2B",
      "family": "MiniCPM",
      "provider": "OpenBMB",
      "released": "2026-09",
      "contextTokens": 131000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "granite-4-2-30b",
      "name": "Granite 4.2 30B",
      "family": "Granite",
      "provider": "IBM",
      "released": "2026-08",
      "contextTokens": 131000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "granite-4-2-8b",
      "name": "Granite 4.2 8B",
      "family": "Granite",
      "provider": "IBM",
      "released": "2026-08",
      "contextTokens": 131000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "granite-4-2-3b",
      "name": "Granite 4.2 3B",
      "family": "Granite",
      "provider": "IBM",
      "released": "2026-08",
      "contextTokens": 131000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "solar-open2-250b",
      "name": "Solar Open2 250B",
      "family": "Solar",
      "provider": "Upstage",
      "released": "2026-08",
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec"
      ],
      "predecessor": null,
      "notes": "Presença e especificações aproximadas no AA em 11/12/2026. Pesos conforme classificação AA; licença e card primário ainda requerem verificação. Custo arredondado a $0,00 não é evidência de gratuidade.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": []
    },
    {
      "id": "nemotron-3-5-bolt-e4b-q4-k-m",
      "name": "Nemotron 3.5 Bolt E4B (Q4_K_M)",
      "family": "Nemotron",
      "provider": "NVIDIA",
      "released": "2026-10-23",
      "contextTokens": 65536,
      "maxOutputTokens": 65536,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "aaReleasesDec",
        "boltE4Q4"
      ],
      "predecessor": null,
      "notes": "Checkpoint Q4_K_M. Não confundir com BF16, não somar entrada/saída.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "MultiChallenge",
          "value": 55.6,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "Q4_K_M"
        },
        {
          "benchmark": "RoleBench",
          "value": 71.21,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "Q4_K_M"
        },
        {
          "benchmark": "RoleMRC",
          "value": 79.12,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "Q4_K_M"
        },
        {
          "benchmark": "EQ-Bench v3",
          "value": 39.31,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "Q4_K_M"
        },
        {
          "benchmark": "Brevity Benchmark",
          "value": 82.84,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "Q4_K_M"
        },
        {
          "benchmark": "BFCL-v3",
          "value": 65.03,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "Q4_K_M"
        },
        {
          "benchmark": "When2Call Multi-Turn",
          "value": 60.5,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "Q4_K_M"
        }
      ],
      "license": "OpenMDW-1.1",
      "outputModalities": [
        "text"
      ],
      "parameters": {
        "totalBillions": 8,
        "effectiveBillions": 4
      },
      "architectureType": "Gemma 4 E4B",
      "quantization": "Q4_K_M",
      "modelCard": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB",
      "localRuntimes": [
        "llama.cpp"
      ]
    },
    {
      "id": "longcat-2-5-w4a4",
      "name": "LongCat 2.5 W4A4",
      "family": "LongCat",
      "provider": "Meituan",
      "released": null,
      "contextTokens": 1000000,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "longcatCard"
      ],
      "predecessor": "longcat-2-5",
      "notes": "Artefato quantizado oficial. Não atribuir medições do checkpoint base ao quantizado sem teste identificado.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "license": "MIT",
      "modelCard": "https://huggingface.co/meituan-longcat/LongCat-2.5-W4A4",
      "parameters": {
        "totalBillions": 1600,
        "activeBillions": 48
      },
      "quantization": "W4A4"
    },
    {
      "id": "mimo-v2-6-pro-mopd",
      "name": "MiMo V2.6 Pro MOPD",
      "family": "MiMo",
      "provider": "Xiaomi",
      "released": null,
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
        "mimoProMopdCard"
      ],
      "predecessor": "mimo-v2-6-pro",
      "notes": "Checkpoint MOPD2 derivado do RL, pesos MIT, distinto da oferta API. Nenhum score AA específico confirmado.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [],
      "license": "MIT",
      "outputModalities": [
        "text"
      ],
      "parameters": {
        "totalBillions": 1020,
        "activeBillions": 42,
        "layers": 70,
        "routedExperts": 384,
        "activatedExperts": 8
      },
      "architecture": "MoE esparso com atenção global/local, encoder visual e de áudio; MTP 5 camadas",
      "architectureType": "MoE",
      "localRuntimes": [
        "SGLang",
        "vLLM"
      ],
      "modelCard": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-MOPD"
    },
    {
      "id": "nemotron-3-5-bolt-74b-a9b-24gb",
      "name": "Nemotron 3.5 Bolt 74B A9B 24GB IQ2",
      "family": "Nemotron",
      "provider": "NVIDIA",
      "released": "2026-10-15",
      "contextTokens": 262144,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image",
        "video"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "bolt74IQ2"
      ],
      "predecessor": "nemotron-3-5-bolt-74b-a9b",
      "notes": "24GB denomina a variante, não VRAM universal. Receitas oficiais GGUF: GPU 32GB+ (65.536 tokens) ou 48GB+ (262.144 tokens), uma sequência.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "GDPVal-AA-V2",
          "value": 28.47,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "Terminal-Bench 2.1",
          "value": 50.98,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "Tau3 Banking",
          "value": 17.01,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "HLE sem ferramentas",
          "value": 25.3,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "AA-Omniscience accuracy",
          "value": 16.9,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "SciCode",
          "value": 41.02,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "GPQA Diamond",
          "value": 86.43,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "AA-LCR",
          "value": 64.06,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "AA-Omniscience non-hallucination",
          "value": 61.27,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "PinchBench",
          "value": 87.82,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "MCP-Atlas",
          "value": 52.2,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "BrowseComp",
          "value": 66.75,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        },
        {
          "benchmark": "WebArena vision",
          "value": 50.86,
          "unit": "percent",
          "source": "bolt74IQ2",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "IQ2, avaliação NVIDIA"
        }
      ],
      "license": "OpenMDW-1.1",
      "outputModalities": [
        "text"
      ],
      "parameters": {
        "totalBillions": 74,
        "activeBillions": 9
      },
      "architectureType": "Hybrid Mamba-2 Transformer LatentMoE",
      "quantization": "IQ2 (mixed precision GGUF)",
      "modelCard": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-24GB-GGUF",
      "localRuntimes": [
        "llama.cpp"
      ],
      "hardwareProfiles": [
        {
          "contextTokens": 65536,
          "concurrency": 1,
          "gpuMemoryGb": 32,
          "recipeGb": 28,
          "kvCache": "Q8_0",
          "draftTokens": 6,
          "source": "bolt74IQ2"
        },
        {
          "contextTokens": 262144,
          "concurrency": 1,
          "gpuMemoryGb": 48,
          "recipeGb": 32,
          "draftTokens": 7,
          "source": "bolt74IQ2"
        }
      ]
    },
    {
      "id": "nemotron-3-5-bolt-e4b-bf16",
      "name": "Nemotron 3.5 Bolt E4B BF16",
      "family": "Nemotron",
      "provider": "NVIDIA",
      "released": "2026-10-23",
      "contextTokens": 65536,
      "maxOutputTokens": 65536,
      "modalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "sourceIds": [
        "boltE4BF16",
        "boltE4Q4"
      ],
      "predecessor": null,
      "notes": "Full precision; 8B totais/4B efetivos.",
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "MultiChallenge",
          "value": 53.1,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "BF16"
        },
        {
          "benchmark": "RoleBench",
          "value": 67.05,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "BF16"
        },
        {
          "benchmark": "RoleMRC",
          "value": 80.63,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "BF16"
        },
        {
          "benchmark": "EQ-Bench v3",
          "value": 39.4,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "BF16"
        },
        {
          "benchmark": "Brevity Benchmark",
          "value": 82.52,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "BF16"
        },
        {
          "benchmark": "BFCL-v3",
          "value": 68.51,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "BF16"
        },
        {
          "benchmark": "When2Call Multi-Turn",
          "value": 63.36,
          "unit": "points",
          "source": "boltE4Q4",
          "effort": "reported",
          "observedAt": "2026-12-11",
          "nature": "vendor",
          "configuration": "BF16"
        }
      ],
      "license": "OpenMDW-1.1",
      "outputModalities": [
        "text"
      ],
      "parameters": {
        "totalBillions": 8,
        "effectiveBillions": 4
      },
      "architectureType": "Gemma 4 E4B",
      "quantization": "BF16",
      "modelCard": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16",
      "localRuntimes": [
        "vLLM"
      ]
    },
    {
      "id": "deepseek-v4-1-flash-1214",
      "name": "DeepSeek V4.1 Flash 1214",
      "family": "DeepSeek",
      "provider": "DeepSeek",
      "released": "2026-12-14",
      "contextTokens": 1000000,
      "maxOutputTokens": 384000,
      "modalities": [
        "text",
        "image"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "status": "released",
      "license": "MIT",
      "sourceIds": [
        "deepseek1214Launch",
        "deepseek1214Card",
        "deepseek1214Pricing",
        "deepseek1214AA",
        "deepseek1214Vals",
        "goDec15",
        "consoleDec15",
        "deepseekVllm1214",
        "deepRSI"
      ],
      "predecessor": "deepseek-v4-1-flash-1017",
      "apiId": "deepseek-flash",
      "modelCard": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214",
      "parameters": {
        "totalBillions": 552,
        "activeBillions": 16,
        "engramBillions": 196,
        "activePrefillBillions": 8,
        "layers": 40,
        "hiddenSize": 5120
      },
      "notes": "API direta substitui 1017 em 14/12; mesmo alias e tarifa. AA reporta 552B totais/16B ativos; contador Safetensors HF reporta 763B, escopo diferente ou divergente ainda não reconciliado. Não usar parâmetros ativos para estimar VRAM. Mesmo a 2 bits, 552B exigem 138 GB teóricos; 763B exigem 190,75 GB, sem overhead. GPU única Colab usual não comporta pesos integrais; API remota é alternativa. Treinado em NVIDIA e Ascend 950DT; tool calls paralelas, computer use mediante harness. Resultados AA, Vals e fabricante não são intercambiáveis. vLLM: backbone 552B + Engram ~196B, 8B ativos/prefill e 16B/decode, ViT 32 camadas. O total parcial é ~748B, ainda diferente de 763B do contador HF. Engram pode ser offloaded para RAM do host; receitas multi-GPU 0909/1017 compartilham formato, não medições próprias do 1214.",
      "pricing": {
        "input": 0.3,
        "cacheRead": 0.006,
        "output": 1.2,
        "source": "deepseek1214Pricing",
        "unit": "USD/1M tokens",
        "effectiveFrom": "2026-12-14",
        "surface": "DeepSeek API peak",
        "offPeak": {
          "input": 0.15,
          "cacheRead": 0.003,
          "output": 0.6
        }
      },
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 41,
          "costUsd": 0.86,
          "minutes": 14.7,
          "benchmarkVersion": "5.0.2",
          "source": "deepseek1214AA",
          "terminal": 53,
          "frontier": 28.4,
          "automation": 73.4,
          "observedAt": "2026-12-15"
        }
      },
      "extraBenchmarks": [
        {
          "benchmark": "AA-Briefcase v1.1",
          "value": 1636,
          "unit": "elo",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Accuracy",
          "value": 38.77,
          "unit": "percent",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-Omniscience v1.1 Non-Hallucination Rate",
          "value": 35.82,
          "unit": "percent",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "CritPt v2 (Hard Subset)",
          "value": 42,
          "unit": "percent",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "GDP.pdf",
          "value": 22.8,
          "unit": "percent",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "HLE-Diamond",
          "value": 33.1,
          "unit": "percent",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 30.5,
          "unit": "percent",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Tokens de saída por tarefa AA",
          "value": 208000,
          "unit": "tokens",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "TTFA (primeiro token da resposta)",
          "value": 25.7,
          "unit": "s",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-PersonalityBench: Conviction Score",
          "value": 95,
          "unit": "percentile",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-PersonalityBench: Expressiveness Score",
          "value": 43,
          "unit": "percentile",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-PersonalityBench: Imagination Score",
          "value": 23,
          "unit": "percentile",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-PersonalityBench: Informativeness Score",
          "value": 74,
          "unit": "percentile",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-PersonalityBench: Organization Score",
          "value": 94,
          "unit": "percentile",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-PersonalityBench: Slop Score",
          "value": 38,
          "unit": "percentile",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-PersonalityBench: Transparency Score",
          "value": 81,
          "unit": "percentile",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "AA-PersonalityBench: Warmth Score",
          "value": 22,
          "unit": "percentile",
          "source": "deepseek1214AA",
          "effort": "max",
          "nature": "independent",
          "configuration": "API DeepSeek; snapshot AA de 15/12.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vals Index v2.3",
          "value": 61.46,
          "unit": "percent",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.3 pp; posição 14/35 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vals Finance Index",
          "value": 61.19,
          "unit": "percent",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.46 pp; posição 16/53 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vals Legal Index",
          "value": 72.24,
          "unit": "percent",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.83 pp; posição 21/44 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "EMB v1.1",
          "value": 69.31,
          "unit": "percent",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±2.41 pp; posição 30/55 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Finance Agent v2.1",
          "value": 65.22,
          "unit": "percent",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±1.99 pp; posição 16/53 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Legal Research Bench v2",
          "value": 44.23,
          "unit": "percent",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±3.45 pp; posição 29/46 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Tax Agent Bench",
          "value": 41.77,
          "unit": "percent",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±3.55 pp; posição 16/98 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Vibe Code Bench v1.1.1",
          "value": 72.93,
          "unit": "percent",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±4.08 pp; posição 20/58 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "HLAB-Vals-1.1",
          "value": 15.83,
          "unit": "percent",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±3.07 pp; posição 16/51 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 44.95,
          "unit": "percent",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "Vals AI; ±5.17 pp; posição 18/44 na coleta 15/12; protocolo próprio.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Custo por teste Vals Index",
          "value": 0.872,
          "unit": "USD",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Latência Vals Index",
          "value": 2272,
          "unit": "s",
          "source": "deepseek1214Vals",
          "effort": "max",
          "nature": "independent",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Terminal-Bench 4.1",
          "value": 61.1,
          "unit": "percent",
          "source": "deepseek1214Launch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Claude Code",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Terminal-Bench-Science 0.1",
          "value": 46.5,
          "unit": "percent",
          "source": "deepseek1214Launch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Claude Code; conforme tabela do fabricante",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "SWE-sweep",
          "value": 13.1,
          "unit": "percent",
          "source": "deepseek1214Launch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "Claude Code",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "OSWorld V2.1 — offline",
          "value": 83.3,
          "unit": "percent",
          "source": "deepseek1214Launch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "82 tarefas offline; não comparar com suíte integral",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "THU-ResearchMath",
          "value": 65.7,
          "unit": "percent",
          "source": "deepseek1214Launch",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "65 problemas privados",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "DeepRSI v1.1 custo por tarefa",
          "value": 3.5,
          "unit": "USD",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Métrica auxiliar da mesma avaliação; Elo não extraído; não inferir qualidade pelo custo.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        },
        {
          "benchmark": "DeepRSI v1.1 tokens saída por tarefa",
          "value": 7720000,
          "unit": "tokens",
          "effort": "max",
          "source": "deepRSI",
          "configuration": "Métrica auxiliar da mesma avaliação; Elo não extraído; não inferir qualidade pelo custo.",
          "nature": "independent",
          "observedAt": "2026-12-31"
        }
      ],
      "capabilities": {
        "functionCalling": true,
        "parallelToolCalls": true,
        "computerUse": true
      },
      "api": {
        "concurrency": 2500
      },
      "localRuntimes": [
        "vLLM",
        "SGLang"
      ]
    },
    {
      "id": "flint-1-1",
      "name": "Recursive Flint 1.1",
      "family": "Flint",
      "provider": "Recursive Superintelligence",
      "released": "2026-12",
      "contextTokens": 262144,
      "maxOutputTokens": null,
      "modalities": [
        "text"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "Apache-2.0",
      "status": "released",
      "sourceIds": [
        "flint11",
        "flintGGUF"
      ],
      "predecessor": null,
      "modelCard": "https://huggingface.co/RecursiveSI/flint-v1.1",
      "parameters": {
        "totalBillions": 39.8,
        "activeBillions": 2.5
      },
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "Terminal-Bench 2.1",
          "value": 64.5,
          "unit": "percent",
          "source": "flint11",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "SWE-bench Pro v2",
          "value": 91.5,
          "unit": "percent",
          "source": "flint11",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "SWE-bench Verified",
          "value": 76.6,
          "unit": "percent",
          "source": "flint11",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "MCP-Atlas filtrado",
          "value": 66.8,
          "unit": "percent",
          "source": "flint11",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "WideSearch",
          "value": 66.6,
          "unit": "percent",
          "source": "flint11",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "IFEval",
          "value": 96.2,
          "unit": "percent",
          "source": "flint11",
          "effort": "reported",
          "nature": "vendor",
          "configuration": "",
          "observedAt": "2026-12-15"
        }
      ],
      "notes": "Pesos abertos MoE; 4 bits teóricos 19,9 GB antes de KV/cache. L4 24GB candidato com contexto baixo, A100 40GB candidato mais folgado; sem execução Colab. Benchmarks do fabricante, não testes Blender."
    },
    {
      "id": "dust-research-v1-2b",
      "name": "Dust 2B",
      "family": "Dust",
      "provider": "Sandflow",
      "released": "2026-12-15",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "CC BY-NC 4.0",
      "status": "released",
      "sourceIds": [
        "dustPaper",
        "dustModels",
        "dustLaunch"
      ],
      "predecessor": null,
      "modelCard": "https://huggingface.co/Sandflow/dust-research-v1-2b",
      "parameters": {
        "totalBillions": 2
      },
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "3DCodeBench multiview — execução",
          "value": 98.6,
          "unit": "%",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "3DCodeBench multiview — rigid F1",
          "value": 0.452,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "3DCodeBench multiview — SigLIP-2",
          "value": 0.766,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "3DCodeBench multiview — Uni3D",
          "value": 0.533,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "CADBench — sólidos válidos (VSR)",
          "value": 0.955,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "CADBench — IoU mediana",
          "value": 0.509,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "CADBench — rigid F1 mediana",
          "value": 0.686,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Sand3D-Bench — rigid F1",
          "value": 0.627,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Sand3D-Bench — DINOv3",
          "value": 0.766,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        }
      ],
      "notes": "Especialista em gerar programas Sand3D (Python sobre Blender), não malha direta nem agente geral. Pesos não comerciais. Candidato Colab; memória de pesos BF16 teórica 4 GB; engine Sand3D e renderização adicionais; sem teste GPU."
    },
    {
      "id": "dust-research-v1-4b",
      "name": "Dust 4B",
      "family": "Dust",
      "provider": "Sandflow",
      "released": "2026-12-15",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "CC BY-NC 4.0",
      "status": "released",
      "sourceIds": [
        "dustPaper",
        "dustModels",
        "dustLaunch"
      ],
      "predecessor": null,
      "modelCard": "https://huggingface.co/Sandflow/dust-research-v1-4b",
      "parameters": {
        "totalBillions": 4
      },
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "3DCodeBench multiview — execução",
          "value": 99.5,
          "unit": "%",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "3DCodeBench multiview — rigid F1",
          "value": 0.467,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "3DCodeBench multiview — SigLIP-2",
          "value": 0.782,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "3DCodeBench multiview — Uni3D",
          "value": 0.562,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "CADBench — sólidos válidos (VSR)",
          "value": 0.949,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "CADBench — IoU mediana",
          "value": 0.54,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "CADBench — rigid F1 mediana",
          "value": 0.694,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Sand3D-Bench — rigid F1",
          "value": 0.663,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Sand3D-Bench — DINOv3",
          "value": 0.785,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        }
      ],
      "notes": "Especialista em gerar programas Sand3D (Python sobre Blender), não malha direta nem agente geral. Pesos não comerciais. Candidato Colab; memória de pesos BF16 teórica 8 GB; engine Sand3D e renderização adicionais; sem teste GPU."
    },
    {
      "id": "dust-research-v1-9b",
      "name": "Dust 9B",
      "family": "Dust",
      "provider": "Sandflow",
      "released": "2026-12-15",
      "contextTokens": null,
      "maxOutputTokens": null,
      "modalities": [
        "text",
        "image"
      ],
      "outputModalities": [
        "text"
      ],
      "openWeights": true,
      "license": "CC BY-NC 4.0",
      "status": "released",
      "sourceIds": [
        "dustPaper",
        "dustModels",
        "dustLaunch"
      ],
      "predecessor": null,
      "modelCard": "https://huggingface.co/Sandflow/dust-research-v1-9b",
      "parameters": {
        "totalBillions": 9
      },
      "pricing": null,
      "efforts": {},
      "extraBenchmarks": [
        {
          "benchmark": "3DCodeBench multiview — execução",
          "value": 99.5,
          "unit": "%",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "3DCodeBench multiview — rigid F1",
          "value": 0.475,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "3DCodeBench multiview — SigLIP-2",
          "value": 0.783,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "3DCodeBench multiview — Uni3D",
          "value": 0.568,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "CADBench — sólidos válidos (VSR)",
          "value": 0.945,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "CADBench — IoU mediana",
          "value": 0.507,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "CADBench — rigid F1 mediana",
          "value": 0.712,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Sand3D-Bench — rigid F1",
          "value": 0.666,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        },
        {
          "benchmark": "Sand3D-Bench — DINOv3",
          "value": 0.788,
          "unit": "0–1",
          "source": "dustPaper",
          "effort": "none",
          "nature": "vendor",
          "configuration": "Tabela 2; single-shot, falhas = zero.",
          "observedAt": "2026-12-15"
        }
      ],
      "notes": "Especialista em gerar programas Sand3D (Python sobre Blender), não malha direta nem agente geral. Pesos não comerciais. Candidato Colab; memória de pesos BF16 teórica 18 GB; engine Sand3D e renderização adicionais; sem teste GPU."
    },
    {
      "maxOutputTokens": null,
      "modalities": null,
      "outputModalities": null,
      "status": "preview",
      "predecessor": null,
      "pricing": null,
      "extraBenchmarks": [],
      "id": "nex-n3-flash-preview",
      "name": "Nex N3 Flash Preview",
      "family": "Nex",
      "provider": "Shanghai Innovation Institute",
      "released": "2026-12-11",
      "contextTokens": 1048576,
      "openWeights": false,
      "sourceIds": [
        "nexN3AA",
        "nexN3Official"
      ],
      "parameters": {
        "totalBillions": 266,
        "activeBillions": 13
      },
      "efforts": {
        "max": {
          "effort": "max",
          "intelligence": 30,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "nexN3AA",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-15"
        }
      },
      "notes": "Preview avaliado no AA. Não confundir com N3-266B-Base aberto. Preço e endpoint público não confirmados."
    },
    {
      "maxOutputTokens": null,
      "modalities": null,
      "outputModalities": null,
      "status": "preview",
      "predecessor": null,
      "pricing": null,
      "extraBenchmarks": [],
      "id": "beam-2-0-pre-rl",
      "name": "Beam 2.0 (Pre-RL Checkpoint)",
      "family": "Beam",
      "provider": "Reflection",
      "released": "2026-12-11",
      "contextTokens": 1000000,
      "openWeights": null,
      "sourceIds": [
        "beam2AA"
      ],
      "efforts": {
        "reported": {
          "effort": "reported",
          "intelligence": 31,
          "costUsd": null,
          "minutes": null,
          "benchmarkVersion": "5.0.2",
          "source": "beam2AA",
          "terminal": null,
          "frontier": null,
          "automation": null,
          "observedAt": "2026-12-15"
        }
      },
      "notes": "Checkpoint pré-RL avaliado pela AA, não produto final nem prova de correspondência ao Beam Contributor."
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
    },
    {
      "id": "subq-snap-1-3",
      "name": "SubQ Snap 1.3",
      "provider": "Subquadratic",
      "type": "decision",
      "source": "aaDecision21",
      "pricing": null,
      "notes": "77 pontos Decision Index v2.1; 384K contexto; US$ 0,04/M entrada; gratuito até 13/12; US$137/M tarefas na tarifa normal."
    },
    {
      "id": "subq-snap-1-2",
      "name": "SubQ Snap 1.2",
      "provider": "Subquadratic",
      "type": "decision",
      "source": "aaDecision21",
      "pricing": null,
      "notes": "73 pontos Decision Index v2.1; US$137/M tarefas."
    },
    {
      "id": "subq-snap-1-1",
      "name": "SubQ Snap 1.1",
      "provider": "Subquadratic",
      "type": "decision",
      "source": "aaDecision21",
      "pricing": null,
      "notes": "68 pontos Decision Index v2.1."
    },
    {
      "id": "liquid-d1-3-ultra",
      "name": "d1.3-ultra",
      "provider": "Liquid AI",
      "type": "decision",
      "source": "aaDecision21",
      "pricing": null,
      "notes": "76 pontos Decision Index v2.1; US$133/M tarefas."
    },
    {
      "id": "base-bison-31b",
      "name": "Bison 31B",
      "provider": "Base Labs",
      "type": "decision",
      "source": "aaDecision21",
      "pricing": null,
      "notes": "76 pontos Decision Index v2.1."
    },
    {
      "id": "jev-1-16",
      "name": "Jev 1.16",
      "provider": "System One",
      "type": "decision",
      "source": "consoleDec31",
      "pricing": null,
      "notes": "US$0,021/M entrada (50% off até 31/12), padrão US$0,042/M; saída gratuita."
    },
    {
      "id": "jev-1-14",
      "name": "Jev 1.14",
      "provider": "System One",
      "type": "decision",
      "source": "consoleDec31",
      "pricing": null,
      "notes": "US$0,042/M entrada; saída gratuita."
    },
    {
      "id": "gemini-decision-1",
      "name": "Gemini Decision 1",
      "provider": "Google",
      "type": "decision",
      "source": "consoleDec31",
      "pricing": null,
      "notes": "US$0,10/M entrada; saída gratuita."
    },
    {
      "id": "gpt-6-luna-decision",
      "name": "GPT 6 Luna Decision",
      "provider": "OpenAI",
      "type": "decision",
      "source": "consoleDec31",
      "pricing": null,
      "notes": "Até 272K: entrada US$0,10/M, cache 0,01, escrita 0,125; acima: 0,20/0,02/0,25; saída grátis."
    },
    {
      "id": "gpt-live-1-2",
      "name": "GPT-Live 1.2",
      "provider": "OpenAI",
      "type": "audio",
      "source": "live12Api",
      "pricing": null,
      "notes": "API Live: US$0,05/min áudio ativo, US$0,07/min vídeo ativo, US$0,02/min standby; ferramentas/backend cobrados à parte. Texto/áudio entrada e saída, vídeo entrada."
    }
  ],
  "go": {
    "plans": [
      {
        "id": "go",
        "name": "Go",
        "monthlyUsd": 10,
        "minMembers": 1,
        "billingTerms": [
          {
            "months": 1,
            "totalUsd": 10,
            "monthlyUsd": 10
          },
          {
            "months": 3,
            "totalUsd": 28.5,
            "monthlyUsd": 9.5
          },
          {
            "months": 6,
            "totalUsd": 55.5,
            "monthlyUsd": 9.25
          },
          {
            "months": 12,
            "totalUsd": 108,
            "monthlyUsd": 9
          }
        ]
      },
      {
        "id": "plus",
        "name": "Go Plus",
        "monthlyUsd": 40,
        "minMembers": 1,
        "billingTerms": [
          {
            "months": 1,
            "totalUsd": 40,
            "monthlyUsd": 40
          },
          {
            "months": 3,
            "totalUsd": 114,
            "monthlyUsd": 38
          },
          {
            "months": 6,
            "totalUsd": 222,
            "monthlyUsd": 37
          },
          {
            "months": 12,
            "totalUsd": 432,
            "monthlyUsd": 36
          }
        ]
      },
      {
        "id": "teams",
        "name": "Go Teams",
        "monthlyUsd": 20,
        "minMembers": 1,
        "billingTerms": [
          {
            "months": 1,
            "totalUsd": 20,
            "monthlyUsd": 20
          }
        ]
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
          "teams": 20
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
        "notes": "Desconto 50% até 30/11/2026; $4/$0,20/$20 depois. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial). Google redireciona ID direto para Carbon em 15/12; confirmar Go separadamente. Migração direta em 15/12 não implica remoção Go automática.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 55,
          "zdr": false,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
        "notes": "Long context >200k: 4/1/12 USD por 1M. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
          "teams": 20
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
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
        "notes": "Cache arredondado pelo tracker; verificar API. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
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
        "id": "go:kimi-k3-1-pro",
        "modelId": "kimi-k3-1-pro",
        "name": "Kimi K3.1 Pro",
        "apiId": "kimi-k3.1-pro",
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 120,
          "teams": 65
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
          "teams": 20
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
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
        "notes": "SKU sem revisão explícita; associação ao registro histórico é apenas referência. Confirmar backend. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial). ZDR mensal até 31/12/2026. Revalidar ZDR após expiração. Configuração Global obrigatória conforme docs.",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec",
          "validThrough": "2026-12-31"
        },
        "allowanceSource": "goDocsDec",
        "restrictions": {
          "requiresGlobal": true,
          "source": "goDocsDec"
        }
      },
      {
        "id": "go:step-5",
        "modelId": "step-5",
        "name": "Step 5",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 180,
          "teams": 65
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
        "notes": "Preview Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial). Promoção de limites temporária. Identidade final de novembro confirmada por AA.",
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
        "notes": "Franquia atual substitui promoção antiga de $500; desconto Console PAYG não presumido em Go. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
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
        "notes": "Prompt >100k: $0,50/$0,05/$2,50; escrita cache $0,625. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
        "notes": "Cache arredondado no tracker. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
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
        "notes": "Cache $0,016 na documentação Console; tracker arredonda $0,02. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec"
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
        "notes": "Regiões limitadas. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial). Hospedagem China; requer região Global. Configuração Global obrigatória conforme docs.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec",
        "restrictions": {
          "requiresGlobal": true,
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
        "notes": "Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial).",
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
        "id": "go:deepseek-v4-1-flash-1214",
        "modelId": "deepseek-v4-1-flash-1214",
        "name": "DeepSeek V4.1 Flash 1214",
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
        "source": "goDec15",
        "notes": "SKU 1214 anunciado 15/12; franquias e requisições estimadas confirmadas, ID de API legado não revalidado em conta. Preço Go secundário preservado; não confundir com PAYG. ZDR mensal até 31/12/2026. Configuração Global obrigatória conforme docs.",
        "availability": "listed",
        "endpoint": "https://opencode.ai/inference/go",
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec15",
          "validThrough": "2026-12-31"
        },
        "allowanceSource": "goDec15",
        "restrictions": {
          "requiresGlobal": true,
          "source": "goDocsDec15"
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
        "notes": "Contributor; regiões limitadas. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial). Requer autorização de endpoints pagos que treinam com solicitações.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": null,
          "zdr": false,
          "training": true,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec",
        "restrictions": {
          "requiresTrainingConsent": true,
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
        "notes": "Contributor; regiões limitadas. Franquias Go/Plus observadas 11/12; Teams = Go + US$ 5 por membro (regra oficial). Requer autorização de endpoints pagos que treinam com solicitações.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": null,
          "zdr": false,
          "training": true,
          "source": "goDocsDec"
        },
        "allowanceSource": "goDocsDec",
        "restrictions": {
          "requiresTrainingConsent": true,
          "source": "goDocsDec"
        }
      },
      {
        "id": "go:hy4-1-flash",
        "modelId": "hy4-1-flash",
        "name": "Hy4.1 Flash",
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
          "source": "goDec31",
          "unit": "USD/1M tokens",
          "status": "unverified",
          "scope": "Go — tarifa individual não confirmada"
        },
        "source": "goDec31",
        "notes": "Coleta pública 31/12; Teams pela regra Go+US$5 anterior; acesso autenticado e tarifa unitária Go não verificados. ",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec31"
        },
        "allowanceSource": "goDec31"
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
        "notes": "Gratuito temporário; consentimento de treinamento e limitações regionais. Requer autorização de endpoints pagos que treinam com solicitações.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": true,
          "source": "goDocsDec"
        },
        "restrictions": {
          "requiresTrainingConsent": true,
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
        "id": "go:subq-savant-1-4",
        "modelId": "subq-savant-1-4",
        "name": "SubQ Savant 1.4",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 240,
          "teams": 65
        },
        "requests5h": {
          "go": 14000,
          "plus": 56100
        },
        "price": {
          "input": null,
          "cacheRead": null,
          "output": null,
          "source": "goDec31",
          "unit": "USD/1M tokens",
          "status": "unverified",
          "scope": "Go — tarifa individual não confirmada"
        },
        "source": "goDec31",
        "notes": "Coleta pública 31/12; Teams pela regra Go+US$5 anterior; acesso autenticado e tarifa unitária Go não verificados. Regiões limitadas; substitui oferta promocional anterior.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": false,
          "source": "goDocsDec31"
        },
        "allowanceSource": "goDec31"
      },
      {
        "id": "go:muse-ember-1-1",
        "modelId": "muse-ember-1-1",
        "name": "Muse Ember 1.1",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 240,
          "teams": 65
        },
        "requests5h": {
          "go": 41200,
          "plus": 165000
        },
        "price": {
          "input": null,
          "cacheRead": null,
          "output": null,
          "source": "goDec31",
          "unit": "USD/1M tokens",
          "status": "unverified",
          "scope": "Go — tarifa individual não confirmada"
        },
        "source": "goDec31",
        "notes": "Coleta pública 31/12; Teams pela regra Go+US$5 anterior; acesso autenticado e tarifa unitária Go não verificados. Regiões limitadas; não confundir promoção Console Free com Go atual.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": false,
          "source": "goDocsDec31"
        },
        "allowanceSource": "goDec31"
      },
      {
        "id": "go:kimi-k3-2-flash",
        "modelId": "kimi-k3-2-flash",
        "name": "Kimi K3.2 Flash",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 15,
          "plus": 60,
          "teams": 20
        },
        "requests5h": {
          "go": 2650,
          "plus": 10600
        },
        "price": {
          "input": null,
          "cacheRead": null,
          "output": null,
          "source": "goDec31",
          "unit": "USD/1M tokens",
          "status": "unverified",
          "scope": "Go — tarifa individual não confirmada"
        },
        "source": "goDec31",
        "notes": "Coleta pública 31/12; Teams pela regra Go+US$5 anterior; acesso autenticado e tarifa unitária Go não verificados. ",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec31"
        },
        "allowanceSource": "goDec31"
      },
      {
        "id": "go:subq-savant-1-5",
        "modelId": "subq-savant-1-5",
        "name": "SubQ Savant 1.5",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 60,
          "plus": 240,
          "teams": 65
        },
        "requests5h": {
          "go": 14000,
          "plus": 56100
        },
        "price": {
          "input": null,
          "cacheRead": null,
          "output": null,
          "source": "goDec31",
          "unit": "USD/1M tokens",
          "status": "unverified",
          "scope": "Go — tarifa individual não confirmada"
        },
        "source": "goDec31",
        "notes": "Coleta pública 31/12; Teams pela regra Go+US$5 anterior; acesso autenticado e tarifa unitária Go não verificados. Regiões limitadas.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 30,
          "zdr": false,
          "training": false,
          "source": "goDocsDec31"
        },
        "allowanceSource": "goDec31"
      },
      {
        "id": "go:deepseek-v4-1-flash-1214-fast",
        "modelId": "deepseek-v4-1-flash-1214",
        "name": "DeepSeek V4.1 Flash 1214 Fast",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 20,
          "plus": 80,
          "teams": 25
        },
        "requests5h": {
          "go": 4300,
          "plus": 17200
        },
        "price": {
          "input": null,
          "cacheRead": null,
          "output": null,
          "source": "goDec31",
          "unit": "USD/1M tokens",
          "status": "unverified",
          "scope": "Go — tarifa individual não confirmada"
        },
        "source": "goDec31",
        "notes": "Coleta pública 31/12; Teams pela regra Go+US$5 anterior; acesso autenticado e tarifa unitária Go não verificados. SKU Fast; não atribuir velocidade/benchmark sem medição específica; ZDR mensal até 31/12.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec31"
        },
        "allowanceSource": "goDec31"
      },
      {
        "id": "go:glm-5-3-fast",
        "modelId": "glm-5-3",
        "name": "GLM-5.3 Fast",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 20,
          "plus": 80,
          "teams": 25
        },
        "requests5h": {
          "go": 105,
          "plus": 418
        },
        "price": {
          "input": null,
          "cacheRead": null,
          "output": null,
          "source": "goDec31",
          "unit": "USD/1M tokens",
          "status": "unverified",
          "scope": "Go — tarifa individual não confirmada"
        },
        "source": "goDec31",
        "notes": "Coleta pública 31/12; Teams pela regra Go+US$5 anterior; acesso autenticado e tarifa unitária Go não verificados. Variante de serviço, não modelo distinto.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec31"
        },
        "allowanceSource": "goDec31"
      },
      {
        "id": "go:kimi-k3-1-pro-fast",
        "modelId": "kimi-k3-1-pro",
        "name": "Kimi K3.1 Pro Fast",
        "apiId": null,
        "access": "subscription",
        "allowance": {
          "go": 20,
          "plus": 80,
          "teams": 25
        },
        "requests5h": {
          "go": 117,
          "plus": 468
        },
        "price": {
          "input": null,
          "cacheRead": null,
          "output": null,
          "source": "goDec31",
          "unit": "USD/1M tokens",
          "status": "unverified",
          "scope": "Go — tarifa individual não confirmada"
        },
        "source": "goDec31",
        "notes": "Coleta pública 31/12; Teams pela regra Go+US$5 anterior; acesso autenticado e tarifa unitária Go não verificados. Variante de serviço, não modelo distinto.",
        "availability": "listed",
        "endpoint": null,
        "privacy": {
          "retentionDays": 0,
          "zdr": true,
          "training": null,
          "source": "goDocsDec31"
        },
        "allowanceSource": "goDec31"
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
      "goDocsDec",
      "goDec15",
      "goDocsDec15",
      "goDec31",
      "goDocsDec31"
    ],
    "note": "Franquias por modelo e janela compartilhadas. Teams = Go + US$ 5 por membro, desde 1 membro. Go/Plus: termos 1, 3, 6 e 12 meses; renovação Pix no Brasil conforme termo. Preços por token secundários de novembro não revalidados; IDs Go autenticados ausentes permanecem N/D. Ofertas Free temporárias e divergências não entram na projeção. Teams não cobre service accounts. Go/Plus cobrem o assinante e chaves do workspace conforme regras oficiais. Coleta 31/12: tabela comercial de 34 modelos, 29 visíveis na página; registros antigos não revalidados permanecem com fonte/data anteriores. Kimi K3.2, Savant 1.5 e Hy4.1 confirmados; Muse/Savant 1.4 agora com franquias pagas.",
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
    ],
    "billingSource": "goDocsDec",
    "billingNote": "Franquias mensais não mudam conforme termo; descontos 5%, 7,5%, 10%. Teams só mensal."
  },
  "pricingNotes": [
    [
      "GPT-6.3 Astra",
      "Standard até 272K: $8/$0,40/$40; acima: $16/$0,80/$60 em toda requisição; cache writes 30min/12h $10/$20 ou $20/$40. Batch 0,5×; Fast 2×; Ultrafast não suportado.",
      "apiAstra63"
    ],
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
    ],
    [
      "DeepSeek API peak/off-peak",
      "1017: peak .30/.006/1.20; off-peak .15/.003/.60. Pro: peak 1.32/.044/3.96; off-peak .66/.022/1.98. Peak dias úteis chineses 01–04 e 06–10 UTC, exceto feriados chineses. Busca/fetch server-side desde 18/11 não cobrados à parte; conteúdo entra no contexto.",
      "deepseekPricingDec"
    ],
    [
      "MiMo V2.6",
      "Pro .435/.0036/.87; Flash .14/.0028/.28 USD/M API internacional. Token Plan não compartilha saldo PAYG.",
      "mimoApiDec"
    ],
    [
      "Gemini Helium",
      "Standard 1,50/0,075/7,50; Batch e Flex 0,75/0,0375/3,75; Priority 2,70/0,135/13,50 USD/M. Cache implícito; thinking cobrado como saída; grounding Search/Maps conforme tabela. Free API com limites.",
      "heliumPricing"
    ],
    [
      "Claude Opus/Sonnet 5.6",
      "US$4/20 e $2/10; cache read $0,20/$0,10; gravação 5min $5/$2,50 e 1h $8/$4; Batch metade.",
      "claude56Price"
    ],
    [
      "Gemini Helium",
      "US$1,50/7,50; cache read $0,075; contexto unificado, cache implícito; cotas por superfície não inferidas.",
      "heliumCloudGuideDec30"
    ],
    "31/12: preços diretos Kimi K3.2, Mistral 5 e Savant 1.5; Go é diferente de Console; promoções/rotas Fast temporárias, sem inferir preço Go pelo PAYG."
  ],
  "watch": [
    [
      "GPT-6.3 Astra",
      "Persistent: custo/tempo AA ainda N/D; validar multimodalidade por superfície, benchmarks de áudio/vídeo e campanhas práticas próprias. Sem pressupor Go ou pesos disponíveis.",
      "astra63AA"
    ],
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
    ],
    [
      "Dados AA",
      "Novos modelos e medições do catálogo de dezembro; esforço não especificado fica reported; não converter $0,00 arredondado em custo zero.",
      "aaReleasesDec"
    ],
    [
      "Claude 5.6 / Gemini Helium",
      "Sem parâmetros, quantizações, testes Blender próprios, franquia Go ou VRAM local confirmados. BenchCAD e demonstração WebGL não substituem campanha geométrica.",
      "claude56Launch"
    ],
    [
      "Outros lançamentos de dezembro",
      "Triagem pendente: Xing4.1-flash, Agent-Venus, Sage-NCP, Laser Blue e outros. Dory, Cascade, Hydra, MiniCPM-o, GPT-Live, Qwen Image/Audio e MAGI auditados nesta revisão; Lyria 4 já cadastrado em mídia.",
      "releaseWatchDec31"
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
    ],
    [
      "Microsoft",
      "MAI Code",
      "2 e 2.1 registrados; sem medição publicada."
    ],
    [
      "Institute of Foundation Models",
      "K2 Horizon",
      "Seis checkpoints separados, pesos AA e contexto."
    ],
    [
      "IBM",
      "Granite 4.2",
      "3B, 8B e 30B; pontuações pendentes."
    ]
  ],
  "methodology": [
    "Dados do AA v5.0.2 por configuração. 'reported' é esforço publicado sem rótulo equivalente a Medium/High; não atribuir ao nível de esforço por suposição.",
    "AA por tarefa inclui entrada, cache, raciocínio e saída; não multiplicar preços por token para reproduzir custo AA. Modelos com score sem custo conservam null.",
    "Contexto arredondado da listagem AA não é limite exato da API; maxOutputTokens permanece null quando não verificado.",
    "Dados do catálogo Go (franquia, estimativas) têm fonte oficial; tarifas-base secundárias explicitamente provisórias. API IDs nulos não são adivinhados.",
    "Nenhuma pontuação qualitativa ou de visão/3D/design foi extrapolada para novos modelos; validação dessas suites ainda necessária.",
    "A integração não altera histórico AA v4.1.1. Registros anteriores com IDs idênticos são reutilizados, não duplicados.",
    "Atualização 11/12/2026: preservar datas das fontes de novembro; dados não coletados novamente não ganham frescor artificial. Novos benchmarks da Meta são resultados publicados pelo fabricante, não execuções locais. Ofertas de Console e Go são separadas. Modelos especializados e candidatos não recebem pontuações inventadas.",
    "Revisão complementar 11/12: registros AA com data de consulta por execução, resultados agregados sem esforço explícito como reported. Custo arredondado $0,00 tratado como desconhecido; preço observado de API não equivale à tarifa oficial. Console PAYG não implica disponibilidade Go.",
    "As ofertas de assinatura atuais são notas de escopo por plano, não inferência de acesso individual. GLM-5.4 preço direto confirmado; MiniMax M4 preço de gateway continua provisório. Preços legados Z.ai revalidados separadamente. Não inferir que remoção na API direta significa retirada de Console.",
    "Revisão .3: resultados de model cards marcados vendor, por checkpoint e harness; tabelas de calendário, decisão e Office independentes com suas próprias unidades. Nenhuma pontuação de inteligência foi inferida desses testes. Campo performance legado AA desativado 10/12; preserve v3 e janela de observação.",
    "GPT-6.3 Astra: AA Terminal-Bench 4.1 Max 66,2% (snapshot 12/12) difere dos 67,3% da tabela de lançamento. Science Max 82,9% AA vs 78,9% lançamento; preservar coortes e configurações. Persistent é protocolo de execução, não valor reasoning.effort.",
    "18/12: AA v5.1 em coorte separada; benchmarkVersion do snapshot histórico de esforços permanece 5.0.2. Helium não recebe nota v5.0.2. Valores comunitários não entram no ranking.",
    "Snapshot 30/12: novas configurações AA v5.1.1 são coorte separada; benchmarkVersion global 5.0.2 preservado para registros históricos. Minimal não significa raciocínio desligado. Claude AA usa Default Fallback. FrontierCode Main de lançamento ≠ FrontierCode-AA.",
    "Revisão 31/12: System Card, Google Model Card e dossiês técnicos adicionais; comparador separa versões AA, sem equiparar resultados de harnesses diferentes. Dados anteriores preservados.",
    "Integração PR #12/#13: Helium único, snapshots de 18/12 e 30/12 preservados; tarifas Batch/Flex/Priority e Go/Console por data. Coortes Blender mantidas integralmente. Repetições de fontes/harnesses são observações distintas, não novas execuções.",
    "31/12: AA v5.1.1 expandido; comparação usa coorte datada, não sobrescreve 5.0.2. Custo de Kimi varia entre capturas AA; valores de uma única tabela mantidos. Model card com harness distinto não vira benchmark AA. Preços terceiros não são tarifa direta.",
    "Revisão complementar 31/12: Dory K=1–4 e Hydra K agentes são configurações distintas de AA; tabelas de loops/equipe descritivas. DeepRSI Elo e custo de tokens separado de AA e GPU; subconjunto acessível, não leaderboard completo."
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
    ],
    [
      "OpenAI API",
      "GPT-5",
      "2026-12-11",
      "encerramento anunciado",
      "GPT-6.2 Sol",
      "openaiLifecycleDec"
    ],
    [
      "OpenAI API",
      "GPT-5 Mini",
      "2026-12-11",
      "encerramento anunciado",
      "GPT-6.1 Terra",
      "openaiLifecycleDec"
    ],
    [
      "OpenAI API",
      "GPT-5 Nano",
      "2026-12-11",
      "encerramento anunciado",
      "GPT-6 Luna",
      "openaiLifecycleDec"
    ],
    [
      "OpenAI API",
      "GPT-5 Pro",
      "2026-12-11",
      "encerramento anunciado",
      "GPT-6.2 Sol (reasoning.mode: pro)",
      "openaiLifecycleDec"
    ],
    [
      "OpenAI API",
      "o3",
      "2026-12-11",
      "encerramento anunciado",
      "GPT-6.2 Sol",
      "openaiLifecycleDec"
    ],
    [
      "OpenAI API",
      "o3-pro",
      "2026-12-11",
      "encerramento anunciado",
      "GPT-6.2 Sol (reasoning.mode: pro)",
      "openaiLifecycleDec"
    ],
    [
      "OpenAI API",
      "tts-1",
      "2027-01-06",
      "encerramento anunciado",
      "GPT Realtime 2.1 Mini",
      "openaiLifecycleDec"
    ],
    [
      "OpenAI API",
      "tts-1-hd",
      "2027-01-06",
      "encerramento anunciado",
      "GPT Realtime 2.1 Mini",
      "openaiLifecycleDec"
    ],
    [
      "OpenAI API",
      "gpt-4o-mini-tts",
      "2027-01-06",
      "encerramento anunciado",
      "GPT Realtime 2.1 Mini",
      "openaiLifecycleDec"
    ],
    [
      "OpenAI API",
      "GPT-4o (2024-08-06 / 2024-11-20)",
      "2027-01-14",
      "encerramento anunciado",
      "GPT-6 Luna",
      "openaiLifecycleDec"
    ],
    [
      "Xiaomi API",
      "MiMo V2.5 Pro",
      "2026-10-21",
      "encerrado",
      "MiMo V2.6 Pro",
      "mimoPlanDec"
    ],
    [
      "Xiaomi API",
      "MiMo V2.5",
      "2026-10-21",
      "encerrado",
      "MiMo V2.6 Flash",
      "mimoPlanDec"
    ],
    [
      "Alibaba Token Plan",
      "qwen4-max-preview",
      "2026-11-25",
      "encerrado",
      "qwen4-max",
      "qwenPlanLifecycle"
    ],
    [
      "DeepSeek API",
      "DeepSeek V4.1 Flash 1017",
      "2026-12-14",
      "revisão substituída (API direta)",
      "DeepSeek V4.1 Flash 1214",
      "deepseek1214Launch"
    ]
  ],
  "console": {
    "date": "2026-12-31",
    "source": "consoleDec",
    "offers": [
      {
        "modelId": "gpt-6-3-astra",
        "name": "GPT 6.3 Astra",
        "apiId": "gpt-6.3-astra",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 8,
          "cacheRead": 0.4,
          "output": 40,
          "source": "astra63Console",
          "unit": "USD/1M tokens",
          "cacheWrite": 10,
          "longContext": {
            "threshold": 272000,
            "input": 16,
            "cacheRead": 0.8,
            "output": 60,
            "cacheWrite": 20
          }
        },
        "notes": "Listado em Console pago; não implica acesso Go. Acima de 272K tarifa diferenciada.",
        "status": "listed"
      },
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
        "modelId": "deepseek-v4-1-flash-1214",
        "name": "DeepSeek V4.1 Flash 1214 Ultra Fast",
        "apiId": "deepseek-v4.1-flash-ultra-fast",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 1.2,
          "cacheRead": 0.024,
          "output": 4.8,
          "cacheWrite": null,
          "source": "consoleDec31",
          "unit": "USD/1M tokens"
        },
        "notes": "Coleta 31/12; Temporário; revisão 1214 explicitada na documentação; não atribuir benchmarks da rota normal.",
        "status": "listed"
      },
      {
        "modelId": "deepseek-v4-1-flash-1214",
        "name": "DeepSeek V4.1 Flash 1214",
        "apiId": "deepseek-v4.1-flash",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.12,
          "cacheRead": 0.0024,
          "output": 0.48,
          "source": "consoleDec15",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "60% off sobre 0,30 / 0,006 / 1,20; confirmado 15/12. Identificador legado preservado; não testado.",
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
          "cacheWrite": null,
          "longContext": {
            "threshold": 200000,
            "input": 4,
            "cacheRead": 1,
            "output": 12,
            "cacheWrite": null
          }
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
          "cacheWrite": 0.125,
          "longContext": {
            "threshold": 100000,
            "input": 0.5,
            "cacheRead": 0.05,
            "output": 2.5,
            "cacheWrite": 0.625
          }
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
          "cacheWrite": null,
          "longContext": {
            "threshold": 200000,
            "input": 0.3,
            "cacheRead": 0.012,
            "output": 1.5,
            "cacheWrite": null
          }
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
      },
      {
        "modelId": "gpt-6-2-astra",
        "name": "GPT 6.2 Astra",
        "apiId": "gpt-6.2-astra",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 8,
          "cacheRead": 0.4,
          "output": 40,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 10,
          "longContext": {
            "threshold": 272000,
            "input": 16,
            "cacheRead": 0.8,
            "output": 60,
            "cacheWrite": 20
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-6-2-sol",
        "name": "GPT 6.2 Sol",
        "apiId": "gpt-6.2-sol",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 2,
          "cacheRead": 0.1,
          "output": 10,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 2.5,
          "longContext": {
            "threshold": 272000,
            "input": 4,
            "cacheRead": 0.2,
            "output": 15,
            "cacheWrite": 5
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-6-astra",
        "name": "GPT 6 Astra",
        "apiId": "gpt-6-astra",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 10,
          "cacheRead": 1,
          "output": 50,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 12.5,
          "longContext": {
            "threshold": 272000,
            "input": 20,
            "cacheRead": 2,
            "output": 75,
            "cacheWrite": 25
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-6-sol",
        "name": "GPT 6 Sol",
        "apiId": "gpt-6-sol",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 2,
          "cacheRead": 0.2,
          "output": 10,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 2.5,
          "longContext": {
            "threshold": 272000,
            "input": 4,
            "cacheRead": 0.4,
            "output": 15,
            "cacheWrite": 5
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-6-1-sol",
        "name": "GPT 6.1 Sol",
        "apiId": "gpt-6.1-sol",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 2,
          "cacheRead": 0.1,
          "output": 10,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 2.5,
          "longContext": {
            "threshold": 272000,
            "input": 4,
            "cacheRead": 0.2,
            "output": 15,
            "cacheWrite": 5
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-6-luna",
        "name": "GPT 6 Luna",
        "apiId": "gpt-6-luna",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 0.1,
          "cacheRead": 0.01,
          "output": 0.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 0.125,
          "longContext": {
            "threshold": 272000,
            "input": 0.2,
            "cacheRead": 0.02,
            "output": 0.75,
            "cacheWrite": 0.25
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-6-sol",
        "name": "GPT 5.6 Sol",
        "apiId": "gpt-5.6-sol",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 4,
          "cacheRead": 0.4,
          "output": 20,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 5,
          "longContext": {
            "threshold": 272000,
            "input": 8,
            "cacheRead": 0.8,
            "output": 30,
            "cacheWrite": 10
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-6-terra",
        "name": "GPT 5.6 Terra",
        "apiId": "gpt-5.6-terra",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 2,
          "cacheRead": 0.2,
          "output": 12,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 2.5,
          "longContext": {
            "threshold": 272000,
            "input": 4,
            "cacheRead": 0.4,
            "output": 18,
            "cacheWrite": 5
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-6-luna",
        "name": "GPT 5.6 Luna",
        "apiId": "gpt-5.6-luna",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 0.2,
          "cacheRead": 0.02,
          "output": 1.2,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 0.25,
          "longContext": {
            "threshold": 272000,
            "input": 0.4,
            "cacheRead": 0.04,
            "output": 1.8,
            "cacheWrite": 0.5
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-5",
        "name": "GPT 5.5",
        "apiId": "gpt-5.5",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 5,
          "cacheRead": 0.5,
          "output": 30,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "longContext": {
            "threshold": 272000,
            "input": 10,
            "cacheRead": 1,
            "output": 45,
            "cacheWrite": null
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-5-pro",
        "name": "GPT 5.5 Pro",
        "apiId": "gpt-5.5-pro",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 30,
          "cacheRead": 30,
          "output": 180,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-4",
        "name": "GPT 5.4",
        "apiId": "gpt-5.4",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 2.5,
          "cacheRead": 0.25,
          "output": 15,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "longContext": {
            "threshold": 272000,
            "input": 5,
            "cacheRead": 0.5,
            "output": 22.5,
            "cacheWrite": null
          }
        },
        "notes": "Tarifa acima de 272000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-4-pro",
        "name": "GPT 5.4 Pro",
        "apiId": "gpt-5.4-pro",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 30,
          "cacheRead": 30,
          "output": 180,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-4-mini",
        "name": "GPT 5.4 Mini",
        "apiId": "gpt-5.4-mini",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 0.75,
          "cacheRead": 0.075,
          "output": 4.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-4-nano",
        "name": "GPT 5.4 Nano",
        "apiId": "gpt-5.4-nano",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 0.2,
          "cacheRead": 0.02,
          "output": 1.25,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-3-codex-spark",
        "name": "GPT 5.3 Codex Spark",
        "apiId": "gpt-5.3-codex-spark",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.75,
          "cacheRead": 0.175,
          "output": 14,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-3-codex",
        "name": "GPT 5.3 Codex",
        "apiId": "gpt-5.3-codex",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.75,
          "cacheRead": 0.175,
          "output": 14,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-2",
        "name": "GPT 5.2",
        "apiId": "gpt-5.2",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.75,
          "cacheRead": 0.175,
          "output": 14,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-2-codex",
        "name": "GPT 5.2 Codex",
        "apiId": "gpt-5.2-codex",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.75,
          "cacheRead": 0.175,
          "output": 14,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-1",
        "name": "GPT 5.1",
        "apiId": "gpt-5.1",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.07,
          "cacheRead": 0.107,
          "output": 8.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-1-codex",
        "name": "GPT 5.1 Codex",
        "apiId": "gpt-5.1-codex",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.07,
          "cacheRead": 0.107,
          "output": 8.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-1-codex-max",
        "name": "GPT 5.1 Codex Max",
        "apiId": "gpt-5.1-codex-max",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.25,
          "cacheRead": 0.125,
          "output": 10,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-1-codex-mini",
        "name": "GPT 5.1 Codex Mini",
        "apiId": "gpt-5.1-codex-mini",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 0.25,
          "cacheRead": 0.025,
          "output": 2,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5",
        "name": "GPT 5",
        "apiId": "gpt-5",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.07,
          "cacheRead": 0.107,
          "output": 8.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-codex",
        "name": "GPT 5 Codex",
        "apiId": "gpt-5-codex",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.07,
          "cacheRead": 0.107,
          "output": 8.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gpt-5-nano",
        "name": "GPT 5 Nano",
        "apiId": "gpt-5-nano",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 0.05,
          "cacheRead": 0.005,
          "output": 0.4,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-fable-5-1",
        "name": "Claude Fable 5.1",
        "apiId": "claude-fable-5-1",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 10,
          "cacheRead": 0.25,
          "output": 50,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 12.5
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-fable-5",
        "name": "Claude Fable 5",
        "apiId": "claude-fable-5",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 10,
          "cacheRead": 1,
          "output": 50,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 12.5
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-opus-5",
        "name": "Claude Opus 5",
        "apiId": "claude-opus-5",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 5,
          "cacheRead": 0.5,
          "output": 25,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 6.25
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-opus-4-8",
        "name": "Claude Opus 4.8",
        "apiId": "claude-opus-4-8",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 5,
          "cacheRead": 0.5,
          "output": 25,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 6.25
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-opus-4-7",
        "name": "Claude Opus 4.7",
        "apiId": "claude-opus-4-7",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 5,
          "cacheRead": 0.5,
          "output": 25,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 6.25
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-opus-4-6",
        "name": "Claude Opus 4.6",
        "apiId": "claude-opus-4-6",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 5,
          "cacheRead": 0.5,
          "output": 25,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 6.25
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-opus-4-5",
        "name": "Claude Opus 4.5",
        "apiId": "claude-opus-4-5",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 5,
          "cacheRead": 0.5,
          "output": 25,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 6.25
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-sonnet-5",
        "name": "Claude Sonnet 5",
        "apiId": "claude-sonnet-5",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 2,
          "cacheRead": 0.2,
          "output": 10,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 2.5
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-sonnet-4-6",
        "name": "Claude Sonnet 4.6",
        "apiId": "claude-sonnet-4-6",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 3,
          "cacheRead": 0.3,
          "output": 15,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 3.75
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "claude-haiku-4-5",
        "name": "Claude Haiku 4.5",
        "apiId": "claude-haiku-4-5",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 1,
          "cacheRead": 0.1,
          "output": 5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 1.25
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gemini-3-5-flash",
        "name": "Gemini 3.5 Flash",
        "apiId": "gemini-3.5-flash",
        "endpoint": "https://opencode.ai/inference/google/v1beta/models/gemini-3.5-flash",
        "price": {
          "input": 1.5,
          "cacheRead": 0.15,
          "output": 9,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gemini-3-5-flash-lite",
        "name": "Gemini 3.5 Flash Lite",
        "apiId": "gemini-3.5-flash-lite",
        "endpoint": "https://opencode.ai/inference/google/v1beta/models/gemini-3.5-flash-lite",
        "price": {
          "input": 0.3,
          "cacheRead": 0.03,
          "output": 2.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "grok-4-6",
        "name": "Grok 4.6",
        "apiId": "grok-4.6",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 2,
          "cacheRead": 0.5,
          "output": 6,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "longContext": {
            "threshold": 200000,
            "input": 4,
            "cacheRead": 1,
            "output": 12,
            "cacheWrite": null
          }
        },
        "notes": "Tarifa acima de 200000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "grok-4-5",
        "name": "Grok 4.5",
        "apiId": "grok-4.5",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 2,
          "cacheRead": 0.3,
          "output": 6,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null,
          "longContext": {
            "threshold": 200000,
            "input": 4,
            "cacheRead": 0.6,
            "output": 12,
            "cacheWrite": null
          }
        },
        "notes": "Tarifa acima de 200000 tokens registrada separadamente.",
        "status": "listed"
      },
      {
        "modelId": "grok-build-0-1",
        "name": "Grok Build 0.1",
        "apiId": "grok-build-0.1",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1,
          "cacheRead": 0.2,
          "output": 2,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "glm-5-3-flash",
        "name": "GLM 5.3 Flash",
        "apiId": "glm-5.3-flash",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.15,
          "cacheRead": 0.03,
          "output": 0.5,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "kimi-k3",
        "name": "Kimi K3",
        "apiId": "kimi-k3",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 3,
          "cacheRead": 0.3,
          "output": 15,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 3
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "kimi-k2-6",
        "name": "Kimi K2.6",
        "apiId": "kimi-k2.6",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.95,
          "cacheRead": 0.16,
          "output": 4,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "kimi-k2-5",
        "name": "Kimi K2.5",
        "apiId": "kimi-k2.5",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.6,
          "cacheRead": 0.1,
          "output": 3,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "qwen3-6-plus",
        "name": "Qwen3.6 Plus",
        "apiId": "qwen3.6-plus",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 0.5,
          "cacheRead": 0.05,
          "output": 3,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 0.625
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "qwen3-5-plus",
        "name": "Qwen3.5 Plus",
        "apiId": "qwen3.5-plus",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 0.2,
          "cacheRead": 0.02,
          "output": 1.2,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": 0.25
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "minimax-m3",
        "name": "MiniMax M3",
        "apiId": "minimax-m3",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.3,
          "cacheRead": 0.06,
          "output": 1.2,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "minimax-m2-7",
        "name": "MiniMax M2.7",
        "apiId": "minimax-m2.7",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.3,
          "cacheRead": 0.06,
          "output": 1.2,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "minimax-m2-5",
        "name": "MiniMax M2.5",
        "apiId": "minimax-m2.5",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.3,
          "cacheRead": 0.06,
          "output": 1.2,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "muse-spark-1-3",
        "name": "Muse Spark 1.3",
        "apiId": "muse-spark-1.3",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.25,
          "cacheRead": 0.15,
          "output": 4.25,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "muse-spark-1-2",
        "name": "Muse Spark 1.2",
        "apiId": "muse-spark-1.2",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 1.25,
          "cacheRead": 0.15,
          "output": 4.25,
          "source": "consoleDec",
          "unit": "USD/1M tokens",
          "cacheWrite": null
        },
        "notes": "",
        "status": "listed"
      },
      {
        "modelId": "gemini-helium",
        "name": "Gemini Helium",
        "apiId": "gemini-helium",
        "endpoint": "https://opencode.ai/inference/google/v1beta/models/gemini-helium",
        "price": {
          "input": 1.5,
          "output": 7.5,
          "cacheRead": 0.075,
          "cacheWrite": null,
          "source": "consoleDec30",
          "unit": "USD/1M tokens"
        },
        "notes": "Conferido 30/12; Console pago, não pressupõe Go.",
        "status": "listed"
      },
      {
        "modelId": "claude-sonnet-5-6",
        "name": "Claude Sonnet 5.6",
        "apiId": "claude-sonnet-5-6",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 2,
          "output": 10,
          "cacheRead": 0.1,
          "cacheWrite": 2.5,
          "source": "consoleDec30",
          "unit": "USD/1M tokens"
        },
        "notes": "Conferido 30/12; Console pago, não pressupõe Go.",
        "status": "listed"
      },
      {
        "modelId": "claude-opus-5-6",
        "name": "Claude Opus 5.6",
        "apiId": "claude-opus-5-6",
        "endpoint": "https://opencode.ai/inference/anthropic/v1/messages",
        "price": {
          "input": 4,
          "output": 20,
          "cacheRead": 0.2,
          "cacheWrite": 5,
          "source": "consoleDec30",
          "unit": "USD/1M tokens"
        },
        "notes": "Conferido 30/12; Console pago, não pressupõe Go.",
        "status": "listed"
      },
      {
        "modelId": "deepseek-v4-1-flash-1214",
        "name": "DeepSeek V4.1 Flash 1214 Fast",
        "apiId": "deepseek-v4.1-flash-fast",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0.6,
          "cacheRead": 0.012,
          "output": 2.4,
          "cacheWrite": null,
          "source": "consoleDec31",
          "unit": "USD/1M tokens"
        },
        "notes": "Coleta 31/12; Temporário; rota distinta.",
        "status": "listed"
      },
      {
        "modelId": "glm-5-3",
        "name": "GLM 5.3 Fast",
        "apiId": "glm-5.3-fast",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 2.8,
          "cacheRead": 0.52,
          "output": 8.8,
          "cacheWrite": null,
          "source": "consoleDec31",
          "unit": "USD/1M tokens"
        },
        "notes": "Coleta 31/12; Temporário.",
        "status": "listed"
      },
      {
        "modelId": "kimi-k3-1-pro",
        "name": "Kimi K3.1 Pro Fast",
        "apiId": "kimi-k3.1-pro-fast",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 4,
          "cacheRead": 0.4,
          "output": 20,
          "cacheWrite": 4,
          "source": "consoleDec31",
          "unit": "USD/1M tokens"
        },
        "notes": "Coleta 31/12; Temporário.",
        "status": "listed"
      },
      {
        "modelId": "subq-savant-1-5",
        "name": "SubQ Savant 1.5",
        "apiId": "subq-savant-1.5",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 0.1,
          "cacheRead": 0.01,
          "output": 0.5,
          "cacheWrite": null,
          "source": "consoleDec31",
          "unit": "USD/1M tokens"
        },
        "notes": "Coleta 31/12; ",
        "status": "listed"
      },
      {
        "modelId": "subq-savant-1-4",
        "name": "SubQ Savant 1.4",
        "apiId": "subq-savant-1.4",
        "endpoint": "https://opencode.ai/inference/openai/v1/responses",
        "price": {
          "input": 0.1,
          "cacheRead": 0.01,
          "output": 0.5,
          "cacheWrite": null,
          "source": "consoleDec31",
          "unit": "USD/1M tokens"
        },
        "notes": "Coleta 31/12; ",
        "status": "listed"
      },
      {
        "modelId": "deepseek-v4-1-flash-1214",
        "name": "DeepSeek V4.1 Flash 1214 Free",
        "apiId": "deepseek-v4.1-flash-free",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0,
          "cacheRead": 0,
          "output": 0,
          "cacheWrite": null,
          "source": "consoleDec31",
          "unit": "USD/1M tokens"
        },
        "notes": "Coleta 31/12; Temporário, ZDR e sem treino conforme Console.",
        "status": "listed"
      },
      {
        "modelId": "hy4-1-flash",
        "name": "Hy4.1 Flash Free",
        "apiId": "hy4-flash-free",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0,
          "cacheRead": 0,
          "output": 0,
          "cacheWrite": null,
          "source": "consoleDec31",
          "unit": "USD/1M tokens"
        },
        "notes": "Coleta 31/12; Temporário, não confundir Go.",
        "status": "listed"
      },
      {
        "modelId": "flint-1-1",
        "name": "Flint 1.1 Free",
        "apiId": "flint-v1.1-free",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0,
          "cacheRead": 0,
          "output": 0,
          "cacheWrite": null,
          "source": "consoleDec31",
          "unit": "USD/1M tokens"
        },
        "notes": "Coleta 31/12; Temporário.",
        "status": "listed"
      },
      {
        "modelId": "mimo-v2-6-flash",
        "name": "MiMo-V2.6-Flash Free",
        "apiId": "mimo-v2.6-flash-free",
        "endpoint": "https://opencode.ai/inference/openai/v1/chat/completions",
        "price": {
          "input": 0,
          "cacheRead": 0,
          "output": 0,
          "cacheWrite": null,
          "source": "consoleDec31",
          "unit": "USD/1M tokens"
        },
        "notes": "Coleta 31/12; Temporário; feedback.",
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
      },
      {
        "name": "Big Pickle",
        "source": "consoleDec",
        "notes": "Oferta temporária exclusiva do cliente OpenCode; disponibilidade e política de dados dependem do SKU."
      },
      {
        "name": "Muse Ember 1.1 Free",
        "source": "consoleDec",
        "notes": "Oferta temporária exclusiva do cliente OpenCode; disponibilidade e política de dados dependem do SKU."
      },
      {
        "name": "DeepSeek V4.1 Flash Free",
        "source": "consoleDec",
        "notes": "Oferta temporária exclusiva do cliente OpenCode; disponibilidade e política de dados dependem do SKU."
      },
      {
        "name": "MiMo-V2.6-Flash Free",
        "source": "consoleDec",
        "notes": "Oferta temporária exclusiva do cliente OpenCode; disponibilidade e política de dados dependem do SKU."
      }
    ]
  },
  "revision": "2026-12-31.4",
  "modelMetadata": {
    "gpt-6-2-sol": {
      "knowledgeCutoff": "2026-06-01",
      "apiId": "gpt-6.2-sol",
      "openWeights": false,
      "outputModalities": [
        "text"
      ],
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "sourceIds": [
        "openaiSolDec"
      ]
    },
    "gpt-6-1-terra": {
      "knowledgeCutoff": "2026-06-01",
      "apiId": "gpt-6.1-terra",
      "openWeights": false,
      "defaultEffort": "medium",
      "supportedEfforts": [
        "none",
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "outputModalities": [
        "text"
      ],
      "sourceIds": [
        "openaiTerraDec"
      ]
    },
    "gpt-6-luna": {
      "knowledgeCutoff": "2026-05-18",
      "apiId": "gpt-6-luna",
      "openWeights": false,
      "outputModalities": [
        "text"
      ],
      "sourceIds": [
        "openaiLunaDec"
      ]
    },
    "claude-opus-5-5": {
      "knowledgeCutoff": "2026-06",
      "defaultEffort": "medium",
      "earliestRetirement": "2027-09-22",
      "apiId": "claude-opus-5-5",
      "openWeights": false,
      "outputModalities": [
        "text"
      ],
      "sourceIds": [
        "claudeSpecsDec"
      ]
    },
    "claude-sonnet-5-5": {
      "knowledgeCutoff": "2026-06",
      "defaultEffort": "high",
      "earliestRetirement": "2027-09-28",
      "apiId": "claude-sonnet-5-5",
      "openWeights": false,
      "outputModalities": [
        "text"
      ],
      "sourceIds": [
        "claudeSpecsDec"
      ]
    },
    "claude-haiku-5-5": {
      "knowledgeCutoff": "2026-06",
      "defaultEffort": "medium",
      "earliestRetirement": "2027-10-07",
      "apiId": "claude-haiku-5-5",
      "openWeights": false,
      "outputModalities": [
        "text"
      ],
      "sourceIds": [
        "claudeSpecsDec"
      ]
    },
    "gemini-4-hydrogen": {
      "apiId": "gemini-4-hydrogen",
      "openWeights": false,
      "outputModalities": [
        "text"
      ],
      "contextUnified": true,
      "longDecodeTokens": 1048576,
      "sourceIds": [
        "googleLifecycleDec"
      ]
    },
    "deepseek-v4-1-flash-1017": {
      "apiId": "deepseek-flash",
      "contextTokens": 1000000,
      "maxOutputTokens": 384000,
      "modalities": [
        "text",
        "image"
      ],
      "outputModalities": [
        "text"
      ],
      "sourceIds": [
        "deepseekPricingDec",
        "deepseek1214Launch"
      ],
      "notes": "Revisão histórica 1017 substituída na API direta pelo 1214 em 14/12/2026; endpoint deepseek-flash não fixa revisão. Limites e tarifa anteriores preservados como snapshot."
    }
  },
  "legacyTariffUpdates": {
    "glm-5-3": {
      "input": 1.4,
      "cacheRead": 0.26,
      "output": 4.4,
      "source": "zaiPricesDec",
      "unit": "USD/1M tokens",
      "effectiveFrom": "2026-12-11",
      "surface": "Z.ai API; cache storage gratuito por tempo limitado"
    },
    "glm-5-3-flash": {
      "input": 0.15,
      "cacheRead": 0.03,
      "output": 0.5,
      "source": "zaiPricesDec",
      "unit": "USD/1M tokens",
      "effectiveFrom": "2026-12-11",
      "surface": "Z.ai API; cache storage gratuito por tempo limitado"
    },
    "glm-5-2": {
      "input": 1.4,
      "cacheRead": 0.26,
      "output": 4.4,
      "source": "zaiPricesDec",
      "unit": "USD/1M tokens",
      "effectiveFrom": "2026-12-11",
      "surface": "Z.ai API; cache storage gratuito por tempo limitado"
    },
    "glm-5-1": {
      "input": 1.4,
      "cacheRead": 0.26,
      "output": 4.4,
      "source": "zaiPricesDec",
      "unit": "USD/1M tokens",
      "effectiveFrom": "2026-12-11",
      "surface": "Z.ai API; cache storage gratuito por tempo limitado"
    },
    "deepseek-v4-pro-0813": {
      "input": 1.32,
      "cacheRead": 0.044,
      "output": 3.96,
      "source": "deepseekPricingDec",
      "unit": "USD/1M tokens",
      "effectiveFrom": "2026-12-11",
      "surface": "DeepSeek API peak",
      "offPeak": {
        "input": 0.66,
        "cacheRead": 0.022,
        "output": 1.98
      }
    },
    "deepseek-v4-1-flash-1017": {
      "input": 0.3,
      "cacheRead": 0.006,
      "output": 1.2,
      "source": "deepseekPricingDec",
      "unit": "USD/1M tokens",
      "effectiveFrom": "2026-12-11",
      "surface": "DeepSeek API peak",
      "offPeak": {
        "input": 0.15,
        "cacheRead": 0.003,
        "output": 0.6
      }
    }
  },
  "subscriptionUpdates": [
    [
      "OpenAI",
      "Plus / Pro / Business / Enterprise / Edu elegíveis",
      "Work / Codex",
      "GPT-6.3 Astra desde 11/12 em rollout; Plus/Pro/Business 3× uso sobre 6.2 Astra; Persistent no Codex. Chat 6 Pro continua GPT-6 Pro. CLI autenticado por ChatGPT 0.177.1 ou posterior.",
      "astra63Picker"
    ],
    [
      "OpenAI",
      "Plus / Pro / Business",
      "Work / Codex",
      "Fast em modelos compatíveis até 31/12/2026 usa franquia/créditos à taxa Standard; confirmar elegibilidade e controle de workspace.",
      "astra63Work"
    ],
    [
      "OpenAI",
      "ChatGPT Free e Go",
      "Chat",
      "GPT-5.6 Luna (Instant e Pensar); acesso GPT-6.2 não presumido. Rollout e disponibilidade por conta.",
      "chatModelsDec"
    ],
    [
      "OpenAI",
      "ChatGPT Plus",
      "Chat",
      "GPT-6.2 em rollout nos modos Instant/Medium/High; sem Extra High e Pro.",
      "chatModelsDec"
    ],
    [
      "OpenAI",
      "Pro, Business, Enterprise",
      "Chat",
      "GPT-6.2 em rollout até Extra High; opção Pro continua GPT-6 Pro, baseado em GPT-6 Astra. Controle por workspace.",
      "chatModelsDec"
    ],
    [
      "OpenAI",
      "Pro 100 — US$ 100/mês",
      "Work / Codex",
      "Sem Ultrafast; franquia Work/Codex dobrada em relação à anterior. Cotas Chat separadas.",
      "chatProDec"
    ],
    [
      "OpenAI",
      "Pro 200 — US$ 200/mês",
      "Codex",
      "Novas adesões reabertas; Ultrafast só GPT-6.2 Sol no Codex; franquias unificadas para assinantes.",
      "chatProDec"
    ],
    [
      "OpenAI",
      "Pro 500 — US$ 500/mês",
      "Work / Codex",
      "Maior franquia dos três; Astra GPT-6 e GPT-6.1 Sol Ultrafast: 8x consumo incluso, 6x créditos. Fast 2,5x franquia. Não confundir com preços API.",
      "chatProDec"
    ],
    [
      "OpenAI",
      "Plus / Pro / Business / Enterprise / Edu elegíveis",
      "Work / Codex",
      "GPT-6.2 Astra e Sol conforme plano/permissões; CLI mínimo 0.166.0. Confirmar seleção na conta.",
      "workCodexDec"
    ],
    [
      "Anthropic",
      "Free",
      "Claude",
      "Fable indisponível.",
      "claudeFablePlansDec"
    ],
    [
      "Anthropic",
      "Pro / Team Standard / Enterprise Standard",
      "Claude / Code / Cowork",
      "Fable com créditos PAYG; não incluso na franquia semanal. Enterprise depende de créditos habilitados.",
      "claudeFablePlansDec"
    ],
    [
      "Anthropic",
      "Max / Ultra / Team Premium / Enterprise Premium",
      "Claude / Code / Cowork",
      "Fable até 50% da franquia semanal compartilhada; depois créditos. Não é cota adicional.",
      "claudeFablePlansDec"
    ],
    [
      "Anthropic",
      "Enterprise por uso",
      "Claude",
      "Fable cobrado pela tarifa de API.",
      "claudeFablePlansDec"
    ],
    [
      "Z.ai",
      "GLM Coding Plan",
      "Agentes de código",
      "GLM-5.4 disponível em todos os planos; 1,5x franquia semanal relativa ao GLM-5.3 nos planos com cota semanal.",
      "zaiGLM54"
    ],
    [
      "OpenAI",
      "Pro 500",
      "Work / Codex",
      "GPT-6.2 Astra e Sol Ultrafast: consumo incluso 6x; créditos promocionais 3x até 28/02/2027. GPT-6 Astra e GPT-6.1 Sol continuam 8x/6x.",
      "workCodexDec"
    ],
    [
      "OpenAI",
      "Pro 200",
      "Codex",
      "GPT-6.2 Sol Ultrafast: 6x franquia, 3x créditos até 28/02/2027; demais modelos Ultrafast indisponíveis.",
      "workCodexDec"
    ],
    [
      "OpenAI",
      "Business Standard e Premium",
      "Work / Codex",
      "Fast à taxa Standard até 31/12/2026; depois regras normais. Ultrafast indisponível.",
      "workCodexDec"
    ],
    [
      "OpenAI",
      "Enterprise / Edu elegíveis",
      "Work / Codex",
      "Ultrafast cobrado em créditos do workspace, sujeito a permissões.",
      "workCodexDec"
    ],
    [
      "Moonshot / Kimi",
      "Free",
      "Web / Work / Code",
      "K3.1 Pro uso limitado, sem Code; Highspeed não incluído; 1 tarefas concorrentes, 2 agendadas, 2 projetos, 0 subtarefas Swarm; chat extra-longo 1M não incluído.",
      "kimiPricingDec"
    ],
    [
      "Moonshot / Kimi",
      "Plus — US$ 15/mês efetivo anual",
      "Web / Work / Code",
      "K3.1 Pro incluído com Code; Highspeed não incluído; 2 tarefas concorrentes, 10 agendadas, 20 projetos, 2 subtarefas Swarm; chat extra-longo 1M não incluído.",
      "kimiPricingDec"
    ],
    [
      "Moonshot / Kimi",
      "Pro — US$ 31/mês efetivo anual",
      "Web / Work / Code",
      "K3.1 Pro incluído com Code; Highspeed incluído; 2 tarefas concorrentes, 15 agendadas, 20 projetos, 4 subtarefas Swarm; chat extra-longo 1M não incluído.",
      "kimiPricingDec"
    ],
    [
      "Moonshot / Kimi",
      "Max — US$ 79/mês efetivo anual",
      "Web / Work / Code",
      "K3.1 Pro incluído com Code; Highspeed incluído; 4 tarefas concorrentes, 20 agendadas, 100 projetos, 8 subtarefas Swarm; chat extra-longo 1M incluído.",
      "kimiPricingDec"
    ],
    [
      "Moonshot / Kimi",
      "Ultra — US$ 159/mês efetivo anual",
      "Web / Work / Code",
      "K3.1 Pro incluído com Code; Highspeed incluído; 4 tarefas concorrentes, 25 agendadas, 100 projetos, 8 subtarefas Swarm; chat extra-longo 1M incluído.",
      "kimiPricingDec"
    ],
    [
      "Google",
      "Free / Pro / Ultra; empresas elegíveis",
      "Gemini app / AI Studio / API / Antigravity / Search / Workspace",
      "GA 18/12. Free app via seleção automática; Search AI Mode Pro/Ultra; Workspace em rollout por elegibilidade. Free e paid API. Não inferir quota individual.",
      "heliumLaunch"
    ],
    [
      "Anthropic",
      "Free / planos Claude elegíveis",
      "Claude app / Claude Duet",
      "Sonnet 5.6 padrão Free; Opus e Sonnet 5.6 em rollout Duet; cotas não inferidas.",
      "claude56Launch"
    ],
    [
      "Google",
      "Gemini app todos; Google AI Pro / Ultra",
      "Gemini / AI Mode / Workspace",
      "Helium em rollout; AI Mode e recursos Workspace selecionados para Pro/Ultra. Antigravity e AI Studio disponíveis; Minimal só API.",
      "heliumLaunchDec30"
    ]
  ],
  "legacyModelMetadata": {
    "deepseek-v4-pro-0813": {
      "apiId": "deepseek-v4-pro",
      "contextTokens": 1000000,
      "maxOutputTokens": 384000,
      "modalities": [
        "text"
      ],
      "outputModalities": [
        "text"
      ],
      "sourceIds": [
        "deepseekPricingDec"
      ],
      "notes": "Concorrência 500, thinking e non-thinking; visão não suportada."
    }
  },
  "researchCohorts": [
    {
      "id": "aa-decision-v2-1-dec",
      "title": "AA Decision Index v2.1 — 07/12",
      "version": "2.1",
      "source": "aaDecision21",
      "publishedAt": "2026-12-07",
      "unit": "pontos",
      "note": "Índice de decisão calibrada, distinto de inteligência geral; custo em USD por milhão de tarefas, não por milhão de tokens.",
      "rows": [
        [
          "subq-snap-1-3",
          "SubQ Snap 1.3",
          "reported",
          77,
          137
        ],
        [
          "liquid-d1-3-ultra",
          "Liquid AI d1.3-ultra",
          "reported",
          76,
          133
        ],
        [
          "base-bison-31b",
          "Base Labs Bison 31B",
          "reported",
          76,
          null
        ],
        [
          "subq-snap-1-2",
          "SubQ Snap 1.2",
          "reported",
          73,
          137
        ],
        [
          "subq-snap-1-1",
          "SubQ Snap 1.1",
          "reported",
          68,
          null
        ]
      ],
      "costUnit": "USD/1M tarefas"
    },
    {
      "id": "aa-calendar-v0-1-dec",
      "title": "AA-CalendarBench v0.1 — pass^5",
      "version": "0.1",
      "source": "aaCalendar",
      "publishedAt": "2026-12-10",
      "unit": "%",
      "note": "Pass^5 = cenários aprovados em todas as cinco execuções, ≥90% e sem hard fail; custo por execução, não índice geral.",
      "rows": [
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "max",
          84.6,
          1.52
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "max",
          84.6,
          null
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "max",
          84.6,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "max",
          84.6,
          null
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "high",
          84.6,
          null
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "max",
          76.9,
          0.4
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "medium",
          69.2,
          0.27
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "medium",
          38.5,
          null
        ],
        [
          "muse-ember-1-1",
          "Muse Ember 1.1",
          "max",
          30.8,
          0.03
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "high",
          7.7,
          null
        ],
        [
          "hy4",
          "Hy4",
          "reported",
          7.7,
          null
        ],
        [
          "muse-ember",
          "Muse Ember 1.0",
          "xhigh",
          0,
          null
        ]
      ],
      "costUnit": "USD/tarefa"
    },
    {
      "id": "aa-office-browser-dec",
      "title": "AA Office — navegador, 52 tarefas",
      "version": "2026-12-08",
      "source": "aaOffice",
      "publishedAt": "2026-12-08",
      "unit": "%",
      "note": "Média da rubrica de 52 tarefas reais em Excel, Word e PowerPoint Web; sem código direto, sem acesso ao arquivo interno.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "max",
          98,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "max",
          98,
          0.17
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "max",
          98,
          2.9
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "max",
          97,
          null
        ]
      ],
      "costUnit": "USD/tarefa"
    },
    {
      "id": "aa-office-code-dec",
      "title": "AA Office — ferramentas de código, 52 tarefas",
      "version": "2026-12-08",
      "source": "aaOffice",
      "publishedAt": "2026-12-08",
      "unit": "%",
      "note": "Mesmos briefs e arquivos, ferramentas código/imagem/finish. Não misturar com navegador.",
      "rows": [
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "max",
          100,
          0.087
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "max",
          100,
          0.94
        ]
      ],
      "costUnit": "USD/tarefa"
    },
    {
      "id": "aa-office-banking-dec",
      "title": "AA Office — 25 tarefas bancárias longas",
      "version": "2026-12-08",
      "source": "aaOffice",
      "publishedAt": "2026-12-08",
      "unit": "%",
      "note": "25 tarefas, protocolo específico; comparações por superfície na coluna configuração.",
      "rows": [
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "max / código",
          89,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "max / navegador",
          87,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "max / código",
          83,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "max / navegador",
          67,
          null
        ],
        [
          "claude-haiku-5-5",
          "Claude Haiku 5.5",
          "max / código",
          93,
          null
        ],
        [
          "mimo-v2-6-pro",
          "MiMo V2.6 Pro",
          "reported / código",
          93,
          null
        ]
      ],
      "costUnit": "USD/tarefa"
    },
    {
      "id": "astra63-launch-vals-index",
      "title": "GPT-6.3 Astra lançamento — Vals Index v2.3",
      "version": "2026-12-11",
      "source": "astra63Launch",
      "publishedAt": "2026-12-11",
      "unit": "%",
      "note": "Tabela de lançamento da OpenAI, configuração publicada sem esforço explícito na tabela. Não substituir medições AA independentes, especialmente Science. N/D não equivale a zero. Esforço reportado, não equivalente a Max.",
      "rows": [
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "reported",
          71.7,
          15.94
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          68.6,
          24.93
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "reported",
          70.4,
          17.93
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "reported",
          69.8,
          7.36
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "astra63-launch-aa-index",
      "title": "GPT-6.3 Astra lançamento — AA Intelligence Index v5.0.2",
      "version": "2026-12-11",
      "source": "astra63Launch",
      "publishedAt": "2026-12-11",
      "unit": "points",
      "note": "Tabela de lançamento da OpenAI, configuração publicada sem esforço explícito na tabela. Não substituir medições AA independentes, especialmente Science. N/D não equivale a zero. Esforço reportado, não equivalente a Max.",
      "rows": [
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "reported",
          64,
          6.13
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          59.1,
          10.04
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "reported",
          64.8,
          26.54
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "reported",
          61.5,
          6.44
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "astra63-launch-terminal",
      "title": "GPT-6.3 Astra lançamento — Terminal-Bench 4.1",
      "version": "2026-12-11",
      "source": "astra63Launch",
      "publishedAt": "2026-12-11",
      "unit": "%",
      "note": "Tabela de lançamento da OpenAI, configuração publicada sem esforço explícito na tabela. Não substituir medições AA independentes, especialmente Science. N/D não equivale a zero. Esforço reportado, não equivalente a Max.",
      "rows": [
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "reported",
          67.3,
          4.4
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          65.8,
          14.3
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "reported",
          65.8,
          49.98
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "reported",
          61.2,
          5.82
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "astra63-launch-frontier",
      "title": "GPT-6.3 Astra lançamento — FrontierCode-AA 2.0",
      "version": "2026-12-11",
      "source": "astra63Launch",
      "publishedAt": "2026-12-11",
      "unit": "%",
      "note": "Tabela de lançamento da OpenAI, configuração publicada sem esforço explícito na tabela. Não substituir medições AA independentes, especialmente Science. N/D não equivale a zero. Esforço reportado, não equivalente a Max.",
      "rows": [
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "reported",
          48.4,
          7.78
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          46.9,
          13.46
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "reported",
          48.8,
          43.37
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "reported",
          44.4,
          8.65
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "astra63-launch-migration",
      "title": "GPT-6.3 Astra lançamento — Vals Code Migration v1.1",
      "version": "2026-12-11",
      "source": "astra63Launch",
      "publishedAt": "2026-12-11",
      "unit": "%",
      "note": "Tabela de lançamento da OpenAI, configuração publicada sem esforço explícito na tabela. Não substituir medições AA independentes, especialmente Science. N/D não equivale a zero. Esforço reportado, não equivalente a Max.",
      "rows": [
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "reported",
          89.6,
          46.77
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          80.5,
          72.3
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "reported",
          85.8,
          68.68
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "reported",
          75.8,
          18.09
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "astra63-launch-science",
      "title": "GPT-6.3 Astra lançamento — Terminal-Bench-Science 0.1",
      "version": "2026-12-11",
      "source": "astra63Launch",
      "publishedAt": "2026-12-11",
      "unit": "%",
      "note": "Tabela de lançamento da OpenAI, configuração publicada sem esforço explícito na tabela. Não substituir medições AA independentes, especialmente Science. N/D não equivale a zero. Esforço reportado, não equivalente a Max.",
      "rows": [
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "reported",
          78.9,
          10.28
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          63.3,
          23.21
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "reported",
          74.6,
          null
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "reported",
          70.5,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "astra63-launch-law",
      "title": "GPT-6.3 Astra lançamento — Harvey LAB-AA v1.1",
      "version": "2026-12-11",
      "source": "astra63Launch",
      "publishedAt": "2026-12-11",
      "unit": "%",
      "note": "Tabela de lançamento da OpenAI, configuração publicada sem esforço explícito na tabela. Não substituir medições AA independentes, especialmente Science. N/D não equivale a zero. Esforço reportado, não equivalente a Max.",
      "rows": [
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "reported",
          17.5,
          13.22
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          4.2,
          17.93
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "reported",
          7.2,
          39.84
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "reported",
          5.8,
          7.57
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "astra63-launch-finance",
      "title": "GPT-6.3 Astra lançamento — Julius DeepFinance",
      "version": "2026-12-11",
      "source": "astra63Launch",
      "publishedAt": "2026-12-11",
      "unit": "%",
      "note": "Tabela de lançamento da OpenAI, configuração publicada sem esforço explícito na tabela. Não substituir medições AA independentes, especialmente Science. N/D não equivale a zero. Esforço reportado, não equivalente a Max.",
      "rows": [
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "reported",
          64.7,
          5.99
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          54.8,
          8.63
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "reported",
          62,
          37.77
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "astra63-launch-data",
      "title": "GPT-6.3 Astra lançamento — Data Science interno",
      "version": "2026-12-11",
      "source": "astra63Launch",
      "publishedAt": "2026-12-11",
      "unit": "%",
      "note": "Tabela de lançamento da OpenAI, configuração publicada sem esforço explícito na tabela. Não substituir medições AA independentes, especialmente Science. N/D não equivale a zero. Esforço reportado, não equivalente a Max.",
      "rows": [
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "reported",
          51,
          13.83
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          38.9,
          15.74
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "reported",
          43.5,
          42.31
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "reported",
          45.7,
          5.24
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "deepseek1214-launch-terminal",
      "title": "DeepSeek lançamento — Terminal-Bench 4.1",
      "version": "2026-12-14",
      "source": "deepseek1214Launch",
      "publishedAt": "2026-12-14",
      "unit": "%",
      "note": "Tabela do fabricante; harness Claude Code nos testes de coding agent. Não misturar com AA ou Vals.",
      "rows": [
        [
          "deepseek-v4-1-flash-1214",
          "DeepSeek V4.1 Flash 1214",
          "reported",
          61.1,
          null
        ],
        [
          "deepseek-v4-1-flash-1017",
          "DeepSeek V4.1 Flash 1017",
          "reported",
          39.2,
          null
        ]
      ],
      "nature": "vendor"
    },
    {
      "id": "deepseek1214-launch-science",
      "title": "DeepSeek lançamento — Terminal-Bench-Science 0.1",
      "version": "2026-12-14",
      "source": "deepseek1214Launch",
      "publishedAt": "2026-12-14",
      "unit": "%",
      "note": "Tabela do fabricante; harness Claude Code nos testes de coding agent. Não misturar com AA ou Vals.",
      "rows": [
        [
          "deepseek-v4-1-flash-1214",
          "DeepSeek V4.1 Flash 1214",
          "reported",
          46.5,
          null
        ],
        [
          "deepseek-v4-1-flash-1017",
          "DeepSeek V4.1 Flash 1017",
          "reported",
          11.3,
          null
        ]
      ],
      "nature": "vendor"
    },
    {
      "id": "deepseek1214-launch-swe",
      "title": "DeepSeek lançamento — SWE-sweep",
      "version": "2026-12-14",
      "source": "deepseek1214Launch",
      "publishedAt": "2026-12-14",
      "unit": "%",
      "note": "Tabela do fabricante; harness Claude Code nos testes de coding agent. Não misturar com AA ou Vals.",
      "rows": [
        [
          "deepseek-v4-1-flash-1214",
          "DeepSeek V4.1 Flash 1214",
          "reported",
          13.1,
          null
        ],
        [
          "deepseek-v4-1-flash-1017",
          "DeepSeek V4.1 Flash 1017",
          "reported",
          4.9,
          null
        ]
      ],
      "nature": "vendor"
    },
    {
      "id": "deepseek1214-launch-osworld",
      "title": "DeepSeek lançamento — OSWorld V2.1 offline",
      "version": "2026-12-14",
      "source": "deepseek1214Launch",
      "publishedAt": "2026-12-14",
      "unit": "%",
      "note": "Subconjunto offline de 82 tarefas.",
      "rows": [
        [
          "deepseek-v4-1-flash-1214",
          "DeepSeek V4.1 Flash 1214",
          "reported",
          83.3,
          null
        ],
        [
          "deepseek-v4-1-flash-1017",
          "DeepSeek V4.1 Flash 1017",
          "reported",
          74.9,
          null
        ]
      ],
      "nature": "vendor"
    },
    {
      "id": "deepseek1214-launch-math",
      "title": "DeepSeek lançamento — THU-ResearchMath",
      "version": "2026-12-14",
      "source": "deepseek1214Launch",
      "publishedAt": "2026-12-14",
      "unit": "%",
      "note": "Conjunto privado de 65 problemas.",
      "rows": [
        [
          "deepseek-v4-1-flash-1214",
          "DeepSeek V4.1 Flash 1214",
          "reported",
          65.7,
          null
        ],
        [
          "deepseek-v4-1-flash-1017",
          "DeepSeek V4.1 Flash 1017",
          "reported",
          42.7,
          null
        ]
      ],
      "nature": "vendor"
    },
    {
      "id": "blender-arena-micro",
      "title": "BlenderArena — Global — média por tarefa",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "202 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por tarefa; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          70.7,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          67.8,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          65.2,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          58,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          49.5,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          48,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          43.5,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-macro",
      "title": "BlenderArena — Global — média por trilha",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "202 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          71.2,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          68.5,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          65.6,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          59,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          50.7,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          49.1,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          45.4,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-d1",
      "title": "BlenderArena — Modelagem e reconstrução",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "42 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          84.9,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          80.1,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          82.9,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          59.8,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          71.4,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          64.7,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          64.5,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t11",
      "title": "BlenderArena — Modelagem a partir de briefing",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "11 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          75.4,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          76.4,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          77.2,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          43.1,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          68.1,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          72.6,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          58.9,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t12",
      "title": "BlenderArena — Reconstrução de uma vista",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "12 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          88.7,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          90.1,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          80.8,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          49.5,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          60.8,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          42.6,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          51.2,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t13",
      "title": "BlenderArena — Reconstrução multiview",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "11 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          85.1,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          73.2,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          83.7,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          69.4,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          71.9,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          67.3,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          59.2,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t14",
      "title": "BlenderArena — Edição de forma por instrução",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "8 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          90.5,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          80.5,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          89.9,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          77.4,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          84.9,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          76.1,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          88.5,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-d2",
      "title": "BlenderArena — Reparo e otimização de malhas",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "38 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          69.3,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          60.3,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          61.5,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          49.8,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          35,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          44.3,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          37.5,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t21",
      "title": "BlenderArena — Limpeza de scan",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "10 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          55.4,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          29.7,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          64,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          49.1,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          35.7,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          48.6,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          50.8,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t22",
      "title": "BlenderArena — Integridade topológica",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "10 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          78.3,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          77,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          56.2,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          33.4,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          24.5,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          35.7,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          25.6,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t23",
      "title": "BlenderArena — Reparo preservando topologia",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "10 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          72.8,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          62.8,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          54.9,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          37.2,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          11.6,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          25.6,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          9.3,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t24",
      "title": "BlenderArena — Retopologia e LOD",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "8 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          70.7,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          71.7,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          70.9,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          79.5,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          68.3,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          67.5,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          64.4,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-d3",
      "title": "BlenderArena — UV, superfícies e LookDev",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "20 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          81,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          76.4,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          73.7,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          76.1,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          49.4,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          47.3,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          41.2,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t31",
      "title": "BlenderArena — UV e atlas",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "11 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          85.9,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          85.9,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          87.7,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          80,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          23.2,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          31.8,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          21.8,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t32",
      "title": "BlenderArena — Materiais PBR",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "9 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          76.1,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          66.9,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          59.6,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          72.2,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          75.5,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          62.7,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          60.7,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-d4",
      "title": "BlenderArena — Montagem espacial e layout",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "19 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          68.5,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          61.4,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          55,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          59.3,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          31.1,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          31.2,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          36.1,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t41",
      "title": "BlenderArena — Montagem rígida de peças",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "11 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          46.4,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          33.7,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          39.4,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          25.6,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          5.6,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          3.2,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          0.6,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t42",
      "title": "BlenderArena — Layout relacional",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "8 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          90.6,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          89,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          70.5,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          93.1,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          56.5,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          59.3,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          71.6,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-d5",
      "title": "BlenderArena — Rigging e skinning",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "30 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          71,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          83.9,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          70.6,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          68.7,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          64.2,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          62.2,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          58,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t51",
      "title": "BlenderArena — Ajuste de esqueleto",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "10 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          72.7,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          82,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          69.9,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          73.4,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          64.9,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          66.7,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          63.4,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t52",
      "title": "BlenderArena — Skinning e pesos",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "10 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          77.2,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          89,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          77.3,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          66.5,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          64.5,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          64.1,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          52,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t53",
      "title": "BlenderArena — Rigging deformável",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "10 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          63,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          80.7,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          64.6,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          66.1,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          63.3,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          55.9,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          58.6,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-d6",
      "title": "BlenderArena — Animação e movimento",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "32 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          49.5,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          46.1,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          47.4,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          47.2,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          41.9,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          40.9,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          27.8,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t61",
      "title": "BlenderArena — Retargeting de esqueletos",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "12 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          32.2,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          15.1,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          31.1,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          30.4,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          23.9,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          34.3,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          11.4,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t62",
      "title": "BlenderArena — Reparo de movimento",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "10 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          50.6,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          51.1,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          46.4,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          46.2,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          34.9,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          33.9,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          18.7,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t63",
      "title": "BlenderArena — Personagem jogável e sockets",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "10 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          65.6,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          72.2,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          64.7,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          65,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          66.9,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          54.4,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          53.4,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-d7",
      "title": "BlenderArena — Padronização e QA",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "21 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          73.4,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          71.2,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          61.7,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          61.7,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          54.3,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          39.5,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          43.8,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t71",
      "title": "BlenderArena — Padronização e intercâmbio",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "11 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          87.3,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          82.7,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          79.1,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          76.4,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          80.9,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          54.1,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          61.4,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-arena-t72",
      "title": "BlenderArena — QA visual e deformação",
      "source": "blenderArenaDec",
      "version": "2026-12-12",
      "publishedAt": "2026-12-12",
      "unit": "pontos/100",
      "note": "10 tarefas no escopo; snapshot congelado 17/11, 18 células não pontuadas no total; zeros de falha incluídos. Média por trilha quando agregada; esforço reportado e revisão DeepSeek não confirmada; não é 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          59.5,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported",
          59.6,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "reported",
          44.3,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          47.1,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek 4.1 Flash (revisão não informada)",
          "reported",
          27.8,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          25,
          null
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "reported",
          26.3,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-world-text",
      "title": "BlenderWorld — Texto (78)",
      "source": "blenderWorldOct",
      "version": "2026-10-14",
      "publishedAt": "2026-10-14",
      "unit": "pontos/100",
      "note": "223 tarefas; juiz GPT-5.6 Terra; sem .blend = zero. Fusão 50/50; não substituir valores ausentes por zero. Revisão DeepSeek anterior ao 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          78.6,
          null
        ],
        [
          "claude-opus-5",
          "Claude Opus 5",
          "reported",
          74.8,
          null
        ],
        [
          "gpt-5-6-sol",
          "GPT-5.6 Sol",
          "reported",
          71.7,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não indicada)",
          "reported",
          66,
          null
        ],
        [
          "qwen3-8-max",
          "Qwen3.8 Max",
          "reported",
          59.6,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          63.1,
          null
        ],
        [
          "grok-4-6",
          "Grok 4.6",
          "reported",
          60,
          null
        ],
        [
          "claude-opus-4-8",
          "Claude Opus 4.8",
          "reported",
          58.6,
          null
        ],
        [
          "seed2-1pro-0915",
          "Seed2.1pro-0915",
          "reported",
          54.7,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          46.1,
          null
        ],
        [
          "kimi-k3",
          "Kimi K3",
          "reported",
          41.3,
          null
        ],
        [
          "gemini-3-8-flash",
          "Gemini 3.8 Flash",
          "reported",
          35.9,
          null
        ],
        [
          "minimax-m3",
          "MiniMax M3",
          "reported",
          34.1,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-world-mm",
      "title": "BlenderWorld — Imagem/vídeo (145)",
      "source": "blenderWorldOct",
      "version": "2026-10-14",
      "publishedAt": "2026-10-14",
      "unit": "pontos/100",
      "note": "223 tarefas; juiz GPT-5.6 Terra; sem .blend = zero. Fusão 50/50; não substituir valores ausentes por zero. Revisão DeepSeek anterior ao 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          80.7,
          null
        ],
        [
          "claude-opus-5",
          "Claude Opus 5",
          "reported",
          72.1,
          null
        ],
        [
          "gpt-5-6-sol",
          "GPT-5.6 Sol",
          "reported",
          65.5,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não indicada)",
          "reported",
          65.5,
          null
        ],
        [
          "qwen3-8-max",
          "Qwen3.8 Max",
          "reported",
          61.1,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          57.8,
          null
        ],
        [
          "grok-4-6",
          "Grok 4.6",
          "reported",
          55.4,
          null
        ],
        [
          "claude-opus-4-8",
          "Claude Opus 4.8",
          "reported",
          56.1,
          null
        ],
        [
          "seed2-1pro-0915",
          "Seed2.1pro-0915",
          "reported",
          49.5,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          48.6,
          null
        ],
        [
          "kimi-k3",
          "Kimi K3",
          "reported",
          49.4,
          null
        ],
        [
          "gemini-3-8-flash",
          "Gemini 3.8 Flash",
          "reported",
          33.2,
          null
        ],
        [
          "minimax-m3",
          "MiniMax M3",
          "reported",
          30.6,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-world-overall",
      "title": "BlenderWorld — Global publicado",
      "source": "blenderWorldOct",
      "version": "2026-10-14",
      "publishedAt": "2026-10-14",
      "unit": "pontos/100",
      "note": "223 tarefas; juiz GPT-5.6 Terra; sem .blend = zero. Fusão 50/50; não substituir valores ausentes por zero. Revisão DeepSeek anterior ao 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          79.9,
          null
        ],
        [
          "claude-opus-5",
          "Claude Opus 5",
          "reported",
          73,
          null
        ],
        [
          "gpt-5-6-sol",
          "GPT-5.6 Sol",
          "reported",
          67.7,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não indicada)",
          "reported",
          65.7,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-world-rubric",
      "title": "BlenderWorld — Rubrica",
      "source": "blenderWorldOct",
      "version": "2026-10-14",
      "publishedAt": "2026-10-14",
      "unit": "pontos/100",
      "note": "223 tarefas; juiz GPT-5.6 Terra; sem .blend = zero. Fusão 50/50; não substituir valores ausentes por zero. Revisão DeepSeek anterior ao 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          87.3,
          null
        ],
        [
          "claude-opus-5",
          "Claude Opus 5",
          "reported",
          80.9,
          null
        ],
        [
          "gpt-5-6-sol",
          "GPT-5.6 Sol",
          "reported",
          74.7,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não indicada)",
          "reported",
          72,
          null
        ],
        [
          "qwen3-8-max",
          "Qwen3.8 Max",
          "reported",
          65.9,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          64.8,
          null
        ],
        [
          "grok-4-6",
          "Grok 4.6",
          "reported",
          61.4,
          null
        ],
        [
          "claude-opus-4-8",
          "Claude Opus 4.8",
          "reported",
          60.2,
          null
        ],
        [
          "seed2-1pro-0915",
          "Seed2.1pro-0915",
          "reported",
          54.9,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          50,
          null
        ],
        [
          "kimi-k3",
          "Kimi K3",
          "reported",
          47.9,
          null
        ],
        [
          "gemini-3-8-flash",
          "Gemini 3.8 Flash",
          "reported",
          29.8,
          null
        ],
        [
          "minimax-m3",
          "MiniMax M3",
          "reported",
          28.9,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-world-dimension",
      "title": "BlenderWorld — Qualidade visual",
      "source": "blenderWorldOct",
      "version": "2026-10-14",
      "publishedAt": "2026-10-14",
      "unit": "pontos/100",
      "note": "223 tarefas; juiz GPT-5.6 Terra; sem .blend = zero. Fusão 50/50; não substituir valores ausentes por zero. Revisão DeepSeek anterior ao 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          72.6,
          null
        ],
        [
          "claude-opus-5",
          "Claude Opus 5",
          "reported",
          65.1,
          null
        ],
        [
          "gpt-5-6-sol",
          "GPT-5.6 Sol",
          "reported",
          60.7,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não indicada)",
          "reported",
          59.4,
          null
        ],
        [
          "qwen3-8-max",
          "Qwen3.8 Max",
          "reported",
          55.3,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          54.4,
          null
        ],
        [
          "grok-4-6",
          "Grok 4.6",
          "reported",
          52.7,
          null
        ],
        [
          "claude-opus-4-8",
          "Claude Opus 4.8",
          "reported",
          53.7,
          null
        ],
        [
          "seed2-1pro-0915",
          "Seed2.1pro-0915",
          "reported",
          47.7,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          45.5,
          null
        ],
        [
          "kimi-k3",
          "Kimi K3",
          "reported",
          45.2,
          null
        ],
        [
          "gemini-3-8-flash",
          "Gemini 3.8 Flash",
          "reported",
          38.5,
          null
        ],
        [
          "minimax-m3",
          "MiniMax M3",
          "reported",
          34.7,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-world-perfect",
      "title": "BlenderWorld — Todos os critérios satisfeitos",
      "source": "blenderWorldOct",
      "version": "2026-10-14",
      "publishedAt": "2026-10-14",
      "unit": "%",
      "note": "223 tarefas; juiz GPT-5.6 Terra; sem .blend = zero. Fusão 50/50; não substituir valores ausentes por zero. Revisão DeepSeek anterior ao 1214.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          42.2,
          null
        ],
        [
          "claude-opus-5",
          "Claude Opus 5",
          "reported",
          25.6,
          null
        ],
        [
          "gpt-5-6-sol",
          "GPT-5.6 Sol",
          "reported",
          15.7,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não indicada)",
          "reported",
          11.7,
          null
        ],
        [
          "qwen3-8-max",
          "Qwen3.8 Max",
          "reported",
          10.3,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          6.28,
          null
        ],
        [
          "grok-4-6",
          "Grok 4.6",
          "reported",
          6.73,
          null
        ],
        [
          "claude-opus-4-8",
          "Claude Opus 4.8",
          "reported",
          5.38,
          null
        ],
        [
          "seed2-1pro-0915",
          "Seed2.1pro-0915",
          "reported",
          3.59,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          1.35,
          null
        ],
        [
          "kimi-k3",
          "Kimi K3",
          "reported",
          1.79,
          null
        ],
        [
          "gemini-3-8-flash",
          "Gemini 3.8 Flash",
          "reported",
          0.45,
          null
        ],
        [
          "minimax-m3",
          "MiniMax M3",
          "reported",
          0.45,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-mcp-rating",
      "title": "BlenderBench AI (MCP) — Rating Bradley–Terry",
      "source": "blenderBenchLive",
      "version": "2026-12-15",
      "publishedAt": "2026-12-15",
      "unit": "rating",
      "note": "Snapshot ao vivo, board Full/all scenes. Rating 1500 central, IC bootstrap 90%; prov <5 votos decisivos; não classificar provisórios como vencedores. Done e Success são métricas do site, não qualidade de malha.",
      "rows": [
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "xhigh ±249 (IC 90%)",
          2070,
          1.91
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "xhigh ±57 (IC 90%)",
          1996,
          3.07
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "xhigh ±67 (IC 90%)",
          1942,
          1
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "xhigh ±102 (IC 90%)",
          1908,
          5.78
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "high ±69 (IC 90%)",
          1892,
          10.55
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "xhigh ±60 (IC 90%)",
          1808,
          0.72
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "medium ±64 (IC 90%)",
          1783,
          0.92
        ],
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "medium ±79 (IC 90%)",
          1762,
          1.23
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "high ±56 (IC 90%)",
          1724,
          2.48
        ],
        [
          "gemini-4-carbon",
          "Gemini 4 Carbon",
          "medium ±56 (IC 90%)",
          1695,
          1.6
        ],
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "medium ±211 (IC 90%)",
          1653,
          0.74
        ],
        [
          "claude-opus-5",
          "Opus 5",
          "medium ±83 (IC 90%)",
          1627,
          4.97
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "xhigh ±142 (IC 90%)",
          1615,
          7.3
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "medium ±75 (IC 90%)",
          1613,
          0.81
        ],
        [
          "gpt-5-6-luna",
          "GPT-5.6 Luna",
          "max ±55 (IC 90%)",
          1605,
          0.06
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "xhigh ±57 (IC 90%)",
          1424,
          0.05
        ],
        [
          "claude-haiku-5-5",
          "Haiku 5.5",
          "xhigh ±59 (IC 90%)",
          1343,
          0.73
        ],
        [
          "deepseek-v4-pro-unresolved",
          "DeepSeek V4 Pro (revisão não indicada)",
          "reported ±84 (IC 90%)",
          1218,
          0.14
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "xhigh",
          1615,
          4.42
        ]
      ],
      "costUnit": "USD médio/run",
      "nature": "independent"
    },
    {
      "id": "blender-mcp-votes",
      "title": "BlenderBench AI (MCP) — Votos",
      "source": "blenderBenchLive",
      "version": "2026-12-15",
      "publishedAt": "2026-12-15",
      "unit": "votos",
      "note": "Snapshot ao vivo, board Full/all scenes. Rating 1500 central, IC bootstrap 90%; prov <5 votos decisivos; não classificar provisórios como vencedores. Done e Success são métricas do site, não qualidade de malha.",
      "rows": [
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "xhigh",
          5,
          1.91
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "xhigh",
          471,
          3.07
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "xhigh",
          237,
          1
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "xhigh",
          55,
          5.78
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "high",
          113,
          10.55
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "xhigh",
          212,
          0.72
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "medium",
          113,
          0.92
        ],
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "medium",
          52,
          1.23
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "high",
          308,
          2.48
        ],
        [
          "gemini-4-carbon",
          "Gemini 4 Carbon",
          "medium",
          439,
          1.6
        ],
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "medium",
          19,
          0.74
        ],
        [
          "claude-opus-5",
          "Opus 5",
          "medium",
          31,
          4.97
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "xhigh",
          15,
          7.3
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "medium",
          43,
          0.81
        ],
        [
          "gpt-5-6-luna",
          "GPT-5.6 Luna",
          "max",
          190,
          0.06
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "xhigh",
          471,
          0.05
        ],
        [
          "claude-haiku-5-5",
          "Haiku 5.5",
          "xhigh",
          355,
          0.73
        ],
        [
          "deepseek-v4-pro-unresolved",
          "DeepSeek V4 Pro (revisão não indicada)",
          "reported",
          50,
          0.14
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "xhigh",
          1,
          4.42
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "medium",
          0,
          1.01
        ]
      ],
      "costUnit": "USD médio/run",
      "nature": "independent"
    },
    {
      "id": "blender-mcp-runs",
      "title": "BlenderBench AI (MCP) — Execuções",
      "source": "blenderBenchLive",
      "version": "2026-12-15",
      "publishedAt": "2026-12-15",
      "unit": "runs",
      "note": "Snapshot ao vivo, board Full/all scenes. Rating 1500 central, IC bootstrap 90%; prov <5 votos decisivos; não classificar provisórios como vencedores. Done e Success são métricas do site, não qualidade de malha.",
      "rows": [
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "xhigh",
          1,
          1.91
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "xhigh",
          22,
          3.07
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "xhigh",
          8,
          1
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "xhigh",
          19,
          5.78
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "high",
          11,
          10.55
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "xhigh",
          9,
          0.72
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "medium",
          6,
          0.92
        ],
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "medium",
          2,
          1.23
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "high",
          15,
          2.48
        ],
        [
          "gemini-4-carbon",
          "Gemini 4 Carbon",
          "medium",
          17,
          1.6
        ],
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "medium",
          10,
          0.74
        ],
        [
          "claude-opus-5",
          "Opus 5",
          "medium",
          1,
          4.97
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "xhigh",
          4,
          7.3
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "medium",
          2,
          0.81
        ],
        [
          "gpt-5-6-luna",
          "GPT-5.6 Luna",
          "max",
          20,
          0.06
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "xhigh",
          53,
          0.05
        ],
        [
          "claude-haiku-5-5",
          "Haiku 5.5",
          "xhigh",
          17,
          0.73
        ],
        [
          "deepseek-v4-pro-unresolved",
          "DeepSeek V4 Pro (revisão não indicada)",
          "reported",
          3,
          0.14
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "xhigh",
          18,
          4.42
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "medium",
          3,
          1.01
        ]
      ],
      "costUnit": "USD médio/run",
      "nature": "independent"
    },
    {
      "id": "blender-mcp-done",
      "title": "BlenderBench AI (MCP) — Done",
      "source": "blenderBenchLive",
      "version": "2026-12-15",
      "publishedAt": "2026-12-15",
      "unit": "%",
      "note": "Snapshot ao vivo, board Full/all scenes. Rating 1500 central, IC bootstrap 90%; prov <5 votos decisivos; não classificar provisórios como vencedores. Done e Success são métricas do site, não qualidade de malha.",
      "rows": [
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "xhigh",
          0,
          1.91
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "xhigh",
          100,
          3.07
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "xhigh",
          100,
          1
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "xhigh",
          53,
          5.78
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "high",
          45,
          10.55
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "xhigh",
          100,
          0.72
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "medium",
          100,
          0.92
        ],
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "medium",
          100,
          1.23
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "high",
          73,
          2.48
        ],
        [
          "gemini-4-carbon",
          "Gemini 4 Carbon",
          "medium",
          29,
          1.6
        ],
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "medium",
          100,
          0.74
        ],
        [
          "claude-opus-5",
          "Opus 5",
          "medium",
          0,
          4.97
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "xhigh",
          25,
          7.3
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "medium",
          50,
          0.81
        ],
        [
          "gpt-5-6-luna",
          "GPT-5.6 Luna",
          "max",
          95,
          0.06
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "xhigh",
          96,
          0.05
        ],
        [
          "claude-haiku-5-5",
          "Haiku 5.5",
          "xhigh",
          88,
          0.73
        ],
        [
          "deepseek-v4-pro-unresolved",
          "DeepSeek V4 Pro (revisão não indicada)",
          "reported",
          100,
          0.14
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "xhigh",
          100,
          4.42
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "medium",
          100,
          1.01
        ]
      ],
      "costUnit": "USD médio/run",
      "nature": "independent"
    },
    {
      "id": "blender-mcp-success",
      "title": "BlenderBench AI (MCP) — Success",
      "source": "blenderBenchLive",
      "version": "2026-12-15",
      "publishedAt": "2026-12-15",
      "unit": "%",
      "note": "Snapshot ao vivo, board Full/all scenes. Rating 1500 central, IC bootstrap 90%; prov <5 votos decisivos; não classificar provisórios como vencedores. Done e Success são métricas do site, não qualidade de malha.",
      "rows": [
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "xhigh",
          100,
          1.91
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "xhigh",
          100,
          3.07
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "xhigh",
          100,
          1
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "xhigh",
          100,
          5.78
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "high",
          91,
          10.55
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "xhigh",
          100,
          0.72
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "medium",
          100,
          0.92
        ],
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "medium",
          100,
          1.23
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "high",
          100,
          2.48
        ],
        [
          "gemini-4-carbon",
          "Gemini 4 Carbon",
          "medium",
          94,
          1.6
        ],
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "medium",
          100,
          0.74
        ],
        [
          "claude-opus-5",
          "Opus 5",
          "medium",
          100,
          4.97
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "xhigh",
          100,
          7.3
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "medium",
          100,
          0.81
        ],
        [
          "gpt-5-6-luna",
          "GPT-5.6 Luna",
          "max",
          100,
          0.06
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "xhigh",
          100,
          0.05
        ],
        [
          "claude-haiku-5-5",
          "Haiku 5.5",
          "xhigh",
          100,
          0.73
        ],
        [
          "deepseek-v4-pro-unresolved",
          "DeepSeek V4 Pro (revisão não indicada)",
          "reported",
          100,
          0.14
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "xhigh",
          100,
          4.42
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "medium",
          100,
          1.01
        ]
      ],
      "costUnit": "USD médio/run",
      "nature": "independent"
    },
    {
      "id": "blender-mcp-calls",
      "title": "BlenderBench AI (MCP) — Chamadas de ferramentas",
      "source": "blenderBenchLive",
      "version": "2026-12-15",
      "publishedAt": "2026-12-15",
      "unit": "calls",
      "note": "Snapshot ao vivo, board Full/all scenes. Rating 1500 central, IC bootstrap 90%; prov <5 votos decisivos; não classificar provisórios como vencedores. Done e Success são métricas do site, não qualidade de malha.",
      "rows": [
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "xhigh",
          100,
          1.91
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "xhigh",
          42,
          3.07
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "xhigh",
          51,
          1
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "xhigh",
          44,
          5.78
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "high",
          51,
          10.55
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "xhigh",
          33,
          0.72
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "medium",
          17,
          0.92
        ],
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "medium",
          13,
          1.23
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "high",
          57,
          2.48
        ],
        [
          "gemini-4-carbon",
          "Gemini 4 Carbon",
          "medium",
          27,
          1.6
        ],
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "medium",
          24,
          0.74
        ],
        [
          "claude-opus-5",
          "Opus 5",
          "medium",
          74,
          4.97
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "xhigh",
          87,
          7.3
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "medium",
          29,
          0.81
        ],
        [
          "gpt-5-6-luna",
          "GPT-5.6 Luna",
          "max",
          23,
          0.06
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "xhigh",
          34,
          0.05
        ],
        [
          "claude-haiku-5-5",
          "Haiku 5.5",
          "xhigh",
          64,
          0.73
        ],
        [
          "deepseek-v4-pro-unresolved",
          "DeepSeek V4 Pro (revisão não indicada)",
          "reported",
          44,
          0.14
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "xhigh",
          92,
          4.42
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "medium",
          23,
          1.01
        ]
      ],
      "costUnit": "USD médio/run",
      "nature": "independent"
    },
    {
      "id": "blender-mcp-time",
      "title": "BlenderBench AI (MCP) — Tempo médio",
      "source": "blenderBenchLive",
      "version": "2026-12-15",
      "publishedAt": "2026-12-15",
      "unit": "s",
      "note": "Snapshot ao vivo, board Full/all scenes. Rating 1500 central, IC bootstrap 90%; prov <5 votos decisivos; não classificar provisórios como vencedores. Done e Success são métricas do site, não qualidade de malha.",
      "rows": [
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "xhigh",
          1135,
          1.91
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "xhigh",
          1583,
          3.07
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "xhigh",
          1105,
          1
        ],
        [
          "gemini-4-neon",
          "Gemini 4 Neon",
          "xhigh",
          2609,
          5.78
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "high",
          2313,
          10.55
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "xhigh",
          1586,
          0.72
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "medium",
          850,
          0.92
        ],
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "medium",
          394,
          1.23
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "high",
          1305,
          2.48
        ],
        [
          "gemini-4-carbon",
          "Gemini 4 Carbon",
          "medium",
          2303,
          1.6
        ],
        [
          "claude-sonnet-5-5",
          "Sonnet 5.5",
          "medium",
          927,
          0.74
        ],
        [
          "claude-opus-5",
          "Opus 5",
          "medium",
          1881,
          4.97
        ],
        [
          "claude-opus-5-5",
          "Opus 5.5",
          "xhigh",
          2511,
          7.3
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "medium",
          1678,
          0.81
        ],
        [
          "gpt-5-6-luna",
          "GPT-5.6 Luna",
          "max",
          685,
          0.06
        ],
        [
          "gpt-6-luna",
          "GPT-6 Luna",
          "xhigh",
          866,
          0.05
        ],
        [
          "claude-haiku-5-5",
          "Haiku 5.5",
          "xhigh",
          751,
          0.73
        ],
        [
          "deepseek-v4-pro-unresolved",
          "DeepSeek V4 Pro (revisão não indicada)",
          "reported",
          923,
          0.14
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "xhigh",
          1598,
          4.42
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra (provisório)",
          "medium",
          913,
          1.01
        ]
      ],
      "costUnit": "USD médio/run",
      "nature": "independent"
    },
    {
      "id": "blender-glb-preliminary",
      "title": "Intelligence Blender — preferência visual GLB (preliminar)",
      "source": "intelligenceBlender",
      "version": "2026-12-15",
      "publishedAt": "2026-12-15",
      "unit": "Elo",
      "note": "Board preliminar. LLMs executam bpy; geradores produzem malhas diretas. GLB renderizado comparado por usuários; não avalia editabilidade .blend, UV ou rigging.",
      "rows": [
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "max · 225 batalhas",
          1594,
          null
        ],
        [
          "gpt-6-2-astra",
          "GPT-6.2 Astra",
          "max · 204 batalhas",
          1404,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "max · 512 batalhas",
          1362,
          null
        ],
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "max · 481 batalhas",
          1362,
          null
        ],
        [
          "gpt-6-1-sol",
          "GPT-6.1 Sol",
          "max · 681 batalhas",
          1334,
          null
        ],
        [
          "gemini-4-argon",
          "Gemini 4 Argon",
          "reported · 743 batalhas",
          1329,
          null
        ],
        [
          "hy3d-3-6",
          "Hy3D 3.6",
          "reported · 225 batalhas",
          1325,
          null
        ],
        [
          "meshy-7-1",
          "Meshy 7.1",
          "reported · 386 batalhas",
          1318,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported · 469 batalhas",
          1211,
          null
        ],
        [
          "muse-wonder-full",
          "Muse Wonder Full",
          "reported · 278 batalhas",
          1196,
          null
        ],
        [
          "glm-5-4",
          "GLM-5.4",
          "reported · 230 batalhas",
          1152,
          null
        ],
        [
          "gemini-3-8-flash",
          "Gemini 3.8 Flash",
          "reported",
          1128,
          null
        ],
        [
          "hunyuan-3d-3-1-pro",
          "Hunyuan 3D v3.1 Pro",
          "reported",
          1111,
          null
        ],
        [
          "tripo-h3-1",
          "Tripo H3.1",
          "reported",
          1111,
          null
        ],
        [
          "kimi-k3",
          "Kimi K3",
          "reported",
          1106,
          null
        ],
        [
          "gpt-6-sol",
          "GPT-6 Sol",
          "reported",
          1099,
          null
        ],
        [
          "muse-wonder",
          "Muse Wonder",
          "max",
          1099,
          null
        ],
        [
          "grok-4-6",
          "Grok 4.6",
          "reported",
          1096,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-overall",
      "title": "Refresh BlenderBench — Global",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "20 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.686,
          2.76
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.642,
          1.03
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-modeling",
      "title": "Refresh BlenderBench — Modelagem/cena",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "3 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.516,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.665,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-rig",
      "title": "Refresh BlenderBench — Rigging",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "2 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.93,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.623,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-animation",
      "title": "Refresh BlenderBench — Animação",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "6 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.534,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.499,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-camera",
      "title": "Refresh BlenderBench — Câmera",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "1 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.948,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.824,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-materials",
      "title": "Refresh BlenderBench — Materiais",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "1 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.858,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.78,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-light",
      "title": "Refresh BlenderBench — Iluminação",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "1 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.934,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.756,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-complete",
      "title": "Refresh BlenderBench — Produção completa",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "1 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.644,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.529,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-uv",
      "title": "Refresh BlenderBench — Retopologia/UV vestuário",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "2 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.917,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.735,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-cloth",
      "title": "Refresh BlenderBench — Simulação de tecido",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "2 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.546,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.734,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-refresh-hair",
      "title": "Refresh BlenderBench — Dinâmica de cabelo",
      "source": "refreshBlenderBench",
      "version": "2026-10",
      "publishedAt": "2026-10",
      "unit": "reward 0–1",
      "note": "1 tarefas; recompensa média, não pass rate. Custo estimado somente no agregado.",
      "rows": [
        [
          "gpt-6-astra",
          "GPT-6 Astra",
          "reported",
          0.801,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.772,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "independent"
    },
    {
      "id": "blender-dust-3dcode-exec",
      "title": "Dust paper — 3DCodeBench multiview — execução",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "%",
      "note": "Tabela 2, 1 geração por tarefa, falhas = 0; 210 categorias 3DCodeBench, 1500 CADBench, 600 Sand3D-Bench. Dust usa Sand3D sobre Blender; baselines com linguagens e esforços próprios. Autor do modelo, não avaliação independente.",
      "rows": [
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          98.1,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          98.6,
          null
        ],
        [
          "gpt-5-5",
          "GPT-5.5",
          "reported",
          93.3,
          null
        ],
        [
          "claude-opus-4-7",
          "Claude Opus 4.7",
          "reported",
          93.3,
          null
        ],
        [
          "gemini-3-1-pro",
          "Gemini 3.1 Pro",
          "reported",
          76.7,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          94.8,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          84.3,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          61,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          63.3,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          67.1,
          null
        ],
        [
          "qwen3-8-27b-base",
          "Qwen3.8-27B base",
          "reported",
          73.3,
          null
        ],
        [
          "codingdino-27b",
          "CodingDINO 27B",
          "reported",
          81,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          98.6,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          99.5,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          99.5,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-3dcode-f1",
      "title": "Dust paper — 3DCodeBench multiview — rigid F1",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "0–1",
      "note": "Tabela 2, 1 geração por tarefa, falhas = 0; 210 categorias 3DCodeBench, 1500 CADBench, 600 Sand3D-Bench. Dust usa Sand3D sobre Blender; baselines com linguagens e esforços próprios. Autor do modelo, não avaliação independente.",
      "rows": [
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          0.537,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.485,
          null
        ],
        [
          "gpt-5-5",
          "GPT-5.5",
          "reported",
          0.468,
          null
        ],
        [
          "claude-opus-4-7",
          "Claude Opus 4.7",
          "reported",
          0.38,
          null
        ],
        [
          "gemini-3-1-pro",
          "Gemini 3.1 Pro",
          "reported",
          0.364,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          0.438,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          0.357,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          0.258,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          0.271,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          0.294,
          null
        ],
        [
          "qwen3-8-27b-base",
          "Qwen3.8-27B base",
          "reported",
          0.278,
          null
        ],
        [
          "codingdino-27b",
          "CodingDINO 27B",
          "reported",
          0.314,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          0.452,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          0.467,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          0.475,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-3dcode-siglip",
      "title": "Dust paper — 3DCodeBench multiview — SigLIP-2",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "0–1",
      "note": "Tabela 2, 1 geração por tarefa, falhas = 0; 210 categorias 3DCodeBench, 1500 CADBench, 600 Sand3D-Bench. Dust usa Sand3D sobre Blender; baselines com linguagens e esforços próprios. Autor do modelo, não avaliação independente.",
      "rows": [
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          0.837,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.79,
          null
        ],
        [
          "gpt-5-5",
          "GPT-5.5",
          "reported",
          0.785,
          null
        ],
        [
          "claude-opus-4-7",
          "Claude Opus 4.7",
          "reported",
          0.751,
          null
        ],
        [
          "gemini-3-1-pro",
          "Gemini 3.1 Pro",
          "reported",
          0.626,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          0.782,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          0.681,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          0.484,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          0.506,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          0.538,
          null
        ],
        [
          "qwen3-8-27b-base",
          "Qwen3.8-27B base",
          "reported",
          0.572,
          null
        ],
        [
          "codingdino-27b",
          "CodingDINO 27B",
          "reported",
          0.633,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          0.766,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          0.782,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          0.783,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-3dcode-uni3d",
      "title": "Dust paper — 3DCodeBench multiview — Uni3D",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "0–1",
      "note": "Tabela 2, 1 geração por tarefa, falhas = 0; 210 categorias 3DCodeBench, 1500 CADBench, 600 Sand3D-Bench. Dust usa Sand3D sobre Blender; baselines com linguagens e esforços próprios. Autor do modelo, não avaliação independente.",
      "rows": [
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          0.675,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.601,
          null
        ],
        [
          "gpt-5-5",
          "GPT-5.5",
          "reported",
          0.553,
          null
        ],
        [
          "claude-opus-4-7",
          "Claude Opus 4.7",
          "reported",
          0.481,
          null
        ],
        [
          "gemini-3-1-pro",
          "Gemini 3.1 Pro",
          "reported",
          0.455,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          0.554,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          0.463,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          0.341,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          0.317,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          0.369,
          null
        ],
        [
          "qwen3-8-27b-base",
          "Qwen3.8-27B base",
          "reported",
          0.346,
          null
        ],
        [
          "codingdino-27b",
          "CodingDINO 27B",
          "reported",
          0.378,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          0.533,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          0.562,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          0.568,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-cad-vsr",
      "title": "Dust paper — CADBench — sólidos válidos (VSR)",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "0–1",
      "note": "Tabela 2, 1 geração por tarefa, falhas = 0; 210 categorias 3DCodeBench, 1500 CADBench, 600 Sand3D-Bench. Dust usa Sand3D sobre Blender; baselines com linguagens e esforços próprios. Autor do modelo, não avaliação independente.",
      "rows": [
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          0.935,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.954,
          null
        ],
        [
          "claude-opus-4-7",
          "Claude Opus 4.7",
          "reported",
          0.859,
          null
        ],
        [
          "gemini-3-1-unspecified",
          "Gemini 3.1 (variante não especificada)",
          "reported",
          0.791,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          0.749,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          0.929,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          0.645,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          0.783,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          0.749,
          null
        ],
        [
          "qwen3-8-27b-base",
          "Qwen3.8-27B base",
          "reported",
          0.669,
          null
        ],
        [
          "cad-coder",
          "CAD-Coder 13.4B",
          "reported",
          0.927,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          0.955,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          0.949,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          0.945,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-cad-iou",
      "title": "Dust paper — CADBench — IoU mediana",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "0–1",
      "note": "Tabela 2, 1 geração por tarefa, falhas = 0; 210 categorias 3DCodeBench, 1500 CADBench, 600 Sand3D-Bench. Dust usa Sand3D sobre Blender; baselines com linguagens e esforços próprios. Autor do modelo, não avaliação independente.",
      "rows": [
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          0.754,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.585,
          null
        ],
        [
          "claude-opus-4-7",
          "Claude Opus 4.7",
          "reported",
          0.452,
          null
        ],
        [
          "gemini-3-1-unspecified",
          "Gemini 3.1 (variante não especificada)",
          "reported",
          0.464,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          0.382,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          0.434,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          0.224,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          0.373,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          0.319,
          null
        ],
        [
          "qwen3-8-27b-base",
          "Qwen3.8-27B base",
          "reported",
          0.242,
          null
        ],
        [
          "cad-coder",
          "CAD-Coder 13.4B",
          "reported",
          0.341,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          0.509,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          0.54,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          0.507,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-cad-f1",
      "title": "Dust paper — CADBench — rigid F1 mediana",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "0–1",
      "note": "Tabela 2, 1 geração por tarefa, falhas = 0; 210 categorias 3DCodeBench, 1500 CADBench, 600 Sand3D-Bench. Dust usa Sand3D sobre Blender; baselines com linguagens e esforços próprios. Autor do modelo, não avaliação independente.",
      "rows": [
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          0.959,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.777,
          null
        ],
        [
          "claude-opus-4-7",
          "Claude Opus 4.7",
          "reported",
          0.533,
          null
        ],
        [
          "gemini-3-1-unspecified",
          "Gemini 3.1 (variante não especificada)",
          "reported",
          0.577,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          0.509,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          0.512,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          0.28,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          0.448,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          0.339,
          null
        ],
        [
          "qwen3-8-27b-base",
          "Qwen3.8-27B base",
          "reported",
          0.26,
          null
        ],
        [
          "cad-coder",
          "CAD-Coder 13.4B",
          "reported",
          0.393,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          0.686,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          0.694,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          0.712,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-sand-f1",
      "title": "Dust paper — Sand3D-Bench — rigid F1",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "0–1",
      "note": "Tabela 2, 1 geração por tarefa, falhas = 0; 210 categorias 3DCodeBench, 1500 CADBench, 600 Sand3D-Bench. Dust usa Sand3D sobre Blender; baselines com linguagens e esforços próprios. Autor do modelo, não avaliação independente.",
      "rows": [
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          0.717,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.625,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          0.581,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          0.441,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          0.276,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          0.252,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          0.324,
          null
        ],
        [
          "qwen3-8-27b-base",
          "Qwen3.8-27B base",
          "reported",
          0.37,
          null
        ],
        [
          "codingdino-27b",
          "CodingDINO 27B",
          "reported",
          0.335,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          0.627,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          0.663,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          0.666,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-sand-dino",
      "title": "Dust paper — Sand3D-Bench — DINOv3",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "0–1",
      "note": "Tabela 2, 1 geração por tarefa, falhas = 0; 210 categorias 3DCodeBench, 1500 CADBench, 600 Sand3D-Bench. Dust usa Sand3D sobre Blender; baselines com linguagens e esforços próprios. Autor do modelo, não avaliação independente.",
      "rows": [
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          0.844,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.772,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          0.744,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          0.634,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          0.386,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          0.353,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          0.44,
          null
        ],
        [
          "qwen3-8-27b-base",
          "Qwen3.8-27B base",
          "reported",
          0.485,
          null
        ],
        [
          "codingdino-27b",
          "CodingDINO 27B",
          "reported",
          0.445,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          0.766,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          0.785,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          0.788,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-text-exec",
      "title": "Dust paper — 3DCodeBench texto: Execução",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "%",
      "note": "Tabela A16; 210 categorias, falhas = 0; modelo do autor avaliado no próprio protocolo. Não misturar SigLIP texto com SigLIP multiview.",
      "rows": [
        [
          "gpt-5-5",
          "GPT-5.5",
          "reported",
          87.6,
          null
        ],
        [
          "claude-opus-4-7",
          "Claude Opus 4.7",
          "reported",
          89,
          null
        ],
        [
          "gemini-3-1-pro",
          "Gemini 3.1 Pro",
          "reported",
          69.5,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          98.6,
          null
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          98.1,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          86.2,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          62.9,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          51,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          86.2,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          71,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          100,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          98.6,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          98.1,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-text-siglip",
      "title": "Dust paper — 3DCodeBench texto: SigLIP-2",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "0–1",
      "note": "Tabela A16; 210 categorias, falhas = 0; modelo do autor avaliado no próprio protocolo. Não misturar SigLIP texto com SigLIP multiview.",
      "rows": [
        [
          "gpt-5-5",
          "GPT-5.5",
          "reported",
          0.153,
          null
        ],
        [
          "claude-opus-4-7",
          "Claude Opus 4.7",
          "reported",
          0.143,
          null
        ],
        [
          "gemini-3-1-pro",
          "Gemini 3.1 Pro",
          "reported",
          0.111,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.163,
          null
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          0.178,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          0.15,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          0.096,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          0.079,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          0.136,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          0.111,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          0.141,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          0.138,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          0.141,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "blender-dust-text-uni3d",
      "title": "Dust paper — 3DCodeBench texto: Uni3D",
      "source": "dustPaper",
      "version": "2026-12-13",
      "publishedAt": "2026-12-13",
      "unit": "0–1",
      "note": "Tabela A16; 210 categorias, falhas = 0; modelo do autor avaliado no próprio protocolo. Não misturar SigLIP texto com SigLIP multiview.",
      "rows": [
        [
          "gpt-5-5",
          "GPT-5.5",
          "reported",
          0.232,
          null
        ],
        [
          "claude-opus-4-7",
          "Claude Opus 4.7",
          "reported",
          0.225,
          null
        ],
        [
          "gemini-3-1-pro",
          "Gemini 3.1 Pro",
          "reported",
          0.176,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "reported",
          0.267,
          null
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "reported",
          0.274,
          null
        ],
        [
          "kimi-k3-1-pro",
          "Kimi K3.1 Pro",
          "reported",
          0.234,
          null
        ],
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (revisão não confirmada)",
          "reported",
          0.157,
          null
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          0.129,
          null
        ],
        [
          "mistral-large-4",
          "Mistral Large 4",
          "reported",
          0.222,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4-35B-A3B",
          "reported",
          0.181,
          null
        ],
        [
          "dust-research-v1-2b",
          "Dust 2B",
          "none",
          0.246,
          null
        ],
        [
          "dust-research-v1-4b",
          "Dust 4B",
          "none",
          0.244,
          null
        ],
        [
          "dust-research-v1-9b",
          "Dust 9B",
          "none",
          0.247,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-public",
      "title": "Drex Max v2 — Public Decision Index",
      "source": "drexMaxV2",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Relatório do fabricante. USD 0,04/M entrada; probabilidade por opção, sem geração livre. Latência mediana divulgada 171 ms.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          71.8,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-decision",
      "title": "Drex Max v2 — Decision Bench",
      "source": "drexMaxV2",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Relatório do fabricante. USD 0,04/M entrada; probabilidade por opção, sem geração livre. Latência mediana divulgada 171 ms.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          94.3,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-jev",
      "title": "Drex Max v2 — JevBench",
      "source": "drexMaxV2",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Relatório do fabricante. USD 0,04/M entrada; probabilidade por opção, sem geração livre. Latência mediana divulgada 171 ms.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          93.5,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-bfcl",
      "title": "Drex Max v2 — BFCL",
      "source": "drexMaxV2",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Relatório do fabricante. USD 0,04/M entrada; probabilidade por opção, sem geração livre. Latência mediana divulgada 171 ms.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          98.4,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-ragtruth",
      "title": "Drex Max v2 — RAGTruth",
      "source": "drexMaxV2",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Relatório do fabricante. USD 0,04/M entrada; probabilidade por opção, sem geração livre. Latência mediana divulgada 171 ms.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          85.8,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-when",
      "title": "Drex Max v2 — When2Call",
      "source": "drexMaxV2",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Relatório do fabricante. USD 0,04/M entrada; probabilidade por opção, sem geração livre. Latência mediana divulgada 171 ms.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          91.8,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-hellaswag",
      "title": "Drex Max v2 — HellaSwag",
      "source": "drexMaxV2",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Relatório do fabricante. USD 0,04/M entrada; probabilidade por opção, sem geração livre. Latência mediana divulgada 171 ms.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          98.2,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-aa-dec14",
      "title": "AA Decision Index v2.1 — 14/12",
      "source": "drexAAReported",
      "version": "2026-12-14",
      "publishedAt": "2026-12-14",
      "unit": "pontos",
      "note": "Resultados independentes AA reproduzidos pelo fabricante Nace.AI; não misturar com Public Decision Index.",
      "rows": [
        [
          "glide-v1-3",
          "GLiDE v1.3",
          "reported",
          79,
          null
        ],
        [
          "subq-snap-1-3",
          "SubQ Snap 1.3",
          "reported",
          77,
          null
        ],
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          77,
          137
        ],
        [
          "liquid-d1-3-ultra",
          "d1.3-ultra",
          "reported",
          76,
          null
        ],
        [
          "bison-31b",
          "Bison 31B",
          "reported",
          76,
          null
        ],
        [
          "drex-max-v1-2",
          "Drex Max v1.2",
          "reported",
          75,
          null
        ]
      ],
      "costUnit": "USD/1M tarefas",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-aa-aa-paperclip",
      "title": "Drex — AA-Paperclip",
      "source": "drexAAReported",
      "version": "2026-12-14",
      "publishedAt": "2026-12-14",
      "unit": "pontos",
      "note": "AA reportado por Nace.AI; arredondado.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          79,
          null
        ],
        [
          "drex-max-v1-2",
          "Drex Max v1.2",
          "reported",
          78,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-aa-aa-symmetry",
      "title": "Drex — AA-Symmetry",
      "source": "drexAAReported",
      "version": "2026-12-14",
      "publishedAt": "2026-12-14",
      "unit": "pontos",
      "note": "AA reportado por Nace.AI; arredondado.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          91,
          null
        ],
        [
          "drex-max-v1-2",
          "Drex Max v1.2",
          "reported",
          83,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-aa-evalsafe-o-net-aa",
      "title": "Drex — EvalSafe-O*NET-AA",
      "source": "drexAAReported",
      "version": "2026-12-14",
      "publishedAt": "2026-12-14",
      "unit": "pontos",
      "note": "AA reportado por Nace.AI; arredondado.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          89,
          null
        ],
        [
          "drex-max-v1-2",
          "Drex Max v1.2",
          "reported",
          88,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-aa-aa-omniscience-decision",
      "title": "Drex — AA-Omniscience-Decision",
      "source": "drexAAReported",
      "version": "2026-12-14",
      "publishedAt": "2026-12-14",
      "unit": "pontos",
      "note": "AA reportado por Nace.AI; arredondado.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          60,
          null
        ],
        [
          "drex-max-v1-2",
          "Drex Max v1.2",
          "reported",
          60,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-aa-hle-multichoice",
      "title": "Drex — HLE-MultiChoice",
      "source": "drexAAReported",
      "version": "2026-12-14",
      "publishedAt": "2026-12-14",
      "unit": "pontos",
      "note": "AA reportado por Nace.AI; arredondado.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          50,
          null
        ],
        [
          "drex-max-v1-2",
          "Drex Max v1.2",
          "reported",
          51,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-drex2-aa-when2call",
      "title": "Drex — When2Call",
      "source": "drexAAReported",
      "version": "2026-12-14",
      "publishedAt": "2026-12-14",
      "unit": "pontos",
      "note": "AA reportado por Nace.AI; arredondado.",
      "rows": [
        [
          "drex-max-v2",
          "Drex Max v2",
          "reported",
          96,
          null
        ],
        [
          "drex-max-v1-2",
          "Drex Max v1.2",
          "reported",
          95,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-bfcl-case-exact",
      "title": "Clef 2 — BFCL case exact",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          99.4,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          98.5,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          98.8,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          96.4,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-toolret-ndcg-10",
      "title": "Clef 2 — ToolRet nDCG@10",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          65.3,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          69.1,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          66.2,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          65.1,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-api-bank-accuracy",
      "title": "Clef 2 — API-Bank accuracy",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          94.9,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          91.9,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          93.1,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          86.6,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-home-appliances-case-exact",
      "title": "Clef 2 — Home appliances case exact",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          87.5,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          80.7,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          97.7,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          45.5,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-when2call-accuracy",
      "title": "Clef 2 — When2Call accuracy",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          96.7,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          72.5,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          65.3,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          81.7,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-banking77-macro-f1",
      "title": "Clef 2 — BANKING77 macro-F1",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          96,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          94.1,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          90.8,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          79.9,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-clinc150-oos-macro-f1",
      "title": "Clef 2 — CLINC150+OOS macro-F1",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          99,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          97.4,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          66.9,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          90.3,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-bright-ndcg-10",
      "title": "Clef 2 — BRIGHT nDCG@10",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          47.2,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          47.5,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          38.3,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          47.1,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-amazon-esci-macro-f1",
      "title": "Clef 2 — Amazon ESCI macro-F1",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          72.9,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          57.4,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          57.4,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          57.2,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-phishnchips-accuracy",
      "title": "Clef 2 — PhishNChips accuracy",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          99.8,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          79.4,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          75.1,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          83.8,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-mmlu-pro-accuracy",
      "title": "Clef 2 — MMLU-Pro accuracy",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          91,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          66,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          65.2,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          82.1,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "decision-clef2-musr-accuracy",
      "title": "Clef 2 — MuSR accuracy",
      "source": "clef2Launch",
      "version": "2026-12-11",
      "publishedAt": "2026-12-11",
      "unit": "pontos/100",
      "note": "Comparação do fabricante. Clef 2 Apache-2.0, Workers AI @cf/cloudflare/clef-2, USD 0,24/M entrada; sem geração livre.",
      "rows": [
        [
          "clef-2",
          "Clef 2",
          "reported",
          94.9,
          null
        ],
        [
          "clef",
          "Clef",
          "reported",
          83.8,
          null
        ],
        [
          "clef-flash",
          "Clef-flash",
          "reported",
          86.2,
          null
        ],
        [
          "jev-1-14",
          "Jev 1.14",
          "reported",
          72.6,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "opencode-usage-7d",
      "title": "OpenCode — utilização em 7 dias (16/12 02:11 UTC)",
      "source": "openCodeData",
      "version": "2026-12-16",
      "publishedAt": "2026-12-16",
      "unit": "trilhões de tokens",
      "note": "Coleta publicada 15/12 23:11 BRT; agregado por SKU, não checkpoint 1214; popularidade não é inteligência.",
      "rows": [
        [
          "deepseek-v4-1-flash",
          "DeepSeek V4.1 Flash (SKU)",
          "reported",
          186,
          null
        ],
        [
          "muse-ember-1-1",
          "Muse Ember 1.1",
          "reported",
          41,
          null
        ],
        [
          "subq-savant-1-4",
          "SubQ Savant 1.4",
          "reported",
          30,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "aa-index-v51-helium-launch",
      "title": "AA Intelligence Index v5.1 — Helium, lançamento",
      "version": "5.1",
      "source": "heliumLaunch",
      "publishedAt": "2026-12-18",
      "unit": "pontos",
      "note": "Resultados AA v5.1 citados pelo Google. Metodologia nova, sem comparação com índice v5.0.2; High ~50 por afirmação de equivalência, não incluído como medição direta.",
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          55,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "xhigh",
          50,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "helium-launch-webdev",
      "title": "Gemini Helium — Code Arena WebDev",
      "version": "2026-12-18",
      "source": "heliumLaunch",
      "publishedAt": "2026-12-18",
      "unit": "Elo",
      "note": "Placar citado pelo Google; esforço não especificado.",
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          1755,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          1699,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "helium-launch-agent",
      "title": "Gemini Helium — Agent Arena Index",
      "version": "2026-12-18",
      "source": "heliumLaunch",
      "publishedAt": "2026-12-18",
      "unit": "Elo",
      "note": "Mediana Helium USD 1,25; Hydrogen custo não explicitado. Helium 43% menos tempo e 17% menor custo vs Hydrogen.",
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          1284,
          1.25
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "xhigh",
          1265,
          null
        ]
      ],
      "costUnit": "USD mediano/tarefa",
      "nature": "vendor"
    },
    {
      "id": "helium-launch-swe-mini",
      "title": "Gemini Helium — SWE-sweep mini-SWE",
      "version": "2026-12-18",
      "source": "heliumLaunch",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Mesmo harness; não misturar com Antigravity.",
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          9.1,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "xhigh",
          5.3,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "helium-launch-swe-ag",
      "title": "Gemini Helium — SWE-sweep Antigravity CLI",
      "version": "2026-12-18",
      "source": "heliumLaunch",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Harness com subagentes paralelos.",
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          18.9,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "xhigh",
          13.5,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "helium-launch-trusty",
      "title": "Gemini Helium — TrustyWebBench v1.8",
      "version": "2026-12-18",
      "source": "heliumLaunch",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Avaliação interna Google.",
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          7.5,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          1.5,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "helium-launch-hle",
      "title": "Gemini Helium — HLE-Diamond",
      "version": "2026-12-18",
      "source": "heliumLaunch",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Anúncio oficial.",
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          64.7,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "xhigh",
          58.8,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "helium-launch-agents",
      "title": "Gemini Helium — Agents’ Last Exam",
      "version": "2026-12-18",
      "source": "heliumLaunch",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Anúncio oficial.",
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          74.3,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          67.3,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "helium-launch-graph",
      "title": "Gemini Helium — GraphWalks 256K–1M",
      "version": "2026-12-18",
      "source": "heliumLaunch",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Contexto longo; anúncio oficial.",
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          86.8,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          58.5,
          null
        ]
      ],
      "costUnit": "—",
      "nature": "vendor"
    },
    {
      "id": "aa-511-dec30",
      "title": "AA Intelligence Index v5.1.1 — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "pontos",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          65,
          11.54,
          27
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          62,
          3.48,
          9.6
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          61,
          2.2,
          6.3
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          59,
          1.62,
          4.8
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          59,
          1.44,
          4.4
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          59,
          7.96,
          22.3
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          57,
          2.84,
          10.5
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          54,
          1.42,
          6
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          49,
          0.74,
          3.4
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          46,
          0.56,
          2.7
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          55,
          3.78,
          12.8
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          50,
          2.25,
          7.7
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          40,
          0.91,
          3.5
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          25,
          0.27,
          1.2
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          21,
          0.18,
          0.9
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-0",
      "title": "Finance & Accounting Index — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "points",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          70,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          69,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          68,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          66,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          64,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          67,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          65,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          63,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          59,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          58,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          64,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          60,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          55,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          47,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          41,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-1",
      "title": "Strategy & Ops Index — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "points",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          74,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          70,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          69,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          68,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          66,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          68,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          66,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          65,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          61,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          60,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          66,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          62,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          56,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          47,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          42,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-2",
      "title": "Legal Index — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "points",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          69,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          68,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          67,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          66,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          65,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          64,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          62,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          60,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          57,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          56,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          63,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          60,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          55,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          45,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          38,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-3",
      "title": "Healthcare & Medical Index — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "points",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          70,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          63,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          59,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-4",
      "title": "AA-Briefcase v1.1 — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "Elo",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          1756,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          1699,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          1677,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          1645,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          1614,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          1732,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          1665,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          1604,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          1495,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          1426,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          1752,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          1654,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          1516,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          1198,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          1132,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-5",
      "title": "AutomationBench-AA v1.5 — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "percent",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          91.8,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          85.7,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          83.7,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          82.1,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          79.4,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          83.4,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          80,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          79,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          74.1,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          73.6,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          85.2,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          80.5,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          69.8,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          60.7,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          57.6,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-6",
      "title": "Terminal-Bench 4.1 — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "percent",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          73.7,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          68.7,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          67.7,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          66.2,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          64.6,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          62.6,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          61.6,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          57.1,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          52,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          46,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          62.1,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          58.6,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          39.4,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          9.6,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          7.1,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-7",
      "title": "FrontierCode-AA 2.0 — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "percent",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          50.9,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          53.2,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          53.2,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          52.9,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          54.3,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          48.9,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          51.1,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          52.4,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          48.2,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          44.6,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          40.2,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          37.1,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          23.8,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          9.6,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          6.1,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-8",
      "title": "GDP.pdf v1.1 — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "percent",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          42,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          41.8,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          42.2,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          41,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          42,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          39.2,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          40.2,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          38.8,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          40.2,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          39.6,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          37.4,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          36.4,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          42,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          38,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          32.6,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-9",
      "title": "HLE-Diamond — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "percent",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          75.9,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          74.8,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          73.4,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          70.9,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          68.6,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          65.7,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          63.9,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          60.5,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          53.8,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          51,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          64.7,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          57.1,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          45,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          33.7,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          27.1,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-10",
      "title": "FrontierPhysics — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "percent",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          34.4,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          25.3,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          24.4,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          25,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          23.3,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          27,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          24.6,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          20.7,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          17.2,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          13.9,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          20.1,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          11.3,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          6.7,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          1.8,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          1,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "aa-511-dec30-11",
      "title": "Terminal-Bench-Science 0.1 — 30/12",
      "version": "5.1.1",
      "source": "opus56AA",
      "publishedAt": "2026-12-30",
      "unit": "percent",
      "note": "AA independente; Claude Default Fallback. Não combinar com v5.0.2 ou tabela de lançamento. Fontes por modelo na tabela.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          80,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          73.3,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "high",
          71.9,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "medium",
          62.4,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          65.7,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          71,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          65.2,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "high",
          55.2,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "medium",
          43.3,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          38.1,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "xhigh",
          62.4,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "high",
          51.4,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "medium",
          31.4,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "low",
          2.4,
          null
        ],
        [
          "gemini-helium",
          "Gemini Helium",
          "minimal",
          1.9,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "direct",
      "rowSources": {
        "claude-opus-5-6": "opus56AA",
        "claude-sonnet-5-6": "sonnet56AA",
        "gemini-helium": "opus56AA"
      }
    },
    {
      "id": "claude56-launch-0",
      "title": "FrontierCode 2.0 Main — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "%",
      "note": "Resultados do fornecedor; não confundir com AA independente. BenchCAD é CAD com ferramentas, não teste Blender. Custo calculado pela Anthropic com tokens de Cognition, 132 tarefas e cinco tentativas; não é AA. Max Opus teve 31 de 660 tentativas sem nota.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          57.6,
          3.12
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          52.1,
          1.61
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-launch-1",
      "title": "Terminal-Bench 4.1 — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "%",
      "note": "Resultados do fornecedor; não confundir com AA independente. BenchCAD é CAD com ferramentas, não teste Blender.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          73,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          67.9,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-launch-2",
      "title": "Terminal-Bench-Science 0.1 — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "%",
      "note": "Resultados do fornecedor; não confundir com AA independente. BenchCAD é CAD com ferramentas, não teste Blender.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          79.3,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          74.9,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-launch-3",
      "title": "Harvey LAB 2.0 — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "Elo",
      "note": "Resultados do fornecedor; não confundir com AA independente. BenchCAD é CAD com ferramentas, não teste Blender.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          2219,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          2109,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-launch-4",
      "title": "AA Intelligence Index v5.1 — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "pontos",
      "note": "Resultados do fornecedor; não confundir com AA independente. BenchCAD é CAD com ferramentas, não teste Blender.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          65,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          59,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-launch-5",
      "title": "AutomationBench 1.5 — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "%",
      "note": "Resultados do fornecedor; não confundir com AA independente. BenchCAD é CAD com ferramentas, não teste Blender.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          63,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          50,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-launch-6",
      "title": "HealthBench Professional (AA raw) — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "%",
      "note": "Resultados do fornecedor; não confundir com AA independente. BenchCAD é CAD com ferramentas, não teste Blender.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          76.7,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          76.1,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-launch-7",
      "title": "BenchCAD 2.1 (with tools) — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "%",
      "note": "Core 100 problemas; cinco repetições, crédito parcial. Ferramentas shell/editor/zoom, sem limite de rodadas/tokens; não mede Blender. System Card §8.13.2.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          91.4,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          82,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "max",
          65.3,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "max",
          60.9,
          null
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "max",
          83.5,
          null
        ],
        [
          "gpt-6-2-sol",
          "GPT-6.2 Sol",
          "max",
          73.1,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-launch-8",
      "title": "RoboDojo Sim — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "%",
      "note": "Resultados do fornecedor; não confundir com AA independente. BenchCAD é CAD com ferramentas, não teste Blender.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          82.2,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          59.6,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-launch-9",
      "title": "CVE Rediscovery (safeguards off) — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "%",
      "note": "Resultados do fornecedor; não confundir com AA independente. BenchCAD é CAD com ferramentas, não teste Blender.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          91.2,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          85.6,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-launch-10",
      "title": "Computational materials science — Claude 5.6 lançamento",
      "version": "2026-12-21",
      "source": "claude56Launch",
      "publishedAt": "2026-12-30",
      "unit": "pontos",
      "note": "Resultados do fornecedor; não confundir com AA independente. BenchCAD é CAD com ferramentas, não teste Blender.",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          56.6,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          45.5,
          null
        ]
      ],
      "costUnit": "USD/tarefa",
      "nature": "vendor"
    },
    {
      "id": "claude56-system-0",
      "title": "BenchCAD 2.1 (without tools) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "100 problemas Core; código/render em loop, até 60 rodadas e 500k tokens. Sem shell/editor/zoom; não é Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "cad-parametrico"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          89.5,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          64.5,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "max",
          49,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "max",
          46.8,
          null
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "max",
          75.4,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-1",
      "title": "CursorBench — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "System Card §8.7; fallback em parte das execuções.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "avancada"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          63.9,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          58.9,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-2",
      "title": "ArXivMath (sem ferramentas) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "System Card tabela 8.1; configuração conforme nota da fonte.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "matematica"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          92.9,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          86.7,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-3",
      "title": "ArXivMath (com ferramentas) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "System Card tabela 8.1; configuração conforme nota da fonte.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "matematica"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          96.4,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          93.9,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-4",
      "title": "STEM Professor Bench — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "Avaliação pré-lançamento sem classificador de cripto; não equivale à API padrão.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ciencia"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          76.6,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          65.5,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-5",
      "title": "HLE-Diamond (sem ferramentas; System Card) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "Não mesclar AA independente.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ciencia"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          78.5,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          69.3,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-6",
      "title": "HLE-Diamond (com ferramentas; System Card) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "Não mesclar AA independente.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ciencia"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          90.2,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          84.3,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-7",
      "title": "OSWorld 2.1 offline (partial) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "82 tarefas; cinco tentativas; sem fallback; 22 tarefas com possíveis vazamentos no treino.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ferramentas"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          89.9,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          89.1,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-8",
      "title": "OSWorld 2.1 offline (strict) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "Mesmo subconjunto; pass@1 estrito. Sem fallback.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ferramentas"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          57.6,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          56.1,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-9",
      "title": "GDPval-AA v2.1 (System Card) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "Elo",
      "note": "Regressão vs 5.5 (1866/1838); avaliação profissional.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "trabalho"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          1766,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          1801,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-10",
      "title": "AA-Briefcase v1.1 (System Card) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "Elo",
      "note": "Snapshot pré-lançamento; não substituir AA atual. 5.5: 1789/1804.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "trabalho"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          1758,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          1733,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-11",
      "title": "HealthBench Professional (ajustado) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "Valor entre parênteses na tabela 8.1; distinto de raw.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          73.9,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          73.6,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-12",
      "title": "ARC-AGI-3 Standard — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "ARC Prize; Sonnet snapshot anterior ao lançamento.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "logica"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          81.4,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          63.7,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-13",
      "title": "ARC-AGI-3 Standard — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "ARC Prize; Sonnet snapshot anterior ao lançamento.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "logica"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          86.6,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          70.7,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-14",
      "title": "ARC-AGI-3 Provider Adapter — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "Harness específico; Sonnet snapshot anterior ao lançamento.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "logica"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          100,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          90.7,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-15",
      "title": "ARC-AGI-3 Provider Adapter — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "Harness específico; Sonnet snapshot anterior ao lançamento.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "logica"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "xhigh",
          100,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "xhigh",
          90.9,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-16",
      "title": "GMMLU (42 idiomas) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "Sem ferramentas; 0,3% bloqueadas/sem resposta excluídas; um trial.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          95.1,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          93.6,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-17",
      "title": "MILU (11 idiomas) — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "Sem ferramentas; bloqueios excluídos; cinco trials.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          94.1,
          null
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "max",
          93.2,
          null
        ]
      ]
    },
    {
      "id": "claude56-system-18",
      "title": "FrontierCode 2.0 Main — System Card 5.6",
      "version": "2026-12-21",
      "source": "claude56System",
      "publishedAt": "2026-12-21",
      "unit": "%",
      "note": "Cognition; Opus $1,28/tarefa, Sonnet $0,48; sem fallback.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "agentica"
      ],
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "low",
          55.7,
          1.28
        ],
        [
          "claude-sonnet-5-6",
          "Claude Sonnet 5.6",
          "low",
          42.1,
          0.48
        ]
      ]
    },
    {
      "id": "helium-card-0",
      "title": "AA Intelligence Index v5.1 — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "pontos",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "geral"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          55,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          50,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "reported",
          47,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          52,
          null
        ]
      ]
    },
    {
      "id": "helium-card-1",
      "title": "SWE-sweep mini-SWE — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "repositorios"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          9.1,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          5.3,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "reported",
          6.2,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          6.1,
          null
        ]
      ]
    },
    {
      "id": "helium-card-2",
      "title": "SWE-sweep Antigravity CLI — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "agentica"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          18.9,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          13.5,
          null
        ]
      ]
    },
    {
      "id": "helium-card-3",
      "title": "Terminal-Bench 4.1 cheating adjusted — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "terminal-code"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          60,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          59.7,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "reported",
          53.3,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          63.9,
          null
        ]
      ]
    },
    {
      "id": "helium-card-4",
      "title": "Agents' Last Exam v1.1 ALE Claw — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "autonomia"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          74.3,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          67.3,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "reported",
          65,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          68.8,
          null
        ]
      ]
    },
    {
      "id": "helium-card-5",
      "title": "AutomationBench v1.5 Pass^5 — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "automacao"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          52,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          44,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "reported",
          24,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          35,
          null
        ]
      ]
    },
    {
      "id": "helium-card-6",
      "title": "MKA Climb WSR — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "visao-geral"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          53.8,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          53.4,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "reported",
          43.8,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          52,
          null
        ]
      ]
    },
    {
      "id": "helium-card-7",
      "title": "Video-MME-v2 group score — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "video"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          64.6,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          64.1,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "reported",
          56.7,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          49,
          null
        ]
      ]
    },
    {
      "id": "helium-card-8",
      "title": "GraphWalks 256k–1M BFS F1 — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "contexto-longo"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          86.8,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          58.5,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "reported",
          76,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          77.9,
          null
        ]
      ]
    },
    {
      "id": "helium-card-9",
      "title": "Terminal-Bench Science 0.1 native harness — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ciencia"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          61,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          52.9,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "reported",
          58.3,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          59.9,
          null
        ]
      ]
    },
    {
      "id": "helium-card-10",
      "title": "HLE-Diamond — Google Model Card",
      "version": "2026-12",
      "source": "heliumCard",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela do fornecedor, melhor configuração reportada, harness e esforço podem variar. Não fundir com AA v5.1.1. Terminal 4.1 desconta reward hacking; Gemini usa Antigravity CLI, cinco tentativas.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ciencia"
      ],
      "rows": [
        [
          "gemini-helium",
          "Gemini Helium",
          "reported",
          64.7,
          null
        ],
        [
          "gemini-4-hydrogen",
          "Gemini 4 Hydrogen",
          "reported",
          58.8,
          null
        ],
        [
          "gpt-6-1-terra",
          "GPT-6.1 Terra",
          "reported",
          47.3,
          null
        ],
        [
          "claude-sonnet-5-5",
          "Claude Sonnet 5.5",
          "reported",
          53.3,
          null
        ]
      ]
    },
    {
      "id": "aa-511-dec31-new",
      "title": "AA v5.1.1 — expansão 31/12",
      "version": "5.1.1",
      "source": "aaReleasesDec31",
      "publishedAt": "2026-12-31",
      "unit": "pontos",
      "note": "Snapshot 31/12; configurações preservadas; não mesclar versões ou harnesses.",
      "nature": "direct",
      "costUnit": "USD/tarefa",
      "targets": [
        "geral",
        "custo-tarefa",
        "tempo-tarefa",
        "valor-medium",
        "valor-high",
        "produtividade-tempo"
      ],
      "rows": [
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "max",
          44,
          1.13,
          33.2
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "xhigh",
          41,
          0.67,
          19
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "high",
          39,
          0.55,
          15.5
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "medium",
          33,
          0.4,
          12.2
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "low",
          28,
          0.24,
          7.4
        ],
        [
          "mistral-5-flash",
          "Mistral 5 Flash",
          "max",
          37,
          0.97,
          13
        ],
        [
          "mistral-5-nano",
          "Mistral 5 Nano",
          "max",
          34,
          0.57,
          8
        ],
        [
          "muse-glimmer-1-5",
          "Muse Glimmer 1.5",
          "xhigh",
          31,
          null,
          6.3
        ],
        [
          "ling-3-3-flash",
          "Ling 3.3 Flash",
          "reported",
          41,
          4.58,
          null
        ],
        [
          "subq-savant-1-5",
          "SubQ Savant 1.5",
          "reported",
          38,
          0.92,
          null
        ]
      ],
      "rowSources": {
        "kimi-k3-2-flash": "kimi32AA",
        "mistral-5-flash": "mistral5AA",
        "mistral-5-nano": "mistral5AA",
        "muse-glimmer-1-5": "muse15AA",
        "ling-3-3-flash": "aaReleasesDec31",
        "subq-savant-1-5": "sav15AA"
      }
    },
    {
      "id": "aa-dec31-sub-0",
      "title": "Finance & Accounting Index — AA 31/12",
      "version": "5.1.1",
      "source": "kimi32AA",
      "publishedAt": "2026-12-31",
      "unit": "pontos",
      "note": "Snapshot 31/12; configurações preservadas; não mesclar versões ou harnesses.",
      "nature": "direct",
      "costUnit": "USD/tarefa",
      "targets": [
        "trabalho"
      ],
      "rows": [
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "max",
          53,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "xhigh",
          49,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "high",
          46,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "medium",
          42,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "low",
          38,
          null
        ],
        [
          "mistral-5-flash",
          "Mistral 5 Flash",
          "max",
          50,
          null
        ],
        [
          "mistral-5-nano",
          "Mistral 5 Nano",
          "max",
          49,
          null
        ]
      ],
      "rowSources": {
        "kimi-k3-2-flash": "kimi32AA",
        "mistral-5-flash": "mistral5AA",
        "mistral-5-nano": "mistral5AA"
      }
    },
    {
      "id": "aa-dec31-sub-1",
      "title": "Strategy & Ops Index — AA 31/12",
      "version": "5.1.1",
      "source": "kimi32AA",
      "publishedAt": "2026-12-31",
      "unit": "pontos",
      "note": "Snapshot 31/12; configurações preservadas; não mesclar versões ou harnesses.",
      "nature": "direct",
      "costUnit": "USD/tarefa",
      "targets": [
        "trabalho"
      ],
      "rows": [
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "max",
          59,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "xhigh",
          56,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "high",
          55,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "medium",
          53,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "low",
          50,
          null
        ],
        [
          "mistral-5-flash",
          "Mistral 5 Flash",
          "max",
          57,
          null
        ],
        [
          "mistral-5-nano",
          "Mistral 5 Nano",
          "max",
          53,
          null
        ]
      ],
      "rowSources": {
        "kimi-k3-2-flash": "kimi32AA",
        "mistral-5-flash": "mistral5AA",
        "mistral-5-nano": "mistral5AA"
      }
    },
    {
      "id": "aa-dec31-sub-2",
      "title": "Legal Index — AA 31/12",
      "version": "5.1.1",
      "source": "kimi32AA",
      "publishedAt": "2026-12-31",
      "unit": "pontos",
      "note": "Snapshot 31/12; configurações preservadas; não mesclar versões ou harnesses.",
      "nature": "direct",
      "costUnit": "USD/tarefa",
      "targets": [
        "trabalho"
      ],
      "rows": [
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "max",
          48,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "xhigh",
          44,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "high",
          43,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "medium",
          38,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "low",
          35,
          null
        ],
        [
          "mistral-5-flash",
          "Mistral 5 Flash",
          "max",
          46,
          null
        ],
        [
          "mistral-5-nano",
          "Mistral 5 Nano",
          "max",
          41,
          null
        ]
      ],
      "rowSources": {
        "kimi-k3-2-flash": "kimi32AA",
        "mistral-5-flash": "mistral5AA",
        "mistral-5-nano": "mistral5AA"
      }
    },
    {
      "id": "aa-dec31-sub-3",
      "title": "AutomationBench-AA v1.5 — AA 31/12",
      "version": "5.1.1",
      "source": "kimi32AA",
      "publishedAt": "2026-12-31",
      "unit": "%",
      "note": "Snapshot 31/12; configurações preservadas; não mesclar versões ou harnesses.",
      "nature": "direct",
      "costUnit": "USD/tarefa",
      "targets": [
        "automacao"
      ],
      "rows": [
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "max",
          75.7,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "xhigh",
          76.4,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "high",
          74.8,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "medium",
          71.8,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "low",
          65.7,
          null
        ]
      ],
      "rowSources": {
        "kimi-k3-2-flash": "kimi32AA",
        "mistral-5-flash": "mistral5AA",
        "mistral-5-nano": "mistral5AA"
      }
    },
    {
      "id": "aa-dec31-sub-4",
      "title": "Terminal-Bench-Science 0.1 — AA 31/12",
      "version": "5.1.1",
      "source": "kimi32AA",
      "publishedAt": "2026-12-31",
      "unit": "%",
      "note": "Snapshot 31/12; configurações preservadas; não mesclar versões ou harnesses.",
      "nature": "direct",
      "costUnit": "USD/tarefa",
      "targets": [
        "ciencia"
      ],
      "rows": [
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "max",
          37.6,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "xhigh",
          33.3,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "high",
          38.6,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "medium",
          25.7,
          null
        ],
        [
          "kimi-k3-2-flash",
          "Kimi K3.2 Flash",
          "low",
          23.3,
          null
        ]
      ],
      "rowSources": {
        "kimi-k3-2-flash": "kimi32AA",
        "mistral-5-flash": "mistral5AA",
        "mistral-5-nano": "mistral5AA"
      }
    },
    {
      "id": "release-dec31-0",
      "title": "DeepSWE 1.1 mini_swe_agent_v2 — Muse Glimmer 1.5",
      "version": "snapshot 31/12",
      "source": "muse15Card",
      "publishedAt": "2026-12-31",
      "unit": "percent",
      "note": "Configuração publicada; não equiparar a outras versões/harnesses.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "repositorios"
      ],
      "rows": [
        [
          "muse-glimmer-1-5",
          "Muse Glimmer 1.5",
          "xhigh",
          74.1,
          null
        ]
      ]
    },
    {
      "id": "release-dec31-1",
      "title": "OSWorld v2.1 — Muse Glimmer 1.5",
      "version": "snapshot 31/12",
      "source": "muse15Card",
      "publishedAt": "2026-12-31",
      "unit": "percent",
      "note": "Configuração publicada; não equiparar a outras versões/harnesses.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ferramentas"
      ],
      "rows": [
        [
          "muse-glimmer-1-5",
          "Muse Glimmer 1.5",
          "xhigh",
          32.1,
          null
        ]
      ]
    },
    {
      "id": "release-dec31-2",
      "title": "VideoMME v2 — Muse Glimmer 1.5",
      "version": "snapshot 31/12",
      "source": "muse15Card",
      "publishedAt": "2026-12-31",
      "unit": "percent",
      "note": "Configuração publicada; não equiparar a outras versões/harnesses.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "video"
      ],
      "rows": [
        [
          "muse-glimmer-1-5",
          "Muse Glimmer 1.5",
          "xhigh",
          66,
          null
        ]
      ]
    },
    {
      "id": "release-dec31-3",
      "title": "APEX-Agents 1.1 pass@1 — INTELLECT-4",
      "version": "snapshot 31/12",
      "source": "intellect4Card",
      "publishedAt": "2026-12-31",
      "unit": "percent",
      "note": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "agentica"
      ],
      "rows": [
        [
          "intellect-4",
          "INTELLECT-4",
          "max",
          64.3,
          null
        ]
      ]
    },
    {
      "id": "release-dec31-4",
      "title": "GameDevBench — INTELLECT-4",
      "version": "snapshot 31/12",
      "source": "intellect4Card",
      "publishedAt": "2026-12-31",
      "unit": "percent",
      "note": "Prime Agent/RLM nativo; variantes PI auditadas; GDP.pdf via extração textual.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "agentica"
      ],
      "rows": [
        [
          "intellect-4",
          "INTELLECT-4",
          "max",
          58.1,
          null
        ]
      ]
    },
    {
      "id": "release-dec31-5",
      "title": "SWE-bench Pro — LLaDA 3.0 Air Preview",
      "version": "snapshot 31/12",
      "source": "llada3Card",
      "publishedAt": "2026-12-31",
      "unit": "percent",
      "note": "Configuração publicada; não equiparar a outras versões/harnesses.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "repositorios"
      ],
      "rows": [
        [
          "llada3-0-air-preview",
          "LLaDA 3.0 Air Preview",
          "reported",
          51.98,
          null
        ]
      ]
    },
    {
      "id": "release-dec31-6",
      "title": "OmniDocBench 1.5 — LLaDA 3.0 Air Preview",
      "version": "snapshot 31/12",
      "source": "llada3Card",
      "publishedAt": "2026-12-31",
      "unit": "percent",
      "note": "Configuração publicada; não equiparar a outras versões/harnesses.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "extracao"
      ],
      "rows": [
        [
          "llada3-0-air-preview",
          "LLaDA 3.0 Air Preview",
          "reported",
          90.82,
          null
        ]
      ]
    },
    {
      "id": "release-dec31-7",
      "title": "Coding Agent Index v2.1 — SubQ Savant 1.5",
      "version": "snapshot 31/12",
      "source": "sav15Article",
      "publishedAt": "2026-12-31",
      "unit": "points",
      "note": "Artigo de lançamento; harness de agente separado do Intelligence Index.",
      "nature": "direct",
      "costUnit": "USD/tarefa",
      "targets": [
        "agentica"
      ],
      "rows": [
        [
          "subq-savant-1-5",
          "SubQ Savant 1.5",
          "max",
          51,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-0",
      "title": "GDPval — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "Elo",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          651,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          878,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          941,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          943,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          424,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          546,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          657,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          752,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          987,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-1",
      "title": "τ³-Banking — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          10.7,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          18.4,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          20,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          19.7,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          5,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          7.2,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          8.6,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          13.7,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          9.5,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-2",
      "title": "Terminal-Bench 2.1 — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          14.5,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          25.8,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          30.8,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          30.1,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          14.9,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          24.2,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          24.6,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          35.1,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          43.4,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-3",
      "title": "HLE — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          8.5,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          13.7,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          15.7,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          15.8,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          11.3,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          15.4,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          13.7,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          17.8,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          19.2,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-4",
      "title": "GPQA — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          65.7,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          72.5,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          74.6,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          75.6,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          77.7,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          80.9,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          73.4,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          80.4,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          85.4,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-5",
      "title": "AIME25 — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          74.8,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          91.4,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          93.2,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          94.6,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          78.3,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          86.4,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          80.7,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          88.5,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          92,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-6",
      "title": "AIME26 — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          72.8,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          89.6,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          91.4,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          93.4,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          80.9,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          86.5,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          82.3,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          87,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          92.1,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-7",
      "title": "IMO-AnswerBench — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          59.2,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          76.6,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          81.4,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          82.8,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          65.5,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          70.7,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          65.6,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          76,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          80.4,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-8",
      "title": "SciCode — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          20.3,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          32.4,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          35.2,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          35.2,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          25.8,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          28.2,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          37.9,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          40.3,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          37.2,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-9",
      "title": "LiveCodeBench v6 — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          57.8,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          72.8,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          76,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          77.4,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          56.7,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          66.5,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          76.2,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          79.9,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          79.3,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-10",
      "title": "SWE-bench Verified — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          47.1,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          61.5,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          64.1,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          65.5,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          54.7,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          61,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          47.3,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          57.5,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          69.9,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-11",
      "title": "IFBench — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          67,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          72.7,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          75.3,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          76,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          53.8,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          58.9,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          73.4,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          77.9,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          57.4,
          null
        ]
      ]
    },
    {
      "id": "dory-loop-12",
      "title": "AA-LCR — Dory 2.0 por loops",
      "version": "2026-12-22",
      "source": "doryCard",
      "publishedAt": "2026-12-22",
      "unit": "%",
      "note": "Tabela NVIDIA, uma execução por configuração. Loops não são esforços AA e não entram no ranking agregado. Alguns pares não têm ID canônico.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=1",
          57,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=2",
          69.2,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=3",
          72.2,
          null
        ],
        [
          "nemotron-labs-dory-2-0-4b",
          "Nemotron-Labs Dory 2.0 4B",
          "K=4",
          73,
          null
        ],
        [
          "qwen3-5-4b",
          "Qwen3.5 4B",
          "reported",
          64.7,
          null
        ],
        [
          "qwen3-5-9b",
          "Qwen3.5 9B",
          "reported",
          68.4,
          null
        ],
        [
          "gemma-4-12b",
          "Gemma4 12B",
          "reported",
          58.9,
          null
        ],
        [
          "gemma-4-26b-a4b",
          "Gemma4 26B-A4B",
          "reported",
          64.6,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          68.5,
          null
        ]
      ]
    },
    {
      "id": "cascade3-0",
      "title": "SWE-bench Verified — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "repositorios"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          75.7,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          73.4,
          null
        ],
        [
          "muse-glimmer",
          "Muse Glimmer 30B (1.0)",
          "reported",
          76,
          null
        ],
        [
          "inkling-2-mini",
          "Inkling2 Mini 26B-A5B (loop)",
          "reported",
          79.2,
          null
        ]
      ]
    },
    {
      "id": "cascade3-1",
      "title": "SWE Multilingual — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "repositorios"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          73.1,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          67.2,
          null
        ],
        [
          "muse-glimmer",
          "Muse Glimmer 30B (1.0)",
          "reported",
          66.9,
          null
        ],
        [
          "inkling-2-mini",
          "Inkling2 Mini 26B-A5B (loop)",
          "reported",
          73.7,
          null
        ]
      ]
    },
    {
      "id": "cascade3-2",
      "title": "SWE Pro V1 — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "repositorios"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          59.4,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          49.5,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          61.7,
          null
        ],
        [
          "muse-glimmer",
          "Muse Glimmer 30B (1.0)",
          "reported",
          51.2,
          null
        ]
      ]
    },
    {
      "id": "cascade3-3",
      "title": "SWE Pro V2 — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "repositorios"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          95.3,
          null
        ]
      ]
    },
    {
      "id": "cascade3-4",
      "title": "SWE Pro V2 Hard — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "repositorios"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          79.2,
          null
        ],
        [
          "inkling-2-mini",
          "Inkling2 Mini 26B-A5B (loop)",
          "reported",
          77.9,
          null
        ]
      ]
    },
    {
      "id": "cascade3-5",
      "title": "DeepSWE v1.1 — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "repositorios"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          55.4,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          42.2,
          null
        ],
        [
          "inkling-2-mini",
          "Inkling2 Mini 26B-A5B (loop)",
          "reported",
          48.2,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4 35B-A3B",
          "reported",
          61.8,
          null
        ]
      ]
    },
    {
      "id": "cascade3-6",
      "title": "FrontierCode-AA 2.0 — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "avancada"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          15.7,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          14.9,
          null
        ],
        [
          "inkling-2-mini",
          "Inkling2 Mini 26B-A5B (loop)",
          "reported",
          15.1,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4 35B-A3B",
          "reported",
          16.1,
          null
        ]
      ]
    },
    {
      "id": "cascade3-7",
      "title": "Terminal-Bench 2.1 — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "terminal-code"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          85.3,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          44.9,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          73,
          null
        ],
        [
          "muse-glimmer",
          "Muse Glimmer 30B (1.0)",
          "reported",
          51.7,
          null
        ],
        [
          "inkling-2-mini",
          "Inkling2 Mini 26B-A5B (loop)",
          "reported",
          71.6,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4 35B-A3B",
          "reported",
          85.7,
          null
        ]
      ]
    },
    {
      "id": "cascade3-8",
      "title": "Terminal-Bench 4.0 — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "terminal-code"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          19.1,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          0,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          3.3,
          null
        ],
        [
          "inkling-2-mini",
          "Inkling2 Mini 26B-A5B (loop)",
          "reported",
          5.6,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4 35B-A3B",
          "reported",
          19.9,
          null
        ]
      ]
    },
    {
      "id": "cascade3-9",
      "title": "Terminal-Bench 4.1 — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "terminal-code"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          18.5,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          0,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4 35B-A3B",
          "reported",
          21.2,
          null
        ]
      ]
    },
    {
      "id": "cascade3-10",
      "title": "NL2Repo — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "repositorios"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          55.6,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          29.4,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          42.3,
          null
        ],
        [
          "qwen4-35b-a3b",
          "Qwen4 35B-A3B",
          "reported",
          51.7,
          null
        ]
      ]
    },
    {
      "id": "cascade3-11",
      "title": "BrowseComp — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "agentica"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          70.5,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          66,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          70.5,
          null
        ]
      ]
    },
    {
      "id": "cascade3-12",
      "title": "Tau3 — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "agentica"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          72.9,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          67.2,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          75.5,
          null
        ]
      ]
    },
    {
      "id": "cascade3-13",
      "title": "AIME26 — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ciencia"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          93.8,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          92.7,
          null
        ],
        [
          "muse-glimmer",
          "Muse Glimmer 30B (1.0)",
          "reported",
          94.7,
          null
        ]
      ]
    },
    {
      "id": "cascade3-14",
      "title": "LiveCodeBench v6 — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "avancada"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          84.2,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          80.4,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          90.3,
          null
        ]
      ]
    },
    {
      "id": "cascade3-15",
      "title": "GPQA-Diamond — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ciencia"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          84.8,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          86,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          89.2,
          null
        ],
        [
          "muse-glimmer",
          "Muse Glimmer 30B (1.0)",
          "reported",
          83.5,
          null
        ]
      ]
    },
    {
      "id": "cascade3-16",
      "title": "HLE sem ferramentas — NVIDIA Cascade 3",
      "version": "2026-12-18",
      "source": "cascade3Card",
      "publishedAt": "2026-12-18",
      "unit": "%",
      "note": "Tabela NVIDIA; Muse Glimmer 1.0, não 1.5. Comparadores podem vir de relatórios oficiais; harnesses não necessariamente idênticos. Sem atribuição de nota Blender.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [
        "ciencia"
      ],
      "direction": "desc",
      "rows": [
        [
          "nemotron-labs-cascade-3-30b-a3b",
          "Nemotron-Labs Cascade 3 30B-A3B",
          "reported",
          15.4,
          null
        ],
        [
          "qwen3-6-35b-a3b",
          "Qwen3.6 35B-A3B",
          "reported",
          21.4,
          null
        ],
        [
          "qwen3-8-27b",
          "Qwen3.8 27B",
          "reported",
          30,
          null
        ],
        [
          "muse-glimmer",
          "Muse Glimmer 30B (1.0)",
          "reported",
          22,
          null
        ]
      ]
    },
    {
      "id": "hydra-vals-0",
      "title": "Legal Research Bench v2 — Hydra K=1",
      "version": "2026-12-16",
      "source": "hydraLegal",
      "publishedAt": "2026-12-16",
      "unit": "%",
      "note": "Avaliação Vals reproduzida no card Hydra; custos por tarefa e ferramentas da avaliação, não tarifa unitária.",
      "nature": "direct",
      "costUnit": "USD/tarefa",
      "targets": [
        "trabalho"
      ],
      "direction": "desc",
      "rows": [
        [
          "hydra-1-flash",
          "Hydra 1 Flash",
          "reported",
          55.77,
          0.09
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          47.6,
          0.23
        ]
      ]
    },
    {
      "id": "hydra-vals-1",
      "title": "Finance Agent v2.1 — Hydra K=1",
      "version": "2026-12-16",
      "source": "hydraFinance",
      "publishedAt": "2026-12-16",
      "unit": "%",
      "note": "Avaliação Vals reproduzida no card Hydra; custos por tarefa e ferramentas da avaliação, não tarifa unitária.",
      "nature": "direct",
      "costUnit": "USD/tarefa",
      "targets": [
        "trabalho"
      ],
      "direction": "desc",
      "rows": [
        [
          "hydra-1-flash",
          "Hydra 1 Flash",
          "reported",
          63.52,
          0.06
        ],
        [
          "glm-5-3-flash",
          "GLM-5.3 Flash",
          "reported",
          60.59,
          0.07
        ]
      ]
    },
    {
      "id": "hydra-wandr",
      "title": "WANDR — escala da equipe Hydra",
      "version": "2026-12-16",
      "source": "hydraCard",
      "publishedAt": "2026-12-16",
      "unit": "%",
      "note": "K indica agentes simultâneos; latências modeladas, não teste de velocidade API.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "hydra-1-flash",
          "Hydra 1 Flash",
          "high · K=1",
          65.5,
          null
        ],
        [
          "hydra-1-flash",
          "Hydra 1 Flash",
          "high · K=4",
          80.6,
          null
        ]
      ]
    },
    {
      "id": "minicpm55-duplex-0",
      "title": "Omni-StreamingEval — full duplex",
      "version": "2026-12-29",
      "source": "minicpm55Card",
      "publishedAt": "2026-12-29",
      "unit": "%",
      "note": "Avaliação do fabricante; modelos de voz externos permanecem identificados no catálogo de mídia, não ranking LLM geral.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "minicpm-o-5-5",
          "MiniCPM-o 5.5",
          "reported",
          76.6,
          null
        ],
        [
          "doubao-seed-realtime-1-0",
          "Doubao Seed Realtime 1.0",
          "reported",
          61.5,
          null
        ]
      ]
    },
    {
      "id": "minicpm55-duplex-1",
      "title": "FDB v1.5 — full duplex",
      "version": "2026-12-29",
      "source": "minicpm55Card",
      "publishedAt": "2026-12-29",
      "unit": "%",
      "note": "Avaliação do fabricante; modelos de voz externos permanecem identificados no catálogo de mídia, não ranking LLM geral.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "minicpm-o-5-5",
          "MiniCPM-o 5.5",
          "reported",
          86.4,
          null
        ],
        [
          "gpt-live-1",
          "GPT-Live 1",
          "reported",
          80.1,
          null
        ]
      ]
    },
    {
      "id": "minicpm55-duplex-2",
      "title": "FDB v3 — full duplex",
      "version": "2026-12-29",
      "source": "minicpm55Card",
      "publishedAt": "2026-12-29",
      "unit": "%",
      "note": "Avaliação do fabricante; modelos de voz externos permanecem identificados no catálogo de mídia, não ranking LLM geral.",
      "nature": "vendor",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "desc",
      "rows": [
        [
          "minicpm-o-5-5",
          "MiniCPM-o 5.5",
          "reported",
          60,
          null
        ],
        [
          "gemini-4-live",
          "Gemini 4 Live",
          "reported",
          59,
          null
        ]
      ]
    },
    {
      "id": "deeprsi-11-elo",
      "title": "DeepRSI v1.1 — pesquisa ML de até 48 h",
      "version": "1.1",
      "source": "deepRSI",
      "publishedAt": "2026-12-31",
      "unit": "Elo",
      "note": "4 scores textualmente acessíveis de 11 modelos; 13 tarefas, Stirrup, 48h/3500 turns; GPU H200/B200 em 10 tarefas, custo de GPU não incluído. Elo base 1000, reward hacking penalizado.",
      "nature": "direct",
      "costUnit": "USD/tarefa",
      "targets": [
        "ciencia",
        "agentica",
        "trabalho"
      ],
      "direction": "desc",
      "rows": [
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          1987,
          150
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "max",
          1794,
          790
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "max",
          1694,
          114.44
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "max",
          1690,
          213
        ]
      ]
    },
    {
      "id": "deeprsi-11-cost",
      "title": "DeepRSI v1.1 — custo médio em tokens",
      "version": "1.1",
      "source": "deepRSI",
      "publishedAt": "2026-12-31",
      "unit": "USD/tarefa",
      "note": "Menor custo não implica melhor qualidade; custo GPU excluído; não é custo do Intelligence Index.",
      "nature": "descriptive",
      "costUnit": "USD/tarefa",
      "targets": [],
      "direction": "asc",
      "rows": [
        [
          "deepseek-v4-1-flash-1214",
          "DeepSeek V4.1 Flash 1214",
          "max",
          3.5,
          null
        ],
        [
          "minimax-m4",
          "MiniMax M4",
          "max",
          13.87,
          null
        ],
        [
          "claude-opus-5-5",
          "Claude Opus 5.5",
          "max",
          114.44,
          null
        ],
        [
          "claude-opus-5-6",
          "Claude Opus 5.6",
          "max",
          150,
          null
        ],
        [
          "claude-fable-5-2",
          "Claude Fable 5.2",
          "max",
          213,
          null
        ],
        [
          "gpt-6-3-astra",
          "GPT-6.3 Astra",
          "max",
          790,
          null
        ]
      ]
    }
  ],
  "researchWatch": [
    [
      "AA Safety Index",
      "01/12/2026",
      "Cinco avaliações, 55 modelos no lançamento. Endpoints proprietários e modelos locais sem classificador externo não são condições equivalentes; não confundir segurança com inteligência. Pontuações individuais pendentes.",
      "aaSafetyDec"
    ],
    [
      "AA Diarization Index",
      "10/12/2026",
      "WDER: atribuição de palavras ao falante correto; menor é melhor. Incluir em ASR, não LLM geral.",
      "aaDiarization"
    ],
    [
      "AA API performance_v3",
      "10/12/2026",
      "Campo performance legado retorna null; migrar coletor para performance_v3. Não interpretar null como velocidade 0; média versus mediana legada deve ser versionada. Campos Pro não vêm no Free.",
      "aaApiV3"
    ],
    [
      "Drex Max v2",
      "11/12/2026",
      "Decision model, não LLM generativo: índice público 71,8; Decision Bench 94,3; JevBench 93,5; BFCL 98,4; RAGTruth 85,8; 171 ms; USD 0,04/M entrada. Integração ao catálogo de decisão pendente.",
      "drexMaxV2"
    ],
    [
      "Clef 2",
      "11/12/2026",
      "Decision model Apache 2.0; @cf/cloudflare/clef-2; até 32 imagens, USD 0,24/M entrada, saída sem custo. BFCL 99,4, When2Call accuracy 96,7, MMLU-Pro 91,0; API-Bank 473 ms. Não comparar com índice de LLM.",
      "clef2Launch"
    ],
    [
      "3DCodeBench",
      "01/06/2026",
      "212 categorias, Blender 5.0 bpy; executabilidade, fidelidade e logs públicos. Importação de notas individuais pendente.",
      "threeDCodeBench"
    ],
    [
      "BlenderGym",
      "2025",
      "245 pares de cenas; geometria, iluminação, materiais, posição, blend shapes. Notas individuais pendentes.",
      "blenderGym"
    ],
    [
      "P3D-Bench",
      "2026",
      "CAD paramétrico, texto/imagem/montagem, executabilidade e restrições estruturais. Notas individuais pendentes.",
      "p3dBench"
    ],
    [
      "Seaglass Alpha",
      "15/12/2026",
      "SKU observado em estatísticas OpenCode; fabricante e correspondência não verificados. Não atribuir notas.",
      "openCodeData"
    ],
    [
      "MAI Code 2.1 / 2",
      "15/12/2026",
      "AA lista entradas sem nota de inteligência; não inventar benchmark.",
      "nexN3AA"
    ],
    [
      "AA Intelligence Index v5.1",
      "18/12/2026",
      "CritPt hard substituído por FrontierPhysics (10%); AutomationBench-AA v1.5 (100 tarefas, 3 repetições) e GDP.pdf v1.1. Manter série v5.0.2; migração integral exige dados de todos os modelos.",
      "aa51Changelog"
    ],
    [
      "Gemini Helium — Blender",
      "18/12/2026",
      "Google demonstra CAD, STL e cenas WebGL; não localizadas notas diretas BlenderArena/BlenderBench para esta versão. Não atribuir notas de Hydrogen nem de checkpoint anônimo.",
      "heliumLaunch"
    ]
  ]
};
if(typeof module!=='undefined'&&module.exports) module.exports=RELEASE_CATALOG_2026;
if(typeof window!=='undefined') window.RELEASE_CATALOG_2026=RELEASE_CATALOG_2026;
