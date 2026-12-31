# Gemini Helium — auditoria de lançamento (18/12/2026)

## Identificação e disponibilidade
- Nome comercial Gemini Helium (não Gemini 4 Hellium), ID `gemini-helium`, GA 18/12. Sucessor do Gemini 4 Hydrogen, cujo histórico e registro permanecem preservados.
- [Anúncio](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/), [changelog](https://aistudio.google.com/docs/changelog#12-18-2026), [guia de migração](https://aistudio.google.com/docs/whats-new-gemini-helium), [catálogo](https://aistudio.google.com/docs/models), [thinking](https://aistudio.google.com/docs/thinking).
- API Free/Paid, AI Studio e Antigravity; Gemini app Free via seleção automática; AI Mode Search Pro/Ultra; Workspace e empresas elegíveis em rollout. Sem confirmação de acesso por conta ou quota individual.
- Consultas públicas [Go](https://opencode.ai/console/go) e [Console](https://opencode.ai/console/models) não mostraram Helium. Não atribuir a ele oferta Argon/Hydrogen.
- Proprietário; parâmetros, arquitetura detalhada, cutoff e quantização do servidor não confirmados. Sem execução local/Colab dos pesos.

## API
1.048.576 tokens unificados (entrada, pensamento, saída); 65.536 por chamada síncrona; long decode até 1.048.576 dentro da janela compartilhada, via background/continuação. Entrada de texto, imagem, áudio, vídeo e documentos PDF/Office/OpenDocument; saída texto. Minimal (near-off, não None), Low, Medium, High padrão, XHigh. Interactions e generateContent. Vídeo auto em SDK suportado síncrono; background usa static salvo auto explícito. PDF page_image 288 DPI padrão; page_text opcional, cobrado. Thinking integra saída.

| Tarifa USD/1M | Entrada | Cache read | Saída |
|---|---:|---:|---:|
| Standard | 1,50 | 0,075 | 7,50 |
| Batch | 0,75 | 0,0375 | 3,75 |
| Flex | 0,75 | 0,0375 | 3,75 |
| Priority | 2,70 | 0,135 | 13,50 |

[Preços](https://aistudio.google.com/docs/pricing#gemini-helium): cache implícito; Free com limites, Standard/Priority constam na coluna Free; Batch/Flex não disponíveis nela. Grounding Search/Maps: franquia compartilhada de 5.000 consultas/mês, US$14/1.000 depois, condições e limites por ferramenta. Dados Free podem ser usados para melhorar produtos; Paid não conforme termos. Mudança anunciada de cache write em 12/01/2027 (1,25x input, TTL padrão mínimo 5 min) deve ser revisada antes de aplicar ao cálculo; não aplicada antecipadamente.

## Benchmarks e proveniência
27 observações complementares e nove coortes de lançamento. AA v5.1: Helium XHigh 55 vs Hydrogen XHigh 50, citado pelo Google, não importação direta de AA. High ~50 inferido da afirmação do Google de equivalência no modo padrão; Minimal 21, Low 25 e custo XHigh $3,80 relatados em [discussão comunitária](https://www.reddit.com/r/GeminiAI/comments/1yo0r2e/the_aa_bench_has_been_updated/), provisórios, não incluídos em ranking. AA [resumo público](https://artificialanalysis.ai/models) confirma 0,8 min/tarefa Minimal. Medium sem nota verificada. Página individual AA não recuperada nesta coleta.

| Avaliação (Google relata) | Helium | Hydrogen |
|---|---:|---:|
| WebDev Arena Elo | 1755 | 1699 |
| Agent Arena Elo XHigh | 1284 | 1265 |
| SWE-sweep mini-SWE XHigh | 9,1 | 5,3 |
| SWE-sweep Antigravity CLI XHigh | 18,9 | 13,5 |
| TrustyWebBench v1.8 interno | 7,5 | 1,5 |
| HLE-Diamond XHigh | 64,7 | 58,8 |
| Agents' Last Exam | 74,3 | 67,3 |
| GraphWalks 256K–1M | 86,8 | 58,5 |

Unidades em % exceto Elo. AutomationBench Zapier v1.5 52%; AA-Briefcase 1753 Elo XHigh. Harness, esforço e fonte registrados sem inventar equivalências. Agent Arena mediana US$1,25, redução tempo 43% e custo 17% vs Hydrogen. Não confundir AutomationBench Zapier com implementação AA.

## Mudança AA v5.1
[Changelog](https://artificialanalysis.ai/changelog) e [metodologia](https://artificialanalysis.ai/methodology/intelligence-benchmarking) em 18/12: FrontierPhysics substitui CritPt Hard (10%), AutomationBench-AA v1.5 (100 tarefas, 3 runs) e GDP.pdf v1.1. Índice anterior preservado como snapshot 5.0.2; nova coorte separada em Inteligência Geral. Não recalcular o ranking inteiro usando pontuações parciais. Migração integral pendente.

## 3D / Blender
Google demonstra SolidCraft CAD, geração de ornamentos STL, arenas WebGL e análise 3D de vídeo. Brasswork Bastion 36,1% menos tempo e 56,7% menos tokens de entrada vs Hydrogen; Parking Bench 15,9% menos tempo e 30,2% menos tokens totais, cinco puzzles. São demos, não avaliação controlada Blender, nem geração nativa de malhas. Sem nota confirmada para Helium em BlenderArena, BlenderBench MCP ou benchmark de quantização. Não herdar notas do Hydrogen ou checkpoint Arena anônimo. Para Colab, usar API e Blender local/remoto para executar scripts em sandbox; nenhum teste próprio executado.

## Validação
Testes de regressão para cadastro, tarifas, vigência, modalidades de raciocínio e separação de versões de índice; consultar CI da PR. Nenhuma chamada paga, conta autenticada, renderização Blender, verificação visual de navegador ou avaliação própria realizada.