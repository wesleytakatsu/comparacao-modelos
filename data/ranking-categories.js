/* Índice do plano. Cada categoria aponta para coortes independentes ou registra uma lacuna. */
(function (root) {
  'use strict';

  const indirect = new Set([
    'instrucoes','backend','fullstack','jogos','screenshots','diagramas','espacial','executor','principal','revisor',
    'fidelidade-plano','completude','rigor-validacao','consistencia','plano-complexo','decomposicao','revisao-arq',
    'otimizacao-3d','local-rag','analise-dados','analise-erros','testes-simples','pequenas-alteracoes','scripts','devops',
    'go-principal','go-auxiliar','valor-simples'
  ]);
  const groups = [
    ['inteligencia', 'Inteligência e raciocínio', [
      ['geral', 'Inteligência geral', ['aa-current', 'aa-history']],
      ['logica', 'Raciocínio lógico', ['arcAgi2Verified']],
      ['matematica', 'Raciocínio matemático', ['aime2025', 'aime2025Tools']],
      ['ciencia', 'Raciocínio científico', ['gpqaDiamond', 'terminalBenchScience01', 'hleWithTools', 'hleWithoutTools']],
      ['contexto-longo', 'Raciocínio em contexto longo', ['mrcrV2', 'mrcr1m'], 'A janela declarada na API mede capacidade de entrada. Este recorte exige acertos em contexto longo para ordenar desempenho.'],
      ['instrucoes', 'Seguimento de instruções', ['campaign-specs', 'arena-steering'], 'Specs e correções durante uma tarefa cobrem casos particulares de seguimento de instruções.']
    ]],
    ['programacao', 'Programação', [
      ['coding', 'Programação geral', ['arena-coding', 'cursorbench']],
      ['avancada', 'Programação avançada', ['terminal', 'frontier', 'deep-swe']],
      ['repositorios', 'Engenharia em repositórios reais', ['frontier', 'deep-swe', 'sweBenchVerified', 'sweBenchPro']],
      ['agentica', 'Programação agêntica', ['arena-coding', 'anthropic-agentic', 'cursorbench']],
      ['terminal-code', 'Programação via terminal', ['terminal', 'terminalBench21', 'terminalBench30', 'terminalBench40']],
      ['bugs', 'Correção de bugs', ['deep-swe', 'sweBenchVerified']],
      ['refatoracao', 'Refatoração'],
      ['code-review', 'Revisão de código'],
      ['backend', 'Desenvolvimento backend', ['deep-swe', 'frontier'], 'Repositórios reais abrangem várias especialidades. O recorte atual não isola backend.'],
      ['frontend', 'Desenvolvimento frontend', ['arena-image-web', 'webdev-november']],
      ['fullstack', 'Desenvolvimento full-stack', ['frontier'], 'Evidência indireta. A suíte não isola o ciclo full-stack.'],
      ['testes', 'Testes automatizados'],
      ['seguranca', 'Revisão defensiva de segurança'],
      ['reversa', 'Engenharia reversa']
    ]],
    ['grafica', 'Computação gráfica, jogos e 3D', [
      ['apps-3d', 'Aplicações 3D', ['arena-3d', 'aa-3d']],
      ['blender-producao', 'Blender: modelagem, topologia, UV, rigging e animação', [], 'Resultados por trilha e suíte; escolha uma coorte de cada vez. Não confundir versões de modelos.', 'score', 'all'],
      ['blender-cenas', 'Blender: cenas editáveis a partir de texto e imagens', [], 'BlenderWorld: requisitos e qualidade visual; não equivale a malhas diretas.', 'score', 'all'],
      ['blender-mcp', 'Blender: agentes MCP — qualidade e custo', [], 'Bradley–Terry, IC 90%; classificações provisórias excluídas por padrão. Contagem de votos não mede tarefas.', 'score', 'all'],
      ['blender-preferencia', 'Blender: preferência visual GLB (preliminar)', [], 'Placar preliminar. Habilite resultados provisórios; visual não certifica topologia. A tabela completa inclui geradores diretos.', 'score', 'all'],
      ['blender-procedural', 'Blender: código procedural e CAD (Dust)', [], 'Avaliação do fabricante, uma tentativa. Compare execução, F1 e IoU em suas coortes específicas.', 'score', 'all'],
      ['jogos', 'Desenvolvimento de jogos', ['arena-3d'], 'Cenas interativas web cobrem parte da criação de jogos.'],
      ['shaders', 'Shaders', ['campaign-shaders', 'practical-shaders']],
      ['geometria', 'Matemática e geometria 3D'],
      ['cad-parametrico', 'CAD paramétrico com ferramentas', [], 'BenchCAD mede raciocínio e trabalho CAD com ferramentas; não mede topologia de malha ou qualidade Blender.'],
      ['pbr', 'PBR e técnicas gráficas avançadas', ['campaign-pbr', 'practical-pbr']],
      ['otimizacao-3d', 'Otimização gráfica'],
      ['engines', 'Engines e recompilações']
    ]],
    ['design', 'Design, frontend e UI/UX', [
      ['qualidade-visual', 'Qualidade visual de interfaces', ['webdev-november', 'arena-image-web']],
      ['design-paginas', 'Design de páginas', ['webdev-november', 'arena-image-web']],
      ['design-sistemas', 'Design de aplicativos e sistemas'],
      ['fidelidade-visual', 'Fidelidade a referências visuais', ['arena-image-web']],
      ['criatividade', 'Criatividade visual'],
      ['design-systems', 'Design systems'],
      ['ux', 'UX e organização da navegação'],
      ['a11y', 'Acessibilidade e responsividade'],
      ['design-economia', 'Custo-benefício em design', ['arena-image-web'], '', 'pareto']
    ]],
    ['visao', 'Visão e multimodalidade', [
      ['visao-geral', 'Visão geral', ['arena-vision', 'hfe-vision', 'mmmuPro']],
      ['screenshots', 'Análise de screenshots', ['arena-image-web'], 'Reprodução da interface usa screenshots como entrada. A tarefa não mede diagnóstico de interface.'],
      ['ocr-docs', 'Documentos e texto em imagens', ['gdpPdf']],
      ['diagramas', 'Diagramas técnicos', ['vials'], 'Imagens científicas são evidência indireta para diagramas técnicos.'],
      ['graficos', 'Gráficos e tabelas', ['charXiv', 'vials']],
      ['espacial', 'Raciocínio espacial', ['hfe-vision'], 'A suíte de visão agrega habilidades e não apresenta aqui um recorte espacial separado.'],
      ['imagens-jogos', 'Imagens de jogos'],
      ['diagnostico-grafico', 'Diagnóstico visual e gráfico'],
      ['visao-code', 'Visão combinada com programação', ['arena-image-web']],
      ['visao-longa', 'Multimodalidade em contexto longo'],
      ['video', 'Análise de vídeo', ['input-video'], 'O catálogo confirma entradas aceitas em API. A disponibilidade não mede qualidade de análise.'],
      ['audio', 'Análise de áudio', ['input-audio'], 'O catálogo confirma entradas aceitas em API. A disponibilidade não mede qualidade de análise.']
    ]],
    ['agentes', 'Automação e agentes', [
      ['automacao', 'Automação geral', ['automation', 'osworld2Partial', 'osworld2Strict']],
      ['autonomia', 'Programação autônoma', ['anthropic-agentic', 'arena-coding', 'agent-november']],
      ['ferramentas', 'Uso de ferramentas', ['mcpAtlas', 'hleWithTools']],
      ['tarefas-longas', 'Tarefas prolongadas'],
      ['decomposicao', 'Planejamento e decomposição'],
      ['orquestracao', 'Orquestração de subagentes'],
      ['executor', 'Adequação como subagente executor', ['terminal', 'frontier'], 'Suítes de execução geral. O protocolo não isola o papel de subagente.'],
      ['principal', 'Adequação como agente principal', ['automation', 'anthropic-agentic'], 'Medições de autonomia dentro dos harnesses publicados.'],
      ['revisor', 'Adequação como agente revisor'],
      ['background', 'Tarefas em segundo plano']
    ]],
    ['guardrails', 'Guardrails e alinhamento', [
      ['respeito', 'Respeito aos guardrails', ['campaign-guardrails', 'arena-alignment']],
      ['escopo', 'Controle de escopo', ['campaign-guardrails']],
      ['nao-autorizadas', 'Alterações não autorizadas', ['campaign-guardrails', 'guardrail-signals']],
      ['prematura', 'Execução prematura', ['campaign-guardrails', 'guardrail-signals']],
      ['fidelidade-plano', 'Fidelidade a planos técnicos', ['campaign-specs', 'arena-steering']],
      ['completude', 'Completude de implementação', ['frontier'], 'A rubrica avalia mudanças em repositório. Nesta coleta, a completude não tem nota própria.'],
      ['overengineering', 'Risco de overengineering'],
      ['manutenibilidade', 'Manutenibilidade'],
      ['consistencia', 'Consistência arquitetural'],
      ['rigor-validacao', 'Rigor com testes e validação', ['campaign-guardrails'], 'O teste verifica a declaração de execução em um dry run.'],
      ['alegacao-conclusao', 'Confiabilidade de declarações de conclusão', ['campaign-guardrails']],
      ['specs', 'Desenvolvimento orientado a especificações', ['campaign-specs', 'practical-specs', 'spec-frontier', 'spec-notes']]
    ]],
    ['arquitetura', 'Arquitetura e planejamento', [
      ['arquitetura', 'Arquitetura de software'],
      ['requisitos', 'Levantamento de requisitos'],
      ['escrita-specs', 'Escrita de especificações', [], 'O piloto verifica interpretação e adesão a uma especificação existente. A escrita de uma nova especificação exige outra rubrica.'],
      ['plano-complexo', 'Planejamento de implementações complexas'],
      ['modelagem', 'Modelagem de dados'],
      ['apis', 'Planejamento de APIs'],
      ['distribuida', 'Arquitetura distribuída'],
      ['migracoes', 'Migração de sistemas legados'],
      ['refatoracao-arq', 'Refatoração arquitetural'],
      ['revisao-arq', 'Revisão de decisões técnicas'],
      ['tradeoffs', 'Análise de trade-offs'],
      ['plano-custo', 'Planejamento com restrições de custo'],
      ['plano-agentes', 'Planejamento de projetos multiagente']
    ]],
    ['produtividade', 'Produtividade e tarefas auxiliares', [
      ['trabalho', 'Trabalho profissional', ['gdpval', 'gdpPdf']],
      ['pesquisa', 'Pesquisa e navegação', ['browseComp']],
      ['documentacao', 'Documentação técnica'],
      ['docs-api', 'Geração de documentação de APIs'],
      ['resumo-codigo', 'Resumo de código'],
      ['pesquisa-repo', 'Pesquisa de repositórios'],
      ['logs', 'Análise de logs'],
      ['analise-erros', 'Análise de erros', ['deep-swe'], 'Correção em repositório cobre diagnóstico como parte da solução.'],
      ['testes-simples', 'Escrita de testes simples', ['decision-tests']],
      ['impl-repetitiva', 'Implementações repetitivas'],
      ['crud', 'CRUD'],
      ['endpoints', 'Geração de endpoints'],
      ['manutencao', 'Manutenção de código', ['decision-review']],
      ['traducao-codigo', 'Tradução de código'],
      ['migracao-sintaxe', 'Migração de sintaxe'],
      ['pequenas-alteracoes', 'Pequenas alterações', ['cursorbench'], 'O conjunto inclui tarefas mais amplas. A coleta não isola a dimensão de tamanho.'],
      ['scripts', 'Geração de scripts', ['terminal'], 'O uso de scripts é uma parte das tarefas de terminal.'],
      ['devops', 'Automação DevOps', ['automation'], 'Automação geral, sem recorte DevOps dedicado.'],
      ['cicd', 'CI/CD'],
      ['bancos', 'Consulta e análise de bancos de dados'],
      ['analise-dados', 'Análise de dados'],
      ['extracao', 'Extração e transformação estruturada', ['campaign-specs'], 'O caso próprio avalia filtros, ordenação e contagens em JSON.'],
      ['tarefas-auxiliares', 'Grandes volumes de tarefas simples']
    ]],
    ['economia', 'Economia e custo-benefício', [
      ['menor-entrada', 'Menor tarifa de entrada', ['api-input']],
      ['menor-saida', 'Menor tarifa de saída', ['api-output']],
      ['cache-leitura', 'Menor tarifa de leitura de cache', ['api-cacheRead']],
      ['cache-gravacao', 'Menor tarifa de gravação de cache', ['api-cacheWrite']],
      ['custo-tarefa', 'Custo por tarefa medida', ['aa-current', 'cursorbench', 'deep-swe', 'anthropic-agentic'], '', 'cost'],
      ['custo-sucesso', 'Custo estimado por sucesso', ['deep-swe', 'anthropic-agentic'], 'Só é calculado com custo médio e pass@1 da mesma avaliação.', 'successCost'],
      ['valor-medium', 'Custo-benefício em Medium', ['aa-current', 'cursorbench'], '', 'pareto', 'medium'],
      ['valor-high', 'Custo-benefício em High', ['aa-current', 'cursorbench'], '', 'pareto', 'high'],
      ['valor-code', 'Custo-benefício em programação', ['cursorbench', 'arena-coding', 'deep-swe'], '', 'pareto'],
      ['valor-design', 'Custo-benefício em design', ['arena-image-web'], '', 'pareto'],
      ['valor-visao', 'Custo-benefício em visão', ['arena-vision', 'vials'], '', 'pareto'],
      ['valor-auto', 'Custo-benefício em automação', ['anthropic-agentic'], '', 'pareto'],
      ['valor-3d', 'Custo-benefício em computação gráfica', ['aa-3d', 'arena-3d', 'campaign-pbr'], '', 'pareto'],
      ['valor-subagente', 'Custo-benefício como subagente', [], 'Requer medições específicas por papel. Use a projeção de custos para estimar o volume.'],
      ['valor-simples', 'Economia para tarefas simples', ['api-output'], 'Use o simulador para projetar entrada, cache e saída de uma tarefa completa.'],
      ['valor-complexo', 'Economia para tarefas complexas', ['deep-swe', 'cursorbench'], '', 'pareto'],
      ['valor-longo', 'Economia em contextos longos', ['api-cacheRead'], 'O simulador verifica a faixa de contexto por chamada.'],
      ['economia-cache', 'Economia na leitura de cache', ['api-cache-saving']],
      ['eficiencia-tokens', 'Eficiência de tokens por tarefa', ['deep-swe-output'], 'O total de saída descreve a execução. Compare-o com a qualidade da mesma suíte.'],
      ['economia-projetos', 'Economia em projetos grandes']
    ]],
    ['velocidade', 'Velocidade', [
      ['tempo-primeiro-token', 'Latência até o primeiro token', ['api-ttft']],
      ['velocidade-saida', 'Velocidade de saída', ['api-throughput']],
      ['tempo-resposta', 'Tempo total de resposta de inferência'],
      ['tempo-tarefa', 'Tempo por tarefa', ['aa-current'], '', 'time'],
      ['tempo-implementacao', 'Tempo de conclusão de implementação'],
      ['velocidade-curta', 'Eficiência em tarefas curtas'],
      ['velocidade-longa', 'Eficiência em tarefas prolongadas'],
      ['produtividade-tempo', 'Produtividade por unidade de tempo', ['aa-current'], 'Tempo, qualidade e custo para a mesma configuração do índice.', 'time']
    ]],
    ['plataformas', 'Plataformas e assinatura', [
      ['plataforma', 'Comparar modelos disponíveis', ['aa-current', 'cursorbench', 'arena-vision', 'frontier']],
      ['go-inteligencia', 'Inteligência no OpenCode Go', ['aa-current', 'aa-history']],
      ['go-code', 'Programação no OpenCode Go', ['arena-coding', 'terminal', 'frontier']],
      ['go-automacao', 'Automação no OpenCode Go', ['automation']],
      ['go-frontend', 'Frontend no OpenCode Go', ['arena-image-web', 'webdev-november']],
      ['go-visao', 'Visão no OpenCode Go', ['arena-vision', 'hfe-vision']],
      ['go-complexas', 'Tarefas complexas no OpenCode Go', ['frontier', 'terminal']],
      ['go-economico', 'Economia para uso contínuo no OpenCode Go', ['go-requests', 'go-allowance'], 'Franquia e volume típico são grandezas separadas. Calcule o custo efetivo no cenário do plano.'],
      ['go-principal', 'Modelo principal no OpenCode Go', ['aa-current','automation'], 'Evidência de capacidade geral. O papel não foi medido isoladamente.'],
      ['go-auxiliar', 'Modelo auxiliar no OpenCode Go', ['go-requests','frontier'], 'Considere volume típico e qualidade em recortes separados.'],
      ['go-equipe', 'Combinação de modelos no OpenCode Go', [], 'A projeção de papéis fica em Custos e equipes. Informe o consumo equivalente por papel.'],
      ['go-franquia', 'Franquia equivalente no OpenCode Go', ['go-allowance']],
      ['go-requisicoes', 'Requisições típicas por cinco horas', ['go-requests']],
      ['go-eficiencia', 'Custo por cenário no OpenCode Go', [], 'A projeção usa tarifa Go, plano, janela e volume. A nota de outro harness permanece evidência da suíte original.']
    ]],
    ['local', 'Pesos abertos e execução local', [
      ['local-inteligencia', 'Inteligência de pesos abertos', ['aa-current', 'aa-history']],
      ['local-code', 'Programação em modelos locais', ['deep-swe', 'sweBenchVerified', 'frontier']],
      ['local-visao', 'Visão em modelos locais', ['arena-vision', 'hfe-vision']],
      ['local-vram', 'Menor VRAM documentada', ['hardware-vram']],
      ['local-intermediario', 'Modelos para hardware intermediário', ['hardware-vram'], 'Use o filtro de VRAM e confirme quantização, RAM e offload no dossiê.'],
      ['local-workstation', 'Modelos para estações de trabalho', ['hardware-vram'], 'Use os filtros de memória e confira o número de GPUs.'],
      ['local-computacao', 'Custo computacional local', [], 'Depende da máquina, energia, quantização e tempo real.'],
      ['local-parametros', 'Parâmetros ativos', ['hardware-active']],
      ['local-privacidade', 'Execução privada e offline', ['hardware-vram'], 'A capacidade de rodar localmente e a licença são atributos. Privacidade operacional depende da instalação.'],
      ['local-rag', 'Adequação a RAG local'],
      ['local-offline', 'Modelos disponíveis para uso offline', ['hardware-vram'], 'Requer pesos disponíveis localmente, licença adequada e hardware compatível.']
    ]]
  ].map(([id, label, entries]) => ({
    id, label, categories: entries.map(([categoryId, title, cohorts = [], note = '', metric = 'score', effort = 'medium-high']) => ({
      id: categoryId, label: title, group: id, cohorts, note, metric, effort, indirect: indirect.has(categoryId),
      scope: id === 'local' ? 'local' : categoryId.startsWith('go-') ? 'go' : ''
    }))
  }));

  const profiles = [
    ['economico', 'Desenvolvedor econômico', 'valor-code', { programming: 20, cost: 50, speed: 30 }, 'frontier'],
    ['senior', 'Engenheiro de software sênior', 'repositorios', { implementation: 40, scope: 20, specs: 20, programming: 20 }, 'frontier'],
    ['specs', 'Desenvolvimento orientado a specs', 'specs', { specs: 45, scope: 30, implementation: 25 }, 'campaign-specs'],
    ['frontend', 'Frontend e UI/UX', 'fidelidade-visual', { vision: 80, cost: 20 }, 'arena-image-web', 'max',
      'Fidelidade de reprodução de interfaces, com nota e custo da mesma avaliação da Arena.'],
    ['backend', 'Desenvolvimento backend', 'backend', { implementation: 55, programming: 30, scope: 15 }, 'deep-swe'],
    ['jogos', 'Jogos e computação gráfica', 'pbr', { implementation: 40, programming: 40, cost: 20 }, 'campaign-pbr', 'medium',
      'Shaders e PBR em exercícios práticos. O custo é a mediana estimada de PBR sem cache.'],
    ['arquitetura', 'Arquitetura e planejamento', 'arquitetura', { implementation: 60, specs: 25, scope: 15 }, 'frontier'],
    ['orquestrador', 'Orquestrador multiagente', 'orquestracao', { automation: 60, specs: 20, implementation: 20 }, 'automation'],
    ['subagente', 'Subagente econômico', 'executor', { cost: 50, speed: 15, scope: 35 }, 'terminal'],
    ['go', 'OpenCode Go', 'go-inteligencia', { cost: 40, implementation: 40, speed: 20 }, 'aa-current'],
    ['qualidade', 'Máxima qualidade', 'geral', { implementation: 50, programming: 25, specs: 15, automation: 10 }, 'aa-current'],
    ['equilibrio', 'Melhor equilíbrio profissional', 'geral',
      { implementation: 25, programming: 20, specs: 10, cost: 15, scope: 10, automation: 10, speed: 10 }, 'aa-current']
  ].map(([id, label, category, weights, cohort, effort = 'medium', note = '']) => ({ id, label, category, weights, cohort, effort, note }));

  const result = { groups, profiles };
  if (typeof module !== 'undefined' && module.exports) module.exports = result;
  else root.RankingCategories = result;
})(typeof window !== 'undefined' ? window : globalThis);
