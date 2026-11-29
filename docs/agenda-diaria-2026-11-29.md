# Operação diária Noite DF — 29/11/2026

## Resumo verificável

- Supabase: **104 estabelecimentos publicados em 22 regiões**.
- A trilha do dia 29/11 já continha **25 checks em 22 estabelecimentos publicados**, com 10 `ok`, 9 `error`, 2 `baseline`, 1 `http_error` e 3 `changed`. Não foi aberto outro lote após a leitura inicial para evitar ampliar a auditoria além do limite de 10 perfis por execução.
- Cobertura acumulada: **88/104** com check nos últimos 7 dias; **22/104** nas últimas 24 horas; **16/104** permanecem sem check recente.
- As 22 fichas verificadas hoje cobrem Águas Claras, Asa Norte, Asa Sul, Ceilândia, Lago Sul, Planaltina, Plano Piloto, SIG, Sobradinho e Taguatinga.
- O lote focal de 10 estabelecimentos registrado às 08h39 (horário local) foi: Moema Pizzaria — Planaltina; Temporâneo (AABB); Oscarito Brasília; Narguimania Show Bar; Pança Cheia; Arena Mané Garrincha; Galpão Zero 8; Galpão dos Brutos; Oito Gastrobar; Macaco Velho Chopp Bar. Foram 13 checks de fonte para esses 10 perfis.

## Instagram e acessibilidade das fontes

- 32/104 estabelecimentos têm Instagram preenchido, correspondendo a 31 URLs distintas.
- Último estado por URL: **26 error**, **3 blocked**, **2 http_error**. Não há URL com último estado `ok` nesta amostra; nenhum perfil foi classificado como privado ou inexistente.
- Falhas diretas registradas para Moema Pizzaria, Oscarito, Narguimania, Galpão Zero 8 e Galpão dos Brutos não significam que os perfis sejam privados ou tenham sido encerrados.
- Oito Gastrobar: espelho FindGlocal acessível, com publicações visíveis até 13/06/2026, sem agenda recente. Pança Cheia: Comida di Buteco confirma endereço, telefone e funcionamento, sem agenda datada futura. Temporâneo: AABB informa encerramento da temporada em 24/04/2026; menção secundária a Réveillon não confirma reabertura. Macaco Velho: cadastro empresarial confirma endereço em Águas Claras; um evento passado com endereço divergente não foi associado ao perfil.
- Galpão dos Brutos continua sem programação atual confirmada. Não foi associada programação da Rota do Piseiro ao Bar LG, pois não apareceu flyer atual que confirme essa relação.

## Eventos confirmados preparados na PR

Quatro eventos futuros foram acrescentados ao seed, com data, horário de início, local e página oficial confirmados:

1. **Surra de Modão + Cardápio em Dobro** — quarta, 02/12, 18h–02h, Contexto Bar e Restaurante / Setor de Clubes Sul. Marlon, Melão e Júnior Ferreira convidam Juliana Fer; promoção de dobro em combos, petiscos e drinks das 18h às 21h. Fonte: https://www.sympla.com.br/evento/surra-de-modao-cardapio-em-dobro-02-12-varanda-do-contexto/3665912
2. **MOLHADÊRA** — domingo, 06/12, 20h–04h, Complexo Fora do Eixo / SAAN. Line-up publicado: Gustavo Machado, Kaio Vinnicius, Sanchez e Kaca. Fonte: https://www.sympla.com.br/evento/molhadera-06-de-dezembro/3668409
3. **FeijoADA com Amor de Aluguel** — sábado, 12/12, 11h–04h, Contexto / Setor de Clubes Sul. Feijoada a R$ 59,90; segunda feijoada gratuita na compra antecipada; pagode com Amor de Aluguel, VIPs limitados e brinquedoteca. Fonte: https://www.sympla.com.br/evento/feijoada-com-amor-de-aluguel-12-12-varanda-contexto-bar/3667168
4. **Sábado Mágico** — sábado, 26/12, 11h–04h, Contexto / Setor de Clubes Sul. Feijoada, happy hour, pagode e funk, com Amor de Aluguel, BenzaDeus, Nossa Galera e DJs. Fonte: https://www.sympla.com.br/evento/sabado-magico-26-12-varanda-contexto-bar/3667204

