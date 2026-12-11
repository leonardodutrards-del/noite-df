import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const rateLimit = vi.fn();
const sendPasswordReset = vi.fn();

vi.mock('@/lib/security-rate-limit', () => ({
  checkAuthRateLimit: (...args: unknown[]) => rateLimit(...args),
  requestIp: () => '127.0.0.1',
}));
vi.mock('@/lib/supabase-auth', () => ({
  supabaseSendPasswordReset: (...args: unknown[]) => sendPasswordReset(...args),
}));

import { canonicalAppUrl } from '@/lib/app-url';
import { middleware } from '@/middleware';
import { POST as passwordReset } from '@/app/api/auth/password-reset/route';
import { paymentAdminService } from '@/modules/payments/service';
import type { AuthUser } from '@/modules/auth/types';

const master: AuthUser = {
  id: 'master-test',
  email: 'master@example.com',
  name: 'Master',
  role: 'master_admin',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('FASE 2 — dados reais, host canônico, rotas e recuperação de senha', () => {
  beforeEach(() => {
    rateLimit.mockReset().mockResolvedValue(true);
    sendPasswordReset.mockReset().mockResolvedValue(undefined);
  });

  it('C1: sem persistência real não lista, não encontra e não reembolsa pagamento algum', async () => {
    await expect(paymentAdminService.listAll(master)).rejects.toThrow(
      'PAYMENT_PERSISTENCE_NOT_CONFIGURED'
    );
    await expect(paymentAdminService.getById('qualquer-id', master)).rejects.toThrow(
      'PAYMENT_PERSISTENCE_NOT_CONFIGURED'
    );
    await expect(paymentAdminService.refund('qualquer-id', 'Garantia', master)).rejects.toThrow(
      'PAYMENT_PERSISTENCE_NOT_CONFIGURED'
    );
  });

  it('C8: normaliza o domínio oficial para www e preserva outros ambientes', () => {
    expect(canonicalAppUrl(undefined)).toBe('https://www.noitedf.com.br');
    expect(canonicalAppUrl('')).toBe('https://www.noitedf.com.br');
    expect(canonicalAppUrl('https://noitedf.com.br')).toBe('https://www.noitedf.com.br');
    expect(canonicalAppUrl('http://noitedf.com.br/')).toBe('https://www.noitedf.com.br');
    expect(canonicalAppUrl('https://www.noitedf.com.br/')).toBe('https://www.noitedf.com.br');
    expect(canonicalAppUrl('http://localhost:3000')).toBe('http://localhost:3000');
    expect(canonicalAppUrl('https://preview.example.com/')).toBe('https://preview.example.com');
  });

  it('A8: /mapa e /eventos redirecionam permanentemente para rotas reais', async () => {
    const mapa = await middleware(new NextRequest('https://www.noitedf.com.br/mapa?regiao=asa-sul'));
    expect(mapa.status).toBe(308);
    expect(mapa.headers.get('location')).toBe('https://www.noitedf.com.br/?regiao=asa-sul#mapa');

    const eventos = await middleware(new NextRequest('https://www.noitedf.com.br/eventos'));
    expect(eventos.status).toBe(308);
    expect(eventos.headers.get('location')).toBe('https://www.noitedf.com.br/agenda-semanal');
  });

  it('A6: recuperação de senha usa balde próprio do limitador persistido', async () => {
    const response = await passwordReset(
      new NextRequest('http://localhost:3000/api/auth/password-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: ' Pessoa@Example.com ' }),
      })
    );

    expect(response.status).toBe(200);
    expect(rateLimit).toHaveBeenCalledWith({
      ip: '127.0.0.1',
      email: 'pessoa@example.com',
      limit: 3,
      windowSeconds: 15 * 60,
      scope: 'password-reset',
    });
    expect(sendPasswordReset).toHaveBeenCalledOnce();
  });

  it('A6: limite excedido ou limitador indisponível retorna 429 sem enviar e-mail', async () => {
    const request = () =>
      new NextRequest('http://localhost:3000/api/auth/password-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'pessoa@example.com' }),
      });

    rateLimit.mockResolvedValueOnce(false);
    expect((await passwordReset(request())).status).toBe(429);

    rateLimit.mockRejectedValueOnce(new Error('rate limit unavailable'));
    const response = await passwordReset(request());
    expect(response.status).toBe(429);
    // A resposta é a mesma exista ou não a conta.
    expect(await response.json()).toEqual({
      message: 'Muitas solicitações em pouco tempo. Aguarde antes de pedir outro link.',
    });
    expect(sendPasswordReset).not.toHaveBeenCalled();
  });
});
