import next from 'eslint-config-next';

const config = [...next, { ignores: ['out/**', '.next/**', '.wrangler/**', 'node_modules/**', 'next-env.d.ts'] }];

export default config;
