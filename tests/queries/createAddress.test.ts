import { parse } from 'graphql';
import { buildExecutor } from '../exectuor';

const executor = buildExecutor({ client: 'test' });

describe('createAddress', () => {
  test('creates a new address', async () => {
    const query = `
      mutation CreateAddress($username: String!, $address: AddressInput!) {
        createAddress(username: $username, address: $address) {
          street
          city
          state
          zipcode
        }
      }
    `;

    const variables = {
      username: 'sandra',
      address: {
        street: '789 New Rd',
        city: 'New City',
        state: 'TX',
        zipcode: '75201',
      },
    };

    const result = await executor({
      document: parse(query),
      variables,
    });

    expect(result).toEqual({
      data: {
        createAddress: {
          street: '789 New Rd',
          city: 'New City',
          state: 'TX',
          zipcode: '75201',
        },
      },
      metadata: {
        requestId: expect.any(String),
      },
    });
  });

  test('rejects strata mutation', async () => {
    const clientExecutor = buildExecutor({ client: 'strata' });

    const query = `
      mutation CreateAddress($username: String!, $address: AddressInput!) {
        createAddress(username: $username, address: $address) {
          street
          city
          state
          zipcode
        }
      }
    `;

    const variables = {
      username: 'jane',
      address: {
        street: '999 Example St',
        city: 'Example City',
        state: 'WA',
        zipcode: '98101',
      },
    };

    const result = await clientExecutor({
      document: parse(query),
      variables,
    });

    expect(result).toEqual(
      expect.objectContaining({
        errors: expect.arrayContaining([
          expect.objectContaining({
            message: 'Client "strata" is only allowed to perform queries',
          }),
        ]),
      }),
    );
  });
});