Também permanecem no seed, após revalidação, FARRA com Guterres (29/11, 21h–04h, Contexto), Ensaios de Verão (29/11, 16h–01h, Oscarito), MOLHADÊRA (29/11, 20h–04h, Complexo Fora do Eixo), CURRAL — Surra de Modão (05/12, 20h–05h, Cais do Lago), Réveillon Oscarito 2027 (31/12, 21h–06h) e a final da Copa do Brasil (06/12, 16h, Arena Mané Garrincha; sem horário de término publicado). A página oficial da CBF confirma Grêmio x Palmeiras em Brasília: https://www.cbf.com.br/futebol-brasileiro/noticias/copa-brasil-masculino/a/gremio-e-palmeiras-decidem-copa-do-brasil-2026-no-dia-6-de-dezembro-as-16-h

- Seed após a atualização: **48 registros — 45 com status `published` no seed e 3 `pending_review`**. Os três pendentes são Sábado Mágico de 28/11 (possível duplicidade com FeijoADA), Tchau e Bença (divergência entre título e descrição na página oficial) e Vintage Culture (horário/local não confirmados oficialmente).
- Supabase `public.events`: **49 expired, 3 draft e 8 pending_review; zero eventos futuros publicados**. Nenhum evento foi inserido diretamente nessa tabela; os quatro novos eventos permanecem apenas na proposta de seed da PR.
- Pendente externo: Benza convida Filhos de Jorge aponta para Clube de Engenharia, que não é estabelecimento publicado; Piseiro dos Brabus/Fercal continua sem confirmação do organizador.

## Descoberta de estabelecimentos

- **Escola da Costela Park Way** foi preparada como draft, não publicada: endereço SMPW Trecho 3, Quadra 5, telefone (61) 99510-8167 e funcionamento divulgado de sexta a domingo, 11h–16h. Localoria e Google Business/Maps corroboram nome, localização, telefone e categoria. Fonte: https://escola-da-costela-park-way.localoria.com/
- **Churrasquinho do Barbosinha (Gama)** já constava como draft no mesmo seed e não foi duplicado.
- **Sarará Bar e Petiscaria (Gama)** permanece como candidato pendente: diretórios públicos divergem no telefone e o perfil oficial não foi validado diretamente; não foi criado draft.
- Nenhum novo estabelecimento foi inserido diretamente no Supabase.

## Conectores, GitHub e publicação

- Conectores: 14 `active`, 3 `needs_attention`. A URL de Quintal da Tia Sandra registrou `REDIRECT_BLOCKED`; Alfredo's Pizzaria tem dois conectores `FEED_TOO_LARGE`; Sauz tem `HTTP_404`. Nas últimas 24 horas, a tabela registra 52 execuções `succeeded` e 4 `failed`.
- Reutilizada a **PR #163**, ainda aberta em draft e sem merge. O CI #710 falhou porque o texto “encerramento não informado” da final da Copa do Brasil foi interpretado pelo filtro de placeholders como se o evento inteiro fosse inválido, apesar de data, início e local oficiais. A descrição e o rótulo foram ajustados sem inventar término. O CI #711 então apontou uma segunda asserção de contagem de IDs únicos ainda fixada em 44; ela foi corrigida para 48, e o nome do teste passou a refletir os 45 eventos com status published no seed. Os testes também cobrem os quatro eventos novos e o draft do Park Way.
- O commit atualizado e seu CI/Preview serão conferidos separadamente. O Preview do head anterior estava READY; a produção permanece READY no commit `2c79eadbebb7303d62c7488e4150c16d27c268a3`. Não houve merge, deploy de produção, postagem social ou contato com estabelecimentos.
