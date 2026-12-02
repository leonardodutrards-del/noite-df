# Operação diária Noite DF — 01/12/2026

## Base, rotação e checkpoint

- Supabase consultado no início: **104 estabelecimentos publicados em 22 regiões**.
- Cobertura antes do lote: **84/104** com check nos últimos 7 dias, **18/104** nas últimas 24 horas e **20/104** sem check recente.
- Lote concluído: **10 estabelecimentos** — Rancho do Vaqueiro, Eita Lounge Bar, Oito Gastrobar, P10 Gastrobar, Palahop, Bendito Bar, Macaco Velho Chopp Bar, Pipa Drinks Águas Claras, Club 904 e Bar do Luis.
- Regiões auditadas: Planaltina, Sobradinho, Águas Claras, Asa Sul e Ceilândia.
- Foram gravados **11 checks** na trilha existente `agenda_source_checks` (um perfil tinha duas fontes tentadas). Após o lote: **86/104** com check nos últimos 7 dias, **26/104** nas últimas 24 horas e **18/104** pendentes de check recente. Totais: **458 data_sources / 828 agenda_source_checks**. Nenhuma tabela ou schema foi criada/alterada; nenhuma linha de conteúdo de estabelecimento/evento foi escrita no Supabase.

## Resultado dos estabelecimentos

| Estabelecimento | Região | Resultado verificável |
|---|---|---|
| Rancho do Vaqueiro | Planaltina | Instagram retornou `DisabledError`; registrado como bloqueio/limitação, sem concluir que seja privado ou inexistente. Nenhum flyer novo validado. |
| Eita Lounge Bar | Sobradinho | Instagram retornou `DisabledError`; não houve acesso a posts/flyers novos. |
| Oito Gastrobar | Sobradinho | Sem Instagram cadastrado na ficha. Espelho público FindGlocal abriu, mas as últimas publicações visíveis são de 10–13/06/2026; nenhuma agenda futura confirmada. |
| P10 Gastrobar | Sobradinho | Falha de fetch ao abrir Instagram; não classificar como privado/inexistente. |
| Palahop | Sobradinho | Instagram retornou `DisabledError`; nenhuma programação atual confirmada. |
| Bendito Bar | Planaltina | Falha de fetch ao abrir Instagram; sem confirmação de agenda atual. |
| Macaco Velho Chopp Bar | Águas Claras | Solutudo abriu; endereço listado como QS 5, Praça Águas Claras 1, Areal, divergente do cadastro `Rua 31 e QS 05 — Águas Claras, DF`. Mantido para reconciliação; não alterado. |
| Pipa Drinks Águas Claras | Águas Claras | Falha de fetch ao abrir Instagram; não classificar como privado/inexistente. |
| Club 904 | Asa Sul | Resident Advisor abriu página genérica, sem ficha/agenda identificável; Google Maps não abriu. Sem evidência suficiente para alterar status; permanece publicado. |
| Bar do Luis | Ceilândia | URL do Google Maps não abriu; identidade/endereço não revalidados nesta rodada. |

### Instagram

- No lote: **6 URLs tentadas**, 0 acessíveis, 3 bloqueadas/limitadas por `DisabledError` (Rancho, Eita e Palahop) e 3 com falha de fetch (P10, Bendito e Pipa). Nenhum perfil foi classificado como privado ou inexistente.
- Estado global registrado no banco: **34 fichas com Instagram / 32 URLs distintas**; últimos estados por fonte: 0 `ok`, 4 `blocked`, 2 `http_error`, 27 `error` e 1 sem check. Falhas anteriores não são evidência de perfil privado.

## Eventos — páginas detalhadas abertas: 7/8

### Novos eventos confirmados e preparados no seed

