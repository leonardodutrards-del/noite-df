# Operação diária Noite DF — 02/12/2026

## Base, cobertura e checkpoint

- Supabase consultado no início: **104 estabelecimentos publicados em 22 regiões**.
- Antes do lote: **86/104** com check nos últimos 7 dias e **22/104** nas últimas 24 horas.
- Lote concluído: **10 estabelecimentos** — cinco prioritários (Arena P10, Bar Stilo 10, Decky Bar, Telebar e Narguimania Show Bar) e cinco da fila geral mais antiga (Fogão Goiano, Bardot Music Bar, Fiel Bar e Distribuidora, SHOT Rock Bar e Birosca do Conic).
- Foram gravados **11 checks operacionais** em `agenda_source_checks` (dois para SHOT Rock Bar, por fontes distintas). No fechamento: **90/104** com check nos últimos 7 dias, **22/104** nas últimas 24 horas e **14/104** pendentes de check recente. Também foram registradas 10 fontes oficiais de eventos e 10 checks correspondentes. Totais: **468 data_sources / 861 agenda_source_checks**.
- Não foi criada tabela ou alterado schema. Nenhuma linha de conteúdo foi inserida diretamente em `public.establishments` ou `public.events`; os checks operacionais foram registrados na trilha existente.
- Próxima fila geral, respeitando a data do último check: Clube AQUA (Cidade Ocidental), Trends Pub (Gama), Brasileirinho Bar e Restaurante, Chopp Brasília Bier Sobradinho, Clube 27 Bar, Latinos Bar, Palorama Burguer — Quadra 8, Palorama Burguer — Sobradinho II, Bar do Assis e Bahrein Cozinha e Bar. Permanecem depois desses dez: Figueiredo Cozinha e Bar, Bar Godofredo, Circuito de Comitivas de Planaltina-GO e Outback Steakhouse — Conjunto Nacional.
- Próximo rodízio prioritário: Complexo Fora do Eixo, Contexto Bar, Oscarito Brasília, Eita Lounge Bar e Oito Gastrobar.

## Auditoria dos 10 estabelecimentos

