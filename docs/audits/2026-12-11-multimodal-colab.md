# Auditoria multimodal e Google Colab — 11/12/2026
## Escopo
Revisão .4: 173 registros multimodais (variantes e serviços, não 158 famílias), 112 resultados em 8 coortes e 51 perfis de hardware multimodal. Integra os modelos de linguagem atuais e legados na triagem de GPU. Inventário não exaustivo; fontes e datas são registradas no catálogo.
## Novas rotas
- `#multimodal`: filtros por modalidade, provedor, idioma/locale, resolução, capacidade, licença, pesos, situação de marca visível, status e tarifa API; dossiês, rankings independentes, simulador e planos.
- `#colab`: T4, V100, L4, A100 40/80 e H100 80 como perfis de referência, não garantia de alocação. Busca, modalidade, nível de evidência e memória. Tarifas de CU dependem da sessão e do pacote.
## Metodologia
Elo, WER e WDER permanecem em coortes separadas, com direção correta. Preços AA são referências do teste; API e assinatura não são intercambiáveis. USD/1000 imagens, USD/min vídeo, USD/1M caracteres e créditos/requisição têm unidades explícitas. Créditos Meshy da API consomem o saldo do plano Pro ou superior; não confundir preço de pacote com custo universal por modelo.
Modelos proprietários não são pesos executáveis localmente. Perfis "vendor" são requisitos ou receitas publicados; "estimate" é planejamento, "historical" é estimativa antiga, "lower-bound" é exclusivamente piso de memória dos pesos. O catálogo não mede Colab: VRAM livre, arquitetura CUDA, dtype, RAM, versões, resolução, duração, batch, offload, KV cache e outros componentes alteram a execução. Não extrapolamos uma velocidade medida em GPU diferente. T4/V100 não garantem BF16/FP8. Não use o piso de pesos como VRAM mínima de execução.
Marca visível e proveniência invisível são distintas; as políticas aplicam-se à superfície/plano/região indicada. SynthID e C2PA não são equivalentes a logotipo visível. N/D não significa ausência de marca. Direitos comerciais dependem da licença e do contrato; clonagem de voz exige autorização.
## Complementos ao catálogo LLM
Model cards Kimi K3.1 Pro e Inkling 2 Mini/Small; resultados reportados pelo fabricante preservados separadamente da avaliação independente. Terminal-Bench 4.0 Hy4 Flash não é 4.1.
## Limites e trabalho restante
Nenhuma sessão GPU Colab foi executada nesta revisão. Ainda faltam testes reais de velocidade e qualidade por GPU, listas de idiomas de alguns fornecedores, tarifas não publicadas, modelos 3D fechados adicionais, medidas geométricas comparáveis e cobertura completa do ecossistema open-weights. Não há ranking universal de modalidades distintas. Acesso a GPUs Colab varia; o inventário não garante disponibilidade de todos os modelos, nem licença comercial. Outros itens da auditoria LLM anterior, incluindo segurança, serviços de treinamento e fidelidade de endpoints, permanecem pendentes.
## Fontes principais
Cada registro/coorte remete aos seus URLs no arquivo `data/multimodal-catalog-2026.js`. Destaques: Artificial Analysis (arenas de imagem, vídeo, fala, música e ASR); documentação oficial OpenAI, Google, ElevenLabs, Alibaba, Meshy, Tripo, Suno, Runway; repositórios oficiais dos modelos Wan, FLUX, ACE-Step, Hunyuan3D, TRELLIS, Qwen3-TTS, Whisper, Chatterbox, HunyuanVideo, CogVideoX, MusicGen, SDXL e FLUX.1; FAQ do Colab. 
## Verificação
`npm run test:multimodal` valida referências, filtros, ordem de rankings, preços e triagem; `npm test` inclui essa suíte. A aprovação da CI não demonstra execução em GPU.
