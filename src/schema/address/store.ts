import fs from 'node:fs/promises';
import path from 'node:path';
import { Addresses } from './types';

const dataPath = path.join(__dirname, '../../../data/addresses.json');

export const readAddresses = async (): Promise<Addresses> => {
  const raw = await fs.readFile(dataPath, 'utf8');
  return JSON.parse(raw) as Addresses;
};

export const saveAddresses = async (addresses: Addresses): Promise<void> => {
  await fs.writeFile(dataPath, JSON.stringify(addresses, null, 2) + '\n', 'utf8');
};
