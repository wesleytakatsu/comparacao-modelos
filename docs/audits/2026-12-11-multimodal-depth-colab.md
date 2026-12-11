# Auditoria multimodal — revisão 2026-12-11.5

Base: main em 2ad01e6cfee52cb7ee341a2a6c4925cccfaddb56, PR #7 mesclada.
Escopo desta entrega incremental: profundidade técnica em 3D, idiomas STT, música, pesos abertos e triagem Colab. Não é cobertura exaustiva do pedido original.

| Modalidade | Antes | Depois | Fatos técnicos novos | Perfis atuais | Registros com velocidade |
|---|---:|---:|---:|---:|---:|
| Imagens | 45 | 47 | 4 | 6 | 1 |
| Vídeo | 25 | 28 | 7 | 12 | 0 |
| Fala / TTS | 36 | 36 | 10 | 9 | 0 |
| Transcrição / STT | 19 | 19 | 6 | 6 | 6 |
| Música | 32 | 38 | 37 | 11 | 1 |
| Modelos 3D | 16 | 22 | 50 | 13 | 2 |
| Efeitos sonoros | 0 | 1 | 2 | 1 | 0 |

- 18 novos registros e 29 registros anteriores modificados no primeiro commit.
- 96 fontes registradas (74 antes), 116 fatos técnicos estruturados, 58 perfis (51 antes), 16 planos, 112 resultados em 8 coortes (sem novos resultados de qualidade).
- 31 linhas de tarifa API Meshy revalidadas na documentação: unidade de crédito, não USD. Sem preços de excedentes presumidos. Planos Meshy revisados quanto a franquia, concorrência, direitos de saída, retries e acesso API. Preço promocional anual não substitui preço mensal.
- 99 códigos de idioma nos checkpoints Whisper tradicionais, 100 nos large-v3 e turbo. Português genérico não prova pt-BR. Chatterbox: 23 códigos no runtime, sem extrapolação regional; Perth imperceptível.
- TRELLIS.2: mínimo 24 GB, A100/H100 verificados pelo fornecedor; três tempos de geração em H100 por resolução, não medidos no Colab. SPAR3D: ~10,5 GB padrão, ~7 GB low-VRAM; README também menciona 6 GB em exemplo, inconsistente, valor conservador adotado. TripoSG: 8 GB declarados. TripoSR: tempo reportado na A100, não T4.
- Separação da textura Meshy 7/N1 da geometria, 8K nativo para Meshy 7, não generalizar à N1. Licença MusicGen dos pesos CC BY-NC 4.0 distinta do código MIT.
- Colab: simulador API x execução local usa taxa CU observada e BRL/USD fornecido com data. Simulador Meshy calcula 1/10/100/1000 objetos numa franquia mensal; sem valor de excedente não calcula total quando créditos insuficientes. Não inclui automaticamente imposto, subscrição múltipla, armazenamento ou retentativas gratuitas.
- Navegação: paginação de 24 dossiês, rota direta com model, exportação JSON, auditoria de cobertura antes/depois. Os resultados de qualidade permanecem separados de medições técnicas.

## Validação
Os notebooks estão em notebooks/colab-whisper-benchmark.ipynb e notebooks/colab-musicgen-benchmark.ipynb. Não foram executados em GPU. PyTorch e CUDA são do runtime e registrados; dependências principais pinadas, não lockfile transitivo. Métricas de pico do alocador PyTorch não equivalem à VRAM global. Cada execução registra seed, duração, tempos e saída JSON. O clone local não foi possível por falta de DNS no ambiente; testes unitários foram adicionados, CI a verificar na PR. A versão publicada não é preview desta branch.

## Fila de pendências
- Benchmarks geométricos 3D comparáveis (Chamfer/F-score/IoU), avaliações de áudio e imagem com protocolo e versão.
- Colab: testes reais T4/L4/A100/H100, requisitos de arquitetura/kernel, RAM/disco, precisão e consumo CU medidos; H200/B200, TPUs e disponibilidades por plano não presumidas.
- Expansão substancial de TTS comerciais, STT, separação/isolamento de áudio, vídeo, imagens e música; confirmar idiomas, latências, duração, formatos, políticas por serviço/plano, preços e datas.
- Tripo, Rodin, outros serviços e planos; custos por operação adicionais.
- Dossiês por modelo com famílias, checkpoints e entidades normalizadas; filtros abrangentes, comparação lado a lado, CSV, testes Playwright e responsividade, coletores e snapshots.
- LLMs e retiradas Tinker: fora deste commit, exigem nova auditoria.
- Valores N/D permanecem N/D. Nenhum merge automático.

## Fontes principais
- trellis2Readme: https://github.com/microsoft/TRELLIS.2
- spar3d: https://github.com/Stability-AI/stable-point-aware-3d
- spar3dCard: https://huggingface.co/stabilityai/stable-point-aware-3d
- tripoSG: https://github.com/VAST-AI-Research/TripoSG
- tripoSGCard: https://huggingface.co/VAST-AI/TripoSG
- meshModels: https://docs.meshy.ai/en/api/models
- meshPlanCurrent: https://www.meshy.ai/pricing
- meshPriceCurrent: https://docs.meshy.ai/pt-BR/api/pricing
- whisperTokenizer: https://github.com/openai/whisper/blob/main/whisper/tokenizer.py
- chatterboxCode: https://github.com/resemble-ai/chatterbox/blob/master/src/chatterbox/mtl_tts.py
- chatterboxReadme: https://github.com/resemble-ai/chatterbox
- musicgenDocs: https://github.com/facebookresearch/audiocraft/blob/main/docs/MUSICGEN.md
- musicgenCard: https://github.com/facebookresearch/audiocraft/blob/main/model_cards/MUSICGEN_MODEL_CARD.md
- musicgenStyle: https://github.com/facebookresearch/audiocraft/blob/main/docs/MUSICGEN_STYLE.md
- audiogenDocs: https://github.com/facebookresearch/audiocraft/blob/main/docs/AUDIOGEN.md
- hunyuanPaint: https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/hy3dpaint/README.md
- wan22: https://github.com/Wan-Video/Wan2.2
- flux1Dev: https://huggingface.co/black-forest-labs/FLUX.1-dev
- sd35Medium: https://huggingface.co/stabilityai/stable-diffusion-3.5-medium
- mochi: https://github.com/genmoai/mochi
- ltxLegacy: https://github.com/Lightricks/LTX-Video
- colabFaq: https://research.google.com/colaboratory/intl/pt-BR/faq.html
