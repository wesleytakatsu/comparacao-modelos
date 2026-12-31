# Segunda auditoria dos dossiês — 31/12/2026

Base 259ef95 (PR #15 mesclada). Revisão factual seletiva, sem inclusão de registros novos: 6 LLMs (MiMo Pro/Flash e checkpoints MOPD, DeepSeek 1214 e GPT-6.3 Astra) e 13 multimodais. Preservadas coortes e histórico. Não houve inferência ou teste gráfico.

- MiMo: fichas da API confirmam 128K de saída e entrada multimodal completa, Batch e Pro Ultraspeed. Checkpoints RL/MOPD distintos. Pesos teóricos não equivalem a VRAM.
- DeepSeek 1214: escopos de contagem distintos, formatos mistos e receita local. GPT-6.3 Astra: modos e superfícies, não gerador de malha.
- Tripo: H3.5 GA, preços por geometria/textura, incompatibilidades e H3.1 preço por modalidade. H3.5 snapshot não é data de GA.
- Hunyuan3D 3.6: documentação Tencent e preço do gateway Krea separados; não inferir preço oficial Tencent ou pesos. Rodin High/Low: tiers documentados, sem afirmar configuração idêntica à Rapidata. Créditos não convertidos em USD.
- Meshy: API v2, formatos, mudança de lifecycle, preço web Ultra e diferença entre geometria e textura. Histórico preservado.

## Registros multimodais revisados
- meshy-7-5
- meshy-7-1
- meshy-6
- meshy-6-lite
- meshy-t2
- meshy-t2-5
- tripo-h3-1
- tripo-h3-5
- meshy-t3-preview
- meshy-7
- hunyuan3d-3-6
- rodin-2-5-high
- rodin-2-5-low

## Histórico das tarifas substituídas
```json
[
  {
    "id": "tripo-h3-1",
    "prices": [
      {
        "amount": 0.1,
        "unit": "USD/modelo",
        "source": "tripoApi",
        "variant": "Sem textura",
        "surface": "API"
      },
      {
        "amount": 0.2,
        "unit": "USD/modelo",
        "source": "tripoApi",
        "variant": "Textura standard",
        "surface": "API"
      },
      {
        "amount": 0.1,
        "unit": "USD/modelo",
        "source": "tripoApi",
        "variant": "Adicional textura HD",
        "surface": "API"
      },
      {
        "amount": 0.2,
        "unit": "USD/modelo",
        "source": "tripoApi",
        "variant": "Adicional textura 8K Ultra",
        "surface": "API"
      },
      {
        "amount": 0.2,
        "unit": "USD/modelo",
        "source": "tripoApi",
        "variant": "Adicional geometria HD",
        "surface": "API"
      }
    ],
    "notes": "1 crédito API = US$0,01; H3.5 tem preços preview, não herdar H3.1."
  },
  {
    "id": "tripo-h3-5",
    "prices": [],
    "notes": "1 crédito API = US$0,01; H3.5 tem preços preview, não herdar H3.1."
  }
]
```

## Fontes
- mimoPrice31: https://mimo.mi.com/docs/en-US/price/pay-as-you-go
- mimoProSpec31: https://mimo.mi.com/models/en-US/mimo-v2.6-pro
- mimoFlashSpec31: https://mimo.mi.com/models/en-US/mimo-v2.6-flash
- mimoProRL31: https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL
- mimoFlashRL31: https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-RL
- mimoBatch31: https://mimo.mi.com/docs/quick-start/usage-guide/text-generation/batch-api
- tripo35Spec31: https://developers.tripo3d.ai/en/models/v3-5
- tripoPrice31: https://developers.tripo3d.ai/en/pricing
- tripoHDocs31: https://developers.tripo3d.ai/en/docs/generation-text-to-model/standard
- tripoChanges31: https://developers.tripo3d.ai/en/docs/changelog
- hy36Spec31: https://cloud.tencent.com/act/pro/hy3d-3.6
- hy36Krea31: https://www.krea.ai/docs/api-reference/3d/hunyuan3d-36
- rodin25Spec31: https://docs.hyper3d.ai/en/api-specification/rodin-gen2-5
- meshV2Models31: https://docs.meshy.ai/en/api/v2/models
- meshV2Image31: https://docs.meshy.ai/en/api/v2/image-to-3d
- meshV2Migration31: https://docs.meshy.ai/en/api/migrate-to-v2
- meshPrice31: https://docs.meshy.ai/en/api/pricing
- meshWeb31: https://docs.meshy.ai/en/webapp/pricing

## Limitações
Não foi feita revalidação de todos os 384 registros, teste de API autenticado, execução de Blender/Colab ou inspeção visual. Não presumir licença comercial, ausência de marca d’água ou qualidade geométrica por preço. Data de coleta não é data de lançamento.
