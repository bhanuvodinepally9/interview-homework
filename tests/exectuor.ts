import { createYoga } from 'graphql-yoga';
import { buildHTTPExecutor } from '@graphql-tools/executor-http';
import { v4 as uuid } from 'uuid';
import { genSchema } from '../src/schema';
import plugins from '../src/envelop/index';

console.profile = jest.fn();
const schema = genSchema();
const yoga = createYoga({
  schema,
  plugins,
  context: ({ request }) => {
    return {
      requestId: uuid(),
      client: request.headers.get('client') ?? '',
    };
  },
});

export const buildExecutor = (headers: Record<string, string> = {}) =>
  buildHTTPExecutor({
    fetch: yoga.fetch,
    headers,
  });

export const executor = buildExecutor({ client: 'test' });
