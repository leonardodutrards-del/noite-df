import { describe, expect, it } from 'vitest';
import { places } from '@/data/places';
import { additionalPlacesNovember20 } from '@/data/seeds/places-2026-11-20';

describe('Candidatos de estabelecimentos 02/12/2026', () => {
  it('mantém os vinte e cinco candidatos como rascunho até revisão', () => {
    expect(additionalPlacesNovember20).toHaveLength(28);
    expect(additionalPlacesNovember20.map((place) => place.id)).toEqual([
      'london-music-bar-asa-sul',
      'london-music-bar-aguas-claras',
      'new-mercadito-bar-e-restaurante',
      'minas-brasilia-tenis-clube',
      'cais-do-lago',
      'capsula-bar',
      'a-casa-de-jorge-saan',
      'anexo-bz',
      'club-gastrobar-valparaiso',
      'new-khoder-lounge-bar',
      'abencoado-bar-asa-norte',
      'saguari-gastro-house-samambaia',
      'refugio-cozinha-e-bar-samambaia',
      'externa-club-asa-sul',
      'parada-eixo-cozinha-e-bar',
      'biroska-restaurante-choperia-planaltina-go',
      'bico-de-brasa-planaltina-go',
      'la-casa-pizzaria-planaltina-go',
      'churrasquinho-do-barbosinha-gama',
      'escola-da-costela-park-way',
      'dom-muster-cozinha-e-bar-samambaia',
      'bar-toca-disco-cidade-ocidental',
      'lassisi-pizzaria-planaltina-go',
      'poucas-e-boas-restaurante-grill-planaltina-go',
      'eclipse-lounge-bar-luziania',
      'prosa-gastrobar-planaltina-go',
      'espetaria-do-leitao-luziania',
      'cabana-bar-petiscaria-luziania',
    ]);

    const prosa = additionalPlacesNovember20.find((place) => place.id === 'prosa-gastrobar-planaltina-go');
    expect(prosa?.type).toBe('Gastrobar');
    expect(prosa?.region).toBe('Brasilinha · Entorno');
    expect(prosa?.address).toContain('Quadra 17, MR 04');
    expect(prosa?.businessContact?.phone).toBe('+55 61 99571-2043');
    expect(prosa?.source?.verifiedAt).toBe('2026-12-08');
    expect(prosa?.publicationStatus).toBe('draft');

    const espetaria = additionalPlacesNovember20.find((place) => place.id === 'espetaria-do-leitao-luziania');
    expect(espetaria?.type).toBe('Restaurante');
    expect(espetaria?.region).toBe('Luziânia · Entorno');
    expect(espetaria?.address).toContain('Rua Padre Domingos');
    expect(espetaria?.businessContact?.phone).toBe('+55 61 99807-9453');
    expect(espetaria?.source?.url).toContain('observatorioluziense.com.br');
    expect(espetaria?.publicationStatus).toBe('draft');

    const cabana = additionalPlacesNovember20.find((place) => place.id === 'cabana-bar-petiscaria-luziania');
    expect(cabana?.type).toBe('Bar');
    expect(cabana?.region).toBe('Luziânia · Entorno');
    expect(cabana?.address).toContain('Rua Dr. João Teixeira, 645');
    expect(cabana?.businessContact?.phone).toBe('+55 61 98546-3026');
    expect(cabana?.source?.url).toContain('restaurantguru.com');
    expect(cabana?.publicationStatus).toBe('draft');

    expect(additionalPlacesNovember20.every((place) => place.publicationStatus === 'draft')).toBe(true);
    const barbosinha = additionalPlacesNovember20.find((place) => place.id === 'churrasquinho-do-barbosinha-gama');
    expect(barbosinha?.region).toBe('Gama');
    expect(barbosinha?.address).toContain('Quadra 45, Lote 62');
    expect(barbosinha?.source?.url).toBe('https://linktr.ee/churrasquinhodobarbosinha');
    expect(barbosinha?.businessContact?.phone).toBe('(61) 3484-1581');
    const escolaCostela = additionalPlacesNovember20.find((place) => place.id === 'escola-da-costela-park-way');
    expect(escolaCostela?.region).toBe('Park Way');
    expect(escolaCostela?.address).toContain('SMPW Trecho 3, Quadra 5');
    expect(escolaCostela?.source?.url).toBe('https://escola-da-costela-park-way.localoria.com/');
    const domMuster = additionalPlacesNovember20.find((place) => place.id === 'dom-muster-cozinha-e-bar-samambaia');
    expect(domMuster?.region).toBe('Samambaia');
    expect(domMuster?.address).toContain('QS 106, Loja 01');
    expect(domMuster?.agendaUrl).toBe('https://linktr.ee/dommusterbar');
    expect(domMuster?.source?.url).toBe('https://linktr.ee/dommusterbar');
    expect(domMuster?.source?.verifiedAt).toBe('2026-11-30');
    expect(domMuster?.publicationStatus).toBe('draft');
    const tocaDisco = additionalPlacesNovember20.find((place) => place.id === 'bar-toca-disco-cidade-ocidental');
    expect(tocaDisco?.type).toBe('Bar');
    expect(tocaDisco?.region).toBe('Cidade Ocidental · Entorno');
    expect(tocaDisco?.address).toContain('Super Quadra 13');
    expect(tocaDisco?.source?.url).toContain('cidadeocidental.go.gov.br');
    expect(tocaDisco?.operatingHours?.sourceUrl).toContain('observatorioluziense.com.br');
    expect(tocaDisco?.publicationStatus).toBe('draft');
    expect(tocaDisco?.verified).toBe(false);
    const lassisi = additionalPlacesNovember20.find((place) => place.id === 'lassisi-pizzaria-planaltina-go');
    expect(lassisi?.type).toBe('Restaurante');
    expect(lassisi?.region).toBe('Brasilinha · Entorno');
    expect(lassisi?.address).toContain('73752-103');
    expect(lassisi?.source?.url).toContain('restaurantguru.com/LASSISI-PIZZARIA-Planaltina');
    expect(lassisi?.publicationStatus).toBe('draft');
    const poucasBoas = additionalPlacesNovember20.find((place) => place.id === 'poucas-e-boas-restaurante-grill-planaltina-go');
    expect(poucasBoas?.type).toBe('Restaurante');
    expect(poucasBoas?.region).toBe('Brasilinha · Entorno');
    expect(poucasBoas?.address).toContain('73750-230');
    expect(poucasBoas?.source?.url).toContain('solutudo.com.br/empresas/go/planaltina-goias/restaurantes/cafe-bistro-poucas-e-boas-ltda-36643835');
    expect(poucasBoas?.publicationStatus).toBe('draft');

    const eclipse = additionalPlacesNovember20.find((place) => place.id === 'eclipse-lounge-bar-luziania');
    expect(eclipse?.type).toBe('Bar');
    expect(eclipse?.region).toBe('Luziânia · Entorno');
    expect(eclipse?.address).toContain('Jardim Jockey Clube');
    expect(eclipse?.source?.url).toContain('3657735');
    expect(eclipse?.publicationStatus).toBe('draft');
    expect(eclipse?.verified).toBe(false);

    expect(places.some((place) => ['london-music-bar-asa-sul', 'london-music-bar-aguas-claras', 'new-mercadito-bar-e-restaurante', 'minas-brasilia-tenis-clube', 'cais-do-lago', 'capsula-bar', 'a-casa-de-jorge-saan', 'anexo-bz', 'club-gastrobar-valparaiso', 'new-khoder-lounge-bar', 'abencoado-bar-asa-norte', 'saguari-gastro-house-samambaia', 'refugio-cozinha-e-bar-samambaia', 'externa-club-asa-sul', 'parada-eixo-cozinha-e-bar', 'biroska-restaurante-choperia-planaltina-go', 'bico-de-brasa-planaltina-go', 'la-casa-pizzaria-planaltina-go', 'churrasquinho-do-barbosinha-gama', 'escola-da-costela-park-way', 'dom-muster-cozinha-e-bar-samambaia', 'bar-toca-disco-cidade-ocidental', 'lassisi-pizzaria-planaltina-go', 'poucas-e-boas-restaurante-grill-planaltina-go', 'eclipse-lounge-bar-luziania', 'prosa-gastrobar-planaltina-go', 'espetaria-do-leitao-luziania', 'cabana-bar-petiscaria-luziania'].includes(place.id))).toBe(false);
  });
});
