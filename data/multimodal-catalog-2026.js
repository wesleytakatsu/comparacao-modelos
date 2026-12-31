'use strict';
// Catálogo de modalidades e hardware; medições não equivalem ao índice LLM.
const MULTIMODAL_CATALOG_2026 = {
  "date": "2026-12-31",
  "revision": "2026-12-31.4",
  "categories": {
    "image": "Imagens",
    "video": "Vídeo",
    "speech": "Fala / TTS",
    "transcription": "Transcrição / STT",
    "music": "Música",
    "3d": "Modelos 3D",
    "sound": "Efeitos sonoros"
  },
  "sources": {
    "aaImage": {
      "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaVideo": {
      "url": "https://artificialanalysis.ai/video/leaderboard/text-to-video",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaI2V": {
      "url": "https://artificialanalysis.ai/video/leaderboard/image-to-video/",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaTTS": {
      "url": "https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaMusicV": {
      "url": "https://artificialanalysis.ai/music/leaderboard/vocals",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaMusicI": {
      "url": "https://artificialanalysis.ai/music/leaderboard/instrumental",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "googlePrice": {
      "url": "https://ai.google.dev/gemini-api/docs/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "googleFlow": {
      "url": "https://support.google.com/flow/answer/16352836",
      "kind": "official",
      "date": "2026-12-11"
    },
    "googleWatermark": {
      "url": "https://support.google.com/flow/answer/16353333",
      "kind": "official",
      "date": "2026-12-11"
    },
    "geminiWatermark": {
      "url": "https://support.google.com/gemini/answer/17405358",
      "kind": "official",
      "date": "2026-12-11"
    },
    "openaiPrice": {
      "url": "https://developers.openai.com/api/docs/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "openaiImage": {
      "url": "https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst",
      "kind": "official",
      "date": "2026-12-11"
    },
    "openaiFlare": {
      "url": "https://developers.openai.com/api/docs/models/gpt-image-2.6-flare",
      "kind": "official",
      "date": "2026-12-11"
    },
    "openaiProvenance": {
      "url": "https://help.openai.com/en/articles/8912793-provenance-signals-in-content-processed-by-openai-tools",
      "kind": "official",
      "date": "2026-12-11"
    },
    "sora": {
      "url": "https://openai.com/pt-BR/index/sora-2/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "elevenModels": {
      "url": "https://elevenlabs.io/docs/overview/models/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "elevenLang": {
      "url": "https://elevenlabs.io/docs/help-center/other/what-languages-do-you-support",
      "kind": "official",
      "date": "2026-12-11"
    },
    "elevenPrice": {
      "url": "https://elevenlabs.io/pricing/api",
      "kind": "official",
      "date": "2026-12-11"
    },
    "elevenMusic": {
      "url": "https://elevenlabs.io/docs/eleven-creative/products/music",
      "kind": "official",
      "date": "2026-12-11"
    },
    "qwenTTS": {
      "url": "https://github.com/QwenLM/Qwen3-TTS",
      "kind": "official",
      "date": "2026-12-11"
    },
    "kokoro": {
      "url": "https://huggingface.co/hexgrad/Kokoro-82M",
      "kind": "official",
      "date": "2026-12-11"
    },
    "kokoroVoices": {
      "url": "https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "whisper": {
      "url": "https://github.com/openai/whisper",
      "kind": "official",
      "date": "2026-12-11"
    },
    "flux2": {
      "url": "https://github.com/black-forest-labs/flux2",
      "kind": "official",
      "date": "2026-12-11"
    },
    "wan22": {
      "url": "https://github.com/Wan-Video/Wan2.2",
      "kind": "official",
      "date": "2026-12-11"
    },
    "ltx25": {
      "url": "https://github.com/Lightricks/LTX-Video",
      "kind": "official",
      "date": "2026-12-11"
    },
    "ltxDesktop": {
      "url": "https://github.com/Lightricks/LTX-Desktop/blob/main/docs/hardware-compatibility.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "ace": {
      "url": "https://github.com/ACE-Music/ACE-Step-1.5",
      "kind": "official",
      "date": "2026-12-11"
    },
    "aceDiffusers": {
      "url": "https://github.com/huggingface/diffusers/blob/main/docs/source/en/api/pipelines/ace_step.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "aceGuide": {
      "url": "https://github.com/ACE-Music/ACE-Step-1.5/blob/main/docs/en/ace_step_musicians_guide.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "trellis": {
      "url": "https://github.com/microsoft/TRELLIS",
      "kind": "official",
      "date": "2026-12-11"
    },
    "trellis2": {
      "url": "https://github.com/microsoft/TRELLIS.2",
      "kind": "official",
      "date": "2026-12-11"
    },
    "hunyuan2": {
      "url": "https://github.com/Tencent-Hunyuan/Hunyuan3D-2",
      "kind": "official",
      "date": "2026-12-11"
    },
    "hunyuan21": {
      "url": "https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1",
      "kind": "official",
      "date": "2026-12-11"
    },
    "triposr": {
      "url": "https://github.com/VAST-AI-Research/TripoSR",
      "kind": "official",
      "date": "2026-12-11"
    },
    "sf3d": {
      "url": "https://github.com/Stability-AI/stable-fast-3d",
      "kind": "official",
      "date": "2026-12-11"
    },
    "meshyApi": {
      "url": "https://docs.meshy.ai/en/api/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "meshyWeb": {
      "url": "https://docs.meshy.ai/en/webapp/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "tripoApi": {
      "url": "https://developers.tripo3d.ai/en/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "tripoWeb": {
      "url": "https://www.tripo3d.ai/product-doc/studio/getting-started/pricing-credits",
      "kind": "official",
      "date": "2026-12-11"
    },
    "runway": {
      "url": "https://runway.com/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "runwayApi": {
      "url": "https://docs.dev.runwayml.com/guides/pricing/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "runwayWatermark": {
      "url": "https://help.runwayml.com/hc/en-us/articles/50404627334547-Free-plan-details",
      "kind": "official",
      "date": "2026-12-11"
    },
    "colabFaq": {
      "url": "https://research.google.com/colaboratory/intl/pt-BR/faq.html",
      "kind": "official",
      "date": "2026-12-11"
    },
    "colabRuntime": {
      "url": "https://research.google.com/colaboratory/local-runtimes.html",
      "kind": "official",
      "date": "2026-12-11"
    },
    "colabPlans": {
      "url": "https://colab.research.google.com/signup",
      "kind": "official",
      "date": "2026-12-11"
    },
    "colabMarketplace": {
      "url": "https://research.google.com/colaboratory/marketplace.html",
      "kind": "official",
      "date": "2026-12-11"
    },
    "lyria": {
      "url": "https://ai.google.dev/gemini-api/docs/models/lyria-3.5",
      "kind": "official",
      "date": "2026-12-11"
    },
    "lyriaClip": {
      "url": "https://ai.google.dev/gemini-api/docs/models/lyria-3.5-clip-preview",
      "kind": "official",
      "date": "2026-12-11"
    },
    "nano3": {
      "url": "https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3",
      "kind": "official",
      "date": "2026-12-11"
    },
    "gptImageGuide": {
      "url": "https://developers.openai.com/api/docs/guides/image-generation",
      "kind": "official",
      "date": "2026-12-11"
    },
    "aaSTT": {
      "url": "https://artificialanalysis.ai/speech-to-text/non-streaming/",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "aaSTTNvidia": {
      "url": "https://artificialanalysis.ai/speech-to-text/models/nvidia",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "meshyPlans": {
      "url": "https://www.meshy.ai/pt-BR/topics/ai-3d-buyers-guide/worth-ai-3d-subscription",
      "kind": "official",
      "date": "2026-12-11"
    },
    "meshyPricing": {
      "url": "https://www.meshy.ai/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "sunoV6": {
      "url": "https://help.suno.com/en/articles/13924801",
      "kind": "official",
      "date": "2026-12-11"
    },
    "sunoPricing": {
      "url": "https://suno.com/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "zImage": {
      "url": "https://github.com/Tongyi-MAI/Z-Image",
      "kind": "official",
      "date": "2026-12-11"
    },
    "qwenImage": {
      "url": "https://github.com/vllm-project/recipes/blob/main/Qwen/Qwen-Image.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "qwenImageCard": {
      "url": "https://huggingface.co/Qwen/Qwen-Image",
      "kind": "official",
      "date": "2026-12-11"
    },
    "openaiRealtime": {
      "url": "https://developers.openai.com/api/docs/models/gpt-realtime-2.1",
      "kind": "official",
      "date": "2026-12-11"
    },
    "qwenAudioLang": {
      "url": "https://www.alibabacloud.com/help/en/model-studio/tts-model/",
      "kind": "official",
      "date": "2026-12-11"
    },
    "chatterbox": {
      "url": "https://github.com/resemble-ai/chatterbox",
      "kind": "official",
      "date": "2026-12-11"
    },
    "f5TTS": {
      "url": "https://github.com/SWivid/F5-TTS/blob/main/src/f5_tts/infer/SHARED.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "hyVideo15": {
      "url": "https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5",
      "kind": "official",
      "date": "2026-12-11"
    },
    "hyVideo": {
      "url": "https://github.com/Tencent-Hunyuan/HunyuanVideo",
      "kind": "official",
      "date": "2026-12-11"
    },
    "cogVideo": {
      "url": "https://github.com/zai-org/CogVideo",
      "kind": "official",
      "date": "2026-12-11"
    },
    "cogDiffusers": {
      "url": "https://github.com/huggingface/diffusers/blob/main/docs/source/en/training/cogvideox.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "musicGen": {
      "url": "https://github.com/facebookresearch/audiocraft/blob/main/docs/MUSICGEN.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "musicGenCard": {
      "url": "https://github.com/facebookresearch/audiocraft/blob/main/model_cards/MUSICGEN_MODEL_CARD.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "stableAudioOpen": {
      "url": "https://huggingface.co/stabilityai/stable-audio-open-1.0",
      "kind": "official",
      "date": "2026-12-11"
    },
    "sdxl": {
      "url": "https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0",
      "kind": "official",
      "date": "2026-12-11"
    },
    "sdxlTurbo": {
      "url": "https://huggingface.co/stabilityai/sdxl-turbo",
      "kind": "official",
      "date": "2026-12-11"
    },
    "flux1Schnell": {
      "url": "https://huggingface.co/black-forest-labs/FLUX.1-schnell",
      "kind": "official",
      "date": "2026-12-11"
    },
    "trellis2Readme": {
      "url": "https://github.com/microsoft/TRELLIS.2",
      "kind": "official",
      "date": "2026-12-11"
    },
    "spar3d": {
      "url": "https://github.com/Stability-AI/stable-point-aware-3d",
      "kind": "official",
      "date": "2026-12-11"
    },
    "spar3dCard": {
      "url": "https://huggingface.co/stabilityai/stable-point-aware-3d",
      "kind": "official",
      "date": "2026-12-11"
    },
    "tripoSG": {
      "url": "https://github.com/VAST-AI-Research/TripoSG",
      "kind": "official",
      "date": "2026-12-11"
    },
    "tripoSGCard": {
      "url": "https://huggingface.co/VAST-AI/TripoSG",
      "kind": "official",
      "date": "2026-12-11"
    },
    "instantMesh": {
      "url": "https://github.com/TencentARC/InstantMesh",
      "kind": "official",
      "date": "2026-12-11"
    },
    "meshModels": {
      "url": "https://docs.meshy.ai/en/api/models",
      "kind": "official",
      "date": "2026-12-11"
    },
    "meshPlanCurrent": {
      "url": "https://www.meshy.ai/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "meshPriceCurrent": {
      "url": "https://docs.meshy.ai/pt-BR/api/pricing",
      "kind": "official",
      "date": "2026-12-11"
    },
    "whisperTokenizer": {
      "url": "https://github.com/openai/whisper/blob/main/whisper/tokenizer.py",
      "kind": "official",
      "date": "2026-12-11"
    },
    "chatterboxCode": {
      "url": "https://github.com/resemble-ai/chatterbox/blob/master/src/chatterbox/mtl_tts.py",
      "kind": "official",
      "date": "2026-12-11"
    },
    "chatterboxReadme": {
      "url": "https://github.com/resemble-ai/chatterbox",
      "kind": "official",
      "date": "2026-12-11"
    },
    "musicgenDocs": {
      "url": "https://github.com/facebookresearch/audiocraft/blob/main/docs/MUSICGEN.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "musicgenCard": {
      "url": "https://github.com/facebookresearch/audiocraft/blob/main/model_cards/MUSICGEN_MODEL_CARD.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "musicgenStyle": {
      "url": "https://github.com/facebookresearch/audiocraft/blob/main/docs/MUSICGEN_STYLE.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "audiogenDocs": {
      "url": "https://github.com/facebookresearch/audiocraft/blob/main/docs/AUDIOGEN.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "mochi": {
      "url": "https://github.com/genmoai/mochi",
      "kind": "official",
      "date": "2026-12-11"
    },
    "flux1Dev": {
      "url": "https://huggingface.co/black-forest-labs/FLUX.1-dev",
      "kind": "official",
      "date": "2026-12-11"
    },
    "sd35Medium": {
      "url": "https://huggingface.co/stabilityai/stable-diffusion-3.5-medium",
      "kind": "official",
      "date": "2026-12-11"
    },
    "ltxLegacy": {
      "url": "https://github.com/Lightricks/LTX-Video",
      "kind": "official",
      "date": "2026-12-11"
    },
    "tripoSplat": {
      "url": "https://github.com/VAST-AI-Research/TripoSplat",
      "kind": "official",
      "date": "2026-12-11"
    },
    "hunyuanPaint": {
      "url": "https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/hy3dpaint/README.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "wan21": {
      "url": "https://github.com/Wan-Video/Wan2.1",
      "kind": "official",
      "date": "2026-12-11"
    },
    "wanDiffusers": {
      "url": "https://huggingface.co/docs/diffusers/api/pipelines/wan",
      "kind": "official",
      "date": "2026-12-11"
    },
    "demucs": {
      "url": "https://github.com/facebookresearch/demucs",
      "kind": "official",
      "date": "2026-12-11"
    },
    "aceInference": {
      "url": "https://github.com/ACE-Music/ACE-Step-1.5/blob/main/docs/en/INFERENCE.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "aceInstall": {
      "url": "https://github.com/ACE-Music/ACE-Step-1.5/blob/main/docs/en/INSTALL.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "fluxDiffusers": {
      "url": "https://huggingface.co/docs/diffusers/api/pipelines/flux",
      "kind": "official",
      "date": "2026-12-11"
    },
    "zDiffusers": {
      "url": "https://huggingface.co/docs/diffusers/api/pipelines/z_image",
      "kind": "official",
      "date": "2026-12-11"
    },
    "stableAudioDiffusers": {
      "url": "https://huggingface.co/docs/diffusers/api/pipelines/stable_audio",
      "kind": "official",
      "date": "2026-12-11"
    },
    "rapidata3dLive": {
      "url": "https://www.benchmark.ai/image-to-3d",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "rapidata3dSnapshot": {
      "url": "https://huggingface.co/datasets/Rapidata/image-to-3d-single-object-human-feedback-benchmark/blob/main/README.md",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "spar3dPaper": {
      "url": "https://arxiv.org/html/2501.04689v1",
      "kind": "vendor",
      "date": "2026-12-11"
    },
    "trellis2Paper": {
      "url": "https://arxiv.org/html/2512.14692v1",
      "kind": "vendor",
      "date": "2026-12-11"
    },
    "plant3dStudy": {
      "url": "https://link.springer.com/article/10.1186/s13007-025-01482-6",
      "kind": "independent",
      "date": "2026-12-11"
    },
    "pixal3d": {
      "url": "https://github.com/TencentARC/Pixal3D",
      "kind": "official",
      "date": "2026-12-11"
    },
    "pixal3dCard": {
      "url": "https://huggingface.co/TencentARC/Pixal3D",
      "kind": "official",
      "date": "2026-12-11"
    },
    "step1x3d": {
      "url": "https://github.com/stepfun-ai/Step1X-3D",
      "kind": "official",
      "date": "2026-12-11"
    },
    "direct3ds2": {
      "url": "https://github.com/DreamTechAI/Direct3D-S2",
      "kind": "official",
      "date": "2026-12-11"
    },
    "direct3dv3": {
      "url": "https://github.com/DreamTechAI/Direct3D-V3",
      "kind": "official",
      "date": "2026-12-11"
    },
    "sam3d": {
      "url": "https://github.com/facebookresearch/sam-3d-objects",
      "kind": "official",
      "date": "2026-12-11"
    },
    "sam3dSetup": {
      "url": "https://github.com/facebookresearch/sam-3d-objects/blob/main/doc/setup.md",
      "kind": "official",
      "date": "2026-12-11"
    },
    "sam3dCard": {
      "url": "https://huggingface.co/facebook/sam-3d-objects",
      "kind": "official",
      "date": "2026-12-11"
    },
    "hi3dgen": {
      "url": "https://github.com/bytedance/Hi3DGen",
      "kind": "official",
      "date": "2026-12-11"
    },
    "crmCard": {
      "url": "https://huggingface.co/Zhengyi/CRM",
      "kind": "official",
      "date": "2026-12-11"
    },
    "crmRepo": {
      "url": "https://github.com/thu-ml/CRM",
      "kind": "official",
      "date": "2026-12-11"
    },
    "shapE": {
      "url": "https://github.com/openai/shap-e",
      "kind": "official",
      "date": "2026-12-11"
    },
    "lgm": {
      "url": "https://github.com/3DTopia/LGM",
      "kind": "official",
      "date": "2026-12-11"
    },
    "ln3diff": {
      "url": "https://github.com/NIRVANALAN/LN3Diff",
      "kind": "official",
      "date": "2026-12-11"
    },
    "voxtral31": {
      "url": "https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family/",
      "kind": "official",
      "date": "2026-12-31"
    },
    "seed3d3": {
      "url": "https://seed.bytedance.com/en/blog/introducing-seed3d-3-0-finer-detail-more-control",
      "kind": "official",
      "date": "2026-12-31"
    },
    "lyria4Card": {
      "url": "https://deepmind.google/models/model-cards/lyria-4/",
      "kind": "official",
      "date": "2026-12-31"
    },
    "lyria4Demo": {
      "url": "https://deepmind.google/models/lyria/",
      "kind": "official",
      "date": "2026-12-31"
    },
    "flux31Video": {
      "url": "https://bfl.ai/blog/flux-3-1-video",
      "kind": "official",
      "date": "2026-12-31"
    },
    "bflDec31": {
      "url": "https://bfl.ai/pricing?category=flux+3+video",
      "kind": "official",
      "date": "2026-12-31"
    },
    "qwenDec31Models": {
      "url": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
      "kind": "official",
      "date": "2026-12-31"
    },
    "qwenDec31Price": {
      "url": "https://www.alibabacloud.com/help/en/model-studio/model-pricing/",
      "kind": "official",
      "date": "2026-12-31"
    },
    "live12": {
      "url": "https://developers.openai.com/api/docs/models/gpt-live-1.2",
      "kind": "official",
      "date": "2026-12-31"
    },
    "live12Price": {
      "url": "https://developers.openai.com/api/docs/pricing",
      "kind": "official",
      "date": "2026-12-31"
    },
    "magi2Card": {
      "url": "https://huggingface.co/sand-ai/MAGI-2",
      "kind": "official",
      "date": "2026-12-31"
    },
    "magi2License": {
      "url": "https://huggingface.co/sand-ai/MAGI-2/blob/main/LICENSE",
      "kind": "official",
      "date": "2026-12-31"
    },
    "hyWorld3": {
      "url": "https://3d-models.hunyuan.tencent.com/world/world3_0/v1/embed.html?lang=en",
      "kind": "official",
      "date": "2026-12-31"
    },
    "hyWorld3Paper": {
      "url": "https://arxiv.org/abs/2612.34622",
      "kind": "official",
      "date": "2026-12-31"
    },
    "zonosSmall": {
      "url": "https://huggingface.co/Zyphra/ZONOS3-Small",
      "kind": "official",
      "date": "2026-12-31"
    },
    "zonosMini": {
      "url": "https://huggingface.co/Zyphra/ZONOS3-Mini",
      "kind": "official",
      "date": "2026-12-31"
    },
    "zonosMiniDocs": {
      "url": "https://huggingface.co/docs/transformers/main/model_doc/zonos3_mini",
      "kind": "official",
      "date": "2026-12-31"
    },
    "voxtral31Card0": {
      "url": "https://docs.mistral.ai/models/voxtral-mini-transcribe-3-1",
      "kind": "official",
      "date": "2026-12-31"
    },
    "voxtral31Card1": {
      "url": "https://docs.mistral.ai/models/voxtral-mini-transcribe-realtime-3-1",
      "kind": "official",
      "date": "2026-12-31"
    },
    "voxtral31Card2": {
      "url": "https://docs.mistral.ai/models/voxtral-small-transcribe-3-1",
      "kind": "official",
      "date": "2026-12-31"
    },
    "voxtral31Card3": {
      "url": "https://docs.mistral.ai/models/voxtral-mini-tts-3-1",
      "kind": "official",
      "date": "2026-12-31"
    },
    "tripo35Spec31": {
      "url": "https://developers.tripo3d.ai/en/models/v3-5",
      "kind": "official",
      "date": "2026-12-31"
    },
    "tripoPrice31": {
      "url": "https://developers.tripo3d.ai/en/pricing",
      "kind": "official",
      "date": "2026-12-31"
    },
    "tripoHDocs31": {
      "url": "https://developers.tripo3d.ai/en/docs/generation-text-to-model/standard",
      "kind": "official",
      "date": "2026-12-31"
    },
    "tripoChanges31": {
      "url": "https://developers.tripo3d.ai/en/docs/changelog",
      "kind": "official",
      "date": "2026-12-31"
    },
    "hy36Spec31": {
      "url": "https://cloud.tencent.com/act/pro/hy3d-3.6",
      "kind": "official",
      "date": "2026-12-31"
    },
    "hy36Krea31": {
      "url": "https://www.krea.ai/docs/api-reference/3d/hunyuan3d-36",
      "kind": "official",
      "date": "2026-12-31"
    },
    "rodin25Spec31": {
      "url": "https://docs.hyper3d.ai/en/api-specification/rodin-gen2-5",
      "kind": "official",
      "date": "2026-12-31"
    },
    "meshV2Models31": {
      "url": "https://docs.meshy.ai/en/api/v2/models",
      "kind": "official",
      "date": "2026-12-31"
    },
    "meshV2Image31": {
      "url": "https://docs.meshy.ai/en/api/v2/image-to-3d",
      "kind": "official",
      "date": "2026-12-31"
    },
    "meshV2Migration31": {
      "url": "https://docs.meshy.ai/en/api/migrate-to-v2",
      "kind": "official",
      "date": "2026-12-31"
    },
    "meshPrice31": {
      "url": "https://docs.meshy.ai/en/api/pricing",
      "kind": "official",
      "date": "2026-12-31"
    },
    "meshWeb31": {
      "url": "https://docs.meshy.ai/en/webapp/pricing",
      "kind": "official",
      "date": "2026-12-31"
    }
  },
  "models": [
    {
      "id": "gpt-image-2-6-sunburst",
      "name": "GPT Image 2.6 Sunburst",
      "provider": "OpenAI",
      "category": "image",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1024×1024",
        "1536×1024",
        "1024×1536",
        "2K",
        "4K (até 3840 px na aresta)",
        "custom"
      ],
      "formats": [
        "PNG",
        "JPEG",
        "WebP",
        "SVG",
        "GIF"
      ],
      "capabilities": [
        "text-to-image",
        "image-to-image",
        "edição",
        "edição guiada por markup",
        "SVG",
        "GIF"
      ],
      "prices": [
        {
          "amount": 210.72,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "max",
          "surface": "Referência AA"
        },
        {
          "amount": 5,
          "unit": "USD/1M tokens texto entrada",
          "source": "openaiImage",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 1.25,
          "unit": "USD/1M tokens texto cache",
          "source": "openaiImage",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 8,
          "unit": "USD/1M tokens imagem entrada",
          "source": "openaiImage",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 2,
          "unit": "USD/1M tokens imagem cache",
          "source": "openaiImage",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 30,
          "unit": "USD/1M tokens imagem saída",
          "source": "openaiImage",
          "variant": "Standard",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "openaiImage",
        "openaiProvenance",
        "gptImageGuide"
      ],
      "released": "2026-11",
      "notes": "Dimensões múltiplas de 16, proporção de 1:3 a 3:1, aresta máxima 3840 px; quality controla renderização, complexity low/medium/high controla planejamento.",
      "watermarkPolicy": "openai-image",
      "apiId": "gpt-image-2.6-sunburst",
      "qualityModes": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max",
        "auto"
      ]
    },
    {
      "id": "gpt-image-2-6-flare",
      "name": "GPT Image 2.6 Flare",
      "provider": "OpenAI",
      "category": "image",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1024×1024",
        "1536×1024",
        "1024×1536",
        "2K",
        "4K (até 3840 px na aresta)",
        "custom"
      ],
      "formats": [
        "PNG",
        "JPEG",
        "WebP",
        "SVG",
        "GIF"
      ],
      "capabilities": [
        "text-to-image",
        "image-to-image",
        "edição",
        "edição guiada por markup",
        "SVG",
        "GIF"
      ],
      "prices": [
        {
          "amount": 210.72,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "max",
          "surface": "Referência AA"
        },
        {
          "amount": 5,
          "unit": "USD/1M tokens texto entrada",
          "source": "openaiFlare",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 1.25,
          "unit": "USD/1M tokens texto cache",
          "source": "openaiFlare",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 8,
          "unit": "USD/1M tokens imagem entrada",
          "source": "openaiFlare",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 2,
          "unit": "USD/1M tokens imagem cache",
          "source": "openaiFlare",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 30,
          "unit": "USD/1M tokens imagem saída",
          "source": "openaiFlare",
          "variant": "Standard",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "openaiFlare",
        "openaiProvenance",
        "gptImageGuide"
      ],
      "released": "2026-11",
      "notes": "Dimensões múltiplas de 16, proporção de 1:3 a 3:1, aresta máxima 3840 px; quality controla renderização, complexity low/medium/high controla planejamento.",
      "watermarkPolicy": "openai-image",
      "apiId": "gpt-image-2.6-flare",
      "qualityModes": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max",
        "auto"
      ]
    },
    {
      "id": "gpt-image-2-5-sunburst",
      "name": "GPT Image 2.5 Sunburst",
      "provider": "OpenAI",
      "category": "image",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1024×1024",
        "1536×1024",
        "1024×1536",
        "2K",
        "4K (até 3840 px na aresta)",
        "custom"
      ],
      "formats": [
        "PNG",
        "JPEG",
        "WebP"
      ],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 210.72,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "max",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "gptImageGuide",
        "openaiProvenance"
      ],
      "released": "2026-09",
      "apiId": "gpt-image-2.5-sunburst",
      "qualityModes": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max",
        "auto"
      ],
      "notes": "Dimensões múltiplas de 16, proporção de 1:3 a 3:1, aresta máxima 3840 px; quality controla renderização.",
      "watermarkPolicy": "openai-image"
    },
    {
      "id": "gpt-image-2-5-flare",
      "name": "GPT Image 2.5 Flare",
      "provider": "OpenAI",
      "category": "image",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1024×1024",
        "1536×1024",
        "1024×1536",
        "2K",
        "4K (até 3840 px na aresta)",
        "custom"
      ],
      "formats": [
        "PNG",
        "JPEG",
        "WebP"
      ],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 210.72,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "max",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "gptImageGuide",
        "openaiProvenance"
      ],
      "released": "2026-09",
      "apiId": "gpt-image-2.5-flare",
      "qualityModes": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max",
        "auto"
      ],
      "notes": "Dimensões múltiplas de 16, proporção de 1:3 a 3:1, aresta máxima 3840 px; quality controla renderização.",
      "watermarkPolicy": "openai-image"
    },
    {
      "id": "nano-banana-3",
      "name": "Nano Banana 3",
      "provider": "Google",
      "category": "image",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1K",
        "2K",
        "4K",
        "8K",
        "custom 512–2048"
      ],
      "formats": [
        "RGBA",
        "SVG"
      ],
      "capabilities": [
        "text-to-image",
        "image-to-image",
        "edição",
        "upscale",
        "máscara",
        "decomposição em camadas",
        "SVG editável"
      ],
      "prices": [
        {
          "amount": 33.6,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "googlePrice",
        "googleWatermark",
        "nano3"
      ],
      "released": "2026-12",
      "watermarkPolicy": "google-visual",
      "apiId": "gemini-nano-banana-3",
      "notes": "1K padrão; 8K ~67 MP; dimensões customizadas ~512×512 a 2048×2048, proporções 1:8–8:1; contexto 131072 e saída 65536; apenas endpoint global no lançamento."
    },
    {
      "id": "mai-image-2-7",
      "name": "MAI-Image-2.7",
      "provider": "Microsoft",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 34.82,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-11"
    },
    {
      "id": "gpt-image-2",
      "name": "GPT Image 2",
      "provider": "OpenAI",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 211,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "high",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-04"
    },
    {
      "id": "flux-3-1-fast",
      "name": "FLUX 3.1 Image Fast",
      "provider": "Black Forest Labs",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 0.015,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "1K (base)",
          "surface": "API"
        },
        {
          "amount": 0.024,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "1.5K (base)",
          "surface": "API"
        },
        {
          "amount": 0.04,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "2K (base)",
          "surface": "API"
        },
        {
          "amount": 0.066,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "2.5K (base)",
          "surface": "API"
        },
        {
          "amount": 0.089,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "3.5K (base)",
          "surface": "API"
        },
        {
          "amount": 0.11,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "4K (base)",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "bflDec31"
      ],
      "released": "2026-12",
      "notes": "undefined Coleta 31/12: tarifa-base por resolução; 25% off até 31/12, não pressupor desconto em janeiro. Referências incluídas nos limites do endpoint.",
      "technicalFacts": [
        {
          "key": "discountPercent",
          "value": 25,
          "unit": "%",
          "source": "bflDec31",
          "scope": "até 31/12/2026",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "flux-3-1-quality",
      "name": "FLUX 3.1 Image Quality",
      "provider": "Black Forest Labs",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 0.03,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "1K (base)",
          "surface": "API"
        },
        {
          "amount": 0.042,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "1.5K (base)",
          "surface": "API"
        },
        {
          "amount": 0.06,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "2K (base)",
          "surface": "API"
        },
        {
          "amount": 0.13,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "2.5K (base)",
          "surface": "API"
        },
        {
          "amount": 0.203,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "3.5K (base)",
          "surface": "API"
        },
        {
          "amount": 0.28,
          "unit": "USD/imagem",
          "source": "bflDec31",
          "variant": "4K (base)",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "bflDec31"
      ],
      "released": "2026-12",
      "notes": "undefined Coleta 31/12: tarifa-base por resolução; 25% off até 31/12, não pressupor desconto em janeiro. Referências incluídas nos limites do endpoint.",
      "technicalFacts": [
        {
          "key": "discountPercent",
          "value": 25,
          "unit": "%",
          "source": "bflDec31",
          "scope": "até 31/12/2026",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "kling-image-4",
      "name": "Kling Image 4.0",
      "provider": "KlingAI",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 63,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-11"
    },
    {
      "id": "gemini-nano-banana-2-1",
      "name": "Nano Banana 2.1",
      "provider": "Google",
      "category": "image",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1K",
        "2K",
        "4K"
      ],
      "formats": [],
      "capabilities": [
        "text-to-image",
        "image-to-image",
        "edição"
      ],
      "prices": [
        {
          "amount": 33.6,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        },
        {
          "amount": 0.0336,
          "unit": "USD/imagem",
          "source": "googlePrice",
          "variant": "1K, saída aproximada",
          "surface": "API"
        },
        {
          "amount": 30,
          "unit": "USD/1M tokens de imagem saída",
          "source": "googlePrice",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 1.5,
          "unit": "USD/1M tokens entrada",
          "source": "googlePrice",
          "variant": "Standard",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "googlePrice",
        "googleWatermark"
      ],
      "released": "2026-10",
      "watermarkPolicy": "google-visual"
    },
    {
      "id": "mai-image-2-6",
      "name": "MAI-Image-2.6",
      "provider": "Microsoft",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 38.91,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-08"
    },
    {
      "id": "grok-imagine-image-2-0",
      "name": "Grok Imagine Image 2.0",
      "provider": "xAI",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 60,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-08"
    },
    {
      "id": "mai-image-2-7-flash",
      "name": "MAI-Image-2.7 Flash",
      "provider": "Microsoft",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 10.24,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-11"
    },
    {
      "id": "canva-craft",
      "name": "Canva Craft",
      "provider": "Canva",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 30,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-10"
    },
    {
      "id": "nano-banana-2",
      "name": "Nano Banana 2",
      "provider": "Google",
      "category": "image",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "0.5K",
        "1K",
        "2K",
        "4K"
      ],
      "formats": [],
      "capabilities": [
        "text-to-image",
        "image-to-image",
        "edição"
      ],
      "prices": [
        {
          "amount": 67,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        },
        {
          "amount": 0.045,
          "unit": "USD/imagem",
          "source": "googlePrice",
          "variant": "0.5K saída aproximada",
          "surface": "API"
        },
        {
          "amount": 0.067,
          "unit": "USD/imagem",
          "source": "googlePrice",
          "variant": "1K saída aproximada",
          "surface": "API"
        },
        {
          "amount": 0.101,
          "unit": "USD/imagem",
          "source": "googlePrice",
          "variant": "2K saída aproximada",
          "surface": "API"
        },
        {
          "amount": 0.151,
          "unit": "USD/imagem",
          "source": "googlePrice",
          "variant": "4K saída aproximada",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "googlePrice",
        "googleWatermark"
      ],
      "released": "2026-02",
      "watermarkPolicy": "google-visual"
    },
    {
      "id": "seedream-5-5",
      "name": "Seedream 5.5",
      "provider": "ByteDance",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 20,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-11"
    },
    {
      "id": "muse-image",
      "name": "Muse Image",
      "provider": "Meta",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 10,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-07"
    },
    {
      "id": "mai-image-2-6-flash",
      "name": "MAI-Image-2.6 Flash",
      "provider": "Microsoft",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 19.46,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-09"
    },
    {
      "id": "mai-image-2-5",
      "name": "MAI-Image-2.5",
      "provider": "Microsoft",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 48.13,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-06"
    },
    {
      "id": "nano-banana-pro",
      "name": "Nano Banana Pro",
      "provider": "Google",
      "category": "image",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image",
        "image-to-image",
        "edição"
      ],
      "prices": [
        {
          "amount": 134,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "googlePrice",
        "googleWatermark"
      ],
      "released": "2025-11",
      "watermarkPolicy": "google-visual"
    },
    {
      "id": "flux-3-image",
      "name": "FLUX 3 Image",
      "provider": "Black Forest Labs",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 48,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-10"
    },
    {
      "id": "mai-image-2-5-pro",
      "name": "MAI-Image-2.5 Pro",
      "provider": "Microsoft",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 108.54,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-07"
    },
    {
      "id": "nano-banana-2-lite",
      "name": "Nano Banana 2 Lite",
      "provider": "Google",
      "category": "image",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1K"
      ],
      "formats": [],
      "capabilities": [
        "text-to-image",
        "image-to-image",
        "edição"
      ],
      "prices": [
        {
          "amount": 33.6,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        },
        {
          "amount": 0.0336,
          "unit": "USD/imagem",
          "source": "googlePrice",
          "variant": "1K saída aproximada",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage",
        "googlePrice",
        "googleWatermark"
      ],
      "released": "2026-06",
      "watermarkPolicy": "google-visual"
    },
    {
      "id": "seedream-5-pro",
      "name": "Seedream 5.0 Pro",
      "provider": "ByteDance",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 90,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-07"
    },
    {
      "id": "ming-image-0-2-design",
      "name": "Ming-Image-0.2-Design",
      "provider": "InclusionAI",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-11",
      "notes": " Requisitos de execução não verificados; não presumir compatibilidade Colab."
    },
    {
      "id": "qwen-image-3-pro",
      "name": "Qwen-Image-3.0-Pro",
      "provider": "Alibaba",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 40,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-07"
    },
    {
      "id": "qwen-image-3",
      "name": "Qwen-Image-3.0",
      "provider": "Alibaba",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 30,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-07"
    },
    {
      "id": "minimax-h3-image-highspeed",
      "name": "H3-Image Highspeed",
      "provider": "MiniMax",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 35.29,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-11"
    },
    {
      "id": "minimax-h3-image",
      "name": "H3-Image",
      "provider": "MiniMax",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 21.79,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-11"
    },
    {
      "id": "qwen-image-2-1-pro",
      "name": "Qwen-Image-2.1-Pro",
      "provider": "Alibaba",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 35.33,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-10"
    },
    {
      "id": "grok-imagine-quality",
      "name": "Grok Imagine Image Quality",
      "provider": "xAI",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 50,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-05"
    },
    {
      "id": "qwen-image-2-1",
      "name": "Qwen-Image-2.1",
      "provider": "Alibaba",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-09"
    },
    {
      "id": "flux-3-klein",
      "name": "FLUX 3 Image Klein",
      "provider": "Black Forest Labs",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 9,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-10"
    },
    {
      "id": "mai-image-2-5-flash",
      "name": "MAI-Image-2.5 Flash",
      "provider": "Microsoft",
      "category": "image",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [
        {
          "amount": 19.97,
          "unit": "USD/1000 imagens",
          "source": "aaImage",
          "variant": "Configuração Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaImage"
      ],
      "released": "2026-06"
    },
    {
      "id": "flux-2-klein-4b",
      "name": "FLUX.2 Klein 4B",
      "provider": "Black Forest Labs",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image",
        "image-to-image"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 8,
          "source": "flux2",
          "quality": "~8 GB, checkpoint distilled",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "Diffusers / FLUX repo",
          "notes": "Arquitetura e dtype devem ser compatíveis com GPU; não teste Colab."
        }
      ],
      "sourceIds": [
        "flux2"
      ],
      "parametersBillions": 4,
      "notes": "~8 GB, checkpoint distilled"
    },
    {
      "id": "flux-2-klein-9b",
      "name": "FLUX.2 Klein 9B",
      "provider": "Black Forest Labs",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "FLUX Non-Commercial License",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image",
        "image-to-image"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 13,
          "source": "flux2",
          "quality": "~13 GB recomendado; licença não comercial",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "Diffusers / FLUX repo",
          "notes": "Arquitetura e dtype devem ser compatíveis com GPU; não teste Colab."
        }
      ],
      "sourceIds": [
        "flux2"
      ],
      "parametersBillions": 9,
      "notes": "~13 GB recomendado; licença não comercial"
    },
    {
      "id": "flux-2-klein-base-4b",
      "name": "FLUX.2 Klein Base 4B",
      "provider": "Black Forest Labs",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image",
        "image-to-image"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "flux2"
      ],
      "parametersBillions": 4,
      "notes": "Base, mais passos que distilled Requisitos de execução não verificados; não presumir compatibilidade Colab."
    },
    {
      "id": "flux-2-klein-base-9b",
      "name": "FLUX.2 Klein Base 9B",
      "provider": "Black Forest Labs",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "FLUX Non-Commercial License",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image",
        "image-to-image"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "flux2"
      ],
      "parametersBillions": 9,
      "notes": "Base, mais passos Requisitos de execução não verificados; não presumir compatibilidade Colab."
    },
    {
      "id": "agnes-video-3-preview",
      "name": "Agnes Video 3.0 Preview",
      "provider": "Sapiens AI",
      "category": "video",
      "status": "preview",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [
        {
          "amount": 4.8,
          "unit": "USD/min vídeo",
          "source": "aaVideo",
          "variant": "Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaVideo"
      ],
      "released": null,
      "notes": null
    },
    {
      "id": "utopai-x",
      "name": "Utopai X",
      "provider": "Utopai",
      "category": "video",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaVideo"
      ],
      "released": "2026-09",
      "notes": null
    },
    {
      "id": "wan-3-0",
      "name": "Wan 3.0",
      "provider": "Alibaba",
      "category": "video",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [
        {
          "amount": 12,
          "unit": "USD/min vídeo",
          "source": "aaVideo",
          "variant": "Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaVideo"
      ],
      "released": "2026-08",
      "notes": null
    },
    {
      "id": "minimax-h3",
      "name": "MiniMax H3",
      "provider": "MiniMax",
      "category": "video",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "768p"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [
        {
          "amount": 4.8,
          "unit": "USD/min vídeo",
          "source": "aaVideo",
          "variant": "Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaVideo"
      ],
      "released": "2026-07",
      "notes": null
    },
    {
      "id": "hyperflow-h3",
      "name": "Hyperflow H3",
      "provider": "Video Rebirth",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaVideo"
      ],
      "released": "2026-09",
      "notes": " Requisitos de execução não verificados; não presumir compatibilidade Colab."
    },
    {
      "id": "seedance-2-5",
      "name": "Dreamina Seedance 2.5",
      "provider": "ByteDance",
      "category": "video",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video"
      ],
      "prices": [
        {
          "amount": 34.12,
          "unit": "USD/min vídeo",
          "source": "aaVideo",
          "variant": "Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaVideo"
      ],
      "released": "2026-07",
      "notes": null
    },
    {
      "id": "magi-2",
      "name": "MAGI-2",
      "provider": "Sand.ai",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": "MAGI Model Community License v1.0 (não comercial; autorização escrita para uso comercial)",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "540p",
        "720p"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video",
        "reference-to-video",
        "audio sincronizado"
      ],
      "prices": [
        {
          "amount": 4.8,
          "unit": "USD/min vídeo",
          "source": "aaVideo",
          "variant": "Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [
        {
          "vramGb": 240,
          "source": "magi2Card",
          "quality": "540p/720p, BF16, 16 passos",
          "evidence": "vendor",
          "precision": "BF16",
          "speed": null,
          "runtime": "torchrun 8 GPUs",
          "gpuCount": 8,
          "notes": "8 × ~240 GB, pico ~195 GB/GPU; multi-GPU FP8/NVFP4/offload 80 GB+ via vLLM-Omni. Não receita Colab."
        }
      ],
      "sourceIds": [
        "aaVideo",
        "magi2Card",
        "magi2License"
      ],
      "released": "2026-11",
      "notes": " Requisitos de execução não verificados; não presumir compatibilidade Colab. Pesos publicados em dezembro, 482B/27B ativos; 965 GB BF16 transformer, componentes externos; 25/12,5 fps, áudio estéreo 44,1 kHz. Uso comercial inclusive avaliação interna empresarial exige autorização escrita. Preço AA antigo é histórico.",
      "parametersBillions": 482,
      "technicalFacts": [
        {
          "key": "activeParameters",
          "value": 27,
          "unit": "B",
          "source": "magi2Card",
          "scope": "por token",
          "evidence": "vendor"
        },
        {
          "key": "transformerDisk",
          "value": 965,
          "unit": "GB",
          "source": "magi2Card",
          "scope": "BF16",
          "evidence": "vendor"
        },
        {
          "key": "gpuCount",
          "value": 8,
          "unit": "GPUs",
          "source": "magi2Card",
          "scope": "receita BF16",
          "evidence": "vendor"
        },
        {
          "key": "peakGpuMemory",
          "value": 195,
          "unit": "GB",
          "source": "magi2Card",
          "scope": "por GPU",
          "evidence": "vendor"
        },
        {
          "key": "denoisingSteps",
          "value": 16,
          "unit": "passos",
          "source": "magi2Card",
          "scope": "sem CFG",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "flux-3-max-video",
      "name": "FLUX 3 Max (video Arena)",
      "provider": "Fal",
      "category": "video",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [
        {
          "amount": 8.7,
          "unit": "USD/min vídeo",
          "source": "aaVideo",
          "variant": "Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaVideo"
      ],
      "released": "2026-10",
      "notes": "Nome da avaliação AA; não equiparar a checkpoint FLUX de imagem."
    },
    {
      "id": "gemini-omni-1-2-flash",
      "name": "Gemini Omni Flash 1.2",
      "provider": "Google",
      "category": "video",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video",
        "edição",
        "extensão (assinatura elegível)",
        "áudio"
      ],
      "prices": [
        {
          "amount": 6.26,
          "unit": "USD/min vídeo",
          "source": "aaVideo",
          "variant": "Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaVideo",
        "googleFlow"
      ],
      "released": "2026-11",
      "notes": null,
      "watermarkPolicy": "google-visual",
      "duration": "3–10 s no Flow sem assinatura; extensão/upscale conforme plano"
    },
    {
      "id": "heygen-video-1",
      "name": "HeyGen Video 1",
      "provider": "HeyGen",
      "category": "video",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [
        {
          "amount": 2.4,
          "unit": "USD/min vídeo",
          "source": "aaVideo",
          "variant": "Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaVideo"
      ],
      "released": "2026-10",
      "notes": null
    },
    {
      "id": "veo-3-1",
      "name": "Veo 3.1",
      "provider": "Google",
      "category": "video",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "720p",
        "1080p",
        "4K"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video",
        "áudio"
      ],
      "prices": [
        {
          "amount": 0.4,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "720p/1080p áudio",
          "surface": "API"
        },
        {
          "amount": 0.6,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "4K áudio",
          "surface": "API"
        },
        {
          "amount": 0.2,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "720p/1080p sem áudio",
          "surface": "API"
        },
        {
          "amount": 0.4,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "4K sem áudio",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "googlePrice",
        "googleFlow",
        "googleWatermark"
      ],
      "duration": "4, 6 ou 8 s (conforme modo)",
      "watermarkPolicy": "google-visual",
      "notes": "Fast/Quality retirados do Flow em 05/12/2026; tarifa API não implica acesso Flow."
    },
    {
      "id": "veo-3-1-fast",
      "name": "Veo 3.1 Fast",
      "provider": "Google",
      "category": "video",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "720p",
        "1080p",
        "4K"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video",
        "áudio"
      ],
      "prices": [
        {
          "amount": 0.1,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "720p áudio",
          "surface": "API"
        },
        {
          "amount": 0.12,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "1080p áudio",
          "surface": "API"
        },
        {
          "amount": 0.3,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "4K áudio",
          "surface": "API"
        },
        {
          "amount": 0.08,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "720p sem áudio",
          "surface": "API"
        },
        {
          "amount": 0.1,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "1080p sem áudio",
          "surface": "API"
        },
        {
          "amount": 0.25,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "4K sem áudio",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "googlePrice",
        "googleFlow",
        "googleWatermark"
      ],
      "duration": "4, 6 ou 8 s (conforme modo)",
      "watermarkPolicy": "google-visual",
      "notes": "Fast/Quality retirados do Flow em 05/12/2026; tarifa API não implica acesso Flow."
    },
    {
      "id": "veo-3-1-lite",
      "name": "Veo 3.1 Lite",
      "provider": "Google",
      "category": "video",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "720p",
        "1080p"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video",
        "áudio"
      ],
      "prices": [
        {
          "amount": 0.05,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "720p áudio",
          "surface": "API"
        },
        {
          "amount": 0.08,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "1080p áudio",
          "surface": "API"
        },
        {
          "amount": 0.03,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "720p sem áudio",
          "surface": "API"
        },
        {
          "amount": 0.05,
          "unit": "USD/s vídeo",
          "source": "googlePrice",
          "variant": "1080p sem áudio",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "googlePrice",
        "googleFlow",
        "googleWatermark"
      ],
      "duration": "4, 6 ou 8 s (conforme modo)",
      "watermarkPolicy": "google-visual",
      "notes": "Disponível Flow; condições por plano."
    },
    {
      "id": "sora-2",
      "name": "Sora 2",
      "provider": "OpenAI",
      "category": "video",
      "status": "retired",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "áudio"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "sora"
      ],
      "notes": "Produto Sora descontinuado em 26/04/2026; não oferecer como opção atual.",
      "watermarkPolicy": null
    },
    {
      "id": "wan-2-2-ti2v-5b",
      "name": "Wan 2.2 TI2V 5B",
      "provider": "Alibaba",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "720p"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 24,
          "source": "wan22",
          "quality": "720p 1280×704 / 704×1280",
          "evidence": "vendor",
          "precision": "CPU offload / conversão dtype / T5 CPU",
          "speed": null,
          "runtime": "Wan2.2 repo",
          "notes": "Memória mínima de receita; tempo depende de frames/steps/offload."
        }
      ],
      "sourceIds": [
        "wan22"
      ],
      "notes": "GPU NVIDIA, arquitetura compatível; T4 não comprovada.",
      "technicalFacts": [
        {
          "key": "fps",
          "value": 24,
          "unit": "fps",
          "source": "wan22",
          "scope": "720p; TI2V",
          "evidence": "vendor"
        },
        {
          "key": "nativeWidth",
          "value": 1280,
          "unit": "px",
          "source": "wan22",
          "scope": "Paisagem, 720p",
          "evidence": "vendor"
        },
        {
          "key": "nativeHeight",
          "value": 704,
          "unit": "px",
          "source": "wan22",
          "scope": "Paisagem, 720p",
          "evidence": "vendor"
        },
        {
          "key": "offloadRequiredAt24GB",
          "value": true,
          "unit": null,
          "source": "wan22",
          "scope": "Comando oficial com offload e T5 CPU",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "wan-2-2-t2v-a14b",
      "name": "Wan 2.2 T2V A14B",
      "provider": "Alibaba",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "480p",
        "720p"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 80,
          "source": "wan22",
          "quality": "480p / 720p",
          "evidence": "vendor",
          "precision": "Receita single GPU oficial",
          "speed": null,
          "runtime": "Wan2.2 repo",
          "notes": "Memória mínima de receita; tempo depende de frames/steps/offload."
        }
      ],
      "sourceIds": [
        "wan22"
      ],
      "notes": "GPU NVIDIA, arquitetura compatível; T4 não comprovada."
    },
    {
      "id": "wan-2-2-i2v-a14b",
      "name": "Wan 2.2 I2V A14B",
      "provider": "Alibaba",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "480p",
        "720p"
      ],
      "formats": [],
      "capabilities": [
        "image-to-video"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 80,
          "source": "wan22",
          "quality": "480p / 720p",
          "evidence": "vendor",
          "precision": "Receita single GPU oficial",
          "speed": null,
          "runtime": "Wan2.2 repo",
          "notes": "Memória mínima de receita; tempo depende de frames/steps/offload."
        }
      ],
      "sourceIds": [
        "wan22"
      ],
      "notes": "GPU NVIDIA, arquitetura compatível; T4 não comprovada."
    },
    {
      "id": "ltx-2-5-fast",
      "name": "LTX 2.5 Fast",
      "provider": "Lightricks",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "720p",
        "1080p",
        "1440p",
        "4K"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video",
        "áudio"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "ltxDesktop",
          "quality": "720p 20s (2 janelas); 1080p 10s (3 janelas)",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "LTX Desktop / pipeline",
          "notes": "Receita Desktop; 16 GB exige janelas e GPU compatível, não verificação T4."
        },
        {
          "vramGb": 24,
          "source": "ltxDesktop",
          "quality": "4K até 10s em janelas",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "LTX Desktop / pipeline",
          "notes": "Múltiplas janelas; 32 GB recomendado."
        }
      ],
      "sourceIds": [
        "ltx25"
      ],
      "released": "2026-08-11",
      "duration": "2–20 s, conforme memória",
      "notes": "Desktop não é notebook Colab; portabilidade depende da pipeline. Sem tempos medidos."
    },
    {
      "id": "ltx-2-5-pro",
      "name": "LTX 2.5 Pro",
      "provider": "Lightricks",
      "category": "video",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "ltx25"
      ],
      "notes": "API somente segundo LTX Desktop; não confundir com Fast local."
    },
    {
      "id": "runway-gen-4-5",
      "name": "Runway Gen-4.5",
      "provider": "Runway",
      "category": "video",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "runway"
      ],
      "watermarkPolicy": "runway-video",
      "notes": "Plano web e API são cobranças distintas; upscale 4K disponível em planos pagos."
    },
    {
      "id": "runway-gen-4-turbo",
      "name": "Runway Gen-4 Turbo",
      "provider": "Runway",
      "category": "video",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-video"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "runway"
      ],
      "watermarkPolicy": "runway-video",
      "notes": "Plano web e API são cobranças distintas; upscale 4K disponível em planos pagos."
    },
    {
      "id": "qwen-audio-3-1-tts-plus",
      "name": "Qwen Audio 3.1 TTS Plus",
      "provider": "Alibaba",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [
        "zh",
        "en",
        "ja",
        "ko",
        "ru",
        "fr",
        "de",
        "pt",
        "th",
        "id",
        "vi",
        "es",
        "it",
        "ms",
        "fil",
        "ar"
      ],
      "languageCount": 16,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 27.59,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS",
        "qwenAudioLang"
      ],
      "released": "2026-09",
      "languagesPartial": true,
      "notes": "Idiomas documentados para voz clonada; vozes individuais têm conjuntos próprios. Dialetos chineses disponíveis; confirme voice_id."
    },
    {
      "id": "eleven-v4-turbo",
      "name": "Eleven v4 Turbo",
      "provider": "ElevenLabs",
      "category": "speech",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [
        "af",
        "ar",
        "hy",
        "as",
        "ast",
        "az",
        "be",
        "bn",
        "bs",
        "bg",
        "my",
        "yue",
        "ca",
        "ceb",
        "ny",
        "hr",
        "cs",
        "da",
        "nl",
        "en",
        "et",
        "fil",
        "fi",
        "fr",
        "gl",
        "ka",
        "de",
        "el",
        "gu",
        "ha",
        "he",
        "hi",
        "hu",
        "is",
        "id",
        "ga",
        "it",
        "ja",
        "jv",
        "kn",
        "kk",
        "ky",
        "ko",
        "lv",
        "ln",
        "lt",
        "lb",
        "mk",
        "ms",
        "ml",
        "mt",
        "zh",
        "mi",
        "mr",
        "mn",
        "ne",
        "no",
        "oc",
        "or",
        "ps",
        "fa",
        "pl",
        "pt",
        "pa",
        "ro",
        "ru",
        "sr",
        "sd",
        "sk",
        "sl",
        "so",
        "es",
        "sw",
        "sv",
        "tg",
        "ta",
        "te",
        "th",
        "tr",
        "uk",
        "ur",
        "uz",
        "vi",
        "cy",
        "yo"
      ],
      "languageCount": 90,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "clonagem de voz",
        "diálogo"
      ],
      "prices": [
        {
          "amount": 40,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS",
        "elevenModels",
        "elevenLang"
      ],
      "released": "2026-09",
      "languagesPartial": false,
      "latencyMs": 100,
      "maxCharacters": null,
      "notes": "90+ idiomas; latência mediana do fornecedor, não tempo total; consultar lista oficial."
    },
    {
      "id": "eleven-v4",
      "name": "Eleven v4",
      "provider": "ElevenLabs",
      "category": "speech",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [
        "af",
        "ar",
        "hy",
        "as",
        "ast",
        "az",
        "be",
        "bn",
        "bs",
        "bg",
        "my",
        "yue",
        "ca",
        "ceb",
        "ny",
        "hr",
        "cs",
        "da",
        "nl",
        "en",
        "et",
        "fil",
        "fi",
        "fr",
        "gl",
        "ka",
        "de",
        "el",
        "gu",
        "ha",
        "he",
        "hi",
        "hu",
        "is",
        "id",
        "ga",
        "it",
        "ja",
        "jv",
        "kn",
        "kk",
        "ky",
        "ko",
        "lv",
        "ln",
        "lt",
        "lb",
        "mk",
        "ms",
        "ml",
        "mt",
        "zh",
        "mi",
        "mr",
        "mn",
        "ne",
        "no",
        "oc",
        "or",
        "ps",
        "fa",
        "pl",
        "pt",
        "pa",
        "ro",
        "ru",
        "sr",
        "sd",
        "sk",
        "sl",
        "so",
        "es",
        "sw",
        "sv",
        "tg",
        "ta",
        "te",
        "th",
        "tr",
        "uk",
        "ur",
        "uz",
        "vi",
        "cy",
        "yo"
      ],
      "languageCount": 90,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "clonagem de voz",
        "diálogo"
      ],
      "prices": [
        {
          "amount": 80,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS",
        "elevenModels",
        "elevenLang"
      ],
      "released": "2026-09",
      "languagesPartial": false,
      "latencyMs": null,
      "maxCharacters": 100000,
      "notes": "90+ idiomas; latência mediana do fornecedor, não tempo total; consultar lista oficial."
    },
    {
      "id": "fish-s3-pro",
      "name": "Fish Audio S3 Pro",
      "provider": "Fish Audio",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 15,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-12"
    },
    {
      "id": "stepaudio-3-tts",
      "name": "StepAudio 3 TTS",
      "provider": "StepFun",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 14,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-11"
    },
    {
      "id": "cartesia-sonic-3-6",
      "name": "Sonic 3.6",
      "provider": "Cartesia",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 49,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-08"
    },
    {
      "id": "speechify-simba-3-5",
      "name": "Simba 3.5",
      "provider": "Speechify",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 6.58,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-11"
    },
    {
      "id": "gemini-3-8-flash-tts",
      "name": "Gemini 3.8 Flash TTS",
      "provider": "Google",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 16.49,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-09"
    },
    {
      "id": "lightning-v3-1-pro",
      "name": "Lightning V3.1 Pro",
      "provider": "Smallest.ai",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 19.5,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-10"
    },
    {
      "id": "fish-drama-3",
      "name": "Fish Audio Drama 3",
      "provider": "Fish Audio",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 15,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-10"
    },
    {
      "id": "inworld-tts-2",
      "name": "Realtime TTS-2",
      "provider": "Inworld",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 20.83,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-08"
    },
    {
      "id": "gemini-3-8-flash-lite-tts",
      "name": "Gemini 3.8 Flash-Lite TTS",
      "provider": "Google",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 11.03,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-09"
    },
    {
      "id": "qwen-audio-3-0-tts-plus",
      "name": "Qwen Audio 3.0 TTS Plus",
      "provider": "Alibaba",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 19.31,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-09"
    },
    {
      "id": "speechify-simba-3-2",
      "name": "Simba 3.2",
      "provider": "Speechify",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 6.58,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-07"
    },
    {
      "id": "breeze-tts-2",
      "name": "Breeze TTS 2",
      "provider": "BreezeBlue",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 34,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-08"
    },
    {
      "id": "gemini-3-1-flash-tts",
      "name": "Gemini 3.1 Flash TTS",
      "provider": "Google",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 18.31,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-04"
    },
    {
      "id": "eleven-v3-conversational",
      "name": "Eleven v3 Conversational",
      "provider": "ElevenLabs",
      "category": "speech",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [
        "pt",
        "en"
      ],
      "languageCount": 70,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "clonagem de voz",
        "diálogo"
      ],
      "prices": [
        {
          "amount": 50,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS",
        "elevenModels",
        "elevenLang"
      ],
      "released": "2026-08",
      "languagesPartial": true,
      "latencyMs": 165,
      "maxCharacters": null,
      "notes": "70+ idiomas; latência mediana do fornecedor, não tempo total; consultar lista oficial."
    },
    {
      "id": "stepaudio-2-5-tts",
      "name": "StepAudio 2.5 TTS",
      "provider": "StepFun",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 85,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-08"
    },
    {
      "id": "inworld-tts-2-flash",
      "name": "Realtime TTS-2 Flash",
      "provider": "Inworld",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 10.42,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-08"
    },
    {
      "id": "voxtral-3-tts",
      "name": "Voxtral 3 TTS",
      "provider": "Mistral",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 13,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-10"
    },
    {
      "id": "assemblyai-tts-1",
      "name": "AssemblyAI TTS-1",
      "provider": "AssemblyAI",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [
        {
          "amount": 15,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS"
      ],
      "released": "2026-10"
    },
    {
      "id": "eleven-v3",
      "name": "Eleven v3",
      "provider": "ElevenLabs",
      "category": "speech",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [
        "pt",
        "en"
      ],
      "languageCount": 70,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "clonagem de voz",
        "diálogo"
      ],
      "prices": [
        {
          "amount": 100,
          "unit": "USD/1M caracteres",
          "source": "aaTTS",
          "variant": "Voz nativa Arena",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaTTS",
        "elevenModels",
        "elevenLang"
      ],
      "released": "2026-02",
      "languagesPartial": true,
      "latencyMs": null,
      "maxCharacters": 5000,
      "notes": "70+ idiomas; latência mediana do fornecedor, não tempo total; consultar lista oficial."
    },
    {
      "id": "eleven-multilingual-v2",
      "name": "Eleven Multilingual v2",
      "provider": "ElevenLabs",
      "category": "speech",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [
        "en",
        "ja",
        "zh",
        "de",
        "hi",
        "fr",
        "ko",
        "pt",
        "it",
        "es",
        "id",
        "nl",
        "tr",
        "fil",
        "pl",
        "sv",
        "bg",
        "ro",
        "ar",
        "cs",
        "el",
        "fi",
        "hr",
        "ms",
        "sk",
        "da",
        "ta",
        "uk",
        "ru"
      ],
      "languageCount": 29,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "elevenModels",
        "elevenLang"
      ],
      "maxCharacters": 10000,
      "notes": "PT-BR/PT-PT e variantes regionais na lista oficial."
    },
    {
      "id": "eleven-flash-v2-5",
      "name": "Eleven Flash v2.5",
      "provider": "ElevenLabs",
      "category": "speech",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [
        "en",
        "ja",
        "zh",
        "de",
        "hi",
        "fr",
        "ko",
        "pt",
        "it",
        "es",
        "id",
        "nl",
        "tr",
        "fil",
        "pl",
        "sv",
        "bg",
        "ro",
        "ar",
        "cs",
        "el",
        "fi",
        "hr",
        "ms",
        "sk",
        "da",
        "ta",
        "uk",
        "ru",
        "hu",
        "no",
        "vi"
      ],
      "languageCount": 32,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "streaming"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "elevenModels",
        "elevenLang"
      ],
      "latencyMs": 100,
      "maxCharacters": 40000
    },
    {
      "id": "qwen3-tts-0-6b-base",
      "name": "Qwen3-TTS 0.6B Base",
      "provider": "Alibaba",
      "category": "speech",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [
        "zh",
        "en",
        "ja",
        "ko",
        "de",
        "fr",
        "ru",
        "pt",
        "es",
        "it"
      ],
      "languageCount": 10,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "streaming",
        "clonagem de voz"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 4,
          "source": "qwenTTS",
          "quality": "Áudio, batch 1",
          "evidence": "estimate",
          "precision": "FP16 (estimativa de planejamento)",
          "speed": null,
          "runtime": "qwen-tts",
          "notes": "Faixa de planejamento, não VRAM publicada nem teste em Colab; BF16 requer GPU compatível."
        }
      ],
      "sourceIds": [
        "qwenTTS"
      ],
      "parametersBillions": 0.6,
      "technicalFacts": [
        {
          "key": "architecture",
          "value": "Discrete multi-codebook LM",
          "unit": null,
          "source": "qwenTTS",
          "scope": "Família Qwen3-TTS",
          "evidence": "vendor"
        },
        {
          "key": "firstAudioLatencyReported",
          "value": 97,
          "unit": "ms",
          "source": "qwenTTS",
          "scope": "Melhor caso da família; não extrapolar para GPU/variante específica",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "qwen3-tts-0-6b-customvoice",
      "name": "Qwen3-TTS 0.6B CustomVoice",
      "provider": "Alibaba",
      "category": "speech",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [
        "zh",
        "en",
        "ja",
        "ko",
        "de",
        "fr",
        "ru",
        "pt",
        "es",
        "it"
      ],
      "languageCount": 10,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "streaming",
        "vozes predefinidas"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 4,
          "source": "qwenTTS",
          "quality": "Áudio, batch 1",
          "evidence": "estimate",
          "precision": "FP16 (estimativa de planejamento)",
          "speed": null,
          "runtime": "qwen-tts",
          "notes": "Faixa de planejamento, não VRAM publicada nem teste em Colab; BF16 requer GPU compatível."
        }
      ],
      "sourceIds": [
        "qwenTTS"
      ],
      "parametersBillions": 0.6,
      "technicalFacts": [
        {
          "key": "architecture",
          "value": "Discrete multi-codebook LM",
          "unit": null,
          "source": "qwenTTS",
          "scope": "Família Qwen3-TTS",
          "evidence": "vendor"
        },
        {
          "key": "firstAudioLatencyReported",
          "value": 97,
          "unit": "ms",
          "source": "qwenTTS",
          "scope": "Melhor caso da família; não extrapolar para GPU/variante específica",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "qwen3-tts-1-7b-base",
      "name": "Qwen3-TTS 1.7B Base",
      "provider": "Alibaba",
      "category": "speech",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [
        "zh",
        "en",
        "ja",
        "ko",
        "de",
        "fr",
        "ru",
        "pt",
        "es",
        "it"
      ],
      "languageCount": 10,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "streaming",
        "clonagem de voz"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 8,
          "source": "qwenTTS",
          "quality": "Áudio, batch 1",
          "evidence": "estimate",
          "precision": "FP16 (estimativa de planejamento)",
          "speed": null,
          "runtime": "qwen-tts",
          "notes": "Faixa de planejamento, não VRAM publicada nem teste em Colab; BF16 requer GPU compatível."
        }
      ],
      "sourceIds": [
        "qwenTTS"
      ],
      "parametersBillions": 1.7,
      "technicalFacts": [
        {
          "key": "architecture",
          "value": "Discrete multi-codebook LM",
          "unit": null,
          "source": "qwenTTS",
          "scope": "Família Qwen3-TTS",
          "evidence": "vendor"
        },
        {
          "key": "firstAudioLatencyReported",
          "value": 97,
          "unit": "ms",
          "source": "qwenTTS",
          "scope": "Melhor caso da família; não extrapolar para GPU/variante específica",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "qwen3-tts-1-7b-customvoice",
      "name": "Qwen3-TTS 1.7B CustomVoice",
      "provider": "Alibaba",
      "category": "speech",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [
        "zh",
        "en",
        "ja",
        "ko",
        "de",
        "fr",
        "ru",
        "pt",
        "es",
        "it"
      ],
      "languageCount": 10,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "streaming",
        "vozes predefinidas"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 8,
          "source": "qwenTTS",
          "quality": "Áudio, batch 1",
          "evidence": "estimate",
          "precision": "FP16 (estimativa de planejamento)",
          "speed": null,
          "runtime": "qwen-tts",
          "notes": "Faixa de planejamento, não VRAM publicada nem teste em Colab; BF16 requer GPU compatível."
        }
      ],
      "sourceIds": [
        "qwenTTS"
      ],
      "parametersBillions": 1.7,
      "technicalFacts": [
        {
          "key": "architecture",
          "value": "Discrete multi-codebook LM",
          "unit": null,
          "source": "qwenTTS",
          "scope": "Família Qwen3-TTS",
          "evidence": "vendor"
        },
        {
          "key": "firstAudioLatencyReported",
          "value": 97,
          "unit": "ms",
          "source": "qwenTTS",
          "scope": "Melhor caso da família; não extrapolar para GPU/variante específica",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "qwen3-tts-1-7b-voicedesign",
      "name": "Qwen3-TTS 1.7B VoiceDesign",
      "provider": "Alibaba",
      "category": "speech",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [
        "zh",
        "en",
        "ja",
        "ko",
        "de",
        "fr",
        "ru",
        "pt",
        "es",
        "it"
      ],
      "languageCount": 10,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "streaming",
        "design de voz"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 8,
          "source": "qwenTTS",
          "quality": "Áudio, batch 1",
          "evidence": "estimate",
          "precision": "FP16 (estimativa de planejamento)",
          "speed": null,
          "runtime": "qwen-tts",
          "notes": "Faixa de planejamento, não VRAM publicada nem teste em Colab; BF16 requer GPU compatível."
        }
      ],
      "sourceIds": [
        "qwenTTS"
      ],
      "parametersBillions": 1.7,
      "technicalFacts": [
        {
          "key": "architecture",
          "value": "Discrete multi-codebook LM",
          "unit": null,
          "source": "qwenTTS",
          "scope": "Família Qwen3-TTS",
          "evidence": "vendor"
        },
        {
          "key": "firstAudioLatencyReported",
          "value": 97,
          "unit": "ms",
          "source": "qwenTTS",
          "scope": "Melhor caso da família; não extrapolar para GPU/variante específica",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "kokoro-82m",
      "name": "Kokoro 82M",
      "provider": "hexgrad",
      "category": "speech",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [
        "en-US",
        "en-GB",
        "ja",
        "zh",
        "es",
        "fr",
        "hi",
        "it",
        "pt-BR"
      ],
      "languageCount": 9,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 2,
          "source": "kokoro",
          "quality": "Síntese de voz",
          "evidence": "estimate",
          "precision": null,
          "speed": null,
          "runtime": "kokoro / CPU ou CUDA",
          "notes": "Estimativa de planejamento; 82M pesos, frontend linguístico adicional."
        }
      ],
      "sourceIds": [
        "kokoro",
        "kokoroVoices"
      ],
      "parametersBillions": 0.082
    },
    {
      "id": "whisper-tiny",
      "name": "Whisper tiny",
      "provider": "OpenAI",
      "category": "transcription",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [
        "en",
        "zh",
        "de",
        "es",
        "ru",
        "ko",
        "fr",
        "ja",
        "pt",
        "tr",
        "pl",
        "ca",
        "nl",
        "ar",
        "sv",
        "it",
        "id",
        "hi",
        "fi",
        "vi",
        "he",
        "uk",
        "el",
        "ms",
        "cs",
        "ro",
        "da",
        "hu",
        "ta",
        "no",
        "th",
        "ur",
        "hr",
        "bg",
        "lt",
        "la",
        "mi",
        "ml",
        "cy",
        "sk",
        "te",
        "fa",
        "lv",
        "bn",
        "sr",
        "az",
        "sl",
        "kn",
        "et",
        "mk",
        "br",
        "eu",
        "is",
        "hy",
        "ne",
        "mn",
        "bs",
        "kk",
        "sq",
        "sw",
        "gl",
        "mr",
        "pa",
        "si",
        "km",
        "sn",
        "yo",
        "so",
        "af",
        "oc",
        "ka",
        "be",
        "tg",
        "sd",
        "gu",
        "am",
        "yi",
        "lo",
        "uz",
        "fo",
        "ht",
        "ps",
        "tk",
        "nn",
        "mt",
        "sa",
        "lb",
        "my",
        "bo",
        "tl",
        "mg",
        "as",
        "tt",
        "haw",
        "ln",
        "ha",
        "ba",
        "jw",
        "su"
      ],
      "languageCount": 99,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "tradução para inglês"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 1,
          "source": "whisper",
          "quality": "Transcrição",
          "evidence": "vendor",
          "precision": null,
          "speed": "~10× vs large, benchmark relativo do README (A100, inglês)",
          "runtime": "openai-whisper",
          "notes": null
        }
      ],
      "sourceIds": [
        "whisper",
        "whisperTokenizer"
      ],
      "parametersBillions": 0.039,
      "languagesPartial": false,
      "notes": "Não é síntese de fala; desempenho varia conforme idioma.",
      "technicalFacts": [
        {
          "key": "languageScope",
          "value": "Tokens de idioma; qualidade varia",
          "unit": null,
          "source": "whisperTokenizer",
          "scope": "Não equivale a garantia de sotaque ou precisão",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "whisper-base",
      "name": "Whisper base",
      "provider": "OpenAI",
      "category": "transcription",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [
        "en",
        "zh",
        "de",
        "es",
        "ru",
        "ko",
        "fr",
        "ja",
        "pt",
        "tr",
        "pl",
        "ca",
        "nl",
        "ar",
        "sv",
        "it",
        "id",
        "hi",
        "fi",
        "vi",
        "he",
        "uk",
        "el",
        "ms",
        "cs",
        "ro",
        "da",
        "hu",
        "ta",
        "no",
        "th",
        "ur",
        "hr",
        "bg",
        "lt",
        "la",
        "mi",
        "ml",
        "cy",
        "sk",
        "te",
        "fa",
        "lv",
        "bn",
        "sr",
        "az",
        "sl",
        "kn",
        "et",
        "mk",
        "br",
        "eu",
        "is",
        "hy",
        "ne",
        "mn",
        "bs",
        "kk",
        "sq",
        "sw",
        "gl",
        "mr",
        "pa",
        "si",
        "km",
        "sn",
        "yo",
        "so",
        "af",
        "oc",
        "ka",
        "be",
        "tg",
        "sd",
        "gu",
        "am",
        "yi",
        "lo",
        "uz",
        "fo",
        "ht",
        "ps",
        "tk",
        "nn",
        "mt",
        "sa",
        "lb",
        "my",
        "bo",
        "tl",
        "mg",
        "as",
        "tt",
        "haw",
        "ln",
        "ha",
        "ba",
        "jw",
        "su"
      ],
      "languageCount": 99,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "tradução para inglês"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 1,
          "source": "whisper",
          "quality": "Transcrição",
          "evidence": "vendor",
          "precision": null,
          "speed": "~7× vs large, benchmark relativo do README (A100, inglês)",
          "runtime": "openai-whisper",
          "notes": null
        }
      ],
      "sourceIds": [
        "whisper",
        "whisperTokenizer"
      ],
      "parametersBillions": 0.074,
      "languagesPartial": false,
      "notes": "Não é síntese de fala; desempenho varia conforme idioma.",
      "technicalFacts": [
        {
          "key": "languageScope",
          "value": "Tokens de idioma; qualidade varia",
          "unit": null,
          "source": "whisperTokenizer",
          "scope": "Não equivale a garantia de sotaque ou precisão",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "whisper-small",
      "name": "Whisper small",
      "provider": "OpenAI",
      "category": "transcription",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [
        "en",
        "zh",
        "de",
        "es",
        "ru",
        "ko",
        "fr",
        "ja",
        "pt",
        "tr",
        "pl",
        "ca",
        "nl",
        "ar",
        "sv",
        "it",
        "id",
        "hi",
        "fi",
        "vi",
        "he",
        "uk",
        "el",
        "ms",
        "cs",
        "ro",
        "da",
        "hu",
        "ta",
        "no",
        "th",
        "ur",
        "hr",
        "bg",
        "lt",
        "la",
        "mi",
        "ml",
        "cy",
        "sk",
        "te",
        "fa",
        "lv",
        "bn",
        "sr",
        "az",
        "sl",
        "kn",
        "et",
        "mk",
        "br",
        "eu",
        "is",
        "hy",
        "ne",
        "mn",
        "bs",
        "kk",
        "sq",
        "sw",
        "gl",
        "mr",
        "pa",
        "si",
        "km",
        "sn",
        "yo",
        "so",
        "af",
        "oc",
        "ka",
        "be",
        "tg",
        "sd",
        "gu",
        "am",
        "yi",
        "lo",
        "uz",
        "fo",
        "ht",
        "ps",
        "tk",
        "nn",
        "mt",
        "sa",
        "lb",
        "my",
        "bo",
        "tl",
        "mg",
        "as",
        "tt",
        "haw",
        "ln",
        "ha",
        "ba",
        "jw",
        "su"
      ],
      "languageCount": 99,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "tradução para inglês"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 2,
          "source": "whisper",
          "quality": "Transcrição",
          "evidence": "vendor",
          "precision": null,
          "speed": "~4× vs large, benchmark relativo do README (A100, inglês)",
          "runtime": "openai-whisper",
          "notes": null
        }
      ],
      "sourceIds": [
        "whisper",
        "whisperTokenizer"
      ],
      "parametersBillions": 0.244,
      "languagesPartial": false,
      "notes": "Não é síntese de fala; desempenho varia conforme idioma.",
      "technicalFacts": [
        {
          "key": "languageScope",
          "value": "Tokens de idioma; qualidade varia",
          "unit": null,
          "source": "whisperTokenizer",
          "scope": "Não equivale a garantia de sotaque ou precisão",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "whisper-medium",
      "name": "Whisper medium",
      "provider": "OpenAI",
      "category": "transcription",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [
        "en",
        "zh",
        "de",
        "es",
        "ru",
        "ko",
        "fr",
        "ja",
        "pt",
        "tr",
        "pl",
        "ca",
        "nl",
        "ar",
        "sv",
        "it",
        "id",
        "hi",
        "fi",
        "vi",
        "he",
        "uk",
        "el",
        "ms",
        "cs",
        "ro",
        "da",
        "hu",
        "ta",
        "no",
        "th",
        "ur",
        "hr",
        "bg",
        "lt",
        "la",
        "mi",
        "ml",
        "cy",
        "sk",
        "te",
        "fa",
        "lv",
        "bn",
        "sr",
        "az",
        "sl",
        "kn",
        "et",
        "mk",
        "br",
        "eu",
        "is",
        "hy",
        "ne",
        "mn",
        "bs",
        "kk",
        "sq",
        "sw",
        "gl",
        "mr",
        "pa",
        "si",
        "km",
        "sn",
        "yo",
        "so",
        "af",
        "oc",
        "ka",
        "be",
        "tg",
        "sd",
        "gu",
        "am",
        "yi",
        "lo",
        "uz",
        "fo",
        "ht",
        "ps",
        "tk",
        "nn",
        "mt",
        "sa",
        "lb",
        "my",
        "bo",
        "tl",
        "mg",
        "as",
        "tt",
        "haw",
        "ln",
        "ha",
        "ba",
        "jw",
        "su"
      ],
      "languageCount": 99,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "tradução para inglês"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 5,
          "source": "whisper",
          "quality": "Transcrição",
          "evidence": "vendor",
          "precision": null,
          "speed": "~2× vs large, benchmark relativo do README (A100, inglês)",
          "runtime": "openai-whisper",
          "notes": null
        }
      ],
      "sourceIds": [
        "whisper",
        "whisperTokenizer"
      ],
      "parametersBillions": 0.769,
      "languagesPartial": false,
      "notes": "Não é síntese de fala; desempenho varia conforme idioma.",
      "technicalFacts": [
        {
          "key": "languageScope",
          "value": "Tokens de idioma; qualidade varia",
          "unit": null,
          "source": "whisperTokenizer",
          "scope": "Não equivale a garantia de sotaque ou precisão",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "whisper-large-v3",
      "name": "Whisper large-v3",
      "provider": "OpenAI",
      "category": "transcription",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [
        "en",
        "zh",
        "de",
        "es",
        "ru",
        "ko",
        "fr",
        "ja",
        "pt",
        "tr",
        "pl",
        "ca",
        "nl",
        "ar",
        "sv",
        "it",
        "id",
        "hi",
        "fi",
        "vi",
        "he",
        "uk",
        "el",
        "ms",
        "cs",
        "ro",
        "da",
        "hu",
        "ta",
        "no",
        "th",
        "ur",
        "hr",
        "bg",
        "lt",
        "la",
        "mi",
        "ml",
        "cy",
        "sk",
        "te",
        "fa",
        "lv",
        "bn",
        "sr",
        "az",
        "sl",
        "kn",
        "et",
        "mk",
        "br",
        "eu",
        "is",
        "hy",
        "ne",
        "mn",
        "bs",
        "kk",
        "sq",
        "sw",
        "gl",
        "mr",
        "pa",
        "si",
        "km",
        "sn",
        "yo",
        "so",
        "af",
        "oc",
        "ka",
        "be",
        "tg",
        "sd",
        "gu",
        "am",
        "yi",
        "lo",
        "uz",
        "fo",
        "ht",
        "ps",
        "tk",
        "nn",
        "mt",
        "sa",
        "lb",
        "my",
        "bo",
        "tl",
        "mg",
        "as",
        "tt",
        "haw",
        "ln",
        "ha",
        "ba",
        "jw",
        "su",
        "yue"
      ],
      "languageCount": 100,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "tradução para inglês"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 10,
          "source": "whisper",
          "quality": "Transcrição",
          "evidence": "vendor",
          "precision": null,
          "speed": "1× vs large, benchmark relativo do README (A100, inglês)",
          "runtime": "openai-whisper",
          "notes": null
        }
      ],
      "sourceIds": [
        "whisper",
        "whisperTokenizer"
      ],
      "parametersBillions": 1.55,
      "languagesPartial": false,
      "notes": "Não é síntese de fala; desempenho varia conforme idioma.",
      "technicalFacts": [
        {
          "key": "languageScope",
          "value": "Tokens de idioma; qualidade varia",
          "unit": null,
          "source": "whisperTokenizer",
          "scope": "Não equivale a garantia de sotaque ou precisão",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "whisper-turbo",
      "name": "Whisper turbo",
      "provider": "OpenAI",
      "category": "transcription",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [
        "en",
        "zh",
        "de",
        "es",
        "ru",
        "ko",
        "fr",
        "ja",
        "pt",
        "tr",
        "pl",
        "ca",
        "nl",
        "ar",
        "sv",
        "it",
        "id",
        "hi",
        "fi",
        "vi",
        "he",
        "uk",
        "el",
        "ms",
        "cs",
        "ro",
        "da",
        "hu",
        "ta",
        "no",
        "th",
        "ur",
        "hr",
        "bg",
        "lt",
        "la",
        "mi",
        "ml",
        "cy",
        "sk",
        "te",
        "fa",
        "lv",
        "bn",
        "sr",
        "az",
        "sl",
        "kn",
        "et",
        "mk",
        "br",
        "eu",
        "is",
        "hy",
        "ne",
        "mn",
        "bs",
        "kk",
        "sq",
        "sw",
        "gl",
        "mr",
        "pa",
        "si",
        "km",
        "sn",
        "yo",
        "so",
        "af",
        "oc",
        "ka",
        "be",
        "tg",
        "sd",
        "gu",
        "am",
        "yi",
        "lo",
        "uz",
        "fo",
        "ht",
        "ps",
        "tk",
        "nn",
        "mt",
        "sa",
        "lb",
        "my",
        "bo",
        "tl",
        "mg",
        "as",
        "tt",
        "haw",
        "ln",
        "ha",
        "ba",
        "jw",
        "su",
        "yue"
      ],
      "languageCount": 100,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 6,
          "source": "whisper",
          "quality": "Transcrição",
          "evidence": "vendor",
          "precision": null,
          "speed": "~8× vs large, benchmark relativo do README (A100, inglês)",
          "runtime": "openai-whisper",
          "notes": null
        }
      ],
      "sourceIds": [
        "whisper",
        "whisperTokenizer"
      ],
      "parametersBillions": 0.809,
      "languagesPartial": false,
      "notes": "Não é síntese de fala; desempenho varia conforme idioma.",
      "technicalFacts": [
        {
          "key": "languageScope",
          "value": "Tokens de idioma; qualidade varia",
          "unit": null,
          "source": "whisperTokenizer",
          "scope": "Não equivale a garantia de sotaque ou precisão",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "ace-music-v1",
      "name": "ACE Music v1",
      "provider": "ACE",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV"
      ]
    },
    {
      "id": "suno-v6",
      "name": "Suno v6",
      "provider": "Suno",
      "category": "music",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV",
        "aaMusicI",
        "sunoV6",
        "sunoPricing"
      ],
      "duration": "até 8 min",
      "notes": "Pro/Premier; criação comercial sob termos do plano."
    },
    {
      "id": "suno-v6-mini",
      "name": "Suno v6-mini",
      "provider": "Suno",
      "category": "music",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV",
        "aaMusicI",
        "sunoV6",
        "sunoPricing"
      ],
      "duration": "até 8 min",
      "notes": "Todos os planos; Free não concede direitos comerciais."
    },
    {
      "id": "mureka-v9-5",
      "name": "Mureka V9.5",
      "provider": "Mureka",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV",
        "aaMusicI"
      ]
    },
    {
      "id": "migu-music-v1",
      "name": "Migu Music v1.0",
      "provider": "Migu",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV"
      ]
    },
    {
      "id": "mureka-v9",
      "name": "Mureka V9",
      "provider": "Mureka",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicI"
      ]
    },
    {
      "id": "lyria-3-pro",
      "name": "Lyria 3 Pro",
      "provider": "Google",
      "category": "music",
      "status": "legacy",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "instrumental",
        "text-to-music"
      ],
      "prices": [
        {
          "amount": 0.08,
          "unit": "USD/música",
          "source": "googlePrice",
          "variant": "Full song preview",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaMusicI",
        "googlePrice"
      ]
    },
    {
      "id": "lyria-3-5",
      "name": "Lyria 3.5",
      "provider": "Google",
      "category": "music",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "instrumental",
        "text-to-music"
      ],
      "prices": [
        {
          "amount": 0.08,
          "unit": "USD/música",
          "source": "googlePrice",
          "variant": "Full song",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaMusicI",
        "googlePrice"
      ],
      "watermarkPolicy": "google-visual"
    },
    {
      "id": "eleven-music",
      "name": "Eleven Music",
      "provider": "ElevenLabs",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV",
        "aaMusicI"
      ]
    },
    {
      "id": "eleven-music-v2",
      "name": "Eleven Music v2",
      "provider": "ElevenLabs",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV",
        "aaMusicI"
      ]
    },
    {
      "id": "eleven-music-v2-5",
      "name": "Eleven Music v2.5",
      "provider": "ElevenLabs",
      "category": "music",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicI",
        "elevenMusic"
      ],
      "apiId": "music_v2_5",
      "notes": "API para assinaturas pagas; direitos dependem dos termos específicos de música."
    },
    {
      "id": "stable-audio-3-large",
      "name": "Stable Audio 3 Large",
      "provider": "Stability AI",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicI"
      ]
    },
    {
      "id": "stable-audio-3-medium",
      "name": "Stable Audio 3 Medium",
      "provider": "Stability AI",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicI"
      ]
    },
    {
      "id": "stable-audio-3-small",
      "name": "Stable Audio 3 Small",
      "provider": "Stability AI",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicI"
      ]
    },
    {
      "id": "stable-audio-2-5",
      "name": "Stable Audio 2.5",
      "provider": "Stability AI",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicI"
      ]
    },
    {
      "id": "minimax-music-3",
      "name": "MiniMax Music 3.0",
      "provider": "MiniMax",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV",
        "aaMusicI"
      ]
    },
    {
      "id": "minimax-music-2-6",
      "name": "MiniMax Music 2.6",
      "provider": "MiniMax",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV",
        "aaMusicI"
      ]
    },
    {
      "id": "minimax-music-2-5-plus",
      "name": "MiniMax Music 2.5+",
      "provider": "MiniMax",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV",
        "aaMusicI"
      ]
    },
    {
      "id": "melodia-v3",
      "name": "Melodia v3",
      "provider": "Sonauto",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "vocais",
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicV",
        "aaMusicI"
      ]
    },
    {
      "id": "lyria-2",
      "name": "Lyria 2",
      "provider": "Google",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicI"
      ]
    },
    {
      "id": "musicgen",
      "name": "MusicGen",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": null,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "instrumental",
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaMusicI",
        "musicgenCard",
        "musicgenDocs"
      ],
      "technicalFacts": [
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        },
        {
          "key": "weightLicense",
          "value": "CC BY-NC 4.0",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 32000,
          "unit": "Hz",
          "source": "musicgenDocs",
          "scope": "AudioCraft MusicGen",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "lyria-3-clip",
      "name": "Lyria 3 Clip Preview",
      "provider": "Google",
      "category": "music",
      "status": "preview",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music"
      ],
      "prices": [
        {
          "amount": 0.04,
          "unit": "USD/música",
          "source": "googlePrice",
          "variant": "Standard",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "googlePrice"
      ],
      "duration": "30 s"
    },
    {
      "id": "ace-step-1-5-turbo",
      "name": "ACE-Step 1.5 Turbo",
      "provider": "ACE-Step",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [
        "en",
        "zh",
        "ja",
        "ko",
        "fr",
        "de",
        "es",
        "it",
        "pt",
        "ru"
      ],
      "languageCount": 50,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music",
        "vocais",
        "instrumental",
        "cover",
        "edição",
        "stems"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 4,
          "source": "ace",
          "quality": "Offload, LM opcional conforme GPU",
          "evidence": "vendor",
          "precision": null,
          "speed": "Fornecedor: <2 s A100 / <10 s RTX 3090 em configurações específicas; duração não normalizada.",
          "runtime": "ACE-Step 1.5 / Diffusers",
          "notes": "VRAM não garante duração máxima; qualidade depende dos passos e LM."
        }
      ],
      "sourceIds": [
        "ace",
        "aceDiffusers"
      ],
      "parametersBillions": 2,
      "duration": "10–600 s, limites dependem da GPU",
      "languagesPartial": true,
      "notes": "50+ idiomas de letras. Não confundir ACE Music v1 da Arena com checkpoint ACE-Step 1.5."
    },
    {
      "id": "ace-step-1-5-xl-turbo",
      "name": "ACE-Step 1.5 XL Turbo",
      "provider": "ACE-Step",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [
        "en",
        "zh",
        "ja",
        "ko",
        "fr",
        "de",
        "es",
        "it",
        "pt",
        "ru"
      ],
      "languageCount": 50,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music",
        "vocais",
        "instrumental",
        "cover",
        "edição",
        "stems"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 12,
          "source": "ace",
          "quality": "Offload; 20 GB recomendado",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "ACE-Step 1.5 / Diffusers",
          "notes": "VRAM não garante duração máxima; qualidade depende dos passos e LM."
        }
      ],
      "sourceIds": [
        "ace",
        "aceDiffusers"
      ],
      "parametersBillions": 4,
      "duration": "10–600 s, limites dependem da GPU",
      "languagesPartial": true,
      "notes": "50+ idiomas de letras. Não confundir ACE Music v1 da Arena com checkpoint ACE-Step 1.5."
    },
    {
      "id": "ace-step-1-5-xl-base",
      "name": "ACE-Step 1.5 XL Base",
      "provider": "ACE-Step",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [
        "en",
        "zh",
        "ja",
        "ko",
        "fr",
        "de",
        "es",
        "it",
        "pt",
        "ru"
      ],
      "languageCount": 50,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music",
        "vocais",
        "instrumental",
        "cover",
        "edição",
        "stems"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 12,
          "source": "ace",
          "quality": "Offload; mais passos",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "ACE-Step 1.5 / Diffusers",
          "notes": "VRAM não garante duração máxima; qualidade depende dos passos e LM."
        }
      ],
      "sourceIds": [
        "ace",
        "aceDiffusers"
      ],
      "parametersBillions": 4,
      "duration": "10–600 s, limites dependem da GPU",
      "languagesPartial": true,
      "notes": "50+ idiomas de letras. Não confundir ACE Music v1 da Arena com checkpoint ACE-Step 1.5."
    },
    {
      "id": "ace-step-1-5-xl-sft",
      "name": "ACE-Step 1.5 XL SFT",
      "provider": "ACE-Step",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [
        "en",
        "zh",
        "ja",
        "ko",
        "fr",
        "de",
        "es",
        "it",
        "pt",
        "ru"
      ],
      "languageCount": 50,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music",
        "vocais",
        "instrumental",
        "cover",
        "edição",
        "stems"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 12,
          "source": "ace",
          "quality": "Offload; mais passos",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "ACE-Step 1.5 / Diffusers",
          "notes": "VRAM não garante duração máxima; qualidade depende dos passos e LM."
        }
      ],
      "sourceIds": [
        "ace",
        "aceDiffusers"
      ],
      "parametersBillions": 4,
      "duration": "10–600 s, limites dependem da GPU",
      "languagesPartial": true,
      "notes": "50+ idiomas de letras. Não confundir ACE Music v1 da Arena com checkpoint ACE-Step 1.5."
    },
    {
      "id": "triposr",
      "name": "TripoSR",
      "provider": "Tripo / Stability AI",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "mesh"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 6,
          "source": "triposr",
          "quality": "Reconstrução de uma imagem para mesh",
          "evidence": "vendor",
          "precision": null,
          "speed": "<0,5 s por reconstrução na A100, segundo fornecedor; sem pós-processamento garantido",
          "runtime": "Repositório oficial",
          "notes": "Linux/CUDA e dependências específicas; não teste Colab."
        }
      ],
      "sourceIds": [
        "triposr",
        "spar3dPaper"
      ],
      "notes": "Reconstrução de uma imagem para mesh",
      "technicalFacts": [
        {
          "key": "geometrySecondsUpperBound",
          "value": 0.5,
          "unit": "s",
          "source": "triposr",
          "scope": "A100, limite superior reportado; não Colab",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "stable-fast-3d",
      "name": "Stable Fast 3D",
      "provider": "Stability AI",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "Stability AI Community License",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "mesh"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 6,
          "source": "sf3d",
          "quality": "Uma imagem, malha texturizada",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "Repositório oficial",
          "notes": "Linux/CUDA e dependências específicas; não teste Colab."
        }
      ],
      "sourceIds": [
        "sf3d",
        "spar3dPaper"
      ],
      "notes": "Uma imagem, malha texturizada"
    },
    {
      "id": "trellis-image-large",
      "name": "TRELLIS Image Large",
      "provider": "Microsoft",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "mesh"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "trellis",
          "quality": "Imagem → mesh / Gaussian / radiance field",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "Repositório oficial",
          "notes": "Linux/CUDA e dependências específicas; não teste Colab."
        }
      ],
      "sourceIds": [
        "trellis",
        "rapidata3dSnapshot",
        "hunyuan21",
        "trellis2Paper"
      ],
      "notes": "Imagem → mesh / Gaussian / radiance field"
    },
    {
      "id": "trellis-text-xlarge",
      "name": "TRELLIS Text XL",
      "provider": "Microsoft",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-3d",
        "mesh"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "trellis",
          "quality": "Texto → 3D",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "Repositório oficial",
          "notes": "Linux/CUDA e dependências específicas; não teste Colab."
        }
      ],
      "sourceIds": [
        "trellis"
      ],
      "notes": "Texto → 3D"
    },
    {
      "id": "trellis-2-4b",
      "name": "TRELLIS.2 4B",
      "provider": "Microsoft",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "GLB"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "PBR",
        "textura",
        "remesh",
        "shape-conditioned texture"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 24,
          "source": "trellis2Readme",
          "quality": "512³–1536³; geometria e material",
          "evidence": "vendor",
          "precision": null,
          "speed": "H100: ~3 s (512³), ~17 s (1024³), ~60 s (1536³); não inclui exportação",
          "runtime": "TRELLIS.2 / PyTorch 2.6 / CUDA 12.4",
          "notes": "A100/H100 verificados pelo fornecedor (variante A100 não especificada); mínimo 24 GB não garante L4.",
          "testedGpuIds": [
            "a100-40",
            "a100-80",
            "h100-80"
          ]
        }
      ],
      "sourceIds": [
        "trellis2",
        "trellis2Readme",
        "trellis2Paper",
        "rapidata3dLive",
        "rapidata3dSnapshot"
      ],
      "notes": "VRAM mínima declarada: 24 GB; fabricante verificou A100/H100 em Linux. L4 não validada; T4 abaixo do requisito. O-Voxel não garante malha fechada para impressão.",
      "parametersBillions": 4,
      "technicalFacts": [
        {
          "key": "geometrySeconds",
          "value": 2,
          "unit": "s",
          "source": "trellis2Readme",
          "scope": "H100; 512³; teste do fornecedor, não Colab",
          "evidence": "vendor"
        },
        {
          "key": "textureSeconds",
          "value": 1,
          "unit": "s",
          "source": "trellis2Readme",
          "scope": "H100; 512³; teste do fornecedor, não Colab",
          "evidence": "vendor"
        },
        {
          "key": "totalSeconds",
          "value": 3,
          "unit": "s",
          "source": "trellis2Readme",
          "scope": "H100; 512³; teste do fornecedor, não Colab",
          "evidence": "vendor"
        },
        {
          "key": "geometrySeconds",
          "value": 10,
          "unit": "s",
          "source": "trellis2Readme",
          "scope": "H100; 1024³; teste do fornecedor, não Colab",
          "evidence": "vendor"
        },
        {
          "key": "textureSeconds",
          "value": 7,
          "unit": "s",
          "source": "trellis2Readme",
          "scope": "H100; 1024³; teste do fornecedor, não Colab",
          "evidence": "vendor"
        },
        {
          "key": "totalSeconds",
          "value": 17,
          "unit": "s",
          "source": "trellis2Readme",
          "scope": "H100; 1024³; teste do fornecedor, não Colab",
          "evidence": "vendor"
        },
        {
          "key": "geometrySeconds",
          "value": 35,
          "unit": "s",
          "source": "trellis2Readme",
          "scope": "H100; 1536³; teste do fornecedor, não Colab",
          "evidence": "vendor"
        },
        {
          "key": "textureSeconds",
          "value": 25,
          "unit": "s",
          "source": "trellis2Readme",
          "scope": "H100; 1536³; teste do fornecedor, não Colab",
          "evidence": "vendor"
        },
        {
          "key": "totalSeconds",
          "value": 60,
          "unit": "s",
          "source": "trellis2Readme",
          "scope": "H100; 1536³; teste do fornecedor, não Colab",
          "evidence": "vendor"
        },
        {
          "key": "textureExportExample",
          "value": 4096,
          "unit": "px",
          "source": "trellis2Readme",
          "scope": "Exemplo GLB, não máximo",
          "evidence": "vendor"
        },
        {
          "key": "decimationTargetExample",
          "value": 1000000,
          "unit": "faces",
          "source": "trellis2Readme",
          "scope": "Exemplo GLB, não garantia",
          "evidence": "vendor"
        },
        {
          "key": "materialChannels",
          "value": [
            "base color",
            "roughness",
            "metallic",
            "opacity"
          ],
          "unit": null,
          "source": "trellis2Readme",
          "scope": "O-Voxel",
          "evidence": "vendor"
        },
        {
          "key": "representation",
          "value": "O-Voxel / SC-VAE",
          "unit": null,
          "source": "trellis2Paper",
          "scope": "Representação nativa de geometria e materiais",
          "evidence": "vendor"
        },
        {
          "key": "limitation",
          "value": "Pequenos buracos, aliasing em estruturas abaixo de um voxel, sem segmentação explícita de partes",
          "unit": null,
          "source": "trellis2Paper",
          "scope": "Appendix F; não garante malha fechada",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "hunyuan3d-2",
      "name": "Hunyuan3D 2.0",
      "provider": "Tencent",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "Tencent Hunyuan community license",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "mesh"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "hunyuan2",
          "quality": "Geometria + textura",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "Repositório oficial",
          "notes": "Linux/CUDA e dependências específicas; não teste Colab."
        },
        {
          "vramGb": 6,
          "source": "hunyuan2",
          "quality": "Somente geometria",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "Hunyuan3D repo",
          "notes": null
        }
      ],
      "sourceIds": [
        "hunyuan2",
        "hunyuan21"
      ],
      "notes": "Geometria + textura"
    },
    {
      "id": "hunyuan3d-2-1",
      "name": "Hunyuan3D 2.1",
      "provider": "Tencent",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "Tencent Hunyuan community license",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "PBR",
        "textura"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 29,
          "source": "hunyuan21",
          "quality": "Geometria + textura PBR",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "Repositório oficial",
          "notes": "Linux/CUDA e dependências específicas; não teste Colab."
        },
        {
          "vramGb": 10,
          "source": "hunyuan21",
          "quality": "Somente geometria",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "Hunyuan3D repo",
          "notes": null
        },
        {
          "vramGb": 21,
          "source": "hunyuan21",
          "quality": "Somente textura",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "Hunyuan3D repo",
          "notes": null
        }
      ],
      "sourceIds": [
        "hunyuan21",
        "hunyuanPaint",
        "rapidata3dSnapshot",
        "trellis2Paper"
      ],
      "notes": "Geometria + textura PBR",
      "technicalFacts": [
        {
          "key": "textureViewCount",
          "value": 6,
          "unit": "views",
          "source": "hunyuanPaint",
          "scope": "Receita de textura com 21 GB",
          "evidence": "vendor"
        },
        {
          "key": "textureViewResolution",
          "value": 512,
          "unit": "px",
          "source": "hunyuanPaint",
          "scope": "Resolução da vista, não resolução final da textura",
          "evidence": "vendor"
        },
        {
          "key": "geometryParameters",
          "value": 3.3,
          "unit": "B",
          "source": "hunyuan21",
          "scope": "Shape",
          "evidence": "vendor"
        },
        {
          "key": "textureParameters",
          "value": 2,
          "unit": "B",
          "source": "hunyuan21",
          "scope": "Paint",
          "evidence": "vendor"
        },
        {
          "key": "pytorchVersion",
          "value": "2.5.1+cu124",
          "unit": null,
          "source": "hunyuan21",
          "scope": "Ambiente testado pelo fabricante",
          "evidence": "vendor"
        },
        {
          "key": "pythonVersion",
          "value": "3.10",
          "unit": null,
          "source": "hunyuan21",
          "scope": "Ambiente testado",
          "evidence": "vendor"
        }
      ],
      "parametersBillions": 5.3,
      "released": "2025-06-14"
    },
    {
      "id": "meshy-7-5",
      "name": "Meshy 7.5",
      "provider": "Meshy",
      "category": "3d",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K textura",
        "4K textura",
        "8K textura"
      ],
      "formats": [
        "GLB",
        "OBJ",
        "FBX",
        "STL",
        "USDZ",
        "3MF"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "text-to-3d",
        "textura",
        "multi-image-to-3d",
        "low-poly",
        "remesh"
      ],
      "prices": [
        {
          "amount": 20,
          "unit": "créditos web/modelo",
          "source": "meshyWeb",
          "variant": "Geometria",
          "surface": "Web"
        },
        {
          "amount": 20,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Só malha",
          "surface": "API"
        },
        {
          "amount": 30,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 2K",
          "surface": "API"
        },
        {
          "amount": 30,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 4K",
          "surface": "API"
        },
        {
          "amount": 35,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 8K",
          "surface": "API"
        },
        {
          "amount": 5,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Adicional Ultra geometria",
          "surface": "API"
        },
        {
          "amount": 10,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Adicional low-poly",
          "surface": "API"
        },
        {
          "amount": 25,
          "unit": "créditos web/modelo",
          "source": "meshWeb31",
          "variant": "Ultra 2K/4K geometria — padrão planos pagos exceto Enterprise",
          "surface": "Web"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "meshyWeb",
        "meshyApi",
        "meshModels",
        "meshPriceCurrent",
        "meshV2Models31",
        "meshV2Image31",
        "meshV2Migration31",
        "meshPrice31",
        "meshWeb31"
      ],
      "notes": "API exige Pro ou superior e consome créditos mensais do plano; pacotes adicionais disponíveis. Preço em créditos, não USD. Textura meshy-7; multi-imagem somente nos modelos suportados. API v2: ai_model e texture_model separados; target_formats seleciona exportações, padrão GLB; URLs expiram. v1 encerra 15/03/2027. Ver compatibilidade do par geometria/textura no endpoint. Web Ultra 25 créditos, distinto do custo API. Multi-imagem 4K geométrico exige 7.5/latest. Adicional low-poly API apenas 7.5/latest.",
      "technicalFacts": [
        {
          "key": "apiModelParameter",
          "value": "meshy-7.5",
          "unit": null,
          "source": "meshModels",
          "scope": "ai_model, não URL de endpoint",
          "evidence": "vendor"
        },
        {
          "key": "textureModelFor8K",
          "value": "meshy-7",
          "unit": null,
          "source": "meshModels",
          "scope": "Textura nativa 8K, não upscale",
          "evidence": "vendor"
        },
        {
          "key": "maxInputImages",
          "value": 4,
          "unit": "images",
          "source": "meshModels",
          "scope": "Geometria",
          "evidence": "vendor"
        },
        {
          "key": "ultra4KFacesApprox",
          "value": 10000000,
          "unit": "faces",
          "source": "meshModels",
          "scope": "Possível malha 4K, não alvo garantido",
          "evidence": "vendor"
        },
        {
          "key": "ultra4KFileApprox",
          "value": 490,
          "unit": "MB",
          "source": "meshModels",
          "scope": "Exemplo de malha 4K",
          "evidence": "vendor"
        },
        {
          "key": "defaultExport",
          "value": "GLB",
          "unit": null,
          "source": "meshV2Image31",
          "scope": "API v2 imagem-para-3D",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "meshy-7-1",
      "name": "Meshy 7.1",
      "provider": "Meshy",
      "category": "3d",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K textura",
        "4K textura",
        "8K textura"
      ],
      "formats": [
        "GLB",
        "OBJ",
        "FBX",
        "STL",
        "USDZ",
        "3MF"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "text-to-3d",
        "textura",
        "multi-image-to-3d"
      ],
      "prices": [
        {
          "amount": 20,
          "unit": "créditos web/modelo",
          "source": "meshyWeb",
          "variant": "Geometria",
          "surface": "Web"
        },
        {
          "amount": 20,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Só malha",
          "surface": "API"
        },
        {
          "amount": 30,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 2K",
          "surface": "API"
        },
        {
          "amount": 30,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 4K",
          "surface": "API"
        },
        {
          "amount": 35,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 8K",
          "surface": "API"
        },
        {
          "amount": 5,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Adicional Ultra geometria",
          "surface": "API"
        },
        {
          "amount": 25,
          "unit": "créditos web/modelo",
          "source": "meshWeb31",
          "variant": "Ultra 2K/4K geometria — padrão planos pagos exceto Enterprise",
          "surface": "Web"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "meshyWeb",
        "meshyApi",
        "meshModels",
        "meshPriceCurrent",
        "rapidata3dLive",
        "rapidata3dSnapshot",
        "meshV2Models31",
        "meshV2Image31",
        "meshV2Migration31",
        "meshPrice31",
        "meshWeb31"
      ],
      "notes": "API exige Pro ou superior e consome créditos mensais do plano; pacotes adicionais disponíveis. Preço em créditos, não USD. Textura meshy-7; multi-imagem somente nos modelos suportados. API v2: ai_model e texture_model separados; target_formats seleciona exportações, padrão GLB; URLs expiram. v1 encerra 15/03/2027. Ver compatibilidade do par geometria/textura no endpoint. Web Ultra 25 créditos, distinto do custo API. Multi-imagem 4K geométrico exige 7.5/latest. Adicional low-poly API apenas 7.5/latest.",
      "technicalFacts": [
        {
          "key": "apiModelParameter",
          "value": "meshy-7.1",
          "unit": null,
          "source": "meshModels",
          "scope": "ai_model, não URL de endpoint",
          "evidence": "vendor"
        },
        {
          "key": "textureModelFor8K",
          "value": "meshy-7",
          "unit": null,
          "source": "meshModels",
          "scope": "Textura nativa 8K, não upscale",
          "evidence": "vendor"
        },
        {
          "key": "maxInputImages",
          "value": 4,
          "unit": "images",
          "source": "meshModels",
          "scope": "Geometria",
          "evidence": "vendor"
        },
        {
          "key": "defaultExport",
          "value": "GLB",
          "unit": null,
          "source": "meshV2Image31",
          "scope": "API v2 imagem-para-3D",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "meshy-6",
      "name": "Meshy 6",
      "provider": "Meshy",
      "category": "3d",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K textura",
        "4K textura",
        "8K textura"
      ],
      "formats": [
        "GLB",
        "OBJ",
        "FBX",
        "STL",
        "USDZ",
        "3MF"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "text-to-3d",
        "textura",
        "multi-image-to-3d"
      ],
      "prices": [
        {
          "amount": 20,
          "unit": "créditos web/modelo",
          "source": "meshyWeb",
          "variant": "Geometria",
          "surface": "Web"
        },
        {
          "amount": 20,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Só malha",
          "surface": "API"
        },
        {
          "amount": 30,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 2K",
          "surface": "API"
        },
        {
          "amount": 30,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 4K",
          "surface": "API"
        },
        {
          "amount": 35,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 8K",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "meshyWeb",
        "meshyApi",
        "meshModels",
        "meshPriceCurrent",
        "meshV2Models31",
        "meshV2Image31",
        "meshV2Migration31",
        "meshPrice31"
      ],
      "notes": "API exige Pro ou superior e consome créditos mensais do plano; pacotes adicionais disponíveis. Preço em créditos, não USD. Textura meshy-7; multi-imagem somente nos modelos suportados. API v2: ai_model e texture_model separados; target_formats seleciona exportações, padrão GLB; URLs expiram. v1 encerra 15/03/2027. Ver compatibilidade do par geometria/textura no endpoint.",
      "technicalFacts": [
        {
          "key": "apiModelParameter",
          "value": "meshy-6",
          "unit": null,
          "source": "meshModels",
          "scope": "ai_model, não URL de endpoint",
          "evidence": "vendor"
        },
        {
          "key": "textureModelFor8K",
          "value": "meshy-7",
          "unit": null,
          "source": "meshModels",
          "scope": "Textura nativa 8K, não upscale",
          "evidence": "vendor"
        },
        {
          "key": "maxInputImages",
          "value": 4,
          "unit": "images",
          "source": "meshModels",
          "scope": "Geometria",
          "evidence": "vendor"
        },
        {
          "key": "defaultExport",
          "value": "GLB",
          "unit": null,
          "source": "meshV2Image31",
          "scope": "API v2 imagem-para-3D",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "meshy-6-lite",
      "name": "Meshy 6 Lite",
      "provider": "Meshy",
      "category": "3d",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K textura",
        "4K textura",
        "8K textura"
      ],
      "formats": [
        "GLB",
        "OBJ",
        "FBX",
        "STL",
        "USDZ",
        "3MF"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "text-to-3d",
        "textura",
        "multi-image-to-3d"
      ],
      "prices": [
        {
          "amount": 10,
          "unit": "créditos web/modelo",
          "source": "meshyWeb",
          "variant": "Geometria",
          "surface": "Web"
        },
        {
          "amount": 5,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Só malha",
          "surface": "API"
        },
        {
          "amount": 15,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 2K",
          "surface": "API"
        },
        {
          "amount": 15,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 4K",
          "surface": "API"
        },
        {
          "amount": 20,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 8K",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "meshyWeb",
        "meshyApi",
        "meshModels",
        "meshPriceCurrent",
        "meshV2Models31",
        "meshV2Image31",
        "meshV2Migration31",
        "meshPrice31"
      ],
      "notes": "API exige Pro ou superior e consome créditos mensais do plano; pacotes adicionais disponíveis. Preço em créditos, não USD. Textura meshy-7; multi-imagem somente nos modelos suportados. API v2: ai_model e texture_model separados; target_formats seleciona exportações, padrão GLB; URLs expiram. v1 encerra 15/03/2027. Ver compatibilidade do par geometria/textura no endpoint.",
      "technicalFacts": [
        {
          "key": "apiModelParameter",
          "value": "meshy-6-lite",
          "unit": null,
          "source": "meshModels",
          "scope": "ai_model, não URL de endpoint",
          "evidence": "vendor"
        },
        {
          "key": "textureModelFor8K",
          "value": "meshy-7",
          "unit": null,
          "source": "meshModels",
          "scope": "Textura nativa 8K, não upscale",
          "evidence": "vendor"
        },
        {
          "key": "maxInputImages",
          "value": 4,
          "unit": "images",
          "source": "meshModels",
          "scope": "Geometria",
          "evidence": "vendor"
        },
        {
          "key": "defaultExport",
          "value": "GLB",
          "unit": null,
          "source": "meshV2Image31",
          "scope": "API v2 imagem-para-3D",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "meshy-t2",
      "name": "Meshy T2",
      "provider": "Meshy",
      "category": "3d",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K textura",
        "4K textura",
        "8K textura"
      ],
      "formats": [
        "GLB",
        "OBJ",
        "FBX",
        "STL",
        "USDZ",
        "3MF"
      ],
      "capabilities": [
        "smart topology",
        "mesh",
        "text-to-3d",
        "image-to-3d",
        "textura"
      ],
      "prices": [
        {
          "amount": 15,
          "unit": "créditos web/modelo",
          "source": "meshyWeb",
          "variant": "Smart topology",
          "surface": "Web"
        },
        {
          "amount": 5,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Só malha",
          "surface": "API"
        },
        {
          "amount": 15,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 2K",
          "surface": "API"
        },
        {
          "amount": 15,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 4K",
          "surface": "API"
        },
        {
          "amount": 20,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 8K",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "meshyWeb",
        "meshyApi",
        "meshModels",
        "meshPriceCurrent",
        "meshV2Models31",
        "meshV2Image31",
        "meshV2Migration31",
        "meshPrice31"
      ],
      "notes": "API exige Pro ou superior e consome créditos mensais do plano; pacotes adicionais disponíveis. Preço em créditos, não USD. Textura meshy-7; multi-imagem somente nos modelos suportados. API v2: ai_model e texture_model separados; target_formats seleciona exportações, padrão GLB; URLs expiram. v1 encerra 15/03/2027. Ver compatibilidade do par geometria/textura no endpoint.",
      "technicalFacts": [
        {
          "key": "apiModelParameter",
          "value": "meshy-t2",
          "unit": null,
          "source": "meshModels",
          "scope": "ai_model, não URL de endpoint",
          "evidence": "vendor"
        },
        {
          "key": "textureModelFor8K",
          "value": "meshy-7",
          "unit": null,
          "source": "meshModels",
          "scope": "Textura nativa 8K, não upscale",
          "evidence": "vendor"
        },
        {
          "key": "maxInputImages",
          "value": 1,
          "unit": "images",
          "source": "meshModels",
          "scope": "Geometria",
          "evidence": "vendor"
        },
        {
          "key": "defaultExport",
          "value": "GLB",
          "unit": null,
          "source": "meshV2Image31",
          "scope": "API v2 imagem-para-3D",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "meshy-t2-5",
      "name": "Meshy T2.5",
      "provider": "Meshy",
      "category": "3d",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K textura",
        "4K textura",
        "8K textura"
      ],
      "formats": [
        "GLB",
        "OBJ",
        "FBX",
        "STL",
        "USDZ",
        "3MF"
      ],
      "capabilities": [
        "smart topology",
        "mesh",
        "text-to-3d",
        "image-to-3d",
        "textura"
      ],
      "prices": [
        {
          "amount": 15,
          "unit": "créditos web/modelo",
          "source": "meshyWeb",
          "variant": "Smart topology",
          "surface": "Web"
        },
        {
          "amount": 5,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Só malha",
          "surface": "API"
        },
        {
          "amount": 15,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 2K",
          "surface": "API"
        },
        {
          "amount": 15,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 4K",
          "surface": "API"
        },
        {
          "amount": 20,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 8K",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "meshyWeb",
        "meshyApi",
        "meshModels",
        "meshPriceCurrent",
        "meshV2Models31",
        "meshV2Image31",
        "meshV2Migration31",
        "meshPrice31"
      ],
      "notes": "API exige Pro ou superior e consome créditos mensais do plano; pacotes adicionais disponíveis. Preço em créditos, não USD. Textura meshy-7; multi-imagem somente nos modelos suportados. API v2: ai_model e texture_model separados; target_formats seleciona exportações, padrão GLB; URLs expiram. v1 encerra 15/03/2027. Ver compatibilidade do par geometria/textura no endpoint.",
      "technicalFacts": [
        {
          "key": "apiModelParameter",
          "value": "meshy-t2.5",
          "unit": null,
          "source": "meshModels",
          "scope": "ai_model, não URL de endpoint",
          "evidence": "vendor"
        },
        {
          "key": "textureModelFor8K",
          "value": "meshy-7",
          "unit": null,
          "source": "meshModels",
          "scope": "Textura nativa 8K, não upscale",
          "evidence": "vendor"
        },
        {
          "key": "maxInputImages",
          "value": 1,
          "unit": "images",
          "source": "meshModels",
          "scope": "Geometria",
          "evidence": "vendor"
        },
        {
          "key": "defaultExport",
          "value": "GLB",
          "unit": null,
          "source": "meshV2Image31",
          "scope": "API v2 imagem-para-3D",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "tripo-h3-1",
      "name": "Tripo H3.1",
      "provider": "Tripo",
      "category": "3d",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "GLB",
        "FBX (quad)"
      ],
      "capabilities": [
        "text-to-3d",
        "image-to-3d",
        "mesh",
        "textura",
        "multi-image-to-3d",
        "PBR",
        "quad",
        "smart low-poly"
      ],
      "prices": [
        {
          "amount": 0.1,
          "unit": "USD/modelo",
          "source": "tripoPrice31",
          "variant": "Texto sem textura",
          "surface": "API"
        },
        {
          "amount": 0.2,
          "unit": "USD/modelo",
          "source": "tripoPrice31",
          "variant": "Texto standard",
          "surface": "API"
        },
        {
          "amount": 0.2,
          "unit": "USD/modelo",
          "source": "tripoPrice31",
          "variant": "Imagem/multiview sem textura",
          "surface": "API"
        },
        {
          "amount": 0.3,
          "unit": "USD/modelo",
          "source": "tripoPrice31",
          "variant": "Imagem/multiview standard",
          "surface": "API"
        },
        {
          "amount": 0.1,
          "unit": "USD/modelo",
          "source": "tripoPrice31",
          "variant": "Adicional HD textura",
          "surface": "API"
        },
        {
          "amount": 0.2,
          "unit": "USD/modelo",
          "source": "tripoPrice31",
          "variant": "Adicional 8K",
          "surface": "API"
        },
        {
          "amount": 0.2,
          "unit": "USD/modelo",
          "source": "tripoPrice31",
          "variant": "Adicional HD geometria",
          "surface": "API"
        },
        {
          "amount": 0.05,
          "unit": "USD/modelo",
          "source": "tripoPrice31",
          "variant": "Adicional quad",
          "surface": "API"
        },
        {
          "amount": 0.1,
          "unit": "USD/modelo",
          "source": "tripoPrice31",
          "variant": "Adicional smart low-poly",
          "surface": "API"
        },
        {
          "amount": 0.2,
          "unit": "USD/modelo",
          "source": "tripoPrice31",
          "variant": "Adicional partes",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "tripoApi",
        "rapidata3dLive",
        "rapidata3dSnapshot",
        "tripoPrice31",
        "tripo35Spec31",
        "tripoHDocs31"
      ],
      "notes": "1 crédito API = US$0,01; H3.5 tem preços preview, não herdar H3.1. Correção: texto e imagem/multiview não custam igual. H3.1 permanece disponível e suporta quad/smart low-poly; confirmar combinações permitidas na API.",
      "apiId": "v3.1-20260211"
    },
    {
      "id": "tripo-h3-5",
      "name": "Tripo H3.5 Preview",
      "provider": "Tripo",
      "category": "3d",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "Textura até 8K"
      ],
      "formats": [
        "GLB"
      ],
      "capabilities": [
        "text-to-3d",
        "image-to-3d",
        "mesh",
        "textura",
        "multi-image-to-3d",
        "PBR",
        "decomposição de partes",
        "UV"
      ],
      "prices": [
        {
          "amount": 0.3,
          "unit": "USD/modelo",
          "source": "tripoHDocs31",
          "variant": "Standard — Sem textura",
          "surface": "API"
        },
        {
          "amount": 0.4,
          "unit": "USD/modelo",
          "source": "tripoHDocs31",
          "variant": "Standard — Standard / Fast",
          "surface": "API"
        },
        {
          "amount": 0.5,
          "unit": "USD/modelo",
          "source": "tripoHDocs31",
          "variant": "Standard — Detailed",
          "surface": "API"
        },
        {
          "amount": 0.6,
          "unit": "USD/modelo",
          "source": "tripoHDocs31",
          "variant": "Standard — Extreme 8K",
          "surface": "API"
        },
        {
          "amount": 0.45,
          "unit": "USD/modelo",
          "source": "tripoHDocs31",
          "variant": "Detailed — Sem textura",
          "surface": "API"
        },
        {
          "amount": 0.55,
          "unit": "USD/modelo",
          "source": "tripoHDocs31",
          "variant": "Detailed — Standard / Fast",
          "surface": "API"
        },
        {
          "amount": 0.65,
          "unit": "USD/modelo",
          "source": "tripoHDocs31",
          "variant": "Detailed — Detailed",
          "surface": "API"
        },
        {
          "amount": 0.75,
          "unit": "USD/modelo",
          "source": "tripoHDocs31",
          "variant": "Detailed — Extreme 8K",
          "surface": "API"
        },
        {
          "amount": 0.6,
          "unit": "USD/modelo",
          "source": "tripoHDocs31",
          "variant": "Standard — partes, sem textura",
          "surface": "API"
        },
        {
          "amount": 0.75,
          "unit": "USD/modelo",
          "source": "tripoHDocs31",
          "variant": "Detailed — partes, sem textura",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "tripoApi",
        "tripo35Spec31",
        "tripoPrice31",
        "tripoHDocs31",
        "tripoChanges31"
      ],
      "notes": "H3.5 GA confirmado no changelog de dezembro; snapshot v3.5-20261108 não é data de GA. Texto/imagem/multiview têm mesmo preço por configuração. Partes requerem textura e PBR desligados; quad e smart low-poly indisponíveis na geração H3.5. Upscale de entrada sem adicional. Retopologia e conversão são endpoints separados. Não implica malha pronta para impressão.",
      "apiId": "v3.5-20261108",
      "technicalFacts": [
        {
          "key": "standardFaceMax",
          "value": 2000000,
          "unit": "faces",
          "source": "tripo35Spec31",
          "scope": "triângulos",
          "evidence": "vendor"
        },
        {
          "key": "detailedFaceMax",
          "value": 5000000,
          "unit": "faces",
          "source": "tripo35Spec31",
          "scope": "geometry_quality=detailed",
          "evidence": "vendor"
        },
        {
          "key": "concurrency",
          "value": 10,
          "unit": "tarefas",
          "source": "tripo35Spec31",
          "scope": "limite H-series publicado",
          "evidence": "vendor"
        },
        {
          "key": "textMax",
          "value": 1024,
          "unit": "caracteres",
          "source": "tripo35Spec31",
          "scope": "texto-para-3D",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "nemotron-3-5-transcribe",
      "name": "Nemotron 3.5 Transcribe",
      "provider": "NVIDIA",
      "category": "transcription",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "diarização"
      ],
      "prices": [
        {
          "amount": 2,
          "unit": "USD/1000 min áudio",
          "source": "aaSTTNvidia",
          "variant": "DeepInfra",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaSTT",
        "aaSTTNvidia"
      ],
      "notes": "Resultados WDER do snapshot de 10/12; inglês, 2–8 falantes. Não confundir com WER. Endpoint DeepInfra: AA WER 3.42%; fator de velocidade 107.2× (áudio/tempo de processamento, amostra 10 min, não Colab). Requisitos de execução não verificados; não presumir compatibilidade Colab."
    },
    {
      "id": "voxtral-small-transcribe-3",
      "name": "Voxtral Small Transcribe 3",
      "provider": "Mistral",
      "category": "transcription",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "diarização"
      ],
      "prices": [
        {
          "amount": 4,
          "unit": "USD/1000 min áudio",
          "source": "aaSTTNvidia",
          "variant": "Endpoint do provedor",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaSTT",
        "aaSTTNvidia"
      ],
      "notes": "Resultados WDER do snapshot de 10/12; inglês, 2–8 falantes. Não confundir com WER. Endpoint do provedor: AA WER 2.09%; fator de velocidade 67.2× (áudio/tempo de processamento, amostra 10 min, não Colab)."
    },
    {
      "id": "assemblyai-stt-3-7",
      "name": "AssemblyAI STT 3.7",
      "provider": "AssemblyAI",
      "category": "transcription",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "diarização"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaSTT"
      ],
      "notes": "Resultados WDER do snapshot de 10/12; inglês, 2–8 falantes. Não confundir com WER."
    },
    {
      "id": "muse-voice-transcribe",
      "name": "Muse Voice Transcribe",
      "provider": "Meta",
      "category": "transcription",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "diarização"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaSTT"
      ],
      "notes": "Resultados WDER do snapshot de 10/12; inglês, 2–8 falantes. Não confundir com WER."
    },
    {
      "id": "z-image-turbo",
      "name": "Z-Image Turbo",
      "provider": "Alibaba Tongyi",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "zImage",
          "quality": "8 NFEs; texto em chinês/inglês",
          "evidence": "vendor",
          "precision": null,
          "speed": "Fornecedor: sub-segundo em H800 (8 NFEs); não transferível a T4/L4.",
          "runtime": "Diffusers / Z-Image",
          "notes": "16 GB declarado; para GPUs menores há offload, ver documentação."
        }
      ],
      "sourceIds": [
        "zImage"
      ],
      "parametersBillions": 6,
      "notes": "8 NFEs; texto em chinês/inglês"
    },
    {
      "id": "z-image-base",
      "name": "Z-Image Base",
      "provider": "Alibaba Tongyi",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "zImage"
      ],
      "parametersBillions": 6,
      "notes": "Geração não destilada Requisitos de execução não verificados; não presumir compatibilidade Colab."
    },
    {
      "id": "qwen-image-open",
      "name": "Qwen-Image (checkpoint aberto) ",
      "provider": "Alibaba",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "qwenImageCard",
        "qwenImage"
      ],
      "parametersBillions": 20,
      "notes": "Geração, texto, edição por checkpoint específico Requisitos de execução não verificados; não presumir compatibilidade Colab."
    },
    {
      "id": "fun-realtime-asr-preview",
      "name": "Fun-Realtime-ASR Preview",
      "provider": "Alibaba",
      "category": "transcription",
      "status": "preview",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaSTT"
      ]
    },
    {
      "id": "mai-transcribe-2-5",
      "name": "MAI-Transcribe 2.5",
      "provider": "Microsoft",
      "category": "transcription",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaSTT"
      ]
    },
    {
      "id": "scribe-v3",
      "name": "Scribe v3",
      "provider": "ElevenLabs",
      "category": "transcription",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaSTT"
      ]
    },
    {
      "id": "xing-audio-4-asr",
      "name": "Xing Audio 4.0 ASR Preview",
      "provider": "Xing Audio",
      "category": "transcription",
      "status": "preview",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaSTT"
      ]
    },
    {
      "id": "mai-transcribe-2",
      "name": "MAI-Transcribe 2",
      "provider": "Microsoft",
      "category": "transcription",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaSTT"
      ]
    },
    {
      "id": "sov-transcribe-1",
      "name": "SOV-Transcribe-1",
      "provider": "Salesforce",
      "category": "transcription",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "aaSTT"
      ],
      "notes": " Requisitos de execução não verificados; não presumir compatibilidade Colab."
    },
    {
      "id": "voxtral-small",
      "name": "Voxtral Small",
      "provider": "Mistral",
      "category": "transcription",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text"
      ],
      "prices": [
        {
          "amount": 4,
          "unit": "USD/1000 min áudio",
          "source": "aaSTTNvidia",
          "variant": "Endpoint do provedor",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaSTT",
        "aaSTTNvidia"
      ],
      "notes": " Endpoint do provedor: AA WER 2.77%; fator de velocidade 61.6× (áudio/tempo de processamento, amostra 10 min, não Colab). Requisitos de execução não verificados; não presumir compatibilidade Colab."
    },
    {
      "id": "grok-voice-transcribe-2",
      "name": "Grok Voice Transcribe 2.0",
      "provider": "xAI",
      "category": "transcription",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text"
      ],
      "prices": [
        {
          "amount": 1.67,
          "unit": "USD/1000 min áudio",
          "source": "aaSTTNvidia",
          "variant": "Endpoint do provedor",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaSTT",
        "aaSTTNvidia"
      ],
      "notes": " Endpoint do provedor: AA WER 2.29%; fator de velocidade 176.1× (áudio/tempo de processamento, amostra 10 min, não Colab)."
    },
    {
      "id": "voxtral-mini-transcribe-3",
      "name": "Voxtral Mini Transcribe 3",
      "provider": "Mistral",
      "category": "transcription",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text"
      ],
      "prices": [
        {
          "amount": 3.5,
          "unit": "USD/1000 min áudio",
          "source": "aaSTTNvidia",
          "variant": "Endpoint do provedor",
          "surface": "Referência AA"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "aaSTT",
        "aaSTTNvidia"
      ],
      "notes": " Endpoint do provedor: AA WER 2.22%; fator de velocidade 73.9× (áudio/tempo de processamento, amostra 10 min, não Colab)."
    },
    {
      "id": "suno-v6-wild",
      "name": "Suno v6-wild",
      "provider": "Suno",
      "category": "music",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music",
        "vocais",
        "instrumental"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "sunoV6",
        "sunoPricing"
      ],
      "duration": "até 8 min",
      "notes": "Variante experimental, Pro/Premier; não herda Elo do v6."
    },
    {
      "id": "gpt-realtime-2-1",
      "name": "GPT Realtime 2.1",
      "provider": "OpenAI",
      "category": "speech",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-speech",
        "streaming",
        "diálogo"
      ],
      "prices": [
        {
          "amount": 32,
          "unit": "USD/1M tokens áudio entrada",
          "source": "openaiPrice",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 64,
          "unit": "USD/1M tokens áudio saída",
          "source": "openaiPrice",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 4,
          "unit": "USD/1M tokens texto entrada",
          "source": "openaiPrice",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 24,
          "unit": "USD/1M tokens texto saída",
          "source": "openaiPrice",
          "variant": "Standard",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "openaiPrice",
        "openaiRealtime",
        "openaiProvenance"
      ],
      "apiId": "gpt-realtime-2.1",
      "notes": "Interação de voz em tempo real, não TTS isolado; idiomas e latência por modalidade pendentes."
    },
    {
      "id": "gpt-realtime-2-1-mini",
      "name": "GPT Realtime 2.1 Mini",
      "provider": "OpenAI",
      "category": "speech",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-speech",
        "streaming",
        "diálogo"
      ],
      "prices": [
        {
          "amount": 10,
          "unit": "USD/1M tokens áudio entrada",
          "source": "openaiPrice",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 20,
          "unit": "USD/1M tokens áudio saída",
          "source": "openaiPrice",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 0.6,
          "unit": "USD/1M tokens texto entrada",
          "source": "openaiPrice",
          "variant": "Standard",
          "surface": "API"
        },
        {
          "amount": 2.4,
          "unit": "USD/1M tokens texto saída",
          "source": "openaiPrice",
          "variant": "Standard",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "openaiPrice",
        "openaiRealtime",
        "openaiProvenance"
      ],
      "apiId": "gpt-realtime-2.1-mini",
      "notes": "Interação de voz em tempo real, não TTS isolado; idiomas e latência por modalidade pendentes."
    },
    {
      "id": "qwen-audio-3-1-tts-flash",
      "name": "Qwen Audio 3.1 TTS Flash",
      "provider": "Alibaba",
      "category": "speech",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [
        "zh",
        "en",
        "ja",
        "ko",
        "ru",
        "fr",
        "de",
        "pt",
        "th",
        "id",
        "vi",
        "es",
        "it",
        "ms",
        "fil",
        "ar",
        "bg",
        "nl",
        "hu",
        "ro",
        "da",
        "hr",
        "el",
        "cs",
        "no",
        "sv",
        "hi",
        "sk",
        "fi",
        "ur",
        "sr",
        "es-MX",
        "lt",
        "lv",
        "tr",
        "fa",
        "he",
        "mn",
        "sl",
        "az",
        "pl",
        "ca",
        "km",
        "pt-BR",
        "lo",
        "ka",
        "af",
        "ne",
        "be",
        "ml",
        "lb",
        "sq",
        "ta",
        "si",
        "te",
        "et",
        "ceb",
        "bs",
        "my",
        "hy",
        "la",
        "is",
        "mt",
        "sw",
        "kk",
        "crs",
        "uk"
      ],
      "languageCount": 67,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "clonagem de voz"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "qwenAudioLang"
      ],
      "released": "2026-09",
      "languagesPartial": true,
      "notes": "Lista de idiomas/dialetos para clonagem; voz selecionada pode ter restrições."
    },
    {
      "id": "meshy-t3-preview",
      "name": "Meshy T3 Preview",
      "provider": "Meshy",
      "category": "3d",
      "status": "preview",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K textura",
        "4K textura",
        "8K textura"
      ],
      "formats": [
        "GLB",
        "OBJ",
        "FBX",
        "STL",
        "USDZ",
        "3MF"
      ],
      "capabilities": [
        "smart topology",
        "mesh",
        "text-to-3d",
        "image-to-3d",
        "textura"
      ],
      "prices": [
        {
          "amount": 10,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Só malha",
          "surface": "API"
        },
        {
          "amount": 20,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 2K",
          "surface": "API"
        },
        {
          "amount": 20,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 4K",
          "surface": "API"
        },
        {
          "amount": 25,
          "unit": "créditos API/requisição",
          "source": "meshPriceCurrent",
          "variant": "Malha + textura 8K",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "meshyApi",
        "meshModels",
        "meshPriceCurrent",
        "meshV2Models31",
        "meshV2Image31",
        "meshV2Migration31",
        "meshPrice31"
      ],
      "notes": "API exige Pro ou superior e consome créditos mensais do plano; pacotes adicionais disponíveis. Preço em créditos, não USD. Textura meshy-7; multi-imagem somente nos modelos suportados. API v2: ai_model e texture_model separados; target_formats seleciona exportações, padrão GLB; URLs expiram. v1 encerra 15/03/2027. Ver compatibilidade do par geometria/textura no endpoint.",
      "technicalFacts": [
        {
          "key": "apiModelParameter",
          "value": "meshy-t3-preview",
          "unit": null,
          "source": "meshModels",
          "scope": "ai_model, não URL de endpoint",
          "evidence": "vendor"
        },
        {
          "key": "textureModelFor8K",
          "value": "meshy-7",
          "unit": null,
          "source": "meshModels",
          "scope": "Textura nativa 8K, não upscale",
          "evidence": "vendor"
        },
        {
          "key": "maxInputImages",
          "value": 1,
          "unit": "images",
          "source": "meshModels",
          "scope": "Geometria",
          "evidence": "vendor"
        },
        {
          "key": "defaultExport",
          "value": "GLB",
          "unit": null,
          "source": "meshV2Image31",
          "scope": "API v2 imagem-para-3D",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "chatterbox-multilingual-v3",
      "name": "Chatterbox Multilingual V3",
      "provider": "Resemble AI",
      "category": "speech",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [
        "ar",
        "da",
        "de",
        "el",
        "en",
        "es",
        "fi",
        "fr",
        "he",
        "hi",
        "it",
        "ja",
        "ko",
        "ms",
        "nl",
        "no",
        "pl",
        "pt",
        "ru",
        "sv",
        "sw",
        "tr",
        "zh"
      ],
      "languageCount": 23,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "clonagem de voz",
        "voice cloning"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 4,
          "source": "chatterbox",
          "quality": "Fala batch 1",
          "evidence": "estimate",
          "precision": null,
          "runtime": "Chatterbox",
          "notes": "Planejamento, não medição.",
          "speed": null
        }
      ],
      "sourceIds": [
        "chatterbox",
        "chatterboxCode",
        "chatterboxReadme"
      ],
      "parametersBillions": 0.5,
      "notes": "V3 23 idiomas documentados; clones regionais separados.",
      "languagesPartial": true,
      "watermarkPolicy": "chatterbox-perth"
    },
    {
      "id": "chatterbox-turbo",
      "name": "Chatterbox Turbo",
      "provider": "Resemble AI",
      "category": "speech",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [
        "en"
      ],
      "languageCount": 1,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "clonagem de voz"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 4,
          "source": "chatterbox",
          "quality": "Fala inglês batch 1",
          "evidence": "estimate",
          "precision": null,
          "runtime": "Chatterbox",
          "notes": "Planejamento, não medição.",
          "speed": null
        }
      ],
      "sourceIds": [
        "chatterbox",
        "chatterboxReadme"
      ],
      "parametersBillions": 0.35,
      "watermarkPolicy": "chatterbox-perth"
    },
    {
      "id": "f5-tts-base",
      "name": "F5-TTS Base",
      "provider": "SWivid",
      "category": "speech",
      "status": "released",
      "openWeights": true,
      "license": "CC-BY-NC-4.0 (pesos)",
      "languages": [
        "zh",
        "en"
      ],
      "languageCount": 2,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "clonagem de voz"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 6,
          "source": "f5TTS",
          "quality": "Fala batch 1",
          "evidence": "estimate",
          "precision": null,
          "runtime": "f5-tts",
          "notes": "Planejamento; idiomas extras dependem de fine-tune.",
          "speed": null
        }
      ],
      "sourceIds": [
        "f5TTS"
      ]
    },
    {
      "id": "hunyuanvideo-1-5",
      "name": "HunyuanVideo 1.5",
      "provider": "Tencent",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "480p",
        "720p"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 14,
          "source": "hyVideo15",
          "quality": "Inferência com offloading",
          "evidence": "vendor",
          "precision": "offload",
          "runtime": "HunyuanVideo-1.5",
          "notes": "Mínimo publicado; não confirma T4.",
          "speed": null
        }
      ],
      "sourceIds": [
        "hyVideo15"
      ],
      "parametersBillions": 8.3
    },
    {
      "id": "hunyuanvideo-1",
      "name": "HunyuanVideo",
      "provider": "Tencent",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "960×544",
        "1280×720"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 45,
          "source": "hyVideo",
          "quality": "960×544, 129 frames",
          "evidence": "vendor",
          "precision": null,
          "runtime": "HunyuanVideo",
          "notes": "Mínimo declarado.",
          "speed": null
        },
        {
          "vramGb": 60,
          "source": "hyVideo",
          "quality": "1280×720, 129 frames",
          "evidence": "vendor",
          "precision": null,
          "runtime": "HunyuanVideo",
          "notes": "Mínimo declarado.",
          "speed": null
        }
      ],
      "sourceIds": [
        "hyVideo"
      ]
    },
    {
      "id": "cogvideox-2b",
      "name": "CogVideoX 2B",
      "provider": "Z.ai",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "720×480"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 12.5,
          "source": "cogDiffusers",
          "quality": "Receita Diffusers",
          "evidence": "vendor",
          "precision": "FP16",
          "runtime": "Diffusers",
          "notes": "VRAM publicada; configuração do guia.",
          "speed": null
        },
        {
          "vramGb": 7.8,
          "source": "cogDiffusers",
          "quality": "Receita quantizada Diffusers",
          "evidence": "vendor",
          "precision": "INT8 torchao",
          "runtime": "Diffusers",
          "notes": "Runtime/arquitetura devem ser compatíveis.",
          "speed": null
        }
      ],
      "sourceIds": [
        "cogDiffusers"
      ],
      "parametersBillions": 2
    },
    {
      "id": "cogvideox-5b",
      "name": "CogVideoX 5B",
      "provider": "Z.ai",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "720×480"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 20.7,
          "source": "cogDiffusers",
          "quality": "Receita Diffusers",
          "evidence": "vendor",
          "precision": "BF16",
          "runtime": "Diffusers",
          "notes": "VRAM publicada; GPU BF16.",
          "speed": null
        },
        {
          "vramGb": 11.4,
          "source": "cogDiffusers",
          "quality": "Receita quantizada Diffusers",
          "evidence": "vendor",
          "precision": "INT8 torchao",
          "runtime": "Diffusers",
          "notes": "Runtime/arquitetura devem ser compatíveis.",
          "speed": null
        }
      ],
      "sourceIds": [
        "cogDiffusers"
      ],
      "parametersBillions": 5
    },
    {
      "id": "musicgen-small",
      "name": "MusicGen Small",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 4,
          "source": "musicGenCard",
          "quality": "Música curta batch 1",
          "evidence": "estimate",
          "precision": null,
          "runtime": "AudioCraft / Transformers",
          "notes": "Planejamento, não medição.",
          "speed": null
        }
      ],
      "sourceIds": [
        "musicGenCard",
        "musicgenCard",
        "musicgenDocs"
      ],
      "parametersBillions": 0.3,
      "technicalFacts": [
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        },
        {
          "key": "weightLicense",
          "value": "CC BY-NC 4.0",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 32000,
          "unit": "Hz",
          "source": "musicgenDocs",
          "scope": "AudioCraft MusicGen",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "musicgen-medium",
      "name": "MusicGen Medium",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "musicGen",
          "quality": "Inferência",
          "evidence": "vendor",
          "precision": null,
          "runtime": "AudioCraft",
          "notes": "Memória recomendada no guia.",
          "speed": null
        }
      ],
      "sourceIds": [
        "musicGen",
        "musicGenCard",
        "musicgenCard",
        "musicgenDocs"
      ],
      "parametersBillions": 1.5,
      "technicalFacts": [
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        },
        {
          "key": "weightLicense",
          "value": "CC BY-NC 4.0",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 32000,
          "unit": "Hz",
          "source": "musicgenDocs",
          "scope": "AudioCraft MusicGen",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "musicgen-melody",
      "name": "MusicGen Melody",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music",
        "melody-to-music"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "musicGen",
          "quality": "Inferência com melodia",
          "evidence": "vendor",
          "precision": null,
          "runtime": "AudioCraft",
          "notes": "Memória recomendada no guia.",
          "speed": null
        }
      ],
      "sourceIds": [
        "musicGen",
        "musicGenCard",
        "musicgenCard",
        "musicgenDocs"
      ],
      "parametersBillions": 1.5,
      "technicalFacts": [
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        },
        {
          "key": "weightLicense",
          "value": "CC BY-NC 4.0",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 32000,
          "unit": "Hz",
          "source": "musicgenDocs",
          "scope": "AudioCraft MusicGen",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "musicgen-large",
      "name": "MusicGen Large",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 24,
          "source": "musicGenCard",
          "quality": "Música curta batch 1",
          "evidence": "estimate",
          "precision": null,
          "runtime": "AudioCraft",
          "notes": "Planejamento, não medição.",
          "speed": null
        }
      ],
      "sourceIds": [
        "musicGenCard",
        "musicgenCard",
        "musicgenDocs"
      ],
      "parametersBillions": 3.3,
      "technicalFacts": [
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        },
        {
          "key": "weightLicense",
          "value": "CC BY-NC 4.0",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 32000,
          "unit": "Hz",
          "source": "musicgenDocs",
          "scope": "AudioCraft MusicGen",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "stable-audio-open-1",
      "name": "Stable Audio Open 1.0",
      "provider": "Stability AI",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "Stability AI Community License",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "44,1 kHz estéreo"
      ],
      "capabilities": [
        "text-to-audio",
        "efeitos sonoros"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "stableAudioOpen",
          "quality": "Áudio curto",
          "evidence": "estimate",
          "precision": null,
          "runtime": "stable-audio-tools / Diffusers",
          "notes": "Planejamento; não é modelo de canções completas.",
          "speed": null
        }
      ],
      "sourceIds": [
        "stableAudioOpen"
      ],
      "duration": "até 47 s"
    },
    {
      "id": "sdxl-base-1",
      "name": "Stable Diffusion XL 1.0 Base",
      "provider": "Stability AI",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "CreativeML Open RAIL++-M",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1024×1024"
      ],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 8,
          "source": "sdxl",
          "quality": "1024px, batch 1",
          "evidence": "estimate",
          "precision": "FP16/offload",
          "runtime": "Diffusers",
          "notes": "Planejamento; VRAM depende do pipeline.",
          "speed": null
        }
      ],
      "sourceIds": [
        "sdxl"
      ]
    },
    {
      "id": "sdxl-turbo",
      "name": "SDXL Turbo",
      "provider": "Stability AI",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "Consultar licença Stability AI",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "512×512"
      ],
      "formats": [],
      "capabilities": [
        "text-to-image",
        "image-to-image"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 8,
          "source": "sdxlTurbo",
          "quality": "512px, 1–4 passos",
          "evidence": "estimate",
          "precision": "FP16",
          "runtime": "Diffusers",
          "notes": "Planejamento; número de passos não é latência medida.",
          "speed": null
        }
      ],
      "sourceIds": [
        "sdxlTurbo"
      ],
      "qualityModes": [
        "1–4 steps"
      ]
    },
    {
      "id": "flux-1-schnell",
      "name": "FLUX.1 Schnell",
      "provider": "Black Forest Labs",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1024×1024"
      ],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 24,
          "source": "flux1Schnell",
          "quality": "1024px, offload / dtype adequado",
          "evidence": "estimate",
          "precision": "BF16",
          "runtime": "Diffusers",
          "notes": "Pesos e encoders exigem memória adicional; T4 não BF16 nativo.",
          "speed": null
        }
      ],
      "sourceIds": [
        "flux1Schnell"
      ],
      "parametersBillions": 12,
      "qualityModes": [
        "1–4 steps"
      ]
    },
    {
      "id": "spar3d",
      "name": "Stable Point-Aware 3D (SPAR3D)",
      "provider": "Stability AI",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "Stability AI Community License",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "GLB"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "textura",
        "UV mapping",
        "remesh",
        "point-cloud editing"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 10.5,
          "source": "spar3d",
          "quality": "Padrão, imagem → malha",
          "evidence": "vendor",
          "precision": null,
          "speed": "0,7 s no paper SPAR3D, não medição Colab",
          "runtime": "SPAR3D",
          "notes": "Requisito publicado; não é teste no Colab."
        },
        {
          "vramGb": 7,
          "source": "spar3d",
          "quality": "Modo low VRAM; mais lento",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "SPAR3D",
          "notes": "SPAR3D_LOW_VRAM=1; consumo aproximado, não teste Colab."
        }
      ],
      "sourceIds": [
        "spar3d",
        "spar3dCard",
        "spar3dPaper"
      ],
      "notes": "Documentação contém valores conflitantes (6 GB na seção de exemplo e 10,5 GB na seção de memória); usa-se a seção explícita de VRAM, com modo reduzido de ~7 GB.",
      "technicalFacts": [
        {
          "key": "commercialLicenseRevenueThreshold",
          "value": 1000000,
          "unit": "USD/ano",
          "source": "spar3dCard",
          "scope": "Acima ou igual: licença enterprise para uso comercial",
          "evidence": "vendor"
        },
        {
          "key": "reconstructionSeconds",
          "value": 0.7,
          "unit": "s",
          "source": "spar3dPaper",
          "scope": "Inferência no paper; GPU e escopo não transferíveis ao Colab",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "triposg-1-5b",
      "name": "TripoSG 1.5B",
      "provider": "Tripo / VAST",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "MIT (checkpoint; dependências com termos próprios)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "mesh"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 8,
          "source": "tripoSG",
          "quality": "Geometria a partir de imagem",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "TripoSG",
          "notes": "Requisito publicado; não é teste no Colab."
        }
      ],
      "sourceIds": [
        "tripoSG",
        "tripoSGCard",
        "hunyuan21"
      ],
      "parametersBillions": 1.5,
      "released": "2025-03",
      "notes": "A implementação inclui componentes de terceiros; verificar termos separadamente.",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "VAST-AI/TripoSG",
          "unit": null,
          "source": "tripoSGCard",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "latentTokens",
          "value": 2048,
          "unit": "tokens",
          "source": "tripoSG",
          "scope": "Treinamento",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "instantmesh",
      "name": "InstantMesh",
      "provider": "TencentARC",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "multi-view reconstruction"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "instantMesh",
        "spar3dPaper"
      ],
      "notes": "Código Apache-2.0; licença dos pesos e dependências não confirmada separadamente.",
      "technicalFacts": [
        {
          "key": "codeLicense",
          "value": "Apache-2.0",
          "unit": null,
          "source": "instantMesh",
          "scope": "Código",
          "evidence": "vendor"
        },
        {
          "key": "architecture",
          "value": "LRM/Instant3D",
          "unit": null,
          "source": "instantMesh",
          "scope": "Reconstrução",
          "evidence": "vendor"
        },
        {
          "key": "pythonMinimum",
          "value": "3.10",
          "unit": null,
          "source": "instantMesh",
          "scope": "Ambiente recomendado",
          "evidence": "vendor"
        },
        {
          "key": "cudaMinimum",
          "value": "12.1",
          "unit": null,
          "source": "instantMesh",
          "scope": "Ambiente recomendado",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "triposplat",
      "name": "TripoSplat",
      "provider": "VAST",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "MIT",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "Gaussian Splatting"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "tripoSplat"
      ],
      "notes": "Código e pesos MIT, conforme README; requisitos não verificados.",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "VAST-AI/TripoSplat",
          "unit": null,
          "source": "tripoSplat",
          "scope": "Pesos",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "meshy-texture-7",
      "name": "Meshy 7 (textura)",
      "provider": "Meshy",
      "category": "3d",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K textura",
        "4K textura",
        "8K textura"
      ],
      "formats": [],
      "capabilities": [
        "textura",
        "retexture"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "meshModels"
      ],
      "notes": "Modelo de textura, separado da geometria.",
      "technicalFacts": [
        {
          "key": "nativeTextureMax",
          "value": 8192,
          "unit": "px",
          "source": "meshModels",
          "scope": "Textura de cor base",
          "evidence": "vendor"
        },
        {
          "key": "apiModelParameter",
          "value": "meshy-7",
          "unit": null,
          "source": "meshModels",
          "scope": "Modelo de textura",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "meshy-texture-n1",
      "name": "Meshy N1 (textura)",
      "provider": "Meshy",
      "category": "3d",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K textura"
      ],
      "formats": [],
      "capabilities": [
        "textura",
        "retexture"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "meshModels"
      ],
      "notes": "Modelo de textura, separado da geometria.",
      "technicalFacts": [
        {
          "key": "nativeTextureMax",
          "value": 2048,
          "unit": "px",
          "source": "meshModels",
          "scope": "Textura de cor base",
          "evidence": "vendor"
        },
        {
          "key": "apiModelParameter",
          "value": "meshy-n1",
          "unit": null,
          "source": "meshModels",
          "scope": "Modelo de textura",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "mochi-1-preview",
      "name": "Mochi 1 Preview",
      "provider": "Genmo",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "480p"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "mochi"
      ],
      "parametersBillions": 10,
      "technicalFacts": [
        {
          "key": "architecture",
          "value": "AsymmDiT",
          "unit": null,
          "source": "mochi",
          "scope": "Modelo de vídeo",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "ltx-video-0-9-8-2b-distilled",
      "name": "LTX-Video 0.9.8 2B Distilled",
      "provider": "Lightricks",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "ltxLegacy"
      ],
      "parametersBillions": 2,
      "notes": "Versão histórica; requisito de VRAM não confirmado nesta coleta.",
      "technicalFacts": [
        {
          "key": "pipelineConfig",
          "value": "ltxv-2b-0.9.8-distilled.yaml",
          "unit": null,
          "source": "ltxLegacy",
          "scope": "Receita oficial",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "ltx-video-0-9-8-13b-distilled",
      "name": "LTX-Video 0.9.8 13B Distilled",
      "provider": "Lightricks",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "ltxLegacy"
      ],
      "parametersBillions": 13,
      "notes": "Versão histórica; requisito de VRAM não confirmado nesta coleta.",
      "technicalFacts": [
        {
          "key": "pipelineConfig",
          "value": "ltxv-13b-0.9.8-distilled.yaml",
          "unit": null,
          "source": "ltxLegacy",
          "scope": "Receita oficial",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "flux-1-dev",
      "name": "FLUX.1 [dev]",
      "provider": "Black Forest Labs",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "FLUX.1 [dev] Non-Commercial License",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "flux1Dev"
      ],
      "parametersBillions": 12,
      "notes": "Licença dos pesos não equivale aos termos de uso das imagens geradas.",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "black-forest-labs/FLUX.1-dev",
          "unit": null,
          "source": "flux1Dev",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "architecture",
          "value": "Rectified flow transformer",
          "unit": null,
          "source": "flux1Dev",
          "scope": "Modelo",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "sd-3-5-medium",
      "name": "Stable Diffusion 3.5 Medium",
      "provider": "Stability AI",
      "category": "image",
      "status": "released",
      "openWeights": true,
      "license": "Stability AI Community License",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-image"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "sd35Medium"
      ],
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "stabilityai/stable-diffusion-3.5-medium",
          "unit": null,
          "source": "sd35Medium",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "architecture",
          "value": "MMDiT-X",
          "unit": null,
          "source": "sd35Medium",
          "scope": "Modelo",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "musicgen-stereo-small",
      "name": "MusicGen Stereo small",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "musicgenDocs",
        "musicgenCard"
      ],
      "parametersBillions": 0.3,
      "notes": "Instrumental; não presumir vocais inteligíveis.",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "facebook/musicgen-stereo-small",
          "unit": null,
          "source": "musicgenDocs",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "channels",
          "value": 2,
          "unit": "channels",
          "source": "musicgenDocs",
          "scope": "Estéreo",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 32000,
          "unit": "Hz",
          "source": "musicgenDocs",
          "scope": "MusicGen",
          "evidence": "vendor"
        },
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "musicgen-stereo-medium",
      "name": "MusicGen Stereo medium",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "musicgenDocs",
          "quality": "Recomendação de memória para modelos médios AudioCraft",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "AudioCraft",
          "notes": "Recomendação da família, não medição da variante estéreo."
        }
      ],
      "sourceIds": [
        "musicgenDocs",
        "musicgenCard"
      ],
      "parametersBillions": 1.5,
      "notes": "Instrumental; não presumir vocais inteligíveis.",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "facebook/musicgen-stereo-medium",
          "unit": null,
          "source": "musicgenDocs",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "channels",
          "value": 2,
          "unit": "channels",
          "source": "musicgenDocs",
          "scope": "Estéreo",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 32000,
          "unit": "Hz",
          "source": "musicgenDocs",
          "scope": "MusicGen",
          "evidence": "vendor"
        },
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "musicgen-stereo-large",
      "name": "MusicGen Stereo large",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "musicgenDocs",
        "musicgenCard"
      ],
      "parametersBillions": 3.3,
      "notes": "Instrumental; não presumir vocais inteligíveis.",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "facebook/musicgen-stereo-large",
          "unit": null,
          "source": "musicgenDocs",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "channels",
          "value": 2,
          "unit": "channels",
          "source": "musicgenDocs",
          "scope": "Estéreo",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 32000,
          "unit": "Hz",
          "source": "musicgenDocs",
          "scope": "MusicGen",
          "evidence": "vendor"
        },
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "musicgen-stereo-melody",
      "name": "MusicGen Stereo melody",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music",
        "melody conditioning"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "musicgenDocs",
          "quality": "Recomendação de memória para modelos médios AudioCraft",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "AudioCraft",
          "notes": "Recomendação da família, não medição da variante estéreo."
        }
      ],
      "sourceIds": [
        "musicgenDocs",
        "musicgenCard"
      ],
      "parametersBillions": 1.5,
      "notes": "Instrumental; não presumir vocais inteligíveis.",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "facebook/musicgen-stereo-melody",
          "unit": null,
          "source": "musicgenDocs",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "channels",
          "value": 2,
          "unit": "channels",
          "source": "musicgenDocs",
          "scope": "Estéreo",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 32000,
          "unit": "Hz",
          "source": "musicgenDocs",
          "scope": "MusicGen",
          "evidence": "vendor"
        },
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "musicgen-stereo-melody-large",
      "name": "MusicGen Stereo melody-large",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music",
        "melody conditioning"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "musicgenDocs",
        "musicgenCard"
      ],
      "parametersBillions": 3.3,
      "notes": "Instrumental; não presumir vocais inteligíveis.",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "facebook/musicgen-stereo-melody-large",
          "unit": null,
          "source": "musicgenDocs",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "channels",
          "value": 2,
          "unit": "channels",
          "source": "musicgenDocs",
          "scope": "Estéreo",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 32000,
          "unit": "Hz",
          "source": "musicgenDocs",
          "scope": "MusicGen",
          "evidence": "vendor"
        },
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "musicgen-style",
      "name": "MusicGen-Style",
      "provider": "Meta",
      "category": "music",
      "status": "released",
      "openWeights": true,
      "license": "CC BY-NC 4.0 (pesos)",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music",
        "style conditioning"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "musicgenStyle",
        "musicgenCard"
      ],
      "parametersBillions": 1.5,
      "duration": "30 s (amostra)",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "facebook/musicgen-style",
          "unit": null,
          "source": "musicgenStyle",
          "scope": "Pesos",
          "evidence": "vendor"
        },
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "musicgenCard",
          "scope": "Código",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "audiogen-medium",
      "name": "AudioGen Medium",
      "provider": "Meta",
      "category": "sound",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-sound"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 16,
          "source": "audiogenDocs",
          "quality": "Inferência, modelo médio",
          "evidence": "vendor",
          "precision": null,
          "speed": null,
          "runtime": "AudioCraft",
          "notes": "Requisito publicado; não é teste no Colab."
        }
      ],
      "sourceIds": [
        "audiogenDocs"
      ],
      "parametersBillions": 1.5,
      "notes": "Licença dos pesos não revalidada nesta etapa.",
      "technicalFacts": [
        {
          "key": "sampleRate",
          "value": 16000,
          "unit": "Hz",
          "source": "audiogenDocs",
          "scope": "AudioGen",
          "evidence": "vendor"
        },
        {
          "key": "architecture",
          "value": "Autoregressive Transformer / EnCodec",
          "unit": null,
          "source": "audiogenDocs",
          "scope": "Modelo",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "wan-2-1-t2v-1-3b",
      "name": "Wan 2.1 T2V 1.3B",
      "provider": "Alibaba",
      "category": "video",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "480p"
      ],
      "formats": [
        "MP4"
      ],
      "capabilities": [
        "text-to-video"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 8.19,
          "evidence": "vendor",
          "source": "wan21",
          "precision": null,
          "quality": "Implementação original, offload; 480p",
          "runtime": "Wan2.1",
          "speed": null,
          "notes": "Não equivale ao pico do Diffusers nem a teste Colab."
        }
      ],
      "sourceIds": [
        "wan21"
      ],
      "parametersBillions": 1.3
    },
    {
      "id": "htdemucs",
      "name": "HTDemucs",
      "provider": "Meta",
      "category": "sound",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "WAV"
      ],
      "capabilities": [
        "stem separation",
        "isolamento vocal",
        "remix"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "demucs"
      ],
      "notes": "Código MIT; licença dos pesos precisa de verificação separada. Modelo 6s experimental; qualidade de piano pode ser limitada."
    },
    {
      "id": "htdemucs-ft",
      "name": "HTDemucs fine-tuned",
      "provider": "Meta",
      "category": "sound",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "WAV"
      ],
      "capabilities": [
        "stem separation",
        "isolamento vocal",
        "remix"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "demucs"
      ],
      "notes": "Código MIT; licença dos pesos precisa de verificação separada. Modelo 6s experimental; qualidade de piano pode ser limitada."
    },
    {
      "id": "htdemucs-6s",
      "name": "HTDemucs 6 stems",
      "provider": "Meta",
      "category": "sound",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "WAV"
      ],
      "capabilities": [
        "stem separation",
        "isolamento vocal",
        "remix"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "demucs"
      ],
      "notes": "Código MIT; licença dos pesos precisa de verificação separada. Modelo 6s experimental; qualidade de piano pode ser limitada."
    },
    {
      "id": "pixal3d",
      "name": "Pixal3D (TRELLIS.2 backbone)",
      "provider": "Tencent ARC / Tsinghua",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "MIT; dependências com termos próprios",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1024³ geometria",
        "1536³ geometria"
      ],
      "formats": [
        "GLB"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "PBR",
        "textura"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "pixal3d",
        "pixal3dCard",
        "rapidata3dLive",
        "rapidata3dSnapshot"
      ],
      "released": "2026-05",
      "notes": "Main é variante melhorada TRELLIS.2. Paper branch usa Direct3D-S2: não atribuir notas do paper automaticamente à main. VRAM mínima não confirmada.",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "TencentARC/Pixal3D",
          "unit": null,
          "source": "pixal3d",
          "scope": "Pesos atuais",
          "evidence": "vendor"
        },
        {
          "key": "defaultGeometryResolution",
          "value": 1536,
          "unit": "voxels/eixo",
          "source": "pixal3d",
          "scope": "Modo padrão",
          "evidence": "vendor"
        },
        {
          "key": "lowVramGeometryResolution",
          "value": 1024,
          "unit": "voxels/eixo",
          "source": "pixal3d",
          "scope": "Modo --low_vram",
          "evidence": "vendor"
        },
        {
          "key": "attentionBackend",
          "value": "SDPA",
          "unit": null,
          "source": "pixal3d",
          "scope": "Alternativa documentada a FlashAttention",
          "evidence": "vendor"
        },
        {
          "key": "nattenVersion",
          "value": "0.21.0",
          "unit": null,
          "source": "pixal3d",
          "scope": "Compilação por arquitetura CUDA",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "pixal3d-multiview",
      "name": "Pixal3D Multi-view",
      "provider": "Tencent ARC / Tsinghua",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "MIT; dependências com termos próprios",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1024³ geometria",
        "1536³ geometria"
      ],
      "formats": [
        "GLB"
      ],
      "capabilities": [
        "multi-image-to-3d",
        "mesh",
        "PBR",
        "textura"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "pixal3d"
      ],
      "released": "2026-09",
      "notes": "Checkpoint multiview separado; imagens e câmeras calibradas em transforms.json. Não herda Elo single-view.",
      "technicalFacts": [
        {
          "key": "checkpointConfig",
          "value": "pipeline_mv.json",
          "unit": null,
          "source": "pixal3d",
          "scope": "ckpts/*_mv",
          "evidence": "vendor"
        },
        {
          "key": "cameraConvention",
          "value": "Blender/NeRF Z-up",
          "unit": null,
          "source": "pixal3d",
          "scope": "Matrizes camera-to-world",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "step1x-3d",
      "name": "Step1X-3D Geometry + Texture",
      "provider": "StepFun",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "GLB"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "textura"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 27,
          "source": "step1x3d",
          "quality": "Geometria 1,3B + textura 3,5B; 50 passos",
          "notes": "GPU exata não indicada na tabela; não Colab.",
          "speed": "152 s / 50 passos, fornecedor",
          "precision": null,
          "runtime": "Repositório oficial",
          "evidence": "vendor"
        }
      ],
      "sourceIds": [
        "step1x3d",
        "hunyuan21",
        "trellis2Paper"
      ],
      "released": "2025-05-13",
      "parametersBillions": 4.8,
      "notes": "Forma TSDF e textura multiview baseada em SDXL. 4,8 B soma dos dois módulos, não total de todas as dependências. TSDF não garante que toda saída final seja watertight.",
      "technicalFacts": [
        {
          "key": "geometryParameters",
          "value": 1.3,
          "unit": "B",
          "source": "step1x3d",
          "scope": "Geometria",
          "evidence": "vendor"
        },
        {
          "key": "textureParameters",
          "value": 3.5,
          "unit": "B",
          "source": "step1x3d",
          "scope": "Textura",
          "evidence": "vendor"
        },
        {
          "key": "inferenceSeconds",
          "value": 152,
          "unit": "s",
          "source": "step1x3d",
          "scope": "50 passos; GPU não especificada na tabela",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "step1x-3d-label",
      "name": "Step1X-3D Geometry Label + Texture",
      "provider": "StepFun",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "GLB"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "textura"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 29,
          "source": "step1x3d",
          "quality": "Geometria label 1,3B + textura 3,5B; 50 passos",
          "notes": "GPU exata não indicada.",
          "speed": "152 s / 50 passos, fornecedor",
          "precision": null,
          "runtime": "Repositório oficial",
          "evidence": "vendor"
        }
      ],
      "sourceIds": [
        "step1x3d"
      ],
      "released": "2025-05-13",
      "parametersBillions": 4.8,
      "notes": "Variante label-conditioned separada da normal."
    },
    {
      "id": "direct3d-s2",
      "name": "Direct3D-S2 v1.1",
      "provider": "DreamTech",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "MIT (projeto; verificar termos de pesos/dependências)",
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "512³ geometria",
        "1024³ geometria"
      ],
      "formats": [
        "OBJ"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 10,
          "source": "direct3ds2",
          "quality": "512³",
          "notes": "Mínimo publicado; qualidade reduzida.",
          "speed": null,
          "precision": null,
          "runtime": "Repositório oficial",
          "evidence": "vendor"
        },
        {
          "vramGb": 24,
          "source": "direct3ds2",
          "quality": "1024³",
          "notes": "Aproximado; preferir GPU com folga.",
          "speed": null,
          "precision": null,
          "runtime": "Repositório oficial",
          "evidence": "vendor"
        }
      ],
      "sourceIds": [
        "direct3ds2",
        "hunyuan21",
        "trellis2Paper"
      ],
      "notes": "512 é estágio intermediário, qualidade menor segundo autor. Não inferir viabilidade T4 por VRAM somente.",
      "technicalFacts": [
        {
          "key": "checkpoint",
          "value": "wushuang98/Direct3D-S2 / direct3d-s2-v-1-1",
          "unit": null,
          "source": "direct3ds2",
          "scope": "Receita atual; variantes exatas dos papers nem sempre indicadas.",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "direct3d-v3",
      "name": "Direct3D-V3",
      "provider": "DreamTech",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "512³ geometria",
        "1024³ geometria"
      ],
      "formats": [
        "GLB"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "mesh refinement"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "direct3dv3"
      ],
      "notes": "Código MIT; pesos externos têm termos próprios. Qwen Image 2.1 Turbo padrão sob licença de pesquisa, --no-enhance desabilita etapa. Texturizador latent-free ainda anunciado no README; não afirmar textura integrada.",
      "technicalFacts": [
        {
          "key": "targetFacesDefault",
          "value": 2000000,
          "unit": "faces",
          "source": "direct3dv3",
          "scope": "Alvo padrão de simplificação, não contagem garantida",
          "evidence": "vendor"
        },
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "direct3dv3",
          "scope": "Código",
          "evidence": "vendor"
        },
        {
          "key": "coarseMeshInput",
          "value": true,
          "unit": null,
          "source": "direct3dv3",
          "scope": "--coarse-mesh",
          "evidence": "vendor"
        },
        {
          "key": "enhancerOptional",
          "value": true,
          "unit": null,
          "source": "direct3dv3",
          "scope": "--no-enhance",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "sam-3d-objects",
      "name": "SAM 3D Objects",
      "provider": "Meta",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": "SAM License",
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "PLY (Gaussian Splatting)"
      ],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "Gaussian Splatting",
        "reconstrução de objeto segmentado"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 32,
          "source": "sam3dSetup",
          "quality": "Setup oficial",
          "notes": "Mínimo documentado; não teste Colab",
          "speed": null,
          "precision": null,
          "runtime": "Repositório oficial",
          "evidence": "vendor"
        }
      ],
      "sourceIds": [
        "sam3d",
        "sam3dSetup",
        "sam3dCard",
        "rapidata3dSnapshot"
      ],
      "notes": "Pesos com termos SAM; setup oficial >=32 GB, não assumir T4/L4.",
      "released": "2025-11-19"
    },
    {
      "id": "hi3dgen",
      "name": "Hi3DGen (2025)",
      "provider": "ByteDance / CUHK",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "normal map conditioning"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "hi3dgen",
        "trellis2Paper"
      ],
      "notes": "Geometria por normal bridging, não confundir com Hi3D v3.0 comercial. Código MIT; termos dos pesos ainda N/D.",
      "technicalFacts": [
        {
          "key": "codeLicense",
          "value": "MIT",
          "unit": null,
          "source": "hi3dgen",
          "scope": "Código",
          "evidence": "vendor"
        },
        {
          "key": "pytorchVersion",
          "value": "2.4.0",
          "unit": null,
          "source": "hi3dgen",
          "scope": "Setup recomendado",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "crm",
      "name": "CRM",
      "provider": "THU",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "mesh",
        "textura"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "crmCard",
        "spar3dPaper"
      ],
      "notes": "Registro para identificação de baseline acadêmico; requisitos e licença de pesos não auditados nesta rodada."
    },
    {
      "id": "shap-e",
      "name": "Shap-E",
      "provider": "OpenAI",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-3d",
        "image-to-3d",
        "mesh"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "shapE",
        "spar3dPaper"
      ],
      "notes": "Registro para identificação de baseline acadêmico; requisitos e licença de pesos não auditados nesta rodada."
    },
    {
      "id": "lgm",
      "name": "LGM",
      "provider": "3DTopia",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "Gaussian Splatting"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "lgm",
        "spar3dPaper"
      ],
      "notes": "Registro para identificação de baseline acadêmico; requisitos e licença de pesos não auditados nesta rodada."
    },
    {
      "id": "ln3diff",
      "name": "LN3Diff",
      "provider": "Research",
      "category": "3d",
      "status": "released",
      "openWeights": true,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "ln3diff",
        "spar3dPaper"
      ],
      "notes": "Registro para identificação de baseline acadêmico; requisitos e licença de pesos não auditados nesta rodada."
    },
    {
      "id": "hi3d-v3",
      "name": "Hi3D v3.0",
      "provider": "Hitem3D",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "rapidata3dLive",
        "rapidata3dSnapshot"
      ],
      "notes": "Entrada avaliada na Rapidata; endpoint, pesos, preços e licença não confirmados nesta coleta. Não inferir execução local."
    },
    {
      "id": "meshy-7",
      "name": "Meshy 7",
      "provider": "Meshy",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "rapidata3dLive",
        "rapidata3dSnapshot",
        "meshV2Image31",
        "meshV2Migration31"
      ],
      "notes": "Entrada avaliada na Rapidata; endpoint, pesos, preços e licença não confirmados nesta coleta. Não inferir execução local. Geometria meshy-7 tem retirada anunciada 31/12/2026; texture_model meshy-7 permanece disponível. Registro de avaliação histórica preservado, não inferir que o endpoint de geometria ainda funciona.",
      "technicalFacts": [
        {
          "key": "geometryRetirement",
          "value": "2026-12-31",
          "unit": null,
          "source": "meshV2Image31",
          "scope": "somente geometria; textura continua",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "hunyuan3d-3-6",
      "name": "Hunyuan3D 3.6",
      "provider": "Tencent",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K PBR",
        "4K PBR",
        "8K PBR (Tencent)"
      ],
      "formats": [
        "OBJ",
        "GLB",
        "STL",
        "USDZ",
        "FBX"
      ],
      "capabilities": [
        "image-to-3d",
        "text-to-3d",
        "multi-image-to-3d",
        "mesh",
        "PBR",
        "UV",
        "retopologia (serviço separado)",
        "rigging (serviço separado)",
        "segmentação (serviço separado)"
      ],
      "prices": [
        {
          "amount": 0.6,
          "unit": "USD/modelo",
          "source": "hy36Krea31",
          "variant": "Imagem — malha",
          "surface": "API — Krea"
        },
        {
          "amount": 0.8,
          "unit": "USD/modelo",
          "source": "hy36Krea31",
          "variant": "Texto/multiview — malha",
          "surface": "API — Krea"
        },
        {
          "amount": 1.4,
          "unit": "USD/modelo",
          "source": "hy36Krea31",
          "variant": "Imagem — texturizado",
          "surface": "API — Krea"
        },
        {
          "amount": 2,
          "unit": "USD/modelo",
          "source": "hy36Krea31",
          "variant": "Texto/multiview — texturizado",
          "surface": "API — Krea"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "rapidata3dLive",
        "hy36Spec31",
        "hy36Krea31"
      ],
      "notes": "Tencent Cloud TokenHub, API comercial documentada; pesos públicos específicos 3.6 não confirmados. Geração e pós-processamento são APIs separadas. Tencent anuncia malhas estanques; validar na exportação. Krea limita a 4 vistas/4K PBR; não transferir limites da Tencent para gateway. Tarifas Krea por geração, não preço Tencent.",
      "technicalFacts": [
        {
          "key": "faceMin",
          "value": 1000,
          "unit": "faces",
          "source": "hy36Spec31",
          "scope": "Tencent",
          "evidence": "vendor"
        },
        {
          "key": "faceMax",
          "value": 2000000,
          "unit": "faces",
          "source": "hy36Spec31",
          "scope": "Tencent",
          "evidence": "vendor"
        },
        {
          "key": "textureMax",
          "value": "8K",
          "unit": null,
          "source": "hy36Spec31",
          "scope": "Tencent",
          "evidence": "vendor"
        },
        {
          "key": "maxChineseChars",
          "value": 1024,
          "unit": "caracteres",
          "source": "hy36Spec31",
          "scope": "Tencent",
          "evidence": "vendor"
        },
        {
          "key": "partGenMin",
          "value": 50,
          "unit": "partes",
          "source": "hy36Spec31",
          "scope": "50+ serviço PartGen",
          "evidence": "vendor"
        },
        {
          "key": "maxViews",
          "value": 8,
          "unit": "vistas",
          "source": "hy36Spec31",
          "scope": "Tencent; 4/8 vistas",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "hunyuan3d-3-1-pro",
      "name": "Hunyuan3D 3.1 Pro",
      "provider": "Tencent",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "rapidata3dLive",
        "rapidata3dSnapshot"
      ],
      "notes": "Entrada avaliada na Rapidata; endpoint, pesos, preços e licença não confirmados nesta coleta. Não inferir execução local."
    },
    {
      "id": "seed3d-2",
      "name": "Seed3D 2.0",
      "provider": "ByteDance",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "rapidata3dLive",
        "rapidata3dSnapshot"
      ],
      "notes": "Entrada avaliada na Rapidata; endpoint, pesos, preços e licença não confirmados nesta coleta. Não inferir execução local."
    },
    {
      "id": "rodin-2-5-high",
      "name": "Rodin Gen-2.5 High",
      "provider": "Deemos",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K padrão",
        "4K HighPack",
        "6K extreme-high",
        "12K extreme-high + HighPack"
      ],
      "formats": [
        "GLB",
        "USDZ",
        "FBX",
        "OBJ",
        "STL"
      ],
      "capabilities": [
        "image-to-3d",
        "text-to-3d",
        "multi-image-to-3d",
        "mesh",
        "PBR",
        "quad"
      ],
      "prices": [
        {
          "amount": 0.5,
          "unit": "créditos API/requisição",
          "source": "rodin25Spec31",
          "variant": "Geração base",
          "surface": "API"
        },
        {
          "amount": 2.5,
          "unit": "créditos API/requisição",
          "source": "rodin25Spec31",
          "variant": "Base + textura extreme-high",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "rapidata3dLive",
        "rapidata3dSnapshot",
        "rodin25Spec31"
      ],
      "notes": "Tier API Gen-2.5-High como referência documentada; rótulo Rapidata High/Low não comprova igualdade de configuração do teste. 1–5 imagens; Raw triângulos ou Quad. HighPack exige acesso de exportação de alta resolução; 8K via UHD afeta só base color, demais mapas não mudam. Preços em créditos Hyper3D, sem conversão USD presumida. Pesos N/D.",
      "apiId": "Gen-2.5-High",
      "technicalFacts": [
        {
          "key": "faceMax",
          "value": 2000000,
          "unit": "faces",
          "source": "rodin25Spec31",
          "scope": "Gen-2.5-High; quality_override",
          "evidence": "vendor"
        },
        {
          "key": "quadMax",
          "value": 200000,
          "unit": "faces",
          "source": "rodin25Spec31",
          "scope": "mesh_mode=Quad",
          "evidence": "vendor"
        },
        {
          "key": "maxImages",
          "value": 5,
          "unit": "imagens",
          "source": "rodin25Spec31",
          "scope": "image-to-3D",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "rodin-2-5-low",
      "name": "Rodin Gen-2.5 Low",
      "provider": "Deemos",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "2K padrão",
        "4K HighPack",
        "6K extreme-high",
        "12K extreme-high + HighPack"
      ],
      "formats": [
        "GLB",
        "USDZ",
        "FBX",
        "OBJ",
        "STL"
      ],
      "capabilities": [
        "image-to-3d",
        "text-to-3d",
        "multi-image-to-3d",
        "mesh",
        "PBR",
        "quad"
      ],
      "prices": [
        {
          "amount": 0.5,
          "unit": "créditos API/requisição",
          "source": "rodin25Spec31",
          "variant": "Geração base",
          "surface": "API"
        },
        {
          "amount": 2.5,
          "unit": "créditos API/requisição",
          "source": "rodin25Spec31",
          "variant": "Base + textura extreme-high",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "rapidata3dLive",
        "rapidata3dSnapshot",
        "rodin25Spec31"
      ],
      "notes": "Tier API Gen-2.5-Low como referência documentada; rótulo Rapidata High/Low não comprova igualdade de configuração do teste. 1–5 imagens; Raw triângulos ou Quad. HighPack exige acesso de exportação de alta resolução; 8K via UHD afeta só base color, demais mapas não mudam. Preços em créditos Hyper3D, sem conversão USD presumida. Pesos N/D.",
      "apiId": "Gen-2.5-Low",
      "technicalFacts": [
        {
          "key": "faceMax",
          "value": 1000000,
          "unit": "faces",
          "source": "rodin25Spec31",
          "scope": "Gen-2.5-Low; quality_override",
          "evidence": "vendor"
        },
        {
          "key": "quadMax",
          "value": 200000,
          "unit": "faces",
          "source": "rodin25Spec31",
          "scope": "mesh_mode=Quad",
          "evidence": "vendor"
        },
        {
          "key": "maxImages",
          "value": 5,
          "unit": "imagens",
          "source": "rodin25Spec31",
          "scope": "image-to-3D",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "idol-max",
      "name": "Idol Max",
      "provider": "fal.ai",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "rapidata3dLive"
      ],
      "notes": "Entrada avaliada na Rapidata; endpoint, pesos, preços e licença não confirmados nesta coleta. Não inferir execução local."
    },
    {
      "id": "michelangelo",
      "name": "Michelangelo",
      "provider": "Research",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "hunyuan21"
      ],
      "notes": "Baseline do relatório Tencent; checkpoint/licença/hardware não verificados."
    },
    {
      "id": "craftsman",
      "name": "Craftsman",
      "provider": "Research",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "image-to-3d"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "hunyuan21"
      ],
      "notes": "Baseline do relatório Tencent; checkpoint/licença/hardware não verificados."
    },
    {
      "id": "syncmvd-ipa",
      "name": "SyncMVD-IPA",
      "provider": "Research",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "textura"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "hunyuan21"
      ],
      "notes": "Baseline do relatório Tencent; checkpoint/licença/hardware não verificados."
    },
    {
      "id": "texgen",
      "name": "TexGen",
      "provider": "Research",
      "category": "3d",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "textura"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "hunyuan21"
      ],
      "notes": "Baseline do relatório Tencent; checkpoint/licença/hardware não verificados."
    },
    {
      "id": "voxtral-mini-transcribe-3-1",
      "name": "Voxtral Mini Transcribe 3.1",
      "provider": "Mistral",
      "category": "transcription",
      "released": "2026-12-21",
      "status": "preview",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": 54,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "diarização"
      ],
      "prices": [
        {
          "amount": 0.0035,
          "unit": "USD/min áudio",
          "source": "voxtral31",
          "variant": "Public Preview",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "voxtral31",
        "voxtral31Card0"
      ],
      "notes": "Transcrição offline; arquivos até 2 GB API e 1 GB AI Studio; até cinco idiomas candidatos; speaker_references. Ficha individual do provedor vinculada; preço e Public Preview confirmados. Não há lista completa de idiomas nesta coleta.",
      "technicalFacts": [
        {
          "key": "languageCount",
          "value": 54,
          "unit": "idiomas",
          "source": "voxtral31",
          "scope": "Public Preview",
          "evidence": "vendor"
        },
        {
          "key": "contextWindow",
          "value": "64K",
          "unit": "tokens",
          "source": "voxtral31Card0",
          "scope": "contexto declarado do serviço de transcrição; não duração do áudio",
          "evidence": "vendor"
        }
      ],
      "apiId": "voxtral-mini-transcribe-3-1"
    },
    {
      "id": "voxtral-mini-transcribe-realtime-3-1",
      "name": "Voxtral Mini Transcribe Realtime 3.1",
      "provider": "Mistral",
      "category": "transcription",
      "released": "2026-12-21",
      "status": "preview",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": 46,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "streaming"
      ],
      "prices": [
        {
          "amount": 0.008,
          "unit": "USD/min áudio",
          "source": "voxtral31",
          "variant": "Public Preview",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "voxtral31",
        "voxtral31Card1"
      ],
      "notes": "Streaming sub-500ms reportado, detecção fim de turno e flush sob demanda; contagem inclui idiomas/dialetos. Ficha individual do provedor vinculada; preço e Public Preview confirmados. Não há lista completa de idiomas nesta coleta.",
      "technicalFacts": [
        {
          "key": "languageCount",
          "value": 46,
          "unit": "idiomas/dialetos",
          "source": "voxtral31",
          "scope": "Public Preview",
          "evidence": "vendor"
        },
        {
          "key": "contextWindow",
          "value": "64K",
          "unit": "tokens",
          "source": "voxtral31Card1",
          "scope": "contexto declarado do serviço de transcrição; não duração do áudio",
          "evidence": "vendor"
        },
        {
          "key": "latencyAdvertisedUpper",
          "value": 500,
          "unit": "ms",
          "source": "voxtral31Card1",
          "scope": "latência sub-500ms anunciada, não medida neste projeto",
          "evidence": "vendor"
        }
      ],
      "apiId": "voxtral-mini-transcribe-realtime-3-1"
    },
    {
      "id": "voxtral-small-transcribe-3-1",
      "name": "Voxtral Small Transcribe 3.1",
      "provider": "Mistral",
      "category": "transcription",
      "released": "2026-12-21",
      "status": "preview",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": 54,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "diarização"
      ],
      "prices": [
        {
          "amount": 0.004,
          "unit": "USD/min áudio",
          "source": "voxtral31",
          "variant": "Public Preview",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "voxtral31",
        "voxtral31Card2"
      ],
      "notes": "Flagship offline; speaker_references, 2 GB API / 1 GB Studio. Ficha individual do provedor vinculada; preço e Public Preview confirmados. Não há lista completa de idiomas nesta coleta.",
      "technicalFacts": [
        {
          "key": "languageCount",
          "value": 54,
          "unit": "idiomas",
          "source": "voxtral31",
          "scope": "Public Preview",
          "evidence": "vendor"
        },
        {
          "key": "contextWindow",
          "value": "64K",
          "unit": "tokens",
          "source": "voxtral31Card2",
          "scope": "contexto declarado do serviço de transcrição; não duração do áudio",
          "evidence": "vendor"
        }
      ],
      "apiId": "voxtral-small-transcribe-3-1"
    },
    {
      "id": "voxtral-mini-tts-3-1",
      "name": "Voxtral Mini TTS 3.1",
      "provider": "Mistral",
      "category": "speech",
      "released": "2026-12-21",
      "status": "preview",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": 39,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "streaming",
        "voice cloning"
      ],
      "prices": [
        {
          "amount": 13,
          "unit": "USD/1M caracteres",
          "source": "voxtral31",
          "variant": "Public Preview",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "voxtral31",
        "voxtral31Card3"
      ],
      "notes": "39 idiomas e mais de 50 dialetos, 43 vozes preset; referência clonagem até 30 s, pausas, expressividade 1–4, phoneme hints em realtime. Lista exata por idioma ainda N/D; não inferir pt-BR. Ficha individual do provedor vinculada; preço e Public Preview confirmados. Não há lista completa de idiomas nesta coleta.",
      "technicalFacts": [
        {
          "key": "languageCount",
          "value": 39,
          "unit": "idiomas",
          "source": "voxtral31",
          "scope": "Public Preview",
          "evidence": "vendor"
        },
        {
          "key": "presetVoices",
          "value": 43,
          "unit": "vozes",
          "source": "voxtral31",
          "scope": "TTS",
          "evidence": "vendor"
        },
        {
          "key": "referenceClipMax",
          "value": 30,
          "unit": "s",
          "source": "voxtral31",
          "scope": "clonagem",
          "evidence": "vendor"
        }
      ],
      "apiId": "voxtral-mini-tts-3-1"
    },
    {
      "id": "seed3d-3",
      "name": "Seed3D 3.0",
      "provider": "ByteDance",
      "category": "3d",
      "released": "2026-12-14",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "Até 4K geometria",
        "4K PBR",
        "8K PBR"
      ],
      "formats": [],
      "capabilities": [
        "image-to-3d",
        "multi-image-to-3d",
        "mesh",
        "textura PBR",
        "decomposição de partes",
        "refinamento local"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "seed3d3"
      ],
      "notes": "Escolha de precisão (Low para clay/preview; níveis superiores para detalhe, Ultra até 4K geométrico); vistas múltiplas para controlar partes ocluídas. Gera partes fechadas, IDs e coordenadas mantidos na montagem. Anúncio diz API BytePlus planejada; preço por modelo, formatos, pesos e disponibilidade autenticada N/D. 120 avaliadores profissionais, comparação por pares com cinco modelos; sem nota quantitativa extraída, não comparar com BlenderArena. Não confundir resolução geométrica com número de faces ou textura.",
      "technicalFacts": [
        {
          "key": "geometryResolutionMax",
          "value": "4K",
          "unit": null,
          "source": "seed3d3",
          "scope": "resolução geométrica, não contagem de faces",
          "evidence": "vendor"
        },
        {
          "key": "textureResolutionMax",
          "value": "8K PBR",
          "unit": null,
          "source": "seed3d3",
          "scope": "textura",
          "evidence": "vendor"
        },
        {
          "key": "humanEvaluators",
          "value": 120,
          "unit": "avaliadores",
          "source": "seed3d3",
          "scope": "avaliação do fabricante",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "lyria-4",
      "name": "Lyria 4",
      "provider": "Google",
      "category": "music",
      "released": "2026-12-15",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-music",
        "audio-to-music",
        "music editing",
        "stem generation",
        "lyric translation"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "lyria4Card",
        "lyria4Demo"
      ],
      "notes": "Geração/edição por texto e áudio; 45 s a ~5 min, padrão até 3 min. Troca de gênero, edição localizada, alteração de letra preservando melodia e voz conforme demos. Model card reporta maior preferência, fidelidade e coesão vs 3.5; não inventar Elo. Preço e lista de idiomas por superfície ainda N/D.",
      "technicalFacts": [
        {
          "key": "minDuration",
          "value": 45,
          "unit": "s",
          "source": "lyria4Card",
          "scope": "faixa de duração",
          "evidence": "vendor"
        },
        {
          "key": "maxDurationApprox",
          "value": 300,
          "unit": "s",
          "source": "lyria4Card",
          "scope": "aproximado",
          "evidence": "vendor"
        },
        {
          "key": "defaultMaxDuration",
          "value": 180,
          "unit": "s",
          "source": "lyria4Card",
          "scope": "padrão",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "flux-3-1-video-quality",
      "name": "FLUX 3.1 Video Quality",
      "provider": "Black Forest Labs",
      "category": "video",
      "released": "2026-12-09",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "HD",
        "FHD",
        "QHD (2K)",
        "UHD (4K)"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video",
        "reference-to-video",
        "video editing",
        "audio sincronizado"
      ],
      "prices": [
        {
          "amount": 0.12,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Texto/imagem HD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.22,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Texto/imagem FHD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.28,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Texto/imagem QHD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.41,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Texto/imagem UHD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.13,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Referência HD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.23,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Referência FHD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.3,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Referência QHD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.44,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Referência UHD (tarifa-base)",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "flux31Video",
        "bflDec31"
      ],
      "notes": "Promoção 25% até 06/01/2027, preços-base na tabela; duração até 20 s, áudio incluído; até oito referências de imagem/vídeo/áudio conforme anúncio. Cobrança arredondada ao segundo de saída; referências não cobradas. Peso licenciado a empresas, não pesos públicos. Watermark visível N/D; sem garantia de ausência. Design Arena nº1 em duas tabelas referência-vídeo segundo fornecedor; Elo independente não coletado.",
      "technicalFacts": [
        {
          "key": "maxDuration",
          "value": 20,
          "unit": "s",
          "source": "bflDec31",
          "scope": "saída",
          "evidence": "vendor"
        },
        {
          "key": "discountPercent",
          "value": 25,
          "unit": "%",
          "source": "bflDec31",
          "scope": "até 06/01/2027",
          "evidence": "vendor"
        },
        {
          "key": "maxReferences",
          "value": 8,
          "unit": "referências",
          "source": "flux31Video",
          "scope": "mistura de imagem/vídeo/áudio",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "flux-3-1-video-fast",
      "name": "FLUX 3.1 Video Fast",
      "provider": "Black Forest Labs",
      "category": "video",
      "released": "2026-12-09",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "HD",
        "FHD",
        "QHD (2K)",
        "UHD (4K)"
      ],
      "formats": [],
      "capabilities": [
        "text-to-video",
        "image-to-video",
        "reference-to-video",
        "video editing",
        "audio sincronizado"
      ],
      "prices": [
        {
          "amount": 0.1,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Texto/imagem HD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.2,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Texto/imagem FHD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.26,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Texto/imagem QHD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.39,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Texto/imagem UHD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.11,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Referência HD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.21,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Referência FHD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.28,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Referência QHD (tarifa-base)",
          "surface": "API"
        },
        {
          "amount": 0.42,
          "unit": "USD/s vídeo",
          "source": "bflDec31",
          "variant": "Referência UHD (tarifa-base)",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "flux31Video",
        "bflDec31"
      ],
      "notes": "Promoção 25% até 06/01/2027, preços-base na tabela; duração até 20 s, áudio incluído; até oito referências de imagem/vídeo/áudio conforme anúncio. Cobrança arredondada ao segundo de saída; referências não cobradas. Peso licenciado a empresas, não pesos públicos. Watermark visível N/D; sem garantia de ausência. Design Arena nº1 em duas tabelas referência-vídeo segundo fornecedor; Elo independente não coletado.",
      "technicalFacts": [
        {
          "key": "maxDuration",
          "value": 20,
          "unit": "s",
          "source": "bflDec31",
          "scope": "saída",
          "evidence": "vendor"
        },
        {
          "key": "discountPercent",
          "value": 25,
          "unit": "%",
          "source": "bflDec31",
          "scope": "até 06/01/2027",
          "evidence": "vendor"
        },
        {
          "key": "maxReferences",
          "value": 8,
          "unit": "referências",
          "source": "flux31Video",
          "scope": "mistura de imagem/vídeo/áudio",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "qwen-image-3-5",
      "name": "Qwen-Image 3.5",
      "provider": "Alibaba",
      "category": "image",
      "released": "2026-12-30",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "1K",
        "2K"
      ],
      "formats": [
        "RGBA"
      ],
      "capabilities": [
        "text-to-image",
        "image-to-image",
        "image editing",
        "transparent background"
      ],
      "prices": [
        {
          "amount": 0.008,
          "unit": "USD/imagem",
          "source": "qwenDec31Price",
          "variant": "entrada Singapore",
          "surface": "API"
        },
        {
          "amount": 0.012,
          "unit": "USD/imagem",
          "source": "qwenDec31Price",
          "variant": "saída 1K Singapore",
          "surface": "API"
        },
        {
          "amount": 0.024,
          "unit": "USD/imagem",
          "source": "qwenDec31Price",
          "variant": "saída 2K Singapore",
          "surface": "API"
        },
        {
          "amount": 0.007067,
          "unit": "USD/imagem",
          "source": "qwenDec31Price",
          "variant": "entrada Global/Beijing",
          "surface": "API"
        },
        {
          "amount": 0.011307,
          "unit": "USD/imagem",
          "source": "qwenDec31Price",
          "variant": "saída 1K Global/Beijing",
          "surface": "API"
        },
        {
          "amount": 0.022613,
          "unit": "USD/imagem",
          "source": "qwenDec31Price",
          "variant": "saída 2K Global/Beijing",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "qwenDec31Models",
        "qwenDec31Price"
      ],
      "notes": "Entrada e saída cobradas separadamente. Global também HK, Frankfurt, Virginia e Tokyo. Singapore International: 10 imagens iniciais (entrada + saída), validade 90 dias sujeita a elegibilidade. RGBA nativo, edição iterativa. Sem Elo independente ou confirmação de marca d'água.",
      "technicalFacts": [
        {
          "key": "freeQuota",
          "value": 10,
          "unit": "imagens",
          "source": "qwenDec31Price",
          "scope": "Singapore, entrada + saída, 90 dias",
          "evidence": "vendor"
        },
        {
          "key": "transparency",
          "value": "RGBA",
          "unit": null,
          "source": "qwenDec31Models",
          "scope": "saída nativa",
          "evidence": "vendor"
        },
        {
          "key": "freeQuotaValidity",
          "value": 90,
          "unit": "dias",
          "source": "qwenDec31Price",
          "scope": "Singapore International, sujeito a ativação/elegibilidade",
          "evidence": "vendor"
        }
      ],
      "apiId": "qwen-image-3.5"
    },
    {
      "id": "qwen-audio-4-asr",
      "name": "Qwen Audio 4 ASR",
      "provider": "Alibaba",
      "category": "transcription",
      "released": "2026-12-30",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "diarização",
        "hotwords"
      ],
      "prices": [
        {
          "amount": 0.00003,
          "unit": "USD/s áudio entrada",
          "source": "qwenDec31Price",
          "variant": "Singapore",
          "surface": "API"
        },
        {
          "amount": 0.000028,
          "unit": "USD/s áudio entrada",
          "source": "qwenDec31Price",
          "variant": "Beijing",
          "surface": "API"
        },
        {
          "amount": 0.00003,
          "unit": "USD/s áudio entrada",
          "source": "qwenDec31Price",
          "variant": "Frankfurt EU",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "qwenDec31Models",
        "qwenDec31Price"
      ],
      "notes": "Cobra toda duração inclusive silêncio; saída grátis; cota 36.000 s Singapore. Cotas sujeitas a elegibilidade e prazo de 90 dias.",
      "technicalFacts": [
        {
          "key": "freeQuotaValidity",
          "value": 90,
          "unit": "dias",
          "source": "qwenDec31Price",
          "scope": "Singapore International, sujeito a ativação/elegibilidade",
          "evidence": "vendor"
        },
        {
          "key": "freeAudioQuota",
          "value": 36000,
          "unit": "s",
          "source": "qwenDec31Price",
          "scope": "Singapore International",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "qwen-audio-4-asr-streaming",
      "name": "Qwen Audio 4 ASR Streaming",
      "provider": "Alibaba",
      "category": "transcription",
      "released": "2026-12-30",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-text",
        "streaming",
        "diarização opcional"
      ],
      "prices": [
        {
          "amount": 0.00005,
          "unit": "USD/s áudio entrada",
          "source": "qwenDec31Price",
          "variant": "Singapore",
          "surface": "API"
        },
        {
          "amount": 0.000035,
          "unit": "USD/s áudio entrada",
          "source": "qwenDec31Price",
          "variant": "Beijing",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "qwenDec31Models",
        "qwenDec31Price"
      ],
      "notes": "Cobra até última frase detectada, silêncio inicial e pausas incluídos, final excluído; cota 36.000 s Singapore. Cotas sujeitas a elegibilidade e prazo de 90 dias.",
      "technicalFacts": [
        {
          "key": "freeQuotaValidity",
          "value": 90,
          "unit": "dias",
          "source": "qwenDec31Price",
          "scope": "Singapore International, sujeito a ativação/elegibilidade",
          "evidence": "vendor"
        },
        {
          "key": "freeAudioQuota",
          "value": 36000,
          "unit": "s",
          "source": "qwenDec31Price",
          "scope": "Singapore International",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "qwen-audio-4-tts",
      "name": "Qwen Audio 4 TTS",
      "provider": "Alibaba",
      "category": "speech",
      "released": "2026-12-30",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "text-to-speech",
        "voice cloning"
      ],
      "prices": [
        {
          "amount": 0.2,
          "unit": "USD/10000 caracteres",
          "source": "qwenDec31Price",
          "variant": "Singapore",
          "surface": "API"
        },
        {
          "amount": 0.197866,
          "unit": "USD/10000 caracteres",
          "source": "qwenDec31Price",
          "variant": "Beijing",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "qwenDec31Models",
        "qwenDec31Price"
      ],
      "notes": "Cota inicial 10.000 caracteres Singapore; idiomas individuais N/D. Cotas sujeitas a elegibilidade e prazo de 90 dias.",
      "technicalFacts": [
        {
          "key": "freeQuotaValidity",
          "value": 90,
          "unit": "dias",
          "source": "qwenDec31Price",
          "scope": "Singapore International, sujeito a ativação/elegibilidade",
          "evidence": "vendor"
        },
        {
          "key": "freeCharacterQuota",
          "value": 10000,
          "unit": "caracteres",
          "source": "qwenDec31Price",
          "scope": "Singapore International",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "qwen-audio-4-live",
      "name": "Qwen Audio 4 Live",
      "provider": "Alibaba",
      "category": "speech",
      "released": "2026-12-30",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-speech",
        "full duplex",
        "streaming"
      ],
      "prices": [
        {
          "amount": 0.00065,
          "unit": "USD/s sessão",
          "source": "qwenDec31Price",
          "variant": "ativa Singapore",
          "surface": "API"
        },
        {
          "amount": 0.000325,
          "unit": "USD/s sessão",
          "source": "qwenDec31Price",
          "variant": "standby Singapore",
          "surface": "API"
        },
        {
          "amount": 0.000424,
          "unit": "USD/s sessão",
          "source": "qwenDec31Price",
          "variant": "ativa Beijing",
          "surface": "API"
        },
        {
          "amount": 0.000212,
          "unit": "USD/s sessão",
          "source": "qwenDec31Price",
          "variant": "standby Beijing",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "qwenDec31Models",
        "qwenDec31Price"
      ],
      "notes": "Standby exige session.paused, silêncio não pausa faturamento. Backend Responses cobrado separadamente. Cota 36.000 s Singapore. Cotas sujeitas a elegibilidade e prazo de 90 dias.",
      "technicalFacts": [
        {
          "key": "freeQuotaValidity",
          "value": 90,
          "unit": "dias",
          "source": "qwenDec31Price",
          "scope": "Singapore International, sujeito a ativação/elegibilidade",
          "evidence": "vendor"
        },
        {
          "key": "freeSessionQuota",
          "value": 36000,
          "unit": "s",
          "source": "qwenDec31Price",
          "scope": "Singapore International",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "gpt-live-1-2",
      "name": "GPT-Live 1.2",
      "provider": "OpenAI",
      "category": "speech",
      "released": "2026-12-18",
      "status": "released",
      "openWeights": false,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "speech-to-speech",
        "live video input",
        "streaming",
        "function calling"
      ],
      "prices": [
        {
          "amount": 0.05,
          "unit": "USD/min sessão",
          "source": "live12",
          "variant": "ativa áudio",
          "surface": "API"
        },
        {
          "amount": 0.07,
          "unit": "USD/min sessão",
          "source": "live12",
          "variant": "ativa vídeo",
          "surface": "API"
        },
        {
          "amount": 0.02,
          "unit": "USD/min sessão",
          "source": "live12",
          "variant": "standby",
          "surface": "API"
        }
      ],
      "profiles": [],
      "sourceIds": [
        "live12",
        "live12Price"
      ],
      "notes": "API v1/live/sessions. Texto e áudio entrada/saída, vídeo apenas entrada. Backend e ferramentas cobrados separadamente; não TTS por caracteres. Quip é superfície distinta.",
      "technicalFacts": [
        {
          "key": "apiSurface",
          "value": "Live sessions",
          "unit": null,
          "source": "live12",
          "scope": "backend e tools faturados à parte",
          "evidence": "vendor"
        }
      ],
      "apiId": "gpt-live-1.2"
    },
    {
      "id": "zonos3-mini",
      "name": "ZONOS3-Mini",
      "provider": "Zyphra",
      "category": "speech",
      "released": "2026-11",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [
        "en",
        "fr",
        "es",
        "de",
        "it",
        "pt",
        "nl",
        "el",
        "sv",
        "da",
        "no",
        "fi",
        "pl",
        "cs",
        "sk",
        "hu",
        "ro",
        "bg",
        "ru",
        "uk",
        "tr",
        "ar",
        "he",
        "ka",
        "zh",
        "ja",
        "ko",
        "vi",
        "id",
        "ms",
        "th",
        "tl",
        "hi",
        "bn",
        "ta",
        "te",
        "mr",
        "gu",
        "kn",
        "ml",
        "pa",
        "or",
        "ur"
      ],
      "languageCount": 43,
      "resolutions": [],
      "formats": [
        "WAV",
        "PCM"
      ],
      "capabilities": [
        "text-to-speech",
        "voice cloning",
        "voice design",
        "streaming"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 6,
          "source": "zonosMini",
          "quality": "TTS batch 1; texto curto",
          "evidence": "estimate",
          "precision": "FP16/BF16 conforme GPU",
          "speed": null,
          "runtime": "Transformers / GGML / WebGPU",
          "notes": "Estimativa, não medição; verificar runtime/dtype."
        }
      ],
      "sourceIds": [
        "zonosMini",
        "zonosMiniDocs"
      ],
      "notes": "886M total/100M ativos; português genérico não equivale a pt-BR. Codec 44,1 kHz; 27 vozes. WebGPU, CPU, CUDA conforme runtime.",
      "technicalFacts": [
        {
          "key": "activeParameters",
          "value": 0.1,
          "unit": "B",
          "source": "zonosMiniDocs",
          "scope": "por token",
          "evidence": "vendor"
        },
        {
          "key": "presetVoices",
          "value": 27,
          "unit": "vozes",
          "source": "zonosMini",
          "scope": "checkpoint",
          "evidence": "vendor"
        },
        {
          "key": "sampleRate",
          "value": 44100,
          "unit": "Hz",
          "source": "zonosMini",
          "scope": "codec",
          "evidence": "vendor"
        }
      ],
      "parametersBillions": 0.886
    },
    {
      "id": "zonos3-small",
      "name": "ZONOS3-Small",
      "provider": "Zyphra",
      "category": "speech",
      "released": "2026-12-22",
      "status": "released",
      "openWeights": true,
      "license": "Apache-2.0",
      "languages": [
        "en",
        "zh",
        "pt"
      ],
      "languageCount": null,
      "resolutions": [],
      "formats": [
        "WAV",
        "PCM"
      ],
      "capabilities": [
        "text-to-speech",
        "voice cloning",
        "speech-to-text",
        "translation",
        "audio understanding",
        "sound generation"
      ],
      "prices": [],
      "profiles": [
        {
          "vramGb": 73,
          "source": "zonosSmall",
          "quality": "Q8",
          "evidence": "vendor",
          "precision": "Q8",
          "speed": null,
          "runtime": "zonos3-serve",
          "gpuCount": 1,
          "testedGpuIds": [
            "h100-80"
          ],
          "notes": "73 GiB, H100 sm_90a, driver 570+, Python 3.12+; P95 primeiro áudio 70ms em 1 stream."
        },
        {
          "vramGb": 40,
          "source": "zonosSmall",
          "quality": "NVFP4",
          "evidence": "vendor",
          "precision": "NVFP4",
          "speed": null,
          "runtime": "zonos3-serve",
          "gpuCount": 1,
          "testedGpuIds": [
            "h100-80"
          ],
          "notes": "40 GiB em H100; não extrapolar A100."
        },
        {
          "vramGb": 140,
          "source": "zonosSmall",
          "quality": "BF16",
          "evidence": "vendor",
          "precision": "BF16",
          "speed": null,
          "runtime": "zonos3-serve",
          "gpuCount": 2,
          "testedGpuIds": [
            "h100-80"
          ],
          "notes": "2 H100 80 GB, fora single GPU."
        }
      ],
      "sourceIds": [
        "zonosSmall"
      ],
      "notes": "61B total/3,9B ativos; 100+ idiomas fala e 195 alvos de tradução, lista parcial; referência até 240 s. API anunciada, preço N/D. Não confundir WER de fala gerada com ASR.",
      "technicalFacts": [
        {
          "key": "activeParameters",
          "value": 3.9,
          "unit": "B",
          "source": "zonosSmall",
          "scope": "por token",
          "evidence": "vendor"
        },
        {
          "key": "speechLanguagesMin",
          "value": 100,
          "unit": "idiomas",
          "source": "zonosSmall",
          "scope": "100+",
          "evidence": "vendor"
        },
        {
          "key": "translationTargets",
          "value": 195,
          "unit": "idiomas",
          "source": "zonosSmall",
          "scope": "tradução",
          "evidence": "vendor"
        },
        {
          "key": "referenceMax",
          "value": 240,
          "unit": "s",
          "source": "zonosSmall",
          "scope": "referências combinadas",
          "evidence": "vendor"
        },
        {
          "key": "ASR mean ER",
          "value": 4.07,
          "unit": "%",
          "source": "zonosSmall",
          "scope": "8 idiomas Open ASR",
          "evidence": "vendor"
        },
        {
          "key": "ASR long-form English WER",
          "value": 10.27,
          "unit": "%",
          "source": "zonosSmall",
          "scope": "Open ASR 18/12",
          "evidence": "vendor"
        },
        {
          "key": "MMAU",
          "value": 74.9,
          "unit": "%",
          "source": "zonosSmall",
          "scope": "standalone",
          "evidence": "vendor"
        },
        {
          "key": "MMAR",
          "value": 64,
          "unit": "%",
          "source": "zonosSmall",
          "scope": "standalone",
          "evidence": "vendor"
        },
        {
          "key": "Big Bench Audio",
          "value": 79.4,
          "unit": "%",
          "source": "zonosSmall",
          "scope": "standalone",
          "evidence": "vendor"
        },
        {
          "key": "MMSU",
          "value": 63.9,
          "unit": "%",
          "source": "zonosSmall",
          "scope": "standalone",
          "evidence": "vendor"
        },
        {
          "key": "MMAU-Pro",
          "value": 55.3,
          "unit": "%",
          "source": "zonosSmall",
          "scope": "standalone",
          "evidence": "vendor"
        }
      ],
      "parametersBillions": 61,
      "languagesPartial": true
    },
    {
      "id": "hy-world-3",
      "name": "Hy World 3",
      "provider": "Tencent",
      "category": "3d",
      "released": "2026-12-21",
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [
        "Panorama 8K"
      ],
      "formats": [
        "3D Gaussian Splatting (3DGS)",
        "nuvem de pontos",
        "mapa de profundidade"
      ],
      "capabilities": [
        "text-to-3d world",
        "image-to-3d world",
        "scene reconstruction",
        "agent-assisted editing",
        "asset replacement"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "hyWorld3",
        "hyWorld3Paper"
      ],
      "notes": "Generator + Reconstructor + Composer. 8K panorâmico, não resolução geométrica. Integra assets Hy3D, sem inferir exportação mesh da cena. Pesos/API/tarifas N/D.",
      "technicalFacts": [
        {
          "key": "panoramaResolution",
          "value": "8K",
          "unit": null,
          "source": "hyWorld3",
          "scope": "panorama",
          "evidence": "vendor"
        },
        {
          "key": "worldModelModules",
          "value": 3,
          "unit": "módulos",
          "source": "hyWorld3",
          "scope": "geração, reconstrução, composição",
          "evidence": "vendor"
        }
      ]
    },
    {
      "id": "hy-world-2-1",
      "name": "Hy World 2.1",
      "provider": "Tencent",
      "category": "3d",
      "released": null,
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "3d world generation"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "hyWorld3"
      ],
      "notes": "Baseline da tabela Tencent; API, pesos e metadados primários não revalidados. Não é gerador de malha de objeto.",
      "technicalFacts": []
    },
    {
      "id": "marble-1-1-plus",
      "name": "Marble 1.1 Plus",
      "provider": "World Labs",
      "category": "3d",
      "released": null,
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "3d world generation"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "hyWorld3"
      ],
      "notes": "Baseline da tabela Tencent; API, pesos e metadados primários não revalidados. Não é gerador de malha de objeto.",
      "technicalFacts": []
    },
    {
      "id": "lyra-2-0-world",
      "name": "Lyra 2.0",
      "provider": "NVIDIA",
      "category": "3d",
      "released": null,
      "status": "released",
      "openWeights": null,
      "license": null,
      "languages": [],
      "languageCount": null,
      "resolutions": [],
      "formats": [],
      "capabilities": [
        "3d world generation"
      ],
      "prices": [],
      "profiles": [],
      "sourceIds": [
        "hyWorld3"
      ],
      "notes": "Baseline da tabela Tencent; API, pesos e metadados primários não revalidados. Não é gerador de malha de objeto.",
      "technicalFacts": []
    }
  ],
  "cohorts": [
    {
      "id": "aa-image-t2i-2-1",
      "name": "AA Image T2I v2.1",
      "category": "image",
      "source": "aaImage",
      "date": "2026-12-11",
      "unit": "Elo",
      "direction": "desc",
      "rows": [
        {
          "modelId": "gpt-image-2-6-sunburst",
          "score": 1266,
          "ci": 13,
          "priceUsd": 210.72,
          "config": "max"
        },
        {
          "modelId": "gpt-image-2-6-flare",
          "score": 1228,
          "ci": 11,
          "priceUsd": 210.72,
          "config": "max"
        },
        {
          "modelId": "gpt-image-2-5-sunburst",
          "score": 1227,
          "ci": 10,
          "priceUsd": 210.72,
          "config": "max"
        },
        {
          "modelId": "gpt-image-2-5-flare",
          "score": 1213,
          "ci": 10,
          "priceUsd": 210.72,
          "config": "max"
        },
        {
          "modelId": "nano-banana-3",
          "score": 1212,
          "ci": 14,
          "priceUsd": 33.6,
          "config": null
        },
        {
          "modelId": "mai-image-2-7",
          "score": 1206,
          "ci": 12,
          "priceUsd": 34.82,
          "config": null
        },
        {
          "modelId": "gpt-image-2",
          "score": 1198,
          "ci": 11,
          "priceUsd": 211,
          "config": "high"
        },
        {
          "modelId": "flux-3-1-fast",
          "score": 1186,
          "ci": 12,
          "priceUsd": 15,
          "config": "Fast"
        },
        {
          "modelId": "flux-3-1-quality",
          "score": 1183,
          "ci": 12,
          "priceUsd": 30,
          "config": "Quality"
        },
        {
          "modelId": "kling-image-4",
          "score": 1177,
          "ci": 12,
          "priceUsd": 63,
          "config": null
        },
        {
          "modelId": "gemini-nano-banana-2-1",
          "score": 1171,
          "ci": 11,
          "priceUsd": 33.6,
          "config": null
        },
        {
          "modelId": "mai-image-2-6",
          "score": 1167,
          "ci": 11,
          "priceUsd": 38.91,
          "config": null
        },
        {
          "modelId": "grok-imagine-image-2-0",
          "score": 1167,
          "ci": 11,
          "priceUsd": 60,
          "config": null
        },
        {
          "modelId": "mai-image-2-7-flash",
          "score": 1161,
          "ci": 12,
          "priceUsd": 10.24,
          "config": null
        },
        {
          "modelId": "canva-craft",
          "score": 1154,
          "ci": 12,
          "priceUsd": 30,
          "config": null
        },
        {
          "modelId": "nano-banana-2",
          "score": 1145,
          "ci": 10,
          "priceUsd": 67,
          "config": null
        },
        {
          "modelId": "seedream-5-5",
          "score": 1133,
          "ci": 12,
          "priceUsd": 20,
          "config": null
        },
        {
          "modelId": "muse-image",
          "score": 1126,
          "ci": 11,
          "priceUsd": 10,
          "config": null
        },
        {
          "modelId": "mai-image-2-6-flash",
          "score": 1122,
          "ci": 11,
          "priceUsd": 19.46,
          "config": null
        },
        {
          "modelId": "mai-image-2-5",
          "score": 1117,
          "ci": 10,
          "priceUsd": 48.13,
          "config": null
        },
        {
          "modelId": "nano-banana-pro",
          "score": 1117,
          "ci": 10,
          "priceUsd": 134,
          "config": null
        },
        {
          "modelId": "flux-3-image",
          "score": 1116,
          "ci": 11,
          "priceUsd": 48,
          "config": null
        },
        {
          "modelId": "mai-image-2-5-pro",
          "score": 1114,
          "ci": 9,
          "priceUsd": 108.54,
          "config": null
        },
        {
          "modelId": "nano-banana-2-lite",
          "score": 1108,
          "ci": 10,
          "priceUsd": 33.6,
          "config": null
        },
        {
          "modelId": "seedream-5-pro",
          "score": 1102,
          "ci": 10,
          "priceUsd": 90,
          "config": null
        },
        {
          "modelId": "ming-image-0-2-design",
          "score": 1094,
          "ci": 12,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "qwen-image-3-pro",
          "score": 1091,
          "ci": 11,
          "priceUsd": 40,
          "config": null
        },
        {
          "modelId": "qwen-image-3",
          "score": 1076,
          "ci": 11,
          "priceUsd": 30,
          "config": null
        },
        {
          "modelId": "minimax-h3-image-highspeed",
          "score": 1069,
          "ci": 13,
          "priceUsd": 35.29,
          "config": null
        },
        {
          "modelId": "minimax-h3-image",
          "score": 1065,
          "ci": 13,
          "priceUsd": 21.79,
          "config": null
        },
        {
          "modelId": "qwen-image-2-1-pro",
          "score": 1057,
          "ci": 11,
          "priceUsd": 35.33,
          "config": null
        },
        {
          "modelId": "grok-imagine-quality",
          "score": 1050,
          "ci": 9,
          "priceUsd": 50,
          "config": null
        },
        {
          "modelId": "qwen-image-2-1",
          "score": 1046,
          "ci": 11,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "flux-3-klein",
          "score": 1038,
          "ci": 11,
          "priceUsd": 9,
          "config": null
        },
        {
          "modelId": "mai-image-2-5-flash",
          "score": 1036,
          "ci": 11,
          "priceUsd": 19.97,
          "config": null
        }
      ],
      "priceUnit": "USD/1000 imagens"
    },
    {
      "id": "aa-video-t2v-2-1",
      "name": "AA Video T2V v2.1 com áudio",
      "category": "video",
      "source": "aaVideo",
      "date": "2026-12-11",
      "unit": "Elo",
      "direction": "desc",
      "rows": [
        {
          "modelId": "agnes-video-3-preview",
          "score": 1176,
          "ci": 12,
          "priceUsd": 4.8,
          "config": null
        },
        {
          "modelId": "utopai-x",
          "score": 1173,
          "ci": 12,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "wan-3-0",
          "score": 1171,
          "ci": 11,
          "priceUsd": 12,
          "config": null
        },
        {
          "modelId": "minimax-h3",
          "score": 1162,
          "ci": 11,
          "priceUsd": 4.8,
          "config": "768p"
        },
        {
          "modelId": "hyperflow-h3",
          "score": 1156,
          "ci": 12,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "seedance-2-5",
          "score": 1150,
          "ci": 11,
          "priceUsd": 34.12,
          "config": null
        },
        {
          "modelId": "magi-2",
          "score": 1150,
          "ci": 12,
          "priceUsd": 4.8,
          "config": null
        },
        {
          "modelId": "flux-3-max-video",
          "score": 1150,
          "ci": 12,
          "priceUsd": 8.7,
          "config": null
        },
        {
          "modelId": "gemini-omni-1-2-flash",
          "score": 1149,
          "ci": 12,
          "priceUsd": 6.26,
          "config": null
        },
        {
          "modelId": "heygen-video-1",
          "score": 1148,
          "ci": 11,
          "priceUsd": 2.4,
          "config": null
        }
      ],
      "priceUnit": "USD/min vídeo"
    },
    {
      "id": "aa-video-i2v-2-1",
      "name": "AA Video I2V v2.1 com áudio",
      "category": "video",
      "source": "aaI2V",
      "date": "2026-12-11",
      "unit": "Elo",
      "direction": "desc",
      "rows": [
        {
          "modelId": "magi-2",
          "score": 1159,
          "ci": 13,
          "priceUsd": 4.8,
          "config": null
        },
        {
          "modelId": "seedance-2-5",
          "score": 1157,
          "ci": 12,
          "priceUsd": 34.12,
          "config": null
        },
        {
          "modelId": "utopai-x",
          "score": 1148,
          "ci": 12,
          "priceUsd": null,
          "config": null
        }
      ],
      "priceUnit": "USD/min vídeo"
    },
    {
      "id": "aa-tts-provider",
      "name": "AA Speech Arena — vozes nativas",
      "category": "speech",
      "source": "aaTTS",
      "date": "2026-12-11",
      "unit": "Elo",
      "direction": "desc",
      "rows": [
        {
          "modelId": "qwen-audio-3-1-tts-plus",
          "score": 1355,
          "ci": 18,
          "priceUsd": 27.59,
          "config": null
        },
        {
          "modelId": "eleven-v4-turbo",
          "score": 1347,
          "ci": 14,
          "priceUsd": 40,
          "config": null
        },
        {
          "modelId": "eleven-v4",
          "score": 1341,
          "ci": 13,
          "priceUsd": 80,
          "config": null
        },
        {
          "modelId": "fish-s3-pro",
          "score": 1337,
          "ci": 19,
          "priceUsd": 15,
          "config": null
        },
        {
          "modelId": "stepaudio-3-tts",
          "score": 1308,
          "ci": 15,
          "priceUsd": 14,
          "config": null
        },
        {
          "modelId": "cartesia-sonic-3-6",
          "score": 1296,
          "ci": 12,
          "priceUsd": 49,
          "config": null
        },
        {
          "modelId": "speechify-simba-3-5",
          "score": 1296,
          "ci": 14,
          "priceUsd": 6.58,
          "config": null
        },
        {
          "modelId": "gemini-3-8-flash-tts",
          "score": 1286,
          "ci": 12,
          "priceUsd": 16.49,
          "config": null
        },
        {
          "modelId": "lightning-v3-1-pro",
          "score": 1282,
          "ci": 13,
          "priceUsd": 19.5,
          "config": null
        },
        {
          "modelId": "fish-drama-3",
          "score": 1281,
          "ci": 14,
          "priceUsd": 15,
          "config": null
        },
        {
          "modelId": "inworld-tts-2",
          "score": 1275,
          "ci": 12,
          "priceUsd": 20.83,
          "config": null
        },
        {
          "modelId": "gemini-3-8-flash-lite-tts",
          "score": 1269,
          "ci": 11,
          "priceUsd": 11.03,
          "config": null
        },
        {
          "modelId": "qwen-audio-3-0-tts-plus",
          "score": 1266,
          "ci": 12,
          "priceUsd": 19.31,
          "config": null
        },
        {
          "modelId": "speechify-simba-3-2",
          "score": 1257,
          "ci": 11,
          "priceUsd": 6.58,
          "config": null
        },
        {
          "modelId": "breeze-tts-2",
          "score": 1230,
          "ci": 11,
          "priceUsd": 34,
          "config": null
        },
        {
          "modelId": "gemini-3-1-flash-tts",
          "score": 1220,
          "ci": 10,
          "priceUsd": 18.31,
          "config": null
        },
        {
          "modelId": "eleven-v3-conversational",
          "score": 1218,
          "ci": 11,
          "priceUsd": 50,
          "config": null
        },
        {
          "modelId": "stepaudio-2-5-tts",
          "score": 1216,
          "ci": 11,
          "priceUsd": 85,
          "config": null
        },
        {
          "modelId": "inworld-tts-2-flash",
          "score": 1215,
          "ci": 11,
          "priceUsd": 10.42,
          "config": null
        },
        {
          "modelId": "voxtral-3-tts",
          "score": 1211,
          "ci": 12,
          "priceUsd": 13,
          "config": null
        },
        {
          "modelId": "assemblyai-tts-1",
          "score": 1207,
          "ci": 13,
          "priceUsd": 15,
          "config": null
        },
        {
          "modelId": "eleven-v3",
          "score": 1197,
          "ci": 10,
          "priceUsd": 100,
          "config": null
        }
      ],
      "priceUnit": "USD/1M caracteres"
    },
    {
      "id": "aa-music-vocal-1-1",
      "name": "AA Music Vocal v1.1",
      "category": "music",
      "source": "aaMusicV",
      "date": "2026-12-11",
      "unit": "Elo",
      "direction": "desc",
      "rows": [
        {
          "modelId": "ace-music-v1",
          "score": 1159,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "suno-v6",
          "score": 1148,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "suno-v6-mini",
          "score": 1139,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "mureka-v9-5",
          "score": 1104,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "migu-music-v1",
          "score": 1088,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "eleven-music",
          "score": 1003,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "eleven-music-v2",
          "score": 1007,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "minimax-music-3",
          "score": 1000,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "minimax-music-2-6",
          "score": 992,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "minimax-music-2-5-plus",
          "score": 989,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "melodia-v3",
          "score": 968,
          "ci": null,
          "priceUsd": null,
          "config": null
        }
      ],
      "priceUnit": null
    },
    {
      "id": "aa-music-instrumental-1-1",
      "name": "AA Music Instrumental v1.1",
      "category": "music",
      "source": "aaMusicI",
      "date": "2026-12-11",
      "unit": "Elo",
      "direction": "desc",
      "rows": [
        {
          "modelId": "suno-v6",
          "score": 1144,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "suno-v6-mini",
          "score": 1107,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "mureka-v9-5",
          "score": 1082,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "mureka-v9",
          "score": 1078,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "lyria-3-pro",
          "score": 1074,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "lyria-3-5",
          "score": 1073,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "eleven-music",
          "score": 1017,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "eleven-music-v2",
          "score": 1010,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "eleven-music-v2-5",
          "score": 996,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "stable-audio-3-large",
          "score": 1009,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "stable-audio-3-medium",
          "score": 991,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "stable-audio-3-small",
          "score": 941,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "stable-audio-2-5",
          "score": 982,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "minimax-music-3",
          "score": 1000,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "minimax-music-2-6",
          "score": 999,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "minimax-music-2-5-plus",
          "score": 1005,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "melodia-v3",
          "score": 991,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "lyria-2",
          "score": 924,
          "ci": null,
          "priceUsd": null,
          "config": null
        },
        {
          "modelId": "musicgen",
          "score": 863,
          "ci": null,
          "priceUsd": null,
          "config": null
        }
      ],
      "priceUnit": null
    },
    {
      "id": "aa-asr-wer",
      "name": "AA-WER — transcrição, menor é melhor",
      "category": "transcription",
      "source": "aaSTT",
      "date": "2026-12-11",
      "unit": "%",
      "direction": "asc",
      "rows": [
        {
          "modelId": "fun-realtime-asr-preview",
          "score": 1.73,
          "ci": null,
          "priceUsd": null,
          "config": "Endpoint observado; não execução local"
        },
        {
          "modelId": "mai-transcribe-2-5",
          "score": 1.95,
          "ci": null,
          "priceUsd": null,
          "config": "Endpoint observado; não execução local"
        },
        {
          "modelId": "scribe-v3",
          "score": 1.95,
          "ci": null,
          "priceUsd": null,
          "config": "Endpoint observado; não execução local"
        },
        {
          "modelId": "xing-audio-4-asr",
          "score": 2,
          "ci": null,
          "priceUsd": null,
          "config": "Endpoint observado; não execução local"
        },
        {
          "modelId": "mai-transcribe-2",
          "score": 2.04,
          "ci": null,
          "priceUsd": null,
          "config": "Endpoint observado; não execução local"
        },
        {
          "modelId": "sov-transcribe-1",
          "score": 2.28,
          "ci": null,
          "priceUsd": null,
          "config": "Endpoint observado; não execução local"
        },
        {
          "modelId": "voxtral-small",
          "score": 2.77,
          "ci": null,
          "priceUsd": null,
          "config": "Endpoint observado; não execução local"
        },
        {
          "modelId": "nemotron-3-5-transcribe",
          "score": 2.81,
          "ci": null,
          "priceUsd": null,
          "config": "Endpoint observado; não execução local"
        }
      ],
      "priceUnit": null
    },
    {
      "id": "aa-diarization-wder",
      "name": "AA Diarization Index v1.1 — WDER, menor é melhor",
      "category": "transcription",
      "source": "aaSTT",
      "date": "2026-12-11",
      "unit": "%",
      "direction": "asc",
      "rows": [
        {
          "modelId": "nemotron-3-5-transcribe",
          "score": 3.6,
          "ci": null,
          "priceUsd": null,
          "config": "Conversas em inglês; snapshot 10/12"
        },
        {
          "modelId": "voxtral-small-transcribe-3",
          "score": 7.6,
          "ci": null,
          "priceUsd": null,
          "config": "Conversas em inglês; snapshot 10/12"
        },
        {
          "modelId": "assemblyai-stt-3-7",
          "score": 8,
          "ci": null,
          "priceUsd": null,
          "config": "Conversas em inglês; snapshot 10/12"
        },
        {
          "modelId": "muse-voice-transcribe",
          "score": 8.6,
          "ci": null,
          "priceUsd": null,
          "config": "Conversas em inglês; snapshot 10/12"
        }
      ],
      "priceUnit": null
    },
    {
      "id": "3d-rapidata-live-overall",
      "name": "Rapidata — preferência geral (consulta 11/12/2026)",
      "category": "3d",
      "unit": "Elo",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "rapidata3dLive",
      "priceUnit": null,
      "scope": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald.",
      "rows": [
        {
          "modelId": "hi3d-v3",
          "score": 1347,
          "ci": 14,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "meshy-7-1",
          "score": 1325,
          "ci": 14,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "meshy-7",
          "score": 1280,
          "ci": 14,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "tripo-h3-1",
          "score": 1237,
          "ci": 13,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "hunyuan3d-3-6",
          "score": 1234,
          "ci": 14,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "hunyuan3d-3-1-pro",
          "score": 1127,
          "ci": 13,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "seed3d-2",
          "score": 1064,
          "ci": 13,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "trellis-2-4b",
          "score": 992,
          "ci": 13,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "rodin-2-5-high",
          "score": 944,
          "ci": 13,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "pixal3d",
          "score": 816,
          "ci": 16,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "idol-max",
          "score": 776,
          "ci": 14,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        },
        {
          "modelId": "rodin-2-5-low",
          "score": 775,
          "ci": 13,
          "priceUsd": null,
          "config": "357 imagens; 104.584 comparações; 522.918 respostas; 12 linhas visíveis; IC95% Wald."
        }
      ]
    },
    {
      "id": "3d-rapidata-snapshot-overall",
      "name": "Rapidata dataset — Geral",
      "category": "3d",
      "unit": "Elo",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "rapidata3dSnapshot",
      "priceUnit": null,
      "scope": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live.",
      "rows": [
        {
          "modelId": "hi3d-v3",
          "score": 1372,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "meshy-7-1",
          "score": 1387,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "meshy-7",
          "score": 1294,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "tripo-h3-1",
          "score": 1243,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "hunyuan3d-3-1-pro",
          "score": 1131,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "seed3d-2",
          "score": 1076,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "trellis-2-4b",
          "score": 986,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "rodin-2-5-high",
          "score": 945,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "rodin-2-5-low",
          "score": 755,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "pixal3d",
          "score": 811,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 734,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "sam-3d-objects",
          "score": 632,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "trellis-image-large",
          "score": 633,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live. Identificação pela família; variante do baseline não explicitada na tabela."
        }
      ]
    },
    {
      "id": "3d-rapidata-snapshot-geometry",
      "name": "Rapidata dataset — Geometria",
      "category": "3d",
      "unit": "Elo",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "rapidata3dSnapshot",
      "priceUnit": null,
      "scope": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live.",
      "rows": [
        {
          "modelId": "hi3d-v3",
          "score": 1326,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "meshy-7-1",
          "score": 1366,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "meshy-7",
          "score": 1270,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "tripo-h3-1",
          "score": 1226,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "hunyuan3d-3-1-pro",
          "score": 1108,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "seed3d-2",
          "score": 1017,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "trellis-2-4b",
          "score": 1056,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "rodin-2-5-high",
          "score": 1116,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "rodin-2-5-low",
          "score": 828,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "pixal3d",
          "score": 787,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 727,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "sam-3d-objects",
          "score": 666,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "trellis-image-large",
          "score": 650,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live. Identificação pela família; variante do baseline não explicitada na tabela."
        }
      ]
    },
    {
      "id": "3d-rapidata-snapshot-appearance",
      "name": "Rapidata dataset — Aparência",
      "category": "3d",
      "unit": "Elo",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "rapidata3dSnapshot",
      "priceUnit": null,
      "scope": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live.",
      "rows": [
        {
          "modelId": "hi3d-v3",
          "score": 1430,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "meshy-7-1",
          "score": 1418,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "meshy-7",
          "score": 1326,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "tripo-h3-1",
          "score": 1269,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "hunyuan3d-3-1-pro",
          "score": 1160,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "seed3d-2",
          "score": 1140,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "trellis-2-4b",
          "score": 917,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "rodin-2-5-high",
          "score": 770,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "rodin-2-5-low",
          "score": 676,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "pixal3d",
          "score": 833,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 737,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "sam-3d-objects",
          "score": 590,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live."
        },
        {
          "modelId": "trellis-image-large",
          "score": 609,
          "ci": null,
          "priceUsd": null,
          "config": "Snapshot dataset 78.265 comparações, 403.888 votos; checkpoint TRELLIS não explicitado (registro família imagem); distinto do live. Identificação pela família; variante do baseline não explicitada na tabela."
        }
      ]
    },
    {
      "id": "3d-spar-gso-cd",
      "name": "SPAR3D paper — GSO — Chamfer Distance",
      "category": "3d",
      "unit": "distância",
      "direction": "asc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.204,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.174,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.196,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.161,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.145,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.135,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.137,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.12,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-gso-fs01",
      "name": "SPAR3D paper — GSO — F-score @0.1",
      "category": "3d",
      "unit": "fração",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.359,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.422,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.356,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.437,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.501,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.545,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.54,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.584,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-gso-fs02",
      "name": "SPAR3D paper — GSO — F-score @0.2",
      "category": "3d",
      "unit": "fração",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.638,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.703,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.635,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.735,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.784,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.812,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.806,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.85,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-gso-fs05",
      "name": "SPAR3D paper — GSO — F-score @0.5",
      "category": "3d",
      "unit": "fração",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.922,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.949,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.936,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.961,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.968,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.971,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.97,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.983,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-gso-psnr",
      "name": "SPAR3D paper — GSO — PSNR",
      "category": "3d",
      "unit": "dB",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 15.3,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 17.1,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 17,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 17.5,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 18.5,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 18.1,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 18,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 18.6,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-gso-ssim",
      "name": "SPAR3D paper — GSO — SSIM",
      "category": "3d",
      "unit": "fração",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.802,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.819,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.818,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.83,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.837,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.838,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.839,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.836,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-gso-lpips",
      "name": "SPAR3D paper — GSO — LPIPS",
      "category": "3d",
      "unit": "distância",
      "direction": "asc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.205,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.169,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.184,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.169,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.151,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.146,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.145,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.139,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-gso-time",
      "name": "SPAR3D paper — GSO — Tempo de inferência",
      "category": "3d",
      "unit": "s",
      "direction": "asc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 3.1,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 5.1,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 41,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 7.4,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.2,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 36.1,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.3,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.7,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 1; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-omni-cd",
      "name": "SPAR3D paper — OmniObject3D — Chamfer Distance",
      "category": "3d",
      "unit": "distância",
      "direction": "asc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.212,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.16,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.2,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.155,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.144,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.145,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.138,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.122,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-omni-fs01",
      "name": "SPAR3D paper — OmniObject3D — F-score @0.1",
      "category": "3d",
      "unit": "fração",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.349,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.48,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.366,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.482,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.537,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.546,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.554,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.587,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-omni-fs02",
      "name": "SPAR3D paper — OmniObject3D — F-score @0.2",
      "category": "3d",
      "unit": "fração",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.624,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.744,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.638,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.765,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.785,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.79,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.8,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.845,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-omni-fs05",
      "name": "SPAR3D paper — OmniObject3D — F-score @0.5",
      "category": "3d",
      "unit": "fração",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.909,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.957,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.924,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.962,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.963,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.962,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.967,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.978,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-omni-psnr",
      "name": "SPAR3D paper — OmniObject3D — PSNR",
      "category": "3d",
      "unit": "dB",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 14.8,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 16.7,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 16.1,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 17,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 18,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 17.2,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 17.4,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 17.9,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-omni-ssim",
      "name": "SPAR3D paper — OmniObject3D — SSIM",
      "category": "3d",
      "unit": "fração",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.8006,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.819,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.81,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.828,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.835,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.832,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.836,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.832,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-omni-lpips",
      "name": "SPAR3D paper — OmniObject3D — LPIPS",
      "category": "3d",
      "unit": "distância",
      "direction": "asc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 0.205,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 0.161,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 0.188,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 0.162,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.147,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 0.15,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.145,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.14,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-spar-omni-time",
      "name": "SPAR3D paper — OmniObject3D — Tempo de inferência",
      "category": "3d",
      "unit": "s",
      "direction": "asc",
      "date": "2026-12-11",
      "source": "spar3dPaper",
      "priceUnit": null,
      "scope": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab.",
      "rows": [
        {
          "modelId": "shap-e",
          "score": 3.1,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "ln3diff",
          "score": 5,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "lgm",
          "score": 42,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "crm",
          "score": 7,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "triposr",
          "score": 0.2,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "instantmesh",
          "score": 34.7,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "stable-fast-3d",
          "score": 0.3,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        },
        {
          "modelId": "spar3d",
          "score": 0.7,
          "ci": null,
          "priceUsd": null,
          "config": "2025; tabela 2; ~250 objetos; alinhamento normalizado e ICP; autor SPAR3D. Tempo não medido no Colab."
        }
      ]
    },
    {
      "id": "3d-hy21-shape-ulip-t",
      "name": "Tencent 2.1 — geometria — ULIP-T",
      "category": "3d",
      "unit": "similaridade",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "hunyuan21",
      "priceUnit": null,
      "scope": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas.",
      "rows": [
        {
          "modelId": "michelangelo",
          "score": 0.0752,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        },
        {
          "modelId": "craftsman",
          "score": 0.0745,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        },
        {
          "modelId": "triposg-1-5b",
          "score": 0.0767,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "step1x-3d",
          "score": 0.0735,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "trellis-image-large",
          "score": 0.0769,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "direct3d-s2",
          "score": 0.0706,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 0.0774,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        }
      ]
    },
    {
      "id": "3d-hy21-shape-ulip-i",
      "name": "Tencent 2.1 — geometria — ULIP-I",
      "category": "3d",
      "unit": "similaridade",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "hunyuan21",
      "priceUnit": null,
      "scope": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas.",
      "rows": [
        {
          "modelId": "michelangelo",
          "score": 0.1152,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        },
        {
          "modelId": "craftsman",
          "score": 0.1296,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        },
        {
          "modelId": "triposg-1-5b",
          "score": 0.1225,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "step1x-3d",
          "score": 0.1183,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "trellis-image-large",
          "score": 0.1267,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "direct3d-s2",
          "score": 0.1134,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 0.1395,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        }
      ]
    },
    {
      "id": "3d-hy21-shape-uni3d-t",
      "name": "Tencent 2.1 — geometria — Uni3D-T",
      "category": "3d",
      "unit": "similaridade",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "hunyuan21",
      "priceUnit": null,
      "scope": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas.",
      "rows": [
        {
          "modelId": "michelangelo",
          "score": 0.2133,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        },
        {
          "modelId": "craftsman",
          "score": 0.2375,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        },
        {
          "modelId": "triposg-1-5b",
          "score": 0.2506,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "step1x-3d",
          "score": 0.2554,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "trellis-image-large",
          "score": 0.2496,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "direct3d-s2",
          "score": 0.2346,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 0.2556,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        }
      ]
    },
    {
      "id": "3d-hy21-shape-uni3d-i",
      "name": "Tencent 2.1 — geometria — Uni3D-I",
      "category": "3d",
      "unit": "similaridade",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "hunyuan21",
      "priceUnit": null,
      "scope": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas.",
      "rows": [
        {
          "modelId": "michelangelo",
          "score": 0.2611,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        },
        {
          "modelId": "craftsman",
          "score": 0.2987,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        },
        {
          "modelId": "triposg-1-5b",
          "score": 0.3129,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "step1x-3d",
          "score": 0.3195,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "trellis-image-large",
          "score": 0.3116,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "direct3d-s2",
          "score": 0.293,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 0.3213,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa shape, não qualidade final; versões de baselines nem sempre especificadas."
        }
      ]
    },
    {
      "id": "3d-hy21-texture-clip-fid",
      "name": "Tencent 2.1 — textura — CLIP-FiD",
      "category": "3d",
      "unit": "score",
      "direction": "asc",
      "date": "2026-12-11",
      "source": "hunyuan21",
      "priceUnit": null,
      "scope": "Relatório fabricante, 2025; etapa Paint/textura, não geometria.",
      "rows": [
        {
          "modelId": "syncmvd-ipa",
          "score": 28.39,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "texgen",
          "score": 28.24,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "hunyuan3d-2",
          "score": 26.44,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 24.78,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        }
      ]
    },
    {
      "id": "3d-hy21-texture-cmmd",
      "name": "Tencent 2.1 — textura — CMMD",
      "category": "3d",
      "unit": "score",
      "direction": "asc",
      "date": "2026-12-11",
      "source": "hunyuan21",
      "priceUnit": null,
      "scope": "Relatório fabricante, 2025; etapa Paint/textura, não geometria.",
      "rows": [
        {
          "modelId": "syncmvd-ipa",
          "score": 2.397,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "texgen",
          "score": 2.448,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "hunyuan3d-2",
          "score": 2.318,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 2.191,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        }
      ]
    },
    {
      "id": "3d-hy21-texture-clip-i",
      "name": "Tencent 2.1 — textura — CLIP-I",
      "category": "3d",
      "unit": "score",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "hunyuan21",
      "priceUnit": null,
      "scope": "Relatório fabricante, 2025; etapa Paint/textura, não geometria.",
      "rows": [
        {
          "modelId": "syncmvd-ipa",
          "score": 0.8823,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "texgen",
          "score": 0.8818,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "hunyuan3d-2",
          "score": 0.8893,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 0.9207,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        }
      ]
    },
    {
      "id": "3d-hy21-texture-lpips",
      "name": "Tencent 2.1 — textura — LPIPS",
      "category": "3d",
      "unit": "score",
      "direction": "asc",
      "date": "2026-12-11",
      "source": "hunyuan21",
      "priceUnit": null,
      "scope": "Relatório fabricante, 2025; etapa Paint/textura, não geometria.",
      "rows": [
        {
          "modelId": "syncmvd-ipa",
          "score": 0.1423,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "texgen",
          "score": 0.1331,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "hunyuan3d-2",
          "score": 0.1261,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 0.1211,
          "ci": null,
          "priceUsd": null,
          "config": "Relatório fabricante, 2025; etapa Paint/textura, não geometria."
        }
      ]
    },
    {
      "id": "3d-trellis2-clip",
      "name": "TRELLIS.2 paper — CLIP",
      "category": "3d",
      "unit": "similaridade",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "trellis2Paper",
      "priceUnit": null,
      "scope": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map.",
      "rows": [
        {
          "modelId": "trellis-image-large",
          "score": 0.876,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "step1x-3d",
          "score": 0.875,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 0.869,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        },
        {
          "modelId": "trellis-2-4b",
          "score": 0.894,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        }
      ]
    },
    {
      "id": "3d-trellis2-clip-n",
      "name": "TRELLIS.2 paper — CLIP-N",
      "category": "3d",
      "unit": "similaridade",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "trellis2Paper",
      "priceUnit": null,
      "scope": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map.",
      "rows": [
        {
          "modelId": "trellis-image-large",
          "score": 0.748,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hi3dgen",
          "score": 0.753,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        },
        {
          "modelId": "direct3d-s2",
          "score": 0.746,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "step1x-3d",
          "score": 0.738,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 0.753,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        },
        {
          "modelId": "trellis-2-4b",
          "score": 0.758,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        }
      ]
    },
    {
      "id": "3d-trellis2-ulip-2",
      "name": "TRELLIS.2 paper — ULIP-2",
      "category": "3d",
      "unit": "similaridade",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "trellis2Paper",
      "priceUnit": null,
      "scope": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map.",
      "rows": [
        {
          "modelId": "trellis-image-large",
          "score": 0.47,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hi3dgen",
          "score": 0.395,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        },
        {
          "modelId": "direct3d-s2",
          "score": 0.42,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "step1x-3d",
          "score": 0.464,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 0.474,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        },
        {
          "modelId": "trellis-2-4b",
          "score": 0.477,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        }
      ]
    },
    {
      "id": "3d-trellis2-uni3d",
      "name": "TRELLIS.2 paper — Uni3D",
      "category": "3d",
      "unit": "similaridade",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "trellis2Paper",
      "priceUnit": null,
      "scope": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map.",
      "rows": [
        {
          "modelId": "trellis-image-large",
          "score": 0.414,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hi3dgen",
          "score": 0.373,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        },
        {
          "modelId": "direct3d-s2",
          "score": 0.392,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "step1x-3d",
          "score": 0.411,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 0.427,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        },
        {
          "modelId": "trellis-2-4b",
          "score": 0.436,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        }
      ]
    },
    {
      "id": "3d-trellis2-pref",
      "name": "TRELLIS.2 paper — Pref",
      "category": "3d",
      "unit": "%",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "trellis2Paper",
      "priceUnit": null,
      "scope": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map.",
      "rows": [
        {
          "modelId": "trellis-image-large",
          "score": 6.4,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "step1x-3d",
          "score": 11.8,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 13.3,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        },
        {
          "modelId": "trellis-2-4b",
          "score": 66.5,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        }
      ]
    },
    {
      "id": "3d-trellis2-pref-n",
      "name": "TRELLIS.2 paper — Pref-N",
      "category": "3d",
      "unit": "%",
      "direction": "desc",
      "date": "2026-12-11",
      "source": "trellis2Paper",
      "priceUnit": null,
      "scope": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map.",
      "rows": [
        {
          "modelId": "trellis-image-large",
          "score": 2.82,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hi3dgen",
          "score": 6.57,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        },
        {
          "modelId": "direct3d-s2",
          "score": 12.2,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "step1x-3d",
          "score": 0.469,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map. Identificação pela família; variante do baseline não explicitada na tabela."
        },
        {
          "modelId": "hunyuan3d-2-1",
          "score": 7.51,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        },
        {
          "modelId": "trellis-2-4b",
          "score": 69,
          "ci": null,
          "priceUsd": null,
          "config": "Tabela 2, 100 imagens sintéticas; preferência ~40 participantes; teste autores TRELLIS.2; -N = normal map."
        }
      ]
    },
    {
      "id": "zonos3-tts-0",
      "name": "ZTTS2 Clean 35 idiomas WER",
      "category": "speech",
      "source": "zonosSmall",
      "date": "2026-12-31",
      "unit": "%",
      "direction": "asc",
      "priceUnit": null,
      "scope": "Avaliação TTS Zyphra, WER da fala sintetizada, não ASR independente.",
      "rows": [
        {
          "modelId": "zonos3-small",
          "score": 4.84,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação TTS Zyphra, WER da fala sintetizada, não ASR independente."
        }
      ]
    },
    {
      "id": "zonos3-tts-1",
      "name": "ZTTS2 Clean EN/ZH WER",
      "category": "speech",
      "source": "zonosSmall",
      "date": "2026-12-31",
      "unit": "%",
      "direction": "asc",
      "priceUnit": null,
      "scope": "Avaliação TTS Zyphra, WER da fala sintetizada, não ASR independente.",
      "rows": [
        {
          "modelId": "zonos3-small",
          "score": 2.52,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação TTS Zyphra, WER da fala sintetizada, não ASR independente."
        }
      ]
    },
    {
      "id": "zonos3-tts-2",
      "name": "ZTTS2 In-the-Wild 20 idiomas WER",
      "category": "speech",
      "source": "zonosSmall",
      "date": "2026-12-31",
      "unit": "%",
      "direction": "asc",
      "priceUnit": null,
      "scope": "Avaliação TTS Zyphra, WER da fala sintetizada, não ASR independente.",
      "rows": [
        {
          "modelId": "zonos3-small",
          "score": 4.7,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação TTS Zyphra, WER da fala sintetizada, não ASR independente."
        }
      ]
    },
    {
      "id": "zonos3-tts-index",
      "name": "Zyphra TTS Capability Index v1",
      "category": "speech",
      "source": "zonosSmall",
      "date": "2026-12-31",
      "unit": "pontos",
      "direction": "desc",
      "priceUnit": null,
      "scope": "Modo referência, fabricante, não Elo AA.",
      "rows": [
        {
          "modelId": "zonos3-small",
          "score": 53.9,
          "ci": null,
          "priceUsd": null,
          "config": "Modo referência, fabricante, não Elo AA."
        },
        {
          "modelId": "zonos3-mini",
          "score": 44.6,
          "ci": null,
          "priceUsd": null,
          "config": "Modo referência, fabricante, não Elo AA."
        }
      ]
    },
    {
      "id": "3d-hyworld3-0",
      "name": "World models — Aderência ao input",
      "category": "3d",
      "source": "hyWorld3",
      "date": "2026-12-31",
      "unit": "pontos / 5",
      "direction": "desc",
      "priceUnit": null,
      "scope": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS.",
      "rows": [
        {
          "modelId": "hy-world-3",
          "score": 3.05,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "hy-world-2-1",
          "score": 2.73,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "marble-1-1-plus",
          "score": 2.46,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "lyra-2-0-world",
          "score": 1.62,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        }
      ]
    },
    {
      "id": "3d-hyworld3-1",
      "name": "World models — Qualidade geométrica 3D",
      "category": "3d",
      "source": "hyWorld3",
      "date": "2026-12-31",
      "unit": "pontos / 5",
      "direction": "desc",
      "priceUnit": null,
      "scope": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS.",
      "rows": [
        {
          "modelId": "hy-world-3",
          "score": 2.66,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "hy-world-2-1",
          "score": 2.29,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "marble-1-1-plus",
          "score": 2.33,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "lyra-2-0-world",
          "score": 1.28,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        }
      ]
    },
    {
      "id": "3d-hyworld3-2",
      "name": "World models — Visual e texturas",
      "category": "3d",
      "source": "hyWorld3",
      "date": "2026-12-31",
      "unit": "pontos / 5",
      "direction": "desc",
      "priceUnit": null,
      "scope": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS.",
      "rows": [
        {
          "modelId": "hy-world-3",
          "score": 3.08,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "hy-world-2-1",
          "score": 2.57,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "marble-1-1-plus",
          "score": 2.61,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "lyra-2-0-world",
          "score": 1.38,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        }
      ]
    },
    {
      "id": "3d-hyworld3-3",
      "name": "World models — Explorabilidade espacial",
      "category": "3d",
      "source": "hyWorld3",
      "date": "2026-12-31",
      "unit": "pontos / 5",
      "direction": "desc",
      "priceUnit": null,
      "scope": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS.",
      "rows": [
        {
          "modelId": "hy-world-3",
          "score": 3.29,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "hy-world-2-1",
          "score": 3.01,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "marble-1-1-plus",
          "score": 3.12,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "lyra-2-0-world",
          "score": 1.67,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        }
      ]
    },
    {
      "id": "3d-hyworld3-4",
      "name": "World models — Estética da cena",
      "category": "3d",
      "source": "hyWorld3",
      "date": "2026-12-31",
      "unit": "pontos / 5",
      "direction": "desc",
      "priceUnit": null,
      "scope": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS.",
      "rows": [
        {
          "modelId": "hy-world-3",
          "score": 3.27,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "hy-world-2-1",
          "score": 2.95,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "marble-1-1-plus",
          "score": 2.82,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "lyra-2-0-world",
          "score": 1.56,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        }
      ]
    },
    {
      "id": "3d-hyworld3-5",
      "name": "World models — Média geral",
      "category": "3d",
      "source": "hyWorld3",
      "date": "2026-12-31",
      "unit": "pontos / 5",
      "direction": "desc",
      "priceUnit": null,
      "scope": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS.",
      "rows": [
        {
          "modelId": "hy-world-3",
          "score": 3.07,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "hy-world-2-1",
          "score": 2.71,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "marble-1-1-plus",
          "score": 2.67,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        },
        {
          "modelId": "lyra-2-0-world",
          "score": 1.5,
          "ci": null,
          "priceUsd": null,
          "config": "Avaliação humana Tencent, profissionais de arte de jogos, escala 1–5. Média geral de 5 dimensões pesos iguais. Não combinar com BlenderArena ou mesh CD/FS."
        }
      ]
    }
  ],
  "plans": [
    {
      "provider": "Meshy",
      "name": "Free",
      "monthlyUsd": 0,
      "credits": 100,
      "period": "monthly",
      "notes": "CC BY 4.0, uso comercial com atribuição",
      "source": "meshPlanCurrent",
      "maxAssetsAdvertised": 10,
      "concurrency": 1,
      "freeRetriesPerTask": 0,
      "apiAccess": false,
      "outputLicense": "CC BY 4.0"
    },
    {
      "provider": "Tripo",
      "name": "Free",
      "monthlyUsd": 0,
      "annualMonthlyUsd": null,
      "credits": 200,
      "concurrency": null,
      "period": "monthly",
      "notes": "Créditos web, não API.",
      "source": "tripoWeb"
    },
    {
      "provider": "Tripo",
      "name": "Starter",
      "monthlyUsd": 5,
      "annualMonthlyUsd": null,
      "credits": 750,
      "concurrency": 3,
      "period": "monthly",
      "notes": "Créditos web, não API.",
      "source": "tripoWeb"
    },
    {
      "provider": "Tripo",
      "name": "Professional",
      "monthlyUsd": 20,
      "annualMonthlyUsd": 13,
      "credits": 3000,
      "concurrency": 10,
      "period": "monthly",
      "notes": "Opções 3k/6k/12k créditos; preço exibido da opção inicial, revalidar tier.",
      "source": "tripoWeb"
    },
    {
      "provider": "Tripo",
      "name": "Max",
      "monthlyUsd": 90,
      "annualMonthlyUsd": 45,
      "credits": 25000,
      "concurrency": 100,
      "period": "monthly",
      "notes": "Créditos web, não API.",
      "source": "tripoWeb"
    },
    {
      "provider": "Tripo",
      "name": "Team (por assento)",
      "monthlyUsd": 110,
      "annualMonthlyUsd": 55,
      "credits": 30000,
      "concurrency": 200,
      "period": "monthly",
      "notes": "Créditos web, não API.",
      "source": "tripoWeb"
    },
    {
      "provider": "Runway",
      "name": "Free",
      "monthlyUsd": 0,
      "credits": 125,
      "period": "one-time",
      "notes": "Marca visível em vídeos; créditos únicos",
      "source": "runway"
    },
    {
      "provider": "Runway",
      "name": "Standard",
      "monthlyUsd": 15,
      "annualMonthlyUsd": 12,
      "credits": 625,
      "period": "monthly",
      "notes": "Sem marca visível, upscale 4K; créditos web.",
      "source": "runway"
    },
    {
      "provider": "Meshy",
      "name": "Pro",
      "monthlyUsd": 20,
      "credits": 1000,
      "concurrency": 10,
      "period": "monthly",
      "notes": "Preço publicado no guia do fabricante verificado 20/10; franquia na página atual. Créditos de assinatura sem rollover; Studio pool e assentos adicionais; promoções variáveis.",
      "source": "meshPlanCurrent",
      "maxAssetsAdvertised": 100,
      "freeRetriesPerTask": 4,
      "apiAccess": true,
      "outputLicense": "Private & customer owned"
    },
    {
      "provider": "Meshy",
      "name": "Premium",
      "monthlyUsd": 40,
      "credits": 3000,
      "concurrency": 30,
      "period": "monthly",
      "notes": "Preço publicado no guia do fabricante verificado 20/10; franquia na página atual. Créditos de assinatura sem rollover; Studio pool e assentos adicionais; promoções variáveis.",
      "source": "meshPlanCurrent",
      "maxAssetsAdvertised": 300,
      "freeRetriesPerTask": 12,
      "apiAccess": true,
      "outputLicense": "Private & customer owned"
    },
    {
      "provider": "Meshy",
      "name": "Studio",
      "monthlyUsd": 70,
      "credits": 5500,
      "concurrency": 60,
      "period": "monthly",
      "notes": "Preço publicado no guia do fabricante verificado 20/10; franquia na página atual. Créditos de assinatura sem rollover; Studio pool e assentos adicionais; promoções variáveis.; assentos US$10/mês por assento; pool compartilhado",
      "source": "meshPlanCurrent",
      "maxAssetsAdvertised": 550,
      "freeRetriesPerTask": 24,
      "apiAccess": true,
      "outputLicense": "Private & customer owned"
    },
    {
      "provider": "Meshy",
      "name": "Ultra",
      "monthlyUsd": 100,
      "credits": 8000,
      "concurrency": 100,
      "period": "monthly",
      "notes": "Preço publicado no guia do fabricante verificado 20/10; franquia na página atual. Créditos de assinatura sem rollover; Studio pool e assentos adicionais; promoções variáveis.",
      "source": "meshPlanCurrent",
      "maxAssetsAdvertised": 800,
      "freeRetriesPerTask": 40,
      "apiAccess": true,
      "outputLicense": "Private & customer owned"
    },
    {
      "provider": "Meshy",
      "name": "Enterprise",
      "monthlyUsd": null,
      "credits": null,
      "concurrency": null,
      "period": "monthly",
      "notes": "Preço publicado no guia do fabricante verificado 20/10; franquia na página atual. Créditos de assinatura sem rollover; Studio pool e assentos adicionais; promoções variáveis.",
      "source": "meshPlanCurrent"
    },
    {
      "provider": "Suno",
      "name": "Free",
      "monthlyUsd": 0,
      "annualMonthlyUsd": null,
      "credits": 50,
      "period": "daily",
      "notes": "Uso não comercial; sem downloads mensais",
      "source": "sunoPricing"
    },
    {
      "provider": "Suno",
      "name": "Pro",
      "monthlyUsd": 10,
      "annualMonthlyUsd": 8,
      "credits": 2500,
      "period": "monthly",
      "notes": "20 downloads/mês; uso comercial; até 10 músicas simultâneas",
      "source": "sunoPricing"
    },
    {
      "provider": "Suno",
      "name": "Premier",
      "monthlyUsd": 30,
      "annualMonthlyUsd": 24,
      "credits": 10000,
      "period": "monthly",
      "notes": "60 downloads/mês; uso comercial; Suno Studio e stems",
      "source": "sunoPricing"
    }
  ],
  "watermarks": [
    {
      "id": "google-visual",
      "name": "Google Flow / Gemini Apps",
      "notes": "SynthID invisível permanece. Marca visível pode ser alternada; Índia, Coreia do Sul e Vietnã têm restrições de plano. Não extrapolar para todos os endpoints API.",
      "visible": "conditional",
      "invisible": "yes",
      "sources": [
        "googleWatermark",
        "geminiWatermark"
      ]
    },
    {
      "id": "runway-video",
      "name": "Runway web",
      "notes": "Free: marca visível; Standard ou superior: sem marca visível segundo plano. Proveniência invisível não informada.",
      "visible": "conditional",
      "invisible": "unknown",
      "sources": [
        "runway",
        "runwayWatermark"
      ]
    },
    {
      "id": "openai-image",
      "name": "OpenAI imagem",
      "notes": "C2PA e SynthID; não inferir política visual de todos os produtos.",
      "visible": "unknown",
      "invisible": "yes",
      "sources": [
        "openaiProvenance"
      ]
    },
    {
      "id": "chatterbox-perth",
      "name": "Chatterbox",
      "notes": "Perth, sinal neural imperceptível nos áudios do runtime oficial; não equivale a logotipo visível.",
      "visible": "unknown",
      "invisible": "yes",
      "sources": [
        "chatterboxReadme"
      ]
    }
  ],
  "gpus": [
    {
      "id": "t4",
      "name": "NVIDIA T4",
      "vramGb": 16,
      "architecture": "Turing",
      "notes": "FP16; sem BF16 nativo; não presumir FlashAttention-2/FP8.",
      "source": "colabFaq"
    },
    {
      "id": "l4",
      "name": "NVIDIA L4",
      "vramGb": 24,
      "architecture": "Ada",
      "notes": "FP16/BF16/FP8 conforme runtime.",
      "source": "colabFaq"
    },
    {
      "id": "a100-40",
      "name": "NVIDIA A100 40 GB",
      "vramGb": 40,
      "architecture": "Ampere",
      "notes": "BF16; sem FP8 nativo.",
      "source": "colabFaq"
    },
    {
      "id": "a100-80",
      "name": "NVIDIA A100 80 GB",
      "vramGb": 80,
      "architecture": "Ampere",
      "notes": "Variante de referência; disponibilidade no Colab não garantida.",
      "source": "colabFaq"
    },
    {
      "id": "h100-80",
      "name": "NVIDIA H100 80 GB",
      "vramGb": 80,
      "architecture": "Hopper",
      "notes": "BF16/FP8 conforme runtime; não presumir disponibilidade no plano.",
      "source": "colabFaq"
    },
    {
      "id": "v100",
      "name": "NVIDIA V100",
      "vramGb": 16,
      "architecture": "Volta",
      "notes": "Legado; sem BF16 nativo; disponibilidade não garantida.",
      "source": "colabFaq"
    }
  ],
  "colab": {
    "sourceIds": [
      "colabFaq",
      "colabRuntime",
      "colabPlans",
      "colabMarketplace"
    ],
    "notes": [
      "Recursos, tempo de sessão e GPU variam por conta, região e saldo; não há garantia de GPU específica.",
      "Free: até 12 h sujeitas a disponibilidade; Pro+ até 24 h com saldo suficiente. Pro/Pro+/PAYG: CU e recursos variáveis.",
      "Colab gerenciado free prioriza notebooks interativos; não implantar servidores persistentes ou contornar restrições. Marketplace/Enterprise ou runtime local são superfícies distintas.",
      "GPU por memória é apenas triagem; runtime, arquitetura, dtype, RAM, disco, encoders, KV cache, resolução, duração e batch determinam execução. Modelos fechados somente via API, não execução de pesos.",
      "Custos CU/h variam; simulador recebe custo observado e tempo de execução. Nenhum benchmark Colab foi executado neste trabalho.",
      "Benefícios Colab também podem vir de planos Google AI elegíveis; verificar assinatura e saldo. Disponibilidade de GPU não garantida, conforme FAQ oficial."
    ]
  },
  "completenessBaseline": {
    "revision": "2026-12-11.4",
    "categories": {
      "image": {
        "models": 45,
        "open": 11,
        "closed": 9,
        "prices": 33,
        "apiId": 5,
        "released": 35,
        "license": 10,
        "benchmark": 35,
        "resolution": 11,
        "duration": 0,
        "languages": 0,
        "watermark": 9,
        "formats": 5,
        "hardware": 6,
        "profiles": 6,
        "speed": 1,
        "facts": 0
      },
      "video": {
        "models": 25,
        "open": 10,
        "closed": 8,
        "prices": 11,
        "apiId": 0,
        "released": 10,
        "license": 4,
        "benchmark": 10,
        "resolution": 12,
        "duration": 5,
        "languages": 0,
        "watermark": 6,
        "formats": 0,
        "hardware": 8,
        "profiles": 12,
        "speed": 0,
        "facts": 0
      },
      "speech": {
        "models": 36,
        "open": 9,
        "closed": 8,
        "prices": 24,
        "apiId": 2,
        "released": 23,
        "license": 9,
        "benchmark": 22,
        "resolution": 0,
        "duration": 0,
        "languages": 17,
        "watermark": 0,
        "formats": 0,
        "hardware": 9,
        "profiles": 9,
        "speed": 0,
        "facts": 0
      },
      "transcription": {
        "models": 19,
        "open": 9,
        "closed": 0,
        "prices": 5,
        "apiId": 0,
        "released": 0,
        "license": 6,
        "benchmark": 11,
        "resolution": 0,
        "duration": 0,
        "languages": 6,
        "watermark": 0,
        "formats": 0,
        "hardware": 6,
        "profiles": 6,
        "speed": 6,
        "facts": 0
      },
      "music": {
        "models": 32,
        "open": 9,
        "closed": 7,
        "prices": 3,
        "apiId": 1,
        "released": 0,
        "license": 5,
        "benchmark": 21,
        "resolution": 0,
        "duration": 9,
        "languages": 4,
        "watermark": 1,
        "formats": 1,
        "hardware": 9,
        "profiles": 9,
        "speed": 1,
        "facts": 0
      },
      "3d": {
        "models": 16,
        "open": 7,
        "closed": 9,
        "prices": 8,
        "apiId": 0,
        "released": 0,
        "license": 7,
        "benchmark": 0,
        "resolution": 7,
        "duration": 0,
        "languages": 0,
        "watermark": 0,
        "formats": 0,
        "hardware": 6,
        "profiles": 9,
        "speed": 0,
        "facts": 0
      }
    }
  },
  "colabTutorials": {
    "revision": "2026-12-11.6",
    "notebookRef": "e940909f64cea07dc7f3d67d51ebbc6d44822db0",
    "tasks": {
      "image": "Gerar imagens",
      "imageEdit": "Editar imagens",
      "video": "Gerar vídeos",
      "videoEdit": "Editar vídeos",
      "tts": "Gerar voz",
      "clone": "Clonar voz autorizada",
      "music": "Gerar música",
      "musicEdit": "Editar música / stems",
      "sound": "Gerar efeitos sonoros",
      "mesh": "Gerar modelos 3D",
      "transcribe": "Transcrever áudio"
    },
    "entries": [
      {
        "id": "sdxl-turbo-image",
        "modelId": "sdxl-turbo",
        "task": "image",
        "notebook": "colab-image-diffusers.ipynb",
        "sourceIds": [
          "sdxlTurbo"
        ],
        "checkpoint": "stabilityai/sdxl-turbo",
        "setup": "pip install diffusers==0.36.0 transformers==4.57.1 accelerate==1.11.0 sentencepiece safetensors",
        "run": "mode=\"sdxl-turbo\"; edit=False; execute a célula de geração.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "512×512; 4 passos; batch 1",
            "notes": "Offload CPU; aumente resolução só após testar a configuração inicial.",
            "evidence": "estimate"
          }
        ],
        "notes": "Edição img2img transforma a imagem inteira; não é inpainting seletivo.",
        "status": "notebook-unverified"
      },
      {
        "id": "sdxl-turbo-imageEdit",
        "modelId": "sdxl-turbo",
        "task": "imageEdit",
        "notebook": "colab-image-diffusers.ipynb",
        "sourceIds": [
          "sdxlTurbo"
        ],
        "checkpoint": "stabilityai/sdxl-turbo",
        "setup": "pip install diffusers==0.36.0 transformers==4.57.1 accelerate==1.11.0 sentencepiece safetensors",
        "run": "mode=\"sdxl-turbo\"; edit=True; execute a célula de geração.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "512×512; 4 passos; batch 1",
            "notes": "Offload CPU; aumente resolução só após testar a configuração inicial.",
            "evidence": "estimate"
          }
        ],
        "notes": "Edição img2img transforma a imagem inteira; não é inpainting seletivo.",
        "status": "notebook-unverified"
      },
      {
        "id": "sdxl-base-1-image",
        "modelId": "sdxl-base-1",
        "task": "image",
        "notebook": "colab-image-diffusers.ipynb",
        "sourceIds": [
          "sdxl"
        ],
        "checkpoint": "stabilityai/stable-diffusion-xl-base-1.0",
        "setup": "pip install diffusers==0.36.0 transformers==4.57.1 accelerate==1.11.0 sentencepiece safetensors",
        "run": "mode=\"sdxl-base\"; edit=False; execute a célula de geração.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "768×768; 25 passos; batch 1",
            "notes": "Offload CPU; aumente resolução só após testar a configuração inicial.",
            "evidence": "estimate"
          }
        ],
        "notes": "Edição img2img transforma a imagem inteira; não é inpainting seletivo.",
        "status": "notebook-unverified"
      },
      {
        "id": "sdxl-base-1-imageEdit",
        "modelId": "sdxl-base-1",
        "task": "imageEdit",
        "notebook": "colab-image-diffusers.ipynb",
        "sourceIds": [
          "sdxl"
        ],
        "checkpoint": "stabilityai/stable-diffusion-xl-base-1.0",
        "setup": "pip install diffusers==0.36.0 transformers==4.57.1 accelerate==1.11.0 sentencepiece safetensors",
        "run": "mode=\"sdxl-base\"; edit=True; execute a célula de geração.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "768×768; 25 passos; batch 1",
            "notes": "Offload CPU; aumente resolução só após testar a configuração inicial.",
            "evidence": "estimate"
          }
        ],
        "notes": "Edição img2img transforma a imagem inteira; não é inpainting seletivo.",
        "status": "notebook-unverified"
      },
      {
        "id": "flux-1-schnell-image",
        "modelId": "flux-1-schnell",
        "task": "image",
        "notebook": "colab-image-diffusers.ipynb",
        "sourceIds": [
          "fluxDiffusers"
        ],
        "checkpoint": "black-forest-labs/FLUX.1-schnell",
        "setup": "pip install diffusers==0.36.0 transformers==4.57.1 accelerate==1.11.0 sentencepiece safetensors",
        "run": "mode=\"flux-schnell\"; edit=False",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "768×768; 4 passos; batch 1",
            "notes": "CPU offload; L4 pode exigir mais RAM ou offload sequencial. T4 não faz parte desta receita.",
            "evidence": "estimate"
          }
        ],
        "notes": "Verificar licença dos pesos e espaço livre.",
        "status": "notebook-unverified"
      },
      {
        "id": "flux-1-dev-image",
        "modelId": "flux-1-dev",
        "task": "image",
        "notebook": "colab-image-diffusers.ipynb",
        "sourceIds": [
          "fluxDiffusers"
        ],
        "checkpoint": "black-forest-labs/FLUX.1-dev",
        "setup": "pip install diffusers==0.36.0 transformers==4.57.1 accelerate==1.11.0 sentencepiece safetensors",
        "run": "mode=\"flux-dev\"; edit=False",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "768×768; 25 passos; batch 1",
            "notes": "CPU offload; L4 pode exigir mais RAM ou offload sequencial. T4 não faz parte desta receita.",
            "evidence": "estimate"
          }
        ],
        "notes": "Verificar licença dos pesos e espaço livre.",
        "status": "notebook-unverified"
      },
      {
        "id": "z-image-turbo-image",
        "modelId": "z-image-turbo",
        "task": "image",
        "notebook": "colab-image-diffusers.ipynb",
        "sourceIds": [
          "zDiffusers"
        ],
        "checkpoint": "Tongyi-MAI/Z-Image-Turbo",
        "setup": "pip install diffusers==0.36.0 transformers==4.57.1 accelerate==1.11.0 sentencepiece safetensors",
        "run": "mode=\"z-image-turbo\"; edit=False",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "768×768; 9 passos; batch 1",
            "notes": "CPU offload; L4 pode exigir mais RAM ou offload sequencial. T4 não faz parte desta receita.",
            "evidence": "estimate"
          }
        ],
        "notes": "Verificar licença dos pesos e espaço livre.",
        "status": "notebook-unverified"
      },
      {
        "id": "flux-2-klein-4b-image",
        "modelId": "flux-2-klein-4b",
        "task": "image",
        "notebook": null,
        "sourceIds": [
          "flux2"
        ],
        "checkpoint": "black-forest-labs/FLUX.2-klein-4B",
        "setup": "Siga a instalação do repositório FLUX.2; use release Diffusers compatível com Flux2KleinPipeline.",
        "run": "Carregue black-forest-labs/FLUX.2-klein-4B; use exemplo oficial de inferência/edição; comece com 512×512 e 4 passos.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "512×512; 4 passos; batch 1",
            "notes": "Offload; não extrapolar requisitos das versões distilled para base.",
            "evidence": "estimate"
          }
        ],
        "notes": "Receita de orientação, sem notebook dedicado; a versão base não é a versão distilled.",
        "status": "official-guide-unverified"
      },
      {
        "id": "flux-2-klein-9b-image",
        "modelId": "flux-2-klein-9b",
        "task": "image",
        "notebook": null,
        "sourceIds": [
          "flux2"
        ],
        "checkpoint": "black-forest-labs/FLUX.2-klein-9B",
        "setup": "Siga a instalação do repositório FLUX.2; use release Diffusers compatível com Flux2KleinPipeline.",
        "run": "Carregue black-forest-labs/FLUX.2-klein-9B; use exemplo oficial de inferência/edição; comece com 512×512 e 4 passos.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "512×512; 4 passos; batch 1",
            "notes": "Offload; não extrapolar requisitos das versões distilled para base.",
            "evidence": "estimate"
          }
        ],
        "notes": "Receita de orientação, sem notebook dedicado; a versão base não é a versão distilled.",
        "status": "official-guide-unverified"
      },
      {
        "id": "flux-2-klein-base-4b-image",
        "modelId": "flux-2-klein-base-4b",
        "task": "image",
        "notebook": null,
        "sourceIds": [
          "flux2"
        ],
        "checkpoint": "black-forest-labs/FLUX.2-klein-base-4B",
        "setup": "Siga a instalação do repositório FLUX.2; use release Diffusers compatível com Flux2KleinPipeline.",
        "run": "Carregue black-forest-labs/FLUX.2-klein-base-4B; use exemplo oficial de inferência/edição; comece com 512×512 e 50 passos.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "512×512; 50 passos; batch 1",
            "notes": "Offload; não extrapolar requisitos das versões distilled para base.",
            "evidence": "estimate"
          }
        ],
        "notes": "Receita de orientação, sem notebook dedicado; a versão base não é a versão distilled.",
        "status": "official-guide-unverified"
      },
      {
        "id": "flux-2-klein-base-9b-image",
        "modelId": "flux-2-klein-base-9b",
        "task": "image",
        "notebook": null,
        "sourceIds": [
          "flux2"
        ],
        "checkpoint": "black-forest-labs/FLUX.2-klein-base-9B",
        "setup": "Siga a instalação do repositório FLUX.2; use release Diffusers compatível com Flux2KleinPipeline.",
        "run": "Carregue black-forest-labs/FLUX.2-klein-base-9B; use exemplo oficial de inferência/edição; comece com 512×512 e 50 passos.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "512×512; 50 passos; batch 1",
            "notes": "Offload; não extrapolar requisitos das versões distilled para base.",
            "evidence": "estimate"
          }
        ],
        "notes": "Receita de orientação, sem notebook dedicado; a versão base não é a versão distilled.",
        "status": "official-guide-unverified"
      },
      {
        "id": "sd-3-5-medium-image",
        "modelId": "sd-3-5-medium",
        "task": "image",
        "notebook": null,
        "sourceIds": [
          "sd35Medium"
        ],
        "checkpoint": "stabilityai/stable-diffusion-3.5-medium",
        "setup": "Instale Diffusers e aceite os termos do checkpoint.",
        "run": "Use StableDiffusion3Pipeline com offload, prompt e seed.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "768×768; 28 passos; batch 1",
            "notes": "Estimativa inicial, memória não medida.",
            "evidence": "estimate"
          }
        ],
        "notes": "Código do fabricante; licença Community.",
        "status": "official-guide-unverified"
      },
      {
        "id": "z-image-base-image",
        "modelId": "z-image-base",
        "task": "image",
        "notebook": null,
        "sourceIds": [
          "zImage"
        ],
        "checkpoint": "Tongyi-MAI/Z-Image",
        "setup": "Instale Diffusers compatível com a versão base.",
        "run": "Use pipeline e parâmetros do model card da versão Base, não os 9 passos Turbo.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "512–768 px; batch 1",
            "notes": "Offload e verificação de requisitos; não validado.",
            "evidence": "estimate"
          }
        ],
        "notes": "A versão base não foi incluída no notebook Turbo.",
        "status": "official-guide-unverified"
      },
      {
        "id": "qwen-image-open-image",
        "modelId": "qwen-image-open",
        "task": "image",
        "notebook": null,
        "sourceIds": [
          "qwenImageCard",
          "qwenImage"
        ],
        "checkpoint": "Qwen/Qwen-Image",
        "setup": "Instale Diffusers compatível e confira RAM/disco dos encoders.",
        "run": "Use QwenImagePipeline, offload e exemplo oficial.",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "512–768 px; batch 1",
            "notes": "L4/T4 exigem quantização/offload verificados separadamente.",
            "evidence": "estimate"
          }
        ],
        "notes": "Não confundir pesos abertos com API comercial.",
        "status": "official-guide-unverified"
      },
      {
        "id": "wan-2-1-t2v-1-3b-video",
        "modelId": "wan-2-1-t2v-1-3b",
        "task": "video",
        "notebook": "colab-wan-video.ipynb",
        "sourceIds": [
          "wan21",
          "wanDiffusers"
        ],
        "checkpoint": "Wan-AI/Wan2.1-T2V-1.3B-Diffusers",
        "setup": "pip install diffusers==0.36.0 transformers==4.57.1 accelerate==1.11.0 sentencepiece safetensors",
        "run": "mode='wan21'; 480×320, 33 frames, 16 FPS, 25 passos.",
        "configs": [
          {
            "gpus": [
              "t4",
              "v100"
            ],
            "precision": "FP16 experimental",
            "quality": "480×320; 33 frames; 16 FPS",
            "notes": "Offload CPU e VAE tiling; dtype e RAM precisam de validação.",
            "evidence": "estimate"
          },
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "480×320; 33 frames; 16 FPS",
            "notes": "Depois teste 480p, 81 frames; não é benchmark.",
            "evidence": "estimate"
          }
        ],
        "notes": "8,19 GB refere-se ao runtime original, não ao notebook.",
        "status": "notebook-unverified"
      },
      {
        "id": "wan-2-2-ti2v-5b-video",
        "modelId": "wan-2-2-ti2v-5b",
        "task": "video",
        "notebook": "colab-wan-video.ipynb",
        "sourceIds": [
          "wan22",
          "wanDiffusers"
        ],
        "checkpoint": "Wan-AI/Wan2.2-TI2V-5B-Diffusers",
        "setup": "pip install diffusers==0.36.0 transformers==4.57.1 accelerate==1.11.0 sentencepiece safetensors",
        "run": "mode='wan22'; 704×480, 49 frames, 24 FPS, 30 passos.",
        "configs": [
          {
            "gpus": [
              "l4"
            ],
            "precision": "BF16",
            "quality": "704×480; 49 frames",
            "notes": "24 GB nominal no limite do requisito publicado; offload, RAM alta.",
            "evidence": "estimate"
          },
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "704×480; 49 frames",
            "notes": "Aumente depois para 720p; notebook ainda não mede.",
            "evidence": "estimate"
          }
        ],
        "notes": "Esta receita gera por texto; image-to-video está documentado pelo fabricante, não implementado aqui.",
        "status": "notebook-unverified"
      },
      {
        "id": "wan-2-2-t2v-a14b-video",
        "modelId": "wan-2-2-t2v-a14b",
        "task": "video",
        "notebook": null,
        "sourceIds": [
          "wan22"
        ],
        "checkpoint": "Wan-AI/Wan2.2-T2V-A14B",
        "setup": "Instale o repositório Wan2.2 e baixe o checkpoint específico.",
        "run": "Execute generate.py com --task e --ckpt_dir da variante oficial; use offload conforme README.",
        "configs": [
          {
            "gpus": [
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "480p ou 720p; batch 1",
            "notes": "80 GB na receita single-GPU oficial; RAM e arquitetura continuam relevantes.",
            "evidence": "vendor"
          }
        ],
        "notes": "Não presumir viabilidade T4.",
        "status": "official-guide-unverified"
      },
      {
        "id": "wan-2-2-i2v-a14b-video",
        "modelId": "wan-2-2-i2v-a14b",
        "task": "video",
        "notebook": null,
        "sourceIds": [
          "wan22"
        ],
        "checkpoint": "Wan-AI/Wan2.2-I2V-A14B",
        "setup": "Instale o repositório Wan2.2 e baixe o checkpoint específico.",
        "run": "Execute generate.py com --task e --ckpt_dir da variante oficial; use offload conforme README.",
        "configs": [
          {
            "gpus": [
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "480p ou 720p; batch 1",
            "notes": "80 GB na receita single-GPU oficial; RAM e arquitetura continuam relevantes.",
            "evidence": "vendor"
          }
        ],
        "notes": "Não presumir viabilidade T4.",
        "status": "official-guide-unverified"
      },
      {
        "id": "cogvideox-2b-video",
        "modelId": "cogvideox-2b",
        "task": "video",
        "notebook": null,
        "sourceIds": [
          "cogDiffusers"
        ],
        "checkpoint": "THUDM/CogVideoX-2b",
        "setup": "Instale Diffusers e dependências; siga exemplo do checkpoint.",
        "run": "Use CogVideoXPipeline, enable_model_cpu_offload, VAE tiling/slicing; 49 frames a 8 FPS.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "FP16",
            "quality": "720×480; 49 frames (referência)",
            "notes": "Reduza frames ou use receita quantizada se OOM; T4 é tentativa, VAE decode pode exceder memória.",
            "evidence": "estimate"
          }
        ],
        "notes": "VRAM depende do pipeline e da decodificação VAE; não extrapolar.",
        "status": "official-guide-unverified"
      },
      {
        "id": "cogvideox-5b-video",
        "modelId": "cogvideox-5b",
        "task": "video",
        "notebook": null,
        "sourceIds": [
          "cogDiffusers"
        ],
        "checkpoint": "THUDM/CogVideoX-5b",
        "setup": "Instale Diffusers e dependências; siga exemplo do checkpoint.",
        "run": "Use CogVideoXPipeline, enable_model_cpu_offload, VAE tiling/slicing; 49 frames a 8 FPS.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16",
            "quality": "720×480; 49 frames (referência)",
            "notes": "Reduza frames ou use receita quantizada se OOM; T4 é tentativa, VAE decode pode exceder memória.",
            "evidence": "estimate"
          }
        ],
        "notes": "VRAM depende do pipeline e da decodificação VAE; não extrapolar.",
        "status": "official-guide-unverified"
      },
      {
        "id": "hunyuanvideo-1-5-video",
        "modelId": "hunyuanvideo-1-5",
        "task": "video",
        "notebook": null,
        "sourceIds": [
          "hyVideo15"
        ],
        "checkpoint": "tencent/HunyuanVideo-1.5",
        "setup": "Siga a instalação específica do repositório oficial.",
        "run": "Execute o exemplo de inferência correspondente à variante; comece com um clipe curto e batch 1.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 quando suportado",
            "quality": "Clipes curtos; resolução do exemplo oficial",
            "notes": "Depende de offload, kernels e pesos; orientação, não teste.",
            "evidence": "estimate"
          }
        ],
        "notes": "Não usar configuração de outra versão ou considerar 4K nativo por upscale.",
        "status": "official-guide-unverified"
      },
      {
        "id": "hunyuanvideo-1-video",
        "modelId": "hunyuanvideo-1",
        "task": "video",
        "notebook": null,
        "sourceIds": [
          "hyVideo"
        ],
        "checkpoint": "tencent/HunyuanVideo",
        "setup": "Siga a instalação específica do repositório oficial.",
        "run": "Execute o exemplo de inferência correspondente à variante; comece com um clipe curto e batch 1.",
        "configs": [
          {
            "gpus": [
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 quando suportado",
            "quality": "Clipes curtos; resolução do exemplo oficial",
            "notes": "Depende de offload, kernels e pesos; orientação, não teste.",
            "evidence": "estimate"
          }
        ],
        "notes": "Não usar configuração de outra versão ou considerar 4K nativo por upscale.",
        "status": "official-guide-unverified"
      },
      {
        "id": "ltx-2-5-fast-video",
        "modelId": "ltx-2-5-fast",
        "task": "video",
        "notebook": null,
        "sourceIds": [
          "ltx25"
        ],
        "checkpoint": "Consultar versão oficial LTX 2.5 Fast",
        "setup": "Siga a instalação específica do repositório oficial.",
        "run": "Execute o exemplo de inferência correspondente à variante; comece com um clipe curto e batch 1.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 quando suportado",
            "quality": "Clipes curtos; resolução do exemplo oficial",
            "notes": "Depende de offload, kernels e pesos; orientação, não teste.",
            "evidence": "estimate"
          }
        ],
        "notes": "Não usar configuração de outra versão ou considerar 4K nativo por upscale.",
        "status": "official-guide-unverified"
      },
      {
        "id": "ltx-video-0-9-8-2b-distilled-video",
        "modelId": "ltx-video-0-9-8-2b-distilled",
        "task": "video",
        "notebook": null,
        "sourceIds": [
          "ltxLegacy"
        ],
        "checkpoint": "LTX-Video 0.9.8 2B Distilled",
        "setup": "Siga a instalação específica do repositório oficial.",
        "run": "Execute o exemplo de inferência correspondente à variante; comece com um clipe curto e batch 1.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 quando suportado",
            "quality": "Clipes curtos; resolução do exemplo oficial",
            "notes": "Depende de offload, kernels e pesos; orientação, não teste.",
            "evidence": "estimate"
          }
        ],
        "notes": "Não usar configuração de outra versão ou considerar 4K nativo por upscale.",
        "status": "official-guide-unverified"
      },
      {
        "id": "ltx-video-0-9-8-13b-distilled-video",
        "modelId": "ltx-video-0-9-8-13b-distilled",
        "task": "video",
        "notebook": null,
        "sourceIds": [
          "ltxLegacy"
        ],
        "checkpoint": "LTX-Video 0.9.8 13B Distilled",
        "setup": "Siga a instalação específica do repositório oficial.",
        "run": "Execute o exemplo de inferência correspondente à variante; comece com um clipe curto e batch 1.",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 quando suportado",
            "quality": "Clipes curtos; resolução do exemplo oficial",
            "notes": "Depende de offload, kernels e pesos; orientação, não teste.",
            "evidence": "estimate"
          }
        ],
        "notes": "Não usar configuração de outra versão ou considerar 4K nativo por upscale.",
        "status": "official-guide-unverified"
      },
      {
        "id": "mochi-1-preview-video",
        "modelId": "mochi-1-preview",
        "task": "video",
        "notebook": null,
        "sourceIds": [
          "mochi"
        ],
        "checkpoint": "genmo/mochi-1-preview",
        "setup": "Siga a instalação específica do repositório oficial.",
        "run": "Execute o exemplo de inferência correspondente à variante; comece com um clipe curto e batch 1.",
        "configs": [
          {
            "gpus": [
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 quando suportado",
            "quality": "Clipes curtos; resolução do exemplo oficial",
            "notes": "Depende de offload, kernels e pesos; orientação, não teste.",
            "evidence": "estimate"
          }
        ],
        "notes": "Não usar configuração de outra versão ou considerar 4K nativo por upscale.",
        "status": "official-guide-unverified"
      },
      {
        "id": "kokoro-82m-tts",
        "modelId": "kokoro-82m",
        "task": "tts",
        "notebook": "colab-kokoro-voice.ipynb",
        "sourceIds": [
          "kokoro",
          "kokoroVoices"
        ],
        "checkpoint": "hexgrad/Kokoro-82M",
        "setup": "pip install kokoro==0.9.4 soundfile; apt-get install espeak-ng",
        "run": "lang_code='p'; voice='pf_dora'; speed=1.0",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão do pipeline",
            "quality": "24 kHz; voz pronta; texto curto",
            "notes": "Também possível em CPU; GPU não obrigatória para o modelo.",
            "evidence": "estimate"
          }
        ],
        "notes": "Vozes pt-BR prontas; não clona voz.",
        "status": "notebook-unverified"
      },
      {
        "id": "qwen3-tts-0-6b-base-clone",
        "modelId": "qwen3-tts-0-6b-base",
        "task": "clone",
        "notebook": "colab-qwen3-tts.ipynb",
        "sourceIds": [
          "qwenTTS"
        ],
        "checkpoint": "Qwen/Qwen3-TTS-12Hz-0.6B-Base",
        "setup": "pip install qwen-tts==0.1.1 soundfile; apt-get install sox",
        "run": "mode=\"clone\"; size=\"0.6B\"; language=\"Portuguese\"; envie áudio autorizado e transcrição exata.",
        "configs": [
          {
            "gpus": [
              "t4",
              "v100"
            ],
            "precision": "FP16 / SDPA",
            "quality": "Batch 1; frase curta",
            "notes": "Experimental, não usar FlashAttention-2 na T4.",
            "evidence": "estimate"
          },
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 / SDPA",
            "quality": "Batch 1; frase curta",
            "notes": "Use referência autorizada apenas no modo Base.",
            "evidence": "estimate"
          }
        ],
        "notes": "Português genérico; não equivale a sotaque brasileiro garantido.",
        "status": "notebook-unverified"
      },
      {
        "id": "qwen3-tts-0-6b-customvoice-tts",
        "modelId": "qwen3-tts-0-6b-customvoice",
        "task": "tts",
        "notebook": "colab-qwen3-tts.ipynb",
        "sourceIds": [
          "qwenTTS"
        ],
        "checkpoint": "Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice",
        "setup": "pip install qwen-tts==0.1.1 soundfile; apt-get install sox",
        "run": "mode=\"custom\"; size=\"0.6B\"; language=\"Portuguese\"; configure texto e voz/instrução.",
        "configs": [
          {
            "gpus": [
              "t4",
              "v100"
            ],
            "precision": "FP16 / SDPA",
            "quality": "Batch 1; frase curta",
            "notes": "Experimental, não usar FlashAttention-2 na T4.",
            "evidence": "estimate"
          },
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 / SDPA",
            "quality": "Batch 1; frase curta",
            "notes": "Use referência autorizada apenas no modo Base.",
            "evidence": "estimate"
          }
        ],
        "notes": "Português genérico; não equivale a sotaque brasileiro garantido.",
        "status": "notebook-unverified"
      },
      {
        "id": "qwen3-tts-1-7b-base-clone",
        "modelId": "qwen3-tts-1-7b-base",
        "task": "clone",
        "notebook": "colab-qwen3-tts.ipynb",
        "sourceIds": [
          "qwenTTS"
        ],
        "checkpoint": "Qwen/Qwen3-TTS-12Hz-1.7B-Base",
        "setup": "pip install qwen-tts==0.1.1 soundfile; apt-get install sox",
        "run": "mode=\"clone\"; size=\"1.7B\"; language=\"Portuguese\"; envie áudio autorizado e transcrição exata.",
        "configs": [
          {
            "gpus": [
              "t4",
              "v100"
            ],
            "precision": "FP16 / SDPA",
            "quality": "Batch 1; frase curta",
            "notes": "Experimental, não usar FlashAttention-2 na T4.",
            "evidence": "estimate"
          },
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 / SDPA",
            "quality": "Batch 1; frase curta",
            "notes": "Use referência autorizada apenas no modo Base.",
            "evidence": "estimate"
          }
        ],
        "notes": "Português genérico; não equivale a sotaque brasileiro garantido.",
        "status": "notebook-unverified"
      },
      {
        "id": "qwen3-tts-1-7b-customvoice-tts",
        "modelId": "qwen3-tts-1-7b-customvoice",
        "task": "tts",
        "notebook": "colab-qwen3-tts.ipynb",
        "sourceIds": [
          "qwenTTS"
        ],
        "checkpoint": "Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice",
        "setup": "pip install qwen-tts==0.1.1 soundfile; apt-get install sox",
        "run": "mode=\"custom\"; size=\"1.7B\"; language=\"Portuguese\"; configure texto e voz/instrução.",
        "configs": [
          {
            "gpus": [
              "t4",
              "v100"
            ],
            "precision": "FP16 / SDPA",
            "quality": "Batch 1; frase curta",
            "notes": "Experimental, não usar FlashAttention-2 na T4.",
            "evidence": "estimate"
          },
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 / SDPA",
            "quality": "Batch 1; frase curta",
            "notes": "Use referência autorizada apenas no modo Base.",
            "evidence": "estimate"
          }
        ],
        "notes": "Português genérico; não equivale a sotaque brasileiro garantido.",
        "status": "notebook-unverified"
      },
      {
        "id": "qwen3-tts-1-7b-voicedesign-tts",
        "modelId": "qwen3-tts-1-7b-voicedesign",
        "task": "tts",
        "notebook": "colab-qwen3-tts.ipynb",
        "sourceIds": [
          "qwenTTS"
        ],
        "checkpoint": "Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
        "setup": "pip install qwen-tts==0.1.1 soundfile; apt-get install sox",
        "run": "mode=\"design\"; size=\"1.7B\"; language=\"Portuguese\"; configure texto e voz/instrução.",
        "configs": [
          {
            "gpus": [
              "t4",
              "v100"
            ],
            "precision": "FP16 / SDPA",
            "quality": "Batch 1; frase curta",
            "notes": "Experimental, não usar FlashAttention-2 na T4.",
            "evidence": "estimate"
          },
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "BF16 / SDPA",
            "quality": "Batch 1; frase curta",
            "notes": "Use referência autorizada apenas no modo Base.",
            "evidence": "estimate"
          }
        ],
        "notes": "Português genérico; não equivale a sotaque brasileiro garantido.",
        "status": "notebook-unverified"
      },
      {
        "id": "chatterbox-multilingual-v3-tts",
        "modelId": "chatterbox-multilingual-v3",
        "task": "tts",
        "notebook": null,
        "sourceIds": [
          "chatterboxReadme"
        ],
        "checkpoint": "Checkpoint oficial Chatterbox",
        "setup": "Instale conforme README, verificando versão de torch/torchaudio.",
        "run": "Use exemplo Python do checkpoint; amostra de voz autorizada se necessário.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão do runtime",
            "quality": "Batch 1; frase curta",
            "notes": "Perfil existente estimado; dependências podem exigir runtime específico.",
            "evidence": "estimate"
          }
        ],
        "notes": "Chatterbox Turbo é inglês; F5-TTS tem licença de pesos não comercial e idioma depende do checkpoint.",
        "status": "official-guide-unverified"
      },
      {
        "id": "chatterbox-turbo-tts",
        "modelId": "chatterbox-turbo",
        "task": "tts",
        "notebook": null,
        "sourceIds": [
          "chatterboxReadme"
        ],
        "checkpoint": "Checkpoint oficial Chatterbox",
        "setup": "Instale conforme README, verificando versão de torch/torchaudio.",
        "run": "Use exemplo Python do checkpoint; amostra de voz autorizada se necessário.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão do runtime",
            "quality": "Batch 1; frase curta",
            "notes": "Perfil existente estimado; dependências podem exigir runtime específico.",
            "evidence": "estimate"
          }
        ],
        "notes": "Chatterbox Turbo é inglês; F5-TTS tem licença de pesos não comercial e idioma depende do checkpoint.",
        "status": "official-guide-unverified"
      },
      {
        "id": "f5-tts-base-clone",
        "modelId": "f5-tts-base",
        "task": "clone",
        "notebook": null,
        "sourceIds": [
          "f5TTS"
        ],
        "checkpoint": "SWivid/F5-TTS",
        "setup": "Instale conforme README, verificando versão de torch/torchaudio.",
        "run": "Use exemplo Python do checkpoint; amostra de voz autorizada se necessário.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão do runtime",
            "quality": "Batch 1; frase curta",
            "notes": "Perfil existente estimado; dependências podem exigir runtime específico.",
            "evidence": "estimate"
          }
        ],
        "notes": "Chatterbox Turbo é inglês; F5-TTS tem licença de pesos não comercial e idioma depende do checkpoint.",
        "status": "official-guide-unverified"
      },
      {
        "id": "whisper-tiny-transcribe",
        "modelId": "whisper-tiny",
        "task": "transcribe",
        "notebook": "colab-whisper-benchmark.ipynb",
        "sourceIds": [
          "whisper",
          "whisperTokenizer"
        ],
        "checkpoint": "whisper-tiny",
        "setup": "pip install openai-whisper==20250625; FFmpeg disponível",
        "run": "model_name=\"tiny\"; language=\"pt\"; envie áudio.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "Batch 1; VRAM de referência 1 GB",
            "notes": "Fornecedor documenta VRAM da implementação; velocidade Colab ainda N/D.",
            "evidence": "estimate"
          }
        ],
        "notes": "Turbo não traduz para inglês; o notebook é de transcrição.",
        "status": "notebook-unverified"
      },
      {
        "id": "whisper-base-transcribe",
        "modelId": "whisper-base",
        "task": "transcribe",
        "notebook": "colab-whisper-benchmark.ipynb",
        "sourceIds": [
          "whisper",
          "whisperTokenizer"
        ],
        "checkpoint": "whisper-base",
        "setup": "pip install openai-whisper==20250625; FFmpeg disponível",
        "run": "model_name=\"base\"; language=\"pt\"; envie áudio.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "Batch 1; VRAM de referência 1 GB",
            "notes": "Fornecedor documenta VRAM da implementação; velocidade Colab ainda N/D.",
            "evidence": "estimate"
          }
        ],
        "notes": "Turbo não traduz para inglês; o notebook é de transcrição.",
        "status": "notebook-unverified"
      },
      {
        "id": "whisper-small-transcribe",
        "modelId": "whisper-small",
        "task": "transcribe",
        "notebook": "colab-whisper-benchmark.ipynb",
        "sourceIds": [
          "whisper",
          "whisperTokenizer"
        ],
        "checkpoint": "whisper-small",
        "setup": "pip install openai-whisper==20250625; FFmpeg disponível",
        "run": "model_name=\"small\"; language=\"pt\"; envie áudio.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "Batch 1; VRAM de referência 2 GB",
            "notes": "Fornecedor documenta VRAM da implementação; velocidade Colab ainda N/D.",
            "evidence": "estimate"
          }
        ],
        "notes": "Turbo não traduz para inglês; o notebook é de transcrição.",
        "status": "notebook-unverified"
      },
      {
        "id": "whisper-medium-transcribe",
        "modelId": "whisper-medium",
        "task": "transcribe",
        "notebook": "colab-whisper-benchmark.ipynb",
        "sourceIds": [
          "whisper",
          "whisperTokenizer"
        ],
        "checkpoint": "whisper-medium",
        "setup": "pip install openai-whisper==20250625; FFmpeg disponível",
        "run": "model_name=\"medium\"; language=\"pt\"; envie áudio.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "Batch 1; VRAM de referência 5 GB",
            "notes": "Fornecedor documenta VRAM da implementação; velocidade Colab ainda N/D.",
            "evidence": "estimate"
          }
        ],
        "notes": "Turbo não traduz para inglês; o notebook é de transcrição.",
        "status": "notebook-unverified"
      },
      {
        "id": "whisper-large-v3-transcribe",
        "modelId": "whisper-large-v3",
        "task": "transcribe",
        "notebook": "colab-whisper-benchmark.ipynb",
        "sourceIds": [
          "whisper",
          "whisperTokenizer"
        ],
        "checkpoint": "whisper-large-v3",
        "setup": "pip install openai-whisper==20250625; FFmpeg disponível",
        "run": "model_name=\"large-v3\"; language=\"pt\"; envie áudio.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "Batch 1; VRAM de referência 10 GB",
            "notes": "Fornecedor documenta VRAM da implementação; velocidade Colab ainda N/D.",
            "evidence": "estimate"
          }
        ],
        "notes": "Turbo não traduz para inglês; o notebook é de transcrição.",
        "status": "notebook-unverified"
      },
      {
        "id": "whisper-turbo-transcribe",
        "modelId": "whisper-turbo",
        "task": "transcribe",
        "notebook": "colab-whisper-benchmark.ipynb",
        "sourceIds": [
          "whisper",
          "whisperTokenizer"
        ],
        "checkpoint": "whisper-turbo",
        "setup": "pip install openai-whisper==20250625; FFmpeg disponível",
        "run": "model_name=\"turbo\"; language=\"pt\"; envie áudio.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "Batch 1; VRAM de referência 6 GB",
            "notes": "Fornecedor documenta VRAM da implementação; velocidade Colab ainda N/D.",
            "evidence": "estimate"
          }
        ],
        "notes": "Turbo não traduz para inglês; o notebook é de transcrição.",
        "status": "notebook-unverified"
      },
      {
        "id": "ace-step-1-5-turbo-music",
        "modelId": "ace-step-1-5-turbo",
        "task": "music",
        "notebook": "colab-ace-step-music.ipynb",
        "sourceIds": [
          "aceInstall",
          "aceInference"
        ],
        "checkpoint": "acestep-v15-turbo",
        "setup": "git clone https://github.com/ACE-Music/ACE-Step-1.5; uv sync; uv run acestep-download",
        "run": "mode='text2music'; 30 s; 8 passos; batch 1; thinking=False.",
        "configs": [
          {
            "gpus": [
              "t4"
            ],
            "precision": "dtype automático do runtime",
            "quality": "30 s; batch 1; 8 passos; sem LM",
            "notes": "Offload CPU; Turing exige teste de dtype e dependências.",
            "evidence": "estimate"
          },
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "dtype automático do runtime",
            "quality": "30 s; batch 1; 8 passos; sem LM",
            "notes": "Para maior duração/LM, seguir tabela oficial de VRAM.",
            "evidence": "estimate"
          }
        ],
        "notes": "Cover muda estilo; repaint regenera trecho. Não promete preservar perfeitamente conteúdo externo.",
        "status": "notebook-unverified"
      },
      {
        "id": "ace-step-1-5-turbo-musicEdit",
        "modelId": "ace-step-1-5-turbo",
        "task": "musicEdit",
        "notebook": "colab-ace-step-music.ipynb",
        "sourceIds": [
          "aceInstall",
          "aceInference"
        ],
        "checkpoint": "acestep-v15-turbo",
        "setup": "git clone https://github.com/ACE-Music/ACE-Step-1.5; uv sync; uv run acestep-download",
        "run": "mode='cover' ou 'repaint'; envie áudio autorizado; intervalo inicial 5–10 s.",
        "configs": [
          {
            "gpus": [
              "t4"
            ],
            "precision": "dtype automático do runtime",
            "quality": "30 s; batch 1; 8 passos; sem LM",
            "notes": "Offload CPU; Turing exige teste de dtype e dependências.",
            "evidence": "estimate"
          },
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "dtype automático do runtime",
            "quality": "30 s; batch 1; 8 passos; sem LM",
            "notes": "Para maior duração/LM, seguir tabela oficial de VRAM.",
            "evidence": "estimate"
          }
        ],
        "notes": "Cover muda estilo; repaint regenera trecho. Não promete preservar perfeitamente conteúdo externo.",
        "status": "notebook-unverified"
      },
      {
        "id": "ace-step-1-5-xl-turbo-music",
        "modelId": "ace-step-1-5-xl-turbo",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "aceInstall",
          "aceInference"
        ],
        "checkpoint": "acestep-v15-xl-turbo",
        "setup": "Instale ACE-Step 1.5 em uv; baixe checkpoint da variante.",
        "run": "Inicialize AceStepHandler com config_path do checkpoint; configure batch 1; consulte a matriz de tarefas e passos.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "dtype do runtime",
            "quality": "30 s; batch 1; turbo 8 passos / base 64",
            "notes": "20 GB recomendado no catálogo; offload; não presumir XL em T4.",
            "evidence": "estimate"
          }
        ],
        "notes": "Versões XL não fazem parte do notebook Turbo.",
        "status": "official-guide-unverified"
      },
      {
        "id": "ace-step-1-5-xl-base-music",
        "modelId": "ace-step-1-5-xl-base",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "aceInstall",
          "aceInference"
        ],
        "checkpoint": "acestep-v15-xl-base",
        "setup": "Instale ACE-Step 1.5 em uv; baixe checkpoint da variante.",
        "run": "Inicialize AceStepHandler com config_path do checkpoint; configure batch 1; consulte a matriz de tarefas e passos.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "dtype do runtime",
            "quality": "30 s; batch 1; turbo 8 passos / base 64",
            "notes": "20 GB recomendado no catálogo; offload; não presumir XL em T4.",
            "evidence": "estimate"
          }
        ],
        "notes": "Versões XL não fazem parte do notebook Turbo.",
        "status": "official-guide-unverified"
      },
      {
        "id": "ace-step-1-5-xl-sft-music",
        "modelId": "ace-step-1-5-xl-sft",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "aceInstall",
          "aceInference"
        ],
        "checkpoint": "acestep-v15-xl-sft",
        "setup": "Instale ACE-Step 1.5 em uv; baixe checkpoint da variante.",
        "run": "Inicialize AceStepHandler com config_path do checkpoint; configure batch 1; consulte a matriz de tarefas e passos.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "dtype do runtime",
            "quality": "30 s; batch 1; turbo 8 passos / base 64",
            "notes": "20 GB recomendado no catálogo; offload; não presumir XL em T4.",
            "evidence": "estimate"
          }
        ],
        "notes": "Versões XL não fazem parte do notebook Turbo.",
        "status": "official-guide-unverified"
      },
      {
        "id": "musicgen-small-music",
        "modelId": "musicgen-small",
        "task": "music",
        "notebook": "colab-musicgen-benchmark.ipynb",
        "sourceIds": [
          "musicgenDocs",
          "musicgenCard"
        ],
        "checkpoint": "facebook/musicgen-small",
        "setup": "pip install transformers==4.46.2 sentencepiece==0.2.0",
        "run": "model_id=\"facebook/musicgen-small\"; duration=8",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "8 s; 32 kHz; batch 1",
            "notes": "Geração instrumental; aumentar duração até ~29 s por chamada.",
            "evidence": "estimate"
          }
        ],
        "notes": "Pesos CC BY-NC 4.0; não comercial.",
        "status": "notebook-unverified"
      },
      {
        "id": "musicgen-stereo-small-music",
        "modelId": "musicgen-stereo-small",
        "task": "music",
        "notebook": "colab-musicgen-benchmark.ipynb",
        "sourceIds": [
          "musicgenDocs",
          "musicgenCard"
        ],
        "checkpoint": "facebook/musicgen-stereo-small",
        "setup": "pip install transformers==4.46.2 sentencepiece==0.2.0",
        "run": "model_id=\"facebook/musicgen-stereo-small\"; duration=8",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "8 s; 32 kHz; batch 1",
            "notes": "Geração instrumental; aumentar duração até ~29 s por chamada.",
            "evidence": "estimate"
          }
        ],
        "notes": "Pesos CC BY-NC 4.0; não comercial.",
        "status": "notebook-unverified"
      },
      {
        "id": "musicgen-medium-music",
        "modelId": "musicgen-medium",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "musicgenDocs",
          "musicgenCard"
        ],
        "checkpoint": "facebook/musicgen-medium",
        "setup": "Use AudioCraft ou Transformers conforme model card (melody/style precisam do pipeline específico).",
        "run": "Execute o exemplo de geração por prompt ou áudio de referência; 8 s inicialmente.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "FP16 quando compatível",
            "quality": "8 s; batch 1",
            "notes": "Verifique encoders, duração e memória.",
            "evidence": "estimate"
          }
        ],
        "notes": "Pesos não comerciais; não use a receita Small sem adaptar condicionamento.",
        "status": "official-guide-unverified"
      },
      {
        "id": "musicgen-large-music",
        "modelId": "musicgen-large",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "musicgenDocs",
          "musicgenCard"
        ],
        "checkpoint": "facebook/musicgen-large",
        "setup": "Use AudioCraft ou Transformers conforme model card (melody/style precisam do pipeline específico).",
        "run": "Execute o exemplo de geração por prompt ou áudio de referência; 8 s inicialmente.",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "FP16 quando compatível",
            "quality": "8 s; batch 1",
            "notes": "Verifique encoders, duração e memória.",
            "evidence": "estimate"
          }
        ],
        "notes": "Pesos não comerciais; não use a receita Small sem adaptar condicionamento.",
        "status": "official-guide-unverified"
      },
      {
        "id": "musicgen-melody-music",
        "modelId": "musicgen-melody",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "musicgenDocs",
          "musicgenCard"
        ],
        "checkpoint": "facebook/musicgen-melody",
        "setup": "Use AudioCraft ou Transformers conforme model card (melody/style precisam do pipeline específico).",
        "run": "Execute o exemplo de geração por prompt ou áudio de referência; 8 s inicialmente.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "FP16 quando compatível",
            "quality": "8 s; batch 1",
            "notes": "Verifique encoders, duração e memória.",
            "evidence": "estimate"
          }
        ],
        "notes": "Pesos não comerciais; não use a receita Small sem adaptar condicionamento.",
        "status": "official-guide-unverified"
      },
      {
        "id": "musicgen-stereo-medium-music",
        "modelId": "musicgen-stereo-medium",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "musicgenDocs",
          "musicgenCard"
        ],
        "checkpoint": "facebook/musicgen-stereo-medium",
        "setup": "Use AudioCraft ou Transformers conforme model card (melody/style precisam do pipeline específico).",
        "run": "Execute o exemplo de geração por prompt ou áudio de referência; 8 s inicialmente.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "FP16 quando compatível",
            "quality": "8 s; batch 1",
            "notes": "Verifique encoders, duração e memória.",
            "evidence": "estimate"
          }
        ],
        "notes": "Pesos não comerciais; não use a receita Small sem adaptar condicionamento.",
        "status": "official-guide-unverified"
      },
      {
        "id": "musicgen-stereo-large-music",
        "modelId": "musicgen-stereo-large",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "musicgenDocs",
          "musicgenCard"
        ],
        "checkpoint": "facebook/musicgen-stereo-large",
        "setup": "Use AudioCraft ou Transformers conforme model card (melody/style precisam do pipeline específico).",
        "run": "Execute o exemplo de geração por prompt ou áudio de referência; 8 s inicialmente.",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "FP16 quando compatível",
            "quality": "8 s; batch 1",
            "notes": "Verifique encoders, duração e memória.",
            "evidence": "estimate"
          }
        ],
        "notes": "Pesos não comerciais; não use a receita Small sem adaptar condicionamento.",
        "status": "official-guide-unverified"
      },
      {
        "id": "musicgen-stereo-melody-music",
        "modelId": "musicgen-stereo-melody",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "musicgenDocs",
          "musicgenCard"
        ],
        "checkpoint": "facebook/musicgen-stereo-melody",
        "setup": "Use AudioCraft ou Transformers conforme model card (melody/style precisam do pipeline específico).",
        "run": "Execute o exemplo de geração por prompt ou áudio de referência; 8 s inicialmente.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "FP16 quando compatível",
            "quality": "8 s; batch 1",
            "notes": "Verifique encoders, duração e memória.",
            "evidence": "estimate"
          }
        ],
        "notes": "Pesos não comerciais; não use a receita Small sem adaptar condicionamento.",
        "status": "official-guide-unverified"
      },
      {
        "id": "musicgen-stereo-melody-large-music",
        "modelId": "musicgen-stereo-melody-large",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "musicgenDocs",
          "musicgenCard"
        ],
        "checkpoint": "facebook/musicgen-stereo-melody-large",
        "setup": "Use AudioCraft ou Transformers conforme model card (melody/style precisam do pipeline específico).",
        "run": "Execute o exemplo de geração por prompt ou áudio de referência; 8 s inicialmente.",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "FP16 quando compatível",
            "quality": "8 s; batch 1",
            "notes": "Verifique encoders, duração e memória.",
            "evidence": "estimate"
          }
        ],
        "notes": "Pesos não comerciais; não use a receita Small sem adaptar condicionamento.",
        "status": "official-guide-unverified"
      },
      {
        "id": "musicgen-style-music",
        "modelId": "musicgen-style",
        "task": "music",
        "notebook": null,
        "sourceIds": [
          "musicgenDocs",
          "musicgenCard"
        ],
        "checkpoint": "facebook/musicgen-style",
        "setup": "Use AudioCraft ou Transformers conforme model card (melody/style precisam do pipeline específico).",
        "run": "Execute o exemplo de geração por prompt ou áudio de referência; 8 s inicialmente.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "FP16 quando compatível",
            "quality": "8 s; batch 1",
            "notes": "Verifique encoders, duração e memória.",
            "evidence": "estimate"
          }
        ],
        "notes": "Pesos não comerciais; não use a receita Small sem adaptar condicionamento.",
        "status": "official-guide-unverified"
      },
      {
        "id": "htdemucs-musicEdit",
        "modelId": "htdemucs",
        "task": "musicEdit",
        "notebook": "colab-demucs-music-edit.ipynb",
        "sourceIds": [
          "demucs"
        ],
        "checkpoint": "htdemucs",
        "setup": "pip install demucs==4.0.1 soundfile; apt-get install ffmpeg",
        "run": "model=\"htdemucs\"; envie música; ajuste gains (0 remove, 1 mantém).",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão do Demucs",
            "quality": "segment=7 s; WAV; batch 1",
            "notes": "Runtime legado; se memória insuficiente reduza segmento suportado. Não medido.",
            "evidence": "estimate"
          }
        ],
        "notes": "Separa stems e recombina com ganho; não é edição generativa. 6s é experimental.",
        "status": "notebook-unverified"
      },
      {
        "id": "htdemucs-ft-musicEdit",
        "modelId": "htdemucs-ft",
        "task": "musicEdit",
        "notebook": "colab-demucs-music-edit.ipynb",
        "sourceIds": [
          "demucs"
        ],
        "checkpoint": "htdemucs_ft",
        "setup": "pip install demucs==4.0.1 soundfile; apt-get install ffmpeg",
        "run": "model=\"htdemucs_ft\"; envie música; ajuste gains (0 remove, 1 mantém).",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão do Demucs",
            "quality": "segment=7 s; WAV; batch 1",
            "notes": "Runtime legado; se memória insuficiente reduza segmento suportado. Não medido.",
            "evidence": "estimate"
          }
        ],
        "notes": "Separa stems e recombina com ganho; não é edição generativa. 6s é experimental.",
        "status": "notebook-unverified"
      },
      {
        "id": "htdemucs-6s-musicEdit",
        "modelId": "htdemucs-6s",
        "task": "musicEdit",
        "notebook": "colab-demucs-music-edit.ipynb",
        "sourceIds": [
          "demucs"
        ],
        "checkpoint": "htdemucs_6s",
        "setup": "pip install demucs==4.0.1 soundfile; apt-get install ffmpeg",
        "run": "model=\"htdemucs_6s\"; envie música; ajuste gains (0 remove, 1 mantém).",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão do Demucs",
            "quality": "segment=7 s; WAV; batch 1",
            "notes": "Runtime legado; se memória insuficiente reduza segmento suportado. Não medido.",
            "evidence": "estimate"
          }
        ],
        "notes": "Separa stems e recombina com ganho; não é edição generativa. 6s é experimental.",
        "status": "notebook-unverified"
      },
      {
        "id": "stable-audio-open-1-sound",
        "modelId": "stable-audio-open-1",
        "task": "sound",
        "notebook": "colab-stable-audio.ipynb",
        "sourceIds": [
          "stableAudioOpen",
          "stableAudioDiffusers"
        ],
        "checkpoint": "stabilityai/stable-audio-open-1.0",
        "setup": "pip install diffusers==0.36.0 transformers==4.57.1 accelerate==1.11.0 sentencepiece safetensors",
        "run": "duration=8; steps=50; prompt de efeito ou loop.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "FP16",
            "quality": "8 s; batch 1",
            "notes": "CPU offload; T4 experimental, aceite licença HF.",
            "evidence": "estimate"
          }
        ],
        "notes": "Não é modelo de músicas cantadas.",
        "status": "notebook-unverified"
      },
      {
        "id": "audiogen-medium-sound",
        "modelId": "audiogen-medium",
        "task": "sound",
        "notebook": null,
        "sourceIds": [
          "audiogenDocs"
        ],
        "checkpoint": "facebook/audiogen-medium",
        "setup": "Instale AudioCraft seguindo versão recomendada no README.",
        "run": "Use AudioGen.get_pretrained e generate com duração curta.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão AudioCraft",
            "quality": "5 s; 16 kHz; batch 1",
            "notes": "Memória e dependências específicas; sem teste.",
            "evidence": "estimate"
          }
        ],
        "notes": "Verificar licença dos pesos.",
        "status": "official-guide-unverified"
      },
      {
        "id": "triposr-mesh",
        "modelId": "triposr",
        "task": "mesh",
        "notebook": "colab-triposr-3d.ipynb",
        "sourceIds": [
          "triposr"
        ],
        "checkpoint": "stabilityai/TripoSR",
        "setup": "git clone https://github.com/VAST-AI-Research/TripoSR; pip install -r requirements.txt",
        "run": "Envie uma imagem; texture=True; resolution=1024; python run.py IMAGE --output-dir output --bake-texture --texture-resolution 1024",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão do repositório",
            "quality": "Uma imagem; textura 1024; OBJ",
            "notes": "6 GB declarados, compilação torchmcubes e CUDA precisam combinar.",
            "evidence": "estimate"
          }
        ],
        "notes": "Não garante topologia para impressão 3D.",
        "status": "notebook-unverified"
      },
      {
        "id": "stable-fast-3d-mesh",
        "modelId": "stable-fast-3d",
        "task": "mesh",
        "notebook": "colab-stability-3d.ipynb",
        "sourceIds": [
          "sf3d"
        ],
        "checkpoint": "stabilityai/stable-fast-3d",
        "setup": "Clone repositório, pip install -r requirements.txt, aceite termos HF e notebook_login.",
        "run": "model=\"sf3d\"; envie imagem; low_vram=True no SPAR3D.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão do repositório",
            "quality": "Uma imagem; GLB",
            "notes": "SF3D ~6 GB; SPAR3D ~7 GB low VRAM / 10,5 GB padrão. Compilação CUDA não validada.",
            "evidence": "estimate"
          }
        ],
        "notes": "Aceite de licença obrigatório se gated; não presumir impressão 3D.",
        "status": "notebook-unverified"
      },
      {
        "id": "spar3d-mesh",
        "modelId": "spar3d",
        "task": "mesh",
        "notebook": "colab-stability-3d.ipynb",
        "sourceIds": [
          "spar3d"
        ],
        "checkpoint": "stabilityai/stable-point-aware-3d",
        "setup": "Clone repositório, pip install -r requirements.txt, aceite termos HF e notebook_login.",
        "run": "model=\"spar3d\"; envie imagem; low_vram=True no SPAR3D.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão do repositório",
            "quality": "Uma imagem; GLB",
            "notes": "SF3D ~6 GB; SPAR3D ~7 GB low VRAM / 10,5 GB padrão. Compilação CUDA não validada.",
            "evidence": "estimate"
          }
        ],
        "notes": "Aceite de licença obrigatório se gated; não presumir impressão 3D.",
        "status": "notebook-unverified"
      },
      {
        "id": "hunyuan3d-2-mesh",
        "modelId": "hunyuan3d-2",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "hunyuan2"
        ],
        "checkpoint": "tencent/Hunyuan3D-2",
        "setup": "Siga instalação oficial do repositório e as versões CUDA/PyTorch exigidas.",
        "run": "Execute o exemplo Python da variante oficial; forneça imagem ou prompt conforme checkpoint.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão da implementação",
            "quality": "Somente geometria 6 GB",
            "notes": "Textura + geometria 16 GB; prefira L4.",
            "evidence": "estimate"
          }
        ],
        "notes": "Guia de orientação; notebook dedicado ainda pendente.",
        "status": "official-guide-unverified"
      },
      {
        "id": "hunyuan3d-2-1-mesh",
        "modelId": "hunyuan3d-2-1",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "hunyuan21"
        ],
        "checkpoint": "tencent/Hunyuan3D-2.1",
        "setup": "Siga instalação oficial do repositório e as versões CUDA/PyTorch exigidas.",
        "run": "Execute o exemplo Python da variante oficial; forneça imagem ou prompt conforme checkpoint.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão da implementação",
            "quality": "Somente geometria 10 GB",
            "notes": "Textura 21 GB; completo 29 GB, preferir A100/H100.",
            "evidence": "estimate"
          }
        ],
        "notes": "Guia de orientação; notebook dedicado ainda pendente.",
        "status": "official-guide-unverified"
      },
      {
        "id": "trellis-image-large-mesh",
        "modelId": "trellis-image-large",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "trellis"
        ],
        "checkpoint": "microsoft/TRELLIS-image-large",
        "setup": "Siga instalação oficial do repositório e as versões CUDA/PyTorch exigidas.",
        "run": "Execute o exemplo Python da variante oficial; forneça imagem ou prompt conforme checkpoint.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão da implementação",
            "quality": "Imagem → malha/Gaussian; 16 GB",
            "notes": "L4 ou superior; instalação CUDA customizada.",
            "evidence": "estimate"
          }
        ],
        "notes": "Guia de orientação; notebook dedicado ainda pendente.",
        "status": "official-guide-unverified"
      },
      {
        "id": "trellis-text-xlarge-mesh",
        "modelId": "trellis-text-xlarge",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "trellis"
        ],
        "checkpoint": "microsoft/TRELLIS-text-xlarge",
        "setup": "Siga instalação oficial do repositório e as versões CUDA/PyTorch exigidas.",
        "run": "Execute o exemplo Python da variante oficial; forneça imagem ou prompt conforme checkpoint.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão da implementação",
            "quality": "Texto → 3D; 16 GB",
            "notes": "L4 ou superior; instalação CUDA customizada.",
            "evidence": "estimate"
          }
        ],
        "notes": "Guia de orientação; notebook dedicado ainda pendente.",
        "status": "official-guide-unverified"
      },
      {
        "id": "trellis-2-4b-mesh",
        "modelId": "trellis-2-4b",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "trellis2Readme"
        ],
        "checkpoint": "microsoft/TRELLIS.2-4B",
        "setup": "Siga instalação oficial do repositório e as versões CUDA/PyTorch exigidas.",
        "run": "Execute o exemplo Python da variante oficial; forneça imagem ou prompt conforme checkpoint.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão da implementação",
            "quality": "512³ inicial; 24 GB mínimo",
            "notes": "Fornecedor testou A100/H100; L4 no limite não validada.",
            "evidence": "estimate"
          }
        ],
        "notes": "Guia de orientação; notebook dedicado ainda pendente.",
        "status": "official-guide-unverified"
      },
      {
        "id": "triposg-1-5b-mesh",
        "modelId": "triposg-1-5b",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "tripoSG"
        ],
        "checkpoint": "VAST-AI/TripoSG",
        "setup": "Siga instalação oficial do repositório e as versões CUDA/PyTorch exigidas.",
        "run": "Execute o exemplo Python da variante oficial; forneça imagem ou prompt conforme checkpoint.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80",
              "v100"
            ],
            "precision": "Padrão da implementação",
            "quality": "Imagem → geometria; 8 GB",
            "notes": "CUDA/PyTorch específicos.",
            "evidence": "estimate"
          }
        ],
        "notes": "Guia de orientação; notebook dedicado ainda pendente.",
        "status": "official-guide-unverified"
      },
      {
        "id": "instantmesh-mesh",
        "modelId": "instantmesh",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "instantMesh"
        ],
        "checkpoint": "TencentARC/InstantMesh",
        "setup": "Siga instalação oficial do repositório e as versões CUDA/PyTorch exigidas.",
        "run": "python run.py configs/instant-mesh-large.yaml IMAGE",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão da implementação",
            "quality": "Imagem → multiview → mesh",
            "notes": "VRAM N/D; escolha L4/A100 para tentativa.",
            "evidence": "estimate"
          }
        ],
        "notes": "Guia de orientação; notebook dedicado ainda pendente.",
        "status": "official-guide-unverified"
      },
      {
        "id": "triposplat-mesh",
        "modelId": "triposplat",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "tripoSplat"
        ],
        "checkpoint": "VAST-AI/TripoSplat",
        "setup": "Siga instalação oficial do repositório e as versões CUDA/PyTorch exigidas.",
        "run": "Execute o exemplo Python da variante oficial; forneça imagem ou prompt conforme checkpoint.",
        "configs": [
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão da implementação",
            "quality": "Imagem → Gaussian Splatting",
            "notes": "VRAM N/D; não é malha de impressão.",
            "evidence": "estimate"
          }
        ],
        "notes": "Guia de orientação; notebook dedicado ainda pendente.",
        "status": "official-guide-unverified"
      },
      {
        "id": "pixal3d-mesh",
        "modelId": "pixal3d",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "pixal3d",
          "pixal3dCard"
        ],
        "checkpoint": "TencentARC/Pixal3D",
        "setup": "Instale TRELLIS.2 primeiro; depois requirements.txt do Pixal3D, NATTEN 0.21.0 compilado para sua arquitetura e utils3d conforme README.",
        "run": "ATTN_BACKEND=sdpa python inference.py --image input.png --output output.glb --low_vram --resolution 1024",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão upstream",
            "quality": "1024³ low_vram; GLB PBR",
            "notes": "A100/H100 candidatas; VRAM mínima desconhecida. Não declarar L4/T4 suportadas.",
            "evidence": "estimate"
          }
        ],
        "notes": "Main baseada em TRELLIS.2; paper usa outro backbone.",
        "status": "official-guide-unverified"
      },
      {
        "id": "pixal3d-multiview-mesh",
        "modelId": "pixal3d-multiview",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "pixal3d"
        ],
        "checkpoint": "TencentARC/Pixal3D (pipeline_mv.json)",
        "setup": "Mesmo ambiente Pixal3D; preparar views_dir com imagens, máscaras opcionais e transforms.json calibrado.",
        "run": "ATTN_BACKEND=sdpa python inference_mv.py --views_dir input_views --output output.glb --low_vram --resolution 1024",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão upstream",
            "quality": "1024³; multiview; GLB",
            "notes": "Checkpoint separado; primeira vista canônica; custo varia com número de imagens.",
            "evidence": "estimate"
          }
        ],
        "notes": "Não atribuir scores de single-view ao modelo multiview.",
        "status": "official-guide-unverified"
      },
      {
        "id": "step1x-3d-mesh",
        "modelId": "step1x-3d",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "step1x3d"
        ],
        "checkpoint": "stepfun-ai/Step1X-3D / Step1X-3D-Geometry-1300m + Step1X-3D-Texture",
        "setup": "Python 3.10, CUDA 12.4, PyTorch 2.5.1; instalar extensões rasterizer, renderer e pytorch3d conforme README.",
        "run": "Executar exemplo oficial de Step1X3DGeometryPipeline e Step1X3DTexturePipeline em sequência; exportar GLB.",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão upstream",
            "quality": "50 passos, forma + textura",
            "notes": "27 GB (normal) ou 29 GB (label) documentados; sem GPU exata/Colab.",
            "evidence": "vendor"
          }
        ],
        "notes": "Não presumir texturização completa na L4.",
        "status": "official-guide-unverified"
      },
      {
        "id": "step1x-3d-label-mesh",
        "modelId": "step1x-3d-label",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "step1x3d"
        ],
        "checkpoint": "stepfun-ai/Step1X-3D / Step1X-3D-Geometry-Label-1300m + Step1X-3D-Texture",
        "setup": "Python 3.10, CUDA 12.4, PyTorch 2.5.1; instalar extensões rasterizer, renderer e pytorch3d conforme README.",
        "run": "Executar exemplo oficial de Step1X3DGeometryPipeline e Step1X3DTexturePipeline em sequência; exportar GLB.",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão upstream",
            "quality": "50 passos, forma + textura",
            "notes": "27 GB (normal) ou 29 GB (label) documentados; sem GPU exata/Colab.",
            "evidence": "vendor"
          }
        ],
        "notes": "Não presumir texturização completa na L4.",
        "status": "official-guide-unverified"
      },
      {
        "id": "direct3d-s2-mesh",
        "modelId": "direct3d-s2",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "direct3ds2"
        ],
        "checkpoint": "wushuang98/Direct3D-S2 / direct3d-s2-v-1-1",
        "setup": "Instale torchsparse, dependências e pip install -e . no repositório oficial.",
        "run": "from direct3d_s2.pipeline import Direct3DS2Pipeline\npipe=Direct3DS2Pipeline.from_pretrained('wushuang98/Direct3D-S2',subfolder='direct3d-s2-v-1-1').to('cuda:0')\nmesh=pipe('input.png',sdf_resolution=512,remove_interior=True,remesh=False)['mesh']\nmesh.export('output.obj')",
        "configs": [
          {
            "gpus": [
              "t4"
            ],
            "precision": "Padrão upstream",
            "quality": "512³; OBJ",
            "notes": "10 GB declarados; Turing/kernel não verificado, qualidade inferior.",
            "evidence": "estimate"
          },
          {
            "gpus": [
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão upstream",
            "quality": "1024³; OBJ",
            "notes": "24 GB aprox.; L4 no limite, A100/H100 preferíveis.",
            "evidence": "vendor"
          }
        ],
        "notes": "Mude sdf_resolution para 1024 na GPU apropriada; remesh=True reduz triângulos conforme upstream.",
        "status": "official-guide-unverified"
      },
      {
        "id": "direct3d-v3-mesh",
        "modelId": "direct3d-v3",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "direct3dv3"
        ],
        "checkpoint": "Direct3D-V3 + VecShape",
        "setup": "Siga README para dependências, checkpoints e versões CUDA.",
        "run": "python infer.py --image input.png --no-enhance",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão upstream",
            "quality": "512/1024³; GLB; geometria",
            "notes": "VRAM desconhecida; candidato experimental, não medido.",
            "evidence": "estimate"
          }
        ],
        "notes": "Sem --no-enhance, Qwen-Image-2.1-Turbo tem licença de pesquisa própria; texturizador não liberado no README.",
        "status": "official-guide-unverified"
      },
      {
        "id": "sam-3d-objects-mesh",
        "modelId": "sam-3d-objects",
        "task": "mesh",
        "notebook": null,
        "sourceIds": [
          "sam3d",
          "sam3dSetup"
        ],
        "checkpoint": "facebook/sam-3d-objects",
        "setup": "Siga doc/setup.md; aceite termos dos pesos HF; prepare imagem e máscara do objeto.",
        "run": "Execute demo.py ou notebook oficial; output['gs'].save_ply('splat.ply').",
        "configs": [
          {
            "gpus": [
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "Padrão upstream",
            "quality": "Objeto com máscara; PLY splat",
            "notes": "Mínimo oficial 32 GB; A100/H100 candidatas, não Colab.",
            "evidence": "vendor"
          }
        ],
        "notes": "PLY de Gaussian Splatting não é malha triangular para impressão.",
        "status": "official-guide-unverified"
      },
      {
        "id": "zonos3-mini-tts",
        "modelId": "zonos3-mini",
        "task": "tts",
        "sourceIds": [
          "zonosMini",
          "zonosMiniDocs"
        ],
        "checkpoint": "Zyphra/ZONOS3-Mini",
        "setup": "pip install git+https://github.com/huggingface/transformers zyphra-textnorm accelerate",
        "run": "AutoProcessor + Zonos3MiniForConditionalGeneration; apply_chat_template com language pt; model.generate e processor.save_audio conforme guia.",
        "configs": [
          {
            "gpus": [
              "t4",
              "l4",
              "a100-40",
              "a100-80",
              "h100-80"
            ],
            "precision": "FP16 em T4; BF16 onde suportado",
            "quality": "Texto curto, batch 1, áudio 44,1 kHz",
            "notes": "Estimativa não medida; validar runtime, dtype e VRAM.",
            "evidence": "estimate"
          }
        ],
        "notes": "Guia oficial; voz autorizada. Não executado no Colab.",
        "status": "official-guide-unverified"
      }
    ]
  },
  "meshQuality": {
    "notebookRef": "a106171a7f0dd57824a2378ffc1a8aac772e5c53",
    "notebook": "colab-mesh-quality.ipynb",
    "status": "notebook-unverified",
    "metrics": [
      [
        "Elo",
        "Preferência humana relativa, não percentual",
        "desc"
      ],
      [
        "Chamfer Distance",
        "Distância bidirecional entre superfícies amostradas",
        "asc"
      ],
      [
        "F-score",
        "Precisão/recall de pontos a um limiar explícito",
        "desc"
      ],
      [
        "PSNR",
        "Fidelidade de renderização em dB",
        "desc"
      ],
      [
        "SSIM",
        "Similaridade estrutural da imagem renderizada",
        "desc"
      ],
      [
        "LPIPS",
        "Distância perceptual entre renderizações",
        "asc"
      ],
      [
        "ULIP / Uni3D / CLIP",
        "Alinhamento semântico; não certifica topologia",
        "desc"
      ],
      [
        "Tempo",
        "Tempo reportado no protocolo; não transferir para outra GPU",
        "asc"
      ]
    ]
  }
};
if(typeof module!=='undefined'&&module.exports)module.exports=MULTIMODAL_CATALOG_2026;
if(typeof window!=='undefined')window.MULTIMODAL_CATALOG_2026=MULTIMODAL_CATALOG_2026;
