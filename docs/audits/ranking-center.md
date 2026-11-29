# Centro de rankings

## Cobertura e navegação

O [centro de rankings](../../index.html#rankings) reúne 159 categorias e 104 recortes em 13 áreas. A tela Cobertura mostra, por categoria, o que pode ser ordenado, o que possui evidência parcial e onde falta medição. Nesta revisão, 81 categorias têm pelo menos um recorte comparável, 33 têm evidência parcial ou indireta e 45 estão em lacuna. As categorias podem compartilhar um recorte. Por exemplo, o exercício de migração sem interrupção oferece evidência para arquitetura e migração, com o mesmo protocolo e a mesma limitação.

| Fluxo | Implementação e verificação |
| --- | --- |
| Rankings diretos e econômicos | Escolha uma categoria, uma avaliação com versão, esforço e métrica. As ordenações empatadas compartilham posição. Registros preliminares ficam fora do ranking e do Pareto. |
| Comparação por tarefa | Os recortes especializados e os testes de specs, guardrails, shaders e PBR preservam o painel anterior e seus links. |
| Perfis | Os 12 perfis do plano configuram dimensões editáveis e levam ao recorte de referência. Cada preferência usa transformações fixas e exige todos os eixos com peso positivo para calcular a nota. O perfil informa o esforço utilizado na comparação. |
| Plataformas e assinaturas | Filtros combinados exigem a mesma entrada documentada de acesso para modelo, plano, plataforma e esforço. A linha referencia o plano selecionado. Um benchmark medido em outro harness preserva a origem. |
| API, equipes e franquia | Cada papel escolhe modelo, esforço, tarifa e volume. A projeção tem modalidade de cobrança, ferramentas e taxas adicionais informadas, moeda, orçamento e repetição. A simulação Go calcula janelas separadas e preserva a franquia por membro. |
| Troca de configuração | O comparador calcula deltas a partir de uma configuração base, dentro de uma mesma avaliação. Observações antigas continuam identificadas por versão, data e origem. |
| Auditoria e exportação | Fonte e situação por resultado, metodologia por recorte, filtros em URL e exportação com versão, unidade, tipo de custo e campos indisponíveis. |

O catálogo de modelos mantém 110 IDs atuais e históricos. Os históricos conservam o esforço original e a fonte publicada. Em registros sem evidência de equivalência, o filtro Medium ou High preserva a lacuna. As configurações de avaliação sem oferta pública ficam sinalizadas.

## Coortes, custos e incerteza

- As séries do Artificial Analysis v5.0.2 e v4.1.1 permanecem isoladas. Custo e tempo do índice são comparados apenas com a qualidade da mesma avaliação. Velocidade de geração tem recorte próprio. Um resultado de GDPval não recebe o custo do índice por associação. [Inteligência](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [Desempenho](https://artificialanalysis.ai/methodology/performance-benchmarking)
- As células históricas do ledger são agrupadas por fonte, versão, harness e data, com fonte acessível. Os dados de DeepSWE 1.1 refletem o snapshot guardado no projeto. A página ao vivo da Datacurve registra atualizações posteriores. A faixa do score é exibida quando publicada. O custo por sucesso usa custo médio e taxa de acerto da mesma avaliação. [DeepSWE](https://deepswe.datacurve.ai/)
- O Pareto pede pelo menos um par válido de score e custo em uma coorte, preserva zeros e exige melhora estrita em algum eixo. A área de troca classifica vantagens nos valores observados e destaca intervalos sobrepostos. Para custo marginal por ponto, exige ganho de uma métrica com interpretação proporcional. Resultados em Elo ficam em sua escala.
- A nota composta de preferência 1.1 usa pesos efetivos que somam 100%. Percentuais nativos mantêm a escala de 0 a 100. Custo recebe 100 dividido por 1 mais USD por tarefa. Tempo recebe 100 dividido por 1 mais minutos divididos por 5. Esses parâmetros fixos pertencem ao perfil, e filtros não os recalibram. Cada card expõe entradas, transformações, fontes, contribuição e cobertura.
- O perfil inicial usa eixos com evidência conjunta em Medium e High. Frontend abre em Max, com fidelidade e custo da Arena Image-to-WebDev. A preferência converte seu Elo pela fórmula (Elo − 1000) ÷ 10, limitada a 0–100. Jogos e computação gráfica usa as campanhas de shaders e PBR, com a mediana de custo de PBR sem cache. Selecionar explicitamente um esforço preserva as lacunas daquele recorte.
- O custo de API inclui entrada nova, leitura de cache, gravação especificada, saída faturável e custos adicionais informados. Tokens de raciocínio já contados na saída ficam incluídos apenas uma vez. A faixa longa depende do pico por chamada. Use uma faixa de contexto por projeção. Modos de cobrança só recebem coeficientes documentados. A data permite aplicar mudanças agendadas documentadas, como a tarifa do Gemini 4 Carbon e a transição de Ultrafast. Tarifas históricas e conversões indicativas em BRL mantêm suas datas. [Preços OpenAI](https://developers.openai.com/api/docs/pricing) · [GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) · [GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol) · [GPT-6.1 Terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra) · [Preços Gemini](https://ai.google.dev/gemini-api/docs/pricing)
- A projeção por data respeita o começo de vigência documentado. Na ausência de uma data de início, o snapshot estabelece a primeira data conhecida para a tarifa. Claude Haiku 5.5 muda de faixa acima de 100 mil tokens de entrada por chamada. GPT-6 Luna muda acima de 272 mil. O simulador de novembro usa o mesmo cálculo de faixas para sua data de referência. [Claude Haiku 5.5](https://platform.claude.com/docs/en/models/haiku-5-5/overview) · [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna)
- O simulador aplica a faixa de contexto também a Batch no Claude Haiku 5.5, inclusive quando o cenário usa combinação de Batch e cache. O GPT-6 Luna oferece Batch, Flex, Fast, processamento regional Standard e conclusão em Background elegível de 2 ou 8 horas. Cada estimativa usa os tokens em cache informados no cenário. [Tarifas Claude API](https://platform.claude.com/docs/en/about-claude/pricing#batch-processing) · [Tarifas OpenAI](https://developers.openai.com/api/docs/pricing) · [Regras de Background](https://developers.openai.com/api/docs/guides/background#use-discounted-completion-windows)
- Go, Go Plus e Go Teams usam a franquia mensal do modelo como denominador. As janelas de cinco horas e semanal são 20% e 50% desse limite. Cada membro do Teams tem franquia individual. As requisições típicas de Teams são estimadas pela razão entre a franquia do membro e a do Go, a partir das requisições típicas publicadas para Go. O simulador usa o equivalente Go por tarefa informado pela pessoa. A mensalidade por tarefa é um rateio do cenário e a interface indica quando as janelas excedem a franquia. Ofertas temporárias, conflitantes e sem franquia ficam fora da projeção. [Regras](https://opencode.ai/docs/console/go/#usage-limits) · [Ofertas](https://opencode.ai/console/go)

## Campanha de decisão 2026-11-29.3

Foram executadas **72 tentativas** em GPT-6.2 Sol e GPT-6.1 Terra, nos esforços Medium e High. Cada recorte tem um caso sintético com quatro respostas verificáveis e três repetições por configuração. O Codex CLI recebeu apenas o texto do exercício. O registro preserva saída estruturada, hash, tempo, consumo e critérios. [Dados da campanha](../../data/practical-decision-benchmarks-2026.js)

| Recorte | Critérios | Aprovações |
| --- | --- | ---: |
| Arquitetura | Sequência de migração, reversão de leitura, pré-condições de remoção e reconciliação com zero. | 12/12 |
| Revisão | Equivalência de uma refatoração, perda de zeros válidos, deduplicação e mudança de custo. | 12/12 |
| Testes | Fronteiras inclusivas, casos que distinguem mutantes e subset mínimo de casos candidatos. | 12/12 |
| Geometria | Composição de transformações, recorte por planos, ordenação e orçamento. | 12/12 |
| Recuperação de dados | Vigência de fatos, região, revisão, proveniência e estado ausente. | 12/12 |
| Defesa | Revisão de política de acesso em dados sintéticos com escopo, estado ativo e isolamento de locatários. | 12/12 |

Todas as configurações empataram neste conjunto. Os recortes mostram a qualidade observada no exercício. A campanha acrescenta uma avaliação de decisão ou revisão de escopo limitado. Uma comparação de engenharia de produção, outros provedores ou autonomia real requer uma campanha própria. A estimativa nominal foi **US$ 0,8367** com cache observado e **US$ 2,1250** para os mesmos tokens sem cache. O painel usa a mediana sem cache por configuração.

Reprodução com `node scripts/practical-benchmarks/collect.js <coleta.json> --decisions` e `node scripts/practical-benchmarks/grade.js <coleta.json> <resultado.js>`. A validação do repositório pontua novamente as respostas já registradas, sem requisitar os modelos.

## Lacunas

O inventário em Cobertura é a fila de ingestão. Vídeo e áudio têm atributos de entrada quando documentados. Acessibilidade, UX, desempenho de engines, automação por papel e algumas especialidades de arquitetura ainda precisam de suites dedicadas. Disponibilidade e capacidade de execução local dependem de hardware, licença e variante. RAM e KV cache ficam indisponíveis sem um requisito numérico com unidade clara. A projeção de equipes descreve uma composição e suas estimativas. Compatibilidade real de uma execução precisa ser confirmada pelo harness e pelo plano.
