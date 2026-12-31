# Auditoria de lançamentos — 15/12/2026 (revisão 2026-12-15.1)

Base: main após merge da PR #11 (`a8547924`). Não republica os dados Astra da PR anterior.

## DeepSeek V4.1 Flash 1214
- [Anúncio oficial](https://api-docs.deepseek.com/updates/) e [model card MIT](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214): revisão de 14/12, chamadas paralelas e computer use mediante harness. Alias direto `deepseek-flash` migrou do 1017; não implica retirada dos pesos anteriores ou de todos os gateways.
- [Tarifas oficiais](https://api-docs.deepseek.com/quick_start/pricing/): pico USD/M 0,30 entrada / 0,006 cache / 1,20 saída; fora do pico 0,15 / 0,003 / 0,60. Pico 01:00–04:00 e 06:00–10:00 UTC em dias úteis, exceto feriados chineses. Concorrência 2.500, contexto 1M, saída 384k.
- [AA](https://artificialanalysis.ai/models/deepseek-v4-1-flash), Max: índice 41, custo 0,86 USD/tarefa, 14,7 min, Terminal 53%, FrontierCode 28,4%, AutomationBench 73,4%; 17 observações complementares. Não confundir com a tabela do fabricante.
- [Vals](https://www.vals-ai.com/models/deepseek_deepseek-v4.1-flash-1214), Max: índice 61,46% ±1,30 pp, posição 14/35 na coleta; 10 notas, custo 0,872 USD e latência 37m52s. Terminal-Bench 44,95%, não 53% ou 61,1%.
- Cinco coortes de lançamento (Terminal, Science, SWE-sweep, OSWorld offline, THU-ResearchMath), distintas das independentes. OSWorld apenas 82 tarefas offline; matemática privada 65 problemas.
- AA indica 552B totais e 16B ativos; HF apresenta contador 763B. Divergência de escopo não resolvida. Mesmo usando a contagem menor, pesos integrais a 2 bits seriam 138 GB teóricos (sem overhead); não cabe em GPU única comum do Colab. Não há teste prático.

## GPT-6.3 Astra
- [Perfil Vals independente](https://vals-ai.com/models/openai_gpt-6.3-astra), 27 resultados Max com incerteza e posição na coleta, mais custo e latência.
- Code Migration 91,83%, Terminal 71,72%, Science 81,43%, Vals Index 71,74% e Science Index 73,83%. Preservadas as tabelas oficiais e as medições AA da PR #11. A publicação de lançamento e o perfil Vals podem divergir; não fundir protocolos. USD 19,70/teste, 56m38s. Não inferir níveis inferiores a partir de Max.

## Muse Ember 1.1 e OpenCode
- [Meta model API](https://dev.meta.ai/docs/choose-a-model): entrada texto/imagem/áudio/vídeo/PDF; saída texto. Arena 3D representa construção por código, não qualidade de malhas.
- [Anúncio Meta](https://research.meta.ai/blog/muse-ember-1-1): promoção API direta até 15/12, depois lista USD/M 0,07/0,002/0,35. Não atribuir essa expiração ao Go.
- [Go comercial](https://opencode.ai/console/go) e [documentação](https://opencode.ai/docs/console/go/): 1214 listado (43.300/86.700 requisições estimadas em 5h, franquias 100/200 USD); Muse Ember 1.1 Free agora também na tabela, limitado por região/tempo; sem treino, retenção 30 dias. Não confirmar acesso individual sem autenticação. Mantido preço por token Go de fonte secundária e alias anterior, ainda não validados. Beam, Iceman e SubQ já presentes no catálogo, não duplicados.
- [Console](https://opencode.ai/console/models): 1214 com 60% de desconto (0,12/0,0024/0,48). Ultra Fast continua com associação histórica e revisão atual indeterminada.

## Verificações e limites
114 registros de lançamento (123 incluindo novembro), 31 ofertas Go e 77 Console; +34 observações DeepSeek e +29 Astra, além de cinco coortes de fornecedor. Dez referências novas. Testes de regressão ampliados para contagens, identificação de ofertas, modalidades e proveniência. Nenhuma inferência paga ou GPU foi executada. A suíte npm e a validação de navegador dependem da CI/ambiente local. Não se afirma revisão integral dos catálogos de todos os provedores nem importação de resultados de agregadores sem fonte original.
