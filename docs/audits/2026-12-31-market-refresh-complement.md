# Complemento de mercado — PR #14 (31/12/2026)

## LLMs e avaliação
- Dory 2.0 4B: BF16/GGUF/NVFP4, OpenMDW 1.1, 256K, 13 benchmarks × quatro loops e cinco baselines. Loops não são AA effort; tabela descritiva, sem ranking agregado. Card recomenda K=2; runtime CUDA específico, sem teste Colab.
- Cascade 3 30B-A3B: 17 benchmarks e comparadores de programação; treinamento 3D não equivale a nota Blender. Card distingue Glimmer 1.0 de 1.5.
- Hydra 1 Flash: 321B FP8-GPTQ MIT, Vals legal/financeiro, WANDR K=1/4. K é número de agentes. Custo de avaliação não é tarifa.
- MiniCPM-o 5.5: API 23/12, pesos 29/12, 35B-A3B Apache; duplex multimodal, quantizações e três benchmarks. Métricas iPad não transpostas para Colab.
- DeepRSI 1.1: 13 tarefas, 48h/3500 turns, Stirrup; quatro Elo explicitamente acessíveis de onze modelos; custo de tokens exclui GPU. Métricas auxiliares separadas; não inferir Elo faltante. 
- Fontes: https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16 ; https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B ; https://huggingface.co/perplexity-ai/hydra-1-flash ; https://huggingface.co/openbmb/MiniCPM-o-5_5 ; https://artificialanalysis.ai/evaluations/deeprsi .

## Mídia e Colab
- Qwen Image 3.5: RGBA, 1K/2K, preço por entrada e saída; quatro Qwen Audio 4 com tarifas e cotas regionais; GPT-Live 1.2 por tempo de sessão.
- ZONOS3-Mini/Small: 43 idiomas Mini, português genérico; Small 100+ idiomas de fala e 195 de tradução, lista parcial; licenças Apache, benchmark TTS WER separado de ASR, perfil H100 específico e guia Colab Mini sem execução.
- Hy World 3 e três baselines: 6 coortes/24 resultados do fabricante; 3DGS e panorama 8K não são mesh Blender. Metadados de baselines apenas conforme tabela Tencent.
- MAGI-2: atualização do registro existente; 482B/27B ativos, 8 GPUs ~240 GB, licença não comercial; não confundir pesos públicos com licença comercial.
- Fontes: https://www.alibabacloud.com/help/en/model-studio/model-pricing/ ; https://developers.openai.com/api/docs/models/gpt-live-1.2 ; https://huggingface.co/Zyphra/ZONOS3-Small ; https://huggingface.co/Zyphra/ZONOS3-Mini ; https://3d-models.hunyuan.tencent.com/world/world3_0/v1/embed.html?lang=en ; https://huggingface.co/sand-ai/MAGI-2 .

## Limitações
Sem benchmark executado, validação CUDA ou conta paga. Preservar histórico e 616 resultados Blender. Coortes de world models são específicas de cena, não prova de qualidade de malha. Não presumir disponibilidade individual de SKUs, idiomas, licença comercial ou ausência de marca d'água. Triagem ainda incompleta para outros lançamentos.
