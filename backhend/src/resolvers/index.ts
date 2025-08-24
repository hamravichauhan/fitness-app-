import GraphQLJSON from 'graphql-type-json';

import auth from './auth.resolver';
import activity from './activity.resolver';
import territory from './territory.resolver';
import leaderboard from './leaderboard.resolver';

// Debug at boot so you can verify mutations are present
console.log('[resolvers] activity.Mutation =', Object.keys(activity?.Mutation ?? {}));

export default {
  JSON: GraphQLJSON,
  Query: {
    ...(territory.Query ?? {}),
    ...(leaderboard.Query ?? {}),
    ...(auth.Query ?? {}),
  },
  Mutation: {
    ...(auth.Mutation ?? {}),
    ...(activity.Mutation ?? {}),   // ← wires startActivity/endActivity
    ...(territory.Mutation ?? {}),
  },
  ...(territory.Territory ? { Territory: territory.Territory } : {}),
};
