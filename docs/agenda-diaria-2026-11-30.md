# Operação diária Noite DF — 30/11/2026

## Base, rotação e checkpoint

- Supabase: **104 estabelecimentos publicados em 22 regiões**.
- Cobertura calculada a partir do último `agenda_source_checks` por estabelecimento publicado: **86/104** com check nos últimos 7 dias, **17/104** nas últimas 24 horas e **18/104** pendentes de check recente.
- Após esta rodada: **458 `data_sources` e 805 `agenda_source_checks`**. Foram acrescentados 14 checks: 12 referentes ao lote de dez estabelecimentos, um vínculo da fonte Sympla ao estabelecimento UK Music Hall e um check do candidato Dom Muster. Foram criadas cinco fontes (três registros Google Business/Maps, uma fonte Sympla associada ao UK Music Hall e uma fonte Linktree para o candidato).
- O mecanismo de checkpoint existente foi usado; nenhuma tabela ou schema foi alterado. Não houve escrita direta de estabelecimentos ou eventos nas tabelas de conteúdo.

## Lote auditado — dez estabelecimentos

| Estabelecimento | Região | Resultado |
|---|---|---|
| Bar do Batata | Planaltina | Econodata acessível, mas o resultado do Google Business aponta Posto Paraíso/DF-130 e conflita com o endereço empresarial anterior Rodovia DF-230, 1. Manter endereço pendente de reconciliação. |
| Bar do Chaguinha | Ceilândia | Restaurant Guru e Google Business identificam QNM 22 Casa 04; endereço coincide com o cadastro. Sem agenda futura datada. |
| Bar do Luis | Ceilândia | Resultado Google Business aponta St. N QNN 26, diferente de EQNM 34/36 no cadastro. Possível homônimo; não consolidar nem alterar. |
| Bar Responsa | Asa Sul | Site oficial confirma CLS 202, feijoada sexta/sábado e música ao vivo diária. Não informa datas futuras específicas no conteúdo acessível. |
| Boteco da Madá | Taguatinga | Linktree oficial confirma endereço e canais. Último evento encontrado é de 22/11; sem agenda futura confirmada. |
| Club 904 | Asa Sul | URL da Resident Advisor abriu página genérica. Google Business sinaliza possível fechamento permanente, sem confirmação oficial; manter publicado e encaminhar para revisão editorial. |
| Parque de Exposições Granja do Torto | Granja do Torto | Página da OAB/DF identifica o local e endereço PqEAT. Evento exibido é antigo; nenhuma agenda futura localizada. |
| Outback Steakhouse — JK Shopping | Taguatinga | Site oficial confirma unidade, endereço e horários. Sem agenda de entretenimento futura; cadastro permanece válido como restaurante. |
| UK Music Hall | Asa Sul | Página oficial Sympla revalidada; evento TEMPORIUM em 10/12, 20h–03h, no UK Music Hall, 411 Sul, com Strangeways e Dr. Rock. |
| Vila Madalena Bar Etc | Planaltina | Sluurpy confirma EQ 03/04 Loja 02, telefone e horários; ficha foi atualizada em 05/06/2025 e é antiga. Sem agenda futura datada. |

Foram registrados **14 checks** nesta execução: 9 `ok`, 4 `changed` e 1 `error`. Os estados `changed` e `error` representam divergência ou limitação de fonte, não autorização para alterar ou despublicar perfis.

### Instagram

A base registra **33 URLs distintas** de Instagram para estabelecimentos. Últimos estados disponíveis: 26 `error`, 3 `blocked`, 2 `http_error` e 2 sem check. Nenhum perfil foi classificado como privado ou inexistente sem evidência. Nenhuma página de Instagram foi aberta diretamente neste lote.

## Eventos

- **TEMPORIUM 2ª edição — O tempo passa, a música continua**: quinta-feira, **10/12/2026**, 20h–03h de 11/12, UK Music Hall, SHCS CLS 411, Asa Sul. Atrações: Strangeways e Dr. Rock. [Página oficial Sympla](https://www.sympla.com.br/evento/temporium-2o-edicao-o-tempo-passa-a-musica-continua/3652189).
- O evento já existia no seed da PR #163; não foi duplicado. A data de verificação da fonte foi atualizada para 30/11/2026.
- Nenhum outro evento futuro com data, horário de início e local confirmados foi localizado nos outros nove estabelecimentos do lote. A programação diária do Bar Responsa não foi convertida em evento sem data.
- `public.events` permanece com **60 registros: 49 expired, 3 draft e 8 pending_review**. Há **zero eventos futuros** e **zero eventos futuros publicados** nessa tabela. Os eventos preparados no seed/PR não foram inseridos diretamente no Supabase.

## Descoberta de estabelecimentos — Samambaia e Valparaíso

- **Dom Muster Cozinha e Bar — Samambaia**: novo draft preparado no seed da PR #163. Linktree oficial confirma nome, QS 106, Loja 01, cardápio, reservas e links de eventos. A Sympla confirma evento recente em 28/11, já encerrado; ele não foi adicionado como evento futuro. Não foi inferido telefone, Instagram ou faixa de preço.
- Deduplicação no Supabase: SamamBar já está publicado e Saguari Gastro House já consta como `pending_review`; Dom Muster não foi encontrado por nome, slug ou endereço.
- **Babylon Delicatessen** permanece candidato, pois o próprio site informa pré-abertura e estrutura ainda em finalização.
- Em Valparaíso, Dom Marv, Marachopp e Barra Beach já constam como drafts. Outros resultados (Prime Gastrobar, Bateco.com, Quintal do Sucupira e similares) não receberam draft por falta de fonte oficial independente ou confirmação suficiente de atividade/endereço.
- Nenhum novo estabelecimento foi inserido diretamente no Supabase.

## Continuidade

Próximo lote sugerido pelo estado atual do banco, em ordem de check mais antigo e equilíbrio regional:
1. Fogão Goiano — Sobradinho
2. Bardot Music Bar — Taguatinga
3. Fiel Bar e Distribuidora — Taguatinga
4. SHOT Rock Bar — Taguatinga
5. Pipa Drinks Águas Claras — Águas Claras
6. Birosca do Conic — Asa Sul
7. Clube AQUA — Cidade Ocidental · Entorno
8. Trends Pub — Gama
9. Bendito Bar — Planaltina
10. Brasileirinho Bar e Restaurante — Sobradinho

Restam **18 estabelecimentos** sem check nos últimos 7 dias; a próxima execução deve respeitar o limite de dez e continuar do lote acima.

## GitHub e publicação

- Alterações preparadas na **PR #163**, mantida em draft: Dom Muster como candidato draft, atualização da verificação do evento TEMPORIUM e testes correspondentes.
- Nenhum merge, deploy de produção, publicação em redes sociais ou contato com estabelecimentos foi realizado.
- CI e Preview devem ser conferidos para o novo commit; READY de Preview não representa publicação em produção.
