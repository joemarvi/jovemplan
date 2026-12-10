import { describe, expect, it } from 'vitest';
import { parseEnv } from '../src/config/env.ts';

describe('Configuração da API', () => {
  it('permite iniciar em desenvolvimento com endereço local', () => {
    expect(parseEnv({})).toMatchObject({ host: '127.0.0.1', port: 3000 });
  });

  it('rejeita portas inválidas sem imprimir o valor fornecido', () => {
    expect(() => parseEnv({ PORT: '0' })).toThrow(
      'Configuração inválida: PORT',
    );
  });

  it('exige HTTPS em produção', () => {
    expect(() =>
      parseEnv({ NODE_ENV: 'production', APP_URL: 'http://localhost' }),
    ).toThrow('Configuração inválida: APP_URL');
  });
});
