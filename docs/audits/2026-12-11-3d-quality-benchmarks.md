# Auditoria 3D — revisão 2026-12-11.7

## Integração
PR #8 e PR #9 aparecem mescladas, porém #9 foi mesclada na antiga branch da #8. A main, commit e22dee719f1ff2cdae1632c93beec505defbd4a9, ainda continha revisão .5 e 191 registros, não os tutoriais .6. Verificamos igualdade dos blobs modificados entre base antiga e main antes de portar os 14 arquivos da PR #9; os notebooks, rota e testes são preservados. Esta PR aponta diretamente à main, sem merge automático.

## Resultados
Após restaurar .6 (195 modelos/22 registros 3D), há 219 registros, 46 de 3D, 23 3D marcados com pesos disponíveis, 32 3D com algum resultado e 18 abertos com resultados. 18 perfis de hardware 3D; 74 fatos técnicos 3D; 79 receitas Colab no catálogo completo. 34 coortes 3D e 255 resultados numéricos, total geral 42 coortes / 367 resultados. Nenhuma nota inventada ou média composta de métricas heterogêneas.

| Fonte | Coortes | Resultados |
|---|---:|---:|
| [rapidata3dLive](https://www.benchmark.ai/image-to-3d) | 1 | 12 |
| [rapidata3dSnapshot](https://huggingface.co/datasets/Rapidata/image-to-3d-single-object-human-feedback-benchmark/blob/main/README.md) | 3 | 39 |
| [spar3dPaper](https://arxiv.org/html/2501.04689v1) | 16 | 128 |
| [hunyuan21](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1) | 8 | 44 |
| [trellis2Paper](https://arxiv.org/html/2512.14692v1) | 6 | 32 |

- Rapidata live: 357 imagens, 104.584 comparações, 522.918 respostas; 12 posições disponíveis na página; CI Wald 95%. Dataset separado (78.265 comparações/403.888 votos): overall, geometria clay, aparência texturizada. Não misturar snapshots. Baselines TRELLIS sem checkpoint exato indicados como família.
- SPAR3D: GSO e OmniObject3D, ~250 objetos por dataset, mesmos protocolos, alinhamento normalizado + ICP; CD, F-score três limiares, PSNR, SSIM, LPIPS, tempo. Resultados dos autores, não Colab. 128 observações.
- Tencent: ULIP-T/I, Uni3D-T/I para forma; CLIP-FiD, CMMD, CLIP-I e LPIPS para textura. Não atribuir nota da etapa ao pipeline inteiro.
- TRELLIS.2: tabela 2, 100 imagens sintéticas, ~40 participantes, CLIP/CLIP-N/ULIP-2/Uni3D e preferência geral/normal. Não é estudo independente. Baselines sem variante exata explicitados.
- Novo Pixal3D main usa TRELLIS.2; paper original Direct3D-S2; multiview separado com checkpoint e câmera calibrada. Não herda notas de single-view. Licença MIT com dependências próprias. VRAM mínima desconhecida.
- Step1X-3D normal/label com textura: 27/29 GB e 152 s/50 passos, GPU não especificada na tabela; Direct3D-S2: 10 GB a 512³ e ~24 GB a 1024³, 512 qualidade inferior; SAM 3D Objects: mínimo oficial 32 GB. Direct3D-V3: geometria, Qwen enhancer opcional sujeito a termos, texturizador anunciado mas não assumir disponível.
- Adicionados registros para baselines e serviços comerciais, sem presumir preços, pesos ou disponibilidade quando não verificados. Alguns checkpoints abertos históricos ainda exigem auditoria de licença e hardware.

## Interface e avaliação própria
Dossiês mostram resultados por métrica com direção, fonte, escopo e tipo de evidência. A seção Colab e multimodal incluem metodologia e notebook de inspeção de malha. O notebook mede triângulos, vértices, bordas abertas, não-manifold, componentes, faces degeneradas, fechamento, orientação e, com malha de referência alinhada, CD, F-score e normal consistency. Costuras UV podem aparecer como bordas por índices duplicados. Não suporta PLY splat nem certifica impressão. Não mistura protocolo próprio com os papers. Não executado nesta revisão; usa CPU, métricas exportáveis JSON.

## Limitações
A etapa concentrou-se em 3D; não houve expansão de benchmarks de outras modalidades. Não houve inferência ou validação visual em Colab, nem teste real de notebook. Tutoriais avançados são guias documentados sem notebook dedicado. As notas são dependentes de protocolo, variante e fonte; não inferir tempo T4 de H100 nem qualidade absoluta. Estudo Plant Methods foi identificado para futura inclusão das tabelas completas, mas não incorporado parcialmente como ranking. Ainda faltam benchmarks de rigging, UV/topologia, materiais PBR, fidelidade para CAD e impressão, e testes de GPU real. CI valida estrutura, não CUDA. 
