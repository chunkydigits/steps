import { describe, expect, it } from 'vitest';
import { authAllowedList } from './auth-allowed-list';

describe('Auth0 allowed API routes', () => {
  it('allows anonymous sample reads while retaining authenticated token support', () => {
    const entry = authAllowedList('https://api.example.test').find(
      (candidate) => typeof candidate !== 'string' && candidate.uri.endsWith('/api/samples/*'),
    );

    expect(entry).toEqual({
      uri: 'https://api.example.test/api/samples/*',
      allowAnonymous: true,
    });
  });
});
