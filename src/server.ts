import { createServer } from 'node:http';
import { v4 as uuid } from 'uuid';
import { genSchema } from './schema';
import { createYoga } from 'graphql-yoga';
import plugins from './envelop';

const yogaPort = 4000;

(async () => {
  const schema = await genSchema();
  const yoga = createYoga({
    schema,
    plugins: plugins,
    context: ({ request }) => ({
      requestId: uuid(),
      client: request.headers.get('client') ?? '',
    }),
  });
  const server = createServer(yoga);

  server.listen(yogaPort, () => {
    console.log(`Server is listening at http://localhost:${yogaPort}/graphql`);
  });
})();
