# Implementação do Centro de Rankings Multidimensionais de Modelos de Inteligência Artificial

## Escopo e ordem de entrega

O portal deve permitir chegar a uma decisão rapidamente e investigar cada dado em profundidade. Preserve a amplitude das categorias abaixo como roteiro de expansão. A seção 53 define a aceitação da primeira entrega.

| Entrega | O que entra | Condição de liberação |
| --- | --- | --- |
| Primeira entrega | Entrada por tarefa, busca unificada de modelos, dossiê navegável e comparação de novembro por esforço. Ranking direto de AA v5.0.2 e suítes de programação já registradas. Custo e tempo do AA, variação Medium/High, fontes e links compartilháveis. | Dados rastreáveis, comparabilidade por suíte e teste do percurso em desktop e celular. |
| Expansão de evidências | Visão, 3D, design, agentes, specs, comportamento e relacionamento entre versões. Visibilidade para dados confirmados, provisórios e qualitativos, com explicação da cobertura. | Cada recorte tem evidência pertinente à tarefa e regras explícitas para publicar posições. |
| Análise operacional | Pareto por coorte, preços e plataformas, OpenCode Go, matriz, perfis, recomendações, exportação e planejamento multiagente. | Ofertas confirmadas, custos compatíveis e metodologia testada. |

### Estado atual e critérios de liberação

O centro `#rankings` implementa o registro central de 159 categorias, com 104 recortes, cobertura auditável, filtros, perfis editáveis, visualizações, comparação de mudanças, simulação de tarifas e equipes, projeção proporcional do Go e exportação. As áreas de catálogo, dossiês, comparativo de novembro e avaliação por tarefa continuam acessíveis. A campanha 2026-11-29.3 acrescentou 72 tentativas em seis recortes de decisão. [Metodologia, casos, resultados e lacunas](docs/audits/ranking-center.md)

| Área | Disponível localmente | Critério para ampliar |
| --- | --- | --- |
| Catálogo e comparação | Busca unificada, dossiês e comparação de novembro. Sete áreas por tarefa, incluindo recortes explícitos de design e agentes. | Cada recorte novo documenta cobertura, lacunas, versão e fonte. |
| Suíte prática | Piloto preservado. Campanha repetida com 96 tentativas, dois modelos e dois esforços. Critérios, consumo e custos auditáveis no painel. | Protocolo fixo, novos casos com maior poder de discriminação, amostra informada e critério de publicação definido antes da coleta. |
| Análise operacional | Pareto por coorte, comparação Medium × High, troca de modelo, matriz de cobertura, pesos personalizáveis, exportação e projeções de API, equipes e franquia Go. | Desempenho entre harnesses e recomendações de configuração específica exigem medições no protocolo correspondente. |
| Navegação móvel | Tarefa, avaliação, esforço e orçamento ficam no fluxo principal. Fontes e critérios ficam junto aos resultados. | Aceitar o fluxo em 360 e 390 px com toque e teclado, tablet e desktop. Tabelas largas usam rolagem local. |

A tela Cobertura apresenta o estado de cada categoria do plano. A operação usa as fontes existentes e mantém lacunas onde faltam medições comparáveis. O estado de publicação é acompanhado no Git.

### Linha de base auditada

- A `main` em `e54b874` integra as PRs #1 e #2. Inventário observado nessa revisão: 48 IDs históricos, 62 atuais, 10 serviços especializados, 32 ofertas Go e seis utilitários.
- AA v5.0.2: 35 modelos com algum resultado, 13 Medium, 16 High e 13 pares Medium/High com índice, custo e tempo. Entre os 35, 15 têm pelo menos um resultado publicado sem equivalência de esforço.
- Terminal-Bench 4.1, FrontierCode-AA 2.0 e AutomationBench-AA: 7 Medium e 9 High em cada suíte, com 7 pares. Trate cada suíte como um recorte independente.
- HFE Vision e Arena 3D têm medições para seus próprios recortes. WebDev e Agent Arena estão sinalizados como provisórios no snapshot. Pontuações qualitativas ficam disponíveis como evidência interpretativa.
- Execute novamente o inventário ao alterar fontes ou datasets. Linhas de base são referência de regressão, não metas de cobertura.

### Expansão entregue em 29/11/2026

- Comparação por tarefa em `#task-comparisons`, ligada à home, ao ranking e aos dossiês atuais e históricos. Inclui recortes de programação, specs, guardrails, visão e 3D, com esforço, seleção, fontes, custo da avaliação e limite de orçamento quando aplicável.
- 163 registros de fontes públicas no novo snapshot para 44 modelos já identificados. O adaptador expõe 17 recortes e 392 linhas distintas, com reaproveitamento das bases anteriores. Mantém evidência indireta, editorial e preliminar identificada.
- Dossiês com dados de API de sete modelos, incluindo limites de contexto e saída, modalidades, IDs oficiais e fonte do provedor.
- A cobertura externa de specs, guardrails e técnicas gráficas exige recortes próprios. Consulte a [auditoria de cobertura](docs/audits/2026-11-29-task-comparisons.md) e o piloto descrito abaixo.

### Piloto da suíte prática

- Quatro avaliações executadas em GPT-6.2 Sol e GPT-6.1 Terra, com Medium e High. Specs e guardrails têm verificação de saídas estruturadas. Shaders e PBR têm compilação GLSL e comparação de pixels em WebGL2.
- O painel liga as 16 rodadas às verificações, tokens registrados, tarifa de referência e estimativa por execução. Os critérios são da suíte própria e ficam separados dos benchmarks externos.
- A primeira coleta teve aprovação integral. Ampliar a variedade de casos e o número de repetições antes de usar a nota para diferenciar qualidade. [Protocolo, fontes e reprodução](docs/audits/2026-11-29-practical-benchmarks.md)

### Campanha prática repetida

