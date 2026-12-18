# Revisão complementar — modelagem 3D no Blender (15/12/2026)

Complementa a PR #12, revisão 2026-12-15.2. A seção **Modelagem 3D no Blender** em `#releases` e as tabelas nos dossiês são separadas do catálogo `#multimodal?category=3d` de geração direta de malha.

## Evidência e escopo

| Fonte | Linhas de resultados | Escopo |
|---|---:|---|
| [BlenderArena](https://arxiv.org/html/2612.19785v1) | 203 | 7 modelos; 202 tarefas, 7 domínios, 20 trilhas, micro e track-macro. Snapshot congelado 17/11. |
| [BlenderWorld](https://arxiv.org/html/2610.23986) | 69 | 223 tarefas, 13 modelos. Texto 78, imagem 130, vídeo 15; requisitos e qualidade visual, full pass; quatro globais confirmados na tabela textual. |
| [BlenderBench AI](https://blenderbench.realityreprojector.com/leaderboard) | 139 | Board Full/all scenes: seleção de 20 configurações, rating, votos, runs, Done, Success, custo, chamadas e tempo; IC 90% e provisórios explícitos. |
| [Intelligence Blender](https://intelligence.ai/leaderboard/code/blender) | 18 | Preferência visual GLB, ranking preliminar, mistura agentes bpy e geradores diretos. |
| [Refresh BlenderBench](https://www.refresh.dev/blog/blenderbench) | 22 | 20 tarefas, 10 classes, 2 modelos. Mean reward e custo estimado agregado. |
| [Dust paper](https://arxiv.org/html/2612.20963v1) | 165 | Tabela 2 e A16: 3DCodeBench multiview/texto, CADBench, Sand3D-Bench; zeros nas falhas, uma tentativa, medições do autor. |
| Total | 616 | 66 coortes. São linhas de métricas, não 616 tarefas novas ou testes próprios. |

Não equiparar rating, reward, Elo, F1, porcentagem de execução e scores de qualidade. As coortes são independentes da nota de inteligência geral. Modelos antigos preservam a versão testada: GPT-6 Astra não é GPT-6.3 Astra; DeepSeek 4.1 sem revisão identificada não é 1214. Células não publicadas são omitidas, não zeradas. Valores de BlenderWorld global não recuperados individualmente não foram recalculados. Em MCP, votos não são número de tarefas; um rating alto com poucos runs não demonstra superioridade estatística.

## Sugestão de protocolo próprio (não executado)
1. Fixar versão de Blender, sistema, hardware, motor de render, seed e harness. Separar one-shot bpy, MCP iterativo e geração direta; comparar modelos no mesmo orçamento de tempo/tokens e informar versão/effort/API. Não executar código gerado com acesso a segredos ou rede; usar container isolado e entradas somente leitura.
2. Usar cinco classes de objetos (mecânicos com dimensões, móveis, orgânicos, personagens e ambientes), referências congeladas e tarefas de reparo de malha, UV, materiais, rigging e edição localizada. Incluir pelo menos cinco tarefas por classe e repetir três vezes. Registrar arquivos .blend, código, GLB, capturas de vistas canônicas, custo real e logs.
3. Verificar arquivo e geometria com Blender headless (`blender --background --python avaliador.py -- arquivo.blend`), testes próprios por tarefa e bmesh. Avaliar dimensões em unidades físicas, faces degeneradas, arestas non-manifold, autointerseções, normais, componentes, quantidade de faces, UV overlaps e material slots. Nem todo asset exige malha estanque: declarar contrato da tarefa.
4. Medir distância Chamfer/F1/IoU apenas quando houver referência geométrica comparável; reportar normalização, alinhamento e tratamento de falhas. Comparar visualmente em múltiplas vistas, avaliação cega e referências iguais. Verificar editabilidade, modificadores, pivôs, hierarquia, rig e exportação; não apenas render.
5. Relatar taxa de execução separada de fidelidade e custo. Se criar nota própria, publicar pesos antes de rodar, incluir falhas e intervalos; nunca chamar pesos estimados de benchmark medido.

## Modelos pequenos para execução local
- [Dust 2B, 4B e 9B](https://huggingface.co/collections/Sandflow/dust): CC BY-NC 4.0, pesos disponíveis, Sand3D (Python sobre Blender). Pesos BF16 teóricos 4/8/18 GB; quantização e consumo real não verificados. Dust 2B/4B são candidatos para T4/L4, 9B para L4/A100 com contexto e overhead compatíveis. Executar inferência e construção/render em etapas; usar instruções upstream [do paper](https://arxiv.org/html/2612.20963v1) e model cards. Não há notebook pronto validado. Licença não permite pressupor uso comercial.
- [Flint 1.1](https://huggingface.co/RecursiveSI/flint-v1.1) Apache-2.0, 39,8B/2,5B ativos, código geral; 19,9 GB teóricos a 4 bits, sem KV/overhead. [GGUF comunitário](https://huggingface.co/Xylolabs/flint-v1.1-GGUF); não há benchmark Blender próprio.
- DeepSeek 1214: [vLLM](https://recipes.vllm.ai/deepseek-ai/DeepSeek-V4.1-Flash) informa backbone 552B + ~196B Engram, 8B prefill/16B decode ativos. Estimador corrigido para 374 GB a 4 bits dos componentes declarados (hipotético, não VRAM mínima, Engram pode estar em host). Contador HF 763B não reconciliado; nenhuma GPU Colab individual convencional suporta todos os pesos integrais.

## Outras lacunas atendidas
- Astra: Vals por esforço, deltas publicados e limitações frente aos melhores anteriores. Muse: AA independente (10,0 min/tarefa na coleta) e data/hora promocional declarada.
- Savant: contexto e preços API, RULER e demais resultados oficiais; SKU 1.4 vs revisão exata do teste não comprovada.
- Nex N3 Flash Preview e Beam 2.0 pre-RL: registros separados, não confundidos com pesos base ou SKU Contributor.
- Drex Max v2/Clef 2: tabelas especializadas de decisão na seção avaliações; não entram como LLM de geração livre. Índice AA reproduzido pela Nace, separado da suíte pública própria. OpenCode Data: 186/41/30 tri tokens em 7 dias, snapshot 16/12 02:11 UTC (=15/12 23:11 BRT), por SKU.
- Pendências: detalhes autenticados Go/Zen, todos os modelos/benchmarks adicionais, placares completos 3DCodeBench original, BlenderGym e P3D-Bench, promoção efetiva por gateway e migração da precificação dinâmica por instante, tutoriais Dust/Flint realmente executados e validação visual. Seaglass sem identidade confirmada; MAI Code sem scores confirmados. Não inferir capacidade Blender de SWE-bench ou Arena 3D web.
