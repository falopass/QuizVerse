import { describe, expect, it } from 'vitest';
import {
  buildEdgeCacheResponse,
  edgeCacheGroupForRequest,
  edgeCacheResponseTtlSeconds,
} from '../cloudflare/edge-cache';

function request(path: string, init?: RequestInit): Request {
  return new Request(`https://quizverse.org${path}`, init);
}

describe('edgeCacheGroupForRequest', () => {
  it('acepta media pública con query de versión y ancho', () => {
    expect(edgeCacheGroupForRequest(request('/stock-covers/foo?v=abc&w=640'))).toBe('media');
    expect(edgeCacheGroupForRequest(request('/covers/foo?v=qv8'))).toBe('media');
    expect(edgeCacheGroupForRequest(request('/api/og/result/es/foo'))).toBe('media');
    expect(edgeCacheGroupForRequest(request('/en/quiz/foo/opengraph-image'))).toBe('media');
    expect(edgeCacheGroupForRequest(request('/sitemap.xml'))).toBe('media');
    expect(edgeCacheGroupForRequest(request('/es/feed.xml'))).toBe('media');
  });

  it('acepta HTML público solo sin query', () => {
    expect(edgeCacheGroupForRequest(request('/en'))).toBe('html');
    expect(edgeCacheGroupForRequest(request('/es/quiz/foo'))).toBe('html');
    expect(edgeCacheGroupForRequest(request('/en/quiz?page=2'))).toBeNull();
  });

  it('excluye sesión, RSC, métodos no-GET y rutas privadas o de juego', () => {
    expect(
      edgeCacheGroupForRequest(
        request('/en/quiz/foo', { headers: { cookie: 'sb-project-auth-token=abc' } })
      )
    ).toBeNull();
    expect(edgeCacheGroupForRequest(request('/en/quiz/foo', { headers: { rsc: '1' } }))).toBeNull();
    expect(edgeCacheGroupForRequest(request('/en/quiz/foo?_rsc=abc'))).toBeNull();
    expect(edgeCacheGroupForRequest(request('/en/quiz/foo', { method: 'HEAD' }))).toBeNull();
    for (const path of [
      '/en/login',
      '/es/register',
      '/en/callback',
      '/en/me',
      '/es/settings',
      '/en/notifications',
      '/es/my-quizzes',
      '/en/create',
      '/es/admin',
      '/en/profile/foo',
      '/en/leaderboard',
      '/es/random',
      '/en/api/foo',
      '/en/quiz/foo/play',
      '/es/quiz/foo/result',
      '/en/quiz/foo/ranking/token',
    ]) {
      expect(edgeCacheGroupForRequest(request(path))).toBeNull();
    }
  });
});

describe('edgeCacheResponseTtlSeconds', () => {
  it('acota media inmutable a 86400 segundos', () => {
    const response = new Response('ok', {
      headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
    });
    expect(edgeCacheResponseTtlSeconds(response, 86400)).toBe(86400);
  });

  it('acota HTML ISR al tope de 1800 segundos', () => {
    const response = new Response('ok', {
      headers: { 'Cache-Control': 's-maxage=3600, stale-while-revalidate=2592000' },
    });
    expect(edgeCacheResponseTtlSeconds(response, 1800)).toBe(1800);
  });

  it('respeta CDN-Cache-Control cuando es más específico', () => {
    const response = new Response('ok', {
      headers: {
        'Cache-Control': 'public, max-age=31536000',
        'CDN-Cache-Control': 'max-age=900',
      },
    });
    expect(edgeCacheResponseTtlSeconds(response, 86400)).toBe(900);
  });

  it('nunca cachea errores, cookies ni directivas privadas', () => {
    for (const response of [
      new Response('missing', { status: 404, headers: { 'Cache-Control': 'public, max-age=60' } }),
      new Response('ok', {
        headers: { 'Cache-Control': 'public, max-age=60', 'Set-Cookie': 'sb-x=1' },
      }),
      new Response('ok', { headers: { 'Cache-Control': 'private, max-age=60' } }),
      new Response('ok', { headers: { 'Cache-Control': 'no-cache' } }),
      new Response('ok', { headers: { 'Cache-Control': 'no-store' } }),
      new Response('ok', { headers: { 'Cache-Control': 'public, max-age=0' } }),
    ]) {
      expect(edgeCacheResponseTtlSeconds(response, 1800)).toBe(0);
    }
  });
});

describe('buildEdgeCacheResponse', () => {
  it('normaliza Vary, acota la política shared-cache y marca el HIT', () => {
    const source = new Response('ok', {
      headers: {
        'Cache-Control': 's-maxage=3600, stale-while-revalidate=2592000',
        Vary: 'RSC, Next-Router-State-Tree',
      },
    });
    const cached = buildEdgeCacheResponse(source, 1800);

    expect(cached.headers.get('Vary')).toBe('Accept-Encoding');
    expect(cached.headers.get('Cache-Control')).toBe('public, max-age=0, s-maxage=1800');
    expect(cached.headers.get('x-edge-cache')).toBe('HIT');
  });
});