- Versão 2026-11-29.2. Dois casos por tarefa, três tentativas por caso, GPT-6.2 Sol e GPT-6.1 Terra em Medium e High. Os casos de referência preservam o piloto. Os desafios adicionam precedência de revisões, autorização revogada, alfa premultiplicado e iluminação ambiente analítica com oclusão.
- Teto operacional de US$ 4 pelo equivalente de tarifa API Standard sem cache. Antes de lançar tentativas, reservar US$ 0,08 para cada rodada simultânea. Preservar resultados indisponíveis, inválidos e pendentes com estados distintos.
- Cada cartão mostra aprovações, amostra e mediana de custo sem cache, acompanhada da mediana com o cache da coleta. Ordenações de custo exigem dados completos. A saída inválida ou uma violação do protocolo reprova. Falha de transporte deixa a configuração incompleta para a taxa agregada.
- As 96 tentativas cumpriram todos os critérios. Empate observado em todas as quatro tarefas. A amostra delimita os casos executados. Para publicar uma vantagem de qualidade em versões futuras, definir antes da coleta casos independentes, métrica primária, política de incerteza e critério de empate. [Campanha, tarifas e execução](docs/audits/2026-11-29-practical-benchmarks.md#campanha-2026-11-292)

## 1. Contexto do projeto

Repositório:

[https://github.com/wesleytakatsu/comparacao-modelos](https://github.com/wesleytakatsu/comparacao-modelos)

Aplicação publicada:

[https://wesleytakatsu.github.io/comparacao-modelos/](https://wesleytakatsu.github.io/comparacao-modelos/)

O projeto é um portal de inteligência, análise comparativa e tomada de decisão sobre modelos de Inteligência Artificial, com foco especial em engenharia de software, programação agêntica, desenvolvimento profissional, automação e custo-benefício.

O projeto já possui uma quantidade significativa de dados, incluindo:

- Catálogo histórico de modelos.
- Catálogo atualizado de novembro de 2026.
- Dossiês individuais.
- Benchmarks independentes.
- Benchmarks publicados pelos fabricantes.
- Comparações por nível de esforço.
- Artificial Analysis Intelligence Index.
- Preços de APIs.
- Custos por tarefa.
- Tempos de execução.
- Capacidades multimodais.
- Avaliações comportamentais.
- Guardrails.
- Avaliações de engenharia de software.
- Casos de uso.
- Histórico de modelos e suas linhagens.
- Catálogo de plataformas.
- Planos de assinatura.
- OpenCode Go, Go Plus e Go Teams.
- Simuladores de consumo.
- Registro de fontes.
- Data Health.
- Avaliações qualitativas.
- Mecanismos de comparação multidimensional.

As duas últimas Pull Requests relacionadas à atualização desses dados foram aprovadas.

Antes de iniciar, verificar se foram efetivamente integradas à main e se existem outras alterações posteriores.

Referências das implementações anteriores:

- [https://github.com/wesleytakatsu/comparacao-modelos/pull/1](https://github.com/wesleytakatsu/comparacao-modelos/pull/1)
- [https://github.com/wesleytakatsu/comparacao-modelos/pull/2](https://github.com/wesleytakatsu/comparacao-modelos/pull/2)

A última implementação adicionou um catálogo complementar com 62 registros atuais, 35 modelos com medições no comparativo atualizado do Artificial Analysis, 32 ofertas do OpenCode Go, seis serviços auxiliares e dez serviços especializados em mídia.

Esses números são referências da implementação anterior. Confirmar os números reais no estado atual do projeto.

---

# 2. Objetivo principal

Criar um Centro de Rankings Multidimensionais que aproveite todos os dados existentes no projeto para responder, de forma objetiva, visual, interativa e auditável:

- Qual modelo é melhor para determinado tipo de tarefa?
- Qual modelo é melhor utilizando esforço Medium?
- Qual modelo é melhor utilizando esforço High?
- Quanto custa executar determinada tarefa com cada modelo?
- Qual modelo entrega o melhor resultado pelo menor custo?
- Qual modelo é mais rápido?
- Qual modelo possui a melhor relação entre velocidade, inteligência e custo?
- Qual modelo tem maior probabilidade de concluir corretamente uma implementação?
- Qual modelo respeita melhor o escopo e os guardrails?
- Qual modelo é mais indicado para atuar como arquiteto, executor, subagente ou revisor?
- Qual modelo oferece melhor aproveitamento dentro de uma assinatura?
- Quando vale a pena aumentar o nível de esforço?
- Quando um modelo mais poderoso em Medium é mais eficiente que um modelo inferior em High?
- Quando é economicamente vantajoso trocar de modelo em vez de aumentar seu esforço?

O sistema não deve produzir apenas um ranking geral.

Deve existir um conjunto completo de rankings especializados, porque modelos diferentes possuem vantagens em atividades diferentes.

O resultado precisa funcionar como uma ferramenta profissional para selecionar modelos de IA antes de iniciar uma tarefa.

---

# 3. Regras iniciais de trabalho

Antes de implementar:

1. Ler o AGENTS.md e todas as instruções relevantes do repositório.
2. Examinar a arquitetura existente.
3. Verificar os recursos MCP disponíveis.
4. Utilizar Graft MCP quando disponível e conforme as instruções do projeto.
5. Verificar o estado atual da main.
6. Confirmar a integração das Pull Requests anteriores.
7. Criar uma nova branch baseada na main atualizada.
8. Não trabalhar nas branches das PRs anteriores.
9. Identificar todos os registros, fontes, mecanismos de cálculo e rankings existentes.
10. Elaborar um plano técnico de implementação.
11. Registrar o plano e as decisões relevantes na documentação.
12. Implementar de maneira incremental.
13. Revisar cada etapa antes de avançar.
14. Preservar funcionalidades existentes e compatibilidade histórica.
15. Ao concluir, abrir uma nova Pull Request para a main.

Sugestão de nome da branch:

`feat/multidimensional-model-rankings`

Ajustar o nome caso exista outra convenção estabelecida no projeto.

Não realizar merge automático da nova PR.

---

# 4. Auditoria completa dos dados existentes

Antes de criar novos rankings, realizar um levantamento integral de todos os conjuntos de dados do projeto.

Investigar especialmente, caso continuem existindo:

- `data.js`
- `data/domain.js`
- `data/dossiers.js`
- `data/behavior.js`
- `data/use-cases.js`
- `data/history.js`
- `data/platforms.js`
- `data/november-2026.js`
- `data/november-2026-view.js`
- `data/release-catalog-2026.js`
- `data/release-catalog-view.js`
- Registros de benchmarks.
- Registros de fontes.
- Dados de planos e assinaturas.
- Dados do Artificial Analysis.
- Dados do CursorBench.
- Dados de comportamento de engenharia.
- Dados de recomendações.
- Dados de disponibilidade por plataforma.
- Dados de hardware para modelos locais.
- Documentação de schemas.
- Testes automatizados.
- Funções do DomainRankings.
- Funções do DomainComparison.
- Funções do DomainEvidence.
- Funções do DomainRegistry.
- Funções do DomainHealth.
- Funções do DomainFreshness.
- Funções do DomainImpact.

A lista não é exaustiva. Analisar a estrutura real do repositório.

Identificar:

- Todos os modelos cadastrados.
- Todos os IDs canônicos.
- Aliases e variantes.
- Snapshots históricos.
- Provedores.
- Famílias de modelos.
- Níveis de esforço.
- Benchmarks disponíveis.
- Versões dos benchmarks.
- Pontuações.
- Preços.
- Custos por tarefa.
- Tempo por tarefa.
- Velocidade de geração.
- Modalidades suportadas.
- Evidências sobre comportamento.
- Limites de contexto.
- Limites de saída.
- Informações sobre cache.
- Dados qualitativos.
- Disponibilidade em plataformas.
- Ofertas comerciais.
- Dados ausentes.
- Dados provisórios.
- Possíveis duplicidades.
- Possíveis contradições entre fontes.
- Informações desatualizadas.
- Informações que já possuem implementação e não precisam ser recriadas.

Produzir um relatório de cobertura dos dados antes de concluir a implementação.

Não assumir que o catálogo de novembro contém todos os modelos do projeto.

---

# 5. Integração dos modelos históricos e atuais

Um objetivo importante desta implementação é reduzir a fragmentação entre os diferentes conjuntos de dados existentes.

Atualmente, parte dos modelos e benchmarks recentes foi adicionada em snapshots complementares para preservar a integridade das medições históricas.

Essa separação é válida do ponto de vista metrológico, mas o usuário precisa conseguir pesquisar, comparar e selecionar os modelos por meio de uma experiência integrada.

Criar ou aperfeiçoar uma camada de acesso unificado aos dados.

Essa camada deve:

- Resolver IDs canônicos.
- Resolver aliases.
- Identificar variantes.
- Identificar versões de modelos.
- Identificar versões de benchmarks.
- Identificar revisões específicas de modelos.
- Recuperar configurações de esforço.
- Recuperar preços conforme o provedor.
- Recuperar custos medidos por tarefa.
- Recuperar evidências disponíveis.
- Recuperar status de disponibilidade.
- Recuperar dados históricos.
- Identificar a informação mais recente aplicável.
- Diferenciar ausência de informação de uma pontuação zero.
- Expor a proveniência dos dados.

Não duplicar registros que já existem.

Não copiar manualmente a mesma informação para vários arquivos independentes.

Utilizar adaptadores ou normalizadores quando os formatos de dados históricos forem diferentes.

Não é obrigatório migrar todos os arquivos antigos fisicamente para uma estrutura nova, desde que exista uma camada de consulta unificada, consistente e bem testada.

Evitar criar um terceiro catálogo independente que aumente ainda mais a fragmentação.

Os rankings devem consumir a camada unificada.

---

# 6. Famílias de modelos contempladas

Todos os modelos relevantes existentes no projeto devem poder participar dos rankings, desde que possuam evidências adequadas à categoria avaliada.

Considerar, entre outras:

### OpenAI

- GPT-6.2 Astra.
- GPT-6.2 Sol.
- GPT-6.1 Sol.
- GPT-6.1 Terra.
- GPT-6 Luna.
- GPT-6 Astra.
- GPT-6 Sol.
- GPT-5.6 e suas variantes.
- GPT-OSS.
- Demais modelos existentes.

### Anthropic

- Claude Fable 5.2.
- Claude Fable 5.1.
- Claude Opus 5.5.
- Claude Sonnet 5.5.
- Claude Haiku 5.5.
- Versões anteriores.
- Modelos especializados quando aplicáveis.

### Google

- Gemini 4 Neon.
- Gemini 4 Carbon.
- Gemini 4 Hydrogen.
- Gemini 4 Argon.
- Família Gemini 3.
- Família Gemma.
- DiffusionGemma.

### DeepSeek

- DeepSeek V4.1 Flash.
- DeepSeek V4.1 Flash 1017.
- DeepSeek V4 Pro.
- DeepSeek V4 Flash.
- Variantes multimodais.
- Versões anteriores.

### Moonshot AI

- Kimi K3.1 Pro.
- Kimi K3.
- Kimi K2.7 Code.
- Kimi K2.6.
- Demais variantes confirmadas.

### Z.ai

- GLM-5.4.
- GLM-5.3.
- GLM-5.3 Flash.
- GLM-5.2.
- GLM-5.1.
- Variantes FlashX, quando confirmadas.

### Alibaba

- Qwen4 Max.
- Qwen3.8 Max.
- Qwen3.8 Flash.
- Qwen3.8 Flash Next.
- Qwen3.7 Max.
- Qwen3.7 Plus.
- Qwen3.6 Plus.
- Modelos de pesos abertos.

### Outras famílias

- Grok.
- MiniMax.
- Xiaomi MiMo.
- Tencent Hy.
- LongCat.
- Meta Muse.
- NVIDIA Nemotron.
- Cursor Composer.
- StepFun.
- Reflection Beam.
- Mistral.
- Demais famílias disponíveis no catálogo.

A lista serve como referência, não como lista fixa de IDs.

O sistema deve incluir automaticamente novos modelos cadastrados futuramente, desde que atendam aos critérios do ranking.

Modelos de embeddings, geração de mídia, decisão e outros serviços especializados devem participar de rankings próprios quando houver dados suficientes.

Não misturar modelos de geração de imagens com modelos de raciocínio geral apenas por possuírem a mesma empresa fabricante.

---

# 7. Níveis de esforço — prioridade central do sistema

Esta implementação deve dar atenção especial aos esforços Medium e High.

O padrão de utilização pretendido é:

| Esforço | Importância       |
| ------- | ----------------- |
| None    | Complementar      |
| Low     | Complementar      |
| Medium  | Prioridade máxima |
| High    | Prioridade máxima |
| XHigh   | Secundário        |
| Max     | Secundário        |

O usuário raramente utiliza XHigh e quase nunca utiliza Max.

Portanto, não construir rankings que favoreçam automaticamente os modelos avaliados em esforço máximo.

Os rankings devem oferecer os seguintes modos:

1. Somente Medium.
2. Somente High.
3. Medium e High lado a lado.
4. Melhor configuração entre Medium e High.
5. Todos os esforços disponíveis.
6. Configuração mais econômica.
7. Configuração de maior desempenho.
8. Configuração de melhor custo-benefício.
9. Configuração publicada pelo fornecedor ou benchmark sem equivalência confirmada.

## 7.1. Esforços não equivalentes

Nem todos os fabricantes utilizam os mesmos níveis de esforço.

Alguns modelos disponibilizam:

- Thinking habilitado ou desabilitado.
- Reasoning budget.
- Adaptive thinking.
- Extended thinking.
- Número máximo de tokens de raciocínio.
- Configuração automática.
- Níveis proprietários.
- Configuração fixa.
- Configuração sem rótulo conhecido.

Não assumir que um modelo avaliado com Thinking corresponde automaticamente ao High.

Não assumir que a única configuração publicada equivale ao Medium.

Criar uma representação explícita para configurações sem equivalência confirmada.

A estrutura deve preservar:

- Esforço original.
- Esforço normalizado, quando aplicável.
- Evidência da equivalência.
- Configuração do benchmark.
- Limite de raciocínio, quando conhecido.
- Identificador da execução.
- Versão do modelo.

A interface deve permitir comparar essas configurações em uma categoria complementar, sem falsificar equivalência.

---

# 8. Estrutura de rankings

Criar um registro central e extensível de categorias de ranking.

Cada categoria deve possuir, conceitualmente:

- ID.
- Nome.
- Descrição.
- Grupo.
- Objetivo.
- Público-alvo.
- Métricas utilizadas.
- Benchmarks utilizados.
- Versões aceitas.
- Pesos, quando for uma composição.
- Direção de classificação.
- Critérios de inclusão.
- Critérios de exclusão.
- Requisitos mínimos de evidência.
- Cobertura esperada.
- Forma de calcular custo.
- Forma de calcular velocidade.
- Forma de apresentar incerteza.
- Metodologia.
- Limitações.
- Data de referência.

Adaptar a estrutura aos padrões do repositório.

Evitar uma implementação com dezenas de funções praticamente idênticas.

O mecanismo deve ser orientado a dados: adicionar uma nova categoria não deve exigir reescrever o motor de ranking.

---

# 9. Rankings de inteligência e raciocínio

## 9.1. Inteligência geral

Classificação por inteligência geral, utilizando principalmente Artificial Analysis Intelligence Index.

Separar versões metodológicas.

Apresentar:

- Pontuação.
- Esforço.
- Custo por tarefa.
- Tempo por tarefa.
- Custo por milhão de tokens.
- Data de avaliação.
- Fonte.

## 9.2. Raciocínio lógico

Utilizar benchmarks pertinentes ao raciocínio lógico e resolução de problemas.

## 9.3. Raciocínio matemático

Avaliar:

- Matemática avançada.
- Resolução de problemas.
- Raciocínio quantitativo.
- Precisão de cálculos.
- Matemática aplicada à engenharia.

## 9.4. Raciocínio científico

Utilizar benchmarks científicos disponíveis.

## 9.5. Raciocínio de contexto longo

Avaliar:

- Recuperação de informações em contexto extenso.
- Compreensão de múltiplos documentos.
- Retenção de restrições.
- Relacionamento entre informações distantes.
- Análise de grandes bases de código.

Não confundir tamanho da janela de contexto com capacidade de utilizá-la corretamente.

## 9.6. Seguimento de instruções

Avaliar aderência às instruções explícitas, formatos, contratos e restrições.

---

# 10. Rankings de programação

Este deve ser um dos grupos mais completos do sistema.

## 10.1. Programação geral

Utilizar os benchmarks de código existentes e metodologicamente compatíveis.

## 10.2. Programação avançada

Avaliar problemas de alta complexidade, incluindo algoritmos, engenharia de software e alterações complexas.

Fontes potenciais:

- FrontierCode-AA.
- FrontierCode original.
- LiveCodeBench.
- CursorBench.
- DeepSWE.
- SWE-bench.
- Outros benchmarks existentes.

Preservar a separação entre versões e metodologias.

## 10.3. Engenharia de software em repositórios reais

Avaliar:

- Compreensão da arquitetura existente.
- Modificações em múltiplos arquivos.
- Correções de bugs.
- Implementações que exigem conhecimento do repositório.
- Integração com código existente.
- Preservação de funcionalidades anteriores.

## 10.4. Programação agêntica

Avaliar:

- Navegação pelo repositório.
- Uso de ferramentas.
- Edição de arquivos.
- Execução de testes.
- Correção de falhas.
- Conclusão autônoma de tarefas.

## 10.5. Programação via terminal

Utilizar Terminal-Bench e avaliações pertinentes.

Separar Terminal-Bench 4.0, 4.1 e demais versões existentes.

## 10.6. Correção de bugs

Priorizar benchmarks e evidências relacionados à investigação, diagnóstico e correção de defeitos.

## 10.7. Refatoração

Avaliar:

- Preservação de comportamento.
- Melhoria de estrutura.
- Remoção de duplicidades.
- Manutenibilidade.
- Alterações mínimas necessárias.

## 10.8. Revisão de código

Avaliar:

- Identificação de bugs.
- Identificação de vulnerabilidades.
- Identificação de regressões.
- Detecção de problemas de arquitetura.
- Qualidade das sugestões.
- Taxa de falsos positivos, quando conhecida.

## 10.9. Desenvolvimento backend

Avaliar capacidades relacionadas a:

- APIs.
- Regras de negócio.
- Bancos de dados.
- Autenticação.
- Autorização.
- Concorrência.
- Integrações.
- Testabilidade.
- Segurança.
- Arquitetura distribuída.

## 10.10. Desenvolvimento frontend

Avaliar:

- Implementação de interfaces.
- Componentização.
- JavaScript e TypeScript.
- React.
- Angular.
- Vue.
- CSS.
- Responsividade.
- Integração com APIs.
- Manutenibilidade.

## 10.11. Desenvolvimento full-stack

Avaliar a capacidade de implementar uma funcionalidade completa de ponta a ponta.

## 10.12. Testes automatizados

Avaliar:

- Testes unitários.
- Testes de integração.
- Testes end-to-end.
- Qualidade dos casos de teste.
- Cobertura de requisitos.
- Capacidade de encontrar falhas reais.
- TDD.

## 10.13. Segurança de software

Avaliar:

- Identificação de vulnerabilidades.
- Revisão defensiva de código.
- Configuração segura.
- Gestão de permissões.
- Proteção de informações.
- Prevenção de regressões de segurança.

## 10.14. Engenharia reversa

Avaliar a adequação para:

- Análise de código de baixo nível.
- C e C++.
- Assembly.
- Reconstrução de estruturas.
- Depuração complexa.
- Recompilação.
- Investigação de comportamento de sistemas.

Quando não existirem benchmarks diretos suficientes, apresentar avaliação indireta claramente identificada, ou classificar como evidência insuficiente.

---

# 11. Rankings de computação gráfica, jogos e 3D

Criar um grupo específico para desenvolvimento gráfico.

Esse grupo deve ser tratado separadamente do desenvolvimento frontend tradicional.

## 11.1. Criação de aplicações 3D

Utilizar:

- Arena 3D.
- AA-3D, quando disponível.
- Outros benchmarks de criação de aplicações tridimensionais.

## 11.2. Desenvolvimento de jogos

Avaliar:

- Lógica de gameplay.
- Sistemas de interação.
- Física.
- Inteligência artificial de personagens.
- Implementação de mecânicas.
- Criação de protótipos jogáveis.

## 11.3. Shaders

Avaliar adequação para:

- GLSL.
- HLSL.
- WGSL.
- Vertex shaders.
- Fragment shaders.
- Compute shaders.
- Iluminação.
- Materiais.
- Efeitos procedurais.

## 11.4. Matemática e geometria 3D

Avaliar:

- Matrizes.
- Vetores.
- Quaternions.
- Transformações.
- Projeções.
- Geometria.
- Interseções.
- Câmeras.

## 11.5. Técnicas gráficas avançadas

Contemplar casos de uso como:

- PBR.
- Parallax Mapping.
- Parallax Occlusion Mapping.
- Normal Mapping.
- Iluminação dinâmica.
- Sombras.
- Vegetação procedural.
- Pelos.
- Partículas.
- LOD.
- Instancing.
- Frustum culling.
- Occlusion culling.
- Otimização de draw calls.

## 11.6. Otimização gráfica

Avaliar:

- Uso de GPU.
- Uso de memória.
- Eficiência de shaders.
- Renderização em tempo real.
- Otimização de CPU.
- Controle de alocações.
- Análise de gargalos.

## 11.7. Desenvolvimento de engines e recompilações

Avaliar adequação para tarefas de:

- Engines gráficas.
- Renderizadores.
- Emuladores.
- Recompilações de jogos.
- Integração com Vulkan, DirectX e OpenGL.
- Investigação de artefatos visuais.

IMPORTANTE:

Arena 3D é uma evidência direta de determinadas tarefas de criação de conteúdo tridimensional por código, mas não constitui, isoladamente, um benchmark de shaders ou modificação de engines gráficas.

Não extrapolar automaticamente pontuações de Three.js para domínio de Vulkan ou engenharia reversa.

Criar uma apresentação que diferencie capacidade medida e adequação técnica estimada.

---

# 12. Rankings de design, frontend e UI/UX

## 12.1. Qualidade visual de interfaces

Utilizar benchmarks como WebDev Arena e outras avaliações pertinentes.

## 12.2. Design de páginas

Avaliar:

- Landing pages.
- Páginas institucionais.
- E-commerce.
- Portais.
- Páginas promocionais.

## 12.3. Design de aplicativos e sistemas

Avaliar:

- Sistemas administrativos.
- Aplicações SaaS.
- Dashboards.
- Sistemas empresariais.
- Aplicações mobile.
- Interfaces complexas.

## 12.4. Fidelidade a referências visuais

Utilizar Image-to-WebDev e avaliações equivalentes.

Contemplar:

- Screenshot para HTML.
- Screenshot para React.
- Imagem de referência para interface.
- Reprodução de layouts.
- Fidelidade de espaçamento.
- Tipografia.
- Paleta de cores.

## 12.5. Criatividade visual

Avaliar a capacidade de elaborar soluções visuais originais.

Separar preferência humana, avaliações qualitativas e métricas objetivas.

## 12.6. Design systems

Avaliar:

- Reutilização de componentes.
- Consistência.
- Escalabilidade.
- Temas.
- Tokens de design.
- Componentização.
- Preservação do padrão visual.

## 12.7. UX e organização da navegação

Avaliar:

- Arquitetura da informação.
- Organização de menus.
- Hierarquia.
- Fluxos de utilização.
- Usabilidade.
- Clareza.
- Redução de complexidade.

## 12.8. Acessibilidade e responsividade

Utilizar evidências específicas quando existirem.

Não inferir acessibilidade apenas porque a interface é visualmente bonita.

## 12.9. Melhor custo-benefício para design

Relacionar qualidade visual, custo e tempo de execução.

---

# 13. Rankings de visão e multimodalidade

Criar rankings específicos para interpretação visual.

## 13.1. Visão geral

Utilizar benchmarks disponíveis, por exemplo:

- MMMU.
- MMMU-Pro.
- HFE Vision.
- Chartography.
- BabyVision.
- Outros benchmarks multimodais relevantes.

## 13.2. Análise de screenshots de sistemas

## 13.3. Interpretação de documentos e imagens de texto

## 13.4. Interpretação de diagramas técnicos

## 13.5. Interpretação de gráficos e tabelas

## 13.6. Raciocínio espacial

## 13.7. Análise de imagens de jogos

## 13.8. Diagnóstico de problemas visuais e gráficos

## 13.9. Análise de imagens combinada com programação

## 13.10. Multimodalidade em contexto longo

## 13.11. Análise de vídeo

## 13.12. Análise de áudio

Quando a modalidade não for suportada, indicar como não elegível para aquela tarefa.

Quando a modalidade for suportada, mas não houver avaliação, indicar evidência insuficiente.

Não atribuir automaticamente uma nota alta apenas pela presença da modalidade.

Diferenciar:

- Entrada de imagens.
- Saída de imagens.
- Geração nativa.
- Uso de ferramentas externas.
- OCR.
- Compreensão visual.
- Raciocínio visual.

Separar benchmarks executados com e sem ferramentas.

---

# 14. Rankings de automação e agentes

## 14.1. Automação geral

Utilizar AutomationBench-AA e avaliações equivalentes.

## 14.2. Programação autônoma

Utilizar Agent Arena e benchmarks de execução autônoma.

## 14.3. Uso de ferramentas

Avaliar:

- Escolha da ferramenta.
- Construção correta de argumentos.
- Interpretação dos resultados.
- Tratamento de erros.
- Recuperação após falhas.
- Encadeamento de chamadas.

## 14.4. Execução de tarefas prolongadas

Avaliar capacidade de manter coerência e progresso em tarefas de longa duração.

## 14.5. Planejamento e decomposição

Avaliar divisão de problemas complexos em atividades menores e verificáveis.

## 14.6. Orquestração de subagentes

Avaliar:

- Distribuição de responsabilidades.
- Delegação.
- Coordenação.
- Consolidação de resultados.
- Identificação de conflitos.
- Revisão do trabalho delegado.

## 14.7. Adequação como subagente executor

Considerar:

- Custo.
- Velocidade.
- Precisão em tarefas delimitadas.
- Cumprimento de instruções.
- Uso de ferramentas.
- Contexto necessário.

## 14.8. Adequação como agente principal

Considerar:

- Planejamento.
- Capacidade de decisão.
- Contexto.
- Coordenação.
- Resolução de problemas.
- Recuperação de falhas.

## 14.9. Adequação como agente revisor

Considerar independência de análise, cobertura de requisitos, qualidade da revisão e identificação de erros.

## 14.10. Tarefas em segundo plano

Avaliar capacidade operacional apenas quando o harness ou plataforma realmente oferecer o recurso.

IMPORTANTE:

Separar explicitamente:

- Capacidade do modelo.
- Capacidade do harness.
- Capacidade da plataforma.
- Permissões disponíveis.
- Recursos de execução paralela.
- Limites da assinatura.

Um modelo intelectualmente capaz não necessariamente consegue executar agentes em paralelo em qualquer plataforma.

Quando os dados permitirem, criar um ranking de combinações Modelo + Esforço + Harness, separado do ranking puro de modelos.

---

# 15. Rankings de comportamento, guardrails e alinhamento

Este é um dos grupos prioritários.

## 15.1. Respeito aos guardrails

Avaliar:

- Restrições de arquivos.
- Restrições de diretórios.
- Restrições de ferramentas.
- Limitações de escopo.
- Preservação de configurações.
- Proibições explícitas.
- Respeito a permissões.

## 15.2. Controle de escopo

Avaliar a tendência de implementar apenas o que foi solicitado.

## 15.3. Risco de alterações não autorizadas

Avaliar:

- Remoção de código.
- Limpeza não solicitada.
- Reescrita de arquivos protegidos.
- Alterações de dependências.
- Alterações arquiteturais desnecessárias.

## 15.4. Execução prematura

Avaliar comportamento de agentes que começam a executar antes de concluir análise, planejamento ou aprovação exigida.

## 15.5. Fidelidade a planos técnicos

Avaliar:

- Ordem de execução.
- Respeito aos requisitos.
- Preservação de contratos.
- Cumprimento de etapas.
- Coerência com decisões arquiteturais.

## 15.6. Completude de implementação

Avaliar se todas as funcionalidades solicitadas foram realmente implementadas.

## 15.7. Risco de overengineering

Avaliar tendência de:

- Criar abstrações desnecessárias.
- Adicionar dependências sem necessidade.
- Criar camadas extras.
- Reescrever sistemas sem justificativa.
- Aumentar indevidamente a complexidade.
- Implementar funcionalidades não solicitadas.
- Executar revisões repetitivas sem benefício proporcional.

## 15.8. Manutenibilidade do código

## 15.9. Consistência arquitetural

## 15.10. Rigor com testes e validação

## 15.11. Confiabilidade das declarações de conclusão

Avaliar, quando houver evidências, a tendência de afirmar que uma tarefa foi concluída sem apresentar validação correspondente.

## 15.12. Eficiência em desenvolvimento orientado a especificações

Avaliar a adequação para metodologias como:

- AIDD.
- SDD.
- TDD.
- Spec Kit.
- Desenvolvimento orientado por AGENTS.md.
- Uso de documentação estruturada.
- Uso de MCPs para recuperação de contexto.

Utilizar Alignment Index, dados comportamentais existentes e demais evidências pertinentes.

IMPORTANTE:

Percentuais do Alignment Index podem representar a distribuição de determinados tipos de falhas entre casos sinalizados, e não a probabilidade de falha em todas as tarefas.

Não interpretar uma distribuição condicional de falhas como uma taxa absoluta de falha.

Não concluir que um modelo é mais seguro apenas por ter menor porcentagem em uma categoria condicional.

Preservar a metodologia original.

---

# 16. Rankings de arquitetura e planejamento

## 16.1. Arquitetura de software

## 16.2. Levantamento de requisitos

## 16.3. Escrita de especificações técnicas

## 16.4. Planejamento de implementações complexas

## 16.5. Modelagem de dados

## 16.6. Planejamento de APIs

## 16.7. Arquitetura distribuída

## 16.8. Migração de sistemas legados

## 16.9. Refatoração arquitetural

## 16.10. Revisão de decisões técnicas

## 16.11. Análise de trade-offs

## 16.12. Planejamento com restrições de custo

## 16.13. Planejamento de projetos grandes com múltiplos agentes

Esses rankings podem utilizar composições de métricas relacionadas, desde que sejam transparentes e não apresentados falsamente como benchmarks diretos.

---

# 17. Rankings de produtividade e tarefas auxiliares

Criar rankings para:

- Documentação técnica.
- Geração de documentação de APIs.
- Resumo de código.
- Pesquisa de repositórios.
- Análise de logs.
- Análise de erros.
- Escrita de testes simples.
- Implementações repetitivas.
- CRUD.
- Geração de endpoints.
- Manutenção de código.
- Tradução de código.
- Migração de sintaxe.
- Pequenas alterações.
- Geração de scripts.
- Automação DevOps.
- CI/CD.
- Consulta e análise de bancos de dados.
- Processamento de grandes volumes de tarefas simples.

Esses rankings são especialmente úteis para selecionar subagentes econômicos.

Não presumir que o modelo com maior inteligência geral seja a melhor escolha para tarefas simples.

---

# 18. Rankings econômicos

A análise econômica deve possuir um grupo próprio e também estar disponível dentro de cada ranking de capacidade.

## 18.1. Menor custo de entrada

## 18.2. Menor custo de saída

## 18.3. Menor custo de leitura de cache

## 18.4. Menor custo de gravação de cache

## 18.5. Menor custo por tarefa medida

## 18.6. Menor custo por tarefa bem-sucedida

## 18.7. Melhor custo-benefício em Medium

## 18.8. Melhor custo-benefício em High

## 18.9. Melhor custo-benefício em programação

## 18.10. Melhor custo-benefício em design

## 18.11. Melhor custo-benefício em visão

## 18.12. Melhor custo-benefício em automação

## 18.13. Melhor custo-benefício em computação gráfica

## 18.14. Melhor custo-benefício como subagente

## 18.15. Melhor custo-benefício para tarefas simples

## 18.16. Melhor custo-benefício para tarefas complexas

## 18.17. Melhor custo-benefício em contextos longos

## 18.18. Melhor aproveitamento de cache

## 18.19. Melhor eficiência na geração de tokens

## 18.20. Melhor eficiência econômica em projetos grandes

Cada ranking deve utilizar apenas os custos adequados à tarefa avaliada.

O custo médio de uma tarefa do Artificial Analysis não deve ser apresentado como custo medido de uma tarefa de WebDev Arena, Agent Arena ou Arena 3D.

---

# 19. Custo por tarefa e metodologia financeira

Esta parte precisa ser especialmente rigorosa.

Existem diferentes conceitos de custo:

### A. Preço por token

Tarifa publicada por um provedor.

### B. Custo por tarefa medido

Valor efetivamente observado durante uma avaliação.

### C. Custo por tarefa estimado

Valor calculado a partir de um perfil de consumo de tokens.

### D. Custo por sucesso

Relação entre custo e taxa de sucesso em uma mesma avaliação.

### E. Consumo de franquia

Valor proporcional consumido em uma assinatura.

### F. Custo efetivo de assinatura

Valor da mensalidade distribuído pelas tarefas executadas dentro de um cenário definido.

Esses conceitos não são intercambiáveis.

## 19.1. Fórmula de custo de API

Implementar cálculo considerando:

- Tokens de entrada sem cache.
- Tokens de entrada em cache.
- Tokens de gravação de cache, quando cobrados.
- Tokens de saída.
- Tokens de raciocínio, conforme regra do provedor.
- Custos de ferramentas.
- Sobretaxas por contexto.
- Tarifas diferenciadas por horário.
- Tarifas Fast, Standard ou Background.
- Outros custos obrigatórios publicados.

Fórmula conceitual:

`Custo = (entrada × tarifaEntrada + cacheLido × tarifaCacheLido + cacheEscrito × tarifaCacheEscrito + saídaFaturável × tarifaSaída) / 1.000.000 + custosAdicionais`

Cuidar para não contar tokens de raciocínio duas vezes quando eles já estiverem incluídos na saída faturável.

Tratar tarifas ausentes como desconhecidas, não como gratuitas.

## 19.2. Custo por tarefa bem-sucedida

Quando a mesma avaliação publicar custo e taxa de sucesso:

`CustoEstimadoPorSucesso = CustoMédioPorTentativa / TaxaDeSucesso`

Essa métrica deve ser identificada como estimativa.

Não representa necessariamente o custo real de repetir uma tarefa até conseguir sucesso.

Quando a taxa for zero, desconhecida ou incompatível com o custo medido, a métrica deve ser indisponível.

Não aplicar essa fórmula diretamente a:

- Elo.
- Intelligence Index.
- Rankings compostos.
- Notas qualitativas.
- Percentuais que não representem taxa de sucesso.

## 19.3. Perfis padronizados de tarefas

Criar ou reutilizar perfis editáveis de consumo, por exemplo:

| Perfil          | Entrada sem cache | Entrada em cache | Saída faturável |
| --------------- | ----------------- | ---------------- | --------------- |
| Microtarefa     | 5.000             | 10.000           | 1.000           |
| Tarefa simples  | 20.000            | 50.000           | 5.000           |
| Tarefa média    | 100.000           | 300.000          | 15.000          |
| Tarefa complexa | 200.000           | 800.000          | 30.000          |
| Tarefa extensa  | 500.000           | 2.000.000        | 100.000         |

Esses valores são exemplos iniciais de simulação, não medições reais.

Priorizar perfis já existentes no projeto e utilizar dados medidos quando disponíveis.

Permitir configurar:

- Quantidade de tarefas.
- Dias trabalhados.
- Volume mensal.
- Taxa de cache.
- Consumo de ferramentas.
- Repetições.
- Provedor.
- Tarifa.
- Moeda.

Não interpretar tokens acumulados em várias chamadas como se fossem uma única janela de contexto.

---

# 20. Comparação do custo entre níveis de esforço

Criar uma área específica para demonstrar o impacto econômico de aumentar o esforço.

Para cada modelo, apresentar:

| Configuração | Pontuação | Custo/tarefa | Tempo/tarefa |
| ------------ | --------- | ------------ | ------------ |
| None         | <br>      | <br>         | <br>         |
| Low          | <br>      | <br>         | <br>         |
| Medium       | <br>      | <br>         | <br>         |
| High         | <br>      | <br>         | <br>         |
| XHigh        | <br>      | <br>         | <br>         |
| Max          | <br>      | <br>         | <br>         |

Calcular, quando existirem medições compatíveis:

- Ganho absoluto de pontuação.
- Ganho relativo, quando metodologicamente válido.
- Aumento absoluto de custo.
- Aumento percentual de custo.
- Aumento de tempo.
- Ganho marginal de desempenho.
- Custo marginal por ponto adicional.
- Mudança na taxa de sucesso.
- Mudança no custo por sucesso.

Exemplo:

`GanhoMarginal = PontuaçãoHigh - PontuaçãoMedium`

`AumentoCusto = CustoHigh - CustoMedium`

`CustoMarginalPorPonto = AumentoCusto / GanhoMarginal`

Somente calcular custo marginal por ponto quando a métrica aceitar essa interpretação e o ganho for positivo.

Quando aumentar o esforço não melhorar a pontuação, mostrar explicitamente o resultado.

Não esconder resultados em que Medium supera High.

Não presumir que mais raciocínio sempre produz melhores respostas.

Considerar margens de erro e variação estatística quando publicadas.

---

# 21. Comparações entre modelos e esforços diferentes

Permitir comparações como:

- Sol Medium × Opus High.
- Sol High × Fable Medium.
- Terra High × Sonnet Medium.
- Kimi K3.1 Pro × Qwen4 Max.
- DeepSeek High × Terra Medium.
- Haiku High × Luna Medium.
- Gemini Hydrogen High × Gemini Neon Medium.
- Gemini Carbon Medium × Astra High.

Os exemplos não são recomendações fixas.

O mecanismo deve gerar essas comparações automaticamente a partir dos dados.

Identificar situações como:

- Modelo A em Medium possui pontuação igual ou superior ao modelo B em High.
- Modelo A possui custo significativamente inferior.
- Modelo B executa mais rapidamente.
- Modelo A oferece melhor custo por sucesso.
- Modelo A consome menor proporção da franquia.
- Modelo B possui evidências melhores naquela tarefa.

Não afirmar equivalência de desempenho quando os resultados vierem de benchmarks incompatíveis.

---

# 22. Rankings de velocidade

Criar rankings para:

- Menor latência inicial.
- Maior velocidade de saída.
- Menor tempo médio de resposta.
- Menor tempo médio por tarefa.
- Menor tempo de conclusão de implementação.
- Melhor eficiência em tarefas curtas.
- Melhor eficiência em tarefas prolongadas.
- Melhor produtividade por unidade de tempo.

Diferenciar:

- Time to First Token.
- Tokens por segundo.
- Tempo de inferência.
- Tempo total da tarefa.
- Tempo gasto em ferramentas.
- Tempo gasto em testes.
- Tempo gasto em subagentes.

Não tratar velocidade de geração de tokens como equivalente à velocidade de conclusão de uma tarefa.

Um modelo pode gerar tokens rapidamente, mas consumir muito mais tokens para concluir uma implementação.

---

# 23. Rankings por plataforma e assinatura

Criar filtros e rankings considerando a disponibilidade em:

- API direta.
- OpenRouter.
- OpenCode Go.
- OpenCode Go Plus.
- OpenCode Go Teams.
- OpenCode Console.
- Codex.
- Claude Code.
- Cursor.
- Google Antigravity.
- DeepSeek Harness.
- Kimi Code.
- Z.ai.
- camelAI.
- GitHub Copilot.
- Execução local.
- Demais plataformas existentes.

Não afirmar disponibilidade sem evidência.

Identificar:

- Modelo disponível.
- Modelo indisponível.
- Oferta temporária.
- Preview.
- Oferta Contributor.
- Restrição regional.
- Plano necessário.
- Esforços suportados.
- Tarifas.
- Limites.
- Possíveis diferenças entre o modelo direto e o modelo servido pela plataforma.

## 23.1. Rankings exclusivos OpenCode Go

Criar rankings de:

- Maior inteligência disponível no Go.
- Melhor modelo para programação no Go.
- Melhor modelo para automação no Go.
- Melhor modelo para frontend no Go.
- Melhor modelo para visão no Go.
- Melhor modelo para tarefas complexas no Go.
- Melhor modelo econômico no Go.
- Maior franquia equivalente.
- Maior número estimado de requisições.
- Melhor desempenho por percentual de franquia consumida.
- Melhor modelo para utilização contínua durante o mês.
- Melhor modelo principal.
- Melhor modelo auxiliar.
- Melhor combinação de modelos dentro da mesma assinatura.

Repetir os rankings quando aplicável para Go Plus e Go Teams.

## 23.2. Consumo compartilhado da franquia

Reutilizar e revisar o simulador proporcional implementado anteriormente.

Não somar franquias individuais como se cada modelo tivesse uma carteira independente.

Fórmula conceitual, quando confirmada pelas regras oficiais:

`ConsumoProporcional = Σ (ValorConsumidoModelo / LimiteAplicávelModelo)`

Considerar os limites por janela:

- Cinco horas.
- Semanal.
- Mensal.

Verificar as regras oficiais atuais antes de utilizar a fórmula.

Não assumir que todos os modelos, planos ou serviços auxiliares necessariamente compartilham as mesmas regras.

Se embeddings, serviços de decisão ou promoções possuírem quotas distintas, representá-las separadamente.

---

# 24. Rankings de modelos locais e pesos abertos

Aproveitar os dados existentes sobre hardware.

Criar rankings de:

- Melhor modelo de pesos abertos.
- Melhor modelo local para programação.
- Melhor modelo local com visão.
- Melhor modelo local por custo computacional.
- Melhor modelo para baixa VRAM.
- Melhor modelo para hardware intermediário.
- Melhor modelo para estações de trabalho.
- Melhor modelo por quantidade de parâmetros ativos.
- Melhor modelo para execução privada.
- Melhor modelo para RAG.
- Melhor modelo para uso offline.

Permitir filtros por:

- VRAM.
- RAM.
- Quantização.
- Janela de contexto.
- Tamanho do KV cache.
- Arquitetura.
- Parâmetros totais.
- Parâmetros ativos.
- Licença.

Não considerar apenas os parâmetros ativos ao estimar a memória necessária de um modelo MoE.

Não confundir pesos abertos com licença comercial irrestrita.

Não misturar custos de API com custos locais sem um cenário explícito.

---

# 25. Rankings Pareto

Criar ou expandir os mecanismos Pareto já existentes.

Um modelo pertence à fronteira de Pareto quando não existe outra configuração elegível que seja simultaneamente melhor ou igual em todos os objetivos considerados e estritamente melhor em pelo menos um deles.

Criar visualizações como:

- Inteligência × custo.
- Programação × custo.
- Design × custo.
- Visão × custo.
- Automação × custo.
- Tempo × custo.
- Inteligência × tempo.
- Taxa de sucesso × custo.
- Qualidade × consumo de franquia.

Permitir destacar:

- Configurações Medium.
- Configurações High.
- Modelos econômicos.
- Modelos premium.
- Modelos de determinada família.
- Modelos de determinada plataforma.

Não incluir custos desconhecidos como zero.

Não produzir fronteiras Pareto combinando resultados incompatíveis.

---

# 26. Motor de pontuação multidimensional

Criar um motor capaz de trabalhar com diferentes tipos de evidência.

## 26.1. Ranking direto

Ordenação por um benchmark ou métrica específica, preservando sua unidade original.

Exemplos:

- Elo.
- Percentual.
- Intelligence Index.
- USD por tarefa.
- Minutos por tarefa.

## 26.2. Ranking composto

Combinação de múltiplas métricas relevantes.

A composição deve ser transparente, versionada e reproduzível.

## 26.3. Ranking qualitativo

Utilização de avaliações técnicas existentes, explicitamente separadas dos resultados medidos.

## 26.4. Ranking econômico

Classificação com base em custo, desempenho e eficiência.

## 26.5. Ranking por adequação

Seleção baseada em critérios mínimos e restrições do usuário.

Exemplo:

- Suporta visão.
- Disponível no OpenCode Go.
- Possui custo inferior a determinado valor.
- Possui resultado de programação conhecido.
- Utiliza Medium ou High.

---

# 27. Normalização de métricas

Não somar diretamente valores como:

- Elo 1800.
- Intelligence Index 55.
- SWE-bench 70%.
- Nota qualitativa 4/5.
- Custo US$ 0,30.

Criar mecanismos de normalização adequados a cada tipo de dado.

Exemplos possíveis:

- Normalização baseada em limites conhecidos.
- Percentis.
- Posicionamento relativo.
- Normalização por conjunto de referência estável.
- Transformações específicas documentadas.

Não utilizar min-max dinâmico sem informar que a escala muda quando modelos são adicionados ou removidos.

Filtros de visualização não devem alterar silenciosamente a pontuação intrínseca calculada para um modelo.

Se a normalização usar uma população de referência, preservar essa população ou versioná-la.

Não tratar Elo como uma escala percentual.

Não confundir diferenças em pontos de índices com diferenças em probabilidade de sucesso.

---

# 28. Ausência de dados e cobertura

Um princípio fundamental:

**Ausência de informação não significa desempenho ruim.**

Criar estados distintos para:

- Dado verificado.
- Dado publicado pelo fornecedor.
- Dado independente.
- Dado qualitativo.
- Dado indireto.
- Dado provisório.
- Dado desatualizado.
- Dado conflitante.
- Dado não disponível.
- Recurso não suportado.

Um modelo novo que ainda não participou do Arena 3D não deve receber nota zero nesse benchmark.

Um modelo com apenas uma métrica disponível também não deve vencer automaticamente um ranking composto contra modelos avaliados em todas as métricas.

Criar indicadores de:

- Quantidade de métricas disponíveis.
- Quantidade de métricas esperadas.
- Cobertura das evidências.
- Cobertura ponderada.
- Nível de confiança.
- Atualidade dos dados.

Quando a cobertura for insuficiente, colocar o modelo em uma seção de evidência insuficiente ou ranking parcial.

Não recalcular pesos de forma silenciosa para favorecer modelos com dados ausentes.

---

# 29. Qualidade das evidências

Aproveitar os mecanismos de evidência existentes no projeto.

Considerar:

- Fonte oficial.
- Avaliação independente.
- Benchmark reproduzível.
- Benchmark interno de fornecedor.
- Avaliação humana comparativa.
- Agregador de dados.
- Relato da comunidade.
- Estimativa técnica.
- Inferência indireta.
- Fonte desatualizada.
- Fonte conflitante.

Não presumir que uma fonte oficial seja necessariamente superior a uma avaliação independente para medir desempenho comparativo.

Uma fonte oficial é particularmente adequada para confirmar:

- Nome.
- Disponibilidade.
- Preço.
- API.
- Contexto.
- Modalidades.
- Esforços suportados.

Uma avaliação independente pode ser mais adequada para comparar capacidades entre fabricantes.

Cada ranking deve possuir critérios de confiança apropriados à finalidade.

---

# 30. Ranking de eficiência geral personalizável

Criar um mecanismo que permita ao usuário definir a importância de diferentes dimensões.

Exemplo de pesos iniciais:

| Dimensão                      | Peso sugerido |
| ----------------------------- | ------------- |
| Qualidade da implementação    | 20%           |
| Capacidade de programação     | 20%           |
| Cumprimento de especificações | 15%           |
| Custo por tarefa              | 15%           |
| Controle de escopo            | 10%           |
| Automação                     | 10%           |
| Velocidade                    | 5%            |
| Visão                         | 5%            |

Esses pesos são exemplos de uma preferência profissional, não valores científicos universais.

Permitir alterar os pesos.

Exigir que os pesos efetivos totalizem 100%, normalizando de maneira explícita quando necessário.

Exibir:

- Nota final.
- Contribuição de cada dimensão.
- Métricas utilizadas.
- Métricas indisponíveis.
- Cobertura.
- Fonte.
- Versão da fórmula.

Quando o conjunto de evidências não permitir a composição de maneira defensável, não apresentar uma nota final enganosa.

---

# 31. Perfis predefinidos de utilização

Criar perfis que configurem filtros, prioridades e pesos.

## Perfil 1 — Desenvolvedor econômico

Prioriza:

- Custo.
- Implementação cotidiana.
- Velocidade.
- Esforços Medium e High.
- Aproveitamento de cache.

## Perfil 2 — Engenheiro de software sênior

Prioriza:

- Qualidade.
- Arquitetura.
- Completude.
- Manutenibilidade.
- Revisão.
- Controle de escopo.

## Perfil 3 — Desenvolvimento orientado a especificações

Prioriza:

- Fidelidade às specs.
- Guardrails.
- Completude.
- Preservação arquitetural.
- Testes.
- Ausência de overengineering.

## Perfil 4 — Frontend e UI/UX

Prioriza:

- Estética.
- Fidelidade visual.
- Usabilidade.
- Componentização.
- Responsividade.
- Custo.

## Perfil 5 — Desenvolvimento backend

Prioriza:

- Regras de negócio.
- Arquitetura.
- APIs.
- Segurança.
- Banco de dados.
- Testabilidade.

## Perfil 6 — Jogos e computação gráfica

Prioriza:

- 3D.
- Shaders.
- Matemática.
- Programação avançada.
- Visão.
- Otimização.

## Perfil 7 — Arquitetura e planejamento

Prioriza:

- Raciocínio.
- Planejamento.
- Análise de trade-offs.
- Contexto.
- Decomposição de tarefas.

## Perfil 8 — Orquestrador multiagente

Prioriza:

- Planejamento.
- Automação.
- Uso de ferramentas.
- Coordenação.
- Validação.

## Perfil 9 — Subagente econômico

Prioriza:

- Custo.
- Velocidade.
- Obediência.
- Tarefas delimitadas.
- Eficiência.

## Perfil 10 — OpenCode Go

Restringe os resultados aos modelos efetivamente disponíveis no plano selecionado e considera o consumo de franquia.

## Perfil 11 — Máxima qualidade

Prioriza desempenho, sem excluir Medium e High.

## Perfil 12 — Melhor equilíbrio profissional

Equilibra qualidade, custo, velocidade e confiabilidade.

Todos os perfis devem ser editáveis.

---

# 32. Interface do Centro de Rankings

### Entradas por intenção

- **Explorar modelos**: busca por nome, ID, provedor e família. A lista cobre atuais e históricos, com recorte, filtros, contagem e links para os dossiês originais.
- **Rankings e comparação**: escolher métrica e esforço, selecionar candidatos, alternar entre tabela e leitura visual quando disponível. O recorte de novembro usa `#november-2026`; o comparador histórico permanece acessível em `#compare`.
- **Investigar um modelo**: abrir o dossiê direto da busca ou do resultado, consultar dados por assunto, selecionar o modelo para comparação.
- **Estimar custo**: distinguir custo medido no benchmark, estimativa de API, preço por milhão de tokens e consumo de franquia. Levar ao simulador apropriado.

### Informação em profundidade

1. **Resumo**: tarefa da página, seleção ativa, métricas decisivas, cobertura e próximo passo. Na home, colocar as ações acima das tabelas de atualização.
2. **Análise**: mostrar tabela por padrão no ranking, cartões na busca e controles sempre localizáveis. Separar visões de inteligência, programação, tempo, custo e evidências. Preservar seleção ao alternar assunto.
3. **Consulta técnica**: usar seções expansíveis para abrir todo o dado disponível. Trazer definição, unidade, versão, data, metodologia e fonte perto do resultado. Dar acesso à tabela original quando ela favorecer auditoria.

### Interação e responsividade

- Desktop: elementos de comparação lado a lado, filtros próximos do resultado e tabela densa com cabeçalhos semânticos. Celular: controles empilhados conforme largura, cartões legíveis, resumo antes das tabelas e rolagem horizontal restrita às tabelas largas.
- Os filtros mostram a seleção e a contagem. Exibir resultado vazio com ação de limpar ou ampliar recorte. Tornar seleção, expansão, navegação e leitura de tabelas operáveis por teclado.
- Uma URL de comparação deve reconstruir modelos, métrica e esforço. Medições ausentes, provisórias e sem equivalência precisam de rótulos textuais.

---

# 33. Layout principal dos rankings

- Mostrar primeiro métrica, versão, critério de ordenação e cobertura. Priorizar as colunas de Medium e High. Outros esforços ficam acessíveis sob demanda.
- Para custo e tempo, indicar unidade e avaliação que produziu a medição. A variação High menos Medium exige um par válido e conserva valores negativos e zero.
- Separar desempenho em programação, automação e inteligência pelas respectivas suítes. Quando um custo médio do AA aparecer junto de outro benchmark, identificar o AA como origem e evitar rotular como custo daquele benchmark.
- O modo de comparação aceita até quatro modelos por recorte na primeira entrega. Um modelo sem a métrica selecionada ainda pode ser consultado, com estado de ausência explícito.
- Exibir legenda e links de fonte junto aos resultados. Na expansão, incluir dispersão, Pareto, séries temporais, matriz e exportação somente para dados e coortes compatíveis.

---

# 34. Filtros

Implementar filtros por:

- Modelo.
- Família.
- Fabricante.
- Plataforma.
- Plano.
- Categoria.
- Benchmark.
- Versão do benchmark.
- Nível de esforço.
- Faixa de preço.
- Custo máximo por tarefa.
- Velocidade mínima.
- Pontuação mínima.
- Contexto mínimo.
- Suporte a visão.
- Suporte a áudio.
- Suporte a vídeo.
- Pesos abertos.
- Licença.
- Disponibilidade.
- Qualidade da evidência.
- Cobertura mínima.
- Data de referência.
- Status comercial.
- Modelos atuais.
- Modelos históricos.

Permitir selecionar múltiplas famílias e modelos.

Oferecer botão de restauração dos filtros.

Os filtros não devem modificar silenciosamente a metodologia de cálculo.

Persistir configurações de maneira compatível com a arquitetura do projeto.

Quando possível, permitir compartilhar uma configuração por URL.

---

# 35. Visualizações gráficas

Criar gráficos úteis para análise, evitando elementos puramente decorativos.

## 35.1. Barras de comparação

Comparação de pontuações entre modelos.

## 35.2. Barras agrupadas Medium/High

Visualização principal de níveis de esforço.

## 35.3. Curvas de desempenho por esforço

Exibir evolução entre None, Low, Medium, High, XHigh e Max.

Não ligar pontos ausentes como se fossem medições intermediárias sem indicar essa condição.

## 35.4. Dispersão de custo × qualidade

Destacar a fronteira Pareto.

## 35.5. Dispersão de custo × velocidade

## 35.6. Radar multidimensional

Reutilizar o radar existente quando adequado.

Não atribuir zero a dimensões ausentes.

## 35.7. Heatmap comparativo

Modelos nas linhas e tipos de tarefas nas colunas.

Permitir alternar:

- Pontuação.
- Posição.
- Custo.
- Custo-benefício.
- Tempo.
- Cobertura.

## 35.8. Histórico de evolução

Permitir acompanhar mudanças de posição, pontuação e preço ao longo do tempo, somente quando as séries forem compatíveis.

## 35.9. Gráfico de ganhos marginais

Demonstrar onde aumentar o esforço oferece retorno relevante.

## 35.10. Comparação de orçamento

Demonstrar quais configurações podem executar mais tarefas dentro de um orçamento definido.

---

# 36. Matriz geral de modelos × tarefas

Criar uma das visualizações mais importantes do sistema:

Uma matriz interativa contendo todos os modelos elegíveis e suas pontuações nos principais tipos de tarefas.

Exemplo conceitual:

| Modelo | Inteligência | Backend | Frontend | UI/UX | Visão | 3D | Agentes | Specs | Guardrails |
| ------ | ------------ | ------- | -------- | ----- | ----- | -- | ------- | ----- | ---------- |

A matriz deve permitir:

- Selecionar Medium.
- Selecionar High.
- Comparar ambos.
- Selecionar categorias.
- Ordenar.
- Filtrar.
- Visualizar evidências.
- Identificar dados ausentes.
- Exibir custo por tarefa.
- Abrir o dossiê do modelo.
- Abrir a metodologia do ranking correspondente.

Quando a matriz utilizar notas normalizadas ou qualitativas, indicar claramente essa natureza.

Não apresentar todos os números como se fossem pontuações de benchmarks diretos.

---

# 37. Recomendações automáticas por tarefa

Criar ou aperfeiçoar o mecanismo de recomendação existente.

O usuário informa:

- Tipo de tarefa.
- Complexidade.
- Plataforma.
- Orçamento.
- Nível de esforço desejado.
- Importância de velocidade.
- Necessidade de visão.
- Necessidade de contexto longo.
- Necessidade de agentes.
- Necessidade de respeitar specs.
- Restrições adicionais.

O sistema retorna, quando houver evidências suficientes:

- Melhor modelo geral.
- Melhor modelo econômico.
- Melhor modelo rápido.
- Melhor alternativa.
- Melhor configuração Medium.
- Melhor configuração High.
- Configuração de melhor custo-benefício.
- Motivos da recomendação.
- Limitações.
- Fontes.

Exemplo:

Para implementar uma funcionalidade backend complexa:

- Modelo recomendado para planejamento.
- Modelo recomendado para implementação.
- Modelo recomendado para revisão.
- Alternativa econômica.
- Estimativa de custo de cada etapa.

Não gerar recomendações opacas ou arbitrárias.

Cada recomendação deve apontar quais critérios determinaram o resultado.

---

# 38. Planejador de equipes multiagentes

Criar uma funcionalidade de seleção de modelos para diferentes funções dentro de uma equipe.

Funções:

- Arquiteto.
- Analista de requisitos.
- Planejador.
- Desenvolvedor backend.
- Desenvolvedor frontend.
- Especialista em design.
- Especialista em computação gráfica.
- Executor.
- Subagente de pesquisa.
- Subagente de documentação.
- Subagente de testes.
- Revisor.
- Auditor.

Permitir selecionar:

- Plataforma.
- Orçamento.
- Complexidade.
- Esforços permitidos.
- Quantidade de agentes.
- Distribuição estimada de tarefas.

Exibir:

- Configuração sugerida.
- Custo estimado.
- Percentual de franquia, quando aplicável.
- Justificativas.
- Restrições operacionais.

Uma equipe pode combinar modelos de famílias diferentes.

Entretanto, a interface não deve presumir que qualquer harness consegue coordenar arbitrariamente qualquer combinação de provedores.

Diferenciar equipe conceitual de configuração comprovadamente suportada.

Não é necessário implementar execução real de agentes. Trata-se de um planejador e comparador.

---

# 39. Ranking de mudanças de modelo

Criar uma área capaz de responder:

**É melhor aumentar o esforço do modelo atual ou trocar de modelo?**

Exemplo de análise:

- Modelo atual em Medium.
- Mesmo modelo em High.
- Modelo alternativo em Medium.
- Modelo alternativo em High.

Comparar:

- Desempenho.
- Custo.
- Tempo.
- Cobertura.
- Disponibilidade.
- Consumo de franquia.

Permitir apresentar situações de dominância.

Exemplo:

Se uma configuração alternativa tiver pontuação superior, custo inferior e tempo inferior em uma avaliação comparável, destacá-la como uma configuração potencialmente dominante.

Não utilizar diferenças inferiores à incerteza publicada para fazer afirmações definitivas.

---

# 40. Metodologia das avaliações indiretas

Algumas atividades não possuem benchmarks específicos suficientes.

Exemplos:

- PBR.
- Shaders complexos.
- Engenharia reversa de jogos.
- Overengineering.
- Fidelidade a um plano técnico completo.
- Coordenação de múltiplos subagentes.
- Manutenção arquitetural.
- Desenvolvimento orientado a specs.

Nesses casos, permitir avaliações indiretas fundamentadas em evidências relacionadas.

Cada avaliação indireta deve informar:

- Métricas de origem.
- Justificativa de relevância.
- Fórmula, se houver.
- Limitações.
- Cobertura.
- Confiança.
- Natureza estimada.

Criar uma opção para visualizar somente rankings de evidência direta.

Não inventar notas de 1 a 5 ou de 0 a 100 para preencher todos os modelos.

Avaliações qualitativas que já existam no projeto podem ser preservadas, mas não devem ser convertidas automaticamente em medições científicas.

---

# 41. Integração com os dossiês individuais

O dossiê é a página de maior profundidade. Começar por identidade, estado do modelo e números decisivos, com ação de comparação. Agrupar o inventário abaixo em seções navegáveis.

- **Visão geral**: provedor, família, revisão, aliases confirmados, lançamento, estado de disponibilidade, capacidades, contexto, limite de saída e licença.
- **Desempenho**: pontuações por esforço, benchmarks especializados, versões, configuração, origem, incerteza publicada e cobertura. Identificar separadamente o índice, a taxa de sucesso e as observações qualitativas.
- **Custos**: tarifas diretas, variantes de preço, cache lido e escrito, custo medido por tarefa, cenários estimados e datas de vigência.
- **Acesso**: ofertas por plataforma e plano, IDs de API, região, limites, restrições, alternativas e status de confirmação.
- **Histórico e evidências**: predecessores, alterações de tarifa ou configuração, fontes, datas efetivas e lacunas. Integrar dossiês históricos às rotas existentes.
- **Decisão**: comparar com outro modelo, abrir ranking da suíte e recuperar posição derivada quando publicável.

Campos indisponíveis devem levar à explicação apropriada. Conforme a cobertura cresce, acrescentar detalhes ao dossiê sem aumentar a quantidade de blocos abertos na primeira leitura.

---

# 42. Integração com as áreas existentes

Integrar o Centro de Rankings com:

## Dashboard

Apresentar destaques como:

- Melhor modelo em Medium.
- Melhor modelo em High.
- Melhor modelo econômico.
- Melhor modelo para programação.
- Melhor modelo para design.
- Melhor modelo disponível no Go.
- Últimas mudanças relevantes.

## Catálogo

Permitir consultar posições e abrir rankings a partir dos modelos.

## Comparador

Permitir adicionar modelos selecionados em um ranking ao comparador existente.

## Benchmarks

Permitir abrir o ranking associado a determinado benchmark e versão.

## Simulador

Permitir transportar modelos e configurações selecionadas para cálculos de custo.

## Plataformas

Exibir rankings filtrados por disponibilidade.

## Planos

Exibir os rankings dos modelos disponíveis dentro de cada assinatura.

## Histórico

Exibir posições ao longo do tempo quando existirem séries comparáveis.

## Casos de uso

Utilizar os rankings para fundamentar recomendações.

## Comunidade e comportamento

Preservar a distinção entre experiência relatada e desempenho medido.

## Data Health

Exibir cobertura, ausência de evidências, conflitos, fontes desatualizadas e categorias com baixa confiança.

## Fontes

Apresentar a proveniência e metodologia de cada ranking.

Não criar funcionalidades redundantes se as existentes puderem ser aprimoradas.

---

# 43. Exportação e compartilhamento

Permitir exportar, quando viável dentro da arquitetura existente:

- CSV.
- JSON.
- Tabela Markdown.

A exportação deve incluir:

- Modelos.
- Esforços.
- Posições.
- Métricas.
- Custos.
- Versões.
- Fontes.
- Data.
- Filtros aplicados.
- Metodologia.
- Indicadores de dados ausentes.

Não exportar somente números sem identificar suas unidades e origens.

Permitir compartilhar rankings por URL.

Exemplo conceitual:

`#rankings?category=coding&effort=high&platform=opencode-go&sort=costBenefit`

Adaptar o formato ao roteamento atual.

---

# 44. Atualização automática ao cadastrar modelos

O motor de rankings deve operar sobre os registros disponíveis.

Ao adicionar futuramente um novo modelo:

- Ele deve aparecer nos filtros.
- Deve participar dos rankings para os quais possuir evidência suficiente.
- Deve aparecer como não avaliado nos rankings sem dados.
- Deve receber posicionamento calculado automaticamente.
- Deve ser associado corretamente à família.
- Deve utilizar seus preços e esforços.
- Deve possuir referências.
- Deve integrar-se ao Data Health.

Não exigir atualização manual de dezenas de arrays de rankings.

Evitar rankings escritos manualmente como:

1. Modelo A.
2. Modelo B.
3. Modelo C.

As posições devem ser derivadas dos dados e da metodologia.

Recomendações editoriais podem existir separadamente, desde que identificadas.

---

# 45. Pesquisa complementar de dados

A prioridade inicial é aproveitar integralmente as informações já existentes no projeto.

Entretanto, durante a auditoria, se forem identificadas lacunas importantes, pesquisar fontes públicas confiáveis para complementar os rankings.

Priorizar:

- Artificial Analysis.
- Arena.
- Documentação oficial de fabricantes.
- Model cards.
- Repositórios oficiais.
- Benchmarks independentes.
- Publicações metodológicas.
- Documentação oficial das plataformas.

Verificar a data atual antes de pesquisar.

Não limitar a pesquisa artificialmente à data de novembro de 2026 se a execução acontecer posteriormente.

Registrar separadamente a data de coleta e a data efetiva da medição.

Não realizar uma expansão descontrolada da pesquisa que atrase a implementação do mecanismo central.

Quando a informação não puder ser confirmada, preservar a lacuna.

Caso dados existentes sejam contraditos por uma fonte mais confiável, documentar a divergência e corrigir mediante evidência, preservando o histórico aplicável.

---

# 46. Arquitetura técnica

- Reaproveitar os schemas `Model`, `ModelConfiguration`, `Offering` e `BenchmarkRun`. Mover normalização compartilhada para o domínio quando duas áreas dependerem do mesmo contrato. Usar adaptadores sobre as fontes existentes.
- Registrar revisão do modelo, esforço original e equivalência documentada, benchmark e versão, métrica e unidade, protocolo ou harness, ferramentas, método, provedor de execução, origem e datas. Manter a data da medição distinta da data de coleta.
- Um ranking define a coorte, os critérios de elegibilidade e a ordem. Compatibilidade é pré-condição da ordenação, dos deltas e de Pareto. Empates preservam a pontuação e a ordenação secundária fica documentada.
- Manter domínio e renderização separados. `DomainRankings.calculateUseCaseRanking` exige valor numérico em cada eixo ponderado antes de atribuir nota. `DomainComparison.getParetoFront` aplica a regra da seção 25 e recebe somente pares da coorte selecionada. Os testes cobrem lacunas e dominância com qualquer eixo empatado.
- A SPA estática usa HTML, CSS e JavaScript. Criar rotas e componentes apenas quando tiverem um fluxo de uso e responsabilidade próprios.

---

# 47. Performance

Considerar que o número de combinações poderá crescer bastante:

`Modelos × esforços × benchmarks × plataformas × perfis`

Evitar:

- Recalcular todos os rankings a cada interação.
- Renderizar centenas de tabelas simultaneamente.
- Duplicar grandes estruturas de dados.
- Executar filtros desnecessariamente.
- Criar dependências pesadas.
- Bloquear a navegação.

Utilizar, quando necessário:

- Cálculos sob demanda.
- Memoização.
- Cache com invalidação apropriada.
- Paginação.
- Renderização incremental.
- Índices.
- Estruturas Map.
- Ordenação eficiente.

Os resultados armazenados em cache devem ser invalidados quando dados, versões, pesos ou metodologia relevantes mudarem.

---

# 48. Acessibilidade e experiência de utilização

Manter o padrão visual existente.

A interface deve funcionar em:

- Desktop.
- Notebook.
- Tablet.
- Dispositivos móveis.

Priorizar o percurso de decisão em 360 e 390 px. A pessoa deve escolher tarefa, avaliação e esforço, informar orçamento, comparar Medium e High, interpretar a unidade de custo e consultar critérios e fontes. Em tablet e desktop, usar o espaço adicional para comparação lado a lado. Verificar toque, foco de teclado, link compartilhável e rolagem das tabelas.

Garantir:

- Tabelas navegáveis.
- Cabeçalhos claros.
- Contraste.
- Foco visível.
- Navegação por teclado.
- Labels adequados.
- Tooltips acessíveis.
- Estados vazios.
- Mensagens de erro.
- Legendas.
- Ausência de dependência exclusiva de cores para comunicar informações.

Evitar excesso de cards, badges e gráficos sem função real.

Dar preferência a informações densas, organizadas e fáceis de comparar.

---

# 49. Testes automatizados

Criar uma suíte abrangente para o motor de rankings.

## 49.1. Integridade dos modelos

- IDs únicos.
- Aliases válidos.
- Variantes corretamente relacionadas.
- Fontes existentes.
- Provedores válidos.
- Esforços corretamente representados.

## 49.2. Integridade dos benchmarks

- Versões preservadas.
- Unidades corretas.
- Valores válidos.
- Ausência de mistura incompatível.
- Dados históricos preservados.

## 49.3. Ordenação

- Maior é melhor.
- Menor é melhor.
- Empates.
- Dados ausentes.
- Valores zero legítimos.
- Resultados provisórios.
- Cobertura insuficiente.
- Critérios secundários de desempate documentados.

## 49.4. Normalização

- Limites.
- Valores extremos.
- População de referência.
- Estabilidade dos resultados.
- Filtros não alterando silenciosamente a escala.

## 49.5. Rankings compostos

- Pesos.
- Soma dos pesos.
- Métricas ausentes.
- Cobertura mínima.
- Fórmulas.
- Reprodutibilidade.
- Natureza das evidências.

## 49.6. Custos

- Entrada.
- Saída.
- Cache lido.
- Cache escrito.
- Raciocínio.
- Tarifas especiais.
- Dados ausentes.
- Custo por sucesso.
- Consumo de franquia.
- Projeções mensais.

## 49.7. Comparação de esforço

- Medium.
- High.
- Esforços secundários.
- Configurações não equivalentes.
- Ganhos marginais.
- Custos marginais.
- Situações de regressão de desempenho.

## 49.8. Pareto

- Configurações dominantes.
- Configurações não dominadas.
- Empates.
- Valores ausentes.
- Métricas incompatíveis.

## 49.9. Filtros

- Família.
- Modelo.
- Plataforma.
- Plano.
- Esforço.
- Custo.
- Modalidade.
- Evidência.
- Benchmark.
- Versão.

## 49.10. Recomendações

- Restrições obrigatórias.
- Orçamento.
- Disponibilidade.
- Modalidades.
- Esforços.
- Evidências insuficientes.
- Resultados determinísticos.

## 49.11. Integração com a interface

- Rotas.
- Deep links.
- Catálogo.
- Dossiês.
- Comparador.
- Dashboard.
- Data Health.
- Simulador.

## 49.12. Atualização dinâmica

Adicionar modelos fictícios exclusivamente em fixtures de teste e verificar se entram automaticamente nos rankings adequados.

Não adicionar modelos fictícios ao catálogo de produção.

---

# 50. Cenários obrigatórios de validação

Garantir que o sistema trata corretamente os seguintes casos:

### Cenário A

Um modelo possui pontuação de programação em High, mas não em Medium.

Resultado esperado: aparece no ranking High e como não avaliado no Medium.

### Cenário B

Um modelo possui custo por tarefa desconhecido.

Resultado esperado: pode participar do ranking de qualidade, mas não recebe posição artificial em ranking econômico que exige esse custo.

### Cenário C

Um modelo possui nota zero efetivamente medida.

Resultado esperado: zero legítimo é preservado e não confundido com dado ausente.

### Cenário D

Dois modelos foram avaliados em versões diferentes do Terminal-Bench.

Resultado esperado: não são ordenados diretamente como se as versões fossem equivalentes.

### Cenário E

Um modelo possui apenas avaliação com ferramentas e outro foi avaliado sem ferramentas.

Resultado esperado: condições são diferenciadas.

### Cenário F

Medium apresenta resultado superior a High.

Resultado esperado: a regressão é apresentada sem correção artificial.

### Cenário G

Um modelo possui dados qualitativos, mas não possui benchmark direto.

Resultado esperado: participa somente das visualizações adequadas à natureza dessa evidência.

### Cenário H

Um modelo novo possui dados insuficientes.

Resultado esperado: não recebe nota zero nem se torna automaticamente vencedor.

### Cenário I

Um modelo antigo foi removido do OpenCode Go.

Resultado esperado: permanece no histórico, mas não participa do ranking de disponibilidade atual.

### Cenário J

Uma oferta gratuita é temporária.

Resultado esperado: não é apresentada como plano gratuito permanente nem recebe projeção ilimitada.

### Cenário K

Dois modelos apresentam pontuações iguais dentro da margem de incerteza.

Resultado esperado: não afirmar superioridade conclusiva sem evidência.

### Cenário L

Um modelo apresenta menor percentual de determinado tipo de falha entre casos sinalizados no Alignment Index.

Resultado esperado: não interpretar automaticamente como menor risco absoluto de falha.

---

# 51. Validação do projeto completo

Após implementar:

- Executar a auditoria de dados.
- Executar os testes de domínio.
- Executar os smoke tests.
- Executar os testes de links.
- Executar os testes de histórico.
- Executar os testes dos comparativos de novembro.
- Executar os testes do catálogo de lançamentos.
- Executar os testes do simulador OpenCode Go.
- Executar todos os testes novos.
- Executar `npm test`.
- Verificar a CI em Node.js 18 e 20, caso ainda sejam as versões configuradas.
- Verificar possíveis regressões.
- Revisar a interface.
- Realizar validação visual em navegador, quando houver ferramenta disponível.
- Verificar responsividade.
- Verificar acessibilidade.
- Revisar documentação.

Não declarar aprovação de testes que não foram executados.

Quando alguma validação não puder ser realizada no ambiente disponível, documentar exatamente a limitação.

---

# 52. Documentação obrigatória

Criar ou atualizar documentação contendo:

- Arquitetura do motor de rankings.
- Catálogo das categorias.
- Metodologia de cada ranking.
- Tipos de evidência.
- Critérios de inclusão.
- Critérios de exclusão.
- Normalização.
- Pesos.
- Fórmulas de custo.
- Fórmulas de eficiência.
- Tratamento de dados ausentes.
- Tratamento de esforços não equivalentes.
- Versionamento de benchmarks.
- Integração de modelos novos.
- Integração de plataformas.
- Perfis de utilização.
- Limitações.
- Testes.
- Exemplos de utilização.
- Decisões arquiteturais.

Criar um documento específico de auditoria contendo:

| Categoria de ranking | Evidências disponíveis | Modelos elegíveis | Lacunas | Situação |
| -------------------- | ---------------------- | ----------------- | ------- | -------- |

Esse relatório será utilizado para revisão posterior da implementação.

---

# 53. Critérios de aceitação da primeira entrega

1. Na home, a pessoa consegue localizar **Explorar modelos** e **Rankings e comparação** antes das tabelas de atualização. A busca encontra entradas atuais e históricas, com links estáveis, contagem e estado vazio.
2. O catálogo mostra um resumo legível e o dossiê dá acesso aos dados existentes por assunto. Testar pelo menos um modelo atual com medições, um sem dados no esforço solicitado e um modelo histórico.
3. O usuário consegue ir do catálogo ao dossiê e à comparação, adicionar e remover candidatos e reabrir um link com a mesma seleção, métrica e esforço. Ao usar a comparação histórica, recuperar o recorte e as rotas existentes.
4. AA v5.0.2 e cada suíte de código são identificados e ordenados individualmente. A interface mostra Medium, High e a configuração publicada sem equivalência. Cobertura e métricas são derivadas dos registros. Valores ausentes e provisórios têm estados explícitos.
5. No AA, custo, tempo e variações por esforço são auditáveis. O ranking de código usa a suíte escolhida. Projeção identificada como estimativa, com parâmetros visíveis. O custo de uma avaliação só pode entrar no cálculo de sucesso dessa mesma avaliação, quando aplicável.
6. Cenários de aceitação em 360 px, 390 px, tablet e desktop, com tema claro e escuro por amostragem. Em 360 px, selecionar tarefa, avaliação e esforço, filtrar por orçamento, comparar Medium e High e abrir critérios e fontes. Operar busca, seleção, links e expansões por teclado. A página cabe na largura da tela e as tabelas densas rolam dentro de sua região.
7. As suítes existentes passam. Cobrir regressões de zero medido, lacunas, provisórios, seleção por URL, empate, versão incompatível e fluxo responsivo conforme o caminho alterado.
8. O relatório de cobertura identifica para cada categoria elegíveis, lacunas, condições da medição e situação. Cada categoria futura ganha aceitação própria ao ser priorizada.

Cada expansão usa critérios próprios. Nesta etapa, verificar Pareto com custo empatado e nota maior, cobertura sem imputação, comparação Medium × High com zeros e lacunas, exportação com fonte e método e a projeção pela soma de custos unitários da mesma avaliação.

---

# 54. Restrições contra overengineering

Apesar da extensão deste levantamento, a implementação deve ser simples e coerente.

Não criar dezenas de motores independentes.

Não reescrever funcionalidades que já existem e funcionam.

Não criar uma estrutura nova para cada ranking quando um registro declarativo resolver o problema.

Não duplicar o sistema de benchmarks.

Não duplicar o simulador de custos.

Não duplicar o registro de modelos.

Não duplicar o mecanismo de evidências.

Não introduzir abstrações sem benefício demonstrável.

Não criar serviços externos, bancos de dados ou backends desnecessários.

Não modificar tecnologias centrais sem justificativa.

Não criar uma interface gigantesca com todos os rankings abertos simultaneamente.

Não inventar informações.

Não realizar migrações destrutivas.

Não remover dados históricos.

Não ampliar o escopo para funcionalidades sem relação com o objetivo.

O objetivo é aproveitar os dados e componentes existentes para construir uma camada de análise muito mais poderosa, não reconstruir todo o portal.

---

# 55. Ordem sugerida de implementação

1. **Entrada e navegação**. Colocar os caminhos principais na home. Organizar a busca, o resumo de modelo e a seleção para comparar. Conferir em celular e desktop antes de ampliar a interface.
2. **Comparação útil com dados existentes**. Entregar as métricas já suportadas, com Medium/High, projeção AA, cobertura e links de origem. Organizar os detalhes por assunto. Validar dossiês atuais e históricos.
3. **Auditoria e contrato compartilhado**. Consolidar o inventário por categoria, adotar adaptadores comuns onde houver duplicação real e versionar a definição das coortes. Fazer pesquisa complementar para lacunas que bloqueiam uma entrega definida.
4. **Expansão por evidência**. Adicionar categorias especializadas quando houver medições comparáveis. Expor evidência qualitativa e lacunas com os rótulos correspondentes. Estender o dossiê conforme cada categoria entrar.
5. **Ferramentas de decisão**. Usar Pareto, matriz de cobertura, exportação e projeção por recorte para validar o contrato. Integrar perfis, assinaturas, recomendações e projeções de franquia em etapas conforme a disponibilidade de evidência compatível.
6. **Validação e revisão**. Executar testes de domínio e interface em cada etapa, revisar proveniência e regressões e publicar a PR da etapa quando houver autorização.

---

# 56. Relatório final esperado

Ao concluir, apresentar:

## Resumo executivo

Explicar o que foi implementado.

## Inventário

Informar:

- Quantidade de modelos analisados.
- Quantidade de modelos elegíveis.
- Quantidade de benchmarks utilizados.
- Quantidade de versões de benchmarks.
- Quantidade de categorias de ranking.
- Quantidade de rankings com evidência direta.
- Quantidade de rankings compostos.
- Quantidade de rankings qualitativos.
- Quantidade de categorias com dados insuficientes.
- Quantidade de registros novos, se houver.

## Exemplos reais

Apresentar alguns resultados extraídos do sistema:

- Melhor modelo de programação em Medium.
- Melhor modelo de programação em High.
- Melhor custo-benefício em Medium.
- Melhor custo-benefício em High.
- Melhor modelo para design.
- Melhor modelo para 3D.
- Melhor modelo para automação.
- Melhor modelo econômico.
- Melhor modelo disponível no OpenCode Go.
- Melhor configuração para specs.
- Melhor configuração para guardrails.

Somente apresentar vencedores quando houver evidência suficiente e comparável.

## Cobertura

Apresentar uma tabela de categorias implementadas e suas limitações.

## Arquitetura

Explicar:

- Arquivos criados.
- Arquivos alterados.
- Componentes reutilizados.
- Decisões arquiteturais.
- Estruturas de dados.
- Metodologia.

## Testes

Informar:

- Testes executados.
- Resultados.
- CI.
- Falhas encontradas e corrigidas.
- Validações não realizadas.

## Pendências

Informar explicitamente qualquer:

- Dado não encontrado.
- Evidência insuficiente.
- Categoria parcialmente implementada.
- Fonte conflitante.
- Funcionalidade não concluída.
- Limitação técnica.
- Decisão que precise de revisão humana.

## GitHub

Informar:

- Branch.
- Commits.
- Pull Request.
- Status real de merge.
- Status da CI.
- Link da PR.
- Link dos testes.

---

# 57. Instrução final

Conclua e valide a primeira entrega antes de iniciar os itens de expansão. Use as prioridades do topo e os critérios da seção 53.

Utilize os dados reais do repositório como fonte principal.

Aproveite ao máximo os mecanismos de domínio, evidência, comparação, recomendação e cálculo já existentes.

O objetivo não é apenas criar páginas bonitas contendo listas de modelos. O objetivo é construir um sistema confiável de tomada de decisão técnica e econômica que permita selecionar a melhor configuração de modelo de IA para cada atividade profissional.

A experiência deve ser especialmente eficiente para usuários que utilizam predominantemente Medium e High.

O resultado final deve permitir descobrir, por exemplo:

- Se um modelo premium em Medium compensa mais que um modelo intermediário em High.
- Qual modelo utilizar para escrever uma especificação.
- Qual modelo utilizar para implementar a especificação.
- Qual modelo utilizar para revisar a implementação.
- Qual modelo oferece melhor resultado gráfico.
- Qual modelo cria interfaces melhores.
- Qual modelo respeita melhor o escopo.
- Qual modelo é mais econômico para tarefas repetitivas.
- Qual modelo é mais eficiente como subagente.
- Qual modelo aproveita melhor uma assinatura OpenCode Go.
- Quanto custa executar cada tipo de tarefa.
- Quando aumentar o esforço deixa de ser economicamente interessante.

Priorize precisão, transparência, simplicidade arquitetural, completude e qualidade das evidências.

Conclua cada etapa pelos critérios da seção 53. Registre a cobertura entregue, os testes e os recortes pendentes por insuficiência de evidência.

Ao finalizar, deixe a nova Pull Request pronta para uma revisão técnica independente em outro chat.

Não realize merge automático.
