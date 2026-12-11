import { afterEach, describe, expect, it, vi } from 'vitest';
import { confirmedEventsNovember20 } from '@/data/seeds/events-2026-11-20';
import { getPublicAgenda } from '@/modules/events/public-agenda';

vi.mock('@/lib/supabase-admin', () => ({
  getSupabaseAdminConfig: () => null,
}));

afterEach(() => vi.useRealTimers());

describe('Agenda diária 02/12/2026', () => {
  it('registra 60 eventos publicáveis e sete eventos pendentes de revisão', () => {
    expect(confirmedEventsNovember20).toHaveLength(74);
    expect(new Set(confirmedEventsNovember20.map((event) => event.id)).size).toBe(74);

    const publishedEvents = confirmedEventsNovember20.filter((event) => event.publicationStatus === 'published');
    const pendingEvents = confirmedEventsNovember20.filter((event) => event.publicationStatus === 'pending_review');
    expect(publishedEvents).toHaveLength(67);
    expect(pendingEvents.map((event) => event.id)).toEqual(['sabado-magico-contexto-2026-11-28', 'tchau-e-benca-complexo-fora-do-eixo-2026-11-27', 'vintage-culture-brasilia-2026-12-11', 'sabado-magico-contexto-2026-12-05', 'we-the-funk-contexto-2026-12-03', 'pagode-do-gb-good-smoke-2026-12-04', 'ninguem-de-ninguem-eclipse-luziania-2026-12-05']);


    const newIds = ["surra-de-modao-contexto-2026-12-09","we-the-funk-contexto-2026-12-10","quintas-intencoes-oscarito-2026-12-10","deu-mo-love-contexto-2026-12-11","sextanejada-oscarito-2026-12-11","hoje-pode-complexo-2026-12-11","boteco-cpx-thauane-complexo-2026-12-12"];
    for (const id of newIds) {
      const event = confirmedEventsNovember20.find((item) => item.id === id);
      expect(event?.publicationStatus).toBe('published');
      expect(event?.source?.verifiedAt).toBe('2026-12-08');
    }
    expect(confirmedEventsNovember20.find((event) => event.id === 'surra-de-modao-contexto-2026-12-09')?.startsAt).toBe('2026-12-09T18:00:00-03:00');
    expect(confirmedEventsNovember20.find((event) => event.id === 'quintas-intencoes-oscarito-2026-12-10')?.endsAt).toBe('2026-12-11T02:00:00-03:00');
    expect(confirmedEventsNovember20.find((event) => event.id === 'sextanejada-oscarito-2026-12-11')?.description).toContain('Surra de Modão');
    expect(confirmedEventsNovember20.find((event) => event.id === 'boteco-cpx-thauane-complexo-2026-12-12')?.startsAt).toBe('2026-12-12T21:00:00-03:00');

    const eclipseEvent = confirmedEventsNovember20.find((event) => event.id === 'ninguem-de-ninguem-eclipse-luziania-2026-12-05');
    expect(eclipseEvent?.startsAt).toBe('2026-12-05T22:00:00-03:00');
    expect(eclipseEvent?.endsAt).toBe('2026-12-06T05:00:00-03:00');
    expect(eclipseEvent?.place).toBe('Eclipse Lounge Bar');
    expect(eclipseEvent?.publicationStatus).toBe('pending_review');
    expect(eclipseEvent?.source?.url).toContain('3657735');


    for (const event of publishedEvents) {
      expect(event.startsAt).toBeTruthy();
      expect(event.expiresAt).toBeTruthy();
      if (event.endsAt) expect(event.expiresAt).toBe(event.endsAt);
      expect(event.source?.kind).toBe('official');
      expect(['2026-11-20', '2026-11-21', '2026-11-22', '2026-11-23', '2026-11-24', '2026-11-25', '2026-11-28', '2026-11-29', '2026-11-30', '2026-12-01', '2026-12-02', '2026-12-08']).toContain(event.source?.verifiedAt);
      expect(event.source?.url).toMatch(/^https:\/\//);
      expect(event.publicationStatus).toBe('published');
    }

    const reveillonTexxas = confirmedEventsNovember20.find((event) => event.id === 'reveillon-texxas-prime-2027-2026-12-31');
    expect(reveillonTexxas?.startsAt).toBe('2026-12-31T19:00:00-03:00');
    expect(reveillonTexxas?.endsAt).toBe('2027-01-01T06:00:00-03:00');
    expect(reveillonTexxas?.place).toBe('Texxas Bar');
    expect(reveillonTexxas?.source?.url).toContain('3578484');
  });

  it('inclui os eventos confirmados do lote na agenda pública e usa o line-up atualizado do Oscarito', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-20T09:00:00-03:00'));

    const agenda = await getPublicAgenda();

    const cpx = agenda.find((event) => event.id === 'domingo-cpx-complexo-2026-11-22');
    expect(cpx?.startsAt).toBe('2026-11-22T20:00:00-03:00');
    expect(cpx?.endsAt).toBe('2026-11-23T04:00:00-03:00');
    expect(cpx?.description).toContain('Gustavo Machado');
    expect(cpx?.source?.url).toBe('https://www.sympla.com.br/evento/lgc/3656762');
    expect(cpx?.source?.verifiedAt).toBe('2026-11-21');

    const conexao = agenda.find((event) => event.id === 'conexao-delas-oscarito-2026-11-22');
    expect(conexao?.startsAt).toBe('2026-11-22T09:00:00-03:00');
    expect(conexao?.endsAt).toBe('2026-11-22T12:00:00-03:00');
    expect(conexao?.source?.url).toBe('https://www.sympla.com.br/evento/conexao-delas/3654214');
    expect(conexao?.source?.verifiedAt).toBe('2026-11-21');

    const deuMoLove = agenda.find((event) => event.id === 'deu-mo-love-contexto-2026-11-20');
    expect(deuMoLove?.startsAt).toBe('2026-11-20T18:00:00-03:00');
    expect(deuMoLove?.endsAt).toBe('2026-11-21T04:00:00-03:00');
    expect(deuMoLove?.description).toContain('Artur Campos');
    expect(deuMoLove?.source?.verifiedAt).toBe('2026-11-20');

    const sabadoMagico = agenda.find((event) => event.id === 'sabado-magico-contexto-2026-11-21');
    expect(sabadoMagico?.startsAt).toBe('2026-11-21T11:00:00-03:00');
    expect(sabadoMagico?.endsAt).toBe('2026-11-22T04:00:00-03:00');
    expect(sabadoMagico?.source?.verifiedAt).toBe('2026-11-21');

    const londonAsaSul = agenda.find((event) => event.id === 'london-music-bar-asa-sul-2026-11-20');
    expect(londonAsaSul?.startsAt).toBe('2026-11-20T20:00:00-03:00');
    expect(londonAsaSul?.source?.url).toContain('3659936');

    const londonAguasClaras = agenda.find((event) => event.id === 'london-music-bar-aguas-claras-2026-11-21');
    expect(londonAguasClaras?.startsAt).toBe('2026-11-21T20:00:00-03:00');
    expect(londonAguasClaras?.source?.url).toContain('3659923');
    expect(londonAguasClaras?.source?.verifiedAt).toBe('2026-11-21');


    const girls = agenda.find((event) => event.id === 'girls-just-wanna-rock-fun-london-asa-sul-2026-11-21');
    expect(girls?.startsAt).toBe('2026-11-21T20:00:00-03:00');
    expect(girls?.endsAt).toBe('2026-11-22T03:00:00-03:00');
    expect(girls?.description).toContain('Arthemis');
    expect(girls?.source?.verifiedAt).toBe('2026-11-21');

    const butecada = agenda.find((event) => event.id === 'butecada-sertaneja-new-mercadito-2026-11-21');
    expect(butecada?.startsAt).toBe('2026-11-21T17:00:00-03:00');
    expect(butecada?.endsAt).toBe('2026-11-22T02:00:00-03:00');
    expect(butecada?.source?.url).toContain('3660539');

    const sambinha = agenda.find((event) => event.id === 'sambinha-da-vila-minas-brasilia-2026-11-21');
    expect(sambinha?.startsAt).toBe('2026-11-21T15:30:00-03:00');
    expect(sambinha?.endsAt).toBe('2026-11-22T02:00:00-03:00');
    expect(sambinha?.source?.url).toContain('3656482');

    const choppada = agenda.find((event) => event.id === 'choppada-da-mada-boteco-2026-11-22');
    expect(choppada?.startsAt).toBe('2026-11-22T13:00:00-03:00');
    expect(choppada?.endsAt).toBe('2026-11-22T23:30:00-03:00');
    expect(choppada?.description).toContain('Leozinho');


    const curral = agenda.find((event) => event.id === 'curral-surra-de-modao-cais-do-lago-2026-12-05');
    expect(curral?.startsAt).toBe('2026-12-05T20:00:00-03:00');
    expect(curral?.endsAt).toBe('2026-12-06T05:00:00-03:00');
    expect(curral?.place).toBe('Cais do Lago');
    expect(curral?.source?.url).toContain('3653158');

    const distorsao = agenda.find((event) => event.id === 'distorsao-complexo-2026-12-04');
    expect(distorsao?.startsAt).toBe('2026-12-04T21:00:00-03:00');
    expect(distorsao?.endsAt).toBe('2026-12-05T05:00:00-03:00');
    expect(distorsao?.place).toBe('Complexo Fora do Eixo');
    expect(distorsao?.description).toContain('Henry TH Hanai');
    expect(distorsao?.source?.url).toContain('3655113');

    const sabadoOscarito = agenda.find((event) => event.id === 'sabado-oscarito-2026-12-05');
    expect(sabadoOscarito?.startsAt).toBe('2026-12-05T18:00:00-03:00');
    expect(sabadoOscarito?.endsAt).toBe('2026-12-06T02:00:00-03:00');
    expect(sabadoOscarito?.place).toBe('Oscarito Brasília');
    expect(sabadoOscarito?.description).toContain('Enzo & Rafael');
    expect(sabadoOscarito?.source?.url).toContain('3671909');

    const seasons = agenda.find((event) => event.id === 'seasons-infinu-2026-12-05');
    expect(seasons?.startsAt).toBe('2026-12-05T23:00:00-03:00');
    expect(seasons?.endsAt).toBe('2026-12-06T02:00:00-03:00');
    expect(seasons?.place).toBe('Infinu Comunidade Criativa');
    expect(seasons?.source?.url).toContain('/events/seasons');

    const eighties = agenda.find((event) => event.id === 'the-80s-x-90s-galpao-17-2026-12-05');
    expect(eighties?.startsAt).toBe('2026-12-05T20:00:00-03:00');
    expect(eighties?.endsAt).toBe('2026-12-06T02:00:00-03:00');
    expect(eighties?.place).toBe('Galpão 17');
    expect(eighties?.source?.url).toContain('3563598');

    const sambinhaDec05 = agenda.find((event) => event.id === 'sambinha-da-vila-minas-brasilia-2026-12-05');
    expect(sambinhaDec05?.startsAt).toBe('2026-12-05T18:00:00-03:00');
    expect(sambinhaDec05?.endsAt).toBe('2026-12-06T02:00:00-03:00');
    expect(sambinhaDec05?.place).toBe('Minas Brasília Tênis Clube');
    expect(sambinhaDec05?.source?.url).toContain('3670948');

    const gafieira = agenda.find((event) => event.id === 'gafieira-beira-lago-2026-12-06');
    expect(gafieira?.startsAt).toBe('2026-12-06T15:00:00-03:00');
    expect(gafieira?.endsAt).toBe('2026-12-06T23:45:00-03:00');
    expect(gafieira?.place).toBe('Estação Beira Lago');
    expect(gafieira?.description).toContain('Célia Rabelo');
    expect(gafieira?.source?.url).toContain('3617474');

    const upupa = agenda.find((event) => event.id === 'upupa-estacao-beira-lago-2026-12-05');
    expect(upupa?.startsAt).toBe('2026-12-05T20:00:00-03:00');
    expect(upupa?.endsAt).toBe('2026-12-06T04:00:00-03:00');
    expect(upupa?.place).toBe('Estação Beira Lago');
    expect(upupa?.source?.url).toContain('3611747');

    expect(agenda.some((event) => event.id === 'we-the-funk-contexto-2026-12-03')).toBe(false);
    expect(agenda.some((event) => event.id === 'pagode-do-gb-good-smoke-2026-12-04')).toBe(false);
    expect(agenda.some((event) => event.id === 'ninguem-de-ninguem-eclipse-luziania-2026-12-05')).toBe(false);


    const temporium = agenda.find((event) => event.id === 'temporium-uk-music-hall-2026-12-10');
    expect(temporium?.startsAt).toBe('2026-12-10T20:00:00-03:00');
    expect(temporium?.endsAt).toBe('2026-12-11T03:00:00-03:00');
    expect(temporium?.description).toContain('Strangeways');
    expect(temporium?.description).toContain('Dr. Rock');
    expect(temporium?.source?.url).toContain('3652189');


    const beli = agenda.find((event) => event.id === 'pagode-do-beli-orla-clube-2026-11-21');
    expect(beli?.startsAt).toBe('2026-11-21T16:00:00-03:00');
    expect(beli?.endsAt).toBe('2026-11-22T02:00:00-03:00');
    expect(beli?.description).toContain('DJs Vinny');
    expect(beli?.source?.url).toContain('3657546');

    const forroVitrola = agenda.find((event) => event.id === 'forro-de-vitrola-casa-de-jorge-2026-11-22');
    expect(forroVitrola?.startsAt).toBe('2026-11-22T18:00:00-03:00');
    expect(forroVitrola?.endsAt).toBe('2026-11-22T23:59:00-03:00');
    expect(forroVitrola?.place).toBe('A Casa de Jorge');
    expect(forroVitrola?.source?.url).toContain('3654904');

    const sambaPovoRua = agenda.find((event) => event.id === 'samba-do-povo-da-rua-casa-de-jorge-2026-11-27');
    expect(sambaPovoRua?.startsAt).toBe('2026-11-27T22:00:00-03:00');
    expect(sambaPovoRua?.endsAt).toBe('2026-11-28T01:30:00-03:00');
    expect(sambaPovoRua?.source?.url).toContain('3658614');

    const biuAmsterdam = agenda.find((event) => event.id === 'biu-do-piseiro-amsterdam-2026-11-27');
    expect(biuAmsterdam?.startsAt).toBe('2026-11-27T20:00:00-03:00');
    expect(biuAmsterdam?.endsAt).toBe('2026-11-28T03:00:00-03:00');
    expect(biuAmsterdam?.place).toBe('Amsterdam Bar');
    expect(biuAmsterdam?.source?.url).toContain('3644812');

    const sambinhaOrla = agenda.find((event) => event.id === 'sambinha-na-orla-clube-engenharia-2026-11-27');
    expect(sambinhaOrla?.startsAt).toBe('2026-11-27T20:00:00-03:00');
    expect(sambinhaOrla?.endsAt).toBe('2026-11-28T04:00:00-03:00');
    expect(sambinhaOrla?.description).toContain('Caju Pra Baixo');
    expect(sambinhaOrla?.source?.url).toContain('3649109');

    expect(agenda.some((event) => event.id === 'sabado-magico-contexto-2026-11-28')).toBe(false);

    const feijoadaContexto = agenda.find((event) => event.id === 'feijoada-amor-de-aluguel-contexto-2026-11-28');
    expect(feijoadaContexto?.startsAt).toBe('2026-11-28T11:00:00-03:00');
    expect(feijoadaContexto?.endsAt).toBe('2026-11-29T04:00:00-03:00');
    expect(feijoadaContexto?.admissionNote).toContain('59,90');
    expect(feijoadaContexto?.source?.url).toContain('3626169');

    const tamborzao = agenda.find((event) => event.id === 'tamborzao-orla-clube-engenharia-2026-11-28');
    expect(tamborzao?.startsAt).toBe('2026-11-28T20:00:00-03:00');
    expect(tamborzao?.endsAt).toBe('2026-11-29T04:00:00-03:00');
    expect(tamborzao?.place).toContain('SCES Trecho 1, Lote 7');
    expect(tamborzao?.region).toBe('Setor de Clubes Sul');
    expect(tamborzao?.description).toContain('DJ Zullu');
    expect(tamborzao?.source?.verifiedAt).toBe('2026-11-23');
    expect(tamborzao?.source?.url).toContain('3636339');


    const reveillonSamamBar = agenda.find((event) => event.id === 'reveillon-samambar-2027-2026-12-31');
    expect(reveillonSamamBar?.startsAt).toBe('2026-12-31T20:00:00-03:00');
    expect(reveillonSamamBar?.endsAt).toBe('2027-01-01T06:00:00-03:00');
    expect(reveillonSamamBar?.place).toBe('SamamBar');
    expect(reveillonSamamBar?.description).toContain('Grupo Moleque');

    expect(reveillonSamamBar?.source?.url).toContain('3652554');

    const texxasDomingo = agenda.find((event) => event.id === 'texxas-bar-domingo-top1-2026-11-22');
    expect(texxasDomingo?.startsAt).toBe('2026-11-22T20:00:00-03:00');
    expect(texxasDomingo?.endsAt).toBe('2026-11-23T05:00:00-03:00');
    expect(texxasDomingo?.description).toContain('Gala do Piseiro');
    expect(texxasDomingo?.source?.url).toContain('3656778');

    const aNight = agenda.find((event) => event.id === 'a-night-to-remember-anexo-bz-2026-11-27');
    expect(aNight?.startsAt).toBe('2026-11-27T21:00:00-03:00');
    expect(aNight?.endsAt).toBe('2026-11-28T04:00:00-03:00');
    expect(aNight?.place).toBe('Anexo BZ');
    expect(aNight?.source?.url).toContain('3594013');

    const vertice = agenda.find((event) => event.id === 'vertice-house-complexo-fora-do-eixo-2026-11-28');
    expect(vertice?.startsAt).toBe('2026-11-28T22:00:00-03:00');
    expect(vertice?.endsAt).toBe('2026-11-29T06:00:00-03:00');
    expect(vertice?.place).toBe('Complexo Fora do Eixo');
    expect(vertice?.source?.url).toContain('3657195');

    const dexcomplica = agenda.find((event) => event.id === 'dexcomplica-clube-engenharia-2026-11-28');
    expect(dexcomplica?.startsAt).toBe('2026-11-28T20:00:00-03:00');
    expect(dexcomplica?.endsAt).toBe('2026-11-29T06:00:00-03:00');
    expect(dexcomplica?.place).toBe('Clube de Engenharia de Brasília');
    expect(dexcomplica?.source?.url).toContain('3634141');

    const mikaelen = agenda.find((event) => event.id === 'ticiana-mikaelen-barbosa-2026-11-20');
    expect(mikaelen?.startsAt).toBe('2026-11-20T19:30:00-03:00');
    expect(mikaelen?.source?.url).toBe('https://www.ticianawerner.com.br/musica.php');

    const fernanda = agenda.find((event) => event.id === 'ticiana-fernanda-rabelo-2026-11-21');
    expect(fernanda?.startsAt).toBe('2026-11-21T19:30:00-03:00');
    expect(fernanda?.source?.url).toBe('https://www.ticianawerner.com.br/musica.php');

    const sextanejada = agenda.find((event) => event.id === 'sextanejada-oscarito-2026-11-20');
    expect(sextanejada?.description).toContain('Violada Original às 20h30');
    expect(sextanejada?.description).toContain('Henrique & Ruan às 23h');
    expect(sextanejada?.source?.verifiedAt).toBe('2026-11-20');

    const forroVaranda = agenda.find((event) => event.id === 'forro-na-varanda-contexto-2026-11-24');
    expect(forroVaranda?.startsAt).toBe('2026-11-24T18:00:00-03:00');
    expect(forroVaranda?.endsAt).toBe('2026-11-25T01:00:00-03:00');
    expect(forroVaranda?.place).toBe('Contexto Bar');
    expect(forroVaranda?.source?.url).toContain('3625162');
    expect(forroVaranda?.source?.verifiedAt).toBe('2026-11-22');

    const deuMoLove27 = agenda.find((event) => event.id === 'deu-mo-love-contexto-2026-11-27');
    expect(deuMoLove27?.startsAt).toBe('2026-11-27T18:00:00-03:00');
    expect(deuMoLove27?.endsAt).toBe('2026-11-28T04:00:00-03:00');
    expect(deuMoLove27?.description).toContain('Doze Por Oito');
    expect(deuMoLove27?.source?.url).toContain('3628685');

    const bailao = agenda.find((event) => event.id === 'bailao-2000-externa-2026-11-27');
    expect(bailao?.startsAt).toBe('2026-11-27T22:00:00-03:00');
    expect(bailao?.endsAt).toBe('2026-11-28T05:00:00-03:00');
    expect(bailao?.place).toBe('EXTERNA');
    expect(bailao?.description).toContain('LXKS');
    expect(bailao?.source?.url).toContain('3652711');

    const texxasDomingo29 = agenda.find((event) => event.id === 'texxas-bar-domingo-top1-vespera-feriado-2026-11-29');
    expect(texxasDomingo29?.startsAt).toBe('2026-11-29T20:00:00-03:00');
    expect(texxasDomingo29?.endsAt).toBe('2026-11-30T05:00:00-03:00');
    expect(texxasDomingo29?.place).toBe('Texxas Bar');
    expect(texxasDomingo29?.description).toContain('Gala do Piseiro');
    expect(texxasDomingo29?.source?.url).toContain('3660509');

    const reveillonVbq = agenda.find((event) => event.id === 'reveillon-vbq-2027-2026-12-31');
    expect(reveillonVbq?.startsAt).toBe('2026-12-31T20:00:00-03:00');
    expect(reveillonVbq?.endsAt).toBe('2027-01-01T04:00:00-03:00');
    expect(reveillonVbq?.place).toBe('Villa Butiquim — Samambaia Sul');
    expect(reveillonVbq?.description).toContain('Luiz Marcelo e Matheus');
    expect(reveillonVbq?.source?.url).toContain('3660940');
    expect(reveillonVbq?.source?.verifiedAt).toBe('2026-11-29');
    
    const biuAdega = agenda.find((event) => event.id === 'biu-do-piseiro-adega-dos-amigos-2026-11-28');
    expect(biuAdega?.startsAt).toBe('2026-11-28T20:00:00-03:00');
    expect(biuAdega?.endsAt).toBe('2026-11-29T04:00:00-03:00');
    expect(biuAdega?.place).toBe('Arena Adega dos Amigos');
    expect(biuAdega?.source?.url).toContain('3646093');

    const voaFestival = agenda.find((event) => event.id === 'voa-festival-caixa-cultural-2026-11-27');
    expect(voaFestival?.startsAt).toBe('2026-11-27T19:00:00-03:00');
    expect(voaFestival?.endsAt).toBe('2026-11-29T23:59:00-03:00');
    expect(voaFestival?.place).toBe('CAIXA Cultural Brasília — área externa/estacionamento');
    expect(voaFestival?.description).toContain('Duda Beat');
    expect(voaFestival?.source?.url).toContain('3635345');

    const tchauPending = confirmedEventsNovember20.find((event) => event.id === 'tchau-e-benca-complexo-fora-do-eixo-2026-11-27');
    expect(tchauPending?.publicationStatus).toBe('pending_review');
    expect(tchauPending?.description).toContain('Sexta dos Cria');
    expect(agenda.some((event) => event.id === 'tchau-e-benca-complexo-fora-do-eixo-2026-11-27')).toBe(false);

    const amorDeQuinta = agenda.find((event) => event.id === 'amor-de-quinta-oscarito-2026-11-26');
    expect(amorDeQuinta?.startsAt).toBe('2026-11-26T19:00:00-03:00');
    expect(amorDeQuinta?.endsAt).toBe('2026-11-27T02:00:00-03:00');
    expect(amorDeQuinta?.place).toBe('Oscarito Brasília');
    expect(amorDeQuinta?.source?.url).toContain('/produtor/oscaritobrasilia');

    const sextanejada27 = agenda.find((event) => event.id === 'sextanejada-oscarito-2026-11-27');
    expect(sextanejada27?.startsAt).toBe('2026-11-27T19:00:00-03:00');
    expect(sextanejada27?.endsAt).toBe('2026-11-28T02:00:00-03:00');
    expect(sextanejada27?.place).toBe('Oscarito Brasília');
    expect(sextanejada27?.source?.url).toContain('3664195');

    const conexaoWellness = agenda.find((event) => event.id === 'conexao-wellness-oscarito-2026-11-28');
    expect(conexaoWellness?.startsAt).toBe('2026-11-28T08:00:00-03:00');
    expect(conexaoWellness?.endsAt).toBe('2026-11-28T12:00:00-03:00');
    expect(conexaoWellness?.description).toContain('Clínica Elementar');
    expect(conexaoWellness?.source?.url).toContain('3650907');

    const ensaiosVerao = agenda.find((event) => event.id === 'ensaios-de-verao-oscarito-2026-11-29');
    expect(ensaiosVerao?.startsAt).toBe('2026-11-29T16:00:00-03:00');
    expect(ensaiosVerao?.endsAt).toBe('2026-11-30T01:00:00-03:00');
    expect(ensaiosVerao?.place).toBe('Oscarito Brasília');
    expect(ensaiosVerao?.source?.url).toContain('3664224');

    const sabadoLibertadores = agenda.find((event) => event.id === 'sabado-final-libertadores-oscarito-2026-11-28');
    expect(sabadoLibertadores?.startsAt).toBe('2026-11-28T16:00:00-03:00');
    expect(sabadoLibertadores?.endsAt).toBe('2026-11-29T02:00:00-03:00');
    expect(sabadoLibertadores?.place).toBe('Oscarito Brasília');
    expect(sabadoLibertadores?.description).toContain('Palmeiras x Estudiantes');
    expect(sabadoLibertadores?.source?.url).toContain('3664203');

    const molhadera29 = agenda.find((event) => event.id === 'molhadera-complexo-2026-11-29');
    expect(molhadera29?.startsAt).toBe('2026-11-29T20:00:00-03:00');
    expect(molhadera29?.endsAt).toBe('2026-11-30T04:00:00-03:00');
    expect(molhadera29?.place).toBe('Complexo Fora do Eixo');
    expect(molhadera29?.description).toContain('Sanchez');
    expect(molhadera29?.source?.url).toContain('3663082');

    const grupoAcordi = agenda.find((event) => event.id === 'grupo-acordi-infinu-2026-11-28');
    expect(grupoAcordi?.startsAt).toBe('2026-11-28T17:30:00-03:00');
    expect(grupoAcordi?.endsAt).toBe('2026-11-28T19:30:00-03:00');
    expect(grupoAcordi?.place).toBe('Infinu Comunidade Criativa');
    expect(grupoAcordi?.source?.url).toContain('grupoaacorditocamercedessosa-3');
    expect(grupoAcordi?.source?.verifiedAt).toBe('2026-11-28');

    const saladaSonora = agenda.find((event) => event.id === 'ambar-salada-sonora-trisal-batidao-2026-11-28');
    expect(saladaSonora?.startsAt).toBe('2026-11-28T19:00:00-03:00');
    expect(saladaSonora?.endsAt).toBe('2026-11-29T03:00:00-03:00');
    expect(saladaSonora?.place).toBe('ām.bar');
    expect(saladaSonora?.source?.url).toContain('salada-sonora-x-trisal-batidao');
    expect(agenda.some((event) => event.id === 'salada-sonora-ambar-2026-11-28')).toBe(false);

    const yma = agenda.find((event) => event.id === 'yma-sentimental-palace-infinu-2026-11-28');
    expect(yma?.startsAt).toBe('2026-11-28T20:00:00-03:00');
    expect(yma?.endsAt).toBe('2026-11-28T23:59:00-03:00');
    expect(yma?.place).toBe('Infinu Comunidade Criativa');
    expect(yma?.source?.url).toContain('ymaembsb');

    const farra = agenda.find((event) => event.id === 'farra-guterres-contexto-2026-11-29');
    expect(farra?.startsAt).toBe('2026-11-29T21:00:00-03:00');
    expect(farra?.endsAt).toBe('2026-11-30T04:00:00-03:00');
    expect(farra?.place).toBe('Contexto Bar e Restaurante');
    expect(farra?.source?.url).toContain('3667524');
    expect(farra?.source?.verifiedAt).toBe('2026-11-28');

    const reveillonOscarito = agenda.find((event) => event.id === 'reveillon-oscarito-2027-2026-12-31');
    expect(reveillonOscarito?.startsAt).toBe('2026-12-31T21:00:00-03:00');
    expect(reveillonOscarito?.endsAt).toBe('2027-01-01T06:00:00-03:00');
    expect(reveillonOscarito?.place).toBe('Oscarito Brasília');
    expect(reveillonOscarito?.region).toBe('SIG');
    expect(reveillonOscarito?.admissionNote).toContain('1 kg');
    expect(reveillonOscarito?.source?.url).toContain('3650446');
    expect(reveillonOscarito?.source?.verifiedAt).toBe('2026-11-29');

    const finalCopa = agenda.find((event) => event.id === 'final-copa-do-brasil-2026-mane-garrincha-2026-12-06');
    expect(finalCopa?.startsAt).toBe('2026-12-06T16:00:00-03:00');
    expect(finalCopa?.endsAt).toBeUndefined();
    expect(finalCopa?.expiresAt).toBe('2026-12-07T00:00:00-03:00');
    expect(finalCopa?.place).toBe('Arena Mané Garrincha');
    expect(finalCopa?.region).toBe('Plano Piloto');
    expect(finalCopa?.source?.url).toContain('cbf.com.br');
    expect(finalCopa?.source?.verifiedAt).toBe('2026-11-29');


    const surra02 = agenda.find((event) => event.id === 'surra-de-modao-contexto-2026-12-02');
    expect(surra02?.startsAt).toBe('2026-12-02T18:00:00-03:00');
    expect(surra02?.endsAt).toBe('2026-12-03T02:00:00-03:00');
    expect(surra02?.place).toBe('Contexto Bar e Restaurante');
    expect(surra02?.description).toContain('Juliana Fer');
    expect(surra02?.source?.url).toContain('3665912');

    const molhadera06 = agenda.find((event) => event.id === 'molhadera-complexo-2026-12-06');
    expect(molhadera06?.startsAt).toBe('2026-12-06T20:00:00-03:00');
    expect(molhadera06?.endsAt).toBe('2026-12-07T04:00:00-03:00');
    expect(molhadera06?.place).toBe('Complexo Fora do Eixo');
    expect(molhadera06?.description).toContain('Sanchez');
    expect(molhadera06?.source?.url).toContain('3668409');

    const feijoada12 = agenda.find((event) => event.id === 'feijoada-amor-de-aluguel-contexto-2026-12-12');
    expect(feijoada12?.startsAt).toBe('2026-12-12T11:00:00-03:00');
    expect(feijoada12?.endsAt).toBe('2026-12-13T04:00:00-03:00');
    expect(feijoada12?.place).toBe('Contexto Bar e Restaurante');
    expect(feijoada12?.description).toContain('brinquedoteca');
    expect(feijoada12?.source?.url).toContain('3667168');

    const sabadoMagico26 = agenda.find((event) => event.id === 'sabado-magico-contexto-2026-12-26');
    expect(sabadoMagico26?.startsAt).toBe('2026-12-26T11:00:00-03:00');
    expect(sabadoMagico26?.endsAt).toBe('2026-12-27T04:00:00-03:00');
    expect(sabadoMagico26?.place).toBe('Contexto Bar e Restaurante');
    expect(sabadoMagico26?.description).toContain('BenzaDeus');
    expect(sabadoMagico26?.source?.url).toContain('3667204');

    const deuMoBailao = agenda.find((event) => event.id === 'deu-mo-bailao-contexto-2026-12-04');
    expect(deuMoBailao?.startsAt).toBe('2026-12-04T18:00:00-03:00');
    expect(deuMoBailao?.endsAt).toBe('2026-12-05T04:00:00-03:00');
    expect(deuMoBailao?.place).toBe('Contexto Bar e Restaurante');
    expect(deuMoBailao?.description).toContain('MC Rick');
    expect(deuMoBailao?.description).toContain('Tá Na Medida');
    expect(deuMoBailao?.source?.url).toContain('3660369');
    expect(deuMoBailao?.source?.verifiedAt).toBe('2026-12-01');

    const surraSamambar = agenda.find((event) => event.id === 'surra-de-modao-samambar-2026-12-04');
    expect(surraSamambar?.startsAt).toBe('2026-12-04T18:00:00-03:00');
    expect(surraSamambar?.endsAt).toBe('2026-12-05T03:00:00-03:00');
    expect(surraSamambar?.place).toBe('SamamBar');
    expect(surraSamambar?.description).toContain('Surra de Modão');
    expect(surraSamambar?.source?.url).toContain('3668573');
    expect(surraSamambar?.source?.verifiedAt).toBe('2026-12-01');

    const sabadoMagico05 = confirmedEventsNovember20.find((event) => event.id === 'sabado-magico-contexto-2026-12-05');
    expect(sabadoMagico05?.publicationStatus).toBe('pending_review');
    expect(sabadoMagico05?.startsAt).toBe('2026-12-05T11:00:00-03:00');
    expect(sabadoMagico05?.endsAt).toBe('2026-12-06T04:00:00-03:00');
    expect(sabadoMagico05?.source?.url).toContain('3667184');
    expect(agenda.some((event) => event.id === 'sabado-magico-contexto-2026-12-05')).toBe(false);

    const vikings03 = agenda.find((event) => event.id === 'vikings-pub-lavi-o-bando-2026-12-03');
    expect(vikings03?.startsAt).toBe('2026-12-03T18:00:00-03:00');
    expect(vikings03?.endsAt).toBe('2026-12-04T02:00:00-03:00');
    expect(vikings03?.place).toBe('Vikings Pub Brasília');
    expect(vikings03?.source?.url).toContain('0312-quinta-banda-lavi-o-bando');
    expect(vikings03?.source?.verifiedAt).toBe('2026-12-02');

    const lacre001 = agenda.find((event) => event.id === 'lacre-001-birosca-2026-12-04');
    expect(lacre001?.startsAt).toBe('2026-12-04T22:00:00-03:00');
    expect(lacre001?.endsAt).toBe('2026-12-05T06:00:00-03:00');
    expect(lacre001?.place).toBe('Birosca do Conic Pub');
    expect(lacre001?.source?.url).toContain('lacre-001');
    expect(lacre001?.source?.verifiedAt).toBe('2026-12-02');

    const vikings05 = agenda.find((event) => event.id === 'vikings-pub-dz6-lado-hostil-2026-12-05');
    expect(vikings05?.startsAt).toBe('2026-12-05T18:00:00-03:00');
    expect(vikings05?.endsAt).toBe('2026-12-06T02:30:00-03:00');
    expect(vikings05?.description).toContain('DZ6');
    expect(vikings05?.source?.url).toContain('0512-sabado-dz6');

    const garoto = agenda.find((event) => event.id === 'garoto-circo-dancante-birosca-2026-12-05');
    expect(garoto?.startsAt).toBe('2026-12-05T23:00:00-03:00');
    expect(garoto?.endsAt).toBe('2026-12-06T07:00:00-03:00');
    expect(garoto?.place).toBe('Birosca do Conic Pub / Arena Conic');
    expect(garoto?.source?.url).toContain('05-12-garoto-o-circo-dancante');
    expect(garoto?.source?.verifiedAt).toBe('2026-12-02');

    const pedroSelva = agenda.find((event) => event.id === 'pedro-selva-welcome-to-the-jungle-london-2026-12-05');
    expect(pedroSelva?.startsAt).toBe('2026-12-05T20:00:00-03:00');
    expect(pedroSelva?.endsAt).toBe('2026-12-06T03:00:00-03:00');
    expect(pedroSelva?.place).toBe('London Music Bar — Asa Sul');
    expect(pedroSelva?.source?.url).toContain('3667286');

    const farra06 = agenda.find((event) => event.id === 'farra-guterres-contexto-2026-12-06');
    expect(farra06?.startsAt).toBe('2026-12-06T15:00:00-03:00');
    expect(farra06?.endsAt).toBe('2026-12-07T04:00:00-03:00');
    expect(farra06?.place).toBe('Contexto Bar e Restaurante');
    expect(farra06?.source?.url).toContain('3672213');

    const forro08 = agenda.find((event) => event.id === 'forro-na-varanda-contexto-2026-12-08');
    expect(forro08?.startsAt).toBe('2026-12-08T18:00:00-03:00');
    expect(forro08?.endsAt).toBe('2026-12-09T01:00:00-03:00');
    expect(forro08?.place).toBe('Contexto Bar e Restaurante');
    expect(forro08?.source?.url).toContain('3667151');
    expect(forro08?.source?.verifiedAt).toBe('2026-12-08');

    const vikings11 = agenda.find((event) => event.id === 'vikings-pub-venosa-the-reds-2026-12-11');
    expect(vikings11?.startsAt).toBe('2026-12-11T18:00:00-03:00');
    expect(vikings11?.endsAt).toBe('2026-12-12T02:00:00-03:00');
    expect(vikings11?.description).toContain('Venosa');
    expect(vikings11?.source?.url).toContain('1112-sexta-feira-banda-venosa-the-reds');

    const vintagePending = confirmedEventsNovember20.find((event) => event.id === 'vintage-culture-brasilia-2026-12-11');
    expect(vintagePending?.publicationStatus).toBe('pending_review');
    expect(vintagePending?.startsAt).toBeUndefined();
    expect(agenda.some((event) => event.id === 'vintage-culture-brasilia-2026-12-11')).toBe(false);

  });
});
