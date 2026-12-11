# Operação diária Noite DF — 07/12/2026

Fuso: America/Sao_Paulo. Execução de segunda-feira; varredura especial de quarta-feira não se aplica hoje.

## Base e cobertura

- Supabase: **104 estabelecimentos publicados em 22 regiões**.
- Fontes cadastradas: **489**; verificações de fontes: **971**.
- Cobertura após esta rodada: **95/104** estabelecimentos com ao menos uma verificação nos últimos 7 dias; **16/104** nas últimas 24 horas. Restam 9 sem verificação na janela de 7 dias.
- Lote de 10 estabelecimentos, selecionado pela fila de verificações mais antigas: Ticiana Werner Wine Bar, Mormaii Surf Bar, Same Same, Manzuá, Patú Anú Park Way, P.Ovo, Pança Cheia, Galpão dos Brutos, Moema Pizzaria e Horus Eventus.
- Foram registrados **12 checks de fonte** para os 10 estabelecimentos: 8 `ok`, 2 `changed` e 2 `error`.
- Nenhum estabelecimento foi despublicado ou teve dados cadastrais alterados nesta rodada.

## Resultado por fonte

- **Ticiana Werner Wine Bar:** página oficial de música ao vivo atualizada; agenda datada de 07 a 12/12, todos os dias das 19h30 às 23h. Seis apresentações preparadas no seed. Couvert divulgado: R$ 18 nas áreas de varanda, wine bar e restaurante; demais ambientes sem cobrança.
- **Mormaii Surf Bar:** ficha oficial do Pontão confirma shows diários de pop, rock e surf music a partir das 20h, sem datas individuais. Não criar eventos datados a partir dessa informação genérica.
- **Same Same** e **Manzuá:** fichas oficiais do Pontão acessíveis; operação e horários confirmados, sem agenda de eventos datados.
- **Patú Anú Park Way:** site oficial confirma espaço de eventos com capacidade divulgada de até 300 convidados; sem agenda pública datada.
- **P.Ovo:** site oficial e cardápio acessíveis; sem agenda pública datada.
- **Pança Cheia:** ficha Comida di Buteco confirma endereço na Quadra 13, telefone e horários; sem agenda futura datada.
- **Galpão dos Brutos:** perfil oficial do Instagram não abriu nesta rodada. Manter como fonte com erro de acesso; não classificar como privado/inexistente. Histórico de inatividade continua sendo motivo para não anunciar evento sem flyer atual.
- **Moema Pizzaria:** Instagram não abriu; Solutudo confirma cadastro empresarial ativo, endereço na Avenida Independência, Quadra 23, Lote 6, Loja 1, e telefone. Nenhuma agenda futura datada localizada.
- **Horus Eventus:** site oficial confirma casa de festas na Quadra 08, Conjunto A, Lote 17, Sobradinho; sem agenda pública datada.

## Eventos preparados

Seis apresentações da agenda oficial do Ticiana Werner foram adicionadas a `data/seeds/events-2026-11-15.ts`:

| Data | Artista | Horário |
|---|---|---|
| 07/12, segunda | Breno | 19h30–23h |
| 08/12, terça | Will Oliver | 19h30–23h |
| 09/12, quarta | Rosana Brown | 19h30–23h |
| 10/12, quinta | Bee | 19h30–23h |
| 11/12, sexta | Marrí | 19h30–23h |
| 12/12, sábado | Daniel Valadão | 19h30–23h |

Fonte oficial: https://www.ticianawerner.com.br/musica.php

Os seis registros usam a data de verificação 07/12/2026, status editorial `published` no seed e expiração no horário de encerramento. Os registros paralelos criados na fila `event_candidates` foram marcados como `duplicate` para manter o seed como registro canônico e evitar duplicação. Dois eventos da Birosca encontrados na mesma pesquisa já estavam no seed da PR #163 e também foram marcados como duplicados na fila.

Três candidatos pendentes relativos a eventos de 06/12 (Benza no P10, Domingou no Oscarito + Final da Copa do Brasil e MOLHADÊRA) foram encerrados como `rejected`, com nota de que já haviam passado; isso evita publicação tardia.

## GitHub, CI e publicação

- Atualizada a PR **#163** (branch `agenda/2026-11-20-cpx-oscarito`), sem merge.
- Arquivos alterados nesta rodada: seed de eventos, teste do seed e teste do fallback da agenda pública.
- O teste do seed foi ajustado de 74 para 80 eventos e passou a validar a origem, data e horário das seis apresentações novas.
- O teste do fallback verifica que os seis eventos entram no caminho usado pela agenda pública quando o Supabase não fornece eventos editoriais.
- CI do head atual: **em andamento** no momento do registro.
- Vercel Preview do head atual: **QUEUED**; builds anteriores dos commits intermediários também estavam em fila/andamento.
- Produção permanece **READY** em `main`, commit `2c79eadbebb7303d62c7488e4150c16d27c268a3`. **Sem merge, deploy de produção ou publicação social.**
- Nenhum estabelecimento foi contatado.

## Próxima execução

Retomar os 9 estabelecimentos sem check nos últimos 7 dias, mantendo o limite de 10 por rodada e combinando a fila mais antiga com a rotação dos perfis prioritários. Na quarta-feira, ampliar a busca de flyers para quinta a domingo e início da semana seguinte.
