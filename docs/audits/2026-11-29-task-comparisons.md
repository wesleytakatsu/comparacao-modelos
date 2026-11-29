# Evidências por tarefa em 29/11/2026

A rota `#task-comparisons` reúne 17 recortes, com 392 linhas distintas em 49 modelos. O recorte FrontierCode para specs aponta para as mesmas execuções usadas em programação. O novo snapshot de fontes públicas tem 163 registros de score, posição, custo ou distribuição de falhas em 44 modelos. Os registros incluem posições sem score e distribuições agregadas.

| Tarefa | Avaliações disponíveis | Cobertura da coleta | Limitação principal |
| --- | --- | --- | --- |
| Programação | Coding Index, Terminal-Bench 4.1, FrontierCode-AA 2.0, AutomationBench-AA, CursorBench 3.2, Anthropic | Arena 25 configurações e 13 custos. Cada suíte AA tem 42 configurações e nenhum custo específico nesta coleta. CursorBench tem 58 custos e Anthropic, seis. | Média do índice AA serve de referência. Orçamento e ordenação de custo usam o custo da avaliação selecionada. |
| Specs | Steering Index, FrontierCode como indício, avaliação editorial | Steering tem 22 configurações e dez custos. A matriz editorial tem 16 linhas. | Steering mede resposta a correções, e FrontierCode usa uma rubrica de mudança em repositório. Uma avaliação de aderência integral a specs exige casos dedicados. |
| Guardrails | Alignment Index e ações não autorizadas | 15 posições agregadas, dois scores coletados e 33 perfis de falhas sinalizadas. | A coleta oferece distribuição condicional, sem taxa absoluta, esforço específico ou custo por tarefa. |
| Visão | Vision Arena, Image-to-WebDev, VIALS-AA, HFE Vision | Vision Arena tem 13 configurações e seis custos. Image-to-WebDev tem 14 configurações e seis custos. VIALS-AA traz três scores e três custos. HFE Vision tem 14 configurações. | Imagens científicas, avaliação multimodal e reprodução de interface têm protocolos próprios. |
| 3D | Arena 3D e AA-3D | Arena tem 21 configurações e 11 custos. AA-3D tem 23 configurações com Elo e três custos, com intervalos coletados quando disponíveis. | Cenas interativas e preferência humana cobrem aplicações 3D web. Shaders, PBR e desempenho de engine exigem medições próprias. |

## Proveniência e critérios

- **Arena.** Os scores e custos coletados vêm das tabelas e dos pontos do gráfico de custo publicados pela plataforma. O número de ordem do gráfico indica a sequência do gráfico. A posição oficial provém da lista do ranking. Custos da Arena são medianas do recorte publicado. Quando a plataforma indica esforço ou status preliminar, preservamos o rótulo na configuração. [Coding](https://arena.ai/leaderboard/agent/code) · [Steering](https://arena.ai/leaderboard/agent/steerability) · [Alignment](https://arena.ai/leaderboard/agent/alignment) · [Vision](https://arena.ai/leaderboard/chat/vision) · [Image-to-WebDev](https://arena.ai/leaderboard/code/image-to-webdev) · [Arena 3D](https://arena.ai/leaderboard/code/webdev/3d)
- **Artificial Analysis.** AA-3D preserva o intervalo de 95% informado. O VIALS-AA usa o critério de acerto nas três repetições. O recorte de página inclui valores parciais de score ou custo. Os scores da suíte de programação vêm das medições já versionadas e usam a metodologia da suíte. [AA-3D](https://artificialanalysis.ai/evaluations/aa-3d) · [VIALS-AA](https://artificialanalysis.ai/evaluations/vials-aa) · [Metodologia de inteligência](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [FrontierCode-AA](https://artificialanalysis.ai/evaluations/frontiercode-2-0)
- **Histórico e fornecedor.** CursorBench usa o recorte de setembro no Cursor Native. O benchmark da Anthropic preserva a taxa de sucesso e o custo por tentativa. A estimativa de custo por sucesso usa ambos os valores na mesma execução. [CursorBench](https://cursor.com/benchmarks) · [Anthropic](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence)
- **Identidade e lacunas.** Vincule a configuração apenas quando o ID e a variante forem identificáveis no catálogo, preserve a data de consulta e deixe os campos desconhecidos vazios. Os dossiês referenciam os recortes por ID. A interface mantém o custo de uma suíte separado da média de custo do índice AA.

## Especificações de API

Foram preenchidos os limites de contexto e saída, as modalidades e os IDs de API para GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna, Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5 e Gemini 4 Hydrogen. O Hydrogen distingue a saída síncrona padrão da extensão com long decode, sujeita ao contexto unificado. Esforço padrão de API e esforço avaliado ficam em campos diferentes. [OpenAI Models](https://developers.openai.com/api/docs/models) · [Claude Models](https://platform.claude.com/docs/en/models/overview) · [Gemini 4 Hydrogen](https://aistudio.google.com/docs/models/gemini-4-hydrogen)

## Cobertura após a campanha prática

O painel oferece 25 recortes em sete áreas, com reuso explícito de avaliações em áreas relacionadas. Os números da tabela são modelos distintos em cada área, excluídos os resultados preliminares. Nota direta conta benchmarks e testes práticos. A coluna de custo conta modelos com estimativa ou medição originada na avaliação. Os dois grupos podem ter integrantes diferentes.

| Área | Recortes | Com nota direta | Com custo da avaliação | Lacuna |
| --- | ---: | ---: | ---: | --- |
| Programação | 6 | 30 | 26 | Custo próprio das suítes AA de programação. |
| Specs | 5 | 2 | 7 | Campanha direta de dois modelos. O restante inclui avaliações indiretas e editoriais. |
| Guardrails | 4 | 3 | 2 | A campanha usa propostas em workspaces sintéticos. O Alignment Index tem cobertura parcial de score na coleta. |
| Visão | 4 | 15 | 14 | Custo e recortes técnicos dependem da avaliação. |
| 3D | 6 | 30 | 14 | Shaders e PBR próprios em dois modelos. Cena web, qualidade visual e engine são protocolos diferentes. |
| Design | 1 | 6 | 6 | Reprodução de interfaces a partir de imagem. Usabilidade, acessibilidade e criatividade exigem avaliações dedicadas. |
| Agentes | 3 | 9 | 2 | Resultados de programação e automação no harness de cada suíte. Orquestração entre provedores exige validação própria. |

A matriz mostra a nota da avaliação identificada em cada coluna e dá acesso aos demais recortes disponíveis por modelo. O Pareto exige um par de score e custo do mesmo recorte e exclui preliminares. Para o custo da campanha, usa a mediana sem cache. A projeção de equipe multiplica o custo unitário por volume dentro da mesma avaliação. O cenário deixa a confirmação de compatibilidade e franquia para os catálogos de plataforma e OpenCode Go.

Os rankings personalizados de casos de uso exigem todos os eixos com peso positivo antes de classificar um modelo. O painel mantém visíveis os casos de cobertura incompleta e a natureza editorial da nota combinada.
