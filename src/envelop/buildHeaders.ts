import type { Plugin } from '@envelop/core';
import { GraphQLError, OperationDefinitionNode, ExecutionResult } from 'graphql';
import { ContextType } from '../types';

export const buildHeaders = (): Plugin<ContextType> => {
  return {
    onExecute({ args, context }) {
      if (!context.client) {
        throw new GraphQLError('Missing required client header');
      }

      if (context.client === 'strata') {
        const operation = args.document.definitions.find(
          (definition: any): definition is OperationDefinitionNode =>
            definition.kind === 'OperationDefinition',
        );
        if (operation && operation.operation !== 'query') {
          throw new GraphQLError('Client "strata" is only allowed to perform queries');
        }
      }

      return {
        onExecuteDone({ result, setResult }) {
          setResult({
            ...(result as ExecutionResult),
            metadata: {
              requestId: context.requestId,
            },
          } as any);
        },
      };
    },
  };
};
