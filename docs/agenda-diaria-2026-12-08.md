# Operação diária Noite DF — 08/12/2026

Fuso: America/Sao_Paulo. Execução de terça-feira. Limite de dez estabelecimentos respeitado.

## Base e cobertura
- Supabase: 104 estabelecimentos publicados em 22 regiões; 489 fontes cadastradas e 993 verificações após a rodada.
- Cobertura por última verificação registrada em qualquer fonte do estabelecimento: 94/104 nos últimos sete dias; 24/104 nas últimas 24 horas; 10 sem check nos últimos sete dias.
- Lote de dez: Arena Adega dos Amigos (Ceilândia), CB7 (Sobradinho), Bar do Chaguinha (Ceilândia), Parque de Exposições Granja do Torto, Bar do Batata (Planaltina), Vila Madalena Bar Etc (Planaltina), Outback JK Shopping (Taguatinga), Chácara BWR (Jardim Ingá), IVV Swinebar (Asa Norte) e Contexto Bar (Setor de Clubes Sul).
- Dez checks gravados: sete fontes acessíveis e três erros de acesso. Nenhum cadastro ou status de publicação foi alterado.

## Resultado das fontes
- Arena Adega: Sympla acessível; evento Biu do Piseiro em 28/11 já passado.
- CB7: página Sympla não abriu; sem inferir fechamento.
- Bar do Chaguinha: Restaurant Guru acessível, com ficha, telefone, endereço e horário; fonte secundária, sem agenda futura.
- Granja do Torto: página OAB/DF acessível, mas só mostra registro de 10/09; não comprova agenda atual.
- Bar do Batata: link do Google Maps não abriu.
- Vila Madalena Bar Etc: diretório acessível, mas informa atualização em 05/06/2025; evidência antiga.
- Outback JK Shopping: site oficial confirma unidade, endereço, telefone e horário.
- Chácara BWR: site informado não abriu; não classificar como fechado.
- IVV Swinebar: site oficial abriu, mas renderização textual limitada.
- Contexto: Linktree oficial acessível, porém a lista de ingressos ainda aponta para datas de 24–28/11 e Réveillon. A agenda atual foi confirmada em páginas oficiais da Sympla.

Instagram: nenhuma página de Instagram foi aberta nesta rodada. A base tem 30 URLs distintas de Instagram preenchidas. Nos registros de fonte associados, o último estado agregado é 25 error, 6 blocked e 2 sem check; isso não autoriza classificar perfis como privados ou inexistentes.

## Eventos confirmados — páginas oficiais Sympla
Sete eventos futuros foram confirmados e adicionados ao seed canônico, com data, horário e local:
- 09/12, 18h–02h — Surra de Modão + Cardápio em Dobro, Contexto Bar, Setor de Clubes Sul; Juliana Fer; promoção em combos, petiscos e drinks das 18h às 21h. https://www.sympla.com.br/evento/surra-de-modao-cardapio-em-dobro-09-12-varanda-do-contexto/3665923
- 10/12, 18h–04h — We The Funk + Aaron Modesto, Contexto Bar. https://www.sympla.com.br/evento/we-the-funk-10-12-varanda-do-contexto-o-funk-e-nosso/3667163
- 10/12, 21h–02h — Quintas Intenções | Wine Sessions, Oscarito/SIG; Amaral 2k, DJ Mafra e Bloco Eduardo e Mônica; R$ 40 antecipado / R$ 50 na hora. https://www.sympla.com.br/evento/quintas-intencoes-no-oscarito/3677455
- 11/12, 18h–04h — Deu Mó Love, Contexto Bar; Grupo Doze Por Oito e DJs residentes. https://www.sympla.com.br/evento/deu-mo-love-11-12-varanda-do-contexto/3665666
- 11/12, 19h–02h — Sextanejada, Oscarito/SIG; DJ MJay, Trio Sertanejada e Surra de Modão; taxa antecipada R$ 20 até 21h e complemento depois. https://www.sympla.com.br/evento/sextanejada-no-oscarito/3677432
- 11/12, 21h–05h — Hoje Pode, Complexo Fora do Eixo/SAAN; Felipe Nunes e DJs. https://www.sympla.com.br/evento/hoje-pode-11-de-dezembro/3664483
- 12/12, 21h–05h — Boteco do CPX convida Thauane, Complexo Fora do Eixo/SAAN. https://www.sympla.com.br/evento/boteco-do-cpx-convida-thauane-12-de-dezembro/3672834

Forró na Varanda (08/12, 18h–01h) já está no seed da PR #163 e foi revalidado sem duplicação. TEMPORIUM no UK Music Hall também já estava registrado. A tabela public.events segue sem eventos futuros; nenhum evento foi gravado diretamente nela.

## GitHub e publicação
- PR #163 foi reutilizada e atualizada em draft. Os sete eventos acima foram adicionados a `data/seeds/events-2026-11-20.ts`; os testes do seed e do fallback público foram atualizados para 74 registros (67 publicados e 7 pendentes). Os três novos estabelecimentos também foram adicionados ao seed de locais como drafts, totalizando 28 candidatos.
- Head final do ciclo de alterações: `ef2109932b872a6cc12f39e50a20541d7f21793c`. O CI do GitHub não retornou workflow para este head; o Preview Vercel deve ser aguardado e ainda não foi validado. Sem merge, deploy de produção, postagens sociais ou contato com estabelecimentos.

## Continuidade
- Checkpoint durável: dez verificações de fonte no Supabase.
- Próxima rodada: continuar a fila pelos estabelecimentos mais antigos sem check, sem repetir o lote de hoje, e revalidar cinco prioritários em rodízio. Auditoria integral permanece pendente.


## Descoberta de novos estabelecimentos — Planaltina-GO e Luziânia
Deduplicação por nome, slug, endereço e telefone no Supabase e nos seeds atuais não encontrou correspondências para os três candidatos. Foram preparados como **drafts** em `data/seeds/places-2026-11-20.ts`, sem publicação:
- **Prosa Gastrobar** — Quadra 17, MR 04, Lote 17, Loja 02, Setor Norte, Planaltina-GO; telefone (61) 99571-2043. Brasilinha Digital informa atualização em 04/12/2026 e horários de segunda a sexta 10h30–23h, sábado 10h30–15h. A página direta não abriu, então permanece draft para revisão.
- **Espetaria do Leitão** — Rua Padre Domingos, Qd. 34, Lt. 1B, Centro, Luziânia-GO; (61) 99807-9453. Descubra Luziânia e Restaurant Guru corroboram identidade, endereço, telefone e horário; registro empresarial ativo também localizado.
- **Cabana Bar e Petiscaria** — Rua Dr. João Teixeira, 645, Qd. 72, Lt. 24, Loja 01, Centro, Luziânia-GO; (61) 98546-3026. Restaurant Guru e Waze corroboram ficha/localização; registro empresarial ativo localizado. Mantido draft por depender de revisão cadastral final.
- **Espaço do Cowboy** não foi incluído: diretório local sugere operação, mas consulta cadastral pública indica situação inapta desde 05/06/2026; conflito exige revisão.
- **Caverna Drinks**, **Forneria D'oro** e **Mió Restaurante, Sushi e Bar** já estavam em draft e não foram duplicados.
