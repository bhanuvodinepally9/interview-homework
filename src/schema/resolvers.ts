import { getAddress } from "./address/address";
import { createAddress } from "./address/mutation";
import { Address, Args, CreateAddressArgs } from "./address/types";
import { nearEarthObjects } from "./neo/resolver";
import { NearEarthObjectsArgs, NearEarthObjectFeed } from "./neo/types";

export const resolvers = {
  Query: {
    address: (parent: any, args: Args, context: any, info: any): Address => {
      return getAddress(parent, args, context);
    },
    nearEarthObjects: async (parent: any, args: NearEarthObjectsArgs, context: any, info: any): Promise<NearEarthObjectFeed> => {
      return nearEarthObjects(parent, args, context);
    },
  },
  Mutation: {
    createAddress: async (parent: any, args: CreateAddressArgs, context: any, info: any): Promise<Address> => {
      return createAddress(parent, args, context);
    },
  },
};
