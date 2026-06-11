import { Addresses, Address, Args, CreateAddressArgs } from './types';
import { readAddresses, saveAddresses } from './store';
import { GraphQLError } from 'graphql';

const _createAddress = async (username: string, address: Address): Promise<Address> => {
  const addresses = await readAddresses();

  if (addresses[username]) {
    throw new GraphQLError(`Address already exists for username ${username}`);
  }

  const newAddresses: Addresses = { ...addresses, [username]: address };
  await saveAddresses(newAddresses);
  return address;
};

export const createAddress = async (_: any, args: CreateAddressArgs, context: any): Promise<Address> => {
  context.logger.info('createAddress', 'Enter resolver', { client: context.client });
  const address = await _createAddress(args.username, args.address);
  context.logger.info('createAddress', 'Address created', { username: args.username });
  return address;
};