| Estabelecimento | Região | Resultado |
|---|---|---|
| Arena P10 | Sobradinho | Sympla acessível; B DAY Sem Distinção ocorreu em 21–22/11 e está encerrado. Nenhum evento futuro confirmado. [Fonte](https://www.sympla.com.br/evento/lgc/3650152) |
| Bar Stilo 10 | Sobradinho | Instagram direto não abriu. Ficha comercial encontrada em Q55A Lote 18 é compatível com o cadastro; nenhum flyer futuro localizado. |
| Decky Bar | Sobradinho | Instagram direto não abriu. Resultado de busca para Deck Beer DF aponta outro endereço e não foi associado ao Decky Bar. |
| Telebar | Ceilândia | Vibeindex acessível; evento de Os Meninos de Barão em 15/11 já aconteceu. Nenhuma agenda futura confirmada. [Fonte](https://www.vibeindex.com.br/event/brasilia-df-os-meninos-de-barao-no-telebar-15-11-nov-16-2026) |
| Narguimania Show Bar | Sobradinho | Instagram direto não abriu. Busca comercial encontrou ficha em Bloco 2 Loja 12, enquanto a base aponta Quadra Central/Setor Hoteleiro; possível divergência de endereço/identidade, sem alteração. |
| Fogão Goiano | Sobradinho | Fonte identifica **Restaurante Fogão**, anteriormente conhecido como Fogão Goiano, na Quadra 06 CL 16. Sinal de revisão de nome/endereço; perfil não alterado. [Fonte](https://www.cliquesobradinho.com.br/empresas/restaurante-fogao-goiano.html) |
| Bardot Music Bar | Taguatinga | Página da Busca Comércio não abriu; resultado indexado não confirmou canal oficial ou atividade recente. Não inferir fechamento. [Fonte](https://buscacomercio.com/cidades/brasilia/bares-e-cafes/bardot-music-bar/) |
| Fiel Bar e Distribuidora | Taguatinga | RestaurantGuru acessível, atualizado há cerca de um mês; endereço QND 43 Lote 01 Loja, telefone e horários compatíveis com Taguatinga Norte; resposta recente do proprietário. Sem agenda futura encontrada. [Fonte](https://es.restaurantguru.com/FIEL-BAR-E-DISTRIBUIDORA-Brasilia) |
| SHOT Rock Bar | Taguatinga | Comida di Buteco confirma endereço, telefone e horários. TocaOnde mostra eventos de 19, 27 e 28/11, todos passados; nenhuma data futura confirmada. [Comida di Buteco](https://comidadibuteco.com.br/buteco/shot-rock-bar/) · [TocaOnde](https://tocaonde.com.br/events/299288-bruno-z-shot-rock-bar-brasilia) |
| Birosca do Conic | Asa Sul | Instagram direto não abriu, mas duas páginas oficiais Shotgun do organizador Birosca confirmam eventos em 04 e 05/12 no endereço cadastrado. [Lacre 001](https://shtgn.live/pt-pt/events/lacre-001) · [Garoto](https://shotgun.live/pt-br/events/05-12-garoto-o-circo-dancante) |

### Instagram

- No lote, quatro URLs diretas foram tentadas: Bar Stilo 10, Decky Bar, Narguimania e Birosca do Conic. As quatro não abriram no leitor; registradas como `error`, sem concluir que sejam privadas ou inexistentes.
- Estado global da trilha: **35 registros de fonte / 33 URLs distintas**; últimos estados por fonte: **4 blocked, 27 error, 2 http_error e 2 sem check**. Nenhuma fonte está classificada como privada ou inexistente. Os erros anteriores não provam encerramento nem privacidade.

## Eventos — varredura reforçada de quarta-feira

Foram abertas **15 páginas no total** para validação detalhada (14 URLs únicas; uma reabertura inadvertida da página do CURRAL, já verificada anteriormente) e houve uma tentativa adicional que não abriu. O limite de 15 páginas foi atingido; não foram feitas novas aberturas detalhadas. O seed da PR passa a **67 registros: 60 publicados e 7 em pending_review**.

### Novos eventos confirmados e preparados no seed

- **Vikings Pub — Banda Lavi + O Bando**, quinta **03/12**, 18h–02h (04/12), SIG/Sudoeste. PagTickets informa lotes de R$ 25 a R$ 50 mais taxas. A página apresenta horários individuais divergentes para Lavi; esses horários não foram reproduzidos. [PagTickets](https://vikingspubbrasilia.pagtickets.com.br/0312-quinta-banda-lavi-o-bando__27673/)
- **Lacre 001 — Birosca do Conic**, sexta **04/12**, 22h–06h (05/12), Asa Sul. House music; gg limona, DJ Oblongui, DJ Ls2 e DRAMA DJS — Jonnix + LUI. Preço não exibido no conteúdo acessível. [Shotgun](https://shtgn.live/pt-pt/events/lacre-001)
- **Vikings Pub — DZ6 Charlie Brown Jr. + Lado Hostil**, sábado **05/12**, 18h–02h30 (06/12), SIG/Sudoeste. DJ Leo Machado, Lado Hostil e tributo a Charlie Brown Jr. pela DZ6. Ingressos a partir de R$ 40 mais taxas. [PagTickets](https://vikingspubbrasilia.pagtickets.com.br/0512-sabado-dz6-charlie-brown-jr-lado-hostil__27672/)
- **Garoto: O Circo Dançante — Birosca do Conic**, sábado **05/12**, 23h–07h (06/12), Asa Sul. DJs, shows, performances circenses e pistas Tribal/Pop. Evento 18+; a página informa lista T gratuita até 00h, sujeita à lotação; preço não exibido. [Shotgun](https://shotgun.live/pt-br/events/05-12-garoto-o-circo-dancante)
- **Pedro Selva: Welcome to the Jungle — London Music Bar**, sábado **05/12**, 20h–03h (06/12), Asa Sul; show anunciado para 22h. Evento oficial Sympla, produtor identificado como London Music Bar. Valor não aparece no conteúdo acessível. O estabelecimento permanece candidato draft, sem publicação de perfil nesta rodada. [Sympla](https://www.sympla.com.br/evento/sabado-5-12-pedro-selva-welcome-to-the-jungle-edicao-2026/3667286)
- **FARRA com Guterres & Convidados — Varanda do Contexto**, domingo **06/12**, 15h–04h (07/12), Setor de Clubes Sul. Piseiro e funk; evento 18+ e couvert obrigatório para ingressos VIP. [Sympla](https://www.sympla.com.br/evento/farra-com-guterres-convidados-final-copa-do-brasil-06-12-varanda-contexto-bar/3672213)
- **Forró na Varanda — Contexto**, terça **08/12**, 18h–01h (09/12), Setor de Clubes Sul. Forró ao vivo e dançarinos; evento 18+ e couvert obrigatório para ingressos VIP. [Sympla](https://www.sympla.com.br/evento/forro-na-varanda-08-12-varanda-do-contexto/3667151)
- **Vikings Pub — Banda Venosa + The Reds**, sexta **11/12**, 18h–02h (12/12), SIG/Sudoeste. DJ Leo Machado, The Reds e Venosa. Meia a R$ 60, promocional a R$ 70 e inteira a R$ 120, mais taxas. O Vikings Pub permanece candidato draft; evento confirmado em página oficial da casa. [PagTickets](https://vikingspubbrasilia.pagtickets.com.br/1112-sexta-feira-banda-venosa-the-reds__27249/)



### Complemento da varredura de quarta-feira — 02/12

**Sete eventos confirmados adicionados ao seed:**

- **Distorsão — O Grave Muda Tudo**, sexta **04/12**, 21h–05h, Complexo Fora do Eixo/SAAN; Henry TH Hanai, Tr BEAT, Samon Pessoa, Kazais Costa e Youssef. [Sympla](https://www.sympla.com.br/evento/distorsao-04-de-dezembro/3655113)
- **Sábadô no Oscarito**, sábado **05/12**, 18h–02h, SIG; DJ Primo, Boteco do Clima, Enzo & Rafael e Banda Dexcomplica. A página informa taxa antecipada de R$ 20 para happy hour até 21h e complemento após esse horário. [Sympla](https://www.sympla.com.br/evento/sabado-no-oscarito/3671909)
- **Seasons — Mandelão da Seasons**, sábado **05/12**, 23h–02h, Infinu/Asa Sul; DJ Samon Pessoa e DJ Dez. Fonte oficial Shotgun indexada; abertura direta não repetida por limite de páginas. [Shotgun](https://shotgun.live/pt-pt/events/seasons)
- **The 80s X 90s — Fantasy Party, Episódio 3**, sábado **05/12**, 20h–02h, Galpão 17/Guará; festa temática com DJ Wendel Sousa e VJ/DJ Wellington. Fonte oficial Sympla indexada. [Sympla](https://www.sympla.com.br/evento/lgc/3563598)
- **Sambinha da Vila — 05/12**, sábado **05/12**, 18h–02h, Minas Brasília Tênis Clube/Asa Norte; roda de samba 360º. O espaço continua como candidato draft, mas a página oficial confirma a edição e o ingresso. [Sympla](https://www.sympla.com.br/evento/sambinha-da-vila-05-12/3670948)
- **UPUPA — House Edition**, sábado **05/12**, 20h–04h, Estação Beira Lago/Setor de Clubes Sul; Bavok, Laura Solar, Truecall, Yan Vargas e Zaranza. O espaço continua como candidato draft. [Sympla](https://www.sympla.com.br/evento/lgc/3611747)
- **Gafieira à Beira-Lago**, domingo **06/12**, 15h–23h45, Estação Beira Lago; Banda Coisa Nossa, Célia Rabelo e DJs convidados. O espaço continua como candidato draft. [Sympla](https://www.sympla.com.br/evento/gafieira-a-beira-lago/3617474)

**Dois eventos adicionados como pending_review, sem publicação na agenda pública:**

- **We The Funk**, quinta **03/12**, Contexto: cabeçalho da página indica 18h, enquanto o texto descreve início “a partir das 21h”. O conflito de horário exige confirmação antes de publicar. [Sympla](https://www.sympla.com.br/evento/we-the-funk-03-12-varanda-do-contexto-o-funk-e-nosso/3667160)
- **Pagode do GB — Good Smoke**, sexta **04/12**, 17h30–23h45, Pro DF: página oficial informa Pagode do GB, Papel Marchê, Degradê, Samba e Magia e DJ Pablo Gomes. Good Smoke não consta entre os estabelecimentos publicados; não foi criado perfil porque a descoberta desta rodada já cobriu Planaltina-GO e Park Way. Mantido em revisão até deduplicação e validação do estabelecimento. [Sympla](https://www.sympla.com.br/evento/pagode-do-gb-good-smoke-04-12/3661711)

**Outros sinais externos ainda pendentes de vinculação:** Bagaço da Laranja na Espelunca (05/12, horário não recuperado); Festival do Ninjas Sushi na Pizzaria São Paulo (06/12, 11h–16h); Ju Marques no Amsterdam Bar (05/12, 20h–03h); Sexta Gode na Ascade (04/12, 20h–06h); e Ensaio do Leozinho no Rasco Boteco e Brasa (04/12, com divergência textual de data no corpo da página). Nenhum foi associado a estabelecimento publicado ou inserido no seed.

**Revalidações:** Sábado Mágico de 05/12 permanece pendente pela sobreposição de horário/local com a divulgação da FeijoADA; a página oficial foi reaberta e confirma a programação, mas não resolve se é uma edição distinta. CURRAL foi reaberto inadvertidamente nesta rodada, sem alteração dos dados já registrados.

**Supabase:** foram registradas 10 fontes oficiais de eventos e 10 checks em data_sources/agenda_source_checks. A tabela public.events permanece com 60 registros históricos (49 expired, 3 draft, 8 pending_review), zero eventos futuros e zero eventos futuros publicados; nenhum conteúdo foi inserido diretamente em public.events.

### Revalidados sem duplicação

- **Deu Mó Bailão**, 04/12, Contexto — já estava no seed da PR.
- **Surra de Modão no SamamBar — Sextou**, 04/12 — já estava no seed da PR.
- **MOLHADÊRA**, 06/12, Complexo Fora do Eixo — já estava no seed.
- **CURRAL — Surra de Modão**, 05/12, Cais do Lago — já estava no seed.
- **Sábado Mágico**, 05/12, Contexto — continua em `pending_review` por possível sobreposição com divulgação de FeijoADA no mesmo horário/local.
- **Nojo de Farra**, 04/12, já consta no seed no mesmo local e tem horário sobreposto a Lacre 001 (19h–03h versus 22h–06h). A página do Nojo não abriu nesta rodada; os dois anúncios têm títulos e fontes diferentes. Mantidos sem alteração e sinalizados para confirmação operacional do local. Nenhum evento foi cancelado ou expirado nesta rodada. A tabela `public.events` continua com **60 registros, zero futuros e zero futuros publicados**; nenhum evento foi inserido diretamente nela.

## Descoberta de estabelecimentos — Planaltina-GO e Park Way

- **L'Assisi Pizzaria — Planaltina-GO**: RestaurantGuru atualizado há 6 dias registra a pizzaria, endereço QA 03, MC Loja 01, CEP 73752-103 e avaliação Google 4,7/5 (1.002 avaliações). A ficha cita @lassisipizzaria, mas o perfil direto não abriu; telefone e Instagram foram omitidos. Preparado como **draft**. [RestaurantGuru](https://restaurantguru.com/LASSISI-PIZZARIA-Planaltina)
- **Poucas e Boas Restaurante Grill — Planaltina-GO**: Solutudo informa CNPJ ativo, atividade de restaurante e endereço QC 03, MC Lote 25C, Setor Oeste, CEP 73750-230; ficha de negócio também apresenta avaliações e horário. Telefones divergem entre fontes; omitidos. Preparado como **draft**. [Solutudo](https://www.solutudo.com.br/empresas/go/planaltina-goias/restaurantes/cafe-bistro-poucas-e-boas-ltda-36643835)
- Caverna Drinks e Petiscos, Biroska Restaurante e Choperia, Bico de Brasa e La Casa Pizzaria já constam como candidatos/drafts; nenhum foi duplicado.
- No Park Way, a busca retornou principalmente salões e espaços voltados a casamentos/eventos sociais. Nenhum novo bar/restaurante teve fonte e identidade suficientes para draft nesta rodada; Escola da Costela já está em draft.

## GitHub, CI e publicação

- Reutilizada a **PR #163**, ainda draft e sem merge. Atualizados os seeds de eventos e estabelecimentos, os testes correspondentes e este relatório.
- O head final deste relatório ainda precisa de CI e Preview próprios; resultados de commits anteriores não são usados como prova.
- **Sem merge, sem escrita de conteúdo em produção e sem publicação em redes sociais.** Nenhum estabelecimento foi contatado.

## Complemento final — Luziânia/GO (02/12)

- **Novo candidato em draft: Eclipse Lounge Bar**, região Luziânia · Entorno. Endereço: Avenida JK, Quadra 15, Lote 12 — Jardim Jockey Clube/Ipê, Luziânia/GO, 72850-725. Páginas oficiais da Sympla identificam a casa como local e produtora, descrevem drinks, narguilé e música e mostram atividade em 2026; a ficha comercial de mapas corrobora o endereço. O perfil foi acrescentado ao seed como `draft`, sem Instagram, telefone ou preço inventados.
- **NINGUÉM É DE NINGUÉM — 2ª Edição**, sábado **05/12**, 22h–05h de domingo, Eclipse Lounge Bar. Página oficial: [Sympla](https://www.sympla.com.br/evento/ninguem-e-de-ninguem-2-edicao/3657735). Incluído no seed como `pending_review`, fora da agenda pública, porque o estabelecimento ainda está em draft. Preço não aparece no conteúdo indexado.
- **Ressaca do Silva**, sábado **05/12**, Jardim Ingá: página oficial [Sympla](https://www.sympla.com.br/evento/ressaca-do-silva/3667261) apresenta conflito entre metadados (21h–17h do dia seguinte) e descrição (a partir das 14h; portões às 21h), além de informar que o endereço será divulgado no dia. Mantido apenas como lead pendente; não foi incluído no seed.
- A busca em Brasilinha/Planaltina-GO e Luziânia não duplicou Caverna Drinks, Quiosque Maranhense, Sushi Ingá Prime, L'Assisi ou Poucas e Boas: os quatro últimos/primeiros já constam na fila de drafts desta PR ou no Supabase. Nenhum novo perfil foi publicado.
- Três fontes foram registradas em `data_sources` e três checks `baseline` em `agenda_source_checks` para Eclipse Lounge Bar, NINGUÉM É DE NINGUÉM e Ressaca do Silva. Não houve escrita nas tabelas de conteúdo `public.establishments` ou `public.events`.
- Após o complemento, o seed passa a **67 eventos — 60 publicados e 7 pending_review** e **25 candidatos de estabelecimentos em draft**. A página pública de produção `/fim-de-semana` ainda exibe 27–29/11; a atualização da agenda permanece somente na PR/Preview, sem merge ou publicação em produção.
- A validação CI/Preview deve ser conferida novamente no head que incluir este complemento; resultados do commit anterior não serão usados como prova.
