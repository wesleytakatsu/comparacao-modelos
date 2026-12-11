# Revisão ampliada — 11/12/2026

Base: main após o merge da PR #4. Revisão 2026-12-11.2.

## Escopo

- Inventário de lançamentos: 76 → 108 registros; catálogo integrado: 85 → 117; registros com índice AA: 27 → 63 (45 ainda sem índice). 137 resultados especializados, 24 eventos de ciclo de vida.
- MiniMax M4, GLM-5.4, Amazon Ergo, Step 5, Hy4 Flash, Qwen4-35B-A3B, Ling 3.2, Inkling, ERNIE e outros: inclusão de medições publicadas, custos por tarefa e especificações quando disponíveis. Step 5 final e preview permanecem separados. Novas famílias incluem K2 Horizon, Granite 4.2, MAI Code, Nanbeige, EXAONE, JoyAI, Agnes, Quasar, JT e outras.
- AA v5.0.2: preservar esforço, suíte, fonte e data de coleta por execução. Sem equivalência de esforço, usar reported. Valores arredondados a $0,00 não demonstram gratuidade. Benchmarks especializados visíveis nos dossiês; terminal, FrontierCode e Automation integrados aos rankings.
- GLM-5.4: preço direto USD/M 1,40 entrada / 0,26 cache / 4,40 saída, 1M contexto, 128K saída; FlashX e Legal, tarifas e disponibilidade documentadas. M4: preço de gateway marcado provisório, não utilizado como tarifa direta confirmada.
- Google: Carbon e Neon, contexto unificado, saída normal e long decode separados. OpenAI/Anthropic: metadados de API, conhecimento, esforço, retirada e modalidades. Ciclo de vida da API não implica automaticamente retirada do Console.
- Go: Teams = Go + USD 5 por membro, mínimo 1; termos trimestrais, semestrais e anuais com descontos documentados; restrições Global e Contributor explícitas. Planos de ranking construídos a partir do catálogo comercial atual. Console: 76 ofertas PAYG, 12 gratuitas temporárias; tarifas longas separadas. Oferta comercial não implica acesso na conta individual.
- Assinaturas: Pro 500, regras Ultrafast e Fast, rollout GPT-6.2, Fable por plano, GLM Coding Plan. Regras atuais expostas separadamente dos snapshots.
- Hardware: estimativa teórica de armazenamento em 4/8/16 bits para pesos abertos com parâmetros totais conhecidos, incluindo componentes adicionais informados; não é VRAM mínima.
- Testes de regressão para Teams, ciclo de vida, disponibilidade histórica, preços, novos benchmarks e armazenamento. CI deve executar antes de incorporar.

## Proveniência

As URLs e datas estão registradas no objeto sources do catálogo; cada medição nova tem uma fonte. Fontes centrais:
- https://artificialanalysis.ai/models
- https://opencode.ai/console/go
- https://opencode.ai/docs/console/
- https://docs.z.ai/guides/llm/glm-5.4
- https://docs.z.ai/guides/overview/pricing
- https://developers.openai.com/api/docs/models
- https://developers.openai.com/api/docs/deprecations
- https://help.openai.com/en/articles/9793128-what-is-chatgpt-pro
- https://ai.google.dev/gemini-api/docs/models
- https://platform.claude.com/docs/en/about-claude/models/overview

## Lacunas e limites

Ainda faltam resultados para 45 dos 108 registros, tarifas diretas verificadas, parâmetros e licenças em vários modelos. IDs autenticados e preços por token do Go não foram validados em conta. Os modelos sem medição publicada permanecem N/D. A revisão não executou benchmarks de IA novos. Recomendações e planos antigos fora dos overlays continuam históricos; não houve migração integral de todos os provedores nem teste de runtime/VRAM local. Alguns SKUs do Console ainda não têm dossiê próprio no inventário. Pesos anunciados não equivalem a pesos disponíveis. Candidatos sem evidência suficiente não foram promovidos a dados confirmados.
