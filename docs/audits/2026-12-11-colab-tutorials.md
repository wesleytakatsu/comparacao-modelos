# Guia de execução Colab — revisão 2026-12-11.6

Base: PR #8, ainda não mesclada no início desta atualização. PR dependente; sem merge automático.

O catálogo contém 195 registros, 75 identificados como pesos disponíveis na base (licenças heterogêneas). Foram incluídas 72 receitas para 69 modelos; 32 receitas com 11 notebooks distintos, incluindo os dois da revisão anterior. 40 guias orientados apontam para o código oficial, não são notebooks reproduzíveis completos.

| Tarefa | Receitas | Com notebook | Candidatas T4 |
|---|---:|---:|---:|
| Gerar imagens | 12 | 5 | 2 |
| Editar imagens | 2 | 2 | 2 |
| Gerar vídeos | 12 | 2 | 2 |
| Editar vídeos | 0 | 0 | 0 |
| Gerar voz | 6 | 4 | 6 |
| Clonar voz autorizada | 3 | 2 | 3 |
| Gerar música | 14 | 3 | 3 |
| Editar música / stems | 4 | 4 | 4 |
| Gerar efeitos sonoros | 2 | 1 | 1 |
| Gerar modelos 3D | 11 | 3 | 6 |
| Transcrever áudio | 6 | 6 | 6 |

## Rota e uso
- `#colab`: seção Tutoriais de execução, filtros de tarefa, GPU, busca e apenas notebooks; paginação de 12.
- `#colab?task=musicEdit&gpu=t4`: editar música.
- `#colab?task=mesh&gpu=t4`: 3D.
- `#colab?model=kokoro-82m&task=tts`: voz.
- Dossiês multimodais linkam para o tutorial específico.
- Notebooks fixados no commit que contém os 11 arquivos; não dependem da permanência do nome da branch.
- Os parâmetros são pontos iniciais experimentais, não a maior qualidade comprovada nem garantia de execução. Colab Free não garante GPU e pode interromper aplicações que contornem a interface de notebook; não usar servidores públicos, túneis ou Gradio como requisito.

## Receitas com notebooks
- [colab-image-diffusers.ipynb](../../notebooks/colab-image-diffusers.ipynb) — sdxl-turbo/image, sdxl-turbo/imageEdit, sdxl-base-1/image, sdxl-base-1/imageEdit, flux-1-schnell/image, flux-1-dev/image, z-image-turbo/image
- [colab-wan-video.ipynb](../../notebooks/colab-wan-video.ipynb) — wan-2-1-t2v-1-3b/video, wan-2-2-ti2v-5b/video
- [colab-kokoro-voice.ipynb](../../notebooks/colab-kokoro-voice.ipynb) — kokoro-82m/tts
- [colab-qwen3-tts.ipynb](../../notebooks/colab-qwen3-tts.ipynb) — qwen3-tts-0-6b-base/clone, qwen3-tts-0-6b-customvoice/tts, qwen3-tts-1-7b-base/clone, qwen3-tts-1-7b-customvoice/tts, qwen3-tts-1-7b-voicedesign/tts
- [colab-whisper-benchmark.ipynb](../../notebooks/colab-whisper-benchmark.ipynb) — whisper-tiny/transcribe, whisper-base/transcribe, whisper-small/transcribe, whisper-medium/transcribe, whisper-large-v3/transcribe, whisper-turbo/transcribe
- [colab-ace-step-music.ipynb](../../notebooks/colab-ace-step-music.ipynb) — ace-step-1-5-turbo/music, ace-step-1-5-turbo/musicEdit
- [colab-musicgen-benchmark.ipynb](../../notebooks/colab-musicgen-benchmark.ipynb) — musicgen-small/music, musicgen-stereo-small/music
- [colab-demucs-music-edit.ipynb](../../notebooks/colab-demucs-music-edit.ipynb) — htdemucs/musicEdit, htdemucs-ft/musicEdit, htdemucs-6s/musicEdit
- [colab-stable-audio.ipynb](../../notebooks/colab-stable-audio.ipynb) — stable-audio-open-1/sound
- [colab-triposr-3d.ipynb](../../notebooks/colab-triposr-3d.ipynb) — triposr/mesh
- [colab-stability-3d.ipynb](../../notebooks/colab-stability-3d.ipynb) — stable-fast-3d/mesh, spar3d/mesh

## Ainda não há receitas para
- Ming-Image-0.2-Design — fonte original insuficiente para afirmar instalação/checkpoint/compatibilidade.
- Hyperflow H3 — fonte original insuficiente para afirmar instalação/checkpoint/compatibilidade.
- MAGI-2 — fonte original insuficiente para afirmar instalação/checkpoint/compatibilidade.
- Nemotron 3.5 Transcribe — fonte original insuficiente para afirmar instalação/checkpoint/compatibilidade.
- SOV-Transcribe-1 — fonte original insuficiente para afirmar instalação/checkpoint/compatibilidade.
- Voxtral Small — fonte original insuficiente para afirmar instalação/checkpoint/compatibilidade.

## Validação e limites
Nenhuma inferência executada em GPU nesta entrega. Dependências principais são pinadas quando possível; repositórios upstream móveis (ACE-Step, TripoSR, SF3D/SPAR3D) registram SHA, mas não estão fixados a priori. Para subprocessos, a medição do tempo pode incluir download e pico VRAM não é registrado pelo processo pai; não substituir por estimativa. Notebooks podem falhar por runtime, kernels, RAM, disco, licença, alterações upstream ou ABI torch/CUDA. CI testa esquema, arquivo JSON, filtros, fontes e rotas; não valida execução Python/CUDA. Teste de browser real e validação de todas as GPUs pendentes. A seção não inclui tutorial dedicado de LLMs, nem cobre todos os modelos abertos existentes fora do catálogo. Não há fluxo dedicado de edição de vídeo nesta revisão.

## Licença e privacidade
Pesos disponíveis não significam licença OSI nem uso comercial irrestrito. Verifique cada model card; áudios e imagens de referência devem ser próprios ou autorizados. Não registre tokens no notebook nem compartilhe saídas sensíveis.