- **Deu Mó Bailão | 04.12 | Varanda do Contexto** — sexta, **04/12/2026, 18h–04h (05/12)**, Contexto Bar e Restaurante, Setor de Clubes Sul. MC Rick, DJs residentes e Tá Na Medida. [Sympla oficial](https://www.sympla.com.br/evento/deu-mo-bailao-04-12-varanda-do-contexto/3660369).
- **Surra de Modão no SamamBar — Sextou** — sexta, **04/12/2026, 18h–03h (05/12)**, SamamBar, Samambaia. Promoções de happy hour; produtor indicado na Sympla: @erickalvesproducoes. [Sympla oficial](https://www.sympla.com.br/evento/surra-de-modao-no-samambar-sextou/3668573).

### Pendente por possível duplicidade

- **Sábado Mágico | 05.12 | Varanda Contexto Bar** — sábado, **05/12/2026, 11h–04h (06/12)**, Contexto. A página oficial da Sympla confirma data, horário, local e atrações; porém uma listagem secundária também anuncia **FeijoADA com Amor de Aluguel** no mesmo horário e local. O Sábado Mágico foi incluído como `pending_review`, sem exibição pública, até esclarecer se são sessões distintas ou duas divulgações da mesma programação. [Sympla oficial](https://www.sympla.com.br/evento/sabado-magico-05-12-varanda-contexto-bar/3667184).
- A listagem secundária da FeijoADA 05/12 não foi criada como evento separado: não foi recuperada nesta rodada uma página oficial independente que resolvesse a sobreposição.

### Revalidados sem duplicação

- **Surra de Modão + Cardápio em Dobro**, 02/12, 18h–02h, Contexto — já estava no seed da PR. [Sympla](https://www.sympla.com.br/evento/surra-de-modao-cardapio-em-dobro-02-12-varanda-do-contexto/3665912).
- **MOLHADÊRA**, 06/12, 20h–04h, Complexo Fora do Eixo — já estava no seed. [Sympla](https://www.sympla.com.br/evento/molhadera-06-de-dezembro/3668409).
- **CURRAL — Surra de Modão**, 05/12, 20h–05h, Cais do Lago — já estava no seed associado ao candidato Cais do Lago; não duplicado. [Sympla](https://www.sympla.com.br/evento/lgc/3653158).
- **Réveillon VBQ 2027**, 31/12, 20h–04h, Villa Butiquim — já estava no seed; não duplicado. [Sympla](https://www.sympla.com.br/evento/reveillon-vbq-2027/3660940).

- Resultado do seed após a atualização: **51 registros — 47 published e 4 pending_review**. No Supabase `public.events`: **60 registros (49 expired, 3 draft, 8 pending_review), zero futuros e zero futuros publicados**. Nenhum evento foi inserido diretamente nessa tabela.

## Descoberta de estabelecimentos — Samambaia e Cidade Ocidental

- **Bar Toca Disco — Cidade Ocidental**: deduplicação por nome/slug/endereço/telefone não encontrou cadastro existente. A Prefeitura Municipal lista “Toca Disco Bar” na categoria Bar do Prêmio Melhores do Ano 2025; o guia local confirma Super Quadra 13, Quadra 4, Lote 54, Loja 02, Centro, CEP 72880-532 e horários. Preparado como **draft** no seed da PR; sem telefone ou Instagram inferidos. [Prefeitura](https://cidadeocidental.go.gov.br/premio-melhores-do-ano-de-2025-celebra-comercio-de-cidade-ocidental/) · [guia local](https://observatorioluziense.com.br/lugar/bar-toca-disco-cidade-ocidental).
- **Rota 060 Beer — Samambaia**: diretório informa ADE/Samambaia Sul, telefone e @rota060beer; sem fonte oficial própria revalidada. Candidato pendente, sem draft. [BarzinhoSHOW](https://barzinhoshow.com.br/rota-060-beer-com-show-ao-vivo-brasilia-df.php).
- **Espetinho da Chegada — Cidade Ocidental**: apareceu em guias locais, mas sem canal oficial/identidade completa confirmada nesta rodada; candidato pendente.
- **Saguari Gastro House** já consta como `pending_review` no Supabase e tem draft na PR existente; não foi recriado. **SamamBar** já está publicado; o evento de 04/12 foi associado a ele, sem novo perfil.

## GitHub, CI, Preview e produção

- Reutilizada a **PR #163** (draft); esta rodada atualizou o seed de eventos, o seed de candidatos, os testes e este relatório. Nenhum PR adicional foi criado.
- Nenhum merge ou deploy de produção foi autorizado ou executado. Nenhuma postagem em Instagram/feed/Stories e nenhum contato com estabelecimentos.
- O novo head da PR precisa ter CI e Preview próprios verificados; o READY do commit anterior não será usado como prova para este head.
- Próxima fila geral mais antiga no Supabase: Fogão Goiano, SHOT Rock Bar, Bardot Music Bar, Fiel Bar e Distribuidora, Bar do Assis, Clube AQUA, Palorama Burguer — Quadra 8, Latinos Bar, Brasileirinho Bar e Restaurante e Birosca do Conic. Próximo rodízio prioritário: Arena P10, Bar Stilo 10, Decky Bar, Telebar e Surra de Modão; Eita Lounge foi revalidado nesta rodada.
